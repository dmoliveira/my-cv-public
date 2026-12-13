(() => {
  "use strict";

  const menu = document.querySelector(".formats-menu");
  const summary = menu.querySelector("summary");
  const printButton = menu.querySelector("[data-action='print']");

  function closeMenu() {
    menu.open = false;
    summary.focus({ preventScroll: true });
  }

  for (const event of ["click", "focusin"]) {
    document.addEventListener(event, (e) => {
      if (menu.open && !menu.contains(e.target)) menu.open = false;
    });
  }
  menu.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeMenu();
  });

  document.querySelectorAll("[data-track]").forEach((element) => {
    element.addEventListener("click", () => {
      if (typeof window.gtag === "function") {
        window.gtag("event", "cv_action", { action_name: element.dataset.track });
      }
    });
  });

  printButton.hidden = false;
  printButton.addEventListener("click", () => {
    closeMenu();
    window.print();
  });

  const career = document.querySelector(".career-toggle");
  if (career) {
    career.hidden = false;
    career.addEventListener("click", () => {
      const expand = career.getAttribute("aria-expanded") === "false";
      career.setAttribute("aria-expanded", expand);
      career.querySelector("span").textContent = expand ? "Hide details" : "Show details";
    });
  }

  const links = Array.from(document.querySelectorAll(".nav-links a"));
  const sections = links.map((link) => document.getElementById(link.hash.slice(1)));
  const bar = document.querySelector(".site-nav");
  let current = -1;
  let pending = false;

  function highlightSection() {
    pending = false;
    // Include the heading when a reader centres a chart or the globe on a tall screen.
    const marker = bar.offsetHeight + Math.min(120, Math.max(54, innerHeight * .12));
    let active = -1;
    sections.forEach((section, index) => {
      if (section.getBoundingClientRect().top <= marker) active = index;
    });
    if (window.cvMotion?.enabled) {
      const distance = document.documentElement.scrollHeight - innerHeight;
      bar.style.setProperty("--read", distance > 0 ? Math.min(1, Math.max(0, scrollY / distance)) : 0);
    }
    if (active === current) return;
    links[current]?.removeAttribute("aria-current");
    links[active]?.setAttribute("aria-current", "location");
    current = active;
  }

  function scheduleUpdate() {
    if (!pending) window.requestAnimationFrame(highlightSection);
    pending = true;
  }

  window.addEventListener("scroll", scheduleUpdate, { passive: true });
  window.addEventListener("resize", scheduleUpdate);
  window.addEventListener("load", scheduleUpdate);
  // Expanding a demo or filtering projects also changes the reading distance.
  if (window.cvMotion) {
    window.cvMotion.addEventListener("change", scheduleUpdate);
    if ("ResizeObserver" in window) new ResizeObserver(scheduleUpdate).observe(document.body);
  }
  scheduleUpdate();
})();
