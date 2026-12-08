// B06 — cenas 29–32 do mapa (52,6 s). A Cemiterada (momento épico). Início do bloco = 297,8 s.
// A: multidão (>= 230 silhuetas instanciadas, parte de frente) avança sobre o muro novo; machados batem; o muro e o telhado
//    da capela caem COM FÍSICA (bake.json, Rapier); respiro 13,9–20,9 s com poeira assentando; "CEMITERADA" em tipografia grande.
// R: o muro sobe pedra por pedra (martelos), portão do Campo Santo pronto em "1844", a câmera atravessa o portão.
// G: papel oficial com selo genérico → portão de ferro do Campo da Pólvora bate em "fechou".
// F: pobres passam pelo portão do Campo Santo (plano médio lateral).  G2: portão fechado, terreno vazio, câmera recua (respiro).
// Gatilhos de words.json. Sem rosto, sem sangue: o alvo é o muro; ninguém é ferido.
window.PRELOAD = [
  new Promise((res) => { const s = document.createElement('script'); s.src = './qkit.js'; s.onload = res; s.onerror = res; document.head.appendChild(s); }),
  fetch('./bake.json').then((r) => r.json()).then((b) => { window.BAKE = b; }),
];

window.STYLE = window.registerStyle((() => {
  const DUR = 52.6;
  const J = [28.0, 35.8, 40.4, 46.1];
  const zoneOf = (t) => (t < J[0] ? 'A' : t < J[1] ? 'R' : t < J[2] ? 'G' : t < J[3] ? 'F' : 'H');
  const RX = 400, GX = 800;                                   // ilhas: R/F = Campo Santo novo; G/H = Campo da Pólvora
  const WX = 34, T0 = 11.8, T_ROOF = T0 + 1.15;               // muro da cena A e início da gravação
  const T_AXE = 9.2, T_MUCH = 3.14, T_CITY = 23.03;
  const R0 = 29.8, R_ROW = 0.62, NROW = 6, T_GATE = 34.5, T_SLAM = 38.8;
  const NCROWD = 322, NLANE = 14;

  // ---------------- câmera
  const CAM = {
    A: [[0, [4, 1.4, 17]], [4, [12, 1.5, 18.5]], [8.0, [22, 1.7, 19.5]], [9.2, [26, 1.9, 18]], [10.8, [28.5, 2.4, 17]], [11.8, [27.5, 3.4, 17.5]], [12.6, [29, 5.0, 17]], [13.4, [33, 7.0, 18]], [14.2, [40, 8.4, 21]], [17, [42, 8.6, 19]], [20.9, [38.5, 8.0, 15]], [24, [36.5, 7.8, 12.5]], [J[0], [37.5, 8.0, 10]]],
    AA: [[0, [13, 1.8, 0]], [4, [19, 1.8, 0]], [8, [30, 1.9, -1]], [9.2, [34, 1.8, 1]], [10.8, [34, 1.8, -1]], [11.8, [35, 1.8, -1]], [12.6, [36.5, 1.2, -1.5]], [13.4, [39.5, 1.0, 0]], [14.2, [43, 1.2, 0]], [17, [45, 1.2, 0]], [20.9, [46, 1.2, 0]], [24, [46, 1.2, 0]], [J[0], [46.5, 1.2, 0]]],
    R: [[J[0], [RX - 15, 1.5, 9]], [30.5, [RX - 10, 1.7, 9.4]], [32, [RX - 5, 2.1, 9.2]], [33.4, [RX - 1.5, 2.3, 8.6]], [34.0, [RX, 2.0, 8]], [35.2, [RX, 1.9, 1.0]], [J[1], [RX, 1.9, -2.5]]],
    RA: [[J[0], [RX - 8, 1.4, 0]], [30.5, [RX - 6, 1.8, 0]], [32, [RX - 3, 2.4, 0]], [33.4, [RX - 0.5, 2.2, 0]], [34.0, [RX, 2.0, 0]], [35.2, [RX, 1.9, -6]], [J[1], [RX, 1.8, -10]]],
    G: [[J[1], [GX - 1.0, 1.15, 3.5]], [37.0, [GX - 1.6, 1.5, 5.4]], [38.2, [GX - 2.4, 1.9, 7.6]], [T_SLAM, [GX - 2.6, 2.1, 8.4]], [J[2], [GX - 2.0, 2.4, 9.2]]],
    GA: [[J[1], [GX - 1.2, 0.62, 2.4]], [37.0, [GX - 0.8, 1.2, 0.8]], [38.2, [GX, 1.8, -0.5]], [T_SLAM, [GX, 1.8, -0.6]], [J[2], [GX, 1.8, -0.8]]],
    F: [[J[2], [RX - 3.8, 1.5, 8.2]], [43, [RX - 3.4, 1.55, 6.4]], [J[3], [RX - 3.0, 1.6, 5.0]]],
    FA: [[J[2], [RX + 1.5, 1.3, 1.5]], [43, [RX + 0.8, 1.3, 0.6]], [J[3], [RX + 0.3, 1.3, -0.4]]],
    H: [[J[3], [GX - 3.4, 1.9, 6.0]], [48.0, [GX - 5.2, 2.3, 8.6]], [50.4, [GX - 7.5, 3.3, 12.5]], [DUR, [GX - 9.5, 4.0, 16]]],
    HA: [[J[3], [GX + 0.6, 1.6, 0]], [48.0, [GX + 0.4, 1.8, -1]], [50.4, [GX + 0.2, 1.6, -3]], [DUR, [GX, 1.5, -4]]],
  };
  const FOV = { A: 44, R: 42, G: 36, F: 36, H: 40 };
  const APER = { A: 0.012, R: 0.01, G: 0.005, F: 0.008, H: 0.01 };
  const CENTER = { A: [30, 0, 0], R: [RX, 0, 0], G: [GX, 0, 0], F: [RX, 0, 0], H: [GX, 0, 0] };
  const FOGR = { A: [40, 190], R: [40, 200], G: [30, 160], F: [40, 200], H: [30, 150] };
  const LT = {
    A: { top: '#7aa2cc', mid: '#f3c99c', low: '#f8d6a8', fog: '#f0c490', sun: '#ffc78a', pow: 4.4, dir: [0.8, 0.22, -0.4], env: 0.65, sky: 0.7, glow: 0.7 },
    R: { top: '#5f98cf', mid: '#dfe6e8', low: '#f0e8d6', fog: '#e6e2d2', sun: '#fff0d8', pow: 3.6, dir: [-0.5, 0.55, 0.55], env: 0.6, sky: 0.8, glow: 0.3 },
    G: { top: '#8fa0b4', mid: '#d6d2c6', low: '#e2d8c4', fog: '#d4cfc2', sun: '#f2e2c8', pow: 2.2, dir: [0.4, 0.45, 0.7], env: 0.55, sky: 0.9, glow: 0.2 },
    F: { top: '#5f98cf', mid: '#e4e2d6', low: '#f2e6cc', fog: '#e8e0cc', sun: '#ffe6c0', pow: 3.8, dir: [-0.7, 0.4, 0.5], env: 0.6, sky: 0.8, glow: 0.4 },
    H: { top: '#7f8fa6', mid: '#cfc9bc', low: '#dcd0bc', fog: '#cdc6b6', sun: '#e8d8c0', pow: 1.8, dir: [0.5, 0.35, 0.75], env: 0.5, sky: 1.0, glow: 0.15 },
  };

  return {
    id: 'cemiterio-B06', name: 'B06 a Cemiterada', duration: DUR, fonts: ['400 150px "Anton"'],
    render: { samples: 40, shutter: 0.35, tone: 'neutral', exposure: 1.05, bloom: 0.35, bloomThreshold: 1.1, vignette: 0.14, grain: 0.012, fov: 44, near: 0.1, far: 700, background: '#f2c690', shadows: true },

    build(S) {
      const { THREE, scene, camera } = S;
      const LP = window.QK, { PAL, B } = LP, MAT = LP.MAT, BK = window.BAKE;
      const C = (h) => new THREE.Color(h);
      const castAll = (o) => o.traverse((m) => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });
      const N = K.noise(29);
      const M4 = new THREE.Matrix4(), _p = new THREE.Vector3(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _s = new THREE.Vector3(), _fog = new THREE.Color();

      K.env(S, { top: '#90aed0', horizon: '#ffcf96', bottom: '#9a8060', intensity: 0.6, panels: [{ pos: [30, 12, -20], size: [10, 10], color: '#ffc27a', power: 12, round: true }, { pos: [6, 6, 20], size: [14, 8], color: '#ffe0b8', power: 2.2 }] });
      const sun = K.sun(S, { pos: [60, 30, -20], target: [30, 0, 0], color: '#ffc78a', power: 4.4, size: 48, soft: 1.4, mapSize: 4096, far: 200, normalBias: 0.03 });
      const skyL = K.skyLight(S, { color: '#a9bfe8', power: 0.7, size: 48, center: [30, 1, 0], mapSize: 2048, spread: 0.9 });
      scene.fog = new THREE.Fog('#f0c490', 40, 190);
      const sky = LP.sky(S, { top: '#7aa2cc', mid: '#f3c99c', low: '#f8d6a8', glowDir: [0.8, 0.22, -0.4], glowC: '#ffcf8a', glow: 0.7 });
      const LTc = {}; for (const z in LT) { const o = LT[z]; LTc[z] = Object.assign({}, o, { top: C(o.top), mid: C(o.mid), low: C(o.low), fog: C(o.fog), sun: C(o.sun), d: new THREE.Vector3(...o.dir).normalize() }); }
      const dipAt = (t) => { let d = 0; for (const j of J) d = Math.max(d, 1 - K.smooth(0, 0.5, Math.abs(t - j))); return d; };

      // ---------------- pessoas (sem rosto: faixa no peito = frente, cabelo = costas)
      const SKIN = [PAL.skinA, PAL.skinB, PAL.skinC, PAL.skinB], SHIRT = [PAL.cotton, PAL.cottonDark, '#d9c7a0', PAL.indigo, '#9c5a3c', PAL.cotton, '#e8dcc0', '#b8493a'];
      const SASH = ['#2f6a4a', '#b8493a', '#3b4f9a', '#d9a441'];
      const armGeo = (seed, shirt, skin, axe) => { const a = B(seed); a.cyl(0.06, 0.055, 0.62, 6, [0, -0.31, 0], shirt, { amt: 0.6 }); a.ico(0.065, 0, [0, -0.64, 0], skin, { amt: 0.3 });
        if (axe) { a.cyl(0.03, 0.035, 1.0, 5, [0, -0.98, 0], PAL.woodLight, { amt: 0.3 }); a.box(0.06, 0.22, 0.26, [0, -1.4, 0.1], PAL.iron, { amt: 0.3 }); } return a.geo(); };
      const bodyGeo = (seed, o) => {
        const b = B(seed);
        b.cyl(0.075, 0.085, 0.82, 6, [-0.1, 0.41, 0], o.pants, { amt: 0.5 }); b.cyl(0.075, 0.085, 0.82, 6, [0.1, 0.41, 0], o.pants, { amt: 0.5 });
        if (o.skirt) b.cone(0.36, 0.95, 8, [0, 0.47, 0], o.skirt, { amt: 0.6, jit: 0.01 });
        b.cyl(0.2, 0.16, 0.6, 7, [0, 1.16, 0], o.shirt, { amt: 0.6, jit: 0.01 });
        b.box(0.1, 0.6, 0.03, [0.03, 1.17, 0.17], o.sash, { amt: 0.3, rot: [0, 0, 0.55] });
        b.ico(0.13, 1, [0, 1.59, 0], o.skin, { amt: 0.3, jit: 0.008 });
        b.ico(0.138, 1, [0, 1.62, -0.04], o.hair || '#2a1c14', { amt: 0.3, scale: [1, 0.9, 1] });
        if (o.hat === 'brim') { b.cyl(0.25, 0.25, 0.03, 9, [0, 1.69, 0], o.hatC, { amt: 0.5 }); b.cyl(0.11, 0.13, 0.13, 7, [0, 1.75, 0], o.hatC, { amt: 0.5 }); }
        if (o.hat === 'wrap') b.ico(0.15, 1, [0, 1.66, 0], o.hatC, { amt: 0.5, scale: [1, 0.6, 1] });
        return b.geo();
      };
      const posed = (g, x, y, z, rx, rz) => { g.applyMatrix4(M4.compose(_p.set(x, y, z), _q.setFromEuler(_e.set(rx, 0, rz)), _s.set(1, 1, 1))); return g; };
      // 8 variantes instanciadas: poses de braço (marcha, machado em riste, braços abertos) e roupas
      const POSE = [[-0.15, -2.5], [-0.15, -0.2], [-2.3, -0.3], [-0.2, -0.2], [-0.1, -0.1], [-2.6, -2.3], [-0.15, -0.2], [-0.15, -0.15]];
      const variants = [];
      for (let v = 0; v < 8; v++) {
        const o = { pants: v % 2 ? PAL.cotton : '#a89070', shirt: SHIRT[v], sash: SASH[v % 4], skin: SKIN[v % 4], hat: v % 3 === 0 ? 'brim' : (v % 3 === 1 ? 'wrap' : null), hatC: v % 2 ? '#3a2f26' : PAL.cotton, skirt: v === 4 || v === 7 ? [PAL.cotton, PAL.indigo][v % 2] : undefined };
        const [rl, rr2] = POSE[v], axeR = rr2 < -1.2, axeL = rl < -1.2;
        const g = LP.merge([bodyGeo(100 + v, o), posed(armGeo(110 + v, o.shirt, o.skin, axeL), -0.24, 1.4, 0, rl, -0.12), posed(armGeo(120 + v, o.shirt, o.skin, axeR), 0.24, 1.4, 0, rr2, 0.12)]);
        variants.push(g);
      }
      const nV = variants.length;
      // distribuição da multidão: pistas em z, fileiras em x; chegada escalonada no muro
      const rr = K.rng(1836);
      const PEOPLE = [];
      for (let i = 0; i < NCROWD; i++) {
        const lane = i % NLANE, rank = Math.floor(i / NLANE) + 1;
        const zt = -9.2 + lane * (18.4 / (NLANE - 1)) + (rr() - 0.5) * 0.55, xt = WX - 1.5 - rank * 0.98 + (rr() - 0.5) * 0.4;
        const ta = 5.6 + rank * 0.19 + rr() * 0.8, v = 2.0 + (rr() - 0.5) * 0.3;
        const front = zt > -1 && rr() < 0.55;                  // parte da multidão vira de frente para a câmera
        PEOPLE.push({ xt, zt, ta, v, x0: xt - v * ta, ph: rr() * 6.28, front, face: front ? 0.15 + (rr() - 0.5) * 0.5 : Math.PI / 2 + (rr() - 0.5) * 0.35, s: 0.92 + rr() * 0.16, var: Math.floor(rr() * nV), hop: 0.7 + rr() * 0.6 });
      }
      const crowdI = variants.map((g, v) => { const n = PEOPLE.filter((p) => p.var === v).length; const im = new THREE.InstancedMesh(g, MAT, Math.max(1, n)); im.castShadow = true; im.receiveShadow = true; im.frustumCulled = false; scene.add(im); return im; });
      const people = (i, t) => {
        const p = PEOPLE[i], arrived = t >= p.ta, x = arrived ? p.xt : p.x0 + p.v * t;
        const walk = arrived ? 0 : 1, cheer = K.smooth(8.4, 9.4, t) * (1 - K.smooth(14, 15.5, t) * 0.6);
        const bob = walk ? Math.abs(Math.sin((t + p.ph) * 5.2)) * 0.05 : Math.max(0, Math.sin((t * p.hop * 4.2 + p.ph))) * 0.07 * cheer;
        const jx = arrived ? Math.sin(t * 1.3 + p.ph) * 0.1 * (t > 9 ? 1 : 0.3) : 0, jz = arrived ? Math.sin(t * 1.1 + p.ph * 2) * 0.07 : 0;
        return { x: x + jx, z: p.zt + jz, y: bob, lean: arrived ? 0.05 * Math.sin(t * 5 + p.ph) * cheer : 0.03 * Math.sin((t + p.ph) * 5.2) };
      };
      // heróis do muro: a fileira da frente, com braço animado batendo o machado
      const heroes = [];
      for (let l = 0; l < NLANE; l++) {
        const o = { pants: l % 2 ? PAL.cotton : '#a89070', shirt: SHIRT[(l + 3) % 8], sash: SASH[l % 4], skin: SKIN[l % 4], hat: l % 3 === 0 ? 'brim' : null, hatC: PAL.cottonDark };
        const g = new THREE.Group(), body = new THREE.Mesh(bodyGeo(200 + l, o), MAT);
        const armL = new THREE.Group(), armR = new THREE.Group(); armL.position.set(-0.24, 1.4, 0); armR.position.set(0.24, 1.4, 0);
        armL.add(new THREE.Mesh(armGeo(210 + l, o.shirt, o.skin, false), MAT)); armR.add(new THREE.Mesh(armGeo(220 + l, o.shirt, o.skin, true), MAT));
        g.add(body, armL, armR); castAll(g); scene.add(g);
        heroes.push({ g, armL, armR, z: -9.2 + l * (18.4 / (NLANE - 1)) + (K.hash(l, 3) - 0.5) * 0.4, ph: K.hash(l, 9) * 0.5, ta: 5.5 + K.hash(l, 1) * 0.5 });
      }
      // estandartes (irmandades): hastes em pessoas escolhidas, panos que balançam
      const banners = [];
      const bannerCols = [[PAL.redCloth, PAL.gold], ['#3b4f9a', PAL.whitewash], ['#6a3a7a', PAL.gold], [PAL.whitewash, PAL.redCloth], ['#2f6a4a', PAL.gold], [PAL.redCloth, PAL.whitewash]];
      for (let k = 0; k < 11; k++) {
        const pi = 20 + k * 27 % NCROWD, [c, c2] = bannerCols[k % bannerCols.length];
        const b = B(300 + k); b.cyl(0.03, 0.03, 3.6, 5, [0, 1.8, 0], PAL.wood, { amt: 0.3 }); b.box(0.9, 0.05, 0.05, [0, 3.45, 0], PAL.wood);
        const flag = B(330 + k); flag.box(0.85, 1.15, 0.04, [0, -0.58, 0], c, { amt: 0.6 }); flag.box(0.1, 0.6, 0.05, [0, -0.55, 0.01], c2); flag.box(0.38, 0.1, 0.05, [0, -0.4, 0.01], c2); flag.box(0.85, 0.08, 0.05, [0, -1.1, 0.01], PAL.gold);
        const g = new THREE.Group(), fm = flag.mesh(); fm.position.set(0, 3.4, 0); g.add(b.mesh(), fm); scene.add(g); banners.push({ g, fm, pi, ph: k * 1.7 });
      }
      // poeira dos pés (trilha da multidão) e poeira do desabamento (nascem nas pancadas do bake)
      const puffGeo = (() => { const b = B(55); b.ico(1, 0, [0, 0, 0], ['#e8c9a0', '#f0d6b0', '#dcbf98'], { amt: 0.4, scale: [1.5, 0.8, 1.2] }); return b.geo(); })();
      const puffMat = new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 1, transparent: true, opacity: 0.3, depthWrite: false });
      const NF = 110, feet = new THREE.InstancedMesh(puffGeo, puffMat, NF); feet.frustumCulled = false; scene.add(feet);
      const strong = BK.impacts.filter((e) => e.v > 2.4).sort((a, b) => b.v - a.v).slice(0, 70).sort((a, b) => a.t - b.t);
      const NB = strong.length, big = new THREE.InstancedMesh(puffGeo, puffMat, NB + 40); big.frustumCulled = false; scene.add(big);
      const DEBRIS = []; { const r = K.rng(8); for (let i = 0; i < 40; i++) DEBRIS.push({ x: WX + 0.5 + r() * 9, z: (r() - 0.5) * 22, t: T0 + 0.9 + r() * 1.8, s: 1.2 + r() * 1.6 }); }

      // ---------------- terreno e cenário da cena A
      scene.add(LP.ground({ x0: -90, x1: 130, z0: -120, z1: 60, n: 120, m: 80, h: (x, z) => N.fbm(x * 0.05, z * 0.05) * 0.35 + Math.max(0, -z - 50) * 0.12, col: (x, z) => (Math.abs(z) < 12 && x < 36 ? (K.hash(x, z) < 0.5 ? '#c79e70' : '#bb926a') : (K.hash(x * 2, z) < 0.5 ? PAL.grass : PAL.meadow)), seed: 6 }));
      { const w = B(31);
        for (let i = 0; i < 20; i++) { const x = -60 + i * 8, z = -86 - K.hash(i, 1) * 14, y = Math.max(0, -z - 50) * 0.12 + 0.3, h = 3 + K.hash(i, 2) * 4; w.box(5.5, h, 5, [x, y + h / 2, z], [PAL.facadeA, PAL.facadeB, PAL.facadeD, PAL.whitewash], { amt: 0.5 }); w.cone(4, 1.3, 4, [x, y + h + 0.6, z], PAL.roof, { rot: [0, Math.PI / 4, 0], scale: [1, 1, 0.9] }); }
        scene.add(w.mesh()); }
      for (const [x, z, h, s] of [[-10, -26, 9, 1], [8, -40, 8, 2], [60, -22, 8, 3], [66, 24, 7, 4], [-30, -30, 9, 5], [90, 6, 8, 6]]) { const m = new THREE.Mesh(LP.palmGeo(s, h), MAT); m.position.set(x, 0.1, z); m.castShadow = true; scene.add(m); }
      // chapel: paredes (o telhado é feito pelas tábuas do bake), torre, cruz
      const CX0 = 42, CX1 = 50, CZ = 6, WH = 3.4;
      { const c = B(32);
        c.box(0.5, WH, 2 * CZ, [CX0, WH / 2, 0], PAL.whitewash, { amt: 0.35 }); c.box(0.5, WH, 2 * CZ, [CX1, WH / 2, 0], PAL.whitewash, { amt: 0.35 });
        c.box(CX1 - CX0, WH, 0.5, [46, WH / 2, -CZ], PAL.whitewash, { amt: 0.35 }); c.box(CX1 - CX0, WH, 0.5, [46, WH / 2, CZ], PAL.whitewash, { amt: 0.35 });
        c.box(CX1 - CX0, 0.2, 2 * CZ, [46, 0.1, 0], '#8a7058', { amt: 0.5 });
        c.box(0.06, 2.3, 1.6, [CX0 - 0.02, 1.15, 0], PAL.wood, { amt: 0.3 });
        c.box(2.4, 8.4, 2.4, [CX0 + 1.6, 4.2, -(CZ + 1.8)], PAL.whitewash, { amt: 0.35 }); c.cone(2.1, 2.6, 4, [CX0 + 1.6, 9.7, -(CZ + 1.8)], PAL.roof, { rot: [0, Math.PI / 4, 0] });
        c.box(0.3, 1.4, 0.15, [CX0 + 1.6, 11.7, -(CZ + 1.8)], PAL.iron); c.box(0.9, 0.15, 0.15, [CX0 + 1.6, 11.9, -(CZ + 1.8)], PAL.iron);
        const cm = c.mesh(); scene.add(cm); }
      // muro e tábuas: peças do bake
      const wallMats = ['#f3ecdc', '#ece2cc', '#f7f0e2'];
      const pieceMesh = BK.pieces.map((p) => {
        const b = B(500 + Math.floor(p.size[0] * 7));
        if (p.kind === 'brick') b.box(p.size[0], p.size[1], p.size[2], [0, 0, 0], wallMats[p.colour || 0], { amt: 0.5, seg: 1 });
        else b.box(p.size[0], p.size[1], p.size[2], [0, 0, 0], [PAL.roof, PAL.roofDark], { amt: 0.7, seg: 2 });
        const m = b.mesh(); m.castShadow = true; scene.add(m); return m;
      });
      // capa do muro (a cimalha) some quando o muro cai: o muro das fileiras não tem capa
      // rachaduras (aparecem nos golpes, escondidas quando o muro cai)
      const cracks = [];
      { const r = K.rng(77); for (let i = 0; i < 5; i++) { const b = B(900 + i); const z = [-6.7, -0.7, 5.0, -10.4, 2.6][i], y = 0.6 + r() * 1.2;
        b.box(0.04, 0.12, 0.7, [0, 0, 0], '#3a2f26', { amt: 0.2, rot: [0.5, 0, 0.3] }); b.box(0.04, 0.5, 0.1, [0, 0.3, 0.2], '#3a2f26', { amt: 0.2, rot: [0.3, 0, 0.2] }); b.box(0.04, 0.4, 0.1, [0, -0.2, -0.2], '#3a2f26', { amt: 0.2 });
        const m = b.mesh({ cast: false }); m.position.set(WX - 0.3, y, z); scene.add(m); cracks.push({ m, t: T_AXE + 0.3 + i * 0.55 }); } }

      // ================================================= R: o muro novo sobe pedra por pedra (ilha RX)
      scene.add(LP.ground({ x0: RX - 90, x1: RX + 90, z0: -90, z1: 60, n: 110, m: 80, h: (x, z) => N.fbm(x * 0.05, z * 0.05) * 0.3, col: (x, z) => (Math.abs(x - RX) < 3.2 && z > 0 ? '#c2a07a' : K.hash(x * 2, z) < 0.5 ? PAL.grass : PAL.meadow), seed: 61 }));
      const BRK = { w: 1.4, h: 0.55, d: 0.55 };
      const brickGeo = (() => { const b = B(41); b.box(BRK.w - 0.03, BRK.h - 0.02, BRK.d, [0, 0, 0], ['#f3ecdc', '#ece2cc', '#f7f0e2'], { amt: 0.4, seg: 2 }); return b.geo(); })();
      const stones = []; // posição final de cada pedra
      for (const side of [-1, 1]) for (let r = 0; r < NROW; r++) for (let c = 0; c < 9; c++) {
        const x = RX + side * (3.4 + c * BRK.w + (r % 2 ? BRK.w / 2 : 0)) - side * 0.0; stones.push({ x, y: BRK.h / 2 + r * BRK.h, z: 0, r, c, side, t: R0 + r * R_ROW + c * 0.035 + K.hash(r, c) * 0.12 });
      }
      const stoneI = new THREE.InstancedMesh(brickGeo, MAT, stones.length); stoneI.castShadow = true; stoneI.receiveShadow = true; stoneI.frustumCulled = false; scene.add(stoneI);
      for (let i = 0; i < stones.length; i++) stoneI.setColorAt(i, C('#ffffff').multiplyScalar(0.94 + K.hash(i, 5) * 0.1));
      const rLeaves = [];
      { // portão do Campo Santo: pilares, verga com "1844", folhas de ferro abertas, capela e cruzes ao fundo
        const g = B(42);
        for (const sx of [-1, 1]) { g.box(1.0, 4.4, 1.0, [RX + sx * 2.6, 2.2, 0], PAL.whitewash, { amt: 0.3 }); g.box(1.3, 0.3, 1.3, [RX + sx * 2.6, 4.5, 0], '#e3d7c0', { amt: 0.3 }); g.cone(0.55, 0.9, 4, [RX + sx * 2.6, 5.1, 0], PAL.roof, { rot: [0, Math.PI / 4, 0] }); }
        g.box(5.6, 0.5, 0.7, [RX, 4.15, 0], '#e3d7c0', { amt: 0.3 });
        const gm = g.mesh(); gm.userData.gate = true; scene.add(gm); var gateMesh = gm;
        const lf = B(43); for (const sx of [-1, 1]) { const lg = new THREE.Group(); const lb = B(44 + sx); lb.box(0.1, 3.4, 0.08, [-sx * 0.8, 1.7, 0], PAL.iron, { amt: 0.2 }); for (let k = 0; k < 5; k++) lb.box(0.05, 3.2, 0.05, [-sx * (0.2 + k * 0.28), 1.7, 0], PAL.iron, { amt: 0.2 }); lb.box(0.9, 0.08, 0.06, [-sx * 0.5, 0.5, 0], PAL.iron); lb.box(0.9, 0.08, 0.06, [-sx * 0.5, 2.9, 0], PAL.iron);
          lg.add(lb.mesh()); lg.position.set(RX + sx * 2.1, 0, 0); lg.rotation.y = -sx * 1.4; castAll(lg); scene.add(lg); rLeaves.push(lg); }
      }
      const plate = LP.label('1844', { size: 0.34, color: '#22303c', bg: '#e6d8b8', pad: 0.35, emissive: 0.1 }); plate.position.set(RX, 4.15, 0.37); scene.add(plate);
      const postsR = B(45); // chapel e cruzes do Campo Santo (vistos pelo portão)
      postsR.box(7, 6, 10, [RX, 3, -22], PAL.whitewash, { amt: 0.35 }); postsR.cone(6.4, 2.6, 4, [RX, 7.3, -22], PAL.roof, { rot: [0, Math.PI / 4, 0], scale: [0.9, 1, 1.3] });
      for (let i = 0; i < 26; i++) { const x = RX - 12 + (i % 9) * 3 + K.hash(i, 1), z = -7 - Math.floor(i / 9) * 3.2; postsR.box(0.14, 1.0, 0.14, [x, 0.5, z], PAL.wood, { amt: 0.4 }); postsR.box(0.6, 0.14, 0.14, [x, 0.8, z], PAL.wood, { amt: 0.4 }); }
      scene.add(postsR.mesh());
      for (const sx of [-1, 1]) { const b = B(46); b.cyl(0.06, 0.06, 3.0, 5, [0, 1.5, 0], PAL.wood); const m = b.mesh(); m.position.set(RX + sx * 6, 0, 3); scene.add(m); }
      // pedreiros com martelo (silhuetas, plano médio)
      const masons = [];
      for (let k = 0; k < 4; k++) {
        const o = { pants: '#a89070', shirt: [PAL.cotton, '#d9c7a0', PAL.indigo, PAL.cottonDark][k], sash: SASH[k], skin: SKIN[k], hat: k % 2 ? 'brim' : null, hatC: PAL.cotton };
        const g = new THREE.Group(), body = new THREE.Mesh(bodyGeo(260 + k, o), MAT), armR = new THREE.Group(), armL = new THREE.Group(); armR.position.set(0.24, 1.4, 0); armL.position.set(-0.24, 1.4, 0);
        const ham = B(270 + k); ham.cyl(0.03, 0.03, 0.45, 5, [0, -0.85, 0], PAL.woodLight); ham.box(0.1, 0.14, 0.2, [0, -1.1, 0], PAL.iron);
        armR.add(new THREE.Mesh(armGeo(280 + k, o.shirt, o.skin, false), MAT), ham.mesh()); armL.add(new THREE.Mesh(armGeo(290 + k, o.shirt, o.skin, false), MAT));
        g.add(body, armL, armR); castAll(g); g.rotation.y = 0; g.position.set(RX + [-9, -5.5, 6.5, 11][k], 0, 1.8); scene.add(g); masons.push({ g, armR, armL, k });
      }
      // ================================================= F: pobres passam pelo portão do Campo Santo (ilha RX)
      const walkers = [];
      for (let i = 0; i < 10; i++) {
        const o = { pants: i % 2 ? PAL.cotton : PAL.brown, shirt: [PAL.cotton, PAL.cottonDark, '#d9c7a0', PAL.cotton, PAL.indigo][i % 5], sash: SASH[i % 4], skin: SKIN[i % 4], hat: i % 3 === 0 ? 'wrap' : (i % 3 === 1 ? 'brim' : null), hatC: PAL.cotton, skirt: i % 4 === 3 ? PAL.cotton : undefined };
        const g = new THREE.Group(); g.add(new THREE.Mesh(bodyGeo(400 + i, o), MAT));
        const armL = new THREE.Group(), armR = new THREE.Group(); armL.position.set(-0.24, 1.4, 0); armR.position.set(0.24, 1.4, 0);
        armL.add(new THREE.Mesh(armGeo(410 + i, o.shirt, o.skin, false), MAT)); armR.add(new THREE.Mesh(armGeo(420 + i, o.shirt, o.skin, false), MAT)); g.add(armL, armR); castAll(g);
        g.rotation.y = Math.PI; g.scale.setScalar(i === 6 ? 0.78 : 0.96 + K.hash(i, 2) * 0.1); scene.add(g); walkers.push({ g, armL, armR, idx: i, lat: (K.hash(i, 6) - 0.5) * 0.9, ph: i * 1.3 });
      }

      // ================================================= G/H: Campo da Pólvora: portão de ferro, papel oficial, terreno vazio (ilha GX)
      scene.add(LP.ground({ x0: GX - 90, x1: GX + 90, z0: -90, z1: 60, n: 100, m: 80, h: (x, z) => N.fbm(x * 0.07, z * 0.07) * 0.5 * (z < -2 ? 1 : 0.2), col: (x, z) => (z < -1 ? (K.hash(x * 3, z) < 0.5 ? '#9c8a62' : '#8a7a58') : (Math.abs(x - GX) < 3 ? '#b59d78' : (K.hash(x * 2, z) < 0.5 ? '#a8a068' : '#98985c'))), seed: 71 }));
      { const g = B(72);
        for (const sx of [-1, 1]) { g.box(1.0, 4.0, 1.0, [GX + sx * 2.7, 2.0, 0], '#d9d0bc', { amt: 0.5 }); g.box(1.3, 0.28, 1.3, [GX + sx * 2.7, 4.1, 0], '#c4baa4', { amt: 0.4 }); }
        for (const sx of [-1, 1]) for (let k = 0; k < 6; k++) g.box(0.55 + (k % 2) * 0.1, 2.4 + K.hash(k, sx) * 0.6, 0.45, [GX + sx * (3.4 + k * 1.0 + 0.5) + sx * 0.2, 1.4, 0], ['#d9d0bc', '#cfc5ae'], { amt: 0.5, jit: 0.03 });
        g.box(8, 0.5, 0.6, [GX, 0.25, 0.05], '#bdb39c', { amt: 0.4 });
        for (let i = 0; i < 4; i++) { g.cyl(0.14, 0.17, 2.4, 6, [GX - 6 + i * 4.2, 1.2, -16 - (i % 2) * 2], '#2a1c14', { amt: 0.3 }); }
        for (let i = 0; i < 28; i++) { const x = GX - 22 + K.hash(i, 1) * 44, z = -6 - K.hash(i, 2) * 40; g.ico(0.7 + K.hash(i, 3) * 0.8, 1, [x, 0.12, z], ['#6f5a3c', '#7a6444'], { scale: [1.5, 0.28, 0.8], jit: 0.06 }); }
        scene.add(g.mesh()); }
      const iron = []; for (const sx of [-1, 1]) { const lg = new THREE.Group(); const lb = B(73 + sx); lb.box(0.12, 3.5, 0.1, [-sx * 1.5, 1.75, 0], PAL.iron, { amt: 0.2 }); for (let k = 0; k < 9; k++) lb.box(0.05, 3.3, 0.05, [-sx * (0.1 + k * 0.32), 1.75, 0], PAL.iron, { amt: 0.2 }); lb.box(3.0, 0.1, 0.07, [-sx * 0.75, 0.55, 0], PAL.iron); lb.box(3.0, 0.1, 0.07, [-sx * 0.75, 3.0, 0], PAL.iron); lb.box(3.0, 0.1, 0.07, [-sx * 0.75, 1.8, 0], PAL.iron);
        lg.add(lb.mesh()); lg.position.set(GX + sx * 2.15, 0, 0); castAll(lg); scene.add(lg); iron.push({ lg, sx }); }
      // pedra baixa com o papel oficial (selo de cera genérico, sem brasão real)
      const stoneX = GX - 1.2, stoneZ = 2.4;
      { const b = B(74); b.box(1.6, 0.6, 1.2, [stoneX, 0.3, stoneZ], '#c9bfa8', { amt: 0.5, jit: 0.02 }); scene.add(b.mesh()); }
      const paperTex = K.canvasTex(700, 980, (c, w, h) => {
        c.fillStyle = '#e2d2a8'; c.fillRect(0, 0, w, h);
        for (let i = 0; i < 400; i++) { c.fillStyle = `rgba(130,90,50,${0.03 + K.hash(i, 1) * 0.06})`; c.fillRect(K.hash(i, 2) * w, K.hash(i, 3) * h, 3 + K.hash(i, 4) * 8, 2 + K.hash(i, 5) * 5); }
        c.strokeStyle = 'rgba(40,24,12,0.95)'; c.lineCap = 'round'; c.lineWidth = 9; c.beginPath(); for (let x = 150; x < 550; x += 4) { const y = 120 + Math.sin(x * 0.1) * 9; x === 150 ? c.moveTo(x, y) : c.lineTo(x, y); } c.stroke();
        c.lineWidth = 5; const r = K.rng(5); for (let ly = 220; ly < h - 260; ly += 38) { let x = 70 + r() * 20; while (x < w - 90) { const len = 36 + r() * 90; c.beginPath(); for (let xx = x; xx < Math.min(x + len, w - 80); xx += 3) { const y = ly + Math.sin(xx * 0.16) * 6 + Math.sin(xx * 0.45) * 4; xx === x ? c.moveTo(xx, y) : c.lineTo(xx, y); } c.stroke(); x += len + 16; } }
        c.lineWidth = 6; c.beginPath(); c.moveTo(380, h - 190); c.bezierCurveTo(430, h - 230, 470, h - 160, 560, h - 195); c.stroke();
      });
      const paper = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.008, 1.26), [0, 1, 2, 3, 4, 5].map((i) => (i === 2 ? new THREE.MeshStandardMaterial({ map: paperTex, roughness: 0.9 }) : new THREE.MeshStandardMaterial({ color: '#d8c8a0', roughness: 0.9 }))));
      paper.position.set(stoneX, 0.604, stoneZ); paper.rotation.y = 0.35; castAll(paper); scene.add(paper);
      { const b = B(76);
        b.cyl(0.085, 0.092, 0.022, 9, [0, 0.015, 0], ['#a8281f', '#b93024', '#962018'], { amt: 0.8, jit: 0.006 }); b.cyl(0.058, 0.058, 0.026, 9, [0, 0.022, 0], '#8e1c15', { amt: 0.6 }); b.cyl(0.03, 0.03, 0.03, 6, [0, 0.026, 0], '#c23a2c', { amt: 0.6 });
        b.box(0.04, 0.004, 0.2, [-0.03, 0.004, 0.13], '#7a1c18', { amt: 0.3, rot: [0, 0.3, 0] }); b.box(0.04, 0.004, 0.2, [0.04, 0.004, 0.13], '#7a1c18', { amt: 0.3, rot: [0, -0.3, 0] });
        const m = b.mesh(); m.position.set(stoneX + 0.1, 0.62, stoneZ + 0.3); castAll(m); scene.add(m); }
      // folhas secas levadas pelo vento no terreno vazio
      const NLF = 60, leafGeo = (() => { const b = B(78); b.box(0.16, 0.02, 0.1, [0, 0, 0], ['#a8885a', '#8a6a3c', '#b89a68'], { amt: 0.6 }); return b.geo(); })();
      const leaves = new THREE.InstancedMesh(leafGeo, MAT, NLF); leaves.frustumCulled = false; scene.add(leaves);
      const dustS = new THREE.InstancedMesh(puffGeo, puffMat, 1); dustS.frustumCulled = false; scene.add(dustS); // pó do portão
      // capim que balança no terreno vazio e no ponto do muro
      // ------------------------------------------------ luzes de zona
      const kP = new THREE.PointLight('#ffd8b0', 0, 0, 2); kP.position.set(GX - 2.6, 2.0, 6.5); scene.add(kP);

      const P = {}; for (const z of ['A', 'R', 'G', 'F', 'H']) { P[z] = K.mpath(CAM[z]); P[z + 'A'] = K.mpath(CAM[z + 'A']); }
      const S2 = { fogHex: '#f0c490', dip: 0, t: 0 };
      const counts = new Array(nV).fill(0);
      const zr = (a, b2, t) => K.smooth(a, b2, t);
      return {
        update(t) {
          const z = zoneOf(t), tb = t - T0, dip = dipAt(t), l = LTc[z], c0 = CENTER[z];
          let p = P[z](t), a = P[z + 'A'](t);
          // tremor da câmera nas pancadas do muro
          if (z === 'A' && tb > 0) { const tr = FISICA.tremida(BK, tb, { marcas: ['rachar', 'telhado'], teto: 0.1 }); p = [p[0] + Math.sin(t * 61) * tr, p[1] + Math.sin(t * 47 + 1) * tr, p[2]]; }
          K.look(camera, p, a, FOV[z]); K.focus(camera, a, APER[z]);
          sky.position.copy(camera.position);
          sun.target.position.set(c0[0], c0[1], c0[2]); sun.position.set(c0[0] + l.d.x * 70, c0[1] + l.d.y * 70, c0[2] + l.d.z * 70);
          sun.color.copy(l.sun); sun.intensity = l.pow; skyL.target.position.set(c0[0], c0[1], c0[2]); skyL.intensity = l.sky; scene.environmentIntensity = l.env;
          const u = sky.material.uniforms; u.top.value.copy(l.top); u.mid.value.copy(l.mid); u.low.value.copy(l.low); u.gd.value.copy(l.d); u.gc.value.copy(l.sun); u.gk.value = l.glow;
          _fog.copy(l.fog); scene.fog.color.copy(_fog); const fr = FOGR[z]; scene.fog.near = fr[0] * (1 - 0.9 * dip); scene.fog.far = fr[1] * (1 - 0.8 * dip);
          S2.fogHex = '#' + _fog.getHexString(); S2.dip = dip; S2.t = t;
          const inA = z === 'A';
          // ---- A: multidão
          counts.fill(0);
          for (let i = 0; i < NCROWD; i++) {
            const pp = PEOPLE[i], q = people(i, t); const v = pp.var;
            _p.set(q.x, q.y, q.z); _e.set(q.lean, pp.face + (pp.front ? Math.sin(t * 2 + pp.ph) * 0.12 : 0), 0); _q.setFromEuler(_e); _s.setScalar(inA ? pp.s : 0.001); if (!inA) _p.y = -50;
            M4.compose(_p, _q, _s); crowdI[v].setMatrixAt(counts[v]++, M4);
          }
          for (let v = 0; v < nV; v++) { crowdI[v].count = counts[v]; crowdI[v].instanceMatrix.needsUpdate = true; crowdI[v].visible = inA; }
          for (const hr of heroes) {
            hr.g.visible = inA; if (!inA) continue;
                        const walkX = WX - 2.35 - Math.max(0, hr.ta - t) * 2.0;
            hr.g.position.set(walkX, t < hr.ta ? Math.abs(Math.sin((t + hr.ph) * 5.2)) * 0.05 : 0, hr.z); hr.g.rotation.y = Math.PI / 2;
            const cyc = ((t - T_AXE - hr.ph) / 0.62), tt = cyc - Math.floor(cyc), up = t >= 8.7 && tb < 3.5;
            const swing = up ? (tt < 0.55 ? -2.7 + K.ease.in(tt / 0.55) * 1.25 : -1.45 - Math.sin((tt - 0.55) / 0.45 * Math.PI) * 0.0 - K.smooth(0.55, 1, tt) * 1.2) : (t < 8.4 ? -0.15 + Math.sin((t + hr.ph) * 5.2) * 0.25 : -2.5 + Math.sin(t * 3 + hr.ph * 9) * 0.15);
            hr.armR.rotation.set(swing, 0, 0.12); hr.armL.rotation.set(t < 8.4 ? -0.15 - Math.sin((t + hr.ph) * 5.2) * 0.25 : -0.4 + Math.sin(t * 4 + hr.ph * 9) * 0.2, 0, -0.12);
          }
          for (const b of banners) { b.g.visible = inA; if (!inA) continue; const pp = PEOPLE[b.pi], q = people(b.pi, t); b.g.position.set(q.x + 0.28, q.y, q.z + 0.15); b.g.rotation.y = pp.face * 0.2; b.fm.rotation.y = Math.sin(t * 2.4 + b.ph) * 0.18; b.fm.rotation.z = Math.sin(t * 1.7 + b.ph) * 0.05; }
          // poeira dos pés
          { let n = 0; for (let i = 0; i < NF; i++) {
              const k = (i * 29 + 7) % NCROWD, q = people(k, t), cyc = ((t * 0.55 + i * 0.173) % 1), s = Math.sin(Math.PI * cyc) * (0.5 + (i % 5) * 0.14);
              _p.set(q.x - 0.7 - cyc * 0.9, 0.2 + cyc * 1.1, q.z + (K.hash(i, 3) - 0.5) * 0.8); _e.set(0, i, 0); _q.setFromEuler(_e); _s.setScalar(inA ? Math.max(0.001, s * (t < 9.5 ? 1 : 0.7)) : 0.001);
              M4.compose(_p, _q, _s); feet.setMatrixAt(n++, M4); } feet.instanceMatrix.needsUpdate = true; feet.visible = inA; }
          // muro e telhado: gravação (antes do início o bake já está na posição inicial)
          FISICA.posar(BK, Math.max(0, tb), pieceMesh); for (const m of pieceMesh) m.visible = m.visible && inA;
          for (const c of cracks) c.m.visible = inA && t >= c.t && tb < 0.02;
          // poeira grande: pancadas fortes do bake + nuvens do desabamento, depois assenta (respiro)
          { let n = 0; const settle = 1 - zr(15.5, 24.5, t) * 0.85;
            for (const e of strong) { const tt = t - (T0 + e.t); const born = K.smooth(0, 0.35, tt), life = born * (inA ? 1 : 0); const s = life * (0.7 + Math.min(1.2, e.v * 0.15)) * settle;
              _p.set(e.x + tt * 0.35, e.y + 0.4 + Math.min(tt, 3) * 0.55 - zr(14, 24, t) * 0.6, e.z); _e.set(0, e.x * 3, 0); _q.setFromEuler(_e); _s.setScalar(Math.max(0.001, tt < 0 ? 0 : s)); M4.compose(_p, _q, _s); big.setMatrixAt(n++, M4); }
            for (const d of DEBRIS) { const tt = t - d.t, s = (tt < 0 ? 0 : K.smooth(0, 0.6, tt) * d.s * settle * 0.7); _p.set(d.x + tt * 0.3, 0.8 + Math.min(tt, 4) * 0.35 - zr(14, 24, t) * 0.5, d.z); _e.set(0, d.x, 0); _q.setFromEuler(_e); _s.setScalar(Math.max(0.001, inA ? s : 0)); M4.compose(_p, _q, _s); big.setMatrixAt(n++, M4); }
            big.count = n; big.instanceMatrix.needsUpdate = true; big.visible = inA; }
          // ---- R: pedras sobem uma a uma; pedreiros batem; portão sobe em 1844
          const inR = z === 'R' || z === 'F';
          { let n = 0; for (let i = 0; i < stones.length; i++) { const st = stones[i], k = (t - st.t) / 0.38, vis = z === 'F' || t >= st.t ? 1 : 0; const kk = z === 'F' ? 1 : K.clamp(k);
              const drop = (1 - K.ease.out(kk)) * 1.6, sc = vis && kk > 0 ? 1 : 0.001; _p.set(st.x, st.y + drop + (z === 'F' ? 0 : 0), st.z); _e.set(0, 0, (1 - K.ease.out(kk)) * 0.5 * st.side); _q.setFromEuler(_e); _s.setScalar(inR ? sc : 0.001);
              M4.compose(_p, _q, _s); stoneI.setMatrixAt(i, M4); } stoneI.instanceMatrix.needsUpdate = true; stoneI.visible = inR; }
          { const gk = z === 'F' ? 1 : K.smooth(33.2, 34.45, t); gateMesh.visible = inR && gk > 0.01; for (const lg of rLeaves) lg.visible = gateMesh.visible; gateMesh.scale.set(1, 0.001 + gk, 1); plate.visible = inR && t >= T_GATE - 0.05; plate.scale.setScalar(z === 'F' ? 1 : Math.max(0.001, K.spring(t - T_GATE, 3, 0.5))); }
          for (const m of masons) { m.g.visible = z === 'R' && t < T_GATE + 0.3; const act = t < T_GATE; m.armR.rotation.set(act ? -1.2 + Math.sin(t * 16 + m.k * 2) * 0.6 : -0.15, 0, 0.12); m.armL.rotation.set(-0.5, 0, -0.12); m.g.rotation.y = 0.2 * (m.k % 2 ? -1 : 1); }
          // folhas do portão abertas (R/F)
          // ---- F: pobres atravessam o portão
          for (const w of walkers) { w.g.visible = z === 'F'; if (z !== 'F') continue; const L1 = 8.26, s = L1 - 2 - w.idx * 1.2 + (t - J[2]) * 1.35; let px, pz, hx, hz;
            if (s <= L1) { hx = -6.5 / L1; hz = -5.1 / L1; px = RX + 6.5 + hx * s; pz = 5.5 + hz * s; } else { hx = 0; hz = -1; px = RX; pz = 0.4 - (s - L1); }
            const sw = Math.sin((t * 1.35 / 0.85 + w.ph) * Math.PI);
            w.g.position.set(px + w.lat, Math.abs(sw) * 0.03, pz); w.g.rotation.y = Math.atan2(hx, hz); w.armL.rotation.set(sw * 0.35, 0, -0.1); w.armR.rotation.set(-sw * 0.35, 0, 0.1); }
          // ---- G/H: portão de ferro bate em "fechou"; papel respira ao vento; folhas
          const inG = z === 'G' || z === 'H';
          { const close = z === 'G' && t < T_SLAM ? 1.15 * (1 - K.ease.in(K.seg(t, T_SLAM - 0.5, T_SLAM))) : (t >= T_SLAM ? 0.07 * Math.exp(-(t - T_SLAM) * 9) * Math.cos((t - T_SLAM) * 30) : 1.15);
            for (const f of iron) f.lg.rotation.y = -f.sx * (z === 'G' && t < T_SLAM - 0.5 ? 1.15 : close); }
          paper.visible = z === 'G' && t < 39; paper.rotation.y = 0.35 + Math.sin(t * 0.9) * 0.012; paper.position.y = 0.604 + Math.max(0, Math.sin(t * 2.3)) * 0.004;
          { let n = 0; for (let i = 0; i < NLF; i++) { const sp = 1.6 + K.hash(i, 1) * 2.2, x = GX - 30 + ((K.hash(i, 2) * 60 + t * sp) % 60), zz = -2 - K.hash(i, 3) * 28 + Math.sin(t * 0.9 + i) * 1.4, y = 0.2 + Math.abs(Math.sin(t * 1.3 + i)) * 0.9 * K.hash(i, 4);
              _p.set(x, y, zz); _e.set(t * 2 + i, t * 1.5, t + i); _q.setFromEuler(_e); _s.setScalar(inG && z === 'H' ? 1 : 0.001); M4.compose(_p, _q, _s); leaves.setMatrixAt(n++, M4); } leaves.instanceMatrix.needsUpdate = true; leaves.visible = z === 'H'; }
          { const k = t - T_SLAM; const s = z === 'G' && k > 0 ? Math.sin(Math.PI * K.clamp(k / 1.6)) * 1.8 : 0; _p.set(GX + 0.3, 0.5 + K.clamp(k) * 0.8, 0.5); _s.setScalar(Math.max(0.001, s)); _q.identity(); M4.compose(_p, _q, _s); dustS.setMatrixAt(0, M4); dustS.instanceMatrix.needsUpdate = true; dustS.visible = z === 'G'; }
          kP.intensity = z === 'G' && t < 38.5 ? 6 : 0; kP.visible = z === 'G';
        },
        overlay(ctx, t, W, H) {
          if (S2.dip > 0.002) { ctx.globalAlpha = 0.96 * S2.dip; ctx.fillStyle = S2.fogHex; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }
          // "CEMITERADA" grande sobre a poeira
          const a0 = T_CITY, a = K.smooth(a0 - 0.05, a0 + 0.4, t) * (1 - K.smooth(25.35, 26.0, t));
          if (a > 0.002) { const fs = Math.round(H * 0.28), sc = 1.1 - 0.1 * K.ease.out(K.clamp((t - a0) / 2.4));
            ctx.save(); ctx.translate(W / 2, H * 0.47); ctx.scale(sc, sc); ctx.globalAlpha = a; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = `400 ${fs}px "Anton"`; ctx.letterSpacing = `${Math.round(fs * 0.03)}px`;
            ctx.shadowColor = 'rgba(40,20,8,0.75)'; ctx.shadowBlur = fs * 0.2; ctx.shadowOffsetY = fs * 0.03; ctx.fillStyle = '#fff4dc'; ctx.fillText('CEMITERADA', 0, 0); ctx.restore(); }
        },
      };
    },

    sound(k) {
      const EV = []; window.__events = EV;
      const ev = (t, kind, note, o = {}) => EV.push(Object.assign({ t: +t.toFixed(2), kind, reason: `scene:B06@${t.toFixed(2)}`, note }, o));
      window.__leito = 'dry wind over an open field with distant drifting dust';
      window.__leitoEnv = [[0, 0.1, 0], [3.0, 0.2, 0], [9, 0.22, 0], [11.6, 0.1, 0], [13.2, 0.08, 1], [14.6, 0.5, 1], [20.5, 0.3, 1], [22.5, 0.05, 0], [27.7, 0.1, 0], [28.6, 0.25, 0], [35.4, 0.2, 0], [36, 0.1, 0], [40, 0.1, 0], [46.0, 0.08, 0], [47, 0.6, 0], [DUR, 0.55, 0]];
      k.noise(12.0, { dur: 10.0, color: 'brown', filter: 'lowpass', f: 400, a: 1.2, hold: 1, gain: 0.14, bus: 'amb' });
      ev(12.0, 'ambient', 'poeira assentando, vento seco', { som: 'dry wind settling dust over an open field, low rumble', som_dur: 10.0, som_inicio: true });
      k.noise(44.0, { dur: 9.0, color: 'brown', filter: 'lowpass', f: 400, a: 1.2, hold: 1, gain: 0.14, bus: 'amb' });
      ev(44.0, 'ambient', 'terreno vazio, vento baixo', { som: 'quiet empty field at dusk, soft low wind', som_dur: 9.0, som_inicio: true });
      // multidão marchando: cresce em "quatro mil"
      k.play('crowd', 0.2, { dur: 12.5, n: 26, gain: 0.8, from: 0.35, to: 1.1 }); ev(0.2, 'ambient', 'multidão enorme marchando na terra e murmurando, crescendo', { som: 'a very large crowd marching on dry dirt, murmuring and chanting, growing louder', som_dur: 12.5, som_inicio: true });
      k.play('march', 0.4, { dur: 8, n: 40, every: 0.48, gain: 0.6 });
      ev(T_MUCH, 'impact', 'a multidão cresce em "quatro mil"', { som: 'a huge crowd roaring and cheering, swelling louder', som_dur: 3.5 });
      // machados batem na pedra: golpes em ritmo desencontrado
      { const hits = []; for (let l = 0; l < 3; l++) for (let c = 0; c < 6; c++) hits.push(+(T_AXE + l * 0.19 + c * 0.62 + (l === 1 ? 0.08 : 0)).toFixed(2));
        hits.sort((a, b) => a - b).forEach((t, i) => { if (t > 12.1) return; k.play('thud', t, { gain: 0.55 + (i % 3) * 0.08, f: 120 + (i % 4) * 18 }); k.play('tick', t, { gain: 0.5, f: 2200 }); ev(t, 'impact', 'machado bate no muro de pedra', { som: 'sint' }); }); }
      // o muro e o telhado vêm abaixo: grave + pancadas da física
      k.play('impact', T0 + 0.35, { gain: 0.9 }); k.play('thud', T0 + 0.35, { gain: 1.0, f: 60 });
      ev(T0 + 0.35, 'impact', 'o muro racha e começa a ceder', { som: 'a long stone wall cracking and collapsing in a heavy rumble of falling masonry', som_dur: 3.5 });
      if (window.BAKE) for (const s of FISICA.sons(window.BAKE, { somGrande: 'heavy stone bricks crashing down onto packed earth', somPequeno: 'small rubble and clay roof tiles falling and rattling', max: 26 })) {
        const t = T0 + s.t; k.play(s.kind, t, { gain: s.gain, pan: s.pan }); ev(t, s.kind, s.nota, { som: s.som }); }
      ev(T_ROOF + 0.15, 'impact', 'o telhado da capela desaba', { som: 'a wooden roof with clay tiles collapsing inside a stone chapel, crash and clatter' });
      // respiro: poeira assentando, quase silêncio
      ev(15.2, 'ambient', 'poeira assentando, quase silêncio, vento fraco', { som: 'quiet settling dust, faint wind and a few small stones trickling down', som_dur: 6, som_inicio: true });
      k.play('riser', 21.6, { dur: 1.6, gain: 0.0 });
      // "Cemiterada": silêncio com um grave seco
      k.play('thud', T_CITY, { gain: 0.4, f: 55 }); ev(T_CITY, 'impact', 'grave seco em "Cemiterada"', { som: 'a deep low drum thud with a long dark tail' });
      // passagens pela névoa
      for (const t of [J[0] - 0.25, J[1] - 0.25, J[2] - 0.25, J[3] - 0.25]) { k.play('whoosh', t, { dur: 0.45, gain: 0.5 }); ev(t, 'whoosh', 'passagem pela névoa', { som: 'sint' }); }
      // o muro sobe pedra por pedra; martelos
      ev(29.4, 'ambient', 'canteiro de obra, pedreiros trabalhando ao longe', { som: 'a stone masons work site, steady hammering on stone and chisels, distant voices', som_dur: 5.2, som_inicio: true });
      for (let r = 0; r < NROW; r++) for (const c of [0, 3, 6]) { const t = +(R0 + r * R_ROW + c * 0.035 + 0.38).toFixed(2); k.play('tock', t, { gain: 0.35, f: 420 + r * 40, pan: -0.3 + (c / 6) * 0.6 }); }
      for (let i = 0; T_GATE - 0.1 - i * 0.28 > R0; i++) { const t = +(R0 + 0.2 + i * 0.28).toFixed(2); if (t > T_GATE - 0.1) break; k.play('tick', t, { gain: 0.6, f: 1800 }); k.play('tock', t, { gain: 0.5, f: 380 }); if (i % 2 === 0) ev(t, 'tick', 'martelo bate na pedra', { som: 'sint' }); }
      k.play('thud', T_GATE, { gain: 0.5, f: 90 }); k.play('ding', T_GATE + 0.05, { gain: 0.15 }); ev(T_GATE, 'thud', 'portão do Campo Santo pronto', { som: 'sint' });
      ev(34.9, 'ambient', 'passos lentos num pátio de terra, vento calmo', { som: 'slow footsteps on dry earth and a calm breeze', som_dur: 1.2, som_inicio: true });
      // papel e portão de ferro
      k.play('paper', J[1] + 0.2, { dur: 0.6, gain: 0.5 }); ev(J[1] + 0.2, 'paper', 'papel pousando na pedra', { som: 'a heavy sheet of paper settling on stone' });
      k.play('door', T_SLAM, { gain: 1.0 }); k.play('thud', T_SLAM, { gain: 0.9, f: 70 }); k.play('click', T_SLAM + 0.06, { gain: 0.5 });
      ev(T_SLAM, 'thud', 'portão de ferro bate e fecha', { som: 'sint' });
      // pobres passam: passos
      k.play('march', J[2] + 0.4, { dur: 4.8, n: 5, every: 0.7, gain: 0.45 }); ev(J[2] + 0.4, 'ambient', 'passos lentos de gente a pé na terra seca', { som: 'a small group of people walking slowly on dry packed earth', som_dur: 5, som_inicio: true });
      ev(46.8, 'ambient', 'vento sobre um terreno vazio e abandonado, folhas secas rolando', { som: 'wind over an empty abandoned field with dry leaves scraping the ground', som_dur: 5.8, som_inicio: true });
    },
  };
})());
