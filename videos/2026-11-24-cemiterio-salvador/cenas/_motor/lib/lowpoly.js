// Kit Low-Poly comum dos blocos do Vietnã (copiado do B01 aprovado; mesma arte, mesmas peças, mesma luz).
// Uso num bloco:  const L = window.LP();  return L.style({ id, name, base, RESP, TS, lights, sea, night, build, keys, fov, ap, sound });
// Ver cenas/B02/style.js como modelo. ANC e B01 não usam este arquivo (têm o kit dentro).
  // regras de densidade do som (2026-11-23, nota do usuário): o som acompanha a narrativa, não a câmera que já saiu
  // 1) placa: só a 1ª de cada lugar faz "plim" (e no mínimo 6 s entre plims); as outras, sopro quase inaudível e sem evento
  // 2) som contínuo de gente/coisa (passos, gritos, corda, bandeira) para 0,3 s depois da troca de lugar
  // 3) som curto repetido (papel, pop, tick, tock, click, corda) não vira rajada: intervalo mínimo por tipo
  function soundRules(TS = []) {
    const place = (t) => { let s = 0; while (s < TS.length && t >= TS[s]) s++; return s; };
    const nextTS = (t) => TS.find((x) => x > t);
    const CUT = new Set(['march', 'shouts', 'crowd', 'applause', 'typewriter', 'flap', 'flagRaise']);
    const GAP = { paper: 0.7, pop: 0.45, tick: 0.5, tock: 0.3, click: 0.35, plim: 6, flagRaise: 3 };
    const last = {}, signed = new Set(); let lastPlim = -99;
    const STATS = { plim: 0, quiet: 0, cut: 0, skip: 0 }; window.__soundStats = STATS;
    // devolve as opções ajustadas ou null (não tocar)
    const pre = (n, t, o = {}) => {
      o = Object.assign({}, o);
      if (n === 'plim') { if (t - lastPlim < GAP.plim) { STATS.skip++; return null; } lastPlim = t; }
      else if (GAP[n] != null) { if (last[n] != null && t - last[n] < GAP[n]) { STATS.skip++; return null; } last[n] = t; }
      if (CUT.has(n)) { const e = nextTS(t), d = o.dur || (n === 'flagRaise' ? 1.5 : 3); if (e != null && t + d > e + 0.3) { o.dur = Math.max(0, e + 0.3 - t); STATS.cut++; if (o.dur < 0.3) return null; }
        if (n === 'flagRaise') o.after = Math.min(o.after == null ? 0.8 : o.after, 0.8, e != null ? Math.max(0, e - t - (o.dur || 1.5)) : 0.8); }
      return o;
    };
    // placa: true = esta merece o plim
    const signOK = (t) => { const pl = place(t); if (signed.has(pl) || t - lastPlim < GAP.plim) { STATS.quiet++; return false; } signed.add(pl); STATS.plim++; return true; };
    return { pre, signOK, STATS };
  }
window.SoundRules = soundRules;

