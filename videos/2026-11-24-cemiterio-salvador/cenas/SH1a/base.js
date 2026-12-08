// B01 v7 — Abertura Cold Open 3D (0,000–50,688 s, C01–C05, molde Primal Space 7,2M).
// 4 zonas no mesmo mundo 3D:
//   J (x = -400): mata densa sob névoa fria (0,00–2,50 s)
//   S (x = -200): fundo do mar escuro com feixes de luz (2,50–4,34 s)
//   P (x = 0):    estacionamento molhado à noite em Salvador + time-lapse + corte raio-X 3D (3 m) + 100 mil pontos + apagamento (4,34–34,60 s; retorno 48,80–50,688 s)
//   M (x = 400):  mesa de pesquisa noturna com planta real 1764 (Bellin), lupa, cruz + letra Y e malha moderna (34,60–48,80 s)
window.PRELOAD = [
  new Promise((res) => { const s = document.createElement('script'); s.src = './qkit.js'; s.onload = res; s.onerror = res; document.head.appendChild(s); }),
  new Promise((res) => { const im = new Image(); im.onload = () => { window.__bellin = im; res(); }; im.onerror = () => res(); im.src = './mapa-salvador-1764-bellin.jpg'; }),
];

window.STYLE = window.registerStyle((() => {
  const DUR = 50.688;
  const JX = -400, SX = -200, PX = 0, MX = 400;
  const WATER_Y = -12;

  // Cortes secos e fusão final (alinhados palavra→ação em words.json):
  //   0.00–2.50:  J (mata)
  //   2.50–4.34:  S (fundo do mar)
  //   4.34–34.60: P (estacionamento -> time-lapse -> raio-X 3 m -> respiro -> covas/silhuetas/100 mil -> fechamento -> respiro)
  //   34.60–48.85: M (mesa -> Bellin 1764 -> lupa + cruz/Y -> malha moderna -> só cruz/Y)
  //   48.85–50.688: P2 (fusão cruz + feixe vertical perfurando o estacionamento em raio-X)
  const zoneOf = (t) => (t < 2.50 ? 'J' : t < 4.34 ? 'S' : t < 34.60 ? 'P' : t < 48.85 ? 'M' : 'P2');

  // Coordenadas da cruz e letra Y no mapa de Bellin (canto da Casa da Pólvora / bastion 'h')
  const MAPW = 1.65, MAPH = 1.02, MAPY = 0.805;
  // u=0.535, v=0.445 na textura recortada (logo ao lado de 'h' / Magasin a Poudre)
  const CROSS_U = 0.545, CROSS_V = 0.445;
  const CROSS_W = [MX + (CROSS_U - 0.5) * MAPW, MAPY + 0.008, (CROSS_V - 0.5) * MAPH];

  // ---------------- trajetórias de câmera por zona
  const CAM = {
    // J: voo rasante sobre copas da mata densa
    J: [[0.0, [JX - 3.5, 4.6, 15.0]], [1.2, [JX - 0.8, 3.9, 7.5]], [2.50, [JX + 1.4, 3.2, 0.5]]],
    JA: [[0.0, [JX + 0.5, 3.2, -12.0]], [1.2, [JX + 1.0, 2.8, -14.0]], [2.50, [JX + 1.8, 2.2, -18.0]]],
    // S: mergulho vertical-oblíquo sob o fundo do mar escuro
    S: [[2.50, [SX - 1.5, 5.2, 9.5]], [3.4, [SX - 0.3, 2.8, 5.8]], [4.34, [SX + 0.8, 1.3, 3.2]]],
    SA: [[2.50, [SX, 1.5, -6.0]], [3.4, [SX + 0.2, 0.6, -5.0]], [4.34, [SX + 0.4, 0.2, -4.0]]],
    // P: plano baixo no asfalto -> sobe abrindo capital -> time-lapse -> mergulha no raio-X 3 m -> respiro -> desce no solo antigo -> sobe 100 mil -> topo na chuva
    P: [
      [4.34, [-2.4, 0.55, 13.8]],
      [6.40, [-1.0, 1.15, 11.2]],
      [8.60, [2.8, 9.8, 20.5]],
      [11.86, [6.2, 10.6, 19.2]],
      [13.80, [1.8, 2.6, 11.8]],
      [15.40, [0.4, 1.15, 9.8]],
      [17.42, [0.2, -0.65, 8.6]],
      [19.27, [0.3, -1.25, 8.4]],
      [20.77, [0.6, -1.35, 8.1]],
      [22.40, [-1.4, -1.55, 6.9]],
      [25.20, [1.8, -1.35, 6.8]],
      [27.72, [0.4, 3.8, 12.6]],
      [29.60, [1.6, 6.2, 14.2]],
      [32.20, [0.2, 15.8, 7.6]],
      [34.60, [0.2, 17.8, 5.4]],
    ],
    PA: [
      [4.34, [0.5, 0.5, -4.0]],
      [6.40, [0.0, 1.0, -5.0]],
      [8.60, [-0.8, 1.4, -14.0]],
      [11.86, [0.0, 0.4, -4.0]],
      [13.80, [0.0, -0.4, -1.5]],
      [15.40, [0.0, -1.2, -1.0]],
      [17.42, [0.0, -1.9, -0.5]],
      [19.27, [0.0, -2.0, -0.5]],
      [20.77, [0.0, -2.1, -0.5]],
      [22.40, [0.0, -2.55, -2.0]],
      [25.20, [0.0, -2.45, -2.4]],
      [27.72, [0.0, -1.6, -1.6]],
      [29.60, [0.0, -0.9, -1.6]],
      [32.20, [0.0, 0.0, -1.0]],
      [34.60, [0.0, 0.0, -1.0]],
    ],
    // M: mesa de pesquisa -> planta de Bellin desenrolando -> zoom firme na cruz + Y -> malha moderna crescendo -> só a cruz acesa
    M: [
      [34.60, [MX - 0.85, 1.72, 1.25]],
      [36.36, [MX - 0.15, 1.92, 0.92]],
      [38.60, [MX + 0.05, 1.68, 0.62]],
      [40.14, [CROSS_W[0] + 0.04, 1.18, CROSS_W[2] + 0.24]],
      [42.40, [CROSS_W[0] + 0.02, 1.10, CROSS_W[2] + 0.18]],
      [44.60, [MX + 0.08, 1.88, 0.72]],
      [46.80, [MX + 0.04, 1.75, 0.58]],
      [48.85, [CROSS_W[0], 1.24, CROSS_W[2] + 0.22]],
    ],
    MA: [
      [34.60, [MX - 0.1, MAPY, 0.0]],
      [36.36, [MX, MAPY, 0.0]],
      [38.60, [MX + 0.05, MAPY, -0.02]],
      [40.14, [CROSS_W[0], MAPY, CROSS_W[2]]],
      [42.40, [CROSS_W[0], MAPY, CROSS_W[2]]],
      [44.60, [MX + 0.05, MAPY + 0.06, -0.02]],
      [46.80, [CROSS_W[0], MAPY + 0.04, CROSS_W[2]]],
      [48.85, [CROSS_W[0], MAPY, CROSS_W[2]]],
    ],
    // P2: retorno rápido ao estacionamento com cruz brilhante e feixe vertical atravessando o corte raio-X
    P2: [
      [48.85, [0.6, 3.6, 11.4]],
      [49.70, [0.2, 1.2, 9.4]],
      [DUR, [0.0, -0.2, 8.6]],
    ],
    P2A: [
      [48.85, [0.0, -0.8, -1.0]],
      [49.70, [0.0, -1.5, -1.0]],
      [DUR, [0.0, -1.7, -1.0]],
    ],
  };

  return {
    id: 'cemiterio-B01', name: 'B01 Cold Open 3D v7', duration: DUR, fonts: ['400 150px "Anton"', '600 150px "Inter"'],
    render: { samples: 32, shutter: 0.35, tone: 'neutral', exposure: 1.12, bloom: 0.52, bloomThreshold: 0.95, vignette: 0.16, grain: 0.013, fov: 44, near: 0.03, far: 700, background: '#141c33', shadows: true },

    build(S) {
      const { THREE, scene, camera } = S;
      const LP = window.QK, { PAL, B, MAT } = LP;
      const C = (h) => new THREE.Color(h);
      const castAll = (o) => o.traverse((m) => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });
      const glowMat = (col, k = 3) => new THREE.MeshStandardMaterial({ color: '#000', emissive: col, emissiveIntensity: k, flatShading: true });

      // ================================================================ LUZ GLOBAL (controlada por zona + time-lapse)
      K.env(S, { top: '#2b3e6a', horizon: '#3b4a76', bottom: '#121828', intensity: 0.6, panels: [{ pos: [18, 30, -35], size: [10, 10], color: '#d8e4ff', power: 7, round: true }] });
      const sun = K.sun(S, { pos: [18, 38, -32], target: [0, 0, -4], color: '#a8c2ff', power: 1.2, size: 36, soft: 1.4, mapSize: 4096, far: 160, normalBias: 0.03 });
      const skyL = K.skyLight(S, { color: '#7089c8', power: 0.6, size: 34, center: [0, 0, -4], mapSize: 2048, spread: 0.85 });
      scene.fog = new THREE.Fog('#1e2a46', 45, 280);
      const sky = LP.sky(S, { top: '#0e1630', mid: '#233258', low: '#374870', glowDir: [0.25, 0.12, -1], glowC: '#9fb8ff', glow: 0.55 });
      const moon = new THREE.Mesh(new THREE.CircleGeometry(6.5, 9), new THREE.MeshBasicMaterial({ color: '#fff4dc', fog: false }));
      moon.position.set(60, 28, -280); moon.lookAt(0, 0, 0); scene.add(moon);

      // ================================================================ ZONA J: MATA DENSA SOB NÉVOA FRIA (x = -400)
      {
        const jG = new THREE.Group(); scene.add(jG);
        const N = K.noise(11), r = K.rng(101);
        jG.add(LP.ground({
          x0: JX - 45, x1: JX + 45, z0: -45, z1: 30, n: 44, m: 36,
          h: (x, z) => N.fbm((x - JX) * 0.07, z * 0.07, 1, 3) * 2.4 - 0.6,
          col: (x, z) => (K.hash(x, z) < 0.55 ? '#264d3b' : '#1f3e32'), seed: 12,
        }));
        const bTrees = B(105);
        for (let i = 0; i < 115; i++) {
          const x = JX + (r() - 0.5) * 44, z = -34 + r() * 52;
          if (x > JX - 6.5 && x < JX + 4.5 && z > -4 && z < 20) continue; // corredor rasante livre desde t=0.00!
          const y = N.fbm((x - JX) * 0.07, z * 0.07, 1, 3) * 2.4 - 0.7;
          const h = 3.6 + r() * 4.2, rad = 1.4 + r() * 1.4;
          bTrees.cyl(0.16, 0.24, h * 0.65, 5, [x, y + h * 0.32, z], '#47362a', { amt: 0.6 });
          bTrees.ico(rad, 1, [x, y + h * 0.75, z], ['#275c48', '#337054', '#1d473a', '#427f5c'], { amt: 1.0, jit: rad * 0.16, scale: [1.15, 0.72, 1.1] });
          bTrees.ico(rad * 0.75, 1, [x + (r() - 0.5) * 0.8, y + h * 0.95, z + (r() - 0.5) * 0.8], ['#337054', '#4d8a62', '#265845'], { amt: 1.0, jit: rad * 0.14, scale: [1.1, 0.65, 1.1] });
        }
        jG.add(bTrees.mesh());
        // feixes frios de névoa entre as árvores
        const mistMat = new THREE.MeshBasicMaterial({ color: '#9cc8d8', transparent: true, opacity: 0.13, depthWrite: false, side: THREE.DoubleSide });
        for (let i = 0; i < 12; i++) {
          const ray = new THREE.Mesh(new THREE.ConeGeometry(1.4 + (i % 3) * 0.6, 12, 6, 1, true), mistMat);
          ray.position.set(JX - 10 + i * 2.1, 5.2, -16 + (i % 4) * 7.5);
          ray.rotation.z = -0.28; jG.add(ray);
        }
        const jSpot = new THREE.PointLight('#b8e6ff', 95, 45, 1.5); jSpot.position.set(JX + 6, 10, -4); jG.add(jSpot);
        const jWarm = new THREE.PointLight('#ffe0a8', 65, 38, 1.5); jWarm.position.set(JX - 8, 9, -12); jG.add(jWarm);
      }

      // ================================================================ ZONA S: FUNDO DO MAR ESCURO (x = -200)
      const bubbles = [], bData = [];
      let seaSurfaceMesh = null;
      {
        const sG = new THREE.Group(); scene.add(sG);
        const N = K.noise(23), r = K.rng(201);
        // fundo arenoso escuro facetado
        sG.add(LP.ground({
          x0: SX - 40, x1: SX + 40, z0: -35, z1: 25, n: 46, m: 34,
          h: (x, z) => -0.6 + N.fbm((x - SX) * 0.12, z * 0.12, 2, 3) * 1.4,
          col: (x, z) => (K.hash(x, z) < 0.5 ? '#1c3b4c' : '#142c3c'), seed: 24,
        }));
        // rochas submersas e relevos
        const rb = B(210);
        for (let i = 0; i < 42; i++) {
          const x = SX + (r() - 0.5) * 32, z = -22 + r() * 34;
          const y = -0.7 + N.fbm((x - SX) * 0.12, z * 0.12, 2, 3) * 1.4;
          rb.ico(0.45 + r() * 1.35, 1, [x, y + 0.3, z], ['#173647', '#234a5d', '#112533'], { amt: 0.9, jit: 0.25, scale: [1.3, 0.75, 1.1] });
        }
        sG.add(rb.mesh());
        // superfície da água acima (teto luminoso ondulante)
        const topG = new THREE.PlaneGeometry(70, 55, 36, 28); topG.rotateX(Math.PI / 2);
        seaSurfaceMesh = new THREE.Mesh(topG.toNonIndexed(), new THREE.MeshBasicMaterial({ color: '#4cb2c9', transparent: true, opacity: 0.35, side: THREE.DoubleSide }));
        seaSurfaceMesh.position.set(SX, 9.2, -5); sG.add(seaSurfaceMesh);
        // feixes volumétricos descendo para o fundo arenoso
        const beamMat = new THREE.MeshBasicMaterial({ color: '#6fd8ea', transparent: true, opacity: 0.16, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
        for (let i = 0; i < 8; i++) {
          const c = new THREE.Mesh(new THREE.ConeGeometry(2.2 + (i % 3) * 0.7, 13, 7, 1, true), beamMat);
          c.position.set(SX - 6 + i * 2.1, 4.2, -9 + (i % 3) * 4.5);
          c.rotation.z = 0.22; sG.add(c);
        }
        // bolhas/partículas subindo
        const bMat = new THREE.MeshBasicMaterial({ color: '#b4f2ff', transparent: true, opacity: 0.55 });
        const bInst = new THREE.InstancedMesh(new THREE.OctahedronGeometry(0.055, 0), bMat, 140);
        bInst.frustumCulled = false; sG.add(bInst);
        for (let i = 0; i < 140; i++) bData.push([SX + (r() - 0.5) * 20, r() * 9, -12 + r() * 20, 0.4 + r() * 1.1, r()]);
        bubbles.push(bInst);
        const sLight = new THREE.PointLight('#5fd2eb', 140, 42, 1.4); sLight.position.set(SX, 8.2, -2); sG.add(sLight);
        const sFill = new THREE.PointLight('#2b7d9a', 60, 35, 1.5); sFill.position.set(SX + 3, 2.0, 2); sG.add(sFill);
      }

      // ================================================================ ZONA P: ESTACIONAMENTO + RAIO-X 3D + 100 MIL (x = 0)
      function building(b, x, z, w, d, h, face, seed, glow) {
        const cols = [PAL.facadeA, PAL.facadeB, PAL.facadeC, PAL.facadeD, '#e6b9b0', '#d8cf9a'];
        const c = cols[Math.floor(K.hash(seed, 3) * cols.length)];
        b.box(w, h, d, [x, h / 2, z], c, { amt: 0.5 });
        b.box(w + 0.3, 0.25, d + 0.3, [x, h + 0.1, z], PAL.whitewash, { amt: 0.3 });
        b.cone(Math.max(w, d) * 0.72, 1.6, 4, [x, h + 0.95, z], [PAL.roof, PAL.roofDark], { amt: 0.7, rot: [0, Math.PI / 4, 0], scale: [w / Math.max(w, d), 1, d / Math.max(w, d)] });
        const floors = Math.max(1, Math.floor((h - 1) / 3)), per = Math.max(2, Math.floor(w / 1.7));
        for (let f = 0; f < floors; f++) for (let i = 0; i < per; i++) {
          const u = (i + 0.5) / per - 0.5, y = 1.9 + f * 3, lit = K.hash(seed + f * 7, i * 3.1) < 0.62, ww = 0.7, wh = 1.3;
          let p, sz;
          if (face === 'z') { p = [x + u * w, y, z + d / 2 + 0.03]; sz = [ww, wh, 0.08]; }
          else if (face === 'x') { p = [x + w / 2 + 0.03, y, z + u * d]; sz = [0.08, wh, ww]; }
          else { p = [x - w / 2 - 0.03, y, z + u * d]; sz = [0.08, wh, ww]; }
          if (face !== 'z' && i >= Math.max(2, Math.floor(d / 1.7))) continue;
          if (lit) glow.box(sz[0], sz[1], sz[2], p, [PAL.window, '#ffc070', '#ffe2a8'], { amt: 0.6, shade: 0 });
          else b.box(sz[0], sz[1], sz[2], p, '#3a3550', { amt: 0.4 });
        }
      }

      // 1) Bloco do estacionamento com corte frontal em raio-X:
      // Parte de trás (z: -18..0) permanece fixa com a parede vertical cortada em z = 0 mostrando as 4 camadas geológicas!
      // Parte da frente (z: 0..16) é um bloco inteiro móvel (`frontBlock`) que DESCE/ABRE em raio-X (14.4..32.2 s) expondo o subsolo!
      const backBlock = (() => {
        const b = B(301);
        const layers = [
          { y0: 0, y1: -0.28, col: '#3b4049', amt: 0.3, jit: 0 },
          { y0: -0.28, y1: -1.45, col: '#c98d3a', amt: 0.9, jit: 0.04 },
          { y0: -1.45, y1: -2.55, col: '#ecd49c', amt: 0.85, jit: 0.03 },
          { y0: -2.55, y1: -3.55, col: '#4c3020', amt: 0.95, jit: 0.04 },
        ];
        for (const L of layers) {
          const h = L.y0 - L.y1, y = (L.y0 + L.y1) / 2;
          // faixa lateral esquerda/direita + fundo de corte em z = -18..0 (dividido para abrir o "palco" subterrâneo em z: -8..0)
          b.box(34, h, 10.5, [0, y, -13.25], L.col, { amt: L.amt, jit: L.jit, seg: 6, segY: 2 });
          b.box(10.5, h, 8.0, [-11.75, y, -4.0], L.col, { amt: L.amt, jit: L.jit, seg: 3, segY: 2 });
          b.box(10.5, h, 8.0, [11.75, y, -4.0], L.col, { amt: L.amt, jit: L.jit, seg: 3, segY: 2 });
        }
        // entulho e pedras saindo do corte transversal nas camadas ocre/areia
        const r = K.rng(309);
        for (let i = 0; i < 64; i++) {
          const x = -11 + r() * 22, y = -0.35 - r() * 1.05, z = Math.abs(x) < 6.4 ? -7.95 : 0.05;
          b.ico(0.08 + r() * 0.14, 0, [x, y, z], ['#b8763a', '#d9a35c', '#9a8a7c', '#c76a4a'], { amt: 1 });
        }
        return b.mesh();
      })();
      scene.add(backBlock);

      // Laje de asfalto central acima da cavidade (z: -8..0, x: -6.5..6.5) — fica sólida no início, vira vidro/translúcida no raio-X (C03) e fecha sólida em 31s!
      const topSlabMat = new THREE.MeshStandardMaterial({ color: '#39404a', roughness: 0.35, metalness: 0.08, flatShading: true, transparent: true, opacity: 1.0 });
      const topSlab = new THREE.Mesh(new THREE.BoxGeometry(13.0, 0.26, 8.0, 6, 1, 4), topSlabMat);
      topSlab.position.set(0, -0.13, -4.0); topSlab.receiveShadow = true; topSlab.castShadow = true; scene.add(topSlab);

      // Tampo geológico central (camadas dentro do corte z: -8..0) — some suavemente quando o raio-X abre a cavidade (14.4..31.5 s)
      const coreGroup = new THREE.Group(); scene.add(coreGroup);
      {
        const b = B(311);
        b.box(12.9, 1.17, 7.9, [0, -0.865, -4.0], '#c98d3a', { amt: 0.9, jit: 0.03, seg: 4, segY: 2 });
        b.box(12.9, 1.10, 7.9, [0, -2.00, -4.0], '#ecd49c', { amt: 0.85, jit: 0.03, seg: 4, segY: 2 });
        coreGroup.add(b.mesh());
      }

      // Frente do estacionamento (z: 0..18) — desce como elevador geológico no corte raio-X para câmera enxergar a parede inteira de 3 m!
      const frontBlock = new THREE.Group(); scene.add(frontBlock);
      {
        const b = B(315);
        b.box(36, 0.28, 18, [0, -0.14, 9.0], '#3b4049', { amt: 0.3, seg: 6 });
        b.box(36, 1.17, 18, [0, -0.865, 9.0], '#c98d3a', { amt: 0.85, seg: 4 });
        b.box(36, 1.10, 18, [0, -2.00, 9.0], '#ecd49c', { amt: 0.85, seg: 4 });
        b.box(36, 1.10, 18, [0, -3.10, 9.0], '#4c3020', { amt: 0.9, seg: 4 });
        frontBlock.add(b.mesh());
        // faixas brancas e poças na metade da frente
        const dec = B(316);
        for (let i = -5; i <= 5; i++) dec.box(0.14, 0.02, 4.8, [i * 2.5, 0.012, 6.2], PAL.stripe, { amt: 0.15 });
        dec.box(28, 0.02, 0.14, [0, 0.012, 3.6], PAL.stripe, { amt: 0.15 });
        frontBlock.add(dec.mesh());
        const pudF = B(317);
        [[-3.2, 4.8, 2.6, 1.4], [2.4, 7.2, 2.8, 1.5], [-1.2, 9.6, 3.2, 1.6], [5.8, 4.4, 2.2, 1.1]].forEach(([x, z, w, d]) => pudF.box(w, 0.01, d, [x, 0.008, z], '#1e273a', { amt: 0.25 }));
        frontBlock.add(pudF.mesh({ mat: new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 0.04, metalness: 0.28 }) }));
      }

      // Faixas brancas e poças na metade de trás (sobre topSlab / backBlock)
      {
        const dec = B(318);
        for (let i = -5; i <= 5; i++) dec.box(0.14, 0.02, 4.8, [i * 2.5, 0.012, -5.0], PAL.stripe, { amt: 0.15 });
        dec.box(28, 0.02, 0.14, [0, 0.012, -7.6], PAL.stripe, { amt: 0.15 });
        dec.box(28, 0.02, 0.14, [0, 0.012, -2.3], PAL.stripe, { amt: 0.15 });
        scene.add(dec.mesh());
        const pudB = B(319);
        [[-7.8, -4.5, 2.2, 1.1], [7.2, -3.8, 2.4, 1.2], [-1.6, -1.2, 2.4, 1.0]].forEach(([x, z, w, d]) => pudB.box(w, 0.01, d, [x, 0.008, z], '#1d2638', { amt: 0.25 }));
        scene.add(pudB.mesh({ mat: new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 0.04, metalness: 0.28 }) }));
      }
      // asfalto longe atrás de +z
      scene.add(LP.ground({ x0: -60, x1: 60, z0: 18, z1: 42, n: 24, m: 8, h: () => -0.02, col: () => '#383d46', seed: 31 }));

      // 2) Chão original antigo (-3,0 m) com covas rasas + silhuetas respeitosas + 450 pontos de luz quentes ("até 100 mil")
      const subFloor = new THREE.Group(); scene.add(subFloor);
      subFloor.add(LP.ground({
        x0: -26, x1: 26, z0: -14, z1: 22, n: 48, m: 36,
        h: (x, z) => -3.0 + (K.hash(Math.round(x * 2), Math.round(z * 2)) - 0.5) * 0.08,
        col: (x, z) => (z > 0.5 ? '#261811' : (K.hash(x * 3, z * 3) < 0.5 ? '#3a2419' : '#4a2f20')), seed: 330,
      }));
      // covas rasas (montes/valas sem lápides nem cruzes)
      const graveMounds = [];
      for (let i = 0; i < 14; i++) {
        const gx = -5.0 + (i % 5) * 2.4 + (K.hash(i, 1) - 0.5) * 0.4, gz = -6.8 + Math.floor(i / 5) * 2.2 + (K.hash(i, 2) - 0.5) * 0.3;
        const gb = B(340 + i);
        gb.box(1.65, 0.06, 0.72, [0, 0.03, 0], ['#2c1a11', '#3b2418'], { amt: 0.4, rot: [0, (K.hash(i, 3) - 0.5) * 0.2, 0] });
        gb.ico(0.45, 1, [0, 0.05, 0.52], ['#5a3a26', '#69442d'], { scale: [1.7, 0.28, 0.5], jit: 0.04, amt: 0.6 });
        const gm = gb.mesh(); gm.position.set(gx, -3.0, gz); gm.scale.setScalar(0.001); subFloor.add(gm);
        graveMounds.push({ m: gm, t0: 21.1 + i * 0.14 });
      }
      // silhuetas estilizadas (sem rosto) caminhando no solo antigo em C03 (23.2..28.5 s)
      const walkFigs = [];
      for (let i = 0; i < 5; i++) {
        const f = LP.figure({ seed: 360 + i, shirt: i % 2 ? PAL.cottonDark : '#bfb39c', pants: '#4d3a2c', skin: PAL.skinA });
        f.g.scale.setScalar(0.88);
        f.g.position.set(-5.8 + i * 2.2, -3.0, -5.6 + (i % 3) * 1.4);
        f.g.rotation.y = Math.PI / 2;
        castAll(f.g); f.g.visible = false; subFloor.add(f.g);
        walkFigs.push({ f, x0: -6.2 + i * 2.1, z0: -5.8 + (i % 3) * 1.5, ph: i * 1.3 });
      }
      // 450 pontos de luz âmbar multiplicando-se sob todo o estacionamento ("até cem mil pessoas")
      const NPTS = 450;
      const ptsMat = new THREE.MeshBasicMaterial({ color: '#ffbe66', toneMapped: false });
      const ptsMesh = new THREE.InstancedMesh(new THREE.OctahedronGeometry(0.085, 0), ptsMat, NPTS);
      ptsMesh.frustumCulled = false; ptsMesh.visible = false; scene.add(ptsMesh);
      const ptsData = (() => {
        const r = K.rng(399), arr = [];
        for (let i = 0; i < NPTS; i++) arr.push([(-12.5 + r() * 25.0), -2.85 + r() * 0.75, (-12.5 + r() * 16.5), 25.6 + r() * 2.9, r() * 6.28, 0.6 + r() * 0.9]);
        return arr;
      })();

      // 3) Régua luminosa vertical de 3 metros (lado direito do corte) + laser horizontal na marca de 3 m
      const rul3 = LP.ruler(3, { width: 0.18, step: 0.5 });
      rul3.position.set(5.1, 0.0, -0.04); rul3.visible = false; scene.add(rul3);
      const scanLineMat = new THREE.MeshBasicMaterial({ color: '#ffb84d', transparent: true, opacity: 0, toneMapped: false });
      const scanLine = new THREE.Mesh(new THREE.BoxGeometry(13.2, 0.045, 0.06), scanLineMat);
      scanLine.position.set(0, 0, -0.02); scene.add(scanLine);
      const depthLine = new THREE.Mesh(new THREE.BoxGeometry(13.2, 0.05, 0.06), new THREE.MeshBasicMaterial({ color: '#ff9c38', transparent: true, opacity: 0, toneMapped: false }));
      depthLine.position.set(0, -3.0, -0.02); scene.add(depthLine);
      // luzes quentes internas do raio-X (iluminam as camadas de terra e as silhuetas)
      const xLight1 = new THREE.PointLight('#ffbf75', 0, 26, 1.5); xLight1.position.set(0, -1.5, 3.2); scene.add(xLight1);
      const xLight2 = new THREE.PointLight('#ffa050', 0, 24, 1.5); xLight2.position.set(-3.5, -2.0, -2.5); scene.add(xLight2);
      const xLight3 = new THREE.PointLight('#ffd090', 0, 24, 1.5); xLight3.position.set(3.5, -2.0, -2.5); scene.add(xLight3);

      // 4) Carros: 1 carro passando em C01 + 10 carros em time-lapse entrando/saindo em C02 + carro parado com farol quente
      const carMesh = (c, seed, lights = false) => {
        const g = new THREE.Group(), b = B(seed);
        b.box(1.8, 0.68, 4.0, [0, 0.54, 0], c, { amt: 0.4 });
        b.box(1.56, 0.56, 2.1, [0, 1.12, -0.2], c, { amt: 0.4 });
        b.box(1.58, 0.42, 1.9, [0, 1.14, -0.2], '#1c2335', { amt: 0.2 });
        for (const [wx, wz] of [[-0.9, 1.25], [0.9, 1.25], [-0.9, -1.25], [0.9, -1.25]]) b.cyl(0.32, 0.32, 0.24, 7, [wx, 0.32, wz], '#191a1f', { rot: [0, 0, Math.PI / 2], amt: 0.2 });
        g.add(b.mesh());
        if (lights) {
          const hl = new THREE.Mesh(new THREE.BoxGeometry(1.36, 0.14, 0.06), glowMat('#fff0c8', 6)); hl.position.set(0, 0.6, 2.02); g.add(hl);
          const tl = new THREE.Mesh(new THREE.BoxGeometry(1.36, 0.12, 0.06), glowMat('#ff3232', 4)); tl.position.set(0, 0.64, -2.02); g.add(tl);
        }
        return g;
      };
      const mover = carMesh('#9c3333', 401, true);
      const moverL = new THREE.PointLight('#ffe8b8', 55, 22, 1.6); moverL.position.set(0, 0.8, 3.6); mover.add(moverL);
      mover.rotation.y = Math.PI / 2; mover.position.set(-14, 0, 2.2); scene.add(mover);

      // carro herói parado na vaga central com faróis quentes acesos em C02 ("terreno cinza em Salvador")
      const heroCar = carMesh('#d5dae2', 402, true);
      const heroHead = new THREE.SpotLight('#ffdf9e', 90, 22, 0.55, 0.7, 1.4);
      heroHead.position.set(0, 0.75, 2.1); heroHead.target.position.set(0, 0, 8.0);
      heroCar.add(heroHead, heroHead.target);
      heroCar.position.set(-3.75, 0, -5.0); scene.add(heroCar);

      // 8 carros de time-lapse (entram/estacionam/saem rápido entre 8.7 e 12.1 s; depois 4 ficam estacionados em cima do asfalto!)
      const tlCars = [
        { x: -11.25, z: -5.0, c: '#b83a3a', ph: 0.0, keep: true },
        { x: -8.75, z: -5.0, c: '#3d5ea8', ph: 0.25, keep: true },
        { x: -1.25, z: -5.0, c: '#485060', ph: 0.5, keep: false },
        { x: 1.25, z: -5.0, c: '#cfcfd8', ph: 0.75, keep: true },
        { x: 3.75, z: -5.0, c: '#c98838', ph: 0.15, keep: false },
        { x: 8.75, z: -5.0, c: '#3c7a6c', ph: 0.4, keep: true },
        { x: 11.25, z: -5.0, c: '#dcd6c8', ph: 0.65, keep: true },
        { x: -6.25, z: -5.0, c: '#6e3b4b', ph: 0.85, keep: false },
      ].map((d, i) => { const m = carMesh(d.c, 410 + i, true); m.position.set(d.x, 0, d.z); scene.add(m); return Object.assign(d, { m }); });

      // 5) Prédios históricos e modernos de Salvador ao redor do estacionamento + igreja + baía ao fundo
      const bld = B(450), glowB = B(451);
      let zb = -18;
      for (let i = 0; zb < 14; i++) { const d = 5 + K.hash(i, 1) * 3, h = 7 + Math.floor(K.hash(i, 2) * 3) * 3; building(bld, -21.5, zb + d / 2, 8, d, h, 'x', 100 + i, glowB); zb += d + 0.2; }
      zb = -18;
      for (let i = 0; zb < 14; i++) { const d = 5 + K.hash(i, 5) * 3, h = 7 + Math.floor(K.hash(i, 6) * 3) * 3; building(bld, 21.5, zb + d / 2, 8, d, h, '-x', 200 + i, glowB); zb += d + 0.2; }
      // igreja de duas torres no fundo esquerdo
      bld.box(9, 11, 12, [-26, 5.5, -24], PAL.whitewash, { amt: 0.4 });
      bld.cone(7.5, 3, 4, [-26, 12.5, -24], PAL.roof, { rot: [0, Math.PI / 4, 0], scale: [0.9, 1, 1.2] });
      for (const tx of [-29, -23]) { bld.box(3, 17, 3, [tx, 8.5, -18.5], PAL.whitewash, { amt: 0.4 }); bld.cone(2.3, 3.2, 4, [tx, 18.6, -18.5], '#7f9aa3', { rot: [0, Math.PI / 4, 0] }); glowB.box(0.9, 1.6, 0.1, [tx, 13.5, -16.95], '#ffd48a', { shade: 0 }); }
      const slope = (zz) => K.lerp(0, WATER_Y + 1.5, K.clamp((-zz - 20.5) / 8));
      for (let row = 0; row < 3; row++) for (let i = -8; i <= 8; i++) {
        const zz = -23.5 - row * 3.8, yy = slope(zz), x = i * 6.5 + (row % 2) * 3.2;
        if (row === 0 && x < -19) continue;
        const h = 4 + Math.floor(K.hash(i, row + 9) * 3) * 2.5;
        building(bld, x, zz, 5.2, 3.2, h, 'z', 300 + row * 40 + i, glowB);
      }
      scene.add(bld.mesh());
      const winMat = new THREE.MeshStandardMaterial({ vertexColors: true, color: '#000', emissive: '#ffffff', emissiveIntensity: 0, flatShading: true });
      winMat.onBeforeCompile = (sh) => { sh.fragmentShader = sh.fragmentShader.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n totalEmissiveRadiance = vColor.rgb * 2.1;'); };
      scene.add(new THREE.Mesh(glowB.geo(), winMat));
      scene.add(LP.ground({ x0: -90, x1: 90, z0: -38, z1: -19, n: 40, m: 12, h: (x, zz) => slope(zz) - 0.6, col: (x, zz, y) => (y > -4 ? '#384434' : '#46444a'), seed: 8 }));
      scene.add(LP.ground({ x0: -220, x1: 220, z0: -260, z1: -36, n: 50, m: 40, h: () => WATER_Y, col: () => '#1d3c5a', seed: 9, mat: new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 0.25, metalness: 0.1 }) }));
      // postes de luz quente no estacionamento
      for (const [x, zz] of [[-13.5, -1], [13.5, -1], [-13.5, 9], [13.5, 9], [0, -15]]) {
        const pb = B(480 + x + zz); pb.cyl(0.07, 0.09, 5.6, 6, [x, 2.8, zz], PAL.iron, { amt: 0.2 }); pb.box(0.8, 0.12, 0.3, [x + (x > 0 ? -0.35 : 0.35), 5.6, zz], PAL.iron, { amt: 0.2 }); scene.add(pb.mesh());
        const bulb = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.06, 0.22), glowMat('#ffc070', 5)); bulb.position.set(x + (x > 0 ? -0.45 : 0.45), 5.52, zz); scene.add(bulb);
        const l = new THREE.PointLight('#ffb460', 34, 24, 1.8); l.position.set(x + (x > 0 ? -0.45 : 0.45), 5.2, zz); scene.add(l);
      }

      // 6) Cruz luminosa e feixe vertical sobre o estacionamento (C05 final: 48.85–50.688 s)
      const p2Group = new THREE.Group(); p2Group.visible = false; scene.add(p2Group);
      {
        const cm = glowMat('#ffb340', 6);
        const cv = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.04, 1.05), cm); cv.position.set(0, 0.8, -1.6); p2Group.add(cv);
        const ch = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.04, 0.16), cm); ch.position.set(0, 0.8, -1.85); p2Group.add(ch);
        const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.72, 4.2, 8, 1, true), new THREE.MeshBasicMaterial({ color: '#ffb84d', transparent: true, opacity: 0.36, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
        beam.position.set(0, -1.0, -1.6); p2Group.add(beam);
        const bRing = new THREE.Mesh(new THREE.RingGeometry(0.6, 0.95, 16), new THREE.MeshBasicMaterial({ color: '#ffc055', transparent: true, opacity: 0.8, side: THREE.DoubleSide, toneMapped: false }));
        bRing.rotation.x = -Math.PI / 2; bRing.position.set(0, -2.92, -1.6); p2Group.add(bRing);
        const p2L = new THREE.PointLight('#ffb84d', 45, 18, 1.5); p2L.position.set(0, 0.5, -1.6); p2Group.add(p2L);
      }

      // 7) Contorno da planta da cidade sobre o asfalto que se apaga na chuva (C03: 29.8–33.2 s)
      const mapOutGroup = new THREE.Group(); mapOutGroup.visible = false; scene.add(mapOutGroup);
      const mapOutMat = new THREE.MeshBasicMaterial({ color: '#fff2d0', transparent: true, opacity: 0, toneMapped: false });
      {
        const lines = [[-6.5, -4, 0.08, 8.2], [6.5, -4, 0.08, 8.2], [0, -8.1, 13.1, 0.08], [0, 0.1, 13.1, 0.08],
          [-13, -4, 0.05, 16], [13, -4, 0.05, 16], [0, -12, 26, 0.05], [0, 4, 26, 0.05]];
        for (const [x, z, w, d] of lines) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, 0.02, d), mapOutMat); m.position.set(x, 0.03, z); mapOutGroup.add(m); }
      }

      // chuva na zona P
      const rainN = 900, rain = new THREE.InstancedMesh(new THREE.BoxGeometry(0.01, 0.46, 0.01), new THREE.MeshBasicMaterial({ color: '#cfd9f0', transparent: true, opacity: 0.24, depthWrite: false }), rainN);
      const rr = K.rng(909), M4 = new THREE.Matrix4(), Z4 = new THREE.Matrix4().makeScale(0, 0, 0), rpos = [];
      for (let i = 0; i < rainN; i++) rpos.push([(rr() - 0.5) * 34, rr() * 18, -14 + rr() * 34, rr()]);
      rain.frustumCulled = false; scene.add(rain);

      // ================================================================ ZONA M: MESA DE PESQUISA + PLANTA BELLIN 1764 + LUPA + CRUZ & Y (x = 400)
      const deskG = new THREE.Group(); scene.add(deskG);
      {
        const b = B(700);
        // sala escura quente de arquivo + mesa de madeira escura
        b.box(10, 0.08, 6, [MX, 0.75, 0], ['#3c2519', '#4a2e20'], { amt: 0.5, seg: 4 });
        b.box(10, 5.0, 0.25, [MX, 2.5, -2.5], '#231c1a', { amt: 0.4 });
        // pilha de pastas/livros na lateral esquerda da mesa
        b.box(0.42, 0.06, 0.56, [MX - 1.15, 0.82, -0.25], '#6b3328', { amt: 0.4, rot: [0, 0.14, 0] });
        b.box(0.40, 0.055, 0.54, [MX - 1.14, 0.88, -0.24], '#4a5a6a', { amt: 0.4, rot: [0, -0.06, 0] });
        b.box(0.36, 0.03, 0.48, [MX - 1.12, 0.925, -0.22], '#e6d8b8', { amt: 0.3, rot: [0, 0.08, 0] });
        // luminária metálica de mesa à esquerda
        b.cyl(0.14, 0.18, 0.05, 8, [MX - 1.05, 0.81, 0.35], '#2c3038', { amt: 0.3 });
        b.cyl(0.02, 0.02, 0.62, 6, [MX - 1.05, 1.12, 0.35], '#c9a050', { amt: 0.3, rot: [0, 0, -0.18] });
        b.cone(0.22, 0.16, 8, [MX - 0.86, 1.38, 0.32], '#1d4d3e', { amt: 0.4, rot: [0, 0, -0.45] });
        // lápis ao lado direito
        b.cyl(0.008, 0.008, 0.24, 5, [MX + 1.02, 0.80, 0.22], '#d9a441', { rot: [Math.PI / 2, 0, 0.45] });
        deskG.add(b.mesh());
        // lâmpada emissiva + Spot quente calibrado (sem estourar o papel sépia!)
        const lampBulb = new THREE.Mesh(new THREE.IcosahedronGeometry(0.065, 0), glowMat('#ffcf80', 2.4));
        lampBulb.position.set(MX - 0.82, 1.33, 0.32); deskG.add(lampBulb);
        const deskSpot = K.spot(S, { pos: [MX - 0.78, 1.55, 0.38], target: [MX + 0.05, MAPY, 0.0], color: '#ffcf92', power: 2.8, angle: 0.9, penumbra: 0.85, soft: 0.18, mapSize: 2048, far: 10 });
        void deskSpot;
        const deskFill = new THREE.PointLight('#ffe0b8', 0.55, 8, 1.6); deskFill.position.set(MX + 0.5, 2.0, 0.7); deskG.add(deskFill);
      }

      // Textura da planta real de Salvador 1764 (Bellin) + cruz e letra Y desenhadas a tinta fina
      const bellinTex = K.canvasTex(2048, 1266, (c, w, h) => {
        c.fillStyle = '#c8b28c'; c.fillRect(0, 0, w, h);
        const im = window.__bellin;
        if (im && im.width) {
          // Recorte suave tirando apenas a margem externa crua, mantendo legenda + planta inteira de Bellin 1764
          const sx = im.width * 0.032, sy = im.height * 0.068, sw = im.width * 0.925, sh = im.height * 0.805;
          c.filter = 'contrast(1.28) brightness(0.84) sepia(0.22)';
          c.drawImage(im, sx, sy, sw, sh, 0, 0, w, h);
          c.filter = 'none';
        }
        // vinheta suave de papel envelhecido
        const gr = c.createRadialGradient(w / 2, h / 2, h * 0.28, w / 2, h / 2, w * 0.68);
        gr.addColorStop(0, 'rgba(255,248,230,0)'); gr.addColorStop(1, 'rgba(65,38,18,0.45)');
        c.fillStyle = gr; c.fillRect(0, 0, w, h);
        // pequena cruz desenhada à mão + letra Y no ponto de Campo da Pólvora (CROSS_U, CROSS_V)
        const cx = CROSS_U * w, cy = CROSS_V * h;
        const mA = window.__markA ?? 0.96;   // Short SH1: a ~30% antes de "cruz"/"letra Y"
        c.strokeStyle = `rgba(30,14,6,${mA})`; c.lineWidth = 5.5; c.lineCap = 'round';
        c.beginPath(); c.moveTo(cx, cy - 26); c.lineTo(cx, cy + 26); c.moveTo(cx - 18, cy - 8); c.lineTo(cx + 18, cy - 8); c.stroke();
        c.font = 'italic 700 40px "Playfair"'; c.fillStyle = `rgba(30,14,6,${mA})`; c.textAlign = 'left'; c.textBaseline = 'middle';
        c.fillText('Y', cx + 24, cy + 2);
      });
      const mapPlaneMat = new THREE.MeshStandardMaterial({ map: bellinTex, roughness: 0.92, metalness: 0.0, color: '#cbb796' });
      const mapGroup = new THREE.Group(); mapGroup.position.set(MX, MAPY, 0); deskG.add(mapGroup);
      {
        const mp = new THREE.Mesh(new THREE.PlaneGeometry(MAPW, MAPH, 16, 10), mapPlaneMat);
        mp.rotation.x = -Math.PI / 2; mp.receiveShadow = true; mapGroup.add(mp);
        // bastão de rolo fino na borda esquerda
        const rb = B(710); rb.cyl(0.018, 0.018, MAPH + 0.04, 8, [-MAPW / 2, 0.014, 0], '#5a3a26', { rot: [Math.PI / 2, 0, 0] });
        mapGroup.add(rb.mesh());
      }

      // Cruz + letra Y emissivas em âmbar nítido (sem estourar o bloom)
      const crossGlowMat = new THREE.MeshBasicMaterial({ color: '#e87818', transparent: true, opacity: 0, depthWrite: false, toneMapped: true });
      const crossGlowG = new THREE.Group(); crossGlowG.position.set(CROSS_W[0], MAPY + 0.008, CROSS_W[2]); deskG.add(crossGlowG);
      {
        const v = new THREE.Mesh(new THREE.BoxGeometry(0.0065, 0.002, 0.040), crossGlowMat); crossGlowG.add(v);
        const h = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.002, 0.0065), crossGlowMat); h.position.z = -0.007; crossGlowG.add(h);
        // letra Y estilizada em 3 barrinhas luminosas ao lado da cruz
        const y1 = new THREE.Mesh(new THREE.BoxGeometry(0.005, 0.002, 0.017), crossGlowMat); y1.position.set(0.025, 0, -0.007); y1.rotation.y = 0.52; crossGlowG.add(y1);
        const y2 = new THREE.Mesh(new THREE.BoxGeometry(0.005, 0.002, 0.017), crossGlowMat); y2.position.set(0.034, 0, -0.007); y2.rotation.y = -0.52; crossGlowG.add(y2);
        const y3 = new THREE.Mesh(new THREE.BoxGeometry(0.005, 0.002, 0.018), crossGlowMat); y3.position.set(0.0295, 0, 0.009); crossGlowG.add(y3);
        // anel luminoso fino ao redor da marca
        const ring = new THREE.Mesh(new THREE.RingGeometry(0.042, 0.048, 28), crossGlowMat); ring.rotation.x = -Math.PI / 2; ring.position.set(0.012, 0.001, 0); crossGlowG.add(ring);
      }
      const crossPt = new THREE.PointLight('#ff9828', 0, 1.5, 2.0); crossPt.position.set(CROSS_W[0], MAPY + 0.09, CROSS_W[2]); deskG.add(crossPt);

      // Lupa metálica de latão que desliza sobre a planta até enquadrar a cruz + Y
      const loupe = new THREE.Group(); deskG.add(loupe);
      {
        const lb = B(720);
        // aro de latão em 16 segmentos + cabo de madeira
        for (let i = 0; i < 16; i++) {
          const a = (i / 16) * Math.PI * 2;
          lb.box(0.046, 0.024, 0.014, [Math.cos(a) * 0.115, 0.014, Math.sin(a) * 0.115], '#b88636', { rot: [0, -a + Math.PI / 2, 0], amt: 0.35 });
        }
        lb.cyl(0.016, 0.022, 0.22, 7, [0.18, 0.016, 0.18], '#4c2c1c', { rot: [Math.PI / 2, 0, -Math.PI / 4], amt: 0.4 });
        loupe.add(lb.mesh());
        const glass = new THREE.Mesh(new THREE.CircleGeometry(0.108, 24), new THREE.MeshStandardMaterial({ color: '#e8f0f6', transparent: true, opacity: 0.08, roughness: 0.05, metalness: 0.1 }));
        glass.rotation.x = -Math.PI / 2; glass.position.y = 0.016; loupe.add(glass);
      }

      // Malha moderna de ruas e prédios em azul-gelo nítido subindo sobre o mapa de Bellin (C05: 43.0–47.5 s)
      const modGrid = new THREE.Group(); modGrid.position.set(MX, MAPY + 0.005, 0); deskG.add(modGrid);
      const modLineMat = new THREE.MeshBasicMaterial({ color: '#9ec5f0', transparent: true, opacity: 0, toneMapped: true });
      const modBlocks = [];
      {
        const r = K.rng(750);
        for (let i = -5; i <= 5; i++) {
          const l1 = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.003, 0.004), modLineMat); l1.position.set(0.06, 0.002, i * 0.075); modGrid.add(l1);
          const l2 = new THREE.Mesh(new THREE.BoxGeometry(0.004, 0.003, 0.78), modLineMat); l2.position.set(0.06 + i * 0.105, 0.002, 0); modGrid.add(l2);
        }
        for (let i = 0; i < 36; i++) {
          const bx = -0.42 + r() * 0.96, bz = -0.32 + r() * 0.64, bh = 0.025 + r() * 0.065;
          const m = new THREE.Mesh(new THREE.BoxGeometry(0.04 + r() * 0.05, bh, 0.035 + r() * 0.045), new THREE.MeshStandardMaterial({ color: '#84acd8', emissive: '#5a8cc4', emissiveIntensity: 0.15, transparent: true, opacity: 0, flatShading: true }));
          m.position.set(bx, bh / 2, bz); modGrid.add(m); modBlocks.push({ m, bh, delay: r() * 1.4 });
        }
      }

      // ================================================================ INTERPOLADORES E UPDATE
      const P = {};
      for (const z of ['J', 'S', 'P', 'M', 'P2']) { P[z] = K.mpath(CAM[z]); P[z + 'A'] = K.mpath(CAM[z + 'A']); }
      const _c = new THREE.Vector3(), _p = new THREE.Vector3(), _q = new THREE.Quaternion(), _s = new THREE.Vector3();

      window.__B01 = { carMesh, mover, heroCar, tlCars, bellinTex, glowMat, B, LP, PAL, p2Group, mapOutGroup, mapOutMat, sky, sun, skyL, frontBlock, coreGroup, subFloor, topSlabMat, ptsMesh, rain, rul3, moon };
      return {
        update(t) {
          const z = zoneOf(t);
          const p = P[z](t), a = P[z + 'A'](t);
          const fov = z === 'M' ? 38 : z === 'S' ? 48 : 44;
          const aper = z === 'M' ? 0.004 : z === 'J' ? 0.02 : 0.012;
          K.look(camera, p, a, fov); K.focus(camera, a, aper);
          sky.position.copy(camera.position);

          // Luz / céu / névoa por zona (inclui time-lapse dia↔noite em 8.74–12.0 s!)
          const uSky = sky.material.uniforms;
          if (z === 'J') {
            uSky.top.value.set('#284654'); uSky.mid.value.set('#648f96'); uSky.low.value.set('#a8c4c2');
            scene.fog.color.set('#7aa3a6'); scene.fog.near = 12; scene.fog.far = 52;
            sun.color.set('#ffe6bd'); sun.intensity = 2.6; sun.target.position.set(JX, 1, -8); sun.position.set(JX - 24, 24, -18);
            skyL.color.set('#a8d8e6'); skyL.intensity = 1.0; moon.visible = false;
          } else if (z === 'S') {
            uSky.top.value.set('#0b2436'); uSky.mid.value.set('#0f384e'); uSky.low.value.set('#081926');
            scene.fog.color.set('#0e3246'); scene.fog.near = 6; scene.fog.far = 36;
            sun.color.set('#7be0f2'); sun.intensity = 1.6; sun.target.position.set(SX, 0, -4); sun.position.set(SX + 8, 30, -6);
            skyL.color.set('#44a5c2'); skyL.intensity = 0.7; moon.visible = false;
          } else if (z === 'M') {
            uSky.top.value.set('#141010'); uSky.mid.value.set('#1e1614'); uSky.low.value.set('#120e0d');
            scene.fog.color.set('#1a1412'); scene.fog.near = 6; scene.fog.far = 28;
            sun.color.set('#ffd090'); sun.intensity = 0.15; sun.target.position.set(MX, MAPY, 0); sun.position.set(MX - 6, 10, 4);
            skyL.color.set('#807065'); skyL.intensity = 0.15; moon.visible = false;
          } else {
            // Zona P e P2: noite chuvosa, com 2 ciclos rápidos de dia↔noite no time-lapse (8.74–12.0 s)
            const tlEnv = K.smooth(8.70, 9.10, t) * (1 - K.smooth(11.40, 11.95, t));
            const dayK = tlEnv * Math.pow(0.5 - 0.5 * Math.cos((t - 8.70) * 3.85), 1.3);
            uSky.top.value.set('#0e1630').lerp(C('#60a4d0'), dayK);
            uSky.mid.value.set('#223056').lerp(C('#f0caa4'), dayK);
            uSky.low.value.set('#37466e').lerp(C('#f8ddc0'), dayK);
            scene.fog.color.set('#212a4a').lerp(C('#ebd0b4'), dayK);
            scene.fog.near = 55; scene.fog.far = 300;
            sun.color.set('#a2bcff').lerp(C('#ffda9e'), dayK);
            sun.intensity = K.lerp(1.0, 4.0, dayK);
            sun.target.position.set(0, 0, -4); sun.position.set(K.lerp(18, -32, dayK), K.lerp(36, 22, dayK), -30);
            skyL.color.set('#6d85c8').lerp(C('#b2d0ff'), dayK); skyL.intensity = K.lerp(0.55, 1.0, dayK);
            moon.visible = dayK < 0.25;
          }

          // Zona S: bolhas e onda da superfície
          if (z === 'S') {
            const bInst = bubbles[0];
            for (let i = 0; i < bData.length; i++) {
              const d = bData[i], y = ((d[1] + (t - 2.5) * 2.4 * d[3]) % 9.2);
              K.place(bInst, i, [d[0] + Math.sin(t * 3 + i) * 0.14, y, d[2]], [0, t + i, 0], d[3]);
            }
            bInst.instanceMatrix.needsUpdate = true;
          }

          // Zona P e P2: carros, corte raio-X 3D, régua 3 m, silhuetas, 450 pontos, fechamento
          if (z === 'P' || z === 'P2') {
            // carro passando em C01 (4.34–6.9 s)
            mover.visible = t >= 4.30 && t <= 7.20;
            mover.position.x = K.lerp(-14.5, 15.5, K.clamp((t - 4.34) / 2.6));
            // time-lapse dos carros entrando e saindo (8.74–12.0 s)
            const inTL = t > 8.70 && t < 12.10;
            tlCars.forEach((d) => {
              if (inTL) {
                const cyc = ((t - 8.70) * 0.95 + d.ph) % 1;
                const offsetZ = cyc < 0.25 ? K.lerp(5.8, 0, K.ease.out(cyc / 0.25)) : cyc < 0.72 ? 0 : K.lerp(0, 5.8, K.ease.in((cyc - 0.72) / 0.28));
                d.m.position.set(d.x, 0, d.z + offsetZ); d.m.visible = true;
              } else {
                d.m.position.set(d.x, 0, d.z);
                // deixa apenas os carros laterais quando o raio-X abre o centro (para nunca bloquear a leitura)
                d.m.visible = d.keep || t < 14.4;
              }
            });
            heroCar.visible = true;
            heroHead.intensity = K.smooth(11.6, 12.2, t) * (1 - K.smooth(14.5, 15.3, t)) * 120;

            // Abertura em Raio-X 3D:
            // Abre de 14.40 a 16.00 s; permanece aberto até 29.80 s; fecha de 29.80 a 32.00 s; reabre rápido em P2 (48.85–50.688 s)!
            const openX = z === 'P2'
              ? K.smooth(48.80, 49.40, t)
              : K.smooth(14.35, 15.85, t) * (1 - K.smooth(29.80, 31.85, t));
            frontBlock.position.y = -4.2 * K.ease.inOut(openX);
            frontBlock.visible = openX < 0.98;
            // núcleo interno de entulho/areia recua para revelar a cavidade de 3 m
            coreGroup.position.z = -5.4 * K.ease.inOut(openX);
            coreGroup.scale.y = Math.max(0.001, 1 - openX * 0.96);
            coreGroup.visible = openX < 0.95;

            // Laje de asfalto superior vira semi-translúcida em C03 (21.5–30.2 s) para ver o retângulo do estacionamento acima dos 100 mil pontos
            const glassK = K.smooth(21.2, 22.8, t) * (1 - K.smooth(29.8, 31.4, t));
            topSlabMat.opacity = K.lerp(1.0, 0.28, glassK);

            // Régua de 3 metros + linha luminosa descendo sincronizada com "cerca de três metros" (16.2–18.4 s)
            const rulK = K.smooth(15.6, 17.6, t) * (1 - K.smooth(21.2, 22.2, t));
            rul3.visible = rulK > 0.01;
            rul3.position.y = K.lerp(2.4, 0.02, K.ease.out(K.clamp((t - 15.6) / 1.8)));
            const scanU = K.clamp((t - 15.2) / 2.35);
            scanLine.position.y = K.lerp(0.0, -3.0, K.ease.out(scanU));
            scanLineMat.opacity = K.smooth(14.5, 15.2, t) * (1 - K.smooth(21.0, 22.0, t)) * 0.95;
            depthLine.material.opacity = K.smooth(17.35, 17.75, t) * (1 - K.smooth(21.2, 22.2, t)) * 0.9;
            if (window.__noRuler) { rul3.visible = false; scanLineMat.opacity = 0; depthLine.material.opacity = 0; }

            // Iluminação quente do corte raio-X
            const xl = openX * (z === 'P2' ? 1.1 : 1.0);
            xLight1.intensity = 28 * xl; xLight2.intensity = 22 * xl; xLight3.intensity = 22 * xl;

            // Covas rasas surgindo no solo escuro em C03 (21.1–31.0 s)
            for (const gm of graveMounds) {
              const s = t > 20.9 && t < 31.5 ? K.clamp(K.spring(t - gm.t0, 2.3, 0.55)) * (1 - K.smooth(30.0, 31.2, t)) : 0;
              gm.m.visible = s > 0.01; gm.m.scale.set(1, Math.max(0.001, s), 1);
            }
            // Silhuetas caminhando em C03 (23.2–30.2 s)
            const figVis = t > 23.0 && t < 30.6;
            const figFade = K.smooth(23.0, 23.8, t) * (1 - K.smooth(29.4, 30.5, t));
            walkFigs.forEach((wf) => {
              wf.f.g.visible = figVis;
              if (!figVis) return;
              const x = wf.x0 + (t - 23.0) * 0.52;
              const step = Math.sin((t - 23.0) * 4.5 + wf.ph);
              wf.f.g.position.set(x, -3.0 + Math.abs(step) * 0.03, wf.z0);
              wf.f.armL.rotation.x = step * 0.28; wf.f.armR.rotation.x = -step * 0.28;
              wf.f.g.scale.setScalar(0.88 * Math.max(0.01, figFade));
            });

            // 450 pontos de luz quentes ("até cem mil pessoas": 25.6–31.8 s)
            const ptsOn = t > 25.5 && t < 32.0;
            ptsMesh.visible = ptsOn;
            if (ptsOn) {
              const closeFade = 1 - K.smooth(29.8, 31.7, t);
              for (let i = 0; i < NPTS; i++) {
                const d = ptsData[i];
                const born = K.clamp((t - d[3]) / 0.35);
                const pulse = 0.78 + 0.22 * Math.sin(t * 3.8 + d[4]);
                const sc = d[5] * K.ease.out(born) * closeFade * pulse;
                if (sc < 0.01) ptsMesh.setMatrixAt(i, Z4);
                else { _p.set(d[0], d[1] + Math.sin(t * 1.4 + d[4]) * 0.08, d[2]); _q.identity(); _s.setScalar(sc); ptsMesh.setMatrixAt(i, M4.compose(_p, _q, _s)); }
              }
              ptsMesh.instanceMatrix.needsUpdate = true;
            }

            // Contorno do mapa sobre o asfalto que se apaga na chuva (30.2–33.6 s)
            const outA = K.smooth(30.0, 31.2, t) * (1 - K.smooth(32.0, 33.4, t));
            mapOutGroup.visible = outA > 0.01; mapOutMat.opacity = outA * 0.8;

            // Cruz + feixe vertical em P2 (48.85–50.688 s)
            p2Group.visible = z === 'P2';
            if (z === 'P2') {
              const k2 = K.smooth(48.85, 49.55, t);
              p2Group.scale.set(1, Math.max(0.01, k2), 1);
            }

            // Chuva na zona P (desliga no pico diurno do time-lapse)
            const rainOn = !(t > 9.1 && t < 11.6);
            rain.visible = rainOn;
            if (rainOn) {
              _c.copy(camera.position);
              for (let i = 0; i < rainN; i++) {
                const r = rpos[i], y = ((r[1] - (window.__rainT ?? t) * 10 - r[3] * 18) % 18 + 18) % 18 - 1.5;
                const near = (r[0] - _c.x) ** 2 + (y - _c.y) ** 2 + (r[2] - _c.z) ** 2 < 2.2;
                const below = y < 0.05;
                if (near || below) rain.setMatrixAt(i, Z4); else { M4.makeTranslation(r[0], y, r[2]); rain.setMatrixAt(i, M4); }
              }
              rain.instanceMatrix.needsUpdate = true;
            }
          } else {
            rain.visible = false;
            ptsMesh.visible = false;
            p2Group.visible = false;
          }

          // Zona M: mesa noturna, mapa Bellin 1764 deslizando/desenrolando, lupa + cruz/Y, malha moderna crescendo e apagando
          if (z === 'M') {
            const unroll = K.ease.out(K.clamp((t - 35.6) / 1.55));
            mapGroup.scale.set(Math.max(0.05, unroll), 1, 1);
            mapGroup.position.x = MX - MAPW * 0.5 * (1 - unroll);
            // lupa desliza da direita inferior até enquadrar a cruz e letra Y (38.2–40.3 s), recua quando a malha sobe (43.2–44.4 s)
            const lpIn = K.ease.inOut(K.clamp((t - 38.0) / 2.1));
            const lpOut = K.ease.inOut(K.clamp((t - 43.1) / 1.2));
            const lx = K.lerp(K.lerp(MX + 0.65, CROSS_W[0] + 0.01, lpIn), MX + 0.72, lpOut);
            const lz = K.lerp(K.lerp(0.38, CROSS_W[2] + 0.01, lpIn), 0.36, lpOut);
            loupe.position.set(lx, MAPY + 0.025 + Math.sin(t * 2) * 0.004, lz);
            loupe.rotation.y = K.lerp(-0.4, 0.12, lpIn);
            // brilho âmbar da cruz + Y: acende nítido em 40.14 s ("cruz"), brilha mais forte em 47.4 s ("única marca")
            const cOn = K.smooth(39.95, 40.45, t);
            const cBoost = 1.0 + 0.9 * K.smooth(47.2, 48.0, t);
            crossGlowMat.opacity = Math.min(1, cOn * 0.96);
            crossGlowMat.color.setRGB(1.15 * cBoost, 0.48 * cBoost, 0.08 * cBoost);
            crossPt.intensity = cOn * 0.22 * cBoost;
            // malha azul-gelo moderna crescendo sobre o mapa (43.0–46.4 s) e apagando em 47.0–47.7 s
            const gIn = K.smooth(43.0, 44.5, t);
            const gOut = 1 - K.smooth(46.9, 47.6, t);
            const gA = gIn * gOut;
            modGrid.visible = gA > 0.01;
            modLineMat.opacity = gA * 0.82;
            modBlocks.forEach((b) => {
              const u = K.ease.out(K.clamp((t - 43.2 - b.delay) / 1.2)) * gOut;
              b.m.scale.y = Math.max(0.001, u);
              b.m.position.y = (b.bh * u) / 2;
              b.m.material.opacity = u * 0.78;
            });
            // escurece o papel ao redor em "uma única marca num mapa" (47.1–48.8 s) para a cruz brilhar sozinha
            const dim = K.smooth(47.1, 48.0, t);
            mapPlaneMat.color.set('#cbb796').lerp(C('#38291e'), dim);
          }
        },

        overlay(ctx, t, W, H) {
          // 1) Marcador de profundidade na lateral esquerda durante o corte raio-X (16.4–21.2 s)
          if (t >= 16.3 && t <= 21.3 && !window.__noRuler) {
            const a = K.smooth(16.3, 16.75, t) * (1 - K.smooth(20.6, 21.3, t));
            const prog = K.ease.out(K.clamp((t - 16.4) / 1.45));
            const meters = (prog * 3.0).toFixed(1).replace('.', ',');
            ctx.save(); ctx.globalAlpha = a;
            const x = W * 0.065, yTop = H * 0.24, yBot = H * 0.74, yCur = K.lerp(yTop, yBot, prog);
            ctx.strokeStyle = 'rgba(255,184,77,0.45)'; ctx.lineWidth = 3;
            ctx.beginPath(); ctx.moveTo(x, yTop); ctx.lineTo(x, yBot); ctx.stroke();
            ctx.strokeStyle = '#ffbe55'; ctx.lineWidth = 6;
            ctx.beginPath(); ctx.moveTo(x, yTop); ctx.lineTo(x, yCur); ctx.stroke();
            ctx.fillStyle = '#ffbe55'; ctx.beginPath(); ctx.arc(x, yCur, 9, 0, 7); ctx.fill();
            const fs = Math.round(H * 0.058);
            ctx.font = `400 ${fs}px "Anton"`; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
            ctx.shadowColor = 'rgba(0,0,0,0.85)'; ctx.shadowBlur = 14;
            ctx.fillStyle = '#fff3d6';
            ctx.fillText(`-${meters} M`, x + 22, yCur);
            if (prog > 0.85) {
              const fs2 = Math.round(H * 0.026);
              ctx.font = `600 ${fs2}px "Inter"`; ctx.fillStyle = '#ffc973';
              ctx.fillText('ABAIXO DO ASFALTO', x + 22, yCur + fs * 0.65);
            }
            ctx.restore();
          }

          // 2) Marco tipográfico "ATÉ 100 MIL?" em C03 (27.65–30.4 s)
          if (t >= 27.60 && t <= 30.50) {
            const a = K.smooth(27.60, 27.95, t) * (1 - K.smooth(29.75, 30.45, t));
            const k = K.ease.out(K.clamp((t - 27.60) / 0.45));
            ctx.save(); ctx.globalAlpha = a;
            const fs = Math.round(H * 0.115), cy = H * 0.20 + (1 - k) * 26;
            ctx.font = `400 ${fs}px "Anton"`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
            ctx.shadowColor = 'rgba(0,0,0,0.92)'; ctx.shadowBlur = 32;
            ctx.fillStyle = '#ffd27a';
            ctx.fillText('ATÉ 100 MIL?', W / 2, cy);
            const fs2 = Math.round(H * 0.026);
            ctx.font = `600 ${fs2}px "Inter"`;
            const sub = 'ESTIMATIVA DE PESQUISADORES', sw = ctx.measureText(sub).width + 36;
            ctx.shadowBlur = 0; ctx.fillStyle = 'rgba(16,18,28,0.78)';
            ctx.fillRect(W / 2 - sw / 2, cy + fs * 0.48, sw, fs2 * 1.55);
            ctx.fillStyle = '#f5ead4';
            ctx.fillText(sub, W / 2, cy + fs * 0.48 + fs2 * 0.78);
            ctx.restore();
          }

          // 3) Realce sutil da lupa / legenda "CRUZ + Y" no zoom da planta Bellin 1764 (40.1–42.7 s)
          if (t >= 40.05 && t <= 42.85) {
            const a = K.smooth(40.05, 40.40, t) * (1 - K.smooth(42.20, 42.85, t));
            ctx.save(); ctx.globalAlpha = a;
            const fs = Math.round(H * 0.036);
            ctx.font = `400 ${fs}px "Anton"`; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
            ctx.shadowColor = 'rgba(0,0,0,0.8)'; ctx.shadowBlur = 12;
            ctx.fillStyle = '#ffb84d'; ctx.fillRect(W * 0.06, H * 0.85 - fs * 0.9, 8, fs * 1.05);
            ctx.fillStyle = '#fff4dc'; ctx.fillText('PLANTA DE SALVADOR · SÉCULO XVIII', W * 0.06 + 24, H * 0.85);
            ctx.restore();
          }

          // 4) Flash quente rápido na fusão mesa -> estacionamento (48.72–49.05 s)
          if (t >= 48.70 && t <= 49.08) {
            const f = 1 - Math.abs(t - 48.85) / 0.20;
            if (f > 0) { ctx.save(); ctx.globalAlpha = f * 0.72; ctx.fillStyle = '#ffb84d'; ctx.fillRect(0, 0, W, H); ctx.restore(); }
          }
        },
      };
    },

    sound(k) {
      const EV = []; window.__events = EV;
      const ev = (t, kind, note, o = {}) => EV.push(Object.assign({ t: +t.toFixed(2), kind, reason: `scene:B01@${t.toFixed(2)}`, note }, o));
      window.__leito = 'steady rain falling on wet city asphalt at night';
      window.__leitoEnv = [
        [0.0, 0.45, 0], [2.4, 0.45, 0], [2.6, 0.35, 1], [4.2, 0.35, 1],
        [4.4, 1.0, 0], [14.2, 0.95, 0], [15.5, 0.65, 1], [19.2, 0.85, 1], [20.9, 0.65, 1],
        [29.8, 0.95, 0], [33.0, 1.0, 0], [34.5, 0.95, 0],
        [34.8, 0.25, 1], [48.7, 0.25, 1], [49.0, 0.85, 0], [DUR, 0.85, 0],
      ];
      k.play('wind', 0, { dur: DUR, gain: 0.14 });
      k.noise(0, { dur: DUR, color: 'pink', filter: 'highpass', f: 1700, a: 0.4, hold: DUR - 0.8, gain: 0.05, bus: 'amb' });

      // C01: mata -> fundo do mar -> corte seco no estacionamento molhado
      k.noise(0.1, { dur: 2.3, color: 'pink', filter: 'bandpass', f: 1100, a: 0.2, hold: 1.6, gain: 0.12, bus: 'amb' });
      ev(0.15, 'ambient', 'folhagem e vento na mata', { som: 'dense forest wind and rustling leaves', som_dur: 2.3, som_inicio: true });
      k.play('whoosh', 2.48, { dur: 0.7, gain: 0.55 });
      ev(2.50, 'whoosh', 'mergulho no fundo do mar', { som: 'submerged underwater plunge and muffled water surge', som_dur: 1.8 });
      k.play('impact', 4.34, { gain: 1.2, f: 86 }); k.play('thud', 4.34, { gain: 1.1, f: 74 });
      ev(4.34, 'impact', 'corte seco no estacionamento molhado', { som: 'a heavy low cinematic bass impact drum hit', som_ganho: 3.8 });
      k.play('car', 5.65, { dur: 2.1, gain: 0.55, pan: -0.25 });
      ev(5.85, 'rumble', 'carro passando sobre asfalto molhado', { som: 'a car passing slowly on wet asphalt at night', som_dur: 2.1, som_ganho: 2.2 });

      // C02: time-lapse carros -> fenda raio-X 3 m -> respiro 1.5
      k.play('whoosh', 8.85, { dur: 1.4, gain: 0.45 });
      ev(8.85, 'whoosh', 'time-lapse de carros estacionando', { som: 'fast city traffic whooshes in time-lapse', som_dur: 2.4 });
      k.play('thud', 14.50, { gain: 0.85, f: 72 }); k.noise(14.50, { dur: 1.5, color: 'brown', filter: 'lowpass', f: 220, a: 0.05, gain: 0.28 });
      ev(14.50, 'rumble', 'raio-X abrindo camadas de terra', { som: 'deep subterranean earth rumble tearing open', som_dur: 1.8 });
      k.play('thud', 17.50, { gain: 0.9, f: 84 });
      ev(17.50, 'thud', 'régua travando em três metros', { som: 'a deep resonant low drum hit' });
      k.play('whoosh', 19.32, { dur: 1.2, gain: 0.45 });
      k.play('thud', 19.35, { gain: 0.92, f: 56 });
      ev(19.35, 'thud', 'respiro 1.5 no corte iluminado', { som: 'sint' });

      // C03: silhuetas no solo antigo -> 100 mil pontos -> asfalto fecha -> respiro 1.5
      [23.5, 24.05, 24.6].forEach((t) => k.play('slap', t, { gain: 0.72 }));
      ev(23.50, 'slap', 'passos lentos sobre terra antiga', { som: 'slow bare footsteps walking on dark soil', som_dur: 1.8 });
      k.play('ding', 27.78, { gain: 0.75, f: 'E5' }); k.play('thud', 27.78, { gain: 0.75, f: 78 });
      ev(27.78, 'thud', 'até cem mil pessoas', { som: 'a deep resonant cinematic low pulse with subtle chime' });
      k.play('impact', 30.80, { gain: 0.82, f: 86 });
      ev(30.80, 'impact', 'asfalto fechando sobre o cemitério', { som: 'heavy earth and stone slamming shut with muffled thud' });
      k.play('whoosh', 33.15, { dur: 1.2, gain: 0.42 });
      k.play('thud', 33.20, { gain: 0.92, f: 58 });
      ev(33.20, 'thud', 'respiro 1.5 estacionamento na chuva', { som: 'sint' });

      // C04: mesa + planta 1764 desenrolando + lupa + cruz e Y
      k.play('paper', 35.95, { dur: 0.9, gain: 0.75 });
      ev(35.95, 'paper', 'planta de 1764 se desenrolando', { som: 'heavy antique parchment map unrolling on a wooden desk', som_dur: 1.1 });
      k.play('ding', 40.14, { gain: 1.15, f: 'E5' }); k.play('thud', 40.14, { gain: 1.0, f: 82 });
      ev(40.14, 'ding', 'cruz minúscula e letra Y acendendo', { som: 'a deep resonant bell chime with warm low bass pulse', som_ganho: 4.0 });

      // C05: malha moderna + duas batidas graves secas em crescendo antes do corte em CP1
      k.play('whoosh', 44.30, { dur: 1.0, gain: 0.45 });
      ev(44.30, 'whoosh', 'traçado moderno crescendo sobre a planta', { som: 'subtle crisp rising sweep over paper', som_dur: 1.1 });
      k.play('thud', 47.72, { gain: 0.88, f: 82 });
      ev(47.72, 'thud', 'primeira batida em única marca', { som: 'a deep dry cinematic drum hit' });
      k.play('impact', 49.15, { gain: 1.0, f: 68 });
      ev(49.15, 'impact', 'segunda batida em crescendo no feixe vertical', { som: 'a powerful deep cinematic bass impact' });
    },
  };
})());
