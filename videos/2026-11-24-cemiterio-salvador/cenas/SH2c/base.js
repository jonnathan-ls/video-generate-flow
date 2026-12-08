// B04 v7 — Ato 1c (181,870–258,926 s -> 77,056 s local, C13–C15).
// Zonas no mesmo mundo 3D ligadas por transição suave de névoa:
//   I   (x = 400,  0.00–4.05 s):  interior da igreja à luz de velas, lápides perto do altar + moldura simétrica igreja-piedade-bahia-rugendas.jpg
//   P   (x = 800,  4.05–10.30 s): lei com carimbo ("proibia") + pena desenhando planta do Campo Santo
//   M   (x = 1100, 10.30–15.30 s): moedas das irmandades caindo na bandeja de prata + livro de contas
//   A   (x = 0,    15.30–30.33 s): MOMENTO ÉPICO Cemiterada (out 1836): multidão com machados + muro e capela desabam COM FÍSICA (bake.json) + [respiro 3] poeira + "CEMITERADA"
//   R   (x = 1400, 30.33–40.00 s): reconstrução do Campo Santo pedra por pedra até 1844
//   G   (x = 1800, 40.00–43.45 s): fechamento do Campo da Pólvora + portão de ferro batendo ("fechou")
//   W   (x = 2200, 43.45–63.90 s): corte em raio-X: entulho de obra -> camadas subindo quase 3 m -> cidade + moldura igreja-salvador-1858-frond.jpg -> Pupileira (faixas + carros + [respiro 2])
//   W2  (x = 2200, 63.90–67.35 s): Rehook pt 1: chão cinza e subsolo escurecem e somem na névoa
//   Q   (x = 2600, 67.35–70.45 s): Rehook pt 2: estante de livros antigos acende e página vira ("papéis")
//   MAP (x = 3000, 70.45–77.056 s): Rehook pt 3: mapa sépia do séc. XVIII desliza e cruz minúscula + Y brilha no canto (corte seco p/ CP2)
window.PRELOAD = [
  new Promise((res) => { const s = document.createElement('script'); s.src = './qkit.js'; s.onload = res; s.onerror = res; document.head.appendChild(s); }),
  new Promise((res) => { const im = new Image(); im.onload = () => { window.__rugIgreja = im; res(); }; im.onerror = () => res(); im.src = './igreja-piedade-bahia-rugendas.jpg'; }),
  new Promise((res) => { const im = new Image(); im.onload = () => { window.__frond1858 = im; res(); }; im.onerror = () => res(); im.src = './igreja-salvador-1858-frond.jpg'; }),
  fetch('./bake.json').then((r) => r.json()).then((b) => { window.BAKE = b; }),
];

