(() => {
  "use strict";

  const map = document.querySelector(".skill-map");
  const canvas = map.querySelector("canvas");
  const ctx = canvas.getContext("2d");
  if (!ctx || !window.ResizeObserver) return;

  const areas = [...map.querySelectorAll("[data-area]")];
  const detail = map.querySelector(".map-detail");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const tau = Math.PI * 2;
  // Three staggered rings keep each area's three numbered projects apart as the map turns.
  // Positions are for layout only. Edges come from the project descriptions in the HTML.
  const projects = [...detail.querySelectorAll("li")].map((item, index) => {
    const ring = Math.floor(index / 4);
    const links = item.dataset.areas.split(" ").map(key => areas.find(area => area.dataset.area === key));
    const pin = document.createElement("a");
    const label = document.createElement("span");
    const link = item.querySelector("a");
    pin.href = link.getAttribute("href");
    pin.className = "map-pin";
    label.textContent = item.dataset.label || link.textContent;
    pin.title = link.textContent;
    canvas.parentElement.append(pin);
    for (const [source, target] of [[item, pin], [pin, item]]) {
      for (const event of ["pointerenter", "pointerleave", "focusin", "focusout"]) {
        source.addEventListener(event, () => target.classList.toggle("highlight", source.matches(":hover, :focus-within")));
      }
    }
    return {
      item, links, pin, label,
      latitude: (ring - 1) * .73,
      longitude: index % 4 * tau / 4 + [-.58, .38, -.28][ring]
    };
  });

  let width, height, radius, endpoints;
  let angle = 0;
  let tilt = -.12;
  let frame;
  let drag;
  let selected;

  function project(latitude, longitude) {
    const x = Math.cos(latitude) * Math.sin(longitude + angle);
    const y = Math.sin(latitude);
    const z = Math.cos(latitude) * Math.cos(longitude + angle);
    const depth = y * Math.sin(tilt) + z * Math.cos(tilt);
    const scale = radius * 4 / (4 - depth);
    return {
      x: width / 2 + x * scale,
      y: height / 2 + (y * Math.cos(tilt) - z * Math.sin(tilt)) * scale,
      depth
    };
  }

  function drawGlobe() {
    const cx = width / 2, cy = height / 2;
    const shade = ctx.createRadialGradient(cx - radius * .35, cy - radius * .4, 0, cx, cy, radius * 1.04);
    shade.addColorStop(0, "#1c6c70");
    shade.addColorStop(.86, "#0a353f");
    shade.addColorStop(1, "#13525b");
    ctx.beginPath();
    ctx.arc(cx, cy, radius * 1.033, 0, tau);
    ctx.fillStyle = shade;
    ctx.fill();
    ctx.strokeStyle = "#76d7cf85";
    ctx.stroke();

    // Project latitude and longitude lines, dimming the far side of the sphere.
    const near = new Path2D(), far = new Path2D();
    function line(pointAt) {
      let p = pointAt(0);
      for (let i = 1; i <= 64; i++) {
        const q = pointAt(i / 64);
        const path = q.depth > .25 ? near : far;
        path.moveTo(p.x, p.y);
        path.lineTo(q.x, q.y);
        p = q;
      }
    }
    for (let i = -6; i <= 6; i++) line(t => project(i * Math.PI / 14, t * tau));
    for (let i = 0; i < 12; i++) line(t => project(t * tau, i * Math.PI / 12));
    ctx.strokeStyle = "#80d8db1c";
    ctx.stroke(far);
    ctx.strokeStyle = "#8febdd40";
    ctx.stroke(near);
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);
    ctx.lineWidth = 1;
    drawGlobe();
    const points = projects.map(p => project(p.latitude, p.longitude));
    for (const area of [...areas.filter(a => a !== selected), selected]) {
      const start = endpoints.get(area);
      const active = area === selected;
      ctx.lineWidth = active ? 2 : 1;
      ctx.strokeStyle = active ? "#97ffdb" : "#abe3ed52";
      for (const [i, p] of projects.entries()) {
        if (!p.links.includes(area)) continue;
        const end = points[i];
        ctx.beginPath();
        ctx.moveTo(start.x, start.y);
        const bend = start.x + (end.x - start.x) * .55;
        ctx.bezierCurveTo(bend, start.y, bend, end.y, end.x, end.y);
        ctx.stroke();
      }
    }
    for (const [i, p] of projects.entries()) {
      const { x, y, depth } = points[i];
      if (!p.pin.hidden) {
        p.pin.style.transform = `translate(${x}px, ${y}px)`;
        p.pin.classList.toggle("leftward", x > width / 2);
      } else {
        ctx.beginPath();
        ctx.arc(x, y, 4 + depth * 1.5, 0, tau);
        ctx.fillStyle = depth > 0 ? "#cceded" : "#78acba";
        ctx.fill();
      }
    }
  }

  function resize() {
    const bounds = canvas.getBoundingClientRect();
    width = bounds.width;
    height = bounds.height;
    if (!width || !height) return;
    const ratio = Math.min(devicePixelRatio, 2);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    radius = width < 540 ? Math.min(width * .41, height / 2 - 77) : Math.min(width / 2 - 125, height * .44);
    endpoints = new Map(areas.map(area => {
      const rect = area.getBoundingClientRect();
      return [area, { x: rect.left + rect.width / 2 - bounds.left, y: rect.top + rect.height / 2 - bounds.top }];
    }));
    draw();
  }

  function turn(to, pitch = tilt) {
    cancelAnimationFrame(frame);
    const start = performance.now();
    const from = angle, initialTilt = tilt;
    const distance = Math.atan2(Math.sin(to - from), Math.cos(to - from));
    function move(time) {
      const t = reducedMotion.matches ? 1 : Math.max(0, Math.min(1, (time - start) / 500));
      const progress = 1 - (1 - t) ** 3;
      angle = from + distance * progress;
      tilt = initialTilt + (pitch - initialTilt) * progress;
      draw();
      if (t < 1) frame = requestAnimationFrame(move);
    }
    frame = requestAnimationFrame(move);
  }

  // Frame the selected projects from the front. Rotation also works without dragging.
  function home() {
    const visible = projects.filter(p => !p.pin.hidden);
    const sum = f => visible.reduce((n, p) => n + f(p.longitude), 0);
    turn(-Math.atan2(sum(Math.sin), sum(Math.cos)) - .16, -.12);
  }

  function select(area) {
    selected = area;
    for (const button of areas) button.setAttribute("aria-pressed", button === area);
    detail.querySelector("h3").textContent = area.dataset.title;
    let number = 0;
    for (const { item, links, pin, label } of projects) {
      item.hidden = pin.hidden = !links.includes(area);
      if (!pin.hidden) pin.replaceChildren(`${++number} `, label);
    }
    if (endpoints) home();
  }

  for (const area of areas) {
    area.setAttribute("aria-controls", detail.id);
    area.addEventListener("click", () => select(area));
  }
  for (const control of map.querySelectorAll("[data-turn]")) {
    const step = Number(control.dataset.turn);
    control.addEventListener("click", () => step ? turn(angle + step * tau / 8) : home());
  }
  canvas.addEventListener("pointerdown", event => {
    if (!event.isPrimary || event.button !== 0) return;
    cancelAnimationFrame(frame);
    canvas.setPointerCapture(event.pointerId);
    drag = { id: event.pointerId, x: event.clientX, y: event.clientY, angle, tilt };
  });
  canvas.addEventListener("pointermove", event => {
    if (event.pointerId !== drag?.id) return;
    angle = drag.angle + (event.clientX - drag.x) / radius;
    tilt = Math.max(-.2, Math.min(.2, drag.tilt - (event.clientY - drag.y) / radius));
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(draw);
  });
  canvas.addEventListener("lostpointercapture", () => { drag = null; });

  select(areas[0]);
  map.hidden = false;
  document.querySelector(".map-suffix").hidden = false;
  document.querySelector(".map-shortcut").hidden = false;
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  for (const area of areas) observer.observe(area);
})();
