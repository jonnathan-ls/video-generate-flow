// kit.js: peças comuns do Low-Poly para os quadros do cemitério de Salvador (escala em metros: pessoa ~1,75).
// Tudo em código: faceta com tom por triângulo, um material só, sem textura baixada. Sem Math.random.
(() => {
  const FONT = '400 150px "Anton"';
  const PAL = {
    // estilo
    sand: '#ecd3a0', bed: '#c9b99a', grass: '#a5bf66', meadow: '#86ad5c', forest: '#5d9160', pine: '#3f7d62', leaf: '#74a857', ochre: '#e0a646',
    rock: '#a3929b', rockDark: '#857a8c', trunk: '#7d5e4e', paper: '#fff6e4', ink: '#22303c', accent: '#e9684a',
    skyTop: '#66a9cf', skyPale: '#f7ead9', haze: '#f8dcc0', sun: '#ffcf99', sea: '#2e8f9c', seaDeep: '#1f6a80', foam: '#e6f5ea',
    // cidade de hoje à noite
    asphalt: '#3b4250', asphaltWet: '#2c3340', stripe: '#eef0ea', night: '#141a2e', nightSky: '#1c2440', nightHaze: '#2a2f4a',
    tarp: '#2f6fd6', coatY: '#ffc21a', coatO: '#ff7a1a', boot: '#2b2b30', lamp: '#ffb860', window: '#ffd48a',
    facadeA: '#e9d8b8', facadeB: '#d9b48c', facadeC: '#c9d4c4', facadeD: '#e7c3a8', roof: '#b0583c', roofDark: '#8a4632',
    // camadas do chão (correção 2)
    lAsph: '#3d4048', lRubble: '#c98d3a', lSand: '#f0dca6', lEarth: '#5a3a28', grave: '#3a2419',
    // época
    cotton: '#efe6d2', cottonDark: '#d6c9ae', brown: '#7a5a40', indigo: '#4a5a86', redCloth: '#b8493a', skinA: '#6b4632', skinB: '#8a5a3c', skinC: '#a8734c',
    whitewash: '#f3ecdc', wood: '#4a2e22', woodLight: '#6e4a36', gold: '#d9a441', iron: '#30343c',
    bone: '#efe3c8', tooth: '#f6f0de', soilDark: '#4a3122', soil: '#6b4a34',
  };
  const _hsl = {};
  function tone(hex, key, amount = 1) {
    const c = new THREE.Color(hex); c.getHSL(_hsl);
    return c.setHSL(_hsl.h + (K.hash(key, 1.3) - 0.5) * 0.03 * amount, K.clamp(_hsl.s * (1 + (K.hash(key, 7.7) - 0.5) * 0.22 * amount)), K.clamp(_hsl.l * (1 + (K.hash(key, 13.1) - 0.5) * 0.15 * amount)));
  }
  const _a = new THREE.Vector3(), _b = new THREE.Vector3(), _c = new THREE.Vector3(), _n = new THREE.Vector3(), _m = new THREE.Vector3();
  function jitter(geo, amount, seed = 1) {
    const p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const k = Math.round(p.getX(i) * 500) * 0.731 + Math.round(p.getY(i) * 500) * 1.913 + Math.round(p.getZ(i) * 500) * 3.377 + seed * 17.17;
      p.setXYZ(i, p.getX(i) + (K.hash(k, 1) - 0.5) * 2 * amount, p.getY(i) + (K.hash(k, 2) - 0.5) * 2 * amount, p.getZ(i) + (K.hash(k, 3) - 0.5) * 2 * amount);
    }
    return geo;
  }
  function facet(src, paint) {
    const g = src.index ? src.toNonIndexed() : src, p = g.attributes.position, pos = [], col = [], nor = [];
    for (let i = 0; i < p.count; i += 3) {
      _a.fromBufferAttribute(p, i); _b.fromBufferAttribute(p, i + 1); _c.fromBufferAttribute(p, i + 2);
      _n.subVectors(_b, _a).cross(_m.subVectors(_c, _a));
      if (_n.length() < 1e-12) continue;
      _n.normalize(); _m.copy(_a).add(_b).add(_c).divideScalar(3);
      const k = paint(_m, _n, i / 3);
      for (const v of [_a, _b, _c]) { pos.push(v.x, v.y, v.z); col.push(k.r, k.g, k.b); nor.push(_n.x, _n.y, _n.z); }
    }
    const out = new THREE.BufferGeometry();
    for (const [name, arr] of [['position', pos], ['color', col], ['normal', nor]]) out.setAttribute(name, new THREE.Float32BufferAttribute(arr, 3));
    return out;
  }
  function merge(list) {
    list = list.filter((g) => g.attributes.position.count > 0);
    const out = new THREE.BufferGeometry();
    for (const name of Object.keys(list[0].attributes)) {
      const size = list[0].attributes[name].itemSize, arr = new Float32Array(list.reduce((s, g) => s + g.attributes[name].array.length, 0));
      let o = 0; for (const g of list) { arr.set(g.attributes[name].array, o); o += g.attributes[name].array.length; }
      out.setAttribute(name, new THREE.BufferAttribute(arr, size));
    }
    return out;
  }
  const MAT = new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 0.9, metalness: 0 });
  const WET = new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 0.38, metalness: 0.05 });
  const _q = new THREE.Quaternion(), _e = new THREE.Euler(), _mat = new THREE.Matrix4();
  function B(seed = 1) {
    const list = []; let n = 0;
    const add = (g, pos, col, o = {}) => {
      if (o.jit) jitter(g, o.jit, seed + n);
      if (o.scale) g.scale(o.scale[0], o.scale[1], o.scale[2]);
      const r = o.rot || [0, 0, 0]; _e.set(r[0], r[1], r[2]); _q.setFromEuler(_e);
      g.applyMatrix4(_mat.compose(new THREE.Vector3(pos[0], pos[1], pos[2]), _q, new THREE.Vector3(1, 1, 1)));
      const s = seed * 7 + (n++) * 3.3, amt = o.amt == null ? 0.8 : o.amt, shade = o.shade == null ? 0.12 : o.shade;
      list.push(facet(g, (c, nn) => {
        const base = Array.isArray(col) ? col[Math.floor(K.hash(c.x * 9 + c.y * 5 + c.z * 3 + s) * col.length) % col.length] : col;
        return tone(base, c.x * 13 + c.y * 7 + c.z * 3 + s, amt).multiplyScalar(1 + shade * (nn.y - 0.2));
      }));
      return api;
    };
    const api = {
      box: (w, h, d, pos, col, o) => add(new THREE.BoxGeometry(w, h, d, (o && o.seg) || 1, (o && o.segY) || 1, (o && o.seg) || 1), pos, col, o),
      cyl: (rt, rb, h, sides, pos, col, o) => add(new THREE.CylinderGeometry(rt, rb, h, sides, (o && o.segY) || 1), pos, col, o),
      ico: (r, detail, pos, col, o) => add(new THREE.IcosahedronGeometry(r, detail), pos, col, o),
      cone: (r, h, sides, pos, col, o) => add(new THREE.ConeGeometry(r, h, sides, 1), pos, col, o),
      raw: (g, pos, col, o) => add(g, pos, col, o),
      empty: () => list.length === 0,
      geo: () => merge(list),
      mesh: (o = {}) => { const m = new THREE.Mesh(merge(list), o.mat || MAT); m.castShadow = o.cast !== false; m.receiveShadow = true; return m; },
    };
    return api;
  }

  // ---------------------------------------------------------------- céu em degradê (com lua ou sol)
  function sky(S, { top, mid, low, glowDir, glowC, glow = 0.4 }) {
    const m = new THREE.Mesh(new THREE.SphereGeometry(350, 32, 16), new THREE.ShaderMaterial({
      side: THREE.BackSide, depthWrite: false, fog: false,
      uniforms: { top: { value: new THREE.Color(top) }, mid: { value: new THREE.Color(mid) }, low: { value: new THREE.Color(low) }, gc: { value: new THREE.Color(glowC || '#ffffff') }, gd: { value: new THREE.Vector3(...(glowDir || [0, 1, 0])).normalize() }, gk: { value: glow } },
      vertexShader: 'varying vec3 vD; void main(){ vD = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: `varying vec3 vD; uniform vec3 top, mid, low, gc, gd; uniform float gk;
        void main(){ vec3 d = normalize(vD); float y = d.y; float s = max(dot(d, gd), 0.0);
          vec3 c = mix(low, mid, smoothstep(-0.05, 0.08, y)); c = mix(c, top, smoothstep(0.08, 0.55, y));
          c += gc * gk * (pow(s, 6.0) * 0.4 + pow(s, 60.0) * 1.2);
          gl_FragColor = vec4(c, 1.0); }`,
    }));
    S.scene.add(m);
    return m;
  }

  // ---------------------------------------------------------------- pessoas (sem rosto)
  // figure({...}) -> { g, armL, armR } ; altura ~1,75 com escala 1. Braços: grupos com pivô no ombro (rot.x < 0 levanta para a frente).
  function figure(o = {}) {
    const seed = o.seed || 1, shirt = o.shirt || PAL.cotton, pants = o.pants || PAL.brown, skin = o.skin || PAL.skinA;
    const g = new THREE.Group(), b = B(seed);
    const coat = o.coat; // capa de chuva: longa, com capuz
    b.cyl(0.075, 0.085, 0.82, 6, [-0.1, 0.41, 0], coat ? PAL.boot : pants, { amt: 0.5 });
    b.cyl(0.075, 0.085, 0.82, 6, [0.1, 0.41, 0], coat ? PAL.boot : pants, { amt: 0.5 });
    if (coat) b.cyl(0.21, 0.3, 0.78, 7, [0, 0.82, 0], coat, { amt: 0.6, jit: 0.012 });
    b.cyl(0.2, 0.16, 0.6, 7, [0, 1.16, 0], coat || shirt, { amt: 0.6, jit: 0.01 });
    b.ico(0.13, 1, [0, 1.59, 0], skin, { amt: 0.3, jit: 0.008 });
    if (coat) b.ico(0.155, 1, [0, 1.62, -0.03], coat, { amt: 0.5, scale: [1, 0.95, 1.05], jit: 0.01 });
    if (o.hat === 'brim') { b.cyl(0.25, 0.25, 0.03, 9, [0, 1.69, 0], o.hatC || PAL.cottonDark, { amt: 0.5 }); b.cyl(0.11, 0.13, 0.13, 7, [0, 1.75, 0], o.hatC || PAL.cottonDark, { amt: 0.5 }); }
    if (o.hat === 'wrap') b.ico(0.15, 1, [0, 1.66, 0], o.hatC || PAL.cotton, { amt: 0.5, scale: [1, 0.6, 1] });
    if (o.skirt) b.cone(0.36, 0.95, 8, [0, 0.47, 0], o.skirt, { amt: 0.6, jit: 0.01 });
    const body = b.mesh(); g.add(body);
    const arm = (side) => {
      const p = new THREE.Group(); p.position.set(side * 0.24, 1.4, 0);
      const a = B(seed + side * 3);
      a.cyl(0.06, 0.055, 0.62, 6, [0, -0.31, 0], coat || shirt, { amt: 0.6 });
      a.ico(0.065, 0, [0, -0.64, 0], coat ? PAL.boot : skin, { amt: 0.3 });
      p.add(a.mesh()); g.add(p); return p;
    };
    const armL = arm(-1), armR = arm(1);
    armL.rotation.z = -0.12; armR.rotation.z = 0.12;
    return { g, armL, armR };
  }

  // ---------------------------------------------------------------- três molduras iguais (simétricas); a do meio com marcador "a licenciar"
  function paperTex(kind, w = 512, h = 640, seed = 1) {
    return K.canvasTex(w, h, (ctx) => {
      if (kind === 'placeholder') {
        ctx.fillStyle = '#8c8c88'; ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#a9a9a4'; ctx.lineWidth = 6;
        for (let i = -h; i < w; i += 46) { ctx.beginPath(); ctx.moveTo(i, h); ctx.lineTo(i + h, 0); ctx.stroke(); }
        ctx.fillStyle = '#efefe9'; ctx.fillRect(w * 0.08, h * 0.36, w * 0.84, h * 0.28);
        ctx.fillStyle = '#2a2a2a'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.font = `400 ${Math.round(w * 0.086)}px "Anton"`; ctx.letterSpacing = '2px';
        ctx.fillText('IMAGEM DE ARQUIVO', w / 2, h * 0.455); ctx.fillText('A LICENCIAR', w / 2, h * 0.545);
        return;
      }
      // papel neutro envelhecido com linhas finas (sem conteúdo histórico inventado)
      const gr = ctx.createRadialGradient(w / 2, h / 2, w * 0.1, w / 2, h / 2, w * 0.8);
      gr.addColorStop(0, '#efe2c2'); gr.addColorStop(1, '#cdb88e'); ctx.fillStyle = gr; ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = 'rgba(110,80,50,0.18)'; ctx.lineWidth = 2;
      for (let y = h * 0.1; y < h * 0.92; y += h * 0.045) { ctx.beginPath(); ctx.moveTo(w * 0.12, y); ctx.lineTo(w * (0.86 - 0.12 * K.hash(y, seed)), y); ctx.stroke(); }
    });
  }
  function frames({ w = 1.1, h = 1.4, gap = 0.35, depth = 0.08, border = 0.11, middle = 'placeholder', seed = 3 } = {}) {
    const g = new THREE.Group();
    const items = [];
    [-1, 0, 1].forEach((k) => {
      const f = new THREE.Group(); f.position.x = k * (w + gap);
      const b = B(seed + k);
      b.box(w, border, depth, [0, h / 2 - border / 2, 0], PAL.wood, { amt: 0.5 });
      b.box(w, border, depth, [0, -h / 2 + border / 2, 0], PAL.wood, { amt: 0.5 });
      b.box(border, h, depth, [-w / 2 + border / 2, 0, 0], PAL.wood, { amt: 0.5 });
      b.box(border, h, depth, [w / 2 - border / 2, 0, 0], PAL.wood, { amt: 0.5 });
      b.box(w, h, depth * 0.4, [0, 0, -depth * 0.35], PAL.woodLight, { amt: 0.4 });
      f.add(b.mesh());
      const tex = paperTex(k === 0 ? middle : 'paper', 512, Math.round(512 * (h - 2 * border) / (w - 2 * border)), seed + k);
      const pic = new THREE.Mesh(new THREE.PlaneGeometry(w - 2 * border, h - 2 * border), new THREE.MeshStandardMaterial({ map: tex, emissiveMap: tex, emissive: '#ffffff', emissiveIntensity: 0.12, roughness: 0.95 }));
      pic.position.z = 0.005; pic.receiveShadow = true; f.add(pic);
      g.add(f); items.push(f);
    });
    return { g, items };
  }

  // ---------------------------------------------------------------- vegetação e chão
  function palmGeo(seed, h = 6) {
    const b = B(seed), lean = (K.hash(seed, 2) - 0.5) * 0.5;
    const segs = 6;
    for (let i = 0; i < segs; i++) {
      const u = i / segs, y = u * h + h / segs / 2;
      b.cyl(0.13 - u * 0.04, 0.16 - u * 0.04, h / segs * 1.02, 6, [lean * u * u * h * 0.3, y, 0], PAL.trunk, { amt: 0.6, rot: [0, 0, -lean * u * 0.6] });
    }
    const top = [lean * h * 0.3, h, 0];
    for (let i = 0; i < 9; i++) {
      const a = (i / 9) * Math.PI * 2 + K.hash(seed, i) * 0.4, droop = 0.45 + K.hash(seed, i + 9) * 0.5, L = 2.2;
      b.box(0.5, 0.04, L, [top[0] + Math.cos(a) * L * 0.45, top[1] - droop * 0.5, top[2] + Math.sin(a) * L * 0.45], [PAL.leaf, PAL.forest], { amt: 1, rot: [droop, -a + Math.PI / 2, 0], jit: 0.04, seg: 2 });
    }
    b.ico(0.22, 0, top, PAL.trunk);
    return b.geo();
  }
  function treeGeo(seed, colour, s = 1) {
    const b = B(seed);
    b.cyl(0.12 * s, 0.18 * s, 1.6 * s, 5, [0, 0.8 * s, 0], PAL.trunk);
    b.ico(1.25 * s, 1, [0, 2.4 * s, 0], colour, { jit: 0.16 * s, scale: [1, 0.9, 1] });
    b.ico(0.8 * s, 1, [0.7 * s, 1.9 * s, 0.3 * s], colour, { jit: 0.1 * s });
    return b.geo();
  }
  // chão em grade triangulada, altura h(x,z) e cor col(x,z,y)
  function ground({ x0, x1, z0, z1, n = 60, m = 60, h, col, seed = 1, mat }) {
    const g = new THREE.PlaneGeometry(x1 - x0, z1 - z0, n, m); g.rotateX(-Math.PI / 2); g.translate((x0 + x1) / 2, 0, (z0 + z1) / 2);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i) + (K.hash(i, seed) - 0.5) * (x1 - x0) / n * 0.6, z = p.getZ(i) + (K.hash(i, seed + 1) - 0.5) * (z1 - z0) / m * 0.6;
      p.setXYZ(i, x, h(x, z), z);
    }
    const f = facet(g, (c, nn, i) => tone(col(c.x, c.z, c.y), i * 1.7 + seed, 1).multiplyScalar(1 + 0.12 * (nn.y - 0.8)));
    const mesh = new THREE.Mesh(f, mat || MAT); mesh.receiveShadow = true; mesh.castShadow = false; return mesh;
  }
  // texto pintado num plano (placa, régua): usa a fonte da base
  function label(text, { size = 0.2, color = PAL.ink, bg = null, pad = 0.3, emissive = 0.2 } = {}) {
    const px = 150, m = document.createElement('canvas').getContext('2d'); m.font = FONT;
    const wpx = Math.ceil(m.measureText(text).width + px * pad * 2), hpx = Math.ceil(px * (1.25 + pad));
    const tex = K.canvasTex(wpx, hpx, (ctx) => {
      if (bg) { ctx.fillStyle = bg; ctx.fillRect(0, 0, wpx, hpx); }
      ctx.font = FONT; ctx.fillStyle = color; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, wpx / 2, hpx / 2 + px * 0.06);
    });
    const u = size / px;
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(wpx * u, hpx * u), new THREE.MeshStandardMaterial({ map: tex, transparent: !bg, emissiveMap: tex, emissive: '#ffffff', emissiveIntensity: emissive, roughness: 0.9 }));
    mesh.receiveShadow = true; return mesh;
  }

  // ---------------------------------------------------------------- camadas do chão (correção 2): asfalto -> entulho ocre -> areia clara -> terra original
  const LAYERS = [
    { name: 'asfalto', y0: 0, y1: -0.28, col: '#3d4048' },
    { name: 'entulho', y0: -0.28, y1: -1.45, col: '#c98d3a' },
    { name: 'areia', y0: -1.45, y1: -2.55, col: '#f0dca6' },
    { name: 'terra', y0: -2.55, y1: -3.6, col: '#5a3a28' },
  ];
  // bloco de chão com um buraco retangular; as paredes internas mostram as camadas.
  // box = [x0,x1,z0,z1] área total; hole = [hx0,hx1,hz0,hz1]; floor = profundidade do fundo (positivo)
  function pitBlock({ box, hole, floor = 3.0, seed = 5, layers = LAYERS, rubbleBits = true }) {
    const b = B(seed);
    const [x0, x1, z0, z1] = box, [hx0, hx1, hz0, hz1] = hole;
    for (const L of layers) {
      const h = L.y0 - L.y1, y = (L.y0 + L.y1) / 2, o = { amt: L.name === 'asfalto' ? 0.35 : 0.9, jit: L.name === 'asfalto' ? 0 : 0.03, seg: 3, segY: 2 };
      b.box(x1 - x0, h, hz0 - z0, [(x0 + x1) / 2, y, (z0 + hz0) / 2], L.col, o);
      b.box(x1 - x0, h, z1 - hz1, [(x0 + x1) / 2, y, (hz1 + z1) / 2], L.col, o);
      b.box(hx0 - x0, h, hz1 - hz0, [(x0 + hx0) / 2, y, (hz0 + hz1) / 2], L.col, o);
      b.box(x1 - hx1, h, hz1 - hz0, [(hx1 + x1) / 2, y, (hz0 + hz1) / 2], L.col, o);
    }
    // fundo do buraco: terra original escura
    b.box(hx1 - hx0, 0.3, hz1 - hz0, [(hx0 + hx1) / 2, -floor - 0.15, (hz0 + hz1) / 2], '#4a3022', { amt: 1, jit: 0.04, seg: 4 });
    // pedaços de entulho saindo da parede (lê como entulho, não faixa lisa)
    if (rubbleBits) {
      const r = K.rng(seed);
      for (let i = 0; i < 46; i++) {
        const side = i % 4, u = r(), y = -0.4 - r() * 0.95, s = 0.07 + r() * 0.12;
        const p = side === 0 ? [K.lerp(hx0, hx1, u), y, hz0 + 0.02] : side === 1 ? [K.lerp(hx0, hx1, u), y, hz1 - 0.02] : side === 2 ? [hx0 + 0.02, y, K.lerp(hz0, hz1, u)] : [hx1 - 0.02, y, K.lerp(hz0, hz1, u)];
        b.ico(s, 0, p, ['#b8763a', '#d9a35c', '#9a8a7c', '#c76a4a'], { amt: 1 });
      }
    }
    return b.mesh();
  }
  // régua de profundidade amarela com números legíveis (marks em metros, ex.: [0, 0.5, 1, 1.5, 2, 2.5, 3])
  function ruler(len = 3, { width = 0.16, step = 0.5, big = true } = {}) {
    const pxPerM = 420, W = Math.round(width * pxPerM * (big ? 3.2 : 2.4)), H = Math.round(len * pxPerM);
    const tex = K.canvasTex(W, H, (ctx) => {
      const bw = Math.round(width * pxPerM);
      ctx.fillStyle = '#ffd21a'; ctx.fillRect(0, 0, bw, H);
      ctx.fillStyle = '#1b1b1b';
      for (let m = 0; m <= len + 1e-6; m += 0.1) {
        const y = Math.min(H - 3, Math.round(m * pxPerM)), major = Math.abs(m / step - Math.round(m / step)) < 1e-4;
        ctx.fillRect(0, y - (major ? 4 : 2), major ? bw : bw * 0.45, major ? 8 : 4);
      }
      // faixas alternadas a cada 0,5 m
      for (let m = 0; m < len; m += step * 2) { ctx.fillStyle = 'rgba(0,0,0,0.12)'; ctx.fillRect(bw * 0.55, m * pxPerM, bw * 0.45, step * pxPerM); }
      ctx.font = `400 ${Math.round(pxPerM * 0.17)}px "Anton"`; ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
      for (let m = step; m <= len + 1e-6; m += step) {
        if (Math.abs(m - 1.5) > 1e-3 && Math.abs(m - 3.0) > 1e-3) continue; // Short SH2: só os números falados (1,5 e 3)
        const txt = (Math.round(m * 10) / 10).toFixed(1).replace('.', ',');
        const y = m * pxPerM, tw = ctx.measureText(txt).width;
        ctx.fillStyle = '#ffd21a'; ctx.fillRect(bw + 6, y - pxPerM * 0.1, tw + 16, pxPerM * 0.2);
        ctx.fillStyle = '#111'; ctx.fillText(txt, bw + 14, y + 2);
      }
    });
    const w = W / pxPerM;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, len), new THREE.MeshStandardMaterial({ map: tex, transparent: true, alphaTest: 0.5, emissiveMap: tex, emissive: '#ffffff', emissiveIntensity: 0.35, roughness: 0.7 }));
    m.geometry.translate(w / 2 - width / 2, -len / 2, 0); // origem no topo da régua, centro da fita amarela
    m.receiveShadow = true; return m;
  }
  // lanterna de obra pendurada (luz quente real + corpo emissivo)
  function lantern(S, pos, { power = 30, color = '#ffb860', hang = 0.8, shadow = true } = {}) {
    const g = new THREE.Group(); g.position.set(...pos);
    const b = B(77);
    b.box(0.22, 0.04, 0.22, [0, 0.16, 0], PAL.iron, { amt: 0.3 });
    b.box(0.22, 0.04, 0.22, [0, -0.16, 0], PAL.iron, { amt: 0.3 });
    b.cyl(0.006, 0.006, hang, 4, [0, 0.16 + hang / 2, 0], PAL.iron, { amt: 0 });
    g.add(b.mesh());
    const glow = new THREE.Mesh(new THREE.IcosahedronGeometry(0.11, 0), new THREE.MeshStandardMaterial({ color: '#000000', emissive: color, emissiveIntensity: 6, flatShading: true }));
    g.add(glow);
    const l = new THREE.PointLight(color, power, 0, 2); l.castShadow = shadow; l.shadow.mapSize.setScalar(1024); l.shadow.bias = -0.002; l.shadow.radius = 4;
    g.add(l); S.scene.add(g);
    return { g, light: l };
  }
  // material que brilha (janela, luz de barco)
  const glowMat = (c, k = 2) => new THREE.MeshStandardMaterial({ color: '#000000', emissive: c, emissiveIntensity: k, flatShading: true });
  // reflexo facetado na água: pedaços planos do ponto de luz em direção à câmera
  function waterStreak(S, src, cam, { color = '#ffd9a0', len = 12, width = 0.8, n = 14, y = 0.02, k = 0.8, seed = 1 } = {}) {
    const dx = cam[0] - src[0], dz = cam[2] - src[2], d = Math.hypot(dx, dz), ux = dx / d, uz = dz / d, px = -uz, pz = ux;
    const g = new THREE.Group(); const r = K.rng(seed);
    for (let i = 0; i < n; i++) {
      const u = (i + r() * 0.6) / n, along = u * len, side = (r() - 0.5) * width * (0.6 + u * 1.4);
      const w = width * (0.5 + r() * 0.9) * (1 - u * 0.4), l = len / n * (0.6 + r() * 0.8);
      const geo = new THREE.BufferGeometry();
      const cx = src[0] + ux * along + px * side, cz = src[2] + uz * along + pz * side;
      const pts = [[-w / 2, -l / 2], [w / 2, -l / 2 + (r() - 0.5) * l * 0.5], [(r() - 0.5) * w * 0.4, l / 2]];
      const arr = [];
      for (const [a, bb] of pts) arr.push(cx + px * a + ux * bb, y, cz + pz * a + uz * bb);
      geo.setAttribute('position', new THREE.Float32BufferAttribute(arr, 3));
      const op = k * (1 - u) * (0.5 + r() * 0.5);
      g.add(new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color, transparent: true, opacity: op, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false })));
    }
    S.scene.add(g); return g;
  }

  window.QK = { FONT, PAL, tone, jitter, facet, merge, MAT, WET, B, sky, figure, frames, paperTex, palmGeo, treeGeo, ground, label, LAYERS, pitBlock, ruler, lantern, glowMat, waterStreak };
})();
