// ANC v2: âncora de 60 s (abertura do vídeo do Vietnã) no estilo Low-Poly. Parte da base aprovada (Saigon 15 s).
// Quatro lugares no mesmo mundo de maquete: Pacífico (comboio), Brasil (palácio), Golfo de Tonkin (noite -> amanhecer na
// praia) e Hanói (praça Ba Dinh). A troca acontece com a câmera dentro de um banco de nuvens. Câmera = um K.path só.
// Tudo é função pura de t.
window.STYLE = window.registerStyle((() => {
  const DUR = 59.5;
  const TS = [9.45, 32.6, 46.0];               // trocas de lugar (câmera dentro das nuvens)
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
    day: { top: '#66a9cf', pale: '#f7ead9', haze: '#f8dcc0', glow: '#ffcf99', dir: V(-0.62, 0.55, 0.45), sun: '#ffe0ba', sunP: 3.5, sky: '#a9c9ff', skyP: 0.9, env: 0.55, near: 45, far: 230 },
    br: { top: '#5fa4d0', pale: '#f6ebdc', haze: '#f6e0c6', glow: '#ffd7a6', dir: V(-0.5, 0.72, 0.48), sun: '#ffe6c4', sunP: 3.6, sky: '#a9c9ff', skyP: 0.9, env: 0.55, near: 40, far: 210 },
    night: { top: '#0a1430', pale: '#1c2c52', haze: '#24375e', glow: '#9fb6ff', dir: V(-0.45, 0.6, -0.65), sun: '#9fb6ff', sunP: 0.75, sky: '#5c74b8', skyP: 0.35, env: 0.14, near: 25, far: 170 },
    dawn: { top: '#5e86bb', pale: '#f4c8a2', haze: '#f2b48e', glow: '#ffb070', dir: V(0.25, 0.16, -0.95), sun: '#ffb27a', sunP: 2.8, sky: '#9db4e6', skyP: 0.75, env: 0.42, near: 40, far: 210 },
    hanoi: { top: '#78acd2', pale: '#fbe3c4', haze: '#f6cfa4', glow: '#ffc98a', dir: V(0.7, 0.42, 0.42), sun: '#ffd09a', sunP: 3.4, sky: '#a9c4ef', skyP: 0.85, env: 0.5, near: 40, far: 220 },
  };
  const _c1 = new THREE.Color(), _c2 = new THREE.Color();
  const mixHex = (a, b, u) => _c1.set(a).lerp(_c2.set(b), u).clone();

  return {
    id: 'vietna-anc-lowpoly-v2',
    name: 'Low-Poly: abertura do Vietnã (âncora 60 s)',
    family: 'Filters over 3D',
    duration: DUR,
    fonts: [FONT],
    render: { samples: 32, shutter: 0.4, tone: 'neutral', exposure: 1.0, bloom: 0.3, bloomThreshold: 1.25, vignette: 0.18, grain: 0.012, fov: 34, near: 0.12, far: 420, background: '#f8dcc0', shadows: true },

    build(S) {
      const { THREE, K, scene, camera } = S;
      const N = K.noise(7), smooth = K.smooth;

      // ------------------------------------------------------------ luz, céu, névoa (o update troca por lugar)
      K.env(S, { top: '#7db7dd', horizon: '#ffe2c4', bottom: '#8fa98a', intensity: 0.55, panels: [{ pos: [-18, 17, 14], size: [10, 10], color: '#ffcf99', power: 14, round: true }] });
      const sun = K.sun(S, { pos: [0, 40, 0], target: [0, 0, 0], color: '#ffe0ba', power: 3.5, size: 24, soft: 2.0, mapSize: 4096, far: 160, normalBias: 0.03 });
      const skyL = K.skyLight(S, { color: '#a9c9ff', power: 0.9, size: 22, center: [0, 0, 0], mapSize: 2048, spread: 0.9 });
      scene.fog = new THREE.Fog('#f8dcc0', 45, 230);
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

      const GR = [new THREE.Group(), new THREE.Group(), new THREE.Group(), new THREE.Group()];
      GR.forEach((g) => scene.add(g));
      const upd = [[], [], [], []];   // funções de update por lugar

      // ============================================================ A · PACÍFICO, DEZEMBRO DE 1965
      {
        const G = GR[0];
        // navios do comboio (proa em -x, andando para -x)
        const SHIPS = [[3, -1.5, 0.9, 6.2], [10, -6, 1.3, 5.6], [16, -3.5, 1.4, 6.0], [22, -9.5, 1.5, 5.4], [28, -5.5, 1.6, 5.8]].map(([x0, z, v, L], i) => {
          const m = new THREE.Mesh(shipGeo(200 + i, L), MAT); m.castShadow = true; m.receiveShadow = true;
          const g = new THREE.Group(); g.add(m); G.add(g);
          const wk = wakeMesh(L * 2.6, 0.35, 1.6); G.add(wk);
          return { x0, z, v, L, g, wk, x: (t) => x0 - v * t };
        });
        const sm = smoke(260, SMOKE_DARK, SHIPS.map((s, i) => ({ p: (tb) => [s.x(tb) + s.L / 2 - 1.9, 1.15, s.z], t0: -6, every: 0.14, life: 3.2, size: 0.16, grow: 1.6, rise: 0.55, drift: [0.9, 0.25], spread: 0.12, seed: 10 + i })));
        G.add(sm.im); upd[0].push(sm.update);
        upd[0].push((t) => {
          SHIPS.forEach((s, i) => {
            const x = s.x(t), y = wave(x, s.z, t) * 0.8, pitch = (wave(x - 1.5, s.z, t) - wave(x + 1.5, s.z, t)) * 0.18, roll = (wave(x, s.z + 0.5, t) - wave(x, s.z - 0.5, t)) * 0.25;
            s.g.position.set(x, y - 0.02, s.z); s.g.rotation.set(roll, 0, pitch);
            s.wk.position.set(x + s.L / 2 - 0.3, 0, s.z);
          });
        });
        // ilhota com a placa
        {
          const b = B(250);
          b.ico(1.4, 1, [4.5, -0.55, 4.0], PAL.sand, { scale: [1.3, 0.5, 1.0], jit: 0.12, amt: 1 });
          b.ico(0.7, 1, [4.2, 0.05, 3.8], PAL.meadow, { scale: [1.3, 0.45, 1.0], jit: 0.1, amt: 1 });
          b.ico(0.35, 0, [5.4, 0.0, 4.6], PAL.stone, { jit: 0.06 }); b.ico(0.25, 0, [3.4, -0.05, 4.7], PAL.stone, { jit: 0.05 });
          G.add(b.mesh());
          const palms = []; [[4.4, 3.4, 1.3], [5.0, 3.9, 1.1], [3.8, 4.1, 0.9]].forEach(([x, z, s], i) => palms.push({ x, z, y: 0.12, s, k: 0, rot: i * 2.1 }));
          forest(G, palms, [palmGeo(251)]);
        }
        const sDate = flag('1965', 'DEZEMBRO DE', { height: 1.45, side: -1, BH: 0.5, numAfter: true }); sDate.group.position.set(4.8, 0.15, 4.1); G.add(sDate.group);
        upd[0].push((t) => sDate.pop(t, 0.05, 3.6));
        // ilhas distantes no horizonte
        { const b = B(260), r = K.rng(261); for (let i = 0; i < 9; i++) { const a = r() * 6.28, d = 70 + r() * 60, x = Math.cos(a) * d, z = Math.sin(a) * d; if (x < -30) continue; b.ico(4 + r() * 6, 1, [x, -1.2, z], [PAL.hill, PAL.forest], { scale: [1.4, 0.45 + r() * 0.3, 1], jit: 0.6, amt: 1.2 }); } G.add(b.mesh({ cast: false })); }
        // aviões de transporte e helicóptero
        const planes = [[0, 7.2, -2.5], [0.55, 7.8, 0.8]].map(([dt, y, z], i) => { const m = new THREE.Mesh(planeGeo(270 + i), MAT); m.castShadow = true; G.add(m); return { dt, y, z, m }; });
        const propMat = new THREE.MeshBasicMaterial({ color: '#3a3c36', transparent: true, opacity: 0.35, side: THREE.DoubleSide, depthWrite: false });
        planes.forEach((p) => { for (const z of [-1.3, -0.68, 0.68, 1.3]) { const d = new THREE.Mesh(new THREE.CircleGeometry(0.24, 10), propMat); d.rotation.y = Math.PI / 2; d.position.set(-0.62, 0.16, z); p.m.add(d); } });
        upd[0].push((t) => planes.forEach((p) => { const u = t - 4.0 - p.dt; p.m.visible = u > -0.5 && u < 6; p.m.position.set(36 - 9.5 * u, p.y - 0.25 * Math.max(0, u - 3), p.z - 0.5 * u); p.m.rotation.set(0.04 * Math.sin(t * 0.9 + p.dt), 0.05, -0.03); }));
        const hu = hueyParts(280), huey = new THREE.Group(), hrot = new THREE.Group(); huey.add(hu.body); hrot.position.y = 0.73; hrot.add(hu.rotor); huey.add(hrot); huey.scale.setScalar(1.3); G.add(huey);
        const hPath = K.path([[2.8, [15, 4.2, 4.5]], [5.5, [6, 4.6, 3]], [8.0, [-6, 5.5, -1]], [9.5, [-14, 6.5, -5]]]);
        upd[0].push((t) => { const p = hPath(t), q = hPath(t + 0.1); huey.position.set(p[0], p[1] + 0.06 * Math.sin(t * 2.2), p[2]); huey.rotation.set(0.05, Math.atan2(-(q[2] - p[2]), -(q[0] - p[0])) + Math.PI, 0.12); hrot.rotation.y = t * 40; huey.visible = t > 2.7; });
        // costa do Vietnã: praia, mata, morros; fumaça e clarões
        const xc = (z) => -34 + 4 * Math.sin(z * 0.08) + 2 * Math.sin(z * 0.23);
        const ch = (x, z) => { const d = xc(z) - x; return d < 0 ? -0.8 + 0.8 * K.smooth(-3, 0, d) : 0.25 * K.smooth(0, 2, d) + K.smooth(4, 40, d) * (2 + 7 * (0.5 + 0.5 * N.fbm(x * 0.05, z * 0.05, 3, 4))); };
        G.add(terrain(150, 240, 75, 120, -105, -20, ch, (c, n, i) => { const d = xc(c.z) - c.x; return tone(d < 2.2 ? PAL.sand : K.hash(Math.floor(c.x * 0.3), Math.floor(c.z * 0.3)) > 0.4 ? PAL.jungle : PAL.forest, i * 1.7, 1.3); }, 31));
        { const r = K.rng(33), spots = []; for (let i = 0; i < 520; i++) { const z = -110 + r() * 200, d = 3 + r() * 55, x = xc(z) - d; spots.push({ x, z, y: ch(x, z) - 0.05, s: 1.6 + r() * 1.6, k: d < 6 ? 2 : r() < 0.5 ? 0 : 1, rot: r() * 6.28 }); } forest(G, spots, [treeGeo(34, PAL.forest), treeGeo(35, PAL.jungle), palmGeo(36)], SWAY, false); }
        const FIRES = [[-43, -12], [-51, 1], [-40, -26]].map(([x, z]) => [x, ch(x, z), z]);
        const cs = smoke(520, SMOKE_DARK, FIRES.map((f, i) => ({ p: () => [f[0], f[1] + 0.5, f[2]], t0: -8, every: 0.035, life: 5.5, size: 0.55, grow: 2.2, rise: 2.6, drift: [1.4, 0.5], spread: 0.7, seed: 40 + i })));
        G.add(cs.im); upd[0].push(cs.update);
        const BOOM = [7.2, 7.75, 8.25];
        const fb = smoke(80, FIRE, BOOM.map((t0, i) => ({ p: () => [FIRES[i][0], FIRES[i][1] + 0.6, FIRES[i][2]], t0, t1: t0 + 0.35, every: 0.03, life: 0.9, size: 1.1, grow: 1.6, rise: 2.5, drift: [0.4, 0.2], spread: 1.6, seed: 50 + i })));
        G.add(fb.im); upd[0].push(fb.update);
        const boomL = new THREE.PointLight('#ffa050', 0, 0, 1.6); G.add(boomL);
        const boomBall = new THREE.Mesh(puffGeo, glowMat('#ffd08a', 4)); G.add(boomBall);
        upd[0].push((t) => {
          let best = -1, age = 9; BOOM.forEach((b, i) => { const a = t - b; if (a >= 0 && a < age) { age = a; best = i; } });
          if (best < 0 || age > 0.8) { boomL.intensity = 0; boomBall.visible = false; return; }
          const f = FIRES[best], k = Math.exp(-age * 5);
          boomL.position.set(f[0] + 4, f[1] + 3, f[2] + 2); boomL.intensity = 2600 * k;
          boomBall.visible = age < 0.35; boomBall.position.set(f[0], f[1] + 1 + age * 2, f[2]); boomBall.scale.setScalar(0.5 + age * 9);
        });
        const bA = birds(14, [6, 0, 0], 9, 5.5, 290); G.add(bA.im); upd[0].push(bA.update);
      }

      // ============================================================ BR · O EMBAIXADOR E O PRESIDENTE
      const PALACE = { x: 0, z: -1.5, w: 10, d: 6, h: 2.4 };
      const TABLE = { x: 0, y: 0.42, z: -1.5 };
      {
        const G = GR[1];
        const hero = (x, z) => Math.max(Math.abs(x) - 34, Math.abs(z + 4) - 22, 0);
        const gh = (x, z) => { const d = hero(x, z); return d <= 0 ? 0 : smooth(0, 18, d) * (1.5 + 5 * (0.5 + 0.5 * N.fbm(x * 0.06, z * 0.06, 3, 3))); };
        G.add(terrain(240, 200, 120, 100, 0, -30, gh, (c, n, i) => { const d = hero(c.x, c.z); return tone(d > 3 ? (K.hash(Math.floor(c.x * 0.2), Math.floor(c.z * 0.2)) > 0.5 ? PAL.meadow : PAL.hill) : (K.hash(Math.floor(c.x * 0.5), Math.floor(c.z * 0.5), 2) > 0.5 ? PAL.grass : PAL.meadow), i * 1.3, 1.2); }, 61));
        // avenida, calçadas, praça em frente ao palácio
        {
          const r = B(62);
          r.box(90, 0.05, 1.3, [0, 0.025, 4.5], PAL.road, { amt: 0.5, shade: 0.05 });
          r.box(90, 0.07, 0.4, [0, 0.035, 5.35], PAL.creamDark, { amt: 0.5 }); r.box(90, 0.07, 0.4, [0, 0.035, 3.65], PAL.creamDark, { amt: 0.5 });
          for (let i = 0; i < 60; i++) r.box(0.5, 0.012, 0.05, [-44 + i * 1.5, 0.056, 4.5], PAL.roadLine, { amt: 0.2 });
          r.box(11, 0.06, 2.0, [0, 0.03, 2.5], PAL.stone, { amt: 0.5 });
          r.box(26, 0.04, 9, [0, 0.02, -15], '#5f9fb8', { amt: 0.3, shade: 0 });   // espelho d'água atrás
          G.add(r.mesh({ cast: false }));
        }
        // palácio: paredes, colunata, piso; telhado em duas metades que se abrem
        {
          const p = B(70), { x, z, w, d, h } = PALACE;
          p.box(w + 1.2, 0.18, d + 1.2, [x, 0.09, z], PAL.stone, { amt: 0.4 });
          p.box(w - 0.4, 0.04, d - 0.4, [x, 0.2, z], '#c9b48f', { amt: 0.6 });
          p.box(2.6, 0.012, 1.5, [x, 0.226, z], '#8e5a46', { amt: 0.3 });   // tapete
          p.box(w, h, 0.18, [x, h / 2, z - d / 2], PAL.cream, { amt: 0.4 });
          p.box(0.18, h, d, [x - w / 2, h / 2, z], PAL.cream, { amt: 0.4 }); p.box(0.18, h, d, [x + w / 2, h / 2, z], PAL.cream, { amt: 0.4 });
          p.box(w, 0.5, 0.18, [x, h - 0.25, z + d / 2], PAL.cream, { amt: 0.4 });
          p.box(3.6, h - 0.5, 0.12, [x - 3.1, (h - 0.5) / 2, z + d / 2 - 0.5], PAL.glass, { amt: 0.3 }); p.box(3.6, h - 0.5, 0.12, [x + 3.1, (h - 0.5) / 2, z + d / 2 - 0.5], PAL.glass, { amt: 0.3 });
          for (let k = 0; k < 11; k++) p.cyl(0.09, 0.12, h - 0.5, 7, [x - w / 2 + 0.5 + k * 0.9, (h - 0.5) / 2 + 0.18, z + d / 2], '#fbf4e6', { amt: 0.3 });
          p.box(1.2, 1.1, 0.06, [x, 0.73, z + d / 2 - 0.45], '#7a5236', { amt: 0.4 });   // porta
          for (let i = 0; i < 4; i++) p.box(2.4, 0.05 * (i + 1), 0.25, [x, 0.025 * (i + 1), z + d / 2 + 0.85 - i * 0.22], PAL.creamDark, { amt: 0.3 });
          for (let r = 0; r < 2; r++) for (let c = 0; c < 5; c++) p.box(0.05, 0.4, 0.5, [x - w / 2 - 0.08, 0.6 + r * 0.9, z - 2.2 + c * 1.1], PAL.glass, { amt: 0.3 });
          // sala: mesa, cadeiras, estante
          const T = TABLE;
          p.box(1.5, 0.035, 0.7, [T.x, T.y, T.z], '#6b4a33', { amt: 0.3, shade: 0.2 });
          for (const [dx, dz] of [[-0.68, -0.3], [0.68, -0.3], [-0.68, 0.3], [0.68, 0.3]]) p.box(0.04, T.y - 0.22, 0.04, [T.x + dx, (T.y + 0.22) / 2, T.z + dz], '#5a3d2a');
          for (const sx of [-1, 1]) { p.box(0.2, 0.12, 0.2, [T.x + sx * 0.98, 0.28, T.z], '#7a2e2a', { amt: 0.3 }); p.box(0.03, 0.3, 0.2, [T.x + sx * 1.08, 0.45, T.z], '#7a2e2a', { amt: 0.3 }); }
          p.box(1.6, 0.9, 0.25, [x - 2.8, 0.66, z - d / 2 + 0.25], '#6b4a33', { amt: 0.4 });
          for (let k = 0; k < 12; k++) p.box(0.08, 0.2, 0.18, [x - 3.45 + k * 0.12, 0.62 + (k % 3) * 0.001, z - d / 2 + 0.3], [PAL.coral, PAL.teal, PAL.cream, PAL.olive], { amt: 0.6 });
          p.cyl(0.12, 0.08, 0.2, 6, [x + 3.6, 0.3, z - 2.2], PAL.terracotta); p.ico(0.22, 1, [x + 3.6, 0.55, z - 2.2], PAL.leaf, { jit: 0.03 });
          G.add(p.mesh());
        }
        const roofs = [-1, 1].map((sx) => {
          const { x, z, w, d, h } = PALACE, b = B(80 + sx);
          b.box(w / 2 + 0.3, 0.14, d + 0.5, [sx * (w / 4 + 0.15), 0, 0], PAL.creamDark, { amt: 0.4 });
          b.box(w / 2 + 0.3, 0.05, d + 0.5, [sx * (w / 4 + 0.15), 0.095, 0], '#b9ad96', { amt: 0.5 });
          b.box(w / 2 - 1.2, 0.3, d - 1.4, [sx * (w / 4 + 0.2), 0.27, 0], PAL.cream, { amt: 0.4 });
          const piv = new THREE.Group(); piv.position.set(x + sx * (w / 2 + 0.3), h + 0.07, z); const m = b.mesh(); m.position.x = -sx * (w / 2 + 0.3); piv.add(m); G.add(piv);
          return { piv, sx };
        });
        upd[1].push((t) => roofs.forEach((r) => { const u = K.seg(t, 17.2, 18.4, K.ease.inOut); r.piv.rotation.z = r.sx * -u * 2.5; }));
        // gente: embaixador (chega de carro), presidente (espera na porta)
        const car = carGeo(); car.scale.setScalar(1.6); G.add(car);
        const carX = K.track([[9.0, -22], [11.75, -0.6, 'out']]);
        const amb = new THREE.Mesh(personGeo('#1f2933', '#1f2933', 401, false), MAT), pres = new THREE.Mesh(personGeo('#55606b', '#3d454e', 402, false), MAT);
        amb.castShadow = pres.castShadow = true; G.add(amb, pres);
        const sAmb = flag('', 'EMBAIXADOR DOS EUA', { height: 1.45, side: 1, BH: 0.42 }); G.add(sAmb.group);
        const sPres = flag('', 'PRESIDENTE DO BRASIL', { height: 1.3, side: -1, BH: 0.42 }); sPres.group.position.set(-0.75, 0.2, 2.15); G.add(sPres.group);
        upd[1].push((t) => {
          const cx = carX(t), moving = t < 11.7;
          car.position.set(cx, 0.03 + (moving ? 0.004 * Math.sin(t * 30) : 0), 4.25); car.rotation.set(0, 0, 0);
          sAmb.group.position.set(Math.min(cx, -0.2) + 0.35, 0, 5.1); sAmb.pop(t, 10.2, 12.7);
          // embaixador sai do carro e anda até a porta; os dois entram
          const wk = K.seg(t, 12.05, 13.25), inn = K.seg(t, 13.25, 13.7);
          amb.visible = t > 11.95 && t < 13.7; amb.position.set(0.35 - 0.2 * wk, 0.03 + 0.17 * K.smooth(0.55, 0.95, wk) + 0.012 * Math.abs(Math.sin(t * 11)) * (wk > 0 && wk < 1 ? 1 : 0), K.lerp(3.95, 2.05, wk) - 0.6 * inn); amb.rotation.y = Math.PI / 2;
          pres.visible = t < 13.7; pres.position.set(-0.25, 0.2, 2.0 - 0.6 * inn); pres.rotation.y = -Math.PI / 2 + 0.6 * K.smooth(11.9, 12.4, t);
          sPres.pop(t, 11.3, 13.4);
        });
        // na mesa: os dois sentados
        const ambS = new THREE.Mesh(personGeo('#1f2933', '#1f2933', 403, false), MAT), presS = new THREE.Mesh(personGeo('#55606b', '#3d454e', 404, false), MAT);
        ambS.castShadow = presS.castShadow = true; ambS.position.set(TABLE.x + 0.98, 0.26, TABLE.z); ambS.rotation.y = Math.PI; presS.position.set(TABLE.x - 0.98, 0.26, TABLE.z); G.add(ambS, presS);
        upd[1].push((t) => { ambS.visible = presS.visible = t > 13.7; ambS.rotation.z = 0.05 * Math.sin(t * 1.3); presS.rotation.z = 0.06 * Math.sin(t * 1.1 + 1); });
        // mastro e bandeira do Brasil
        const fBR = clothFlag(drawBrazil, 0.95, 0.66, 3.6, 'br'); fBR.group.position.set(4, 0.18, 3.0); G.add(fBR.group);
        upd[1].push((t) => fBR.hoist(t, 10.6, 13.0));
        // tropa em formação: marcha e para ao lado do mastro
        const SOLD = new THREE.InstancedMesh(personGeo(PAL.khaki, PAL.khakiDark, 410, true), MAT, 20); SOLD.castShadow = true; SOLD.frustumCulled = false; G.add(SOLD);
        const marchX = (t) => 6.6 + 7.4 * (1 - K.seg(t, 13.3, 15.9, (u) => 1 - (1 - u) * (1 - u) * 0.6 - (1 - u) * 0.4 * (1 - u)));
        upd[1].push((t) => {
          const mx = marchX(t), moving = t > 13.3 && t < 15.9, stomp = Math.exp(-Math.max(0, t - 16.0) * 12) * (t > 16.0 ? 1 : 0);
          for (let i = 0; i < 20; i++) {
            const c = i % 4, r = Math.floor(i / 4), step = moving ? Math.abs(Math.sin((t - 13.3) * Math.PI * 2 + (r % 2) * 0.3)) : 0;
            K.place(SOLD, i, [mx + r * 0.36, 0.03 + 0.02 * step - 0.015 * stomp, 2.45 + c * 0.32], [0, Math.PI, moving ? 0.06 * Math.sin((t - 13.3) * Math.PI * 2) : 0], 1);
          }
          SOLD.instanceMatrix.needsUpdate = true;
        });
        // cédulas, placa do valor, folha datilografada, tarja, pasta
        const notes = new THREE.InstancedMesh((() => { const b = B(420); b.box(0.16, 1, 0.08, [0, 0.5, 0], '#7aa05e', { amt: 0.4, shade: 0.3 }); b.box(0.165, 0.12, 0.03, [0, 0.5, 0], PAL.paper, { amt: 0.2 }); return b.geo(); })(), MAT, 8);
        notes.castShadow = true; notes.frustumCulled = false; G.add(notes);
        const sVal = flag('US$ 150', 'MILHÕES', { height: 0.42, side: 1, BH: 0.13 }); sVal.group.position.set(TABLE.x - 0.55, TABLE.y + 0.02, TABLE.z + 0.28); G.add(sVal.group);
        upd[1].push((t) => {
          const away = K.seg(t, 22.5, 22.95, K.ease.in);
          for (let i = 0; i < 8; i++) {
            const g = K.seg(t, 19.4 + i * 0.2, 19.75 + i * 0.2, K.ease.outBack), hgt = 0.06 + 0.06 * K.hash(i, 9);
            K.place(notes, i, [TABLE.x - 0.33 + (i % 4) * 0.2 + away * 0.9, TABLE.y + 0.02, TABLE.z - 0.1 + Math.floor(i / 4) * 0.16], [0, 0.1 * K.hash(i, 3), 0], [1, Math.max(0.001, hgt * g * (1 - away)), 1]);
          }
          notes.instanceMatrix.needsUpdate = true;
          sVal.pop(t, 20.3, 22.6);
        });
        const LINES = 8, typed = (t) => K.clamp((t - 23.7) / (26.9 - 23.7)) * LINES, rT = K.rng(430);
        const WORDS = Array.from({ length: LINES }, (_, l) => { const a = []; let x = 0; const end = l === LINES - 1 ? 0.62 : 0.86 + rT() * 0.1; while (x < end) { const w = 0.04 + rT() * 0.12; a.push([x, Math.min(w, end - x)]); x += w + 0.025; } return a; });
        let lastKey = '';
        const sheetTex = K.canvasTex(520, 700, null);
        const drawSheet = (t) => {
          const ty = typed(t), bar = K.seg(t, 27.0, 27.4, K.ease.out), key = Math.floor(ty * 40) + ':' + Math.round(bar * 20);
          if (key === lastKey) return; lastKey = key;
          sheetTex.redraw((ctx, W, H) => {
            ctx.fillStyle = '#fbf6ea'; ctx.fillRect(0, 0, W, H);
            ctx.fillStyle = PAL.ink; ctx.font = '400 54px "Anton"'; ctx.letterSpacing = '6px'; ctx.fillText('TELEGRAMA', 56, 104);
            ctx.fillStyle = PAL.accent; ctx.fillRect(56, 124, 140, 8);
            for (let l = 0; l < LINES; l++) {
              const p = K.clamp(ty - l), y = 190 + l * 58;
              ctx.fillStyle = '#4a4d52';
              for (const [x, w] of WORDS[l]) { const vis = K.clamp((p - x) / Math.max(w, 1e-3)); if (vis > 0) ctx.fillRect(56 + x * 408, y, w * 408 * vis, 16); }
            }
            if (bar > 0) { ctx.fillStyle = '#121418'; ctx.fillRect(48, 190 + (LINES - 1) * 58 - 12, 424 * bar, 40); }
          });
        };
        const sheet = new THREE.Mesh(new THREE.PlaneGeometry(0.36, 0.485), new THREE.MeshStandardMaterial({ map: sheetTex, roughness: 0.9, emissive: '#ffffff', emissiveMap: sheetTex, emissiveIntensity: 0.12 }));
        sheet.rotation.x = -Math.PI / 2; sheet.receiveShadow = true; G.add(sheet);
        const fold = B(440); fold.box(0.42, 0.006, 0.54, [0, 0, 0], '#d9b26f', { amt: 0.3, shade: 0.05 }); const folderBot = fold.mesh(); G.add(folderBot);
        const fc = B(441); fc.box(0.42, 0.006, 0.54, [0.21, 0, 0], '#e2bd7a', { amt: 0.3, shade: 0.05 }); fc.box(0.1, 0.007, 0.03, [0.38, 0.004, -0.27], '#d9b26f'); const cover = new THREE.Group(); cover.add(fc.mesh()); G.add(cover);
        upd[1].push((t) => {
          const SX = TABLE.x + 0.12, SZ = TABLE.z, slide = K.seg(t, 22.9, 23.55, K.ease.out);
          const on = t > 22.8;
          folderBot.visible = on; folderBot.position.set(SX + 0.9 * (1 - slide), TABLE.y + 0.022, SZ);
          sheet.visible = on; sheet.position.set(SX + 0.9 * (1 - slide), TABLE.y + 0.028, SZ); drawSheet(t);
          cover.visible = on; cover.position.set(SX - 0.21 + 0.9 * (1 - slide), TABLE.y + 0.03, SZ); cover.rotation.z = Math.PI * (1 - K.seg(t, 29.0, 29.55, K.ease.in)) * 0.999;
        });
        // cidade, palmeiras, árvores, morros até o horizonte
        {
          const c = B(90), r = K.rng(91);
          for (let i = 0; i < 70; i++) {
            const side = r() < 0.5 ? -1 : 1, x = (r() - 0.5) * 90, z = side < 0 ? -26 - r() * 30 : 10 + r() * 22;
            if (Math.abs(x) < 8 && z > 0 && z < 14) continue;
            const w = 1.6 + r() * 3, d = 1.4 + r() * 2.5, h = 0.8 + r() * (r() < 0.2 ? 4 : 1.6), col = [PAL.cream, PAL.sand, PAL.coral, '#e9e3d6', PAL.teal][Math.floor(r() * 5)];
            c.box(w, h, d, [x, h / 2, z], col, { amt: 0.8, shade: 0.06 }); c.box(w + 0.1, 0.06, d + 0.1, [x, h + 0.03, z], PAL.creamDark, { amt: 0.5 });
            for (let k = 0; k < Math.floor(w / 0.5); k++) for (let fl = 0; fl < Math.max(1, Math.floor(h / 0.6)); fl++) c.box(0.22, 0.22, 0.03, [x - w / 2 + 0.35 + k * 0.5, 0.4 + fl * 0.55, z + d / 2 + 0.02], PAL.slate, { amt: 0.4 });
          }
          // dois blocos altos ao fundo (a cidade cresce até o horizonte)
          for (const [x, z] of [[-9, -24], [-6, -24]]) c.box(1.6, 7, 1.2, [x, 3.5, z], '#ece7dc', { amt: 0.4 });
          G.add(c.mesh());
          const spots = [];
          for (let i = 0; i < 36; i++) { const x = -42 + i * 2.4; if (Math.abs(x) < 6.5) continue; spots.push({ x, z: 3.25, y: 0.02, s: 1.25 + 0.2 * K.hash(i, 1), k: 0, rot: i }); spots.push({ x: x + 1.2, z: 5.75, y: 0.02, s: 1.2 + 0.2 * K.hash(i, 2), k: 0, rot: i * 2 }); }
          for (let i = 0; i < 260; i++) {
            const x = (r() - 0.5) * 150, z = -75 + r() * 100;
            if ((Math.abs(x - PALACE.x) < 7.5 && z > -6 && z < 6.5) || (Math.abs(z - 4.5) < 1.6) || (Math.abs(x) < 14 && z > -20 && z < -10) || (x > 4 && x < 15 && z > 1.6 && z < 4.2) || (z > 5.8 && z < 16 && Math.abs(x) < 18)) continue;
            spots.push({ x, z, y: gh(x, z), s: 1.0 + r() * 1.2, k: r() < 0.5 ? 1 : 2, rot: r() * 6.28 });
          }
          forest(G, spots, [palmGeo(92), treeGeo(93, PAL.leaf), treeGeo(94, PAL.forest)]);
          hills(G, [[-60, -70, 9, 18], [-20, -85, 12, 22], [25, -80, 10, 20], [60, -62, 9, 17], [-85, -30, 7, 15], [85, -25, 8, 16], [0, -105, 14, 28], [-40, 50, 6, 14], [45, 55, 7, 15]], 95);
          // pedestres na calçada
          const ped = new THREE.InstancedMesh(personGeo(PAL.coral, PAL.ink, 96, false), MAT, 10); ped.castShadow = true; ped.frustumCulled = false; G.add(ped);
          const ped2 = new THREE.InstancedMesh(personGeo(PAL.cream, PAL.slate, 97, false), MAT, 10); ped2.castShadow = true; ped2.frustumCulled = false; G.add(ped2);
          upd[1].push((t) => { [ped, ped2].forEach((im, j) => { for (let i = 0; i < 10; i++) { const v = (0.45 + 0.1 * K.hash(i, j)) * (j ? -1 : 1), x = -30 + (((i * 6.1 + j * 3 + v * t) % 60) + 60) % 60; K.place(im, i, [x, 0.07 + 0.01 * Math.abs(Math.sin(t * 9 + i)), j ? 5.4 : 3.6], [0, j ? Math.PI : 0, 0], 1); } im.instanceMatrix.needsUpdate = true; }); });
        }
        const bB = birds(16, [0, 0, -4], 12, 6.5, 98); G.add(bB.im); upd[1].push(bB.update);
      }

      // ============================================================ TK · GOLFO DE TONKIN, 1964 (noite -> amanhecer na praia)
      const DX = (t) => -4 + 0.35 * (t - TS[1]);
      {
        const G = GR[2];
        const dg = new THREE.Group(), dm = new THREE.Mesh(destroyerGeo(), MAT); dm.castShadow = true; dm.receiveShadow = true; dg.add(dm); dg.rotation.y = Math.PI; G.add(dg);
        const dwrap = new THREE.Group(); dwrap.add(dg); G.add(dwrap);
        // luzes do navio (brilham)
        { const b = B(310); for (let k = 0; k < 6; k++) b.box(0.06, 0.05, 0.02, [-1.15 + k * 0.12, 0.6, 0.285], '#ffd27a', { amt: 0.2, shade: 0 }); for (let k = 0; k < 4; k++) b.box(0.06, 0.04, 0.02, [-1.05 + k * 0.15, 0.98, 0.235], '#ffd27a', { amt: 0.2, shade: 0 }); const m = new THREE.Mesh(b.geo(), glowMat('#ffffff', 2.2)); dg.add(m); }
        const navR = new THREE.Mesh(new THREE.IcosahedronGeometry(0.04, 0), glowMat('#ff3b30', 4)); navR.position.set(-0.8, 1.2, 0.27); dg.add(navR);
        const navG = new THREE.Mesh(new THREE.IcosahedronGeometry(0.04, 0), glowMat('#3bff6a', 4)); navG.position.set(-0.8, 1.2, -0.27); dg.add(navG);
        const mastL = new THREE.Mesh(new THREE.IcosahedronGeometry(0.045, 0), glowMat('#fff2d0', 4)); mastL.position.set(-0.55, 2.32, 0); dg.add(mastL);
        const wk = wakeMesh(16, 0.4, 2.0); G.add(wk);
        // holofote com feixe visível
        const spot = new THREE.SpotLight('#fff1c8', 0, 0, 0.13, 0.5, 1.2); spot.castShadow = false; G.add(spot, spot.target);
        const beamG = new THREE.ConeGeometry(0.9, 14, 16, 1, true); beamG.translate(0, -7, 0); beamG.rotateX(-Math.PI / 2);
        const beam = new THREE.Mesh(beamG, new THREE.MeshBasicMaterial({ color: new THREE.Color('#fff3d6').multiplyScalar(0.35), transparent: true, opacity: 0.5, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false })); G.add(beam);
        const lamp = new THREE.Mesh(new THREE.IcosahedronGeometry(0.07, 0), glowMat('#fff6e0', 6)); G.add(lamp);
        // canhões: clarão, luz, fumaça; colunas d'água onde caem
        const SHOTS = [37.0, 37.6, 38.3, 38.9];
        const gunL = new THREE.PointLight('#ffb060', 0, 0, 1.8); G.add(gunL);
        const flash = new THREE.Mesh(puffGeo, glowMat('#ffe0a0', 5)); G.add(flash);
        const muzzle = (t) => [DX(t) + 2.2, 0.75, 0.45];
        const gs = smoke(120, SMOKE_LIGHT, SHOTS.map((t0, i) => ({ p: (tb) => muzzle(tb), t0, t1: t0 + 0.25, every: 0.03, life: 1.8, size: 0.16, grow: 1.8, rise: 0.4, drift: [0.6, 0.9], spread: 0.15, seed: 320 + i })));
        G.add(gs.im); upd[2].push(gs.update);
        const splash = SHOTS.map((t0, i) => { const m = new THREE.Mesh(facet(new THREE.ConeGeometry(0.35, 1, 7, 2, true), (c, n, k) => tone('#eef6f4', k, 0.6)), MAT); m.position.set(-3 + i * 3.2, 0, 13 + (i % 2) * 4); G.add(m); return { m, t0: t0 + 0.7 }; });
        upd[2].push((t) => {
          let age = 9; SHOTS.forEach((s) => { const a = t - s; if (a >= 0 && a < age) age = a; });
          const k = age < 0.5 ? Math.exp(-age * 14) : 0, mz = muzzle(t);
          gunL.position.set(mz[0], mz[1] + 0.4, mz[2] + 0.6); gunL.intensity = 140 * k;
          flash.visible = age < 0.12; flash.position.set(mz[0], mz[1], mz[2] + 0.25 + age * 2); flash.scale.set(0.25 + age * 3, 0.18 + age * 2, 0.3 + age * 4);
          splash.forEach((s) => { const a = t - s.t0, u = K.clamp(a / 1.2); s.m.visible = a > 0 && a < 1.2; s.m.scale.set(1 + u * 0.8, Math.max(0.001, Math.sin(u * Math.PI) * 2.2), 1 + u * 0.8); s.m.position.y = 0.5 * Math.sin(u * Math.PI) * 2.2 - 0.1; });
        });
        // sinalizadores (luz que desce devagar)
        const FL = [[36.8, [6, 9, 7]], [37.4, [-3, 10.5, 9]]].map(([t0, p]) => { const l = new THREE.PointLight('#ffe7b0', 0, 0, 1.5), m = new THREE.Mesh(new THREE.IcosahedronGeometry(0.12, 0), glowMat('#fff2cf', 7)); G.add(l, m); return { t0, p, l, m }; });
        upd[2].push((t) => FL.forEach((f) => { const a = t - f.t0, on = a > 0 && t < 40.8; const k = on ? Math.min(1, a * 4) * (1 - K.smooth(40.0, 40.8, t)) : 0; const y = f.p[1] - 0.55 * Math.max(0, a); f.l.position.set(f.p[0], y, f.p[2]); f.l.intensity = 30 * k * (0.9 + 0.1 * Math.sin(t * 23)); f.m.position.set(f.p[0], y, f.p[2]); f.m.visible = on; }));
        // rastros de torpedo: correm para o navio e somem antes de chegar
        const TORP = [[-7, 16, -2.6], [0.5, 17, -1.2], [6, 15.5, 0.4]].map(([xs, zs, xe], i) => {
          const g = new THREE.PlaneGeometry(1, 0.13, 8, 1); g.rotateX(-Math.PI / 2); g.translate(-0.5, 0, 0);
          const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: new THREE.Color('#bff7ff').multiplyScalar(2.2), transparent: true, opacity: 1, depthWrite: false, blending: THREE.AdditiveBlending }));
          G.add(m); return { xs, zs, xe, ze: 2.1, m };
        });
        upd[2].push((t) => TORP.forEach((tp, i) => {
          const u = K.seg(t, 36.7 + i * 0.15, 39.6), fade = 1 - K.seg(t, 39.6, 40.3);
          tp.m.visible = t > 36.7 + i * 0.15 && fade > 0.01;
          const x = K.lerp(tp.xs, tp.xe, u), z = K.lerp(tp.zs, tp.ze, u), ang = Math.atan2(-(tp.ze - tp.zs), tp.xe - tp.xs);
          tp.m.position.set(x, wave(x, z, t) + 0.05, z); tp.m.rotation.y = ang; tp.m.scale.set(Math.min(4.5, u * 14 + 0.5) * fade, 1, 1 + (1 - fade) * 3); tp.m.material.opacity = fade * (0.7 + 0.3 * Math.sin(t * 17 + i));
        }));
        upd[2].push((t) => {
          const x = DX(t), y = wave(x, 0, t) * 0.7, pitch = (wave(x + 1.8, 0, t) - wave(x - 1.8, 0, t)) * 0.15;
          dwrap.position.set(x, y, 0); dwrap.rotation.set((wave(x, 0.4, t) - wave(x, -0.4, t)) * 0.25, 0, pitch);
          wk.position.set(x - 3.2, 0, 0); wk.rotation.y = Math.PI; wk.scale.x = -1;
          const night = 1 - K.smooth(40.4, 42.0, t), yaw = 0.15 + 0.75 * Math.sin((t - 33) * 0.55);
          const L = [x + 0.55, y + 1.25, 0.15], dir = [Math.sin(yaw) * 0.7, -0.09, Math.cos(yaw)];
          spot.position.set(L[0], L[1], L[2]); spot.target.position.set(L[0] + dir[0] * 20, L[1] + dir[1] * 20, L[2] + dir[2] * 20); spot.intensity = 1600 * night;
          lamp.position.set(L[0], L[1], L[2]); lamp.visible = night > 0.05;
          beam.position.set(L[0], L[1], L[2]); beam.lookAt(L[0] + dir[0], L[1] + dir[1], L[2] + dir[2]); beam.rotateY(Math.PI); beam.visible = night > 0.02; beam.material.opacity = 0.28 * night;
        });
        // carste (ilhas de pedra) até o horizonte
        { const r = K.rng(340), b = []; for (let i = 0; i < 46; i++) { const a = r() * 6.28, d = 16 + r() * 95, x = Math.cos(a) * d, z = Math.sin(a) * d; if (z < -18 && Math.abs(x) < 70) continue; if (Math.abs(z) < 5 && x > -12 && x < 12) continue; b.push([x, z, 2 + r() * 7, 1.2 + r() * 2.6, i]); }
          const meshes = b.map(([x, z, h, rr, i]) => { const m = new THREE.Mesh(karstGeo(341 + i, h, rr), MAT); m.position.set(x, 0, z); m.castShadow = true; m.receiveShadow = true; return m; }); meshes.forEach((m) => G.add(m)); }
        { const b = B(350); b.ico(0.9, 1, [5.2, -0.35, 4.6], '#8b8d83', { scale: [1.4, 0.7, 1.1], jit: 0.12 }); b.ico(0.5, 1, [5.0, 0.1, 4.4], PAL.forest, { scale: [1.3, 0.5, 1], jit: 0.08 }); G.add(b.mesh()); }
        const sTK = flag('1964', 'GOLFO DE TONKIN ·', { height: 1.7, side: -1, BH: 0.55, numAfter: true }); sTK.group.position.set(5.3, 0.2, 4.7); G.add(sTK.group);
        upd[2].push((t) => sTK.pop(t, 34.3, 40.4));
        // praia do desembarque (aparece com o amanhecer)
        const zc = (x) => -22 + 2 * Math.sin(x * 0.1) + 0.8 * Math.sin(x * 0.37);
        const bh = (x, z) => { const d = zc(x) - z; return d < 0 ? -0.8 + 0.8 * K.smooth(-3, 0, d) : 0.22 * K.smooth(0, 2.5, d) + K.smooth(7, 40, d) * (1.5 + 7 * (0.5 + 0.5 * N.fbm(x * 0.05, z * 0.05, 3, 5))); };
        G.add(terrain(260, 140, 130, 70, 0, -90, bh, (c, n, i) => { const d = zc(c.x) - c.z; return tone(d < 4.5 ? PAL.sand : K.hash(Math.floor(c.x * 0.3), Math.floor(c.z * 0.3)) > 0.4 ? PAL.jungle : PAL.forest, i * 1.9, 1.3); }, 360));
        { const r = K.rng(361), spots = []; for (let i = 0; i < 520; i++) { const x = -110 + r() * 220, d = 4.5 + r() * 60, z = zc(x) - d; if (Math.abs(x + 1) < 9 && d < 12) continue; spots.push({ x, z, y: bh(x, z) - 0.05, s: 1.4 + r() * 1.5, k: d < 9 ? 2 : r() < 0.5 ? 0 : 1, rot: r() * 6.28 }); } forest(G, spots, [treeGeo(362, PAL.forest), treeGeo(363, PAL.jungle), palmGeo(364)], SWAY, false); }
        const LSTX = [-7.5, -1.5, 4.5];
        LSTX.forEach((x, i) => { const m = new THREE.Mesh(lstGeo(370 + i), MAT); m.castShadow = true; m.position.set(x, -0.05, zc(x) + 1.7); m.rotation.y = 0.05 * (i - 1); G.add(m); const rb = B(375 + i); rb.box(0.7, 0.04, 0.9, [0, 0, -0.42], '#6d7568'); const rm = rb.mesh(); rm.position.set(x, 0.1, zc(x) + 0.2); rm.rotation.x = -0.18; G.add(rm); });
        { const b = B(380); for (let i = 0; i < 9; i++) { const x = -12 + i * 3 + K.hash(i, 1) * 1.4, z = zc(x) - 5 - K.hash(i, 2) * 4; b.cone(0.55, 0.5, 4, [x, bh(x, z) + 0.22, z], PAL.olive, { rot: [0, Math.PI / 4, 0], scale: [1.4, 1, 1] }); } G.add(b.mesh()); }
        const COLS = new THREE.InstancedMesh(personGeo(PAL.olive, PAL.oliveDark, 390, true), MAT, 150); COLS.castShadow = true; COLS.frustumCulled = false; G.add(COLS);
        upd[2].push((t) => {
          let n = 0;
          LSTX.forEach((x0, c) => { for (let j = 0; j < 50; j++) { const L = 14, s = ((j * 0.3 + 0.55 * (t - 40)) % L + L) % L, x = x0 + 0.15 * Math.sin(s * 0.4 + c) + (j % 2) * 0.18, z = zc(x0) + 0.4 - s; const y = Math.max(0, bh(x, z)); K.place(COLS, n++, [x, y + 0.012 * Math.abs(Math.sin(t * 9 + j)), z], [0, Math.PI / 2, 0], 1); } });
          COLS.count = t > 40 ? n : 0; COLS.instanceMatrix.needsUpdate = true;
        });
        const sMeio = flag('543', 'MIL SOLDADOS', { height: 2.4, side: 1, BH: 0.85 }); sMeio.group.position.set(-0.2, 0.2, zc(-0.2) - 1.4); G.add(sMeio.group);
        upd[2].push((t) => sMeio.pop(t, 42.0, 45.5));
        const planes = [[41.2, 6], [41.9, -4]].map(([t0, x], i) => { const m = new THREE.Mesh(planeGeo(395 + i), MAT); m.castShadow = true; G.add(m); return { t0, x, m }; });
        upd[2].push((t) => planes.forEach((p) => { const u = t - p.t0; p.m.visible = u > 0 && u < 6; p.m.position.set(p.x - 0.5 * u, 9 - 0.8 * u, 8 - 8.5 * u); p.m.rotation.set(0, -Math.PI / 2, -0.06); }));
        const hus = [0, 1].map((i) => { const hp = hueyParts(397 + i * 2), g = new THREE.Group(), rr = new THREE.Group(); g.add(hp.body); rr.position.y = 0.73; rr.add(hp.rotor); g.add(rr); g.scale.setScalar(1.3); G.add(g); return { g, rr, i }; });
        upd[2].push((t) => hus.forEach((h) => { const u = t - 40.8 - h.i * 0.7; h.g.visible = u > 0; h.g.position.set(-14 + 4.2 * u + h.i * 3, 3.4 + h.i * 1.2 + 0.08 * Math.sin(t * 2), zc(0) - 2 - h.i * 3); h.g.rotation.set(0, Math.PI, 0.12); h.rr.rotation.y = t * 40; }));
        const bT = birds(10, [0, 0, -24], 8, 5, 399); G.add(bT.im); upd[2].push((t) => { bT.im.visible = t > 41; bT.update(t); });
      }

      // ============================================================ HN · HANÓI, 2 DE SETEMBRO DE 1945
      {
        const G = GR[3];
        const sq = (x, z) => Math.abs(x) < 17.5 && z > -11 && z < 15.5;
        const hero = (x, z) => Math.max(Math.abs(x) - 55, Math.abs(z + 5) - 52, 0);
        const gh = (x, z) => { const d = hero(x, z); return d <= 0 ? 0 : smooth(0, 20, d) * (1.5 + 6 * (0.5 + 0.5 * N.fbm(x * 0.05, z * 0.05, 3, 8))); };
        G.add(terrain(240, 240, 110, 110, 0, -10, gh, (c, n, i) => tone(hero(c.x, c.z) > 2 ? (K.hash(Math.floor(c.x * 0.2), Math.floor(c.z * 0.2)) > 0.5 ? PAL.meadow : PAL.hill) : '#b9b08f', i * 1.3, 1.1), 701));
        // praça: gramados quadriculados e caminhos de pedra
        {
          const b = B(702);
          b.box(36, 0.05, 27, [0, 0.025, 2.2], '#d9ceb4', { amt: 0.4, shade: 0.03 });
          for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) b.box(5.2, 0.03, 5.6, [-15 + i * 6, 0.06, -8 + j * 6.4], j % 2 === i % 2 ? PAL.grass : PAL.meadow, { amt: 0.8, shade: 0.03 });
          for (let i = 0; i < 40; i++) b.box(0.3, 0.012, 0.05, [-30 + i * 1.5, 0.03, 16.6], PAL.roadLine, { amt: 0.2 });
          b.box(70, 0.04, 1.6, [0, 0.02, 16.6], PAL.road, { amt: 0.4, shade: 0.03 }); b.box(1.6, 0.04, 70, [19.2, 0.02, 0], PAL.road, { amt: 0.4, shade: 0.03 }); b.box(1.6, 0.04, 70, [-19.2, 0.02, 0], PAL.road, { amt: 0.4, shade: 0.03 });
          G.add(b.mesh({ cast: false }));
        }
        // palanque
        {
          const b = B(710);
          b.box(4.2, 0.45, 1.7, [0, 0.225, -7.4], '#9b7652', { amt: 0.5 });
          b.box(4.3, 0.36, 0.04, [0, 0.24, -6.53], '#c8352e', { amt: 0.4, seg: 6 });
          for (let i = 0; i < 4; i++) b.box(1.0, 0.11 * (i + 1), 0.22, [0, 0.055 * (i + 1), -6.0 + 0.0 - i * 0.0 + (3 - i) * 0.0 - (i * 0.22) + 0.6], '#8b6846', { amt: 0.4 });
          b.box(3.8, 1.5, 0.08, [0, 1.2, -8.15], PAL.cream, { amt: 0.3 }); b.box(3.9, 0.14, 0.1, [0, 1.98, -8.15], '#c8352e', { amt: 0.3 }); b.box(3.9, 0.1, 0.1, [0, 0.48, -8.12], '#c8352e', { amt: 0.3 });
          b.cyl(0.012, 0.015, 0.34, 4, [0, 0.62, -6.85], PAL.iron); b.ico(0.025, 0, [0, 0.8, -6.85], PAL.iron);
          G.add(b.mesh());
        }
        const ho = new THREE.Mesh(personGeo('#b8a67a', '#a59468', 720, false), MAT); ho.castShadow = true; ho.scale.setScalar(1.08); ho.position.set(0, 0.45, -7.12); G.add(ho);
        const offi = new THREE.InstancedMesh(personGeo('#d9cfb6', '#8d8266', 721, false), MAT, 5); offi.castShadow = true; G.add(offi);
        [[-1.1, -7.7], [-0.6, -7.85], [0.7, -7.8], [1.2, -7.7], [1.7, -7.75]].forEach(([x, z], i) => K.place(offi, i, [x, 0.45, z], [0, 0, 0], 1)); offi.instanceMatrix.needsUpdate = true;
        upd[3].push((t) => { ho.rotation.set(0, 0.25 * Math.sin(t * 0.7), 0.04 * Math.sin(t * 1.9)); });
        // multidão
        {
          const kinds = [crowdGeo('#f3efe6', PAL.ink, true, 730), crowdGeo('#f1ede2', '#3b3f44', false, 731), crowdGeo(PAL.khaki, PAL.khakiDark, false, 732), crowdGeo('#c9dbe6', '#2e3238', true, 733), crowdGeo('#ece0c5', PAL.ink, true, 734)];
          const spots = kinds.map(() => []), r = K.rng(735);
          for (let x = -18.5; x <= 18.5; x += 0.4) for (let z = -5.6; z <= 15.6; z += 0.42) {
            if (Math.abs(x) < 0.7 && z < 0) continue;
            const edge = Math.max(Math.abs(x) - 15.5, z - 13.5, 0); if (r() < edge * 0.3) continue;
            spots[Math.floor(r() * kinds.length)].push([x + (r() - 0.5) * 0.25, z + (r() - 0.5) * 0.25, r() * 6.28]);
          }
          kinds.forEach((geo, k) => { const im = new THREE.InstancedMesh(geo, CROWDM, spots[k].length); spots[k].forEach(([x, z, a], i) => K.place(im, i, [x, 0.05, z], [0, Math.PI + Math.sin(a) * 0.35, 0], 0.95 + 0.1 * K.hash(i, k))); im.castShadow = true; im.receiveShadow = true; im.frustumCulled = false; im.instanceMatrix.needsUpdate = true; G.add(im); });
        }
        // bandeiras vermelhas com estrela amarela
        const FL = [[-2.6, -7.4, 3.0], [2.6, -7.4, 3.0], [-17.8, -6, 3.4], [17.8, -6, 3.4], [-17.8, 6, 3.4], [17.8, 6, 3.4], [-8, 15.9, 3.4], [8, 15.9, 3.4], [-17.8, 14, 3.2], [17.8, 14, 3.2]].map(([x, z, h], i) => { const f = clothFlag(drawVietMinh, 1.05, 0.7, h, 'vm' + i); f.group.position.set(x, 0, z); G.add(f.group); return { f, t0: 47.4 + (i % 5) * 0.22 + (i > 4 ? 0.15 : 0) }; });
        upd[3].push((t) => FL.forEach((F) => F.f.hoist(t, F.t0, F.t0 + 1.5)));
        // casas coloniais com telhado de quatro águas, até o horizonte
        {
          const b = B(740), r = K.rng(741);
          for (let gx = -62; gx <= 62; gx += 4.3) for (let gz = -66; gz <= 46; gz += 4.3) {
            const x = gx + (r() - 0.5) * 0.8, z = gz + (r() - 0.5) * 0.8;
            if (sq(x, z) || Math.abs(x - 19.2) < 2.8 || Math.abs(x + 19.2) < 2.8 || Math.abs(z - 16.6) < 2.8) continue;
            if (r() < 0.12) continue;
            const w = 2.4 + r() * 1.2, d = 2.4 + r() * 1.0, h = 0.9 + r() * 1.0, y0 = gh(x, z), col = [PAL.ochre, '#e9cf8f', PAL.cream, '#e7b97a', '#d8c39a'][Math.floor(r() * 5)];
            b.box(w, h, d, [x, y0 + h / 2, z], col, { amt: 0.7, shade: 0.06 });
            const rg = new THREE.ConeGeometry(1, 0.75 + r() * 0.3, 4, 1); rg.rotateY(Math.PI / 4);
            b.raw(rg, [x, y0 + h + 0.4, z], PAL.terracotta, { scale: [w / 1.38, 1, d / 1.38], amt: 0.9 });
            for (let k = 0; k < 3; k++) b.box(0.22, 0.32, 0.04, [x - w / 3 + k * w / 3, y0 + h * 0.55, z + d / 2 + 0.02], PAL.shutter, { amt: 0.5 });
          }
          G.add(b.mesh());
          const trees = [];
          for (let i = 0; i < 70; i++) { trees.push({ x: -18.6 + (i % 2) * 37.2, z: -12 + Math.floor(i / 2) * 0.82 * 1.0 + 0.2, y: 0, s: 1.3 + 0.3 * K.hash(i, 3), k: i % 3 === 0 ? 1 : 0, rot: i }); }
          for (let i = 0; i < 40; i++) trees.push({ x: -17 + i * 0.87, z: 17.6, y: 0, s: 1.3 + 0.3 * K.hash(i, 4), k: i % 2, rot: i });
          for (let i = 0; i < 160; i++) { const x = (r() - 0.5) * 130, z = -70 + r() * 115; if (sq(x, z) || Math.abs(z - 16.6) < 1.5) continue; trees.push({ x, z, y: gh(x, z), s: 1.2 + r() * 1.2, k: r() < 0.5 ? 0 : 1, rot: r() * 6 }); }
          forest(G, trees, [treeGeo(742, PAL.forest), treeGeo(743, PAL.leaf)]);
          hills(G, [[-70, -90, 10, 20], [-25, -100, 13, 24], [30, -95, 11, 22], [75, -70, 9, 18], [-95, -20, 8, 16], [95, -10, 8, 17], [0, -120, 15, 30]], 744);
        }
        const sDia = flag('2', 'DE SETEMBRO DE 1945 · HANÓI', { height: 2.3, side: 1, BH: 0.72 }); sDia.group.position.set(2.2, 0.05, 3.5); G.add(sDia.group);
        const sHo = flag('', 'HO CHI MINH', { height: 0.95, side: 1, BH: 0.24 }); sHo.group.position.set(0.55, 0.45, -6.95); G.add(sHo.group);
        const s500 = flag('500', 'MIL PESSOAS', { height: 3.6, side: 1, BH: 1.25 }); s500.group.position.set(-5.4, 0.05, 9.0); G.add(s500.group);
        upd[3].push((t) => { sDia.pop(t, 47.0, 51.0); sHo.pop(t, 51.6, 55.4); s500.pop(t, 57.7); });
        const bH = birds(22, [0, 0, -2], 14, 9, 750); G.add(bH.im); upd[3].push(bH.update);
      }

      // ------------------------------------------------------------ câmera: uma viagem só, 59,5 s
      const KEYS = [
        [0.0, [8.0, 1.6, 6.5], [3.3, 1.1, -1.2]], [2.5, [5.5, 2.6, 9.0], [1.0, 1.0, -1.0]], [5.0, [9.0, 6.0, 16.0], [5.0, 0.5, -5.0]], [7.0, [3.0, 8.0, 14.0], [-14.0, 2.0, -10.0]],
        [8.4, [-4.0, 12.0, 9.0], [-30.0, 5.0, -14.0]], [9.45, [-6.0, 27.0, 6.0], [-14.0, 24.0, -4.0]],
        [10.6, [-10.0, 4.0, 12.0], [-6.0, 0.4, 4.5]], [11.6, [-3.0, 3.2, 11.0], [-0.5, 0.5, 3.6]], [12.8, [0.5, 3.6, 10.5], [1.6, 1.4, 2.0]], [14.4, [5.5, 2.8, 10.0], [7.5, 0.5, 3.0]],
        [16.4, [7.5, 3.6, 11.0], [6.5, 0.8, 2.5]], [17.6, [4.0, 7.0, 9.5], [0.0, 1.2, -1.5]], [19.5, [1.4, 3.5, 1.8], [0.0, 0.5, -1.5]], [21.5, [1.3, 2.5, 0.6], [0.0, 0.45, -1.5]],
        [23.5, [0.45, 1.75, -0.6], [0.1, 0.43, -1.5]], [27.5, [0.3, 1.45, -0.95], [0.1, 0.43, -1.5]], [29.8, [0.5, 2.0, -0.5], [0.1, 0.45, -1.55]], [31.2, [1.5, 6.0, 3.0], [0.0, 2.0, -3.0]],
        [32.6, [2.0, 27.0, 6.0], [0.0, 24.0, -4.0]],
        [34.0, [7.0, 3.4, 10.5], [-1.0, 0.9, 0.5]], [36.5, [8.0, 3.0, 8.0], [-0.5, 0.8, 1.5]], [38.6, [6.5, 4.2, 9.5], [-1.5, 0.6, 2.0]], [40.6, [4.0, 5.5, 1.0], [-1.0, 0.6, -12.0]],
        [43.0, [2.5, 8.5, -11.0], [-1.5, 0.0, -27.0]], [45.2, [3.0, 14.0, -9.0], [-2.0, 2.0, -26.0]], [46.0, [6.0, 28.0, 4.0], [4.0, 24.0, -6.0]],
        [47.0, [13.0, 16.0, 21.0], [5.0, 4.0, 4.0]], [48.2, [12.0, 7.0, 18.0], [2.0, 1.0, 0.0]], [50.4, [6.0, 3.5, 12.0], [0.0, 0.9, -2.0]], [52.5, [1.8, 1.6, 0.5], [0.0, 0.8, -7.0]],
        [54.6, [1.0, 1.35, -3.0], [0.0, 0.85, -7.2]], [56.6, [2.0, 6.0, 6.0], [0.0, 0.5, -3.0]], [58.3, [0.0, 14.0, 20.0], [0.0, 0.0, -2.0]], [59.5, [0.0, 15.5, 22.0], [0.0, 0.0, -2.0]],
      ];
      const cam = {
        pos: K.path(KEYS.map(([t, p]) => [t, p])), aim: K.path(KEYS.map(([t, , a]) => [t, a])),
        fov: K.track([[0, 36], [7, 36], [9, 40], [10.6, 36], [17.6, 34], [21, 30], [29.8, 30], [31.2, 36], [34, 34], [43, 38], [47, 38], [52.5, 32], [55, 30], [58, 38], [59.5, 38]]),
        ap: K.track([[0, 0.04], [5, 0.05], [9, 0.0], [10.6, 0.04], [19.5, 0.025], [23, 0.012], [30, 0.012], [31.2, 0.03], [34, 0.05], [41, 0.06], [46, 0.0], [48, 0.06], [52.5, 0.03], [55, 0.025], [57, 0.07], [59.5, 0.08]]),
      };
      const stOf = (t) => (t < TS[0] ? 0 : t < TS[1] ? 1 : t < TS[2] ? 2 : 3);
      const lightOf = (t) => {
        const s = stOf(t);
        if (s === 0) return [LIGHT.day, LIGHT.day, 0];
        if (s === 1) return [LIGHT.br, LIGHT.br, 0];
        if (s === 2) return [LIGHT.night, LIGHT.dawn, K.smooth(40.4, 43.2, t)];
        return [LIGHT.hanoi, LIGHT.hanoi, 0];
      };
      const _dir = new THREE.Vector3(), _t = new THREE.Vector3();

      return {
        update(t) {
          U.time.value = t;
          const s = stOf(t);
          GR.forEach((g, i) => { g.visible = i === s; });
          SEA.visible = s === 0 || s === 2;
          { const nt = s === 2 ? 1 - K.smooth(40.4, 43.0, t) : 0; SEA.material.envMapIntensity = K.lerp(1, 0.08, nt); SEA.material.color.setScalar(K.lerp(1, 0.38, nt)); CLOUDM.emissiveIntensity = K.lerp(0.35, 0.05, s === 1 ? K.smooth(31.2, 32.6, t) : nt); }
          U.amp.value = s === 2 ? K.lerp(0.75, 1.0, K.smooth(40, 43, t)) : 1;
          U.cheer.value = K.smooth(54.8, 56.2, t);
          upd[s].forEach((f) => f(t));
          clouds.position.set(0.6 * t, 0, 0.2 * t);
          // luz
          const [A, Bq, u] = lightOf(t);
          SKYU.top.value.copy(mixHex(A.top, Bq.top, u)); SKYU.pale.value.copy(mixHex(A.pale, Bq.pale, u)); SKYU.haze.value.copy(mixHex(A.haze, Bq.haze, u)); SKYU.sunC.value.copy(mixHex(A.glow, Bq.glow, u));
          _dir.copy(A.dir).lerp(Bq.dir, u).normalize(); SKYU.sunDir.value.copy(_dir);
          scene.fog.color.copy(SKYU.haze.value); scene.fog.near = K.lerp(A.near, Bq.near, u); scene.fog.far = K.lerp(A.far, Bq.far, u);
          sun.color.copy(mixHex(A.sun, Bq.sun, u)); sun.intensity = K.lerp(A.sunP, Bq.sunP, u);
          skyL.color.copy(mixHex(A.sky, Bq.sky, u)); skyL.intensity = K.lerp(A.skyP, Bq.skyP, u);
          scene.environmentIntensity = K.lerp(A.env, Bq.env, u);
          starMat.opacity = s === 2 ? 1 - K.smooth(40.2, 42.2, t) : 0; stars.visible = starMat.opacity > 0.01;
          // câmera
          const p = cam.pos(t), a = cam.aim(t);
          K.look(camera, p, a, cam.fov(t)); K.focus(camera, a, cam.ap(t));
          _t.set(a[0], Math.max(0, Math.min(a[1], 2)), a[2]);
          sun.target.position.copy(_t); sun.position.copy(_t).addScaledVector(_dir, 70);
          skyL.target.position.copy(_t);
          sky.position.copy(camera.position); stars.position.copy(camera.position);
        },
        overlay(ctx, t, W, H) {
          TS.forEach((ts, i) => {
            const a = 1 - K.smooth(0.12, 0.5, Math.abs(t - ts));
            if (a <= 0) return;
            ctx.fillStyle = i === 1 ? `rgba(160,176,206,${a})` : `rgba(250,244,234,${a})`; ctx.fillRect(0, 0, W, H);
          });
        },
      };
    },

    // ------------------------------------------------------------------ som: ambiente contínuo + cada coisa que se move
    sound(k) {
      const K = globalThis.K, r = K.rng(31), G = 1.0;
      const EV = []; window.__events = EV;
      const ev = (t, kind, note, reason) => EV.push({ t: +t.toFixed(2), kind, reason: reason || `scene:ANC@${t.toFixed(2)}`, note });
      const gg = (o) => Object.assign({}, o, { gain: (o.gain == null ? 0.3 : o.gain) * G });
      const N = (t, o) => k.noise(t, gg(o)), T = (t, o) => k.tone(t, gg(o)), P = (n, t, o = {}) => k.play(n, t, gg(Object.assign({ gain: 0.5 }, o)));
      const bed = (t0, t1, o) => N(t0, Object.assign({ dur: t1 - t0, a: Math.min(1.0, (t1 - t0) / 3), hold: Math.max(0, t1 - t0 - 1.8), bus: 'amb' }, o));
      const sign = (t, f, pan, note, reason) => { P('pop', t, { gain: 0.55, f, pan }); P('swish', t + 0.1, { gain: 0.3, pan }); ev(t, 'label', note, reason); };
      const waves = (t0, t1, every, gain, f = 1200) => { for (let t = t0; t < t1 - 1; t += every * (0.8 + r() * 0.4)) N(t, { dur: 1.6, color: 'pink', filter: 'bandpass', f: [[0, 350], [0.7, f], [1.6, 500]], q: 0.7, a: 0.6, hold: 0.25, gain, pan: r() * 1.2 - 0.6, bus: 'amb' }); };
      const rotor = (t0, t1, env, pan = 0) => { for (let t = t0; t < t1; t += 0.085) { const g = env(t); if (g > 0.002) { T(t, { f: [[0, 72], [0.05, 40]], dur: 0.08, gain: 0.09 * g, a: 0.004, pan }); N(t, { dur: 0.05, color: 'brown', filter: 'lowpass', f: 400, gain: 0.12 * g, pan }); } } };
      const plane = (t0, d, pan, g = 1) => { T(t0, { f: [[0, 132], [d * 0.55, 126], [d * 0.75, 98], [d, 92]], type: 'sawtooth', dur: d, a: d * 0.5, hold: d * 0.1, gain: 0.05 * g, filter: 'lowpass', f2: 1200, pan }); T(t0, { f: [[0, 66], [d * 0.55, 63], [d * 0.75, 49], [d, 46]], type: 'sawtooth', dur: d, a: d * 0.5, hold: d * 0.1, gain: 0.05 * g, filter: 'lowpass', f2: 500, pan }); N(t0, { dur: d, color: 'pink', filter: 'bandpass', f: [[0, 500], [d * 0.55, 1100], [d, 380]], q: 0.7, a: d * 0.55, hold: d * 0.05, gain: 0.22 * g, pan }); };
      const flaps = (t0, t1, gain, pan = 0) => { for (let t = t0; t < t1; t += 0.16 + r() * 0.18) N(t, { dur: 0.08 + r() * 0.07, color: 'white', filter: 'bandpass', f: 700 + r() * 700, q: 0.9, a: 0.004, gain: gain * (0.6 + r() * 0.5), pan: pan + (r() - 0.5) * 0.3 }); };
      const rope = (t0, t1, pan = 0) => { for (let t = t0; t < t1; t += 0.26 + r() * 0.1) { T(t, { f: [[0, 1700 + r() * 400], [0.06, 2300 + r() * 300]], type: 'triangle', dur: 0.08, gain: 0.035, pan }); P('tick', t + 0.02, { gain: 0.14, f: 2600, pan }); } };
      const chirps = (t0, t1, n) => { for (let i = 0; i < n; i++) { const t = t0 + r() * (t1 - t0), f = 2800 + r() * 1800, pan = r() * 1.6 - 0.8; for (let j = 0; j < 2 + Math.floor(r() * 3); j++) T(t + j * 0.09, { f: [[0, f], [0.05, f * 1.3]], dur: 0.07, gain: 0.02, a: 0.005, pan }); } };
      const boom = (t, g, pan, note) => { T(t, { f: [[0, 70], [0.6, 28]], dur: 1.0, gain: 0.3 * g, pan }); N(t, { dur: 1.8, color: 'brown', filter: 'lowpass', f: [[0, 600], [1.6, 120]], a: 0.01, gain: 0.55 * g, verb: 0.35, pan }); N(t, { dur: 0.25, color: 'pink', filter: 'lowpass', f: 2200, gain: 0.15 * g, pan }); ev(t, 'boom', note); };
      const shot = (t, note) => { N(t, { dur: 0.3, color: 'white', filter: 'lowpass', f: [[0, 7000], [0.2, 700]], a: 0.002, gain: 0.32, pan: -0.15 }); N(t, { dur: 1.3, color: 'brown', filter: 'lowpass', f: 260, a: 0.004, gain: 0.5, verb: 0.5, pan: -0.15 }); T(t, { f: [[0, 95], [0.3, 34]], dur: 0.55, gain: 0.25, pan: -0.15 }); N(t + 0.45, { dur: 0.9, color: 'brown', filter: 'lowpass', f: 200, a: 0.05, gain: 0.14, pan: 0.4 }); ev(t, 'shot', note); };
      const steps = (t0, t1, every, g, pan) => { for (let t = t0; t < t1; t += every) { P('thud', t, { gain: 0.16 * g, f: 120, pan }); P('tock', t + 0.004, { gain: 0.09 * g, f: 230, pan }); N(t, { dur: 0.12, color: 'pink', filter: 'bandpass', f: 1600, q: 0.8, gain: 0.07 * g, pan }); } };

      // ---------------- A · Pacífico (0 – 9,45)
      bed(0, 9.8, { color: 'pink', filter: 'lowpass', f: 750, gain: 0.16, rate: 0.9 }); bed(0, 9.8, { color: 'brown', filter: 'lowpass', f: 320, gain: 0.2, rate: 1.13 });
      waves(0.2, 9.6, 1.5, 0.12); ev(0, 'ambient', 'mar aberto e ondas');
      T(0, { f: 44, type: 'sawtooth', dur: 9.6, a: 0.4, hold: 8.6, gain: 0.05, filter: 'lowpass', f2: 240 }); N(0, { dur: 9.6, color: 'brown', filter: 'bandpass', f: 95, q: 1.2, a: 0.4, hold: 8.6, gain: 0.18 }); ev(0.02, 'ambient', 'motor do navio');
      sign(0.05, 620, 0.25, 'placa DEZEMBRO DE 1965', 'word:Dezembro');
      T(0.9, { f: 98, type: 'sawtooth', dur: 1.9, a: 0.08, hold: 1.3, gain: 0.06, filter: 'lowpass', f2: 900, verb: 0.4 }); T(0.9, { f: 147, type: 'sawtooth', dur: 1.9, a: 0.08, hold: 1.3, gain: 0.04, filter: 'lowpass', f2: 900, verb: 0.4 }); ev(0.9, 'horn', 'apito do navio', 'word:1965');
      T(3.6, { f: 82, type: 'sawtooth', dur: 1.4, a: 0.1, hold: 0.9, gain: 0.03, filter: 'lowpass', f2: 600, verb: 0.6, pan: 0.5 }); ev(3.6, 'horn', 'apito de outro navio do comboio');
      N(3.3, { dur: 6.3, color: 'brown', filter: 'lowpass', f: 170, a: 2, hold: 3.5, gain: 0.16, pan: 0.4 }); ev(3.3, 'ambient', 'motores do comboio');
      plane(4.0, 4.6, 0.3); ev(4.0, 'plane', 'aviões passando (doppler)'); plane(4.55, 4.4, -0.1, 0.7);
      rotor(3.0, 9.4, (t) => 0.25 + 0.75 * Math.exp(-((t - 5.6) ** 2) / 3), -0.2); ev(3.0, 'ambient', 'rotor do helicóptero');
      boom(7.2, 0.7, -0.4, 'explosão na costa 1'); boom(7.75, 0.55, -0.55, 'explosão na costa 2'); boom(8.25, 0.6, -0.35, 'explosão na costa 3');
      chirps(0.5, 4, 3);
      // ---------------- subida nas nuvens 1
      P('whoosh', 8.75, { gain: 0.6, dur: 1.4, top: 1800 }); N(8.7, { dur: 1.8, color: 'pink', filter: 'bandpass', f: [[0, 400], [0.8, 1500], [1.8, 500]], q: 0.6, a: 0.8, hold: 0.2, gain: 0.22 }); ev(8.75, 'whoosh', 'vento nas nuvens');
      // ---------------- BR · palácio (9,45 – 32,6)
      bed(9.4, 18.6, { color: 'pink', filter: 'bandpass', f: 1700, q: 0.4, gain: 0.08, rate: 0.9 }); ev(9.5, 'ambient', 'vento nas árvores');
      for (let t = 9.6; t < 17.6; t += 2.2 + r() * 0.8) N(t, { dur: 2.6, color: 'pink', filter: 'bandpass', f: [[0, 700], [1.2, 2100], [2.6, 800]], q: 0.5, a: 1.1, hold: 0.3, gain: 0.08, pan: r() - 0.5, bus: 'amb' });
      bed(9.4, 18.6, { color: 'brown', filter: 'lowpass', f: 240, gain: 0.12, rate: 1.1 }); ev(9.6, 'ambient', 'cidade ao longe');
      chirps(9.8, 18, 9); ev(10.0, 'ambient', 'pássaros');
      T(9.5, { f: [[0, 46], [1.4, 58], [2.3, 40]], type: 'sawtooth', dur: 2.5, a: 0.3, hold: 1.7, gain: 0.07, filter: 'lowpass', f2: 420, pan: -0.4 }); N(9.5, { dur: 2.5, color: 'brown', filter: 'bandpass', f: 200, q: 0.9, a: 0.3, hold: 1.7, gain: 0.16, pan: -0.3 }); ev(9.6, 'car', 'motor do carro');
      N(11.35, { dur: 0.4, color: 'pink', filter: 'bandpass', f: 2400, q: 1.4, gain: 0.05 }); P('slap', 12.0, { gain: 0.45, pan: 0.05 }); P('thud', 12.0, { gain: 0.25, f: 140 }); ev(12.0, 'door', 'porta do carro');
      for (let t = 12.15; t < 13.25; t += 0.27) P('tock', t, { gain: 0.12, f: 420 + r() * 60 }); ev(12.15, 'step', 'passos do embaixador');
      sign(10.2, 640, -0.3, 'placa EMBAIXADOR DOS EUA'); sign(11.3, 700, 0.1, 'placa PRESIDENTE DO BRASIL', 'word:presidente');
      rope(10.6, 13.0, 0.35); ev(10.6, 'ambient', 'corda da bandeira subindo');
      flaps(10.7, 17.4, 0.11, 0.35); ev(10.8, 'ambient', 'pano da bandeira batendo');
      steps(13.35, 15.9, 0.5, 1.4, 0.45); ev(13.45, 'step', 'tropa marchando', 'word:tropas');
      P('thud', 16.0, { gain: 0.6, f: 100, pan: 0.4 }); P('tock', 16.0, { gain: 0.3, f: 220, pan: 0.4 }); N(16.0, { dur: 0.2, color: 'pink', filter: 'bandpass', f: 1500, gain: 0.16, pan: 0.4 }); ev(16.0, 'stomp', 'batida de pé da tropa');
      T(17.2, { f: [[0, 160], [0.5, 210], [1.1, 150]], type: 'sawtooth', dur: 1.2, gain: 0.035, filter: 'bandpass', f2: 900, q: 3 }); P('paper', 17.25, { gain: 0.5, dur: 0.7 }); P('swish', 17.6, { gain: 0.4, dur: 0.4 }); P('thud', 18.35, { gain: 0.25, f: 150 }); ev(17.2, 'paper', 'telhado se abrindo');
      bed(18.0, 31.4, { color: 'brown', filter: 'lowpass', f: 300, gain: 0.12, rate: 0.95 }); ev(18.0, 'ambient', 'sala');
      for (let t = 18.5; t < 31; t += 1.0) P('tick', t, { gain: 0.07, f: 3400, pan: -0.5 }); ev(18.5, 'ambient', 'relógio da sala');
      for (let i = 0; i < 8; i++) { const t = 19.4 + i * 0.2; P('paper', t, { gain: 0.32, dur: 0.18 }); P('count', t + 0.06, { gain: 0.3 }); } ev(19.4, 'paper', 'pilhas de cédulas', 'word:empréstimo');
      sign(20.3, 760, -0.2, 'placa US$ 150 MILHÕES', 'word:150');
      P('swish', 22.55, { gain: 0.35 }); P('paper', 22.95, { gain: 0.55, dur: 0.45 }); P('swish', 23.0, { gain: 0.3, dur: 0.3 }); ev(22.95, 'paper', 'folha desliza', 'word:documento');
      { let t = 23.72; for (let l = 0; l < 8; l++) { const te = 23.7 + (l + 1) * 0.4 - 0.06; for (; t < te; t += 0.045 + r() * 0.02) P('key', t, { gain: 0.42, pan: 0.1 }); P('bell', te - 0.02, { gain: 0.12 }); P('roller', te + 0.01, { gain: 0.28, dur: 0.06 }); t = te + 0.08; } } ev(23.72, 'paper', 'máquina de escrever');
      P('tape', 27.0, { gain: 0.7, dur: 0.4 }); ev(27.0, 'tape', 'tarja cobre a resposta', 'word:respondeu');
      P('swish', 29.0, { gain: 0.35, dur: 0.4 }); P('slap', 29.55, { gain: 0.6 }); ev(29.55, 'paper', 'pasta fecha');
      // ---------------- subida nas nuvens 2 (luz cai para a noite)
      P('whoosh', 31.6, { gain: 0.6, dur: 1.6, top: 1600 }); N(31.3, { dur: 2.4, color: 'pink', filter: 'bandpass', f: [[0, 400], [1.2, 1300], [2.4, 450]], q: 0.6, a: 1.0, hold: 0.4, gain: 0.22 }); T(31.6, { f: 55, dur: 2.4, a: 0.8, hold: 0.8, gain: 0.08 }); ev(31.6, 'whoosh', 'vento nas nuvens, grave');
      // ---------------- TK · noite (32,6 – 40,6) e amanhecer na praia (– 46)
      bed(32.4, 46.4, { color: 'pink', filter: 'lowpass', f: 650, gain: 0.16, rate: 0.85 }); bed(32.4, 46.4, { color: 'brown', filter: 'lowpass', f: 260, gain: 0.2, rate: 1.1 }); waves(32.8, 46, 1.9, 0.12); ev(32.6, 'ambient', 'mar à noite');
      T(32.6, { f: 38, type: 'sawtooth', dur: 13.6, a: 1, hold: 11.6, gain: 0.05, filter: 'lowpass', f2: 200 }); N(32.6, { dur: 13.6, color: 'brown', filter: 'bandpass', f: 110, q: 1, a: 1, hold: 11.6, gain: 0.16 }); ev(32.7, 'ambient', 'motor do contratorpedeiro');
      sign(34.3, 600, 0.3, 'placa GOLFO DE TONKIN 1964');
      T(34.75, { f: 1450, dur: 1.4, a: 0.005, gain: 0.05, verb: 0.9 }); T(36.15, { f: 1450, dur: 1.4, a: 0.005, gain: 0.045, verb: 0.9 }); ev(34.75, 'ping', 'sonar');
      [36.8, 37.4].forEach((t, i) => { P('pop', t, { gain: 0.3, f: 300, pan: i ? -0.3 : 0.4 }); N(t, { dur: 3.2, color: 'white', filter: 'highpass', f: 3500, a: 0.2, hold: 2.4, gain: 0.025, pan: i ? -0.3 : 0.4 }); }); ev(36.8, 'ambient', 'sinalizadores acendem');
      shot(37.0, 'canhão 1', 'word:ataque'); shot(37.6, 'canhão 2'); shot(38.3, 'canhão 3', 'word:inteligência'); shot(38.9, 'canhão 4');
      [37.7, 38.3, 39.0, 39.6].forEach((t) => N(t, { dur: 0.7, color: 'pink', filter: 'bandpass', f: 1100, q: 0.7, a: 0.02, gain: 0.08, pan: 0.3 }));
      N(36.7, { dur: 3.0, color: 'white', filter: 'bandpass', f: [[0, 1800], [2.9, 2700]], q: 0.6, a: 0.8, hold: 1.8, gain: 0.07, pan: 0.3 }); ev(36.7, 'sweep', 'rastros de torpedo correndo');
      P('sparkle', 39.6, { gain: 0.35 }); P('erase', 39.62, { gain: 0.4, dur: 0.6 }); ev(39.6, 'sweep', 'rastros somem antes do casco', 'word:nunca');
      chirps(41.0, 46, 6); ev(41.0, 'ambient', 'pássaros do amanhecer');
      N(40.8, { dur: 5.6, color: 'brown', filter: 'lowpass', f: 150, a: 1.5, hold: 3.2, gain: 0.16 }); ev(40.8, 'ambient', 'motores das barcaças');
      plane(41.2, 4.4, 0.2); ev(41.2, 'plane', 'aviões chegando à praia'); plane(41.9, 4.2, -0.2, 0.7);
      rotor(40.9, 46.0, (t) => 0.3 + 0.5 * Math.exp(-((t - 43.4) ** 2) / 2), 0.3); ev(40.9, 'ambient', 'rotor dos helicópteros');
      for (let t = 41.4; t < 45.8; t += 0.09) P('tock', t + r() * 0.05, { gain: 0.04 + r() * 0.04, f: 200 + r() * 80, pan: r() - 0.5 }); N(41.4, { dur: 4.4, color: 'pink', filter: 'bandpass', f: 1500, q: 0.7, a: 1, hold: 2.6, gain: 0.07 }); ev(41.4, 'ambient', 'passos das colunas de soldados');
      sign(42.0, 680, 0.0, 'placa 543 MIL SOLDADOS', 'word:milhão');
      // ---------------- subida nas nuvens 3
      P('whoosh', 45.3, { gain: 0.6, dur: 1.4, top: 1800 }); N(45.1, { dur: 1.9, color: 'pink', filter: 'bandpass', f: [[0, 400], [0.9, 1500], [1.9, 500]], q: 0.6, a: 0.8, hold: 0.2, gain: 0.22 }); ev(45.3, 'whoosh', 'vento nas nuvens');
      // ---------------- HN · Hanói (46 – 59,5)
      bed(46.2, 59.5, { color: 'pink', filter: 'bandpass', f: 1600, q: 0.4, gain: 0.07, rate: 0.9 }); ev(46.3, 'ambient', 'vento nas árvores');
      chirps(46.5, 52, 6);
      bed(46.6, 59.5, { color: 'pink', filter: 'bandpass', f: 420, q: 1.1, gain: 0.2, a: 4, rate: 0.8 }); bed(48.5, 59.5, { color: 'pink', filter: 'bandpass', f: 850, q: 1.2, gain: 0.14, a: 3, rate: 1.15 }); ev(46.6, 'ambient', 'rumor da multidão');
      for (let t = 47; t < 59.3; t += 0.05 + r() * 0.05) N(t, { dur: 0.15 + r() * 0.25, color: 'pink', filter: 'bandpass', f: 300 + r() * 700, q: 2.5, a: 0.04, gain: 0.03 + r() * 0.03 + 0.03 * K.smooth(54, 57, t), pan: r() * 1.6 - 0.8, bus: 'amb' });
      sign(47.0, 640, 0.2, 'placa 2 DE SETEMBRO DE 1945 HANÓI');
      rope(47.4, 49.2, -0.4); rope(47.6, 49.4, 0.4); flaps(47.6, 59.4, 0.08, 0); ev(47.4, 'ambient', 'bandeiras sobem e batem', 'word:setembro');
      sign(51.6, 720, 0.0, 'placa HO CHI MINH', 'word:Ho');
      P('click', 51.95, { gain: 0.5 }); T(51.97, { f: 60, dur: 3.0, a: 0.05, hold: 2.5, gain: 0.012 }); ev(51.95, 'ambient', 'microfone');
      N(55.0, { dur: 4.5, color: 'pink', filter: 'bandpass', f: [[0, 700], [2, 1500], [4.5, 1200]], q: 0.6, a: 1.4, hold: 2.6, gain: 0.26 }); ev(55.0, 'ambient', 'multidão aplaude', 'word:multidão');
      for (let i = 0; i < 380; i++) { const t = 55.2 + r() * 4.2; N(t, { dur: 0.03, color: 'white', filter: 'bandpass', f: 1100 + r() * 1700, q: 1.0, a: 0.001, gain: (0.05 + r() * 0.06) * K.smooth(55.2, 56.4, t), pan: r() * 1.6 - 0.8 }); }
      sign(57.7, 780, -0.2, 'placa 500 MIL PESSOAS', 'word:500');
    },
  };
})());
