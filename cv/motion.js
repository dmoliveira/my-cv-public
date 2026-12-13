// Start with the system preference. A reader can opt in on this site, or
// animate just the globe, without changing settings for other websites.
window.cvMotion = (() => {
  "use strict";

  const motion = new EventTarget();
  const system = matchMedia("(prefers-reduced-motion: reduce)");
  const toggle = document.querySelector(".page-motion");
  const pageKey = "diego-cv-motion";
  const globeKey = "diego-cv-globe";
  let page, globe;

  function read(key) {
    try {
      const value = localStorage.getItem(key);
      if (value === "on" || value === "off") return value === "on";
    } catch { /* Storage is optional offline. */ }
  }

  function save(key, value) {
    try {
      if (value == null) localStorage.removeItem(key);
      else localStorage.setItem(key, value ? "on" : "off");
    } catch { /* Keep the in-page choice. */ }
  }

  function sync() {
    const enabled = page ?? !system.matches;
    const spinning = globe ?? enabled;
    if (motion.enabled !== enabled) {
      motion.enabled = enabled;
      document.documentElement.toggleAttribute("data-motion", enabled);
      toggle?.setAttribute("aria-checked", enabled);
      motion.dispatchEvent(new Event("change"));
    }
    if (motion.globe !== spinning) {
      motion.globe = spinning;
      motion.dispatchEvent(new Event("globechange"));
    }
  }

  function restore() {
    page = read(pageKey);
    globe = read(globeKey);
    sync();
  }

  function setPage(enabled) {
    // An ordinary on setting follows future system changes. An explicit
    // opt-in under Reduce Motion overrides the system on subsequent visits.
    page = enabled && !system.matches ? undefined : enabled;
    globe = undefined;
    save(pageKey, page);
    save(globeKey, globe);
    sync();
  }
  motion.setGlobe = enabled => {
    globe = enabled === motion.enabled ? undefined : enabled;
    save(globeKey, globe);
    sync();
  };
  if (toggle) {
    toggle.hidden = false;
    toggle.addEventListener("click", () => setPage(!motion.enabled));
  }
  system.addEventListener("change", sync);
  window.addEventListener("pageshow", event => { if (event.persisted) restore(); });

  // An explicit preview link also works for readers with Reduce Motion on.
  // Consume it once so a later pause survives refreshes and shared fragments.
  const url = new URL(location.href);
  if (url.searchParams.get("motion") === "on") {
    setPage(true);
    url.searchParams.delete("motion");
    try { history.replaceState(history.state, "", url); } catch { /* Local file URL. */ }
  } else restore();
  return motion;
})();

(() => {
  "use strict";

  // Start only after the saved preference is known. Keep past entrances
  // consumed when a reader turns motion back on halfway down the page.
  const intro = document.querySelector(".atlas, .identity");
  const introduce = () => intro?.classList.add("introduce");
  if (window.cvMotion.enabled) introduce();
  else window.cvMotion.addEventListener("change", introduce, { once: true });
  window.cvMotion.addEventListener("change", () => {
    if (window.cvMotion.enabled) return;
    intro?.classList.remove("introduce");
    for (const item of document.querySelectorAll(".arrived:not(.project-viewer)")) item.classList.remove("arrived");
  });

  // Content remains visible even if the browser cannot observe entrances.
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        if (window.cvMotion.enabled || target.matches(".project-viewer")) target.classList.add("arrived");
      }
    });
    const entrances = [
      ".proof-value", ".section-heading", ".career-route", ".experience-header h3", ".framework",
      ".project-viewer", ".project-links li", ".capability-card", ".compact-card > h3", ".recording",
      ".closing-cta", ".role-header h2", ".print-page > h2", ".version-grid li", "[data-reveal]"
    ];
    for (const element of document.querySelectorAll(entrances.join(","))) observer.observe(element);
  }

  // Keep the slow hero signals local to their section, including on a
  // direct visit to a project further down the page.
  if (intro?.matches(".hero-top") && "IntersectionObserver" in window) {
    new IntersectionObserver(entries => {
      intro.classList.toggle("in-view", entries.at(-1).isIntersecting);
    }).observe(intro);
  }
})();

