(() => {
  "use strict";

  const demo = document.getElementById("reranking");
  const weight = demo.querySelector("#weight");
  const output = demo.querySelector("output");
  const list = demo.querySelector(".new-order");
  const plot = demo.querySelector(".rank-view svg");
  const insight = demo.querySelector(".rank-insight");
  const jobs = [...demo.querySelectorAll(".query-order li")].map((item, index) => {
    // Keep the full curve under the pointer while a separate highlight
    // travels over it. A dashed hit target would retrigger pointerenter.
    const line = document.createElementNS(plot.namespaceURI, "path");
    const glint = document.createElementNS(plot.namespaceURI, "use");
    line.id = `rank-curve-${index}`;
    line.setAttribute("pathLength", 1);
    line.setAttribute("vector-effect", "non-scaling-stroke");
    glint.setAttribute("href", `#${line.id}`);
    plot.append(line, glint);
    const row = document.createElement("li");
    row.tabIndex = 0;
    row.innerHTML = `<div><strong></strong><span class="sr-only">Originally number ${index + 1}.</span><span class="match-skills"></span></div>
      <span class="rank-score"><span class="sr-only">Score: </span><b></b></span>`;
    const name = item.textContent;
    row.querySelector("strong").textContent = name;
    const skills = item.dataset.skills.split(",");
    const labels = row.querySelector(".match-skills");
    for (const skill of skills) {
      if (labels.childElementCount) labels.append(" · ");
      const label = document.createElement("span");
      label.textContent = skill;
      labels.append(label);
    }
    return {
      item, name, skills, row, line, glint, labels, index,
      base: Number(item.dataset.score), position: index, rank: index
    };
  });

  // Trace either end of a curve back to the same job after any reordering.
  function trace(active) {
    for (const job of jobs) {
      for (const part of [job.item, job.line, job.row]) part.classList.toggle("traced", job === active);
    }
  }
  for (const job of jobs) {
    for (const part of [job.item, job.line, job.row]) {
      part.addEventListener("pointerenter", () => trace(job));
      part.addEventListener("pointerleave", () => trace(jobs.find(j => j.row === document.activeElement)));
    }
    job.row.addEventListener("focus", () => trace(job));
    job.row.addEventListener("blur", () => trace(null));
  }

  let frame;
  // Wait for the plot to come into view on a long scroll from the introduction.
  const entrance = window.IntersectionObserver && new IntersectionObserver(entries => {
    if (demo.open && entries.at(-1).intersectionRatio >= .5) move();
  }, { threshold: .5 });

  function draw(job) {
    const from = 100 * job.index + 50;
    const to = 100 * job.position + 50;
    job.line.setAttribute("d", `M0 ${from}C45 ${from} 55 ${to} 100 ${to}`);
    job.row.style.transform = `translateY(${100 * (job.position - job.rank)}%)`;

    // Fade the lower-ranked label as two rows cross so the text stays legible.
    let space = 1;
    for (const other of jobs) {
      if (other.rank < job.rank) space = Math.min(space, Math.abs(job.position - other.position));
    }
    job.row.style.opacity = Math.max(0, (space - .75) * 4);
  }

  function move() {
    entrance?.disconnect();
    cancelAnimationFrame(frame);
    const positions = jobs.map(job => job.position);
    const start = performance.now();
    function step(now) {
      const t = window.cvMotion?.enabled ? Math.min(1, Math.max(0, (now - start) / 600)) : 1;
      const progress = t * t * (3 - 2 * t);
      for (const job of jobs) {
        const previous = positions[job.index];
        job.position = previous + (job.rank - previous) * progress;
      }
      jobs.forEach(draw);
      if (t < 1) frame = requestAnimationFrame(step);
    }
    step(start);
  }

  function explain(winner, percent) {
    if (percent === 0) return `At 0%, search alone determines the order. ${winner.name} leads.`;
    if (percent === 100) return `At 100%, only shared skills count. ${winner.name} leads regardless of the search score.`;
    if (winner.index === 0) return `${winner.name} still leads. Increase the weight to favour shared skills.`;
    return `${winner.name} rises from #${winner.index + 1} to #1 because all three skills match.`;
  }

  function rank() {
    const interest = demo.querySelector("input:checked").value;
    const viewed = jobs.find(job => job.item.dataset.interest === interest);
    const percent = weight.valueAsNumber;
    output.value = `${percent}%`;
    weight.setAttribute("aria-valuetext", output.value);
    for (const job of jobs) {
      const matches = job.skills.filter(skill => viewed.skills.includes(skill));
      // Illustrative blend, not the production JobsDB scoring function.
      job.score = job.base * (100 - percent) / 100 + percent * matches.length / job.skills.length;
      job.row.querySelector("b").textContent = job.score.toFixed(1);
      for (const label of job.labels.children) {
        label.classList.toggle("shared", percent > 0 && matches.includes(label.textContent));
      }
    }

    const ranked = [...jobs].sort((a, b) => b.score - a.score || a.index - b.index);
    const changed = ranked.some((job, i) => job.rank !== i);
    for (const [i, job] of ranked.entries()) {
      job.rank = i;
      for (const node of [job.item, job.line, job.row]) node.classList.toggle("leading", i === 0);
    }
    const opening = !list.childElementCount;
    if (changed || opening) {
      list.replaceChildren(...ranked.map(job => job.row));
      plot.append(ranked[0].line, ranked[0].glint);
      if (opening && entrance && window.cvMotion?.enabled) {
        jobs.forEach(draw);
        entrance.observe(plot);
      } else {
        move();
      }
    }

    const explanation = explain(ranked[0], percent);
    if (insight.textContent !== explanation) insight.textContent = explanation;
    demo.querySelector(".rank-formula").textContent =
      `${viewed.name}: ${100 - percent}% × ${viewed.base} (search) + ${percent}% × 100 (activity) = ${viewed.score.toFixed(1)}.`;
  }

  demo.querySelector("summary span").textContent = "Try Personalised AI Search";
  demo.querySelector(".rank-fallback").hidden = true;
  demo.querySelector(".rank-body").hidden = false;
  demo.addEventListener("input", rank);
  window.cvMotion?.addEventListener("change", () => {
    if (!window.cvMotion.enabled && demo.open) move();
  });
  demo.addEventListener("toggle", () => {
    if (demo.open) {
      rank();
    } else {
      entrance?.disconnect();
      cancelAnimationFrame(frame);
      trace(null);
      list.replaceChildren();
      for (const job of jobs) job.position = job.index;
    }
  });

  function openExample() {
    if (location.hash === "#reranking") demo.open = true;
  }
  // Following the same link after closing the demo does not fire hashchange.
  for (const link of document.querySelectorAll('a[href="#reranking"]')) {
    link.addEventListener("click", () => { demo.open = true; });
  }
  window.addEventListener("hashchange", openExample);
  openExample();
})();
