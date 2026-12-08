// B03 v7 — Ato 1b (112,455–181,870 s -> 69,415 s local, C10–C12).
// Zonas no mesmo mundo 3D ligadas por transição suave de névoa:
//   N  (x = 0,    0.00–13.70 s): Salvador à noite 1835, pontos de fogo da revolta dos 600 malês, silhuetas correndo com tochas
//   M  (x = 300, 13.70–18.40 s): amuleto com escrita estilizada em moldura simétrica à luz de vela, abrindo em "amuletos"
//   D  (x = 0,   18.40–22.40 s): amanhecer rápido, tochas apagam, soldados fecham as esquinas ("três horas... dominada")
//   P  (x = 600, 22.40–26.85 s): mesa da devassa, folhas empilham, 16 condenados -> 4 marcas isoladas ("pena capital")
//   G  (x = 0,   26.85–28.86 s): [respiro 2] amanhece sobre Salvador vazia depois da revolta
//   F  (x = 900, 28.86–42.40 s): Campo da Pólvora de dia, forca vazia, 4 postes vazios, 4 nomes subindo com toque grave
//   T  (x = 1200,42.40–45.89 s): carroça com 4 volumes sob pano cinza seguindo para cemitério de indigentes
//   FN (x = 900, 45.89–47.89 s): [respiro 2] os 4 nomes imóveis em silêncio sobre a terra escura
//   K  (x = 1500,47.89–59.60 s): moldura simétrica com cena-22-56-livro-bangue-p71v-72.jpg (sem ano), coluna 645 / 639
//   E  (x = 900, 59.60–67.41 s): volta ao terreno do Campo da Pólvora ao entardecer (Revolta dos Malês e Búzios)
//   K2 (x = 1500,67.41–69.415 s):[respiro 2] coluna quase inteira preenchida brilhando no livro antigo
window.PRELOAD = [
  new Promise((res) => { const s = document.createElement('script'); s.src = './qkit.js'; s.onload = res; s.onerror = res; document.head.appendChild(s); }),
  new Promise((res) => { const im = new Image(); im.onload = () => { window.__livro = im; res(); }; im.onerror = () => res(); im.src = './cena-22-56-livro-bangue-p71v-72.jpg'; }),
];

