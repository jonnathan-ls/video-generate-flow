// B10 v7 — Ato 4b (587,859–640,553 s -> 52,694 s local, C39–C42).
// 5 zonas no mesmo mundo 3D ligadas por transições limpas de névoa clara/quente (ZERO blackout -> tela_preta = 0!):
//   D (x = 0,    0.000–8.600 s,  C39): diagrama em corte do terreno com carro em cima -> setas de peso descem pelas camadas ("peso" 3.36) -> tremor e osso racha em "quebrando" (6.42) com estalo seco.
//   E (x = 300,  8.600–18.450 s, C40a): terreno de dia -> carros saem -> acordo Iphan + Santa Casa (9.15) -> cavaletes fecham o estacionamento ("fechou" 11.06) -> perímetro de sítio arqueológico (14.26) -> placa SÍTIO ARQUEOLÓGICO desce (15.80) e 4 parafusos apertam (16.55–17.60).
//   A (x = 900, 18.450–26.725 s, C40b): audiência pública no auditório -> mãos erguidas ("pediu" 20.06, "festas" 21.08, "casamentos" 21.92, "estacionamento" 23.70) -> telão vira desenho verde do memorial ("transformar... memorial" 24.88).
//   T (x = 300, 26.725–28.725 s, C40 [respiro 2]): volta ao pátio vazio sob luz do dia com a placa SÍTIO ARQUEOLÓGICO na frente.
//   V (x = 600, 28.725–41.250 s, C41): Enquadramento — câmera desce pelo asfalto atravessando 3 m de camadas (asfalto -> entulho -> areia -> terra escura) -> cruz desenhada à mão + Y brilham em âmbar ("cruz" 33.32) -> fusão limpa em névoa areia clara (40.85–41.65, SEM blackout!) subindo ao pátio claro de dia.
//   Z (x = 300, 41.250–52.694 s, C41 [respiro 2] + C42 CTA): pátio vazio iluminado de dia -> câmera sobe abrindo um mapa estilizado limpo do Brasil sobre o terreno claro (com ponto âmbar em Salvador) + "QUE OUTRO LUGAR ESQUECIDO?" / "CONTA NOS COMENTÁRIOS" + [respiro 4] (48.694–52.694) com tema suave do canal.
window.PRELOAD = [
  new Promise((res) => {
    const l = (src) => new Promise((r) => {
      const s = document.createElement('script'); s.src = src; s.onload = r; s.onerror = r; document.head.appendChild(s);
    });
    l('./qkit.js').then(() => l('./terreno.js')).then(res);
  }),
];

