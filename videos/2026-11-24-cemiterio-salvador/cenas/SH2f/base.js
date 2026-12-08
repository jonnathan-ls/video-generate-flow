// B08 v7 — Ato 3b (446,882–503,833 s -> 56,951 s local, C29–C32 — MOMENTO ÉPICO: Quinto dia).
// 2 mundos contínuos ligados por transição atmosférica em J = 53.55 s:
//   W (x = 0,   0.000–53.55 s, C29 + C30 + C31 + C32a):
//     - C29 (0.00–9.47 s): feixe da lanterna desce pelas paredes úmidas até o encontro nítido entre o aterro claro e a terra escura original ("surgiu o chão original" 2.46, "terra escura" 4.50) -> [respiro 2] 7.466–9.466 s.
//     - C30 (9.47–33.33 s — MOMENTO ÉPICO): macro na terra escura sob lanterna -> pincel varre devagar ("quinto dia, o pincel" 9.68) -> primeiros ossos (12.66) e primeiro dente a quase 3 m (14.90) -> 3 corpos com marcadores sem nome (20.14) -> 17 dentes (21.02) -> até 35 anos (27.92) -> cartões discretos -> [respiro 4] 29.330–33.330 s (pincel parado imóvel ao lado do dente, só pingos na lona!).
//     - C31 (33.33–43.08 s): câmera sobe do buraco enquanto a lona recolhe -> mapa histórico Bellin 1764 translúcido com a CRUZ e a LETRA Y luminosas desce e encaixa sobre a vala iluminada ("certa." 34.72) -> [respiro 2] 41.078–43.078 s.
//     - C32a (43.08–53.55 s): mapa some, câmera volta ao fundo escuro com marcadores arqueológicos SEM NOME ("ossos não trazem nome." 51.86).
//   B (x = 500, 53.55–56.951 s, C32b Rehook): silhuetas dos 11 livros antigos (Livros do Banguê) surgem na sombra sob luz âmbar quente ("Se os nomes existissem, estariam nos livros." 53.56–56.64), preparando corte seco para CP4 ("Os livros").
window.PRELOAD = [
  new Promise((res) => { const s = document.createElement('script'); s.src = './qkit.js'; s.onload = res; s.onerror = res; document.head.appendChild(s); }),
  new Promise((res) => { const im = new Image(); im.onload = () => { window.__bellin = im; res(); }; im.onerror = () => res(); im.src = './mapa-salvador-1764-bellin.jpg'; }),
];

