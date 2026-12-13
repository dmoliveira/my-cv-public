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
  const detail = map.querySelector(".map-detail");
  const reach = map.querySelector(".market-detail");
  const markets = [...reach.querySelectorAll("button")];
  const showingMarkets = () => !reach.hidden;
  const heading = map.querySelector(".map-skill");
  const find = map.querySelector(".map-find");
  const search = find.querySelector("input");
  const topics = find.querySelectorAll(".map-topics button");
  const matches = find.querySelector("#toolkit-matches");
  const motion = stage.querySelector(".map-motion");
  const tour = stage.querySelector(".map-tour");
  const expand = stage.querySelector(".map-expand");
  const dialog = map.querySelector("dialog");
  const canDraw = ctx && window.ResizeObserver && typeof createMarketMap === "function";
  const marketMap = canDraw && createMarketMap(globe, markets);
  const colours = ["#9ceaff", "#bdc8ff", "#e2b5ff", "#ffcfb2", "#ffbddd", "#a8f1ef", "#9bcaff", "#deceff"];
  const tau = 2 * Math.PI;
  const step = tau / areas.length;
  const home = { lon: 2.16, lat: -.12 };
  // Match common abbreviations and both US and Australian spelling.
  const words = text => text.toLowerCase().replace(/ization/g, "isation")
    .replace(/\bgen ?ai\b/g, "generative ai").replace(/\bmachine learning\b/g, "ml")
    .replace(/\blarge language models?\b/g, "llm").replace(/\bnatural language processing\b/g, "nlp")
    .replace(/\bagentic(?: ai)?\b/g, "ai agents").replace(/\bsklearn\b/g, "scikit learn")
    .replace(/\b(ml|dev) ops\b/g, "$1ops").replace(/\b(?:amazon web services|aws)\b/g, "aws cloud")
    .replace(/\b(?:gcp|google cloud platform)\b/g, "google cloud")
    .replace(/\bk8s\b/g, "kubernetes").match(/[a-z0-9]+(?:\+\+|#)?/g) || [];
  const indexWords = text => words(`${text} ${text.replace(/[-/]/g, "")}`);
  let selected = 0, market = 0;
  const current = () => showingMarkets() ? market : selected;
  const choices = () => showingMarkets() ? markets : areas;
  let highlight;
  let visible = false;
  let played = false;
  let moving = window.cvMotion?.globe ?? !matchMedia("(prefers-reduced-motion: reduce)").matches;
  let seconds = 0, spin = 0, lastFrame, pointer;
  let drag, draggedLink, frame, flight, timer, remaining;
  let angle = 0, pitch = 0;
  let width, height, radius, compact, anchors, inset, planet;

  // The ordinary role link also works in print and with scripting disabled.
  if (canDraw) {
    const links = document.querySelectorAll("[data-market-link]");
    function linkMarkets(enabled) {
      for (const link of links) link.href = enabled ? "#seek-markets" : "#seek";
    }
    linkMarkets(true);
    window.addEventListener("beforeprint", () => linkMarkets(false));
    window.addEventListener("afterprint", () => linkMarkets(true));
  }

  // The HTML is the single source for the map, index and no-script list.
  const projects = [...map.querySelectorAll("#map-projects li")].map(item => {
    const link = item.querySelector("a");
    const keys = item.dataset.areas.split(" ");
    const skills = areas.filter(a => keys.includes(a.dataset.area));
    const text = [item.textContent, item.dataset.label, ...skills.map(a => `${a.textContent} ${a.dataset.domain} ${a.dataset.title}`)].join(" ");
    const keywords = indexWords(text);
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
        switchView("globe", areas.indexOf(skill));
        pin.focus({ preventScroll: true });
        toolbar.scrollIntoView({ block: "start" });
      });
      tags.append(button);
    }
    if (canDraw) item.append(tags);
    const project = { item, pin, label, keywords, skills };
    for (const target of [pin, item]) {
      // A layout change can fire pointerenter under a stationary mouse. Keep
      // the pin chosen in the index highlighted until the pointer really moves.
      for (const event of ["focusin", "focusout", "pointermove", "pointerleave"]) {
        target.addEventListener(event, () => {
          if (stage.hidden || showingMarkets() || drag) return;
          if (event === "pointermove" || event === "focusin") {
            stopTour();
            emphasize(project);
          } else if (highlight === project) {
            // A pointer can leave the old index card after focus moves to its pin.
            emphasize(projects.find(p => p.pin.matches(":focus") || p.item.matches(":focus-within")) || null);
          }
        });
      }
    }
    return project;
  });
  const groups = areas.map(area => projects.filter(p => p.skills.includes(area)));

  // Search the cards themselves, including collapsed examples. A technology
  // can have a code sample without being a separate project on the globe.
  const toolkit = [...document.querySelectorAll(".capability-card")].map(card => {
    const link = document.createElement("a");
    link.href = `#${card.id}`;
    link.textContent = card.querySelector("h3").textContent;
    matches.append(link);
    return { link, keywords: indexWords(card.textContent) };
  });
  function revealSkill() {
    // The initial fragment is available before some browsers set :target.
    const target = document.getElementById(location.hash.slice(1));
    if (target?.matches(".capability-card")) target.querySelector("details").open = true;
  }
  revealSkill();
  window.addEventListener("hashchange", revealSkill);

  function emphasize(project) {
    if (highlight === project) return;
    highlight = project;
    for (const p of projects) {
      p.pin.classList.toggle("highlight", p === project);
      p.item.classList.toggle("highlight", p === project);
    }
    for (const area of areas) area.classList.toggle("related", !!project?.skills.includes(area));
    if (width && !flight && !stage.hidden && !showingMarkets()) draw(false);
  }

  function filter() {
    const terms = words(search.value);
    // Don't let R, Go or Java match "ranking", "Google" or "JavaScript".
    const includesTerms = keywords => terms.every(term =>
      ["r", "go", "java"].includes(term) ? keywords.includes(term) : keywords.some(word => word.startsWith(term))
    );
    for (const topic of topics) {
      topic.setAttribute("aria-pressed", words(topic.textContent).join(" ") === terms.join(" "));
    }
    let count = 0;
    for (const project of projects) {
      project.item.hidden = !includesTerms(project.keywords);
      if (!project.item.hidden) count++;
    }
    let cards = 0;
    for (const { link, keywords } of toolkit) {
      link.hidden = !terms.length || !includesTerms(keywords);
      if (!link.hidden) cards++;
    }
    matches.hidden = !cards;
    const results = [];
    if (count) results.push(`${count} of ${projects.length} projects`);
    if (cards) results.push(`${cards} skill ${cards === 1 ? "group" : "groups"}`);
    find.querySelector("[role=status]").textContent = results.join(" · ") || "No matches. Try another skill or tool.";
  }

  function showMap(view, index = selected) {
    stopTour();
    const browsing = view === "index";
    const geographic = view === "markets";
    if (geographic !== showingMarkets()) {
      // Transfer the ambient spin to the camera before focusing a real place.
      angle += spin;
      spin = 0;
    }
    stage.hidden = browsing;
    heading.hidden = view !== "globe";
    find.hidden = !browsing;
    reach.hidden = !geographic;
    detail.hidden = geographic;
    stage.querySelector(".map-areas").hidden = geographic;
    globe.querySelector(".market-label").hidden = !geographic;
    explorer.dataset.view = view;
    toolbar.querySelector(".map-intro span").textContent = geographic
      ? "SEEK · Job recommendations" : `${projects.length} projects across ${areas.length} skill areas`;
    toolbar.querySelector(".map-hint").textContent = geographic
      ? "Select a market to trace its connection." : "Choose a skill, then a numbered project.";
    const turns = geographic
      ? ["Previous market", "Reset market map", "Next market"]
      : ["Previous skill", "Reset skills map", "Next skill"];
    for (const control of stage.querySelectorAll("[data-turn]")) {
      const title = turns[Number(control.dataset.turn) + 1];
      control.title = title;
      control.setAttribute("aria-label", title);
    }
    for (const button of toolbar.querySelectorAll("button")) {
      button.setAttribute("aria-pressed", button.dataset.view === view);
    }
    if (browsing) {
      stopAnimation();
      emphasize(null);
      filter();
    } else {
      // Wait for the new measurements before drawing an offscreen selection.
      if (!canAnimate()) width = 0;
      select(geographic ? market : index);
      resize();
    }
  }

  detail.open = true;
  detail.querySelector("summary").hidden = true;
  toolbar.hidden = false;
  const lookup = document.querySelector(".toolkit-heading a");
  lookup.hidden = false;
  lookup.addEventListener("click", () => {
    if (!find.hidden) search.focus({ preventScroll: true });
  });
  search.addEventListener("input", filter);
  for (const topic of topics) {
    topic.addEventListener("click", () => {
      search.value = topic.getAttribute("aria-pressed") === "true" ? "" : topic.textContent;
      filter();
    });
  }
  if (!canDraw) {
    toolbar.querySelector(".map-modes").hidden = true;
    showMap("index");
    return;
  }

  const fragment = index => `#skill-${areas[index].dataset.area}`;
  function updateLink() {
    const hash = stage.hidden ? "#project-index" : showingMarkets() ? "#seek-markets" : fragment(selected);
    history.replaceState(history.state, "", hash);
  }
  function switchView(view, index) {
    showMap(view, index);
    updateLink();
  }
  for (const button of toolbar.querySelectorAll("button")) {
    button.addEventListener("click", () => {
      switchView(button.dataset.view);
      if (!find.hidden) search.focus({ preventScroll: true });
    });
  }

  // Sample the same land mask for the lightweight canvas renderer.
  const surface = [];
  const shades = [];
  for (let i = 0; i < 32; i++) {
    const t = i / 31;
    shades.push(`rgba(${98 + 111 * t ** 2},${93 + 151 * Math.sqrt(t)},${223 + 32 * t},${.18 + .82 * t})`);
  }
  function buildSurface(image) {
    const sample = document.createElement("canvas");
    const w = sample.width = 256;
    const h = sample.height = 128;
    const g = sample.getContext("2d");
    g.drawImage(image, 0, 0, w, h);
    const pixels = g.getImageData(0, 0, w, h).data;
    for (let row = 0; row < h; row++) {
      const lat = (.5 - (row + .5) / h) * Math.PI;
      const n = Math.round(w * Math.cos(lat));
      for (let col = 0; col < n; col++) {
        const u = (col + .5) / n;
        if (pixels[4 * (row * w + Math.floor(u * w))] < 100) continue;
        const lon = tau * (u - .5);
        surface.push({ x: Math.cos(lat) * Math.sin(lon), y: Math.sin(lat), z: Math.cos(lat) * Math.cos(lon) });
      }
    }
  }

  // Cache the fallback ocean on resize. The sky behind both renderers is CSS.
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
    bg.scale(radius, radius);
    const ocean = bg.createRadialGradient(-.45, -.55, .03, 0, 0, 1.024);
    ocean.addColorStop(0, "#285ba9");
    ocean.addColorStop(.4, "#182969");
    ocean.addColorStop(.78, "#0b1439");
    ocean.addColorStop(.91, "#1b195d");
    ocean.addColorStop(.98, "#41368c");
    ocean.addColorStop(1, "#9782fe");
    bg.fillStyle = ocean;
    bg.beginPath();
    bg.arc(0, 0, 1.024, 0, tau);
    bg.fill();
    const rim = bg.createLinearGradient(-.6, -.8, .7, .85);
    rim.addColorStop(0, "#b7ffff");
    rim.addColorStop(.48, "#6dc1ff88");
    rim.addColorStop(1, "#c28eff");
    bg.strokeStyle = rim;
    bg.lineWidth = 1.3 / radius;
    bg.stroke();
    light(bg, -.52, -.88, .46, "#ffcd8a8a");
    light(bg, .63, .8, .42, "#8048f677");
  }

  function beacon(x, y, colour, size) {
    light(ctx, x, y, size * 6, `${colour}aa`);
    light(ctx, x, y, size * 3, colour);
    ctx.beginPath();
    ctx.arc(x, y, size, 0, tau);
    ctx.fillStyle = "#fff";
    ctx.fill();
  }

  function orbit(tilt, phase, colour) {
    const rx = Math.min(radius * 1.36, width * .49), ry = radius * .6;
    ctx.save();
    ctx.rotate(tilt);
    // The upper half of the orbit passes behind the sphere. Clip the tail
    // as well as the light itself as it disappears over the horizon.
    ctx.beginPath();
    ctx.rect(-2 * radius, -2 * radius, 4 * radius, 4 * radius);
    ctx.moveTo(-radius * 1.024, 0);
    ctx.arc(0, 0, radius * 1.024, Math.PI, tau);
    ctx.clip("evenodd");
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, tau);
    ctx.strokeStyle = `${colour}60`;
    ctx.lineWidth = .9;
    ctx.stroke();
    for (const head of [phase, phase + Math.PI]) {
      const tail = head - .55;
      const x = rx * Math.cos(head), y = ry * Math.sin(head);
      const streak = ctx.createLinearGradient(rx * Math.cos(tail), ry * Math.sin(tail), x, y);
      streak.addColorStop(0, `${colour}00`);
      streak.addColorStop(.86, colour);
      streak.addColorStop(1, "white");
      ctx.beginPath();
      ctx.ellipse(0, 0, rx, ry, 0, tail, head);
      ctx.strokeStyle = streak;
      ctx.lineWidth = 1.8;
      ctx.stroke();
      beacon(x, y, colour, compact ? 2 : 2.8);
    }
    ctx.restore();
  }

  function drawGlobe(pose, projectPoint) {
    ctx.clearRect(0, 0, width, height);
    if (planet) return planet.draw(seconds, pose, pointer, colours[selected], showingMarkets());
    ctx.drawImage(sky, 0, 0, width, height);
    const size = Math.max(1.1, radius / 118);
    for (const point of surface) {
      const { x: px, y: py, depth } = projectPoint(point);
      if (depth < .25) continue;
      let intensity = .69 - .25 * (px + py - (width + height) / 2) / radius;
      if (pointer) {
        const d = (px - pointer.x) ** 2 + (py - pointer.y) ** 2;
        intensity += .64 * Math.max(0, 1 - d / (radius * .38) ** 2) ** 2;
      }
      intensity = Math.min(1, intensity);
      const dot = size * (1 + intensity);
      ctx.fillStyle = shades[Math.floor(intensity * 31)];
      if (dot < 2) {
        ctx.fillRect(px - dot / 2, py - dot / 2, dot, dot);
      } else {
        ctx.beginPath();
        ctx.arc(px, py, dot * .56, 0, tau);
        ctx.fill();
      }
    }
    if (showingMarkets()) return;
    ctx.save();
    ctx.translate(width / 2, height / 2);
    const phase = seconds * .21 - 2.14;
    for (const start of [phase, phase + Math.PI]) {
      ctx.beginPath();
      ctx.arc(0, 0, radius * 1.042, start - .55, start);
      ctx.strokeStyle = colours[selected];
      ctx.lineWidth = 1.5;
      ctx.stroke();
      beacon(radius * 1.042 * Math.cos(start), radius * 1.042 * Math.sin(start), colours[selected], 2.2);
    }
    orbit(-.38, seconds * .63 + .76, colours[selected]);
    orbit(.55, seconds * .47 + 2.34, "#d482ff");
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

  function route(start, end, colour, t, focused) {
    const dx = end.x - start.x, dy = end.y - start.y;
    const bx = start.x + dx * (compact ? .15 : .66);
    const by = start.y + dy * (compact ? .66 : .15);
    ctx.beginPath();
    ctx.moveTo(start.x, start.y);
    ctx.quadraticCurveTo(bx, by, end.x, end.y);
    ctx.strokeStyle = "#080e3082";
    ctx.lineWidth = focused ? 5 : 3.5;
    ctx.stroke();
    ctx.strokeStyle = focused ? colour : `${colour}db`;
    ctx.lineWidth = focused ? 2.5 : 1.45;
    ctx.stroke();
    const u = 1 - t;
    const x = u * u * start.x + 2 * u * t * bx + t * t * end.x;
    const y = u * u * start.y + 2 * u * t * by + t * t * end.y;
    const beam = ctx.createRadialGradient(x, y, 0, x, y, focused ? 74 : 46);
    beam.addColorStop(0, "white");
    beam.addColorStop(.4, colour);
    beam.addColorStop(1, `${colour}00`);
    ctx.strokeStyle = beam;
    ctx.lineWidth = focused ? 4 : 3;
    ctx.stroke();
    beacon(x, y, colour, focused ? 4 : 3);
  }

  function draw(movePins = true) {
    const pose = {
      lon: home.lon - angle - spin,
      lat: home.lat - pitch + (showingMarkets() ? 0 : .07 * Math.sin(seconds * .27)),
      roll: -.12
    };
    const projectPoint = !planet || (showingMarkets() && movePins) ? globeProjection(pose, width, height, radius) : null;
    drawGlobe(pose, projectPoint);
    if (showingMarkets()) {
      if (movePins) marketMap.position(projectPoint, market, width);
      return marketMap.draw(ctx, market, seconds, radius);
    }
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
      const progress = (seconds * .41 + .84 - row / 3) % 1;
      route(anchors[selected], p, colours[selected], progress, focused);
      if (focused) {
        for (const other of project.skills) {
          const index = areas.indexOf(other);
          if (index !== selected) route(anchors[index], p, colours[index], progress, true);
        }
      }
      // A signal arriving at a pin dissipates into a short ripple.
      if (progress < .27) {
        const fade = progress / .27;
        ctx.globalAlpha *= .75 * (1 - fade);
        ctx.beginPath();
        ctx.arc(p.x, p.y, (compact ? 16 : 18) + fade * 24, 0, tau);
        ctx.strokeStyle = colours[selected];
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      light(ctx, p.x, p.y, focused ? 52 : 35, `${colours[selected]}b0`);
      if (!movePins) return;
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
    if (showingMarkets()) {
      radius = Math.min(width * .44, height / 2 - 29);
    } else {
      const boxes = areas.map(area => area.getBoundingClientRect());
      compact = boxes[0].top === boxes[1].top;
      anchors = boxes.map(b => ({ x: b.x - box.x + b.width / 2, y: b.y - box.y + b.height / 2 }));
      inset = compact ? 27 : 30 + Math.max(...boxes.map(b => Math.min(b.right - box.left, box.right - b.left)));
      radius = compact ? Math.min(width * .41, height / 2 - 77) : Math.min(width / 2 - 100, height / 2 - 29);
    }
    globe.style.setProperty("--radius", `${radius}px`);
    if (!planet) background(ratio);
    planet?.resize(width, height, radius, ratio);
    draw();
    startAnimation();
  }

  // Keep the WebGL dependency off the initial page load. The transparent
  // route overlay remains the same pointer target across renderer changes.
  function fallback() {
    planet?.dispose();
    planet = null;
    resize();
  }
  async function loadPlanet() {
    const land = new Image();
    land.src = "../../assets/diagrams/land.png";
    land.decode().then(() => {
      buildSurface(land);
      if (!planet && width && !stage.hidden) draw();
    }).catch(() => {}); // Local file URLs may not allow reading canvas pixels.
    if (typeof createSkillsGlobe !== "function") return;
    try {
      planet = await createSkillsGlobe(land);
      if (!planet) return;
      planet.canvas.addEventListener("webglcontextlost", fallback, { once: true });
      canvas.after(planet.canvas);
      resize();
    } catch {
      fallback();
    }
  }

  // One clock for the surface, orbits and routes. Only turns and direct
  // manipulation update DOM positions; ambient frames run at about 30 fps.
  function animate(now) {
    frame = requestAnimationFrame(animate);
    const delta = lastFrame == null ? 0 : now - lastFrame;
    if (!flight && lastFrame != null && delta < 32) return;
    lastFrame = now;
    const elapsed = Math.min(delta, 80) / 1000;
    seconds += elapsed;
    // One turn every 42 seconds, independent of frame rate and project pins.
    if (!showingMarkets()) spin += elapsed * tau / 42;
    const turning = !!flight;
    if (flight) {
      const t = Math.min(1, Math.max(0, now - flight.start) / flight.duration);
      const ease = 1 - (1 - t) ** 3;
      angle = flight.from + flight.distance * ease;
      pitch = flight.tilt + flight.rise * ease + .075 * Math.sin(Math.PI * t);
      if (t === 1) flight = null;
    }
    draw(turning);
  }

  function canAnimate() {
    return moving && visible && width && !stage.hidden && !drag?.moved;
  }

  function startAnimation() {
    if (frame == null && canAnimate()) frame = requestAnimationFrame(animate);
  }

  function stopAnimation() {
    cancelAnimationFrame(frame);
    frame = lastFrame = null;
    flight = null;
    pointer = null;
  }

  function destination() {
    if (!showingMarkets()) return { angle: -selected * step, pitch: 0 };
    const centre = marketMap.centre(market);
    return { angle: home.lon - centre.lon, pitch: home.lat - centre.lat };
  }

  function settle() {
    ({ angle, pitch } = destination());
    if (width && !stage.hidden) draw();
  }

  function pauseMap() {
    stopTour();
    // Finish a turn immediately so every label is legible while paused.
    if (flight) settle();
    stopAnimation();
  }

  function turn(duration = 800) {
    stopAnimation();
    if (!canAnimate()) return settle();
    const target = destination();
    const delta = target.angle - angle;
    const distance = Math.atan2(Math.sin(delta), Math.cos(delta));
    flight = { start: performance.now(), duration, from: angle, tilt: pitch, distance, rise: target.pitch - pitch };
    startAnimation();
  }

  function select(index) {
    if (showingMarkets()) {
      market = (index % markets.length + markets.length) % markets.length;
      marketMap.select(market);
      explorer.style.setProperty("--active", "#ffcf94");
      for (const project of projects) project.pin.hidden = true;
      emphasize(null);
      turn();
      return;
    }
    selected = (index % areas.length + areas.length) % areas.length;
    const area = areas[selected];
    for (const button of areas) button.setAttribute("aria-pressed", button === area);
    explorer.style.setProperty("--active", colours[selected]);
    const number = n => String(n).padStart(2, "0");
    heading.querySelector("p").textContent = `${number(selected + 1)} / ${number(areas.length)} · ${area.dataset.domain}`;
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
    if (remaining || !moving) return stopTour();
    remaining = choices().length;
    tour.setAttribute("aria-pressed", "true");
    tour.querySelector("span").textContent = "Pause tour";
    const interval = showingMarkets() ? 3400 : 6500;
    tour.style.setProperty("--interval", `${interval}ms`);
    function advance() {
      if (remaining === 1) return stopTour();
      remaining--;
      select(current() + 1);
      updateLink();
      timer = setTimeout(advance, interval);
    }
    timer = setTimeout(advance, interval);
  }

  function setMotion(enabled) {
    moving = enabled;
    motion.setAttribute("aria-checked", moving);
    explorer.classList.toggle("in-motion", moving);
    tour.hidden = !moving;
    if (moving) startAnimation();
    else pauseMap();
  }

  function navigate(index) {
    stopTour();
    select(index);
    updateLink();
  }
  for (const group of [areas, markets]) {
    for (const [index, button] of group.entries()) {
      if (group === areas) {
        button.style.setProperty("--tone", colours[index]);
        button.setAttribute("aria-controls", "skill-detail");
      }
      button.addEventListener("click", () => navigate(index));
      button.addEventListener("keydown", event => {
        const keys = {
          ArrowLeft: index - 1, ArrowUp: index - 1, ArrowRight: index + 1, ArrowDown: index + 1,
          Home: 0, End: group.length - 1
        };
        if (!(event.key in keys)) return;
        event.preventDefault();
        navigate(keys[event.key]);
        group[current()].focus();
      });
    }
  }
  for (const button of stage.querySelectorAll("[data-turn]")) {
    const direction = Number(button.dataset.turn);
    button.addEventListener("click", () => {
      if (!direction) {
        angle += spin;
        spin = 0;
      }
      navigate(direction ? current() + direction : 0);
    });
  }
  motion.addEventListener("click", () => {
    if (window.cvMotion?.setGlobe) window.cvMotion.setGlobe(!moving);
    else setMotion(!moving);
  });
  window.cvMotion?.addEventListener("globechange", () => setMotion(window.cvMotion.globe));
  tour.addEventListener("click", play);
  explorer.addEventListener("focusin", event => {
    if (event.target !== tour) stopTour();
  });

  // Allow a swipe to start on either a label or the globe. Only a tap
  // should open a link; vertical touch scrolling stays with the browser.
  canvas.addEventListener("pointermove", event => {
    if (moving && !drag && event.pointerType === "mouse") pointer = { x: event.offsetX, y: event.offsetY };
    const target = showingMarkets() && !drag && marketMap.hit(event.offsetX, event.offsetY) !== -1;
    canvas.style.cursor = target ? "pointer" : "";
  });
  canvas.addEventListener("pointerleave", () => { pointer = null; });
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
      drag.pitch = pitch;
      draggedLink = event.target.closest("a");
      stopAnimation();
      emphasize(null);
      globe.classList.add("dragging");
    }
    angle = drag.angle + distance / radius;
    pitch = Math.max(-.36, Math.min(.36, drag.pitch + (drag.y - event.clientY) / radius));
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => draw());
  });
  globe.addEventListener("pointercancel", event => {
    if (drag?.id !== event.pointerId) return;
    const { moved } = drag;
    drag = null;
    globe.classList.remove("dragging");
    if (moved) turn();
  });
  globe.addEventListener("lostpointercapture", event => {
    if (drag?.id !== event.pointerId) return;
    const { moved, angle: start, x, y } = drag;
    drag = null;
    if (moved) {
      globe.classList.remove("dragging");
      if (showingMarkets()) {
        const change = angle - start;
        navigate(market - (Math.abs(change) > .24 ? Math.sign(change) : 0));
      } else navigate(Math.round(-angle / step));
    } else if (showingMarkets()) {
      // WebKit reports (0, 0) on lostpointercapture. Hit-test the original tap.
      const box = canvas.getBoundingClientRect();
      const index = marketMap.hit(x - box.x, y - box.y);
      if (index !== -1) navigate(index);
    }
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
    if (location.hash === "#project-index") return ["index"];
    if (location.hash === "#seek-markets") return ["markets"];
    if (location.hash === "#capabilities") return ["globe"];
    const index = areas.findIndex((_, i) => location.hash === fragment(i));
    if (index !== -1) return ["globe", index];
  }
  function alignMap(behavior) {
    // On a phone, fit the market choices and globe in the same view.
    const compactMarkets = showingMarkets() && matchMedia("(max-width: 980px)").matches;
    const target = compactMarkets ? map : map.closest("section");
    target.scrollIntoView({ behavior });
  }
  const initial = linkedView();
  setMotion(moving);
  showMap(...(initial || ["globe"]));
  if (initial) window.addEventListener("load", () => alignMap("instant"), { once: true });
  window.addEventListener("hashchange", () => {
    stopTour();
    const view = linkedView();
    if (view) {
      showMap(...view);
      if (!find.hidden) search.focus({ preventScroll: true });
      // Only travel between sections. Keep controls steady on a view change.
      alignMap(visible ? "instant" : "auto");
    }
  });
  document.querySelector(".map-shortcut").hidden = false;
  document.querySelector(".map-suffix").hidden = false;
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  for (const area of areas) observer.observe(area);
  function visibility(onScreen) {
    visible = onScreen && !document.hidden;
    if (!visible) {
      pauseMap();
    } else if (!played && width) {
      played = true;
      if (moving) {
        angle -= showingMarkets() ? .38 : 1.35;
        turn(1500);
      }
    } else startAnimation();
  }
  function checkVisibility() {
    const box = canvas.getBoundingClientRect();
    const viewportHeight = Math.min(box.bottom, innerHeight) - Math.max(box.top, 0);
    visibility(box.height > 0 && viewportHeight >= .25 * box.height);
  }
  if ("IntersectionObserver" in window) {
    // A direct fragment can queue both the initial offscreen state and the
    // jump into view before the browser delivers the first batch.
    new IntersectionObserver((entries, observer) => {
      if (!entries.at(-1).isIntersecting) return;
      observer.disconnect();
      loadPlanet();
    }, { rootMargin: "800px" }).observe(canvas);
    new IntersectionObserver(entries => visibility(entries.at(-1).intersectionRatio >= .25), { threshold: .25 }).observe(canvas);
  } else {
    loadPlanet();
    checkVisibility();
    window.addEventListener("scroll", checkVisibility, { passive: true });
    window.addEventListener("resize", checkVisibility);
  }
  document.addEventListener("visibilitychange", checkVisibility);
})();