window.LP = function () {
  const THREE = window.THREE, K = window.K;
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

  Object.assign(LIGHT, {
    grey: { top: '#7f95ad', pale: '#c3ccd4', haze: '#cfd5d8', glow: '#f2ebe0', dir: V(-0.4, 0.75, 0.5), sun: '#f0e6da', sunP: 2.2, sky: '#b9c6d8', skyP: 1.1, env: 0.6, near: 40, far: 200 },
    map: { top: '#3a80c4', pale: '#b9d6ee', haze: '#dbe8f1', glow: '#fff0d8', dir: V(-0.45, 0.8, 0.4), sun: '#ffe6c4', sunP: 3.4, sky: '#a9c9ff', skyP: 0.9, env: 0.55, near: 120, far: 420 },
    dusk: { top: '#3d5f9e', pale: '#e9b9a0', haze: '#f0c7a4', glow: '#ff9c5c', dir: V(0.8, 0.2, -0.55), sun: '#ffa66a', sunP: 2.6, sky: '#8fa4d8', skyP: 0.7, env: 0.38, near: 40, far: 200 },
    office: { top: '#6c8fb4', pale: '#cfd9e2', haze: '#dfe4e6', glow: '#fff3dc', dir: V(-0.55, 0.7, 0.45), sun: '#fff0d6', sunP: 3.0, sky: '#b4c8e6', skyP: 1.0, env: 0.6, near: 50, far: 230 },
  });

  // ---------------------------------------------------------------- bandeiras de época
      const drawFrance = (ctx, W, H) => { ['#21468b', '#ffffff', '#d52b1e'].forEach((c, i) => { ctx.fillStyle = c; ctx.fillRect(i * W / 3, 0, W / 3 + 1, H); }); };
      const drawUS48 = (ctx, W, H) => {
        for (let i = 0; i < 13; i++) { ctx.fillStyle = i % 2 ? '#ffffff' : '#b22234'; ctx.fillRect(0, i * H / 13, W, H / 13 + 1); }
        const cw = W * 0.4, ch = H * 7 / 13; ctx.fillStyle = '#3c3b6e'; ctx.fillRect(0, 0, cw, ch);
        ctx.fillStyle = '#ffffff'; for (let r = 0; r < 6; r++) for (let c = 0; c < 8; c++) { ctx.beginPath(); ctx.arc(cw * (c + 0.5) / 8, ch * (r + 0.5) / 6, H * 0.018, 0, 6.29); ctx.fill(); }
      };
  const drawUS50 = drawUS48;
  const drawSVN = (ctx, W, H) => { ctx.fillStyle = '#f7d117'; ctx.fillRect(0, 0, W, H); ctx.fillStyle = '#da251d'; for (let i = 0; i < 3; i++) ctx.fillRect(0, H * (0.33 + i * 0.12), W, H * 0.07); };
  const drawNVN = drawVietMinh;
  const drawRed = (ctx, W, H) => { ctx.fillStyle = '#d5262b'; ctx.fillRect(0, 0, W, H); };
  const drawWhite = (ctx, W, H) => { ctx.fillStyle = '#f4f1ea'; ctx.fillRect(0, 0, W, H); };

  // ---------------------------------------------------------------- relógio dos respiros (skill audio): RESP em tempo da cena sem respiro
  function clock(RESP, base) {
    const DUR = base + RESP.reduce((s, r) => s + r.d, 0);
    const dt = 0.005, n = Math.ceil(DUR / dt) + 2, E = new Float64Array(n); let sh = 0;
    const win = RESP.map((r) => { const a = r.s0 + sh, T = r.s1 - r.s0 + r.d; sh += r.d; return { a, T, k: r.d / (0.75 * T) }; });
    const ss = (e0, e1, x) => { const u = Math.min(1, Math.max(0, (x - e0) / (e1 - e0))); return u * u * (3 - 2 * u); };
    for (let i = 1; i < n; i++) { const t = (i - 0.5) * dt; let r = 1; for (const w of win) { const x = (t - w.a) / w.T; if (x > 0 && x < 1) r -= w.k * ss(0, 0.25, x) * ss(1, 0.75, x); } E[i] = E[i - 1] + r * dt; }
    const at = (t) => { const f = Math.min(n - 1.001, Math.max(0, t / dt)), i = Math.floor(f); return E[i] + (E[i + 1] - E[i]) * (f - i); };
    const inv = (u) => { let lo = 0, hi = n - 1; while (hi - lo > 1) { const m = (lo + hi) >> 1; if (E[m] < u) lo = m; else hi = m; } return (lo + (u - E[lo]) / ((E[hi] - E[lo]) || 1)) * dt; };
    return { E: at, W: inv, DUR };
  }

  // ---------------------------------------------------------------- céu, estrelas, nuvens, mar (iguais ao B01)
  function world(S) {
    const { scene } = S;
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
    return { sun, skyL, SKYU, sky, stars, starMat, clouds, CLOUDM: () => CLOUDM, SEA, wakeMesh, WAKEMAT };
  }

  // ---------------------------------------------------------------- peças extras dos blocos novos
  function tankGeo(seed, col = PAL.olive) {
    const b = B(seed);
    b.box(1.3, 0.32, 0.72, [0, 0.26, 0], col, { amt: 0.5 }); b.box(1.36, 0.16, 0.2, [0, 0.12, 0.33], PAL.iron, { amt: 0.3 }); b.box(1.36, 0.16, 0.2, [0, 0.12, -0.33], PAL.iron, { amt: 0.3 });
    b.cyl(0.26, 0.3, 0.2, 8, [0.05, 0.52, 0], col, { amt: 0.4 }); b.cyl(0.035, 0.04, 0.8, 5, [-0.45, 0.54, 0], PAL.iron, { rot: [0, 0, Math.PI / 2] });
    return b.geo();
  }
  function truckGeo(seed, col = PAL.olive) {
    const b = B(seed);
    b.box(0.34, 0.3, 0.36, [-0.38, 0.26, 0], col); b.box(0.7, 0.36, 0.4, [0.18, 0.32, 0], PAL.khakiDark, { amt: 0.5 }); b.box(0.12, 0.1, 0.3, [-0.52, 0.3, 0], PAL.glass);
    for (const [x, z] of [[-0.36, 0.2], [0.1, 0.2], [0.36, 0.2], [-0.36, -0.2], [0.1, -0.2], [0.36, -0.2]]) b.cyl(0.08, 0.08, 0.06, 8, [x, 0.08, z], PAL.iron, { rot: [Math.PI / 2, 0, 0] });
    return b.geo();
  }
  function b52Geo(seed, col = '#8f958c') {
    const b = B(seed);
    const f = new THREE.CylinderGeometry(0.2, 0.2, 4.2, 8, 4); f.rotateZ(Math.PI / 2);
    { const p = f.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i); const s = 1 - 0.55 * K.smooth(-1.6, -2.1, x) - 0.5 * K.smooth(1.3, 2.1, x); p.setY(i, p.getY(i) * s); p.setZ(i, p.getZ(i) * s); } }
    b.raw(f, [0, 0, 0], col, { amt: 0.4 });
    const w = new THREE.BufferGeometry(); w.setAttribute('position', new THREE.Float32BufferAttribute([-0.9, 0, 0, 0.5, 0, 3.0, 0.25, 0, 0, -0.9, 0, 0, 0.25, 0, 0, 0.5, 0, -3.0], 3));
    const wg = new THREE.BoxGeometry(1, 0.06, 1); b.raw(wg, [0.05, 0.12, 1.3], col, { scale: [1.0, 1, 2.6], rot: [0, -0.35, 0] }); b.raw(new THREE.BoxGeometry(1, 0.06, 1), [0.05, 0.12, -1.3], col, { scale: [1.0, 1, 2.6], rot: [0, 0.35, 0] });
    for (const z of [-2.0, -1.2, 1.2, 2.0]) b.cyl(0.06, 0.07, 0.45, 6, [-0.05, 0.0, z], PAL.iron, { rot: [0, 0, Math.PI / 2] });
    b.box(0.55, 0.85, 0.05, [1.9, 0.5, 0], col); b.box(0.45, 0.04, 1.5, [1.95, 0.15, 0], col);
    return b.geo();
  }
  // casa direto num construtor B (com a cor certa): house(b, w, d, h, parede, telhado, [x, y, z])
  function house(b, w, d, h, wall, roof, p) {
    b.box(w, h, d, [p[0], p[1] + h / 2, p[2]], wall, { amt: 0.6 });
    const rg = new THREE.ConeGeometry(1, 0.7, 4, 1); rg.rotateY(Math.PI / 4); b.raw(rg, [p[0], p[1] + h + 0.35, p[2]], roof, { scale: [w / 1.38, 1, d / 1.38] });
    return b;
  }
  const SMOKE_MID = new THREE.MeshStandardMaterial({ color: '#b8b2aa', vertexColors: true, flatShading: true, roughness: 1 });
  function houseGeo(seed, w, d, h, wall, roof) {
    const b = B(seed); b.box(w, h, d, [0, h / 2, 0], wall, { amt: 0.6 });
    const rg = new THREE.ConeGeometry(1, 0.7, 4, 1); rg.rotateY(Math.PI / 4); b.raw(rg, [0, h + 0.35, 0], roof, { scale: [w / 1.38, 1, d / 1.38] });
    return b.geo();
  }
  function hutGeo(seed) {
    const b = B(seed); b.box(1.2, 0.6, 0.9, [0, 0.4, 0], '#c7a774', { amt: 0.7 }); for (const [x, z] of [[-0.55, -0.4], [0.55, -0.4], [-0.55, 0.4], [0.55, 0.4]]) b.cyl(0.04, 0.04, 0.2, 4, [x, 0.1, z], PAL.trunk);
    const rg = new THREE.CylinderGeometry(0.01, 1.0, 0.75, 4, 1); rg.rotateY(Math.PI / 4); b.raw(rg, [0, 1.05, 0], '#d9be7a', { scale: [1.0, 1, 0.8], jit: 0.03 });
    return b.geo();
  }
  // tela de papel com texto (cartaz, documento, manchete): plano com textura de canvas
  function paperSheet(w, h, draw, o = {}) {
    const px = o.px || 512, tex = K.canvasTex(px, Math.round(px * h / w), draw);
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: tex, emissiveMap: tex, emissive: '#ffffff', emissiveIntensity: o.glow == null ? 0.25 : o.glow, roughness: 0.95, side: THREE.DoubleSide }));
    m.castShadow = o.cast !== false; m.receiveShadow = true; m.tex = tex; return m;
  }
  // quantos itens de uma lista "nascem" até t (um a cada dt depois de t0) — contadores, colunas de gente
  const born = (t, t0, dt, n) => Math.max(0, Math.min(n, Math.floor((t - t0) / dt) + 1));
  // gente andando numa linha: InstancedMesh já posicionado a cada update
  function walkers(G, geo, n, fn) {
    const im = new THREE.InstancedMesh(geo, MAT, n); im.castShadow = true; im.frustumCulled = false; G.add(im);
    return (t) => { let c = 0; for (let i = 0; i < n; i++) { const r = fn(t, i); if (!r) continue; K.place(im, c++, r[0], r[1] || [0, 0, 0], r[2] || 1); } im.count = c; im.instanceMatrix.needsUpdate = true; };
  }
  // explosões: bola de fogo + fumaça escura + luz, em tempos dados (lista {t, p:[x,y,z], s})
  function blasts(G, list, seed, o = {}) {
    const ds = smoke(o.max || 300, SMOKE_MID, list.map((b, i) => ({ p: () => b.p, t0: b.t, t1: b.t + (o.smokeFor || 0.6), every: 0.03, life: o.life || 3.2, size: 0.28 * (b.s || 1), grow: 2.4, rise: 1.3, drift: [0.6, 0.25], spread: 1.0 * (b.s || 1), seed: seed + i })));
    const fi = smoke(140, FIRE, list.map((b, i) => ({ p: () => b.p, t0: b.t, t1: b.t + 0.16, every: 0.03, life: 0.5, size: 0.6 * (b.s || 1), grow: 1.4, rise: 1.8, drift: [0, 0], spread: 0.9 * (b.s || 1), seed: seed + 50 + i })));
    const li = new THREE.PointLight('#ffa050', 0, 0, 1.6); G.add(ds.im, fi.im, li);
    return (t) => { ds.update(t); fi.update(t); let best = -1, age = 9; list.forEach((b, i) => { const a = t - b.t; if (a >= 0 && a < age) { age = a; best = i; } }); if (best < 0 || age > 0.6) { li.intensity = 0; return; } const p = list[best].p; li.position.set(p[0], p[1] + 2, p[2] + 1); li.intensity = (o.light || 1500) * (list[best].s || 1) * Math.exp(-age * 6); };
  }

  // ---------------------------------------------------------------- som: atalhos com o relógio dos respiros

  function soundKit(k, CLK, id, TS = []) {
    const R = soundRules(TS);
    const EV = []; window.__events = EV;
    const W = CLK.W, tm = (t, o) => { const r = Object.assign({}, o); if (o.dur != null) r.dur = W(t + o.dur) - W(t); if (o.after != null) r.after = W(t + (o.dur || 0) + o.after) - W(t + (o.dur || 0)); if (o.hold != null && o.dur == null) r.hold = W(t + o.hold) - W(t); return r; };
    // som: pedido em inglês para o Earshot (ex.: 'a distant artillery boom'); sem ele, o padrão do tipo
    const ev = (t, kind, note, reason, som) => { const r = W(t); EV.push(Object.assign({ t: +r.toFixed(2), kind, reason: reason || `scene:${id}@${r.toFixed(2)}`, note }, som ? { som } : {})); };
    const P = (n, t, o = {}) => { o = R.pre(n, t, o); if (o) k.play(n, W(t), Object.assign(tm(t, o), { gain: o.gain == null ? 1 : o.gain })); };
    const PR = (n, r, o = {}) => k.play(n, r, Object.assign({}, o, { gain: o.gain == null ? 1 : o.gain }));
    const N = (t, o) => k.noise(W(t), Object.assign(tm(t, o), { gain: o.gain == null ? 0.3 : o.gain }));
    const T = (t, o) => k.tone(W(t), Object.assign(tm(t, o), { gain: o.gain == null ? 0.3 : o.gain }));
    const sign = (t, f, pan, note, reason) => { if (R.signOK(t)) { P('plim', t, { gain: 1.0, f, pan }); P('swish', t + 0.06, { gain: 0.4, pan }); ev(t, 'label', note, reason); } else k.play('swish', W(t + 0.06), { gain: 0.15, pan }); };
    const whoosh = (t) => { P('whoosh', t, { gain: 0.7, dur: 1.4, top: 1800 }); N(t - 0.05, { dur: 1.8, color: 'pink', filter: 'bandpass', f: [[0, 400], [0.8, 1500], [1.8, 500]], q: 0.6, a: 0.8, hold: 0.2, gain: 0.22 }); ev(t, 'whoosh', 'vento nas nuvens'); };
    const boom = (t, o = {}) => { P('bomb', t, { dist: o.dist == null ? 0.3 : o.dist, gain: o.gain || 0.9, pan: o.pan || 0 }); if (o.note) ev(t, 'boom', o.note, o.reason); };
    return { k, K, W, P, PR, N, T, ev, sign, whoosh, boom, EV };
  }

  // ---------------------------------------------------------------- fábrica de estilo: lugares + câmera de uma viagem só + luz por lugar
  function style(cfg) {
    const CLK = clock(cfg.RESP || [], cfg.base), TS = cfg.TS;
    const stOf = (t) => { let s = 0; while (s < TS.length && t >= TS[s]) s++; return s; };
    return {
      id: cfg.id, name: cfg.name, family: 'Filters over 3D', duration: CLK.DUR, fonts: [FONT],
      render: Object.assign({ samples: 32, shutter: 0.4, tone: 'neutral', exposure: 1.0, bloom: 0.3, bloomThreshold: 1.25, vignette: 0.18, grain: 0.012, fov: 34, near: 0.12, far: 420, background: '#d9e7f1', shadows: true }, cfg.render || {}),
      build(S) {
        const { scene, camera } = S;
        const O = (window.__obj = window.__obj || {}); O.camera = camera;
        const Wd = world(S), N = K.noise(7);
        const GR = Array.from({ length: TS.length + 1 }, () => new THREE.Group()); GR.forEach((g) => scene.add(g));
        const upd = GR.map(() => []);
        cfg.build({ S, scene, camera, GR, upd, N, Wd, CLK });
        const KEYS = cfg.keys;
        const cam = { pos: K.mpath(KEYS.map(([t, p]) => [t, p])), aim: K.mpath(KEYS.map(([t, , a]) => [t, a])), fov: K.track(cfg.fov), ap: K.track(cfg.ap) };
        const PL = cfg.lights.map((n) => (typeof n === 'string' ? LIGHT[n] : n));
        const night = (s) => (cfg.night || []).includes(s);
        const _dir = new THREE.Vector3(), _t = new THREE.Vector3();
        return (O.api = {
          update(rt) {
            const t = CLK.E(rt), s = stOf(t);
            U.time.value = rt;
            GR.forEach((g, i) => { g.visible = i === s; });
            Wd.SEA.visible = (cfg.sea || []).includes(s);
            const nx = s < TS.length && night(s + 1) && !night(s) ? K.smooth(TS[s] - 0.8, TS[s], t) : 0;
            Wd.CLOUDM().emissiveIntensity = night(s) ? 0.06 : K.lerp(0.35, 0.06, nx);
            U.amp.value = (cfg.amp && cfg.amp[s] != null) ? cfg.amp[s] : 1; U.cheer.value = cfg.cheer ? cfg.cheer(t) : 0;
            upd[s].forEach((f) => f(t));
            Wd.clouds.position.set(0.6 * t, 0, 0.2 * t);
            const A = PL[s];
            Wd.SKYU.top.value.set(A.top); Wd.SKYU.pale.value.set(A.pale); Wd.SKYU.haze.value.set(A.haze); Wd.SKYU.sunC.value.set(A.glow);
            _dir.copy(A.dir); Wd.SKYU.sunDir.value.copy(_dir);
            scene.fog.color.copy(Wd.SKYU.haze.value); scene.fog.near = A.near; scene.fog.far = A.far;
            Wd.sun.color.set(A.sun); Wd.sun.intensity = A.sunP; Wd.skyL.color.set(A.sky); Wd.skyL.intensity = A.skyP;
            scene.environmentIntensity = A.env;
            Wd.starMat.opacity = night(s) ? 1 : 0; Wd.stars.visible = night(s);
            const p = cam.pos(t), a = cam.aim(t);
            K.look(camera, p, a, cam.fov(t)); K.focus(camera, a, cam.ap(t));
            _t.set(a[0], Math.max(0, Math.min(a[1], 2)), a[2]);
            Wd.sun.target.position.copy(_t); Wd.sun.position.copy(_t).addScaledVector(_dir, 70);
            Wd.skyL.target.position.copy(_t);
            Wd.sky.position.copy(camera.position); Wd.stars.position.copy(camera.position);
          },
          overlay(ctx, rt, W, H) {
            const t = CLK.E(rt);
            TS.forEach((ts, i) => {
              const a = 1 - K.smooth(0.12, 0.5, Math.abs(t - ts)); if (a <= 0) return;
              ctx.fillStyle = night(i) || night(i + 1) ? `rgba(160,176,206,${a})` : `rgba(250,244,234,${a})`; ctx.fillRect(0, 0, W, H);
            });
            if (cfg.overlay) cfg.overlay(ctx, t, W, H, rt);
          },
        });
      },
      sound(k) { cfg.sound(soundKit(k, CLK, cfg.id, cfg.TS || []), CLK); },
    };
  }

  // ---------------------------------------------------------------- cartão de parte (formato do canal: corte seco, título, sem voz)
  // chapterCard({ id, part, kicker, title, light, dur, build(G, upd), keys, fov, sound(k) })
  // A folha do título viaja presa à câmera (sempre no mesmo lugar do quadro) e cai girando como as placas do filme.
  function chapterCard(c) {
    const DUR = c.dur || 5, IN = 0.45;
    const fit = (ctx, txt, font, maxW, size) => { let s = size; do { ctx.font = font(s); s -= 4; } while (ctx.measureText(txt).width > maxW && s > 20); };
    return style({
      id: c.id, name: `Low-Poly: cartão ${c.part}`, base: DUR, RESP: [], TS: [],
      lights: [c.light || 'day'], sea: c.sea ? [0] : [], night: c.night ? [0] : [], amp: [c.amp == null ? 1 : c.amp],
      build(ctx) {
        const { GR, upd, camera, scene } = ctx;
        c.build(GR[0], upd[0], ctx);
        if (c.noCard) return;   // só a cena (ex.: fundo da capa do canal)
        const sheet = paperSheet(5.6, 1.9, (g, W, H) => {
          g.fillStyle = '#f4efe2'; g.fillRect(0, 0, W, H);
          for (let k = 0; k < 1400; k++) { g.fillStyle = `rgba(120,90,60,${0.02 + 0.03 * K.hash(k, 7)})`; g.fillRect(K.hash(k, 1) * W, K.hash(k, 2) * H, 2, 2); }
          g.fillStyle = '#c8352f'; g.fillRect(0, H - H * 0.075, W, H * 0.075);
          g.textAlign = 'center'; g.fillStyle = '#9b2a25';
          fit(g, c.kicker, (s) => `italic 600 ${s}px "Playfair"`, W * 0.8, Math.round(H * 0.16)); g.fillText(c.kicker, W / 2, H * 0.3);
          g.fillStyle = '#22303c'; fit(g, c.title, (s) => `400 ${s}px "Anton"`, W * 0.88, Math.round(H * 0.42)); g.fillText(c.title, W / 2, H * 0.76);
        }, { px: 1600, glow: 0.9, cast: false });
        const hold = new THREE.Group(); hold.add(sheet); camera.add(hold); if (!camera.parent) scene.add(camera);
        sheet.material.transparent = true;
        upd[0].push((t) => {
          const s = K.spring(t - IN, 2.4, 0.55), u = K.seg(t, IN, IN + 0.55);
          hold.position.set(0, -0.35 + 0.04 * Math.sin(t * 1.6), -7);
          hold.rotation.set(-1.25 * (1 - u) * (1 - u) + 0.02 * Math.sin(t * 1.1), 0.03 * Math.sin(t * 0.8), 0);
          hold.scale.setScalar(Math.max(0.001, 0.86 + 0.14 * s));
          sheet.material.opacity = Math.min(1, K.seg(t, IN - 0.05, IN + 0.2));
          hold.visible = t > IN - 0.05;
        });
      },
      keys: c.keys, fov: c.fov || [[0, 40], [DUR, 38]], ap: [[0, 0.0], [DUR, 0.0]],
      render: c.render,
      sound(k) {
        k.P('paper', IN, { gain: 1.2 }); k.P('swish', IN - 0.05, { gain: 0.5 }); k.P('thud', IN + 0.5, { gain: 0.5 }); k.ev(IN, 'paper', `cartão: ${c.title}`);
        if (c.sound) c.sound(k);
      },
    });
  }

  return { chapterCard, THREE, K, FONT, PAL, tone, jitter, facet, merge, MAT, B, U, wave, waveify, swayMat, SWAY, CROWDM, glowMat,
    pineGeo, treeGeo, palmGeo, personGeo, crowdGeo, cloudGeo, shipGeo, destroyerGeo, planeGeo, hueyParts, carGeo, lstGeo, karstGeo,
    tankGeo, truckGeo, b52Geo, houseGeo, house, SMOKE_MID, hutGeo, paperSheet, born, walkers, blasts,
    flag, clothFlag, drawBrazil, drawVietMinh, drawFrance, drawUS48, drawUS50, drawSVN, drawNVN, drawRed, drawWhite,
    puffGeo, smoke, SMOKE_DARK, SMOKE_LIGHT, FIRE, birds, terrain, forest, hills, V, LIGHT, mixHex, clock, world, soundKit, style };
};
