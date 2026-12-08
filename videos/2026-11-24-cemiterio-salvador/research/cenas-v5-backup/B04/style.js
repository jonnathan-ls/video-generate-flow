// B04 — cenas 19–23 do mapa (55,7 s). Execução e registros.
// F: terreno aberto de dia (capim ao vento, quatro postes, corvo, órbita, nomes na terra, respiro recuando) →
// T: carroça com quatro volumes sob pano cinza, burro, plano médio lateral → K: três molduras, livro do Banguê no meio,
// coluna de traços se enche em "contar", 645 e 639 → E: o mesmo terreno ao poente, grua desce rente à terra em "aqui".
// Sem corpos, sem sangue: só postes, pano cinza e papel. Tempos de gatilho vêm de words.json (inicio do bloco = 190,1 s).
window.PRELOAD = [
  new Promise((res) => { const s = document.createElement('script'); s.src = './qkit.js'; s.onload = res; s.onerror = res; document.head.appendChild(s); }),
  new Promise((res) => { const im = new Image(); im.onload = () => { window.__livro = im; res(); }; im.onerror = () => res(); im.src = './livro.jpg'; }),
];

window.STYLE = window.registerStyle((() => {
  const DUR = 55.7;
  const TX = 300, KX = 600;
  const J = [26.95, 31.9, 46.2];
  const zoneOf = (t) => (t < J[0] ? 'F' : t < J[1] ? 'T' : t < J[2] ? 'K' : 'E');
  // gatilhos (words.json): nomes, números, "contar"
  const NAMES = [[14.64, 'Jorge da Cruz Barbosa'], [17.16, 'Pedro'], [17.64, 'Gonçalo'], [18.46, 'Joaquim']];
  const T_COUNT0 = 33.56, T_COUNT1 = 39.0;
  const N645 = 40.79, N639 = 42.58;
  const NP = [8.2, -0.4];                                   // centro do trecho de terra onde ficam os nomes
  const cartX = (t) => TX - 3.4 + (t - J[0]) * 1.4;

  // ---------------- câmera
  const orbit = (t0, t1, a0, a1, R0, R1, y0, y1, n) => { const out = []; for (let i = 0; i <= n; i++) { const u = i / n, e = u, a = K.lerp(a0, a1, e), R = K.lerp(R0, R1, e); out.push([t0 + (t1 - t0) * u, [R * Math.sin(a), K.lerp(y0, y1, e), R * Math.cos(a)]]); } return out; };
  const FP = [[0, [-7.5, 0.5, 16]], [3.0, [-4.6, 0.62, 11.2]], [5.6, [-2.1, 0.95, 7.0]]].concat(orbit(5.6, 12.3, -0.3, 1.15, 7.0, 5.0, 0.95, 2.2, 8).slice(1)).concat([
    [14.2, [4.6, 6.3, 6.6]], [19.4, [10.8, 6.6, 7.4]], [23.0, [15, 9, 11.5]], [J[0], [18.5, 11.5, 15.5]]]);
  const FA = [[0, [0.5, 1.3, 0]], [5.6, [0, 1.4, 0]], [12.3, [0, 1.4, 0]], [14.2, [NP[0] - 0.8, 0, NP[1] + 0.1]], [19.4, [NP[0] + 0.9, 0, NP[1] + 0.1]], [J[0], [NP[0] + 0.8, 0, NP[1]]]];
  const tc = (t) => cartX(t);
  const TPK = [], TAK = []; for (let i = 0; i <= 5; i++) { const t = J[0] + (J[1] - J[0]) * i / 5, x = tc(t); TPK.push([t, [x + 0.4 + i * 0.1, 1.5 - i * 0.04, 9.0 - i * 0.25]]); TAK.push([t, [x + 2.0, 1.0, 0]]); }
  const KP = [[J[1], [KX + 1.6, 2.2, 5.8]], [36.0, [KX + 1.0, 2.2, 3.4]], [40.5, [KX + 0.55, 2.15, 2.0]], [J[2], [KX + 0.35, 2.1, 1.4]]];
  const KA = [[J[1], [KX + 0.1, 2.2, -2.9]], [36.0, [KX + 0.3, 2.3, -2.9]], [40.5, [KX + 0.45, 2.3, -2.9]], [J[2], [KX + 0.45, 2.3, -2.9]]];
  const EP = [[J[2], [-14, 25, 28]], [49.5, [-6, 12, 17]], [52.5, [1, 3.6, 8.5]], [54.78, [2.5, 0.55, 5.2]], [DUR, [3.2, 0.5, 4.4]]];
  const EA = [[J[2], [0, 0, -2]], [49.5, [0, 0, -4]], [52.5, [1, 0.6, -6]], [54.78, [2, 0.7, -9]], [DUR, [2.2, 0.7, -9.5]]];
  const CAM = { F: FP, FA, T: TPK, TA: TAK, K: KP, KA, E: EP, EA };
  const FOV = { F: 44, T: 38, K: 36, E: 42 };
  const APER = { F: 0.012, T: 0.012, K: 0.006, E: 0.012 };
  const CENTER = { F: [4, 0, -2], T: [TX, 0, 0], K: [KX, 1.5, -2], E: [0, 0, -4] };
  const FOGR = { F: [30, 150], T: [30, 150], K: [9, 40], E: [35, 160] };
  const LT = {
    F: { top: '#6f9ed6', mid: '#dfe6e8', low: '#eef0ea', fog: '#dde4e6', sun: '#fff2e2', pow: 3.2, elev: 0.5, env: 0.55, sky: 0.8, glow: 0.3 },
    T: { top: '#6f9ed6', mid: '#dfe6e8', low: '#eef0ea', fog: '#dde4e6', sun: '#fff0dc', pow: 3.2, elev: 0.42, env: 0.55, sky: 0.8, glow: 0.3 },
    K: { top: '#120c08', mid: '#1a120c', low: '#20160e', fog: '#1a120c', sun: '#000000', pow: 0, elev: 0.5, env: 0.1, sky: 0, glow: 0 },
    E: { top: '#6a5d9a', mid: '#f2a08c', low: '#ffc29c', fog: '#e3a690', sun: '#ff9a62', pow: 3.0, elev: 0.09, env: 0.4, sky: 0.5, glow: 0.8 },
  };
  const TAGS = [[32.0, 37.6, 'JOÃO JOSÉ REIS, HISTORIADOR']];

  return {
    id: 'cemiterio-B04', name: 'B04 execução e registros', duration: DUR, fonts: ['400 150px "Anton"', '600 150px "Playfair"'],
    render: { samples: 40, shutter: 0.3, tone: 'neutral', exposure: 1.1, bloom: 0.4, bloomThreshold: 1.0, vignette: 0.12, grain: 0.012, fov: 44, near: 0.03, far: 700, background: '#dde4e6', shadows: true },

    build(S) {
      const { THREE, scene, camera } = S;
      const LP = window.QK, { PAL, B } = LP, MAT = LP.MAT;
      const C = (h) => new THREE.Color(h);
      const castAll = (o) => o.traverse((m) => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });
      const N = K.noise(14);
      const skins = [PAL.skinA, PAL.skinB, PAL.skinC, PAL.skinB];

      K.env(S, { top: '#8fb0d0', horizon: '#ffd2a8', bottom: '#a08a6a', intensity: 0.5, panels: [{ pos: [25, 10, -5], size: [10, 10], color: '#ffe0c0', power: 8, round: true }] });
      const sun = K.sun(S, { pos: [40, 40, 20], target: [4, 0, -2], color: '#fff2e2', power: 3, size: 40, soft: 1.2, mapSize: 4096, far: 160, normalBias: 0.03 });
      const skyL = K.skyLight(S, { color: '#bcd0f0', power: 0.7, size: 40, center: [4, 0, -2], mapSize: 2048, spread: 0.9 });
      scene.fog = new THREE.Fog('#dde4e6', 30, 150);
      const sky = LP.sky(S, { top: '#6f9ed6', mid: '#dfe6e8', low: '#eef0ea', glowDir: [0.85, 0.5, -0.15], glowC: '#fff2e2', glow: 0.3 });
      const LTc = {}; for (const z in LT) { const o = LT[z]; LTc[z] = Object.assign({}, o, { top: C(o.top), mid: C(o.mid), low: C(o.low), fog: C(o.fog), sun: C(o.sun) }); }
      const dipAt = (t) => { let d = 0; for (const j of J) d = Math.max(d, 1 - K.smooth(0, 0.5, Math.abs(t - j))); return d; };
      const windAmp = (t) => (t < 10.9 ? 1 : 1 - 0.88 * K.smooth(10.9, 11.7, t));

      // ================================================= F: o terreno aberto (x 0)
      const flat = (x, z) => K.smooth(8, 22, Math.hypot(x - 4, z));
      scene.add(LP.ground({ x0: -130, x1: 130, z0: -140, z1: 70, n: 130, m: 105, h: (x, z) => N.fbm(x * 0.03, z * 0.03) * 0.5 * flat(x, z) + Math.max(0, -z - 60) * 0.05,
        col: (x, z) => { const near = Math.hypot(x - 3, z - 1); const dirt = near < 24 + 7 * N.n2(x * 0.09, z * 0.09) ? 1 : 0; return dirt ? (K.hash(x, z) < 0.5 ? '#b49a74' : '#a68c68') : (K.hash(x * 2, z) < 0.5 ? PAL.meadow : '#98b062'); }, seed: 91 }));
      // trecho de terra escura para os nomes
      const patch = (() => { const b = B(120); b.box(8.6, 0.05, 6.4, [NP[0], 0.025, NP[1]], ['#6a4e38', '#725640'], { amt: 0.5, seg: 5 }); const m = b.mesh(); scene.add(m); return m; })();
      // postes
      const poles = new THREE.Group(); scene.add(poles);
      { const r = K.rng(5);
        [-2.4, -0.8, 0.8, 2.4].forEach((x, i) => {
          const b = B(130 + i);
          b.cyl(0.11, 0.14, 2.6, 6, [0, 1.3, 0], ['#3a2a20', '#2e2018', '#46332a'], { amt: 0.7, jit: 0.02, rot: [r.range(-0.03, 0.03), 0, r.range(-0.03, 0.03)] });
          b.cyl(0.15, 0.15, 0.08, 6, [0, 2.62, 0], '#241812', { amt: 0.4 });
          b.ico(0.5, 1, [0, 0.02, 0], ['#7a5a40', '#6a4a34'], { scale: [1, 0.3, 1], jit: 0.05, amt: 0.7 });
          const m = b.mesh(); m.position.set(x, 0, r.range(-0.1, 0.1)); poles.add(m);
        });
      }
      // pedras e tufos secos perto dos postes
      { const b = B(150), r = K.rng(8); for (let i = 0; i < 40; i++) { const a = r() * 6.28, d = 1 + r() * 9; b.ico(0.08 + r() * 0.2, 0, [3 + Math.cos(a) * d * 1.4, 0.03, 1 + Math.sin(a) * d], [PAL.rock, PAL.rockDark, '#b49a74'], { amt: 0.8, scale: [1, 0.5, 1] }); } scene.add(b.mesh()); }
      // capim: lâminas instanciadas, balançam no vento (o movimento dos 2 primeiros segundos)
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
      grassMat.customProgramCacheKey = () => 'grassSwayB04';
      { const blade = (ox, oz, rz, h) => { const g = new THREE.ConeGeometry(0.022, h, 3, 1).translate(0, h / 2, 0); g.rotateZ(rz); g.translate(ox, 0, oz); return LP.facet(g, (c, n, i) => LP.tone('#a9b862', c.y * 9 + i + ox * 50, 1.2).multiplyScalar(0.65 + c.y * 1.1)); };
        const gg = LP.merge([blade(0, 0, 0.05, 0.34), blade(0.05, 0.03, -0.2, 0.26), blade(-0.04, 0.04, 0.25, 0.3)]);
        const cnt = 9000, gi = new THREE.InstancedMesh(gg, grassMat, cnt), r = K.rng(77); let n = 0;
        for (let i = 0; i < cnt * 3 && n < cnt; i++) {
          const x = r.range(-16, 22), z = r.range(-12, 24);
          if (Math.abs(z) < 1.4 && Math.abs(x) < 4) continue;
          if (x > NP[0] - 5 && x < NP[0] + 5 && z > NP[1] - 3.8 && z < NP[1] + 3.8) continue;
          K.place(gi, n, [x, 0, z], [r.range(-0.12, 0.12), r.range(0, 6.28), r.range(-0.12, 0.12)], [r.range(0.8, 1.5), r.range(0.7, 1.6), r.range(0.8, 1.5)]);
          gi.setColorAt(n, new THREE.Color().setScalar(0.8 + r() * 0.4)); n++;
        }
        gi.count = n; gi.frustumCulled = false; gi.receiveShadow = true; scene.add(gi);
      }
      // cidade ao longe e morros
      { const b = B(160), r = K.rng(23);
        for (let i = 0; i < 26; i++) { const x = -70 + i * 6 + r() * 3, z = -78 - r() * 10, w = 4 + r() * 3, h = 3.2 + r() * 3.4; b.box(w, h, 4.5, [x, h / 2, z], [PAL.facadeA, PAL.facadeB, PAL.facadeD, PAL.whitewash], { amt: 0.5 }); b.cone(w * 0.72, 1.4, 4, [x, h + 0.7, z], PAL.roof, { rot: [0, Math.PI / 4, 0], scale: [1, 1, 0.7] }); }
        b.box(7, 8, 8, [22, 4, -86], PAL.whitewash, { amt: 0.4 }); b.cone(5.4, 2.4, 4, [22, 9.2, -86], PAL.roof, { rot: [0, Math.PI / 4, 0] });
        b.ico(34, 1, [-60, -2, -120], [PAL.forest, PAL.meadow], { scale: [1.6, 0.5, 0.8], jit: 3, amt: 0.6 }); b.ico(28, 1, [70, -2, -125], [PAL.forest, PAL.pine], { scale: [1.5, 0.45, 0.8], jit: 3, amt: 0.6 });
        scene.add(b.mesh());
        for (let i = 0; i < 9; i++) { const m = new THREE.Mesh(LP.treeGeo(40 + i, PAL.forest, 1.3), MAT); m.position.set(-40 + i * 12 + r() * 5, 0, -60 - r() * 8); m.castShadow = true; scene.add(m); }
      }
      // poeira do vento
      const NDU = 170, dust = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 0), new THREE.MeshBasicMaterial({ color: '#efe4cc', transparent: true, opacity: 0.55, depthWrite: false, fog: true }), NDU);
      dust.frustumCulled = false; scene.add(dust);
      const DP = Array.from({ length: NDU }, (_, i) => ({ x: K.hash(i, 1) * 36 - 14, y: 0.25 + K.hash(i, 2) * 3.2, z: K.hash(i, 3) * 34 - 10, s: 0.02 + K.hash(i, 4) * 0.04, v: 0.8 + K.hash(i, 5) * 0.7, ph: K.hash(i, 6) * 6 }));
      const dustPhase = (t) => (t < 10.9 ? t : 10.9 + 0.35 * (1 - Math.pow(1 - K.clamp((t - 10.9) / 0.7), 2)));
      // corvo
      const crow = new THREE.Group(), wingL = new THREE.Group(), wingR = new THREE.Group();
      { const b = B(170); b.ico(0.15, 1, [0, 0, 0], '#1a1a22', { scale: [1.7, 0.9, 0.9], amt: 0.3 }); b.ico(0.085, 1, [0.26, 0.05, 0], '#1a1a22', { amt: 0.3 }); b.cone(0.035, 0.16, 4, [0.4, 0.04, 0], '#3a3a44', { rot: [0, 0, -Math.PI / 2], amt: 0.2 }); b.box(0.3, 0.02, 0.2, [-0.3, 0, 0], '#1a1a22', { amt: 0.3 });
        crow.add(b.mesh());
        for (const [w, s] of [[wingL, 1], [wingR, -1]]) { const wb = B(171 + s); wb.box(0.28, 0.02, 0.62, [0, 0, s * 0.31], '#15151c', { amt: 0.3 }); wb.box(0.2, 0.02, 0.42, [-0.15, 0, s * 0.8], '#101016', { amt: 0.3 }); w.add(wb.mesh()); w.position.set(0, 0.06, 0); crow.add(w); }
        crow.scale.setScalar(1.7); scene.add(crow); }
      // nomes na terra
      const nameM = NAMES.map(([t0, txt], i) => {
        const m = K.textPlane(txt, { font: '600 150px "Playfair"', color: '#f6ecd4', height: 0.62, align: 'left', pad: 8 });
        m.rotation.x = -Math.PI / 2; m.position.set(NP[0] - 3.9 + m.userData.size[0] / 2, 0.09, NP[1] - 2.35 + i * 1.3); m.material.fog = true; m.renderOrder = 3; scene.add(m);
        return { m, t0, w: m.userData.size[0] };
      });
      // ================================================= T: a carroça (x 300)
      scene.add(LP.ground({ x0: TX - 60, x1: TX + 60, z0: -60, z1: 30, n: 80, m: 60, h: (x, z) => N.fbm(x * 0.05, z * 0.05) * 0.2 * K.smooth(4, 12, Math.abs(z)), col: (x, z) => (Math.abs(z) < 2.4 ? (K.hash(x, z) < 0.5 ? '#bda27c' : '#b09670') : (z > 3 ? (K.hash(x * 2, z) < 0.5 ? PAL.meadow : PAL.grass) : (Math.abs(z + 14) < 8 ? '#6e5038' : (K.hash(x * 2, z) < 0.5 ? PAL.grass : PAL.meadow)))), seed: 191 }));
      { const b = B(200), r = K.rng(31);   // covas rasas ao fundo: montes de terra escura, sem caixas
        for (let i = 0; i < 26; i++) { const x = TX - 22 + (i % 9) * 5 + r() * 1.5, z = -9 - Math.floor(i / 9) * 4.4 - r() * 1.2; b.ico(0.9 + r() * 0.5, 1, [x, 0.05, z], ['#5b3f2c', '#6b4a34', '#4a3122'], { scale: [1.5, 0.35, 0.8], jit: 0.07, amt: 0.8 }); }
        for (let i = 0; i < 22; i++) b.ico(0.1 + r() * 0.2, 0, [TX - 26 + r() * 56, 0.03, -1.6 - r() * 22], [PAL.rock, '#8a6a4a'], { scale: [1, 0.5, 1], amt: 0.7 });
        b.ico(34, 1, [TX - 40, -4, -80], [PAL.forest, PAL.meadow], { scale: [1.6, 0.5, 0.8], jit: 3, amt: 0.6 });
        scene.add(b.mesh());
        for (let i = 0; i < 10; i++) { const m = new THREE.Mesh(LP.treeGeo(60 + i, PAL.forest, 1.3), MAT); m.position.set(TX - 40 + i * 9 + r() * 4, 0, 9 + r() * 6); m.castShadow = true; scene.add(m); } }
      const cart = new THREE.Group(), wheels = [], legs = [];
      { const b = B(210);
        b.box(2.7, 0.14, 1.35, [0, 0.82, 0], PAL.woodLight, { amt: 0.5 });
        for (const z of [-0.66, 0.66]) { b.box(2.7, 0.3, 0.07, [0, 1.0, z], PAL.wood, { amt: 0.5 }); }
        b.box(0.07, 0.3, 1.35, [-1.32, 1.0, 0], PAL.wood, { amt: 0.5 });
        b.cyl(0.05, 0.05, 1.9, 6, [0, 0.55, 0], PAL.iron, { amt: 0.2, rot: [Math.PI / 2, 0, 0] });
        // varais até o burro
        for (const z of [-0.42, 0.42]) b.box(2.7, 0.07, 0.07, [2.35, 0.95, z], PAL.wood, { amt: 0.4 });
        cart.add(b.mesh());
        // quatro volumes sob pano cinza
        const cb = B(211);
        for (let i = 0; i < 4; i++) cb.box(0.5, 0.34, 1.22, [-0.95 + i * 0.64, 1.2, 0], ['#a4a4ac', '#9a9aa4', '#adadb4'], { amt: 0.7, jit: 0.035, seg: 2, rot: [0, K.hash(i, 9) * 0.1 - 0.05, 0] });
        for (let i = 0; i < 5; i++) cb.box(0.07, 0.4, 1.28, [-1.27 + i * 0.64, 1.18, 0], '#7e7e88', { amt: 0.5, jit: 0.02 });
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
        // o burro
        const don = new THREE.Group(), db = B(230);
        db.ico(0.5, 1, [0, 1.02, 0], ['#8f8579', '#857b6f'], { scale: [1.35, 0.72, 0.62], jit: 0.02, amt: 0.4 });
        db.ico(0.3, 1, [0, 0.92, 0], '#c9bfae', { scale: [1.5, 0.5, 0.7], amt: 0.3 });
        db.cyl(0.13, 0.18, 0.62, 6, [0.62, 1.32, 0], '#8f8579', { amt: 0.4, rot: [0, 0, -0.7] });
        db.box(0.42, 0.22, 0.2, [0.95, 1.52, 0], '#8f8579', { amt: 0.4, rot: [0, 0, -0.35] });
        db.box(0.1, 0.1, 0.18, [1.14, 1.44, 0], '#c9bfae', { amt: 0.3 });
        db.cone(0.06, 0.3, 4, [0.78, 1.78, 0.1], '#7a7064', { amt: 0.3 }); db.cone(0.06, 0.3, 4, [0.78, 1.78, -0.1], '#7a7064', { amt: 0.3 });
        db.cyl(0.02, 0.03, 0.55, 4, [-0.72, 0.95, 0], '#6a6054', { amt: 0.3, rot: [0, 0, 0.5] });
        db.box(0.5, 0.05, 0.6, [0.05, 1.35, 0], PAL.redCloth, { amt: 0.4 });
        don.add(db.mesh());
        for (const [lx, lz] of [[0.42, 0.18], [0.42, -0.18], [-0.42, 0.18], [-0.42, -0.18]]) {
          const lg = new THREE.Group(), lb = B(240 + lx * 5 + lz * 9); lb.cyl(0.05, 0.04, 0.78, 5, [0, -0.39, 0], '#7a7064', { amt: 0.3 }); lb.box(0.1, 0.07, 0.12, [0, -0.8, 0], '#2a2a2a', { amt: 0.2 });
          lg.add(lb.mesh()); lg.position.set(lx, 0.82, lz); don.add(lg); legs.push({ g: lg, ph: (lx > 0) === (lz > 0) ? 0 : Math.PI });
        }
        don.position.set(3.7, 0, 0); cart.add(don); cart.userData.don = don; }
      castAll(cart); scene.add(cart);
      const driver = LP.figure({ seed: 250, shirt: PAL.cotton, pants: PAL.brown, skin: PAL.skinB, hat: 'brim', hatC: '#6a5a40' }); castAll(driver.g); scene.add(driver.g);
      const tdust = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 0), new THREE.MeshBasicMaterial({ color: '#d9c39a', transparent: true, opacity: 0.4, depthWrite: false }), 40); tdust.frustumCulled = false; scene.add(tdust);

      // ================================================= K: as molduras e o livro (x 600)
      scene.add(LP.ground({ x0: KX - 14, x1: KX + 14, z0: -8, z1: 10, n: 28, m: 18, h: () => 0, col: (x, z) => ((Math.floor(x * 1.2) + Math.floor(z * 1.2)) & 1 ? '#7a4a30' : '#8a5a3a'), seed: 301 }));
      { const b = B(300);
        b.box(16, 5.6, 0.4, [KX, 2.8, -3.3], '#3a2a20', { amt: 0.3, seg: 3 });
        b.box(16, 0.2, 0.7, [KX, 0.1, -3.2], '#241812', { amt: 0.3 });
        b.box(6.6, 0.1, 1.2, [KX + 0.4, 0.78, -1.3], PAL.wood, { amt: 0.4 });          // mesa baixa na frente da parede
        for (const x of [-3, 3.8]) for (const z of [-1.8, -0.8]) b.box(0.12, 0.75, 0.12, [KX + x, 0.38, z], PAL.wood, { amt: 0.3 });
        for (let i = 0; i < 7; i++) b.box(0.28 + K.hash(i, 1) * 0.1, 0.32 + K.hash(i, 2) * 0.1, 0.5, [KX - 2.4 + i * 0.32, 0.99, -1.35], ['#4a2618', '#5a3a22', '#2e3a4a', '#6a4a2a'][i % 4], { amt: 0.4 });
        b.cyl(0.07, 0.09, 0.14, 7, [KX + 2.9, 0.89, -1.2], '#2a2a2a', { amt: 0.2 });
        scene.add(b.mesh()); }
      const lampL = new THREE.PointLight('#ffb060', 3.2, 0, 2); lampL.position.set(KX + 2.9, 1.15, -1.0); scene.add(lampL);
      { const fl = new THREE.Mesh(new THREE.IcosahedronGeometry(0.05, 0), LP.glowMat('#ffb050', 6)); fl.position.set(KX + 2.9, 1.07, -1.2); scene.add(fl); }
      const livroTex = K.canvasTex(1400, 1273, (c, w, h) => {
        c.fillStyle = '#6a5038'; c.fillRect(0, 0, w, h);
        const im = window.__livro; if (im) { c.filter = 'contrast(1.15) brightness(0.92) sepia(0.25)'; c.drawImage(im, 0, 0, w, h); c.filter = 'none'; }
        const g = c.createRadialGradient(w / 2, h / 2, h * 0.3, w / 2, h / 2, w * 0.7); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(60,34,16,0.55)'); c.fillStyle = g; c.fillRect(0, 0, w, h);
      });
      const linho = K.canvasTex(256, 400, (c, w, h) => { c.fillStyle = '#6a5440'; c.fillRect(0, 0, w, h); for (let i = 0; i < 900; i++) { c.fillStyle = `rgba(30,20,12,${0.15 + K.hash(i, 1) * 0.2})`; c.fillRect(K.hash(i, 2) * w, K.hash(i, 3) * h, 1 + K.hash(i, 4) * 3, 1); } });
      const FY = 2.35, FZ = -3.05;
      function frame(x, w, h, tex, seed, tint) {
        const g = new THREE.Group(), b = B(seed), bd = 0.16, dp = 0.12;
        b.box(w, bd, dp, [0, h / 2 - bd / 2, 0], PAL.woodLight, { amt: 0.5 }); b.box(w, bd, dp, [0, -h / 2 + bd / 2, 0], PAL.woodLight, { amt: 0.5 });
        b.box(bd, h, dp, [-w / 2 + bd / 2, 0, 0], PAL.woodLight, { amt: 0.5 }); b.box(bd, h, dp, [w / 2 - bd / 2, 0, 0], PAL.woodLight, { amt: 0.5 });
        b.box(w, h, dp * 0.4, [0, 0, -dp * 0.35], PAL.wood, { amt: 0.4 });
        g.add(b.mesh());
        const pic = new THREE.Mesh(new THREE.PlaneGeometry(w - 2 * bd, h - 2 * bd), new THREE.MeshStandardMaterial({ map: tex, emissiveMap: tex, emissive: '#ffffff', emissiveIntensity: 0.22, color: tint || '#ffffff', roughness: 0.85 }));
        pic.position.z = 0.012; pic.receiveShadow = true; g.add(pic);
        g.position.set(x, FY, FZ); castAll(g); scene.add(g); return { g, w: w - 2 * bd, h: h - 2 * bd };
      }
      const FM = frame(KX, 3.1, 2.8, livroTex, 311), FS1 = frame(KX - 2.85, 1.8, 2.8, linho, 312), FS2 = frame(KX + 2.85, 1.8, 2.8, linho, 313);
      // coluna de traços (sobre a margem direita da página)
      const SW = 0.27 * FM.w, SH = FM.h * 0.98, TXW = 340, TXH = Math.round(340 * SH / SW), LINES = 9, PER = 10;
      const drawTally = (c, w, h, prog) => {
        c.clearRect(0, 0, w, h); c.fillStyle = 'rgba(205,184,140,0.97)'; c.fillRect(0, 0, w, h);
        c.strokeStyle = 'rgba(110,80,50,0.35)'; c.lineWidth = 3; const pitch = h / (LINES + 0.6);
        for (let i = 0; i <= LINES; i++) { c.beginPath(); c.moveTo(10, pitch * (i + 0.5)); c.lineTo(w - 10, pitch * (i + 0.5)); c.stroke(); }
        c.strokeStyle = '#2a1a10'; c.lineWidth = 10; c.lineCap = 'round';
        const total = LINES * PER, n = prog * total;
        for (let m = 0; m < Math.min(total, Math.ceil(n)); m++) {
          const li = Math.floor(m / PER), k = m % PER, grp = Math.floor(k / 5), j = k % 5, part = K.clamp(n - m);
          const gx = 22 + grp * 158, y1 = pitch * (li + 0.5) - 6, y0 = y1 - pitch * 0.72;
          c.globalAlpha = part < 1 ? part : 1; c.beginPath();
          if (j < 4) { const x = gx + j * 28; c.moveTo(x, y0); c.lineTo(x, y0 + (y1 - y0) * (part < 1 ? part : 1)); } else { c.moveTo(gx - 8, y1 - 8); c.lineTo(gx + 3 * 28 + 8, y0 + 8); }
          c.stroke(); c.globalAlpha = 1;
        }
      };
      const tallyTex = K.canvasTex(TXW, TXH, (c, w, h) => drawTally(c, w, h, 0)), tallyKey = { v: -1 };
      const tally = new THREE.Mesh(new THREE.PlaneGeometry(SW, SH), new THREE.MeshStandardMaterial({ map: tallyTex, emissiveMap: tallyTex, emissive: '#ffffff', emissiveIntensity: 0.08, color: '#d6cdbd', roughness: 0.9 }));
      tally.position.set(KX + FM.w / 2 - SW / 2 - 0.02, FY, FZ + 0.03); tally.receiveShadow = true; scene.add(tally);
      K.spot(S, { pos: [KX + 3.8, 5.4, 3.5], target: [KX, FY, FZ], color: '#ffc890', power: 190, angle: 0.5, penumbra: 0.8, soft: 0.5, mapSize: 1024, far: 25 });
      const kFill = new THREE.PointLight('#ffd8b0', 1.1, 0, 2); kFill.position.set(KX - 1, 2.4, 2.2); scene.add(kFill);

      // ------------------------------------------------ câmera e luz
      const P = {}; for (const z of ['F', 'T', 'K', 'E']) { P[z] = K.mpath(CAM[z]); P[z + 'A'] = K.mpath(CAM[z + 'A']); }
      const _d = new THREE.Vector3(), _fog = new THREE.Color(), M4 = new THREE.Matrix4(), _p = new THREE.Vector3(), _q = new THREE.Quaternion(), _s = new THREE.Vector3();
      const S2 = { fogHex: '#dde4e6', dip: 0 };
      return {
        update(t) {
          const z = zoneOf(t), p = P[z](t), a = P[z + 'A'](t);
          K.look(camera, p, a, FOV[z]); K.focus(camera, a, APER[z]);
          sky.position.copy(camera.position);
          const l = LTc[z], dip = dipAt(t), c0 = CENTER[z];
          _d.set(0.85, l.elev, z === 'E' ? -0.5 : 0.3).normalize();
          sun.target.position.set(c0[0], c0[1], c0[2]); sun.position.set(c0[0] + _d.x * 70, c0[1] + _d.y * 70, c0[2] + _d.z * 70);
          sun.color.copy(l.sun); sun.intensity = l.pow; sun.visible = l.pow > 0;
          skyL.target.position.set(c0[0], c0[1], c0[2]); skyL.intensity = l.sky; skyL.visible = l.sky > 0;
          scene.environmentIntensity = l.env;
          const u = sky.material.uniforms; u.top.value.copy(l.top); u.mid.value.copy(l.mid); u.low.value.copy(l.low); u.gd.value.copy(_d); u.gc.value.copy(l.sun); u.gk.value = l.glow;
          _fog.copy(l.fog); scene.fog.color.copy(_fog); const fr = FOGR[z]; scene.fog.near = fr[0] * (1 - 0.9 * dip); scene.fog.far = fr[1] * (1 - 0.8 * dip);
          S2.fogHex = '#' + _fog.getHexString(); S2.dip = dip;
          // capim e poeira (vento para em "fuzilados")
          wind.uTime.value = t; wind.uWind.value = windAmp(t);
          poles.visible = z === 'F'; patch.visible = z === 'F';
          const dOn = t < 12.6;
          dust.visible = dOn;
          if (dOn) {
            const T = dustPhase(t), env = 1 - K.smooth(11.3, 12.4, t), settle = K.smooth(10.9, 12.4, t);
            for (let i = 0; i < NDU; i++) {
              const d = DP[i]; let x = ((d.x + T * d.v * 1.3 + 14) % 36 + 36) % 36 - 14;
              _p.set(x, d.y * (1 - 0.7 * settle) + Math.sin(T * 0.9 + d.ph) * 0.15, d.z); _q.identity(); _s.setScalar(d.s * env);
              M4.compose(_p, _q, _s); dust.setMatrixAt(i, M4);
            }
            dust.instanceMatrix.needsUpdate = true;
          }
          // corvo cruza o quadro em "Campo da Pólvora"
          { const k = (t - 2.3) / 2.1; crow.visible = k > 0 && k < 1;
            if (crow.visible) { crow.position.set(K.lerp(9, -9, k), 2.0 + 0.35 * Math.sin(k * 5) + 0.6 * k, K.lerp(8.4, 6.2, k)); crow.rotation.set(0, Math.PI + 0.08 * Math.sin(k * 9), 0.06 * Math.sin(t * 8)); const f = Math.sin(t * 15); wingL.rotation.x = 0.8 * f; wingR.rotation.x = -0.8 * f; } }
          // nomes
          for (const nm of nameM) { const k = K.clamp((t - nm.t0) / 0.45), e = 1 - Math.pow(1 - k, 3); nm.m.visible = z === 'F' && t > nm.t0; nm.m.material.opacity = e; nm.m.position.y = 0.09 + (1 - e) * 0.25; }
          // T: carroça
          { const x = cartX(t), going = z === 'T';
            cart.visible = going; driver.g.visible = going; tdust.visible = going;
            cart.position.set(x, 0, 0);
            for (const w of wheels) w.rotation.z = -(x - cartX(J[0])) / 0.52;
            const sw = (t - J[0]) * 5.6;
            legs.forEach((lg) => { lg.g.rotation.z = Math.sin(sw + lg.ph) * 0.45; });
            cart.userData.don.position.y = Math.abs(Math.sin(sw)) * 0.03; cart.position.y = Math.abs(Math.sin(sw * 0.5)) * 0.012;
            driver.g.position.set(x + 4.9, Math.abs(Math.sin(sw)) * 0.05, 0.9); driver.g.rotation.y = Math.PI / 2;
            driver.armL.rotation.x = Math.sin(sw) * 0.5; driver.armR.rotation.x = -0.9;
            if (going) for (let i = 0; i < 40; i++) { const ph = (((t - J[0]) * 0.9 + K.hash(i, 1)) % 1 + 1) % 1; _p.set(x - 0.9 - ph * 1.8 + K.hash(i, 2) * 0.4, 0.1 + ph * 0.7, 0.9 + (K.hash(i, 3) - 0.5) * 1.2 * (i % 2 ? 1 : -1)); _q.identity(); _s.setScalar(0.06 * (1 - ph) * (0.5 + K.hash(i, 4)) * 2); M4.compose(_p, _q, _s); tdust.setMatrixAt(i, M4); }
            tdust.instanceMatrix.needsUpdate = true; }
          // K: coluna de traços
          if (z === 'K') {
            const prog = K.clamp((t - T_COUNT0) / (T_COUNT1 - T_COUNT0)), key = Math.floor(prog * 360);
            if (key !== tallyKey.v) { tallyKey.v = key; tallyTex.redraw((c, w, h) => drawTally(c, w, h, key / 360)); }
            const fk = 1 + 0.1 * Math.sin(t * 11) * Math.sin(t * 4.3) + 0.05 * Math.sin(t * 27);
            lampL.intensity = 3.2 * fk;
          }
          lampL.visible = z === 'K'; kFill.visible = z === 'K';
        },
        overlay(ctx, t, W, H) {
          if (S2.dip > 0.002) { ctx.globalAlpha = 0.96 * S2.dip; ctx.fillStyle = S2.fogHex; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }
          for (const [t0, t1, txt] of TAGS) {
            if (t < t0 || t > t1) continue;
            const a = K.smooth(t0, t0 + 0.4, t) * (1 - K.smooth(t1 - 0.4, t1, t)), fs = Math.round(H * 0.042);
            ctx.globalAlpha = a; ctx.font = `400 ${fs}px "Anton"`; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
            ctx.shadowColor = 'rgba(0,0,0,0.7)'; ctx.shadowBlur = fs * 0.4;
            ctx.fillStyle = '#e9b06a'; ctx.fillRect(W * 0.06, H * 0.88 - fs * 0.95, fs * 0.16, fs * 1.1);
            ctx.fillStyle = '#fff4dc'; ctx.fillText(txt, W * 0.06 + fs * 0.45, H * 0.88);
            ctx.shadowBlur = 0; ctx.globalAlpha = 1;
          }
          // 645 e 639: grandes, cada um com um toque
          const out = 1 - K.smooth(45.6, 46.1, t);
          [[N645, '645', 'ENTERROS', 0.37, '#fff4dc'], [N639, '639', 'PESSOAS ESCRAVIZADAS', 0.66, '#f0b24a']].forEach(([t0, num, cap, yy, col]) => {
            if (t < t0 || out <= 0) return;
            const k = Math.max(0.001, K.spring(t - t0, 3.2, 0.42)), fs = Math.round(H * 0.24);
            ctx.save(); ctx.translate(W * 0.5, H * yy); ctx.scale(0.55 + 0.45 * k, 0.55 + 0.45 * k); ctx.globalAlpha = Math.min(1, (t - t0) / 0.15) * out;
            ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.shadowColor = 'rgba(0,0,0,0.75)'; ctx.shadowBlur = fs * 0.22; ctx.shadowOffsetY = fs * 0.04;
            ctx.font = `400 ${fs}px "Anton"`; ctx.fillStyle = col; ctx.fillText(num, 0, 0);
            ctx.font = `400 ${Math.round(fs * 0.2)}px "Anton"`; ctx.letterSpacing = `${Math.round(fs * 0.02)}px`; ctx.fillStyle = '#ece2d0'; ctx.fillText(cap, 0, fs * 0.5);
            ctx.restore();
          });
        },
      };
    },

    sound(k) {
      const EV = []; window.__events = EV;
      const ev = (t, kind, note, o = {}) => EV.push(Object.assign({ t: +t.toFixed(2), kind, reason: `scene:B04@${t.toFixed(2)}`, note }, o));
      window.__leito = 'dry wind over an open grass field, faint distant birds';
      window.__leitoEnv = [[0, 0.5, 0], [1.2, 0.9, 0], [10.8, 0.9, 0], [11.4, 0.35, 0], [26.5, 0.3, 0], [27.1, 0.6, 0], [31.5, 0.6, 0], [32.2, 0.2, 1], [45.8, 0.2, 1], [46.5, 0.7, 0], [54.4, 0.7, 0], [54.9, 0.12, 0], [DUR, 0.12, 0]];
      k.play('wind', 0, { dur: 11.1, gain: 0.07 }); k.play('wind', 27, { dur: 4.9, gain: 0.05 }); k.play('wind', 46.4, { dur: 8.4, gain: 0.06 });
      // corvo
      [2.62, 3.05].forEach((t, i) => k.play('buzz', t, { f: 480 - i * 40, dur: 0.16, gain: 0.5, pan: 0.2 }));
      ev(2.62, 'caw', 'corvo grasna duas vezes ao cruzar o campo', { som: 'a crow cawing twice over an open field', som_dur: 1.6 });
      // o vento para em "fuzilados"
      ev(11.06, 'silence', 'o vento para', {});
      k.noise(11.2, { dur: 16.2, color: 'brown', filter: 'lowpass', f: 400, a: 1.2, hold: 1, gain: 0.14, bus: 'amb' });
      ev(11.2, 'ambient', 'campo quieto, ar quase parado', { som: 'very quiet open field, almost still air, faint distant birds', som_dur: 16, som_inicio: true });
      // os nomes: um toque grave por nome
      NAMES.forEach(([t], i) => { k.play('thud', t, { gain: 0.9, f: 70 + i * 6 }); k.play('tock', t, { gain: 0.3, f: 220 }); ev(t, 'thud', 'toque grave pelo nome', { som: 'sint' }); });
      // respiro: rajada baixa
      k.play('whoosh', 20.0, { dur: 0.9, gain: 0.4 }); k.noise(20.0, { dur: 2.6, color: 'pink', filter: 'bandpass', f: 600, a: 0.5, hold: 1, gain: 0.08, bus: 'amb' });
      ev(20.0, 'whoosh', 'rajada de vento sobre a terra, nomes ficam', { som: 'a soft gust of wind over bare earth', som_dur: 2.6 });
      // passagens pela névoa
      for (const t of [J[0] - 0.25, J[1] - 0.25, J[2] - 0.25]) { k.play('whoosh', t, { dur: 0.45, gain: 0.55 }); ev(t, 'whoosh', 'passagem pela névoa', { som: 'sint' }); }
      // carroça
      for (let t = 27.1; t < 31.7; t += 0.36) k.play('tock', t, { f: 200 + (t * 40) % 60, gain: 0.22, pan: 0.1 });
      k.noise(27.0, { dur: 4.8, color: 'brown', filter: 'lowpass', f: 380, a: 0.3, hold: 3.8, gain: 0.07 });
      ev(27.0, 'slap', 'rodas de madeira e patas do burro na estrada de terra', { som: 'a wooden cart with a donkey walking on a dirt road, creaking wheels', som_dur: 4.8 });
      // arquivo: sala quieta
      ev(32.0, 'ambient', 'sala de arquivo silenciosa', { som: 'a quiet old archive room, faint wood creaks and a flickering lamp', som_dur: 13.8, som_inicio: true });
      // pena: uma passagem por linha da coluna
      { const n = 9, dt = (T_COUNT1 - T_COUNT0) / n;
        for (let i = 0; i < n; i++) { const t = T_COUNT0 + i * dt; k.play('stroke', t, { dur: dt * 0.85, material: 'pen', gain: 1.6, pan: 0.2 }); k.play('tick', t, { gain: 0.5 }); ev(t, 'tick', 'pena riscando uma linha de traços', { som: 'sint' }); } }
      // 645 e 639
      [N645, N639].forEach((t, i) => { k.play('thud', t, { gain: 0.95, f: 80 + i * 14 }); k.play('stamp', t, { gain: 0.5 }); ev(t, 'thud', 'toque no número', { som: 'sint' }); });
      // poente
      ev(46.5, 'ambient', 'vento suave ao entardecer sobre o campo', { som: 'soft evening wind over an open field with distant birds', som_dur: 8.4, som_inicio: true });
      k.play('whoosh', 54.5, { dur: 0.6, gain: 0.25 });
      ev(54.8, 'silence', 'vento cai em "aqui"', {});
    },
  };
})());
