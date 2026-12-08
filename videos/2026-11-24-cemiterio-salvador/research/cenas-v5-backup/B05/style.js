// B05 — cenas 25–28 do mapa (45,5 s; o cartão 24 é o CP3). A igreja e a lei.
// I: nave à luz de velas, lápides numeradas no piso, avanço porta → altar, sino em "igreja", sobe ao retábulo dourado →
// O: a porta se abre, plano contínuo porta → ladeira → terreno das covas ao longe (respiro: segue viajando) →
// P: papel oficial com selo de cera, carimbo em "proibia"; a planta do Campo Santo se desenha na folha ao lado (pena), recua →
// M: moedas caem numa bandeja de prata em "negócio", livro de contas ao lado, câmera desliza de lado.
// Gatilhos de words.json (início do bloco = 252,3 s). Sem rosto, sem gente. Moedas: queda analítica determinística.
window.PRELOAD = [
  new Promise((res) => { const s = document.createElement('script'); s.src = './qkit.js'; s.onload = res; s.onerror = res; document.head.appendChild(s); }),
];

window.STYLE = window.registerStyle((() => {
  const DUR = 45.5;
  const PX = 300, MX = 600;
  const J = [13.9, 23.0, 36.65];
  const zoneOf = (t) => (t < J[0] ? 'I' : t < J[1] ? 'O' : t < J[2] ? 'P' : 'M');
  const T_BELL = 4.76, T_DOOR = 14.0, T_STAMP = 23.86, PLAN0 = 28.6, PLAN1 = 33.8;
  const COIN0 = 38.3, NCOIN = 34;
  const ground = (z) => (z < 2 ? -0.25 : Math.max(-5.0, -0.25 - 0.1 * (z - 2)));

  // ---------------- câmera
  const CAM = {
    I: [[0, [0, 1.85, -1.6]], [4.8, [0, 1.9, -11]], [9.6, [0, 1.95, -21.5]], [11.0, [0, 2.0, -25.2]], [12.4, [0, 3.6, -27.6]], [J[0], [0, 6.3, -28.8]]],
    IA: [[0, [0, 0.9, -14]], [4.8, [0, 0.7, -22]], [9.6, [0, 0.8, -31]], [11.0, [0, 1.1, -32]], [12.4, [0, 3.6, -35]], [J[0], [0, 6.4, -35.5]]],
    O: [[J[0], [0, 1.75, -4.4]], [14.9, [0, 1.8, -0.4]], [15.8, [0, 1.7, 4.8]], [17.0, [0.3, 1.2, 13]], [18.6, [0, 0.6, 26]], [19.1, [-0.5, 0.2, 30]], [J[1], [3.0, -0.9, 54]]],
    OA: [[J[0], [0, 2.0, 8]], [14.9, [0, 1.9, 12]], [15.8, [0, 1.2, 25]], [17.0, [0, -2.0, 38]], [18.6, [0, -4.6, 70]], [19.1, [0, -4.8, 78]], [J[1], [1, -5.0, 96]]],
    P: [[J[1], [PX - 0.25, 2.2, 1.6]], [25.0, [PX - 0.5, 2.1, 1.3]], [26.6, [PX + 0.4, 2.4, 1.4]], [PLAN0, [PX + 0.52, 2.45, 1.2]], [PLAN1, [PX + 0.55, 2.45, 1.0]], [35.0, [PX + 0.4, 2.9, 1.8]], [J[2], [PX + 0.2, 3.5, 2.6]]],
    PA: [[J[1], [PX - 0.55, 0.78, 0.05]], [25.0, [PX - 0.55, 0.78, 0.0]], [26.6, [PX + 0.5, 0.78, 0.0]], [PLAN0, [PX + 0.55, 0.78, 0.0]], [PLAN1, [PX + 0.55, 0.78, -0.02]], [35.0, [PX + 0.2, 0.78, 0]], [J[2], [PX, 0.78, 0]]],
    M: [[J[2], [MX - 1.3, 1.45, 1.4]], [COIN0, [MX - 0.85, 1.4, 1.3]], [42.0, [MX + 0.05, 1.35, 1.25]], [DUR, [MX + 0.55, 1.3, 1.2]]],
    MA: [[J[2], [MX - 0.3, 0.82, 0]], [COIN0, [MX - 0.05, 0.82, 0]], [42.0, [MX + 0.3, 0.8, 0]], [DUR, [MX + 0.75, 0.8, 0]]],
  };
  const FOV = { I: 42, O: 42, P: 38, M: 34 };
  const APER = { I: 0.012, O: 0.012, P: 0.004, M: 0.004 };
  const CENTER = { I: [0, 0, -18], O: [0, -2, 40], P: [PX, 0.8, 0], M: [MX, 0.8, 0] };
  const FOGR = { I: [14, 75], O: [60, 260], P: [8, 40], M: [6, 30] };
  const LT = {
    I: { top: '#1a120c', mid: '#241810', low: '#2a1c12', fog: '#2b1d14', sun: '#000000', pow: 0, elev: 0.5, env: 0.1, sky: 0, glow: 0 },
    O: { top: '#6f9ed6', mid: '#e8e2d4', low: '#f3e8d2', fog: '#e8dcc6', sun: '#fff0d8', pow: 3.4, elev: 0.42, env: 0.55, sky: 0.8, glow: 0.4 },
    P: { top: '#0a0604', mid: '#120a06', low: '#1a100a', fog: '#150d08', sun: '#000000', pow: 0, elev: 0.5, env: 0.14, sky: 0, glow: 0 },
    M: { top: '#0a0604', mid: '#120a06', low: '#1a100a', fog: '#150d08', sun: '#000000', pow: 0, elev: 0.5, env: 0.14, sky: 0, glow: 0 },
  };

  return {
    id: 'cemiterio-B05', name: 'B05 a igreja e a lei', duration: DUR, fonts: ['400 150px "Anton"'],
    render: { samples: 40, shutter: 0.3, tone: 'neutral', exposure: 1.15, bloom: 0.5, bloomThreshold: 0.95, vignette: 0.12, grain: 0.012, fov: 42, near: 0.03, far: 700, background: '#241810', shadows: true },

    build(S) {
      const { THREE, scene, camera } = S;
      const LP = window.QK, { PAL, B } = LP, MAT = LP.MAT;
      const C = (h) => new THREE.Color(h);
      const castAll = (o) => o.traverse((m) => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });
      const N = K.noise(19);

      K.env(S, { top: '#8fb0d0', horizon: '#ffd2a8', bottom: '#a08a6a', intensity: 0.4, panels: [{ pos: [10, 12, 30], size: [10, 10], color: '#ffe0c0', power: 8, round: true }] });
      const sun = K.sun(S, { pos: [10, 28, 60], target: [0, -2, 30], color: '#fff0d8', power: 3.4, size: 60, soft: 1.2, mapSize: 4096, far: 220, normalBias: 0.03 });
      const skyL = K.skyLight(S, { color: '#bcd0f0', power: 0.7, size: 50, center: [0, -2, 30], mapSize: 2048, spread: 0.9 });
      scene.fog = new THREE.Fog('#2b1d14', 14, 75);
      const sky = LP.sky(S, { top: '#6f9ed6', mid: '#e8e2d4', low: '#f3e8d2', glowDir: [0.2, 0.4, 0.9], glowC: '#fff0d8', glow: 0.4 });
      const LTc = {}; for (const z in LT) { const o = LT[z]; LTc[z] = Object.assign({}, o, { top: C(o.top), mid: C(o.mid), low: C(o.low), fog: C(o.fog), sun: C(o.sun) }); }
      const dipAt = (t) => { let d = 0; for (const j of J) d = Math.max(d, 1 - K.smooth(0, 0.5, Math.abs(t - j))); return d; };
      const GOLD = new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 0.45, metalness: 0.15, emissive: '#7a5518', emissiveIntensity: 0.18 });

      // ================================================= I/O: a igreja (x 0), nave z 0 → -36, porta em z 0
      // chão e paredes
      { const b = B(400);
        b.box(11.6, 0.3, 36.4, [0, -0.15, -18.1], '#4a382c', { amt: 0.45, seg: 6 });
        b.box(0.5, 9.2, 36.6, [-5.85, 4.6, -18.1], PAL.whitewash, { amt: 0.35, seg: 3 }); b.box(0.5, 9.2, 36.6, [5.85, 4.6, -18.1], PAL.whitewash, { amt: 0.35, seg: 3 });
        b.box(12.2, 9.2, 0.5, [0, 4.6, -36.25], PAL.whitewash, { amt: 0.35 });
        b.box(4.1, 9.2, 0.5, [-3.75, 4.6, 0.25], PAL.whitewash, { amt: 0.35 }); b.box(4.1, 9.2, 0.5, [3.75, 4.6, 0.25], PAL.whitewash, { amt: 0.35 }); b.box(3.6, 4.2, 0.5, [0, 7.1, 0.25], PAL.whitewash, { amt: 0.35 });
        b.box(12.2, 0.3, 36.8, [0, 9.35, -18.1], '#4a3022', { amt: 0.4, seg: 3 });
        for (let z = -3; z > -36; z -= 4.2) { b.box(11.6, 0.34, 0.4, [0, 9.05, z], '#2e1e14', { amt: 0.4 }); for (const sx of [-1, 1]) b.box(0.5, 9, 0.5, [sx * 5.4, 4.5, z], '#ece2cc', { amt: 0.3 }); }
        // telhado em duas águas e empena
        b.box(6.9, 0.3, 37.2, [-2.9, 10.8, -18.1], PAL.roof, { amt: 0.6, rot: [0, 0, 0.46] }); b.box(6.9, 0.3, 37.2, [2.9, 10.8, -18.1], PAL.roof, { amt: 0.6, rot: [0, 0, -0.46] });
        const tri = new THREE.Shape(); tri.moveTo(-5.9, 0); tri.lineTo(5.9, 0); tri.lineTo(0, 3.1); tri.closePath();
        b.raw(new THREE.ExtrudeGeometry(tri, { depth: 0.5, bevelEnabled: false }), [0, 9.5, 0.0], PAL.whitewash, { amt: 0.35 });
        // torres da fachada
        for (const sx of [-1, 1]) { b.box(3, 15, 3, [sx * 5.2, 7.5, 1.4], PAL.whitewash, { amt: 0.4 }); b.box(3.3, 0.4, 3.3, [sx * 5.2, 12.2, 1.4], '#e2d6bf', { amt: 0.3 }); b.box(1.2, 1.8, 0.2, [sx * 5.2, 13.2, 2.95], '#2a1c14', { amt: 0.2 }); b.cone(2.4, 3.2, 4, [sx * 5.2, 16.5, 1.4], '#7f9aa3', { rot: [0, Math.PI / 4, 0] }); }
        b.box(0.3, 2.2, 0.3, [0, 13.4, 0.35], '#e2d6bf', { amt: 0.3 }); b.box(1.2, 0.3, 0.3, [0, 13.9, 0.35], '#e2d6bf', { amt: 0.3 });
        // degraus na porta
        b.box(5, 0.2, 1.6, [0, -0.1, 1.1], '#cbbfa8', { amt: 0.4 }); b.box(5.6, 0.2, 1.0, [0, -0.3, 2.1], '#bfb39c', { amt: 0.4 });
        // janelas altas (luz fria)
        scene.add(b.mesh()); }
      { const wm = new THREE.MeshStandardMaterial({ color: '#000', emissive: '#8fb0e0', emissiveIntensity: 1.2, flatShading: true });
        const wb = B(401); for (let z = -6; z > -34; z -= 4.2) for (const sx of [-1, 1]) wb.box(0.06, 2.2, 0.9, [sx * 5.58, 6.3, z], '#8fb0e0', { amt: 0.1 });
        scene.add(new THREE.Mesh(wb.geo(), wm)); }
      // lápides numeradas em grade (atlas de números num só plano por lápide)
      const COLS = [-4.5, -3.0, -1.5, 1.5, 3.0, 4.5], ROWS = Array.from({ length: 9 }, (_, i) => -3.4 - i * 2.4);
      { const b = B(410), pos = [], uvs = [], nor = []; let n = 0;
        const atlas = K.canvasTex(2048, 2048, (c) => { c.font = '400 150px "Anton"'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#2a1d14'; for (let i = 0; i < 64; i++) c.fillText(String(i + 1), (i % 8) * 256 + 128, Math.floor(i / 8) * 256 + 140); });
        for (const z of ROWS) for (const x of COLS) {
          b.box(1.3, 0.07, 2.0, [x, 0.035, z], ['#cfc3ad', '#c4b8a2', '#d6cab4'], { amt: 0.5 });
          const cx = n % 8, cy = Math.floor(n / 8), s = 0.9, u0 = cx / 8, v0 = 1 - (cy + 1) / 8, du = 1 / 8;
          const Y = 0.075, ax = x - s / 2, bx = x + s / 2, az = z - 0.5 - s / 2 + 0.3, bz = z - 0.5 + s / 2 + 0.3;
          pos.push(ax, Y, bz, bx, Y, bz, bx, Y, az, ax, Y, bz, bx, Y, az, ax, Y, az); uvs.push(u0, v0, u0 + du, v0, u0 + du, v0 + du, u0, v0, u0 + du, v0 + du, u0, v0 + du);
          for (let k = 0; k < 6; k++) nor.push(0, 1, 0); n++;
        }
        scene.add(b.mesh());
        const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
        const nm = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ map: atlas, transparent: true, alphaTest: 0.35, roughness: 0.9, polygonOffset: true, polygonOffsetFactor: -2 })); nm.receiveShadow = true; scene.add(nm); }
      // lápides ornadas perto do altar: moldura dourada, cruz e remates
      { const b = B(420);
        for (const z of [-26.2, -28.9]) for (const x of [-4.2, -2.1, 2.1, 4.2]) {
          b.box(1.7, 0.08, 2.3, [x, 0.04, z], '#d8cbb2', { amt: 0.4 });
          b.box(1.5, 0.1, 2.1, [x, 0.06, z], '#9a8468', { amt: 0.5 });
          b.box(1.3, 0.12, 1.9, [x, 0.07, z], '#d4c6aa', { amt: 0.4 });
          b.box(0.12, 0.14, 1.0, [x, 0.1, z], PAL.gold, { amt: 0.5 }); b.box(0.6, 0.14, 0.12, [x, 0.1, z - 0.15], PAL.gold, { amt: 0.5 });
          for (const [dx, dz] of [[-0.55, -0.85], [0.55, -0.85], [-0.55, 0.85], [0.55, 0.85]]) b.ico(0.08, 0, [x + dx, 0.14, z + dz], PAL.gold, { amt: 0.5 });
        }
        const m = new THREE.Mesh(b.geo(), GOLD); m.receiveShadow = true; m.castShadow = true; scene.add(m); }
      // altar, degraus e retábulo dourado
      { const b = B(430);
        for (let i = 0; i < 3; i++) b.box(10.4 - i * 1.2, 0.3, 4.2 - i * 1.0, [0, 0.15 + i * 0.3, -33 - i * 0.2], ['#d8ccb4', '#cbbea6'], { amt: 0.4 });
        b.box(3.4, 1.2, 1.3, [0, 1.5, -33.4], PAL.whitewash, { amt: 0.3 }); b.box(3.6, 0.12, 1.5, [0, 2.15, -33.4], PAL.gold, { amt: 0.4 });
        for (const sx of [-1, 1]) for (const k of [0, 1]) { b.cyl(0.05, 0.07, 0.9, 6, [sx * (1.2 + k * 0.6), 2.7, -33.4], PAL.gold, { amt: 0.4 }); }
        scene.add(b.mesh());
        const g = B(431), r = K.rng(12);
        g.box(11.6, 9, 0.6, [0, 4.5, -35.85], '#c9962f', { amt: 0.7, seg: 4, segY: 4 });
        for (const sx of [-1, 1]) { g.box(0.9, 8.4, 0.9, [sx * 4.6, 4.3, -35.4], '#e0b24a', { amt: 0.6, seg: 2, segY: 4 }); g.box(1.6, 0.6, 1.2, [sx * 4.6, 8.6, -35.4], '#e8c060', { amt: 0.5 }); for (let k = 0; k < 5; k++) g.cyl(0.2, 0.2, 0.7, 6, [sx * 2.9, 1.8 + k * 1.5, -35.3], '#e8be58', { amt: 0.7, rot: [0, 0, 0] }); }
        g.box(3.8, 6.2, 0.4, [0, 4.6, -35.4], '#2a1a0c', { amt: 0.3 }); g.box(3.2, 5.6, 0.4, [0, 4.6, -35.25], '#e8c060', { amt: 0.5 });
        g.box(0.4, 3.0, 0.3, [0, 5.0, -35.0], '#fff0c8', { amt: 0.3 }); g.box(1.8, 0.4, 0.3, [0, 5.8, -35.0], '#fff0c8', { amt: 0.3 });
        for (let k = 0; k < 18; k++) { const a = (k / 18) * Math.PI; g.ico(0.2 + r() * 0.1, 0, [Math.cos(a) * 3.6, 8.6 + Math.sin(a) * 0.4 + 0.2, -35.4], ['#f0d070', '#e0b24a'], { amt: 0.6 }); }
        for (const sx of [-1, 1]) for (let k = 0; k < 3; k++) { g.box(1.7, 1.9, 0.3, [sx * 3.1, 2.6 + k * 2.1, -35.45], '#2a1a0c', { amt: 0.3 }); g.cone(0.32, 1.1, 4, [sx * 3.1, 2.6 + k * 2.1 - 0.2, -35.2], '#f0d070', { amt: 0.6, rot: [0, Math.PI / 4, 0] }); g.ico(0.14, 0, [sx * 3.1, 2.6 + k * 2.1 + 0.5, -35.2], '#fff0c8', { amt: 0.4 }); }
        const gm = new THREE.Mesh(g.geo(), GOLD); gm.receiveShadow = true; gm.castShadow = true; scene.add(gm); }
      // velas: castiçais ao longo da nave e no altar; chamas que tremem (o movimento do começo)
      const flames = [], candleLights = [];
      const flameGeo = new THREE.ConeGeometry(0.026, 0.11, 5).translate(0, 0.07, 0), flameMat = LP.glowMat('#ffb050', 4);
      const addCandle = (x, y, z, hgt = 0.22) => { const cb = B(500 + flames.length); cb.cyl(0.03, 0.032, hgt, 7, [x, y + hgt / 2, z], '#efe3c8', { amt: 0.2 }); scene.add(cb.mesh()); const f = new THREE.Mesh(flameGeo, flameMat); f.position.set(x, y + hgt, z); scene.add(f); flames.push({ f, ph: flames.length * 1.3 }); };
      { const sb = B(490);
        for (let z = -3.8; z > -32; z -= 4.6) for (const sx of [-1, 1]) {
          const x = sx * 1.15; sb.cyl(0.04, 0.07, 1.45, 6, [x, 0.75, z], PAL.iron, { amt: 0.3 }); sb.cyl(0.14, 0.14, 0.04, 8, [x, 1.5, z], PAL.gold, { amt: 0.3 }); sb.cyl(0.14, 0.2, 0.05, 8, [x, 0.04, z], PAL.iron, { amt: 0.3 });
          for (const [dx, dz] of [[-0.07, 0], [0.07, 0.03], [0, -0.07]]) addCandle(x + dx, 1.52, z + dz, 0.3 + K.hash(z, dx) * 0.1);
        }
        for (const sx of [-1, 1]) for (const k of [-1, 0, 1]) { sb.cyl(0.04, 0.05, 0.5, 6, [sx * 2.2 + k * 0.24, 2.6, -33.4], PAL.gold, { amt: 0.3 }); addCandle(sx * 2.2 + k * 0.24, 2.85, -33.4, 0.4); }
        scene.add(sb.mesh()); }
      for (const z of [-5, -12, -19, -26, -31, -34]) { const l = new THREE.PointLight('#ffa850', 0, 0, 2); l.position.set(0, 2.1, z); scene.add(l); candleLights.push({ l, z, ph: z * 0.37 }); }
      // porta de entrada: duas folhas que abrem para fora
      const leaves = [];
      for (const sx of [-1, 1]) {
        const lb = B(440 + sx), g = new THREE.Group();
        lb.box(1.7, 4.9, 0.14, [-sx * 0.85, 2.45, 0], '#4a2e22', { amt: 0.5, seg: 2, segY: 3 });
        for (let k = 0; k < 4; k++) lb.box(1.5, 0.12, 0.18, [-sx * 0.85, 0.7 + k * 1.15, 0], PAL.iron, { amt: 0.2 });
        for (const dx of [0.35, 0.85, 1.35]) lb.box(0.06, 4.7, 0.18, [-sx * dx, 2.45, 0], '#5a3a2a', { amt: 0.4 });
        g.add(lb.mesh()); g.position.set(sx * 1.75, 0, 0.18); castAll(g); scene.add(g); leaves.push({ g, sx });
      }
      // a ladeira e o terreno das covas
      scene.add(LP.ground({ x0: -150, x1: 150, z0: -60, z1: 190, n: 140, m: 130, h: (x, z) => ground(z) + (z > 4 ? N.fbm(x * 0.05, z * 0.05) * 0.9 * K.smooth(4, 20, z) : 0),
        col: (x, z) => { if (z < 3) return '#9a8a78'; const path = Math.abs(x - 1.5 * Math.sin(z * 0.05)) < 2.6 && z < 66; const covas = z > 66 && z < 125 && Math.abs(x) < 34; return path ? (K.hash(x, z) < 0.5 ? '#bda27c' : '#b09670') : covas ? (K.hash(x, z) < 0.5 ? '#6e5038' : '#7a5a40') : (K.hash(x * 2, z) < 0.5 ? PAL.meadow : PAL.grass); }, seed: 451 }));
      { const b = B(460), r = K.rng(33);
        for (let i = 0; i < 46; i++) { const x = -26 + (i % 12) * 4.6 + r() * 1.6, z = 72 + Math.floor(i / 12) * 8 + r() * 2; b.ico(1.0 + r() * 0.6, 1, [x, ground(z) + 0.08, z], ['#5b3f2c', '#6b4a34', '#4a3122'], { scale: [1.5, 0.35, 0.8], jit: 0.07, amt: 0.8 }); }
        for (let i = 0; i < 26; i++) { const x = (i % 2 ? 1 : -1) * (14 + r() * 40), z = 20 + r() * 70, w = 4 + r() * 2.5, h = 3.2 + r() * 3; b.box(w, h, 4.5, [x, ground(z) + h / 2, z], [PAL.facadeA, PAL.facadeB, PAL.facadeD, PAL.whitewash], { amt: 0.5 }); b.cone(w * 0.72, 1.4, 4, [x, ground(z) + h + 0.7, z], PAL.roof, { rot: [0, Math.PI / 4, 0], scale: [1, 1, 0.7] }); }
        b.ico(60, 1, [-90, -6, 150], [PAL.forest, PAL.meadow], { scale: [1.6, 0.4, 0.8], jit: 4, amt: 0.6 }); b.ico(50, 1, [100, -6, 160], [PAL.forest, PAL.pine], { scale: [1.5, 0.4, 0.8], jit: 4, amt: 0.6 });
        scene.add(b.mesh());
        for (let i = 0; i < 14; i++) { const x = (i % 2 ? 1 : -1) * (8 + r() * 30), z = 6 + r() * 56; const m = new THREE.Mesh(LP.treeGeo(80 + i, PAL.forest, 1.3), MAT); m.position.set(x, ground(z), z); m.castShadow = true; scene.add(m); } }

      // ================================================= P: o papel oficial e a planta (x 300)
      const TY = 0.76;
      { const b = B(600);
        b.box(5, 0.08, 2.8, [PX, TY - 0.04, 0], '#5a3a28', { amt: 0.4, seg: 4 });
        b.box(20, 6, 0.3, [PX, 3, -2.2], '#2a1e16', { amt: 0.3 });
        for (const [lx, lz] of [[-2.3, -1.2], [2.3, -1.2], [-2.3, 1.2], [2.3, 1.2]]) b.box(0.12, 0.72, 0.12, [PX + lx, 0.36, lz], PAL.wood, { amt: 0.3 });
        b.cyl(0.035, 0.045, 0.06, 8, [PX + 0.02, TY + 0.03, -0.72], '#1d2430', { amt: 0.2 });
        scene.add(b.mesh()); }
      const LW = 0.9, LD = 1.26, LX = PX - 0.55, RX = PX + 0.55;
      const drawLetter = (c, w, h, stamped) => {
        c.fillStyle = '#d8c59a'; c.fillRect(0, 0, w, h);
        for (let i = 0; i < 500; i++) { c.fillStyle = `rgba(130,90,50,${0.03 + K.hash(i, 1) * 0.06})`; c.fillRect(K.hash(i, 2) * w, K.hash(i, 3) * h, 3 + K.hash(i, 4) * 8, 2 + K.hash(i, 5) * 5); }
        c.strokeStyle = 'rgba(40,24,12,0.95)'; c.lineCap = 'round'; c.lineWidth = 9;
        c.beginPath(); for (let x = 150; x < 550; x += 4) { const y = 120 + Math.sin(x * 0.1) * 9; x === 150 ? c.moveTo(x, y) : c.lineTo(x, y); } c.stroke();
        c.lineWidth = 6; c.beginPath(); for (let x = 220; x < 480; x += 4) { const y = 175 + Math.sin(x * 0.14 + 1) * 6; x === 220 ? c.moveTo(x, y) : c.lineTo(x, y); } c.stroke();
        c.lineWidth = 5; const r = K.rng(5);
        for (let ly = 250; ly < h - 230; ly += 38) { let x = 70 + r() * 20; while (x < w - 90) { const len = 36 + r() * 90; c.beginPath(); for (let xx = x; xx < Math.min(x + len, w - 80); xx += 3) { const y = ly + Math.sin(xx * 0.16) * 6 + Math.sin(xx * 0.45) * 4; xx === x ? c.moveTo(xx, y) : c.lineTo(xx, y); } c.stroke(); x += len + 16; } }
        c.lineWidth = 6; c.beginPath(); c.moveTo(380, h - 170); c.bezierCurveTo(430, h - 210, 470, h - 140, 560, h - 175); c.stroke();
        if (stamped) { c.strokeStyle = 'rgba(176,36,36,0.88)'; c.fillStyle = 'rgba(176,36,36,0.88)'; c.lineWidth = 12; c.strokeRect(430, 220, 190, 130); c.fillRect(448, 245, 154, 16); c.fillRect(448, 285, 154, 16); c.beginPath(); c.arc(525, 325, 0.1, 0, 7); c.stroke(); c.lineWidth = 7; c.beginPath(); c.moveTo(445, 232); c.lineTo(605, 338); c.moveTo(605, 232); c.lineTo(445, 338); c.stroke(); }
        const g = c.createRadialGradient(w / 2, h / 2, h * 0.3, w / 2, h / 2, h * 0.75); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(110,70,30,0.5)'); c.fillStyle = g; c.fillRect(0, 0, w, h);
      };
      const letterTex = K.canvasTex(700, 980, (c, w, h) => drawLetter(c, w, h, false)), letterKey = { v: false };
      const sheetMat = (tex) => [0, 1, 2, 3, 4, 5].map((i) => (i === 2 ? new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9 }) : new THREE.MeshStandardMaterial({ color: '#d8c8a0', roughness: 0.9 })));
      const letter = new THREE.Mesh(new THREE.BoxGeometry(LW, 0.008, LD), sheetMat(letterTex)); letter.position.set(LX, TY + 0.004, 0); letter.rotation.y = 0.05; letter.castShadow = true; letter.receiveShadow = true; scene.add(letter);
      // selo de cera genérico (sem brasão real) e fitas
      { const b = B(610);
        b.cyl(0.085, 0.092, 0.022, 9, [0, 0.015, 0], ['#a8281f', '#b93024', '#962018'], { amt: 0.8, jit: 0.006 }); b.cyl(0.058, 0.058, 0.026, 9, [0, 0.022, 0], '#8e1c15', { amt: 0.6 }); b.cyl(0.03, 0.03, 0.03, 6, [0, 0.026, 0], '#c23a2c', { amt: 0.6 });
        b.box(0.04, 0.004, 0.2, [-0.03, 0.004, 0.13], '#7a1c18', { amt: 0.3, rot: [0, 0.3, 0] }); b.box(0.04, 0.004, 0.2, [0.04, 0.004, 0.13], '#7a1c18', { amt: 0.3, rot: [0, -0.3, 0] });
        const seal = b.mesh(); seal.position.set(LX + 0.02, TY + 0.008, 0.46); castAll(seal); scene.add(seal); }
      // a planta: folha em branco que recebe o traço
      const POW = 700, POH = 980;
      const WALL = [[110, 250], [590, 250], [590, 850], [110, 850], [110, 250]];
      const SEGS = [  // [pontos, janela de progresso, largura]
        [WALL.slice(0, 3), [0.0, 0.22], 18], [WALL.slice(2), [0.22, 0.5], 18],
        [[[110, 850], [110, 840]], [0.5, 0.5], 1],
        [[[270, 850], [270, 905], [330, 905], [330, 850]], [0.5, 0.56], 12], [[[370, 850], [370, 905], [430, 905], [430, 850]], [0.56, 0.62], 12],
        [[[350, 250], [350, 850]], [0.62, 0.7], 8], [[[110, 560], [590, 560]], [0.7, 0.78], 8],
        [[[350, 390], [350, 440]], [0.78, 0.78], 1],
        [[[270, 150], [430, 150], [430, 250], [270, 250], [270, 150]], [0.78, 0.9], 14], [[[262, 150], [350, 80], [438, 150]], [0.9, 0.96], 14], [[[350, 30], [350, 70]], [0.96, 1.0], 9], [[[332, 46], [368, 46]], [0.96, 1.0], 9],
        [[[150, 290], [310, 290], [310, 520], [150, 520], [150, 290]], [0.64, 0.78], 5], [[[390, 290], [550, 290], [550, 520], [390, 520], [390, 290]], [0.66, 0.78], 5],
        [[[150, 600], [310, 600], [310, 810], [150, 810], [150, 600]], [0.68, 0.78], 5], [[[390, 600], [550, 600], [550, 810], [390, 810], [390, 600]], [0.7, 0.78], 5],
      ];
      let penAt = [350, 250];
      const drawPlan = (c, w, h, prog) => {
        c.fillStyle = '#d9c598'; c.fillRect(0, 0, w, h);
        for (let i = 0; i < 500; i++) { c.fillStyle = `rgba(130,90,50,${0.03 + K.hash(i, 7) * 0.05})`; c.fillRect(K.hash(i, 8) * w, K.hash(i, 9) * h, 3 + K.hash(i, 10) * 8, 2 + K.hash(i, 11) * 5); }
        c.strokeStyle = '#241810'; c.lineCap = 'round'; c.lineJoin = 'round';
        for (const [pts, [a, b2], lw] of SEGS) {
          if (lw <= 1 || prog <= a) continue;
          const f = K.clamp((prog - a) / Math.max(0.001, b2 - a)); let len = 0; const L = []; for (let i = 1; i < pts.length; i++) { L.push(Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])); len += L[L.length - 1]; }
          let rem = f * len; c.lineWidth = lw * 1.35; c.beginPath(); c.moveTo(pts[0][0], pts[0][1]); let last = pts[0];
          for (let i = 1; i < pts.length && rem > 0; i++) { const k = Math.min(1, rem / L[i - 1]); last = [pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * k, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * k]; c.lineTo(last[0], last[1]); rem -= L[i - 1]; }
          c.stroke(); if (f < 1 && f > 0) penAt = last;
        }
        const g = c.createRadialGradient(w / 2, h / 2, h * 0.3, w / 2, h / 2, h * 0.75); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(110,70,30,0.45)'); c.fillStyle = g; c.fillRect(0, 0, w, h);
      };
      const planTex = K.canvasTex(POW, POH, (c, w, h) => drawPlan(c, w, h, 0)), planKey = { v: -1 };
      const plan = new THREE.Mesh(new THREE.BoxGeometry(LW, 0.008, LD), sheetMat(planTex)); plan.position.set(RX, TY + 0.004, 0); plan.rotation.y = -0.03; plan.castShadow = true; plan.receiveShadow = true; scene.add(plan);
      const quill = new THREE.Group();
      { const qb = B(620); qb.cyl(0.004, 0.006, 0.24, 5, [0, 0.12, 0], '#efe6d0', { amt: 0.2 }); qb.box(0.05, 0.003, 0.2, [0.02, 0.2, 0.0], '#f4efe4', { amt: 0.2, rot: [0, 0, -0.2] }); qb.cone(0.006, 0.02, 4, [0, 0.005, 0], '#1a1a1a', { amt: 0.1, rot: [Math.PI, 0, 0] }); quill.add(qb.mesh()); quill.rotation.set(0, 0, -0.55); scene.add(quill); }
      const stamp = new THREE.Group();
      { const sb = B(630); sb.box(0.24, 0.03, 0.17, [0, 0.015, 0], '#7a1c18', { amt: 0.3 }); sb.box(0.2, 0.07, 0.13, [0, 0.065, 0], PAL.woodLight, { amt: 0.4 }); sb.cyl(0.03, 0.035, 0.16, 7, [0, 0.17, 0], PAL.wood, { amt: 0.4 }); sb.ico(0.05, 1, [0, 0.27, 0], PAL.wood, { amt: 0.4 }); stamp.add(sb.mesh()); castAll(stamp); scene.add(stamp); }
      const stampXZ = [LX + (550 / 700 - 0.5) * LW, ((285 / 980) - 0.5) * LD];
      const kp = new THREE.PointLight('#ffb870', 1.4, 0, 2); kp.position.set(PX + 0.9, 1.3, 0.5); scene.add(kp);
      const spotP = K.spot(S, { pos: [PX + 2.4, 2.6, 1.0], target: [PX, TY, 0], color: '#ffd0a0', power: 30, angle: 0.5, penumbra: 0.7, soft: 0.3, mapSize: 2048, far: 12 });

      // ================================================= M: moedas, bandeja e livro de contas (x 600)
      const MY = 0.78;
      { const b = B(700);
        b.box(5.2, 0.08, 2.4, [MX, MY - 0.04, 0], '#4e3224', { amt: 0.4, seg: 4 });
        b.box(22, 7, 0.3, [MX, 3.5, -1.6], '#2a1e16', { amt: 0.3 });
        for (const [lx, lz] of [[-2.4, -1], [2.4, -1], [-2.4, 1], [2.4, 1]]) b.box(0.12, 0.72, 0.12, [MX + lx, 0.36, lz], PAL.wood, { amt: 0.3 });
        scene.add(b.mesh()); }
      const TRAY = { x: MX - 0.05, z: 0, top: 0.87 };
      { const b = B(710);
        b.cyl(0.42, 0.36, 0.04, 18, [TRAY.x, MY + 0.04, 0], '#a3a9b4', { amt: 0.2, shade: 0.2 }); b.cyl(0.47, 0.45, 0.06, 18, [TRAY.x, MY + 0.07, 0], '#8f96a2', { amt: 0.2 });
        b.cyl(0.39, 0.34, 0.03, 18, [TRAY.x, MY + 0.06, 0], '#b4bac5', { amt: 0.15 });
        b.cyl(0.2, 0.26, 0.05, 12, [TRAY.x, MY + 0.015, 0], '#bcc2cb', { amt: 0.2 });
        const m = new THREE.Mesh(b.geo(), LP.WET); m.castShadow = true; m.receiveShadow = true; scene.add(m); }
      const LGX = MX + 1.05;
      const ledTex = K.canvasTex(1000, 760, (c, w, h) => {
        c.fillStyle = '#e8d9b4'; c.fillRect(0, 0, w, h);
        c.strokeStyle = 'rgba(150,40,30,0.55)'; c.lineWidth = 4; for (const x of [70, 380, 430, 500, 810, 930]) { c.beginPath(); c.moveTo(x, 40); c.lineTo(x, h - 40); c.stroke(); }
        c.strokeStyle = 'rgba(110,80,50,0.35)'; c.lineWidth = 2; for (let y = 90; y < h - 40; y += 44) { c.beginPath(); c.moveTo(50, y); c.lineTo(w - 50, y); c.stroke(); }
        c.strokeStyle = 'rgba(40,24,12,0.9)'; c.lineCap = 'round'; c.lineWidth = 4; const r = K.rng(9);
        for (let y = 80; y < h - 50; y += 44) for (const [x0, x1] of [[85, 370], [515, 800]]) { let x = x0 + r() * 8; while (x < x1 - 20) { const len = 20 + r() * 55; c.beginPath(); for (let xx = x; xx < Math.min(x + len, x1); xx += 3) { const yy = y + Math.sin(xx * 0.2) * 4; xx === x ? c.moveTo(xx, yy) : c.lineTo(xx, yy); } c.stroke(); x += len + 14; } }
        c.lineWidth = 5; for (let y = 80; y < h - 50; y += 44) for (const x0 of [440, 940]) { c.beginPath(); c.moveTo(x0 - 6, y); c.quadraticCurveTo(x0 + 8, y - 12, x0 + 14, y + 2); c.stroke(); }
      });
      { const b = B(720);
        b.box(1.02, 0.03, 0.66, [LGX, MY + 0.015, 0], '#4a2618', { amt: 0.4 }); b.box(0.5, 0.045, 0.6, [LGX - 0.25, MY + 0.05, 0], '#d9c296', { amt: 0.2 }); b.box(0.5, 0.045, 0.6, [LGX + 0.25, MY + 0.05, 0], '#d9c296', { amt: 0.2 });
        b.box(0.03, 0.05, 0.62, [LGX, MY + 0.04, 0], '#3a1c10', { amt: 0.3 }); b.box(0.04, 0.003, 0.3, [LGX + 0.1, MY + 0.076, 0.4], '#b8493a', { amt: 0.3 });
        const m = b.mesh(); castAll(m); scene.add(m);
        const pg = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 0.6), new THREE.MeshStandardMaterial({ map: ledTex, roughness: 0.9 })); pg.rotation.x = -Math.PI / 2; pg.position.set(LGX, MY + 0.0735, 0); pg.receiveShadow = true; scene.add(pg); }
      const candleM = { x: MX - 0.75, z: -0.55 };
      { const b = B(730); b.cyl(0.07, 0.09, 0.04, 8, [candleM.x, MY + 0.02, candleM.z], PAL.gold, { amt: 0.3 }); b.cyl(0.015, 0.02, 0.2, 6, [candleM.x, MY + 0.14, candleM.z], PAL.gold, { amt: 0.3 }); b.cyl(0.03, 0.032, 0.28, 7, [candleM.x, MY + 0.38, candleM.z], '#efe3c8', { amt: 0.2 }); const m = b.mesh(); castAll(m); scene.add(m); }
      const mFlame = new THREE.Mesh(flameGeo, flameMat); mFlame.position.set(candleM.x, MY + 0.52, candleM.z); scene.add(mFlame);
      const mLamp = new THREE.PointLight('#ffa850', 2.0, 0, 2); mLamp.position.set(candleM.x, MY + 0.6, candleM.z + 0.1); scene.add(mLamp);
      const coinGeo = new THREE.CylinderGeometry(0.06, 0.06, 0.014, 10);
      const cm = (hex) => new THREE.MeshStandardMaterial({ color: hex, emissive: hex, emissiveIntensity: 0.18, roughness: 0.4, metalness: 0.3, flatShading: true });
      const coinMats = [cm('#e8b440'), cm('#aeb4be'), cm('#c87a48')];
      const coinI = coinMats.map((m) => { const im = new THREE.InstancedMesh(coinGeo, m, NCOIN); im.castShadow = true; im.receiveShadow = true; im.frustumCulled = false; scene.add(im); return im; });
      const COINS = Array.from({ length: NCOIN }, (_, i) => {
        const a = i * 2.39996, rr = 0.22 * Math.sqrt((i + 0.6) / NCOIN), layer = Math.floor(i / 8);
        return { t: COIN0 + i * 0.113 + (K.hash(i, 1) - 0.5) * 0.04, x: TRAY.x + Math.cos(a) * rr, z: Math.sin(a) * rr, y: TRAY.top - 0.008 + layer * 0.0135, m: i % 3, spin: 6 + K.hash(i, 2) * 8, A: 0.035 + K.hash(i, 3) * 0.03, tilt: (K.hash(i, 4) - 0.5) * 0.18 };
      });
      const coinT = (i) => COINS[i].t;
      const mkL = new THREE.PointLight('#ffd8b0', 0.6, 0, 2); mkL.position.set(MX - 1.2, 1.6, 1.4); scene.add(mkL);
      const spotM = K.spot(S, { pos: [MX + 1.8, 2.8, 1.8], target: [MX, 0.85, 0], color: '#ffd0a0', power: 40, angle: 0.5, penumbra: 0.7, soft: 0.3, mapSize: 2048, far: 12 });

      // ------------------------------------------------ câmera e luz
      const P = {}; for (const z of ['I', 'O', 'P', 'M']) { P[z] = K.mpath(CAM[z]); P[z + 'A'] = K.mpath(CAM[z + 'A']); }
      const _d = new THREE.Vector3(), _fog = new THREE.Color(), M4 = new THREE.Matrix4(), _p = new THREE.Vector3(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _s = new THREE.Vector3();
      const S2 = { fogHex: '#2b1d14', dip: 0 };
      return {
        update(t) {
          const z = zoneOf(t), p = P[z](t), a = P[z + 'A'](t);
          K.look(camera, p, a, FOV[z]); K.focus(camera, a, APER[z]);
          sky.position.copy(camera.position);
          const l = LTc[z], dip = dipAt(t), c0 = CENTER[z];
          _d.set(0.15, l.elev, 0.9).normalize();
          sun.target.position.set(c0[0], c0[1], c0[2]); sun.position.set(c0[0] + _d.x * 70, c0[1] + _d.y * 70, c0[2] + _d.z * 70);
          sun.color.copy(l.sun); sun.intensity = l.pow; sun.visible = l.pow > 0;
          skyL.target.position.set(c0[0], c0[1], c0[2]); skyL.intensity = l.sky; skyL.visible = l.sky > 0;
          scene.environmentIntensity = l.env;
          const u = sky.material.uniforms; u.top.value.copy(l.top); u.mid.value.copy(l.mid); u.low.value.copy(l.low); u.gd.value.copy(_d); u.gc.value.copy(l.sun); u.gk.value = l.glow;
          _fog.copy(l.fog); scene.fog.color.copy(_fog); const fr = FOGR[z]; scene.fog.near = fr[0] * (1 - 0.9 * dip); scene.fog.far = fr[1] * (1 - 0.8 * dip);
          S2.fogHex = '#' + _fog.getHexString(); S2.dip = dip;
          // velas: chamas e luzes tremem
          for (const f of flames) { const fk = 0.85 + 0.2 * Math.sin(t * 12 + f.ph) * Math.sin(t * 5.3 + f.ph * 2) + 0.08 * Math.sin(t * 31 + f.ph); f.f.scale.set(1 / Math.sqrt(fk), fk, 1 / Math.sqrt(fk)); f.f.rotation.z = 0.12 * Math.sin(t * 6.3 + f.ph); }
          for (const c of candleLights) { const fk = 0.85 + 0.15 * Math.sin(t * 11 + c.ph) * Math.sin(t * 7.3 + c.ph * 2); c.l.intensity = (z === 'I' ? 14 : 0) * fk; c.l.position.x = Math.sin(t * 0.7 + c.ph) * 0.3; }
          // porta se abre depois do corte da cena
          { const k = K.clamp((t - T_DOOR) / 1.0), e = 1 - Math.pow(1 - k, 3); for (const lf of leaves) lf.g.rotation.y = lf.sx * e * 1.5; }
          // papel e planta
          const st = t >= T_STAMP + 0.02;
          if (st !== letterKey.v) { letterKey.v = st; letterTex.redraw((c, w, h) => drawLetter(c, w, h, st)); }
          if (z === 'P') {
            const prog = K.clamp((t - PLAN0) / (PLAN1 - PLAN0)), key = Math.floor(prog * 500);
            if (key !== planKey.v) { planKey.v = key; planTex.redraw((c, w, h) => drawPlan(c, w, h, key / 500)); }
            // pena segue o traço
            const active = prog > 0 && prog < 1, px = RX + (penAt[0] / POW - 0.5) * LW, pz = (penAt[1] / POH - 0.5) * LD;
            quill.visible = t > PLAN0 - 0.4; const rest = prog <= 0 ? 0 : (prog >= 1 ? 1 : 0);
            quill.position.set(px - 0.01 + rest * 0.25 + (1 - rest) * 0, TY + 0.01 + rest * 0.1 + (active ? Math.max(0, Math.sin(t * 9)) * 0.004 : 0), pz + 0.02);
            if (prog <= 0) quill.position.set(RX + 0.55, TY + 0.2 - 0.18 * K.smooth(PLAN0 - 0.4, PLAN0, t), pz + 0.1);
            // carimbo desce em "proibia", sobe e sai
            const fall = K.seg(t, T_STAMP - 0.42, T_STAMP, K.ease.in), lift = K.smooth(T_STAMP + 0.18, T_STAMP + 0.8, t), away = K.smooth(T_STAMP + 0.9, T_STAMP + 1.7, t);
            stamp.visible = t > T_STAMP - 0.5 && t < T_STAMP + 1.8;
            stamp.position.set(stampXZ[0] + away * 0.7, TY + 0.012 + (1 - fall) * 0.7 + lift * 0.35, stampXZ[1]); stamp.rotation.y = 0.05 + (1 - fall) * 0.2;
          }
          kp.intensity = z === 'P' ? 1.4 * (1 + 0.08 * Math.sin(t * 10) * Math.sin(t * 4.1)) : 0; spotP.visible = z === 'P';
          // M: moedas caem na bandeja
          if (z === 'M') {
            for (let m = 0; m < 3; m++) { let n = 0;
              COINS.forEach((c, i) => {
                if (c.m !== m) return;
                const k = t - c.t, fallT = 0.5; let y, rx = 0, rz = 0, vis = true;
                if (k < -fallT) { vis = false; y = 3; } else if (k < 0) { const f = (k + fallT) / fallT; y = c.y + (2.2 - c.y) * (1 - f * f); rx = c.spin * (k + fallT); rz = c.spin * 0.7 * (k + fallT); } else { const d1 = 0.16, d2 = 0.09; const b1 = k < d1 ? 4 * (k / d1) * (1 - k / d1) * c.A : 0, b2 = k >= d1 && k < d1 + d2 ? 4 * ((k - d1) / d2) * (1 - (k - d1) / d2) * c.A * 0.35 : 0; y = c.y + b1 + b2; const set = K.smooth(0, 0.3, k); rx = c.tilt * set + (1 - set) * c.spin * 0.4; rz = c.tilt * 0.6 * set; }
                _p.set(c.x, y, c.z); _e.set(rx, 0, rz); _q.setFromEuler(_e); _s.setScalar(vis ? 1 : 0.001); M4.compose(_p, _q, _s); coinI[m].setMatrixAt(n++, M4);
              });
              coinI[m].count = n; coinI[m].instanceMatrix.needsUpdate = true; }
            const fk = 1 + 0.1 * Math.sin(t * 11) * Math.sin(t * 4.3) + 0.05 * Math.sin(t * 27); mLamp.intensity = 2.0 * fk; mFlame.scale.set(1 / Math.sqrt(fk), fk, 1 / Math.sqrt(fk));
          }
          mLamp.visible = z === 'M'; mFlame.visible = z === 'M'; mkL.visible = z === 'M'; spotM.visible = z === 'M'; kp.visible = z === 'P';
          for (const c of coinI) c.visible = z === 'M';
        },
        overlay(ctx, t, W, H) {
          if (S2.dip > 0.002) { ctx.globalAlpha = 0.96 * S2.dip; ctx.fillStyle = S2.fogHex; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }
        },
        coinT,
      };
    },

    sound(k) {
      const EV = []; window.__events = EV;
      const ev = (t, kind, note, o = {}) => EV.push(Object.assign({ t: +t.toFixed(2), kind, reason: `scene:B05@${t.toFixed(2)}`, note }, o));
      window.__leito = 'soft wind over an open hillside, distant sea';
      window.__leitoEnv = [[0, 0.05, 0], [14.5, 0.1, 0], [17.4, 0.9, 0], [22.6, 0.9, 0], [23.2, 0.12, 1], [36.4, 0.12, 1], [37, 0.1, 1], [DUR, 0.1, 1]];
      // nave: sala com eco e velas
      k.noise(0.1, { dur: 17.5, color: 'brown', filter: 'lowpass', f: 300, a: 0.5, hold: 15, gain: 0.08, bus: 'amb' });
      ev(0.1, 'ambient', 'nave de igreja com eco longo e velas crepitando', { som: 'inside a large stone church, long reverb, soft echoing room tone and candles crackling', som_dur: 17.5, som_inicio: true });
      // sino em "igreja"
      k.play('bell', T_BELL, { gain: 0.7, f: 330 }); k.play('bell', T_BELL + 0.9, { gain: 0.35, f: 330 });
      ev(T_BELL, 'bell', 'sino da igreja', { som: 'sint' });
      // passagens pela névoa
      for (const t of [J[0] - 0.25, J[1] - 0.25, J[2] - 0.25]) { k.play('whoosh', t, { dur: 0.45, gain: 0.55 }); ev(t, 'whoosh', 'passagem pela névoa', { som: 'sint' }); }
      // a porta se abre
      k.play('thud', T_DOOR, { gain: 0.8, f: 85 }); k.noise(T_DOOR, { dur: 1.0, color: 'brown', filter: 'lowpass', f: 380, a: 0.2, hold: 0.7, gain: 0.12 });
      ev(T_DOOR, 'thud', 'porta pesada de igreja se abre', { som: 'sint' });
      // vento na ladeira
      ev(15.0, 'ambient', 'vento do lado de fora da igreja, ladeira aberta', { som: 'wind outside a church door over an open hillside with distant sea', som_dur: 8, som_inicio: true });
      k.play('whoosh', 19.1, { dur: 0.9, gain: 0.35 }); ev(19.1, 'whoosh', 'rajada longa sobre o terreno, respiro', { som: 'a long gust of wind over an open field' });
      // papel e carimbo
      ev(23.1, 'paper', 'papel pousando na mesa', { som: 'a heavy sheet of paper settling on a wooden table' });
      k.play('stamp', T_STAMP, { gain: 1.0 }); k.play('thud', T_STAMP, { gain: 0.7, f: 110 });
      ev(T_STAMP, 'stamp', 'carimbo bate no papel', { som: 'sint' });
      // pena desenhando a planta
      { const n = 10, dt = (PLAN1 - PLAN0) / n; for (let i = 0; i < n; i++) { const t = PLAN0 + i * dt; k.play('stroke', t, { dur: dt * 0.9, material: 'pen', gain: 1.6, pan: 0.2 }); k.play('tick', t, { gain: 0.5 }); ev(t, 'tick', 'pena riscando a planta', { som: 'sint' }); } }
      ev(33.9, 'ambient', 'vela crepitando numa sala quieta', { som: 'a candle flame crackling in a quiet room', som_dur: 2.7, som_inicio: true });
      // sacristia e moedas em "negócio"
      ev(36.9, 'ambient', 'sala quieta de igreja, vela e silêncio', { som: 'quiet church sacristy room tone, faint candle crackle', som_dur: 8.5, som_inicio: true });
      for (let i = 0; i < NCOIN; i++) { const t = COIN0 + i * 0.113 + (K.hash(i, 1) - 0.5) * 0.04; k.play('coin', t, { gain: i === 0 ? 1.0 : 0.65, pan: -0.2 + (i % 3) * 0.2 }); k.play('tick', t, { gain: 0.3, f: 5200 }); ev(t, 'coin', 'moeda cai na bandeja de prata', { som: 'sint' }); }
    },
  };
})());
