(() => {
  "use strict";

  // Each animation is a short pass. The underlying HTML always contains the final values.
  // Watch the actual plot so reading a long caption doesn't use up its animation.
  const plots = document.querySelectorAll(".proof-value, [data-replay] > svg, .comparison, .gain-range, .filters");
  const observer = "IntersectionObserver" in window && new IntersectionObserver(entries => {
    for (const entry of entries) {
      const chart = entry.target.closest(".proof-card, [data-replay], .scenario");
      if (entry.intersectionRatio >= .6) chart.classList.add("animate");
      if (!entry.isIntersecting) chart.classList.remove("animate");
    }
  }, { threshold: [0, .6], rootMargin: "-75px 0px 0px" });
  if (observer) for (const plot of plots) observer.observe(plot);

  function replay(chart) {
    chart.classList.remove("animate");
    // Flush only on an explicit replay, so the same animation can start again.
    void chart.offsetWidth;
    chart.classList.add("animate");
  }

  for (const chart of document.querySelectorAll(".proof-card")) {
    // Let the current pass finish if the mouse crosses a newly visible card.
    const preview = () => {
      if (!window.cvMotion?.enabled) return;
      const running = chart.querySelector("svg").getAnimations({ subtree: true });
      if (!running.some(animation => animation.animationName)) replay(chart);
    };
    chart.addEventListener("pointerenter", event => {
      if (event.pointerType === "mouse") preview();
    });
    chart.addEventListener("focusin", preview);
  }

  for (const chart of document.querySelectorAll("[data-replay]")) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "replay print-secondary";
    button.title = `Replay ${chart.dataset.replay} animation`;
    button.setAttribute("aria-label", button.title);
    button.innerHTML = `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 4v6h6M3.5 10a8.5 8.5 0 1 1 .6 6"/>
      <path d="m11 9 4 3-4 3Z" fill="currentColor" stroke-width="1"/>
    </svg>`;
    button.addEventListener("click", () => replay(chart));
    chart.append(button);
  }

  // Illustrate the expected behaviour of an agent, not a live model run.
  const scenario = document.querySelector(".scenario");
  if (!scenario) return;
  const request = scenario.querySelector("select");
  const checks = scenario.querySelectorAll("button");
  const filters = [...scenario.querySelectorAll("[data-field]")].map(label => ({
    label, original: label.textContent
  }));

  function changeRequest() {
    for (const { label, original } of filters) {
      const changed = request.value === label.dataset.field;
      label.textContent = changed ? label.dataset.update : original;
      label.classList.toggle("changed", changed);
    }
  }

  function selectCheck(selected) {
    for (const check of checks) {
      const id = check.getAttribute("aria-controls");
      check.setAttribute("aria-pressed", check === selected);
      document.getElementById(id).hidden = check !== selected;
    }
    const route = `#${selected.getAttribute("aria-controls")}-route`;
    for (const line of scenario.querySelectorAll("use")) line.setAttribute("href", route);
  }

  for (const check of checks) {
    check.addEventListener("click", () => {
      selectCheck(check);
      replay(scenario);
    });
  }
  request.addEventListener("change", () => {
    changeRequest();
    replay(scenario);
  });
  changeRequest();
  selectCheck(scenario.querySelector('[aria-pressed="true"]'));
  scenario.hidden = false;
})();
