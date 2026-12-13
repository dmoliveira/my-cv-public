(() => {
  "use strict";

  const map = document.querySelector(".skill-map");
  const explorer = map.querySelector(".explorer");
  const stage = map.querySelector(".map-stage");
  const globe = stage.querySelector(".globe");
  const canvas = globe.querySelector("canvas");
  const ctx = canvas.getContext("2d");
  const areas = [...stage.querySelectorAll("[data-area]")];
  const toolbar = map.querySelector(".map-toolbar");
  const heading = map.querySelector(".map-skill");
  const find = map.querySelector(".map-find");
  const search = find.querySelector("input");
  const tour = stage.querySelector(".map-tour");
  const expand = stage.querySelector(".map-expand");
  const dialog = map.querySelector("dialog");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const canDraw = ctx && window.ResizeObserver;
  const colours = ["#93fadd", "#9ce4ff", "#ffda9a", "#d8bdff", "#ffd0b2", "#adf5c5", "#a6ceff", "#ffc6dc"];
  const tau = 2 * Math.PI;
  const step = tau / areas.length;
  const words = text => text.toLowerCase().match(/[a-z0-9]+/g) || [];
  let selected = 0;
  let highlight;
  let visible = false;
  let played = false;
  let drag, draggedLink, frame, flight, timer, remaining;
  let angle = 0, pitch = 0;
  let width, height, radius, compact, anchors, inset;

  // The HTML is the single source for the map, index and no-script list.
  const projects = [...map.querySelectorAll("#map-projects li")].map(item => {
    const link = item.querySelector("a");
    const keys = item.dataset.areas.split(" ");
    const skills = areas.filter(a => keys.includes(a.dataset.area));
    const text = [item.textContent, item.dataset.label, ...skills.map(a => `${a.textContent} ${a.dataset.title}`)].join(" ");
    const keywords = words(`${text} ${text.replace(/[-/]/g, "")}`);
    const pin = document.createElement("a");
    const label = document.createElement("span");
    pin.className = "map-pin";
    pin.draggable = false;
    pin.href = link.getAttribute("href");
    pin.title = link.textContent;
    label.textContent = item.dataset.label || link.textContent;
    globe.append(pin);

    const tags = document.createElement("div");
    tags.className = "map-tags";
    for (const skill of skills) {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = skill.textContent.trim();
      button.setAttribute("aria-label", `${button.textContent}: show ${link.textContent} on the map`);
      button.addEventListener("click", () => {
        switchView(areas.indexOf(skill));
        pin.focus({ preventScroll: true });
        toolbar.scrollIntoView({ block: "start" });
      });
      tags.append(button);
    }
    if (canDraw) item.append(tags);
    const project = { item, pin, label, keywords, skills };
    for (const target of [pin, item]) {
      for (const event of ["focusin", "focusout", "pointerenter", "pointerleave"]) {
        target.addEventListener(event, () => {
          if (stage.hidden || drag) return;
          if (target.matches(":hover, :focus-within")) {
            stopTour();
            emphasize(project);
          } else if (highlight === project) emphasize(null);
        });
      }
    }
    return project;
  });
  const groups = areas.map(area => projects.filter(p => p.skills.includes(area)));

  function emphasize(project) {
    if (highlight === project) return;
    highlight = project;
    for (const p of projects) {
      p.pin.classList.toggle("highlight", p === project);
      p.item.classList.toggle("highlight", p === project);
    }
    for (const area of areas) area.classList.toggle("related", !!project?.skills.includes(area));
    if (width && !flight && !stage.hidden) draw();
  }

  function filter() {
    const terms = words(search.value);
    let count = 0;
    for (const project of projects) {
      project.item.hidden = !terms.every(term => project.keywords.some(word => word.startsWith(term)));
      if (!project.item.hidden) count++;
    }
    find.querySelector("[role=status]").textContent = count
      ? `${count} of ${projects.length} projects`
      : "No matches. Try another skill or tool.";
  }

  function showMap(index) {
    stopTour();
    const browsing = index === null;
    stage.hidden = heading.hidden = browsing;
    find.hidden = !browsing;
    explorer.dataset.view = browsing ? "index" : "globe";
    for (const button of toolbar.querySelectorAll("button")) {
      button.setAttribute("aria-pressed", button.dataset.view === explorer.dataset.view);
    }
    if (browsing) {
      stopFlight();
      emphasize(null);
      filter();
    } else select(index);
  }

  map.querySelector(".map-detail").open = true;
  map.querySelector(".map-detail summary").hidden = true;
  toolbar.querySelector(".map-intro span").textContent = `${projects.length} projects across ${areas.length} skill areas`;
  toolbar.hidden = false;
  search.addEventListener("input", filter);
  if (!canDraw) {
    toolbar.querySelector(".map-modes").hidden = true;
    showMap(null);
    return;
  }

  // Selecting another skill updates the shareable URL without filling the
  // Back button history. The search field stays local to this page.
  const fragment = index => index === null ? "#project-index" : `#skill-${areas[index].dataset.area}`;
  function updateLink() {
    history.replaceState(history.state, "", fragment(stage.hidden ? null : selected));
  }
  function switchView(index) {
    showMap(index);
    updateLink();
  }
  for (const button of toolbar.querySelectorAll("button")) {
    button.addEventListener("click", () => {
      switchView(button.dataset.view === "index" ? null : selected);
      if (!find.hidden) search.focus({ preventScroll: true });
    });
  }

  // A shallow relief of luminous dots follows curved latitude bands. Build
  // world coordinates once, then rotate them with the project anchors.
  const surface = [];
  const shades = [];
  for (let i = 0; i < 24; i++) {
    const t = i / 23;
    shades.push(`rgba(${64 + 154 * t},${170 + 85 * t},${213 + 26 * t},${.07 + .9 * t})`);
  }
  function buildSurface() {
    for (let row = 1; row < 94; row++) {
      const lat = (row / 94 - .5) * Math.PI;
      const n = Math.round(192 * Math.cos(lat));
      for (let col = 0; col < n; col++) {
        const lon = tau * col / n;
        const wave = .21 * Math.sin(2 * lon + 2.7 * lat) + .08 * Math.sin(4 * lon - 4.8 * lat)
          + .18 * Math.cos(lon) + .036 * Math.cos(6 * lon + 3 * lat);
        const phi = lat + Math.cos(lat) * wave;
        const ridge = .5 + .5 * Math.sin(15 * lat - 2 * lon + 2.2 * Math.sin(3 * lon + lat));
        const r = .97 + .026 * ridge;
        surface.push({
          x: r * Math.cos(phi) * Math.sin(lon), y: r * Math.sin(phi), z: r * Math.cos(phi) * Math.cos(lon),
          brightness: .24 + .76 * ridge ** 2
        });
      }
    }
  }

  // Cache the atmosphere and distant stars. Only the globe and paths change
  // during a turn; an idle map doesn't run an animation loop.
  const sky = document.createElement("canvas");
  function light(context, x, y, size, colour) {
    const glow = context.createRadialGradient(x, y, 0, x, y, size);
    glow.addColorStop(0, colour);
    glow.addColorStop(1, "transparent");
    context.fillStyle = glow;
    context.fillRect(x - size, y - size, size * 2, size * 2);
  }

  function background(ratio) {
    sky.width = canvas.width;
    sky.height = canvas.height;
    const bg = sky.getContext("2d");
    bg.setTransform(ratio, 0, 0, ratio, width / 2 * ratio, height / 2 * ratio);
    // Deterministic positions keep the background still across redraws.
    for (let i = 1; i <= 230; i++) {
      const x = (i * .618034 % 1 - .5) * width;
      const y = Math.sin(i * 73.13) * height / 2;
      const size = i % 11 ? 1 : 2;
      bg.fillStyle = i % 11 ? "#c2edff55" : "#cdfeff99";
      bg.fillRect(x, y, size, size);
    }
    bg.scale(radius, radius);
    light(bg, -.23, -.19, 1.44, "#24bdc2a1");
    light(bg, .27, .21, 1.33, "#2471b2ae");
    for (const rotation of [-.38, .55]) {
      bg.beginPath();
      bg.ellipse(0, 0, 1.34, .62, rotation, 0, tau);
      bg.strokeStyle = "#94ddfb47";
      bg.lineWidth = .8 / radius;
      bg.stroke();
    }
    const ocean = bg.createRadialGradient(-.45, -.55, .03, 0, 0, 1.03);
    ocean.addColorStop(0, "#168487");
    ocean.addColorStop(.42, "#105064");
    ocean.addColorStop(.82, "#082338");
    ocean.addColorStop(.95, "#0b3851");
    ocean.addColorStop(1, "#1c7c91");
    bg.fillStyle = ocean;
    bg.beginPath();
    bg.arc(0, 0, 1.024, 0, tau);
    bg.fill();
    const rim = bg.createLinearGradient(-.6, -.8, .7, .85);
    rim.addColorStop(0, "#b7ffff");
    rim.addColorStop(.48, "#6df1f588");
    rim.addColorStop(1, "#6cbcff");
    bg.strokeStyle = rim;
    bg.lineWidth = 1.3 / radius;
    bg.stroke();
    light(bg, -.52, -.88, .32, "#65ffe394");
    light(bg, .63, .8, .25, "#69bcff75");
  }

  function drawGlobe() {
    ctx.clearRect(0, 0, width, height);
    ctx.drawImage(sky, 0, 0, width, height);
    const cos = Math.cos(angle), sin = Math.sin(angle);
    const up = Math.sin(pitch), forward = Math.cos(pitch);
    const size = Math.max(.85, radius / 155);
    for (const point of surface) {
      const z = point.z * cos - point.x * sin;
      const depth = z * forward + point.y * up;
      if (depth < .25) continue;
      const x = point.x * cos + point.z * sin;
      const y = point.y * forward - z * up;
      const scale = radius * 4 / (4 - depth);
      const intensity = Math.min(1, point.brightness * (.8 - .35 * x - .22 * y) + .14 * (1 - depth));
      const dot = size * (.55 + intensity);
      ctx.fillStyle = shades[Math.floor(intensity * 23)];
      ctx.fillRect(width / 2 + x * scale, height / 2 + y * scale, dot, dot);
    }
    ctx.save();
    ctx.translate(width / 2, height / 2);
    for (const rotation of [-.38, .55]) {
      ctx.rotate(rotation);
      ctx.beginPath();
      ctx.ellipse(0, 0, radius * 1.34, radius * .62, 0, 0, Math.PI);
      ctx.strokeStyle = "#a5eafa6b";
      ctx.lineWidth = .9;
      ctx.stroke();
      ctx.rotate(-rotation);
    }
    ctx.restore();
  }

  // Each skill has a meridian with three staggered project labels. The
  // coordinates encode no proficiency scores, distances or project metrics.
  function position(skill, row) {
    const lon = angle + skill * step + [-.54, .57, -.32][row] * (skill % 2 ? -1 : 1);
    const lat = (row - 1) * .58;
    const z = Math.cos(lat) * Math.cos(lon);
    const depth = Math.sin(lat) * Math.sin(pitch) + z * Math.cos(pitch);
    const scale = radius * 4 / (4 - depth);
    return {
      x: width / 2 + scale * Math.cos(lat) * Math.sin(lon),
      y: height / 2 + scale * (Math.sin(lat) * Math.cos(pitch) - z * Math.sin(pitch)),
      depth
    };
  }

  function route(start, end, colour, time, focused) {
    const dx = end.x - start.x, dy = end.y - start.y;
    const bx = start.x + dx * (compact ? .15 : .66);
    const by = start.y + dy * (compact ? .66 : .15);
    ctx.beginPath();
    ctx.moveTo(start.x, start.y);
    ctx.quadraticCurveTo(bx, by, end.x, end.y);
    ctx.strokeStyle = "#00192382";
    ctx.lineWidth = focused ? 5 : 3.5;
    ctx.stroke();
    ctx.strokeStyle = colour;
    ctx.lineWidth = focused ? 2.5 : 1.6;
    ctx.stroke();
    if (time > 0 && time < 1) {
      const t = time, u = 1 - t;
      const x = u * u * start.x + 2 * u * t * bx + t * t * end.x;
      const y = u * u * start.y + 2 * u * t * by + t * t * end.y;
      light(ctx, x, y, 14, colour);
      ctx.beginPath();
      ctx.arc(x, y, 2.5, 0, tau);
      ctx.fillStyle = "#fff";
      ctx.fill();
    }
  }

  function draw(time = Infinity) {
    drawGlobe();
    for (let i = 0; i < areas.length; i++) {
      if (i === selected) continue;
      groups[i].forEach((_, row) => {
        const p = position(i, row);
        if (p.depth < .25) return;
        light(ctx, p.x, p.y, 10, `${colours[i]}aa`);
        ctx.fillStyle = colours[i];
        ctx.beginPath();
        ctx.arc(p.x, p.y, 1.5 + p.depth * 1.7, 0, tau);
        ctx.fill();
      });
    }
    groups[selected].forEach((project, row) => {
      const p = position(selected, row);
      // Leave room for fixed skill controls, even mid-drag.
      p.x = Math.max(inset, Math.min(width - inset, p.x));
      const focused = highlight === project;
      ctx.globalAlpha = highlight && !focused ? .3 : 1;
      route(anchors[selected], p, colours[selected], (time - row * 150) / 1050, focused);
      if (focused) {
        for (const other of project.skills) {
          const index = areas.indexOf(other);
          if (index !== selected) route(anchors[index], p, colours[index], 1, true);
        }
      }
      ctx.globalAlpha = 1;
      light(ctx, p.x, p.y, focused ? 52 : 35, `${colours[selected]}b0`);
      project.pin.style.transform = `translate(${p.x}px, ${p.y}px) translate(-50%, -50%)`;
      project.pin.classList.toggle("leftward", p.x > width / 2);
      // Fade through the centre as the label moves to the other side of its pin.
      project.label.style.opacity = Math.min(1, 5 * Math.abs(p.x - width / 2) / radius);
    });
  }

  function resize() {
    const box = canvas.getBoundingClientRect();
    if (!box.width || !box.height) return;
    width = box.width;
    height = box.height;
    const ratio = Math.min(devicePixelRatio, 2);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    const boxes = areas.map(area => area.getBoundingClientRect());
    compact = boxes[0].top === boxes[1].top;
    anchors = boxes.map(b => ({ x: b.x - box.x + b.width / 2, y: b.y - box.y + b.height / 2 }));
    inset = compact ? 27 : 30 + Math.max(...boxes.map(b => Math.min(b.right - box.left, box.right - b.left)));
    radius = compact ? Math.min(width * .41, height / 2 - 77) : Math.min(width / 2 - 100, height / 2 - 29);
    if (!surface.length) buildSurface();
    background(ratio);
    draw();
  }

  function stopFlight() {
    cancelAnimationFrame(frame);
    flight = null;
  }

  function turn(duration = 800) {
    stopFlight();
    const delta = -selected * step - angle;
    const distance = Math.atan2(Math.sin(delta), Math.cos(delta));
    const from = angle, tilt = pitch;
    if (!visible || !width || reduced.matches) {
      angle = -selected * step;
      pitch = 0;
      if (width) draw();
      return;
    }
    const start = performance.now();
    flight = now => {
      const elapsed = Math.max(0, now - start);
      const t = Math.min(1, elapsed / duration);
      angle = from + distance * (1 - (1 - t) ** 3);
      pitch = tilt * (1 - t) + .09 * Math.sin(Math.PI * t);
      draw(elapsed);
      if (elapsed < Math.max(duration, 1350)) frame = requestAnimationFrame(flight);
      else flight = null;
    };
    frame = requestAnimationFrame(flight);
  }

  function select(index) {
    selected = (index % areas.length + areas.length) % areas.length;
    const area = areas[selected];
    for (const button of areas) button.setAttribute("aria-pressed", button === area);
    explorer.style.setProperty("--active", colours[selected]);
    const number = n => String(n).padStart(2, "0");
    heading.querySelector("p").textContent = `Skill ${number(selected + 1)} / ${number(areas.length)}`;
    heading.querySelector("h3").textContent = area.dataset.title;
    for (const project of projects) {
      const row = groups[selected].indexOf(project);
      project.item.hidden = project.pin.hidden = row === -1;
      if (row === -1) continue;
      const { pin, label } = project;
      pin.replaceChildren(`${row + 1} `, label);
      const name = pin.title.startsWith(label.textContent) ? pin.title : `${label.textContent}: ${pin.title}`;
      pin.setAttribute("aria-label", `${row + 1} ${name}`);
    }
    emphasize(null);
    turn();
  }

  function stopTour() {
    if (!remaining) return;
    clearTimeout(timer);
    remaining = 0;
    tour.setAttribute("aria-pressed", "false");
    tour.querySelector("span").textContent = "Play tour";
  }

  function play() {
    if (remaining || reduced.matches) return stopTour();
    remaining = areas.length;
    tour.setAttribute("aria-pressed", "true");
    tour.querySelector("span").textContent = "Pause tour";
    const interval = 6500;
    tour.style.setProperty("--interval", `${interval}ms`);
    function advance() {
      if (remaining === 1) return stopTour();
      remaining--;
      select(selected + 1);
      updateLink();
      timer = setTimeout(advance, interval);
    }
    timer = setTimeout(advance, interval);
  }

  function navigate(index) {
    stopTour();
    select(index);
    updateLink();
  }
  for (const [index, area] of areas.entries()) {
    area.style.setProperty("--tone", colours[index]);
    area.setAttribute("aria-controls", "skill-detail");
    area.addEventListener("click", () => navigate(index));
    area.addEventListener("keydown", event => {
      const keys = {
        ArrowLeft: index - 1, ArrowUp: index - 1, ArrowRight: index + 1, ArrowDown: index + 1,
        Home: 0, End: areas.length - 1
      };
      if (!(event.key in keys)) return;
      event.preventDefault();
      navigate(keys[event.key]);
      areas[selected].focus();
    });
  }
  for (const button of stage.querySelectorAll("[data-turn]")) {
    const direction = Number(button.dataset.turn);
    button.addEventListener("click", () => navigate(direction ? selected + direction : 0));
  }
  tour.addEventListener("click", play);
  explorer.addEventListener("focusin", event => {
    if (event.target !== tour) stopTour();
  });

  // Allow a swipe to start on either a label or the globe. Only a tap
  // should open a link; vertical touch scrolling stays with the browser.
  globe.addEventListener("pointerdown", event => {
    if (!event.isPrimary || event.button !== 0 || event.target.closest("button")) return;
    stopTour();
    draggedLink = null;
    event.target.setPointerCapture(event.pointerId);
    drag = { id: event.pointerId, x: event.clientX, y: event.clientY };
  });
  globe.addEventListener("pointermove", event => {
    if (drag?.id !== event.pointerId) return;
    const distance = event.clientX - drag.x;
    if (!drag.moved) {
      if (Math.abs(distance) < 6) return;
      drag.moved = true;
      drag.angle = angle;
      draggedLink = event.target.closest("a");
      stopFlight();
      emphasize(null);
      globe.classList.add("dragging");
    }
    angle = drag.angle + distance / radius;
    pitch = Math.max(-.21, Math.min(.21, (drag.y - event.clientY) / radius));
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => draw());
  });
  globe.addEventListener("pointercancel", event => {
    if (drag?.id !== event.pointerId) return;
    globe.classList.remove("dragging");
    if (drag.moved) turn();
    drag = null;
  });
  globe.addEventListener("lostpointercapture", event => {
    if (drag?.id !== event.pointerId) return;
    if (drag.moved) {
      globe.classList.remove("dragging");
      navigate(Math.round(-angle / step));
    }
    drag = null;
  });
  globe.addEventListener("click", event => {
    if (event.detail && draggedLink?.contains(event.target)) event.preventDefault();
  });

  // Move the same interactive view into the top layer, keeping links, state
  // and keyboard navigation intact. Restore it before following a fragment.
  function collapse() {
    if (!dialog.contains(explorer)) return;
    stopTour();
    dialog.close();
    dialog.before(explorer);
    map.style.minHeight = "";
    expand.title = "Expand skills map";
    expand.setAttribute("aria-label", expand.title);
    expand.focus({ preventScroll: true });
  }
  if (dialog.showModal) {
    expand.hidden = false;
    expand.addEventListener("click", () => {
      if (dialog.open) return collapse();
      map.style.minHeight = `${map.offsetHeight}px`;
      dialog.append(explorer);
      expand.title = "Close expanded map";
      expand.setAttribute("aria-label", expand.title);
      dialog.showModal();
      expand.focus({ preventScroll: true });
    });
    dialog.addEventListener("close", collapse);
    dialog.addEventListener("click", event => {
      if (!event.defaultPrevented && (event.target === dialog || event.target.closest("a"))) collapse();
    });
    matchMedia("(max-width: 980px)").addEventListener("change", collapse);
    window.addEventListener("beforeprint", collapse);
  }

  function linkedView() {
    if (location.hash === fragment(null)) return null;
    return areas.findIndex((_, index) => location.hash === fragment(index));
  }
  const alignMap = () => map.closest("section").scrollIntoView({ behavior: "instant" });
  const initial = linkedView();
  showMap(initial === -1 ? 0 : initial);
  if (initial !== -1) window.addEventListener("load", alignMap, { once: true });
  window.addEventListener("hashchange", () => {
    stopTour();
    const index = linkedView();
    if (index !== -1) {
      showMap(index);
      alignMap();
    } else if (location.hash === "#capabilities" && stage.hidden) showMap(selected);
  });
  document.querySelector(".map-shortcut").hidden = false;
  document.querySelector(".map-suffix").hidden = false;
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  for (const area of areas) observer.observe(area);
  function visibility(onScreen) {
    visible = onScreen && !document.hidden;
    if (!visible) {
      stopTour();
      if (flight) turn();
    } else if (!played && width) {
      played = true;
      angle -= 1.35;
      turn(1500);
    }
  }
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([entry]) => visibility(entry.intersectionRatio >= .25), { threshold: .25 }).observe(canvas);
  } else visible = true;
  document.addEventListener("visibilitychange", () => {
    const box = canvas.getBoundingClientRect();
    visibility(box.top < innerHeight && box.bottom > 0);
  });
  reduced.addEventListener("change", () => {
    stopTour();
    if (flight) turn();
  });
})();