(() => {
  "use strict";

  // The browser draws the pointer at its real hotspot. The companion owns
  // one small SVG, three trailing points and one reusable click ripple.
  const mouse = matchMedia("(any-hover: hover) and (any-pointer: fine) and (forced-colors: none)");
  const actions = "a[href], button, summary, .rank-controls fieldset label";
  const native = "input, textarea, select, [contenteditable], canvas, .globe, dialog";
  const spark = document.createElement("span");
  spark.className = "pointer-spark print-secondary";
  spark.setAttribute("aria-hidden", "true");
  spark.innerHTML = `<svg viewBox="-60 -60 120 120" aria-hidden="true">
    <linearGradient id="pointer-light" gradientUnits="userSpaceOnUse">
      <stop stop-color="#27baff"/><stop offset=".48" stop-color="#605bfa"/>
      <stop offset="1" stop-color="#b25aff" stop-opacity=".16"/>
    </linearGradient>
    <path fill="none" stroke="url(#pointer-light)" stroke-width="2" stroke-linecap="round"/>
    <circle r="2.2" fill="#ad6bff" stroke="white" stroke-width=".9"/>
  </svg>`;
  const trail = spark.firstElementChild;
  const [gradient, line, dot] = trail.children;
  const pulse = document.createElement("span");
  pulse.className = "pointer-pulse print-secondary";
  pulse.setAttribute("aria-hidden", "true");
  const surfaces = ".proof-card, .career-route a, .reading-routes a, .project-links li, .result, .recording, .version-grid li, [data-glow]";
  let frame, idle, latest, surface, lastTime, ripple, moved;
  let points = [];

  function light(card) {
    if (surface === card) return;
    surface?.classList.remove("lit");
    surface = card;
    surface?.classList.add("lit");
  }

  function clear() {
    ripple?.cancel();
    if (!latest) return;
    cancelAnimationFrame(frame);
    clearTimeout(idle);
    frame = latest = lastTime = null;
    points = [];
    trail.style.opacity = 0;
    spark.classList.remove("visible", "active");
    light(null);
  }

  function place({ target, clientX: x, clientY: y }) {
    const action = target.closest(actions);
    light(target.closest(".light-surface"));
    if (surface) {
      const box = surface.getBoundingClientRect();
      surface.style.setProperty("--light-at", `${x - box.left}px ${y - box.top}px`);
    }
    spark.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    spark.classList.add("visible");
    spark.classList.toggle("active", !!action);
    clearTimeout(idle);
    if (!action) idle = setTimeout(clear, 550);
  }

  function paint(now) {
    frame = null;
    const { target, clientX: x, clientY: y } = latest;
    if (!target.isConnected) return clear();
    if (moved) {
      place(latest);
      moved = false;
    }
    // Dampen by elapsed time rather than by frame count. A warp across the
    // viewport can draw at most 54px, even on a slow device.
    const decay = Math.exp(-Math.max(1, now - (lastTime ?? now - 16)) / 27);
    lastTime = now;
    if (!points.length) points = Array.from({ length: 3 }, () => ({ x, y }));
    let head = { x, y };
    for (const point of points) {
      const dx = point.x - head.x, dy = point.y - head.y;
      const lag = Math.min(decay, 18 / Math.hypot(dx, dy));
      point.x = head.x + dx * lag;
      point.y = head.y + dy * lag;
      head = point;
    }
    const dx = head.x - x, dy = head.y - y;
    const length = Math.hypot(dx, dy);
    if (length < .5) {
      trail.style.opacity = 0;
      lastTime = null;
      return;
    }
    trail.style.opacity = Math.min(.9, length / 24);
    gradient.setAttribute("x2", dx);
    gradient.setAttribute("y2", dy);
    line.setAttribute("d", `M0 0C${points.map(p => `${p.x - x} ${p.y - y}`).join(" ")}`);
    dot.setAttribute("cx", dx);
    dot.setAttribute("cy", dy);
    frame = requestAnimationFrame(paint);
  }

  function move(event) {
    if (event.pointerType !== "mouse" || event.buttons || event.target.closest(native)) return clear();
    latest = event;
    moved = true;
    if (frame == null) frame = requestAnimationFrame(paint);
  }

  function press(event) {
    clear();
    if (event.pointerType !== "mouse" || event.button || event.target.closest(native) || !event.target.closest(actions)) return;
    pulse.style.left = `${event.clientX}px`;
    pulse.style.top = `${event.clientY}px`;
    ripple = pulse.animate([
      { opacity: 1, transform: "scale(.28) rotate(-15deg)" },
      { opacity: 0, transform: "scale(1.25) rotate(20deg)" }
    ], { duration: 440, easing: "cubic-bezier(.17,.71,.25,1)" });
  }

  function connect() {
    clear();
    if (mouse.matches && window.cvMotion.enabled) {
      document.body.append(spark, pulse);
      document.addEventListener("pointermove", move, { passive: true });
      document.addEventListener("pointerdown", press, { passive: true });
    } else {
      document.removeEventListener("pointermove", move);
      document.removeEventListener("pointerdown", press);
      spark.remove();
      pulse.remove();
    }
  }
  for (const card of document.querySelectorAll(surfaces)) card.classList.add("light-surface");
  for (const type of ["pointerleave", "pointercancel", "keydown", "visibilitychange", "scroll"]) {
    document.addEventListener(type, clear, { passive: true });
  }
  window.addEventListener("blur", clear);
  mouse.addEventListener("change", connect);
  window.cvMotion.addEventListener("change", connect);
  connect();
})();