window.STYLE = window.registerStyle((() => {
  const DUR = 56.951;
  const BX = 500;
  const J = 53.55;
  const zoneOf = (t) => (t < J ? 'W' : 'B');

  // Gatilhos exatos de media/pt-br-historia/cemiterio/blocos/B08/words.json
  const T = {
    surgiu: 2.46,      // "surgiu o chão original."
    terraEsc: 4.50,    // "terra escura de antes da cidade"
    resp1a: 7.466,     // [respiro 2] feixe da lanterna ilumina encontro aterro claro / terra escura
    resp1b: 9.466,
    quinto: 9.68,      // "No quinto dia, o pincel limpou a terra"
    ossos: 12.66,      // "Apareceram os primeiros ossos."
    dente1: 14.90,     // "E o primeiro dente, a quase três metros de fundo."
    corpos3: 20.14,    // "pelo menos três corpos."
    dentes17: 21.02,   // "Dezessete dentes, ao todo."
    nenhum: 23.26,     // "Nenhum esqueleto completo."
    anos35: 27.92,     // "trinta e cinco anos."
    brushStop: 29.15,  // pincel pára imóvel antes do [respiro 4]
    resp2a: 29.330,    // [respiro 4] pincel imóvel ao lado do dente; só pingos na lona
    resp2b: 33.330,
    cruz: 33.64,       // "A cruz no mapa estava certa."
    certa: 34.72,      // encaixe luminoso na vala
    risco: 38.22,      // "aquele risco minúsculo ainda apontava para os mortos"
    resp3a: 41.078,    // [respiro 2] cruz do mapa antigo encaixada sobre a vala iluminada
    resp3b: 43.078,
    provavam: 43.34,   // "Os ossos provavam que o cemitério estava lá."
    semNome: 51.86,    // "Mas ossos não trazem nome."
    livrosCut: 53.55,  // "Se os nomes existissem, estariam nos livros."
    livrosWord: 55.78, // "livros."
  };

  const PC = [0.85, -2.99, 0.45], PS = 4; // centro do trecho macro na terra escura (escala 4)
  const HOLE = [-3.75, 3.75, -2.5, 2.5];
  const TARP = { x0: -4.2, x1: 1.5, z0: -3.0, z1: 2.2, hi: 2.55, lo: 2.15 };

  // Varredura suave do pincel (9.6 s -> pára suavemente e repousa imóvel em 29.15 s ao lado do dente!)
  const STROKE = 0.72;
  const cxOf = (t) => {
    if (t < 11.2) return -0.14;
    if (t < 15.8) return K.lerp(-0.14, 0.025, K.seg(t, 11.2, 15.8, K.ease.inOut));
    if (t < 28.4) return 0.025 + 0.018 * Math.sin((t - 15.8) * 0.52);
    return K.lerp(0.025 + 0.018 * Math.sin((28.4 - 15.8) * 0.52), 0.046, K.seg(t, 28.4, 29.15, K.ease.out));
  };
  const brushAmp = (t) => K.smooth(9.6, 10.4, t) * (1 - K.smooth(28.0, 29.15, t));
  const brushXZ = (t) => {
    const a = brushAmp(t);
    return [
      cxOf(t) + 0.014 * a * Math.sin(2 * Math.PI * t / STROKE),
      0.008 + 0.010 * Math.sin(t * 0.42) * a + 0.004 * a * Math.sin(4 * Math.PI * t / STROKE),
    ];
  };

  // Pingos lentos na lona durante o [respiro 4] (29.33–33.33 s)
  const RESPIRO_DROPS = [29.65, 30.38, 31.12, 31.86, 32.55, 33.05];

  // Câmera W (contínua para C29 -> C30 -> C31 -> C32a)
  const cHero = [PC[0] + 0.05, -2.96, PC[2]];
  const orb = (r, a, h) => [cHero[0] + r * Math.sin(a), h, cHero[2] + r * Math.cos(a)];
  const CAMW = [
    // C29: desce pela parede úmida seguindo o feixe da lanterna até a linha do aterro claro / terra escura
    [0.0,    [-1.4, -1.55,  0.95]],
    [2.5,    [-1.1, -2.25,  0.35]],
    [4.6,    [-0.7, -2.62, -0.35]],
    [7.4,    [-0.2, -2.72, -0.65]],
    [9.4,    [ 0.45,-2.66,  0.55]],
    // C30: macro no quinto dia (pincel -> ossos -> 1º dente -> 3 corpos + 17 dentes -> até 35 anos -> [respiro 4] imóvel)
    [10.8,   [0.62, -2.42,  1.62]],
    [13.4,   [0.72, -2.50,  1.26]],
    [15.6,   [0.92, -2.56,  1.06]],
    [17.6,   orb(0.68,  0.10, -2.54)],
    [20.2,   orb(1.22, -0.25, -2.22)],
    [22.4,   orb(1.08, -0.62, -2.32)],
    [25.6,   orb(0.76, -0.85, -2.48)],
    [28.5,   orb(0.60, -0.52, -2.55)],
    [29.33,  orb(0.56, -0.44, -2.56)],
    [33.15,  orb(0.50, -0.22, -2.58)],
    // C31: sobe da vala para vista aérea onde a planta com a cruz + Y encaixa (34.72) e segura no [respiro 2] (41.08–43.08)
    [34.2,   [1.6,   4.8,   5.8]],
    [35.2,   [0.5,  11.8,   3.2]],
    [38.5,   [-1.8, 11.4,   2.8]],
    [41.08,  [-2.6, 10.6,   1.8]],
    [43.08,  [-1.6,  9.4,   1.4]],
    // C32a: volta à terra escura com marcadores sem nome (43.1–53.55)
    [45.8,   [0.8,  -0.8,   2.4]],
    [48.5,   [1.55, -2.25,  1.85]],
    [51.4,   [1.35, -2.55,  1.28]],
    [J,      [1.12, -2.68,  0.94]],
  ];
  const AIMW = [
    [0.0,    [-0.9, -2.15, -2.45]],
    [2.5,    [-0.6, -2.75, -2.45]],
    [4.6,    [-0.3, -2.85, -2.45]],
    [7.4,    [ 0.3, -2.88, -2.45]],
    [9.4,    [ 0.65,-2.94, -0.85]],
    [10.8,   [0.74, -2.96,  0.48]],
    [13.4,   [0.74, -2.96,  0.50]],
    [15.6,   [0.92, -2.96,  0.45]],
    [17.6,   [0.92, -2.96,  0.45]],
    [20.2,   [0.65, -2.96,  0.30]],
    [22.4,   [0.82, -2.96,  0.38]],
    [25.6,   [0.88, -2.96,  0.44]],
    [28.5,   [0.92, -2.96,  0.45]],
    [29.33,  [0.92, -2.96,  0.45]],
    [33.15,  [0.92, -2.96,  0.45]],
    [34.2,   [0.2,   0.0,   0.0]],
    [35.2,   [0.1,  -0.4,   0.0]],
    [38.5,   [0.0,  -0.4,   0.0]],
    [41.08,  [0.0,  -0.5,   0.0]],
    [43.08,  [0.0,  -0.5,   0.0]],
    [45.8,   [0.7,  -2.4,   0.4]],
    [48.5,   [0.9,  -2.92,  0.45]],
    [51.4,   [0.92, -2.92,  0.22]],
    [J,      [0.90, -2.92,  0.14]],
  ];
  const FOVW = K.track([[0, 36], [9.4, 34], [11.0, 30], [33.0, 30], [35.0, 42], [43.0, 40], [46.5, 34], [J, 30]]);
  const APTW = K.track([[0, 0.010], [10.5, 0.011], [33.0, 0.011], [35.2, 0.022], [43.0, 0.020], [47.0, 0.012], [J, 0.010]]);

  // Câmera B (C32b Rehook: silhuetas dos livros antigos surgindo na sombra -> prepara corte seco para CP4)
  const CAMB = [
    [J,      [BX - 1.1, 1.58, 6.2]],
    [55.3,   [BX - 0.3, 1.50, 4.9]],
    [DUR,    [BX + 0.20,1.46, 3.95]],
  ];
  const AIMB = [
    [J,      [BX + 0.0, 1.42, 0.0]],
    [55.3,   [BX + 0.0, 1.44, 0.0]],
    [DUR,    [BX + 0.0, 1.45, 0.0]],
  ];

  // Textura do mapa histórico Bellin 1764 translúcido com a CRUZ e a letra Y bem nítidas e luminosas
  const makeOverlayMapTex = () => K.canvasTex(1400, 940, (c, w, h) => {
    const g = c.createRadialGradient(w / 2, h / 2, h * 0.18, w / 2, h / 2, w * 0.72);
    g.addColorStop(0, '#f0deb2'); g.addColorStop(1, '#bfa068');
    c.fillStyle = g; c.fillRect(0, 0, w, h);
    const im = window.__bellin;
    if (im && im.width) {
      c.save();
      c.globalAlpha = 0.76;
      c.filter = 'contrast(1.22) sepia(0.22) brightness(0.92)';
      c.drawImage(im, im.width * 0.05, im.height * 0.08, im.width * 0.90, im.height * 0.78, 0, 0, w, h);
      c.filter = 'none';
      c.restore();
    }
    // Moldura de carta antiga
    c.strokeStyle = 'rgba(56, 30, 12, 0.85)'; c.lineWidth = 12; c.strokeRect(24, 24, w - 48, h - 48);
    c.lineWidth = 3; c.strokeRect(46, 46, w - 92, h - 92);
    // Halo claro central para a cruz e a letra Y ficarem 100% legíveis no celular
    const hg = c.createRadialGradient(w * 0.50, h * 0.50, 30, w * 0.50, h * 0.50, 340);
    hg.addColorStop(0, 'rgba(255, 242, 206, 0.86)'); hg.addColorStop(0.65, 'rgba(248, 224, 170, 0.45)'); hg.addColorStop(1, 'rgba(248, 224, 170, 0)');
    c.fillStyle = hg; c.beginPath(); c.arc(w * 0.50, h * 0.50, 340, 0, Math.PI * 2); c.fill();
    // Contorno tracejado da vala encaixada
    c.strokeStyle = 'rgba(184, 68, 20, 0.85)'; c.lineWidth = 6; c.setLineDash([18, 12]);
    c.strokeRect(330, 210, 740, 520); c.setLineDash([]);
    // Cruz e letra Y desenhadas a tinta escura + brilho âmbar
    c.strokeStyle = '#3a1406'; c.lineWidth = 54; c.lineCap = 'round'; c.lineJoin = 'round';
    c.beginPath(); c.moveTo(520, 265); c.lineTo(520, 675); c.moveTo(405, 385); c.lineTo(635, 385); c.stroke();
    c.beginPath(); c.moveTo(770, 275); c.lineTo(875, 455); c.lineTo(980, 275); c.moveTo(875, 455); c.lineTo(875, 675); c.stroke();
    c.strokeStyle = '#ff9824'; c.lineWidth = 20;
    c.beginPath(); c.moveTo(520, 265); c.lineTo(520, 675); c.moveTo(405, 385); c.lineTo(635, 385); c.stroke();
    c.beginPath(); c.moveTo(770, 275); c.lineTo(875, 455); c.lineTo(980, 275); c.moveTo(875, 455); c.lineTo(875, 675); c.stroke();
  });

  return {
    id: 'cemiterio-B08', name: 'B08 Ato 3b v7', duration: DUR,
    fonts: ['400 150px "Anton"', '600 150px "Inter"'],
    render: { samples: 32, shutter: 0.30, tone: 'neutral', exposure: 1.12, bloom: 0.36, bloomThreshold: 1.18, vignette: 0.14, grain: 0.012, fov: 32, near: 0.03, far: 900, background: '#0d1224', shadows: true },

    build(S) {
      const { THREE, scene, camera } = S;
      const LP = window.QK, { PAL, B, MAT } = LP;
      const castAll = (o) => o.traverse((m) => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });
      const M4 = new THREE.Matrix4(), _c = new THREE.Vector3(), _p = new THREE.Vector3(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _s = new THREE.Vector3();
      const Z4 = new THREE.Matrix4().makeScale(0, 0, 0);
      const inst = (par, geo, n, mat) => { const m = new THREE.InstancedMesh(geo, mat || MAT, n); m.castShadow = true; m.receiveShadow = true; m.frustumCulled = false; par.add(m); return m; };

      K.env(S, { top: '#24325a', horizon: '#3d4870', bottom: '#1e1816', intensity: 0.28, panels: [{ pos: [0, 6, 30], size: [30, 10], color: '#a8b8ff', power: 0.8 }] });
      scene.fog = new THREE.Fog('#19213c', 45, 220);
      const sky = LP.sky(S, { top: '#0c1124', mid: '#1d2746', low: '#2e385c', glowDir: [0.4, 0.9, -0.8], glowC: '#9ab4ff', glow: 0 });

      // ================================================= W: VALA DE 3 METROS + MACRO DO 5º DIA + MAPA CRUZ/Y (x = 0)
      const gW = new THREE.Group(); scene.add(gW);
      const moonSpot = new THREE.SpotLight('#9ebbff', 250, 0, 0.58, 0.72, 2);
      moonSpot.position.set(1.5, 11, -10); moonSpot.target.position.set(0, 0, 0);
      moonSpot.castShadow = true; moonSpot.shadow.mapSize.setScalar(2048); moonSpot.shadow.bias = -0.0004;
      gW.add(moonSpot, moonSpot.target);

      // Bloco da vala com camadas muito nítidas: asfalto -> entulho ocre -> aterro claro -> terra escura original em -2.84 m!
      const PIT_LAYERS = [
        { name: 'asfalto', y0:  0.00, y1: -0.32, col: '#3d4048' },
        { name: 'entulho', y0: -0.32, y1: -1.48, col: '#c98d3a' },
        { name: 'areia',   y0: -1.48, y1: -2.84, col: '#efe0b2' },
        { name: 'terra',   y0: -2.84, y1: -3.50, col: '#3b2216' },
      ];
      gW.add(LP.pitBlock({ box: [-16, 16, -20, 14], hole: HOLE, floor: 3.0, layers: PIT_LAYERS }));
      gW.add(LP.ground({ x0: -60, x1: 60, z0: 14, z1: 40, n: 26, m: 8, h: () => -0.02, col: () => '#373c46', seed: 3 }));
      gW.add(LP.ground({ x0: -60, x1: -16, z0: -40, z1: 14, n: 18, m: 18, h: () => -0.02, col: () => '#373c46', seed: 4 }));
      gW.add(LP.ground({ x0: 16, x1: 60, z0: -40, z1: 14, n: 18, m: 18, h: () => -0.02, col: () => '#373c46', seed: 6 }));
      gW.add(LP.ground({ x0: -16, x1: 16, z0: -50, z1: -20, n: 18, m: 10, h: () => -0.02, col: () => '#373c46', seed: 7 }));
      {
        const deco = B(11);
        for (let i = -6; i <= 6; i++) {
          if (Math.abs(i * 2.5) < 5.0) continue;
          deco.box(0.14, 0.02, 4.6, [i * 2.5, 0.012, -6.5], PAL.stripe, { amt: 0.18 });
          deco.box(0.14, 0.02, 4.6, [i * 2.5, 0.012,  6.5], PAL.stripe, { amt: 0.18 });
        }
        gW.add(deco.mesh());
      }
      // Prédios ao redor + postes
      {
        const glowM = new THREE.MeshStandardMaterial({ vertexColors: true, color: '#000', emissive: '#ffffff', emissiveIntensity: 0, flatShading: true });
        glowM.onBeforeCompile = (sh) => { sh.fragmentShader = sh.fragmentShader.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n totalEmissiveRadiance = vColor.rgb * 2.1;'); };
        const bld = B(70), glow = B(71);
        const building = (x, z, w, d, h, face, seed) => {
          const cols = [PAL.facadeA, PAL.facadeB, PAL.facadeC, PAL.facadeD, '#e6b9b0', '#d8cf9a'];
          bld.box(w, h, d, [x, h / 2, z], cols[Math.floor(K.hash(seed, 3) * cols.length)], { amt: 0.5 });
          bld.box(w + 0.3, 0.25, d + 0.3, [x, h + 0.1, z], PAL.whitewash, { amt: 0.3 });
          bld.cone(Math.max(w, d) * 0.72, 1.6, 4, [x, h + 0.95, z], [PAL.roof, PAL.roofDark], { amt: 0.7, rot: [0, Math.PI / 4, 0], scale: [w / Math.max(w, d), 1, d / Math.max(w, d)] });
          const floors = Math.max(1, Math.floor((h - 1) / 3)), per = Math.max(2, Math.floor((face === 'z' ? w : d) / 1.8));
          for (let f = 0; f < floors; f++) for (let i = 0; i < per; i++) {
            const u = (i + 0.5) / per - 0.5, y = 1.9 + f * 3, lit = K.hash(seed + f * 7, i * 3.1) < 0.55;
            let p, sz;
            if (face === 'z') { p = [x + u * w, y, z + d / 2 + 0.03]; sz = [0.7, 1.3, 0.08]; }
            else if (face === 'x') { p = [x + w / 2 + 0.03, y, z + u * d]; sz = [0.08, 1.3, 0.7]; }
            else { p = [x - w / 2 - 0.03, y, z + u * d]; sz = [0.08, 1.3, 0.7]; }
            if (lit) glow.box(sz[0], sz[1], sz[2], p, [PAL.window, '#ffc070', '#ffe2a8'], { amt: 0.6, shade: 0 });
            else bld.box(sz[0], sz[1], sz[2], p, '#3a3550', { amt: 0.4 });
          }
        };
        let zz = -19; for (let i = 0; zz < 13; i++) { const d = 5 + K.hash(i, 1) * 3, h = 7 + Math.floor(K.hash(i, 2) * 3) * 3; building(-20.5, zz + d / 2, 8, d, h, 'x', 100 + i); zz += d + 0.2; }
        zz = -19; for (let i = 0; zz < 13; i++) { const d = 5 + K.hash(i, 5) * 3, h = 7 + Math.floor(K.hash(i, 6) * 3) * 3; building(20.5, zz + d / 2, 8, d, h, '-x', 200 + i); zz += d + 0.2; }
        for (let i = -4; i <= 4; i++) building(i * 7.8, -26, 7, 6, 6 + Math.floor(K.hash(i, 14) * 3) * 3, 'z', 450 + i);
        gW.add(bld.mesh()); gW.add(new THREE.Mesh(glow.geo(), glowM));
        for (const [x, z] of [[-12, 0], [12, -1], [0, -14]]) {
          const pb = B(80 + x); pb.cyl(0.07, 0.09, 5.5, 6, [x, 2.75, z], PAL.iron, { amt: 0.2 }); pb.box(0.7, 0.12, 0.3, [x + 0.3, 5.5, z], PAL.iron, { amt: 0.2 }); gW.add(pb.mesh());
          const bulb = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.06, 0.22), LP.glowMat('#ffc070', 5)); bulb.position.set(x + 0.4, 5.43, z); gW.add(bulb);
          const l = new THREE.PointLight('#ffb460', 28, 0, 2); l.position.set(x + 0.4, 5.2, z); gW.add(l);
        }
      }

      // Encontro físico super detalhado na parede norte (z = -2.46) entre aterro claro (-1.5..-2.84) e terra escura (-2.84..-3.0) para C29!
      {
        const b = B(290), r = K.rng(291);
        // Faixa nítida de terra escura natural com pequenas raízes e pedras no rodapé da parede norte
        b.box(7.3, 0.24, 0.16, [0, -2.90, -2.42], ['#361f14', '#44281a', '#2c180f'], { amt: 1.0, jit: 0.025, seg: 12, segY: 2 });
        for (let i = 0; i < 65; i++) {
          const x = -2.8 + r() * 5.6, y = -2.76 + r() * 0.85;
          b.ico(0.03 + r() * 0.07, 0, [x, y, -2.44], ['#e8d49c', '#d8c288', '#c8b482', '#d29c56'], { amt: 0.8 });
        }
        for (let i = 0; i < 45; i++) {
          const x = -2.6 + r() * 5.2, y = -2.98 + r() * 0.15;
          b.ico(0.02 + r() * 0.045, 0, [x, y, -2.35 + r() * 0.35], ['#2b170e', '#4c2e1e', '#6a584a'], { amt: 1, scale: [1, 0.6, 1] });
        }
        const m = b.mesh(); castAll(m); gW.add(m);
      }

      // Feixe da lanterna de mão para C29 (iluminando o encontro aterro claro / terra escura)
      const c29Spot = new THREE.SpotLight('#ffda96', 24, 9, 0.44, 0.72, 1.5);
      c29Spot.position.set(-0.8, -1.35, -0.35); c29Spot.target.position.set(-0.3, -2.85, -2.42);
      gW.add(c29Spot, c29Spot.target);
      const c29Cone = new THREE.Mesh(
        new THREE.ConeGeometry(0.95, 2.8, 14, 1, true),
        new THREE.MeshBasicMaterial({ color: '#ffd98a', transparent: true, opacity: 0.11, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide })
      );
      c29Cone.geometry.translate(0, -1.4, 0);
      const c29ConePiv = new THREE.Group(); c29ConePiv.position.copy(c29Spot.position); gW.add(c29ConePiv); c29ConePiv.add(c29Cone);

      // Lona azul acima (recolhe suavemente em C31) + poste com braço para a lanterna pendurada
      const tarpRigG = new THREE.Group(); gW.add(tarpRigG);
      const tarpMesh = (() => {
        const w = TARP.x1 - TARP.x0, d = TARP.z1 - TARP.z0, tg = new THREE.PlaneGeometry(w, d, 8, 6);
        tg.rotateX(-Math.PI / 2);
        const p = tg.attributes.position;
        for (let i = 0; i < p.count; i++) {
          const x = p.getX(i), z = p.getZ(i), u = (z + d / 2) / d;
          p.setY(i, K.lerp(TARP.hi, TARP.lo, u) + 0.05 - (1 - Math.pow(2 * x / w, 2)) * (1 - Math.pow(2 * z / d, 2)) * 0.2 + (K.hash(i, 4) - 0.5) * 0.04);
        }
        const b = B(21); b.raw(tg, [0, 0, 0], [PAL.tarp, '#2a62c4', '#3a7ae0'], { amt: 0.6, shade: 0.25 });
        const m = b.mesh(); m.material = new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 0.45, side: THREE.DoubleSide });
        castAll(m); m.position.set((TARP.x0 + TARP.x1) / 2, 0, (TARP.z0 + TARP.z1) / 2); gW.add(m); return m;
      })();
      {
        const b = B(22);
        for (const [x, z, h] of [[TARP.x0, TARP.z0, TARP.hi], [TARP.x1, TARP.z0, TARP.hi], [TARP.x0, TARP.z1, TARP.lo], [TARP.x1, TARP.z1, TARP.lo]]) {
          b.cyl(0.05, 0.06, h, 6, [x, h / 2, z], '#9aa0a8', { amt: 0.2 });
        }
        b.cyl(0.07, 0.08, 3.7, 6, [0.4, 1.85, -2.9], '#9aa0a8', { amt: 0.2 });
        b.box(0.1, 0.1, 3.1, [0.4, 3.65, -1.35], '#9aa0a8', { amt: 0.2 });
        const m = b.mesh(); castAll(m); tarpRigG.add(m);
        const sp = B(23); sp.ico(1.4, 1, [0, 0, 0], ['#5a3a28', '#6a4630', '#4a3022'], { amt: 1, jit: 0.1, scale: [1.5, 0.8, 1.1] });
        const sm = sp.mesh(); sm.position.set(5.8, 0, -1.0); castAll(sm); gW.add(sm);
      }

      // Lanterna de obra pendurada sobre o macro do 5º dia
      const LPOS = [0.45, -1.62, 0.15], HANG = 0.45;
      const lan = LP.lantern({ scene: gW }, LPOS, { power: 11, hang: HANG, shadow: true });
      lan.light.shadow.camera.near = 0.05; lan.light.shadow.camera.far = 14; lan.light.shadow.mapSize.setScalar(2048); lan.light.shadow.bias = -0.0006; lan.light.shadow.radius = 3;
      lan.g.traverse((m) => { if (m.isMesh) m.castShadow = false; });
      const pivot = new THREE.Group(); pivot.position.set(LPOS[0], 3.6, LPOS[2]); gW.add(pivot); pivot.add(lan.g); lan.g.position.set(0, LPOS[1] - 3.6, 0);
      const rope = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 1, 4), new THREE.MeshStandardMaterial({ color: '#a89a78', roughness: 0.9 }));
      rope.scale.y = 3.6 - LPOS[1] - HANG - 0.16; rope.position.y = (3.6 + LPOS[1] + HANG + 0.16) / 2; pivot.add(rope);
      const fillTop = new THREE.PointLight('#8aa2e0', 11, 0, 2); fillTop.position.set(0.5, 3.4, 3.4); gW.add(fillTop);
      const fillLow = new THREE.PointLight('#ffcf9a', 2.2, 0, 2); fillLow.position.set(2.0, -2.15, 1.7); gW.add(fillLow);
      const pitGlowUp = new THREE.PointLight('#ffbe60', 0, 22, 1.5); pitGlowUp.position.set(0, -1.4, 0); gW.add(pitGlowUp);

      // ================================================= MACRO DA TERRA ESCURA ORIGINAL (escala 4)
      const patch = new THREE.Group(); patch.position.set(PC[0], PC[1] + 0.004, PC[2]); patch.scale.setScalar(PS); gW.add(patch);
      const SOIL = ['#3f271a', '#4d3020', '#311d13', '#5c3b28'];
      patch.add(LP.ground({
        x0: -0.68, x1: 0.68, z0: -0.58, z1: 0.58, n: 48, m: 42,
        h: (x, z) => (0.0035 * Math.sin(x * 76 + 1) * Math.cos(z * 68) + 0.0016 * K.hash(Math.round(x * 90), Math.round(z * 90)) + 0.004) * (1 - K.smooth(0.46, 0.64, Math.hypot(x * 0.9, z * 1.1))),
        col: (x, z) => SOIL[Math.floor(K.hash(x * 53, z * 47) * 4) % 4], seed: 9,
      }));
      {
        const b = B(31), r = K.rng(32);
        for (let i = 0; i < 46; i++) {
          const a = r() * 6.283, rr = 0.07 + r() * 0.46;
          b.ico(0.0032 + r() * 0.0075, 0, [Math.cos(a) * rr * 1.1, 0.002, Math.sin(a) * rr * 0.9], ['#8a8078', '#a39a8c', '#2e1d14', '#6a4630', '#b89868'], { amt: 1, scale: [1, 0.6, 1] });
        }
        for (let i = 0; i < 14; i++) {
          const a = r() * 6.283, rr = 0.1 + r() * 0.42;
          b.box(0.03 + r() * 0.04, 0.0022, 0.0022, [Math.cos(a) * rr, 0.0018, Math.sin(a) * rr], '#cdb98f', { rot: [0, r() * 6.28, 0.03], amt: 0.4 });
        }
        const m = b.mesh(); castAll(m); patch.add(m);
      }

      // Molar herói (4 cúspides facetadas, cor marfim-creme, raízes enterradas) + 6 dentes menores (afloram em "Dezessete dentes")
      const toothGeo = (sc, seed, nc = 4) => {
        const b = B(seed), TC = ['#f8f2e2', '#efe5cc', '#fcf8ec'];
        b.box(0.027 * sc, 0.013 * sc, 0.023 * sc, [0, 0.0065 * sc, 0], TC, { amt: 0.25, jit: 0.0006 * sc, seg: 2 });
        const cx = nc === 4 ? [[-0.0075, -0.0058], [0.0075, -0.0058], [-0.0075, 0.0058], [0.0075, 0.0058]] : [[-0.0072, 0], [0.0072, 0]];
        for (const [x, z] of cx) b.cone(0.0062 * sc, 0.0095 * sc, 5, [x * sc, 0.0175 * sc, z * sc], TC, { amt: 0.25, jit: 0.0004 * sc });
        b.cyl(0.0112 * sc, 0.0098 * sc, 0.007 * sc, 6, [0, -0.0025 * sc, 0], '#e2d4b0', { amt: 0.3, jit: 0.0005 * sc });
        b.cone(0.0058 * sc, 0.030 * sc, 5, [-0.0068 * sc, -0.0215 * sc, 0], '#d6c49a', { amt: 0.3, rot: [Math.PI, 0, 0.2] });
        b.cone(0.0058 * sc, 0.027 * sc, 5, [ 0.0068 * sc, -0.0205 * sc, 0.001 * sc], '#cdb88c', { amt: 0.3, rot: [Math.PI, 0, -0.2] });
        return b.mesh();
      };
      const heroTooth = toothGeo(1.06, 41); heroTooth.position.set(0.016, 0.0085, 0.0); heroTooth.rotation.set(0.22, 0.42, -1.28); patch.add(heroTooth); if (window.__semOssos) heroTooth.visible = false;
      const minorTeeth = [
        [ 0.13,  0.08, 0.72, 42, 4, 21.05],
        [-0.16, -0.09, 0.64, 43, 2, 21.30],
        [ 0.09, -0.15, 0.68, 44, 4, 21.55],
        [-0.09,  0.14, 0.62, 45, 2, 21.80],
        [ 0.21, -0.04, 0.65, 46, 4, 22.05],
        [-0.22,  0.06, 0.60, 47, 2, 22.25],
      ].map(([x, z, sc, sd, nc, tr]) => {
        const m = toothGeo(sc, sd, nc);
        m.position.set(x, -0.014 * sc, z); m.rotation.set(0.3 + x, x * 7, -0.25);
        m.userData = { x, z, sc, tr }; patch.add(m); return m;
      });

      // Fragmentos ósseos estilizados (osso principal descoberto em 12.66 + 2 outros conjuntos parciais = 3 corpos, nenhum esqueleto completo)
      const boneFrag = (seed, pos, rot, sc = 1) => {
        const b = B(seed), BC = ['#efe3c8', '#e4d6b4', '#f4ebd6'];
        b.box(0.062 * sc, 0.0095 * sc, 0.0115 * sc, [0, 0, 0], BC, { amt: 0.28, jit: 0.0008, seg: 3 });
        b.ico(0.011 * sc, 0, [-0.034 * sc, 0.0005,  0.003 * sc], BC, { amt: 0.28, scale: [1, 0.8, 1.1] });
        b.ico(0.0095 * sc, 0, [ 0.034 * sc, 0.0005, -0.003 * sc], BC, { amt: 0.28, scale: [1, 0.8, 1.1] });
        b.box(0.022 * sc, 0.009 * sc, 0.011 * sc, [0.046 * sc, -0.001, 0.012 * sc], BC, { amt: 0.28, rot: [0, 0.6, 0.1] });
        const m = b.mesh(); m.position.set(...pos); m.rotation.set(...rot); castAll(m); patch.add(m); return m;
      };
      const bonesAll = [boneFrag(45, [-0.055, 0.0038, 0.018], [0.12, 0.35, 0.06], 1.0),
        boneFrag(46, [-0.21,  0.0030,-0.08],  [0.08,-0.95, 0.04], 0.88),
        boneFrag(47, [ 0.17,  0.0032,-0.12],  [0.10, 1.15,-0.05], 0.84)];
      if (window.__semOssos) bonesAll.forEach((m) => { m.visible = false; }); // SH2f: osso só aparece em "surgiram" (fatia SH2g)

      // Marcadores arqueológicos (bandeirinhas/etiquetas EM BRANCO — sem nomes! Preparando C32 "ossos não trazem nome")
      const surveyPins = [
        { x: -0.06, z: -0.05, tr: 18.6 },
        { x:  0.01, z: -0.078, tr: 19.2 }, // etiqueta em destaque no close de C32 ("ossos não trazem nome")
        { x: -0.22, z: -0.11, tr: 19.7 },
        { x:  0.18, z: -0.15, tr: 20.1 },
        { x:  0.14, z:  0.05, tr: 20.4 },
        { x:  0.25, z: -0.02, tr: 20.8 },
      ].map((p, idx) => {
        const g = new THREE.Group();
        const b = B(320 + idx);
        b.cyl(0.0016, 0.0016, 0.068, 5, [0, 0.034, 0], '#c2c8d0', { amt: 0.2 });
        b.box(0.034, 0.022, 0.0025, [0.017, 0.056, 0], idx === 1 ? '#f5f0e2' : '#f2ede0', { amt: 0.08 });
        // Faixa sutil laranja só no topo, corpo da etiqueta COMPLETAMENTE EM BRANCO (sem nome!)
        b.box(0.034, 0.004, 0.0028, [0.017, 0.065, 0], '#e07a32', { amt: 0.1 });
        const m = b.mesh(); castAll(m); g.add(m);
        g.position.set(p.x, 0.001, p.z); g.rotation.y = idx === 1 ? 0.28 : (K.hash(idx, 5) - 0.5) * 1.4;
        g.userData = { tr: p.tr };
        patch.add(g); return g;
      });

      // Monte de terra solta sobre o osso e o dente (varrido pelo pincel entre 11.2 e 16.0 s)
      const clods = [];
      {
        const r = K.rng(61), geo = (() => { const b = B(60); b.ico(1, 0, [0, 0, 0], ['#452b1d', '#583826', '#331e14', '#684732'], { amt: 1, jit: 0.1, scale: [1, 0.75, 1] }); return b.geo(); })();
        for (let i = 0; i < 40; i++) {
          const x = -0.105 + r() * 0.155, z = (r() - 0.5) * 0.064, hgt = 0.004 + 0.011 * (1 - Math.abs(z) / 0.032) * (0.6 + 0.4 * r());
          const m = new THREE.Mesh(geo, MAT); m.castShadow = true; m.receiveShadow = true;
          const rad = 0.0068 + r() * 0.0072;
          // O osso está em x ~ -0.055 (revelado em 12.6–13.8 s); o molar em x ~ +0.016 (revelado em 14.5–15.8 s)
          const tr = K.clamp(11.4 + ((x + 0.105) / 0.155) * 4.2 + (r() - 0.5) * 0.55, 11.2, 16.0);
          m.userData = { x, z, y: hgt, rad, tr, ang: r() * 6.28, sp: 0.5 + r() };
          patch.add(m); clods.push(m);
        }
      }

      // Pincel fino de madeira (ponta na origem, cabo inclinado -> repousa imóvel no [respiro 4] ao lado do dente!)
      const brush = new THREE.Group();
      {
        const b = B(70);
        b.cone(0.0075, 0.022, 6, [0, 0.011, 0], ['#e2c68c', '#caa868'], { amt: 0.45, jit: 0.0005, rot: [Math.PI, 0, 0], scale: [1, 1, 0.7] });
        b.cyl(0.0042, 0.0042, 0.026, 7, [0, 0.035, 0], '#b8bcc0', { amt: 0.25 });
        b.cyl(0.0042, 0.0058, 0.130, 7, [0, 0.112, 0], '#8a5a34', { amt: 0.4 });
        const m = b.mesh(); castAll(m); brush.add(m);
        brush.rotation.set(-0.38, 0, -0.95); patch.add(brush);
      }

      // Poeira fina levantada pelo pincel sob a luz da lanterna
      const NDU = 44;
      const dustG = (() => { const b = B(72); b.ico(1, 0, [0, 0, 0], ['#75533c', '#947252', '#523624'], { amt: 1 }); return b.geo(); })();
      const dust = inst(patch, dustG, NDU); dust.castShadow = false;

      // Chuva geral caindo fora do buraco/lona
      const rainN = 760;
      const rainMat = new THREE.MeshBasicMaterial({ color: '#cfd8ee', transparent: true, opacity: 0.18, depthWrite: false });
      const rain = new THREE.InstancedMesh(new THREE.BoxGeometry(0.009, 0.46, 0.009), rainMat, rainN);
      rain.frustumCulled = false; gW.add(rain);
      const rpos = [];
      { const rr = K.rng(9); for (let i = 0; i < rainN; i++) rpos.push([(rr() - 0.5) * 38, rr() * 18, -12 + rr() * 34, rr()]); }

      // Mapa histórico translúcido (Bellin 1764 + CRUZ e Y luminosos) + feixes verticais na vala (C31)
      const planMat = new THREE.MeshStandardMaterial({ map: makeOverlayMapTex(), transparent: true, opacity: 0, roughness: 0.9, emissive: '#6e4618', emissiveIntensity: 0.65, side: THREE.DoubleSide, depthWrite: false });
      const plan = new THREE.Mesh(new THREE.PlaneGeometry(8.6, 5.8), planMat);
      plan.rotation.set(-Math.PI / 2, 0, 0.02); plan.position.set(0.0, 6.5, 0.0); plan.visible = false; gW.add(plan);

      // Feixe/moldura luminosa âmbar conectando a cruz do mapa à vala aberta
      const lockBeamsG = new THREE.Group(); gW.add(lockBeamsG);
      const beamMat = new THREE.MeshBasicMaterial({ color: '#ffae38', transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
      [[-3.65, -2.4], [3.65, -2.4], [-3.65, 2.4], [3.65, 2.4]].forEach(([bx, bz]) => {
        const col = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 3.6, 6), beamMat);
        col.position.set(bx, -1.2, bz); lockBeamsG.add(col);
      });
      const rimGlow = new THREE.Mesh(new THREE.PlaneGeometry(7.7, 5.2), new THREE.MeshBasicMaterial({ color: '#ffad36', transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
      rimGlow.rotation.x = -Math.PI / 2; rimGlow.position.set(0, 0.08, 0); lockBeamsG.add(rimGlow);

      // ================================================= B: SILHUETAS DOS LIVROS ANTIGOS NA SOMBRA (x = 500, C32b Rehook -> CP4)
      const gB = new THREE.Group(); gB.position.x = BX; scene.add(gB);
      {
        const b = B(800);
        // Parede escura de arquivo + prateleira grossa de madeira antiga
        b.box(18, 9, 0.4, [0, 3.2, -1.4], '#17151a', { amt: 0.3, seg: 4 });
        b.box(9.0, 0.24, 1.3, [0, 0.72, -0.35], '#2e1d13', { amt: 0.45, seg: 4 });
        b.box(9.0, 0.24, 1.3, [0, 2.55, -0.35], '#2e1d13', { amt: 0.45, seg: 4 });
        b.box(0.26, 5.4, 1.35, [-4.3, 1.8, -0.35], '#26170e', { amt: 0.4 });
        b.box(0.26, 5.4, 1.35, [ 4.3, 1.8, -0.35], '#26170e', { amt: 0.4 });
        const m = b.mesh(); castAll(m); gB.add(m);
      }
      // 11 grandes volumes encadernados (os 11 Livros do Banguê em silhueta dramática!)
      const books = [];
      const bookCols = ['#2a1a12', '#352016', '#241711', '#3b2418', '#2d1c14'];
      for (let i = 0; i < 11; i++) {
        const bg = new THREE.Group();
        const b = B(820 + i);
        const w = 0.24 + K.hash(i, 1) * 0.05, h = 1.24 + K.hash(i, 2) * 0.24, d = 0.88 + K.hash(i, 3) * 0.08;
        const col = bookCols[i % bookCols.length];
        b.box(w, h, d, [0, h / 2, 0], col, { amt: 0.4 });
        // Nervuras douradas/bronze na lombada voltada para a câmera (+Z)
        for (const ry of [0.18, 0.38, 0.62, 0.82]) {
          b.box(w + 0.016, 0.028, 0.03, [0, h * ry, d / 2 + 0.005], '#a87c34', { amt: 0.25 });
        }
        // Miolo de páginas amareladas no topo
        b.box(w * 0.78, 0.015, d * 0.92, [0, h + 0.006, -0.02], '#bfa97e', { amt: 0.2 });
        const m = b.mesh(); castAll(m); bg.add(m);
        const x = -1.68 + i * 0.335 + (K.hash(i, 7) - 0.5) * 0.02;
        bg.position.set(x, 0.84, -0.22 + (K.hash(i, 8) - 0.5) * 0.05);
        bg.rotation.z = (K.hash(i, 9) - 0.5) * 0.04;
        bg.userData = { baseZ: bg.position.z, i };
        gB.add(bg); books.push(bg);
      }
      // Luz quente lateral-traseira recortando as silhuetas dos 11 livros na sombra
      const bookRimL = new THREE.SpotLight('#ffbe66', 0, 18, 0.72, 0.85, 1.4);
      bookRimL.position.set(-2.6, 2.8, 1.8); bookRimL.target.position.set(0.2, 1.45, -0.2);
      bookRimL.castShadow = true; bookRimL.shadow.mapSize.setScalar(2048); gB.add(bookRimL, bookRimL.target);
      const bookBackL = new THREE.PointLight('#ff9b38', 0, 12, 1.6);
      bookBackL.position.set(0.0, 2.0, -0.95); gB.add(bookBackL);
      const bookDustG = (() => { const b = B(860); b.ico(0.014, 0, [0, 0, 0], '#ffd996', { amt: 0.2 }); return b.geo(); })();
      const bookDust = inst(gB, bookDustG, 45, new THREE.MeshBasicMaterial({ color: '#ffd996', transparent: true, opacity: 0.45, depthWrite: false }));
      bookDust.castShadow = false;

      const PW = K.mpath(CAMW), AW = K.mpath(AIMW), PB = K.mpath(CAMB), AB = K.mpath(AIMB);
      const S2 = { dip: 0 };

      window.__B08 = { patch, tarpMesh, tarpRigG, rope, pivot, lan, c29Cone, c29Spot, plan, lockBeamsG, pitGlowUp, sky, rain, rainMat, gW, moonSpot, fillTop, fillLow, rimGlow, B, LP, PAL };
      return {
        update(t) {
          const z = zoneOf(t), inW = z === 'W', inB = z === 'B';
          const dip = 1 - K.smooth(0, 0.26, Math.abs(t - J));
          S2.dip = dip;
          gW.visible = inW; gB.visible = inB;

          if (inW) {
            const p = PW(t), a = AW(t);
            K.look(camera, p, a, FOVW(t)); K.focus(camera, a, APTW(t));
            sky.position.copy(camera.position);
            scene.fog.color.set('#19213c');
            scene.fog.near = 45 * (1 - 0.85 * dip); scene.fog.far = 220 * (1 - 0.8 * dip);
            scene.environmentIntensity = 0.28;

            // Lanterna pendurada balança suavemente
            pivot.rotation.z = Math.sin(t * 1.35) * 0.065;
            pivot.rotation.x = Math.sin(t * 1.02 + 1) * 0.045;
            lan.light.intensity = 10.5 + 0.8 * Math.sin(t * 8.5) + 0.4 * Math.sin(t * 3.1);

            // C29: feixe da lanterna ilumina o encontro entre aterro claro e terra escura
            const c29On = 1 - K.smooth(9.1, 10.2, t);
            const scanX = K.lerp(-1.1, 0.65, K.seg(t, 0.0, 9.2, K.ease.inOut));
            const scanY = K.lerp(-1.75, -2.85, K.seg(t, 0.2, 3.8, K.ease.inOut));
            c29Spot.target.position.set(scanX, scanY, -2.42);
            c29Spot.intensity = 13.5 * c29On;
            c29ConePiv.visible = c29On > 0.02;
            c29ConePiv.lookAt(scanX, scanY, -2.42); c29ConePiv.rotateX(-Math.PI / 2);
            c29Cone.material.opacity = 0.042 * c29On;

            // C30: pincel varre (9.6–29.15 s), depois REPOUSA IMÓVEL no [respiro 4] (29.33–33.33 s) ao lado do dente!
            const bx = brushXZ(t), a0 = brushAmp(t);
            const enter = K.ease.out(K.seg(t, 9.5, 10.5));
            const rest = K.ease.inOut(K.seg(t, 28.4, 29.25));
            const leave = K.ease.inOut(K.seg(t, 33.2, 34.0));
            brush.visible = t > 9.45 && t < 34.1;
            brush.position.set(
              K.lerp(-0.22, bx[0], enter) + 0.14 * leave,
              K.lerp(0.14, 0.0042 + 0.003 * Math.abs(Math.sin(Math.PI * t / STROKE)) * a0, enter) * (1 - 0.45 * rest) + 0.16 * leave,
              bx[1] + 0.015 * rest
            );
            // Quando repousa no [respiro 4], deita suavemente na terra ao lado do dente, 100% imóvel
            brush.rotation.set(K.lerp(-0.38, -0.18, rest), 0.12 * rest, K.lerp(-0.95 - 0.12 * Math.sin(2 * Math.PI * t / STROKE) * a0, -1.42, rest));

            // Terra solta é limpa pelo pincel revelando ossos (12.66) e primeiro dente (14.90)
            clods.forEach((m) => {
              const u = m.userData, k = K.clamp((t - u.tr) / 0.65), e = K.ease.out(k), s = u.rad * (1 - e);
              m.visible = s > 0.0004;
              m.scale.setScalar(Math.max(0.0001, s));
              const dx = Math.cos(u.ang) * 0.05 * e * u.sp, dz = Math.sin(u.ang) * 0.05 * e * u.sp;
              m.position.set(u.x + dx, u.y * (1 - 0.4 * e) + 0.018 * Math.sin(Math.PI * k) * u.sp, u.z + dz);
            });
            heroTooth.position.y = 0.0068 + 0.0022 * K.ease.out(K.seg(t, 14.5, 15.6));

            // Dentes menores afloram em "Dezessete dentes" (21.02)
            minorTeeth.forEach((m) => {
              const u = m.userData, k = K.ease.outBack(K.clamp((t - u.tr) / 0.48), 1.6);
              m.position.y = K.lerp(-0.014 * u.sc, 0.0020, K.clamp(k));
              m.visible = k > 0.001;
            });

            // Marcadores arqueológicos em branco fincam no chão em "pelo menos três corpos" (18.6–20.8)
            surveyPins.forEach((g) => {
              const k = K.spring(t - g.userData.tr, 2.8, 0.45);
              g.visible = t > g.userData.tr;
              g.scale.set(1, Math.max(0.001, k), 1);
            });

            // Poeira levantada pelo pincel (pára completamente no [respiro 4]!)
            for (let i = 0; i < NDU; i++) {
              const per = NDU * 0.11, te0 = 10.2 + i * 0.11, n = Math.floor((t - te0) / per), te = te0 + n * per, age = t - te;
              if (n < 0 || te < 10.2 || te > 28.5 || age < 0 || age > 0.82) { K.place(dust, i, [0, -5, 0], null, 0.0001); continue; }
              const bp = brushXZ(te), h1 = K.hash(i, n + 1), h2 = K.hash(i + 7, n + 2), s = 0.0020 + 0.0020 * h1 * (1 - age / 0.82);
              K.place(dust, i, [bp[0] + (h1 - 0.5) * 0.05 * age * 2 + 0.01 * age, 0.006 + 0.028 * age - 0.032 * age * age + 0.01 * h2, bp[1] + (h2 - 0.5) * 0.05 * age * 2], [t * 3, i, 0], s);
            }
            dust.instanceMatrix.needsUpdate = true;

            // C31: lona e postes recolhem limpos (33.0–34.3) para vista aérea desobstruída do mapa CRUZ + Y
            const sh = K.ease.inOut(K.seg(t, 33.0, 34.3)), sx = Math.max(0.06, 1 - sh * 0.94);
            tarpMesh.scale.x = sx;
            tarpMesh.position.x = TARP.x0 + (TARP.x1 - TARP.x0) * sx / 2;
            tarpMesh.visible = t < 34.35;
            tarpRigG.visible = t < 34.15;
            rope.visible = t < 34.15 || t > 44.0;

            const dsc = K.ease.outBack(K.seg(t, 33.4, T.certa, K.ease.linear), 1.15);
            const fin = K.smooth(33.25, 33.9, t), fout = 1 - K.smooth(43.05, 44.2, t);
            plan.visible = t > 33.2 && fout > 0.002;
            plan.position.y = t < T.certa ? K.lerp(6.4, 0.42, dsc) : 0.42 + 0.04 * Math.sin((t - T.certa) * 1.1);
            plan.position.x = (1 - Math.min(1, dsc)) * 1.4;
            plan.rotation.z = 0.02 + (1 - dsc) * 0.22;
            planMat.opacity = 0.78 * fin * fout;
            planMat.emissiveIntensity = (0.65 + 0.25 * Math.sin((t - T.certa) * 3.5)) * fin * fout;

            const lockOn = K.smooth(T.certa - 0.15, T.certa + 0.45, t) * fout;
            lockBeamsG.visible = lockOn > 0.01;
            beamMat.opacity = 0.36 * lockOn * (0.85 + 0.15 * Math.sin(t * 4.2));
            rimGlow.material.opacity = 0.22 * lockOn * (0.85 + 0.15 * Math.sin(t * 4.2));
            pitGlowUp.intensity = 42 * K.smooth(33.2, 34.6, t) * fout;

            // Chuva geral fora do buraco
            rainMat.opacity = window.__rainOp ?? 0.18 * K.smooth(33.0, 35.0, t);
            const RT = window.__rainT ?? t;
            _c.copy(camera.position);
            for (let i = 0; i < rainN; i++) {
              const r = rpos[i], y = ((r[1] - RT * 9.5 - r[3] * 18) % 18 + 18) % 18 - 2.5;
              const inH = r[0] > HOLE[0] - 0.1 && r[0] < HOLE[1] + 0.1 && r[2] > HOLE[2] - 0.1 && r[2] < HOLE[3] + 0.1;
              const inPit = window.__rainInPit ? false : (y < 0.2 && inH);
              const near = (r[0] - _c.x) ** 2 + (y - _c.y) ** 2 + (r[2] - _c.z) ** 2 < 1.6;
              if (inPit || near || (y < -0.05 && !(window.__rainInPit && inH)) || rainMat.opacity < 0.01) rain.setMatrixAt(i, Z4);
              else { M4.makeTranslation(r[0], y, r[2]); rain.setMatrixAt(i, M4); }
            }
            rain.instanceMatrix.needsUpdate = true;
          }

          // ---- B: Silhuetas dos 11 livros antigos emergindo na sombra (C32b Rehook -> CP4)
          if (inB) {
            const p = PB(t), a = AB(t);
            K.look(camera, p, a, 34); K.focus(camera, a, 0.008);
            sky.position.copy(camera.position);
            scene.fog.color.set('#0c0a0d'); scene.fog.near = 6; scene.fog.far = 28;
            scene.environmentIntensity = 0.12;

            const kLit = K.smooth(J + 0.15, T.livrosWord + 0.4, t);
            bookRimL.intensity = 42 * (0.25 + 0.75 * kLit);
            bookRimL.position.x = K.lerp(-3.2, 2.2, K.seg(t, J, DUR, K.ease.inOut));
            bookBackL.intensity = 18 * (0.3 + 0.7 * kLit);

            // Livros surgem suavemente em profundidade na prateleira escura
            books.forEach((bg, idx) => {
              const bk = K.ease.out(K.seg(t, J + idx * 0.14, J + idx * 0.14 + 0.75));
              bg.position.z = bg.userData.baseZ - (1 - bk) * 0.32;
            });
            for (let i = 0; i < 45; i++) {
              const x = (K.hash(i, 1) - 0.5) * 5.2, y = 0.7 + K.hash(i, 2) * 2.2 + Math.sin(t * 0.6 + i) * 0.06, zz = -0.5 + K.hash(i, 3) * 2.4;
              K.place(bookDust, i, [x, y, zz], [0, t, 0], 0.7 + 0.6 * K.hash(i, 4));
            }
            bookDust.instanceMatrix.needsUpdate = true;
          }
        },

        overlay(ctx, t, W, H) {
          if (S2.dip > 0.002) { ctx.globalAlpha = 0.96 * S2.dip; ctx.fillStyle = '#0c0a0d'; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }

          // Cartões discretos do 5º dia (3 CORPOS, 17 DENTES, ATÉ 35 ANOS) — empilhados limpos no canto inferior esquerdo, somem antes do [respiro 4]!
          const CARDS = [
            [T.corpos3,  29.15, '3 CORPOS',    'PELO MENOS'],
            [T.dentes17, 29.15, '17 DENTES',   'AO TODO'],
            [T.anos35,   29.15, 'ATÉ 35 ANOS', 'PESSOAS JOVENS'],
          ];
          let slot = 0;
          for (const [t0, t1, big, sub] of CARDS) {
            if (t < t0 || t > t1 + 0.35) continue;
            const a = K.smooth(t0, t0 + 0.28, t) * (1 - K.smooth(t1 - 0.10, t1 + 0.32, t));
            const x = W * 0.055, y = H * (0.64 + slot * 0.105);
            const pw = W * 0.185, ph = H * 0.082;
            ctx.save(); ctx.globalAlpha = a;
            ctx.fillStyle = 'rgba(14, 16, 26, 0.78)';
            ctx.fillRect(x, y, pw, ph);
            ctx.fillStyle = '#ebb366';
            ctx.fillRect(x, y, 6, ph);
            ctx.font = `400 ${Math.round(H * 0.036)}px "Anton"`;
            ctx.fillStyle = '#fff5dc'; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
            ctx.fillText(big, x + 20, y + ph * 0.56);
            ctx.font = `600 ${Math.round(H * 0.0155)}px "Inter"`;
            ctx.fillStyle = '#d8c8a8';
            ctx.fillText(sub, x + 20, y + ph * 0.84);
            ctx.restore();
            slot++;
          }

          // Legendas sutis em C29 e C31
          const CAPS = [
            [4.55,  7.45, 'CHÃO ORIGINAL · ~3 METROS DE PROFUNDIDADE'],
            [34.80, 41.00, 'A CRUZ E A LETRA Y · ENCAIXE EXATO NA VALA'],
          ];
          for (const [t0, t1, txt] of CAPS) {
            if (t < t0 || t > t1) continue;
            const a = K.smooth(t0, t0 + 0.35, t) * (1 - K.smooth(t1 - 0.35, t1, t));
            const fs = Math.round(H * 0.025);
            ctx.save(); ctx.globalAlpha = a; ctx.font = `600 ${fs}px "Inter"`;
            ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
            ctx.shadowColor = 'rgba(0,0,0,0.88)'; ctx.shadowBlur = 12;
            ctx.fillStyle = '#ebb366'; ctx.fillRect(W * 0.055, H * 0.905 - fs * 0.88, 6, fs * 1.05);
            ctx.fillStyle = '#fff3d8'; ctx.fillText(txt, W * 0.055 + 18, H * 0.905);
            ctx.restore();
          }
        },
      };
    },

    sound(k) {
      const EV = []; window.__events = EV;
      const ev = (t, kind, note, o = {}) => EV.push(Object.assign({ t: +t.toFixed(2), kind, reason: `scene:B08@${t.toFixed(2)}`, note }, o));
      window.__leito = 'quiet hollow deep excavation pit at night with faint distant rain tapping above';
      window.__leitoEnv = [
        [0, 0.45, 0.6], [7.4, 0.92, 0], [9.4, 0.45, 0.6],
        [9.6, 0.36, 0.7], [29.2, 0.82, 0.3], [33.3, 0.48, 0.3],
        [33.6, 0.48, 0], [41.0, 0.78, 0], [43.1, 0.42, 0.6],
        [53.4, 0.38, 0.7], [DUR, 0.58, 0.5],
      ];
      // Leito grave contínuo (sem mascarar voz 200-4000 Hz)
      k.noise(0, { dur: DUR, color: 'brown', filter: 'lowpass', f: 195, a: 0.6, hold: DUR - 1.2, gain: 0.15, bus: 'amb' });

      // C29: encontro entre aterro claro e terra escura + [respiro 2]
      k.play('thud', T.surgiu, { gain: 0.96, f: 64 });
      ev(T.surgiu, 'thud', 'feixe da lanterna alcança o chão original no fundo do buraco', { som: 'sint' });

      k.play('thud', T.terraEsc, { gain: 0.92, f: 58 });
      ev(T.terraEsc, 'thud', 'encontro nítido entre aterro claro e terra escura', { som: 'sint' });

      k.noise(T.resp1a, { dur: 2.08, color: 'brown', filter: 'lowpass', f: 380, a: 0.16, hold: 1.72, gain: 0.36, bus: 'amb' });
      k.play('thud', T.resp1a + 0.12, { gain: 0.84, f: 56 });
      k.play('thud', T.resp1a + 1.05, { gain: 0.78, f: 60 });
      k.play('tick', T.resp1a + 1.05, { gain: 0.24, f: 860, pan: 0.15 });
      ev(T.resp1a + 0.12, 'thud', 'respiro 2 encontro iluminado entre aterro claro e terra escura', { som: 'steady soft rain dripping and hollow air echo inside a deep dark excavation pit at night', som_dur: 2.0, som_ganho: 2.6 });
      ev(T.resp1a + 1.05, 'thud', 'gota lenta ecoando no fundo do buraco no respiro', { som: 'sint' });

      // C30 (MOMENTO ÉPICO — Quinto dia): pincel varrendo -> primeiros ossos -> 1º dente -> 3 corpos -> 17 dentes -> até 35 anos -> [respiro 4]
      for (let t = 10.1; t <= 28.4; t += STROKE) {
        const ti = +t.toFixed(2);
        k.noise(ti, { dur: 0.34, color: 'pink', filter: 'bandpass', f: [[0, 2100], [0.34, 3400]], q: 0.9, gain: 0.22, a: 0.10, pan: -0.08 + 0.16 * (Math.round(t / STROKE) % 2) });
      }
      k.play('thud', T.quinto, { gain: 0.88, f: 78 });
      ev(T.quinto, 'thud', 'pincel começa a limpar a terra no quinto dia', { som: 'sint' });

      k.play('thud', T.ossos, { gain: 1.05, f: 66 }); k.play('tock', T.ossos + 0.04, { gain: 0.45, f: 680 });
      ev(T.ossos, 'thud', 'aparecem os primeiros fragmentos de ossos sob a lanterna', { som: 'sint' });

      k.play('thud', T.dente1, { gain: 1.18, f: 56 }); k.play('ding', T.dente1 + 0.04, { gain: 0.42, f: 'A4' });
      ev(T.dente1, 'thud', 'revelação do primeiro dente a quase três metros de fundo', { som: 'sint' });

      k.play('thud', T.corpos3, { gain: 0.96, f: 72 }); k.play('tock', T.corpos3, { gain: 0.50, f: 540 });
      ev(T.corpos3, 'thud', 'marcadores arqueológicos para pelo menos três corpos', { som: 'sint' });

      k.play('thud', T.dentes17, { gain: 1.02, f: 68 }); k.play('ding', T.dentes17 + 0.03, { gain: 0.34, f: 'E5' });
      ev(T.dentes17, 'thud', 'dezessete dentes ao todo emergem na terra escura', { som: 'sint' });

      k.play('thud', T.anos35, { gain: 0.94, f: 60 });
      ev(T.anos35, 'thud', 'vestígios de pessoas jovens de até trinta e cinco anos', { som: 'sint' });

      // [respiro 4] (29.330–33.330 s): pincel pára imóvel; só pingos lentos na lona!
      k.noise(T.resp2a, { dur: 4.0, color: 'brown', filter: 'lowpass', f: 340, a: 0.30, hold: 3.2, gain: 0.17, bus: 'amb' });
      k.play('tock', T.brushStop, { gain: 0.32, f: 340 });
      RESPIRO_DROPS.forEach((dt, i) => {
        k.play('tick', dt, { gain: 0.24 + 0.06 * (i % 2), f: 780 + i * 75, pan: -0.25 + i * 0.1 });
        k.play('thud', dt, { gain: 0.42, f: 76 + i * 4, pan: -0.25 + i * 0.1 });
      });
      ev(T.resp2a + 0.32, 'thud', 'respiro 4 pincel imóvel ao lado do dente com pingos lentos na lona', { som: 'slow sparse raindrops tapping gently on a plastic tarp above a quiet dark pit', som_dur: 3.7, som_ganho: 2.4 });

      // C31: câmera sobe -> planta com cruz + Y encaixa em "certa." (34.72) -> [respiro 2]
      k.play('whoosh', T.cruz - 0.18, { dur: 0.65, gain: 0.80 }); k.play('paper', T.cruz, { dur: 0.65, gain: 0.92 });
      k.play('thud', T.cruz, { gain: 0.92, f: 74 });
      ev(T.cruz, 'thud', 'mapa antigo sobrepõe a boca da vala aberta', { som: 'sint' });

      k.play('impact', T.certa, { gain: 1.32 }); k.play('thud', T.certa, { gain: 1.36, f: 44 }); k.play('ding', T.certa + 0.05, { gain: 0.38, f: 'D5' });
      ev(T.certa, 'impact', 'grave longo no encaixe luminoso da cruz sobre a vala', { som: 'sint' });

      k.noise(T.resp3a, { dur: 2.0, color: 'brown', filter: 'lowpass', f: 360, a: 0.24, hold: 1.35, gain: 0.18, bus: 'amb' });
      k.play('thud', T.resp3a + 0.12, { gain: 0.88, f: 52 });
      ev(T.resp3a + 0.12, 'thud', 'respiro 2 cruz do mapa antigo encaixada sobre a vala iluminada', { som: 'sint' });

      // C32: volta aos ossos sem nome -> corte atmosférico para as silhuetas dos livros antigos
      k.play('whoosh', T.provavam - 0.15, { dur: 0.55, gain: 0.72 }); k.play('thud', T.provavam, { gain: 0.88, f: 68 });
      ev(T.provavam, 'thud', 'câmera retorna à terra escura da vala', { som: 'sint' });

      k.play('thud', T.semNome, { gain: 0.98, f: 56 });
      ev(T.semNome, 'thud', 'marcador vazio sem nome junto aos ossos', { som: 'sint' });

      k.play('impact', T.livrosCut, { gain: 1.38 }); k.play('thud', T.livrosCut, { gain: 1.42, f: 54 }); k.play('stamp', T.livrosCut, { gain: 1.05 });
      ev(T.livrosCut, 'thud', 'porta pesada de arquivo revela silhuetas de livros antigos na sombra', { som: 'sint' });

      k.play('thud', T.livrosWord, { gain: 1.05, f: 52 });
      ev(T.livrosWord, 'thud', 'silhuetas dos livros iluminadas preparando corte para Os livros', { som: 'sint' });
    },
  };
})());