window.STYLE = window.registerStyle((() => {
  const DUR = 77.056;
  const IX = 400, PX = 800, MX = 1100, RX = 1400, GX = 1800, WX0 = 2200, QX = 2600, MPX = 3000;
  const J = [4.05, 10.30, 15.30, 30.33, 40.00, 43.45, 63.90, 67.35, 70.45];
  const zoneOf = (t) => (
    t < J[0] ? 'I' : t < J[1] ? 'P' : t < J[2] ? 'M' : t < J[3] ? 'A' :
    t < J[4] ? 'R' : t < J[5] ? 'G' : t < J[6] ? 'W' : t < J[7] ? 'W2' :
    t < J[8] ? 'Q' : 'MAP'
  );

  // Gatilhos exatos de media/pt-br-historia/cemiterio/blocos/B04/words.json
  const T_BELL = 2.65;
  const T_STAMP = 4.97, PLAN0 = 6.50, PLAN1 = 9.85;
  const COIN0 = 10.95, NCOIN = 30;
  // Cemiterada (Zona A na origem x = 0 para casar com bake.json: muro em WX = 34)
  const WX = 34, T_AXE = 20.10, T_FALL = 22.35, T_ROOF = T_FALL + 1.15, T_CEM_TITLE = 26.63;
  const NCROWD = 252, NLANE = 14;
  // Reconstrução 1844 (R) e Fechamento (G)
  const R0 = 32.80, R_ROW = 0.72, NROW = 6, T_GATE = 38.13;
  const T_SLAM = 41.65;
  // Corte 3 m + cidade + Pupileira (W)
  const SAND = { y0: 0, h: 1.05, t0: 47.20, t1: 48.75 };
  const RUB = { y0: 1.05, h: 1.15, t0: 48.85, t1: 50.35 };
  const ASP = { y0: 2.20, h: 0.80, t0: 50.45, t1: 51.85 };
  const TOP = 3.00;
  const T_CITY0 = 52.65, T_STRIPE0 = 55.60, STRIPE_DT = 0.42, NSTRIPE = 9;
  const T_PAGE = 69.25, T_MARK = 71.10;

  // ---------------- câmeras (sempre vivas, zero quadro parado > 2,5 s)
  const CAM = {
    I: [[0.0, [IX - 0.5, 1.85, -3.5]], [2.1, [IX - 1.1, 1.95, -13.0]], [J[0], [IX - 1.7, 2.25, -20.5]]],
    IA: [[0.0, [IX + 0.5, 1.3, -18.0]], [2.1, [IX + 3.4, 2.35, -21.0]], [J[0], [IX + 4.8, 2.55, -23.5]]],
    P: [[J[0], [PX - 0.35, 2.15, 1.45]], [5.6, [PX - 0.50, 2.05, 1.18]], [7.4, [PX + 0.48, 2.35, 1.18]], [J[1], [PX + 0.35, 2.75, 1.65]]],
    PA: [[J[0], [PX - 0.55, 0.78, 0.0]], [5.6, [PX - 0.55, 0.78, 0.0]], [7.4, [PX + 0.55, 0.78, 0.0]], [J[1], [PX + 0.25, 0.78, 0.0]]],
    M: [[J[1], [MX - 1.1, 1.42, 1.32]], [12.8, [MX - 0.25, 1.36, 1.18]], [J[2], [MX + 0.48, 1.32, 1.16]]],
    MA: [[J[1], [MX - 0.2, 0.82, 0.0]], [12.8, [MX + 0.15, 0.82, 0.0]], [J[2], [MX + 0.65, 0.80, 0.0]]],
    A: [
      [J[2], [11.0, 1.6, 18.0]],
      [18.2, [21.5, 1.8, 19.0]],
      [20.4, [26.8, 2.1, 17.5]],
      [22.35, [27.8, 3.4, 17.5]],
      [23.8, [32.5, 6.4, 18.5]],
      [25.6, [39.5, 8.2, 20.5]],
      [27.4, [41.5, 8.5, 18.5]],
      [J[3], [37.0, 7.8, 13.5]],
    ],
    AA: [
      [J[2], [20.0, 1.8, 0.0]],
      [18.2, [30.0, 1.9, -1.0]],
      [20.4, [34.0, 1.8, 0.0]],
      [22.35, [35.0, 1.7, -1.0]],
      [23.8, [39.5, 1.1, 0.0]],
      [25.6, [44.0, 1.2, 0.0]],
      [27.4, [45.5, 1.2, 0.0]],
      [J[3], [46.0, 1.2, 0.0]],
    ],
    R: [[J[3], [RX - 13.5, 1.6, 9.2]], [34.2, [RX - 6.0, 2.0, 9.2]], [37.4, [RX - 0.6, 2.2, 8.2]], [39.0, [RX, 2.0, 3.0]], [J[4], [RX, 1.9, -2.0]]],
    RA: [[J[3], [RX - 7.0, 1.5, 0.0]], [34.2, [RX - 3.0, 2.2, 0.0]], [37.4, [RX, 2.2, 0.0]], [39.0, [RX, 2.0, -5.0]], [J[4], [RX, 1.9, -10.0]]],
    G: [[J[4], [GX - 1.1, 1.15, 3.5]], [41.2, [GX - 2.3, 1.85, 7.2]], [42.2, [GX - 2.6, 2.1, 8.5]], [J[5], [GX - 3.2, 2.4, 9.8]]],
    GA: [[J[4], [GX - 1.2, 0.62, 2.4]], [41.2, [GX, 1.8, -0.5]], [42.2, [GX, 1.8, -0.6]], [J[5], [GX, 1.6, -1.5]]],
    W: [
      [J[5], [WX0 + 9.0, 3.2, 11.5]],
      [46.8, [WX0 + 11.0, 3.4, 13.5]],
      [49.8, [WX0 + 8.5, 4.4, 17.5]],
      [52.4, [WX0 + 6.0, 5.2, 19.5]],
      [54.2, [WX0 - 10.5, 6.2, 11.5]],
      [55.8, [WX0 - 9.5, 6.2, 10.8]],
      [57.5, [WX0 + 1.5, 9.2, 22.0]],
      [60.5, [WX0 + 13.5, 8.5, 24.5]],
      [62.0, [WX0 + 11.5, 8.8, 27.5]],
      [J[6], [WX0 + 9.5, 9.4, 31.5]],
    ],
    WA: [
      [J[5], [WX0 + 16.5, 0.8, -2.0]],
      [46.8, [WX0 + 14.0, 0.9, -1.0]],
      [49.8, [WX0 + 8.0, 1.6, 0.0]],
      [52.4, [WX0 + 6.0, 2.0, 0.0]],
      [54.2, [WX0 - 15.5, 5.6, -5.8]],
      [55.8, [WX0 - 15.5, 5.6, -5.8]],
      [57.5, [WX0 + 3.0, 3.5, -4.0]],
      [60.5, [WX0 + 14.5, 4.6, -7.0]],
      [62.0, [WX0 + 8.0, 3.0, -4.0]],
      [J[6], [WX0 + 6.0, 2.8, -4.0]],
    ],
    W2: [[J[6], [WX0 + 9.5, 9.4, 31.5]], [J[7], [WX0 + 3.5, 6.2, 22.5]]],
    W2A: [[J[6], [WX0 + 6.0, 2.8, -4.0]], [J[7], [WX0 + 1.0, 1.8, -4.0]]],
    Q: [[J[7], [QX - 7.6, 2.25, 4.7]], [69.0, [QX - 4.4, 2.1, 4.5]], [J[8], [QX - 1.2, 2.0, 4.4]]],
    QA: [[J[7], [QX - 5.6, 1.4, 0.5]], [69.0, [QX - 3.6, 1.5, 0.3]], [J[8], [QX + 0.6, 1.7, 0.0]]],
    MAP: [[J[8], [MPX - 0.08, 2.0, 0.92]], [72.6, [MPX + 0.22, 1.50, 0.48]], [74.8, [MPX + 0.34, 1.18, 0.28]], [DUR, [MPX + 0.35, 1.13, 0.25]]],
    MAPA: [[J[8], [MPX, 0.78, 0.0]], [72.6, [MPX + 0.26, 0.78, 0.16]], [74.8, [MPX + 0.34, 0.78, 0.21]], [DUR, [MPX + 0.34, 0.78, 0.21]]],
  };

  const FOV = { I: 42, P: 38, M: 34, A: 44, R: 42, G: 36, W: 38, W2: 38, Q: 38, MAP: 34 };
  const APER = { I: 0.010, P: 0.004, M: 0.004, A: 0.012, R: 0.010, G: 0.006, W: 0.010, W2: 0.010, Q: 0.006, MAP: 0.004 };
  const CENTER = { I: [IX, 0, -18], P: [PX, 0.8, 0], M: [MX, 0.8, 0], A: [30, 0, 0], R: [RX, 0, 0], G: [GX, 0, 0], W: [WX0 + 4, 0, -4], W2: [WX0 + 4, 0, -4], Q: [QX, 1.5, 0], MAP: [MPX, 0.8, 0] };
  const FOGR = { I: [14, 72], P: [8, 40], M: [6, 30], A: [40, 190], R: [40, 200], G: [30, 160], W: [55, 250], W2: [14, 75], Q: [14, 60], MAP: [6, 28] };

  const LT = {
    I: { top: '#1a120c', mid: '#241810', low: '#2a1c12', fog: '#2b1d14', sun: '#000000', pow: 0, dir: [0.2, 0.5, 0.8], env: 0.12, sky: 0, glow: 0 },
    P: { top: '#0a0604', mid: '#120a06', low: '#1a100a', fog: '#150d08', sun: '#000000', pow: 0, dir: [0.2, 0.5, 0.8], env: 0.14, sky: 0, glow: 0 },
    M: { top: '#0a0604', mid: '#120a06', low: '#1a100a', fog: '#150d08', sun: '#000000', pow: 0, dir: [0.2, 0.5, 0.8], env: 0.14, sky: 0, glow: 0 },
    A: { top: '#7aa2cc', mid: '#f3c99c', low: '#f8d6a8', fog: '#f0c490', sun: '#ffc78a', pow: 4.4, dir: [0.8, 0.22, -0.4], env: 0.65, sky: 0.7, glow: 0.7 },
    R: { top: '#5f98cf', mid: '#dfe6e8', low: '#f0e8d6', fog: '#e6e2d2', sun: '#fff0d8', pow: 3.6, dir: [-0.5, 0.55, 0.55], env: 0.6, sky: 0.8, glow: 0.3 },
    G: { top: '#8fa0b4', mid: '#d6d2c6', low: '#e2d8c4', fog: '#d4cfc2', sun: '#f2e2c8', pow: 2.2, dir: [0.4, 0.45, 0.7], env: 0.55, sky: 0.9, glow: 0.2 },
    W: { top: '#070d1c', mid: '#142036', low: '#243049', fog: '#121a2c', sun: '#ffa955', pow: 3.4, dir: [0.55, 0.42, 0.62], env: 0.26, sky: 0.22, glow: 0.3 }, // SH2: noite de chuva (céu azul-escuro, luz âmbar na terra)
    W2: { top: '#202634', mid: '#3a4150', low: '#525866', fog: '#2d323e', sun: '#9aa4b8', pow: 0.8, dir: [0.45, 0.5, 0.5], env: 0.22, sky: 0.25, glow: 0.05 },
    Q: { top: '#18110b', mid: '#22170f', low: '#2a1c12', fog: '#241810', sun: '#000000', pow: 0, dir: [0.2, 0.5, 0.8], env: 0.32, sky: 0, glow: 0 },
    MAP: { top: '#0c0907', mid: '#140e0a', low: '#1a120d', fog: '#120d09', sun: '#000000', pow: 0, dir: [0.2, 0.5, 0.8], env: 0.16, sky: 0, glow: 0 },
  };

  return {
    id: 'cemiterio-B04', name: 'B04 Ato 1c v7', duration: DUR,
    fonts: ['400 150px "Anton"', '600 150px "Inter"'],
    render: { samples: 32, shutter: 0.32, tone: 'neutral', exposure: 1.08, bloom: 0.42, bloomThreshold: 1.0, vignette: 0.14, grain: 0.012, fov: 42, near: 0.05, far: 700, background: '#241810', shadows: true },

    build(S) {
      const { THREE, scene, camera } = S;
      const LP = window.QK, { PAL, B } = LP, MAT = LP.MAT, BK = window.BAKE;
      const C = (h) => new THREE.Color(h);
      const castAll = (o) => o.traverse((m) => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });
      const N = K.noise(29);
      const M4 = new THREE.Matrix4(), _p = new THREE.Vector3(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _s = new THREE.Vector3(), _fog = new THREE.Color();
      const inst = (geo, n, mat) => { const m = new THREE.InstancedMesh(geo, mat || MAT, n); m.castShadow = true; m.receiveShadow = true; m.frustumCulled = false; scene.add(m); return m; };

      K.env(S, { top: '#90aed0', horizon: '#ffcf96', bottom: '#9a8060', intensity: 0.6, panels: [{ pos: [30, 12, -20], size: [10, 10], color: '#ffc27a', power: 11, round: true }, { pos: [6, 6, 20], size: [14, 8], color: '#ffe0b8', power: 2.0 }] });
      const sun = K.sun(S, { pos: [60, 30, -20], target: [30, 0, 0], color: '#ffc78a', power: 4.4, size: 58, soft: 1.3, mapSize: 4096, far: 240, normalBias: 0.03 });
      const skyL = K.skyLight(S, { color: '#a9bfe8', power: 0.75, size: 58, center: [30, 1, 0], mapSize: 2048, spread: 0.9 });
      scene.fog = new THREE.Fog('#2b1d14', 14, 72);
      const sky = LP.sky(S, { top: '#7aa2cc', mid: '#f3c99c', low: '#f8d6a8', glowDir: [0.8, 0.22, -0.4], glowC: '#ffcf8a', glow: 0.7 });
      const LTc = {}; for (const z in LT) { const o = LT[z]; LTc[z] = Object.assign({}, o, { top: C(o.top), mid: C(o.mid), low: C(o.low), fog: C(o.fog), sun: C(o.sun), d: new THREE.Vector3(...o.dir).normalize() }); }
      const dipAt = (t) => { let d = 0; for (const j of J) d = Math.max(d, 1 - K.smooth(0, 0.36, Math.abs(t - j))); return d; };

      const linenTex = K.canvasTex(256, 400, (c, w, h) => {
        c.fillStyle = '#5a4634'; c.fillRect(0, 0, w, h);
        for (let i = 0; i < 800; i++) { c.fillStyle = `rgba(30,20,12,${0.14 + K.hash(i, 1) * 0.18})`; c.fillRect(K.hash(i, 2) * w, K.hash(i, 3) * h, 1 + K.hash(i, 4) * 3, 1); }
      });
      function wallFrame(x, y, z, w, h, tex, seed, rotY = 0) {
        const g = new THREE.Group(), b = B(seed), bd = 0.14, dp = 0.1;
        b.box(w, bd, dp, [0, h / 2 - bd / 2, 0], PAL.wood, { amt: 0.45 }); b.box(w, bd, dp, [0, -h / 2 + bd / 2, 0], PAL.wood, { amt: 0.45 });
        b.box(bd, h, dp, [-w / 2 + bd / 2, 0, 0], PAL.wood, { amt: 0.45 }); b.box(bd, h, dp, [w / 2 - bd / 2, 0, 0], PAL.wood, { amt: 0.45 });
        b.box(w, h, dp * 0.4, [0, 0, -dp * 0.35], PAL.woodLight, { amt: 0.35 });
        g.add(b.mesh());
        const pic = new THREE.Mesh(new THREE.PlaneGeometry(w - 2 * bd, h - 2 * bd), new THREE.MeshStandardMaterial({ map: tex, color: '#e6dbc8', roughness: 0.85 }));
        pic.position.z = 0.012; pic.receiveShadow = true; g.add(pic);
        g.position.set(x, y, z); g.rotation.y = rotY; castAll(g); scene.add(g); return g;
      }

      // ================================================= I: INTERIOR DA IGREJA + MOLDURA RUGENDAS (x = 400)
      const GOLD = new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 0.45, metalness: 0.15, emissive: '#7a5518', emissiveIntensity: 0.18 });
      { const b = B(400);
        b.box(11.6, 0.3, 36.4, [IX, -0.15, -18.1], '#4a382c', { amt: 0.45, seg: 6 });
        b.box(0.5, 9.2, 36.6, [IX - 5.85, 4.6, -18.1], PAL.whitewash, { amt: 0.35, seg: 3 }); b.box(0.5, 9.2, 36.6, [IX + 5.85, 4.6, -18.1], PAL.whitewash, { amt: 0.35, seg: 3 });
        b.box(12.2, 9.2, 0.5, [IX, 4.6, -36.25], PAL.whitewash, { amt: 0.35 });
        b.box(12.2, 0.3, 36.8, [IX, 9.35, -18.1], '#4a3022', { amt: 0.4, seg: 3 });
        for (let z = -3; z > -36; z -= 4.2) { b.box(11.6, 0.34, 0.4, [IX, 9.05, z], '#2e1e14', { amt: 0.4 }); for (const sx of [-1, 1]) b.box(0.5, 9, 0.5, [IX + sx * 5.4, 4.5, z], '#ece2cc', { amt: 0.3 }); }
        // lápides numeradas no piso
        for (let z = -4; z > -24; z -= 2.5) for (const ox of [-4.2, -2.5, 2.5, 4.2]) b.box(1.3, 0.07, 2.0, [IX + ox, 0.035, z], ['#cfc3ad', '#c4b8a2'], { amt: 0.5 });
        // altar e degraus
        for (let i = 0; i < 3; i++) b.box(10.4 - i * 1.2, 0.3, 4.2 - i * 1.0, [IX, 0.15 + i * 0.3, -33 - i * 0.2], ['#d8ccb4', '#cbbea6'], { amt: 0.4 });
        b.box(3.4, 1.2, 1.3, [IX, 1.5, -33.4], PAL.whitewash, { amt: 0.3 });
        scene.add(b.mesh());
        const g = B(431);
        for (const z of [-26.2, -28.9]) for (const ox of [-4.0, -2.0, 2.0, 4.0]) {
          g.box(1.6, 0.08, 2.2, [IX + ox, 0.04, z], '#d8cbb2', { amt: 0.4 });
          g.box(0.12, 0.14, 1.0, [IX + ox, 0.1, z], PAL.gold, { amt: 0.5 }); g.box(0.55, 0.14, 0.12, [IX + ox, 0.1, z - 0.15], PAL.gold, { amt: 0.5 });
        }
        g.box(11.2, 8.8, 0.6, [IX, 4.4, -35.8], '#c9962f', { amt: 0.7, seg: 4, segY: 4 });
        g.box(0.4, 3.0, 0.3, [IX, 5.0, -35.0], '#fff0c8', { amt: 0.3 }); g.box(1.8, 0.4, 0.3, [IX, 5.8, -35.0], '#fff0c8', { amt: 0.3 });
        const gm = new THREE.Mesh(g.geo(), GOLD); gm.receiveShadow = true; gm.castShadow = true; scene.add(gm);
      }
      const flameGeo = new THREE.ConeGeometry(0.026, 0.11, 5).translate(0, 0.07, 0), flameMat = LP.glowMat('#ffb050', 4);
      const flames = [], candleLights = [];
      { const sb = B(490);
        for (let z = -5.5; z > -30; z -= 5.2) for (const sx of [-1, 1]) {
          const x = IX + sx * 1.35; sb.cyl(0.04, 0.07, 1.45, 6, [x, 0.75, z], PAL.iron, { amt: 0.3 }); sb.cyl(0.14, 0.14, 0.04, 8, [x, 1.5, z], PAL.gold, { amt: 0.3 });
          sb.cyl(0.03, 0.032, 0.32, 7, [x, 1.68, z], '#efe3c8', { amt: 0.2 });
          const f = new THREE.Mesh(flameGeo, flameMat); f.position.set(x, 1.84, z); scene.add(f); flames.push({ f, ph: flames.length * 1.4 });
        }
        scene.add(sb.mesh());
      }
      for (const z of [-6, -15, -23, -31]) { const l = new THREE.PointLight('#ffa850', 0, 0, 2); l.position.set(IX, 2.3, z); scene.add(l); candleLights.push({ l, ph: z * 0.37 }); }
      // Moldura simétrica na parede direita da nave com igreja-piedade-bahia-rugendas.jpg
      const rugIgrejaTex = K.canvasTex(1480, 1000, (c, w, h) => {
        c.fillStyle = '#d6c6a8'; c.fillRect(0, 0, w, h);
        const im = window.__rugIgreja;
        if (im && im.width) { c.filter = 'contrast(1.08) brightness(1.02) sepia(0.08)'; c.drawImage(im, 0, 0, im.width, im.height, 0, 0, w, h); c.filter = 'none'; }
        const g = c.createRadialGradient(w / 2, h / 2, h * 0.35, w / 2, h / 2, w * 0.68); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(55,32,16,0.28)'); c.fillStyle = g; c.fillRect(0, 0, w, h);
      });
      wallFrame(IX + 5.42, 2.65, -23.5, 3.6, 2.48, rugIgrejaTex, 471, -Math.PI / 2);
      wallFrame(IX + 5.42, 2.65, -26.4, 1.45, 2.48, linenTex, 472, -Math.PI / 2);
      wallFrame(IX + 5.42, 2.65, -20.6, 1.45, 2.48, linenTex, 473, -Math.PI / 2);
      const spotI = K.spot(S, { pos: [IX + 0.5, 4.8, -21.0], target: [IX + 5.4, 2.65, -23.5], color: '#ffd098', power: 95, angle: 0.48, penumbra: 0.8, soft: 0.4, mapSize: 1024, far: 18 });

      // ================================================= P: LEI + CARIMBO + PLANTA CAMPO SANTO (x = 800)
      const TY = 0.76;
      { const b = B(600);
        b.box(5, 0.08, 2.8, [PX, TY - 0.04, 0], '#5a3a28', { amt: 0.4, seg: 4 });
        b.box(20, 6, 0.3, [PX, 3, -2.2], '#2a1e16', { amt: 0.3 });
        for (const [lx, lz] of [[-2.3, -1.2], [2.3, -1.2], [-2.3, 1.2], [2.3, 1.2]]) b.box(0.12, 0.72, 0.12, [PX + lx, 0.36, lz], PAL.wood, { amt: 0.3 });
        b.cyl(0.035, 0.045, 0.06, 8, [PX + 0.02, TY + 0.03, -0.72], '#1d2430', { amt: 0.2 });
        scene.add(b.mesh());
      }
      const LW = 0.9, LD = 1.26, LX = PX - 0.55, RXp = PX + 0.55;
      const drawLetter = (c, w, h, stamped) => {
        c.fillStyle = '#d8c59a'; c.fillRect(0, 0, w, h);
        for (let i = 0; i < 450; i++) { c.fillStyle = `rgba(130,90,50,${0.03 + K.hash(i, 1) * 0.06})`; c.fillRect(K.hash(i, 2) * w, K.hash(i, 3) * h, 3 + K.hash(i, 4) * 8, 2 + K.hash(i, 5) * 5); }
        c.strokeStyle = 'rgba(40,24,12,0.95)'; c.lineCap = 'round'; c.lineWidth = 9;
        c.beginPath(); for (let x = 150; x < 550; x += 4) { const y = 120 + Math.sin(x * 0.1) * 9; x === 150 ? c.moveTo(x, y) : c.lineTo(x, y); } c.stroke();
        c.lineWidth = 5; const r = K.rng(5);
        for (let ly = 240; ly < h - 230; ly += 38) { let x = 70 + r() * 20; while (x < w - 90) { const len = 36 + r() * 90; c.beginPath(); for (let xx = x; xx < Math.min(x + len, w - 80); xx += 3) { const y = ly + Math.sin(xx * 0.16) * 6; xx === x ? c.moveTo(xx, y) : c.lineTo(xx, y); } c.stroke(); x += len + 16; } }
        if (stamped) { c.strokeStyle = 'rgba(176,36,36,0.9)'; c.fillStyle = 'rgba(176,36,36,0.9)'; c.lineWidth = 12; c.strokeRect(430, 220, 190, 130); c.lineWidth = 8; c.beginPath(); c.moveTo(445, 232); c.lineTo(605, 338); c.moveTo(605, 232); c.lineTo(445, 338); c.stroke(); }
        const g = c.createRadialGradient(w / 2, h / 2, h * 0.3, w / 2, h / 2, h * 0.75); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(110,70,30,0.5)'); c.fillStyle = g; c.fillRect(0, 0, w, h);
      };
      const letterTex = K.canvasTex(700, 980, (c, w, h) => drawLetter(c, w, h, false)), letterKey = { v: false };
      const sheetMat = (tex) => [0, 1, 2, 3, 4, 5].map((i) => (i === 2 ? new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9 }) : new THREE.MeshStandardMaterial({ color: '#d8c8a0', roughness: 0.9 })));
      const letter = new THREE.Mesh(new THREE.BoxGeometry(LW, 0.008, LD), sheetMat(letterTex)); letter.position.set(LX, TY + 0.004, 0); letter.rotation.y = 0.05; letter.castShadow = true; letter.receiveShadow = true; scene.add(letter);
      { const b = B(610);
        b.cyl(0.085, 0.092, 0.022, 9, [0, 0.015, 0], ['#a8281f', '#b93024', '#962018'], { amt: 0.8, jit: 0.006 }); b.cyl(0.055, 0.055, 0.026, 9, [0, 0.022, 0], '#8e1c15', { amt: 0.6 });
        b.box(0.04, 0.004, 0.2, [-0.03, 0.004, 0.13], '#7a1c18', { amt: 0.3, rot: [0, 0.3, 0] }); b.box(0.04, 0.004, 0.2, [0.04, 0.004, 0.13], '#7a1c18', { amt: 0.3, rot: [0, -0.3, 0] });
        const seal = b.mesh(); seal.position.set(LX + 0.02, TY + 0.008, 0.46); castAll(seal); scene.add(seal);
      }
      const POW = 700, POH = 980;
      const WALLP = [[110, 250], [590, 250], [590, 850], [110, 850], [110, 250]];
      const SEGS = [
        [WALLP.slice(0, 3), [0.0, 0.22], 18], [WALLP.slice(2), [0.22, 0.5], 18],
        [[[270, 850], [270, 905], [330, 905], [330, 850]], [0.5, 0.56], 12], [[[370, 850], [370, 905], [430, 905], [430, 850]], [0.56, 0.62], 12],
        [[[350, 250], [350, 850]], [0.62, 0.7], 8], [[[110, 560], [590, 560]], [0.7, 0.78], 8],
        [[[270, 150], [430, 150], [430, 250], [270, 250], [270, 150]], [0.78, 0.9], 14], [[[262, 150], [350, 80], [438, 150]], [0.9, 0.96], 14], [[[350, 30], [350, 70]], [0.96, 1.0], 9], [[[332, 46], [368, 46]], [0.96, 1.0], 9],
      ];
      let penAt = [350, 250];
      const drawPlan = (c, w, h, prog) => {
        c.fillStyle = '#d9c598'; c.fillRect(0, 0, w, h);
        for (let i = 0; i < 400; i++) { c.fillStyle = `rgba(130,90,50,${0.03 + K.hash(i, 7) * 0.05})`; c.fillRect(K.hash(i, 8) * w, K.hash(i, 9) * h, 3 + K.hash(i, 10) * 8, 2 + K.hash(i, 11) * 5); }
        c.strokeStyle = '#241810'; c.lineCap = 'round'; c.lineJoin = 'round';
        for (const [pts, [a, b2], lw] of SEGS) {
          if (prog <= a) continue;
          const f = K.clamp((prog - a) / Math.max(0.001, b2 - a)); let len = 0; const L = []; for (let i = 1; i < pts.length; i++) { L.push(Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])); len += L[L.length - 1]; }
          let rem = f * len; c.lineWidth = lw * 1.35; c.beginPath(); c.moveTo(pts[0][0], pts[0][1]); let last = pts[0];
          for (let i = 1; i < pts.length && rem > 0; i++) { const k = Math.min(1, rem / L[i - 1]); last = [pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * k, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * k]; c.lineTo(last[0], last[1]); rem -= L[i - 1]; }
          c.stroke(); if (f < 1 && f > 0) penAt = last;
        }
        const g = c.createRadialGradient(w / 2, h / 2, h * 0.3, w / 2, h / 2, h * 0.75); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(110,70,30,0.45)'); c.fillStyle = g; c.fillRect(0, 0, w, h);
      };
      const planTex = K.canvasTex(POW, POH, (c, w, h) => drawPlan(c, w, h, 0)), planKey = { v: -1 };
      const plan = new THREE.Mesh(new THREE.BoxGeometry(LW, 0.008, LD), sheetMat(planTex)); plan.position.set(RXp, TY + 0.004, 0); plan.rotation.y = -0.03; plan.castShadow = true; plan.receiveShadow = true; scene.add(plan);
      const quill = new THREE.Group();
      { const qb = B(620); qb.cyl(0.004, 0.006, 0.24, 5, [0, 0.12, 0], '#efe6d0', { amt: 0.2 }); qb.box(0.05, 0.003, 0.2, [0.02, 0.2, 0.0], '#f4efe4', { amt: 0.2, rot: [0, 0, -0.2] }); qb.cone(0.006, 0.02, 4, [0, 0.005, 0], '#1a1a1a', { amt: 0.1, rot: [Math.PI, 0, 0] }); quill.add(qb.mesh()); quill.rotation.set(0, 0, -0.55); scene.add(quill); }
      const stamp = new THREE.Group();
      { const sb = B(630); sb.box(0.24, 0.03, 0.17, [0, 0.015, 0], '#7a1c18', { amt: 0.3 }); sb.box(0.2, 0.07, 0.13, [0, 0.065, 0], PAL.woodLight, { amt: 0.4 }); sb.cyl(0.03, 0.035, 0.16, 7, [0, 0.17, 0], PAL.wood, { amt: 0.4 }); sb.ico(0.05, 1, [0, 0.27, 0], PAL.wood, { amt: 0.4 }); stamp.add(sb.mesh()); castAll(stamp); scene.add(stamp); }
      const stampXZ = [LX + (550 / 700 - 0.5) * LW, ((285 / 980) - 0.5) * LD];
      const kp = new THREE.PointLight('#ffb870', 1.4, 0, 2); kp.position.set(PX + 0.9, 1.3, 0.5); scene.add(kp);
      const spotP = K.spot(S, { pos: [PX + 2.4, 2.6, 1.0], target: [PX, TY, 0], color: '#ffd0a0', power: 34, angle: 0.5, penumbra: 0.7, soft: 0.3, mapSize: 1024, far: 12 });

      // ================================================= M: MOEDAS DAS IRMANDADES + LIVRO DE CONTAS (x = 1100)
      const MY = 0.78;
      { const b = B(700);
        b.box(5.2, 0.08, 2.4, [MX, MY - 0.04, 0], '#4e3224', { amt: 0.4, seg: 4 });
        b.box(22, 7, 0.3, [MX, 3.5, -1.6], '#2a1e16', { amt: 0.3 });
        for (const [lx, lz] of [[-2.4, -1], [2.4, -1], [-2.4, 1], [2.4, 1]]) b.box(0.12, 0.72, 0.12, [MX + lx, 0.36, lz], PAL.wood, { amt: 0.3 });
        scene.add(b.mesh());
      }
      const TRAY = { x: MX - 0.05, z: 0, top: 0.87 };
      { const b = B(710);
        b.cyl(0.42, 0.36, 0.04, 18, [TRAY.x, MY + 0.04, 0], '#a3a9b4', { amt: 0.2, shade: 0.2 }); b.cyl(0.47, 0.45, 0.06, 18, [TRAY.x, MY + 0.07, 0], '#8f96a2', { amt: 0.2 });
        b.cyl(0.39, 0.34, 0.03, 18, [TRAY.x, MY + 0.06, 0], '#b4bac5', { amt: 0.15 });
        const m = new THREE.Mesh(b.geo(), LP.WET); m.castShadow = true; m.receiveShadow = true; scene.add(m);
      }
      const LGX = MX + 1.05;
      const ledTex = K.canvasTex(1000, 760, (c, w, h) => {
        c.fillStyle = '#e8d9b4'; c.fillRect(0, 0, w, h);
        c.strokeStyle = 'rgba(150,40,30,0.55)'; c.lineWidth = 4; for (const x of [70, 380, 430, 500, 810, 930]) { c.beginPath(); c.moveTo(x, 40); c.lineTo(x, h - 40); c.stroke(); }
        c.strokeStyle = 'rgba(110,80,50,0.35)'; c.lineWidth = 2; for (let y = 90; y < h - 40; y += 44) { c.beginPath(); c.moveTo(50, y); c.lineTo(w - 50, y); c.stroke(); }
        c.strokeStyle = 'rgba(40,24,12,0.9)'; c.lineCap = 'round'; c.lineWidth = 4; const r = K.rng(9);
        for (let y = 80; y < h - 50; y += 44) for (const [x0, x1] of [[85, 370], [515, 800]]) { let x = x0 + r() * 8; while (x < x1 - 20) { const len = 20 + r() * 55; c.beginPath(); for (let xx = x; xx < Math.min(x + len, x1); xx += 3) { const yy = y + Math.sin(xx * 0.2) * 4; xx === x ? c.moveTo(xx, yy) : c.lineTo(xx, yy); } c.stroke(); x += len + 14; } }
      });
      { const b = B(720);
        b.box(1.02, 0.03, 0.66, [LGX, MY + 0.015, 0], '#4a2618', { amt: 0.4 }); b.box(0.5, 0.045, 0.6, [LGX - 0.25, MY + 0.05, 0], '#d9c296', { amt: 0.2 }); b.box(0.5, 0.045, 0.6, [LGX + 0.25, MY + 0.05, 0], '#d9c296', { amt: 0.2 });
        const m = b.mesh(); castAll(m); scene.add(m);
        const pg = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 0.6), new THREE.MeshStandardMaterial({ map: ledTex, roughness: 0.9 })); pg.rotation.x = -Math.PI / 2; pg.position.set(LGX, MY + 0.0735, 0); pg.receiveShadow = true; scene.add(pg);
      }
      const candleM = { x: MX - 0.75, z: -0.55 };
      { const b = B(730); b.cyl(0.07, 0.09, 0.04, 8, [candleM.x, MY + 0.02, candleM.z], PAL.gold, { amt: 0.3 }); b.cyl(0.015, 0.02, 0.2, 6, [candleM.x, MY + 0.14, candleM.z], PAL.gold, { amt: 0.3 }); b.cyl(0.03, 0.032, 0.28, 7, [candleM.x, MY + 0.38, candleM.z], '#efe3c8', { amt: 0.2 }); scene.add(b.mesh()); }
      const mFlame = new THREE.Mesh(flameGeo, flameMat); mFlame.position.set(candleM.x, MY + 0.52, candleM.z); scene.add(mFlame);
      const mLamp = new THREE.PointLight('#ffa850', 2.0, 0, 2); mLamp.position.set(candleM.x, MY + 0.6, candleM.z + 0.1); scene.add(mLamp);
      const coinGeo = new THREE.CylinderGeometry(0.06, 0.06, 0.014, 10);
      const cm = (hex) => new THREE.MeshStandardMaterial({ color: hex, emissive: hex, emissiveIntensity: 0.18, roughness: 0.4, metalness: 0.3, flatShading: true });
      const coinMats = [cm('#e8b440'), cm('#aeb4be'), cm('#c87a48')];
      const coinI = coinMats.map((m) => inst(coinGeo, NCOIN, m));
      const COINS = Array.from({ length: NCOIN }, (_, i) => {
        const a = i * 2.39996, rr = 0.22 * Math.sqrt((i + 0.6) / NCOIN), layer = Math.floor(i / 8);
        return { t: COIN0 + i * 0.13 + (K.hash(i, 1) - 0.5) * 0.03, x: TRAY.x + Math.cos(a) * rr, z: Math.sin(a) * rr, y: TRAY.top - 0.008 + layer * 0.0135, m: i % 3, spin: 6 + K.hash(i, 2) * 8, A: 0.035 + K.hash(i, 3) * 0.03, tilt: (K.hash(i, 4) - 0.5) * 0.18 };
      });
      const mkL = new THREE.PointLight('#ffd8b0', 0.6, 0, 2); mkL.position.set(MX - 1.2, 1.6, 1.4); scene.add(mkL);
      const spotM = K.spot(S, { pos: [MX + 1.8, 2.8, 1.8], target: [MX, 0.85, 0], color: '#ffd0a0', power: 42, angle: 0.5, penumbra: 0.7, soft: 0.3, mapSize: 1024, far: 12 });

      // ================================================= A: MOMENTO ÉPICO — A CEMITERADA (x = 0, bake.json nativo!)
      const SKIN = [PAL.skinA, PAL.skinB, PAL.skinC, PAL.skinB], SHIRT = [PAL.cotton, PAL.cottonDark, '#d9c7a0', PAL.indigo, '#9c5a3c', PAL.cotton, '#e8dcc0', '#b8493a'];
      const SASH = ['#2f6a4a', '#b8493a', '#3b4f9a', '#d9a441'];
      const armGeo = (seed, shirt, skin, axe) => {
        const a = B(seed); a.cyl(0.06, 0.055, 0.62, 6, [0, -0.31, 0], shirt, { amt: 0.6 }); a.ico(0.065, 0, [0, -0.64, 0], skin, { amt: 0.3 });
        if (axe) { a.cyl(0.03, 0.035, 1.0, 5, [0, -0.98, 0], PAL.woodLight, { amt: 0.3 }); a.box(0.06, 0.22, 0.26, [0, -1.4, 0.1], PAL.iron, { amt: 0.3 }); }
        return a.geo();
      };
      const bodyGeo = (seed, o) => {
        const b = B(seed);
        b.cyl(0.075, 0.085, 0.82, 6, [-0.1, 0.41, 0], o.pants, { amt: 0.5 }); b.cyl(0.075, 0.085, 0.82, 6, [0.1, 0.41, 0], o.pants, { amt: 0.5 });
        if (o.skirt) b.cone(0.36, 0.95, 8, [0, 0.47, 0], o.skirt, { amt: 0.6, jit: 0.01 });
        b.cyl(0.2, 0.16, 0.6, 7, [0, 1.16, 0], o.shirt, { amt: 0.6, jit: 0.01 });
        b.box(0.1, 0.6, 0.03, [0.03, 1.17, 0.17], o.sash, { amt: 0.3, rot: [0, 0, 0.55] });
        b.ico(0.13, 1, [0, 1.59, 0], o.skin, { amt: 0.3, jit: 0.008 });
        b.ico(0.138, 1, [0, 1.62, -0.04], '#2a1c14', { amt: 0.3, scale: [1, 0.9, 1] });
        if (o.hat === 'brim') { b.cyl(0.25, 0.25, 0.03, 9, [0, 1.69, 0], o.hatC, { amt: 0.5 }); b.cyl(0.11, 0.13, 0.13, 7, [0, 1.75, 0], o.hatC, { amt: 0.5 }); }
        if (o.hat === 'wrap') b.ico(0.15, 1, [0, 1.66, 0], o.hatC, { amt: 0.5, scale: [1, 0.6, 1] });
        return b.geo();
      };
      const posed = (g, x, y, z, rx, rz) => { g.applyMatrix4(M4.compose(_p.set(x, y, z), _q.setFromEuler(_e.set(rx, 0, rz)), _s.set(1, 1, 1))); return g; };
      const POSE = [[-0.15, -2.5], [-0.15, -0.2], [-2.3, -0.3], [-0.2, -0.2], [-0.1, -0.1], [-2.6, -2.3], [-0.15, -0.2], [-0.15, -0.15]];
      const variants = [];
      for (let v = 0; v < 8; v++) {
        const o = { pants: v % 2 ? PAL.cotton : '#a89070', shirt: SHIRT[v], sash: SASH[v % 4], skin: SKIN[v % 4], hat: v % 3 === 0 ? 'brim' : (v % 3 === 1 ? 'wrap' : null), hatC: v % 2 ? '#3a2f26' : PAL.cotton, skirt: v === 4 || v === 7 ? [PAL.cotton, PAL.indigo][v % 2] : undefined };
        const [rl, rr2] = POSE[v], axeR = rr2 < -1.2, axeL = rl < -1.2;
        variants.push(LP.merge([bodyGeo(100 + v, o), posed(armGeo(110 + v, o.shirt, o.skin, axeL), -0.24, 1.4, 0, rl, -0.12), posed(armGeo(120 + v, o.shirt, o.skin, axeR), 0.24, 1.4, 0, rr2, 0.12)]));
      }
      const nV = variants.length, rrC = K.rng(1836), PEOPLE = [];
      for (let i = 0; i < NCROWD; i++) {
        const lane = i % NLANE, rank = Math.floor(i / NLANE) + 1;
        const zt = -9.2 + lane * (18.4 / (NLANE - 1)) + (rrC() - 0.5) * 0.55, xt = WX - 1.5 - rank * 1.05 + (rrC() - 0.5) * 0.4;
        const ta = J[2] + 3.0 + rank * 0.14 + rrC() * 0.5, v = 2.6 + (rrC() - 0.5) * 0.35;
        const front = zt > -1 && rrC() < 0.55;
        PEOPLE.push({ xt, zt, ta, v, x0: xt - v * (ta - J[2]), ph: rrC() * 6.28, front, face: front ? 0.15 + (rrC() - 0.5) * 0.5 : Math.PI / 2 + (rrC() - 0.5) * 0.35, s: 0.92 + rrC() * 0.16, var: Math.floor(rrC() * nV), hop: 0.7 + rrC() * 0.6 });
      }
      const crowdI = variants.map((g, v) => inst(g, Math.max(1, PEOPLE.filter((p) => p.var === v).length)));
      const peopleAt = (i, t) => {
        const p = PEOPLE[i], arrived = t >= p.ta, x = arrived ? p.xt : p.x0 + p.v * (t - J[2]);
        const walk = arrived ? 0 : 1, cheer = K.smooth(T_AXE - 0.8, T_AXE, t) * (1 - K.smooth(T_FALL + 2.2, T_FALL + 3.8, t) * 0.6);
        const bob = walk ? Math.abs(Math.sin((t + p.ph) * 5.4)) * 0.05 : Math.max(0, Math.sin(t * p.hop * 4.2 + p.ph)) * 0.07 * cheer;
        const jx = arrived ? Math.sin(t * 1.3 + p.ph) * 0.1 : 0, jz = arrived ? Math.sin(t * 1.1 + p.ph * 2) * 0.07 : 0;
        return { x: x + jx, z: p.zt + jz, y: bob, lean: arrived ? 0.05 * Math.sin(t * 5 + p.ph) * cheer : 0.03 * Math.sin((t + p.ph) * 5.4) };
      };
      const heroes = [];
      for (let l = 0; l < NLANE; l++) {
        const o = { pants: l % 2 ? PAL.cotton : '#a89070', shirt: SHIRT[(l + 3) % 8], sash: SASH[l % 4], skin: SKIN[l % 4], hat: l % 3 === 0 ? 'brim' : null, hatC: PAL.cottonDark };
        const g = new THREE.Group(), body = new THREE.Mesh(bodyGeo(200 + l, o), MAT);
        const armL = new THREE.Group(), armR = new THREE.Group(); armL.position.set(-0.24, 1.4, 0); armR.position.set(0.24, 1.4, 0);
        armL.add(new THREE.Mesh(armGeo(210 + l, o.shirt, o.skin, false), MAT)); armR.add(new THREE.Mesh(armGeo(220 + l, o.shirt, o.skin, true), MAT));
        g.add(body, armL, armR); castAll(g); scene.add(g);
        heroes.push({ g, armL, armR, z: -9.2 + l * (18.4 / (NLANE - 1)) + (K.hash(l, 3) - 0.5) * 0.4, ph: K.hash(l, 9) * 0.5, ta: J[2] + 3.2 + K.hash(l, 1) * 0.4 });
      }
      const banners = [];
      const bannerCols = [[PAL.redCloth, PAL.gold], ['#3b4f9a', PAL.whitewash], ['#6a3a7a', PAL.gold], [PAL.whitewash, PAL.redCloth], ['#2f6a4a', PAL.gold]];
      for (let k = 0; k < 10; k++) {
        const pi = (18 + k * 23) % NCROWD, [c, c2] = bannerCols[k % bannerCols.length];
        const b = B(300 + k); b.cyl(0.03, 0.03, 3.6, 5, [0, 1.8, 0], PAL.wood, { amt: 0.3 }); b.box(0.9, 0.05, 0.05, [0, 3.45, 0], PAL.wood);
        const flag = B(330 + k); flag.box(0.85, 1.15, 0.04, [0, -0.58, 0], c, { amt: 0.6 }); flag.box(0.1, 0.6, 0.05, [0, -0.55, 0.01], c2); flag.box(0.38, 0.1, 0.05, [0, -0.4, 0.01], c2); flag.box(0.85, 0.08, 0.05, [0, -1.1, 0.01], PAL.gold);
        const g = new THREE.Group(), fm = flag.mesh(); fm.position.set(0, 3.4, 0); g.add(b.mesh(), fm); scene.add(g); banners.push({ g, fm, pi, ph: k * 1.7 });
      }
      const puffGeo = (() => { const b = B(55); b.ico(1, 0, [0, 0, 0], ['#e8c9a0', '#f0d6b0', '#dcbf98'], { amt: 0.4, scale: [1.5, 0.8, 1.2] }); return b.geo(); })();
      const puffMat = new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 1, transparent: true, opacity: 0.3, depthWrite: false });
      const NF = 90, feet = inst(puffGeo, NF, puffMat); feet.castShadow = false;
      const strong = BK.impacts.filter((e) => e.v > 2.4).sort((a, b) => b.v - a.v).slice(0, 65).sort((a, b) => a.t - b.t);
      const big = inst(puffGeo, strong.length + 36, puffMat); big.castShadow = false;
      const DEBRIS = []; { const r = K.rng(8); for (let i = 0; i < 36; i++) DEBRIS.push({ x: WX + 0.5 + r() * 9, z: (r() - 0.5) * 22, t: T_FALL + 0.85 + r() * 1.6, s: 1.2 + r() * 1.6 }); }
      scene.add(LP.ground({ x0: -90, x1: 130, z0: -120, z1: 60, n: 96, m: 68, h: (x, z) => N.fbm(x * 0.05, z * 0.05) * 0.35 + Math.max(0, -z - 50) * 0.12, col: (x, z) => (Math.abs(z) < 12 && x < 36 ? (K.hash(x, z) < 0.5 ? '#c79e70' : '#bb926a') : (K.hash(x * 2, z) < 0.5 ? PAL.grass : PAL.meadow)), seed: 6 }));
      { const w = B(31);
        for (let i = 0; i < 18; i++) { const x = -56 + i * 8, z = -86 - K.hash(i, 1) * 14, y = Math.max(0, -z - 50) * 0.12 + 0.3, h = 3 + K.hash(i, 2) * 4; w.box(5.5, h, 5, [x, y + h / 2, z], [PAL.facadeA, PAL.facadeB, PAL.facadeD, PAL.whitewash], { amt: 0.5 }); w.cone(4, 1.3, 4, [x, y + h + 0.6, z], PAL.roof, { rot: [0, Math.PI / 4, 0], scale: [1, 1, 0.9] }); }
        scene.add(w.mesh());
      }
      for (const [x, z, h, s] of [[-10, -26, 9, 1], [8, -40, 8, 2], [60, -22, 8, 3], [66, 24, 7, 4], [90, 6, 8, 6]]) { const m = new THREE.Mesh(LP.palmGeo(s, h), MAT); m.position.set(x, 0.1, z); m.castShadow = true; scene.add(m); }
      // Capela do Campo Santo (paredes estáticas + telhado/muro vindos do bake.json!)
      { const c = B(32), CX0 = 42, CX1 = 50, CZ = 6, WH = 3.4;
        c.box(0.5, WH, 2 * CZ, [CX0, WH / 2, 0], PAL.whitewash, { amt: 0.35 }); c.box(0.5, WH, 2 * CZ, [CX1, WH / 2, 0], PAL.whitewash, { amt: 0.35 });
        c.box(CX1 - CX0, WH, 0.5, [46, WH / 2, -CZ], PAL.whitewash, { amt: 0.35 }); c.box(CX1 - CX0, WH, 0.5, [46, WH / 2, CZ], PAL.whitewash, { amt: 0.35 });
        c.box(CX1 - CX0, 0.2, 2 * CZ, [46, 0.1, 0], '#8a7058', { amt: 0.5 });
        c.box(0.06, 2.3, 1.6, [CX0 - 0.02, 1.15, 0], PAL.wood, { amt: 0.3 });
        c.box(2.4, 8.4, 2.4, [CX0 + 1.6, 4.2, -(CZ + 1.8)], PAL.whitewash, { amt: 0.35 }); c.cone(2.1, 2.6, 4, [CX0 + 1.6, 9.7, -(CZ + 1.8)], PAL.roof, { rot: [0, Math.PI / 4, 0] });
        c.box(0.3, 1.4, 0.15, [CX0 + 1.6, 11.7, -(CZ + 1.8)], PAL.iron); c.box(0.9, 0.15, 0.15, [CX0 + 1.6, 11.9, -(CZ + 1.8)], PAL.iron);
        scene.add(c.mesh());
      }
      const wallMats = ['#f3ecdc', '#ece2cc', '#f7f0e2'];
      const pieceMesh = BK.pieces.map((p) => {
        const b = B(500 + Math.floor(p.size[0] * 7));
        if (p.kind === 'brick') b.box(p.size[0], p.size[1], p.size[2], [0, 0, 0], wallMats[p.colour || 0], { amt: 0.5, seg: 1 });
        else b.box(p.size[0], p.size[1], p.size[2], [0, 0, 0], [PAL.roof, PAL.roofDark], { amt: 0.7, seg: 2 });
        const m = b.mesh(); m.castShadow = true; scene.add(m); return m;
      });
      const cracks = [];
      { const r = K.rng(77); for (let i = 0; i < 5; i++) { const b = B(900 + i), z = [-6.7, -0.7, 5.0, -10.4, 2.6][i], y = 0.6 + r() * 1.2;
        b.box(0.04, 0.12, 0.7, [0, 0, 0], '#3a2f26', { amt: 0.2, rot: [0.5, 0, 0.3] }); b.box(0.04, 0.5, 0.1, [0, 0.3, 0.2], '#3a2f26', { amt: 0.2, rot: [0.3, 0, 0.2] });
        const m = b.mesh({ cast: false }); m.position.set(WX - 0.3, y, z); scene.add(m); cracks.push({ m, t: T_AXE + 0.2 + i * 0.4 }); } }

      // ================================================= R: RECONSTRUÇÃO 1844 (x = 1400)
      scene.add(LP.ground({ x0: RX - 85, x1: RX + 85, z0: -85, z1: 55, n: 85, m: 65, h: (x, z) => N.fbm(x * 0.05, z * 0.05) * 0.3, col: (x, z) => (Math.abs(x - RX) < 3.2 && z > 0 ? '#c2a07a' : K.hash(x * 2, z) < 0.5 ? PAL.grass : PAL.meadow), seed: 61 }));
      const BRK = { w: 1.4, h: 0.55, d: 0.55 };
      const brickGeo = (() => { const b = B(41); b.box(BRK.w - 0.03, BRK.h - 0.02, BRK.d, [0, 0, 0], ['#f3ecdc', '#ece2cc', '#f7f0e2'], { amt: 0.4, seg: 2 }); return b.geo(); })();
      const stones = [];
      for (const side of [-1, 1]) for (let r = 0; r < NROW; r++) for (let c = 0; c < 9; c++) {
        stones.push({ x: RX + side * (3.4 + c * BRK.w + (r % 2 ? BRK.w / 2 : 0)), y: BRK.h / 2 + r * BRK.h, z: 0, side, t: R0 + r * R_ROW + c * 0.035 + K.hash(r, c) * 0.12 });
      }
      const stoneI = inst(brickGeo, stones.length);
      for (let i = 0; i < stones.length; i++) stoneI.setColorAt(i, C('#ffffff').multiplyScalar(0.94 + K.hash(i, 5) * 0.1));
      const rLeaves = [];
      let gateMesh;
      { const g = B(42);
        for (const sx of [-1, 1]) { g.box(1.0, 4.4, 1.0, [RX + sx * 2.6, 2.2, 0], PAL.whitewash, { amt: 0.3 }); g.box(1.3, 0.3, 1.3, [RX + sx * 2.6, 4.5, 0], '#e3d7c0', { amt: 0.3 }); g.cone(0.55, 0.9, 4, [RX + sx * 2.6, 5.1, 0], PAL.roof, { rot: [0, Math.PI / 4, 0] }); }
        g.box(5.6, 0.5, 0.7, [RX, 4.15, 0], '#e3d7c0', { amt: 0.3 });
        gateMesh = g.mesh(); scene.add(gateMesh);
        for (const sx of [-1, 1]) {
          const lg = new THREE.Group(), lb = B(44 + sx);
          lb.box(0.1, 3.4, 0.08, [-sx * 0.8, 1.7, 0], PAL.iron, { amt: 0.2 });
          for (let k = 0; k < 5; k++) lb.box(0.05, 3.2, 0.05, [-sx * (0.2 + k * 0.28), 1.7, 0], PAL.iron, { amt: 0.2 });
          lg.add(lb.mesh()); lg.position.set(RX + sx * 2.1, 0, 0); lg.rotation.y = -sx * 1.4; castAll(lg); scene.add(lg); rLeaves.push(lg);
        }
      }
      const plate = LP.label('1844', { size: 0.36, color: '#22303c', bg: '#e6d8b8', pad: 0.35, emissive: 0.1 }); plate.position.set(RX, 4.15, 0.38); scene.add(plate);
      { const postsR = B(45);
        postsR.box(7, 6, 10, [RX, 3, -22], PAL.whitewash, { amt: 0.35 }); postsR.cone(6.4, 2.6, 4, [RX, 7.3, -22], PAL.roof, { rot: [0, Math.PI / 4, 0], scale: [0.9, 1, 1.3] });
        for (let i = 0; i < 24; i++) { const x = RX - 11 + (i % 8) * 3.1 + K.hash(i, 1), z = -7 - Math.floor(i / 8) * 3.4; postsR.box(0.14, 1.0, 0.14, [x, 0.5, z], PAL.wood, { amt: 0.4 }); postsR.box(0.6, 0.14, 0.14, [x, 0.8, z], PAL.wood, { amt: 0.4 }); }
        scene.add(postsR.mesh());
      }
      const masons = [];
      for (let k = 0; k < 4; k++) {
        const o = { pants: '#a89070', shirt: [PAL.cotton, '#d9c7a0', PAL.indigo, PAL.cottonDark][k], sash: SASH[k], skin: SKIN[k], hat: k % 2 ? 'brim' : null, hatC: PAL.cotton };
        const g = new THREE.Group(), body = new THREE.Mesh(bodyGeo(260 + k, o), MAT), armR = new THREE.Group(), armL = new THREE.Group(); armR.position.set(0.24, 1.4, 0); armL.position.set(-0.24, 1.4, 0);
        const ham = B(270 + k); ham.cyl(0.03, 0.03, 0.45, 5, [0, -0.85, 0], PAL.woodLight); ham.box(0.1, 0.14, 0.2, [0, -1.1, 0], PAL.iron);
        armR.add(new THREE.Mesh(armGeo(280 + k, o.shirt, o.skin, false), MAT), ham.mesh()); armL.add(new THREE.Mesh(armGeo(290 + k, o.shirt, o.skin, false), MAT));
        g.add(body, armL, armR); castAll(g); g.position.set(RX + [-9, -5.5, 6.5, 11][k], 0, 1.8); scene.add(g); masons.push({ g, armR, armL, k });
      }

      // ================================================= G: FECHAMENTO DO CAMPO DA PÓLVORA (x = 1800)
      scene.add(LP.ground({ x0: GX - 85, x1: GX + 85, z0: -85, z1: 55, n: 80, m: 64, h: (x, z) => N.fbm(x * 0.07, z * 0.07) * 0.45 * (z < -2 ? 1 : 0.2), col: (x, z) => (z < -1 ? (K.hash(x * 3, z) < 0.5 ? '#9c8a62' : '#8a7a58') : (Math.abs(x - GX) < 3 ? '#b59d78' : (K.hash(x * 2, z) < 0.5 ? '#a8a068' : '#98985c'))), seed: 71 }));
      { const g = B(72);
        for (const sx of [-1, 1]) { g.box(1.0, 4.0, 1.0, [GX + sx * 2.7, 2.0, 0], '#d9d0bc', { amt: 0.5 }); g.box(1.3, 0.28, 1.3, [GX + sx * 2.7, 4.1, 0], '#c4baa4', { amt: 0.4 }); }
        for (const sx of [-1, 1]) for (let k = 0; k < 6; k++) g.box(0.6, 2.4 + K.hash(k, sx) * 0.6, 0.45, [GX + sx * (3.6 + k * 1.0), 1.4, 0], ['#d9d0bc', '#cfc5ae'], { amt: 0.5, jit: 0.03 });
        for (let i = 0; i < 24; i++) { const x = GX - 20 + K.hash(i, 1) * 40, z = -6 - K.hash(i, 2) * 34; g.ico(0.7 + K.hash(i, 3) * 0.8, 1, [x, 0.12, z], ['#6f5a3c', '#7a6444'], { scale: [1.5, 0.28, 0.8], jit: 0.06 }); }
        scene.add(g.mesh());
      }
      const iron = [];
      for (const sx of [-1, 1]) {
        const lg = new THREE.Group(), lb = B(73 + sx);
        lb.box(0.12, 3.5, 0.1, [-sx * 1.5, 1.75, 0], PAL.iron, { amt: 0.2 });
        for (let k = 0; k < 9; k++) lb.box(0.05, 3.3, 0.05, [-sx * (0.1 + k * 0.32), 1.75, 0], PAL.iron, { amt: 0.2 });
        lb.box(3.0, 0.1, 0.07, [-sx * 0.75, 0.55, 0], PAL.iron); lb.box(3.0, 0.1, 0.07, [-sx * 0.75, 3.0, 0], PAL.iron); lb.box(3.0, 0.1, 0.07, [-sx * 0.75, 1.8, 0], PAL.iron);
        lg.add(lb.mesh()); lg.position.set(GX + sx * 2.15, 0, 0); castAll(lg); scene.add(lg); iron.push({ lg, sx });
      }
      const stoneX = GX - 1.2, stoneZ = 2.4;
      { const b = B(74); b.box(1.6, 0.6, 1.2, [stoneX, 0.3, stoneZ], '#c9bfa8', { amt: 0.5, jit: 0.02 }); scene.add(b.mesh()); }
      const paperG = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.008, 1.26), sheetMat(letterTex)); paperG.position.set(stoneX, 0.604, stoneZ); paperG.rotation.y = 0.35; castAll(paperG); scene.add(paperG);
      const dustS = inst(puffGeo, 1, puffMat); dustS.castShadow = false;
      const kP = new THREE.PointLight('#ffd8b0', 0, 0, 2); kP.position.set(GX - 2.6, 2.0, 6.5); scene.add(kP);

      // ================================================= W / W2: CORTE 3 M + ENTULHO + CIDADE + FROND 1858 + PUPILEIRA (x = 2200)
      const X0 = WX0 - 80, X1 = WX0 + 80, ZB = -56;
      const layerMesh = (L, col, seed, bits) => {
        const g = new THREE.Group(), b = B(seed), n = 32, w = (X1 - X0) / n;
        for (let i = 0; i < n; i++) b.box(w * 1.02, L.h, 0.6, [X0 + (i + 0.5) * w, L.h / 2, -0.3], col, { amt: 0.55, jit: 0.04, seg: 2 });
        b.box(X1 - X0, L.h, -ZB - 0.6, [WX0, L.h / 2, (ZB - 0.6) / 2], col, { amt: 0.3 });
        const r = K.rng(seed);
        for (let i = 0; i < bits.n; i++) { const x = X0 + 1 + r() * (X1 - X0 - 2), y = 0.1 + r() * (L.h - 0.2), s = bits.s0 + r() * bits.s1; b.ico(s, 0, [x, y, 0.02], bits.cols[i % bits.cols.length], { amt: 0.4, scale: [1.3, 0.8, 0.5] }); }
        const m = b.mesh(); castAll(m); g.add(m); g.position.y = L.y0; g.scale.y = 0.001; scene.add(g); return g;
      };
      { const b = B(11), n = 32, w = (X1 - X0) / n;
        for (let i = 0; i < n; i++) b.box(w * 1.02, 5.5, 0.6, [X0 + (i + 0.5) * w, -2.75, -0.3], ['#5a3a28', '#5f3d2a', '#563624'], { amt: 0.7, jit: 0.05, seg: 2, segY: 2 });
        b.box(X1 - X0, 5.5, -ZB - 0.6, [WX0, -2.75, (ZB - 0.6) / 2], '#5a3a28', { amt: 0.3 });
        const COVAS = [[-25, -0.55, 2.0], [-20, -0.8, 1.8], [-15, -0.52, 2.1], [-10, -0.82, 1.8], [-5, -0.55, 2.1], [0, -0.8, 1.9], [5, -0.55, 2.1], [10, -0.82, 1.8], [15, -0.52, 2.0], [20, -0.8, 1.8], [25, -0.55, 2.1]];
        COVAS.forEach(([ox, y, ww], i) => {
          const x = WX0 + ox;
          b.ico(ww * 0.72, 1, [x, y, 0.025], ['#7a5236', '#85583a'], { scale: [1.0, 0.42, 0.02], jit: 0.06, amt: 0.6 });
          const r2 = K.rng(100 + i);
          for (let k = 0; k < 4; k++) b.ico(ww * (0.34 + r2() * 0.16), 1, [x + (r2() - 0.5) * ww * 0.8, y + (r2() - 0.5) * 0.22, 0.045 + k * 0.004], ['#1d100a', '#25150d', '#2b1a10'], { scale: [1.0, 0.36 + r2() * 0.14, 0.02], jit: 0.07, amt: 0.5 });
        });
        scene.add(b.mesh());
      }
      const sandL = layerMesh(SAND, ['#f0dca6', '#ead49a', '#f4e2b0'], 111, { n: 80, s0: 0.03, s1: 0.06, cols: ['#dcc58e', '#e8d29c'] });
      const rubL = layerMesh(RUB, ['#c98d3a', '#c4853a', '#cf9444'], 112, { n: 260, s0: 0.07, s1: 0.15, cols: ['#a8733a', '#d9a35a', '#8e8a84', '#b9603e'] });
      const aspL = layerMesh(ASP, ['#4a4f58', '#454a53', '#4e535c'], 113, { n: 0, s0: 0, s1: 0, cols: ['#3a3f48'] });
      const groundW = (() => { const g = new THREE.PlaneGeometry(X1 - X0, -ZB); g.rotateX(-Math.PI / 2); g.translate(WX0, 0, ZB / 2); const m = new THREE.Mesh(LP.facet(g, (c, n, i) => LP.tone('#c9c1ac', i * 1.3, 1)), MAT); m.position.y = TOP + 0.004; m.receiveShadow = true; m.visible = false; scene.add(m); return m; })();
      const rise = (L, t) => Math.max(0.001, K.ease.inOut(K.seg(t, L.t0, L.t1)));

      // Carroças despejando entulho da obra vizinha (43.5–47.5 s)
      const stoneGeo = (() => { const b = B(21); b.ico(0.16, 0, [0, 0, 0], ['#a8733a', '#d9a35a', '#8e8a84', '#b9603e'], { amt: 1 }); return b.geo(); })();
      const NS = 160, chunks = [], cartD = [[43.6, 45.4, WX0 + 17.5], [45.2, 47.0, WX0 + 19.5]];
      for (let i = 0; i < NS; i++) {
        const c = cartD[i < 80 ? 0 : 1], u = (i % 80) / 80;
        chunks.push({ x0: c[2] - 1.3, x: c[2] + (K.hash(i, 1) - 0.5) * 3.0, z: -2.2 - K.hash(i, 3) * 3.0, tl: K.lerp(c[0] + 0.1, c[1], u), tf: 0.5 + K.hash(i, 4) * 0.25, s: 0.7 + K.hash(i, 5) * 1.1, ry: K.hash(i, 6) * 6, f: i / NS });
      }
      const chunkI = inst(stoneGeo, NS);
      const cartGeo = (() => { const b = B(22); b.box(2.2, 0.16, 1.4, [0, 0.9, 0], PAL.woodLight, { amt: 0.5 }); for (const sz of [-1, 1]) b.box(2.2, 0.5, 0.1, [0, 1.2, sz * 0.7], PAL.wood, { amt: 0.5 }); for (const sz of [-1, 1]) b.cyl(0.55, 0.55, 0.12, 8, [0, 0.55, sz * 0.8], PAL.wood, { rot: [Math.PI / 2, 0, 0], amt: 0.4 }); return b.geo(); })();
      const cartsW = cartD.map((c, k) => { const g = new THREE.Group(), ct = new THREE.Mesh(cartGeo, MAT); g.add(ct); castAll(g); g.position.set(c[2] - 1.6, 0, -2.5); scene.add(g); return { g, ct, c, k }; });

      // Cidade crescendo em volta + moldura simétrica com foto histórica igreja-salvador-1858-frond.jpg!
      const houseV = [PAL.facadeA, PAL.facadeB, PAL.facadeD, '#e6b9b0', PAL.whitewash].map((c, i) => {
        const b = B(60 + i); b.box(1, 1, 1, [0, 0.5, 0], c, { amt: 0.5 });
        for (let fy = 0.28; fy < 0.9; fy += 0.3) for (const fx of [-0.25, 0.25]) b.box(0.14, 0.14, 0.02, [fx, fy, 0.51], '#4a3a30', { amt: 0.2 });
        b.cone(0.78, 0.35, 4, [0, 1.17, 0], PAL.roof, { rot: [0, Math.PI / 4, 0], scale: [1, 1, 0.9] }); return b.geo();
      });
      const HOUSES = [];
      { const r = K.rng(36);
        for (let i = 0; i < 110; i++) {
          const x = WX0 - 70 + r() * 140, z = -11 - r() * 38, w = 4.2 + r() * 2.5, h = 3 + r() * 4.8, d = 4 + r() * 2.2;
          if (Math.abs(x - (WX0 - 15.5)) < 8 && z > -16) continue;
          HOUSES.push({ x, z, w, h, d, v: i % 5, t: T_CITY0 + Math.hypot(x - WX0, z + 10) * 0.032 + r() * 0.3 });
        }
      }
      const hCount = new Array(5).fill(0); HOUSES.forEach((h) => hCount[h.v]++);
      const houseI = houseV.map((g, v) => inst(g, Math.max(1, hCount[v])));
      const roadGeo = (() => { const b = B(70); b.box(1, 0.02, 1, [0, 0.01, 0], '#575c66', { amt: 0.25 }); return b.geo(); })();
      const roads = [[WX0, -8.3, 156, 3.2, T_CITY0], [WX0 - 40, -28, 3.2, 48, T_CITY0 + 0.3], [WX0 + 40, -28, 3.2, 48, T_CITY0 + 0.5], [WX0, -26, 156, 3.2, T_CITY0 + 0.7]];
      const roadI = inst(roadGeo, roads.length);
      // Muro colonial à esquerda do pátio exibindo a foto de 1858 (Victor Frond) em moldura simétrica
      const frondWallG = new THREE.Group(); scene.add(frondWallG);
      { const wb = B(740);
        wb.box(10.6, 4.6, 0.55, [WX0 - 15.5, TOP + 2.3, -6.2], PAL.whitewash, { amt: 0.4, seg: 3 });
        wb.box(11.0, 0.24, 0.72, [WX0 - 15.5, TOP + 4.7, -6.2], '#e2d6bf', { amt: 0.3 });
        frondWallG.add(wb.mesh());
        const frondTex = K.canvasTex(1330, 989, (c, w, h) => {
          c.fillStyle = '#dfd0b4'; c.fillRect(0, 0, w, h);
          const im = window.__frond1858;
          if (im && im.width) { c.filter = 'contrast(1.10) brightness(1.02)'; c.drawImage(im, 0, 0, im.width, im.height, 0, 0, w, h); c.filter = 'none'; }
          const g = c.createRadialGradient(w / 2, h / 2, h * 0.36, w / 2, h / 2, w * 0.68); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(65,38,18,0.22)'); c.fillStyle = g; c.fillRect(0, 0, w, h);
        });
        frondWallG.add(
          wallFrame(WX0 - 15.5, TOP + 2.45, -5.85, 3.6, 2.65, frondTex, 741),
          wallFrame(WX0 - 18.25, TOP + 2.45, -5.85, 1.5, 2.65, linenTex, 742),
          wallFrame(WX0 - 12.75, TOP + 2.45, -5.85, 1.5, 2.65, linenTex, 743),
        );
      }
      // Estacionamento da Pupileira: pátio cinza, faixas brancas, carros e casarão colonial amarelo
      const PARK = { x0: WX0 - 10, x1: WX0 + 13, z0: -7.2, z1: -0.9 };
      const lot = (() => { const b = B(71); b.box(PARK.x1 - PARK.x0 + 1.6, 0.05, PARK.z1 - PARK.z0 + 1.2, [0, 0.025, 0], '#cfcac0', { amt: 0.2 }); b.box(PARK.x1 - PARK.x0, 0.07, PARK.z1 - PARK.z0, [0, 0.04, 0], '#363b46', { amt: 0.25 }); const m = new THREE.Mesh(b.geo(), MAT); m.position.set((PARK.x0 + PARK.x1) / 2, TOP, (PARK.z0 + PARK.z1) / 2); m.receiveShadow = true; m.visible = false; scene.add(m); return m; })();
      const stripeGeo = (() => { const b = B(72); b.box(0.16, 0.014, 1, [0, 0, -0.5], PAL.stripe, { amt: 0.08, jit: 0 }); return b.geo(); })();
      const stripeI = inst(stripeGeo, NSTRIPE); stripeI.castShadow = false;
      const stripeX = (i) => PARK.x0 + 1.2 + i * 2.45, stripeT = (i) => T_STRIPE0 + i * STRIPE_DT, SL = 4.2;
      const carGeo = (c, seed) => {
        const cb = B(seed); cb.box(1.8, 0.7, 4.1, [0, 0.55, 0], c, { amt: 0.4 }); cb.box(1.6, 0.6, 2.2, [0, 1.15, -0.2], c, { amt: 0.4 }); cb.box(1.62, 0.45, 2.0, [0, 1.17, -0.2], '#2a3446', { amt: 0.2 });
        for (const [wx, wz] of [[-0.9, 1.3], [0.9, 1.3], [-0.9, -1.3], [0.9, -1.3]]) cb.cyl(0.34, 0.34, 0.25, 7, [wx, 0.34, wz], '#1a1a1e', { rot: [0, 0, Math.PI / 2], amt: 0.2 });
        return cb.geo();
      };
      const CARS = [['#b83a3a', 0, 56.6], ['#d8dce4', 1, 57.3], ['#3a5ab8', 2, 58.0], ['#cfcfd6', 3, 58.8], ['#4a4f5c', 5, 59.5], ['#e0b040', 6, 60.2]].map(([c, slot, ta], i) => {
        const m = new THREE.Mesh(carGeo(c, 90 + i), MAT); castAll(m); m.visible = false; scene.add(m); return { m, slot, ta, side: i % 2 ? 1 : -1 };
      });
      const pup = (() => {
        const b = B(95), Y = '#e8c660', Yd = '#d9b24a';
        b.box(12, 6.2, 6.5, [0, 3.1, 0], [Y, Yd], { amt: 0.4 }); b.box(12.6, 0.4, 7.1, [0, 6.35, 0], '#f3ecdc', { amt: 0.3 });
        b.cone(8.6, 2.6, 4, [0, 7.8, 0], PAL.roof, { rot: [0, Math.PI / 4, 0], scale: [1.0, 1, 0.58] });
        for (const fx of [-4.6, -2.3, 0, 2.3, 4.6]) for (const fy of [1.8, 4.6]) { b.box(1.05, 1.5, 0.12, [fx, fy, 3.28], '#fbf4e4', { amt: 0.2 }); b.box(0.8, 1.25, 0.14, [fx, fy, 3.29], '#3a2a20', { amt: 0.2 }); }
        b.box(1.7, 2.9, 0.16, [0, 1.45, 3.3], '#4a2e22', { amt: 0.3 });
        const m = b.mesh(); m.position.set(WX0 + 22.5, TOP, -7.8); castAll(m); m.visible = false; scene.add(m); return m;
      })();

      // ================================================= Q: ESTANTE DE LIVROS ANTIGOS ACENDENDO (x = 2600)
      { const b = B(120);
        b.box(30, 8, 0.3, [QX, 4, -0.9], '#2a1c14', { amt: 0.3 }); b.box(30, 0.3, 14, [QX, -0.15, 6], '#4a3022', { amt: 0.4, seg: 6 });
        for (let r = 0; r < 4; r++) b.box(30, 0.1, 0.9, [QX, 0.15 + r * 1.6, -0.45], '#5a3a28', { amt: 0.4, seg: 6 });
        scene.add(b.mesh());
        const bk = B(121), r = K.rng(121), cols = ['#6e3a24', '#5a2e1e', '#3c3226', '#7a4a2a', '#2f3a2e', '#8a5a34', '#4a2430'];
        for (let row = 0; row < 3; row++) { let x = QX - 14.0; const y0 = 0.2 + row * 1.6;
          while (x < QX + 14.0) { const w = 0.11 + r() * 0.12, h = 0.78 + r() * 0.5, c = cols[Math.floor(r() * cols.length)];
            bk.box(w, h, 0.5, [x + w / 2, y0 + h / 2, -0.4], c, { amt: 0.7 }); bk.box(w + 0.01, 0.045, 0.52, [x + w / 2, y0 + h * 0.84, -0.4], '#d9a441', { amt: 0.3 }); bk.box(w + 0.01, 0.045, 0.52, [x + w / 2, y0 + h * 0.2, -0.4], '#d9a441', { amt: 0.3 });
            x += w + 0.012 + (r() < 0.06 ? 0.35 : 0); } }
        scene.add(bk.mesh());
      }
      const BOOKX = QX - 4.5;
      { const b = B(130); b.box(1.1, 1.0, 0.7, [BOOKX, 0.5, 1.3], '#4a3022', { amt: 0.4 }); b.box(1.2, 0.05, 0.8, [BOOKX, 1.03, 1.3], '#5a3a28', { amt: 0.4 }); b.box(0.9, 0.03, 0.6, [BOOKX - 0.27, 1.08, 1.3], '#e8d9b4', { amt: 0.2 }); b.box(0.9, 0.03, 0.6, [BOOKX + 0.27, 1.08, 1.3], '#e8d9b4', { amt: 0.2 }); scene.add(b.mesh()); }
      const pageQ = new THREE.Group();
      { const pm = new THREE.Mesh(new THREE.PlaneGeometry(0.88, 0.6), new THREE.MeshStandardMaterial({ map: ledTex, roughness: 0.9, side: THREE.DoubleSide })); pm.rotation.x = -Math.PI / 2; pm.position.set(0.44, 0.012, 0); pageQ.add(pm); pageQ.position.set(BOOKX, 1.1, 1.3); scene.add(pageQ); }
      const motes = inst((() => { const b = B(131); b.ico(0.022, 0, [0, 0, 0], '#fff0d0', { amt: 0.1 }); return b.geo(); })(), 60, new THREE.MeshBasicMaterial({ color: '#fff0d0', transparent: true, opacity: 0.55, depthWrite: false })); motes.castShadow = false;
      const winL = new THREE.SpotLight('#ffe2b0', 0, 0, 0.7, 0.8, 1.2); winL.position.set(QX - 12, 5.5, 6); winL.target.position.set(QX - 2, 1.5, 0); winL.castShadow = true; winL.shadow.mapSize.setScalar(1024); scene.add(winL, winL.target);
      const lampQ = new THREE.PointLight('#ffb870', 0, 0, 2); lampQ.position.set(QX - 3, 2.6, 4); scene.add(lampQ);

      // ================================================= MAP: REHOOK — MAPA SÉPIA + CRUZ MINÚSCULA & Y BRILHANDO (x = 3000)
      { const b = B(140);
        b.box(4.8, 0.08, 2.8, [MPX, 0.72, 0], '#3e281c', { amt: 0.4, seg: 3 });
        b.box(16, 6, 0.3, [MPX, 3, -2.0], '#18110c', { amt: 0.2 });
        scene.add(b.mesh());
      }
      const drawMap = (c, w, h, glowK) => {
        c.fillStyle = '#c4a878'; c.fillRect(0, 0, w, h);
        for (let i = 0; i < 900; i++) { c.fillStyle = `rgba(92,58,26,${0.04 + K.hash(i, 1) * 0.07})`; c.fillRect(K.hash(i, 2) * w, K.hash(i, 3) * h, 3 + K.hash(i, 4) * 9, 2 + K.hash(i, 5) * 6); }
        // linhas coloniais de ruas e baía desenhadas a bico de pena
        c.strokeStyle = 'rgba(54,32,16,0.68)'; c.lineWidth = 3.5;
        c.strokeRect(48, 48, w - 96, h - 96); c.strokeRect(58, 58, w - 116, h - 116);
        const r = K.rng(1764);
        for (let i = 0; i < 24; i++) {
          c.beginPath(); c.moveTo(90 + r() * 760, 100 + r() * 580);
          c.lineTo(140 + r() * 920, 120 + r() * 680); c.stroke();
        }
        for (let i = 0; i < 30; i++) { c.strokeStyle = 'rgba(72,44,22,0.52)'; c.lineWidth = 2.5; c.strokeRect(110 + r() * 760, 110 + r() * 560, 40 + r() * 70, 30 + r() * 55); }
        // canto inferior direito: a cruz minúscula + letra Y bem nítidas sobre halo âmbar suave
        const cx = w * 0.72, cy = h * 0.71;
        if (glowK > 0.01) {
          const rg = c.createRadialGradient(cx + 26, cy, 8, cx + 26, cy, 125 * glowK);
          rg.addColorStop(0, `rgba(255,204,96,${0.62 * glowK})`);
          rg.addColorStop(0.55, `rgba(220,126,34,${0.26 * glowK})`);
          rg.addColorStop(1, 'rgba(220,126,34,0)');
          c.fillStyle = rg; c.fillRect(cx - 120, cy - 130, 310, 280);
        }
        c.strokeStyle = '#1f0e06'; c.lineWidth = 8; c.lineCap = 'round';
        c.beginPath(); c.moveTo(cx, cy - 30); c.lineTo(cx, cy + 30); c.moveTo(cx - 20, cy - 9); c.lineTo(cx + 20, cy - 9); c.stroke();
        c.font = '700 54px "Inter"'; c.fillStyle = '#1f0e06'; c.textAlign = 'left'; c.textBaseline = 'middle';
        c.fillText('Y', cx + 34, cy + 2);
        const vg = c.createRadialGradient(w / 2, h / 2, h * 0.25, w / 2, h / 2, w * 0.7); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(42,22,10,0.62)'); c.fillStyle = vg; c.fillRect(0, 0, w, h);
      };
      const mapTex = K.canvasTex(1280, 920, (c, w, h) => drawMap(c, w, h, 0)), mapKey = { v: -1 };
      const mapSheet = new THREE.Mesh(new THREE.BoxGeometry(1.36, 0.008, 0.98), sheetMat(mapTex));
      mapSheet.position.set(MPX, 0.768, 0); mapSheet.receiveShadow = true; mapSheet.castShadow = true; scene.add(mapSheet);
      // anel fino dourado ao redor da cruz + Y (sem estourar bloom branco!)
      const crossGlow = new THREE.Mesh(new THREE.RingGeometry(0.068, 0.078, 32), LP.glowMat('#f0a83a', 1.65));
      crossGlow.rotation.x = -Math.PI / 2; crossGlow.position.set(MPX + 0.33, 0.778, 0.215); crossGlow.scale.setScalar(0.001); scene.add(crossGlow);
      const spotMap = K.spot(S, { pos: [MPX + 0.7, 2.5, 0.85], target: [MPX + 0.26, 0.77, 0.16], color: '#ffd49c', power: 16, angle: 0.46, penumbra: 0.78, soft: 0.25, mapSize: 1024, far: 10 });

      // ---------------- câmera e loop
      const P = {}; for (const z of ['I', 'P', 'M', 'A', 'R', 'G', 'W', 'W2', 'Q', 'MAP']) { P[z] = K.mpath(CAM[z]); P[z + 'A'] = K.mpath(CAM[z + 'A']); }
      const S2 = { fogHex: '#2b1d14', dip: 0 };
      const counts = new Array(nV).fill(0);

      return {
        update(t) {
          const z = zoneOf(t), dip = dipAt(t), l = LTc[z], c0 = CENTER[z];
          const tb = t - T_FALL;
          let p = P[z](t), a = P[z + 'A'](t);
          if (z === 'A' && tb > 0) {
            const tr = FISICA.tremida(BK, tb, { marcas: ['rachar', 'telhado'], teto: 0.095 });
            p = [p[0] + Math.sin(t * 61) * tr, p[1] + Math.sin(t * 47 + 1) * tr, p[2]];
          }
          K.look(camera, p, a, FOV[z]); K.focus(camera, a, APER[z]);
          sky.position.copy(camera.position);

          sun.target.position.set(c0[0], c0[1], c0[2]); sun.position.set(c0[0] + l.d.x * 70, c0[1] + l.d.y * 70, c0[2] + l.d.z * 70);
          sun.color.copy(l.sun); sun.intensity = l.pow; sun.visible = l.pow > 0;
          skyL.target.position.set(c0[0], c0[1], c0[2]); skyL.intensity = l.sky; skyL.visible = l.sky > 0;
          scene.environmentIntensity = l.env;
          const u = sky.material.uniforms; u.top.value.copy(l.top); u.mid.value.copy(l.mid); u.low.value.copy(l.low); u.gd.value.copy(l.d); u.gc.value.copy(l.sun); u.gk.value = l.glow;
          _fog.copy(l.fog); scene.fog.color.copy(_fog);
          const fr = FOGR[z];
          const extraFog = z === 'W2' ? K.smooth(J[6] + 0.5, J[7] - 0.15, t) * 0.72 : 0;
          scene.fog.near = fr[0] * (1 - 0.88 * Math.max(dip, extraFog));
          scene.fog.far = fr[1] * (1 - 0.78 * Math.max(dip, extraFog));
          S2.fogHex = '#' + _fog.getHexString(); S2.dip = dip;

          // I: igreja + velas + moldura Rugendas
          spotI.visible = z === 'I';
          for (const f of flames) { const fk = 0.85 + 0.2 * Math.sin(t * 12 + f.ph) * Math.sin(t * 5.3 + f.ph * 2); f.f.scale.set(1 / Math.sqrt(fk), fk, 1 / Math.sqrt(fk)); }
          for (const c of candleLights) { const fk = 0.85 + 0.15 * Math.sin(t * 11 + c.ph); c.l.intensity = (z === 'I' ? 14 : 0) * fk; }

          // P: lei + carimbo + planta
          const st = t >= T_STAMP + 0.02;
          if (st !== letterKey.v) { letterKey.v = st; letterTex.redraw((c, w, h) => drawLetter(c, w, h, st)); }
          spotP.visible = z === 'P'; kp.visible = z === 'P';
          if (z === 'P') {
            kp.intensity = 1.4 * (1 + 0.08 * Math.sin(t * 10));
            const prog = K.clamp((t - PLAN0) / (PLAN1 - PLAN0)), key = Math.floor(prog * 300);
            if (key !== planKey.v) { planKey.v = key; planTex.redraw((c, w, h) => drawPlan(c, w, h, key / 300)); }
            const px = RXp + (penAt[0] / POW - 0.5) * LW, pz = (penAt[1] / POH - 0.5) * LD;
            quill.visible = t > PLAN0 - 0.3;
            quill.position.set(px - 0.01, TY + 0.01 + (prog > 0 && prog < 1 ? Math.max(0, Math.sin(t * 9)) * 0.004 : 0.08), pz + 0.02);
            const fall = K.seg(t, T_STAMP - 0.36, T_STAMP, K.ease.in), lift = K.smooth(T_STAMP + 0.16, T_STAMP + 0.7, t), away = K.smooth(T_STAMP + 0.75, T_STAMP + 1.4, t);
            stamp.visible = t > T_STAMP - 0.45 && t < T_STAMP + 1.5;
            stamp.position.set(stampXZ[0] + away * 0.65, TY + 0.012 + (1 - fall) * 0.65 + lift * 0.32, stampXZ[1]);
          }

          // M: moedas das irmandades
          mLamp.visible = mFlame.visible = mkL.visible = spotM.visible = (z === 'M');
          for (const c of coinI) c.visible = z === 'M';
          if (z === 'M') {
            for (let m = 0; m < 3; m++) {
              let n = 0;
              COINS.forEach((c) => {
                if (c.m !== m) return;
                const k = t - c.t, fallT = 0.45; let y, rx = 0, rz = 0, vis = true;
                if (k < -fallT) { vis = false; y = 3; }
                else if (k < 0) { const f = (k + fallT) / fallT; y = c.y + (2.1 - c.y) * (1 - f * f); rx = c.spin * (k + fallT); rz = c.spin * 0.7 * (k + fallT); }
                else { const d1 = 0.15, b1 = k < d1 ? 4 * (k / d1) * (1 - k / d1) * c.A : 0; y = c.y + b1; const set = K.smooth(0, 0.25, k); rx = c.tilt * set + (1 - set) * c.spin * 0.35; rz = c.tilt * 0.6 * set; }
                _p.set(c.x, y, c.z); _e.set(rx, 0, rz); _q.setFromEuler(_e); _s.setScalar(vis ? 1 : 0.001);
                M4.compose(_p, _q, _s); coinI[m].setMatrixAt(n++, M4);
              });
              coinI[m].count = n; coinI[m].instanceMatrix.needsUpdate = true;
            }
            const fk = 1 + 0.1 * Math.sin(t * 11) * Math.sin(t * 4.3); mLamp.intensity = 2.0 * fk; mFlame.scale.set(1 / Math.sqrt(fk), fk, 1 / Math.sqrt(fk));
          }

          // A: CEMITERADA (multidão + machados + física Rapier bake.json + poeira assentando)
          const inA = z === 'A';
          counts.fill(0);
          for (let i = 0; i < NCROWD; i++) {
            const pp = PEOPLE[i], q = peopleAt(i, t), v = pp.var;
            _p.set(q.x, inA ? q.y : -50, q.z); _e.set(q.lean, pp.face + (pp.front ? Math.sin(t * 2 + pp.ph) * 0.12 : 0), 0); _q.setFromEuler(_e); _s.setScalar(inA ? pp.s : 0.001);
            M4.compose(_p, _q, _s); crowdI[v].setMatrixAt(counts[v]++, M4);
          }
          for (let v = 0; v < nV; v++) { crowdI[v].count = counts[v]; crowdI[v].instanceMatrix.needsUpdate = true; crowdI[v].visible = inA; }
          for (const hr of heroes) {
            hr.g.visible = inA; if (!inA) continue;
            const walkX = WX - 2.35 - Math.max(0, hr.ta - t) * 2.4;
            hr.g.position.set(walkX, t < hr.ta ? Math.abs(Math.sin((t + hr.ph) * 5.2)) * 0.05 : 0, hr.z); hr.g.rotation.y = Math.PI / 2;
            const cyc = (t - T_AXE - hr.ph) / 0.58, tt = cyc - Math.floor(cyc), up = t >= T_AXE - 0.5 && tb < 3.2;
            const swing = up ? (tt < 0.55 ? -2.7 + K.ease.in(tt / 0.55) * 1.25 : -1.45 - K.smooth(0.55, 1, tt) * 1.2) : (t < T_AXE - 0.5 ? -0.15 + Math.sin((t + hr.ph) * 5.2) * 0.25 : -2.4 + Math.sin(t * 3 + hr.ph * 9) * 0.15);
            hr.armR.rotation.set(swing, 0, 0.12); hr.armL.rotation.set(t < T_AXE - 0.5 ? -0.15 - Math.sin((t + hr.ph) * 5.2) * 0.25 : -0.4, 0, -0.12);
          }
          for (const b of banners) { b.g.visible = inA; if (!inA) continue; const pp = PEOPLE[b.pi], q = peopleAt(b.pi, t); b.g.position.set(q.x + 0.28, q.y, q.z + 0.15); b.g.rotation.y = pp.face * 0.2; b.fm.rotation.y = Math.sin(t * 2.4 + b.ph) * 0.18; }
          feet.visible = inA;
          if (inA) {
            for (let i = 0; i < NF; i++) {
              const k = (i * 29 + 7) % NCROWD, q = peopleAt(k, t), cyc = (t * 0.55 + i * 0.173) % 1, s = Math.sin(Math.PI * cyc) * (0.5 + (i % 5) * 0.14);
              _p.set(q.x - 0.7 - cyc * 0.9, 0.2 + cyc * 1.1, q.z + (K.hash(i, 3) - 0.5) * 0.8); _e.set(0, i, 0); _q.setFromEuler(_e); _s.setScalar(Math.max(0.001, s * (t < T_FALL ? 1 : 0.65)));
              M4.compose(_p, _q, _s); feet.setMatrixAt(i, M4);
            }
            feet.instanceMatrix.needsUpdate = true;
          }
          FISICA.posar(BK, Math.max(0, tb), pieceMesh); for (const m of pieceMesh) m.visible = m.visible && inA;
          for (const c of cracks) c.m.visible = inA && t >= c.t && tb < 0.02;
          big.visible = inA;
          if (inA) {
            let n = 0; const settle = 1 - K.smooth(26.2, 30.2, t) * 0.82;
            for (const e of strong) {
              const tt = t - (T_FALL + e.t), born = K.smooth(0, 0.35, tt), s = born * (0.7 + Math.min(1.2, e.v * 0.15)) * settle;
              _p.set(e.x + tt * 0.35, e.y + 0.4 + Math.min(Math.max(0, tt), 3) * 0.52 - K.smooth(25.5, 30.2, t) * 0.55, e.z); _e.set(0, e.x * 3, 0); _q.setFromEuler(_e); _s.setScalar(Math.max(0.001, tt < 0 ? 0 : s));
              M4.compose(_p, _q, _s); big.setMatrixAt(n++, M4);
            }
            for (const d of DEBRIS) {
              const tt = t - d.t, s = tt < 0 ? 0 : K.smooth(0, 0.55, tt) * d.s * settle * 0.7;
              _p.set(d.x + tt * 0.3, 0.8 + Math.min(Math.max(0, tt), 3.5) * 0.35 - K.smooth(25.5, 30.2, t) * 0.45, d.z); _e.set(0, d.x, 0); _q.setFromEuler(_e); _s.setScalar(Math.max(0.001, s));
              M4.compose(_p, _q, _s); big.setMatrixAt(n++, M4);
            }
            big.count = n; big.instanceMatrix.needsUpdate = true;
          }

          // R: reconstrução 1844
          const inR = z === 'R';
          stoneI.visible = inR;
          if (inR) {
            for (let i = 0; i < stones.length; i++) {
              const stn = stones[i], kk = K.clamp((t - stn.t) / 0.35);
              const drop = (1 - K.ease.out(kk)) * 1.5;
              _p.set(stn.x, stn.y + drop, stn.z); _e.set(0, 0, (1 - K.ease.out(kk)) * 0.45 * stn.side); _q.setFromEuler(_e); _s.setScalar(kk > 0 ? 1 : 0.001);
              M4.compose(_p, _q, _s); stoneI.setMatrixAt(i, M4);
            }
            stoneI.instanceMatrix.needsUpdate = true;
          }
          { const gk = K.smooth(36.8, T_GATE, t); gateMesh.visible = inR && gk > 0.01; for (const lg of rLeaves) lg.visible = gateMesh.visible; gateMesh.scale.set(1, 0.001 + gk, 1); plate.visible = inR && t >= T_GATE - 0.05; plate.scale.setScalar(Math.max(0.001, K.spring(t - T_GATE, 3, 0.5))); }
          for (const m of masons) { m.g.visible = inR && t < T_GATE + 0.4; m.armR.rotation.set(t < T_GATE ? -1.2 + Math.sin(t * 16 + m.k * 2) * 0.6 : -0.15, 0, 0.12); m.armL.rotation.set(-0.5, 0, -0.12); }

          // G: fechamento do Campo da Pólvora + portão de ferro batendo
          const inG = z === 'G';
          { const close = t < T_SLAM ? 1.15 * (1 - K.ease.in(K.seg(t, T_SLAM - 0.45, T_SLAM))) : 0.07 * Math.exp(-(t - T_SLAM) * 9) * Math.cos((t - T_SLAM) * 30);
            for (const f of iron) f.lg.rotation.y = -f.sx * (t < T_SLAM - 0.45 ? 1.15 : close); }
          paperG.visible = inG && t < T_SLAM + 0.2;
          dustS.visible = inG;
          if (inG) { const k = t - T_SLAM, s = k > 0 ? Math.sin(Math.PI * K.clamp(k / 1.5)) * 1.8 : 0; _p.set(GX + 0.3, 0.5 + K.clamp(k) * 0.8, 0.5); _q.identity(); _s.setScalar(Math.max(0.001, s)); M4.compose(_p, _q, _s); dustS.setMatrixAt(0, M4); dustS.instanceMatrix.needsUpdate = true; }
          kP.intensity = inG && t < T_SLAM ? 6 : 0; kP.visible = inG;

          // W / W2: corte 3 m + entulho + cidade + Frond 1858 + Pupileira + névoa Rehook
          const inW = z === 'W' || z === 'W2';
          sandL.scale.y = rise(SAND, t); rubL.scale.y = rise(RUB, t); aspL.scale.y = rise(ASP, t);
          sandL.visible = inW && t >= SAND.t0 - 0.02; rubL.visible = inW && t >= RUB.t0 - 0.02; aspL.visible = inW && t >= ASP.t0 - 0.02; groundW.visible = inW && t >= ASP.t1;
          for (const c of cartsW) {
            const [ta, tb2] = c.c, tilt = -0.5 * K.smooth(ta - 0.1, ta + 0.45, t) * (1 - K.smooth(tb2 - 0.25, tb2 + 0.35, t));
            c.g.visible = inW && t < SAND.t0 + 0.4; c.ct.rotation.z = tilt; c.ct.position.y = Math.max(0, -tilt) * 0.4;
          }
          chunkI.visible = inW && t < SAND.t0 + 1.2;
          if (chunkI.visible) {
            for (let i = 0; i < NS; i++) {
              const ch = chunks[i], k = (t - ch.tl) / ch.tf;
              if (k <= 0) { _p.set(0, -50, 0); _s.setScalar(0.001); }
              else { const kk = Math.min(1, k), y = K.lerp(1.4, 0.15 + ch.f * 0.9, kk * kk); _p.set(K.lerp(ch.x0, ch.x, kk), y, ch.z); _s.setScalar(ch.s); }
              _e.set(ch.ry + t * 3, ch.ry, 0); _q.setFromEuler(_e); M4.compose(_p, _q, _s); chunkI.setMatrixAt(i, M4);
            }
            chunkI.instanceMatrix.needsUpdate = true;
          }
          { const cnt = new Array(5).fill(0);
            for (const h of HOUSES) {
              const k = K.clamp((t - h.t) / 0.65), e = k <= 0 ? 0.001 : K.ease.outBack(k, 2.0);
              _p.set(h.x, TOP, h.z); _q.identity(); _s.set(h.w * e, h.h * e, h.d * e); if (!inW) _s.setScalar(0.001);
              M4.compose(_p, _q, _s); houseI[h.v].setMatrixAt(cnt[h.v]++, M4);
            }
            for (let v = 0; v < 5; v++) { houseI[v].count = cnt[v]; houseI[v].instanceMatrix.needsUpdate = true; houseI[v].visible = inW; }
            roads.forEach(([x, zz, w, d, t0], i) => {
              const k = K.ease.out(K.clamp((t - t0) / 1.1));
              _p.set(x, TOP, zz); _q.identity(); _s.set(Math.max(0.001, w * k), 1, Math.max(0.001, d)); if (!inW) _s.setScalar(0.001);
              M4.compose(_p, _q, _s); roadI.setMatrixAt(i, M4);
            });
            roadI.instanceMatrix.needsUpdate = true; roadI.visible = inW;
          }
          frondWallG.visible = inW && t >= T_CITY0 + 0.15 && t < 57.5;
          if (frondWallG.visible) { const s = K.ease.out(K.clamp((t - T_CITY0 - 0.15) / 0.9)); frondWallG.position.y = -4.8 * (1 - s); }
          lot.visible = inW && t >= T_STRIPE0 - 0.35;
          stripeI.visible = inW;
          for (let i = 0; i < NSTRIPE; i++) {
            const k = K.clamp((t - stripeT(i)) / (STRIPE_DT * 0.85));
            _p.set(stripeX(i), TOP + 0.078, PARK.z0 + 0.45); _q.identity(); _s.set(1, 1, inW && t >= stripeT(i) ? Math.max(0.001, SL * k) : 0.001);
            M4.compose(_p, _q, _s); stripeI.setMatrixAt(i, M4);
          }
          stripeI.instanceMatrix.needsUpdate = true;
          for (const c of CARS) {
            const k = t - c.ta, sx = stripeX(c.slot) + 1.22, rx = WX0 + c.side * 30;
            c.m.visible = inW && k > -2.4; if (!c.m.visible) continue;
            const kin = K.clamp((k + 2.4) / 2.2), kt = K.clamp(k / 1.1);
            c.m.position.set(K.lerp(rx, sx, K.ease.out(kin)), TOP + 0.078, K.lerp(-8.3, PARK.z0 + 2.4, K.ease.inOut(kt)));
            c.m.rotation.y = K.lerp(c.side > 0 ? -Math.PI / 2 : Math.PI / 2, 0, K.ease.inOut(kt));
          }
          { const k = K.clamp((t - 58.2) / 0.9); pup.visible = inW && k > 0; pup.scale.setScalar(Math.max(0.001, K.ease.outBack(k, 2.0))); }

          // Q: estante de livros antigos acendendo
          const inQ = z === 'Q';
          winL.visible = lampQ.visible = motes.visible = inQ;
          if (inQ) {
            const litQ = K.smooth(J[7], J[7] + 1.2, t);
            winL.intensity = 220 * litQ; lampQ.intensity = 6.5 * litQ;
            const pk = K.clamp((t - T_PAGE) / 0.55); pageQ.rotation.z = -Math.PI * K.ease.inOut(pk); pageQ.position.y = 1.1 + Math.sin(Math.PI * pk) * 0.25;
            for (let i = 0; i < 60; i++) {
              _p.set(QX - 8 + K.hash(i, 1) * 16 + Math.sin(t * 0.3 + i) * 0.35, 0.5 + ((K.hash(i, 2) * 3 + t * 0.14) % 3.5), 1.0 + K.hash(i, 3) * 3);
              _q.identity(); _s.setScalar(litQ); M4.compose(_p, _q, _s); motes.setMatrixAt(i, M4);
            }
            motes.instanceMatrix.needsUpdate = true;
          }

          // MAP: Rehook — mapa sépia deslizando + cruz minúscula + Y brilhando
          const inMap = z === 'MAP';
          spotMap.visible = inMap;
          if (inMap) {
            const slide = K.ease.out(K.seg(t, J[8], J[8] + 1.1));
            mapSheet.position.set(MPX - 0.55 * (1 - slide), 0.768, 0.25 * (1 - slide));
            const glowK = K.smooth(T_MARK, T_MARK + 1.6, t);
            const mk = Math.round(glowK * 40);
            if (mk !== mapKey.v) { mapKey.v = mk; mapTex.redraw((c, w, h) => drawMap(c, w, h, glowK)); }
            crossGlow.visible = glowK > 0.05;
            crossGlow.position.set(mapSheet.position.x + 0.33, 0.778, mapSheet.position.z + 0.215);
            const pulse = 1 + 0.12 * Math.sin(t * 5.2);
            crossGlow.scale.setScalar(Math.max(0.001, glowK * pulse));
          } else {
            crossGlow.visible = false;
          }
        },

        overlay(ctx, t, W, H) {
          if (S2.dip > 0.002) { ctx.globalAlpha = 0.94 * S2.dip; ctx.fillStyle = S2.fogHex; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }

          // Legendas discretas de imagens históricas e datas-chave
          const CAPS = [
            [0.45, 3.85, 'IGREJA E IRMANDADES NA BAHIA · RUGENDAS (SÉC. XIX)'],
            [15.65, 19.8, 'OUTUBRO DE 1836 · CAMPO SANTO'],
            [53.0, 56.2, 'SALVADOR EM 1858 · FOTO DE VICTOR FROND'],
          ];
          for (const [t0, t1, txt] of CAPS) {
            if (t < t0 || t > t1) continue;
            const a = K.smooth(t0, t0 + 0.3, t) * (1 - K.smooth(t1 - 0.3, t1, t)), fs = Math.round(H * 0.026);
            ctx.save(); ctx.globalAlpha = a; ctx.font = `600 ${fs}px "Inter"`; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
            ctx.shadowColor = 'rgba(0,0,0,0.85)'; ctx.shadowBlur = 12;
            ctx.fillStyle = '#e9b06a'; ctx.fillRect(W * 0.055, H * 0.90 - fs * 0.9, 6, fs * 1.05);
            ctx.fillStyle = '#fff3d8'; ctx.fillText(txt, W * 0.055 + 18, H * 0.90);
            ctx.restore();
          }

          // Tipografia grande "CEMITERADA" sobre a poeira assentando no [respiro 3] (26.63–30.15 s)
          if (t >= T_CEM_TITLE - 0.1 && t < J[3]) {
            const a = K.smooth(T_CEM_TITLE - 0.05, T_CEM_TITLE + 0.35, t) * (1 - K.smooth(J[3] - 0.45, J[3] - 0.05, t));
            if (a > 0.002) {
              const fs = Math.round(H * 0.24), sc = 1.08 - 0.08 * K.ease.out(K.clamp((t - T_CEM_TITLE) / 2.2));
              ctx.save(); ctx.translate(W / 2, H * 0.48); ctx.scale(sc, sc); ctx.globalAlpha = a;
              ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = `400 ${fs}px "Anton"`;
              ctx.shadowColor = 'rgba(35,18,8,0.85)'; ctx.shadowBlur = 32; ctx.shadowOffsetY = 6;
              ctx.fillStyle = '#fff4dc'; ctx.fillText('CEMITERADA', 0, 0);
              ctx.restore();
            }
          }

          // Régua luminosa "~3 METROS DE ATERRO" subindo junto às camadas (48.0–52.3 s)
          if (t >= 48.0 && t < 52.5) {
            const a = K.smooth(48.0, 48.4, t) * (1 - K.smooth(52.0, 52.45, t));
            const prog = K.clamp((t - 47.4) / 4.2);
            const hBar = H * 0.30 * prog, x = W * 0.89, yBot = H * 0.72;
            ctx.save(); ctx.globalAlpha = a;
            ctx.strokeStyle = '#ffcb70'; ctx.lineWidth = 4; ctx.shadowColor = 'rgba(0,0,0,0.85)'; ctx.shadowBlur = 12;
            ctx.beginPath(); ctx.moveTo(x, yBot); ctx.lineTo(x, yBot - hBar);
            ctx.moveTo(x - 14, yBot); ctx.lineTo(x + 14, yBot);
            ctx.moveTo(x - 14, yBot - hBar); ctx.lineTo(x + 14, yBot - hBar); ctx.stroke();
            ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
            ctx.font = `400 ${Math.round(H * 0.068)}px "Anton"`; ctx.fillStyle = '#ffe09c';
            ctx.fillText(`~${(prog * 3.0).toFixed(1).replace('.', ',')} m`, x - 24, yBot - hBar / 2);
            ctx.font = `600 ${Math.round(H * 0.022)}px "Inter"`; ctx.fillStyle = '#fff2d8';
            ctx.fillText('CAMADAS DE ATERRO', x - 24, yBot - hBar / 2 + H * 0.045);
            ctx.restore();
          }
        },
      };
    },

    sound(k) {
      const EV = []; window.__events = EV;
      const ev = (t, kind, note, o = {}) => EV.push(Object.assign({ t: +t.toFixed(2), kind, reason: `scene:B04@${t.toFixed(2)}`, note }, o));
      window.__leito = 'dry warm wind over colonial Salvador and distant city air';
      window.__leitoEnv = [
        [0, 0.45, 1], [15.1, 0.45, 1], [15.5, 0.80, 0], [22.2, 0.65, 0], [27.0, 0.95, 0],
        [30.3, 0.95, 0], [30.6, 0.65, 0], [43.2, 0.65, 0], [43.8, 0.75, 0], [61.8, 0.95, 0],
        [64.0, 0.85, 0], [67.2, 0.50, 1], [DUR, 0.48, 1],
      ];
      k.play('wind', 0, { dur: DUR, gain: 0.14 });

      // C13a: Igreja + sino -> carimbo + planta -> moedas das irmandades
      k.play('bell', T_BELL, { gain: 0.92, f: 330 }); k.play('bell', T_BELL + 0.75, { gain: 0.48, f: 330 });
      ev(T_BELL, 'bell', 'sino solene dentro da igreja', { som: 'sint' });
      k.play('whoosh', J[0] - 0.22, { dur: 0.42, gain: 0.55 }); ev(J[0] - 0.22, 'whoosh', 'transição para a lei e planta', { som: 'sint' });
      k.play('stamp', T_STAMP, { gain: 1.1 }); k.play('thud', T_STAMP, { gain: 0.85, f: 105 });
      ev(T_STAMP, 'stamp', 'carimbo da lei proibindo enterros na igreja', { som: 'sint' });
      for (let i = 0; i < 6; i++) { const t = PLAN0 + i * 0.52; k.play('stroke', t, { dur: 0.45, material: 'pen', gain: 1.4, pan: 0.2 }); k.play('tick', t, { gain: 0.6 }); }
      ev(PLAN0, 'paper', 'pena desenhando a planta do Campo Santo', { som: 'sint' });
      k.play('whoosh', J[1] - 0.22, { dur: 0.42, gain: 0.55 }); ev(J[1] - 0.22, 'whoosh', 'transição para as moedas das irmandades', { som: 'sint' });
      for (let i = 0; i < 14; i++) { const t = COIN0 + i * 0.28; k.play('coin', t, { gain: i === 0 ? 1.15 : 0.85, pan: -0.2 + (i % 3) * 0.2 }); k.play('tick', t, { gain: 0.45, f: 5200 }); }
      ev(COIN0, 'coin', 'moedas caindo na bandeja de prata das irmandades', { som: 'sint' });

      // C13b: MOMENTO ÉPICO CEMITERADA (15.30–30.33 s)
      k.play('whoosh', J[2] - 0.22, { dur: 0.45, gain: 0.58 }); ev(J[2] - 0.22, 'whoosh', 'transição para a Cemiterada', { som: 'sint' });
      k.play('crowd', 15.5, { dur: 8.0, n: 22, gain: 0.85, from: 0.4, to: 1.15 });
      ev(15.5, 'ambient', 'multidão marchando sobre o Campo Santo', { som: 'a large crowd marching on dry dirt, murmuring and shouting, growing louder', som_dur: 7.5, som_inicio: true });
      [20.2, 20.7, 21.2, 21.7].forEach((t, i) => { k.play('thud', t, { gain: 0.98, f: 118 + i * 12 }); k.play('tick', t, { gain: 0.72, f: 2200 }); });
      ev(20.2, 'impact', 'machados batendo na alvenaria do muro', { som: 'sint' });
      k.play('impact', T_FALL + 0.15, { gain: 1.45 }); k.play('thud', T_FALL + 0.15, { gain: 1.4, f: 58 }); k.play('stamp', T_FALL + 0.15, { gain: 1.2 });
      ev(T_FALL + 0.15, 'impact', 'muro e capela do Campo Santo desabando', { som: 'sint' });
      ev(T_FALL + 0.35, 'ambient', 'desabamento de alvenaria e telhado da capela', { som: 'a stone wall and clay tile roof collapsing in a heavy rumble of falling masonry', som_dur: 3.6, som_inicio: true });
      if (window.BAKE) {
        for (const s of FISICA.sons(window.BAKE, { somGrande: 'heavy stone bricks crashing onto earth', somPequeno: 'rubble and clay roof tiles tumbling', max: 8 })) {
          const t = T_FALL + s.t; if (t < 26.2) k.play(s.kind, t, { gain: s.gain * 0.85, pan: s.pan });
        }
      }
      k.play('thud', T_CEM_TITLE, { gain: 1.15, f: 54 }); k.play('impact', T_CEM_TITLE, { gain: 0.65, f: 68 });
      ev(T_CEM_TITLE, 'thud', 'grave seco em Cemiterada e poeira assentando', { som: 'sint' });
      k.noise(27.2, { dur: 3.2, color: 'pink', filter: 'lowpass', f: 650, a: 0.3, hold: 2.2, gain: 0.22, bus: 'amb' });
      ev(27.3, 'ambient', 'respiro 3 poeira assentando sobre o muro derrubado', { som: 'dry wind settling dust over rubble in an open field', som_dur: 3.0, som_inicio: true });

      // C14: Reconstrução 1844 -> Portão de ferro batendo -> Entulho -> 3 m camadas -> Cidade + Pupileira + respiro 2
      k.play('whoosh', J[3] - 0.22, { dur: 0.45, gain: 0.55 }); ev(J[3] - 0.22, 'whoosh', 'transição para reconstrução 1844', { som: 'sint' });
      k.play('stamp', R0, { gain: 1.25 }); k.play('thud', R0, { gain: 1.15, f: 105 });
      for (let i = 0; i < 8; i++) { const t = R0 + i * 0.6; k.play('tock', t, { gain: 1.05, f: 420 + (i % 3) * 60 }); k.play('tick', t, { gain: 0.72, f: 1850 }); }
      ev(R0, 'tock', 'pedreiros reconstruindo o muro do Campo Santo', { som: 'sint' });
      k.play('thud', T_GATE, { gain: 0.95, f: 88 }); ev(T_GATE, 'thud', 'portão de 1844 pronto', { som: 'sint' });
      k.play('whoosh', J[4] - 0.22, { dur: 0.45, gain: 0.55 }); ev(J[4] - 0.22, 'whoosh', 'transição para o fechamento do Campo da Pólvora', { som: 'sint' });
      k.play('door', T_SLAM, { gain: 1.2 }); k.play('thud', T_SLAM, { gain: 1.15, f: 68 });
      ev(T_SLAM, 'impact', 'portão de ferro do Campo da Pólvora bate e fecha', { som: 'heavy iron cemetery gate slamming shut with metallic clang', som_dur: 1.5, som_ganho: 4.5 });
      k.play('whoosh', J[5] - 0.22, { dur: 0.45, gain: 0.55 }); ev(J[5] - 0.22, 'whoosh', 'transição para o corte do aterro', { som: 'sint' });
      k.play('thud', 44.2, { gain: 1.05, f: 96 }); k.noise(44.2, { dur: 1.4, color: 'brown', filter: 'lowpass', f: 700, a: 0.03, hold: 0.9, gain: 0.4 });
      ev(44.2, 'impact', 'entulho caindo de carroça sobre o terreno', { som: 'sint' });
      for (const [t, f, nm] of [[SAND.t0 + 0.1, 74, 'areia'], [RUB.t0 + 0.1, 64, 'entulho'], [ASP.t0 + 0.1, 54, 'asfalto']]) {
        k.play('thud', t, { gain: 1.1, f }); k.play('impact', t, { gain: 0.65 });
        ev(t, 'thud', `camada de ${nm} subindo até 3 metros`, { som: 'sint' });
      }
      ev(52.8, 'ambient', 'cidade crescendo em volta do terreno', { som: 'growing city ambience with distant construction and street life', som_dur: 2.6, som_inicio: true });
      for (let i = 0; i < 6; i++) k.play('roller', T_STRIPE0 + i * 0.5, { dur: 0.38, gain: 0.78 });
      ev(T_STRIPE0, 'roller', 'faixas do estacionamento da Pupileira', { som: 'sint' });
      [58.1, 59.5, 61.2].forEach((t) => { k.play('door', t, { gain: 0.98 }); k.play('thud', t, { gain: 0.72, f: 92 }); });
      ev(58.1, 'door', 'carros estacionando e portas fechando na Pupileira', { som: 'sint' });
      k.noise(61.8, { dur: 2.2, color: 'pink', filter: 'lowpass', f: 750, a: 0.25, hold: 1.5, gain: 0.22, bus: 'amb' });
      k.play('whoosh', 62.1, { dur: 1.5, gain: 0.58 });
      k.play('thud', 62.15, { gain: 0.94, f: 58 });
      ev(62.15, 'thud', 'respiro 2 carros parados sobre o asfalto cinza', { som: 'sint' });

      // C15: Rehook — chão some na névoa -> estante de livros antigos -> mapa sépia com cruz + Y brilhando
      k.play('thud', 64.3, { gain: 1.0, f: 62 });
      ev(64.3, 'thud', 'chão cinza escurecendo na névoa', { som: 'sint' });
      k.play('whoosh', J[7] - 0.22, { dur: 0.45, gain: 0.55 }); ev(J[7] - 0.22, 'whoosh', 'transição para estante de livros antigos', { som: 'sint' });
      k.play('paper', T_PAGE, { dur: 0.65, gain: 1.05 });
      ev(T_PAGE, 'paper', 'página de livro antigo virando no arquivo', { som: 'sint' });
      k.play('whoosh', J[8] - 0.22, { dur: 0.45, gain: 0.55 }); ev(J[8] - 0.22, 'whoosh', 'transição para o mapa do século XVIII', { som: 'sint' });
      k.play('paper', 70.65, { dur: 0.85, gain: 1.05 });
      ev(70.65, 'paper', 'mapa antigo sépia deslizando sobre a mesa', { som: 'sint' });
      k.play('thud', T_MARK + 0.2, { gain: 1.1, f: 66 }); k.play('ding', T_MARK + 0.25, { gain: 0.55, f: 'D5' });
      ev(T_MARK + 0.2, 'thud', 'cruz minúscula e letra Y brilhando no canto do mapa', { som: 'sint' });
    },
  };
})());
