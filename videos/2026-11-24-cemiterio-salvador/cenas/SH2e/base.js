// B07 v7 — Ato 3a (385,611–446,882 s -> 61,271 s local, C26–C28).
// 3 zonas ligadas por transições suaves de névoa (J = [18.98, 40.12]):
//   C (x = 0,    0.000–18.98 s, C26): manhã nublada no estacionamento da Pupileira isolado com cones/fitas -> círculo de 12 pessoas em cerimônia inter-religiosa ao redor do retângulo demarcado -> flores e velas no asfalto -> eco sutil dos 190 anos (4 sombras de postes dos malês em 10.57–16.57, tambor para em "fuzilados" 15.61) -> [respiro 2] 16.982–18.982 s (flores diante do retângulo marcado).
//   R (x = 500,  18.98–40.12 s, C27): equipe de capa de chuva (Jeane Dias) monta estrutura metálica -> temporal desaba (23.06) sobre a lona azul esticada em um buraco do tamanho de 3 vagas de carro -> equipe cava sob água, lama e lanternas -> 4 dias vazios com cortes rítmicos ("Primeiro dia, nada." 34.89 / "Segundo, nada." 36.11 / "Terceiro." 37.02 / "Quarto." 37.63) -> [respiro 2] 38.169–40.169 s (chuva forte batendo na lona azul).
//   P (x = 1000, 40.12–61.271 s, C28): corte lateral / raio-X sob o pátio da Pupileira -> marca luminosa tracejada de 1,5 m (43.09) fica para trás ("Passaram dessa marca" 44.69) -> camadas distintas de pedra e entulho de épocas diferentes (47.83) -> cada pá desce mais fundo -> régua amarela luminosa chega a quase 3 metros (56.61) -> [respiro 2] 59.271–61.271 s.
window.PRELOAD = [
  new Promise((res) => { const s = document.createElement('script'); s.src = './qkit.js'; s.onload = res; s.onerror = res; document.head.appendChild(s); }),
];

