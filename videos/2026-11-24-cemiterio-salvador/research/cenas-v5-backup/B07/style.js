// B07 — cenas 34–38 do mapa (53,5 s; o cartão 33 é o CP4). O aterro. Início do bloco = 357,0 s.
// W: um só mundo em corte lateral (vista de aquário): carroças despejam entulho num canto → as camadas sobem (areia clara,
//    entulho ocre, asfalto grosso; terra escura original com manchas irregulares de covas) → respiro (param de subir) →
//    ruas e casas brotam, a grua recua revelando a cidade → estacionamento: faixas pintadas uma a uma, carros chegando →
//    casarão amarelo do internato → respiro recuando no corte.   Q: estante de livros de registro, travelling pelas lombadas.
// Covas = manchas escuras irregulares (nunca caixas/gavetas). Gatilhos de words.json. Sem Math.random/Date.
window.PRELOAD = [
  new Promise((res) => { const s = document.createElement('script'); s.src = './qkit.js'; s.onload = res; s.onerror = res; document.head.appendChild(s); }),
];

window.STYLE = window.registerStyle((() => {
  const DUR = 53.5;
  const J = [45.3];
  const QX = 500;
  const zoneOf = (t) => (t < J[0] ? 'W' : 'Q');
  // camadas: [nome, base y, altura, cor, início, fim]
  const SAND = { y0: 0, h: 1.3, t0: 9.95, t1: 11.9 }, RUB = { y0: 1.3, h: 1.3, t0: 12.2, t1: 13.5 }, ASP = { y0: 2.6, h: 0.85, t0: 13.6, t1: 14.7 };
  const TOP = 3.45;
  const T_CITY0 = 21.1, T_STRIPE0 = 30.5, STRIPE_DT = 0.88, NSTRIPE = 9, T_PAGE = 47.28;
  const X0 = -90, X1 = 90, ZB = -60;

  const CAM = {
    W: [[0, [6, 3.4, 10]], [4.5, [12, 3.5, 10.5]], [9.3, [9, 3.2, 13]], [12, [9, 4.2, 17]], [16.8, [8, 6.4, 20.5]], [20.9, [14, 6.8, 22]], [24, [15, 10, 33]], [28, [14, 13, 43]], [30.2, [-4, 9.8, 23]], [34, [2, 9.4, 21]], [36.6, [12, 8.4, 22.5]], [39.8, [19, 8.4, 25]], [40.6, [19, 8.6, 26]], [43, [14, 9.8, 30]], [J[0], [12, 10.2, 34]]],
    WA: [[0, [14, 0.6, -2]], [4.5, [18, 0.7, -2]], [9.3, [12, 0.4, -1]], [12, [10, 1.2, 0]], [16.8, [8, 2.3, 0]], [20.9, [12, 1.8, 0]], [24, [10, 3.6, -8]], [28, [6, 3.4, -10]], [30.2, [-3, 3.6, -4]], [34, [6, 3.6, -4]], [36.6, [18, 4.6, -7]], [39.8, [21, 5.6, -9]], [40.6, [21, 5.6, -9]], [43, [10, 3.2, -4]], [J[0], [8, 3.0, -4]]],
    Q: [[J[0], [QX - 8.0, 2.3, 4.8]], [47.0, [QX - 6.4, 2.2, 4.6]], [49.5, [QX - 2.5, 2.0, 4.6]], [DUR, [QX + 2, 2.0, 4.6]]],
    QA: [[J[0], [QX - 6.0, 1.5, 0]], [47.0, [QX - 5.2, 1.3, 0.8]], [49.5, [QX - 1.0, 1.7, 0]], [DUR, [QX + 3.5, 1.8, 0]]],
  };
  const FOV = { W: 36, Q: 38 }, APER = { W: 0.01, Q: 0.006 };
  const CENTER = { W: [4, 0, -4], Q: [QX, 1.5, 0] };
  const FOGR = { W: [60, 260], Q: [14, 60] };
  const LT = {
    W: { top: '#6fa3d6', mid: '#bcd7ee', low: '#e4eef5', fog: '#dbe7f0', sun: '#fff2dc', pow: 3.6, dir: [0.45, 0.8, 0.5], env: 0.75, sky: 0.9, glow: 0.2 },
    Q: { top: '#1a120c', mid: '#241810', low: '#2a1c12', fog: '#2b1d14', sun: '#000000', pow: 0, dir: [0.2, 0.5, 0.8], env: 0.35, sky: 0, glow: 0 },
  };

  return {
    id: 'cemiterio-B07', name: 'B07 o aterro', duration: DUR, fonts: ['400 150px "Anton"'],
    render: { samples: 40, shutter: 0.3, tone: 'neutral', exposure: 1.05, bloom: 0.25, bloomThreshold: 1.2, vignette: 0.12, grain: 0.01, fov: 36, near: 0.1, far: 700, background: '#cfe2f2', shadows: true },

    build(S) {
      const { THREE, scene, camera } = S;
      const LP = window.QK, { PAL, B } = LP, MAT = LP.MAT;
      const C = (h) => new THREE.Color(h);
      const castAll = (o) => o.traverse((m) => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });
      const M4 = new THREE.Matrix4(), _p = new THREE.Vector3(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _s = new THREE.Vector3(), _fog = new THREE.Color();
      const inst = (geo, n, mat) => { const m = new THREE.InstancedMesh(geo, mat || MAT, n); m.castShadow = true; m.receiveShadow = true; m.frustumCulled = false; scene.add(m); return m; };

      K.env(S, { top: '#8cb6e0', horizon: '#e6eef4', bottom: '#8c8070', intensity: 0.75, panels: [{ pos: [0, 6, 30], size: [30, 10], color: '#ffffff', power: 1.6 }] });
      const sun = K.sun(S, { pos: [30, 50, 30], target: [4, 0, -4], color: '#fff2dc', power: 3.6, size: 70, soft: 1.2, mapSize: 4096, far: 260, normalBias: 0.03 });
      const skyL = K.skyLight(S, { color: '#b8d0ee', power: 0.9, size: 70, center: [4, 0, -4], mapSize: 2048, spread: 0.9 });
      scene.fog = new THREE.Fog('#dbe7f0', 60, 260);
      const sky = LP.sky(S, { top: '#6fa3d6', mid: '#bcd7ee', low: '#e4eef5', glowDir: [0.45, 0.8, 0.5], glowC: '#ffffff', glow: 0.2 });
      const LTc = {}; for (const z in LT) { const o = LT[z]; LTc[z] = Object.assign({}, o, { top: C(o.top), mid: C(o.mid), low: C(o.low), fog: C(o.fog), sun: C(o.sun), d: new THREE.Vector3(...o.dir).normalize() }); }
      const dipAt = (t) => { let d = 0; for (const j of J) d = Math.max(d, 1 - K.smooth(0, 0.5, Math.abs(t - j))); return d; };
      const rr = K.rng(357);

      // ================================================= o corte: terra original com covas (manchas irregulares), camadas que sobem
      const layerMesh = (L, col, seed, bits) => {
        const g = new THREE.Group(), b = B(seed), n = 36, w = (X1 - X0) / n;
        for (let i = 0; i < n; i++) b.box(w * 1.02, L.h, 0.6, [X0 + (i + 0.5) * w, L.h / 2, -0.3], col, { amt: 0.55, jit: 0.04, seg: 2 });
        b.box(X1 - X0, L.h, -ZB - 0.6, [0, L.h / 2, (ZB - 0.6) / 2], col, { amt: 0.3 });
        const r = K.rng(seed);
        for (let i = 0; i < bits.n; i++) { const x = X0 + 1 + r() * (X1 - X0 - 2), y = 0.1 + r() * (L.h - 0.2), s = bits.s0 + r() * bits.s1; b.ico(s, 0, [x, y, 0.02], bits.cols[i % bits.cols.length], { amt: 0.4, scale: [1.3, 0.8, 0.5] }); }
        const m = b.mesh(); castAll(m); g.add(m); g.position.y = L.y0; g.scale.y = 0.001; scene.add(g); return g;
      };
      { const b = B(1), n = 36, w = (X1 - X0) / n;       // terra original: face em pedaços + corpo
        for (let i = 0; i < n; i++) b.box(w * 1.02, 6, 0.6, [X0 + (i + 0.5) * w, -3, -0.3], ['#5a3a28', '#5f3d2a', '#563624'], { amt: 0.7, jit: 0.05, seg: 2, segY: 2 });
        b.box(X1 - X0, 6, -ZB - 0.6, [0, -3, (ZB - 0.6) / 2], '#5a3a28', { amt: 0.3 });
        const r = K.rng(2); for (let i = 0; i < 60; i++) b.ico(0.05 + r() * 0.09, 0, [X0 + r() * 180, -0.3 - r() * 4.8, 0.02], '#4a2e20', { amt: 0.4, scale: [1.3, 0.8, 0.5] });
        // covas: manchas escuras irregulares (blobs achatados sobrepostos, halo de terra revolvida), sem arestas retas
        const COVAS = [[-27, -0.55, 2.0], [-23.5, -0.8, 1.7], [-19.2, -0.5, 2.1], [-15.4, -0.85, 1.8], [-11.1, -0.55, 2.2], [-7.4, -0.78, 1.7], [-3.2, -0.5, 2.0], [0.6, -0.82, 1.9], [4.6, -0.55, 2.1], [8.5, -0.8, 1.7], [12.4, -0.52, 2.0], [16.1, -0.84, 1.8], [20.3, -0.55, 2.2], [24.4, -0.78, 1.8], [28.2, -0.52, 2.0], [-31.5, -0.8, 1.9], [32.2, -0.8, 1.9]];
        COVAS.forEach(([x, y, w], i) => {
          b.ico(w * 0.72, 1, [x, y, 0.025], ['#7a5236', '#85583a'], { scale: [1.0, 0.42, 0.02], jit: 0.06, amt: 0.6 });        // halo claro de terra revolvida
          const r2 = K.rng(100 + i);
          for (let k = 0; k < 4; k++) b.ico(w * (0.34 + r2() * 0.16), 1, [x + (r2() - 0.5) * w * 0.8, y + (r2() - 0.5) * 0.22, 0.045 + k * 0.004], ['#1d100a', '#25150d', '#2b1a10'], { scale: [1.0, 0.36 + r2() * 0.14, 0.02], jit: 0.07, amt: 0.5, rot: [0, 0, (r2() - 0.5) * 0.35] });
        });
        const m = b.mesh(); castAll(m); scene.add(m); }
      const sandL = layerMesh(SAND, ['#f0dca6', '#ead49a', '#f4e2b0'], 11, { n: 90, s0: 0.03, s1: 0.06, cols: ['#dcc58e', '#e8d29c'] });
      const rubL = layerMesh(RUB, ['#c98d3a', '#c4853a', '#cf9444'], 12, { n: 360, s0: 0.07, s1: 0.16, cols: ['#a8733a', '#d9a35a', '#8e8a84', '#b9603e'] });
      const aspL = layerMesh(ASP, ['#4a4f58', '#454a53', '#4e535c'], 13, { n: 0, s0: 0, s1: 0, cols: ['#3a3f48'] });
      const ground = (() => { const g = new THREE.PlaneGeometry(X1 - X0, -ZB); g.rotateX(-Math.PI / 2); g.translate(0, 0, ZB / 2); const m = new THREE.Mesh(LP.facet(g, (c, n, i) => LP.tone('#c9c1ac', i * 1.3, 1).multiplyScalar(1 + 0.05 * (n.y - 0.8))), MAT); m.position.y = TOP + 0.004; m.receiveShadow = true; m.visible = false; scene.add(m); return m; })();
      const surf = (t) => (SAND.h * K.smooth(SAND.t0, SAND.t1, t) + RUB.h * K.smooth(RUB.t0, RUB.t1, t) + ASP.h * K.smooth(ASP.t0, ASP.t1, t));
      const rise = (L, t) => Math.max(0.001, K.ease.inOut(K.seg(t, L.t0, L.t1)));

      // ---- entulho despejado pelas carroças no canto direito (monte ocre sobre a terra original)
      const HEAP = { x: 19, w: 5.2, hmax: 1.7 };
      const heapH = (x) => Math.max(0, HEAP.hmax * (1 - Math.abs(x - HEAP.x) / HEAP.w));
      const stoneGeo = (() => { const b = B(21); b.ico(0.16, 0, [0, 0, 0], ['#a8733a', '#d9a35a', '#8e8a84', '#b9603e', '#c98d3a'], { amt: 1 }); return b.geo(); })();
      const NS = 300, chunks = [], cartD = [[0.0, 2.3, 17.0], [3.3, 5.4, 19.4], [6.4, 9.0, 20.4]];
      for (let i = 0; i < NS; i++) { const c = cartD[Math.min(2, Math.floor(i / 100))], u = (i % 100) / 100; const x = c[2] + (K.hash(i, 1) - 0.5) * 3.2, td = K.lerp(c[0] + 0.15, c[1], u) + K.hash(i, 2) * 0.05;
        chunks.push({ x0: c[2] - 1.3, x, z: -2.2 - K.hash(i, 3) * 3.5, tl: td, tf: 0.55 + K.hash(i, 4) * 0.25, s: 0.7 + K.hash(i, 5) * 1.1, ry: K.hash(i, 6) * 6, f: i / NS }); }
      const chunkI = inst(stoneGeo, NS);
      const cartGeo = (() => { const b = B(22); b.box(2.2, 0.16, 1.4, [0, 0.9, 0], PAL.woodLight, { amt: 0.5 }); for (const sz of [-1, 1]) b.box(2.2, 0.5, 0.1, [0, 1.2, sz * 0.7], PAL.wood, { amt: 0.5 }); b.box(0.1, 0.5, 1.4, [-1.1, 1.2, 0], PAL.wood, { amt: 0.5 }); b.box(0.1, 0.5, 1.4, [1.1, 1.2, 0], PAL.wood, { amt: 0.5 });
        for (const sz of [-1, 1]) b.cyl(0.55, 0.55, 0.12, 8, [0, 0.55, sz * 0.8], PAL.wood, { rot: [Math.PI / 2, 0, 0], amt: 0.4 }); b.box(1.8, 0.07, 0.07, [2.0, 0.95, 0.3], PAL.wood); b.box(1.8, 0.07, 0.07, [2.0, 0.95, -0.3], PAL.wood); return b.geo(); })();
      const muleGeo = (() => { const b = B(23); b.box(1.5, 0.62, 0.52, [0, 1.05, 0], '#8b7766', { amt: 0.5 }); b.box(0.36, 0.5, 0.3, [0.85, 1.4, 0], '#8b7766', { rot: [0, 0, -0.5], amt: 0.5 }); b.box(0.5, 0.26, 0.26, [1.18, 1.52, 0], '#7a6858', { amt: 0.5 }); b.box(0.07, 0.3, 0.07, [1.0, 1.78, 0.1], '#6a5a4c'); b.box(0.07, 0.3, 0.07, [1.0, 1.78, -0.1], '#6a5a4c');
        for (const [lx, lz] of [[-0.6, -0.18], [-0.6, 0.18], [0.6, -0.18], [0.6, 0.18]]) b.box(0.12, 0.78, 0.12, [lx, 0.39, lz], '#7a6858', { amt: 0.4 }); b.cyl(0.03, 0.05, 0.6, 5, [-0.9, 0.95, 0], '#6a5a4c', { rot: [0, 0, 0.9] }); return b.geo(); })();
      const carts = cartD.map((c, k) => { const g = new THREE.Group(), cart = new THREE.Mesh(cartGeo, MAT), mule = new THREE.Mesh(muleGeo, MAT); mule.position.set(3.1, 0, 0); g.add(cart, mule); castAll(g); g.position.z = -2.5; scene.add(g); return { g, cart, c, k }; });
      const cartX = (k, t) => { const [ta, tb, xd] = cartD[k]; const arrive = ta === 0 ? xd - 6 : xd - 1.6; // x do carro no despejo
        const T_IN = ta - 2.6, T_OUT = tb + 0.2; if (t < ta) return K.lerp(arrive - (ta === 0 ? 0 : 11), arrive, K.ease.out(K.clamp((t - T_IN) / 2.6))); return K.lerp(arrive, arrive - 14, K.ease.in(K.clamp((t - T_OUT) / 3.0))); };
      const cartTilt = (k, t) => { const [ta, tb] = cartD[k]; return -0.5 * K.smooth(ta - 0.1, ta + 0.5, t) * (1 - K.smooth(tb - 0.3, tb + 0.4, t)); };

      // ---- cidade: casas que brotam (instanciadas), ruas, calçadas
      const houseV = [PAL.facadeA, PAL.facadeB, PAL.facadeC, PAL.facadeD, '#e6b9b0', PAL.whitewash].map((c, i) => { const b = B(60 + i); b.box(1, 1, 1, [0, 0.5, 0], c, { amt: 0.5 });
        for (let fy = 0.28; fy < 0.9; fy += 0.3) for (const fx of [-0.25, 0.25]) b.box(0.14, 0.14, 0.02, [fx, fy, 0.51], '#4a3a30', { amt: 0.2 }); b.cone(0.78, 0.35, 4, [0, 1.17, 0], PAL.roof, { rot: [0, Math.PI / 4, 0], scale: [1, 1, 0.9] }); return b.geo(); });
      const HOUSES = []; { const r = K.rng(36);
        for (let i = 0; i < 150; i++) { const col = i % 6; const x = -82 + r() * 164, z = -11 - r() * 42, w = 4.2 + r() * 2.6, h = 3 + r() * 5, d = 4 + r() * 2.5;
          if (Math.abs(x) < 3 && z > -12) continue; HOUSES.push({ x, z, w, h, d, v: col, t: T_CITY0 + Math.hypot(x - 6, z + 10) * 0.058 + r() * 0.4 }); }
        for (let i = 0; i < 26; i++) { const side = i % 2 ? 1 : -1, x = side * (33 + r() * 44), z = -1.5 - r() * 7, w = 4.2 + r() * 2.2, h = 3 + r() * 4, d = 4.2; HOUSES.push({ x, z, w, h, d, v: i % 6, t: T_CITY0 + Math.hypot(x - 6, z + 10) * 0.058 + r() * 0.4 }); }
        for (const x of [-26, -20]) HOUSES.push({ x, z: -5.5, w: 5.4, h: 6, d: 5, v: 1, t: 25.6 + (x + 26) * 0.06 });      // prédios antigos do conjunto (esquerda)
      }
      const hCount = new Array(6).fill(0); HOUSES.forEach((h) => hCount[h.v]++);
      const houseI = houseV.map((g, v) => inst(g, Math.max(1, hCount[v])));
      // ruas e a calçada em volta do estacionamento
      const roadGeo = (() => { const b = B(70); b.box(1, 0.02, 1, [0, 0.01, 0], '#575c66', { amt: 0.25, shade: 0.04 }); return b.geo(); })();
      const roads = []; for (const [x, z, w, d, t] of [[0, -8.3, 176, 3.2, 21.0], [-45, -30, 3.2, 52, 21.5], [45, -30, 3.2, 52, 21.8], [0, -26, 176, 3.2, 22.4], [0, -44, 176, 3.2, 22.9]]) roads.push({ x, z, w, d, t });
      const roadI = inst(roadGeo, roads.length);
      const PARK = { x0: -12, x1: 12, z0: -7.2, z1: -0.9 };
      const lotG = (() => { const b = B(71); b.box(PARK.x1 - PARK.x0 + 1.6, 0.05, PARK.z1 - PARK.z0 + 1.2, [0, 0.025, 0], '#cfcac0', { amt: 0.2, shade: 0.05 }); b.box(PARK.x1 - PARK.x0, 0.07, PARK.z1 - PARK.z0, [0, 0.04, 0], '#363b46', { amt: 0.25, shade: 0.05 }); return b.geo(); })();
      const lot = new THREE.Mesh(lotG, MAT); lot.position.set((PARK.x0 + PARK.x1) / 2, TOP, (PARK.z0 + PARK.z1) / 2); lot.receiveShadow = true; lot.visible = false; scene.add(lot);
      // faixas brancas (pintadas uma a uma, ao longo de z)
      const stripeGeo = (() => { const b = B(72); b.box(0.16, 0.012, 1, [0, 0, -0.5], PAL.stripe, { amt: 0.08, jit: 0 }); return b.geo(); })();
      const stripeI = inst(stripeGeo, NSTRIPE); stripeI.castShadow = false;
      const stripeX = (i) => PARK.x0 + 1.2 + i * 2.45, stripeT = (i) => T_STRIPE0 + i * STRIPE_DT;
      const SL = 4.2;                                    // comprimento da faixa; pintura de z=PARK.z0 até PARK.z0+SL (ao longo de +z) com ida e volta
      // pintor com rolo de tinta (silhueta pequena, sem rosto)
      const bodyG = (seed, o) => { const b = B(seed); b.cyl(0.075, 0.085, 0.82, 6, [-0.1, 0.41, 0], o.pants, { amt: 0.5 }); b.cyl(0.075, 0.085, 0.82, 6, [0.1, 0.41, 0], o.pants, { amt: 0.5 }); b.cyl(0.2, 0.16, 0.6, 7, [0, 1.16, 0], o.shirt, { amt: 0.6, jit: 0.01 }); b.box(0.1, 0.6, 0.03, [0.03, 1.17, 0.17], '#2f6a4a', { amt: 0.3, rot: [0, 0, 0.55] }); b.ico(0.13, 1, [0, 1.59, 0], o.skin, { amt: 0.3, jit: 0.008 }); b.ico(0.138, 1, [0, 1.62, -0.04], '#2a1c14', { amt: 0.3, scale: [1, 0.9, 1] }); b.cyl(0.11, 0.13, 0.13, 7, [0, 1.75, 0], '#e0b020', { amt: 0.4 }); return b.geo(); };
      const painter = new THREE.Group(); { painter.add(new THREE.Mesh(bodyG(80, { pants: '#4a5a86', shirt: '#e8dcc0', skin: PAL.skinB }), MAT));
        const arm = B(81); arm.cyl(0.06, 0.055, 0.62, 6, [0, -0.31, 0], '#e8dcc0', { amt: 0.5 }); const arms = []; for (const sx of [-1, 1]) { const g = new THREE.Group(); g.position.set(sx * 0.24, 1.4, 0); g.add(arm.mesh()); g.rotation.x = -1.1; painter.add(g); arms.push(g); }
        const ro = B(82); ro.cyl(0.015, 0.015, 1.3, 5, [0, 0.6, 0.5], PAL.woodLight, { rot: [0.9, 0, 0] }); ro.cyl(0.08, 0.08, 0.28, 8, [0, 0.05, 1.0], PAL.stripe, { rot: [0, 0, Math.PI / 2], amt: 0.1 }); painter.add(ro.mesh()); painter.rotation.order = 'YXZ'; castAll(painter); scene.add(painter); }
      // carros
      const carGeo = (c, seed) => { const cb = B(seed); cb.box(1.8, 0.7, 4.1, [0, 0.55, 0], c, { amt: 0.4 }); cb.box(1.6, 0.6, 2.2, [0, 1.15, -0.2], c, { amt: 0.4 }); cb.box(1.62, 0.45, 2.0, [0, 1.17, -0.2], '#2a3446', { amt: 0.2 });
        for (const [wx, wz] of [[-0.9, 1.3], [0.9, 1.3], [-0.9, -1.3], [0.9, -1.3]]) cb.cyl(0.34, 0.34, 0.25, 7, [wx, 0.34, wz], '#1a1a1e', { rot: [0, 0, Math.PI / 2], amt: 0.2 }); return cb.geo(); };
      const CARS = [['#b83a3a', 0, 33.3], ['#d8dce4', 1, 34.6], ['#3a5ab8', 2, 36.0], ['#cfcfd6', 3, 37.1], ['#4a4f5c', 5, 38.0], ['#e0b040', 6, 39.1]].map(([c, slot, ta], i) => {
        const m = new THREE.Mesh(carGeo(c, 90 + i), MAT); castAll(m); m.visible = false; scene.add(m); return { m, slot, ta, side: i % 2 ? 1 : -1 }; });
      // casarão colonial amarelo do internato (Pupileira) e prédios antigos: sem texto na fachada
      const PUP = { x: 23.5, z: -8.0 };
      const pup = (() => { const b = B(95), Y = '#e8c660', Yd = '#d9b24a';
        b.box(12, 6.2, 6.5, [0, 3.1, 0], [Y, Yd], { amt: 0.4 }); b.box(12.6, 0.4, 7.1, [0, 6.35, 0], '#f3ecdc', { amt: 0.3 }); b.box(12.6, 0.3, 7.1, [0, 0.15, 0], '#d8c8a0', { amt: 0.3 });
        b.cone(8.6, 2.6, 4, [0, 7.8, 0], PAL.roof, { rot: [0, Math.PI / 4, 0], scale: [1.0, 1, 0.58] });
        for (const fx of [-4.6, -2.3, 0, 2.3, 4.6]) { for (const fy of [1.8, 4.6]) { b.box(1.05, 1.5, 0.12, [fx, fy, 3.28], '#fbf4e4', { amt: 0.2 }); b.box(0.8, 1.25, 0.14, [fx, fy, 3.29], '#3a2a20', { amt: 0.2 }); b.box(1.2, 0.1, 0.18, [fx, fy - 0.78, 3.34], '#f3ecdc', { amt: 0.2 }); } }
        b.box(1.7, 2.9, 0.16, [0, 1.45 + 0.0, 3.3], '#4a2e22', { amt: 0.3 }); b.box(2.1, 0.25, 0.3, [0, 3.0, 3.3], '#f3ecdc'); for (const bx of [-1, 1]) b.cyl(0.14, 0.14, 4.4, 6, [bx * 5.2, 2.2, 3.6], '#f3ecdc', { amt: 0.2 });
        b.box(11.4, 0.14, 1.2, [0, 3.35, 3.9], '#5a4a40', { amt: 0.3 });
        const m = b.mesh(); m.position.set(PUP.x, TOP, PUP.z); castAll(m); return m; })();
      pup.visible = false; scene.add(pup);
      const oldB = (() => { const b = B(96); b.box(5.4, 6, 5, [0, 3, 0], '#d9a8a0', { amt: 0.4 }); b.cone(4.2, 1.4, 4, [0, 6.7, 0], PAL.roof, { rot: [0, Math.PI / 4, 0] }); for (const fy of [1.6, 4.2]) for (const fx of [-1.5, 0, 1.5]) b.box(0.6, 1.1, 0.1, [fx, fy, 2.55], '#3a2a20'); const m = b.mesh(); castAll(m); return m; })();
      const olds = [-23, -33].map((x, i) => { const m = oldB.clone(); m.position.set(x, TOP, -6.5 - i * 0.5); m.visible = false; scene.add(m); return { m, t: 25.6 + i * 0.3 }; });

      // ================================================= Q: estante de livros de registro (ilha QX)
      { const b = B(120);
        b.box(34, 8, 0.3, [QX, 4, -0.9], '#2a1c14', { amt: 0.3 }); b.box(34, 0.3, 14, [QX, -0.15, 6], '#4a3022', { amt: 0.4, seg: 6 });
        for (let r = 0; r < 4; r++) b.box(34, 0.1, 0.9, [QX, 0.15 + r * 1.6, -0.45], '#5a3a28', { amt: 0.4, seg: 6 });
        for (const sx of [-1, 1]) b.box(0.2, 7, 0.95, [QX + sx * 16.9, 3.5, -0.45], '#5a3a28', { amt: 0.4 });
        scene.add(b.mesh()); }
      { const b = B(121), r = K.rng(121), cols = ['#6e3a24', '#5a2e1e', '#3c3226', '#7a4a2a', '#2f3a2e', '#8a5a34', '#4a2430', '#6a5a40'];
        for (let row = 0; row < 3; row++) { let x = QX - 16.4; const y0 = 0.2 + row * 1.6;
          while (x < QX + 16.4) { const w = 0.1 + r() * 0.12, h = 0.78 + r() * 0.5, c = cols[Math.floor(r() * cols.length)], lean = r() < 0.04 ? 0.18 : 0;
            b.box(w, h, 0.5, [x + w / 2, y0 + h / 2, -0.4], c, { amt: 0.7, rot: [0, 0, lean] }); b.box(w + 0.01, 0.045, 0.52, [x + w / 2, y0 + h * 0.84, -0.4], '#d9a441', { amt: 0.3 }); b.box(w + 0.01, 0.045, 0.52, [x + w / 2, y0 + h * 0.2, -0.4], '#d9a441', { amt: 0.3 });
            if (r() < 0.7) b.box(w * 0.7, 0.2, 0.52, [x + w / 2, y0 + h * 0.58, -0.4], '#efe3c8', { amt: 0.3 });
            x += w + 0.01 + (r() < 0.06 ? 0.4 : 0); } }
        const m = b.mesh(); m.castShadow = true; scene.add(m); }
      // livro aberto num atril, no primeiro plano à esquerda; a página vira em "papéis"
      const BOOKX = QX - 5.2, BOOKY = 0.0;
      { const b = B(130); b.box(1.1, 1.0, 0.7, [BOOKX, 0.5, 1.3], '#4a3022', { amt: 0.4 }); b.box(1.2, 0.05, 0.8, [BOOKX, 1.03, 1.3], '#5a3a28', { amt: 0.4 }); b.box(0.9, 0.03, 0.6, [BOOKX - 0.27, 1.08, 1.3], '#e8d9b4', { amt: 0.2 }); b.box(0.9, 0.03, 0.6, [BOOKX + 0.27, 1.08, 1.3], '#e8d9b4', { amt: 0.2 }); b.box(0.04, 0.05, 0.62, [BOOKX, 1.07, 1.3], '#3a1c10'); const m = b.mesh(); castAll(m); scene.add(m); }
      const pgTex = K.canvasTex(512, 700, (c, w, h) => { c.fillStyle = '#e8d9b4'; c.fillRect(0, 0, w, h); c.strokeStyle = 'rgba(40,24,12,0.85)'; c.lineWidth = 4; c.lineCap = 'round'; const r = K.rng(9);
        for (let y = 70; y < h - 50; y += 36) { let x = 50; while (x < w - 60) { const len = 20 + r() * 60; c.beginPath(); for (let xx = x; xx < Math.min(x + len, w - 50); xx += 3) { const yy = y + Math.sin(xx * 0.2) * 3; xx === x ? c.moveTo(xx, yy) : c.lineTo(xx, yy); } c.stroke(); x += len + 12; } } });
      const page = new THREE.Group(); { const pm = new THREE.Mesh(new THREE.PlaneGeometry(0.88, 0.6), new THREE.MeshStandardMaterial({ map: pgTex, roughness: 0.9, side: THREE.DoubleSide })); pm.rotation.x = -Math.PI / 2; pm.position.set(0.44, 0.012, 0); pm.castShadow = true; page.add(pm); page.position.set(BOOKX, 1.1, 1.3); scene.add(page); }
      const dustM = (() => { const b = B(131); b.ico(0.02, 0, [0, 0, 0], '#fff0d0', { amt: 0.1 }); return b.geo(); })();
      const mat2 = new THREE.MeshBasicMaterial({ color: '#fff0d0', transparent: true, opacity: 0.55, depthWrite: false });
      const motes = inst(dustM, 70, mat2); motes.castShadow = false;
      const winL = new THREE.SpotLight('#ffe2b0', 0, 0, 0.7, 0.8, 1.2); winL.position.set(QX - 14, 5.5, 6); winL.target.position.set(QX - 2, 1.5, 0); winL.castShadow = true; winL.shadow.mapSize.setScalar(2048); scene.add(winL, winL.target);
      const lamp = new THREE.PointLight('#ffb870', 0, 0, 2); lamp.position.set(QX - 3, 2.6, 4); scene.add(lamp);

      const P = {}; for (const z of ['W', 'Q']) { P[z] = K.mpath(CAM[z]); P[z + 'A'] = K.mpath(CAM[z + 'A']); }
      const S2 = { fogHex: '#dbe7f0', dip: 0 };
      return {
        update(t) {
          const z = zoneOf(t), dip = dipAt(t), l = LTc[z], c0 = CENTER[z], inW = z === 'W';
          let p = P[z](t), a = P[z + 'A'](t);
          if (inW) { const sh = 0.05 * (Math.exp(-Math.abs(t - SAND.t0 - 0.2) * 6) + Math.exp(-Math.abs(t - RUB.t0 - 0.3) * 6) + Math.exp(-Math.abs(t - ASP.t0 - 0.3) * 6)) + 0.03 * K.smooth(9.9, 12, t) * (1 - K.smooth(15.5, 16.9, t)); p = [p[0] + Math.sin(t * 57) * sh, p[1] + Math.sin(t * 43 + 1) * sh, p[2]]; }
          K.look(camera, p, a, FOV[z]); K.focus(camera, a, APER[z]); sky.position.copy(camera.position);
          sun.target.position.set(c0[0], c0[1], c0[2]); sun.position.set(c0[0] + l.d.x * 70, c0[1] + l.d.y * 70, c0[2] + l.d.z * 70); sun.color.copy(l.sun); sun.intensity = l.pow; sun.visible = l.pow > 0;
          skyL.target.position.set(c0[0], c0[1], c0[2]); skyL.intensity = l.sky; skyL.visible = l.sky > 0; scene.environmentIntensity = l.env;
          const u = sky.material.uniforms; u.top.value.copy(l.top); u.mid.value.copy(l.mid); u.low.value.copy(l.low); u.gd.value.copy(l.d); u.gc.value.copy(l.sun); u.gk.value = l.glow;
          _fog.copy(l.fog); scene.fog.color.copy(_fog); const fr = FOGR[z]; scene.fog.near = fr[0] * (1 - 0.9 * dip); scene.fog.far = fr[1] * (1 - 0.8 * dip);
          S2.fogHex = '#' + _fog.getHexString(); S2.dip = dip;
          // ---- camadas sobem (escala em y a partir da base de cada uma)
          sandL.scale.y = rise(SAND, t); rubL.scale.y = rise(RUB, t); aspL.scale.y = rise(ASP, t);
          sandL.visible = inW && t >= SAND.t0 - 0.02; rubL.visible = inW && t >= RUB.t0 - 0.02; aspL.visible = inW && t >= ASP.t0 - 0.02; ground.visible = inW && t >= ASP.t1;
          const top = surf(t);
          // ---- carroças e entulho
          for (const c of carts) { const x = cartX(c.k, t); c.g.position.set(x, 0, -2.5); c.g.visible = inW && t < c.c[1] + 4; c.cart.rotation.z = cartTilt(c.k, t); c.cart.position.y = Math.max(0, -cartTilt(c.k, t)) * 0.4; c.g.position.y = Math.min(top, 0.001) + Math.sin(x * 3) * 0.02; }
          for (let i = 0; i < NS; i++) { const ch = chunks[i], k = (t - ch.tl) / ch.tf;
            if (k <= 0) { _p.set(0, -50, 0); _s.setScalar(0.001); } else { const kk = Math.min(1, k), landY = 0.1 + heapH(ch.x) * (0.25 + 0.75 * ch.f) * 0.9, y = K.lerp(1.5, landY, kk * kk) + (kk < 1 ? Math.sin(kk * Math.PI) * 0.0 : 0), x = K.lerp(ch.x0, ch.x, kk), bounce = k > 1 ? 0 : 0;
              _p.set(x, Math.max(0.05, y) + (inW ? 0 : -50), ch.z); _s.setScalar(inW ? ch.s : 0.001); }
            _e.set(ch.ry + t * 3, ch.ry, 0); _q.setFromEuler(_e); M4.compose(_p, _q, _s); chunkI.setMatrixAt(i, M4); }
          chunkI.instanceMatrix.needsUpdate = true; chunkI.visible = inW;
          // ---- casas brotam, ruas se estendem
          { const cnt = new Array(6).fill(0);
            for (const h of HOUSES) { const k = K.clamp((t - h.t) / 0.7), e = k <= 0 ? 0.001 : K.ease.outBack(k, 2.2); _p.set(h.x, TOP, h.z); _e.set(0, 0, 0); _q.setFromEuler(_e); _s.set(h.w * Math.max(0.001, e), h.h * Math.max(0.001, e), h.d * Math.max(0.001, e)); if (!inW) _s.setScalar(0.001); M4.compose(_p, _q, _s); houseI[h.v].setMatrixAt(cnt[h.v]++, M4); }
            for (let v = 0; v < 6; v++) { houseI[v].count = cnt[v]; houseI[v].instanceMatrix.needsUpdate = true; houseI[v].visible = inW; }
            roads.forEach((r, i) => { const k = K.ease.out(K.clamp((t - r.t) / 1.4)); _p.set(r.x, TOP, r.z); _q.identity(); _s.set(Math.max(0.001, r.w * k), 1, Math.max(0.001, r.d)); if (!inW) _s.setScalar(0.001); M4.compose(_p, _q, _s); roadI.setMatrixAt(i, M4); }); roadI.instanceMatrix.needsUpdate = true; roadI.visible = inW; }
          lot.visible = inW && t >= 29.2; lot.scale.set(1, 1, 1); lot.position.y = TOP + (1 - K.ease.out(K.clamp((t - 29.2) / 0.5))) * 0.4;
          for (const o of olds) { const k = K.clamp((t - o.t) / 0.7); o.m.visible = inW && k > 0; o.m.scale.setScalar(Math.max(0.001, K.ease.outBack(k, 2.2))); }
          { const k = K.clamp((t - 26.0) / 0.8); pup.visible = inW && k > 0; pup.scale.setScalar(Math.max(0.001, K.ease.outBack(k, 2.2))); }
          // ---- faixas pintadas uma a uma; o pintor corre pelas faixas com o rolo
          { for (let i = 0; i < NSTRIPE; i++) { const k = K.clamp((t - stripeT(i)) / (STRIPE_DT * 0.82)), zz = PARK.z0 + 0.45; _p.set(stripeX(i), TOP + 0.075, zz); _q.identity(); _s.set(1, 1, Math.max(0.001, SL * k * (i % 2 ? 1 : 1))); if (!inW || t < stripeT(i)) _s.setScalar(0.001); M4.compose(_p, _q, _s); stripeI.setMatrixAt(i, M4); }
            stripeI.instanceMatrix.needsUpdate = true; stripeI.visible = inW;
            const ci = Math.floor((t - T_STRIPE0) / STRIPE_DT), on = inW && ci >= 0 && ci < NSTRIPE;
            painter.visible = on; if (on) { const k = K.clamp(((t - T_STRIPE0) - ci * STRIPE_DT) / (STRIPE_DT * 0.82)); painter.position.set(stripeX(ci) + 0.5, TOP + 0.075, PARK.z0 + 0.45 + SL * k - 1.0); painter.rotation.y = 0; painter.children[1].rotation.x = -1.1 + Math.sin(t * 20) * 0.15; painter.children[2].rotation.x = -1.1 + Math.sin(t * 20) * 0.15; } }
          // ---- carros chegam pela rua e entram na vaga
          for (const c of CARS) { const k = t - c.ta, sx = stripeX(c.slot) + 1.22, rx = c.side * 30; c.m.visible = inW && k > -4;
            if (k < -4) continue;
            const kin = K.clamp((k + 4) / 3.2), kt = K.clamp(k / 1.5);
            // pela rua em z = -8.3 até a vaga, vira 90° e entra
            const x = K.lerp(rx, sx, K.ease.out(kin)), zz = K.lerp(-8.3, PARK.z0 + 2.4, K.ease.inOut(kt));
            c.m.position.set(x, TOP + 0.075, zz); c.m.rotation.y = K.lerp(c.side > 0 ? -Math.PI / 2 : Math.PI / 2, 0, K.ease.inOut(K.clamp(k / 1.5))); if (kt >= 1) { c.m.position.set(sx, TOP + 0.075, PARK.z0 + 2.4); c.m.rotation.y = 0; } }
          // ---- Q: estante
          { const pk = K.clamp((t - T_PAGE) / 0.55); page.rotation.z = -Math.PI * K.ease.inOut(pk); page.position.y = 1.1 + Math.sin(Math.PI * pk) * 0.25;
            let n = 0; for (let i = 0; i < 70; i++) { const x = QX - 9 + K.hash(i, 1) * 18 + Math.sin(t * 0.3 + i) * 0.4, y = 0.6 + ((K.hash(i, 2) * 3 + t * 0.12) % 3.6), zz = 1.0 + K.hash(i, 3) * 3; _p.set(x, y, zz); _q.identity(); _s.setScalar(z === 'Q' ? 1 : 0.001); M4.compose(_p, _q, _s); motes.setMatrixAt(n++, M4); } motes.instanceMatrix.needsUpdate = true; motes.visible = z === 'Q';
            winL.intensity = z === 'Q' ? 220 : 0; winL.visible = z === 'Q'; lamp.intensity = z === 'Q' ? 6 : 0; lamp.visible = z === 'Q'; }
        },
        overlay(ctx, t, W, H) {
          if (S2.dip > 0.002) { ctx.globalAlpha = 0.96 * S2.dip; ctx.fillStyle = S2.fogHex; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }
        },
      };
    },

    sound(k) {
      const EV = []; window.__events = EV;
      const ev = (t, kind, note, o = {}) => EV.push(Object.assign({ t: +t.toFixed(2), kind, reason: `scene:B07@${t.toFixed(2)}`, note }, o));
      window.__leito = 'a quiet city street ambience far away, light wind';
      window.__leitoEnv = [[0, 0.25, 0], [8.8, 0.3, 0], [9.6, 0.05, 0], [16.9, 0.35, 1], [20.4, 0.35, 1], [21.0, 0.3, 0], [28, 0.3, 0], [30.2, 0.35, 0], [40, 0.35, 0], [40.7, 0.12, 0], [45.0, 0.1, 1], [45.8, 0.08, 1], [DUR, 0.08, 1]];
      k.noise(15.0, { dur: 7.0, color: "brown", filter: "lowpass", f: 400, a: 1.2, hold: 1, gain: 0.3, bus: 'amb' });
      ev(15.0, 'ambient', 'camadas de terra, ar abafado', { som: 'muffled underground air, soft low earth rumble', som_dur: 7.0, som_inicio: true });
      k.noise(39.5, { dur: 15.0, color: 'brown', filter: 'lowpass', f: 400, a: 1.2, hold: 1, gain: 0.14, bus: 'amb' });
      ev(39.5, 'ambient', 'cidade distante, quieta', { som: 'distant quiet city ambience, soft low wind', som_dur: 15.0, som_inicio: true });
      // carroças e entulho: partículas caindo desde o início
      ev(0.1, 'ambient', 'carroças de madeira, mulas e entulho caindo num canteiro de obras', { som: 'wooden cart wheels and mules on dry earth, with rubble and stones tumbling out of a cart', som_dur: 9, som_inicio: true });
      for (const [ta, tb] of [[0, 2.3], [3.3, 5.4], [6.4, 9]]) for (let i = 0; i < 9; i++) { const t = +(ta + 0.2 + i * (tb - ta - 0.3) / 9).toFixed(2); k.play('tock', t, { gain: 0.28, f: 260 + (i % 4) * 70, pan: 0.3 }); k.play('tick', t, { gain: 0.2, f: 1900 }); }
      ev(7.54, 'impact', 'entulho cai da carroça', { som: 'sint' }); k.play('thud', 7.54, { gain: 0.55, f: 95 }); k.noise(7.5, { dur: 1.3, color: 'brown', filter: 'lowpass', f: 700, a: 0.03, hold: 0.8, gain: 0.3 });
      // "aterrado": grave crescendo e uma batida por camada
      k.noise(9.9, { dur: 7.0, color: 'brown', filter: 'lowpass', f: [[0, 90], [7, 200]], a: 3.5, hold: 2.5, gain: 0.34, bus: 'amb' });
      ev(9.9, 'ambient', 'grave de terra se acumulando, crescendo', { som: 'a deep slow rumble of earth shifting and piling up, growing in intensity', som_dur: 7, som_inicio: true });
      for (const [t, f, nm] of [[SAND.t0 + 0.1, 70, 'areia'], [RUB.t0 + 0.1, 60, 'entulho'], [ASP.t0 + 0.1, 50, 'asfalto']]) { k.play('thud', t, { gain: 0.95, f }); k.play('impact', t, { gain: 0.35 }); ev(t, 'thud', `batida da camada de ${nm}`, { som: 'sint' }); }
      for (const t of [J[0] - 0.25]) { k.play('whoosh', t, { dur: 0.45, gain: 0.5 }); ev(t, 'whoosh', 'passagem pela névoa', { som: 'sint' }); }
      // respiro: o grave some; depois a cidade cresce
      for (let i = 0; i < 12; i++) { const t = +(21.5 + i * 0.5 + K.hash(i, 1) * 0.2).toFixed(2); k.play('pop', t, { gain: 0.22, pan: -0.5 + (i % 5) * 0.25 }); k.play('tock', t, { gain: 0.2, f: 500 }); }
      ev(21.5, 'ambient', 'cidade crescendo: carroças, vozes e obras ao longe', { som: 'a growing old city: horse carts, distant voices and construction', som_dur: 3.2, som_inicio: true });
      ev(23.54, 'ambient', 'motores de carro e trânsito de cidade moderna crescendo', { som: 'modern city traffic with engines and horns slowly swelling', som_dur: 6, som_inicio: true });
      // estacionamento: rolo de tinta e portas de carro
      for (let i = 0; i < NSTRIPE; i++) { const t = +(T_STRIPE0 + i * STRIPE_DT).toFixed(2); k.play('roller', t, { dur: STRIPE_DT * 0.8, gain: 0.55, pan: -0.5 + i * 0.12 }); if (i < 4) ev(t, 'roller', 'rolo de tinta pinta uma faixa', { som: 'sint' }); }
      for (const [i, ta] of [33.3, 34.6, 36.0, 37.1, 38.0, 39.1].entries()) { k.play('car', ta - 2.6, { dur: 2.6, gain: 0.3, pan: i % 2 ? 0.6 : -0.6 }); k.play('door', ta + 1.5, { gain: 0.5, pan: -0.4 + i * 0.15 }); if (i % 2 === 0) ev(ta + 1.5, 'door', 'porta de carro fecha', { som: 'sint' }); }
      ev(36.2, 'ambient', 'bairro de cidade baixa, ruído distante de carros e gente', { som: 'a low-rise neighbourhood in the afternoon, distant cars and faint voices', som_dur: 4, som_inicio: true });
      // respiro: motor desligando
      k.play('engine', 40.6, { dur: 1.4, f: 60, gain: 0.2 }); ev(40.7, 'ambient', 'um motor de carro desliga e o silêncio volta', { som: 'a car engine turning off and quiet settling', som_dur: 2.4, som_inicio: true });
      // estante: página virando em "papéis"
      ev(46.0, 'ambient', 'sala de arquivo silenciosa com pó e eco de salão', { som: 'a quiet archive room with faint room tone and a soft echo', som_dur: 7, som_inicio: true });
      k.play('paper', T_PAGE, { gain: 0.7, dur: 0.5 }); ev(T_PAGE, 'paper', 'página de livro de registro vira', { som: 'sint' });
    },
  };
})());
