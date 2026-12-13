// The map owns the clock, navigation and accessible links. This optional
// WebGL layer only draws the planet and its orbits, behind the project routes.
async function createSkillsGlobe(sky) {
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("webgl2", { alpha: true, antialias: true });
  if (!context) return;
  canvas.className = "planet";
  canvas.setAttribute("aria-hidden", "true");

  const land = new Image();
  land.src = "../../assets/diagrams/land.png";
  const library = new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.onload = resolve;
    script.onerror = reject;
    script.src = "../../assets/vendor/three.min.js";
    document.head.append(script);
  });
  await Promise.all([library, land.decode()]);
  if (context.isContextLost()) return;

  const renderer = new THREE.WebGLRenderer({ canvas, context, alpha: true });
  renderer.debug.onShaderError = () => { throw new Error("Globe shaders unavailable"); };
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, .1, 10);
  camera.position.z = 4;
  const mask = new THREE.Texture(land);
  mask.needsUpdate = true;
  const time = { value: 0 };
  const accent = { value: new THREE.Color() };
  const cursor = { value: new THREE.Vector2() };
  const scale = { value: 1 };

  // Shade the ocean and the Natural Earth land mask in a single pass.
  // Derivatives soften the fine grid and stippling towards the horizon.
  const earth = new THREE.Mesh(new THREE.SphereGeometry(1, 144, 96), new THREE.ShaderMaterial({
    uniforms: { time, accent, cursor, coast: { value: mask } },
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
      uniform sampler2D coast;
      uniform float time;
      uniform vec2 cursor;
      uniform vec3 accent;
      varying vec2 mapUV;
      varying vec3 viewNormal, viewPosition;

      float stipple(vec2 cells) {
        float pixel = min(.6, max(fwidth(cells.x), fwidth(cells.y)));
        float dots = 1. - smoothstep(.26 - .45 * pixel, .26 + .45 * pixel, length(fract(cells) - .5));
        return mix(dots, .22, smoothstep(.27, .59, pixel));
      }

      void main() {
        vec3 n = normalize(viewNormal);
        vec3 eye = normalize(-viewPosition);
        float rim = 1. - max(0., dot(n, eye));
        float sun = smoothstep(-.55, .98, dot(n, normalize(vec3(-.7, .7, .45))));
        vec2 screen = 4. * viewPosition.xy / -viewPosition.z;
        vec2 delta = screen - cursor;
        float focus = exp(-11. * dot(delta, delta));
        float sweep = n.x - .38 * n.y - .93 * sin(time * .63);
        float band = exp(-26. * sweep * sweep);
        vec3 light = mix(vec3(.21, .48, 1.), mix(vec3(.15, 1., .88), accent, .35), sun);
        vec3 colour = mix(vec3(.012, .037, .118), vec3(.012, .20, .265), sun);

        vec2 grid = mapUV * vec2(24., 12.);
        vec2 lines = abs(fract(grid + .5) - .5) / fwidth(grid);
        colour += light * .13 * (1. - smoothstep(.0, .9, min(lines.x, lines.y)));
        float land = texture2D(coast, mapUV).r;
        float shore = abs(land - texture2D(coast, mapUV, 2.).r);
        float signal = stipple(mapUV * vec2(324., 162.));
        colour += land * (light * (.22 + .12 * band) + (.58 * light + .25 * accent) * signal);
        // Curved, low-intensity bands echo the contours in the page header.
        float phase = mapUV.x * 6.2831853;
        float wave = mapUV.y * 86. + 4. * sin(3. * phase + 8. * mapUV.y) + 2. * cos(5. * phase - .32 * time);
        float crest = pow(.5 + .5 * cos(.36 * wave + phase * 2. - time * .43), 3.);
        float current = stipple(vec2(mapUV.x * 216., wave));
        colour += light * (1. - land) * (.025 + .19 * crest) * current;
        colour += light * (.62 * shore + .07 * band);
        colour += accent * focus * (.14 + land * .27);
        colour += light * (.43 * pow(rim, 2.) + .38 * pow(rim, 6.));
        colour += mix(accent, vec3(1.), .55) * pow(rim, 15.);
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
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      vertexShader: `
        uniform float time, speed, phase, scale;
        varying float trail, head;
        void main() {
          float t = fract((time * speed + phase - float(gl_VertexID) / ${count}.) * 2.);
          trail = pow(1. - t, 8.);
          head = exp(-320. * min(t, 1. - t));
          vec4 p = modelViewMatrix * vec4(position, 1.);
          gl_Position = projectionMatrix * p;
          gl_PointSize = scale * (2.4 + 1.8 * trail + 28. * head) * 4. / -p.z;
        }`,
      fragmentShader: `
        uniform vec3 tint;
        varying float trail, head;
        void main() {
          vec2 pt = gl_PointCoord - .5;
          float r = dot(pt, pt);
          float glow = exp(-15. * r);
          float beam = (.28 + trail * .6) * exp(-24. * r);
          gl_FragColor = vec4(tint * (beam + head * glow * .33) + vec3(head * exp(-160. * r)), 1.);
        }`
    }));
    points.rotation.z = tilt;
    points.rotation.order = "ZXY";
    scene.add(points);
    return points;
  }
  const inner = orbit(.097, .82, .38, accent);
  const outer = orbit(.073, .59, -.49, { value: new THREE.Color(.32, .64, 1.) });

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
      // Texture dimensions are immutable when the expanded view changes size.
      scene.background?.dispose();
      scene.background = new THREE.CanvasTexture(sky);
      scene.background.colorSpace = THREE.SRGBColorSpace;
      scale.value = ratio * Math.max(.8, r / 200);
      inner.scale.setScalar(Math.min(1.26, .47 * w / r));
      outer.scale.setScalar(Math.min(1.34, .49 * w / r));
    },
    draw(seconds, angle, pitch, pointer, colour) {
      time.value = seconds;
      accent.value.set(colour).convertLinearToSRGB();
      if (pointer) cursor.value.set((pointer.x - width / 2) / radius, (height / 2 - pointer.y) / radius);
      else cursor.value.set(3, 3);
      // Open over Asia and Australia. Ambient rotation never moves click targets.
      earth.rotation.set(.06 - pitch + .1 * Math.sin(seconds * .27), angle - 3.68 + seconds * .115, -.16, "ZXY");
      inner.rotation.x = -1.16 - pitch + .075 * Math.sin(seconds * .28);
      outer.rotation.x = -1.31 - pitch - .1 * Math.sin(seconds * .22);
      renderer.render(scene, camera);
    },
    dispose() {
      scene.background?.dispose();
      mask.dispose();
      earth.geometry.dispose();
      ring.dispose();
      for (const object of scene.children) object.material.dispose();
      renderer.dispose();
      canvas.remove();
    }
  };
}
