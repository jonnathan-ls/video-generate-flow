{
  // ---------------------------------------------------------------- conteúdo: gancho do Titanic (15 s, mesma voz de todos os estilos)
  // Fala (words.json): Duas@0.00 … doze@3.88 · Na@4.68 · Carpathia@5.58 · capitão@6.68 Rostron@7.34 · vê@7.86 · luz@8.20 verde@8.46
  //                    · Ele@10.08 … Titanic@11.10 · boiando@12.02 · Mas@12.86 · afundado@14.28
  const DURATION = 16;
  const PAPER = '#f2ede0', GRAPHITE = '#33343a', ACCENT = '#cf472b', WASH = '#e8967a', GREEN = '#1f9a4a';
  const T = {
    hora: 0.05, data: 1.9,                  // "2:40" e "15 ABRIL 1912" letrados enquanto a voz fala
    navio: 4.66, nota1: 5.58,               // o Carpathia se desenha; a nota "CARPATHIA" na palavra
    foto: 6.7, legenda: 7.05,               // a foto de Rostron é colada na página
    mira: 7.86, luz: 8.18, nota2: 8.5,      // linha de visada da ponte até a luz; a luz verde acende
    titanic: 9.72, nota3: 11.1,             // o Titanic que ele imagina, tracejado
    borracha: 12.95, afundado: 14.28,       // a borracha apaga o Titanic; "AFUNDADO" em vermelho
  };
  const LIGHT = [22, 0.35, -20];          // onde a luz verde aparece, longe à direita
  const TIT = { x0: 15.0, x1: 28.6, z: -20 };  // o Titanic imaginado em volta da luz
  // ================================================================ THE PENCIL KIT (reusable on any subject)
  // Three pieces, all driven by one clock (uTime), so nothing accumulates and any frame can be rendered alone:
  //   solid(geometry, opts)   a form shaded with hatching that is picked by the real light and shadow falling on it,
  //                           laid in by a moving "hand", with its edges drawn as pencil strokes
  //   strokes(list, opts)     free pencil lines in 3D with a constant width on screen: they wobble, overshoot, taper,
  //                           draw themselves on, and show faintly through whatever hides them (construction lines)
  //   write(text, opts)       single-stroke lettering made of the same strokes, written on letter by letter
  // The paper (tooth, smudge, eraser mark) is one full-screen filter at the end: see PAPER_FILTER.
  // For a new subject: build it from any geometry with solid(), give each part an `at` time, add loose lines with
  // strokes([line(a, b, {...}), ...]) and words with write(). Curved forms shade well but only get outlines at creases.
  const NOISE = `
    float h11(float n){ return fract(sin(n * 127.1) * 43758.5453); }
    float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
    float n1(float x){ float i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f); return mix(h11(i), h11(i + 1.0), f); }
    float n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y); }`;

  function pencilKit(S, o = {}) {
    const { THREE, K, scene } = S, lin = (hex) => new THREE.Color(hex);
    const TEXELS = 165;                  // hatch texels per world unit: about one texel per pixel at the usual distance
    let seedN = 0;
    const nextSeed = () => K.hash(++seedN, 3.1) * 97 + 1;

    // ---- the hatch sheet: real strokes with a firm start and a lifted end, rasterised once into a tiling texture.
    // R, G and B hold three sets of strokes that interleave (R: one row in four, G: the rows between, B: the rows between those), so
    // adding channels makes the hatching denser without any stroke moving: that is what keeps tone changes calm.
    const N = 2048, PITCH = N / 96;
    const hatch = K.canvasTex(N, N, (ctx) => {
      const r = K.rng(7);
      ctx.fillStyle = '#000'; ctx.fillRect(0, 0, N, N); ctx.globalCompositeOperation = 'lighter'; ctx.lineCap = 'round';
      const stroke = (x, y, len, chan) => {
        const tilt = r.gauss() * 0.03, bow = r.range(-3, 3), wd = r.range(2.3, 3.5), press = r.range(0.55, 0.95), n = 10;
        const P = (u) => [x + u * len, y + u * len * tilt + bow * Math.sin(u * Math.PI)];
        for (let dx = -N; dx <= N; dx += N) for (let dy = -N; dy <= N; dy += N) {                     // copies across the seams, so it tiles
          if (x + dx > N + 50 || x + len + dx < -50 || y + dy > N + 50 || y + dy < -50) continue;
          for (let i = 0; i < n; i++) {
            const u = i / n, p0 = P(u), p1 = P(u + 1 / n);
            const pr = press * (0.6 + 0.4 * K.smooth(0, 0.12, u)) * (1 - 0.6 * K.smooth(0.55, 1, u));  // press, then flick away
            const v = Math.round(255 * pr);
            ctx.strokeStyle = `rgb(${chan === 0 ? v : 0},${chan === 1 ? v : 0},${chan === 2 ? v : 0})`;
            ctx.lineWidth = wd * (1 - 0.45 * K.smooth(0.6, 1, u));
            ctx.beginPath(); ctx.moveTo(p0[0] + dx, p0[1] + dy); ctx.lineTo(p1[0] + dx, p1[1] + dy); ctx.stroke();
          }
        }
      };
      const rows = (chan, phase) => { for (let k = 0; k < N / PITCH; k++) for (let x = -r.range(0, 200); x < N;) { const len = r.range(100, 300); stroke(x, (k + phase) * PITCH + r.range(-2.5, 2.5), len, chan); x += len + r.range(-24, 30); } };
      rows(0, 0); rows(1, 0.5); rows(2, 0.25); rows(2, 0.75);
    }, { data: true, repeat: [1, 1] });

    const U = {                          // shared by every material of the kit
      uTime: { value: 0 }, uBoil: { value: 0 }, uRes: { value: new THREE.Vector2(S.W, S.H) }, uHatch: { value: hatch }, uDens: { value: TEXELS / N },
      uPaper: { value: lin(o.paper || '#f2ede0') }, uGraphite: { value: lin(o.graphite || '#33343a') }, uAccent: { value: lin(o.accent || '#cf472b') },
    };

    // ---- hatch shading. A normal lit material (so real light and cast shadows work), but instead of showing the light
    // it turns it into tone, and tone into layers of strokes: one set, then the set between, then a second direction
    // across the first, and so on. Strokes are laid out flat on each face in OBJECT space, so they belong to the object
    // and turn with it. Each face gets its own direction, which is what makes a box read as a box.
    // o: angle (stroke direction on the face, radians from level), fan (how much the direction changes from face to
    // face), gain / lift (tone = light * gain + lift; gain 0 gives a fixed tone), ink (pencil colour), wash + washAt +
    // washDur (a marker wash under the pencil), fillAt + fillDur (when the hand shades it in), wipe (direction it works in).
    function hatchMaterial(geo, p = {}) {
      const m = new THREE.MeshLambertMaterial({ color: '#ffffff', polygonOffset: true, polygonOffsetFactor: 1.5, polygonOffsetUnits: 2 });
      geo.computeBoundingBox();
      const dir = new THREE.Vector3(...(p.wipe || [1, 0.7, -0.6])).normalize(), bb = geo.boundingBox, v = new THREE.Vector3(); let lo = Infinity, hi = -Infinity;
      for (let i = 0; i < 8; i++) { const d = v.set(i & 1 ? bb.max.x : bb.min.x, i & 2 ? bb.max.y : bb.min.y, i & 4 ? bb.max.z : bb.min.z).dot(dir); lo = Math.min(lo, d); hi = Math.max(hi, d); }
      const k = 1 / Math.max(1e-4, hi - lo);
      const u = {
        uTime: U.uTime, uHatch: U.uHatch, uDens: U.uDens, uPaper: U.uPaper,
        uT: { value: new THREE.Vector2(p.fillAt == null ? -99 : p.fillAt, p.fillDur || 0.6) },
        uWipe: { value: new THREE.Vector4(dir.x * k, dir.y * k, dir.z * k, -lo * k) },
        uHatchP: { value: new THREE.Vector4(p.angle == null ? 0.95 : p.angle, p.gain == null ? 1 : p.gain, p.lift || 0, p.fan == null ? -0.4 : p.fan) },
        uInk: { value: p.ink ? lin(p.ink) : U.uGraphite.value }, uWash: { value: lin(p.wash || '#ffffff') },
        uWashT: { value: new THREE.Vector3(p.washAt == null ? -99 : p.washAt, p.washDur || 0.6, p.wash ? 1 : 0) },
      };
      m.onBeforeCompile = (sh) => {
        Object.assign(sh.uniforms, u);
        sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vObjP, vObjN;')
          .replace('#include <begin_vertex>', '#include <begin_vertex>\nvObjP = transformed; vObjN = objectNormal;');
        sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>
          uniform sampler2D uHatch; uniform float uTime, uDens; uniform vec3 uPaper, uInk, uWash, uWashT; uniform vec2 uT; uniform vec4 uHatchP, uWipe;
          varying vec3 vObjP, vObjN;
          ${NOISE}
          vec2 turn(vec2 p, float a){ float c = cos(a), s = sin(a); return vec2(c * p.x + s * p.y, -s * p.x + c * p.y); }
          // has the hand reached this point yet? s = how far across the object it is, h = coordinates along / across the strokes
          float laid(float prog, float s, vec2 h, vec2 rag){ return step(s * 0.8 + n2(h * rag) * 0.2, prog * 1.001 - 0.0005); }`)
          .replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>
          vec3 oN = normalize(vObjN);
          vec3 tU = abs(oN.y) > 0.92 ? vec3(1.0, 0.0, 0.0) : normalize(cross(vec3(0.0, 1.0, 0.0), oN));   // level direction on the face
          vec2 hc = vec2(dot(vObjP, tU), dot(vObjP, cross(oN, tU)));                                      // flat coordinates on the face
          float hAng = uHatchP.x + uHatchP.w * (oN.x * 0.9 + oN.y * 0.45);
          vec2 hA = turn(hc, hAng), hB = turn(hc, hAng - 1.2);                                            // first direction, and the one across it
          hA.y += (n2(hc * 0.55 + 1.3) - 0.5) * 0.22; hB.y += (n2(hc * 0.55 + 7.7) - 0.5) * 0.22;         // a wrist draws shallow arcs, not ruled lines
          float sW = dot(vObjP, uWipe.xyz) + uWipe.w, pW = (uTime - uT.x) / uT.y;
          if (laid(clamp(pW * 1.6, 0.0, 1.0), sW, hA, vec2(0.8, 7.0)) < 0.5) discard;                    // not drawn yet: the paper is still empty here`)
          .replace('#include <opaque_fragment>', `
          float tone = dot(outgoingLight, vec3(0.3333)) * uHatchP.y + uHatchP.z;
          float dk = clamp(1.0 - tone, 0.0, 1.0);
          dk += (n2(hc * 1.6 + 3.7) - 0.5) * 0.16 * smoothstep(0.03, 0.2, dk);                            // an uneven hand: layers come in patchy
          vec3 sA = texture2D(uHatch, hA * uDens + 0.37).rgb, sB = texture2D(uHatch, hB * uDens * 1.07 + 0.11).rgb;
          float lB = laid(clamp((pW - 0.4) / 0.6, 0.0, 1.0), sW, hB, vec2(0.8, 7.0));                    // the second direction goes on in a second pass
          float ink = 1.0 - (1.0 - sA.r * smoothstep(0.10, 0.24, dk)) * (1.0 - sA.g * smoothstep(0.30, 0.42, dk))
            * (1.0 - sB.r * smoothstep(0.46, 0.58, dk) * lB) * (1.0 - sB.g * smoothstep(0.62, 0.72, dk) * lB)
            * (1.0 - sA.b * smoothstep(0.76, 0.86, dk)) * (1.0 - sB.b * smoothstep(0.88, 0.96, dk) * lB);
          ink *= 0.6 + 0.4 * smoothstep(0.15, 0.8, dk);                                                   // light tones are drawn with a light hand
          vec3 col = uPaper;
          // marker wash: broad bands, each one a single pull of the pen along its length, one band after another
          vec2 hM = turn(hc, hAng + 0.35); float band = hM.y / 0.46, across = fract(band) - 0.5;
          vec2 gS = vec2(dFdx(sW), dFdy(sW)), gB = vec2(dFdx(band), dFdy(band));
          float sBand = sW - across * dot(gS, gB) / max(dot(gB, gB), 1e-9) + (h11(floor(band)) - 0.5) * 0.07;   // how far across the object this band's middle is
          float wash = step(sBand * 0.9 + 0.05, clamp((uTime - uWashT.x) / uWashT.y, 0.0, 1.0) * 1.001 - 0.0005) * uWashT.z;
          wash *= 0.78 + 0.14 * n2(vec2(hM.x * 0.5, hM.y * 6.0)) + 0.16 * smoothstep(0.38, 0.5, abs(across));     // streaky, and darker where two bands overlap
          col = mix(col, uWash, clamp(wash, 0.0, 1.0) * 0.9);
          col = mix(col, uInk, ink * 0.9);
          gl_FragColor = vec4(col, 1.0);`);
      };
      // the shadow appears with the shading: the same wipe, for the shadow pass
      const depth = new THREE.MeshDepthMaterial();
      depth.onBeforeCompile = (sh) => {
        Object.assign(sh.uniforms, { uTime: u.uTime, uT: u.uT, uWipe: u.uWipe });
        sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vObjP;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvObjP = transformed;');
        sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uTime; uniform vec2 uT; uniform vec4 uWipe; varying vec3 vObjP;')
          .replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\nif ((dot(vObjP, uWipe.xyz) + uWipe.w) * 0.8 + 0.1 > clamp((uTime - uT.x) / uT.y * 1.6, 0.0, 1.0)) discard;');
      };
      m.userData.depth = depth;
      return m;
    }

    // ---- pencil lines. Every line is one instance of a thin strip between two points in 3D. The vertex shader works
    // on screen: it gives the strip a width in pixels, a slow wobble and a slight bow, and "boils" a little of that
    // wobble on held frames. The fragment shader does pressure, the tapered flick at the end, dashes and the draw-on.
    const STRIP = 10, sp = [], si = [];
    for (let i = 0; i <= STRIP; i++) { sp.push(i / STRIP, -1, 0, i / STRIP, 1, 0); if (i < STRIP) { const k = i * 2; si.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); } }
    const STROKE_VS = `
      attribute vec4 iA, iB, iT, iS;      // iA = start + looseness, iB = end, iT = (start time, duration, seed, width px), iS = (darkness, accent, wobble px, dash px)
      uniform float uTime, uBoil; uniform vec2 uRes;
      varying vec4 vL, vS; varying vec4 vK;
      ${NOISE}
      void main(){
        vec4 a = modelViewMatrix * vec4(iA.xyz, 1.0), b = modelViewMatrix * vec4(iB.xyz, 1.0);
        if (a.z > -0.3 && b.z > -0.3) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }               // behind the camera
        if (a.z > -0.3) a = mix(b, a, (-0.3 - b.z) / (a.z - b.z)); else if (b.z > -0.3) b = mix(a, b, (-0.3 - a.z) / (b.z - a.z));
        a.xyz *= 0.997; b.xyz *= 0.997;                                                                  // a hair toward the eye, so a line on a surface is not swallowed by it
        vec4 ca = projectionMatrix * a, cb = projectionMatrix * b, c = mix(ca, cb, position.x);
        vec2 sa = ca.xy / ca.w * uRes * 0.5, sb = cb.xy / cb.w * uRes * 0.5, d = sb - sa;
        float len = max(length(d), 1e-3); vec2 dir = d / len, nrm = vec2(-dir.y, dir.x);
        float along = dot(c.xy / c.w * uRes * 0.5 - sa, dir), seed = iT.z, hw = iT.w * 0.5 + 1.5;
        float wob = (n1(seed * 31.7 + along / 90.0) - 0.5) * 2.0 + sin(position.x * 3.14159) * (h11(seed * 3.3) - 0.5) * 1.8;
        wob += (n1(seed * 17.3 + along / 60.0 + uBoil * 7.1) - 0.5) * 0.7;                               // the boil: a little of the wobble is redrawn on every hold
        c.xy += nrm * (position.y * hw + wob * iS.z) / (uRes * 0.5) * c.w;
        gl_Position = c;
        vL = vec4(position.x, position.y * hw, along, len); vS = iS;
        vK = vec4(seed, iT.w * 0.5, iA.w, clamp((uTime - iT.x) / max(iT.y, 1e-3), 0.0, 1.0));
      }`;
    const STROKE_FS = `
      uniform vec3 uGraphite, uAccent; uniform float uOpacity;
      varying vec4 vL, vS; varying vec4 vK;
      ${NOISE}
      void main(){
        float prog = 1.0 - (1.0 - vK.w) * (1.0 - vK.w);                                                  // the hand starts fast and slows into the end of a line
        if (vK.w <= 0.0 || vL.x > prog) discard;
        float seed = vK.x, loose = vK.z;
        float a = 1.0 - smoothstep(vK.y - 0.9, vK.y + 0.9, abs(vL.y));
        a *= mix(1.0, 0.58 + 0.42 * n1(seed * 13.1 + vL.z / 36.0), loose);                               // pressure changes along a line
        a *= mix(1.0, smoothstep(-1.0, 4.0, vL.z) * (0.3 + 0.7 * smoothstep(0.0, 34.0, vL.w - vL.z)), loose);   // firm start, light flick at the end
        if (vS.w > 0.0) a *= step(fract(vL.z / vS.w + seed), 0.6);
        gl_FragColor = vec4(mix(uGraphite, uAccent, vS.y), a * vS.x * uOpacity);
      }`;
    const strokeMaterial = (opacity, extra) => new THREE.ShaderMaterial(Object.assign({
      vertexShader: STROKE_VS, fragmentShader: STROKE_FS, transparent: true, depthWrite: false, side: THREE.DoubleSide,
      uniforms: { uTime: U.uTime, uBoil: U.uBoil, uRes: U.uRes, uGraphite: U.uGraphite, uAccent: U.uAccent, uOpacity: { value: opacity } },
    }, extra));

    // one line. o: at, dur (draw-on), w (px), ink (0..1), accent, wobble (px), dash (px, 0 = solid), loose (1 = sketch
    // line with pressure and taper, 0 = an even line for lettering), over ([start, end] overshoot in world units)
    function line(a, b, p = {}) {
      const ov = p.over || [0, 0], d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], len = Math.hypot(...d) || 1, n = d.map((x) => x / len);
      return { a: a.map((x, i) => x - n[i] * ov[0]), b: b.map((x, i) => x + n[i] * ov[1]), at: p.at == null ? -9 : p.at, dur: p.dur || 0.25, w: p.w || 3.2, ink: p.ink == null ? 0.88 : p.ink,
        accent: p.accent ? 1 : 0, wobble: p.wobble == null ? 1.4 : p.wobble, dash: p.dash || 0, loose: p.loose == null ? 1 : p.loose, seed: nextSeed() };
    }
    // strokes(list, { parent, ghost, onTop }): ghost = how strongly lines show through things in front of them (0 = hidden
    // lines stay hidden); onTop = ignore depth (notes on the page). Returns the mesh; mesh.userData.set(i, a, b) moves a line.
    function strokes(list, p = {}) {
      const n = list.length, g = new THREE.InstancedBufferGeometry(), A = new Float32Array(n * 4), B = new Float32Array(n * 4), T = new Float32Array(n * 4), St = new Float32Array(n * 4);
      list.forEach((s, i) => { A.set([...s.a, s.loose], i * 4); B.set([...s.b, 0], i * 4); T.set([s.at, s.dur, s.seed, s.w], i * 4); St.set([s.ink, s.accent, s.wobble, s.dash], i * 4); });
      g.setAttribute('position', new THREE.Float32BufferAttribute(sp, 3)); g.setIndex(si);
      g.setAttribute('iA', new THREE.InstancedBufferAttribute(A, 4)); g.setAttribute('iB', new THREE.InstancedBufferAttribute(B, 4));
      g.setAttribute('iT', new THREE.InstancedBufferAttribute(T, 4)); g.setAttribute('iS', new THREE.InstancedBufferAttribute(St, 4));
      g.instanceCount = n;
      const mesh = new THREE.Mesh(g, strokeMaterial(1, p.onTop ? { depthTest: false } : {}));
      if (p.accentColor) mesh.material.uniforms.uAccent = { value: lin(p.accentColor) };
      if (p.opacity) mesh.material.uniforms.uOpacity = p.opacity;
      mesh.frustumCulled = false; mesh.renderOrder = p.onTop ? 30 : 20; (p.parent || scene).add(mesh);
      if (p.ghost && !p.onTop) { const gh = new THREE.Mesh(g, strokeMaterial(p.ghost, { depthFunc: THREE.GreaterDepth })); gh.frustumCulled = false; gh.renderOrder = 10; (p.parent || scene).add(gh); }
      mesh.userData.set = (i, a, b) => { A.set(a, i * 4); B.set(b, i * 4); g.attributes.iA.needsUpdate = true; g.attributes.iB.needsUpdate = true; };
      return mesh;
    }

    // the edges of any geometry as pencil lines: found from its creases, drawn bottom-up and left to right, each one
    // overshooting its corners. o: at, lineDur, over (overshoot, world units), restate (chance of a second, lighter
    // line beside the first), construct (true = long faint setting-out lines first), w, ink, crease (degrees), keep(a, b)
    function edgeStrokes(geo, p = {}) {
      const r = K.rng(p.seed || 11), e = new THREE.EdgesGeometry(geo, p.crease || 30).attributes.position, segs = [];
      for (let i = 0; i < e.count; i += 2) {
        let a = [e.getX(i), e.getY(i), e.getZ(i)], b = [e.getX(i + 1), e.getY(i + 1), e.getZ(i + 1)];
        if (b[1] - a[1] < -1e-3 || (Math.abs(b[1] - a[1]) <= 1e-3 && b[0] - b[2] * 0.5 < a[0] - a[2] * 0.5)) [a, b] = [b, a];
        if (!p.keep || p.keep(a, b)) segs.push({ a, b, len: Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]) });
      }
      segs.sort((s, q) => (s.a[1] + s.b[1]) * 2 + s.a[0] * 0.2 - s.a[2] * 0.1 - ((q.a[1] + q.b[1]) * 2 + q.a[0] * 0.2 - q.a[2] * 0.1));
      const out = [], at = p.at == null ? -9 : p.at, span = (p.lineDur == null ? 0.6 : p.lineDur) * 0.72, over = p.over == null ? 0.14 : p.over, restate = p.restate == null ? 0.55 : p.restate;
      segs.forEach((s, i) => {
        const t0 = at + span * i / Math.max(1, segs.length - 1), dur = K.clamp(s.len * 0.08, 0.1, 0.3), ov = (k = 1) => Math.min(s.len * 0.25, r.range(0.25, 1) * over * k);
        if (p.construct && s.len > 1.4) out.push(line(s.a, s.b, { at: t0 - 0.4, dur: dur * 1.5, w: 2.1, ink: 0.26, wobble: 0.9, over: [r.range(0.4, 1.3), r.range(0.4, 1.3)] }));
        out.push(line(s.a, s.b, { at: t0, dur, w: p.w || 3.4, ink: p.ink || 0.9, over: [ov(), ov()], wobble: Math.min(1.5, s.len * 2) }));
        if (s.len > 0.4 && r() < restate) {
          const j = () => r.range(-0.028, 0.028);
          out.push(line(s.a.map((x) => x + j()), s.b.map((x) => x + j()), { at: t0 + dur * 0.8, dur, w: 2.4, ink: 0.42, over: [ov(1.5), ov(1.5)] }));
        }
      });
      return out;
    }

    // a shaded form with its outline. o: everything hatchMaterial and edgeStrokes take, plus pos, rot, cast (shadow),
    // edges (false = no outline), ghost (how much its hidden lines show through, default 0.11)
    function solid(geo, p = {}) {
      const mat = hatchMaterial(geo, p), mesh = new THREE.Mesh(geo, mat);
      if (p.pos) mesh.position.set(...p.pos); if (p.rot) mesh.rotation.set(...p.rot);
      mesh.castShadow = p.cast !== false; mesh.receiveShadow = true; mesh.customDepthMaterial = mat.userData.depth;
      (p.parent || scene).add(mesh);
      if (p.edges !== false) strokes(edgeStrokes(geo, p), { parent: mesh, ghost: p.ghost == null ? 0.11 : p.ghost });
      return mesh;
    }

    // single-stroke lettering as pencil lines (needs lib/strokefont.js). Returns { list, width, end }.
    // o: x, y (left end, middle of the capitals), size (cap height), at, cps (letters per second), w, ink, accent,
    // slant, map (turns a flat point [x, y] into a 3D point: this is what puts the words on a page or on a wall)
    function write(text, p = {}) {
      const r = K.rng(text + (p.x || 0)), size = p.size || 1, lay = STROKEFONT.layout(text, { size, align: 'left', step: 0.11, spacing: p.spacing == null ? 0.2 : p.spacing });
      const map = p.map || ((x, y) => [x, y, 0]), cps = p.cps || 24, at = p.at == null ? -9 : p.at, w = p.w || 5, slant = p.slant == null ? 0.07 : p.slant, list = [];
      const ext = p.ext == null ? 0 : p.ext;
      lay.glyphs.forEach((gl, gi) => {
        const dx = r.range(-0.02, 0.02) * size, dy = r.range(-0.03, 0.03) * size, rot = r.range(-0.035, 0.035), cx = gl.x + gl.w / 2;   // no two letters sit quite alike
        const total = gl.strokeIndexes.reduce((s, k) => s + STROKEFONT.length(lay.strokes[k]), 0) || 1; let done = 0;
        for (const k of gl.strokeIndexes) {
          const st = lay.strokes[k], pts = st.points.map(([x, y]) => { const u = x - cx, v = y; return [(p.x || 0) + cx + u * Math.cos(rot) - v * Math.sin(rot) + v * slant + dx, (p.y || 0) + u * Math.sin(rot) + v * Math.cos(rot) + dy]; });
          if (st.closed) pts.push(pts[0]);
          for (let i = pts.length - 2; i > 0; i--) {                                                       // a straight run is one pull of the pencil, not a row of dots
            const ax = pts[i][0] - pts[i - 1][0], ay = pts[i][1] - pts[i - 1][1], bx = pts[i + 1][0] - pts[i][0], by = pts[i + 1][1] - pts[i][1];
            if (Math.abs(ax * by - ay * bx) < 0.05 * Math.hypot(ax, ay) * Math.hypot(bx, by) && ax * bx + ay * by > 0) pts.splice(i, 1);
          }
          for (let i = 1; i < pts.length; i++) {
            const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]), e = ext / (l || 1);
            const a = [pts[i - 1][0] - (pts[i][0] - pts[i - 1][0]) * e, pts[i - 1][1] - (pts[i][1] - pts[i - 1][1]) * e], b = [pts[i][0] + (pts[i][0] - pts[i - 1][0]) * e, pts[i][1] + (pts[i][1] - pts[i - 1][1]) * e];
            list.push(line(map(a[0], a[1]), map(b[0], b[1]), { at: at + (gi + done / total) / cps, dur: l / total / cps, w, ink: p.ink == null ? 0.92 : p.ink, accent: p.accent, wobble: 0, loose: 0 }));
            done += l;
          }
        }
      });
      return { list, width: lay.width, end: at + lay.glyphs.length / cps };
    }

    return { U, solid, strokes, line, edgeStrokes, write, hatchMaterial };
  }

  // ---- the paper: one full-screen pass over the finished drawing. Everything in it is fixed to the page, like the
  // sheet itself: the drawing turns, the paper does not.
  const PAPER_FILTER = `
    uniform vec3 paper; uniform vec4 rub, smudgeA, smudgeB;   // rub = the eraser mark: centre (px from the bottom left), half length, half width. smudges: centre, radii
    ${NOISE}
    float fbm(vec2 p){ return 0.5 * n2(p) + 0.3 * n2(p * 2.1 + 5.0) + 0.2 * n2(p * 4.3 + 9.0); }
    float lum(vec3 c){ return dot(c, vec3(0.3, 0.55, 0.15)); }
    void main(){
      vec2 p = vUv * res; vec3 c = texture2D(tex, vUv).rgb;
      // smudge: where the side of the hand has rested, graphite is dragged down and to the right and leaves a grey haze
      float sm = 0.0;
      for (int i = 0; i < 2; i++) { vec4 z = i == 0 ? smudgeA : smudgeB; vec2 e = (p - z.xy) / z.zw; sm += smoothstep(1.0, 0.25, length(e) + 0.5 * (fbm(p * 0.004 + float(i) * 9.0) - 0.5)); }
      vec3 drag = vec3(0.0); float ws = 0.0;
      for (int i = 0; i < 10; i++) { float w = 1.0 - float(i) / 10.0; drag += texture2D(tex, vUv - vec2(0.94, -0.34) * float(i) * 4.0 / res).rgb * w; ws += w; }
      c = mix(c, drag / ws, 0.8 * sm) * (1.0 - 0.022 * sm);
      // the eraser mark: most of the graphite is lifted, a ghost of it stays, and the paper is rubbed a little cleaner
      vec2 q = p - rub.xy; q = vec2(q.x * 0.97 + q.y * 0.24, -q.x * 0.24 + q.y * 0.97);
      float er = 1.0 - smoothstep(0.0, 14.0, length(vec2(max(abs(q.x) - rub.z, 0.0), q.y)) - rub.w + 9.0 * n2(p * 0.05));
      c = mix(c, paper, er * 0.8);
      // tooth: a pencil only touches the high points of the paper, so light lines break up and heavy ones fill in
      float tooth = 0.55 * n2(p * 0.62) + 0.45 * n2(p * 1.45 + 31.0);
      float k = clamp(1.0 - lum(c) / lum(paper), 0.0, 1.0);
      vec3 sheet = paper * (1.0 + (fbm(p * 0.006) - 0.5) * 0.045 - (0.5 - tooth) * 0.035 + er * 0.012);
      sheet *= 1.0 - 0.05 * smoothstep(0.35, 0.95, length((vUv - 0.5) * vec2(1.0, 0.8)) * 1.6);      // the page falls away a little toward its edges
      float bite = mix(clamp(0.25 + 1.5 * tooth, 0.0, 1.6), 1.0, smoothstep(0.25, 0.9, k));
      gl_FragColor = vec4(clamp(sheet - (paper - c) * bite, 0.0, 1.0), 1.0);
    }`;

  // ================================================================ THE STYLE
  registerStyle({
    id: 'pencil-sketch-titanic',
    name: 'Pencil Sketch',
    family: 'Filters over 3D',
    topic: 'Titanic: a luz verde que o Carpathia viu',
    duration: DURATION,
    fonts: [],
    render: { samples: 16, preview: 4, shutter: 0, tone: 'linear', exposure: 1, bloom: 0, vignette: 0, grain: 0, fov: 30, near: 1, far: 200, background: PAPER },

    async build(S) {
      const { THREE, K, scene, camera } = S;
      const kit = pencilKit(S, { paper: PAPER, graphite: GRAPHITE, accent: ACCENT }), { solid, strokes, line, write } = kit;
      const rnd = K.rng(5);
      const disp = (hex) => { const n = parseInt(hex.slice(1), 16); return new THREE.Vector3((n >> 16 & 255) / 255, (n >> 8 & 255) / 255, (n & 255) / 255); };
      // a marca de borracha do papel é a borracha da história: nasce em T.borracha sobre o Titanic imaginado
      const rub = new THREE.Vector4(-9999, -9999, 0, 0);
      S.addFilter(PAPER_FILTER, { paper: { value: disp(PAPER) }, rub: { value: rub },
        smudgeA: { value: new THREE.Vector4(380, 150, 230, 70) }, smudgeB: { value: new THREE.Vector4(1640, 70, 230, 55) } });

      K.sun(S, { pos: [-8, 15, 9], target: [0, 1, 0], power: Math.PI, size: 12, soft: 0.22 });
      scene.add(new THREE.AmbientLight('#ffffff', Math.PI * 0.3));

      // ---------------------------------------------------------------- o mar: papel nu onde há luz, hachura na sombra do navio, ondas a lápis
      solid(new THREE.PlaneGeometry(140, 140).rotateX(-Math.PI / 2), { edges: false, cast: false, angle: 0.5, fan: 0, lift: 0.06 });
      const sea = [];
      for (let i = 0; i < 150; i++) {
        const z = -rnd.range(-7, 34), x = rnd.range(-16, 30) + z * -0.15, l = rnd.range(0.5, 1.4) * (1 + Math.max(0, -z) / 30), at = 0.15 + i * 0.012 + rnd.range(0, 0.2);
        const c = [x, 0.01, z], m = [x + l * 0.5, 0.01, z - 0.05 * l], e = [x + l, 0.01, z];
        sea.push(line(c, m, { at, dur: 0.12, w: 2.6, ink: rnd.range(0.35, 0.6), wobble: 0.8 }), line(m, e, { at: at + 0.1, dur: 0.12, w: 2.4, ink: rnd.range(0.3, 0.5), wobble: 0.8 }));
      }
      strokes(sea, { ghost: 0 });

      // ---------------------------------------------------------------- 1 o Carpathia: casco, convés, ponte, a chaminé com a lavagem vermelha da Cunard, mastros
      const L = 8, B = 1.1, DK = 0.9, n = T.navio;
      const hullS = new THREE.Shape();
      hullS.moveTo(-3.65, 0); hullS.lineTo(3.55, 0); hullS.lineTo(4.05, DK + 0.12); hullS.lineTo(-3.75, DK); hullS.quadraticCurveTo(-4.15, DK * 0.7, -3.65, 0.25); hullS.closePath();
      solid(new THREE.ExtrudeGeometry(hullS, { depth: B, bevelEnabled: false, curveSegments: 6 }).translate(0, 0, -B / 2),
        { at: n, lineDur: 0.5, fillAt: n + 0.35, fillDur: 0.6, construct: true, seed: 3, angle: 0.25, wipe: [1, 0.3, 0] });
      solid(new THREE.BoxGeometry(3.4, 0.45, 0.86), { pos: [-0.3, DK + 0.225, 0], at: n + 0.3, lineDur: 0.35, fillAt: n + 0.55, fillDur: 0.4, seed: 5, over: 0.08 });
      solid(new THREE.BoxGeometry(1.7, 0.34, 0.7), { pos: [-0.5, DK + 0.62, 0], at: n + 0.45, lineDur: 0.3, fillAt: n + 0.7, fillDur: 0.35, seed: 6, over: 0.07 });
      solid(new THREE.BoxGeometry(0.5, 0.42, 1.05), { pos: [1.1, DK + 0.66, 0], at: n + 0.5, lineDur: 0.25, fillAt: n + 0.75, fillDur: 0.3, seed: 7, over: 0.07 });   // a ponte
      solid(new THREE.CylinderGeometry(0.26, 0.31, 1.7, 10).rotateZ(0.09), { pos: [-0.55, DK + 0.79 + 0.85, 0], at: n + 0.6, lineDur: 0.3, fillAt: n + 0.85, fillDur: 0.4,
        wash: WASH, washAt: T.nota1 - 0.05, washDur: 0.5, seed: 8, over: 0.06, angle: Math.PI / 2, fan: 0, crease: 50 });
      const rig = [], DKz = 0.01;
      rig.push(line([2.85, DK + 0.1, 0], [2.95, DK + 2.6, 0], { at: n + 0.8, dur: 0.22, w: 3.2, over: [0, 0.1] }), line([-2.9, DK, 0], [-3.0, DK + 2.4, 0], { at: n + 0.86, dur: 0.22, w: 3.2, over: [0, 0.1] }));
      rig.push(line([2.95, DK + 2.6, 0], [4.05, DK + 0.12, 0], { at: n + 1.0, dur: 0.18, w: 2, ink: 0.55 }), line([2.95, DK + 2.6, 0], [-3.0, DK + 2.4, 0], { at: n + 1.04, dur: 0.25, w: 2, ink: 0.5 }),
        line([-3.0, DK + 2.4, 0], [-3.9, DK - 0.05, 0], { at: n + 1.08, dur: 0.18, w: 2, ink: 0.55 }));
      for (let x = -3.1; x <= 3.2; x += 0.34) rig.push(line([x, 0.58, B / 2 + DKz], [x + 0.06, 0.58, B / 2 + DKz], { at: n + 0.9 + (x + 3.1) * 0.03, dur: 0.03, w: 4, ink: 0.8, wobble: 0, loose: 0 }));
      rig.push(line([-3.7, 0.012, B / 2 + 0.06], [3.6, 0.012, B / 2 + 0.06], { at: n + 0.2, dur: 0.4, w: 2.6, ink: 0.6, over: [0.3, 0.5] }));   // linha d'água
      strokes(rig, { ghost: 0.1 });

      // ---------------------------------------------------------------- 2 a luz verde: lápis verde, um ponto cheio e raios, longe no mar
      const g = [], [lx, ly, lz] = LIGHT;
      for (let k = 0; k < 28; k++) { const a0 = k * 0.75, r0 = 0.04 + 0.2 * k / 28, r1 = 0.04 + 0.2 * (k + 1) / 28; g.push(line([lx + Math.cos(a0) * r0, ly + Math.sin(a0) * r0, lz], [lx + Math.cos(a0 + 0.75) * r1, ly + Math.sin(a0 + 0.75) * r1, lz], { at: T.luz + k * 0.006, dur: 0.02, w: 6, accent: 1, wobble: 0, loose: 0 })); }
      for (let k = 0; k < 10; k++) { const a = k / 10 * 6.283 + 0.2, r0 = 0.5, r1 = 0.95 + 0.2 * (k % 2); g.push(line([lx + Math.cos(a) * r0, ly + Math.sin(a) * r0, lz], [lx + Math.cos(a) * r1, ly + Math.sin(a) * r1, lz], { at: T.luz + 0.12 + k * 0.012, dur: 0.06, w: 3.4, accent: 1, wobble: 0.6 })); }
      // reflexo na água: três traços verdes abaixo da luz
      for (let k = 0; k < 3; k++) g.push(line([lx - 0.5 + k * 0.08, 0.02, lz + 0.6 + k * 0.5], [lx + 0.5 - k * 0.08, 0.02, lz + 0.6 + k * 0.5], { at: T.luz + 0.25 + k * 0.05, dur: 0.08, w: 3, accent: 1, ink: 0.7 }));
      strokes(g, { onTop: false, accentColor: GREEN });
      // linha de visada: da ponte do Carpathia até a luz, tracejada, chega à luz quando ela acende
      strokes([line([1.1, DK + 0.95, 0], [lx - 0.2, ly + 0.1, lz], { at: T.mira, dur: T.luz - T.mira, w: 2.4, ink: 0.55, dash: 16, wobble: 0.6 })], { ghost: 0 });

      // ---------------------------------------------------------------- 3 o Titanic que Rostron imagina: só tracejado, quatro chaminés; a borracha o apaga
      const tt = [], tz = TIT.z, td = (a, b, k, ink = 0.6) => tt.push(line([a[0], a[1], tz], [b[0], b[1], tz], { at: T.titanic + k * 0.06, dur: 0.22, w: 3, ink, dash: 15, wobble: 0.8, over: [0.15, 0.2] }));
      td([15.4, 0], [29.4, 0], 0); td([15.0, 1.7], [29.8, 1.8], 1); td([29.8, 1.8], [29.4, 0], 2); td([15.0, 1.7], [15.4, 0.35], 2); td([15.4, 0.35], [15.4, 0], 3);
      td([17.6, 1.75], [17.6, 2.4], 3); td([17.6, 2.4], [26.6, 2.45], 4); td([26.6, 2.45], [26.6, 1.8], 5);
      [19.0, 14.7, 16.8, 18.9].forEach((x, i) => { const k = 5 + i * 0.8; td([x - 0.35, 2.45], [x - 0.75, 4.6], k, 0.7); td([x + 0.35, 2.45], [x - 0.05, 4.6], k + 0.2, 0.7); td([x - 0.75, 4.6], [x - 0.05, 4.6], k + 0.4, 0.7); });
      td([28.4, 1.8], [28.6, 6.0], 9, 0.45); td([16.4, 1.7], [16.6, 5.6], 9.3, 0.45);
      const fade = { value: 1 };
      strokes(tt, { ghost: 0, opacity: fade });
      // a flecha vermelha: afundado
      const ar = [line([lx + 1.6, 4.4, lz], [lx + 1.6, 0.7, lz], { at: T.afundado, dur: 0.25, w: 6, accent: 1, wobble: 0.8 }),
        line([lx + 1.2, 1.25, lz], [lx + 1.6, 0.7, lz], { at: T.afundado + 0.25, dur: 0.06, w: 4, accent: 1, wobble: 0 }), line([lx + 2.0, 1.25, lz], [lx + 1.6, 0.7, lz], { at: T.afundado + 0.3, dur: 0.06, w: 4, accent: 1, wobble: 0 })];
      strokes(ar, { ghost: 0 });

      // ---------------------------------------------------------------- a página: hora e data, a foto colada, as notas
      const page = new THREE.Group(), FV = 2 * Math.tan(THREE.MathUtils.degToRad(S.R.fov) / 2) / S.H, PZ = -1 / FV, PAGE_AT = 8, onPage = (x, y) => [x, y, PZ];
      scene.add(page);
      const ink = [], green = [], guide = (x0, x1, y, size, at) => { for (const s of [-0.5, 0.5]) ink.push(line(onPage(x0, y + s * size * 1.06), onPage(x1, y + s * size * 1.06), { at, dur: 0.2, w: 1.8, ink: 0.24, wobble: 0.6 })); };
      const TS = 54, tx = -872, ty = 452;
      const hora = write('2:40', { x: tx, y: ty, size: TS, w: 6.6, map: onPage, at: T.hora, cps: 7, accent: 1, ext: 0.7 });
      const data = write('15 ABRIL 1912', { x: tx + hora.width + TS * 0.9, y: ty, size: TS, w: 6.4, map: onPage, at: T.data, cps: 6.5, ext: 0.7 });
      guide(tx - 46, tx + hora.width + data.width + 420, ty, TS, -1);
      ink.push(...hora.list, ...data.list);
      ink.push(line(onPage(tx - 6, ty - TS * 0.86), onPage(tx + hora.width + 10, ty - TS * 0.86 + 4), { at: T.hora + 0.65, w: 3.6, accent: 1, wobble: 1.6 }));

      // a foto de arquivo (Rostron, Scribner's 1913), colada com dois pedaços de fita
      const img = await new Promise((res, rej) => { const im = new Image(); im.onload = () => res(im); im.onerror = rej; im.src = 'assets/rostron_1912.jpg'; });
      const PW = 216, PH = 288, PX = -740, PY = 205, PR = 0.04;
      const photoTex = K.canvasTex(500, 666, (ctx, w, h) => { ctx.filter = 'grayscale(1) contrast(1.12) brightness(1.04)'; ctx.drawImage(img, 0, 20, 720, 960, 0, 0, w, h); });
      const photoMat = new THREE.MeshBasicMaterial({ map: photoTex, transparent: true, opacity: 0, depthTest: false, depthWrite: false });
      const photo = new THREE.Mesh(new THREE.PlaneGeometry(PW, PH), photoMat); photo.position.set(PX, PY, PZ); photo.rotation.z = PR; photo.renderOrder = 25; page.add(photo);
      const rotP = (x, y) => { const c = Math.cos(PR), s = Math.sin(PR); return onPage(PX + x * c - y * s, PY + x * s + y * c); };
      const corners = [[-PW / 2, -PH / 2], [PW / 2, -PH / 2], [PW / 2, PH / 2], [-PW / 2, PH / 2]];
      corners.forEach((c, i) => { const d = corners[(i + 1) % 4]; ink.push(line(rotP(...c), rotP(...d), { at: T.foto + i * 0.05, dur: 0.12, w: 3.2, over: [6, 8] })); });
      for (const sx of [-1, 1]) {                                                       // as fitas: retângulos tortos sobre os cantos de cima
        const cx = sx * (PW / 2 - 18), cy = PH / 2 - 4, a = sx * 0.6, hw = 46, hh = 15, P2 = (u, v) => rotP(cx + u * Math.cos(a) - v * Math.sin(a), cy + u * Math.sin(a) + v * Math.cos(a));
        const q = [[-hw, -hh], [hw, -hh], [hw, hh], [-hw, hh]];
        q.forEach((c, i) => { const d = q[(i + 1) % 4]; ink.push(line(P2(...c), P2(...d), { at: T.foto + 0.3 + (sx > 0 ? 0.12 : 0) + i * 0.02, dur: 0.05, w: 2.2, ink: 0.55, over: [2, 2] })); });
        for (let k = -3; k <= 3; k++) ink.push(line(P2(k * 12 - 6, -hh + 2), P2(k * 12 + 6, hh - 2), { at: T.foto + 0.42 + (sx > 0 ? 0.12 : 0) + k * 0.004, dur: 0.03, w: 1.8, ink: 0.3 }));
      }
      const leg = write('CMTE. ROSTRON', { size: 30 }).width;
      ink.push(...write('CMTE. ROSTRON', { x: PX - leg / 2, y: PY - PH / 2 - 42, size: 30, w: 4.4, map: onPage, at: T.legenda, cps: 22, ext: 0.6 }).list);

      // notas numeradas à direita, embaixo da foto
      const NOTES = [{ label: 'CARPATHIA', at: T.nota1 }, { label: 'LUZ VERDE', at: T.nota2, green: true }, { label: 'TITANIC?', at: T.nota3 }];
      const NS = 42, wide = Math.max(...NOTES.map((st) => write(st.label, { size: NS }).width)), nx = 960 - 70 - wide - NS * 1.5;
      const rows = [-108, -226, -344], notes = NOTES.map((st, i) => {
        const y = rows[i], at = st.at;
        guide(nx - 36, nx + 440, y, NS, at - 0.25);
        ink.push(...write(String(i + 1), { x: nx - (i === 0 ? 5 : 11), y, size: NS * 0.8, w: 5, map: onPage, at, accent: 1, ext: 0.6, slant: 0.02 }).list);
        const R0 = NS * 0.88, M = 26, turns = 1.12, ph = 2.2;
        for (let k = 0; k < M; k++) { const a0 = ph + k / M * turns * 6.283, a1 = ph + (k + 1.25) / M * turns * 6.283, r0 = R0 * (1 + 0.1 * k / M), r1 = R0 * (1 + 0.1 * (k + 1) / M); ink.push(line(onPage(nx + Math.cos(a0) * r0 * 1.05, y + Math.sin(a0) * r0), onPage(nx + Math.cos(a1) * r1 * 1.05, y + Math.sin(a1) * r1), { at: at + 0.04 + k * 0.006, dur: 0.02, w: 3.4, accent: 1, wobble: 0, loose: 0, ink: 0.85 })); }
        const word = write(st.label, { x: nx + NS * 1.5, y, size: NS, w: 5.8, map: onPage, at: at + 0.2, cps: 22, ext: 0.6, accent: st.green ? 1 : 0 });
        (st.green ? green : ink).push(...word.list);
        return { y, at, end: word.end, width: word.width };
      });
      // o "TITANIC?" é riscado em vermelho junto com a borracha, e "AFUNDADO" vem embaixo, em vermelho
      const n3 = notes[2];
      ink.push(line(onPage(nx + NS * 1.2, n3.y + 4), onPage(nx + NS * 1.5 + n3.width + 16, n3.y - 2), { at: T.borracha + 0.1, dur: 0.3, w: 4.6, accent: 1, wobble: 1.2 }));
      ink.push(...write('AFUNDADO', { x: nx + NS * 1.5, y: -456, size: NS, w: 7.5, map: onPage, at: T.afundado, cps: 16, accent: 1, ext: 0.6 }).list);
      strokes(ink, { parent: page, onTop: true });
      strokes(green, { parent: page, onTop: true, accentColor: GREEN });
      const anchors = [[3.3, DK - 0.1, B / 2], [lx + 0.3, ly - 0.4, lz], [26.6, 1.2, TIT.z]];
      const leaders = strokes(notes.flatMap((nn) => [line([0, 0, 0], [1, 0, 0], { at: nn.end, dur: 0.22, w: 2.6, ink: 0.8, wobble: 1.2 }), line([0, 0, 0], [1, 0, 0], { at: nn.end + 0.2, dur: 0.05, w: 3, wobble: 0 }), line([0, 0, 0], [1, 0, 0], { at: nn.end + 0.24, dur: 0.05, w: 3, wobble: 0 })]), { parent: page, onTop: true });
      const leadOp = leaders.material.uniforms.uOpacity;

      // ---------------------------------------------------------------- câmera: um arco lento, teleobjetiva, sobe um pouco enquanto o desenho cresce
      const shot = K.path([[0, [0.6, 2.6, 9.0, 4.6, 0.9, -8]], [4.6, [-2.8, 4.4, 14.6, 4.4, 1.5, -6]], [10, [-3.6, 4.8, 14.4, 4.6, 1.6, -6.2]], [16, [-4.4, 5.2, 14.2, 4.8, 1.7, -6.4]]]);
      const v = new THREE.Vector3(), sc = new THREE.Vector3();
      const up = (t) => K.smooth(T.borracha, T.borracha + 0.6, t);

      return {
        update(t) {
          kit.U.uTime.value = t;
          kit.U.uBoil.value = Math.floor(t * 7.5 + 0.5);
          const c = shot(t);
          K.look(camera, [c[0], c[1], c[2]], [c[3], c[4], c[5]]);
          camera.updateMatrixWorld();
          page.position.copy(camera.position); page.quaternion.copy(camera.quaternion); page.scale.setScalar(PAGE_AT * FV); page.updateMatrixWorld();
          photoMat.opacity = K.smooth(T.foto + 0.1, T.foto + 0.45, t);
          // a borracha: o Titanic tracejado some até ficar um fantasma, e o papel fica esfregado ali
          const e = up(t);
          fade.value = 1 - 0.86 * e;
          if (e > 0) {
            sc.set((TIT.x0 + TIT.x1) / 2, 2.2, TIT.z).project(camera);
            rub.set((sc.x * 0.5 + 0.5) * S.W, (sc.y * 0.5 + 0.5) * S.H, 175 * e, 30 + 20 * e);
          } else rub.set(-9999, -9999, 0, 0);
          leadOp.value = 1;
          notes.forEach((nn, i) => {
            page.worldToLocal(v.set(...anchors[i]));
            const k = v.z / PZ, a = [(nx - NS * 1.25) * k, (nn.y - 4) * k, v.z], b = [v.x, v.y, v.z];
            const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy), ux = dx / l, uy = dy / l, h = 17 * k;
            leaders.userData.set(i * 3, [...a, 1], [...b, 0]);
            for (const s of [1, 2]) { const an = s === 1 ? 0.42 : -0.42, cc = Math.cos(an), sn = Math.sin(an); leaders.userData.set(i * 3 + s, [b[0] - (ux * cc - uy * sn) * h, b[1] - (ux * sn + uy * cc) * h, v.z, 0], [...b, 0]); }
          });
        },
      };
    },

    sound(k) {
      const r = globalThis.K.rng(3);
      const pencil = (t, dur, gain = 0.8, pan = 0) => k.play('stroke', t, { material: 'pencil', dur, gain: gain * 0.55, pan });
      const lines = (t, n, gap, dur, gain, pan) => { for (let i = 0; i < n; i++) pencil(t + i * gap, dur * r.range(0.8, 1.2), gain * r.range(0.8, 1.1), pan + r.range(-0.15, 0.15)); };
      const scribble = (t, dur, gain, pan) => k.withMinor(() => { for (let x = 0; x < dur; x += 0.085) pencil(t + x, 0.06, 0.6 * gain * (0.7 + 0.3 * ((x / 0.085) % 2)), pan + r.range(-0.1, 0.1)); });
      const letters = (t, n, cps, gain, pan) => k.withMinor(() => lines(t, n, 1 / cps, 0.05, gain * 0.6, pan));
      k.bed('room', 0, DURATION, { gain: 0.25 });
      // mar ao longe, bem baixo: a única coisa que não é papel
      for (let x = -0.6, i = 0; x < DURATION; x += 3.1, i++) k.noise(Math.max(0, x), { dur: 3.8, color: 'brown', filter: 'lowpass', f: [[0, 240], [1.9, 560], [3.8, 220]], gain: 0.03, a: 1.6, hold: 0.4, bus: 'amb', pan: i % 2 ? 0.3 : -0.3 });
      // hora e data
      letters(T.hora, 4, 7, 0.7, -0.5); pencil(T.hora + 0.65, 0.25, 0.6, -0.5); letters(T.data, 12, 6.5, 0.65, -0.4);
      k.withMinor(() => lines(0.2, 14, 0.13, 0.12, 0.2, 0.1));                                     // as ondas
      // 1 o Carpathia
      lines(T.navio, 6, 0.08, 0.22, 0.85, -0.2); k.play('tock', T.navio + 0.02, { gain: 1.4, f: 900, pan: -0.2 });
      scribble(T.navio + 0.4, 0.8, 0.5, -0.15); lines(T.navio + 0.8, 4, 0.06, 0.15, 0.55, -0.1);
      for (let i = 0; i < 2; i++) k.play('stroke', T.nota1 - 0.05 + i * 0.25, { material: 'marker', dur: 0.24, gain: 0.55, pan: -0.25 });
      // notas: número, anel, palavra, linha até a peça
      [[T.nota1, 9], [T.nota2, 9], [T.nota3, 8]].forEach(([t, nL]) => { pencil(t, 0.07, 0.7, 0.5); pencil(t + 0.05, 0.16, 0.6, 0.5); letters(t + 0.2, nL, 22, 0.7, 0.55); pencil(t + 0.2 + nL / 22, 0.2, 0.55, 0.3); k.play('tick', t + 0.44 + nL / 22, { gain: 0.45, f: 2600, pan: 0.3 }); });
      // a foto colada: papel, duas fitas, a legenda
      k.play('paper', T.foto, { gain: 1.0, dur: 0.35, pan: 0.6 }); k.play('slap', T.foto + 0.12, { gain: 0.7, pan: 0.6 });
      k.play('tape', T.foto + 0.3, { gain: 3.2, dur: 0.22, pan: 0.45 }); k.play('tape', T.foto + 0.44, { gain: 3.2, dur: 0.22, pan: 0.75 });
      letters(T.legenda, 13, 22, 0.55, 0.6);
      // visada e luz verde
      pencil(T.mira, T.luz - T.mira, 0.5, 0.1);
      k.play('ding', T.luz, { gain: 0.55, f: 'B5', pan: 0.35 }); k.play('sparkle', T.luz + 0.05, { gain: 0.22, n: 4 }); scribble(T.luz + 0.1, 0.25, 0.4, 0.35);
      // o Titanic imaginado: traços tracejados, leves
      k.play('stroke', T.titanic, { material: 'pencil', dur: 0.5, gain: 1.4, pan: 0.4 }); k.play('tick', T.titanic + 0.02, { gain: 3.0, f: 3200, pan: 0.4 }); lines(T.titanic + 0.2, 10, 0.07, 0.1, 0.45, 0.4);
      // a borracha e o risco vermelho
      k.play('erase', T.borracha, { gain: 1.6, dur: 0.55 }); pencil(T.borracha + 0.1, 0.3, 0.9, 0.5);
      // afundado: a flecha e a palavra em vermelho, o lápis pousado na mesa
      pencil(T.afundado, 0.25, 1.0, 0.4); k.play('tock', T.afundado + 0.02, { gain: 1.0, f: 420, pan: 0.4 }); letters(T.afundado + 0.05, 8, 16, 0.7, 0.55);
      k.play('tock', T.afundado + 1.1, { gain: 0.5, f: 520 });
    },
  });
}