window.STYLE = window.registerStyle((() => {
  const DUR = 61.271;
  const RX = 500, PX = 1000;
  const J = [18.98, 40.12];
  const zoneOf = (t) => (t < J[0] ? 'C' : t < J[1] ? 'R' : 'P');

  // Gatilhos exatos de media/pt-br-historia/cemiterio/blocos/B07/words.json
  const T = {
    cerimonia: 4.39,   // "cerimônia inter-religiosa"
    anos190: 10.57,    // "cento e noventa anos"
    quatro: 13.41,     // "quatro condenados dos malês"
    fuzilados: 15.61,  // "fuzilados ali perto." (tambor para!)
    resp1a: 16.982,    // [respiro 2] flores no asfalto diante do retângulo marcado
    resp1b: 18.982,
    jeane: 19.15,      // "arqueóloga Jeane Dias comandava a escavação"
    temporal: 23.06,   // "temporal."
    lona: 26.47,       // "lona esticada em um buraco do tamanho de três vagas"
    lama: 31.47,       // "água e lama"
    d1: 34.89,         // "Primeiro dia, nada."
    d2: 36.11,         // "Segundo, nada."
    d3: 37.02,         // "Terceiro."
    d4: 37.63,         // "Quarto."
    resp2a: 38.169,    // [respiro 2] chuva forte bate na lona azul
    resp2b: 40.169,
    m15: 43.09,        // "um metro e meio, no máximo"
    passaram: 44.69,   // "Passaram dessa marca. E o aterro não acabava."
    camadas: 47.83,    // "camadas de pedra e entulho jogadas em épocas diferentes"
    cadaPa: 51.69,     // "Cada pá descia mais fundo sob o pátio da Pupileira"
    m3: 56.61,         // "quase três metros de cidade soterrando o passado"
    resp3a: 59.271,    // [respiro 2] régua luminosa perto dos 3 metros
    resp3b: 61.271,
  };

  // Batidas suaves do tambor da cerimônia (4.40 até 15.20 -> PARA em "fuzilados" 15.61)
  const BEATS = [];
  for (let tb = 4.4; tb <= 15.25; tb += 0.85) BEATS.push(+tb.toFixed(2));
  const DAYS = [T.d1, T.d2, T.d3, T.d4];

  // Profundidade escavada no corte lateral (Zone P): 0.35 m -> 1.50 m (43.6) -> pausa leve -> 2.35 m (51.5) -> 2.88 m (57.2) -> 2.92 m (61.27)
  const depth = K.track([
    [J[1], 0.35],
    [43.60, 1.50, 'inOut'],
    [44.60, 1.52, 'linear'],
    [47.60, 1.95, 'inOut'],
    [51.50, 2.35, 'inOut'],
    [56.80, 2.88, 'inOut'],
    [DUR,   2.93, 'linear'],
  ]);

  const LAY = [
    { n: 'asfalto',  y0:  0.00, y1: -0.35, col: ['#3d4048', '#464b55'] },
    { n: 'entulho1', y0: -0.35, y1: -1.35, col: ['#c98d3a', '#bf8035', '#cf9748'] },
    { n: 'entulho2', y0: -1.35, y1: -2.20, col: ['#e9d6a0', '#dcc58b', '#d4c398'] },
    { n: 'entulho3', y0: -2.20, y1: -2.84, col: ['#8b755c', '#7c6750', '#998268'] },
    { n: 'terra',    y0: -2.84, y1: -6.50, col: ['#3e2518', '#4a2d1e', '#321d13'] },
  ];
  const HOLE = { x: 1.9, z0: -3.6 };

  // Iluminação por zona (manhã nublada em C, tempestade noturna em R, corte subterrâneo dramático em P)
  const LT = {
    C: { top: '#839db8', mid: '#c4d2de', low: '#e6ded2', fog: '#d9d5cc', sun: '#ffe9cc', pow: 2.55, dir: [0.62, 0.48, 0.45], env: 0.72, sky: 0.92, glow: 0.16 },
    R: { top: '#0c1226', mid: '#1b2645', low: '#2a3556', fog: '#19223c', sun: '#92b0ff', pow: 0.72, dir: [0.35, 0.85, -0.75], env: 0.44, sky: 0.42, glow: 0.0 },
    P: { top: '#090d1b', mid: '#0f162a', low: '#161f38', fog: '#0e1526', sun: '#000000', pow: 0.0,  dir: [0.20, 0.90, 0.40], env: 0.28, sky: 0.0,  glow: 0.0 },
  };
  const FOGR = { C: [55, 240], R: [36, 175], P: [16, 66] };
  const FOV  = { C: 36, R: 42, P: 38 };
  const APER = { C: 0.010, R: 0.014, P: 0.008 };
  const DIPC = '#19223c';

  // Câmera C: manhã no estacionamento -> órbita ao redor do círculo -> 4 postes sombreados ao fundo -> desce até flores + retângulo no [respiro 2]
  const CAMC = [
    [0.0,    [9.8,  4.8,  10.8]],
    [4.4,    [8.2,  3.5,   6.4]],
    [8.8,    [5.8,  2.9,  -7.2]],
    [11.2,   [3.6,  2.5,   8.8]],
    [14.6,   [2.4,  2.1,   7.2]],
    [16.8,   [1.7,  1.45,  5.0]],
    [18.98,  [0.65, 0.95,  3.55]],
  ];
  const AIMC = [
    [0.0,    [0.0,  1.0,  -1.8]],
    [4.4,    [0.0,  0.95,  0.0]],
    [8.8,    [0.0,  0.95,  0.0]],
    [11.2,   [0.0,  1.35, -2.6]],
    [14.6,   [0.0,  1.10, -1.8]],
    [16.8,   [0.0,  0.22,  0.45]],
    [18.98,  [0.0,  0.14,  0.30]],
  ];

  // Câmera R: início da escavação -> temporal -> lona sobre 3 vagas -> 4 ângulos rítmicos (DIA 1-4) -> [respiro 2] chuva na lona
  const CAMR = [
    [J[0],   [RX + 8.8, 3.2,  9.5]],
    [22.8,   [RX + 5.8, 2.8,  7.4]],
    [26.2,   [RX - 7.4, 4.4,  9.2]],
    [29.8,   [RX - 8.2, 3.6,  5.4]],
    [34.6,   [RX - 6.0, 2.0,  5.8]],
    // DIA 1 (34.89)
    [34.90,  [RX + 5.6, 1.55, 5.2]],
    [35.95,  [RX + 4.8, 1.48, 4.5]],
    // DIA 2 (36.11)
    [36.13,  [RX - 5.2, 3.5,  5.6]],
    [36.88,  [RX - 4.4, 3.1,  4.8]],
    // DIA 3 (37.02)
    [37.04,  [RX + 6.4, 2.9, -5.8]],
    [37.50,  [RX + 5.8, 2.7, -5.2]],
    // DIA 4 (37.63)
    [37.65,  [RX - 4.8, 1.55, 4.6]],
    [38.15,  [RX - 4.2, 1.75, 4.4]],
    // [respiro 2] (38.17-40.12): deslize contínuo sobre a lona azul fustigada pela chuva
    [39.2,   [RX - 1.2, 3.15, 5.6]],
    [J[1],   [RX + 2.6, 3.05, 5.2]],
  ];
  const AIMR = [
    [J[0],   [RX + 0.0, 0.8,  0.0]],
    [22.8,   [RX + 0.0, 0.9,  0.0]],
    [26.2,   [RX + 0.0, 0.7,  0.0]],
    [29.8,   [RX + 0.0, 0.4,  0.0]],
    [34.6,   [RX + 0.0, -0.3, 0.0]],
    [34.90,  [RX - 0.3, 0.3, -0.2]],
    [35.95,  [RX - 0.5, 0.1, -0.2]],
    [36.13,  [RX + 0.2, -0.8, 0.0]],
    [36.88,  [RX + 0.3, -0.9, 0.0]],
    [37.04,  [RX - 0.2, 1.1,  0.0]],
    [37.50,  [RX - 0.2, 1.0,  0.0]],
    [37.65,  [RX + 0.2, -0.4, 0.0]],
    [38.15,  [RX + 0.0, 1.4,  0.0]],
    [39.2,   [RX + 0.0, 2.15, -0.2]],
    [J[1],   [RX + 0.0, 2.05, -0.2]],
  ];

  // Câmera P: corte lateral acompanhando a descida 0.35 -> 1.5 m -> camadas -> quase 3 m -> [respiro 2] close na régua luminosa
  const CAMP = [
    [J[1],   [PX + 0.9,  0.4,  9.2]],
    [43.6,   [PX + 0.2, -1.1,  7.8]],
    [45.0,   [PX - 0.1, -1.5,  7.6]],
    [48.5,   [PX + 0.2, -2.0,  7.1]],
    [52.5,   [PX + 0.3, -2.35, 6.7]],
    [56.8,   [PX - 0.15, -2.55, 6.2]],
    [59.2,   [PX - 0.25, -2.55, 5.7]],
    [DUR,    [PX - 0.35, -2.62, 5.1]],
  ];
  const AIMP = [
    [J[1],   [PX + 0.0, -0.5,  0.0]],
    [43.6,   [PX - 0.2, -1.35, 0.0]],
    [45.0,   [PX - 0.2, -1.65, 0.0]],
    [48.5,   [PX + 0.0, -2.0,  0.0]],
    [52.5,   [PX + 0.0, -2.35, 0.0]],
    [56.8,   [PX - 0.2, -2.55, 0.0]],
    [59.2,   [PX - 0.3, -2.60, 0.0]],
    [DUR,    [PX - 0.4, -2.68, 0.0]],
  ];

  // Gotas de impacto na lona azul (Zona R)
  const TARP = { x0: -4.15, x1: 4.15, z0: -2.85, z1: 2.85, hi: 2.68, lo: 2.24 };
  const tarpY = (z) => K.lerp(TARP.hi, TARP.lo, (z - TARP.z0) / (TARP.z1 - TARP.z0));
  const SPLASHES = [];
  {
    const r = K.rng(707);
    for (let i = 0; i < 48; i++) {
      SPLASHES.push({
        x: TARP.x0 + 0.35 + r() * (TARP.x1 - TARP.x0 - 0.7),
        z: TARP.z0 + 0.35 + r() * (TARP.z1 - TARP.z0 - 0.7),
        ph: r(),
        rate: 1.5 + r() * 1.4,
      });
    }
  }

  return {
    id: 'cemiterio-B07', name: 'B07 Ato 3a v7', duration: DUR,
    fonts: ['400 150px "Anton"', '600 150px "Inter"'],
    render: { samples: 32, shutter: 0.30, tone: 'neutral', exposure: 1.06, bloom: 0.32, bloomThreshold: 1.25, vignette: 0.14, grain: 0.012, fov: 36, near: 0.05, far: 900, background: '#c4d2de', shadows: true },

    build(S) {
      const { THREE, scene, camera } = S;
      const LP = window.QK, { PAL, B, MAT } = LP;
      S.renderer.localClippingEnabled = true;
      const C = (h) => new THREE.Color(h);
      const castAll = (o) => o.traverse((m) => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });
      const M4 = new THREE.Matrix4(), _fog = new THREE.Color(), _c = new THREE.Vector3(), _p = new THREE.Vector3(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _s = new THREE.Vector3();
      const Z4 = new THREE.Matrix4().makeScale(0, 0, 0);
      const inst = (par, geo, n, mat) => { const m = new THREE.InstancedMesh(geo, mat || MAT, n); m.castShadow = true; m.receiveShadow = true; m.frustumCulled = false; par.add(m); return m; };

      K.env(S, { top: '#8eb2d6', horizon: '#dde6ee', bottom: '#8c8070', intensity: 0.65, panels: [{ pos: [0, 8, 30], size: [30, 10], color: '#ffffff', power: 1.5 }] });
      const sun = K.sun(S, { pos: [30, 50, 30], target: [0, 0, 0], color: '#ffe9cc', power: 2.55, size: 62, soft: 1.3, mapSize: 4096, far: 260, normalBias: 0.03 });
      const skyL = K.skyLight(S, { color: '#b8d0ee', power: 0.92, size: 62, center: [0, 0, 0], mapSize: 2048, spread: 0.9 });
      scene.fog = new THREE.Fog('#d9d5cc', 55, 240);
      const sky = LP.sky(S, { top: '#839db8', mid: '#c4d2de', low: '#e6ded2', glowDir: [0.62, 0.48, 0.45], glowC: '#ffe9cc', glow: 0.16 });
      const LTc = {};
      for (const z in LT) { const o = LT[z]; LTc[z] = Object.assign({}, o, { top: C(o.top), mid: C(o.mid), low: C(o.low), fog: C(o.fog), sun: C(o.sun), d: new THREE.Vector3(...o.dir).normalize() }); }
      const dipAt = (t) => { let d = 0; for (const j of J) d = Math.max(d, 1 - K.smooth(0, 0.42, Math.abs(t - j))); return d; };

      const carGeo = (c, seed) => {
        const cb = B(seed);
        cb.box(1.8, 0.7, 4.1, [0, 0.55, 0], c, { amt: 0.4 });
        cb.box(1.6, 0.6, 2.2, [0, 1.15, -0.2], c, { amt: 0.4 });
        cb.box(1.62, 0.45, 2.0, [0, 1.17, -0.2], '#2a3446', { amt: 0.2 });
        for (const [wx, wz] of [[-0.9, 1.3], [0.9, 1.3], [-0.9, -1.3], [0.9, -1.3]]) cb.cyl(0.34, 0.34, 0.25, 7, [wx, 0.34, wz], '#1a1a1e', { rot: [0, 0, Math.PI / 2], amt: 0.2 });
        return cb.geo();
      };

      const buildPupileira = (par, px, py, pz, ry, seed, litWin = false) => {
        const b = B(seed), Y = '#e8c660', Yd = '#d9b24a';
        b.box(15.6, 7.2, 6.8, [0, 3.6, 0], [Y, Yd], { amt: 0.4 });
        b.box(16.2, 0.42, 7.4, [0, 7.3, 0], '#f3ecdc', { amt: 0.3 });
        b.cone(10.8, 3.0, 4, [0, 9.0, 0], PAL.roof, { rot: [0, Math.PI / 4, 0], scale: [1.0, 1, 0.52] });
        const wb = litWin ? B(seed + 1) : null;
        for (const fx of [-5.8, -3.5, -1.2, 1.2, 3.5, 5.8]) for (const fy of [2.1, 5.1]) {
          b.box(1.08, 1.62, 0.12, [fx, fy, 3.43], '#fbf4e4', { amt: 0.2 });
          if (litWin && K.hash(fx, fy) > 0.3) wb.box(0.82, 1.34, 0.14, [fx, fy, 3.46], ['#ffd48a', '#ffbe68'], { amt: 0.3, shade: 0 });
          else b.box(0.82, 1.34, 0.14, [fx, fy, 3.46], '#3a2a20', { amt: 0.2 });
        }
        b.box(1.9, 3.2, 0.18, [0, 1.6, 3.46], '#4a2e22', { amt: 0.3 });
        const g = new THREE.Group(); g.position.set(px, py, pz); g.rotation.y = ry;
        const m = b.mesh(); castAll(m); g.add(m);
        if (wb && !wb.empty()) {
          const wm = new THREE.Mesh(wb.geo(), LP.glowMat('#ffca74', 2.2));
          g.add(wm);
        }
        par.add(g); return g;
      };

      // ================================================= C: MANHÃ NUBLADA NA PUPILEIRA — CERIMÔNIA 14 DE MAIO (x = 0)
      const gC = new THREE.Group(); scene.add(gC);
      {
        gC.add(LP.ground({ x0: -95, x1: 95, z0: -75, z1: 75, n: 64, m: 48, h: () => -0.02, col: (x, z) => (Math.abs(x) < 20 && Math.abs(z) < 13 ? '#4b505b' : '#a9a79c'), seed: 5 }));
        const b = B(10);
        b.box(36, 0.10, 22, [0, 0.03, 0], '#cfcac0', { amt: 0.2, shade: 0.05 });
        b.box(34.8, 0.14, 20.8, [0, 0.07, 0], '#474c56', { amt: 0.25, shade: 0.05 });
        for (const rz of [-8.4, 8.4]) for (let i = 0; i <= 12; i++) b.box(0.16, 0.02, 4.9, [-15.6 + i * 2.6, 0.15, rz], PAL.stripe, { amt: 0.05, shade: 0 });
        // Retângulo amarelo demarcado no asfalto (3 vagas de largura -> 5.6 x 3.6 m para a escavação)
        const RW = 5.2, RD = 3.2;
        b.box(RW + 0.16, 0.024, 0.16, [0, 0.155, -RD / 2], '#ffd238', { amt: 0.1, shade: 0 });
        b.box(RW + 0.16, 0.024, 0.16, [0, 0.155,  RD / 2], '#ffd238', { amt: 0.1, shade: 0 });
        b.box(0.16, 0.024, RD, [-RW / 2, 0.155, 0], '#ffd238', { amt: 0.1, shade: 0 });
        b.box(0.16, 0.024, RD, [ RW / 2, 0.155, 0], '#ffd238', { amt: 0.1, shade: 0 });
        // Pequenos piquetes de madeira e cones de isolamento no entorno do estacionamento
        for (const [cx, cz] of [[-RW / 2, -RD / 2], [RW / 2, -RD / 2], [-RW / 2, RD / 2], [RW / 2, RD / 2]]) {
          b.cyl(0.035, 0.04, 0.45, 5, [cx, 0.34, cz], '#8a5a34', { amt: 0.3 });
        }
        for (const [cx, cz] of [[-8.6, -5.8], [-3.0, -5.8], [3.0, -5.8], [8.6, -5.8], [-8.6, 5.8], [8.6, 5.8]]) {
          b.box(0.42, 0.05, 0.42, [cx, 0.17, cz], '#2a2c32', { amt: 0.2 });
          b.cone(0.18, 0.62, 6, [cx, 0.48, cz], '#ee6622', { amt: 0.25 });
          b.cyl(0.11, 0.13, 0.11, 6, [cx, 0.49, cz], '#f5f5f0', { amt: 0.1 });
        }
        // Fita zebrada amarela ligando os cones traseiros
        b.box(17.2, 0.06, 0.02, [0, 0.66, -5.8], '#f5c828', { amt: 0.15, shade: 0 });
        const m = b.mesh(); m.receiveShadow = true; castAll(m); gC.add(m);
      }
      // Casarão da Pupileira ao fundo da cerimônia + carros nas extremidades + casario + árvores
      buildPupileira(gC, 0, 0.05, -20.5, 0, 14, false);
      {
        const cols = ['#b83a3a', '#d8dce4', '#3a5ab8', '#cfcfd6', '#4a4f5c', '#e0b040', '#2f8a5a'], r = K.rng(9);
        [[-14.3, -8.4], [-11.7, -8.4], [11.7, -8.4], [14.3, -8.4], [-14.3, 8.4], [-11.7, 8.4], [11.7, 8.4], [14.3, 8.4]].forEach(([x, z], i) => {
          const m = new THREE.Mesh(carGeo(cols[Math.floor(r() * cols.length)], 20 + i), MAT);
          m.position.set(x, 0.1, z); m.rotation.y = z < 0 ? 0 : Math.PI; m.scale.setScalar(1.12); castAll(m); gC.add(m);
        });
      }
      {
        const hv = [PAL.facadeA, PAL.facadeB, PAL.facadeC, PAL.facadeD, '#e6b9b0', PAL.whitewash].map((c, i) => {
          const b = B(60 + i); b.box(1, 1, 1, [0, 0.5, 0], c, { amt: 0.5 });
          for (let fy = 0.28; fy < 0.9; fy += 0.3) for (const fx of [-0.25, 0.25]) b.box(0.14, 0.14, 0.02, [fx, fy, 0.51], '#4a3a30', { amt: 0.2 });
          b.cone(0.78, 0.35, 4, [0, 1.17, 0], PAL.roof, { rot: [0, Math.PI / 4, 0], scale: [1, 1, 0.9] });
          return b.geo();
        });
        const r = K.rng(31), list = [];
        for (let i = 0; i < 72; i++) {
          const ang = i / 72 * 6.283 + r() * 0.05, rad = 32 + r() * 34, x = Math.sin(ang) * rad * 1.35, z = Math.cos(ang) * rad * 0.95;
          if (Math.abs(x) < 22 && Math.abs(z) < 26) continue;
          list.push({ x, z, w: 6 + r() * 3, h: 5 + r() * 6, d: 6 + r() * 3, v: i % 6, ry: ang });
        }
        const cnt = new Array(6).fill(0); list.forEach((h) => cnt[h.v]++);
        const mI = hv.map((g, v) => inst(gC, g, Math.max(1, cnt[v]))), c2 = new Array(6).fill(0);
        for (const h of list) K.place(mI[h.v], c2[h.v]++, [h.x, 0, h.z], [0, h.ry, 0], [h.w, h.h, h.d]);
        mI.forEach((m) => { m.instanceMatrix.needsUpdate = true; });
        const tg = (() => { const b = B(41); b.cyl(0.14, 0.2, 1.8, 5, [0, 0.9, 0], PAL.trunk); b.ico(1.5, 1, [0, 2.9, 0], ['#5d9160', '#74a857', '#86ad5c'], { amt: 0.6, jit: 0.16 }); return b.geo(); })();
        const tl = [[-19.5, -12], [19.5, -12], [-19.5, 11], [19.5, 11], [-19.5, 0], [19.5, 0], [-14.5, -17], [14.5, -17]];
        const tm = inst(gC, tg, tl.length); tl.forEach(([x, z], i) => K.place(tm, i, [x, 0, z], null, 1.2 + 0.2 * (i % 3))); tm.instanceMatrix.needsUpdate = true;
      }

      // 12 pessoas em círculo (RING = 4.6 m ao redor do retângulo demarcado), deixando vão frontal suave para o [respiro 2]
      const RING = 4.55, SKIN = [PAL.skinA, PAL.skinB, PAL.skinC];
      const DRESS = [
        { shirt: '#f3ecdc', pants: '#4a5a86' },
        { shirt: '#f3ecdc', pants: '#f3ecdc', skirt: '#f3ecdc', hat: 'wrap', hatC: '#f3ecdc' },
        { shirt: '#b8493a', pants: '#7a5a40' },
        { shirt: '#e8892a', pants: '#3a3a46' },
        { shirt: '#f3ecdc', pants: '#efe6d2', hat: 'brim', hatC: '#d6c9ae' },
        { shirt: '#2f8a5a', pants: '#7a5a40' },
        { shirt: '#e0b040', pants: '#e0b040', skirt: '#e0b040', hat: 'wrap', hatC: '#b8493a' },
        { shirt: '#4a5a86', pants: '#2f3a4a' },
        { shirt: '#f3ecdc', pants: '#f3ecdc' },
        { shirt: '#7a4a86', pants: '#3a3a46' },
        { shirt: '#e9684a', pants: '#f3ecdc', hat: 'wrap', hatC: '#efe6d2' },
        { shirt: '#2e8f9c', pants: '#7a5a40', hat: 'brim', hatC: '#e8dcc0' },
      ];
      // Ângulos evitando exatamente phi = 0 (vão frontal para a câmera olhar as flores diante do retângulo)
      const people = DRESS.map((d, i) => {
        const f = LP.figure({ shirt: d.shirt, pants: d.pants, skirt: d.skirt, hat: d.hat, hatC: d.hatC, skin: SKIN[i % 3], seed: 200 + i });
        const phi = 0.28 + (i / 12) * (Math.PI * 2 - 0.34);
        f.g.position.set(RING * Math.sin(phi), 0.14, RING * Math.cos(phi));
        f.g.rotation.y = phi + Math.PI;
        f.g.scale.setScalar(0.95 + 0.10 * K.hash(i, 4));
        castAll(f.g); gC.add(f.g);
        return { f, phi, i };
      });
      // Atabaque / tambor na pessoa 0
      {
        const b = B(250);
        b.cyl(0.24, 0.21, 0.44, 9, [0, 0.96, 0.48], '#8a5a34', { amt: 0.4 });
        b.cyl(0.245, 0.245, 0.03, 9, [0, 1.18, 0.48], '#efe6d2', { amt: 0.3 });
        const m = b.mesh(); castAll(m); people[0].f.g.add(m);
      }

      // Flores e velas diante da borda frontal do retângulo marcado (z ~ 1.0–2.1)
      const flowers = [0, 1, 2, 3].map((leva) => {
        const b = B(300 + leva), r = K.rng(300 + leva), cols = ['#f6f0e0', '#f4c430', '#d9423a', '#f08aa0', '#ffffff', '#ff8a30'];
        for (let i = 0; i < 16; i++) {
          const x = (r() - 0.5) * 3.1, z = 0.72 + r() * 1.35, ry = r() * 6.283;
          b.box(0.46, 0.022, 0.022, [x, 0.17, z], '#4a8a3a', { rot: [0, ry, 0.12], amt: 0.3 });
          b.ico(0.085 + r() * 0.045, 0, [x + Math.cos(ry) * 0.22, 0.22, z - Math.sin(ry) * 0.22], cols[Math.floor(r() * cols.length)], { amt: 0.6, scale: [1, 0.55, 1] });
        }
        const m = b.mesh(); castAll(m); gC.add(m); return m;
      });
      const candleBase = (() => {
        const b = B(310);
        for (const [x, z] of [[-1.35, 1.55], [-0.55, 1.85], [0.25, 1.92], [1.10, 1.62], [0.0, 1.25]]) {
          b.cyl(0.05, 0.055, 0.24, 7, [x, 0.26, z], '#f5efe0', { amt: 0.2 });
        }
        const m = b.mesh(); castAll(m); gC.add(m); return m;
      })();
      const flameMat = new THREE.MeshStandardMaterial({ color: '#000', emissive: '#ffb040', emissiveIntensity: 4.2, flatShading: true });
      const flames = [[-1.35, 1.55], [-0.55, 1.85], [0.25, 1.92], [1.10, 1.62], [0.0, 1.25]].map(([x, z]) => {
        const m = new THREE.Mesh(new THREE.IcosahedronGeometry(0.04, 0), flameMat);
        m.position.set(x, 0.43, z); m.scale.set(1, 1.65, 1); gC.add(m); return m;
      });

      // Eco sutil dos 190 anos: 4 postes escuros + sombras longas no chão (lembrando os 4 fuzilados dos malês no Campo da Pólvora)
      const ghostPostsG = new THREE.Group(); gC.add(ghostPostsG);
      const ghostMat = new THREE.MeshBasicMaterial({ color: '#1b1d26', transparent: true, opacity: 0, depthWrite: false });
      const ghostShadMat = new THREE.MeshBasicMaterial({ color: '#12151d', transparent: true, opacity: 0, depthWrite: false });
      [-2.4, -0.8, 0.8, 2.4].forEach((px) => {
        const post = new THREE.Mesh(new THREE.BoxGeometry(0.22, 3.4, 0.22), ghostMat);
        post.position.set(px, 1.84, -4.4); ghostPostsG.add(post);
        const shad = new THREE.Mesh(new THREE.PlaneGeometry(0.32, 6.2), ghostShadMat);
        shad.rotation.x = -Math.PI / 2; shad.rotation.z = -0.32;
        shad.position.set(px - 0.95, 0.165, -1.55); ghostPostsG.add(shad);
      });

      // ================================================= R: TEMPORAL E 4 DIAS VAZIOS NA LONA AZUL (x = 500)
      const gR = new THREE.Group(); gR.position.x = RX; scene.add(gR);
      {
        gR.add(LP.pitBlock({ box: [-16, 16, -20, 14], hole: [-3.75, 3.75, -2.5, 2.5], floor: 2.0 }));
        gR.add(LP.ground({ x0: -60, x1: 60, z0: 14, z1: 40, n: 26, m: 8, h: () => -0.02, col: () => '#353a44', seed: 3 }));
        gR.add(LP.ground({ x0: -60, x1: -16, z0: -40, z1: 14, n: 18, m: 18, h: () => -0.02, col: () => '#353a44', seed: 4 }));
        gR.add(LP.ground({ x0: 16, x1: 60, z0: -40, z1: 14, n: 18, m: 18, h: () => -0.02, col: () => '#353a44', seed: 6 }));
        gR.add(LP.ground({ x0: -16, x1: 16, z0: -50, z1: -20, n: 18, m: 10, h: () => -0.02, col: () => '#353a44', seed: 7 }));
        // Faixas de vagas de carro exatamente em escala (cada vaga = 2.5 m -> buraco = 7.5 m = 3 vagas!)
        const deco = B(11);
        for (let i = -6; i <= 6; i++) {
          const x = i * 2.5;
          // Faixas paralelas na fileira frontal e traseira (mesma largura de 2,5 m para mostrar 3 vagas!)
          deco.box(0.14, 0.02, 4.6, [x, 0.012, -6.5], PAL.stripe, { amt: 0.15 });
          deco.box(0.14, 0.02, 4.6, [x, 0.012,  6.5], PAL.stripe, { amt: 0.15 });
          // Faixas cortadas na borda exata do buraco (-3.75 a +3.75 = 3 vagas)
          if (Math.abs(x) >= 3.75) deco.box(0.14, 0.02, 4.8, [x, 0.012, 0], PAL.stripe, { amt: 0.15 });
        }
        deco.box(32, 0.02, 0.14, [0, 0.012, -8.8], PAL.stripe, { amt: 0.15 });
        deco.box(32, 0.02, 0.14, [0, 0.012,  8.8], PAL.stripe, { amt: 0.15 });
        gR.add(deco.mesh());
        // Poças espelhadas no asfalto molhado + água/lama no fundo do buraco
        const pud = B(12);
        [[-7.2, 3.2, 2.5, 1.4], [6.8, -3.5, 2.1, 1.2], [8.5, 4.2, 2.6, 1.1], [-9.2, -2.5, 2.2, 1.3], [-1.2, 9.8, 3.0, 1.4], [2.4, 11.2, 2.2, 1.1]].forEach(([x, z, w, d]) => {
          pud.box(w, 0.014, d, [x, 0.008, z], '#1c2638', { amt: 0.25, jit: 0 });
        });
        // Lama brilhando no fundo da vala
        pud.box(7.3, 0.04, 4.8, [0, -1.97, 0], '#3e291c', { amt: 0.6, seg: 6 });
        gR.add(pud.mesh({ mat: new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 0.08, metalness: 0.22 }) }));
        // Monte de barro retirado ao lado do buraco
        const sp = B(13);
        sp.ico(1.5, 1, [5.8, 0.1, -0.6], ['#5a3a28', '#6a4630', '#4a3022'], { amt: 1, jit: 0.14, scale: [1.3, 0.72, 1.15] });
        const sm = sp.mesh(); castAll(sm); gR.add(sm);
        // Carros estacionados ao longe para reforçar a escala das 3 vagas
        [[-11.25, -6.5, '#b83a3a'], [-8.75, -6.5, '#d8dce4'], [8.75, -6.5, '#3a5ab8'], [11.25, -6.5, '#cfcfd6'], [-11.25, 6.5, '#4a4f5c'], [11.25, 6.5, '#b8b8c0']].forEach(([x, z, c], i) => {
          const m = new THREE.Mesh(carGeo(c, 30 + i), MAT); m.position.set(x, 0, z); castAll(m); gR.add(m);
        });
      }
      // Pupileira iluminada + prédios em volta + postes quentes
      buildPupileira(gR, 0, 0, -21.5, 0, 75, true);
      {
        const glowMat = new THREE.MeshStandardMaterial({ vertexColors: true, color: '#000', emissive: '#ffffff', emissiveIntensity: 0, flatShading: true });
        glowMat.onBeforeCompile = (sh) => { sh.fragmentShader = sh.fragmentShader.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n totalEmissiveRadiance = vColor.rgb * 2.1;'); };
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
        for (let i = -4; i <= 4; i++) building(i * 7.4, 22, 7, 6, 7 + Math.floor(K.hash(i, 12) * 3) * 3, '-x', 400 + i);
        gR.add(bld.mesh()); gR.add(new THREE.Mesh(glow.geo(), glowMat));
        for (const [x, z] of [[-12, 0], [12, -1], [0, -13.5]]) {
          const pb = B(80 + x); pb.cyl(0.07, 0.09, 5.8, 6, [x, 2.9, z], PAL.iron, { amt: 0.2 }); pb.box(0.8, 0.12, 0.3, [x + 0.3, 5.75, z], PAL.iron, { amt: 0.2 }); gR.add(pb.mesh());
          const bulb = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.06, 0.22), LP.glowMat('#ffc070', 5)); bulb.position.set(x + 0.4, 5.68, z); gR.add(bulb);
          const l = new THREE.PointLight('#ffb460', 30, 0, 2); l.position.set(x + 0.4, 5.4, z); gR.add(l);
        }
      }

      // Estrutura metálica + Lona azul centralizada sobre o buraco de 3 vagas (-4.15..4.15, -2.85..2.85)
      const frameG = new THREE.Group(); gR.add(frameG);
      {
        const fb = B(210);
        for (const [x, z, h] of [[TARP.x0, TARP.z0, TARP.hi], [TARP.x1, TARP.z0, TARP.hi], [TARP.x0, TARP.z1, TARP.lo], [TARP.x1, TARP.z1, TARP.lo]]) {
          fb.cyl(0.055, 0.065, h, 6, [x, h / 2, z], '#9aa0a8', { amt: 0.2 });
          fb.box(0.16, 0.14, 0.16, [x, 0.07, z], '#6a6050', { amt: 0.3 });
        }
        fb.box(TARP.x1 - TARP.x0 + 0.1, 0.08, 0.08, [0, TARP.hi, TARP.z0], '#9aa0a8', { amt: 0.2 });
        fb.box(TARP.x1 - TARP.x0 + 0.1, 0.08, 0.08, [0, TARP.lo, TARP.z1], '#9aa0a8', { amt: 0.2 });
        fb.box(0.08, 0.08, TARP.z1 - TARP.z0, [TARP.x0, (TARP.hi + TARP.lo) / 2, 0], '#9aa0a8', { rot: [Math.atan2(TARP.hi - TARP.lo, TARP.z1 - TARP.z0), 0, 0], amt: 0.2 });
        fb.box(0.08, 0.08, TARP.z1 - TARP.z0, [TARP.x1, (TARP.hi + TARP.lo) / 2, 0], '#9aa0a8', { rot: [Math.atan2(TARP.hi - TARP.lo, TARP.z1 - TARP.z0), 0, 0], amt: 0.2 });
        const fm = fb.mesh(); castAll(fm); frameG.add(fm);
      }
      const tarpMeshR = (() => {
        const w = TARP.x1 - TARP.x0 + 0.5, d = TARP.z1 - TARP.z0 + 0.5;
        const tg = new THREE.PlaneGeometry(w, d, 10, 8); tg.rotateX(-Math.PI / 2);
        const p = tg.attributes.position;
        for (let i = 0; i < p.count; i++) {
          const x = p.getX(i), z = p.getZ(i), u = (z + d / 2) / d;
          const sag = (1 - Math.pow(2 * x / w, 2)) * (1 - Math.pow(2 * u - 1, 2)) * 0.24;
          p.setY(i, K.lerp(TARP.hi, TARP.lo, u) + 0.05 - sag + (K.hash(i, 4) - 0.5) * 0.05);
        }
        const tb = B(212);
        tb.raw(tg, [0, 0, 0], [PAL.tarp, '#255ec2', '#3a7ee4'], { amt: 0.65, shade: 0.24 });
        const m = tb.mesh();
        m.material = new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 0.36, metalness: 0.05, side: THREE.DoubleSide });
        castAll(m); gR.add(m); return m;
      })();

      // Duas lanternas quentes penduradas sob a lona + equipe (Jeane Dias + 2 arqueólogos de capa de chuva)
      const lanR1 = LP.lantern({ scene: gR }, [-1.4, 1.55, -0.3], { power: 22, hang: 0.65 });
      const lanPiv1 = new THREE.Group(); lanPiv1.position.set(-1.4, 2.38, -0.3); gR.add(lanPiv1); lanPiv1.add(lanR1.g); lanR1.g.position.set(0, -0.83, 0);
      const lanR2 = LP.lantern({ scene: gR }, [1.6, 1.48, 0.3], { power: 18, hang: 0.65, shadow: false });
      const lanPiv2 = new THREE.Group(); lanPiv2.position.set(1.6, 2.32, 0.3); gR.add(lanPiv2); lanPiv2.add(lanR2.g); lanR2.g.position.set(0, -0.84, 0);

      // Jeane Dias na borda comandando com prancheta e lanterna de mão
      const jeane = LP.figure({ coat: PAL.coatO, seed: 501, skin: PAL.skinB });
      jeane.g.position.set(-4.35, 0.0, 1.65); jeane.g.rotation.y = 1.15; castAll(jeane.g); gR.add(jeane.g);
      {
        const cb = B(502); cb.box(0.32, 0.42, 0.04, [0, -0.42, 0.22], '#6e4a36', { rot: [-0.6, 0, 0], amt: 0.3 }); cb.box(0.26, 0.35, 0.045, [0, -0.41, 0.23], '#f4eedc', { rot: [-0.6, 0, 0], amt: 0.1 });
        jeane.armL.add(cb.mesh());
      }
      // Feixe de lanterna de mão varrendo o fundo vazio do buraco
      const sweepBeam = new THREE.Mesh(
        new THREE.ConeGeometry(1.15, 4.4, 12, 1, true),
        new THREE.MeshBasicMaterial({ color: '#ffd98a', transparent: true, opacity: 0.14, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide })
      );
      sweepBeam.geometry.translate(0, -2.2, 0);
      const beamPivot = new THREE.Group(); beamPivot.position.set(-3.9, 1.15, 1.45); gR.add(beamPivot); beamPivot.add(sweepBeam);
      const pitSpot = new THREE.SpotLight('#ffd480', 48, 18, 0.48, 0.72, 1.6);
      pitSpot.position.set(-3.9, 1.2, 1.45); pitSpot.target.position.set(0.4, -1.9, -0.3); gR.add(pitSpot, pitSpot.target);

      // Dois escavadores de capa amarela dentro da vala cavando com pás
      const digR1 = LP.figure({ coat: PAL.coatY, seed: 510, skin: PAL.skinA });
      digR1.g.position.set(-1.1, -1.95, -0.35); digR1.g.rotation.y = 0.6; castAll(digR1.g); gR.add(digR1.g);
      const digR2 = LP.figure({ coat: PAL.coatY, seed: 515, skin: PAL.skinC });
      digR2.g.position.set(1.5, -1.95, 0.45); digR2.g.rotation.y = -2.3; castAll(digR2.g); gR.add(digR2.g);
      [digR1, digR2].forEach((dg, idx) => {
        const sb = B(520 + idx);
        sb.cyl(0.025, 0.025, 1.45, 5, [0, -0.2, 0.15], '#8a6a4a', { rot: [0.35, 0, 0], amt: 0.3 });
        sb.box(0.26, 0.30, 0.03, [0, -0.92, 0.48], '#6a7078', { amt: 0.3, rot: [0.35, 0, 0] });
        dg.armR.add(sb.mesh());
      });

      const moonSpotR = new THREE.SpotLight('#96b8ff', 360, 0, 0.58, 0.72, 2);
      moonSpotR.position.set(2, 11, -10); moonSpotR.target.position.set(0, 0.5, 0); gR.add(moonSpotR, moonSpotR.target);
      const rimR = new THREE.PointLight('#ffd098', 24, 0, 2); rimR.position.set(0.5, 3.0, 7.2); gR.add(rimR);
      const lightningL = new THREE.PointLight('#b8d6ff', 0, 80, 1.2); lightningL.position.set(-8, 18, -14); gR.add(lightningL);

      // Cortina de chuva pesada (950 gotas) + 48 anéis de impacto batendo na lona azul
      const rainN = 950;
      const rainMatR = new THREE.MeshBasicMaterial({ color: '#d4e2ff', transparent: true, opacity: 0, depthWrite: false });
      const rainR = new THREE.InstancedMesh(new THREE.BoxGeometry(0.011, 0.52, 0.011), rainMatR, rainN);
      rainR.frustumCulled = false; gR.add(rainR);
      const rpos = [];
      { const rr = K.rng(9); for (let i = 0; i < rainN; i++) rpos.push([(rr() - 0.5) * 34, rr() * 18, -12 + rr() * 32, rr()]); }
      const tarpRingMat = new THREE.MeshBasicMaterial({ color: '#e2eeff', transparent: true, opacity: 0.75, depthWrite: false, side: THREE.DoubleSide });
      const tarpRings = new THREE.InstancedMesh(new THREE.RingGeometry(0.06, 0.10, 10), tarpRingMat, SPLASHES.length);
      tarpRings.frustumCulled = false; gR.add(tarpRings);

      // ================================================= P: CORTE LATERAL / RAIO-X ATÉ QUASE 3 METROS (x = 1000)
      const gP = new THREE.Group(); gP.position.x = PX; scene.add(gP);
      {
        const b = B(400), r = K.rng(401);
        for (const L of LAY) {
          const h = L.y0 - L.y1, y = (L.y0 + L.y1) / 2;
          const o = { amt: L.n === 'asfalto' ? 0.35 : 0.92, jit: L.n === 'asfalto' ? 0.01 : 0.036, seg: 8, segY: Math.max(1, Math.round(-h * 1.4)) };
          b.box(7.4, h, 6, [-5.6, y, -3], L.col, o);
          b.box(7.4, h, 6, [ 5.6, y, -3], L.col, o);
          b.box(3.8, h, 2.4, [0, y, -4.8], L.col, o);
        }
        // Pedras, tijolos e entulho de épocas diferentes embutidos nas paredes do corte
        for (let i = 0; i < 110; i++) {
          const side = r() < 0.5 ? -1 : 1, x = side * (HOLE.x + 0.16 + r() * 6.8), y = -0.40 - r() * 0.90, s = 0.06 + r() * 0.12;
          b.ico(s, 0, [x, y, 0.02], ['#b8663a', '#d9a35c', '#8e7e70', '#c75a42'], { amt: 1 });
        }
        for (let i = 0; i < 95; i++) {
          const side = r() < 0.5 ? -1 : 1, x = side * (HOLE.x + 0.16 + r() * 6.8), y = -1.40 - r() * 0.78, s = 0.05 + r() * 0.10;
          b.box(s * 1.6, s * 0.85, s, [x, y, 0.02], ['#e6d5a2', '#cfc4a6', '#b8ae96'], { rot: [r(), r(), r()], amt: 0.7 });
        }
        for (let i = 0; i < 85; i++) {
          const side = r() < 0.5 ? -1 : 1, x = side * (HOLE.x + 0.16 + r() * 6.8), y = -2.25 - r() * 0.56, s = 0.05 + r() * 0.10;
          b.ico(s, 0, [x, y, 0.02], ['#7a6852', '#5c4e3e', '#9e8e78'], { amt: 1 });
        }
        for (let i = 0; i < 70; i++) {
          const side = r() < 0.5 ? -1 : 1, x = side * (HOLE.x + 0.16 + r() * 6.8), y = -2.92 - r() * 2.2, s = 0.04 + r() * 0.08;
          b.ico(s, 0, [x, y, 0.02], ['#2e1d14', '#583824', '#3a2418'], { amt: 1 });
        }
        // Pedras também no fundo da parede traseira da vala
        for (let i = 0; i < 45; i++) {
          const x = -HOLE.x + r() * (HOLE.x * 2), y = -0.45 - r() * 2.3, s = 0.05 + r() * 0.10;
          b.ico(s, 0, [x, y, -3.55], ['#b8763a', '#d9a35c', '#c7c0a4', '#7a6852'], { amt: 1 });
        }
        const m = b.mesh(); castAll(m); gP.add(m);
      }

      // Blocos centrais escavados conforme depth(t) desce
      const cenBlocks = LAY.map((L, i) => {
        const b = B(410 + i);
        b.box(1, 1, 1, [0, 0.5, 0], L.col, { seg: 6, segY: 2, amt: L.n === 'terra' ? 1.2 : 0.9, jit: 0.032 });
        const m = b.mesh(); castAll(m); gP.add(m); return m;
      });

      // Lona azul e postes acima do corte + Pupileira iluminada ao fundo + monte de entulho crescendo
      buildPupileira(gP, 0, 0.0, -18.5, 0, 480, true);
      {
        const b = B(440);
        for (const x of [-4.1, 4.1]) b.cyl(0.07, 0.08, 2.55, 6, [x, 1.27, -1.2], '#9aa0a8', { amt: 0.2 });
        b.box(8.8, 0.1, 0.1, [0, 2.55, -1.2], '#9aa0a8', { amt: 0.2 });
        const tg = new THREE.PlaneGeometry(9.0, 4.8, 6, 4); tg.rotateX(-Math.PI / 2);
        const p = tg.attributes.position;
        for (let i = 0; i < p.count; i++) p.setY(i, 2.66 - (p.getZ(i) + 2.4) * 0.06 - (1 - Math.pow(p.getX(i) / 4.5, 2)) * 0.08);
        tg.translate(0, 0, -1.2);
        b.raw(tg, [0, 0, 0], [PAL.tarp, '#2a62c4', '#3a7ae0'], { amt: 0.6, shade: 0.25 });
        const m = b.mesh(); m.material = new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 0.45, side: THREE.DoubleSide }); castAll(m); gP.add(m);
      }
      const spoilP = (() => {
        const b = B(450); b.ico(1.6, 1, [0, 0, 0], ['#9a7242', '#7a5838', '#5a3a28'], { amt: 1, jit: 0.12, scale: [1.5, 0.85, 1.1] });
        const m = b.mesh(); m.position.set(4.6, 0, -1.4); castAll(m); gP.add(m); return m;
      })();

      // Linha tracejada luminosa em 1,5 m ("esperavam achar... a um metro e meio" -> depois fica para trás!)
      const line15G = new THREE.Group(); gP.add(line15G);
      const line15Mat = new THREE.MeshBasicMaterial({ color: '#ffbe3b', transparent: true, opacity: 0.9, depthWrite: false });
      for (let i = 0; i < 10; i++) {
        const dash = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.036, 0.04), line15Mat);
        dash.position.set(-1.62 + i * 0.36, -1.50, 0.04); line15G.add(dash);
      }
      const tag15 = LP.label('1,5 m', { size: 0.28, color: '#1b1408', bg: '#ffbe3b', pad: 0.18, emissive: 0.45 });
      tag15.position.set(2.45, -1.50, 0.06); line15G.add(tag15);

      // Barra luminosa de ~3,0 m no fundo da régua (acende em 56.61 s)
      const line30G = new THREE.Group(); gP.add(line30G);
      const line30Mat = new THREE.MeshBasicMaterial({ color: '#ff9628', transparent: true, opacity: 0, depthWrite: false });
      const bar30 = new THREE.Mesh(new THREE.BoxGeometry(3.85, 0.055, 0.05), line30Mat);
      bar30.position.set(0, -2.90, 0.05); line30G.add(bar30);
      const tag30 = LP.label('~3,0 m', { size: 0.34, color: '#fff8e8', bg: '#c94c18', pad: 0.20, emissive: 0.65 });
      tag30.position.set(-0.62, -2.90, 0.10); line30G.add(tag30);

      // Régua vertical amarela luminosa na parede esquerda do corte, revelada conforme o buraco desce
      const rulPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
      const rul = LP.ruler(3.2, { width: 0.20 });
      rul.material.clippingPlanes = [rulPlane]; rul.material.clipShadows = true;
      rul.material.emissiveIntensity = 0.55;
      rul.position.set(-1.72, 0, -0.02); gP.add(rul);
      const tapePtr = (() => {
        const b = B(460);
        b.box(0.32, 0.10, 0.08, [0, 0, 0], '#ffd21a', { amt: 0.15 });
        b.box(0.08, 0.22, 0.10, [0.22, 0, 0], '#e04228', { amt: 0.15 });
        const m = b.mesh(); m.position.x = -1.60; gP.add(m); return m;
      })();

      // Lanterna pendurada que desce dentro do poço + escavador com pá + torrões subindo
      const ropeP = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 1, 4), new THREE.MeshStandardMaterial({ color: '#a89a78', roughness: 0.9 })); gP.add(ropeP);
      const lanP = LP.lantern({ scene: gP }, [-0.85, -1.0, -0.55], { power: 24, hang: 0.4 });
      const topFillP = new THREE.PointLight('#8aa8e8', 16, 0, 2); topFillP.position.set(0.5, 4.5, 4.2); gP.add(topFillP);
      const pitFillP = new THREE.PointLight('#ffd49a', 14, 14, 1.5); pitFillP.position.set(0.4, -1.5, 3.2); gP.add(pitFillP);

      const digP = LP.figure({ coat: PAL.coatY, seed: 470, skin: PAL.skinB });
      digP.g.position.set(0.55, -1.0, -1.35); digP.g.rotation.y = -0.45; castAll(digP.g); gP.add(digP.g);
      {
        const sb = B(471);
        sb.cyl(0.025, 0.025, 1.5, 5, [0, -0.2, 0.15], '#8a6a4a', { rot: [0.35, 0, 0], amt: 0.3 });
        sb.box(0.26, 0.30, 0.03, [0, -0.95, 0.5], '#6a7078', { amt: 0.3, rot: [0.35, 0, 0] });
        digP.armR.add(sb.mesh());
      }
      const clodG = (() => { const b = B(472); b.ico(0.085, 0, [0, 0, 0], ['#9a7242', '#c98d3a', '#6a4630'], { amt: 1 }); return b.geo(); })();
      const NCL = 24;
      const clodsP = inst(gP, clodG, NCL);
      const rainP = new THREE.InstancedMesh(new THREE.BoxGeometry(0.009, 0.42, 0.009), new THREE.MeshBasicMaterial({ color: '#cfd8ee', transparent: true, opacity: 0.28, depthWrite: false }), 240);
      rainP.frustumCulled = false; gP.add(rainP);

      const P = { C: K.mpath(CAMC), CA: K.mpath(AIMC), R: K.mpath(CAMR), RA: K.mpath(AIMR), P: K.mpath(CAMP), PA: K.mpath(AIMP) };
      const S2 = { fogHex: '#d9d5cc', dip: 0 };

      return {
        update(t) {
          const z = zoneOf(t), dip = dipAt(t), l = LTc[z], inC = z === 'C', inR = z === 'R', inP = z === 'P';
          gC.visible = inC; gR.visible = inR; gP.visible = inP;

          const p = P[z](t), a = P[z + 'A'](t);
          K.look(camera, p, a, FOV[z]); K.focus(camera, a, APER[z]);
          sky.position.copy(camera.position);

          const c0 = inC ? [0, 0, 0] : inR ? [RX, 0, -4] : [PX, -1.5, 0];
          sun.target.position.set(c0[0], c0[1], c0[2]);
          sun.position.set(c0[0] + l.d.x * 70, c0[1] + l.d.y * 70, c0[2] + l.d.z * 70);
          sun.color.copy(l.sun); sun.intensity = l.pow; sun.visible = l.pow > 0;
          skyL.target.position.set(c0[0], c0[1], c0[2]); skyL.intensity = l.sky; skyL.visible = l.sky > 0;
          scene.environmentIntensity = l.env;

          const u = sky.material.uniforms;
          u.top.value.copy(l.top); u.mid.value.copy(l.mid); u.low.value.copy(l.low);
          u.gd.value.copy(l.d); u.gc.value.copy(l.sun); u.gk.value = l.glow;
          _fog.copy(l.fog); scene.fog.color.copy(_fog);
          const fr = FOGR[z]; scene.fog.near = fr[0] * (1 - 0.88 * dip); scene.fog.far = fr[1] * (1 - 0.78 * dip);
          S2.fogHex = '#' + _fog.getHexString(); S2.dip = dip;

          // ---- C: Cerimônia inter-religiosa + flores em levas + eco dos 4 postes (190 anos)
          if (inC) {
            people.forEach(({ f, i }) => {
              const sw = Math.sin(t * 0.95 + i * 1.7);
              f.g.position.y = 0.14 + Math.abs(sw) * 0.012;
              f.g.rotation.z = sw * 0.022;
              if (i === 0) {
                let v = -0.35;
                for (const bt of BEATS) {
                  const dt = t - (bt - 0.08);
                  if (dt >= 0 && dt < 0.30) v = -0.35 - 0.42 * Math.sin(Math.PI * Math.min(1, dt / 0.30));
                }
                f.armR.rotation.x = t < T.fuzilados ? v : -0.22;
                f.armL.rotation.x = -0.52 + Math.sin(t * 1.2) * 0.03;
              } else {
                const quiet = K.smooth(T.fuzilados - 0.1, T.fuzilados + 0.5, t);
                const lift = -0.14 - 0.28 * (0.5 + 0.5 * Math.sin(t * 0.75 + i)) * (1 - 0.6 * quiet);
                f.armL.rotation.x = lift;
                f.armR.rotation.x = -0.14 - 0.28 * (0.5 + 0.5 * Math.sin(t * 0.75 + i + 1.8)) * (1 - 0.6 * quiet);
              }
            });
            flowers.forEach((m, k) => {
              const s = K.ease.outBack(K.clamp((t - (4.4 + k * 1.6)) / 0.55), 2.1);
              m.scale.setScalar(Math.max(0.001, s)); m.visible = s > 0.002;
            });
            candleBase.visible = t > 4.9;
            flames.forEach((m, i) => {
              m.visible = t > 5.0;
              m.scale.set(1, 1.55 + 0.35 * Math.sin(t * 13 + i * 2.1), 1);
            });
            // Eco sutil dos 4 postes do Campo da Pólvora (10.57–16.6 s)
            const gh = K.smooth(T.anos190 - 0.2, T.anos190 + 0.9, t) * (1 - K.smooth(T.fuzilados + 0.1, T.fuzilados + 1.2, t));
            ghostPostsG.visible = gh > 0.01;
            ghostPostsG.position.y = (1 - gh) * -0.45;
            ghostMat.opacity = 0.42 * gh;
            ghostShadMat.opacity = 0.36 * gh;
          }

          // ---- R: Temporal sobre a lona azul + equipe cavando + 4 dias vazios + respiro na chuva
          if (inR) {
            const stormOn = K.smooth(T.temporal - 0.4, T.temporal + 0.8, t);
            let bump = 0;
            for (const d of DAYS) bump += Math.exp(-Math.max(0, t - d) * 5.2) * (t >= d ? 1 : 0) * Math.sin((t - d) * 26);
            tarpMeshR.position.y = bump * 0.065;
            lanPiv1.rotation.z = Math.sin(t * 1.55) * (0.04 + 0.06 * stormOn) + bump * 0.12;
            lanPiv1.rotation.x = Math.sin(t * 1.15 + 1) * 0.04;
            lanPiv2.rotation.z = Math.sin(t * 1.42 + 2) * (0.04 + 0.06 * stormOn) - bump * 0.10;

            // Lanterna de mão varrendo o fundo vazio da vala
            const swX = Math.sin(t * 1.65) * 2.4, swZ = Math.cos(t * 1.15) * 1.2;
            pitSpot.target.position.set(swX, -1.92, swZ);
            pitSpot.intensity = 42 + 16 * Math.sin(t * 6.5) + 18 * stormOn;
            beamPivot.lookAt(RX + swX, -1.92, swZ);
            beamPivot.rotateX(-Math.PI / 2);

            // Relâmpagos sutis no temporal
            let flash = 0;
            for (const ft of [23.12, 27.95, 36.20, 38.95]) flash += Math.exp(-Math.pow((t - ft) * 11, 2));
            lightningL.intensity = 220 * flash;

            // Equipe cavando na lama
            const cyc1 = (t * 1.1) % 1, cyc2 = ((t + 0.48) * 1.1) % 1;
            digR1.armR.rotation.x = -0.55 - 0.85 * Math.sin(Math.PI * Math.min(1, cyc1 / 0.5)) * (cyc1 < 0.5 ? 1 : 0);
            digR1.armL.rotation.x = -0.45 - 0.45 * Math.sin(Math.PI * Math.min(1, cyc1 / 0.5)) * (cyc1 < 0.5 ? 1 : 0);
            digR2.armR.rotation.x = -0.55 - 0.85 * Math.sin(Math.PI * Math.min(1, cyc2 / 0.5)) * (cyc2 < 0.5 ? 1 : 0);
            digR2.armL.rotation.x = -0.45 - 0.45 * Math.sin(Math.PI * Math.min(1, cyc2 / 0.5)) * (cyc2 < 0.5 ? 1 : 0);
            jeane.armR.rotation.x = -0.75 + Math.sin(t * 1.65) * 0.14;
            jeane.armL.rotation.x = -0.55;

            // Cortina pesada de chuva (começa leve em 20.5 e desaba no temporal em 23.06)
            rainMatR.opacity = 0.08 + 0.34 * stormOn;
            _c.copy(camera.position); _c.x -= RX;
            for (let i = 0; i < rainN; i++) {
              const r = rpos[i], y = ((r[1] - t * (10 + 4 * stormOn) - r[3] * 18) % 18 + 18) % 18 - 2.5;
              const under = r[0] > TARP.x0 - 0.15 && r[0] < TARP.x1 + 0.15 && r[2] > TARP.z0 - 0.15 && r[2] < TARP.z1 + 0.15 && y < TARP.hi + 0.05;
              const near = (r[0] - _c.x) ** 2 + (y - _c.y) ** 2 + (r[2] - _c.z) ** 2 < 1.3;
              const inGround = y < -0.04;
              if (under || near || inGround || (i > rainN * (0.28 + 0.72 * stormOn))) {
                rainR.setMatrixAt(i, Z4);
              } else {
                _p.set(r[0], y, r[2]); _e.set(0, 0, -0.11); _q.setFromEuler(_e); _s.set(1, 0.85 + 0.5 * stormOn, 1);
                M4.compose(_p, _q, _s); rainR.setMatrixAt(i, M4);
              }
            }
            rainR.instanceMatrix.needsUpdate = true;

            // Anéis de impacto das gotas batendo forte na lona azul
            tarpRingMat.opacity = 0.78 * stormOn;
            for (let i = 0; i < SPLASHES.length; i++) {
              const sp = SPLASHES[i], u2 = ((t * sp.rate + sp.ph) % 1 + 1) % 1;
              if (stormOn < 0.05 || u2 > 0.78) { tarpRings.setMatrixAt(i, Z4); continue; }
              const sc = 0.25 + u2 * 2.5, y = tarpY(sp.z) + 0.075 + bump * 0.065;
              _p.set(sp.x, y, sp.z); _e.set(-Math.PI / 2 + 0.075, 0, 0); _q.setFromEuler(_e); _s.setScalar(sc);
              M4.compose(_p, _q, _s); tarpRings.setMatrixAt(i, M4);
            }
            tarpRings.instanceMatrix.needsUpdate = true;
          }

          // ---- P: Corte lateral descendo além de 1,5 m até quase 3 m
          if (inP) {
            const d = depth(t), floorY = -d;
            cenBlocks.forEach((m, i) => {
              const L = LAY[i], top = Math.min(L.y0, floorY), hv = top - L.y1;
              m.scale.set(2 * HOLE.x, Math.max(0.0001, hv), -HOLE.z0);
              m.position.set(0, L.y1, HOLE.z0 / 2);
              m.visible = hv > 0.002;
            });
            rulPlane.constant = d + 0.02;
            tapePtr.position.set(-1.60, -d, 0.02); tapePtr.visible = d > 0.05;

            // Linha de 1,5 m pulsa em 43.09 e esmaece quando passam dela (44.69)
            const k15 = K.smooth(41.4, 42.4, t);
            const past15 = K.smooth(T.passaram, T.passaram + 2.0, t);
            line15G.visible = k15 > 0.01;
            line15Mat.opacity = k15 * K.lerp(0.95, 0.34, past15) * (0.85 + 0.15 * Math.sin(t * 6));

            // Barra luminosa de ~3,0 m acende forte em "quase três metros" (56.61) e brilha no [respiro 2]
            const k30 = K.smooth(T.m3 - 0.3, T.m3 + 0.6, t);
            line30G.visible = k30 > 0.01;
            line30Mat.opacity = 0.92 * k30 * (0.85 + 0.15 * Math.sin(t * 5));

            // Lanterna desce dentro do poço acompanhando o fundo
            const gap = K.lerp(1.55, 1.15, K.smooth(52.0, 58.5, t));
            lanP.g.position.set(-0.85 + Math.sin(t * 1.35) * 0.05, floorY + gap, -0.55);
            lanP.g.rotation.z = Math.sin(t * 1.45) * 0.07;
            lanP.light.intensity = 22 + 6 * k30 + 1.8 * Math.sin(t * 8.5);
            ropeP.scale.set(1, Math.max(0.1, 2.55 - (floorY + gap)), 1);
            ropeP.position.set(-0.85, (2.55 + floorY + gap) / 2 + 0.08, -0.55);
            pitFillP.position.set(0.4, floorY + 1.1, 3.2);

            // Escavador cavando + torrões arremessados para cima
            digP.g.position.y = floorY;
            digP.g.rotation.x = 0.26 * K.seg(t, J[1], J[1] + 0.8);
            const digging = t > J[1] + 0.4 && t < 58.6;
            const cyc = (t * 1.15) % 1;
            digP.armR.rotation.x = digging ? -0.6 - 0.9 * Math.sin(Math.PI * Math.min(1, cyc / 0.5)) * (cyc < 0.5 ? 1 : 0) : -0.38;
            digP.armL.rotation.x = digging ? -0.5 - 0.5 * Math.sin(Math.PI * Math.min(1, cyc / 0.5)) * (cyc < 0.5 ? 1 : 0) : -0.28;
            spoilP.scale.setScalar(Math.max(0.12, 0.25 + 0.34 * d));

            for (let i = 0; i < NCL; i++) {
              const t0 = 40.8 + i * 0.75, k = (t - t0) / 1.0;
              if (k < 0 || k > 1 || !digging) { K.place(clodsP, i, [0, -50, 0], null, 0.001); continue; }
              const sd = i % 2 ? 1 : -1;
              const x = K.lerp(0.55, sd * (2.8 + 0.5 * K.hash(i, 3)), k);
              const y = Math.max(floorY + 0.4, K.lerp(floorY + 0.7, 0.15, k * k) + 3.4 * k * (1 - k));
              K.place(clodsP, i, [x, y, -1.35 + 0.4 * K.hash(i, 5)], [t * 4.2, i, 0], 1);
            }
            clodsP.instanceMatrix.needsUpdate = true;

            for (let i = 0; i < 240; i++) {
              const x = (K.hash(i, 1) - 0.5) * 18, zz = -0.2 + K.hash(i, 2) * 6, y = ((K.hash(i, 3) * 6 - t * 9.5) % 6 + 6) % 6 + 0.1;
              const underTarp = Math.abs(x) < 4.5 && zz < 1.2;
              if (underTarp) rainP.setMatrixAt(i, Z4);
              else { M4.makeTranslation(x, y + 0.1, zz); rainP.setMatrixAt(i, M4); }
            }
            rainP.instanceMatrix.needsUpdate = true;
          }
        },

        overlay(ctx, t, W, H) {
          if (S2.dip > 0.002) { ctx.globalAlpha = 0.94 * S2.dip; ctx.fillStyle = DIPC; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }

          // 4 dias vazios em destaque rítmico limpo (C27)
          const DAY_LABELS = [
            [T.d1, T.d2 - 0.04, 'DIA 1', 'NADA'],
            [T.d2, T.d3 - 0.04, 'DIA 2', 'NADA'],
            [T.d3, T.d4 - 0.04, 'DIA 3', ''],
            [T.d4, 38.28,       'DIA 4', ''],
          ];
          for (const [t0, t1, main, sub] of DAY_LABELS) {
            if (t < t0 || t > t1 + 0.18) continue;
            const a = K.smooth(t0, t0 + 0.10, t) * (1 - K.smooth(t1, t1 + 0.18, t));
            ctx.save(); ctx.globalAlpha = a;
            const fs = Math.round(H * 0.072);
            ctx.font = `400 ${fs}px "Anton"`; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
            ctx.shadowColor = 'rgba(0,0,0,0.88)'; ctx.shadowBlur = 22;
            ctx.fillStyle = '#fff3d8';
            ctx.fillText(sub ? `${main}  ·  ${sub}` : main, W / 2, H * 0.87 + (1 - a) * 14);
            ctx.restore();
          }

          // Legendas discretas de contexto (estilo v7 B06)
          const CAPS = [
            [10.55, 16.55, '14 DE MAIO · 190 ANOS DA EXECUÇÃO DOS MALÊS'],
            [26.50, 31.00, 'BURACO DO TAMANHO DE 3 VAGAS · CHUVA FORTE'],
            [56.55, 59.35, 'QUASE 3 METROS DE ATERRO · PUPILEIRA'],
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
      const ev = (t, kind, note, o = {}) => EV.push(Object.assign({ t: +t.toFixed(2), kind, reason: `scene:B07@${t.toFixed(2)}`, note }, o));
      window.__leito = 'quiet morning outdoor gathering shifting into steady heavy rain pouring on asphalt and a plastic tarp';
      window.__leitoEnv = [
        [0, 0.26, 0], [16.8, 0.56, 0], [18.9, 0.42, 0],
        [19.2, 0.46, 0], [23.0, 0.86, 0], [38.1, 0.94, 0], [40.1, 0.62, 0],
        [40.4, 0.46, 1], [59.1, 0.68, 1], [DUR, 0.62, 1],
      ];
      // Leito contínuo grave-suave (sem mascarar voz 200-4000 Hz) + textura de chuva a partir de 22.8 s
      k.noise(0, { dur: DUR, color: 'brown', filter: 'lowpass', f: 185, a: 0.6, hold: DUR - 1.2, gain: 0.11, bus: 'amb' });
      k.noise(22.8, { dur: 17.5, color: 'pink', filter: 'lowpass', f: 1350, a: 0.5, hold: 16.2, gain: 0.18, bus: 'amb' });
      k.noise(40.1, { dur: DUR - 40.1, color: 'pink', filter: 'lowpass', f: 560, a: 0.4, hold: DUR - 41.0, gain: 0.14, bus: 'amb' });

      // C26: cerimônia inter-religiosa -> tambor suave -> flores -> 190 anos -> para em "fuzilados" -> [respiro 2]
      BEATS.forEach((t, i) => {
        k.play('thud', t, { gain: i % 4 === 0 ? 0.92 : 0.72, f: i % 4 === 0 ? 96 : 118 });
        k.play('tock', t, { gain: 0.24, f: 220 });
      });
      ev(T.cerimonia, 'thud', 'tambor suave inicia cerimônia inter-religiosa no estacionamento', { som: 'sint' });
      ev(7.80, 'thud', 'pulso calmo do tambor enquanto flores chegam ao chão', { som: 'sint' });
      [4.5, 6.1, 7.7, 9.3].forEach((t) => k.play('pop', t, { gain: 0.25, f: 480 }));

      k.play('thud', T.anos190, { gain: 1.05, f: 68 });
      ev(T.anos190, 'thud', 'eco grave dos 190 anos dos condenados dos malês', { som: 'sint' });

      k.play('thud', T.fuzilados, { gain: 1.15, f: 52 });
      ev(T.fuzilados, 'thud', 'tambor cessa em respeito em fuzilados', { som: 'sint' });

      // [respiro 2] C26 (16.982–18.982 s)
      k.noise(T.resp1a, { dur: 2.0, color: 'brown', filter: 'lowpass', f: 340, a: 0.25, hold: 1.35, gain: 0.18, bus: 'amb' });
      k.play('thud', T.resp1a + 0.15, { gain: 0.72, f: 66 });
      ev(T.resp1a + 0.15, 'thud', 'respiro 2 flores e velas diante do retângulo demarcado', { som: 'sint' });

      // C27: transição para temporal noturno -> chuva pesada -> lama/pás -> 4 dias vazios -> [respiro 2] chuva na lona
      k.play('whoosh', J[0] - 0.18, { dur: 0.55, gain: 0.85 }); k.play('thud', J[0] - 0.10, { gain: 0.95, f: 78 });
      ev(J[0] - 0.10, 'thud', 'manhã dá lugar à montagem da escavação sob tempo fechado', { som: 'sint' });

      k.play('impact', T.temporal, { gain: 1.28 }); k.play('thud', T.temporal, { gain: 1.32, f: 52 });
      ev(T.temporal, 'impact', 'trovão e temporal desabando sobre a lona azul', { som: 'heavy rain storm starting suddenly with a low distant thunder on wet asphalt and a plastic tarp', som_dur: 4.5, som_ganho: 2.6 });

      k.play('thud', T.lona, { gain: 0.95, f: 74 }); k.play('slap', T.lona + 0.05, { gain: 0.45 });
      ev(T.lona, 'thud', 'chuva pesada sacode a lona esticada sobre o buraco de três vagas', { som: 'sint' });

      k.play('impact', T.lama, { gain: 0.92 }); k.play('thud', T.lama, { gain: 0.96, f: 84 });
      ev(T.lama, 'impact', 'pás cavando água e lama dentro da vala', { som: 'sint' });

      // 4 batidas secas compassadas nos 4 dias vazios
      DAYS.forEach((t, i) => {
        k.play('thud', t, { gain: 1.22, f: 64 - i * 4 });
        k.play('stamp', t, { gain: 0.82 });
        ev(t, 'thud', `batida seca abafada do dia ${i + 1} sem nada`, { som: 'sint' });
      });

      // [respiro 2] C27 (38.169–40.169 s): chuva forte batendo na lona azul
      k.noise(T.resp2a, { dur: 2.0, color: 'pink', filter: 'lowpass', f: 1600, a: 0.18, hold: 1.45, gain: 0.24, bus: 'amb' });
      [38.30, 38.68, 39.08, 39.46, 39.84].forEach((t, i) => k.play('tick', t, { gain: 0.26, f: 820 + i * 90, pan: -0.3 + i * 0.15 }));
      k.play('thud', T.resp2a + 0.08, { gain: 0.92, f: 58 });
      ev(T.resp2a + 0.08, 'thud', 'respiro 2 chuva pesada batendo na lona azul sobre a vala escura', { som: 'heavy rain drumming loudly on a taut plastic tarp at night', som_dur: 2.1, som_ganho: 2.5 });

      // C28: corte lateral -> 1,5 m -> passam da marca -> camadas -> pá -> quase 3 metros -> [respiro 2]
      k.play('whoosh', J[1] - 0.18, { dur: 0.55, gain: 0.82 }); k.play('thud', J[1] - 0.10, { gain: 0.96, f: 74 });
      ev(J[1] - 0.10, 'thud', 'corte lateral abre o subsolo sob o pátio da Pupileira', { som: 'sint' });

      k.play('thud', T.m15, { gain: 1.05, f: 88 }); k.play('ding', T.m15 + 0.03, { gain: 0.36, f: 'D5' });
      ev(T.m15, 'thud', 'marca luminosa de um metro e meio', { som: 'sint' });

      k.play('impact', T.passaram, { gain: 1.08 }); k.play('thud', T.passaram, { gain: 1.12, f: 68 });
      ev(T.passaram, 'impact', 'escavação passa direto da marca de um metro e meio', { som: 'sint' });

      k.play('impact', T.camadas, { gain: 1.02 }); k.play('thud', T.camadas, { gain: 1.05, f: 78 });
      ev(T.camadas, 'impact', 'pá raspa camadas de pedra e entulho de épocas diferentes', { som: 'sint' });

      [51.75, 53.05, 54.35].forEach((t, i) => {
        k.play('impact', t, { gain: 0.88, pan: 0.15 });
        k.play('thud', t, { gain: 0.96, f: 82 - i * 6 });
        if (i === 0) ev(t, 'impact', 'pá descendo mais fundo no aterro da Pupileira', { som: 'sint' });
      });

      k.play('riser', T.m3 - 0.95, { dur: 0.95, gain: 0.24 });
      k.play('impact', T.m3, { gain: 1.32 }); k.play('thud', T.m3, { gain: 1.36, f: 48 });
      ev(T.m3, 'thud', 'grave profundo em quase três metros de cidade soterrando o passado', { som: 'sint' });

      // [respiro 2] C28 (59.271–61.271 s): régua luminosa chegando perto dos 3 metros
      k.noise(T.resp3a, { dur: 2.0, color: 'brown', filter: 'lowpass', f: 300, a: 0.22, hold: 1.4, gain: 0.18, bus: 'amb' });
      k.play('thud', T.resp3a + 0.12, { gain: 0.86, f: 52 });
      ev(T.resp3a + 0.12, 'thud', 'respiro 2 régua luminosa nos três metros de profundidade', { som: 'sint' });
    },
  };
})());
