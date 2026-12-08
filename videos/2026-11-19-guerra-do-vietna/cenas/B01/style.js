// B01: Vietnã 1946–1954 (voz 59,5–122,5 s) no estilo Low-Poly, a partir da âncora v2.
// Cinco lugares: Haiphong, Hanói à noite, porto + dominós, Dien Bien Phu, mapa do paralelo 17. Câmera = um K.path só.
window.STYLE = window.registerStyle((() => {
  // Respiros (skill audio): a voz para 4–6 s depois do acontecimento. Os tempos abaixo são do roteiro sem respiro
  // (0–63 s); numa janela em volta de cada respiro a cena anda mais devagar (nunca para) e depois segue igual.
  // CLK.E(real) → tempo da cena · CLK.W(cena) → real. s0–s1 = janela em tempo da cena, d = respiro, at = corte da voz.
  const RESP = [{ s0: 12.6, s1: 20.25, d: 2.5, at: 13.75 }, { s0: 45.95, s1: 49.85, d: 3.0, at: 47.06 }];
  const DUR = 63.0 + RESP.reduce((s, r) => s + r.d, 0);
  const CLK = (() => {
    const dt = 0.005, n = Math.ceil(DUR / dt) + 2, E = new Float64Array(n); let sh = 0;
    const win = RESP.map((r) => { const a = r.s0 + sh, T = r.s1 - r.s0 + r.d; sh += r.d; return { a, T, k: r.d / (0.75 * T) }; });
    const ss = (e0, e1, x) => { const u = Math.min(1, Math.max(0, (x - e0) / (e1 - e0))); return u * u * (3 - 2 * u); };
    for (let i = 1; i < n; i++) { const t = (i - 0.5) * dt; let r = 1; for (const w of win) { const x = (t - w.a) / w.T; if (x > 0 && x < 1) r -= w.k * ss(0, 0.25, x) * ss(1, 0.75, x); } E[i] = E[i - 1] + r * dt; }
    const at = (t) => { const f = Math.min(n - 1.001, Math.max(0, t / dt)), i = Math.floor(f); return E[i] + (E[i + 1] - E[i]) * (f - i); };
    const inv = (u) => { let lo = 0, hi = n - 1; while (hi - lo > 1) { const m = (lo + hi) >> 1; if (E[m] < u) lo = m; else hi = m; } return (lo + (u - E[lo]) / ((E[hi] - E[lo]) || 1)) * dt; };
    return { E: at, W: inv };
  })();
  const TS = [9.0, 17.7, 38.0, 49.4];               // trocas de lugar (câmera dentro das nuvens)
  const FONT = '400 150px "Anton"';
  const PAL = {
    olive: '#6c7a4e', oliveDark: '#55633d', khaki: '#a09a6c', khakiDark: '#7e7a54',
    cream: '#f1e6d0', creamDark: '#d9c9ac', sand: '#ecd3a0', coral: '#e08a6c', teal: '#4f9aa5', slate: '#47707a',
    grass: '#a5bf66', meadow: '#86ad5c', forest: '#5d9160', pine: '#3f7d62', leaf: '#74a857', trunk: '#7d5e4e',
    road: '#6d6b66', roadLine: '#f4ead6', stone: '#cdbfa6', iron: '#2f343b', ink: '#22303c', accent: '#e9684a',
    glass: '#2f4b57', skin: '#e6bb95', paper: '#fff6e4', hill: '#8fb47a', hillFar: '#a9c49a',
    navy: '#7b858c', navyDark: '#5d666d', deck: '#b3a483', ochre: '#e2b45e', terracotta: '#c0603e', shutter: '#4d8a6a',
    sea: '#3f8fa6', seaDeep: '#2f7891', seaLight: '#5aa6b5', jungle: '#4f8a52',
  };
  const _hsl = {};
  function tone(hex, key, amount = 1) {
    const c = new THREE.Color(hex); c.getHSL(_hsl);
    return c.setHSL(_hsl.h + (K.hash(key, 1.3) - 0.5) * 0.03 * amount, K.clamp(_hsl.s * (1 + (K.hash(key, 7.7) - 0.5) * 0.22 * amount)), K.clamp(_hsl.l * (1 + (K.hash(key, 13.1) - 0.5) * 0.15 * amount)));
  }

  // ---------------------------------------------------------------- ferramentas de faceta (da base)
  const _a = new THREE.Vector3(), _b = new THREE.Vector3(), _c = new THREE.Vector3(), _n = new THREE.Vector3(), _m = new THREE.Vector3();
  function jitter(geo, amount, seed = 1, flatY = false) {
    const p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const k = Math.round(p.getX(i) * 500) * 0.731 + Math.round(p.getY(i) * 500) * 1.913 + Math.round(p.getZ(i) * 500) * 3.377 + seed * 17.17;
      p.setXYZ(i, p.getX(i) + (K.hash(k, 1) - 0.5) * 2 * amount, p.getY(i) + (flatY ? 0 : (K.hash(k, 2) - 0.5) * 2 * amount), p.getZ(i) + (K.hash(k, 3) - 0.5) * 2 * amount);
    }
    return geo;
  }
  function facet(src, paint) {
    const g = src.index ? src.toNonIndexed() : src, p = g.attributes.position, pos = [], col = [], nor = [];
    for (let i = 0; i < p.count; i += 3) {
      _a.fromBufferAttribute(p, i); _b.fromBufferAttribute(p, i + 1); _c.fromBufferAttribute(p, i + 2);
      _n.subVectors(_b, _a).cross(_m.subVectors(_c, _a));
      if (_n.length() < 1e-9) continue;
      _n.normalize(); _m.copy(_a).add(_b).add(_c).divideScalar(3);
      const k = paint(_m, _n, i / 3);
      for (const v of [_a, _b, _c]) { pos.push(v.x, v.y, v.z); col.push(k.r, k.g, k.b); nor.push(_n.x, _n.y, _n.z); }
    }
    const out = new THREE.BufferGeometry();
    for (const [name, arr] of [['position', pos], ['color', col], ['normal', nor]]) out.setAttribute(name, new THREE.Float32BufferAttribute(arr, 3));
    return out;
  }
  function merge(list) {
    const out = new THREE.BufferGeometry();
    for (const name of Object.keys(list[0].attributes)) {
      const size = list[0].attributes[name].itemSize, arr = new Float32Array(list.reduce((s, g) => s + g.attributes[name].array.length, 0));
      let o = 0; for (const g of list) { arr.set(g.attributes[name].array, o); o += g.attributes[name].array.length; }
      out.setAttribute(name, new THREE.BufferAttribute(arr, size));
    }
    return out;
  }
  const MAT = new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 0.9, metalness: 0 });
  const _q = new THREE.Quaternion(), _e = new THREE.Euler(), _mat = new THREE.Matrix4();
  function B(seed = 1) {
    const list = []; let n = 0;
    const add = (g, pos, col, o = {}) => {
      if (o.jit) jitter(g, o.jit, seed + n);
      if (o.scale) g.scale(o.scale[0], o.scale[1], o.scale[2]);
      _e.set((o.rot || [0, 0, 0])[0], (o.rot || [0, 0, 0])[1], (o.rot || [0, 0, 0])[2]); _q.setFromEuler(_e);
      g.applyMatrix4(_mat.compose(new THREE.Vector3(pos[0], pos[1], pos[2]), _q, new THREE.Vector3(1, 1, 1)));
      const s = seed * 7 + (n++) * 3.3, amt = o.amt == null ? 0.8 : o.amt, shade = o.shade == null ? 0.12 : o.shade;
      list.push(facet(g, (c, nn, i) => {
        const base = Array.isArray(col) ? col[Math.floor(K.hash(c.x * 9 + c.y * 5 + c.z * 3 + s) * col.length) % col.length] : col;
        return tone(base, c.x * 13 + c.y * 7 + c.z * 3 + s, amt).multiplyScalar(1 + shade * (nn.y - 0.2));
      }));
      return api;
    };
    const api = {
      box: (w, h, d, pos, col, o) => add(new THREE.BoxGeometry(w, h, d, (o && o.seg) || 1, 1, (o && o.seg) || 1), pos, col, o),
      cyl: (rt, rb, h, sides, pos, col, o) => add(new THREE.CylinderGeometry(rt, rb, h, sides, 1), pos, col, o),
      ico: (r, detail, pos, col, o) => add(new THREE.IcosahedronGeometry(r, detail), pos, col, o),
      cone: (r, h, sides, pos, col, o) => add(new THREE.ConeGeometry(r, h, sides, 1), pos, col, o),
      raw: (g, pos, col, o) => add(g, pos, col, o),
      geo: () => merge(list),
      mesh: (o = {}) => { const m = new THREE.Mesh(merge(list), o.mat || MAT); m.castShadow = o.cast !== false; m.receiveShadow = true; return m; },
    };
    return api;
  }

  // ---------------------------------------------------------------- relógio comum dos shaders (mar, árvores, panos, multidão)
  const U = { time: { value: 0 }, amp: { value: 1 }, cheer: { value: 0 } };
  const WV = [[0.9, 0.6, 1.4, 0.15], [-0.5, 1.3, 1.9, 0.10], [2.1, -1.7, 2.6, 0.055], [3.3, 2.9, 3.4, 0.03], [-4.1, 0.7, 4.0, 0.018]];
  const wave = (x, z, t) => WV.reduce((s, [a, b, w, A]) => s + A * Math.sin(a * x + b * z + w * t), 0) * U.amp.value;
  const WAVE_GLSL = 'float wv(vec2 p, float t){ return (' + WV.map(([a, b, w, A]) => `${A.toFixed(3)}*sin(${a.toFixed(2)}*p.x+(${b.toFixed(2)})*p.y+${w.toFixed(2)}*t)`).join('+') + ')*uAmp; }';
  // o mar e o que boia nele sobem e descem com a mesma onda (espuma clara na crista)
  function waveify(mat, o = {}) {
    mat.onBeforeCompile = (sh) => {
      sh.uniforms.uTime = U.time; sh.uniforms.uAmp = U.amp;
      sh.vertexShader = 'uniform float uTime; uniform float uAmp;\n' + WAVE_GLSL + '\n' + sh.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
        vec4 wp0 = modelMatrix * vec4(position, 1.0);
        float hh = wv(wp0.xz, uTime);
        transformed.y += hh + ${(o.lift || 0).toFixed(3)};
        ${o.foam ? `#if defined(USE_COLOR)
          float fo = smoothstep(0.17, 0.30, hh + 0.04 * sin(wp0.x * 3.1 + wp0.z * 2.3));
          vColor.rgb = mix(vColor.rgb, vec3(0.93, 0.96, 0.95), fo * 0.85);
        #endif` : ''}`);
    };
    mat.customProgramCacheKey = () => 'wave' + (o.key || '');
    return mat;
  }
  // árvores e palmeiras balançam (a altura do vértice manda na amplitude; fase pela posição da instância)
  function swayMat(key, amp = 0.035) {
    const m = MAT.clone();
    m.onBeforeCompile = (sh) => {
      sh.uniforms.uTime = U.time; sh.uniforms.uCheer = U.cheer;
      sh.vertexShader = 'uniform float uTime; uniform float uCheer;\n' + sh.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
        #ifdef USE_INSTANCING
          vec3 ip = instanceMatrix[3].xyz;
        #else
          vec3 ip = vec3(0.0);
        #endif
        float hk = max(position.y, 0.0);
        ${key === 'crowd'
          ? `transformed.x += sin(uTime * 2.1 + ip.x * 3.7 + ip.z * 2.3) * 0.12 * hk;
             transformed.y += abs(sin(uTime * 6.5 + ip.x * 5.3 + ip.z * 3.1)) * 0.035 * uCheer;`
          : `float sw = sin(uTime * 1.7 + ip.x * 0.8 + ip.z * 0.6) + 0.45 * sin(uTime * 3.3 + ip.x * 1.7 + ip.z * 1.1);
             transformed.x += sw * ${amp.toFixed(3)} * hk * hk;
             transformed.z += cos(uTime * 1.3 + ip.z * 0.9) * ${(amp * 0.6).toFixed(3)} * hk * hk;`}`);
    };
    m.customProgramCacheKey = () => 'sway' + key;
    return m;
  }
  const SWAY = swayMat('tree'), CROWDM = swayMat('crowd');
  const glowMat = (hex, k = 3) => new THREE.MeshBasicMaterial({ color: new THREE.Color(hex).multiplyScalar(k), toneMapped: true });

  // ---------------------------------------------------------------- peças
  function pineGeo(seed) {
    const b = B(seed);
    b.cyl(0.04, 0.06, 0.26, 5, [0, 0.13, 0], PAL.trunk);
    [[0.33, 0.46, 0.2], [0.25, 0.42, 0.5], [0.165, 0.4, 0.78]].forEach(([rad, h, y]) => b.cone(rad, h, 6, [0, y + h / 2, 0], PAL.pine, { jit: 0.02 }));
    return b.geo();
  }
  function treeGeo(seed, colour) {
    const b = B(seed);
    b.cyl(0.035, 0.055, 0.42, 5, [0, 0.21, 0], PAL.trunk);
    b.ico(0.36, 1, [0, 0.7, 0], colour, { jit: 0.05, scale: [1, 0.92, 1] });
    b.ico(0.22, 1, [0.2, 0.52, 0.08], colour, { jit: 0.035 });
    return b.geo();
  }
  function palmGeo(seed) {
    const b = B(seed);
    for (let i = 0; i < 5; i++) b.cyl(0.028 - i * 0.002, 0.034 - i * 0.002, 0.21, 5, [i * 0.02, 0.1 + i * 0.19, 0], PAL.trunk, { rot: [0, 0, -0.1] });
    const top = [0.1, 1.0, 0];
    for (let k = 0; k < 7; k++) { const a = k * Math.PI * 2 / 7 + 0.3; b.box(0.5, 0.02, 0.11, [top[0] + Math.cos(a) * 0.23, top[1] - 0.07, Math.sin(a) * 0.23], PAL.leaf, { rot: [0, -a, -0.38], amt: 1 }); }
    b.ico(0.055, 0, top, PAL.trunk);
    return b.geo();
  }
  function personGeo(shirt, pants, seed, helmet) {
    const b = B(seed);
    b.cyl(0.055, 0.06, 0.13, 6, [0, 0.065, 0], pants, { amt: 0.5 });
    b.cyl(0.07, 0.06, 0.14, 6, [0, 0.2, 0], shirt, { amt: 0.7 });
    b.ico(0.055, 1, [0, 0.31, 0], PAL.skin, { amt: 0.3, jit: 0.006 });
    if (helmet) b.ico(0.064, 1, [0, 0.335, 0], PAL.oliveDark, { amt: 0.5, scale: [1, 0.7, 1] });
    else b.ico(0.058, 0, [0, 0.335, 0], PAL.ink, { amt: 0.3, scale: [1, 0.55, 1] });
    return b.geo();
  }
  function crowdGeo(shirt, pants, hat, seed) {
    const b = B(seed);
    b.cyl(0.05, 0.055, 0.13, 5, [0, 0.065, 0], pants, { amt: 0.4 });
    b.cyl(0.066, 0.055, 0.14, 5, [0, 0.2, 0], shirt, { amt: 0.6 });
    b.ico(0.05, 0, [0, 0.31, 0], PAL.skin, { amt: 0.3 });
    if (hat) b.cone(0.11, 0.07, 8, [0, 0.37, 0], '#ead9a6', { amt: 0.4 });
    else b.ico(0.052, 0, [0, 0.335, 0], PAL.ink, { amt: 0.3, scale: [1, 0.55, 1] });
    return b.geo();
  }
  function cloudGeo(seed) {
    const b = B(seed), r = K.rng(seed);
    for (let i = 0; i < 6; i++) b.ico(0.7 + r() * 0.6, 1, [(r() - 0.5) * 3, (r() - 0.3) * 0.5, (r() - 0.5) * 1.6], ['#ffffff', '#f6efe6', '#fbf6ee'], { jit: 0.08, scale: [1, 0.62, 1], amt: 0.4, shade: 0.18 });
    return b.geo();
  }
  // navio-transporte (proa em -x)
  function shipGeo(seed, L = 6) {
    const b = B(seed);
    const h = new THREE.BoxGeometry(L, 0.55, 1.0, 8, 1, 2);
    { const p = h.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), bow = K.smooth(L / 2 - 1.5, L / 2, -x), st = K.smooth(L / 2 - 0.5, L / 2, x); p.setZ(i, p.getZ(i) * (1 - 0.9 * bow) * (1 - 0.25 * st) * (y < 0 ? 0.8 : 1)); if (y > 0) p.setY(i, y + 0.14 * bow); } }
    b.raw(h, [0, 0.1, 0], PAL.navy, { amt: 0.5 });
    b.box(L - 1.2, 0.08, 1.02, [0.5, -0.04, 0], '#a2463a', { amt: 0.4 });
    b.box(L - 1.9, 0.04, 0.84, [0.55, 0.39, 0], PAL.deck, { amt: 0.6 });
    b.box(1.2, 0.5, 0.78, [L / 2 - 1.0, 0.65, 0], PAL.cream, { amt: 0.4 }); b.box(0.8, 0.3, 0.6, [L / 2 - 1.1, 1.05, 0], PAL.cream, { amt: 0.4 });
    b.box(0.82, 0.08, 0.66, [L / 2 - 1.1, 1.22, 0], PAL.creamDark);
    for (let k = 0; k < 4; k++) b.box(0.12, 0.08, 0.02, [L / 2 - 1.5 + k * 0.25, 0.75, 0.4], PAL.glass, { amt: 0.3 });
    b.cyl(0.14, 0.17, 0.6, 8, [L / 2 - 1.9, 0.75, 0], PAL.iron); b.cyl(0.175, 0.175, 0.12, 8, [L / 2 - 1.9, 0.92, 0], PAL.accent, { amt: 0.3 });
    for (let k = 0; k < 3; k++) b.box(0.55, 0.28, 0.6, [-0.9 + k * 0.7, 0.55, 0], k % 2 ? PAL.olive : PAL.khakiDark, { amt: 0.5 });
    b.cyl(0.02, 0.025, 1.3, 4, [-1.6, 1.0, 0], PAL.iron); b.cyl(0.02, 0.025, 1.0, 4, [L / 2 - 0.6, 1.4, 0], PAL.iron);
    b.box(0.03, 0.03, 0.5, [-1.6, 1.4, 0], PAL.iron);
    for (const z of [0.42, -0.42]) b.box(0.32, 0.09, 0.1, [L / 2 - 1.4, 0.95, z], '#e58a3c', { amt: 0.3 });
    return b.geo();
  }
  function destroyerGeo() {
    const b = B(301), L = 7;
    const h = new THREE.BoxGeometry(L, 0.5, 0.8, 10, 1, 2);
    { const p = h.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), bow = K.smooth(L / 2 - 2.2, L / 2, -x); p.setZ(i, p.getZ(i) * (1 - 0.93 * bow) * (y < 0 ? 0.7 : 1)); if (y > 0) p.setY(i, y + 0.16 * bow * bow); } }
    b.raw(h, [0, 0.08, 0], PAL.navy, { amt: 0.35 });
    b.box(L - 2.2, 0.03, 0.66, [0.7, 0.345, 0], PAL.navyDark, { amt: 0.4 });
    b.box(1.6, 0.42, 0.56, [-0.6, 0.56, 0], PAL.navy, { amt: 0.3 }); b.box(0.8, 0.34, 0.46, [-0.8, 0.94, 0], PAL.navy, { amt: 0.3 });
    b.box(0.8, 0.05, 0.5, [-0.8, 1.13, 0], PAL.navyDark);
    b.cyl(0.13, 0.16, 0.5, 7, [0.55, 0.8, 0], PAL.navyDark); b.cyl(0.13, 0.16, 0.45, 7, [1.25, 0.78, 0], PAL.navyDark);
    b.cyl(0.03, 0.04, 1.4, 4, [-0.55, 1.6, 0], PAL.iron); b.box(0.04, 0.04, 0.55, [-0.55, 2.05, 0], PAL.iron); b.box(0.24, 0.12, 0.03, [-0.55, 2.25, 0], PAL.iron);
    for (const x of [-2.2, 2.6]) { b.cyl(0.24, 0.27, 0.18, 8, [x, 0.46, 0], PAL.navyDark); b.box(0.3, 0.16, 0.3, [x, 0.6, 0], PAL.navy); b.box(0.6, 0.05, 0.05, [x + (x < 0 ? -0.4 : 0.4), 0.62, 0], PAL.iron); }
    return b.geo();
  }
  // avião de transporte de quatro motores (nariz em -x)
  function planeGeo(seed, col = '#8c9287') {
    const b = B(seed);
    const f = new THREE.CylinderGeometry(0.22, 0.22, 3.0, 8, 4); f.rotateZ(Math.PI / 2);
    { const p = f.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i); const nose = K.smooth(-1.1, -1.5, x), tail = K.smooth(0.8, 1.5, x); const s = 1 - 0.55 * nose - 0.6 * tail; p.setY(i, p.getY(i) * s + 0.18 * tail); p.setZ(i, p.getZ(i) * s); } }
    b.raw(f, [0, 0, 0], col, { amt: 0.5 });
    b.box(0.55, 0.05, 3.8, [-0.15, 0.22, 0], col, { amt: 0.5 });
    for (const z of [-1.3, -0.68, 0.68, 1.3]) b.cyl(0.07, 0.08, 0.5, 6, [-0.35, 0.16, z], PAL.iron, { rot: [0, 0, Math.PI / 2] });
    b.box(0.6, 0.75, 0.05, [1.35, 0.55, 0], col); b.box(0.45, 0.03, 1.4, [1.45, 0.3, 0], col);
    b.box(0.2, 0.08, 0.3, [-1.35, 0.1, 0], PAL.glass, { amt: 0.3 });
    return b.geo();
  }
  function hueyParts(seed) {
    const body = B(seed);
    body.ico(0.3, 1, [0, 0.32, 0], PAL.olive, { scale: [1.5, 0.95, 0.85], jit: 0.01 });
    body.box(1.1, 0.12, 0.1, [0.85, 0.42, 0], PAL.olive); body.box(0.1, 0.3, 0.04, [1.4, 0.55, 0], PAL.oliveDark);
    body.box(0.2, 0.12, 0.42, [-0.25, 0.36, 0], PAL.glass, { amt: 0.3 });
    for (const z of [0.2, -0.2]) { body.box(0.9, 0.025, 0.03, [0, 0.02, z], PAL.iron); body.box(0.03, 0.12, 0.03, [-0.2, 0.08, z], PAL.iron); body.box(0.03, 0.12, 0.03, [0.2, 0.08, z], PAL.iron); }
    body.cyl(0.03, 0.04, 0.14, 5, [0, 0.66, 0], PAL.iron);
    const rot = B(seed + 1); rot.box(2.0, 0.015, 0.08, [0, 0, 0], '#34362f', { shade: 0.02 }); rot.box(0.08, 0.015, 0.0001 + 0.02, [0, 0, 0], '#34362f');
    return { body: body.mesh(), rotor: rot.mesh({ cast: false }) };
  }
  function carGeo() {
    const b = B(501);
    b.box(0.58, 0.1, 0.24, [0, 0.09, 0], '#1d2228', { amt: 0.2, shade: 0.3 });
    b.box(0.3, 0.09, 0.21, [0.03, 0.18, 0], '#2a3540', { amt: 0.2, shade: 0.3 });
    b.box(0.02, 0.06, 0.18, [-0.12, 0.18, 0], '#7fa1b4', { amt: 0.2 });
    for (const [x, z] of [[-0.18, 0.12], [0.18, 0.12], [-0.18, -0.12], [0.18, -0.12]]) b.cyl(0.05, 0.05, 0.04, 8, [x, 0.05, z], PAL.iron, { rot: [Math.PI / 2, 0, 0] });
    b.box(0.02, 0.03, 0.2, [-0.3, 0.09, 0], '#d9d4c8', { amt: 0.2 });
    return b.mesh();
  }
  function lstGeo(seed) {
    const b = B(seed);
    b.box(0.9, 0.42, 3.0, [0, 0.12, 0], '#6d7568', { amt: 0.4 });
    b.box(0.8, 0.05, 2.4, [0, 0.35, 0.2], PAL.deck, { amt: 0.5 });
    b.box(0.7, 0.55, 0.6, [0, 0.6, 1.1], '#7d8577', { amt: 0.3 }); b.cyl(0.08, 0.1, 0.35, 6, [0, 1.0, 1.25], PAL.iron);
    for (let k = 0; k < 3; k++) b.box(0.32, 0.2, 0.45, [0.15 * (k % 2 ? 1 : -1), 0.48, -0.6 + k * 0.55], PAL.olive);
    return b.geo();
  }
  function karstGeo(seed, h, r) {
    const g = new THREE.CylinderGeometry(r * 0.5, r, h, 7, 4); jitter(g, r * 0.2, seed); g.translate(0, h / 2 - 0.4, 0);
    return facet(g, (c, n, i) => (n.y > 0.45 || K.hash(i, seed) > 0.8 ? tone(PAL.forest, i + seed, 1.3) : tone(K.hash(i, seed + 2) > 0.5 ? '#8b8d83' : '#a09d8e', i, 1)));
  }

  // ---------------------------------------------------------------- placa de papel (da base), com número antes ou depois
  function flag(num, word, { height = 1.25, side = 1, BH = 0.64, numAfter = false } = {}) {
    const PXH = 250, u = BH / PXH, gap = num ? 34 : 0, pad = 50, notch = 70;
    const meas = document.createElement('canvas').getContext('2d'); meas.font = FONT; meas.letterSpacing = '7px';
    const wn = num ? meas.measureText(String(num)).width : 0, ww = meas.measureText(word).width, W = Math.ceil(pad + wn + gap + ww + pad + notch);
    const x0 = side > 0 ? pad : notch + pad;
    const tex = K.canvasTex(W, PXH, (ctx) => {
      ctx.fillStyle = PAL.paper; ctx.fillRect(0, 0, W, PXH);
      ctx.font = FONT; ctx.letterSpacing = '7px'; ctx.textBaseline = 'alphabetic';
      if (numAfter) { ctx.fillStyle = PAL.ink; ctx.fillText(word, x0, PXH / 2 + 56); if (num) { ctx.fillStyle = PAL.accent; ctx.fillText(String(num), x0 + ww + gap, PXH / 2 + 56); } }
      else { if (num) { ctx.fillStyle = PAL.accent; ctx.fillText(String(num), x0, PXH / 2 + 56); } ctx.fillStyle = PAL.ink; ctx.fillText(word, x0 + wn + gap, PXH / 2 + 56); }
    });
    const w = W * u, s = new THREE.Shape();
    s.moveTo(0, 0); s.lineTo(w, 0); s.lineTo(w - notch * u, BH / 2); s.lineTo(w, BH); s.lineTo(0, BH); s.closePath();
    const sg = new THREE.ShapeGeometry(s), uv = sg.attributes.uv, sp = sg.attributes.position;
    for (let i = 0; i < sp.count; i++) { const fx = sp.getX(i) / w; uv.setXY(i, side > 0 ? fx : 1 - fx, sp.getY(i) / BH); if (side < 0) sp.setX(i, -sp.getX(i)); }
    if (side < 0) sg.index.array.reverse();
    const board = new THREE.Mesh(sg, new THREE.MeshStandardMaterial({ map: tex, emissiveMap: tex, emissive: '#ffffff', emissiveIntensity: 0.3, roughness: 0.95, side: THREE.DoubleSide }));
    board.position.set(0, height - BH - 0.05, 0.03); board.castShadow = true; board.receiveShadow = true;
    const pg = new THREE.CylinderGeometry(0.022 * BH / 0.64 + 0.008, 0.022 * BH / 0.64 + 0.008, height, 5); pg.translate(0, height / 2, 0);
    const pole = new THREE.Group();
    const pin = new THREE.Mesh(facet(pg, () => new THREE.Color(PAL.ink)), MAT); pin.castShadow = true;
    const head = new THREE.Mesh(facet(new THREE.IcosahedronGeometry(0.075 * BH / 0.64 + 0.02, 0), (c, n, i) => tone(PAL.accent, i, 0.7)), MAT); head.position.y = height + 0.04; head.castShadow = true;
    pole.add(pin, head, board);
    const group = new THREE.Group(); group.add(pole);
    const pop = (t, t0, t1 = 1e9) => {
      const a = K.spring(t - t0, 2.6, 0.38), b = K.spring(t - t0 - 0.14, 2.1, 0.42), o = K.seg(t, t1, t1 + 0.3, K.ease.in);
      group.visible = t > t0 && t < t1 + 0.32;
      pole.scale.set(1, Math.max(0.001, a * (1 - o)), 1);
      board.rotation.y = side * (1 - b) * -1.9 + side * o * 1.6;
      board.scale.set(Math.max(0.001, K.seg(t, t0 + 0.12, t0 + 0.34, K.ease.out) * (1 - o)), 1, 1);
    };
    return { group, pop };
  }

  // ---------------------------------------------------------------- bandeira de pano que sobe no mastro e bate ao vento
  function clothFlag(draw, w, h, poleH, key) {
    const tex = K.canvasTex(320, Math.round(320 * h / w), draw);
    const g = new THREE.PlaneGeometry(w, h, 14, 9); g.translate(w / 2, -h / 2, 0);
    const m = new THREE.MeshStandardMaterial({ map: tex, side: THREE.DoubleSide, flatShading: true, roughness: 0.85, emissive: '#ffffff', emissiveMap: tex, emissiveIntensity: 0.08 });
    m.onBeforeCompile = (sh) => {
      sh.uniforms.uTime = U.time;
      sh.vertexShader = 'uniform float uTime;\n' + sh.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
        vec3 op = modelMatrix[3].xyz; float fx = position.x / ${w.toFixed(3)}; float ph = op.x * 1.3 + op.z * 0.7;
        transformed.z += (sin(position.x * 7.0 - uTime * 9.0 + ph) * 0.6 + sin(position.x * 3.1 + position.y * 4.0 - uTime * 5.3 + ph) * 0.4) * ${(w * 0.13).toFixed(3)} * fx;
        transformed.y -= ${(h * 0.12).toFixed(3)} * fx * fx;`);
    };
    m.customProgramCacheKey = () => 'cloth' + key;
    const cloth = new THREE.Mesh(g, m); cloth.castShadow = false;
    const group = new THREE.Group(), b = B(key.length * 13 + 7);
    b.cyl(0.025, 0.035, poleH, 6, [0, poleH / 2, 0], '#d8d2c4', { amt: 0.3 }); b.ico(0.05, 0, [0, poleH + 0.03, 0], '#d9a441', { amt: 0.3 });
    b.cyl(0.12, 0.14, 0.08, 7, [0, 0.04, 0], PAL.stone, { amt: 0.4 });
    group.add(b.mesh()); const holder = new THREE.Group(); holder.position.x = 0.03; holder.add(cloth); group.add(holder);
    // hoist(t, t0, t1): o pano sobe de perto do chão até o topo
    const hoist = (t, t0, t1) => { const u = K.seg(t, t0, t1, K.ease.inOut); holder.position.y = K.lerp(0.75, poleH - 0.02, u); cloth.visible = t > t0 - 0.2; };
    return { group, hoist };
  }
  const drawBrazil = (ctx, W, H) => {
    ctx.fillStyle = '#229e45'; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#f8d81c'; ctx.beginPath(); ctx.moveTo(W * 0.085, H / 2); ctx.lineTo(W / 2, H * 0.12); ctx.lineTo(W * 0.915, H / 2); ctx.lineTo(W / 2, H * 0.88); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#2b49a3'; ctx.beginPath(); ctx.arc(W / 2, H / 2, H * 0.25, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = H * 0.045; ctx.beginPath(); ctx.arc(W / 2 - H * 0.05, H * 0.95, H * 0.55, -Math.PI * 0.67, -Math.PI * 0.27); ctx.stroke();
  };
  const drawVietMinh = (ctx, W, H) => {
    ctx.fillStyle = '#d5262b'; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#ffdc2e'; ctx.beginPath();
    for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? H * 0.13 : H * 0.33; ctx.lineTo(W / 2 + Math.cos(a) * r, H / 2 + Math.sin(a) * r); }
    ctx.closePath(); ctx.fill();
  };

  // ---------------------------------------------------------------- fumaça e fogo (partículas facetadas, nascimento determinístico)
  const puffGeo = facet(new THREE.IcosahedronGeometry(1, 0), (c, n, i) => new THREE.Color(1, 1, 1).multiplyScalar(0.86 + 0.14 * K.hash(i, 3) + 0.08 * n.y));
  function smoke(max, mat, list) {
    const im = new THREE.InstancedMesh(puffGeo, mat, max); im.frustumCulled = false; im.castShadow = false; im.receiveShadow = !mat.isMeshBasicMaterial;
    const update = (t) => {
      let n = 0;
      for (const e of list) {
        const k0 = Math.max(0, Math.ceil((t - e.life - e.t0) / e.every)), k1 = Math.floor((Math.min(t, e.t1 == null ? 1e9 : e.t1) - e.t0) / e.every);
        for (let k = k0; k <= k1 && n < max; k++) {
          const tb = e.t0 + k * e.every, age = t - tb; if (age < 0 || age > e.life) continue;
          const u = age / e.life, p = e.p(tb), h1 = K.hash(k, e.seed), h2 = K.hash(k, e.seed + 1.7);
          const s = e.size * (0.35 + e.grow * Math.sqrt(u)) * (1 - K.smooth(0.6, 1, u)) * Math.min(1, age * 10) * (0.7 + 0.6 * h1);
          K.place(im, n++, [p[0] + e.drift[0] * age + (h1 - 0.5) * e.spread, p[1] + e.rise * age * (1 - 0.3 * u) + (h2 - 0.5) * e.spread * 0.4, p[2] + e.drift[1] * age + (h2 - 0.5) * e.spread], [h1 * 6, h2 * 6 + age * 0.4, 0], s);
        }
      }
      im.count = n; im.instanceMatrix.needsUpdate = true;
    };
    return { im, update };
  }
  const SMOKE_DARK = new THREE.MeshStandardMaterial({ color: '#8d8780', vertexColors: true, flatShading: true, roughness: 1 });
  const SMOKE_LIGHT = new THREE.MeshStandardMaterial({ color: '#ece6db', vertexColors: true, flatShading: true, roughness: 1 });
  const FIRE = new THREE.MeshBasicMaterial({ color: new THREE.Color('#ff9a3c').multiplyScalar(4), vertexColors: true });

  // bandos de pássaros (V que bate as asas)
  const birdGeo = (() => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0, 0.06, 0.05, 0.22, 0.12, 0, 0, 0, 0, 0, 0.12, 0, 0, 0.06, 0.05, -0.22], 3)); g.computeVertexNormals(); return facet(g, () => new THREE.Color('#3b3a36')); })();
  function birds(n, c, R, y, seed) {
    const im = new THREE.InstancedMesh(birdGeo, new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, side: THREE.DoubleSide, roughness: 1 }), n); im.frustumCulled = false; im.castShadow = false;
    const r = K.rng(seed), B0 = Array.from({ length: n }, () => ({ a: r() * 6.28, rr: R * (0.6 + r() * 0.5), w: (0.18 + r() * 0.08) * (r() < 0.5 ? 1 : -1), y: y + r() * 3, ph: r() * 6.28, s: 1.6 + r() * 0.8 }));
    const update = (t) => { B0.forEach((b, i) => { const a = b.a + b.w * t; K.place(im, i, [c[0] + Math.cos(a) * b.rr, b.y + 0.4 * Math.sin(t * 0.8 + b.ph), c[2] + Math.sin(a) * b.rr], [0, -a + (b.w > 0 ? 0 : Math.PI), 0], [b.s, b.s * (0.25 + 0.75 * Math.abs(Math.sin(t * 9 + b.ph))), b.s]); }); im.instanceMatrix.needsUpdate = true; };
    return { im, update };
  }

  // terreno facetado genérico
  function terrain(w, d, sx, sz, cx, cz, hFn, colFn, seed) {
    const g = new THREE.PlaneGeometry(w, d, sx, sz); g.rotateX(-Math.PI / 2); g.translate(cx, 0, cz);
    jitter(g, (w / sx) * 0.32, seed, true);
    const p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, hFn(p.getX(i), p.getZ(i)) + (K.hash(i, seed) - 0.5) * 0.12);
    const m = new THREE.Mesh(facet(g, colFn), MAT); m.receiveShadow = true; m.castShadow = false; return m;
  }
  function forest(group, spots, kinds, mat = SWAY, cast = true) {
    kinds.forEach((geo, k) => {
      const mine = spots.filter((s) => s.k === k); if (!mine.length) return;
      const im = new THREE.InstancedMesh(geo, mat, mine.length);
      mine.forEach((s, i) => K.place(im, i, [s.x, s.y, s.z], [s.lean || 0, s.rot || 0, 0], s.s));
      im.castShadow = cast; im.receiveShadow = true; im.frustumCulled = false; im.instanceMatrix.needsUpdate = true; group.add(im);
    });
  }
  function hills(group, list, seed) {
    const hl = B(seed);
    list.forEach(([x, z, h, r], i) => hl.cone(r, h, 7, [x, h / 2 - 0.6, z], i % 2 ? PAL.hill : PAL.hillFar, { jit: r * 0.07, amt: 1.2, shade: 0.12 }));
    group.add(hl.mesh({ cast: false }));
  }

  // ---------------------------------------------------------------- luz de cada lugar
  const V = (x, y, z) => new THREE.Vector3(x, y, z).normalize();
  const LIGHT = {
    day: { top: '#3d84c6', pale: '#b6d5ee', haze: '#d9e7f1', glow: '#fff1da', dir: V(-0.62, 0.55, 0.45), sun: '#ffe0ba', sunP: 3.5, sky: '#a9c9ff', skyP: 0.9, env: 0.55, near: 45, far: 230 },
    br: { top: '#3a80c4', pale: '#b9d6ee', haze: '#dbe8f1', glow: '#fff0d8', dir: V(-0.5, 0.72, 0.48), sun: '#ffe6c4', sunP: 3.6, sky: '#a9c9ff', skyP: 0.9, env: 0.55, near: 40, far: 210 },
    night: { top: '#0a1430', pale: '#1c2c52', haze: '#24375e', glow: '#9fb6ff', dir: V(-0.45, 0.6, -0.65), sun: '#9fb6ff', sunP: 0.75, sky: '#5c74b8', skyP: 0.35, env: 0.14, near: 25, far: 170 },
    dawn: { top: '#4a7dbf', pale: '#c9d3de', haze: '#efc1a0', glow: '#ffb070', dir: V(0.25, 0.16, -0.95), sun: '#ffb27a', sunP: 2.8, sky: '#9db4e6', skyP: 0.75, env: 0.42, near: 40, far: 210 },
    hanoi: { top: '#4588c8', pale: '#bfd8ee', haze: '#e0e6ea', glow: '#ffe2b8', dir: V(0.7, 0.42, 0.42), sun: '#ffd09a', sunP: 3.4, sky: '#a9c4ef', skyP: 0.85, env: 0.5, near: 40, far: 220 },
  };
  const _c1 = new THREE.Color(), _c2 = new THREE.Color();
  const mixHex = (a, b, u) => _c1.set(a).lerp(_c2.set(b), u).clone();

  return {
    id: 'vietna-b01-lowpoly',
    name: 'Low-Poly: Vietnã B01 (1946–1954)',
    family: 'Filters over 3D',
    duration: DUR,
    fonts: [FONT],
    render: { samples: 32, shutter: 0.4, tone: 'neutral', exposure: 1.0, bloom: 0.3, bloomThreshold: 1.25, vignette: 0.18, grain: 0.012, fov: 34, near: 0.12, far: 420, background: '#d9e7f1', shadows: true },

    build(S) {
      const { THREE, K, scene, camera } = S;
      (window.__obj = window.__obj || {}).camera = camera;
      const N = K.noise(7), smooth = K.smooth;

      // ------------------------------------------------------------ luz, céu, névoa (o update troca por lugar)
      K.env(S, { top: '#6fa9da', horizon: '#e4ecf2', bottom: '#8fa98a', intensity: 0.55, panels: [{ pos: [-18, 17, 14], size: [10, 10], color: '#ffcf99', power: 14, round: true }] });
      const sun = K.sun(S, { pos: [0, 40, 0], target: [0, 0, 0], color: '#ffe0ba', power: 3.5, size: 24, soft: 2.0, mapSize: 4096, far: 160, normalBias: 0.03 });
      const skyL = K.skyLight(S, { color: '#a9c9ff', power: 0.9, size: 22, center: [0, 0, 0], mapSize: 2048, spread: 0.9 });
      scene.fog = new THREE.Fog('#d9e7f1', 45, 230);
      const SKYU = { top: { value: new THREE.Color() }, pale: { value: new THREE.Color() }, haze: { value: new THREE.Color() }, sunC: { value: new THREE.Color() }, sunDir: { value: new THREE.Vector3(0, 1, 0) } };
      const sky = new THREE.Mesh(new THREE.SphereGeometry(330, 32, 16), new THREE.ShaderMaterial({
        side: THREE.BackSide, depthWrite: false, fog: false, uniforms: SKYU,
        vertexShader: 'varying vec3 vD; void main(){ vD = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
        fragmentShader: `varying vec3 vD; uniform vec3 top, haze, pale, sunC, sunDir;
          void main(){ vec3 d = normalize(vD); float s = max(dot(d, sunDir), 0.0);
            float y = max(d.y, 0.0);
            vec3 c = mix(mix(haze, pale, smoothstep(0.0, 0.12, y)), top, smoothstep(0.06, 0.5, y));
            c += sunC * (pow(s, 5.0) * 0.35 + pow(s, 40.0) * 0.8 + pow(s, 900.0) * 2.5);
            gl_FragColor = vec4(c, 1.0); }`,
      }));
      sky.renderOrder = -10; scene.add(sky);
      // estrelas (só na noite de Tonkin)
      const starMat = new THREE.PointsMaterial({ color: new THREE.Color('#ffffff').multiplyScalar(2.2), size: 2.4, sizeAttenuation: false, fog: false, transparent: true, depthWrite: false });
      const stars = (() => { const r = K.rng(77), a = []; for (let i = 0; i < 700; i++) { const th = r() * 6.283, y = 0.08 + r() * 0.92, rr = Math.sqrt(1 - y * y); a.push(Math.cos(th) * rr * 300, y * 300, Math.sin(th) * rr * 300); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(a, 3)); return new THREE.Points(g, starMat); })();
      scene.add(stars);

      // ------------------------------------------------------------ nuvens (banco por onde a câmera passa nas trocas)
      let CLOUDM = null;
      const clouds = (() => {
        const geos = [cloudGeo(901), cloudGeo(902), cloudGeo(903)], r = K.rng(905), grp = new THREE.Group();
        const m = MAT.clone(); m.roughness = 1; m.emissive = new THREE.Color('#fff4e6'); m.emissiveIntensity = 0.35; CLOUDM = m;
        geos.forEach((g, gi) => {
          const n = 70, im = new THREE.InstancedMesh(g, m, n);
          for (let i = 0; i < n; i++) { const s = 2.2 + r() * 3.2; K.place(im, i, [r.range ? r.range(-70, 70) : (r() - 0.5) * 140, 17 + r() * 13, (r() - 0.5) * 140], [0, r() * 6.28, 0], [s, s * (0.8 + r() * 0.4), s]); }
          im.castShadow = false; im.receiveShadow = false; im.frustumCulled = false; im.instanceMatrix.needsUpdate = true; grp.add(im);
        });
        scene.add(grp); return grp;
      })();

      // ------------------------------------------------------------ mar (Pacífico e Tonkin)
      const SEA = (() => {
        const g = new THREE.PlaneGeometry(340, 340, 230, 230); g.rotateX(-Math.PI / 2);
        jitter(g, 0.5, 11, true);
        const geo = facet(g, (c, n, i) => { const d = Math.hypot(c.x, c.z), k = K.hash(i, 4.4); return tone(k < 0.45 ? PAL.sea : k < 0.8 ? PAL.seaDeep : PAL.seaLight, i * 0.7, 1.4).lerp(_c1.set('#bcd8d4'), K.smooth(60, 170, d) * 0.15); });
        const m = waveify(new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 0.32, metalness: 0.05 }), { foam: true, key: 'sea' });
        const mesh = new THREE.Mesh(geo, m); mesh.receiveShadow = true; mesh.castShadow = false; scene.add(mesh); return mesh;
      })();
      // esteira de espuma atrás de um navio: faixa em V que boia na onda
      const WAKEMAT = waveify(new THREE.MeshStandardMaterial({ color: '#f4f8f6', roughness: 0.6, transparent: true, opacity: 0.85, depthWrite: false, flatShading: true }), { lift: 0.025, key: 'wake' });
      function wakeMesh(len, w0, w1) {
        const g = new THREE.PlaneGeometry(len, 1, 24, 2); g.rotateX(-Math.PI / 2); g.translate(len / 2, 0, 0);
        const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const u = p.getX(i) / len, side = p.getZ(i); p.setZ(i, side * K.lerp(w0, w1, u) + (side !== 0 ? Math.sin(p.getX(i) * 2.3) * 0.05 : 0)); }
        jitter(g, 0.04, 5, true);
        return new THREE.Mesh(g, WAKEMAT);
      }

      const NP = 5;
      const GR = Array.from({ length: NP }, () => new THREE.Group());
      GR.forEach((g) => scene.add(g));
      const upd = GR.map(() => []);   // funções de update por lugar
      const O = (window.__obj = window.__obj || {});

      // bandeiras de época
      const drawFrance = (ctx, W, H) => { ['#21468b', '#ffffff', '#d52b1e'].forEach((c, i) => { ctx.fillStyle = c; ctx.fillRect(i * W / 3, 0, W / 3 + 1, H); }); };
      const drawUS48 = (ctx, W, H) => {
        for (let i = 0; i < 13; i++) { ctx.fillStyle = i % 2 ? '#ffffff' : '#b22234'; ctx.fillRect(0, i * H / 13, W, H / 13 + 1); }
        const cw = W * 0.4, ch = H * 7 / 13; ctx.fillStyle = '#3c3b6e'; ctx.fillRect(0, 0, cw, ch);
        ctx.fillStyle = '#ffffff'; for (let r = 0; r < 6; r++) for (let c = 0; c < 8; c++) { ctx.beginPath(); ctx.arc(cw * (c + 0.5) / 8, ch * (r + 0.5) / 6, H * 0.018, 0, 6.29); ctx.fill(); }
      };
      Object.assign(LIGHT, {
        grey: { top: '#7f95ad', pale: '#c3ccd4', haze: '#cfd5d8', glow: '#f2ebe0', dir: V(-0.4, 0.75, 0.5), sun: '#f0e6da', sunP: 2.2, sky: '#b9c6d8', skyP: 1.1, env: 0.6, near: 40, far: 200 },
        map: { top: '#3a80c4', pale: '#b9d6ee', haze: '#dbe8f1', glow: '#fff0d8', dir: V(-0.45, 0.8, 0.4), sun: '#ffe6c4', sunP: 3.4, sky: '#a9c9ff', skyP: 0.9, env: 0.55, near: 120, far: 420 },
      });
      const PLIGHT = [LIGHT.day, LIGHT.night, LIGHT.br, LIGHT.grey, LIGHT.map];

      // ============================================================ 0 · HAIPHONG, MARÇO DE 1946
      {
        const G = GR[0];
        const zc = (x) => -22 + 2 * Math.sin(x * 0.1) + 0.8 * Math.sin(x * 0.37);
        const bh = (x, z) => { const d = zc(x) - z; return d < 0 ? -0.8 + 0.8 * K.smooth(-3, 0, d) : 0.22 * K.smooth(0, 2.5, d) + K.smooth(7, 40, d) * (1.5 + 7 * (0.5 + 0.5 * N.fbm(x * 0.05, z * 0.05, 3, 5))); };
        G.add(terrain(260, 140, 130, 70, 0, -90, bh, (c, n, i) => { const d = zc(c.x) - c.z; return tone(d < 4.5 ? PAL.sand : K.hash(Math.floor(c.x * 0.3), Math.floor(c.z * 0.3)) > 0.4 ? PAL.jungle : PAL.forest, i * 1.9, 1.3); }, 1360));
        { const r = K.rng(1361), spots = []; for (let i = 0; i < 480; i++) { const x = -110 + r() * 220, d = 6 + r() * 60, z = zc(x) - d; if (Math.abs(x) < 10 && d < 14) continue; spots.push({ x, z, y: bh(x, z) - 0.05, s: 1.4 + r() * 1.5, k: d < 10 ? 2 : r() < 0.5 ? 0 : 1, rot: r() * 6.28 }); } forest(G, spots, [treeGeo(1362, PAL.forest), treeGeo(1363, PAL.jungle), palmGeo(1364)], SWAY, false); }
        { const b = B(1370), r = K.rng(1371); for (let i = 0; i < 26; i++) { const x = -40 + r() * 22, z = zc(x) - 4 - r() * 12, w = 1.6 + r(), d = 1.6 + r(), h = 0.8 + r() * 0.8, y0 = bh(x, z); b.box(w, h, d, [x, y0 + h / 2, z], [PAL.ochre, PAL.cream, '#e7b97a'], { amt: 0.7 }); const rg = new THREE.ConeGeometry(1, 0.7, 4, 1); rg.rotateY(Math.PI / 4); b.raw(rg, [x, y0 + h + 0.35, z], PAL.terracotta, { scale: [w / 1.38, 1, d / 1.38] }); } G.add(b.mesh()); }
        // barcaças chegando
        const LSTX = [-6, 0, 6];
        const barges = LSTX.map((x, i) => { const m = new THREE.Mesh(lstGeo(1380 + i), MAT); m.castShadow = true; G.add(m); const wk = wakeMesh(9, 0.3, 1.4); wk.rotation.y = -Math.PI / 2; G.add(wk); return { x, m, wk, z: (t) => zc(x) + 1.7 + 12 * Math.pow(1 - K.seg(t, -0.5, 3.0 + i * 0.25, K.ease.out), 1.4) }; });
        upd[0].push((t) => barges.forEach((b) => { const z = b.z(t), y = Math.min(wave(b.x, z, t) * 0.7, 0.05) - 0.05; b.m.position.set(b.x, y, z); b.m.rotation.set((wave(b.x, z - 1, t) - wave(b.x, z + 1, t)) * 0.15, 0, 0); b.wk.position.set(b.x, 0, z + 1.4); b.wk.visible = z > zc(b.x) + 2.5; }));
        // navios franceses ao largo
        const ships = [[-17, -7, 7], [17, -3, 8], [-32, 4, 6]].map(([x, z, L], i) => { const g = new THREE.Group(), m = new THREE.Mesh(shipGeo(1390 + i, L), MAT); m.castShadow = true; g.add(m); G.add(g); return { x, z, g }; });
        const smk = smoke(160, SMOKE_DARK, ships.map((s, i) => ({ p: () => [s.x + 1.2, 1.15, s.z], t0: -6, every: 0.18, life: 3.5, size: 0.18, grow: 1.6, rise: 0.5, drift: [0.8, 0.2], spread: 0.12, seed: 1395 + i })));
        G.add(smk.im); upd[0].push(smk.update);
        upd[0].push((t) => ships.forEach((s) => { s.g.position.set(s.x, wave(s.x, s.z, t) * 0.7, s.z); s.g.rotation.set((wave(s.x, s.z + 0.5, t) - wave(s.x, s.z - 0.5, t)) * 0.25, 0, (wave(s.x - 1.5, s.z, t) - wave(s.x + 1.5, s.z, t)) * 0.15); }));
        // colunas de soldados franceses subindo a praia
        const COLS = new THREE.InstancedMesh(personGeo(PAL.khaki, PAL.khakiDark, 1400, true), MAT, 120); COLS.castShadow = true; COLS.frustumCulled = false; G.add(COLS);
        upd[0].push((t) => {
          let n = 0;
          LSTX.forEach((x0, c) => { const ts = 3.0 + c * 0.25; for (let j = 0; j < 40; j++) { const s = 0.9 * (t - ts) - j * 0.38; if (s < 0) continue; const x = x0 + (j % 2 ? 0.2 : -0.2) + 0.25 * Math.sin(s * 0.3 + c), z = zc(x0) + 1.0 - s, y = Math.max(0, bh(x, z)); K.place(COLS, n++, [x, y + 0.014 * Math.abs(Math.sin(t * 9 + j)), z], [0, 0, 0.05 * Math.sin(t * 9 + j)], 1); } });
          COLS.count = n; COLS.instanceMatrix.needsUpdate = true;
        });
        const fr = clothFlag(drawFrance, 1.2, 0.8, 3.4, 'fr0'); fr.group.position.set(1.2, bh(1.2, zc(1.2) - 5), zc(1.2) - 5); G.add(fr.group); upd[0].push((t) => fr.hoist(t, 7.2, 8.5));
        const sMar = flag('1946', 'MARÇO DE', { height: 1.6, side: -1, BH: 0.55, numAfter: true }); sMar.group.position.set(-3.4, 0.1, zc(-3.4) - 1.2); G.add(sMar.group);
        const s15 = flag('15', 'MIL SOLDADOS', { height: 2.0, side: 1, BH: 0.62 }); s15.group.position.set(3.6, bh(3.6, zc(3.6) - 3), zc(3.6) - 3); G.add(s15.group);
        upd[0].push((t) => { sMar.pop(t, 2.7, 8.6); s15.pop(t, 5.7, 8.7); });
        const bA = birds(14, [0, 0, -14], 10, 5.5, 1410); G.add(bA.im); upd[0].push(bA.update);
      }

      // ============================================================ 1 · HANÓI, NOITE DE 19 DE DEZEMBRO DE 1946
      const HIT = [11.55, 11.85, 12.25, 13.9];   // 4ª = o teto da usina desaba no começo do respiro
      {
        const G = GR[1];
        const gh = (x, z) => { const d = Math.max(Math.abs(x) - 45, Math.abs(z) - 45, 0); return smooth(0, 20, d) * (1.5 + 6 * (0.5 + 0.5 * N.fbm(x * 0.05, z * 0.05, 3, 9))); };
        G.add(terrain(240, 240, 110, 110, 0, -10, gh, (c, n, i) => tone(gh(c.x, c.z) > 0.6 ? PAL.hill : '#a39c86', i * 1.3, 1.1), 1501));
        const P0 = [0, 0, -4];
        {
          const b = B(1510);
          b.box(7, 2.6, 3.4, [P0[0], 1.3, P0[2]], '#9a5a45', { amt: 0.5 });
          const rg = new THREE.CylinderGeometry(0.01, 2.0, 0.9, 4, 1); rg.rotateY(Math.PI / 4); b.raw(rg, [P0[0], 3.05, P0[2]], '#5c5a58', { scale: [2.6, 1, 1.15] });
          for (const x of [-2.2, 0, 2.2]) b.cyl(0.28, 0.38, 5.2, 8, [P0[0] + x, 2.6, P0[2] - 2.2], '#8a4e3c', { amt: 0.4 });
          b.box(3.0, 1.6, 2.4, [P0[0] + 5.2, 0.8, P0[2] + 0.4], '#a36a50', { amt: 0.5 });
          for (let k = 0; k < 6; k++) b.box(0.08, 1.5, 0.08, [P0[0] - 7 + k * 0.5, 0.75, P0[2] + 2.5], PAL.iron); b.box(3.0, 0.05, 0.05, [P0[0] - 5.75, 1.45, P0[2] + 2.5], PAL.iron);
          G.add(b.mesh());
        }
        const winOn = B(1511), winOff = B(1512);
        for (let r = 0; r < 2; r++) for (let k = 0; k < 9; k++) { const p = [P0[0] - 3.0 + k * 0.75, 0.75 + r * 1.0, P0[2] + 1.71]; winOn.box(0.42, 0.5, 0.03, p, '#ffd27a', { amt: 0.1, shade: 0 }); winOff.box(0.42, 0.5, 0.03, p, '#2c3440', { amt: 0.2 }); }
        const WON = winOn.mesh({ mat: glowMat('#ffd27a', 2.2), cast: false }), WOFF = winOff.mesh({ cast: false }); G.add(WON, WOFF);
        const BLACK = 12.0;
        const lampsOn = B(1520), lampsOff = B(1521);
        {
          const b = B(1522), r = K.rng(1523);
          for (let gx = -54; gx <= 54; gx += 4.2) for (let gz = -60; gz <= 40; gz += 4.2) {
            const x = gx + (r() - 0.5) * 0.8, z = gz + (r() - 0.5) * 0.8;
            if (Math.abs(x - P0[0]) < 10 && Math.abs(z - P0[2]) < 6.5) continue; if (Math.abs(z - 5) < 2.2 || Math.abs(x + 12) < 2) continue; if (r() < 0.12) continue;
            const w = 2.2 + r() * 1.2, d = 2.2 + r(), h = 0.9 + r() * 1.0, y0 = gh(x, z);
            b.box(w, h, d, [x, y0 + h / 2, z], [PAL.ochre, '#e9cf8f', PAL.cream, '#e7b97a'], { amt: 0.7, shade: 0.06 });
            const rg = new THREE.ConeGeometry(1, 0.8, 4, 1); rg.rotateY(Math.PI / 4); b.raw(rg, [x, y0 + h + 0.4, z], PAL.terracotta, { scale: [w / 1.38, 1, d / 1.38] });
            for (let k = 0; k < 2; k++) { const p = [x - w / 4 + k * w / 2, y0 + h * 0.55, z + d / 2 + 0.02]; if (r() < 0.6) lampsOn.box(0.22, 0.3, 0.03, p, '#ffcf80', { amt: 0.1, shade: 0 }); }
          }
          b.box(120, 0.04, 2.0, [0, 0.03, 5], PAL.road, { amt: 0.3 }); b.box(2.0, 0.04, 120, [-12, 0.03, 0], PAL.road, { amt: 0.3 });
          for (let i = 0; i < 30; i++) { const x = -40 + i * 2.8; b.cyl(0.025, 0.03, 1.0, 4, [x, 0.5, 6.2], PAL.iron); lampsOn.ico(0.09, 0, [x, 1.05, 6.2], '#fff0c8'); lampsOff.ico(0.09, 0, [x, 1.05, 6.2], '#3a3f46'); }
          G.add(b.mesh());
          const tr = []; for (let i = 0; i < 140; i++) { const x = (r() - 0.5) * 120, z = -60 + r() * 100; if (Math.abs(x - P0[0]) < 11 && Math.abs(z - P0[2]) < 7) continue; if (Math.abs(z - 5) < 2.5) continue; tr.push({ x, z, y: gh(x, z), s: 1.1 + r(), k: r() < 0.5 ? 0 : 1, rot: r() * 6 }); }
          forest(G, tr, [treeGeo(1524, PAL.forest), treeGeo(1525, PAL.leaf)]);
        }
        const LON = lampsOn.mesh({ mat: glowMat('#ffd890', 2.4), cast: false }), LOFF = lampsOff.mesh({ cast: false }); G.add(LON, LOFF);
        const glowL = new THREE.PointLight('#ffc070', 0, 0, 1.6); glowL.position.set(P0[0], 3, P0[2] + 4); G.add(glowL);
        upd[1].push((t) => { const on = t < BLACK || (t < BLACK + 0.35 && Math.sin(t * 90) > 0); WON.visible = LON.visible = on; WOFF.visible = LOFF.visible = !on; glowL.intensity = on ? 60 : 0; });
        const cs = smoke(140, SMOKE_LIGHT, [-2.2, 0, 2.2].map((x, i) => ({ p: () => [P0[0] + x, 5.3, P0[2] - 2.2], t0: 5, t1: 11.6, every: 0.2, life: 3.5, size: 0.3, grow: 1.6, rise: 0.8, drift: [0.5, 0.2], spread: 0.2, seed: 1530 + i })));
        const FP = [[-2.5, 2.9, -3.6], [0.8, 2.9, -3.2], [3.0, 2.9, -4.6], [-0.6, 3.3, -4.2]];
        const ds = smoke(360, SMOKE_DARK, FP.map((f, i) => ({ p: () => f, t0: HIT[i], every: 0.05, life: 4.5, size: 0.5, grow: 2.0, rise: 1.6, drift: [0.6, 0.2], spread: 0.6, seed: 1540 + i })));
        const fire = smoke(200, FIRE, FP.map((f, i) => ({ p: () => f, t0: HIT[i], every: 0.04, life: 0.7, size: 0.42, grow: 1.2, rise: 1.4, drift: [0.2, 0.1], spread: 0.9, seed: 1550 + i })));
        G.add(cs.im, ds.im, fire.im); upd[1].push(cs.update, ds.update, fire.update);
        const boomL = new THREE.PointLight('#ffa050', 0, 0, 1.6), fireL = new THREE.PointLight('#ff8a3c', 0, 0, 1.6); G.add(boomL, fireL); fireL.position.set(P0[0], 4.5, P0[2] + 3);
        const ball = new THREE.Mesh(puffGeo, glowMat('#ffd08a', 4)); G.add(ball);
        upd[1].push((t) => {
          let best = -1, age = 9; HIT.forEach((b, i) => { const a = t - b; if (a >= 0 && a < age) { age = a; best = i; } });
          fireL.intensity = t > HIT[0] ? 90 * (0.8 + 0.2 * Math.sin(t * 23) * Math.sin(t * 7)) : 0;
          if (best < 0 || age > 0.8) { boomL.intensity = 0; ball.visible = false; return; }
          const f = FP[best], k = Math.exp(-age * 5);
          boomL.position.set(f[0] + 2, f[1] + 2, f[2] + 3); boomL.intensity = 2200 * k;
          ball.visible = age < 0.35; ball.position.set(f[0], f[1] + 0.6 + age * 2, f[2]); ball.scale.setScalar(0.4 + age * 7);
        });
        // guerrilheiros do Viet Minh correm para a usina
        const VM = new THREE.InstancedMesh(personGeo('#3e4a3a', '#2e3a30', 1560, false), MAT, 10); VM.castShadow = true; VM.frustumCulled = false; G.add(VM);
        upd[1].push((t) => { for (let i = 0; i < 10; i++) { const u = K.seg(t, 9.8 + i * 0.08, 11.4 + i * 0.08), x = -12 + (i % 2) * 0.4, z = 12 - u * 6.5 - (i >> 1) * 0.5; K.place(VM, i, [x + u * 4 + (i % 3) * 0.3, 0.03 + 0.03 * Math.abs(Math.sin(t * 14 + i)), z], [0, Math.PI * 0.85, 0.1], 1); } VM.count = t > 9.8 && t < 13.5 ? 10 : 0; VM.instanceMatrix.needsUpdate = true; });
        const sDez = flag('19', 'DE DEZEMBRO DE 1946 · HANÓI', { height: 1.8, side: 1, BH: 0.55 }); sDez.group.position.set(P0[0] + 2.0, 0.05, P0[2] + 6.0); G.add(sDez.group);
        upd[1].push((t) => sDez.pop(t, 9.4, 17.0));
      }

      // ============================================================ 2 · PORTO (1954) + CAMPO DOS DOMINÓS
      const CR = { x: 2.2, z: -0.9 }, SHIP = { x: 1.0, z: 2.4, L: 9 };
      const CRATE_T0 = 18.8, CRATE_DT = 1.55, NCR = 7;
      const DOM = Array.from({ length: 24 }, (_, i) => ({ x: -12 + i * 1.25, z: -28 + 2.6 * Math.sin(i * 0.33), t0: 34.3 + i * 2.1 / 23 }));
      {
        const G = GR[2];
        const hero = (x, z) => Math.max(Math.abs(x) - 40, -z - 45, 0);
        const lh = (x, z) => { if (z > -0.15) return -1.2; const d = hero(x, z); return 0.3 + (d <= 0 ? 0 : smooth(0, 22, d) * (1.5 + 6 * (0.5 + 0.5 * N.fbm(x * 0.05, z * 0.05, 3, 4)))); };
        G.add(terrain(260, 180, 130, 90, 0, -90, lh, (c, n, i) => { const d = hero(c.x, c.z); return tone(c.z > -0.2 ? PAL.stone : d > 2 ? (K.hash(Math.floor(c.x * 0.2), Math.floor(c.z * 0.2)) > 0.5 ? PAL.meadow : PAL.hill) : c.z < -14 ? (K.hash(Math.floor(c.x * 0.5), Math.floor(c.z * 0.5)) > 0.5 ? PAL.grass : PAL.meadow) : '#c9bda2', i * 1.3, 1.1); }, 1601));
        {
          const b = B(1602);
          b.box(60, 1.5, 0.6, [0, -0.45, 0.1], PAL.stone, { amt: 0.4 });
          for (let i = 0; i < 12; i++) b.cyl(0.12, 0.14, 0.3, 6, [-20 + i * 3.6, 0.45, 0.25], PAL.iron);
          for (let i = 0; i < 5; i++) { const x = -18 + i * 7.5; b.box(6, 2.2, 4, [x, 1.4, -7.5], i % 2 ? PAL.cream : '#d9c39a', { amt: 0.5 }); const rg = new THREE.CylinderGeometry(0.01, 2, 0.8, 4, 1); rg.rotateY(Math.PI / 4); b.raw(rg, [x, 2.9, -7.5], PAL.terracotta, { scale: [2.2, 1, 1.45] }); b.box(1.6, 1.4, 0.05, [x, 1.0, -5.48], '#6b4a33'); }
          for (let i = 0; i < 6; i++) b.box(0.6, 0.5, 0.6, [-9 + i * 0.7, 0.55, -2.8], PAL.khakiDark, { amt: 0.5 });
          G.add(b.mesh());
          const tr = []; const r = K.rng(1603); for (let i = 0; i < 90; i++) { const x = (r() - 0.5) * 90, z = -12 - r() * 50; if (DOM.some((d) => Math.hypot(d.x - x, d.z - z) < 3)) continue; tr.push({ x, z, y: lh(x, z), s: 1.2 + r(), k: r() < 0.5 ? 0 : 1, rot: r() * 6 }); }
          forest(G, tr, [treeGeo(1604, PAL.forest), treeGeo(1605, PAL.leaf)]);
        }
        // cargueiro americano atracado, bandeira de 48 estrelas na popa
        const sg = new THREE.Group(), sm = new THREE.Mesh(shipGeo(1610, SHIP.L), MAT); sm.castShadow = true; sg.add(sm); G.add(sg);
        const usf = clothFlag(drawUS48, 0.9, 0.5, 1.3, 'us48'); usf.group.position.set(SHIP.L / 2 - 0.25, 0.4, 0); sg.add(usf.group); usf.hoist(99, 0, 1);
        upd[2].push((t) => { sg.position.set(SHIP.x, wave(SHIP.x, SHIP.z, t) * 0.35, SHIP.z); sg.rotation.set((wave(SHIP.x, SHIP.z + 0.5, t) - wave(SHIP.x, SHIP.z - 0.5, t)) * 0.12, 0, 0); });
        const frq = clothFlag(drawFrance, 1.0, 0.66, 3.0, 'frq'); frq.group.position.set(-5.5, 0.3, -1.4); G.add(frq.group); frq.hoist(99, 0, 1);
        // guindaste: torre, lança que gira, cabo e caixote
        const crane = new THREE.Group(); crane.position.set(CR.x, 0.3, CR.z); G.add(crane);
        { const b = B(1620); for (const [x, z] of [[-0.4, -0.4], [0.4, -0.4], [-0.4, 0.4], [0.4, 0.4]]) b.cyl(0.05, 0.06, 4.2, 5, [x, 2.1, z], '#c9a23a'); for (let k = 0; k < 6; k++) b.box(0.85, 0.05, 0.85, [0, 0.6 + k * 0.65, 0], '#b08c30', { amt: 0.3 }); crane.add(b.mesh()); }
        const jib = new THREE.Group(); jib.position.y = 4.3; crane.add(jib);
        { const b = B(1621); b.box(0.9, 0.7, 0.9, [0, 0.2, 0], '#c9a23a'); b.box(5.2, 0.22, 0.3, [2.2, 0.35, 0], '#d6b04a', { amt: 0.3 }); b.box(1.2, 0.5, 0.6, [-0.9, 0.3, 0], '#5c5a58'); jib.add(b.mesh()); }
        const cable = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 1, 4), new THREE.MeshStandardMaterial({ color: '#2a2a2a' })); G.add(cable);
        const crateGeo = (() => { const b = B(1622); b.box(0.75, 0.55, 0.6, [0, 0, 0], '#b98a52', { amt: 0.5 }); b.box(0.77, 0.06, 0.62, [0, 0.15, 0], '#8e6638'); b.box(0.77, 0.06, 0.62, [0, -0.15, 0], '#8e6638'); return b.geo(); })();
        const CRATES = new THREE.InstancedMesh(crateGeo, MAT, NCR + 1); CRATES.castShadow = true; CRATES.frustumCulled = false; G.add(CRATES);
        const pileAt = (i) => [-3.6 + (i % 4) * 0.8, 0.58 + Math.floor(i / 4) * 0.56, -2.0 + (i % 2) * 0.05];
        const R = 4.6, angShip = Math.atan2(-(SHIP.z - CR.z), SHIP.x + 0.2 - CR.x);
        upd[2].push((t) => {
          let n = 0, ang = angShip, hook = null;
          for (let i = 0; i < NCR; i++) {
            const t0 = CRATE_T0 + i * CRATE_DT, u = (t - t0) / CRATE_DT, dst = pileAt(i);
            if (u >= 1) { K.place(CRATES, n++, dst, [0, 0, 0], 1); continue; }
            if (u < 0) continue;
            const angDst = Math.atan2(-(dst[2] - CR.z), dst[0] - CR.x);
            const lift = K.smooth(0, 0.25, u), swing = K.seg(u, 0.25, 0.7, K.ease.inOut), drop = K.seg(u, 0.7, 0.95, K.ease.in);
            ang = K.lerp(angShip, angDst, swing);
            const rr = K.lerp(R, Math.hypot(dst[0] - CR.x, dst[2] - CR.z), swing), y = K.lerp(K.lerp(0.9, 3.0, lift), dst[1], drop);
            const p = [CR.x + Math.cos(ang) * rr, y, CR.z - Math.sin(ang) * rr]; K.place(CRATES, n++, p, [0, -ang + 0.08 * Math.sin(t * 3), 0], 1); hook = [p, rr];
          }
          const last = Math.floor((t - CRATE_T0) / CRATE_DT); if (!hook && last >= NCR - 1) ang = K.lerp(Math.atan2(-(pileAt(NCR - 1)[2] - CR.z), pileAt(NCR - 1)[0] - CR.x), angShip, K.seg(t, CRATE_T0 + NCR * CRATE_DT, CRATE_T0 + NCR * CRATE_DT + 1.5, K.ease.inOut));
          jib.rotation.y = ang;
          const rr = hook ? hook[1] : R, top = [CR.x + Math.cos(ang) * rr, 4.65, CR.z - Math.sin(ang) * rr], bot = hook ? hook[0][1] + 0.3 : 2.6;
          cable.position.set(top[0], (top[1] + bot) / 2, top[2]); cable.scale.set(1, top[1] - bot, 1);
          CRATES.count = n; CRATES.instanceMatrix.needsUpdate = true;
        });
        const s54 = flag('', '1954', { height: 1.7, side: -1, BH: 0.6 }); s54.group.position.set(-4.6, 0.3, -0.6); G.add(s54.group);
        const s78 = flag('78%', 'DO CUSTO DA GUERRA', { height: 2.7, side: 1, BH: 0.62 }); s78.group.position.set(-2.6, 0.3, -3.3); G.add(s78.group);
        upd[2].push((t) => { s54.pop(t, 23.3, 29.6); s78.pop(t, 26.5, 31.0); });
        // dominós gigantes
        const domGeo = (() => { const b = B(1630); b.box(0.9, 2.0, 0.28, [0, 1.0, 0], '#f4ecdc', { amt: 0.3 }); b.box(0.8, 0.04, 0.29, [0, 1.0, 0], PAL.ink); for (const [x, y] of [[-0.2, 1.5], [0.2, 1.5], [0, 0.5]]) b.cyl(0.09, 0.09, 0.3, 7, [x, y, 0], PAL.ink, { rot: [Math.PI / 2, 0, 0], amt: 0.1 }); return b.geo(); })();
        const DOMS = new THREE.InstancedMesh(domGeo, MAT, DOM.length); DOMS.castShadow = true; DOMS.frustumCulled = false; G.add(DOMS);
        const _q1 = new THREE.Quaternion(), _q2 = new THREE.Quaternion(), _m4 = new THREE.Matrix4(), _ax = new THREE.Vector3(1, 0, 0), _yax = new THREE.Vector3(0, 1, 0), _v = new THREE.Vector3(), _one = new THREE.Vector3(1, 1, 1);
        upd[2].push((t) => {
          DOM.forEach((d, i) => {
            const n2 = DOM[Math.min(i + 1, DOM.length - 1)], p2 = DOM[Math.max(i - 1, 0)], yaw = Math.atan2(-(n2.z - p2.z), n2.x - p2.x) - Math.PI / 2;
            const u = K.seg(t, d.t0, d.t0 + 0.32, K.ease.in), a = (i === DOM.length - 1 ? 1.52 : 0.68) * u;
            _q1.setFromAxisAngle(_yax, yaw); _q2.setFromAxisAngle(_ax, -a); _q1.multiply(_q2);
            _m4.compose(_v.set(d.x, lh(d.x, d.z), d.z), _q1, _one); DOMS.setMatrixAt(i, _m4);
          });
          DOMS.instanceMatrix.needsUpdate = true;
        });
        const sDom = flag('', 'PRINCÍPIO DO DOMINÓ', { height: 2.6, side: 1, BH: 0.6 }); sDom.group.position.set(-14.5, 0.3, -25.5); G.add(sDom.group);
        upd[2].push((t) => sDom.pop(t, 32.85, 37.4));
        const bP = birds(16, [0, 0, 4], 10, 4.5, 1640); G.add(bP.im); upd[2].push(bP.update);
      }

      // ============================================================ 3 · DIEN BIEN PHU, 13/3 – 7/5/1954
      const ART = Array.from({ length: 14 }, (_, i) => ({ t: 39.0 + i * 0.45 + 0.15 * K.hash(i, 3), a: K.hash(i, 5) * 6.28 }));
      {
        const G = GR[3];
        const vh = (x, z) => { const r = Math.hypot(x * 0.8, z); return smooth(16, 34, r) * (3 + 7 * (0.5 + 0.5 * N.fbm(x * 0.06, z * 0.06, 3, 12))) + 0.15 * N.fbm(x * 0.3, z * 0.3, 2, 13); };
        G.add(terrain(260, 260, 120, 120, 0, 0, vh, (c, n, i) => tone(vh(c.x, c.z) > 1.4 ? (K.hash(Math.floor(c.x * 0.3), Math.floor(c.z * 0.3)) > 0.45 ? PAL.jungle : PAL.forest) : (K.hash(Math.floor(c.x * 0.7), Math.floor(c.z * 0.7)) > 0.5 ? '#a8a774' : '#9a9a6a'), i * 1.7, 1.2), 1701));
        { const r = K.rng(1702); for (let i = 0; i < 40; i++) { const a = r() * 6.28, d = 30 + r() * 50, x = Math.cos(a) * d / 0.8, z = Math.sin(a) * d; const k = new THREE.Mesh(karstGeo(1703 + i, 5 + r() * 9, 2 + r() * 3), MAT); k.position.set(x, vh(x, z) - 0.5, z); k.castShadow = true; k.receiveShadow = true; G.add(k); } }
        { const r = K.rng(1750), spots = []; for (let i = 0; i < 500; i++) { const a = r() * 6.28, d = 19 + r() * 60, x = Math.cos(a) * d / 0.8, z = Math.sin(a) * d; spots.push({ x, z, y: vh(x, z) - 0.05, s: 1.3 + r() * 1.4, k: r() < 0.5 ? 0 : 1, rot: r() * 6 }); } forest(G, spots, [treeGeo(1751, PAL.forest), treeGeo(1752, PAL.jungle)], SWAY, false); }
        {
          const b = B(1710);
          b.box(2.2, 0.04, 26, [6, 0.04, 0], '#8e8a72', { amt: 0.3 });
          for (let ring = 0; ring < 3; ring++) { const R0 = 3 + ring * 3.2; for (let k = 0; k < 18; k++) { const a = k / 18 * 6.28, a2 = (k + 1) / 18 * 6.28, r1 = R0 + (k % 2) * 0.5, r2 = R0 + ((k + 1) % 2) * 0.5, x1 = Math.cos(a) * r1, z1 = Math.sin(a) * r1, x2 = Math.cos(a2) * r2, z2 = Math.sin(a2) * r2; const L = Math.hypot(x2 - x1, z2 - z1); b.box(L, 0.06, 0.32, [(x1 + x2) / 2 - 1.5, 0.06, (z1 + z2) / 2], '#5a4c3a', { rot: [0, -Math.atan2(z2 - z1, x2 - x1), 0], amt: 0.3 }); } }
          for (let k = 0; k < 9; k++) { const a = k / 9 * 6.28 + 0.3, rr = 2.5 + (k % 3) * 3, x = Math.cos(a) * rr - 1.5, z = Math.sin(a) * rr; b.box(0.9, 0.35, 0.7, [x, 0.18, z], '#7d7556', { amt: 0.5 }); for (let s = 0; s < 6; s++) b.ico(0.13, 0, [x - 0.5 + s * 0.2, 0.08, z + 0.42], '#b5a578', { scale: [1.3, 0.6, 1] }); }
          for (let k = 0; k < 4; k++) b.box(0.5, 0.25, 0.3, [5 + (k % 2) * 2.2, 0.15, -6 + k * 3.5], '#6c7a4e');
          G.add(b.mesh());
        }
        const ffr = clothFlag(drawFrance, 1.0, 0.66, 3.0, 'frd'), fvm = clothFlag(drawVietMinh, 1.0, 0.66, 3.0, 'vmd');
        ffr.group.position.set(-1.5, 0, 0); fvm.group.position.set(-0.9, 0, 0.2); G.add(ffr.group, fvm.group);
        upd[3].push((t) => { ffr.hoist(t, 0, 0.1); if (t > 45.3) { const u = K.seg(t, 45.3, 46.4, K.ease.inOut); ffr.group.children[1].position.y = K.lerp(2.98, 0.5, u); ffr.group.children[1].visible = u < 0.98; } fvm.hoist(t, 46.1, 47.6); });
        const muz = smoke(90, FIRE, ART.map((s, i) => { const x = Math.cos(s.a) * 26 / 0.8, z = Math.sin(s.a) * 26; return { p: () => [x, vh(x, z) + 0.8, z], t0: s.t, t1: s.t + 0.12, every: 0.03, life: 0.45, size: 0.7, grow: 1.5, rise: 1, drift: [0, 0], spread: 0.8, seed: 1720 + i }; }));
        const IMP = ART.map((s, i) => [-1.5 + (K.hash(i, 8) - 0.5) * 14, 0.2, (K.hash(i, 9) - 0.5) * 14]);
        const imp = smoke(420, SMOKE_DARK, ART.map((s, i) => ({ p: () => IMP[i], t0: s.t + 0.9, t1: s.t + 1.5, every: 0.04, life: 3.5, size: 0.55, grow: 2.2, rise: 1.3, drift: [0.5, 0.2], spread: 0.6, seed: 1760 + i })));
        const impF = smoke(120, FIRE, ART.map((s, i) => ({ p: () => IMP[i], t0: s.t + 0.9, t1: s.t + 1.05, every: 0.03, life: 0.5, size: 0.7, grow: 1.4, rise: 2, drift: [0, 0], spread: 1, seed: 1780 + i })));
        G.add(muz.im, imp.im, impF.im); upd[3].push(muz.update, imp.update, impF.update);
        const aL = new THREE.PointLight('#ffb060', 0, 0, 1.6); G.add(aL);
        upd[3].push((t) => { let best = -1, age = 9; ART.forEach((s, i) => { const a = t - s.t - 0.9; if (a >= 0 && a < age) { age = a; best = i; } }); if (best < 0 || age > 0.6) { aL.intensity = 0; return; } const p = IMP[best]; aL.position.set(p[0], 2, p[2]); aL.intensity = 900 * Math.exp(-age * 6); });
        const sDate = flag('', '13 DE MARÇO – 7 DE MAIO DE 1954', { height: 1.9, side: 1, BH: 0.5 }); sDate.group.position.set(2.2, 0.1, 4.2); G.add(sDate.group);
        const sDBP = flag('', 'DIEN BIEN PHU', { height: 1.6, side: -1, BH: 0.55 }); sDBP.group.position.set(-3.2, 0.1, 2.4); G.add(sDBP.group);
        upd[3].push((t) => { sDate.pop(t, 39.6, 45.1); sDBP.pop(t, 45.9, 49.0); });
      }

      // ============================================================ 4 · GENEBRA, 20/7/1954: O PAÍS DIVIDIDO NO PARALELO 17
      const MS = 4, mp = (lon, lat) => [(lon - 106) * MS, (lat - 16) * MS];
      const LINE_T = [54.7, 55.9], SPLIT_T = [57.1, 58.1];
      {
        const G = GR[4];
        const COAST = [[107.97, 21.54], [107.4, 21.25], [106.7, 20.7], [106.0, 19.9], [105.75, 19.0], [106.2, 18.3], [106.5, 17.9], [107.1, 17.0], [107.6, 16.5], [108.2, 16.05], [108.7, 15.4], [109.0, 14.5], [109.2, 13.5], [109.45, 12.6], [109.2, 11.7], [108.8, 11.2], [108.0, 10.7], [107.1, 10.4], [106.7, 10.2], [106.4, 9.6], [105.4, 8.75], [104.8, 8.6], [104.85, 9.6], [104.9, 10.4], [104.45, 10.4]];
        const WEST = [[105.0, 10.9], [106.1, 11.4], [106.4, 11.9], [107.5, 12.3], [107.6, 13.4], [107.4, 14.6], [107.6, 15.2], [107.2, 15.8], [106.6, 16.4], [106.5, 16.6], [105.6, 17.6], [105.1, 18.4], [104.4, 18.9], [103.9, 19.3], [104.5, 19.7], [104.1, 20.0], [103.6, 20.7], [102.9, 20.9], [102.2, 21.5], [102.15, 22.4], [102.8, 22.6], [103.5, 22.7], [104.0, 22.6], [104.8, 22.9], [105.4, 23.2], [106.0, 22.9], [106.7, 22.8], [106.7, 22.0], [107.3, 21.8]];
        const VN = COAST.concat(WEST).map(([a, b]) => mp(a, b));
        const REST = [[107.97, 21.54], [109.6, 21.6], [110.2, 20.3], [110.6, 21.2], [112.5, 21.8], [114, 22.3], [116, 23], [116, 28], [96, 28], [96, 16.5], [97.6, 16.4], [98.5, 13], [98.6, 10], [98.4, 8], [99.8, 8], [100.3, 12.7], [100.9, 13.4], [102.0, 12.5], [102.9, 11.6], [103.6, 10.5], [104.45, 10.4]].concat(WEST).map(([a, b]) => mp(a, b));
        const clip = (poly, yc, above) => { const out = [], ins = (p) => (above ? p[1] >= yc : p[1] <= yc); for (let i = 0; i < poly.length; i++) { const a = poly[i], b = poly[(i + 1) % poly.length]; if (ins(a)) out.push(a); if (ins(a) !== ins(b)) { const u = (yc - a[1]) / (b[1] - a[1]); out.push([a[0] + u * (b[0] - a[0]), yc]); } } return out; };
        const land = (pts, h, col, seed, y0 = 0) => { const s = new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y))); const g = new THREE.ExtrudeGeometry(s, { depth: h, bevelEnabled: false }); g.rotateX(-Math.PI / 2); g.translate(0, y0, 0); const m = new THREE.Mesh(facet(g, (c, n, i) => tone(n.y > 0.5 ? (Array.isArray(col) ? col[Math.floor(K.hash(i, seed) * col.length)] : col) : '#b9a77f', i + seed, 1.2)), MAT); m.castShadow = true; m.receiveShadow = true; return m; };
        G.add(land(REST, 0.45, ['#c9c39a', '#bdb88d', '#cfc8a2'], 1801, 0));
        const yc = mp(0, 17)[1];
        const north = new THREE.Group(), south = new THREE.Group(); G.add(north, south);
        north.add(land(clip(VN, yc, true), 0.8, [PAL.meadow, PAL.grass, PAL.forest], 1802)); south.add(land(clip(VN, yc, false), 0.8, [PAL.meadow, PAL.grass, PAL.leaf], 1803));
        { const r = K.rng(1810); [north, south].forEach((grp, gi) => { const b = B(1811 + gi); WEST.forEach(([lo, la]) => { if ((la >= 17) !== (gi === 0)) return; if (la > 22.3 || la < 11.2) return; const [x, y] = mp(lo, la); for (let k = 0; k < 2; k++) { const hh = 1.0 + r() * 1.4; b.cone(0.9 + r() * 0.8, hh, 6, [x + 1.3 + k * 1.1 + r() * 0.5, 0.75 + hh / 2, -y + (r() - 0.5) * 1.5], [PAL.forest, PAL.pine, PAL.hill], { jit: 0.1 }); } }); grp.add(b.mesh()); }); }
        { const b = B(1815); b.ico(1.6, 1, [mp(109.7, 0)[0], -0.1, -mp(0, 19.2)[1]], PAL.hillFar, { scale: [1.4, 0.4, 1.1], jit: 0.2 }); G.add(b.mesh({ cast: false })); }
        const lx0 = mp(105.6, 0)[0], lx1 = mp(107.9, 0)[0];
        const lineM = new THREE.Mesh(new THREE.BoxGeometry(1, 0.16, 0.34), glowMat('#ff4030', 2.6)); lineM.geometry.translate(0.5, 0, 0); G.add(lineM);
        upd[4].push((t) => {
          const u = K.seg(t, LINE_T[0], LINE_T[1], K.ease.inOut), sp = K.seg(t, SPLIT_T[0], SPLIT_T[1], K.ease.inOut) * 0.9;
          lineM.visible = u > 0.002; lineM.position.set(lx0, 0.86, -yc); lineM.scale.set(Math.max(0.001, (lx1 - lx0) * u), 1, 1);
          north.position.z = -sp; south.position.z = sp;
        });
        const sGen = flag('20', 'DE JULHO DE 1954 · GENEBRA', { height: 5.5, side: 1, BH: 1.7 }); sGen.group.position.set(mp(110.3, 0)[0], 0, -mp(0, 16.5)[1]); G.add(sGen.group);
        const sN = flag('', 'NORTE', { height: 3.2, side: -1, BH: 1.3 }), sS = flag('', 'SUL', { height: 3.2, side: 1, BH: 1.3 });
        sN.group.position.set(mp(105.2, 0)[0], 0.8, -mp(0, 19.8)[1]); sS.group.position.set(mp(107.3, 0)[0], 0.8, -mp(0, 13.2)[1]); north.add(sN.group); south.add(sS.group);
        upd[4].push((t) => { sGen.pop(t, 49.9, 56.6); sN.pop(t, 57.4); sS.pop(t, 57.75); });
        const bM = birds(12, [8, 0, 6], 14, 14, 1820); G.add(bM.im); upd[4].push(bM.update);
      }

      // ------------------------------------------------------------ câmera: uma viagem só, 63 s
      const KEYS = [
        [0.0, [9.0, 1.4, -6.0], [0.0, 0.6, -14.0]], [3.0, [6.0, 2.4, -12.0], [0.0, 0.6, -21.0]], [5.5, [3.5, 3.6, -15.5], [0.5, 1.0, -26.0]], [7.6, [-2.0, 5.5, -17.0], [0.5, 1.8, -27.0]], [8.3, [-3.5, 11.0, -17.0], [-4.0, 7.0, -26.0]], [9.0, [-4.0, 27.0, -16.0], [-8.0, 24.0, -26.0]],
        [10.2, [10.0, 9.0, 16.0], [0.0, 1.5, -4.0]], [11.5, [7.5, 4.5, 9.5], [0.0, 2.0, -4.0]], [13.2, [5.0, 4.2, 8.0], [0.0, 2.6, -4.0]], [15.2, [-3.0, 7.0, 13.0], [0.0, 2.8, -4.0]], [16.9, [-6.0, 14.0, 12.0], [-3.0, 9.0, -2.0]], [17.7, [-6.0, 27.0, 6.0], [-12.0, 24.0, -4.0]],
        [18.9, [11.0, 6.5, 14.0], [1.0, 1.5, 1.0]], [21.0, [8.5, 3.8, 9.5], [0.0, 1.5, 0.0]], [23.5, [3.5, 3.2, 8.0], [-2.0, 1.4, -1.0]], [26.0, [0.0, 3.2, 6.8], [-2.5, 1.2, -2.0]], [28.3, [-5.0, 4.5, 6.5], [-2.5, 1.0, -3.0]],
        [29.8, [-8.0, 9.0, -5.0], [-6.0, 1.0, -22.0]], [31.6, [-18.0, 5.0, -17.0], [-9.0, 1.2, -28.0]], [33.6, [-16.0, 3.6, -21.0], [-9.0, 1.2, -28.0]], [35.1, [-9.0, 3.4, -21.0], [1.0, 1.0, -28.0]], [36.5, [1.0, 4.0, -20.0], [11.0, 1.0, -29.0]], [37.3, [6.0, 9.0, -16.0], [12.0, 6.0, -26.0]], [38.0, [8.0, 27.0, -14.0], [12.0, 24.0, -24.0]],
        [39.4, [17.0, 12.0, 21.0], [0.0, 1.0, 0.0]], [41.5, [13.0, 6.0, 14.0], [-1.0, 0.8, 0.0]], [43.5, [3.0, 5.0, 13.0], [-1.0, 1.0, -0.5]], [45.3, [-2.0, 3.2, 6.5], [-1.2, 1.8, -0.5]], [47.4, [-5.5, 4.5, 8.0], [-1.2, 1.8, 0.0]], [48.3, [-7.5, 4.0, 2.5], [-1.0, 2.2, 0.0]], [48.9, [-7.0, 12.0, 6.0], [-5.0, 10.0, -1.0]], [49.4, [-6.0, 27.0, 6.0], [-10.0, 24.0, -4.0]],
        [50.6, [10.0, 48.0, 58.0], [0.0, 0.0, -2.0]], [53.5, [8.0, 30.0, 34.0], [1.0, 0.0, -4.0]], [55.2, [6.0, 17.0, 14.0], [2.0, 0.0, -4.5]], [57.2, [4.0, 21.0, 19.0], [2.0, 0.0, -4.0]], [59.8, [1.0, 36.0, 36.0], [1.0, 0.0, -2.0]], [63.0, [0.0, 48.0, 46.0], [1.0, 0.0, -2.0]],
      ];
      const cam = {
        pos: K.path(KEYS.map(([t, p]) => [t, p])), aim: K.path(KEYS.map(([t, , a]) => [t, a])),
        fov: K.track([[0, 36], [8, 38], [9, 40], [10.2, 36], [17.7, 40], [19, 36], [29.8, 36], [33, 34], [38, 40], [39.4, 36], [49.4, 40], [50.6, 36], [55.2, 34], [63, 38]]),
        ap: K.track([[0, 0.04], [8, 0.02], [9, 0.0], [10.2, 0.04], [17, 0.0], [19, 0.04], [29, 0.03], [33, 0.05], [38, 0.0], [39.4, 0.04], [49, 0.0], [50.6, 0.0], [63, 0.0]]),
      };
      const stOf = (t) => { let s = 0; while (s < TS.length && t >= TS[s]) s++; return s; };
      const _dir = new THREE.Vector3(), _t = new THREE.Vector3();

      const API = O.api = {
        update(rt) {
          const t = CLK.E(rt);
          U.time.value = rt;
          const s = stOf(t);
          GR.forEach((g, i) => { g.visible = i === s; });
          SEA.visible = s === 0 || s === 2 || s === 4;
          CLOUDM.emissiveIntensity = s === 1 ? 0.06 : (s === 0 && t > 8.2) ? K.lerp(0.35, 0.06, K.smooth(8.2, 9.0, t)) : 0.35;
          U.amp.value = s === 4 ? 0.55 : 1; U.cheer.value = 0;
          upd[s].forEach((f) => f(t));
          clouds.position.set(0.6 * t + (s === 4 ? 150 * K.smooth(49.7, 52.0, t) : 0), 0, 0.2 * t);
          const A = PLIGHT[s];
          SKYU.top.value.set(A.top); SKYU.pale.value.set(A.pale); SKYU.haze.value.set(A.haze); SKYU.sunC.value.set(A.glow);
          _dir.copy(A.dir); SKYU.sunDir.value.copy(_dir);
          scene.fog.color.copy(SKYU.haze.value); scene.fog.near = A.near; scene.fog.far = A.far;
          sun.color.set(A.sun); sun.intensity = A.sunP; skyL.color.set(A.sky); skyL.intensity = A.skyP;
          scene.environmentIntensity = A.env;
          starMat.opacity = s === 1 ? 1 : 0; stars.visible = s === 1;
          const p = cam.pos(t), a = cam.aim(t);
          K.look(camera, p, a, cam.fov(t)); K.focus(camera, a, cam.ap(t));
          _t.set(a[0], Math.max(0, Math.min(a[1], 2)), a[2]);
          sun.target.position.copy(_t); sun.position.copy(_t).addScaledVector(_dir, 70);
          skyL.target.position.copy(_t);
          sky.position.copy(camera.position); stars.position.copy(camera.position);
        },
        overlay(ctx, rt, W, H) {
          const t = CLK.E(rt);
          TS.forEach((ts, i) => {
            const a = 1 - K.smooth(0.12, 0.5, Math.abs(t - ts));
            if (a <= 0) return;
            ctx.fillStyle = i < 2 ? `rgba(160,176,206,${a})` : `rgba(250,244,234,${a})`; ctx.fillRect(0, 0, W, H);
          });
        },
      };
      return API;
    },

    // ------------------------------------------------------------------ som: ambiente contínuo + cada coisa que se move
    sound(k) {
      const K = globalThis.K, G = 1.0;
      const EV = []; window.__events = EV;
      // tempos em tempo da cena; W() leva para o tempo real (com respiros). dur/after esticam junto na janela lenta
      const W = CLK.W, tm = (t, o) => { const r = Object.assign({}, o); if (o.dur != null) r.dur = W(t + o.dur) - W(t); if (o.after != null) r.after = W(t + (o.dur || 0) + o.after) - W(t + (o.dur || 0)); return r; };
      const ev = (t, kind, note, reason) => { const r = W(t); EV.push({ t: +r.toFixed(2), kind, reason: reason || `scene:B01@${r.toFixed(2)}`, note }); };
      const R = window.SoundRules(TS); // regras de densidade comuns (kit)
      const P = (n, t, o = {}) => { o = R.pre(n, t, o); if (o) k.play(n, W(t), Object.assign(tm(t, o), { gain: (o.gain == null ? 1 : o.gain) * G })); };
      const PR = (n, r, o = {}) => k.play(n, r, Object.assign({}, o, { gain: (o.gain == null ? 1 : o.gain) * G }));   // tempo real
      const N = (t, o) => k.noise(W(t), Object.assign(tm(t, o), { gain: (o.gain == null ? 0.3 : o.gain) * G }));
      const T = (t, o) => k.tone(W(t), Object.assign(tm(t, o), { gain: (o.gain == null ? 0.3 : o.gain) * G }));
      const sign = (t, f, pan, note, reason) => { if (R.signOK(t)) { P('plim', t, { gain: 1.0, f, pan }); P('swish', t + 0.06, { gain: 0.4, pan }); ev(t, 'label', note, reason); } else k.play('swish', W(t + 0.06), { gain: 0.15 * G, pan }); };
      const whoosh = (t) => { P('whoosh', t, { gain: 0.7, dur: 1.4, top: 1800 }); N(t - 0.05, { dur: 1.8, color: 'pink', filter: 'bandpass', f: [[0, 400], [0.8, 1500], [1.8, 500]], q: 0.6, a: 0.8, hold: 0.2, gain: 0.22 }); ev(t, 'whoosh', 'vento nas nuvens'); };
      const HIT = [11.55, 11.85, 12.25], CRATE_T0 = 18.8, CRATE_DT = 1.55, NCR = 7, LINE_T = [54.7, 55.9], SPLIT_T = [57.1, 58.1];
      const DOM = Array.from({ length: 24 }, (_, i) => ({ t0: 34.3 + i * 2.1 / 23 }));
      const ART = Array.from({ length: 14 }, (_, i) => ({ t: 39.0 + i * 0.45 + 0.15 * K.hash(i, 3), a: K.hash(i, 5) * 6.28 }));

      // ---------------- 0 · Haiphong (0 – 9,0)
      P('waves', 0, { dur: 9.2, every: 1.6, gain: 0.6 }); P('hull', 0.1, { dur: 4.5, gain: 0.7, pan: 0.2 }); ev(0, 'ambient', 'mar e água batendo nas barcaças');
      P('engine', 0, { dur: 3.6, f: 52, gain: 0.5 }); ev(0.02, 'ambient', 'motores das barcaças');
      P('horn', 0.6, { dur: 1.6, f: 70, gain: 0.6, pan: 0.5 }); ev(0.6, 'horn', 'apito de navio francês ao largo');
      [3.0, 3.25, 3.5].forEach((t, i) => { P('splash', t, { gain: 0.8, pan: [-0.4, 0, 0.4][i] }); P('thud', t + 0.05, { gain: 0.6, f: 110, pan: [-0.4, 0, 0.4][i] }); }); ev(3.0, 'splash', 'barcaças encalham na areia');
      P('march', 3.2, { dur: 5.8, every: 0.42, n: 40, gain: 0.8 }); ev(3.2, 'step', 'colunas de soldados sobem a praia');
      sign(2.7, 'E6', -0.3, 'placa MARÇO DE 1946', 'word:março'); sign(5.7, 'G6', 0.3, 'placa 15 MIL SOLDADOS', 'word:15');
      P('flagRaise', 7.2, { dur: 1.3, after: 1.5, gain: 1.0, pan: 0.1 }); ev(7.2, 'flag', 'tricolor francesa sobe e bate', 'word:desembarcam');
      P('birds', 0.5, { dur: 7, n: 6, gain: 0.6 }); ev(0.5, 'ambient', 'gaivotas');
      whoosh(8.5);
      // ---------------- 1 · Hanói à noite (9,0 – 17,7)
      P('wind', 9.0, { dur: 8.7, gain: 0.4 }); ev(9.0, 'ambient', 'vento da noite');
      T(9.0, { f: 100, type: 'sawtooth', dur: 3.0, a: 0.6, hold: 2.3, gain: 0.06, filter: 'lowpass', f2: 400 }); ev(9.05, 'ambient', 'zumbido elétrico da usina');
      for (let i = 0; i < 12; i++) P('tock', 9.9 + i * 0.13, { gain: 0.7, f: 380 + (i % 3) * 40, pan: -0.3 }); P('thud', 9.9, { gain: 0.6, f: 150, pan: -0.3 }); ev(9.9, 'step', 'guerrilheiros correndo');
      sign(9.4, 'D6', 0.2, 'placa 19 DE DEZEMBRO DE 1946 · HANÓI', 'word:19');
      HIT.forEach((t, i) => { P('bomb', t, { dist: 0.25, gain: [1.0, 0.85, 0.9][i], pan: [-0.3, 0, 0.3][i] }); ev(t, 'boom', `explosão na usina ${i + 1}`, i ? undefined : 'word:ataca'); });
      T(11.95, { f: [[0, 100], [0.5, 30]], type: 'sawtooth', dur: 0.6, gain: 0.08, filter: 'lowpass', f2: 300 }); P('click', 12.0, { gain: 0.6 }); ev(12.0, 'click', 'luz da cidade apaga');
      N(12.2, { dur: 5.3, color: 'brown', filter: 'bandpass', f: 900, q: 0.5, a: 0.3, hold: 4.4, gain: 0.12 }); for (let t = W(12.3); t < W(17.4); t += 0.23) PR('click', t + 0.1 * Math.sin(t * 7), { gain: 0.12, pan: Math.sin(t * 5) * 0.4 }); ev(12.2, 'fire', 'fogo estalando na usina');
      // respiro 1: o teto da usina desaba (4ª bola de fogo), depois só fogo, vento e a cidade apagada
      P('bomb', 13.9, { dist: 0.55, gain: 0.75, pan: -0.1 }); N(13.95, { dur: 2.2, color: 'brown', filter: 'lowpass', f: 700, a: 0.05, hold: 0.8, gain: 0.2 }); ev(13.9, 'collapse', 'teto da usina desaba, segunda bola de fogo');
      for (let i = 0; i < 9; i++) P('tock', 14.3 + i * 0.17 + 0.05 * K.hash(i, 21), { gain: 0.22, f: 300 + 90 * K.hash(i, 22), pan: K.hash(i, 23) - 0.5 }); 
      whoosh(17.2);
      // ---------------- 2 · Porto (17,7 – 29,8) e dominós (29,8 – 38,0)
      P('waves', 17.7, { dur: 12.5, every: 2.0, gain: 0.45 }); P('hull', 18.0, { dur: 11, gain: 0.45, pan: 0.3 }); ev(17.7, 'ambient', 'mar no cais');
      P('horn', 18.3, { dur: 1.8, f: 64, gain: 0.7, pan: 0.2 }); ev(18.3, 'horn', 'apito do cargueiro');
      P('birds', 18.0, { dur: 11, n: 8, gain: 0.7 }); ev(18.0, 'ambient', 'gaivotas do porto');
      P('flap', 18.5, { dur: 11, every: 0.22, gain: 0.6, pan: -0.3 }); ev(18.5, 'flag', 'bandeiras batem no vento');
      for (let i = 0; i < NCR; i++) {
        const t0 = CRATE_T0 + i * CRATE_DT;
        T(t0, { f: [[0, 70], [0.4, 95], [1.1, 80]], type: 'sawtooth', dur: 1.15, a: 0.1, hold: 0.9, gain: 0.07, filter: 'lowpass', f2: 500, pan: 0.1 });
        N(t0, { dur: 0.35, color: 'white', filter: 'bandpass', f: 3200, q: 2, a: 0.02, hold: 0.25, gain: 0.08, pan: 0.1 });
        P('thud', t0 + 0.95 * CRATE_DT, { gain: 1.6, f: 120, pan: -0.25 }); P('tock', t0 + 0.95 * CRATE_DT + 0.03, { gain: 0.8, f: 240, pan: -0.25 });
      }
      ev(CRATE_T0, 'crane', 'guindaste ergue e gira (motor + corrente)'); ev(CRATE_T0 + 0.95 * CRATE_DT, 'thud', 'caixote pousa na pilha');
      sign(23.3, 'C6', -0.3, 'placa 1954', 'word:1954'); sign(26.5, 'A6', -0.1, 'placa 78% DO CUSTO DA GUERRA', 'word:78%');
      P('wind', 29.8, { dur: 8, gain: 0.45 }); P('birds', 30.0, { dur: 6, n: 5, gain: 0.6 }); ev(29.9, 'ambient', 'campo: vento e pássaros');
      sign(32.85, 'E6', -0.3, 'placa PRINCÍPIO DO DOMINÓ', 'word:dominó');
      DOM.forEach((d, i) => { P('tock', d.t0 + 0.3, { gain: 0.7, f: 520 - i * 9, pan: -0.6 + i * 0.05 }); P('thud', d.t0 + 0.3, { gain: 0.25, f: 140 }); });
      ev(DOM[0].t0 + 0.3, 'domino', 'dominós caem em cadeia', 'word:cai'); P('thud', DOM[DOM.length - 1].t0 + 0.34, { gain: 1.1, f: 90, pan: 0.5 }); ev(DOM[DOM.length - 1].t0 + 0.34, 'thud', 'último dominó bate no chão');
      whoosh(37.5);
      // ---------------- 3 · Dien Bien Phu (38,0 – 49,4)
      P('wind', 38.0, { dur: 11.4, gain: 0.55 }); ev(38.0, 'ambient', 'vento no vale');
      ART.forEach((s, i) => { P('cannon', s.t, { dist: 0.75, gain: 0.55, pan: Math.cos(s.a) * 0.6 }); P('bomb', s.t + 0.9, { dist: 0.5, gain: 0.5, pan: K.hash(i, 8) - 0.5 }); });
      ev(ART[0].t, 'shot', 'artilharia nos morros'); ev(ART[0].t + 0.9, 'boom', 'impacto na base francesa');
      sign(39.6, 'D6', 0.3, 'placa 13 DE MARÇO – 7 DE MAIO DE 1954', 'word:13');
      P('flagRaise', 45.3, { dur: 1.1, after: 0.0, gain: 0.8, pan: -0.1 }); ev(45.3, 'flag', 'tricolor francesa desce', 'word:perde');
      P('flagRaise', 46.1, { dur: 1.5, after: 2.8, gain: 1.0, pan: 0.05 }); ev(46.1, 'flag', 'bandeira do Viet Minh sobe e bate');
      sign(45.9, 'G6', -0.2, 'placa DIEN BIEN PHU', 'word:Dien');
      // respiro 2: a artilharia já parou; a bandeira do Viet Minh chega ao topo e os morros gritam
      P('shouts', 47.05, { gain: 0.7, pan: 0.3 }); P('crowd', 47.1, { dur: 2.6, n: 10, from: 0.3, to: 0.6, gain: 0.35 }); ev(47.05, 'crowd', 'gritos de vitória nos morros quando a bandeira chega ao topo');
      whoosh(48.9);
      // ---------------- 4 · Genebra: o mapa (49,4 – 63,0)
      P('wind', 49.4, { dur: 13.6, gain: 0.5 }); P('waves', 50.0, { dur: 13, every: 2.4, gain: 0.3 }); ev(49.5, 'ambient', 'vento alto e mar lá embaixo');
      sign(49.9, 'C6', 0.4, 'placa 20 DE JULHO DE 1954 · GENEBRA', 'word:20');
      P('stroke', LINE_T[0], { gain: 2.6, dur: 1.2 }); N(LINE_T[0], { dur: 1.25, color: 'pink', filter: 'bandpass', f: [[0, 700], [1.2, 1600]], q: 1.2, a: 0.05, hold: 1.0, gain: 0.14 }); ev(LINE_T[0], 'stroke', 'linha vermelha traçada de oeste a leste', 'word:traça');
      T(SPLIT_T[0], { f: [[0, 60], [1, 45]], dur: 1.1, a: 0.1, hold: 0.7, gain: 0.18 }); P('thud', SPLIT_T[0] + 0.05, { gain: 1.0, f: 70 }); N(SPLIT_T[0], { dur: 1.0, color: 'brown', filter: 'lowpass', f: 400, a: 0.1, hold: 0.6, gain: 0.15 }); ev(SPLIT_T[0], 'rumble', 'norte e sul se afastam', 'word:divide');
      sign(57.4, 'E6', -0.3, 'placa NORTE'); sign(57.75, 'A6', 0.3, 'placa SUL');
    },
  };
})());