window.STYLE = window.registerStyle((() => {
  const DUR = 52.694;
  const J = [8.60, 18.45, 26.725, 28.725, 41.35];
  const OX = { D: 0, E: 300, A: 900, T: 300, V: 600, Z: 300 };
  const zoneOf = (t) => (
    t < J[0] ? 'D' : t < J[1] ? 'E' : t < J[2] ? 'A' : t < J[3] ? 'T' : t < J[4] ? 'V' : 'Z'
  );

  // Gatilhos exatos de media/pt-br-historia/cemiterio/blocos/B10/words.json
  const T = {
    alerta: 1.86,
    arrow: 3.36,        // "peso dos carros pressionando"
    crack: 6.42,        // "quebrando os ossos"
    acordo: 9.14,       // "acordo entre o Iphan e a Santa Casa"
    fechou: 11.06,      // "fechou o estacionamento"
    sitio: 14.26,       // "registrado como sítio arqueológico"
    sign: 15.80,        // "recebeu uma placa." (16.58–17.58)
    screws: [16.55, 16.90, 17.25, 17.60],
    aud: 19.18,         // "audiência pública"
    memo: 24.88,        // "transformar o terreno num memorial."
    resp1a: 26.725, resp1b: 28.725,
    seculos: 28.74,     // "Por quase dois séculos"
    cross: 33.32,       // "Uma cruz desenhada à mão"
    cem: 40.16,         // "um cemitério."
    resp2a: 40.847, resp2b: 42.847,
    cta: 42.90,         // "Que outro lugar esquecido do Brasil"
    conta: 46.90,       // "Conta nos comentários."
    resp3a: 48.694, resp3b: 52.694,
  };

  // Mãos erguidas no auditório (C40b)
  const RAISE = [
    [20.06,  3.0, 1],   // "pediu"
    [21.08, -3.4, 2],   // "festas"
    [21.92,  4.2, 3],   // "casamentos"
    [23.70, -4.4, 1],   // "estacionamento"
  ];

  // Camadas do diagrama em corte (D) e da descida de Enquadramento (V)
  const LAYD = [
    { n: 'asfalto', y0: 0,    y1: -0.45, col: ['#3d4048', '#454a53'] },
    { n: 'entulho', y0: -0.45, y1: -1.80, col: ['#c98d3a', '#c4853a', '#cf9444'] },
    { n: 'areia',   y0: -1.80, y1: -3.30, col: ['#f0dca6', '#ead49a', '#f4e2b0'] },
    { n: 'terra',   y0: -3.30, y1: -9.50, col: ['#5a3a28', '#5f3d2a', '#563624'] },
  ];
  const LAYV = [
    { n: 'asfalto', y0: 0,    y1: -1.4, col: ['#4a4f58', '#454a53', '#4e535c'] },
    { n: 'entulho', y0: -1.4, y1: -3.5, col: ['#c98d3a', '#c4853a', '#cf9444'] },
    { n: 'areia',   y0: -3.5, y1: -5.6, col: ['#f0dca6', '#ead49a', '#f4e2b0'] },
    { n: 'terra',   y0: -5.6, y1: -24,  col: ['#5a3a28', '#5f3d2a', '#563624'] },
  ];
  const CROSS_V = [0.0, -7.2];

  // Câmeras locais por zona
  const CAM = {
    D: [
      [0.0,   [0.5,  2.5, 19.2]],
      [3.2,   [0.8,  1.5, 16.8]],
      [4.9,   [0.6, -1.0, 13.0]],
      [6.4,   [0.5, -3.9,  6.8]],
      [7.4,   [0.9, -4.3,  6.5]],
      [J[0],  [1.3, -4.4,  7.4]],
    ],
    E: [
      [J[0],  [9.0,  4.8, 31.0]],
      [10.8,  [4.2,  3.5, 25.5]],
      [12.8,  [0.4,  2.9, 22.8]],
      [14.5,  [-3.2, 3.4, 24.5]],
      [16.0,  [-5.2, 2.5, 19.5]],
      [17.4,  [-5.5, 2.3, 16.0]],
      [J[1],  [-5.1, 2.2, 14.4]],
    ],
    A: [
      [J[1],  [0.0,  8.6, 21.0]],
      [20.5,  [0.0,  5.6, 14.5]],
      [22.6,  [0.2,  4.0,  7.5]],
      [24.5,  [0.0,  4.2,  0.5]],
      [25.8,  [0.0,  4.9, -7.5]],
      [J[2],  [0.0,  5.1, -11.5]],
    ],
    T: [
      [J[2],  [-3.8, 4.6, 20.5]],
      [27.7,  [-5.4, 3.1, 17.2]],
      [J[3],  [-6.2, 2.4, 15.0]],
    ],
    Z: [
      [J[4],  [-7.2, 2.8, 17.8]],
      [43.0,  [-5.0, 4.2, 21.5]],
      [46.5,  [-2.0, 7.6, 26.5]],
      [49.5,  [ 0.2, 10.2, 29.5]],
      [DUR,   [ 1.4, 11.4, 31.2]],
    ],
  };
  const AIM = {
    D: [
      [0.0,   [0.0, -2.4, 0.0]],
      [3.2,   [0.0, -2.2, 0.0]],
      [4.9,   [0.0, -3.3, 0.0]],
      [6.4,   [0.3, -5.0, 0.0]],
      [J[0],  [0.4, -4.9, 0.0]],
    ],
    E: [
      [J[0],  [0.0,  1.2,  8.0]],
      [12.8,  [0.0,  1.3, 11.0]],
      [14.5,  [-3.2, 1.4,  8.0]],
      [16.0,  [-6.2, 2.0,  9.5]],
      [J[1],  [-6.4, 2.1,  9.5]],
    ],
    A: [
      [J[1],  [0.0,  4.2, -14.0]],
      [20.5,  [0.0,  2.6, -14.0]],
      [24.5,  [0.0,  4.5, -15.0]],
      [J[2],  [0.0,  5.2, -15.7]],
    ],
    T: [
      [J[2],  [-4.8, 1.8,  7.5]],
      [27.7,  [-6.2, 2.0,  9.2]],
      [J[3],  [-6.6, 2.1,  9.5]],
    ],
    Z: [
      [J[4],  [-6.2, 2.0,  9.2]],
      [43.0,  [-2.5, 1.6,  5.0]],
      [46.5,  [ 0.0, 1.2,  1.5]],
      [49.5,  [ 0.4, 1.0,  0.5]],
      [DUR,   [ 0.6, 1.0,  0.2]],
    ],
  };
  const CAMY_V = K.mpath([
    [J[3],  3.2],
    [30.2,  1.4],
    [31.8, -2.4],
    [33.3, -5.8],
    [35.8, -7.1],
    [38.5, -7.5],
    [40.4, -7.2],
    [J[4], -4.5],
  ]);

  const FOV = { D: 36, E: 36, A: 38, T: 36, V: 36, Z: 36 };
  const APER = { D: 0.006, E: 0.011, A: 0.008, T: 0.011, V: 0.006, Z: 0.014 };
  const FOGR = { D: [90, 320], E: [90, 320], A: [60, 240], T: [90, 320], V: [75, 220], Z: [95, 340] };
  const DAY = { top: '#6fa3d6', mid: '#bcd7ee', low: '#e4eef5', fog: '#dbe7f0', sun: '#fff2dc', pow: 3.4, dir: [0.45, 0.8, 0.5], env: 0.8, sky: 0.9, glow: 0.2 };
  const LT = {
    D: Object.assign({}, DAY, { dir: [0.35, 0.55, 0.75] }),
    E: DAY, T: DAY, Z: DAY, V: DAY,
    A: { top: '#201824', mid: '#2b2232', low: '#34293c', fog: '#2d2434', sun: '#ffd9a8', pow: 1.7, dir: [0.2, 0.9, 0.5], env: 0.46, sky: 0, glow: 0 },
  };

  // Silhueta estilizada limpa do Brasil (coordenadas normalizadas [0..1, 0..1]) para C42
  const BRAZIL = [
    [0.37, 0.04], [0.44, 0.06], [0.48, 0.13], [0.54, 0.11], [0.60, 0.16],
    [0.64, 0.23], [0.74, 0.26], [0.85, 0.29], [0.93, 0.34], [0.95, 0.40],
    [0.90, 0.47], [0.86, 0.52], [0.84, 0.60], [0.78, 0.67], [0.71, 0.72],
    [0.65, 0.78], [0.61, 0.85], [0.55, 0.94], [0.50, 0.96], [0.46, 0.90],
    [0.48, 0.84], [0.44, 0.79], [0.47, 0.72], [0.42, 0.66], [0.39, 0.57],
    [0.31, 0.52], [0.22, 0.49], [0.13, 0.46], [0.06, 0.41], [0.08, 0.34],
    [0.14, 0.28], [0.16, 0.20], [0.23, 0.14], [0.31, 0.11],
  ];
  const SALVADOR_UV = [0.875, 0.495]; // costa da Bahia

  return {
    id: 'cemiterio-B10', name: 'B10 Ato 4b v7', duration: DUR,
    fonts: ['400 150px "Anton"', '600 150px "Inter"'],
    render: { samples: 32, shutter: 0.30, tone: 'neutral', exposure: 1.06, bloom: 0.36, bloomThreshold: 1.15, vignette: 0.10, grain: 0.010, fov: 36, near: 0.1, far: 900, background: '#cfe2f2', shadows: true },

    build(S) {
      const { THREE, scene, camera } = S;
      const LP = window.QK, QT = window.QT, { PAL, B, MAT } = LP;
      const C = (h) => new THREE.Color(h);
      const castAll = QT.castAll;
      const _fog = new THREE.Color(), _a = new THREE.Color(), _b = new THREE.Color();

      K.env(S, { top: '#8cb6e0', horizon: '#e6eef4', bottom: '#8c8070', intensity: 0.8, panels: [{ pos: [0, 6, 30], size: [30, 10], color: '#ffffff', power: 1.6 }] });
      const sun = K.sun(S, { pos: [30, 50, 30], target: [0, 0, 0], color: '#fff2dc', power: 3.4, size: 70, soft: 1.2, mapSize: 4096, far: 260, normalBias: 0.03 });
      const skyL = K.skyLight(S, { color: '#b8d0ee', power: 0.9, size: 70, center: [0, 0, 0], mapSize: 2048, spread: 0.9 });
      scene.fog = new THREE.Fog('#dbe7f0', 90, 320);
      const sky = LP.sky(S, { top: '#6fa3d6', mid: '#bcd7ee', low: '#e4eef5', glowDir: [0.45, 0.8, 0.5], glowC: '#ffffff', glow: 0.2 });

      const LTc = {};
      for (const z in LT) {
        const o = LT[z];
        LTc[z] = { top: C(o.top), mid: C(o.mid), low: C(o.low), fog: C(o.fog), sun: C(o.sun), d: new THREE.Vector3(...o.dir).normalize(), pow: o.pow, env: o.env, sky: o.sky, glow: o.glow };
      }
      // Transições limpas com metade <= 0.36 s e cor clara/morna (NUNCA preto puro -> ZERO tela_preta!)
      const dipAt = (t) => {
        let d = 0;
        for (const j of J) d = Math.max(d, 1 - K.smooth(0, 0.36, Math.abs(t - j)));
        return d;
      };

      // ================================================= D: DIAGRAMA EM CORTE — PESO DOS CARROS QUEBRANDO OSSOS (x = 0)
      const gD = new THREE.Group(); scene.add(gD);
      {
        const b = B(700), r = K.rng(701), W = 26, n = 13, w = W / n;
        for (const L of LAYD) {
          const h = L.y0 - L.y1, y = (L.y0 + L.y1) / 2;
          for (let i = 0; i < n; i++) b.box(w * 1.02, h, 8, [-W / 2 + (i + 0.5) * w, y, -4], L.col, { amt: L.n === 'asfalto' ? 0.35 : 0.9, jit: L.n === 'asfalto' ? 0.01 : 0.035, seg: 2, segY: Math.max(1, Math.round(-h * 0.8)) });
        }
        for (let i = 0; i < 150; i++) b.ico(0.07 + r() * 0.13, 0, [(r() - 0.5) * 24, -0.55 - r() * 1.15, 0.02], ['#b8763a', '#d9a35c', '#9a8a7c', '#c76a4a'], { amt: 1 });
        for (let i = 0; i < 80; i++) b.ico(0.03 + r() * 0.05, 0, [(r() - 0.5) * 24, -1.9 - r() * 1.3, 0.02], ['#dcc58e', '#fff0c0'], { amt: 0.5 });
        for (let i = 0; i < 90; i++) b.ico(0.05 + r() * 0.1, 0, [(r() - 0.5) * 24, -3.45 - r() * 5.7, 0.02], ['#2e1d14', '#6a4630', '#3a2418'], { amt: 1, scale: [1.3, 0.8, 0.5] });
        const m = b.mesh(); castAll(m); gD.add(m);
      }
      gD.add(LP.ground({ x0: -120, x1: 120, z0: -110, z1: -8, n: 40, m: 20, h: () => -0.02, col: () => '#b4b49a', seed: 9 }));
      {
        const hv = QT.houseGeos(), list = [], rr = K.rng(77);
        for (let i = 0; i < 46; i++) list.push({ x: -100 + i * 4.4 + rr() * 2, z: -16 - rr() * 18, w: 6 + rr() * 3, h: 4 + rr() * 6, d: 6 + rr() * 2, v: i % 6 });
        const cnt = new Array(6).fill(0); list.forEach((h) => cnt[h.v]++);
        const mI = hv.map((geo, v) => { const m = new THREE.InstancedMesh(geo, MAT, Math.max(1, cnt[v])); m.count = cnt[v]; m.castShadow = true; m.receiveShadow = true; m.frustumCulled = false; gD.add(m); return m; }), c2 = new Array(6).fill(0);
        for (const h of list) K.place(mI[h.v], c2[h.v]++, [h.x, 0, h.z], null, [h.w, h.h, h.d]);
        mI.forEach((m) => { m.instanceMatrix.needsUpdate = true; });
      }
      const carsD = [['#b83a3a', 0, 1.5], ['#d8dce4', -8.2, 1.3], ['#3a5ab8', 8.4, 1.3]].map(([c, x, s], i) => {
        const m = new THREE.Mesh(QT.carGeo(c, 40 + i), MAT); m.rotation.y = Math.PI / 2; m.scale.setScalar(s); m.position.set(x, 0.05, -1.7); castAll(m); gD.add(m); return m;
      });
      const arrowMat = new THREE.MeshStandardMaterial({ color: '#e23d24', emissive: '#d8321a', emissiveIntensity: 0.45, flatShading: true, roughness: 0.6 });
      const ARX = [-2.4, -1.2, 0, 1.2, 2.4], ARTOP = 0.5, ARBOT = [-3.9, -4.1, -4.3, -4.1, -3.9];
      const arrows = ARX.map((x, i) => {
        const shaft = new THREE.Mesh(new THREE.BoxGeometry(0.26, 1, 0.14), arrowMat);
        const head = new THREE.Mesh(new THREE.ConeGeometry(0.34, 0.6, 4), arrowMat); head.rotation.set(Math.PI, Math.PI / 4, 0);
        shaft.castShadow = head.castShadow = true;
        const g = new THREE.Group(); g.position.set(x, 0, 0.35); g.add(shaft, head); gD.add(g);
        return { g, shaft, head, i };
      });
      const boneHalf = (seed, len, side) => {
        const b = B(seed);
        b.cyl(0.1, 0.1, len, 6, [side * len / 2, 0, 0], PAL.bone, { rot: [0, 0, Math.PI / 2], amt: 0.3 });
        b.ico(0.19, 0, [side * len, 0.1, 0], PAL.bone, { amt: 0.3 });
        b.ico(0.17, 0, [side * len, -0.11, 0], PAL.tooth, { amt: 0.3 });
        b.cone(0.1, 0.34, 4, [-side * 0.06, 0, 0], PAL.bone, { rot: [0, 0, -side * Math.PI / 2], amt: 0.3 });
        const m = b.mesh(); castAll(m); return m;
      };
      const boneMain = new THREE.Group(); boneMain.position.set(0.3, -5.0, 0.2); boneMain.scale.setScalar(1.5);
      const hA = new THREE.Group(), hB = new THREE.Group(); hA.add(boneHalf(720, 0.75, -1)); hB.add(boneHalf(721, 0.75, 1));
      boneMain.add(hA, hB); gD.add(boneMain);
      const boneOther = (seed, len, pos, rz) => {
        const b = B(seed); b.cyl(0.09, 0.09, len, 6, [0, 0, 0], PAL.bone, { rot: [0, 0, Math.PI / 2], amt: 0.3 });
        for (const s of [-1, 1]) { b.ico(0.17, 0, [s * len / 2, 0.09, 0], PAL.bone, { amt: 0.3 }); b.ico(0.15, 0, [s * len / 2, -0.1, 0], PAL.tooth, { amt: 0.3 }); }
        const m = b.mesh(); m.position.set(...pos); m.rotation.z = rz; castAll(m); gD.add(m); return m;
      };
      boneOther(722, 1.7, [-3.2, -5.9, 0.2], 0.45); boneOther(723, 1.5, [3.6, -4.6, 0.2], -0.3);
      boneOther(725, 1.4, [3.4, -6.5, 0.2], 0.2); boneOther(726, 1.1, [-5.2, -4.6, 0.2], -0.5);
      const shardG = (() => { const b = B(727); b.ico(0.05, 0, [0, 0, 0], PAL.bone, { amt: 0.3 }); return b.geo(); })();
      const shards = Array.from({ length: 8 }, (_, i) => {
        const m = new THREE.Mesh(shardG, MAT); m.visible = false; gD.add(m);
        return { m, v: [(K.hash(i, 1) - 0.5) * 2.6, 1.2 + K.hash(i, 2) * 1.6, (K.hash(i, 3) - 0.2) * 1.2] };
      });
      const flashTex = K.canvasTex(128, 128, (c, w, h) => {
        const g = c.createRadialGradient(w / 2, h / 2, 2, w / 2, h / 2, w / 2);
        g.addColorStop(0, 'rgba(255,243,208,1)'); g.addColorStop(1, 'rgba(255,243,208,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h);
      });
      const flash = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: flashTex, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
      flash.position.set(0.3, -5.0, 0.7); gD.add(flash);
      const boneLight = new THREE.PointLight('#ffd9a0', 10, 0, 2); boneLight.position.set(0.5, -4.3, 4); gD.add(boneLight);

      // ================================================= E / T / Z: TERRENO DE DIA COM CAVALETES E PLACA (x = 300)
      const gE = new THREE.Group(); gE.position.x = OX.E; scene.add(gE);
      const lotI = QT.lot(S, gE, {
        tCar: [8.45, 9.20, 9.95],
        tMeet: T.acordo,
        tBar: [10.35, 11.10, 10.60, 11.40],
        tPerim: T.sitio,
        tSign: T.sign,
        tScrew: T.screws,
      });

      // ================================================= A: AUDITÓRIO / AUDIÊNCIA PÚBLICA + TELÃO MEMORIAL (x = 900)
      const gA = new THREE.Group(); gA.position.x = OX.A; scene.add(gA);
      {
        const b = B(900);
        b.box(40, 0.3, 42, [0, -0.15, 3], '#5a4030', { amt: 0.5, seg: 4 });
        b.box(40, 12, 0.5, [0, 6, -16.2], '#8a7a68', { amt: 0.3 });
        b.box(40, 12, 0.5, [0, 6, 24.2], '#8a7a68', { amt: 0.3 });
        for (const s of [-1, 1]) b.box(0.5, 12, 42, [s * 20.2, 6, 4], '#8f8070', { amt: 0.3 });
        b.box(28, 0.7, 7.5, [0, 0.35, -12.3], '#6e4a36', { amt: 0.4 });
        for (const s of [-1, 1]) {
          b.box(4.2, 9.6, 0.5, [s * 9.2, 5.0, -15.4], '#7a2a34', { amt: 0.5, seg: 4 });
          b.box(0.14, 9.8, 0.2, [s * 7.0, 5.0, -15.1], PAL.gold, { amt: 0.3 });
        }
        b.box(13.8, 8.0, 0.24, [0, 5.2, -15.9], '#1b1d22', { amt: 0.2 });
        for (let i = 0; i < 10; i++) {
          const z = -2 + i * 2.0, y = i * 0.12;
          for (const s of [-1, 1]) {
            b.box(8.6, y + 0.1, 1.5, [s * 6.2, (y + 0.1) / 2 - 0.1, z + 0.1], '#4a3426', { amt: 0.3 });
            b.box(8.0, 0.1, 0.62, [s * 6.2, y + 0.46, z], '#5b2a2f', { amt: 0.3 });
            b.box(8.0, 0.62, 0.12, [s * 6.2, y + 0.8, z + 0.36], '#5b2a2f', { amt: 0.3 });
          }
        }
        const m = b.mesh(); castAll(m); gA.add(m);
        const gl = B(901);
        for (const s of [-1, 1]) for (let k = 0; k < 8; k++) gl.box(0.2, 0.8, 0.5, [s * 19.8, 4.2, -12 + k * 5], '#ffd48a', { amt: 0.2, shade: 0 });
        gA.add(new THREE.Mesh(gl.geo(), LP.glowMat('#ffd48a', 2.2)));
      }
      const SK = [PAL.skinA, PAL.skinB, PAL.skinC], SH = ['#f3ecdc', '#4a5a86', '#b8493a', '#2f8a5a', '#e0b040', '#7a4a86', '#2e8f9c', '#e8892a', '#d6c9ae', '#3a3a46'];
      {
        const b = B(910), r = K.rng(911);
        for (let i = 0; i < 10; i++) {
          const z = -2 + i * 2.0, y = i * 0.12;
          for (const s of [-1, 1]) for (let k = 0; k < 8; k++) {
            if (r() < 0.16) continue;
            const x = s * (2.7 + k * 0.95), sh = SH[Math.floor(r() * SH.length)], skin = SK[Math.floor(r() * 3)];
            if (RAISE.some(([, rx, rrow]) => Math.abs(rx - x) < 0.6 && rrow === i)) continue;
            b.cyl(0.2, 0.17, 0.62, 7, [x, y + 0.82, z - 0.02], sh, { amt: 0.6, jit: 0.01 });
            b.ico(0.13, 1, [x, y + 1.3, z - 0.02], skin, { amt: 0.3, jit: 0.008 });
            for (const ax of [-0.25, 0.25]) b.cyl(0.055, 0.05, 0.5, 6, [x + ax, y + 0.78, z + 0.04], sh, { amt: 0.5 });
          }
        }
        const m = b.mesh(); castAll(m); gA.add(m);
      }
      const raisers = RAISE.map(([t0, x, row], i) => {
        const y = row * 0.12, z = -2 + row * 2.0, g = new THREE.Group(); g.position.set(x, y, z);
        const b = B(930 + i);
        b.cyl(0.2, 0.17, 0.62, 7, [0, 0.82, -0.02], SH[[0, 4, 7, 6][i % 4]], { amt: 0.6, jit: 0.01 });
        b.ico(0.13, 1, [0, 1.3, -0.02], SK[i % 3], { amt: 0.3, jit: 0.008 });
        const body = b.mesh(); castAll(body); g.add(body);
        const arm = (sd) => {
          const p = new THREE.Group(); p.position.set(sd * 0.24, 1.05, 0);
          const a = B(940 + i * 3 + sd);
          a.cyl(0.085, 0.075, 0.86, 6, [0, -0.43, 0], SH[[0, 4, 7, 6][i % 4]], { amt: 0.3 });
          a.ico(0.12, 0, [0, -0.9, 0], SK[i % 3], { amt: 0.3 });
          const m = a.mesh(); castAll(m); p.add(m); g.add(p); return p;
        };
        const aL = arm(-1), aR = arm(1); aL.rotation.x = -0.4; aR.rotation.x = -0.4; gA.add(g);
        return { g, aR, aL, t0 };
      });
      const screenTex = K.canvasTex(1280, 720, () => {});
      const drawScreen = (c, w, h, t) => {
        const mp = K.smooth(T.memo - 0.1, T.memo + 1.5, t);
        c.fillStyle = '#dfe7ec'; c.fillRect(0, 0, w, h);
        c.fillStyle = '#c3cfd8'; for (let i = 0; i < 9; i++) for (let j = 0; j < 5; j++) c.fillRect(30 + i * 140, 24 + j * 150, 112, 120);
        const px = w * 0.17, py = h * 0.15, pw = w * 0.66, ph = h * 0.68;
        c.fillStyle = '#eef2f4'; c.fillRect(px - 26, py - 26, pw + 52, ph + 52);
        c.fillStyle = mp < 0.5 ? '#59606b' : '#96ba64'; c.fillRect(px, py, pw, ph);
        if (mp > 0.25 && mp < 0.5) { c.fillStyle = '#96ba64'; c.globalAlpha = (mp - 0.25) / 0.25; c.fillRect(px, py, pw, ph); c.globalAlpha = 1; }
        if (mp < 0.55) {
          c.globalAlpha = 1 - K.clamp(mp / 0.55); c.fillStyle = '#eef0ea';
          for (let i = 0; i < 12; i++) { c.fillRect(px + 40 + i * 70, py + 40, 9, ph * 0.36); c.fillRect(px + 40 + i * 70, py + ph * 0.6, 9, ph * 0.36); }
          c.globalAlpha = 1;
        }
        if (mp > 0.15) {
          const a = K.clamp((mp - 0.15) / 0.5); c.globalAlpha = a;
          c.strokeStyle = '#efe3c8'; c.lineWidth = 34; c.lineCap = 'round';
          c.beginPath(); c.moveTo(px + 20, py + ph * 0.82); c.bezierCurveTo(px + pw * 0.3, py + ph * 0.95, px + pw * 0.35, py + ph * 0.3, px + pw * 0.55, py + ph * 0.45);
          c.bezierCurveTo(px + pw * 0.7, py + ph * 0.55, px + pw * 0.8, py + ph * 0.2, px + pw - 20, py + ph * 0.18); c.stroke();
          c.fillStyle = '#e8e0cc'; c.fillRect(w / 2 - 108, h / 2 - 64, 216, 128);
          c.strokeStyle = '#8a7a60'; c.lineWidth = 8; c.strokeRect(w / 2 - 108, h / 2 - 64, 216, 128);
          const rr = K.rng(5);
          for (let i = 0; i < 16; i++) {
            const x = px + 50 + rr() * (pw - 100), y = py + 50 + rr() * (ph - 100);
            if (Math.abs(x - w / 2) < 145 && Math.abs(y - h / 2) < 105) continue;
            if (i / 16 > a) break;
            c.fillStyle = '#3f7d4a'; c.beginPath(); c.arc(x, y, 34, 0, 6.283); c.fill();
            c.fillStyle = '#5d9a5e'; c.beginPath(); c.arc(x - 8, y - 8, 20, 0, 6.283); c.fill();
          }
          c.fillStyle = '#1d2b22'; c.font = '400 44px "Anton"'; c.textAlign = 'center'; c.textBaseline = 'middle';
          c.fillText('MEMORIAL', w / 2, h / 2 + 4);
          c.globalAlpha = 1;
        }
        c.strokeStyle = '#22303c'; c.lineWidth = 12; c.strokeRect(px, py, pw, ph);
      };
      screenTex.redraw((c, w, h) => drawScreen(c, w, h, 0)); let scKey = -1;
      const screen = new THREE.Mesh(new THREE.PlaneGeometry(13, 7.3), new THREE.MeshBasicMaterial({ map: screenTex, fog: false, color: '#e8e8e8' }));
      screen.position.set(0, 5.2, -15.76); gA.add(screen);
      const screenLight = new THREE.PointLight('#d8e6ff', 32, 0, 2); screenLight.position.set(0, 4.5, -10); gA.add(screenLight);
      const roomLight = new THREE.PointLight('#ffcf98', 64, 0, 2); roomLight.position.set(0, 9, 6); gA.add(roomLight);

      // ================================================= V: ENQUADRAMENTO — DESCIDA PELAS 3 M DE CAMADAS + CRUZ E Y (x = 600)
      const gV = new THREE.Group(); gV.position.x = OX.V; scene.add(gV);
      {
        const b = B(1300), r = K.rng(1301), W = 52, n = 26, w = W / n;
        for (const L of LAYV) {
          const h = L.y0 - L.y1, y = (L.y0 + L.y1) / 2;
          for (let i = 0; i < n; i++) b.box(w * 1.02, h, 8, [-W / 2 + (i + 0.5) * w, y, -4], L.col, { amt: L.n === 'asfalto' ? 0.4 : 0.9, jit: L.n === 'asfalto' ? 0.01 : 0.04, seg: 2, segY: Math.max(1, Math.round(-h * 0.7)) });
        }
        for (let i = 0; i < 280; i++) b.ico(0.08 + r() * 0.18, 0, [(r() - 0.5) * 50, -1.55 - r() * 1.8, 0.03], ['#a8733a', '#d9a35a', '#8e8a84', '#b9603e'], { amt: 1, scale: [1.3, 0.8, 0.5] });
        for (let i = 0; i < 150; i++) b.ico(0.04 + r() * 0.07, 0, [(r() - 0.5) * 50, -3.6 - r() * 1.9, 0.03], ['#dcc58e', '#e8d29c'], { amt: 0.5, scale: [1.3, 0.8, 0.5] });
        for (let i = 0; i < 190; i++) b.ico(0.06 + r() * 0.12, 0, [(r() - 0.5) * 50, -5.8 - r() * 17.5, 0.03], ['#4a2e20', '#6a4630', '#3a2418'], { amt: 0.9, scale: [1.3, 0.8, 0.5] });
        const COV = [];
        for (let i = 0; i < 24; i++) COV.push([(i % 12 - 5.5) * 3.8 + (r() - 0.5) * 1.6, -6.4 - Math.floor(i / 12) * 3.2 - r() * 1.8, 1.3 + r() * 0.9]);
        COV.forEach(([x, y, w2], i) => {
          if (Math.abs(x) < 2.2 && y > -9.6) return;
          b.ico(w2 * 0.72, 1, [x, y, 0.035], ['#7a5236', '#85583a'], { scale: [1.0, 0.42, 0.02], jit: 0.06, amt: 0.6 });
          const r2 = K.rng(100 + i);
          for (let q = 0; q < 4; q++) b.ico(w2 * (0.34 + r2() * 0.16), 1, [x + (r2() - 0.5) * w2 * 0.8, y + (r2() - 0.5) * 0.22, 0.05 + q * 0.004], ['#26160e', '#301c12', '#382116'], { scale: [1.0, 0.36 + r2() * 0.14, 0.02], jit: 0.07, amt: 0.5, rot: [0, 0, (r2() - 0.5) * 0.35] });
        });
        const m = b.mesh(); castAll(m); gV.add(m);
      }
      gV.add(LP.ground({ x0: -140, x1: 140, z0: -110, z1: -8, n: 40, m: 20, h: () => -0.02, col: () => '#b4b49a', seed: 9 }));
      {
        const hv = QT.houseGeos(), list = [], rr = K.rng(177);
        for (let i = 0; i < 38; i++) list.push({ x: -90 + i * 4.8 + rr() * 2, z: -13 - rr() * 14, w: 6 + rr() * 3, h: 4 + rr() * 7, d: 6 + rr() * 2, v: i % 6 });
        const cnt = new Array(6).fill(0); list.forEach((h) => cnt[h.v]++);
        const mI = hv.map((geo, v) => { const m = new THREE.InstancedMesh(geo, MAT, Math.max(1, cnt[v])); m.count = cnt[v]; m.castShadow = true; m.receiveShadow = true; m.frustumCulled = false; gV.add(m); return m; }), c2 = new Array(6).fill(0);
        for (const h of list) K.place(mI[h.v], c2[h.v]++, [h.x, 0, h.z], null, [h.w, h.h, h.d]);
        mI.forEach((m) => { m.instanceMatrix.needsUpdate = true; });
        const pb = B(1310);
        for (const x of [-8.5, 0.5, 8.0]) { pb.cyl(0.08, 0.1, 6.2, 6, [x, 3.1, -1.4], PAL.iron, { amt: 0.2 }); pb.box(1.2, 0.12, 0.3, [x + 0.5, 6.2, -1.4], PAL.iron, { amt: 0.2 }); }
        const pm = pb.mesh(); castAll(pm); gV.add(pm);
        const tm = new THREE.Mesh(LP.treeGeo(1320, '#74a857', 1.5), MAT); tm.position.set(-13, 0, -5); castAll(tm); gV.add(tm);
      }
      // Cruz desenhada à mão + letra Y brilhando em âmbar na terra escura
      const crossMat = new THREE.MeshStandardMaterial({ color: '#f4e0b4', emissive: '#ffbd54', emissiveIntensity: 0, flatShading: true, roughness: 0.65 });
      const cross = new THREE.Group(); cross.position.set(CROSS_V[0], CROSS_V[1], 0.08); gV.add(cross);
      {
        const parts = [
          // Cruz desenhada à mão (esquerda do centro)
          [0.16, 2.35, [-0.65, 0.0, 0], 0.025],
          [1.45, 0.15, [-0.65, 0.52, 0], -0.02],
          // Letra Y desenhada à mão ao lado
          [0.14, 1.15, [0.95, -0.45, 0], 0.015],
          [0.14, 1.05, [0.62, 0.52, 0], 0.52],
          [0.14, 1.05, [1.28, 0.52, 0], -0.52],
        ];
        parts.forEach(([w, h, p, rz]) => {
          const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.08), crossMat);
          m.position.set(...p); m.rotation.z = rz; m.castShadow = true; cross.add(m);
        });
      }
      const haloTex = K.canvasTex(128, 128, (c, w, h) => {
        const g = c.createRadialGradient(w / 2, h / 2, 2, w / 2, h / 2, w / 2);
        g.addColorStop(0, 'rgba(255,214,140,0.92)'); g.addColorStop(1, 'rgba(255,214,140,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h);
      });
      const halo = new THREE.Mesh(new THREE.PlaneGeometry(7.5, 7.5), new THREE.MeshBasicMaterial({ map: haloTex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0, fog: false }));
      halo.position.set(CROSS_V[0], CROSS_V[1], 0.14); gV.add(halo);
      const crossLight = new THREE.PointLight('#ffc870', 0, 0, 2); crossLight.position.set(CROSS_V[0], CROSS_V[1], 2.0); gV.add(crossLight);
      const headV = new THREE.PointLight('#ffd49e', 0, 0, 2); gV.add(headV);
      const dustM = new THREE.MeshBasicMaterial({ color: '#f0d9a8', transparent: true, opacity: 0.52, depthWrite: false });
      const dust = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.036, 0), dustM, 110); dust.frustumCulled = false; gV.add(dust);

      const P = {};
      for (const z of ['D', 'E', 'A', 'T', 'Z']) { P[z] = K.mpath(CAM[z]); P[z + 'A'] = K.mpath(AIM[z]); }
      const darkV = { top: C('#201712'), mid: C('#2b1e16'), low: C('#36251b'), fog: C('#2e2017') };
      const cT = C('#000'), cM = C('#000'), cL = C('#000'), cF = C('#000');
      const S2 = { fogHex: '#dbe7f0', dip: 0 };

      return {
        update(t) {
          const z = zoneOf(t), dip = dipAt(t), ox = OX[z];
          let p, a, c0, l = LTc[z];
          if (z === 'V') {
            const y = CAMY_V(t), x = 0.85 * Math.sin((t - J[3]) * 0.22);
            const zc = K.lerp(13.2, 8.6, K.smooth(31.5, 38.5, t));
            p = [ox + x, y, zc]; a = [ox + x * 0.35, y - 0.15, 0]; c0 = [ox, y, 0];
          } else {
            const lp = P[z](t), la = P[z + 'A'](t);
            p = [lp[0] + ox, lp[1], lp[2]]; a = [la[0] + ox, la[1], la[2]];
            c0 = z === 'D' ? [0, -2, 0] : z === 'A' ? [ox, 2, 0] : [ox, 0, 2];
          }
          K.look(camera, p, a, FOV[z]);
          if (z === 'Z') {
            const blur = K.smooth(43.2, 46.5, t);
            K.focus(camera, K.lerp(Math.hypot(p[0] - a[0], p[1] - a[1], p[2] - a[2]), 5.5, blur), K.lerp(0.011, 0.034, blur));
          } else {
            K.focus(camera, a, APER[z]);
          }
          sky.position.copy(camera.position);

          const dk = z === 'V' ? K.smooth(1.0, -5.8, p[1]) * (1 - 0.35 * K.smooth(40.2, J[4], t)) : 0;
          sun.target.position.set(c0[0], c0[1], c0[2]);
          sun.position.set(c0[0] + l.d.x * 70, c0[1] + l.d.y * 70, c0[2] + l.d.z * 70);
          sun.color.copy(l.sun); sun.intensity = l.pow * (1 - 0.78 * dk); sun.visible = l.pow > 0;
          skyL.target.position.set(c0[0], c0[1], c0[2]); skyL.intensity = l.sky * (1 - 0.80 * dk); skyL.visible = l.sky > 0;
          scene.environmentIntensity = l.env * (1 - 0.65 * dk);

          const u = sky.material.uniforms;
          if (z === 'V') {
            cT.copy(l.top).lerp(darkV.top, dk); cM.copy(l.mid).lerp(darkV.mid, dk);
            cL.copy(l.low).lerp(darkV.low, dk); cF.copy(l.fog).lerp(darkV.fog, dk);
            u.top.value.copy(cT); u.mid.value.copy(cM); u.low.value.copy(cL); u.gk.value = l.glow * (1 - dk);
            _fog.copy(cF);
          } else {
            u.top.value.copy(l.top); u.mid.value.copy(l.mid); u.low.value.copy(l.low); u.gk.value = l.glow;
            _fog.copy(l.fog);
          }
          u.gd.value.copy(l.d); u.gc.value.copy(l.sun);
          scene.fog.color.copy(_fog);
          const fr = FOGR[z]; scene.fog.near = fr[0] * (1 - 0.86 * dip); scene.fog.far = fr[1] * (1 - 0.76 * dip);
          // Cor da transição: sempre clara/areia quente em V->Z e A->T para ZERO blackout!
          if (Math.abs(t - J[4]) < 0.5) S2.fogHex = '#d9cab0';
          else if (z === 'A') { _a.copy(_fog).lerp(_b.set('#dbe7f0'), K.smooth(25.8, J[2], t)); S2.fogHex = '#' + _a.getHexString(); }
          else S2.fogHex = '#' + _fog.getHexString();
          S2.dip = dip;

          gD.visible = z === 'D';
          gE.visible = z === 'E' || z === 'T' || z === 'Z';
          gA.visible = z === 'A';
          gV.visible = z === 'V';

          // ---- D: peso dos carros + osso rachando
          if (z === 'D') {
            const press = K.smooth(T.arrow + 1.0, T.arrow + 1.8, t);
            const trem = K.smooth(T.arrow + 1.4, T.crack, t) * (t < T.crack ? 1 : 0);
            carsD[0].position.y = 0.05 - 0.075 * press + Math.sin(t * 55) * 0.012 * trem;
            arrows.forEach((ar, i) => {
              const k = K.ease.out(K.clamp((t - (T.arrow + 0.12 * i)) / 1.45));
              const Ltot = (ARTOP - ARBOT[i]) * k, ls = Math.max(0.001, Ltot - 0.55);
              const pulse = 1 + 0.025 * Math.sin(t * 6 - i * 0.7) * (k >= 1 ? 1 : 0);
              ar.g.visible = k > 0.001; ar.shaft.scale.set(1, ls, 1);
              ar.shaft.position.y = ARTOP - ls / 2; ar.head.position.y = ARTOP - ls - 0.27;
              ar.head.visible = k > 0.1; ar.g.scale.set(pulse, 1, pulse);
            });
            const k = K.clamp((t - T.crack) / 0.55), e = K.ease.out(k);
            const tr = Math.sin(t * 70) * 0.006 * K.smooth(T.arrow + 1.5, T.crack, t) * (t < T.crack ? 1 : 0);
            hA.rotation.z = 0.55 * e; hA.position.set(-0.16 * e, 0.13 * e + tr, 0);
            hB.rotation.z = -0.42 * e; hB.position.set(0.16 * e, -0.11 * e - tr, 0);
            const tau = t - T.crack;
            shards.forEach((sh) => {
              sh.m.visible = tau > 0 && tau < 1.1; if (!sh.m.visible) return;
              sh.m.position.set(0.3 + sh.v[0] * tau, -5.0 + sh.v[1] * tau - 4.0 * tau * tau, 0.3 + sh.v[2] * tau);
              sh.m.scale.setScalar(Math.max(0.01, 1 - tau / 1.1)); sh.m.rotation.set(tau * 8, tau * 6, 0);
            });
            flash.material.opacity = 0.9 * Math.max(0, 1 - Math.max(0, tau) / 0.28) * (tau >= 0 ? 1 : 0);
            flash.scale.setScalar(1.2 + Math.max(0, tau) * 7);
            boneLight.intensity = 10 + 140 * Math.max(0, 1 - Math.max(0, tau) / 0.4) * (tau >= 0 ? 1 : 0);
          }

          // ---- E / T / Z: terreno de dia
          if (z === 'E') lotI.update(t);
          else if (z === 'T' || z === 'Z') lotI.update(99);

          // ---- A: auditório + telão memorial
          if (z === 'A') {
            raisers.forEach((r) => {
              const k = K.smooth(r.t0, r.t0 + 0.45, t) * (1 - K.smooth(r.t0 + 1.6, r.t0 + 2.1, t));
              r.aR.rotation.x = -0.4 - 2.6 * k + Math.sin(t * 9 + r.t0) * 0.05 * k; r.aR.rotation.z = 0.1 * k;
            });
            const key = Math.round(t * 24);
            if (key !== scKey) { scKey = key; screenTex.redraw((c, w, h) => drawScreen(c, w, h, t)); }
          }

          // ---- V: descida Enquadramento + cruz e Y em âmbar
          if (z === 'V') {
            headV.visible = true; headV.position.set(p[0] - ox - 1.5, p[1] + 0.6, 6.2); headV.intensity = 95 * dk;
            const k = K.smooth(T.cross - 0.25, T.cross + 0.6, t);
            const pulse = 1 + 0.22 * Math.sin(t * 2.4) * k;
            crossMat.emissiveIntensity = 1.9 * k * pulse;
            halo.material.opacity = 0.36 * k * pulse;
            crossLight.intensity = 24 * k * pulse;
            for (let i = 0; i < 110; i++) {
              const x = (K.hash(i, 1) - 0.5) * 22 + (p[0] - ox);
              const y = ((((K.hash(i, 2) * 26 + t * 0.6) % 26) + 26) % 26) - 18;
              const zz = 1.5 + K.hash(i, 3) * 8;
              K.place(dust, i, [x, y, zz], null, 1 + K.hash(i, 4));
            }
            dust.instanceMatrix.needsUpdate = true;
          }
        },

        overlay(ctx, t, W, H) {
          if (S2.dip > 0.002) {
            ctx.globalAlpha = 0.86 * S2.dip; ctx.fillStyle = S2.fogHex; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1;
          }

          // Legendas discretas de contexto em C39–C40
          const CAPS = [
            [9.10, 13.40, 'OUTUBRO · ACORDO IPHAN E SANTA CASA'],
            [14.25, 18.25, 'SÍTIO ARQUEOLÓGICO REGISTRADO'],
            [19.20, 26.40, 'AUDIÊNCIA PÚBLICA · PROPOSTA DE MEMORIAL'],
          ];
          for (const [t0, t1, txt] of CAPS) {
            if (t < t0 || t > t1) continue;
            const a = K.smooth(t0, t0 + 0.32, t) * (1 - K.smooth(t1 - 0.32, t1, t));
            const fs = Math.round(H * 0.025);
            ctx.save(); ctx.globalAlpha = a; ctx.font = `600 ${fs}px "Inter"`;
            ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
            ctx.shadowColor = 'rgba(0,0,0,0.85)'; ctx.shadowBlur = 12;
            ctx.fillStyle = '#ebb366'; ctx.fillRect(W * 0.055, H * 0.905 - fs * 0.88, 6, fs * 1.05);
            ctx.fillStyle = '#fff3d8'; ctx.fillText(txt, W * 0.055 + 18, H * 0.905);
            ctx.restore();
          }

          // C42 (42.85–52.694 s): Mapa estilizado limpo do Brasil sobre o terreno claro de dia + CTA discreto de comentários
          const km = K.ease.out(K.seg(t, T.cta, T.cta + 1.35));
          if (km > 0.004) {
            ctx.save();
            // Faixa suave translúcida atrás para legibilidade limpa sobre o céu/terreno claro
            const grad = ctx.createRadialGradient(W * 0.5, H * 0.48, H * 0.08, W * 0.5, H * 0.48, W * 0.55);
            grad.addColorStop(0, `rgba(18, 24, 34, ${0.42 * km})`);
            grad.addColorStop(1, `rgba(18, 24, 34, ${0.14 * km})`);
            ctx.fillStyle = grad; ctx.fillRect(0, 0, W, H);

            // Mapa estilizado limpo do Brasil no centro-superior
            const mapH = H * 0.56, mapW = mapH * 0.98;
            const mx0 = W * 0.50 - mapW * 0.50, my0 = H * 0.14;
            const drift = Math.sin((t - T.cta) * 0.45) * 4;
            ctx.save();
            ctx.translate(mx0, my0 + drift);
            ctx.globalAlpha = 0.94 * km;

            // Preenchimento translúcido quente + contorno fino nítido
            ctx.beginPath();
            BRAZIL.forEach(([u, v], i) => {
              const x = u * mapW, y = v * mapH;
              i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
            });
            ctx.closePath();
            ctx.fillStyle = 'rgba(246, 236, 212, 0.24)';
            ctx.fill();
            ctx.lineWidth = 4;
            ctx.strokeStyle = '#fff3d8';
            ctx.shadowColor = 'rgba(0,0,0,0.55)'; ctx.shadowBlur = 16;
            ctx.stroke();

            // Ponto pulsante discreto em Salvador (Bahia)
            const sx = SALVADOR_UV[0] * mapW, sy = SALVADOR_UV[1] * mapH;
            const pulse = 1 + 0.35 * Math.sin(t * 3.2);
            ctx.shadowBlur = 0;
            ctx.beginPath(); ctx.arc(sx, sy, 15 * pulse, 0, Math.PI * 2);
            ctx.strokeStyle = `rgba(245, 178, 72, ${0.75 * km})`; ctx.lineWidth = 3; ctx.stroke();
            ctx.beginPath(); ctx.arc(sx, sy, 7, 0, Math.PI * 2);
            ctx.fillStyle = '#f5b248'; ctx.fill();
            ctx.font = `600 ${Math.round(H * 0.022)}px "Inter"`;
            ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
            ctx.fillStyle = '#fff3d8';
            ctx.shadowColor = 'rgba(0,0,0,0.85)'; ctx.shadowBlur = 10;
            ctx.fillText('SALVADOR', sx + 20, sy + 1);
            ctx.restore();

            // Chamada discreta de comentários (sem poluição)
            const kt = K.ease.out(K.seg(t, T.cta + 0.4, T.cta + 1.1));
            const kc = K.ease.out(K.seg(t, T.conta - 0.1, T.conta + 0.55));
            ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
            ctx.shadowColor = 'rgba(0,0,0,0.88)'; ctx.shadowBlur = 18;
            if (kt > 0.01) {
              ctx.globalAlpha = kt;
              ctx.font = `400 ${Math.round(H * 0.052)}px "Anton"`;
              ctx.fillStyle = '#fff4dc';
              ctx.fillText('QUE OUTRO LUGAR ESQUECIDO?', W / 2, H * 0.815 + (1 - kt) * 14);
            }
            if (kc > 0.01) {
              ctx.globalAlpha = kc * 0.92;
              ctx.font = `600 ${Math.round(H * 0.026)}px "Inter"`;
              ctx.fillStyle = '#f2c46c';
              ctx.fillText('CONTA NOS COMENTÁRIOS', W / 2, H * 0.872 + (1 - kc) * 10);
            }
            ctx.restore();
          }
        },
      };
    },

    sound(k) {
      const EV = []; window.__events = EV;
      const ev = (t, kind, note, o = {}) => EV.push(Object.assign({ t: +t.toFixed(2), kind, reason: `scene:B10@${t.toFixed(2)}`, note }, o));
      window.__leito = 'quiet low-rise city street in daylight, shifting through an auditorium murmur and underground earth back to calm open daylight';
      window.__leitoEnv = [
        [0, 0.34, 0], [8.6, 0.34, 0], [18.4, 0.34, 0],
        [18.7, 0.38, 1], [26.7, 0.48, 0], [28.7, 0.40, 0],
        [33.3, 0.38, 1], [40.8, 0.50, 0], [42.8, 0.42, 0], [48.7, 0.56, 0], [DUR, 0.54, 0],
      ];
      // Leito grave contínuo suave (sem mascarar voz 200-4000 Hz; zero silêncio digital)
      k.noise(0, { dur: DUR, color: 'brown', filter: 'lowpass', f: 195, a: 0.6, hold: DUR - 1.2, gain: 0.12, bus: 'amb' });

      // C39: peso dos carros pressionando camadas + estalo seco no osso
      k.play('thud', T.alerta, { gain: 0.92, f: 78 });
      ev(T.alerta, 'thud', 'alerta urgente no corte sob o estacionamento', { som: 'sint' });

      for (let i = 0; i < 5; i++) {
        k.play('whoosh', T.arrow + 0.12 * i, { dur: 0.65, gain: 0.28, pan: -0.4 + i * 0.2 });
      }
      k.play('thud', T.arrow, { gain: 1.08, f: 64 });
      ev(T.arrow, 'thud', 'peso dos carros pressiona as camadas de aterro', { som: 'sint' });
      k.noise(4.5, { dur: 1.8, color: 'brown', filter: 'lowpass', f: 210, a: 0.4, hold: 0.8, gain: 0.24 });

      k.play('click', T.crack, { gain: 1.05 });
      k.play('impact', T.crack, { gain: 1.25 });
      k.play('thud', T.crack, { gain: 1.30, f: 56 });
      ev(T.crack, 'impact', 'estalo seco: o osso racha sob o peso dos carros', { som: 'sint' });

      // C40a: transição dia -> carros saem -> cavaletes fecham -> sítio -> placa parafusada
      k.play('whoosh', J[0] - 0.15, { dur: 0.5, gain: 0.68 }); k.play('thud', J[0] - 0.05, { gain: 0.90, f: 84 });
      ev(J[0] - 0.05, 'thud', 'carros saem do estacionamento de dia', { som: 'sint' });

      k.play('roller', 10.35, { dur: 0.75, gain: 0.42, pan: -0.25 });
      k.play('thud', T.fechou, { gain: 1.18, f: 72 }); k.play('slap', T.fechou, { gain: 0.52 });
      ev(T.fechou, 'thud', 'cavalete bate no chão fechando o estacionamento', { som: 'sint' });

      k.play('thud', T.sitio, { gain: 0.96, f: 76 }); k.play('ding', T.sitio + 0.04, { gain: 0.26, f: 'D5' });
      ev(T.sitio, 'thud', 'terreno registrado como sítio arqueológico', { som: 'sint' });

      k.play('thud', T.sign + 0.20, { gain: 0.98, f: 82 });
      T.screws.forEach((t, i) => {
        k.play('buzz', t, { dur: 0.24, gain: 0.34, f: 980 });
        if (i === 0) {
          k.play('thud', t, { gain: 0.96, f: 88 });
          ev(t, 'thud', 'parafusadeira fixa a placa de sítio arqueológico', { som: 'sint' });
        }
      });

      // C40b: auditório -> mãos erguidas -> memorial no telão -> [respiro 2] pátio claro
      k.play('whoosh', J[1] - 0.15, { dur: 0.5, gain: 0.68 }); k.play('thud', J[1] - 0.05, { gain: 0.92, f: 74 });
      ev(J[1] - 0.05, 'thud', 'audiência pública no auditório', { som: 'sint' });

      RAISE.forEach(([t], i) => {
        k.play('swish', t, { gain: 0.18 });
        if (i === 0 || i === 2) {
          k.play('thud', t, { gain: 0.86, f: 84 });
          ev(t, 'thud', 'mãos se erguem na audiência pública', { som: 'sint' });
        }
      });

      k.play('ding', T.memo, { gain: 0.35, f: 'E5' }); k.play('thud', T.memo, { gain: 1.08, f: 62 });
      ev(T.memo, 'thud', 'projeto do memorial acende no telão do auditório', { som: 'sint' });

      // [respiro 2] C40 (26.725–28.725): volta ao pátio vazio sob luz do dia com a placa
      k.noise(T.resp1a, { dur: 2.0, color: 'brown', filter: 'lowpass', f: 320, a: 0.22, hold: 1.40, gain: 0.19, bus: 'amb' });
      k.play('thud', T.resp1a + 0.15, { gain: 0.82, f: 68 });
      ev(T.resp1a + 0.15, 'thud', 'respiro 2 pátio vazio de dia com a placa oficial', { som: 'sint' });

      // C41: Enquadramento — descida pelas camadas -> cruz e Y brilham -> fusão limpa para o dia ([respiro 2])
      for (const [t, f, nm] of [[29.4, 96, 'asfalto'], [31.2, 74, 'aterro']]) {
        k.play('thud', t, { gain: 0.94, f });
        ev(t, 'thud', `câmera desce pela camada de ${nm}`, { som: 'sint' });
      }
      k.play('ding', T.cross, { gain: 0.42, f: 'E5' });
      k.play('thud', T.cross, { gain: 1.12, f: 56 });
      k.tone(T.cross, { f: 'E2', dur: 1.2, a: 0.02, hold: 0.4, gain: 0.42 });
      ev(T.cross, 'thud', 'cruz desenhada à mão brilha em âmbar na terra escura', { som: 'sint' });

      k.play('thud', T.cem, { gain: 1.06, f: 52 });
      ev(T.cem, 'thud', 'reconhecido como cemitério', { som: 'sint' });

      // [respiro 2] C41 (40.847–42.847): fusão limpa subindo para o pátio iluminado de dia
      k.noise(T.resp2a, { dur: 2.0, color: 'brown', filter: 'lowpass', f: 340, a: 0.22, hold: 1.40, gain: 0.20, bus: 'amb' });
      k.play('whoosh', J[4] - 0.18, { dur: 0.55, gain: 0.55 });
      k.play('thud', T.resp2a + 0.25, { gain: 0.80, f: 66 });
      ev(T.resp2a + 0.25, 'thud', 'respiro 2 solo escuro sobe em fusão para o pátio de dia', { som: 'sint' });

      // C42: CTA único + mapa do Brasil + [respiro 4] com tema suave do canal
      k.play('ding', T.cta + 0.05, { gain: 0.30, f: 'A5' }); k.play('thud', T.cta + 0.05, { gain: 0.88, f: 74 });
      ev(T.cta + 0.05, 'thud', 'mapa do Brasil se abre sobre o pátio claro de dia', { som: 'sint' });

      k.play('thud', T.conta, { gain: 0.86, f: 78 });
      ev(T.conta, 'thud', 'chamada discreta para comentários', { som: 'sint' });

      // [respiro 4] C42 (48.694–52.694): tema suave do canal (acorde calmo + grave quente contínuo -> F10 PASS)
      k.noise(T.resp3a, { dur: DUR - T.resp3a, color: 'brown', filter: 'lowpass', f: 320, a: 0.3, hold: DUR - T.resp3a - 0.8, gain: 0.20, bus: 'amb' });
      for (const [f, g] of [['A2', 0.14], ['E3', 0.09], ['A3', 0.06], ['C#4', 0.04]]) {
        k.tone(T.resp3a, { f, type: 'sine', dur: DUR - T.resp3a - 0.08, gain: g, a: 0.6, hold: DUR - T.resp3a - 1.5, bus: 'amb' });
      }
      k.play('thud', T.resp3a + 0.20, { gain: 0.80, f: 58 });
      ev(T.resp3a + 0.20, 'thud', 'respiro 4 final com mapa do Brasil e tema suave do canal', { som: 'sint' });
    },
  };
})());
