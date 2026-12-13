// The system preference takes priority. The page switch can also opt out on
// this device, including when navigating between the two recruiter CVs.
window.cvMotion = (() => {
  "use strict";

  const motion = new EventTarget();
  const system = matchMedia("(prefers-reduced-motion: reduce)");
  const toggle = document.querySelector(".page-motion");
  const key = "diego-cv-motion";
  let paused = false;

  function sync() {
    const enabled = !system.matches && !paused;
    document.documentElement.toggleAttribute("data-still", paused);
    if (toggle) {
      toggle.hidden = system.matches;
      toggle.setAttribute("aria-checked", enabled);
    }
    if (motion.enabled === enabled) return;
    motion.enabled = enabled;
    motion.dispatchEvent(new Event("change"));
  }

  function restore() {
    try { paused = localStorage.getItem(key) === "off"; } catch { /* Storage is optional offline. */ }
    sync();
  }
  toggle?.addEventListener("click", () => {
    paused = !paused;
    try { localStorage.setItem(key, paused ? "off" : "on"); } catch { /* Keep the in-page choice. */ }
    sync();
  });
  system.addEventListener("change", sync);
  window.addEventListener("pageshow", event => { if (event.persisted) restore(); });
  restore();
  return motion;
})();

(() => {
  "use strict";

  // Start only after the saved preference is known. Keep past entrances
  // consumed when a reader turns motion back on halfway down the page.
  const intro = document.querySelector(".atlas, .identity");
  if (window.cvMotion.enabled) intro?.classList.add("introduce");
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

  // Keep the actual pointer native. Only the small companion and the light
  // inside the current card need a frame, and only while the mouse moves.
  const mouse = matchMedia("(any-hover: hover) and (any-pointer: fine) and (forced-colors: none)");
  const spark = document.createElement("span");
  spark.className = "pointer-spark print-secondary";
  spark.setAttribute("aria-hidden", "true");
  const surfaces = ".proof-card, .career-route a, .project-links li, .result, .recording, .version-grid li, [data-glow]";
  let frame, idle, latest, surface;

  function light(card) {
    if (surface === card) return;
    surface?.classList.remove("lit");
    surface = card;
    surface?.classList.add("lit");
  }

  function clear() {
    if (!latest) return;
    cancelAnimationFrame(frame);
    clearTimeout(idle);
    frame = latest = null;
    spark.classList.remove("visible", "active");
    light(null);
  }

  function paint() {
    frame = null;
    const { target, clientX: x, clientY: y } = latest;
    if (!target.isConnected || target.closest("input, textarea, select, [contenteditable], canvas, .globe, dialog")) return clear();
    const action = target.closest("a[href], button, summary, .rank-controls fieldset label");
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

  function move(event) {
    if (event.pointerType !== "mouse" || event.buttons) return clear();
    latest = event;
    if (frame == null) frame = requestAnimationFrame(paint);
  }

  function connect() {
    clear();
    if (mouse.matches && window.cvMotion.enabled) {
      document.body.append(spark);
      document.addEventListener("pointermove", move, { passive: true });
    } else {
      document.removeEventListener("pointermove", move);
      spark.remove();
    }
  }
  for (const card of document.querySelectorAll(surfaces)) card.classList.add("light-surface");
  for (const type of ["pointerleave", "pointercancel", "pointerdown", "keydown", "visibilitychange", "scroll"]) {
    document.addEventListener(type, clear, { passive: true });
  }
  window.addEventListener("blur", clear);
  mouse.addEventListener("change", connect);
  window.cvMotion.addEventListener("change", connect);
  connect();
})();
