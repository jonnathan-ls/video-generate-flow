{
  const DURATION = 27.0;
  const PAPER = '#f2ede0', GRAPHITE = '#33343a', ACCENT = '#c8563c', WASH = '#e69c78';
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


  // ================================================================ NIMEL CAPÍTULO 1 — 6 PENCIL SKETCH 3D BURSTS
  registerStyle({
    id: 'pencil-sketch-nimel-cap1',
    name: 'Pencil Sketch — Nimel Cap 1',
    family: 'Filters over 3D',
    topic: 'O Músculo Que Lobos Não Têm (6 cenas científicas em Lápis)',
    duration: DURATION,
    fonts: [],
    render: { samples: 12, preview: 4, shutter: 0, tone: 'linear', exposure: 1, bloom: 0, vignette: 0, grain: 0, fov: 30, near: 1, far: 200, background: PAPER },

    async build(S) {
      const { THREE, K, scene, camera } = S;
      const kit = pencilKit(S, { paper: PAPER, graphite: GRAPHITE, accent: ACCENT });
      const { solid, strokes, line, write } = kit;
      const disp = (hex) => { const n = parseInt(hex.slice(1), 16); return new THREE.Vector3((n >> 16 & 255) / 255, (n >> 8 & 255) / 255, (n & 255) / 255); };

      const rub = new THREE.Vector4(-9999, -9999, 0, 0);
      S.addFilter(PAPER_FILTER, {
        paper: { value: disp(PAPER) },
        rub: { value: rub },
        smudgeA: { value: new THREE.Vector4(360, 140, 220, 65) },
        smudgeB: { value: new THREE.Vector4(1620, 80, 210, 55) },
      });

      K.sun(S, { pos: [-8, 15, 10], target: [0, 1.5, 0], power: Math.PI, size: 12, soft: 0.22 });
      scene.add(new THREE.AmbientLight('#ffffff', Math.PI * 0.34));

      // Ground plane with subtle cast shadows
      solid(new THREE.PlaneGeometry(120, 120).rotateX(-Math.PI / 2), { edges: false, cast: false, angle: 0.45, fan: 0, lift: 0.08 });

      // Page-space helper (resolution-independent 1920x1080 virtual canvas!)
      const FV = 2 * Math.tan(THREE.MathUtils.degToRad(S.R.fov) / 2) / 1080;
      const PZ = -1 / FV, PAGE_AT = 8;
      const onPage = (x, y) => [x, y, PZ];

      // Helper to sketch an expressive anatomical eye (almond lids, iris ring, hatched pupil, cornea highlight)
      const sketchEye = (parent, cx, cy, cz, r, at) => {
        const list = [];
        // Upper & lower almond eyelid curves (double-pass graphite sketch)
        for (const pass of [0, 1]) {
          const segs = 16, off = pass * 0.04, w = pass === 0 ? 4.4 : 2.6, ink = pass === 0 ? 0.92 : 0.45;
          for (let i = 0; i < segs; i++) {
            const u0 = i / segs, u1 = (i + 1) / segs;
            const x0 = cx + (u0 * 2 - 1) * r * 1.45, x1 = cx + (u1 * 2 - 1) * r * 1.45;
            const yU0 = cy + Math.sin(u0 * Math.PI) * r * 0.92 + off, yU1 = cy + Math.sin(u1 * Math.PI) * r * 0.92 + off;
            const yL0 = cy - Math.sin(u0 * Math.PI) * r * 0.72 - off, yL1 = cy - Math.sin(u1 * Math.PI) * r * 0.72 - off;
            list.push(line([x0, yU0, cz], [x1, yU1, cz], { at: at + i * 0.015, dur: 0.08, w, ink, wobble: 0.8 }));
            list.push(line([x0, yL0, cz], [x1, yL1, cz], { at: at + 0.1 + i * 0.015, dur: 0.08, w: w * 0.85, ink: ink * 0.9, wobble: 0.8 }));
          }
        }
        // Iris outer ring
        for (let k = 0; k < 22; k++) {
          const a0 = k / 22 * 6.283, a1 = (k + 1) / 22 * 6.283, ir = r * 0.66;
          list.push(line([cx + Math.cos(a0) * ir, cy + Math.sin(a0) * ir, cz + 0.02], [cx + Math.cos(a1) * ir, cy + Math.sin(a1) * ir, cz + 0.02],
            { at: at + 0.22 + k * 0.008, dur: 0.05, w: 3.6, ink: 0.88, wobble: 0.6 }));
        }
        // Radial iris hatching + dark sketched pupil
        for (let k = 0; k < 14; k++) {
          const a = k / 14 * 6.283;
          list.push(line([cx + Math.cos(a) * r * 0.32, cy + Math.sin(a) * r * 0.32, cz + 0.02], [cx + Math.cos(a) * r * 0.63, cy + Math.sin(a) * r * 0.63, cz + 0.02],
            { at: at + 0.38 + k * 0.008, dur: 0.05, w: 2.2, ink: 0.55, wobble: 0.5 }));
        }
        for (let k = 0; k < 10; k++) {
          const yy = cy + (k / 9 - 0.5) * r * 0.52;
          const dx = Math.sqrt(Math.max(0.01, (r * 0.3) ** 2 - (yy - cy) ** 2));
          list.push(line([cx - dx, yy, cz + 0.03], [cx + dx, yy, cz + 0.03], { at: at + 0.45 + k * 0.01, dur: 0.05, w: 4.8, ink: 0.94, wobble: 0.4 }));
        }
        strokes(list, { parent, ghost: 0 });
      };

      const makePageGroup = () => {
        const g = new THREE.Group();
        scene.add(g);
        return g;
      };
      const addGuide = (arr, x0, x1, y, size, at) => {
        for (const s of [-0.54, 0.54]) arr.push(line(onPage(x0, y + s * size), onPage(x1, y + s * size), { at, dur: 0.22, w: 1.8, ink: 0.22, wobble: 0.5 }));
      };
      const addCircledNum = (arr, num, cx, cy, sz, at) => {
        arr.push(...write(String(num), { x: cx - sz * 0.24, y: cy, size: sz * 0.78, w: 5.2, map: onPage, at, accent: 1, ext: 0.5, slant: 0.02 }).list);
        const R0 = sz * 0.86, M = 24, turns = 1.12, ph = 2.1;
        for (let k = 0; k < M; k++) {
          const a0 = ph + k / M * turns * 6.283, a1 = ph + (k + 1.25) / M * turns * 6.283;
          const r0 = R0 * (1 + 0.09 * k / M), r1 = R0 * (1 + 0.09 * (k + 1) / M);
          arr.push(line(onPage(cx + Math.cos(a0) * r0 * 1.05, cy + Math.sin(a0) * r0), onPage(cx + Math.cos(a1) * r1 * 1.05, cy + Math.sin(a1) * r1),
            { at: at + 0.04 + k * 0.005, dur: 0.02, w: 3.4, accent: 1, wobble: 0, loose: 0, ink: 0.88 }));
        }
      };

      // Helper to build a curved 3D brow arch geometry
      const makeArchGeo = (rx, ry, depth, thick) => {
        const sh = new THREE.Shape();
        const segs = 14;
        for (let i = 0; i <= segs; i++) {
          const u = i / segs, a = Math.PI * (0.12 + 0.76 * u);
          const x = Math.cos(a) * rx, y = Math.sin(a) * ry;
          if (i === 0) sh.moveTo(x, y); else sh.lineTo(x, y);
        }
        for (let i = segs; i >= 0; i--) {
          const u = i / segs, a = Math.PI * (0.12 + 0.76 * u);
          const x = Math.cos(a) * (rx - thick), y = Math.sin(a) * (ry - thick * 0.85);
          sh.lineTo(x, y);
        }
        sh.closePath();
        return new THREE.ExtrudeGeometry(sh, { depth, bevelEnabled: false, curveSegments: 8 }).translate(0, 0, -depth / 2);
      };

      // ================================================================ SEGMENT P0 (0.0 - 3.0s): CAPÍTULO 1 CARD
      const g0 = new THREE.Group(); scene.add(g0);
      const p0 = makePageGroup();
      {
        const ink = [];
        // Minimal 3D architectural eye & brow sketch at right-center
        solid(new THREE.SphereGeometry(1.15, 16, 12), { parent: g0, pos: [2.8, 1.8, 0], at: 0.25, lineDur: 0.5, fillAt: 0.45, fillDur: 0.6, seed: 11, crease: 38 });
        sketchEye(g0, 2.8, 1.8, 1.18, 1.08, 0.35);
        solid(makeArchGeo(2.0, 1.35, 0.55, 0.42), { parent: g0, pos: [2.8, 2.35, 0.25], at: 0.55, lineDur: 0.5, fillAt: 0.75, fillDur: 0.55, wash: WASH, washAt: 1.05, washDur: 0.5, seed: 12, over: 0.14 });
        // Sketch construction lines around eye
        const cLines = [
          line([0.2, 1.8, 0.3], [5.4, 1.8, 0.3], { at: 0.15, dur: 0.4, w: 2.0, ink: 0.28, dash: 14 }),
          line([2.8, 0.1, 0.3], [2.8, 4.1, 0.3], { at: 0.2, dur: 0.4, w: 2.0, ink: 0.28, dash: 14 }),
        ];
        strokes(cLines, { parent: g0, ghost: 0.1 });

        // Left-aligned hand-lettered Chapter 1 card on page
        const l0 = write('CAPITULO 01', { x: -830, y: 210, size: 46, w: 6.0, map: onPage, at: 0.12, cps: 18, accent: 1, ext: 0.6 });
        addGuide(ink, -860, -200, 210, 46, 0.05);
        const l1 = write('O MUSCULO QUE', { x: -830, y: 60, size: 74, w: 8.2, map: onPage, at: 0.55, cps: 18, ext: 0.7 });
        const l2 = write('LOBOS NAO TEM', { x: -830, y: -58, size: 74, w: 8.2, map: onPage, at: 1.15, cps: 18, ext: 0.7 });
        addGuide(ink, -860, 40, 60, 74, 0.45);
        addGuide(ink, -860, 40, -58, 74, 1.05);
        ink.push(...l0.list, ...l1.list, ...l2.list);
        ink.push(line(onPage(-835, -135), onPage(-835 + l2.width + 20, -130), { at: 1.85, dur: 0.4, w: 6.2, accent: 1, wobble: 1.5 }));
        const sub = write('ANATOMIA COMPARADA  PNAS 2019', { x: -830, y: -210, size: 30, w: 4.2, map: onPage, at: 1.45, cps: 42, ink: 0.65, ext: 0.4 });
        ink.push(...sub.list);
        strokes(ink, { parent: p0, onTop: true });
      }

      // ================================================================ SEGMENT P1 (3.0 - 8.0s): LAOM -> CABINHO PUXADOR
      const g1 = new THREE.Group(); scene.add(g1);
      const p1 = makePageGroup();
      {
        const t0 = 3.0;
        // 3D Canine skull orbital socket + eyeball + brow ridge
        solid(new THREE.BoxGeometry(3.8, 2.8, 1.6), { parent: g1, pos: [-1.8, 1.7, -0.8], at: t0 + 0.1, lineDur: 0.5, fillAt: t0 + 0.35, fillDur: 0.6, construct: true, seed: 21, over: 0.15 });
        solid(new THREE.SphereGeometry(1.05, 16, 12), { parent: g1, pos: [-1.8, 1.75, 0.25], at: t0 + 0.45, lineDur: 0.45, fillAt: t0 + 0.7, fillDur: 0.5, seed: 22, crease: 35 });
        sketchEye(g1, -1.8, 1.75, 1.32, 0.96, t0 + 0.55);
        solid(makeArchGeo(1.75, 1.2, 0.55, 0.38), { parent: g1, pos: [-1.8, 2.45, 0.45], at: t0 + 0.85, lineDur: 0.45, fillAt: t0 + 1.1, fillDur: 0.5, wash: WASH, washAt: t0 + 1.5, washDur: 0.55, seed: 23, over: 0.12 });

        const ink = [];
        const h1 = write('ANATOMIA DO OLHO CANINO', { x: -850, y: 445, size: 36, w: 5.0, map: onPage, at: t0 + 0.1, cps: 28, ink: 0.75 });
        addGuide(ink, -880, 120, 445, 36, t0 + 0.05);
        ink.push(...h1.list);

        const lat1 = write('LEVATOR ANGULI', { x: 110, y: 200, size: 42, w: 5.6, map: onPage, at: t0 + 0.4, cps: 20 });
        const lat2 = write('OCULI MEDIALIS', { x: 110, y: 126, size: 42, w: 5.6, map: onPage, at: t0 + 1.15, cps: 20 });
        ink.push(...lat1.list, ...lat2.list);
        // Playful terracotta strike-through on "feitiço de filme"
        ink.push(line(onPage(95, 206), onPage(110 + lat1.width + 18, 194), { at: t0 + 2.25, dur: 0.35, w: 5.6, accent: 1, wobble: 1.4 }));
        ink.push(line(onPage(95, 132), onPage(110 + lat2.width + 18, 120), { at: t0 + 2.55, dur: 0.35, w: 5.6, accent: 1, wobble: 1.4 }));

        // Simplified name: CABINHO PUXADOR
        addCircledNum(ink, 1, 135, -35, 44, t0 + 3.0);
        const simp = write('CABINHO PUXADOR', { x: 205, y: -35, size: 48, w: 6.8, map: onPage, at: t0 + 3.15, cps: 18, accent: 1, ext: 0.7 });
        addGuide(ink, 80, 880, -35, 48, t0 + 2.95);
        ink.push(...simp.list);
        // Leader arrow pointing left toward the 3D washed brow muscle
        ink.push(line(onPage(82, -35), onPage(-165, 125), { at: t0 + 3.7, dur: 0.32, w: 3.4, accent: 1, wobble: 1.0 }));
        ink.push(line(onPage(-165, 125), onPage(-130, 122), { at: t0 + 4.0, dur: 0.08, w: 3.8, accent: 1, wobble: 0 }));
        ink.push(line(onPage(-165, 125), onPage(-148, 92), { at: t0 + 4.04, dur: 0.08, w: 3.8, accent: 1, wobble: 0 }));
        strokes(ink, { parent: p1, onTop: true });
      }

      // ================================================================ SEGMENT P2 (8.0 - 13.0s): ANIMATED PULL-CABLE RAISING THE BROW
      const g2 = new THREE.Group(); g2.position.set(-0.6, -0.55, 0); scene.add(g2);
      const p2 = makePageGroup();
      let p2Brow = null, p2Cable = null;
      {
        const t0 = 8.0;
        // Static eyeball + lower socket
        solid(new THREE.SphereGeometry(1.15, 16, 12), { parent: g2, pos: [-1.4, 1.5, 0], at: t0 + 0.05, lineDur: 0.35, fillAt: t0 + 0.2, fillDur: 0.45, seed: 31, crease: 36 });
        sketchEye(g2, -1.4, 1.5, 1.18, 1.05, t0 + 0.12);
        // Animated pivoting brow arch!
        p2Brow = new THREE.Group();
        p2Brow.position.set(-2.9, 2.35, 0.25); // pivot at outer corner so inner corner lifts up!
        g2.add(p2Brow);
        solid(makeArchGeo(1.85, 1.15, 0.55, 0.42), { parent: p2Brow, pos: [1.5, -0.1, 0], at: t0 + 0.15, lineDur: 0.4, fillAt: t0 + 0.35, fillDur: 0.45, seed: 32, over: 0.12 });

        // Hero LAOM pull-cable cylinder with terracotta marker wash!
        p2Cable = solid(new THREE.CylinderGeometry(0.18, 0.24, 1.9, 10).rotateZ(-0.22), {
          parent: g2, pos: [-0.25, 3.65, 0.35], at: t0 + 0.35, lineDur: 0.35, fillAt: t0 + 0.55, fillDur: 0.4,
          wash: WASH, washAt: t0 + 0.75, washDur: 0.5, seed: 33, over: 0.08, crease: 45
        });

        // Tension arrows above the pull-cable
        const arrs = [];
        for (let i = 0; i < 3; i++) {
          const x = -0.55 + i * 0.35;
          arrs.push(
            line([x, 3.9, 0.65], [x, 4.95, 0.65], { at: t0 + 1.3 + i * 0.18, dur: 0.28, w: 5.5, accent: 1, wobble: 0.8 }),
            line([x - 0.18, 4.65, 0.65], [x, 4.95, 0.65], { at: t0 + 1.55 + i * 0.18, dur: 0.08, w: 4.5, accent: 1, wobble: 0 }),
            line([x + 0.18, 4.65, 0.65], [x, 4.95, 0.65], { at: t0 + 1.58 + i * 0.18, dur: 0.08, w: 4.5, accent: 1, wobble: 0 })
          );
        }
        strokes(arrs, { parent: g2, ghost: 0 });

        const ink = [];
        const hd = write('MECANICA DO MOVIMENTO · AU101', { x: -850, y: 445, size: 36, w: 5.0, map: onPage, at: t0 + 0.1, cps: 28, ink: 0.75 });
        addGuide(ink, -880, 220, 445, 36, t0 + 0.05);
        ink.push(...hd.list);

        addCircledNum(ink, 1, 160, 140, 44, t0 + 0.9);
        const n1 = write('PUXA PARA CIMA', { x: 230, y: 140, size: 46, w: 6.4, map: onPage, at: t0 + 1.05, cps: 20, accent: 1, ext: 0.6 });
        addGuide(ink, 110, 880, 140, 46, t0 + 0.85);
        ink.push(...n1.list);

        addCircledNum(ink, 2, 160, -20, 44, t0 + 2.1);
        const n2 = write('CANTO INTERNO', { x: 230, y: -20, size: 46, w: 6.2, map: onPage, at: t0 + 2.25, cps: 20, ext: 0.6 });
        addGuide(ink, 110, 880, -20, 46, t0 + 2.05);
        ink.push(...n2.list);

        // Leader lines
        ink.push(line(onPage(105, 140), onPage(-55, 180), { at: t0 + 1.55, dur: 0.25, w: 3.2, accent: 1 }));
        ink.push(line(onPage(105, -20), onPage(-65, 55), { at: t0 + 2.8, dur: 0.25, w: 3.2, ink: 0.85 }));
        strokes(ink, { parent: p2, onTop: true });
      }

      // ================================================================ SEGMENT P3 (13.0 - 17.5s): WOLF BROW RIDGE + ERASER RUB
      const g3 = new THREE.Group(); scene.add(g3);
      const p3 = makePageGroup();
      const p3Fade = { value: 1 };
      {
        const t0 = 13.0;
        // Sharper, flatter wolf brow ridge in cool graphite
        solid(new THREE.BoxGeometry(4.4, 0.72, 0.75), { parent: g3, pos: [-1.2, 2.85, 0.1], rot: [0, 0, -0.06], at: t0 + 0.1, lineDur: 0.45, fillAt: t0 + 0.35, fillDur: 0.5, seed: 41, over: 0.16 });
        solid(new THREE.SphereGeometry(1.05, 16, 12), { parent: g3, pos: [-1.4, 1.55, 0], at: t0 + 0.25, lineDur: 0.4, fillAt: t0 + 0.45, fillDur: 0.45, seed: 42, crease: 36 });
        sketchEye(g3, -1.4, 1.55, 1.08, 0.92, t0 + 0.28);

        // Dashed ghost muscle (gets erased by PAPER_FILTER rub!)
        const ghostM = [];
        for (let i = 0; i < 6; i++) {
          const x = -0.5 + i * 0.16;
          ghostM.push(line([x, 3.1, 0.35], [x + 0.25, 4.75, 0.35], { at: t0 + 0.5 + i * 0.06, dur: 0.22, w: 3.4, ink: 0.75, dash: 14, wobble: 1.1 }));
        }
        strokes(ghostM, { parent: g3, ghost: 0, opacity: p3Fade });

        // 3 faint loose fibers remaining after eraser
        const looseF = [
          line([-0.3, 3.2, 0.4], [-0.15, 3.65, 0.4], { at: t0 + 2.3, dur: 0.25, w: 2.0, ink: 0.38, wobble: 1.8 }),
          line([0.05, 3.15, 0.4], [0.22, 3.55, 0.4], { at: t0 + 2.45, dur: 0.25, w: 2.0, ink: 0.35, wobble: 1.8 }),
          line([-0.08, 3.35, 0.4], [0.02, 3.72, 0.4], { at: t0 + 2.6, dur: 0.25, w: 1.8, ink: 0.32, wobble: 1.8 }),
        ];
        strokes(looseF, { parent: g3, ghost: 0 });

        const ink = [];
        const hd = write('LOBO CINZENTO · CANIS LUPUS', { x: -850, y: 445, size: 36, w: 5.0, map: onPage, at: t0 + 0.1, cps: 28, ink: 0.75 });
        addGuide(ink, -880, 220, 445, 36, t0 + 0.05);
        ink.push(...hd.list);

        const w1 = write('CABO AUSENTE', { x: 140, y: 140, size: 48, w: 6.4, map: onPage, at: t0 + 0.9, cps: 18 });
        addGuide(ink, 110, 860, 140, 48, t0 + 0.8);
        ink.push(...w1.list);
        // Strike through + terracotta "SEM FORCA" when eraser rubs!
        ink.push(line(onPage(125, 145), onPage(140 + w1.width + 16, 136), { at: t0 + 1.85, dur: 0.32, w: 5.2, accent: 1, wobble: 1.2 }));
        const w2 = write('FIBRAS SOLTAS', { x: 140, y: 15, size: 42, w: 5.4, map: onPage, at: t0 + 2.05, cps: 20, ink: 0.7 });
        const w3 = write('SEM FORCA', { x: 140, y: -105, size: 52, w: 7.4, map: onPage, at: t0 + 2.65, cps: 16, accent: 1, ext: 0.7 });
        ink.push(...w2.list, ...w3.list);
        strokes(ink, { parent: p3, onTop: true });
      }

      // ================================================================ SEGMENT P4 (17.5 - 22.0s): OPTICAL TRICK (BIG EYES + SAD BROW)
      const g4 = new THREE.Group(); g4.position.set(-1.35, -0.1, 0); g4.scale.setScalar(0.84); scene.add(g4);
      const p4 = makePageGroup();
      {
        const t0 = 17.5;
        // Paired expressive eyes + rising inner brows
        for (const sx of [-1, 1]) {
          solid(new THREE.SphereGeometry(1.12, 16, 12), { parent: g4, pos: [sx * 1.9 - 1.5, 1.75, 0], at: t0 + 0.1 + (sx > 0 ? 0.15 : 0), lineDur: 0.4, fillAt: t0 + 0.3, fillDur: 0.45, seed: 50 + sx, crease: 36 });
          sketchEye(g4, sx * 1.9 - 1.5, 1.75, 1.15, 0.95, t0 + 0.18 + (sx > 0 ? 0.12 : 0));
          solid(makeArchGeo(1.48, 0.92, 0.45, 0.35), {
            parent: g4, pos: [sx * 1.9 - 1.5, 2.65, 0.2], rot: [0, 0, sx * 0.28],
            at: t0 + 0.55, lineDur: 0.4, fillAt: t0 + 0.8, fillDur: 0.45,
            wash: WASH, washAt: t0 + 1.15, washDur: 0.5, seed: 55 + sx, over: 0.1
          });
        }
        // Dashed proportion circles around eyes (baby-eye optical enlargement)
        const rings = [];
        for (const sx of [-1, 1]) {
          const cx = sx * 1.9 - 1.5;
          for (let k = 0; k < 24; k++) {
            const a0 = k / 24 * 6.283, a1 = (k + 1) / 24 * 6.283, r = 1.52;
            rings.push(line([cx + Math.cos(a0) * r, 1.75 + Math.sin(a0) * r, 1.15], [cx + Math.cos(a1) * r, 1.75 + Math.sin(a1) * r, 1.15],
              { at: t0 + 0.9 + k * 0.015, dur: 0.06, w: 3.0, accent: 1, dash: 10, wobble: 0.6 }));
          }
        }
        strokes(rings, { parent: g4, ghost: 0 });

        const ink = [];
        const hd = write('ILUSAO OPTICA DUPLA', { x: -850, y: 445, size: 36, w: 5.0, map: onPage, at: t0 + 0.1, cps: 28, ink: 0.75 });
        addGuide(ink, -880, 100, 445, 36, t0 + 0.05);
        ink.push(...hd.list);

        addCircledNum(ink, 1, 210, 150, 42, t0 + 0.8);
        const n1 = write('OLHOS MAIORES', { x: 275, y: 150, size: 42, w: 6.0, map: onPage, at: t0 + 0.95, cps: 22, ext: 0.6 });
        addGuide(ink, 160, 880, 150, 42, t0 + 0.75);
        ink.push(...n1.list);

        addCircledNum(ink, 2, 210, -20, 42, t0 + 1.85);
        const n2 = write('ARCO TRISTE', { x: 275, y: -20, size: 44, w: 6.6, map: onPage, at: t0 + 2.0, cps: 20, accent: 1, ext: 0.6 });
        addGuide(ink, 160, 880, -20, 44, t0 + 1.8);
        ink.push(...n2.list);
        strokes(ink, { parent: p4, onTop: true });
      }

      // ================================================================ SEGMENT P5 (22.0 - 27.0s): 27 CÃES vs 9 LOBOS — 3D COLUMNS
      const g5 = new THREE.Group(); g5.position.set(-1.45, -0.35, 0); g5.scale.setScalar(0.82); scene.add(g5);
      const p5 = makePageGroup();
      let colDog = null, colWolf = null;
      {
        const t0 = 22.0;
        // Architectural base plinth
        solid(new THREE.BoxGeometry(8.2, 0.35, 3.2), { parent: g5, pos: [-1.2, 0.175, 0], at: t0 + 0.05, lineDur: 0.35, fillAt: t0 + 0.2, fillDur: 0.4, seed: 61, over: 0.15 });
        // Tall 3D Column: CÃES (27) with terracotta marker wash
        colDog = solid(new THREE.BoxGeometry(2.1, 4.6, 1.8), {
          parent: g5, pos: [-2.8, 2.65, 0], at: t0 + 0.35, lineDur: 0.55, fillAt: t0 + 0.65, fillDur: 0.6,
          wash: WASH, washAt: t0 + 1.05, washDur: 0.65, construct: true, seed: 62, over: 0.14
        });
        // Short 3D Column: LOBOS (9) in cool graphite
        colWolf = solid(new THREE.BoxGeometry(2.1, 1.15, 1.8), {
          parent: g5, pos: [0.5, 0.925, 0], at: t0 + 0.6, lineDur: 0.45, fillAt: t0 + 0.9, fillDur: 0.5,
          seed: 63, over: 0.12
        });
        // Upward arrow beside CÃES column
        const upA = [
          line([-4.45, 0.6, 0.8], [-4.45, 4.95, 0.8], { at: t0 + 1.4, dur: 0.4, w: 6.2, accent: 1, wobble: 0.8 }),
          line([-4.78, 4.5, 0.8], [-4.45, 4.95, 0.8], { at: t0 + 1.78, dur: 0.08, w: 5.0, accent: 1, wobble: 0 }),
          line([-4.12, 4.5, 0.8], [-4.45, 4.95, 0.8], { at: t0 + 1.82, dur: 0.08, w: 5.0, accent: 1, wobble: 0 }),
        ];
        strokes(upA, { parent: g5, ghost: 0 });

        const ink = [];
        const hd = write('TESTE DE 2 MINUTOS · KAMINSKI 2019', { x: -850, y: 445, size: 36, w: 5.0, map: onPage, at: t0 + 0.1, cps: 30, ink: 0.75 });
        addGuide(ink, -880, 320, 445, 36, t0 + 0.05);
        ink.push(...hd.list);

        addCircledNum(ink, 1, 195, 190, 44, t0 + 1.1);
        const c1 = write('27 CAES', { x: 265, y: 190, size: 52, w: 7.2, map: onPage, at: t0 + 1.25, cps: 18, accent: 1, ext: 0.7 });
        const c1s = write('MAIS VEZES E FORCA', { x: 265, y: 112, size: 32, w: 4.5, map: onPage, at: t0 + 1.8, cps: 24, ink: 0.8 });
        addGuide(ink, 145, 880, 190, 52, t0 + 1.05);
        ink.push(...c1.list, ...c1s.list);

        addCircledNum(ink, 2, 195, -55, 44, t0 + 2.2);
        const c2 = write('9 LOBOS', { x: 265, y: -55, size: 48, w: 6.2, map: onPage, at: t0 + 2.35, cps: 18, ext: 0.6 });
        const c2s = write('QUASE NENHUM MOVIMENTO', { x: 265, y: -125, size: 28, w: 4.0, map: onPage, at: t0 + 2.85, cps: 26, ink: 0.65 });
        addGuide(ink, 145, 880, -55, 48, t0 + 2.15);
        ink.push(...c2.list, ...c2s.list);
        strokes(ink, { parent: p5, onTop: true });
      }

      const segs = [
        { a: 0.0, b: 3.0, g: g0, p: p0, cam: (u) => [[0.5 - u * 0.9, 2.2 + u * 0.3, 12.2 - u * 0.6], [0.4, 1.9, 0]] },
        { a: 3.0, b: 8.0, g: g1, p: p1, cam: (u) => [[-0.4 - u * 1.1, 2.6 + u * 0.35, 11.4 - u * 0.7], [-0.4, 2.0, 0]] },
        { a: 8.0, b: 13.0, g: g2, p: p2, cam: (u) => [[-0.2 + u * 0.8, 3.0 + u * 0.4, 11.2 - u * 0.6], [-0.2, 2.3, 0]] },
        { a: 13.0, b: 17.5, g: g3, p: p3, cam: (u) => [[-0.6 + u * 0.9, 2.7 + u * 0.3, 11.4 - u * 0.5], [-0.4, 2.2, 0]] },
        { a: 17.5, b: 22.0, g: g4, p: p4, cam: (u) => [[0.2 - u * 0.8, 2.4 + u * 0.3, 12.0 - u * 0.7], [0.0, 2.0, 0]] },
        { a: 22.0, b: 27.1, g: g5, p: p5, cam: (u) => [[-2.4 + u * 1.2, 4.0 + u * 0.5, 15.6 - u * 0.7], [-0.4, 1.9, 0]] },
      ];
      const sc = new THREE.Vector3();

      return {
        update(t) {
          kit.U.uTime.value = t;
          kit.U.uBoil.value = Math.floor(t * 7.5 + 0.5);

          let active = segs[0];
          for (const s of segs) {
            const on = t >= s.a && t < s.b;
            s.g.visible = on;
            s.p.visible = on;
            if (on) active = s;
          }
          const u = K.clamp((t - active.a) / Math.max(0.1, active.b - active.a), 0, 1);
          const [eye, tgt] = active.cam(u);
          K.look(camera, eye, tgt);
          camera.updateMatrixWorld();

          active.p.position.copy(camera.position);
          active.p.quaternion.copy(camera.quaternion);
          active.p.scale.setScalar(PAGE_AT * FV);
          active.p.updateMatrixWorld();

          // Live brow-pull animation in P2 (8.0 - 13.0s)
          if (active === segs[2] && p2Brow && p2Cable) {
            const pull = K.smooth(9.0, 11.4, t) * 0.92 + 0.08 * Math.sin(t * 3.0) * K.smooth(11.0, 11.8, t);
            p2Brow.rotation.z = pull * 0.28;
            p2Cable.scale.y = 1.0 - pull * 0.24;
            p2Cable.position.y = 3.65 + pull * 0.22;
          }

          // Live eraser rub in P3 (13.0 - 17.5s)
          if (active === segs[3]) {
            const e = K.smooth(14.5, 15.35, t);
            p3Fade.value = 1 - 0.86 * e;
            if (e > 0) {
              sc.set(-0.05, 3.9, 0.35).project(camera);
              rub.set((sc.x * 0.5 + 0.5) * S.W, (sc.y * 0.5 + 0.5) * S.H, 165 * e, 34 + 22 * e);
            } else rub.set(-9999, -9999, 0, 0);
          } else {
            rub.set(-9999, -9999, 0, 0);
          }
        },
      };
    },

    sound(k) {
      const r = globalThis.K.rng(17);
      const pencil = (t, dur, gain = 0.75, pan = 0) => k.play('stroke', t, { material: 'pencil', dur, gain: gain * 0.5, pan });
      const lines = (t, n, gap, dur, gain, pan) => { for (let i = 0; i < n; i++) pencil(t + i * gap, dur * r.range(0.8, 1.2), gain * r.range(0.8, 1.1), pan + r.range(-0.15, 0.15)); };
      // P0 (0-3s): chapter card lettering + underline
      lines(0.15, 10, 0.08, 0.09, 0.65, -0.35);
      pencil(1.85, 0.35, 0.85, -0.2);
      // P1 (3-8s): anatomy + strike-through + CABINHO PUXADOR
      lines(3.15, 8, 0.09, 0.14, 0.6, -0.25);
      k.play('stroke', 4.5, { material: 'marker', dur: 0.45, gain: 0.55, pan: -0.2 });
      pencil(5.25, 0.32, 0.85, 0.35); pencil(5.55, 0.32, 0.85, 0.35);
      lines(6.15, 8, 0.07, 0.08, 0.65, 0.35);
      // P2 (8-13s): marker wash + pull arrows
      k.play('stroke', 8.75, { material: 'marker', dur: 0.45, gain: 0.6, pan: -0.1 });
      lines(9.3, 6, 0.16, 0.18, 0.75, 0.0);
      // P3 (13-17.5s): dashed ghost + authentic eraser rub!
      lines(13.5, 6, 0.07, 0.1, 0.55, -0.1);
      k.play('erase', 14.55, { gain: 1.5, dur: 0.65, pan: -0.1 });
      pencil(14.85, 0.32, 0.8, 0.4);
      // P4 (17.5-22s): optical rings + marker
      k.play('stroke', 18.65, { material: 'marker', dur: 0.45, gain: 0.55, pan: -0.15 });
      lines(18.4, 8, 0.09, 0.09, 0.55, 0.0);
      // P5 (22-27s): 3D columns + marker wash + upward arrow
      lines(22.35, 8, 0.08, 0.14, 0.65, -0.25);
      k.play('stroke', 23.05, { material: 'marker', dur: 0.55, gain: 0.65, pan: -0.3 });
      pencil(23.4, 0.38, 0.9, -0.4);
      k.play('tock', 23.82, { gain: 0.8, f: 520, pan: -0.3 });
    },
  });
}