window.STYLE = window.registerStyle((() => {
  const DUR = 69.415;
  const MX = 300, PX = 600, FX = 900, TX = 1200, KX = 1500;
  const J = [13.70, 18.40, 22.40, 26.85, 28.86, 42.40, 45.89, 47.89, 59.60, 67.41];
  const zoneOf = (t) => (
    t < J[0] ? 'N' : t < J[1] ? 'M' : t < J[2] ? 'D' : t < J[3] ? 'P' :
    t < J[4] ? 'G' : t < J[5] ? 'F' : t < J[6] ? 'T' : t < J[7] ? 'FN' :
    t < J[8] ? 'K' : t < J[9] ? 'E' : 'K2'
  );

  // Gatilhos exatos de media/pt-br-historia/cemiterio/blocos/B03/words.json
  const T_SEISC = 4.29, T_LEV = 7.33, T_AMUL = 14.16, T_DOM = 19.30;
  const T_16 = 22.93, T_4CAP = 25.02;
  const T_CORVO = 30.14, T_CARR = 32.56, T_FUZ = 35.10, T_SIL = 35.84;
  const NAMES = [
    [36.91, 'JORGE DA CRUZ BARBOSA', 'LIBERTO'],
    [39.51, 'PEDRO', 'ESCRAVIZADO'],
    [40.05, 'GONÇALO', 'ESCRAVIZADO'],
    [40.70, 'JOAQUIM', 'ESCRAVIZADO'],
  ];
  const T_COUNT0 = 48.85, T_COUNT1 = 54.40, N645 = 53.59, N639 = 56.08;
  const T_MALES = 62.15, T_BUZIOS = 64.45;
  const NP = [FX + 8.2, -0.4];
  const cartX = (t) => TX - 3.0 + (t - J[5]) * 1.55;

  // ---------------- câmeras (sempre vivas, zero quadro parado > 2,5 s)
  const TPK = [], TAK = [];
  for (let i = 0; i <= 4; i++) {
    const t = J[5] + (J[6] - J[5]) * i / 4, x = cartX(t);
    TPK.push([t, [x + 0.5 + i * 0.12, 1.55 - i * 0.04, 8.6 - i * 0.25]]);
    TAK.push([t, [x + 1.9, 1.0, 0]]);
  }
  const CAM = {
    N: [[0.0, [0.4, 1.8, 13.5]], [3.8, [0.1, 1.85, 3.0]], [7.2, [0.0, 2.0, -6.5]], [9.2, [1.2, 14.0, -2.0]], [11.5, [3.8, 32.0, 4.5]], [J[0], [5.5, 42.0, 7.0]]],
    NA: [[0.0, [0, 1.7, -14]], [3.8, [0, 1.6, -24]], [7.2, [0, 1.4, -15]], [9.2, [0, 0, -22]], [J[0], [0, 0, -25]]],
    M: [[J[0], [MX + 0.45, 1.42, 1.85]], [15.8, [MX + 0.14, 1.35, 1.05]], [J[1], [MX - 0.16, 1.33, 0.96]]],
    MA: [[J[0], [MX + 0.04, 1.32, 0]], [15.8, [MX, 1.32, 0]], [J[1], [MX, 1.32, 0]]],
    D: [[J[1], [4.5, 34.0, 2.0]], [20.2, [2.8, 12.0, -16.0]], [21.6, [1.8, 3.2, -23.0]], [J[2], [1.4, 2.3, -24.8]]],
    DA: [[J[1], [0, 0, -24]], [20.2, [0, 0.5, -31]], [21.6, [0, 1.2, -34]], [J[2], [0, 1.3, -34.5]]],
    P: [[J[2], [PX + 1.15, 1.55, 1.30]], [24.6, [PX + 0.85, 1.48, 0.95]], [J[3], [PX + 0.52, 1.40, 0.62]]],
    PA: [[J[2], [PX, 0.85, 0]], [24.6, [PX, 0.96, 0]], [J[3], [PX, 1.02, 0]]],
    G: [[J[3], [1.0, 10.5, -32.0]], [J[4], [2.4, 17.5, -21.0]]],
    GA: [[J[3], [0, 2.5, -58]], [J[4], [0, 0.5, -52]]],
    F: [
      [J[4], [FX - 11.5, 1.4, 13.5]],
      [31.8, [FX - 8.2, 2.1, 7.6]],
      [33.8, [FX - 5.2, 2.4, 3.2]],
      [35.2, [FX - 1.2, 1.7, 8.6]],
      [37.2, [FX + 0.6, 2.0, 8.2]],
      [39.8, [FX + 6.8, 4.4, 6.8]],
      [J[5], [FX + 8.2, 5.6, 6.2]],
    ],
    FA: [
      [J[4], [FX - 8.5, 2.1, -6.5]],
      [31.8, [FX - 8.5, 2.1, -6.5]],
      [33.8, [FX - 8.2, 1.8, -6.5]],
      [35.2, [FX, 1.35, 0]],
      [37.2, [FX, 1.3, 0]],
      [39.8, [NP[0], 0.2, NP[1]]],
      [J[5], [NP[0], 0.0, NP[1]]],
    ],
    T: TPK, TA: TAK,
    FN: [[J[6], [NP[0] + 0.5, 6.2, 6.6]], [J[7], [NP[0] + 1.4, 7.8, 8.2]]],
    FNA: [[J[6], [NP[0], 0.0, NP[1]]], [J[7], [NP[0], 0.0, NP[1]]]],
    K: [[J[7], [KX + 1.25, 2.28, 4.9]], [52.0, [KX + 0.65, 2.28, 2.85]], [55.5, [KX + 0.35, 2.26, 2.05]], [J[8], [KX + 0.22, 2.22, 1.65]]],
    KA: [[J[7], [KX + 0.05, 2.25, -2.95]], [52.0, [KX + 0.2, 2.28, -2.95]], [55.5, [KX + 0.32, 2.28, -2.95]], [J[8], [KX + 0.32, 2.28, -2.95]]],
    E: [[J[8], [FX - 12.0, 21.0, 24.0]], [62.5, [FX - 4.0, 9.5, 14.5]], [65.2, [FX + 1.2, 2.4, 7.2]], [J[9], [FX + 2.8, 0.55, 4.5]]],
    EA: [[J[8], [FX, 0, -2]], [62.5, [FX, 0.2, -4]], [65.2, [FX + 1, 0.5, -6]], [J[9], [FX + 2.2, 0.55, -9]]],
    K2: [[J[9], [KX + 0.32, 2.24, 1.85]], [DUR, [KX + 0.68, 2.28, 2.95]]],
    K2A: [[J[9], [KX + 0.32, 2.28, -2.95]], [DUR, [KX + 0.15, 2.28, -2.95]]],
  };

  const FOV = { N: 42, M: 35, D: 42, P: 38, G: 42, F: 42, T: 38, FN: 40, K: 36, E: 42, K2: 36 };
  const APER = { N: 0.012, M: 0.008, D: 0.012, P: 0.006, G: 0.010, F: 0.012, T: 0.012, FN: 0.008, K: 0.006, E: 0.012, K2: 0.006 };
  const CENTER = { N: [0, 0, -24], M: [MX, 1.2, 0], D: [0, 0, -28], P: [PX, 0.9, 0], G: [0, 0, -40], F: [FX, 0, -2], T: [TX, 0, 0], FN: [NP[0], 0, NP[1]], K: [KX, 2.2, -2.9], E: [FX, 0, -4], K2: [KX, 2.2, -2.9] };
  const FOGR = { N: [18, 125], M: [6, 28], D: [24, 140], P: [8, 40], G: [28, 160], F: [30, 150], T: [30, 150], FN: [26, 130], K: [10, 42], E: [32, 160], K2: [10, 42] };

  const LT = {
    N: { top: '#070b1e', mid: '#141c3c', low: '#24304e', fog: '#121830', sun: '#8fa8e0', pow: 0.9, elev: 0.5, env: 0.16, sky: 0.35, glow: 0.15 },
    M: { top: '#020101', mid: '#060403', low: '#0c0806', fog: '#0c0806', sun: '#000000', pow: 0.0, elev: 0.5, env: 0.04, sky: 0.0, glow: 0 },
    D: { top: '#5a76aa', mid: '#e6ae98', low: '#ffcca6', fog: '#c7a6a4', sun: '#ffb27a', pow: 2.6, elev: 0.11, env: 0.42, sky: 0.55, glow: 0.6 },
    P: { top: '#5a76aa', mid: '#e6ae98', low: '#ffcca6', fog: '#483b36', sun: '#ffd2a0', pow: 2.2, elev: 0.25, env: 0.28, sky: 0.35, glow: 0.35 },
    G: { top: '#6a8ac0', mid: '#f0c0a0', low: '#ffd8b0', fog: '#d2b4ac', sun: '#ffc08a', pow: 3.3, elev: 0.14, env: 0.50, sky: 0.65, glow: 0.6 },
    F: { top: '#6d9dd4', mid: '#dde4e6', low: '#eef0ea', fog: '#dbe2e4', sun: '#fff2e2', pow: 3.3, elev: 0.50, env: 0.55, sky: 0.80, glow: 0.3 },
    T: { top: '#6d9dd4', mid: '#dde4e6', low: '#eef0ea', fog: '#dbe2e4', sun: '#fff0dc', pow: 3.2, elev: 0.42, env: 0.55, sky: 0.80, glow: 0.3 },
    FN: { top: '#2b3346', mid: '#484d58', low: '#5b5b62', fog: '#3a3d46', sun: '#d4c8b8', pow: 1.1, elev: 0.24, env: 0.22, sky: 0.30, glow: 0.1 },
    K: { top: '#120c08', mid: '#1a120c', low: '#20160e', fog: '#1a120c', sun: '#000000', pow: 0.0, elev: 0.5, env: 0.12, sky: 0.0, glow: 0 },
    E: { top: '#6a5d9a', mid: '#f2a08c', low: '#ffc29c', fog: '#e3a690', sun: '#ff9a62', pow: 3.0, elev: 0.09, env: 0.42, sky: 0.50, glow: 0.8 },
    K2: { top: '#120c08', mid: '#1a120c', low: '#20160e', fog: '#1a120c', sun: '#000000', pow: 0.0, elev: 0.5, env: 0.12, sky: 0.0, glow: 0 },
  };

  const TAGS = [
    [0.35, 4.9, 'JANEIRO DE 1835 · SALVADOR'],
    [29.1, 33.4, '14 DE MAIO DE 1835 · CAMPO DA PÓLVORA'],
    [48.0, 52.8, 'JOÃO JOSÉ REIS · HISTORIADOR'],
  ];

  return {
    id: 'cemiterio-B03', name: 'B03 Ato 1b v7', duration: DUR,
    fonts: ['400 150px "Anton"', '600 150px "Playfair"', '600 150px "Inter"'],
    render: { samples: 32, shutter: 0.32, tone: 'neutral', exposure: 1.12, bloom: 0.48, bloomThreshold: 0.95, vignette: 0.14, grain: 0.012, fov: 42, near: 0.03, far: 700, background: '#121830', shadows: true },

    build(S) {
      const { THREE, scene, camera } = S;
      const LP = window.QK, { PAL, B } = LP, MAT = LP.MAT;
      const C = (h) => new THREE.Color(h);
      const castAll = (o) => o.traverse((m) => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });
      const N = K.noise(8);
      const skins = [PAL.skinA, PAL.skinB, PAL.skinC, PAL.skinB];

      K.env(S, { top: '#8fb0d0', horizon: '#ffd2a8', bottom: '#a08a6a', intensity: 0.45, panels: [{ pos: [25, 10, -5], size: [10, 10], color: '#ffe0c0', power: 8, round: true }] });
      const sun = K.sun(S, { pos: [30, 30, -10], target: [0, 0, -24], color: '#8fa8e0', power: 0.9, size: 55, soft: 1.3, mapSize: 4096, far: 160, normalBias: 0.03 });
      const skyL = K.skyLight(S, { color: '#a9bfe8', power: 0.5, size: 48, center: [0, 0, -24], mapSize: 2048, spread: 0.9 });
      scene.fog = new THREE.Fog('#121830', 18, 125);
      const sky = LP.sky(S, { top: '#070b1e', mid: '#141c3c', low: '#24304e', glowDir: [0.85, 0.3, -0.15], glowC: '#8fa8e0', glow: 0.15 });
      const LTc = {}; for (const z in LT) { const o = LT[z]; LTc[z] = Object.assign({}, o, { top: C(o.top), mid: C(o.mid), low: C(o.low), fog: C(o.fog), sun: C(o.sun) }); }
      const dipAt = (t) => { let d = 0; for (const j of J) d = Math.max(d, 1 - K.smooth(0, 0.36, Math.abs(t - j))); return d; };

      // ================================================= N / D / G: SALVADOR 1835 (x = 0)
      const XS = [-48, -32, -16, 0, 16, 32, 48], ZS = [22, -10, -34, -58, -92], SW = 2.1;
      scene.add(LP.ground({
        x0: -120, x1: 120, z0: -150, z1: 60, n: 100, m: 84,
        h: (x, z) => N.fbm(x * 0.03, z * 0.03) * 0.25,
        col: (x, z) => {
          const onX = XS.some((sx) => Math.abs(x - sx) < SW + 0.2) && z < 24 && z > -94;
          const onZ = ZS.some((sz) => Math.abs(z - sz) < SW + 0.2) && Math.abs(x) < 50;
          return onX || onZ ? (K.hash(x, z) < 0.5 ? '#9a8a78' : '#8c7c6c') : (Math.abs(x) < 50 && z < 24 && z > -94 ? '#6e5a48' : (K.hash(x * 2, z) < 0.5 ? PAL.forest : PAL.grass));
        }, seed: 81,
      }));
      const lit = B(910);
      { const b = B(900), r = K.rng(31), facade = [PAL.whitewash, PAL.facadeA, PAL.facadeB, PAL.facadeD, '#e6b9b0', '#f0d9a0'];
        for (let i = 0; i < XS.length - 1; i++) for (let j = 0; j < ZS.length - 1; j++) {
          const xa = XS[i] + SW, xb = XS[i + 1] - SW, za = ZS[j] - SW, zb = ZS[j + 1] + SW;
          for (const side of [0, 1]) {
            let z = za; const d = (xb - xa) / 2;
            while (z > zb + 2) {
              const w = Math.min(3 + r() * 2.5, z - zb), h = 4.2 + Math.floor(r() * 3) * 2.4 + r() * 0.6, x = side ? xb - d / 2 : xa + d / 2, zc = z - w / 2;
              b.box(d - 0.1, h, w - 0.08, [x, h / 2, zc], facade[Math.floor(r() * facade.length)], { amt: 0.45 });
              b.cone(Math.max(d, w) * 0.72, 1.2, 4, [x, h + 0.6, zc], [PAL.roof, PAL.roofDark], { rot: [0, Math.PI / 4, 0], scale: [d / Math.max(d, w), 1, w / Math.max(d, w)], amt: 0.6 });
              const streetX = side ? x + d / 2 - 0.02 : x - d / 2 + 0.02, sgn = side ? 1 : -1;
              const fl = Math.floor(h / 2.4);
              for (let f = 0; f < fl; f++) for (let k = 0; k < Math.max(1, Math.floor(w / 1.6)); k++) {
                const wz = zc - w / 2 + (k + 0.5) * w / Math.max(1, Math.floor(w / 1.6)), wy = 1.3 + f * 2.4;
                if (r() < 0.16) lit.box(0.06, 0.8, 0.5, [streetX + sgn * 0.03, wy, wz], '#ffb060', { amt: 0 });
                else b.box(0.06, 0.9, 0.55, [streetX + sgn * 0.03, wy, wz], f === 0 && k === 0 ? PAL.wood : '#3a2c24', { amt: 0.3 });
              }
              z -= w;
            }
          }
        }
        for (const [cx, cz] of [[8, -46], [-24, -22], [40, -76]]) {
          b.box(6, 7, 9, [cx, 3.5, cz], PAL.whitewash, { amt: 0.4 }); b.cone(5.6, 2.2, 4, [cx, 8.1, cz], PAL.roof, { rot: [0, Math.PI / 4, 0], scale: [0.7, 1, 1] });
          for (const sx of [-1, 1]) { b.box(2, 11, 2, [cx + sx * 2.4, 5.5, cz + 4.6], PAL.whitewash, { amt: 0.4 }); b.cone(1.5, 2.6, 4, [cx + sx * 2.4, 12.3, cz + 4.6], '#7f9aa3', { rot: [0, Math.PI / 4, 0] }); }
        }
        scene.add(b.mesh());
      }
      const litM = new THREE.Mesh(lit.geo(), LP.glowMat('#ffb060', 2.2)); scene.add(litM);
      const lamps = [];
      for (const [x, z] of [[-1.95, 8], [1.95, 0], [-1.95, -8], [1.95, -18], [-1.95, -27]]) {
        const b = B(950 + lamps.length); b.box(0.05, 0.05, 0.4, [x + (x < 0 ? 0.18 : -0.18), 3.2, z], PAL.iron, { rot: [0, Math.PI / 2, 0] });
        scene.add(b.mesh());
        const fl = new THREE.Mesh(new THREE.IcosahedronGeometry(0.12, 0), LP.glowMat('#ffa040', 5)); fl.position.set(x + (x < 0 ? 0.35 : -0.35), 3.0, z); scene.add(fl);
        const pl = new THREE.PointLight('#ffa050', 6, 0, 2); pl.position.copy(fl.position); scene.add(pl);
        lamps.push({ fl, pl, ph: lamps.length * 1.7 });
      }
      // pontos de fogo da revolta (acendem a partir de 4.29 "seiscentos" -> 12.8 s; apagam em 18.6..21.2 s)
      const PTS = [];
      { const r = K.rng(55);
        for (let i = 0; i < 32; i++) {
          const onX = r() < 0.5; let x, z;
          if (onX) { x = XS[1 + Math.floor(r() * 5)]; z = 18 - r() * 102; } else { z = ZS[Math.floor(r() * 4)]; x = -44 + r() * 88; }
          PTS.push({ x, z, t0: T_SEISC + i * 0.25 + r() * 0.12, t1: 18.65 + r() * 2.4 });
        }
        PTS.sort((a, b) => a.t0 - b.t0);
      }
      const ptGeo = new THREE.IcosahedronGeometry(1, 1), ptMat = LP.glowMat('#ffa848', 7);
      const halo = new THREE.MeshBasicMaterial({ color: '#ff9a40', transparent: true, opacity: 0.22, depthWrite: false, fog: false });
      const ptM = PTS.map((p) => {
        const g = new THREE.Group();
        const c = new THREE.Mesh(ptGeo, ptMat); c.scale.setScalar(0.75); g.add(c);
        const h = new THREE.Mesh(new THREE.CircleGeometry(3.5, 16), halo); h.rotation.x = -Math.PI / 2; h.position.y = -0.8; g.add(h);
        g.position.set(p.x, 1.6, p.z); g.scale.setScalar(0.001); scene.add(g); return g;
      });
      const ptL = [0, 4, 9, 14, 20, 26].map((i) => { const l = new THREE.PointLight('#ffa050', 0, 0, 2); l.position.set(PTS[i].x, 2.5, PTS[i].z); scene.add(l); return { l, i }; });
      // revoltosos com tochas correndo pelas esquinas em "se levantaram" (6.6..9.4 s)
      const runners = [0, 1, 2, 3, 4, 5].map((i) => {
        const f = LP.figure({ seed: 970 + i, shirt: i % 2 ? PAL.cotton : '#e8dcc0', pants: PAL.cotton, skin: skins[i % 4], hat: i % 3 === 0 ? 'wrap' : null });
        const tb = B(980 + i); tb.cyl(0.025, 0.02, 0.55, 5, [0.02, -0.55, 0.18], PAL.wood, { amt: 0.3, rot: [0.5, 0, 0] });
        f.armR.add(tb.mesh());
        const tf = new THREE.Mesh(new THREE.IcosahedronGeometry(0.09, 0), LP.glowMat('#ffa840', 6)); tf.position.set(0.02, -0.78, 0.32); f.armR.add(tf);
        f.g.rotation.y = Math.PI / 2; castAll(f.g); scene.add(f.g);
        return { f, ph: i * 0.75 };
      });
      // soldados ao amanhecer fechando a rua (esquina z = -34)
      const soldiers = [0, 1, 2, 3, 4].map((i) => {
        const f = LP.figure({ seed: 990 + i, shirt: PAL.indigo, pants: PAL.cotton, skin: skins[i % 4], hat: 'brim', hatC: '#2a2a30' });
        const mb = B(995 + i); mb.cyl(0.025, 0.03, 1.4, 5, [0.04, -0.25, 0.08], PAL.wood, { amt: 0.3 }); f.armR.add(mb.mesh()); f.armR.rotation.x = -0.15;
        castAll(f.g); scene.add(f.g); return f;
      });

      // ================================================= M: AMULETO EM MOLDURA SIMÉTRICA À LUZ DE VELA (x = 300)
      { const b = B(1100);
        b.box(5.0, 3.4, 0.2, [MX, 1.5, -0.14], '#36261c', { amt: 0.3, seg: 3 });
        b.box(1.9, 0.06, 0.75, [MX + 0.05, 0.9, 0.3], PAL.wood, { amt: 0.4 });
        b.box(1.8, 0.86, 0.65, [MX + 0.05, 0.43, 0.3], '#463123', { amt: 0.3 });
        // moldura central + duas laterais simétricas discretas
        for (const [ox, fw] of [[0, 0.64], [-0.56, 0.34], [0.56, 0.34]]) {
          const fh = 0.54, bd = 0.045;
          b.box(fw, bd, 0.09, [MX + ox, 1.32 + fh / 2 - bd / 2, 0.02], '#241812', { amt: 0.3 });
          b.box(fw, bd, 0.09, [MX + ox, 1.32 - fh / 2 + bd / 2, 0.02], '#241812', { amt: 0.3 });
          b.box(bd, fh, 0.09, [MX + ox - fw / 2 + bd / 2, 1.32, 0.02], '#241812', { amt: 0.3 });
          b.box(bd, fh, 0.09, [MX + ox + fw / 2 - bd / 2, 1.32, 0.02], '#241812', { amt: 0.3 });
          b.box(fw - bd, fh - bd, 0.01, [MX + ox, 1.32, -0.015], '#2e221a', { amt: 0.2 });
        }
        // vela à direita
        b.cyl(0.035, 0.038, 0.18, 8, [MX + 0.44, 1.02, 0.26], '#efe3c8', { amt: 0.2 });
        b.cyl(0.07, 0.08, 0.02, 8, [MX + 0.44, 0.94, 0.26], PAL.iron, { amt: 0.2 });
        scene.add(b.mesh());
      }
      const amTex = K.canvasTex(900, 1200, (c, w, h) => {
        c.fillStyle = '#d9c494'; c.fillRect(0, 0, w, h);
        for (let i = 0; i < 900; i++) { c.fillStyle = `rgba(120,80,40,${0.05 + K.hash(i, 1) * 0.07})`; c.fillRect(K.hash(i, 2) * w, K.hash(i, 3) * h, 3 + K.hash(i, 4) * 8, 2 + K.hash(i, 5) * 5); }
        c.strokeStyle = 'rgba(110,74,40,0.45)'; c.lineWidth = 5; c.beginPath(); c.moveTo(w / 2, 0); c.lineTo(w / 2, h); c.moveTo(0, h / 3); c.lineTo(w, h / 3); c.moveTo(0, 2 * h / 3); c.lineTo(w, 2 * h / 3); c.stroke();
        // caligrafia estilizada talismânica (grade + traços fluidos cursivos inspirados em amuletos malês)
        c.strokeStyle = 'rgba(38,20,10,0.92)'; c.fillStyle = 'rgba(38,20,10,0.92)'; c.lineWidth = 8; c.lineCap = 'round';
        const x0 = 190, y0 = 320, s = 520; c.strokeRect(x0, y0, s, s);
        for (let k = 1; k < 4; k++) { c.beginPath(); c.moveTo(x0 + k * s / 4, y0); c.lineTo(x0 + k * s / 4, y0 + s); c.moveTo(x0, y0 + k * s / 4); c.lineTo(x0 + s, y0 + k * s / 4); c.stroke(); }
        for (let a = 0; a < 4; a++) for (let b2 = 0; b2 < 4; b2++) {
          const cx = x0 + (a + 0.5) * s / 4, cy = y0 + (b2 + 0.5) * s / 4;
          c.beginPath(); c.moveTo(cx - 28, cy + 8); c.quadraticCurveTo(cx, cy - 26 + K.hash(a, b2) * 20, cx + 28, cy + 4); c.stroke();
          c.beginPath(); c.arc(cx + (K.hash(b2, a) - 0.5) * 20, cy - 22, 6, 0, Math.PI * 2); c.fill();
        }
        c.lineWidth = 7;
        for (const yy of [125, 205, 920, 1005, 1085]) {
          let xx = 110;
          while (xx < w - 130) {
            const seg = 55 + K.hash(xx, yy) * 75;
            c.beginPath(); c.moveTo(xx, yy);
            c.bezierCurveTo(xx + seg * 0.3, yy - 28, xx + seg * 0.65, yy + 22, xx + seg, yy - 8);
            c.stroke();
            if (K.hash(xx + 3, yy) > 0.45) { c.beginPath(); c.arc(xx + seg * 0.5, yy - 24, 5.5, 0, Math.PI * 2); c.fill(); }
            xx += seg + 22;
          }
        }
        c.globalCompositeOperation = 'multiply';
        const g = c.createRadialGradient(w / 2, h / 2, h * 0.2, w / 2, h / 2, h * 0.64); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(1, 'rgba(110,70,30,1)'); c.fillStyle = g; c.fillRect(0, 0, w, h);
        c.globalCompositeOperation = 'source-over';
      });
      const amMat = new THREE.MeshStandardMaterial({ map: amTex, roughness: 0.85, side: THREE.DoubleSide });
      const amL = new THREE.Mesh(new THREE.PlaneGeometry(0.18, 0.33), amMat), amR = new THREE.Mesh(new THREE.PlaneGeometry(0.18, 0.33), amMat);
      amL.geometry.translate(0.09, 0, 0); amR.geometry.translate(-0.09, 0, 0);
      { const uvL = amL.geometry.attributes.uv, uvR = amR.geometry.attributes.uv; for (let i = 0; i < uvL.count; i++) { uvL.setX(i, uvL.getX(i) * 0.5 + 0.5); uvR.setX(i, uvR.getX(i) * 0.5); } }
      amL.position.set(MX, 1.32, 0.036); amR.position.set(MX, 1.32, 0.036);
      amL.receiveShadow = amR.receiveShadow = true; amL.castShadow = amR.castShadow = true; scene.add(amL, amR);
      const flame = new THREE.Mesh(new THREE.ConeGeometry(0.018, 0.07, 6), LP.glowMat('#ffb050', 6)); flame.position.set(MX + 0.44, 1.15, 0.26); scene.add(flame);
      const candle = new THREE.PointLight('#ffa040', 1.4, 0, 2); candle.position.set(MX + 0.44, 1.22, 0.32); candle.castShadow = true; candle.shadow.mapSize.set(1024, 1024); candle.shadow.bias = -0.002; scene.add(candle);

      // ================================================= P: PAPÉIS DA DEVASSA (16 -> 4 MARCAS ISOLADAS, x = 600)
      { const b = B(1200);
        b.box(8, 0.02, 8, [PX, 0, 0], '#5a4636', { amt: 0.3 });
        b.box(8, 4, 0.3, [PX, 2, -1.6], PAL.whitewash, { amt: 0.3, seg: 2 });
        b.box(1.5, 0.06, 0.95, [PX, 0.76, 0], PAL.wood, { amt: 0.4 });
        for (const [lx, lz] of [[-0.66, -0.39], [0.66, -0.39], [-0.66, 0.39], [0.66, 0.39]]) b.box(0.07, 0.73, 0.07, [PX + lx, 0.365, lz], PAL.wood, { amt: 0.3 });
        b.cyl(0.035, 0.045, 0.06, 8, [PX + 0.52, 0.82, -0.25], '#1d2430', { amt: 0.2 });
        scene.add(b.mesh());
      }
      const sheetTex = [0, 1, 2].map((v) => K.canvasTex(512, 720, (c, w, h) => {
        c.fillStyle = ['#e2cfa4', '#dcc69a', '#e8d6ae'][v]; c.fillRect(0, 0, w, h);
        c.strokeStyle = 'rgba(30,18,8,0.9)'; c.lineWidth = 3.5; c.lineCap = 'round';
        const r = K.rng(60 + v);
        for (let ly = 110; ly < h - 60; ly += 36) { let x = 52 + r() * 18; while (x < w - 80) { const len = 30 + r() * 75; c.beginPath(); for (let xx = x; xx < x + len; xx += 3) { const y = ly + Math.sin(xx * 0.15 + v) * 5; xx === x ? c.moveTo(xx, y) : c.lineTo(xx, y); } c.stroke(); x += len + 14; } }
      }));
      const sheetMats = sheetTex.map((tx) => new THREE.MeshStandardMaterial({ map: tx, roughness: 0.85 }));
      const sheetGeo = new THREE.BoxGeometry(0.42, 0.007, 0.3);
      const SH = 32, sheets = [];
      for (let i = 0; i < SH; i++) {
        const m = new THREE.Mesh(sheetGeo, sheetMats[i % 3]); m.castShadow = true; m.receiveShadow = true;
        const t0 = i < 8 ? -1 : 22.45 + (i - 8) * 0.085;
        sheets.push({ m, t0, y: 0.795 + i * 0.0078, ry: (K.hash(i, 1) - 0.5) * 0.25, dx: (K.hash(i, 2) - 0.5) * 0.04, dz: (K.hash(i, 3) - 0.5) * 0.04 });
        m.position.set(PX + sheets[i].dx, sheets[i].y, sheets[i].dz); m.rotation.y = sheets[i].ry; scene.add(m);
      }
      // folha do topo da devassa: 16 marcas -> 4 isoladas em vermelho/âmbar ("Quatro sofreram a pena capital")
      const drawDevassa = (c, w, h, n16, n4) => {
        c.fillStyle = '#e5d3aa'; c.fillRect(0, 0, w, h);
        c.strokeStyle = 'rgba(42,24,12,0.85)'; c.lineWidth = 6; c.beginPath(); c.moveTo(90, 82); c.lineTo(w - 90, 82); c.stroke();
        for (let i = 0; i < 16; i++) {
          const row = i % 8, col = Math.floor(i / 8), x = 76 + col * 240, y = 148 + row * 68;
          const on16 = i < n16, is4 = i < 4 && n4 > 0;
          if (!on16) continue;
          c.strokeStyle = is4 ? '#a6261c' : (n4 > 0 ? 'rgba(60,40,24,0.28)' : 'rgba(34,20,10,0.88)');
          c.lineWidth = is4 ? 10 : 5;
          c.beginPath(); c.moveTo(x, y); c.lineTo(x + 150, y + (K.hash(i, 4) - 0.5) * 6); c.stroke();
          if (is4) { c.strokeStyle = '#a6261c'; c.lineWidth = 7; c.strokeRect(x - 16, y - 22, 184, 44); }
        }
        const g = c.createRadialGradient(w / 2, h / 2, h * 0.3, w / 2, h / 2, h * 0.72); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(110,70,30,0.45)'); c.fillStyle = g; c.fillRect(0, 0, w, h);
      };
      const devTex = K.canvasTex(580, 760, (c, w, h) => drawDevassa(c, w, h, 0, 0)), devKey = { v: '' };
      const topSheet = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.31), new THREE.MeshStandardMaterial({ map: devTex, roughness: 0.88 }));
      topSheet.rotation.x = -Math.PI / 2; topSheet.position.set(PX, 0.795 + SH * 0.0078 + 0.006, 0); topSheet.receiveShadow = true; scene.add(topSheet);
      const spotP = K.spot(S, { pos: [PX + 2.4, 2.5, 0.7], target: [PX, 0.95, 0], color: '#ffd0a0', power: 52, angle: 0.42, penumbra: 0.7, soft: 0.3, mapSize: 2048, far: 10 });

      // ================================================= F / FN / E: CAMPO DA PÓLVORA (x = 900)
      const flatF = (x, z) => K.smooth(10, 24, Math.hypot(x - FX - 2, z));
      scene.add(LP.ground({
        x0: FX - 120, x1: FX + 120, z0: -130, z1: 65, n: 100, m: 82,
        h: (x, z) => N.fbm(x * 0.03, z * 0.03) * 0.45 * flatF(x, z) + Math.max(0, -z - 55) * 0.05,
        col: (x, z) => { const near = Math.hypot(x - FX - 1, z - 1); const dirt = near < 25 + 6 * N.n2(x * 0.09, z * 0.09); return dirt ? (K.hash(x, z) < 0.5 ? '#b49a74' : '#a68c68') : (K.hash(x * 2, z) < 0.5 ? PAL.meadow : '#98b062'); }, seed: 91,
      }));
      // palanque/forca vazia ao fundo à esquerda ("a lei previa a forca... ninguém aceitou ser carrasco")
      const gallows = (() => {
        const b = B(118), gx = FX - 8.5, gz = -6.5;
        b.box(3.8, 0.5, 2.8, [gx, 0.25, gz], '#6f4c34', { amt: 0.45 });
        b.box(1.1, 0.16, 0.7, [gx, 0.1, gz + 1.6], '#5e3e28', { amt: 0.4 });
        b.box(0.24, 3.9, 0.24, [gx - 1.2, 2.45, gz], '#4a3122', { amt: 0.4 });
        b.box(0.24, 3.9, 0.24, [gx + 1.2, 2.45, gz], '#4a3122', { amt: 0.4 });
        b.box(3.0, 0.24, 0.24, [gx, 4.35, gz], '#4a3122', { amt: 0.4 });
        const m = b.mesh(); scene.add(m); return m;
      })();
      // trecho de terra escura para os nomes
      const patch = (() => { const b = B(120); b.box(8.8, 0.05, 6.4, [NP[0], 0.025, NP[1]], ['#5c422e', '#684c36'], { amt: 0.5, seg: 5 }); const m = b.mesh(); scene.add(m); return m; })();
      // 4 postes de madeira vazios (sem corpo, sem sangue)
      const poles = new THREE.Group(); scene.add(poles);
      { const r = K.rng(5);
        [-2.4, -0.8, 0.8, 2.4].forEach((ox, i) => {
          const b = B(130 + i);
          b.cyl(0.11, 0.14, 2.6, 6, [0, 1.3, 0], ['#3a2a20', '#2e2018', '#46332a'], { amt: 0.7, jit: 0.02, rot: [r.range(-0.03, 0.03), 0, r.range(-0.03, 0.03)] });
          b.cyl(0.15, 0.15, 0.08, 6, [0, 2.62, 0], '#241812', { amt: 0.4 });
          b.ico(0.5, 1, [0, 0.02, 0], ['#7a5a40', '#6a4a34'], { scale: [1, 0.3, 1], jit: 0.05, amt: 0.7 });
          const m = b.mesh(); m.position.set(FX + ox, 0, r.range(-0.1, 0.1)); poles.add(m);
        });
      }
      // capim ao vento
      const wind = { uTime: { value: 0 }, uWind: { value: 1 } };
      const grassMat = new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 0.95, side: THREE.DoubleSide });
      grassMat.onBeforeCompile = (sh) => {
        Object.assign(sh.uniforms, wind);
        sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nuniform float uTime, uWind;').replace('#include <begin_vertex>', `#include <begin_vertex>
          #ifdef USE_INSTANCING
          vec2 ip = vec2(instanceMatrix[3].x, instanceMatrix[3].z);
          float hh = clamp(position.y / 0.4, 0.0, 1.6); float sw = sin(uTime * 2.1 + ip.x * 0.55 + ip.y * 0.35) + 0.6 * sin(uTime * 3.7 + ip.x * 1.3 - ip.y * 0.8);
          transformed.x += (sw * 0.11 * uWind) * hh * hh; transformed.z += cos(uTime * 1.6 + ip.y * 0.5) * 0.05 * uWind * hh * hh;
          #endif`);
      };
      grassMat.customProgramCacheKey = () => 'grassSwayB03v7';
      { const blade = (ox, oz, rz, h) => { const g = new THREE.ConeGeometry(0.022, h, 3, 1).translate(0, h / 2, 0); g.rotateZ(rz); g.translate(ox, 0, oz); return LP.facet(g, (c, n, i) => LP.tone('#a9b862', c.y * 9 + i + ox * 50, 1.2).multiplyScalar(0.65 + c.y * 1.1)); };
        const gg = LP.merge([blade(0, 0, 0.05, 0.34), blade(0.05, 0.03, -0.2, 0.26), blade(-0.04, 0.04, 0.25, 0.3)]);
        const cnt = 6500, gi = new THREE.InstancedMesh(gg, grassMat, cnt), r = K.rng(77); let n = 0;
        for (let i = 0; i < cnt * 3 && n < cnt; i++) {
          const ox = r.range(-16, 20), z = r.range(-12, 22), x = FX + ox;
          if (Math.abs(z) < 1.5 && Math.abs(ox) < 4) continue;
          if (x > NP[0] - 5 && x < NP[0] + 5 && z > NP[1] - 3.8 && z < NP[1] + 3.8) continue;
          K.place(gi, n, [x, 0, z], [r.range(-0.12, 0.12), r.range(0, 6.28), r.range(-0.12, 0.12)], [r.range(0.8, 1.4), r.range(0.7, 1.5), r.range(0.8, 1.4)]);
          gi.setColorAt(n, new THREE.Color().setScalar(0.8 + r() * 0.4)); n++;
        }
        gi.count = n; gi.frustumCulled = false; gi.receiveShadow = true; scene.add(gi);
      }
      // cidade colonial ao longe de F
      { const b = B(160), r = K.rng(23);
        for (let i = 0; i < 24; i++) { const x = FX - 68 + i * 6 + r() * 3, z = -76 - r() * 10, w = 4 + r() * 3, h = 3.2 + r() * 3.4; b.box(w, h, 4.5, [x, h / 2, z], [PAL.facadeA, PAL.facadeB, PAL.facadeD, PAL.whitewash], { amt: 0.5 }); b.cone(w * 0.72, 1.4, 4, [x, h + 0.7, z], PAL.roof, { rot: [0, Math.PI / 4, 0], scale: [1, 1, 0.7] }); }
        b.ico(34, 1, [FX - 60, -2, -118], [PAL.forest, PAL.meadow], { scale: [1.6, 0.5, 0.8], jit: 3, amt: 0.6 }); b.ico(28, 1, [FX + 70, -2, -122], [PAL.forest, PAL.pine], { scale: [1.5, 0.45, 0.8], jit: 3, amt: 0.6 });
        scene.add(b.mesh());
        for (let i = 0; i < 8; i++) { const m = new THREE.Mesh(LP.treeGeo(40 + i, PAL.forest, 1.3), MAT); m.position.set(FX - 38 + i * 12 + r() * 5, 0, -58 - r() * 8); m.castShadow = true; scene.add(m); }
      }
      // corvo cruzando o Campo da Pólvora
      const crow = new THREE.Group(), wingL = new THREE.Group(), wingR = new THREE.Group();
      { const b = B(170); b.ico(0.15, 1, [0, 0, 0], '#1a1a22', { scale: [1.7, 0.9, 0.9], amt: 0.3 }); b.ico(0.085, 1, [0.26, 0.05, 0], '#1a1a22', { amt: 0.3 }); b.cone(0.035, 0.16, 4, [0.4, 0.04, 0], '#3a3a44', { rot: [0, 0, -Math.PI / 2], amt: 0.2 }); b.box(0.3, 0.02, 0.2, [-0.3, 0, 0], '#1a1a22', { amt: 0.3 });
        crow.add(b.mesh());
        for (const [w, s] of [[wingL, 1], [wingR, -1]]) { const wb = B(171 + s); wb.box(0.28, 0.02, 0.62, [0, 0, s * 0.31], '#15151c', { amt: 0.3 }); wb.box(0.2, 0.02, 0.42, [-0.15, 0, s * 0.8], '#101016', { amt: 0.3 }); w.add(wb.mesh()); w.position.set(0, 0.06, 0); crow.add(w); }
        crow.scale.setScalar(1.7); scene.add(crow);
      }
      // pontos de luz/memória no solo em E ("Malês... Búzios")
      const memPts = [];
      { const r = K.rng(1835);
        for (let i = 0; i < 18; i++) {
          const m = new THREE.Mesh(new THREE.OctahedronGeometry(0.16, 0), LP.glowMat('#f0b254', 4.5));
          m.position.set(FX - 5 + r() * 14, 0.22 + r() * 0.4, -12 + r() * 16);
          m.scale.setScalar(0.001); scene.add(m);
          memPts.push({ m, t0: i < 9 ? T_MALES + i * 0.14 : T_BUZIOS + (i - 9) * 0.14, ph: i });
        }
      }

      // ================================================= T: CARROÇA COM 4 VOLUMES SOB PANO CINZA (x = 1200)
      scene.add(LP.ground({
        x0: TX - 60, x1: TX + 60, z0: -60, z1: 30, n: 72, m: 54,
        h: (x, z) => N.fbm(x * 0.05, z * 0.05) * 0.2 * K.smooth(4, 12, Math.abs(z)),
        col: (x, z) => (Math.abs(z) < 2.4 ? (K.hash(x, z) < 0.5 ? '#bda27c' : '#b09670') : (z > 3 ? (K.hash(x * 2, z) < 0.5 ? PAL.meadow : PAL.grass) : (Math.abs(z + 14) < 8 ? '#6e5038' : (K.hash(x * 2, z) < 0.5 ? PAL.grass : PAL.meadow)))), seed: 191,
      }));
      { const b = B(200), r = K.rng(31);
        for (let i = 0; i < 24; i++) { const x = TX - 22 + (i % 8) * 5.4 + r() * 1.4, z = -9 - Math.floor(i / 8) * 4.4 - r() * 1.2; b.ico(0.9 + r() * 0.5, 1, [x, 0.05, z], ['#5b3f2c', '#6b4a34', '#4a3122'], { scale: [1.5, 0.35, 0.8], jit: 0.07, amt: 0.8 }); }
        b.ico(34, 1, [TX - 40, -4, -80], [PAL.forest, PAL.meadow], { scale: [1.6, 0.5, 0.8], jit: 3, amt: 0.6 });
        scene.add(b.mesh());
        for (let i = 0; i < 9; i++) { const m = new THREE.Mesh(LP.treeGeo(60 + i, PAL.forest, 1.3), MAT); m.position.set(TX - 38 + i * 9 + r() * 4, 0, 9 + r() * 6); m.castShadow = true; scene.add(m); }
      }
      const cart = new THREE.Group(), wheels = [], legs = [];
      { const b = B(210);
        b.box(2.7, 0.14, 1.35, [0, 0.82, 0], PAL.woodLight, { amt: 0.5 });
        for (const z of [-0.66, 0.66]) b.box(2.7, 0.3, 0.07, [0, 1.0, z], PAL.wood, { amt: 0.5 });
        b.box(0.07, 0.3, 1.35, [-1.32, 1.0, 0], PAL.wood, { amt: 0.5 });
        b.cyl(0.05, 0.05, 1.9, 6, [0, 0.55, 0], PAL.iron, { amt: 0.2, rot: [Math.PI / 2, 0, 0] });
        for (const z of [-0.42, 0.42]) b.box(2.7, 0.07, 0.07, [2.35, 0.95, z], PAL.wood, { amt: 0.4 });
        cart.add(b.mesh());
        const cb = B(211);
        for (let i = 0; i < 4; i++) cb.box(0.5, 0.34, 1.22, [-0.95 + i * 0.64, 1.2, 0], ['#a4a4ac', '#9a9aa4', '#adadb4'], { amt: 0.7, jit: 0.035, seg: 2, rot: [0, K.hash(i, 9) * 0.1 - 0.05, 0] });
        cb.box(2.6, 0.1, 1.3, [0, 1.07, 0], '#8a8a94', { amt: 0.4 });
        cart.add(cb.mesh());
        for (const x of [-0.9, 0.9]) for (const z of [-0.78, 0.78]) {
          const w = new THREE.Group(), wb = B(220 + x * 3 + z);
          wb.cyl(0.52, 0.52, 0.09, 10, [0, 0, 0], PAL.wood, { amt: 0.5, rot: [Math.PI / 2, 0, 0] });
          wb.cyl(0.4, 0.4, 0.1, 10, [0, 0, 0], '#2a1c14', { amt: 0.2, rot: [Math.PI / 2, 0, 0] });
          wb.cyl(0.12, 0.12, 0.16, 6, [0, 0, 0], PAL.iron, { amt: 0.2, rot: [Math.PI / 2, 0, 0] });
          for (let k = 0; k < 4; k++) wb.box(0.95, 0.07, 0.1, [0, 0, 0], PAL.woodLight, { amt: 0.4, rot: [0, 0, k * Math.PI / 4] });
          w.add(wb.mesh()); w.position.set(x, 0.52, z); cart.add(w); wheels.push(w);
        }
        const don = new THREE.Group(), db = B(230);
        db.ico(0.5, 1, [0, 1.02, 0], ['#8f8579', '#857b6f'], { scale: [1.35, 0.72, 0.62], jit: 0.02, amt: 0.4 });
        db.cyl(0.13, 0.18, 0.62, 6, [0.62, 1.32, 0], '#8f8579', { amt: 0.4, rot: [0, 0, -0.7] });
        db.box(0.42, 0.22, 0.2, [0.95, 1.52, 0], '#8f8579', { amt: 0.4, rot: [0, 0, -0.35] });
        db.cone(0.06, 0.3, 4, [0.78, 1.78, 0.1], '#7a7064', { amt: 0.3 }); db.cone(0.06, 0.3, 4, [0.78, 1.78, -0.1], '#7a7064', { amt: 0.3 });
        db.box(0.5, 0.05, 0.6, [0.05, 1.35, 0], PAL.redCloth, { amt: 0.4 });
        don.add(db.mesh());
        for (const [lx, lz] of [[0.42, 0.18], [0.42, -0.18], [-0.42, 0.18], [-0.42, -0.18]]) {
          const lg = new THREE.Group(), lb = B(240 + lx * 5 + lz * 9); lb.cyl(0.05, 0.04, 0.78, 5, [0, -0.39, 0], '#7a7064', { amt: 0.3 });
          lg.add(lb.mesh()); lg.position.set(lx, 0.82, lz); don.add(lg); legs.push({ g: lg, ph: (lx > 0) === (lz > 0) ? 0 : Math.PI });
        }
        don.position.set(3.7, 0, 0); cart.add(don); cart.userData.don = don;
      }
      castAll(cart); scene.add(cart);
      const driver = LP.figure({ seed: 250, shirt: PAL.cotton, pants: PAL.brown, skin: PAL.skinB, hat: 'brim', hatC: '#6a5a40' }); castAll(driver.g); scene.add(driver.g);
      const tdust = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 0), new THREE.MeshBasicMaterial({ color: '#d9c39a', transparent: true, opacity: 0.4, depthWrite: false }), 36); tdust.frustumCulled = false; scene.add(tdust);

      // ================================================= K / K2: LIVRO DO BANGUÊ + COLUNA 645/639 (x = 1500)
      scene.add(LP.ground({ x0: KX - 14, x1: KX + 14, z0: -8, z1: 10, n: 24, m: 16, h: () => 0, col: (x, z) => ((Math.floor(x * 1.2) + Math.floor(z * 1.2)) & 1 ? '#7a4a30' : '#8a5a3a'), seed: 301 }));
      { const b = B(300);
        b.box(16, 5.6, 0.4, [KX, 2.8, -3.3], '#3a2a20', { amt: 0.3, seg: 3 });
        b.box(16, 0.2, 0.7, [KX, 0.1, -3.2], '#241812', { amt: 0.3 });
        b.box(6.6, 0.1, 1.2, [KX + 0.4, 0.78, -1.3], PAL.wood, { amt: 0.4 });
        for (const x of [-3, 3.8]) for (const z of [-1.8, -0.8]) b.box(0.12, 0.75, 0.12, [KX + x, 0.38, z], PAL.wood, { amt: 0.3 });
        for (let i = 0; i < 7; i++) b.box(0.28 + K.hash(i, 1) * 0.1, 0.32 + K.hash(i, 2) * 0.1, 0.5, [KX - 2.4 + i * 0.32, 0.99, -1.35], ['#4a2618', '#5a3a22', '#2e3a4a', '#6a4a2a'][i % 4], { amt: 0.4 });
        b.cyl(0.07, 0.09, 0.14, 7, [KX + 2.9, 0.89, -1.2], '#2a2a2a', { amt: 0.2 });
        scene.add(b.mesh());
      }
      const lampL = new THREE.PointLight('#ffb060', 3.2, 0, 2); lampL.position.set(KX + 2.9, 1.15, -1.0); scene.add(lampL);
      { const fl = new THREE.Mesh(new THREE.IcosahedronGeometry(0.05, 0), LP.glowMat('#ffb050', 6)); fl.position.set(KX + 2.9, 1.07, -1.2); scene.add(fl); }
      // Recorte preciso de cena-22-56-livro-bangue-p71v-72.jpg SEM mostrar o ano no cabeçalho nem bordas pretas
      const livroTex = K.canvasTex(1440, 1200, (c, w, h) => {
        c.fillStyle = '#6a5038'; c.fillRect(0, 0, w, h);
        const im = window.__livro;
        if (im && im.width) {
          const sx = im.width * 0.10, sy = im.height * 0.14, sw = im.width * 0.80, sh = im.height * 0.81;
          c.filter = 'contrast(1.16) brightness(0.94) sepia(0.18)';
          c.drawImage(im, sx, sy, sw, sh, 0, 0, w, h);
          c.filter = 'none';
        }
        const g = c.createRadialGradient(w / 2, h / 2, h * 0.3, w / 2, h / 2, w * 0.7); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(60,34,16,0.52)'); c.fillStyle = g; c.fillRect(0, 0, w, h);
      });
      const linho = K.canvasTex(256, 400, (c, w, h) => { c.fillStyle = '#5a4634'; c.fillRect(0, 0, w, h); for (let i = 0; i < 850; i++) { c.fillStyle = `rgba(30,20,12,${0.15 + K.hash(i, 1) * 0.18})`; c.fillRect(K.hash(i, 2) * w, K.hash(i, 3) * h, 1 + K.hash(i, 4) * 3, 1); } });
      const FY = 2.32, FZ = -3.05;
      function frame(x, w, h, tex, seed) {
        const g = new THREE.Group(), b = B(seed), bd = 0.15, dp = 0.11;
        b.box(w, bd, dp, [0, h / 2 - bd / 2, 0], PAL.wood, { amt: 0.45 }); b.box(w, bd, dp, [0, -h / 2 + bd / 2, 0], PAL.wood, { amt: 0.45 });
        b.box(bd, h, dp, [-w / 2 + bd / 2, 0, 0], PAL.wood, { amt: 0.45 }); b.box(bd, h, dp, [w / 2 - bd / 2, 0, 0], PAL.wood, { amt: 0.45 });
        b.box(w, h, dp * 0.4, [0, 0, -dp * 0.35], PAL.woodLight, { amt: 0.35 });
        g.add(b.mesh());
        const pic = new THREE.Mesh(new THREE.PlaneGeometry(w - 2 * bd, h - 2 * bd), new THREE.MeshStandardMaterial({ map: tex, color: '#e6dac6', roughness: 0.86 }));
        pic.position.z = 0.012; pic.receiveShadow = true; g.add(pic);
        g.position.set(x, FY, FZ); castAll(g); scene.add(g); return { g, w: w - 2 * bd, h: h - 2 * bd };
      }
      const FM = frame(KX, 3.25, 2.75, livroTex, 311);
      frame(KX - 2.9, 1.7, 2.75, linho, 312);
      frame(KX + 2.9, 1.7, 2.75, linho, 313);
      // linhas manuscritas acendendo de alto a baixo + coluna 645 / 639 (99,07% preenchida em âmbar quente!)
      const TSW = 0.28 * FM.w, TSH = FM.h * 0.96, TXW = 360, TXH = Math.round(360 * TSH / TSW), LINES = 10, PER = 10;
      const drawTally = (c, w, h, prog, hi639) => {
        c.clearRect(0, 0, w, h);
        c.fillStyle = 'rgba(206,184,142,0.96)'; c.fillRect(0, 0, w, h);
        // barra de preenchimento quente 639/645 = 99.07% deixando só uma fresta mínima no topo
        if (hi639 > 0.005) {
          const fillH = h * 0.975 * hi639;
          c.fillStyle = `rgba(224,132,38,${0.46 * hi639})`;
          c.fillRect(8, h - fillH - 6, w - 16, fillH);
        }
        c.strokeStyle = 'rgba(110,80,50,0.35)'; c.lineWidth = 3; const pitch = h / (LINES + 0.6);
        for (let i = 0; i <= LINES; i++) { c.beginPath(); c.moveTo(10, pitch * (i + 0.5)); c.lineTo(w - 10, pitch * (i + 0.5)); c.stroke(); }
        c.lineCap = 'round';
        const total = LINES * PER, n = prog * total;
        for (let m = 0; m < Math.min(total, Math.ceil(n)); m++) {
          const li = Math.floor(m / PER), k = m % PER, grp = Math.floor(k / 5), j = k % 5, part = K.clamp(n - m);
          const gx = 24 + grp * 164, y1 = pitch * (li + 0.5) - 6, y0 = y1 - pitch * 0.7;
          const isTopSliver = (li === 0 && k < 2);
          c.strokeStyle = hi639 > 0.2 && !isTopSliver ? '#6e2308' : '#2a1a10';
          c.lineWidth = 9;
          c.globalAlpha = part < 1 ? part : 1; c.beginPath();
          if (j < 4) { const x = gx + j * 28; c.moveTo(x, y0); c.lineTo(x, y0 + (y1 - y0) * (part < 1 ? part : 1)); }
          else { c.moveTo(gx - 8, y1 - 8); c.lineTo(gx + 3 * 28 + 8, y0 + 8); }
          c.stroke(); c.globalAlpha = 1;
        }
      };
      const tallyTex = K.canvasTex(TXW, TXH, (c, w, h) => drawTally(c, w, h, 0, 0)), tallyKey = { v: '' };
      const tally = new THREE.Mesh(new THREE.PlaneGeometry(TSW, TSH), new THREE.MeshStandardMaterial({ map: tallyTex, emissiveMap: tallyTex, emissive: '#ffcf86', emissiveIntensity: 0.14, color: '#e2d7c2', roughness: 0.9 }));
      tally.position.set(KX + FM.w / 2 - TSW / 2 - 0.03, FY, FZ + 0.03); tally.receiveShadow = true; scene.add(tally);
      // feixe sutil varrendo as linhas manuscritas do livro de cima para baixo
      const scanBar = new THREE.Mesh(new THREE.PlaneGeometry(FM.w * 0.68, 0.12), new THREE.MeshBasicMaterial({ color: '#ffbd59', transparent: true, opacity: 0.22, depthWrite: false }));
      scanBar.position.set(KX - FM.w * 0.14, FY + FM.h * 0.42, FZ + 0.025); scanBar.visible = false; scene.add(scanBar);
      const spotK = K.spot(S, { pos: [KX + 3.4, 5.2, 3.4], target: [KX, FY, FZ], color: '#ffc890', power: 165, angle: 0.48, penumbra: 0.8, soft: 0.5, mapSize: 1024, far: 25 });
      const kFill = new THREE.PointLight('#ffd8b0', 1.1, 0, 2); kFill.position.set(KX - 1, 2.4, 2.2); scene.add(kFill);

      // ---------------- câmera e loop
      const P = {}; for (const z of ['N', 'M', 'D', 'P', 'G', 'F', 'T', 'FN', 'K', 'E', 'K2']) { P[z] = K.mpath(CAM[z]); P[z + 'A'] = K.mpath(CAM[z + 'A']); }
      const _d = new THREE.Vector3(), _fog = new THREE.Color(), M4 = new THREE.Matrix4(), _p = new THREE.Vector3(), _q = new THREE.Quaternion(), _s = new THREE.Vector3();
      const S2 = { fogHex: '#121830', dip: 0 };

      window.__B03 = { gallows, poles, patch, crow, wind, cart, driver, tdust, soldiers, sun, skyL, sky, B, LP, PAL, castAll, skins, LTc };
      return {
        update(t) {
          const z = zoneOf(t), p = P[z](t), a = P[z + 'A'](t);
          K.look(camera, p, a, FOV[z]); K.focus(camera, a, APER[z]);
          sky.position.copy(camera.position);

          const l = LTc[z], dip = dipAt(t), c0 = CENTER[z];
          let pow = l.pow;
          if (z === 'D') pow *= 0.3 + 0.7 * K.smooth(J[1], J[2] - 0.5, t);
          _d.set(0.85, l.elev, z === 'E' ? -0.5 : (z === 'F' || z === 'T' ? 0.3 : -0.15)).normalize();
          if (z === 'P') _d.set(0.9, 0.35, 0.3).normalize();
          sun.target.position.set(c0[0], c0[1], c0[2]); sun.position.set(c0[0] + _d.x * 70, c0[1] + _d.y * 70, c0[2] + _d.z * 70);
          sun.color.copy(l.sun); sun.intensity = pow; sun.visible = pow > 0;
          skyL.target.position.set(c0[0], c0[1], c0[2]); skyL.intensity = l.sky; skyL.visible = l.sky > 0;
          scene.environmentIntensity = l.env;
          const u = sky.material.uniforms; u.top.value.copy(l.top); u.mid.value.copy(l.mid); u.low.value.copy(l.low); u.gd.value.copy(_d); u.gc.value.copy(l.sun); u.gk.value = l.glow;
          _fog.copy(l.fog); scene.fog.color.copy(_fog);
          const fr = FOGR[z]; scene.fog.near = fr[0] * (1 - 0.88 * dip); scene.fog.far = fr[1] * (1 - 0.78 * dip);
          S2.fogHex = '#' + _fog.getHexString(); S2.dip = dip;

          // N / D / G: noite, tochas, corredores, soldados
          const night = z === 'N' ? 1 : z === 'D' ? 1 - K.smooth(J[1] + 0.2, J[2] - 0.4, t) : 0;
          litM.visible = night > 0.02; litM.material.emissiveIntensity = 2.2 * night;
          for (const lp of lamps) {
            const fk = 0.85 + 0.15 * Math.sin(t * 11 + lp.ph) * Math.sin(t * 7.3 + lp.ph * 2);
            lp.pl.intensity = 6 * fk * night; lp.fl.visible = night > 0.02; lp.fl.scale.setScalar(fk);
          }
          PTS.forEach((q, i) => {
            const on = K.clamp(K.spring(t - q.t0, 2.8, 0.5)), off = K.smooth(q.t1, q.t1 + 0.45, t);
            const fk = 0.9 + 0.1 * Math.sin(t * 9 + i);
            const s = (z === 'N' || z === 'D') ? Math.max(0.001, on * (1 - off) * fk) : 0.001;
            ptM[i].scale.setScalar(s); ptM[i].visible = s > 0.01;
          });
          for (const pl of ptL) {
            const q = PTS[pl.i];
            pl.l.intensity = (z === 'N' || z === 'D') ? 210 * K.clamp(K.spring(t - q.t0, 2.8, 0.5)) * (1 - K.smooth(q.t1, q.t1 + 0.45, t)) : 0;
          }
          runners.forEach((rn, i) => {
            const k = (t - 6.4 - i * 0.25) / 2.4, vis = z === 'N' && k > 0 && k < 1;
            rn.f.g.visible = vis; if (!vis) return;
            rn.f.g.position.set(-7.5 + k * 16, Math.abs(Math.sin((t + rn.ph) * 9.5)) * 0.08, -10.8 + (i % 3) * 0.95);
            rn.f.armL.rotation.x = Math.sin((t + rn.ph) * 9.5) * 0.75; rn.f.armR.rotation.x = -1.15 + Math.sin((t + rn.ph) * 5) * 0.12;
          });
          soldiers.forEach((f, i) => {
            const k = K.clamp((t - 18.8 - i * 0.12) / 2.2);
            f.g.visible = z === 'D';
            f.g.position.set(-2 + i * 1.0, k > 0 && k < 1 ? Math.abs(Math.sin(t * 7 + i)) * 0.04 : 0, K.lerp(-44, -34.5, k));
          });

          // M: amuleto dobrado abrindo sob luz de vela
          candle.visible = z === 'M'; flame.visible = z === 'M';
          if (z === 'M') {
            const fk = 1 + 0.12 * Math.sin(t * 13) * Math.sin(t * 5.7) + 0.06 * Math.sin(t * 29);
            candle.intensity = 1.45 * fk; flame.scale.set(1, fk, 1); flame.rotation.z = 0.08 * Math.sin(t * 6.1);
            const open = K.ease.out(K.seg(t, T_AMUL - 0.15, T_AMUL + 1.25));
            amL.rotation.y = K.lerp(-1.15, -0.10, open);
            amR.rotation.y = K.lerp(1.15, 0.10, open);
          }

          // P: devassa (folhas empilhando + 16 -> 4 marcas)
          spotP.visible = z === 'P';
          if (z === 'P') {
            for (const s of sheets) {
              if (s.t0 < 0) continue;
              const k = K.clamp((t - s.t0) / 0.24), e = 1 - (1 - k) * (1 - k);
              s.m.visible = t > s.t0; s.m.position.y = s.y + (1 - e) * 0.42; s.m.rotation.y = s.ry + (1 - e) * 0.5;
            }
            const n16 = Math.round(16 * K.seg(t, T_16 - 0.1, T_16 + 1.4));
            const n4 = t >= T_4CAP ? 1 : 0;
            const dk = `${n16}:${n4}`;
            if (dk !== devKey.v) { devKey.v = dk; devTex.redraw((c, w, h) => drawDevassa(c, w, h, n16, n4)); }
          }

          // F / FN / E: Campo da Pólvora, forca vazia, 4 postes, corvo, pontos de memória
          const wAmp = t < T_SIL ? 1.0 : (z === 'E' ? 0.45 : 1 - 0.88 * K.smooth(T_SIL, T_SIL + 0.65, t));
          wind.uTime.value = t; wind.uWind.value = wAmp;
          poles.visible = z === 'F' || z === 'FN' || z === 'E';
          gallows.visible = z === 'F' || z === 'E';
          patch.visible = z === 'F' || z === 'FN';
          { const k = (t - T_CORVO) / 2.2;
            crow.visible = z === 'F' && k > 0 && k < 1;
            if (crow.visible) {
              crow.position.set(FX + K.lerp(5, -14, k), 2.5 + 0.35 * Math.sin(k * 5) + 0.4 * k, K.lerp(5.0, -3.0, k));
              crow.rotation.set(0, Math.PI + 0.08 * Math.sin(k * 9), 0.06 * Math.sin(t * 8));
              const f = Math.sin(t * 15); wingL.rotation.x = 0.8 * f; wingR.rotation.x = -0.8 * f;
            }
          }
          for (const mp of memPts) {
            const on = z === 'E' && t >= mp.t0;
            mp.m.visible = on;
            if (on) {
              const s = K.spring(t - mp.t0, 2.4, 0.55) * (0.85 + 0.15 * Math.sin(t * 4 + mp.ph));
              mp.m.scale.setScalar(Math.max(0.001, s));
              mp.m.position.y = 0.25 + Math.sin(t * 2.2 + mp.ph) * 0.08;
            }
          }

          // T: carroça
          { const x = cartX(t), going = z === 'T';
            cart.visible = going; driver.g.visible = going; tdust.visible = going;
            if (going) {
              cart.position.set(x, Math.abs(Math.sin((t - J[5]) * 2.8)) * 0.012, 0);
              for (const w of wheels) w.rotation.z = -(x - cartX(J[5])) / 0.52;
              const sw = (t - J[5]) * 5.6;
              legs.forEach((lg) => { lg.g.rotation.z = Math.sin(sw + lg.ph) * 0.45; });
              cart.userData.don.position.y = Math.abs(Math.sin(sw)) * 0.03;
              driver.g.position.set(x + 4.9, Math.abs(Math.sin(sw)) * 0.05, 0.9); driver.g.rotation.y = Math.PI / 2;
              driver.armL.rotation.x = Math.sin(sw) * 0.5; driver.armR.rotation.x = -0.9;
              for (let i = 0; i < 36; i++) {
                const ph = (((t - J[5]) * 0.9 + K.hash(i, 1)) % 1 + 1) % 1;
                _p.set(x - 0.9 - ph * 1.8 + K.hash(i, 2) * 0.4, 0.1 + ph * 0.65, 0.9 + (K.hash(i, 3) - 0.5) * 1.2 * (i % 2 ? 1 : -1));
                _q.identity(); _s.setScalar(0.06 * (1 - ph) * (0.5 + K.hash(i, 4)) * 2);
                M4.compose(_p, _q, _s); tdust.setMatrixAt(i, M4);
              }
              tdust.instanceMatrix.needsUpdate = true;
            }
          }

          // K / K2: Livro do Banguê + coluna de marcas 645 / 639
          const inK = z === 'K' || z === 'K2';
          lampL.visible = inK; kFill.visible = inK; spotK.visible = inK;
          if (inK) {
            const prog = z === 'K2' ? 1 : K.clamp((t - T_COUNT0) / (T_COUNT1 - T_COUNT0));
            const hi639 = z === 'K2' ? 1 : K.smooth(N639, N639 + 0.9, t);
            const tk = `${Math.floor(prog * 180)}:${Math.floor(hi639 * 30)}`;
            if (tk !== tallyKey.v) { tallyKey.v = tk; tallyTex.redraw((c, w, h) => drawTally(c, w, h, prog, hi639)); }
            const fk = 1 + 0.1 * Math.sin(t * 11) * Math.sin(t * 4.3) + 0.05 * Math.sin(t * 27);
            lampL.intensity = 3.2 * fk;
            scanBar.visible = z === 'K' && prog > 0.01 && prog < 0.99;
            scanBar.position.y = FY + FM.h * (0.44 - 0.88 * prog);
          } else {
            scanBar.visible = false;
          }
        },

        overlay(ctx, t, W, H) {
          if (S2.dip > 0.002) { ctx.globalAlpha = 0.94 * S2.dip; ctx.fillStyle = S2.fogHex; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }

          // Tags discretas
          for (const [t0, t1, txt] of TAGS) {
            if (t < t0 || t > t1) continue;
            const a = K.smooth(t0, t0 + 0.35, t) * (1 - K.smooth(t1 - 0.35, t1, t)), fs = Math.round(H * 0.036);
            ctx.save(); ctx.globalAlpha = a; ctx.font = `400 ${fs}px "Anton"`; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
            ctx.shadowColor = 'rgba(0,0,0,0.75)'; ctx.shadowBlur = 14;
            ctx.fillStyle = '#e9b06a'; ctx.fillRect(W * 0.055, H * 0.88 - fs * 0.95, 7, fs * 1.1);
            ctx.fillStyle = '#fff4dc'; ctx.fillText(txt, W * 0.055 + 22, H * 0.88);
            ctx.restore();
          }

          // P (22.93–26.85): 16 condenados / 4 pena capital
          if (t >= T_16 && t < J[3]) {
            const a16 = K.smooth(T_16, T_16 + 0.25, t) * (1 - K.smooth(J[3] - 0.3, J[3], t));
            const a4 = K.smooth(T_4CAP, T_4CAP + 0.25, t) * (1 - K.smooth(J[3] - 0.3, J[3], t));
            ctx.save(); ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.shadowColor = 'rgba(0,0,0,0.92)'; ctx.shadowBlur = 22; ctx.shadowOffsetY = 3;
            ctx.globalAlpha = a16 * (a4 > 0.1 ? 0.65 : 1);
            ctx.font = `400 ${Math.round(H * 0.105)}px "Anton"`; ctx.fillStyle = '#ffe5b0'; ctx.fillText('16', W * 0.05, H * 0.34);
            ctx.font = `600 ${Math.round(H * 0.023)}px "Inter"`; ctx.fillStyle = '#fff2d8'; ctx.fillText('CONDENADOS À MORTE', W * 0.05, H * 0.425);
            if (a4 > 0.01) {
              ctx.globalAlpha = a4;
              ctx.font = `400 ${Math.round(H * 0.12)}px "Anton"`; ctx.fillStyle = '#ff6b44'; ctx.fillText('4', W * 0.05, H * 0.59);
              ctx.font = `600 ${Math.round(H * 0.023)}px "Inter"`; ctx.fillStyle = '#ffe1b6'; ctx.fillText('PENA CAPITAL', W * 0.05, H * 0.68);
            }
            ctx.restore();
          }

          // C11: Os 4 nomes em tipografia limpa (36.91–42.35 e novamente no respiro FN 45.89–47.89!)
          const inNames = (t >= NAMES[0][0] && t < J[5]) || (t >= J[6] && t < J[7]);
          if (inNames) {
            const inRespiro = t >= J[6];
            const fade = inRespiro
              ? K.smooth(J[6], J[6] + 0.3, t) * (1 - K.smooth(J[7] - 0.35, J[7], t))
              : (1 - K.smooth(J[5] - 0.35, J[5], t));
            const fs = Math.round(H * 0.054), subFs = Math.round(H * 0.020), gap = fs * 1.92;
            const y0 = H * 0.23;
            ctx.save();
            const vg = ctx.createRadialGradient(W * 0.5, H * 0.5, H * 0.08, W * 0.5, H * 0.5, W * 0.52);
            vg.addColorStop(0, `rgba(14,10,8,${0.48 * fade})`); vg.addColorStop(1, 'rgba(14,10,8,0)');
            ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);
            ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
            NAMES.forEach(([t0, nome, cond], i) => {
              if (!inRespiro && t < t0) return;
              const k = inRespiro ? 1 : K.clamp((t - t0) / 0.32), e = 1 - (1 - k) * (1 - k);
              ctx.globalAlpha = e * fade;
              ctx.shadowColor = 'rgba(0,0,0,0.95)'; ctx.shadowBlur = 24; ctx.shadowOffsetY = 4;
              ctx.font = `600 ${fs}px "Playfair"`; ctx.fillStyle = '#fff6e0';
              ctx.fillText(nome, W * 0.5, y0 + i * gap + (1 - e) * 22);
              ctx.font = `600 ${subFs}px "Inter"`; ctx.fillStyle = '#f0be7a';
              ctx.fillText(cond, W * 0.5, y0 + i * gap + fs * 0.72 + (1 - e) * 22);
            });
            ctx.restore();
          }

          // C12: 645 e 639 em tipografia grande e limpa sobre a moldura do Livro do Banguê (K e K2)
          const showNums = (t >= N645 && t < J[8]) || (t >= J[9]);
          if (showNums) {
            const inK2 = t >= J[9];
            const out = inK2
              ? K.smooth(J[9], J[9] + 0.3, t) * (1 - K.smooth(DUR - 0.35, DUR, t))
              : (1 - K.smooth(J[8] - 0.35, J[8], t));
            const items = [
              [N645, '645', 'REGISTROS DE ENTERRO', 0.34, '#fff4dc'],
              [N639, '639', 'PESSOAS ESCRAVIZADAS', 0.66, '#f0b24a'],
            ];
            items.forEach(([t0, num, cap, yy, col]) => {
              if (!inK2 && t < t0) return;
              const k = inK2 ? 1 : Math.max(0.001, K.spring(t - t0, 3.2, 0.45));
              const fs = Math.round(H * 0.21);
              ctx.save();
              ctx.translate(W * 0.22, H * yy);
              ctx.scale(0.65 + 0.35 * k, 0.65 + 0.35 * k);
              ctx.globalAlpha = (inK2 ? 0.92 : Math.min(1, (t - t0) / 0.18)) * out;
              ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
              ctx.shadowColor = 'rgba(0,0,0,0.85)'; ctx.shadowBlur = 28; ctx.shadowOffsetY = 5;
              ctx.font = `400 ${fs}px "Anton"`; ctx.fillStyle = col; ctx.fillText(num, 0, 0);
              ctx.font = `600 ${Math.round(H * 0.028)}px "Inter"`; ctx.fillStyle = '#efe5d2'; ctx.fillText(cap, 0, fs * 0.56);
              ctx.restore();
            });
          }

          // Legenda discreta do documento de arquivo (sem ano na tela!)
          if ((t >= J[7] + 0.4 && t < J[8] - 0.3) || t >= J[9] + 0.2) {
            const a = t >= J[9]
              ? K.smooth(J[9] + 0.2, J[9] + 0.5, t) * (1 - K.smooth(DUR - 0.35, DUR, t))
              : K.smooth(J[7] + 0.4, J[7] + 0.75, t) * (1 - K.smooth(J[8] - 0.6, J[8] - 0.25, t));
            const fs = Math.round(H * 0.024);
            ctx.save(); ctx.globalAlpha = a; ctx.font = `600 ${fs}px "Inter"`; ctx.textAlign = 'right'; ctx.textBaseline = 'alphabetic';
            ctx.shadowColor = 'rgba(0,0,0,0.85)'; ctx.shadowBlur = 10;
            ctx.fillStyle = '#fff2d8'; ctx.fillText('LIVRO DO BANGUÊ · SANTA CASA DA BAHIA', W * 0.945, H * 0.92);
            ctx.restore();
          }
        },
      };
    },

    sound(k) {
      const EV = []; window.__events = EV;
      const ev = (t, kind, note, o = {}) => EV.push(Object.assign({ t: +t.toFixed(2), kind, reason: `scene:B03@${t.toFixed(2)}`, note }, o));
      window.__leito = 'quiet colonial night and open dirt field wind in Bahia';
      window.__leitoEnv = [
        [0, 0.70, 0], [4.0, 0.90, 0], [13.5, 0.90, 0], [13.8, 0.48, 1], [18.3, 0.48, 1],
        [18.6, 0.85, 0], [22.2, 0.80, 0], [22.5, 0.50, 1], [26.7, 0.50, 1], [27.0, 0.95, 0],
        [28.8, 0.95, 0], [35.7, 0.90, 0], [36.2, 0.65, 0], [42.3, 0.70, 0], [42.6, 0.85, 0],
        [45.8, 0.95, 0], [47.8, 0.95, 0], [48.1, 0.50, 1], [59.4, 0.50, 1],
        [59.8, 0.90, 0], [67.3, 0.95, 0], [DUR, 0.90, 0],
      ];
      k.play('wind', 0, { dur: DUR, gain: 0.15 });

      // C10: sinos distantes -> passos correndo -> tochas -> amuleto/vela -> amanhecer/tiros -> papéis -> respiro 2
      [0.35, 1.85].forEach((t) => k.play('bell', t, { gain: 0.52, f: 330 }));
      ev(0.35, 'bell', 'sinos distantes na madrugada de 1835', { som: 'distant church bells ringing at night', som_dur: 3.2 });
      for (let t = 6.6; t < 8.8; t += 0.24) { k.play('slap', t, { gain: 1.25, pan: ((t * 3) % 1) - 0.5 }); k.play('thud', t, { gain: 0.95, f: 96 }); }
      ev(6.6, 'slap', 'passos apressados dos revoltosos pelas ruas', { som: 'sint' });
      k.play('whoosh', J[0] - 0.22, { dur: 0.45, gain: 0.58 }); ev(J[0] - 0.22, 'whoosh', 'transição para o amuleto', { som: 'sint' });
      k.play('paper', T_AMUL, { dur: 0.65, gain: 0.82 });
      ev(T_AMUL, 'paper', 'papel dobrado abrindo sob luz de vela', { som: 'unfolding a small piece of old paper near a candle', som_dur: 1.6 });
      k.play('whoosh', J[1] - 0.22, { dur: 0.45, gain: 0.58 }); ev(J[1] - 0.22, 'whoosh', 'transição para o amanhecer', { som: 'sint' });
      [19.35, 19.8, 20.3].forEach((t) => k.play('impact', t, { gain: 0.72, f: 95 }));
      ev(19.35, 'impact', 'tiros abafados ao longe ao amanhecer', { som: 'distant muffled musket shots echoing over colonial roofs', som_dur: 1.6 });
      k.play('whoosh', J[2] - 0.22, { dur: 0.45, gain: 0.55 }); ev(J[2] - 0.22, 'whoosh', 'transição para a devassa', { som: 'sint' });
      k.play('paper', 22.8, { dur: 0.8, gain: 0.78 });
      ev(22.8, 'paper', 'folhas dos processos empilhando', { som: 'sheets of paper dropping onto a stack on a wooden table', som_dur: 2.0 });
      k.play('thud', T_4CAP, { gain: 0.98, f: 74 }); ev(T_4CAP, 'thud', 'quatro condenados à pena capital', { som: 'sint' });
      k.play('whoosh', 27.0, { dur: 1.6, gain: 0.55 });
      k.play('thud', 27.05, { gain: 0.92, f: 58 });
      ev(27.05, 'thud', 'respiro 2 vento da manhã sobre Salvador vazia', { som: 'sint' });

      // C11: Campo da Pólvora -> corvo -> 4 nomes com toque grave -> carroça -> respiro 2
      k.play('whoosh', J[4] - 0.22, { dur: 0.45, gain: 0.55 }); ev(J[4] - 0.22, 'whoosh', 'transição para o Campo da Pólvora', { som: 'sint' });
      [T_CORVO + 0.15, T_CORVO + 0.52].forEach((t, i) => { k.play('buzz', t, { f: 520 - i * 40, dur: 0.24, gain: 1.8, pan: 0.2 }); k.play('stamp', t, { gain: 1.25 }); });
      ev(T_CORVO + 0.15, 'thud', 'corvo cruzando o Campo da Pólvora', { som: 'sint' });
      k.play('thud', T_FUZ, { gain: 1.0, f: 68 }); ev(T_FUZ, 'thud', 'corte para os quatro postes vazios', { som: 'sint' });
      NAMES.forEach(([t], i) => {
        k.play('thud', t, { gain: 1.05, f: 68 + i * 6 }); k.play('tock', t, { gain: 0.45, f: 220 });
        ev(t, 'thud', 'toque grave por nome fuzilado', { som: 'sint' });
      });
      k.play('whoosh', J[5] - 0.22, { dur: 0.45, gain: 0.55 }); ev(J[5] - 0.22, 'whoosh', 'transição para a carroça', { som: 'sint' });
      for (let t = 42.6; t < 45.6; t += 0.42) k.play('tock', t, { f: 210 + (t * 40) % 50, gain: 0.52 });
      ev(42.6, 'slap', 'rodas de madeira da carroça na estrada de terra', { som: 'a wooden cart with a donkey walking on a dirt road, creaking wheels', som_dur: 3.1 });
      k.noise(45.7, { dur: 2.3, color: 'pink', filter: 'lowpass', f: 750, a: 0.25, hold: 1.6, gain: 0.22, bus: 'amb' });
      k.play('whoosh', 45.95, { dur: 1.6, gain: 0.62 });
      k.play('thud', 46.00, { gain: 0.94, f: 56 });
      ev(46.00, 'thud', 'respiro 2 vento solene sobre os quatro nomes', { som: 'sint' });

      // C12: Livro do Banguê -> pena contando -> 645 e 639 -> volta ao campo -> respiro 2
      k.play('whoosh', J[7] - 0.22, { dur: 0.45, gain: 0.52 }); ev(J[7] - 0.22, 'whoosh', 'transição para o Livro do Banguê', { som: 'sint' });
      k.play('paper', 48.2, { dur: 0.65, gain: 0.72 });
      ev(48.2, 'paper', 'pena correndo sobre o Livro do Banguê', { som: 'quill pen scratching steadily across old ledger paper', som_dur: 4.5 });
      for (let i = 0; i < 6; i++) { const t = 49.0 + i * 0.72; k.play('tick', t, { gain: 0.52, f: 3800 + i * 180 }); }
      [N645, N639].forEach((t, i) => {
        k.play('thud', t, { gain: 1.05, f: 78 + i * 14 }); k.play('stamp', t, { gain: 0.65 });
        ev(t, 'thud', i === 0 ? '645 registros de enterro' : '639 pessoas escravizadas', { som: 'sint' });
      });
      k.play('whoosh', J[8] - 0.22, { dur: 0.45, gain: 0.52 }); ev(J[8] - 0.22, 'whoosh', 'retorno ao campo aberto do Campo da Pólvora', { som: 'sint' });
      k.play('whoosh', 60.4, { dur: 1.6, gain: 0.48 });
      ev(60.4, 'whoosh', 'vento aberto ao entardecer sobre o campo', { som: 'soft evening wind over an open dirt field', som_dur: 2.6 });
      k.play('thud', T_MALES, { gain: 0.72, f: 80 }); ev(T_MALES, 'thud', 'memória da Revolta dos Malês', { som: 'sint' });
      k.play('thud', T_BUZIOS, { gain: 0.72, f: 86 }); ev(T_BUZIOS, 'thud', 'memória da Revolta dos Búzios', { som: 'sint' });
      k.play('whoosh', J[9] - 0.22, { dur: 0.45, gain: 0.48 }); ev(J[9] - 0.22, 'whoosh', 'respiro 2 retorno à coluna do livro', { som: 'sint' });
      k.play('paper', 67.7, { dur: 0.55, gain: 0.52 });
      ev(67.7, 'paper', 'respiro 2 página quieta sob lamparina', { som: 'quiet archive room tone with soft candle crackle', som_dur: 1.6 });
    },
  };
})());
