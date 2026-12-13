// Project a small set of geographic points with the same rotation, perspective
// and horizon as the WebGL mesh. The canvas renderer uses this transform too.
function globeProjection({ lon, lat, roll }, width, height, radius) {
  const east = Math.sin(lon), front = Math.cos(lon);
  const north = Math.sin(lat), level = Math.cos(lat);
  const sin = Math.sin(roll), cos = Math.cos(roll);
  return ({ x, y, z }) => {
    const horizontal = x * front - z * east;
    const forward = x * east + z * front;
    const vertical = y * level - forward * north;
    const depth = y * north + forward * level;
    const scale = radius * 4 / (4 - depth);
    return {
      x: width / 2 + (horizontal * cos - vertical * sin) * scale,
      y: height / 2 - (vertical * cos + horizontal * sin) * scale,
      depth
    };
  };
}

function createMarketMap(globe, buttons) {
  const label = globe.querySelector(".market-label");
  const rad = Math.PI / 180;
  const places = buttons.map(button => ({
    name: button.textContent,
    lat: Number(button.dataset.lat) * rad,
    lon: Number(button.dataset.lon) * rad
  }));
  const base = places[0];
  const steps = 48;
  function point(lat, lon, r) {
    return { x: r * Math.cos(lat) * Math.sin(lon), y: r * Math.sin(lat), z: r * Math.cos(lat) * Math.cos(lon) };
  }

  // The city points represent markets. Fan out the arcs to Southeast Asia so
  // they remain distinct, keeping both endpoints on the geographic surface.
  const paths = places.map(place => {
    const north = place.lat - base.lat, east = place.lon - base.lon;
    const bend = north > .1 ? .75 * (east + .76 * north) : 0;
    return Array.from({ length: steps + 1 }, (_, i) => {
      const t = i / steps, lift = Math.sin(Math.PI * t);
      return point(base.lat + north * t, base.lon + east * t + bend * lift, 1 + (.09 + north * .16) * lift);
    });
  });
  let projected, labelX, markers = [];

  // Only camera moves and resizes change the projection. The ambient animation
  // follows these paths without re-measuring the label or moving hit targets.
  function position(project, index, width) {
    projected = paths.map(path => path.map(project));
    markers = projected.map(path => path[steps]);
    const { x, y, depth } = markers[index];
    // Place Asian labels over the Pacific, clear of the neighbouring dots.
    const below = places[index].lat < base.lat + .1;
    labelX = below ? x : width * .76;
    label.classList.toggle("below", below);
    label.style.left = `${labelX}px`;
    label.style.top = `${y}px`;
    label.hidden = depth < .25;
  }

  function draw(ctx, index, seconds, radius) {
    const copper = "#ffc382", mint = "#99ffde";
    ctx.save();
    ctx.lineCap = "round";
    for (let k = 1; k <= paths.length; k++) {
      const i = (index + k) % paths.length;
      if (!i) continue;
      const path = projected[i];
      if (markers[0].depth < .25 || markers[i].depth < .25) continue;
      const active = index === i;
      const colour = active ? copper : mint;
      ctx.globalAlpha = active ? 1 : index ? .38 : .83;
      ctx.beginPath();
      for (const p of path) ctx.lineTo(p.x, p.y);
      ctx.strokeStyle = "#00202999";
      ctx.lineWidth = active ? 5 : 3;
      ctx.stroke();
      ctx.strokeStyle = colour;
      ctx.lineWidth = active ? 2.4 : 1.15;
      ctx.stroke();

      const t = ((seconds * .33 + i * .39) % 1) * steps;
      const j = Math.floor(t);
      const a = path[j], b = path[j + 1];
      const x = a.x + (b.x - a.x) * (t - j), y = a.y + (b.y - a.y) * (t - j);
      ctx.shadowColor = colour;
      ctx.shadowBlur = 10;
      ctx.fillStyle = "#fff";
      ctx.beginPath();
      ctx.arc(x, y, active ? 3 : 1.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;
    }
    ctx.globalAlpha = 1;
    if (!label.hidden && !label.classList.contains("below")) {
      const { x, y } = markers[index];
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + 19, y - 19);
      ctx.lineTo(labelX, y - 19);
      ctx.strokeStyle = "#062831";
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.strokeStyle = copper;
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }
    // Selected point last so it stays visible in dense groups on small screens.
    for (let i = 1; i <= markers.length; i++) {
      const id = (i + index) % markers.length;
      const { x, y, depth } = markers[id];
      if (depth < .25) continue;
      const active = index === id;
      const size = active ? 6 : id === 0 ? 4.5 : Math.min(4, Math.max(2.9, radius * .017));
      ctx.strokeStyle = "#08262b";
      ctx.lineWidth = 1.6;
      ctx.fillStyle = active || id === 0 ? copper : "#edfff9";
      ctx.beginPath();
      ctx.arc(x, y, size, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      if (!active) continue;
      ctx.beginPath();
      ctx.arc(x, y, 10 + 2 * Math.sin(seconds * 3), 0, Math.PI * 2);
      ctx.strokeStyle = copper;
      ctx.stroke();
    }
    ctx.restore();
  }

  return {
    position,
    draw,
    select(index) {
      label.textContent = places[index].name;
      buttons.forEach((b, i) => b.setAttribute("aria-pressed", i === index));
    },
    // Keep the region in frame while moving closer to the chosen market.
    centre(index) {
      const { lon, lat } = places[index];
      return { lon: 132 * rad + .31 * (lon - 132 * rad), lat: -9 * rad + .32 * (lat + 9 * rad) };
    },
    hit(x, y) {
      let closest = -1, distance = 16;
      markers.forEach((p, i) => {
        const d = Math.hypot(x - p.x, y - p.y);
        if (p.depth >= .25 && d < distance) {
          distance = d;
          closest = i;
        }
      });
      return closest;
    }
  };
}
