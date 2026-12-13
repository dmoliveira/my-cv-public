// The map owns the clock, navigation and accessible links. This optional
// WebGL layer only draws the planet and its orbits, behind the project routes.
async function createSkillsGlobe(land) {
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("webgl2", { alpha: true, antialias: true });
  if (!context) return;
  canvas.className = "planet";
  canvas.setAttribute("aria-hidden", "true");

  const terrain = new Image();
  terrain.src = "../../assets/diagrams/relief.webp";
  const library = new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.onload = resolve;
    script.onerror = reject;
    script.src = "../../assets/vendor/three.min.js";
    document.head.append(script);
  });
  await Promise.all([library, land.decode(), terrain.decode()]);
  if (context.isContextLost()) return;

  const renderer = new THREE.WebGLRenderer({ canvas, context, alpha: true });
  renderer.debug.onShaderError = () => { throw new Error("Globe shaders unavailable"); };
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, .1, 10);
  camera.position.z = 4;
  const mask = new THREE.Texture(land);
  const relief = new THREE.Texture(terrain);
  mask.needsUpdate = relief.needsUpdate = true;
  const time = { value: 0 };
  const accent = { value: new THREE.Color() };
  const cursor = { value: new THREE.Vector2() };
  const scale = { value: 1 };

  // Natural Earth relief is stored in luminance, populated places in inverse
  // alpha. Both move with the coast, including when a market is selected.
  const earth = new THREE.Mesh(new THREE.SphereGeometry(1, 144, 96), new THREE.ShaderMaterial({
    uniforms: { time, accent, cursor, coast: { value: mask }, terrain: { value: relief } },
    vertexShader: `
      varying vec2 mapUV;
      varying vec3 viewNormal, viewPosition;
      void main() {
        mapUV = uv;
        viewNormal = normalMatrix * normal;
        vec4 p = modelViewMatrix * vec4(position, 1.);
        viewPosition = p.xyz;
        gl_Position = projectionMatrix * p;
      }`,
    fragmentShader: `
      uniform sampler2D coast, terrain;
      uniform float time;
      uniform vec2 cursor;
      uniform vec3 accent;
      varying vec2 mapUV;
      varying vec3 viewNormal, viewPosition;

      void main() {
        vec3 n = normalize(viewNormal);
        vec3 eye = normalize(-viewPosition);
        float rim = 1. - max(0., dot(n, eye));
        vec3 sun = normalize(vec3(-.72, .76, .38));
        float day = smoothstep(-.34, .98, dot(n, sun));
        float glint = max(0., dot(n, normalize(sun + eye)));
        vec2 screen = 4. * viewPosition.xy / -viewPosition.z;
        vec2 delta = screen - cursor;
        float focus = exp(-11. * dot(delta, delta));
        vec4 field = texture2D(terrain, mapUV);
        float detail = field.r - .5;
        float land = texture2D(coast, mapUV).r;
        float coastDistance = texture2D(coast, mapUV, 1.85).r - land;
        vec3 jade = vec3(.38, .98, .84);
        vec3 gold = vec3(1., .61, .29);
        vec3 water = mix(vec3(.008, .054, .118), vec3(.018, .275, .312), day);
        vec3 earth = mix(vec3(.047, .26, .28), vec3(.41, .73, .59), day);
        earth += detail * mix(vec3(.34, .61, .6), vec3(1.25, .95, .77), day);
        water += vec3(.02, .31, .42) * detail;
        water += max(0., coastDistance) * vec3(.04, .61, .53);

        // Fine tidal contours echo the header. Fade them before they alias.
        float phase = mapUV.x * 6.2831853;
        float wave = mapUV.y * 64. + 3. * sin(3. * phase + 8. * mapUV.y)
          + 1.8 * cos(5. * phase - .19 * time) + 1.4 * sin(21. * mapUV.y + phase);
        float crest = pow(.5 + .5 * cos(wave * .56 - time * .29), 3.);
        float engraving = 1. - smoothstep(.015, .06 + .55 * fwidth(wave), abs(fract(wave) - .5));
        water += (.035 + .12 * crest) * engraving * jade * (1. - smoothstep(.12, .4, fwidth(wave)));
        vec3 colour = mix(water, earth, land);
        colour += abs(coastDistance) * mix(jade, vec3(1., .91, .68), day) * .57;
        colour += vec3(.64, .96, .91) * (pow(glint, 48.) * .18 + pow(glint, 7.) * .08) * (1. - .68 * land);
        vec2 grid = mapUV * vec2(24., 12.);
        vec2 lines = abs(fract(grid + .5) - .5) / max(fwidth(grid), vec2(.0001));
        colour += jade * .092 * (1. - smoothstep(.0, .8, min(lines.x, lines.y)));

        float lights = (1. - field.a) * 1.7 + (1. - texture2D(terrain, mapUV, 1.45).a);
        colour += lights * gold * (1.52 - 1.24 * day);
        colour += accent * focus * .2;
        vec3 air = mix(vec3(.12, .54, .88), jade, day);
        float dawn = pow(max(0., dot(n, normalize(vec3(-.63, .95, .29)))), 16.);
        colour += air * (.18 * rim * rim + .41 * pow(rim, 6.));
        colour += (gold * dawn * 1.7 + vec3(.62, .89, .96)) * pow(rim, 12.);
        gl_FragColor = vec4(colour, 1.);
      }`
  }));
  scene.add(earth);

  // Two inclined particle rings share geometry. The depth buffer hides
  // the far sides, including each moving light and its trailing particles.
  const ring = new THREE.BufferGeometry();
  const vertices = [];
  const count = 1536;
  for (let i = 0; i < count; i++) {
    const a = 2 * Math.PI * i / count;
    vertices.push(Math.cos(a), Math.sin(a), 0);
  }
  ring.setAttribute("position", new THREE.Float32BufferAttribute(vertices, 3));
  function orbit(speed, phase, tilt, colour) {
    const points = new THREE.Points(ring, new THREE.ShaderMaterial({
      uniforms: { time, scale, tint: colour, speed: { value: speed }, phase: { value: phase } },
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, premultipliedAlpha: true,
      vertexShader: `
        uniform float time, speed, phase, scale;
        varying float trail, head;
        void main() {
          float t = fract((time * speed + phase - float(gl_VertexID) / ${count}.) * 2.);
          trail = pow(1. - t, 8.);
          head = exp(-320. * min(t, 1. - t));
          vec4 p = modelViewMatrix * vec4(position, 1.);
          gl_Position = projectionMatrix * p;
          gl_PointSize = scale * (2.2 + 1.4 * trail + 20. * head) * 4. / -p.z;
        }`,
      fragmentShader: `
        uniform vec3 tint;
        varying float trail, head;
        void main() {
          vec2 pt = gl_PointCoord - .5;
          float r = dot(pt, pt);
          float glow = exp(-15. * r);
          float beam = (.31 + trail * .67) * exp(-24. * r);
          // Outside the sphere the CSS sky must show through the particle edges.
          float light = beam + head * glow * .33;
          float core = head * exp(-160. * r);
          gl_FragColor = vec4(tint * light + vec3(core), light + core);
        }`
    }));
    points.rotation.z = tilt;
    points.rotation.order = "ZXY";
    scene.add(points);
    return points;
  }
  const inner = orbit(.097, .82, .38, accent);
  const outer = orbit(.073, .59, -.49, { value: new THREE.Color(1., .64, .34) });

  let radius, width, height;
  return {
    canvas,
    resize(w, h, r, ratio) {
      width = w;
      height = h;
      radius = r;
      // Match the focal length used to project the HTML pins, in CSS pixels.
      camera.fov = 360 / Math.PI * Math.atan(h / (2 * r * camera.position.z));
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(Math.round(w * ratio), Math.round(h * ratio), false);
      scale.value = ratio * Math.max(.8, r / 200);
      inner.scale.setScalar(Math.min(1.26, .47 * w / r));
      outer.scale.setScalar(Math.min(1.34, .49 * w / r));
    },
    draw(seconds, pose, pointer, colour, markets) {
      time.value = seconds;
      accent.value.set(colour).convertLinearToSRGB();
      if (pointer) cursor.value.set((pointer.x - width / 2) / radius, (height / 2 - pointer.y) / radius);
      else cursor.value.set(3, 3);
      // SphereGeometry's prime meridian is +X. Match the overlay projection.
      earth.rotation.set(pose.lat, -Math.PI / 2 - pose.lon, pose.roll, "ZXY");
      inner.visible = outer.visible = !markets;
      inner.rotation.x = -1.16 + pose.lat + .075 * Math.sin(seconds * .28);
      outer.rotation.x = -1.31 + pose.lat - .1 * Math.sin(seconds * .22);
      renderer.render(scene, camera);
    },
    dispose() {
      mask.dispose();
      relief.dispose();
      earth.geometry.dispose();
      ring.dispose();
      for (const object of scene.children) object.material.dispose();
      renderer.dispose();
      canvas.remove();
    }
  };
}
