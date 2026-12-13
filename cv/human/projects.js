(() => {
  "use strict";

  const list = document.querySelector(".project-tabs");
  const tabs = [...list.querySelectorAll('[role="tab"]')];
  const panels = tabs.map(tab => document.getElementById(tab.getAttribute("aria-controls")));
  const linked = () => panels.findIndex(panel => `#${panel.id}` === location.hash);

  function show(index) {
    tabs.forEach((tab, i) => {
      const active = index === i;
      tab.setAttribute("aria-selected", active);
      tab.tabIndex = active ? 0 : -1;
      panels[i].classList.toggle("current", active);
    });
  }

  function select(index) {
    show(index);
    // Keep a shared project link current without adding history on every arrow press.
    history.replaceState(history.state, "", `#${panels[index].id}`);
  }

  tabs.forEach((tab, index) => {
    const panel = panels[index];
    panel.setAttribute("role", "tabpanel");
    panel.setAttribute("aria-labelledby", tab.id);
    panel.tabIndex = 0;
    tab.addEventListener("click", () => select(index));
    tab.addEventListener("keydown", event => {
      let next;
      switch (event.key) {
        case "Home": next = 0; break;
        case "End": next = tabs.length - 1; break;
        case "ArrowLeft": next = (index + tabs.length - 1) % tabs.length; break;
        case "ArrowRight": next = (index + 1) % tabs.length; break;
        default: return;
      }
      event.preventDefault();
      select(next);
      tabs[next].focus();
    });
  });

  show(Math.max(0, linked()));
  list.hidden = false;

  const scenes = document.querySelector(".scene-switch");
  const choices = scenes.querySelectorAll("button");
  for (const choice of choices) {
    choice.addEventListener("click", () => {
      for (const button of choices) {
        const active = button === choice;
        button.setAttribute("aria-pressed", active);
        const scene = document.getElementById(button.getAttribute("aria-controls"));
        scene.setAttribute("display", active ? "inline" : "none");
        document.getElementById(`${scene.id}-photo`).hidden = !active;
      }
    });
  }
  scenes.hidden = false;

  window.addEventListener("hashchange", () => {
    const index = linked();
    if (index === -1) return;
    show(index);
    // The browser couldn't focus a hidden panel when following its fragment.
    panels[index].focus({ preventScroll: true });
  });
})();
