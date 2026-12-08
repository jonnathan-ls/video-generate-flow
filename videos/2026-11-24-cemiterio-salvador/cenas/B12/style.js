// B12 — cenas 64–67 do mapa (52,7 s; o cartão 63 é o CP8). O sítio. Início do bloco = 685,0 s.
// D (0–8,3): diagrama em corte: carro em cima, setas de peso descem pelas camadas (a partir de "peso" 2,74), osso racha em "quebrando" 6,02.
// E (8,3–22,4): dia, entrada do estacionamento: carros saem, cavaletes fecham ("fechado" 10,32), dois grupos se encontram ("acordo" 11,2–13,2),
//   a placa desce e é parafusada (17,2; parafusos 17,65–18,7); respiro 19,3–22,3 com a placa de perto.
// G (22,4–36,0): grua alta; o contorno de luz fecha o terreno (24,3–28,0) e a cidade escurece; respiro 30,7–34,7 giro lento no alto.
// A (36,0–48,6): auditório, câmera avança pelo corredor; mãos erguidas nos pedidos; em "memorial" (44,5) o telão vira o desenho do memorial; "comissão" 45,86 entra no telão.
// T (48,6–fim): o terreno vazio, de dia, com a placa (a mesma ilha de E, estado final); respiro 48,7–52,7 aproximando da placa.
// Gatilhos de words.json. Sem Math.random/Date.
// terreno.js depende do qkit.js já carregado: carregar em série
window.PRELOAD = [new Promise((res) => { const l = (src) => new Promise((r) => { const s = document.createElement('script'); s.src = src; s.onload = r; s.onerror = r; document.head.appendChild(s); }); l('./qkit.js').then(() => l('./terreno.js')).then(res); })];

window.STYLE = window.registerStyle((() => {
  const DUR = 52.7;
  const J = [8.3, 22.4, 36.0, 48.6];
  const OX = { D: 0, E: 300, G: 600, A: 900, T: 300 };
  const zoneOf = (t) => (t < J[0] ? 'D' : t < J[1] ? 'E' : t < J[2] ? 'G' : t < J[3] ? 'A' : 'T');
  const T_ARROW = 2.74, T_CRACK = 6.02, T_MEMO = 44.5;
  const SIGN_T = 17.2, SCREW_T = [17.65, 18.0, 18.35, 18.7], BAR_T = [8.9, 10.0, 9.2, 10.32];
  const RAISE = [[37.9, 3.0, 1], [39.0, -3.4, 2], [41.3, 4.2, 3], [42.5, -4.4, 1]];   // [início, x, fileira]
  const LAYD = [{ n: 'asfalto', y0: 0, y1: -0.45, col: ['#3d4048', '#454a53'] }, { n: 'entulho', y0: -0.45, y1: -1.8, col: ['#c98d3a', '#c4853a', '#cf9444'] },
    { n: 'areia', y0: -1.8, y1: -3.3, col: ['#f0dca6', '#ead49a', '#f4e2b0'] }, { n: 'terra', y0: -3.3, y1: -9.5, col: ['#5a3a28', '#5f3d2a', '#563624'] }];

  // câmeras (coordenadas locais da ilha)
  const CAM = {
    D: [[0, [0.5, 2.6, 19.5]], [2.6, [0.8, 1.6, 17]], [4.4, [0.6, -0.9, 13.5]], [6.0, [0.5, -3.9, 6.9]], [7.0, [0.9, -4.3, 6.6]], [J[0], [1.4, -4.4, 7.6]]],
    E: [[J[0], [9, 5.0, 32]], [10.4, [4.5, 3.6, 26.5]], [12.4, [0.6, 2.9, 23.5]], [14.5, [-3.2, 2.9, 23]], [16.4, [-5.0, 2.6, 20.5]], [18.0, [-5.4, 2.4, 17.4]], [19.3, [-5.6, 2.2, 14.8]], [J[1], [-4.6, 2.3, 13.8]]],
    G: [[J[1], [-30, 17, 42]], [24.5, [-22, 31, 38]], [28, [-8, 52, 33]], [30.7, [3, 66, 26]], [33.4, [-14, 64, 27]], [J[2], [-28, 62, 19]]],
    A: [[J[2], [0, 9.0, 22]], [38.5, [0, 6.0, 16]], [41, [0, 4.0, 9]], [43.5, [0.3, 3.7, 3.5]], [45.4, [0, 4.0, -3.5]], [46.8, [0, 5.0, -9.6]], [J[3], [0, 5.2, -12.6]]],
    T: [[J[3], [-1, 30, 7]], [50.2, [-3.5, 9.0, 21]], [DUR, [-6.3, 2.9, 15.8]]],
  };
  const AIM = {
    D: [[0, [0, -2.4, 0]], [2.6, [0, -2.2, 0]], [4.4, [0, -3.3, 0]], [6.0, [0.3, -5.0, 0]], [J[0], [0.4, -4.9, 0]]],
    E: [[J[0], [0, 1.2, 8]], [12.4, [0, 1.3, 11]], [14.5, [-3.5, 1.5, 9.5]], [16.4, [-6, 2.0, 9.5]], [19.3, [-6.4, 2.2, 9.5]], [J[1], [-5.4, 2.1, 9.5]]],
    G: [[J[1], [0, 0, 0]], [J[2], [0, 0, 0]]],
    A: [[J[2], [0, 4.2, -14]], [38.5, [0, 2.4, -14]], [43.5, [0, 2.6, -14]], [45.4, [0, 4.6, -15]], [46.8, [0, 5.2, -15.7]], [J[3], [0, 5.2, -15.7]]],
    T: [[J[3], [0, 0, -2]], [50.2, [-3, 1.2, 6]], [DUR, [-6.5, 2.0, 9.5]]],
  };
  const FOV = { D: 36, E: 36, G: 36, A: 38, T: 36 }, APER = { D: 0.006, E: 0.012, G: 0.02, A: 0.008, T: 0.012 };
  const FOGR = { D: [90, 320], E: [90, 320], G: [120, 400], A: [60, 240], T: [90, 320] };
  const DAY = { top: '#6fa3d6', mid: '#bcd7ee', low: '#e4eef5', fog: '#dbe7f0', sun: '#fff2dc', pow: 3.4, dir: [0.45, 0.8, 0.5], env: 0.8, sky: 0.9, glow: 0.2 };
  const LT = {
    D: Object.assign({}, DAY, { dir: [0.35, 0.55, 0.75] }), E: DAY, T: DAY, G: DAY,
    DUSK: { top: '#0a0e22', mid: '#161b38', low: '#262848', fog: '#141829', sun: '#9fb6ff', pow: 0.3, dir: [0.4, 0.9, 0.3], env: 0.16, sky: 0.05, glow: 0 },
    A: { top: '#1c1620', mid: '#241c28', low: '#2a2230', fog: '#2a2230', sun: '#ffd9a8', pow: 1.6, dir: [0.2, 0.9, 0.5], env: 0.42, sky: 0, glow: 0 },
  };

  return {
    id: 'cemiterio-B12', name: 'B12 o sítio', duration: DUR, fonts: ['400 150px "Anton"'],
    render: { samples: 40, shutter: 0.3, tone: 'neutral', exposure: 1.05, bloom: 0.35, bloomThreshold: 1.15, vignette: 0.1, grain: 0.01, fov: 36, near: 0.1, far: 900, background: '#cfe2f2', shadows: true },

    build(S) {
      const { THREE, scene, camera } = S;
      const LP = window.QK, QT = window.QT, { PAL, B, MAT } = LP;
      const C = (h) => new THREE.Color(h);
      const castAll = QT.castAll;
      const M4 = new THREE.Matrix4(), _fog = new THREE.Color(), _a = new THREE.Color(), _b = new THREE.Color();

      K.env(S, { top: '#8cb6e0', horizon: '#e6eef4', bottom: '#8c8070', intensity: 0.8, panels: [{ pos: [0, 6, 30], size: [30, 10], color: '#ffffff', power: 1.6 }] });
      const sun = K.sun(S, { pos: [30, 50, 30], target: [0, 0, 0], color: '#fff2dc', power: 3.4, size: 70, soft: 1.2, mapSize: 4096, far: 260, normalBias: 0.03 });
      const skyL = K.skyLight(S, { color: '#b8d0ee', power: 0.9, size: 70, center: [0, 0, 0], mapSize: 2048, spread: 0.9 });
      scene.fog = new THREE.Fog('#dbe7f0', 90, 320);
      const sky = LP.sky(S, { top: '#6fa3d6', mid: '#bcd7ee', low: '#e4eef5', glowDir: [0.45, 0.8, 0.5], glowC: '#ffffff', glow: 0.2 });
      const LTc = {}; for (const z in LT) { const o = LT[z]; LTc[z] = { top: C(o.top), mid: C(o.mid), low: C(o.low), fog: C(o.fog), sun: C(o.sun), d: new THREE.Vector3(...o.dir).normalize(), pow: o.pow, env: o.env, sky: o.sky, glow: o.glow }; }
      const cur = { top: C('#000'), mid: C('#000'), low: C('#000'), fog: C('#000'), sun: C('#000'), d: new THREE.Vector3(), pow: 0, env: 0, sky: 0, glow: 0 };
      const mixLT = (a, b, k) => { cur.top.copy(a.top).lerp(b.top, k); cur.mid.copy(a.mid).lerp(b.mid, k); cur.low.copy(a.low).lerp(b.low, k); cur.fog.copy(a.fog).lerp(b.fog, k); cur.sun.copy(a.sun).lerp(b.sun, k); cur.d.copy(a.d).lerp(b.d, k).normalize(); for (const f of ['pow', 'env', 'sky', 'glow']) cur[f] = K.lerp(a[f], b[f], k); return cur; };
      const dipAt = (t) => { let d = 0; for (const j of J) d = Math.max(d, 1 - K.smooth(0, 0.5, Math.abs(t - j))); return d; };

      // ================================================= D: diagrama em corte
      const gD = new THREE.Group(); scene.add(gD);
      const layerMeshes = [];
      { const b = B(700), r = K.rng(701), W = 26, n = 13, w = W / n;
        for (const L of LAYD) { const h = L.y0 - L.y1, y = (L.y0 + L.y1) / 2; for (let i = 0; i < n; i++) b.box(w * 1.02, h, 8, [-W / 2 + (i + 0.5) * w, y, -4], L.col, { amt: L.n === 'asfalto' ? 0.35 : 0.9, jit: L.n === 'asfalto' ? 0.01 : 0.035, seg: 2, segY: Math.max(1, Math.round(-h * 0.8)) }); }
        for (let i = 0; i < 150; i++) b.ico(0.07 + r() * 0.13, 0, [(r() - 0.5) * 24, -0.55 - r() * 1.15, 0.02], ['#b8763a', '#d9a35c', '#9a8a7c', '#c76a4a'], { amt: 1 });
        for (let i = 0; i < 80; i++) b.ico(0.03 + r() * 0.05, 0, [(r() - 0.5) * 24, -1.9 - r() * 1.3, 0.02], ['#dcc58e', '#fff0c0'], { amt: 0.5 });
        for (let i = 0; i < 90; i++) b.ico(0.05 + r() * 0.1, 0, [(r() - 0.5) * 24, -3.45 - r() * 5.7, 0.02], ['#2e1d14', '#6a4630', '#3a2418'], { amt: 1, scale: [1.3, 0.8, 0.5] });
        for (const [x, y, w2] of [[-7.5, -4.2, 1.6], [-4.4, -6.6, 1.8], [5.2, -7.0, 1.6], [8.3, -4.1, 1.7], [-9.5, -7.8, 1.5], [1.5, -8.3, 1.9]]) for (let k = 0; k < 3; k++) b.ico(w2 * (0.35 + r() * 0.15), 1, [x + (r() - 0.5) * w2 * 0.7, y + (r() - 0.5) * 0.2, 0.03 + k * 0.004], ['#1d100a', '#25150d'], { scale: [1.0, 0.4, 0.02], jit: 0.06, amt: 0.5 });
        const m = b.mesh(); castAll(m); gD.add(m); }
      gD.add(LP.ground({ x0: -120, x1: 120, z0: -110, z1: -8, n: 40, m: 20, h: () => -0.02, col: () => '#b4b49a', seed: 9 }));
      { const hv = QT.houseGeos(), list = [], rr = K.rng(77);
        for (let i = 0; i < 46; i++) list.push({ x: -100 + i * 4.4 + rr() * 2, z: -16 - rr() * 18, w: 6 + rr() * 3, h: 4 + rr() * 6, d: 6 + rr() * 2, v: i % 6 });
        const cnt = new Array(6).fill(0); list.forEach((h) => cnt[h.v]++);
        const mI = hv.map((geo, v) => { const m = new THREE.InstancedMesh(geo, MAT, Math.max(1, cnt[v])); m.count = cnt[v]; m.castShadow = true; m.receiveShadow = true; m.frustumCulled = false; gD.add(m); return m; }), c2 = new Array(6).fill(0);
        for (const h of list) K.place(mI[h.v], c2[h.v]++, [h.x, 0, h.z], null, [h.w, h.h, h.d]); mI.forEach((m) => { m.instanceMatrix.needsUpdate = true; }); }
      const carsD = [['#b83a3a', 0, 1.5], ['#d8dce4', -8.2, 1.3], ['#3a5ab8', 8.4, 1.3]].map(([c, x, s], i) => { const m = new THREE.Mesh(QT.carGeo(c, 40 + i), MAT); m.rotation.y = Math.PI / 2; m.scale.setScalar(s); m.position.set(x, 0.05, -1.7); castAll(m); gD.add(m); return m; });
      // setas de peso
      const arrowMat = new THREE.MeshStandardMaterial({ color: '#e23d24', emissive: '#d8321a', emissiveIntensity: 0.45, flatShading: true, roughness: 0.6 });
      const ARX = [-2.4, -1.2, 0, 1.2, 2.4], ARTOP = 0.5, ARBOT = [-3.9, -4.1, -4.3, -4.1, -3.9];
      const arrows = ARX.map((x, i) => { const shaft = new THREE.Mesh(new THREE.BoxGeometry(0.26, 1, 0.14), arrowMat), head = new THREE.Mesh(new THREE.ConeGeometry(0.34, 0.6, 4), arrowMat); head.rotation.set(Math.PI, Math.PI / 4, 0); shaft.castShadow = head.castShadow = true; const g = new THREE.Group(); g.position.set(x, 0, 0.35); g.add(shaft, head); gD.add(g); return { g, shaft, head, i }; });
      // ossos
      const boneHalf = (seed, len, side) => { const b = B(seed); b.cyl(0.1, 0.1, len, 6, [side * len / 2, 0, 0], PAL.bone, { rot: [0, 0, Math.PI / 2], amt: 0.3 }); b.ico(0.19, 0, [side * len, 0.1, 0], PAL.bone, { amt: 0.3 }); b.ico(0.17, 0, [side * len, -0.11, 0], PAL.tooth, { amt: 0.3 });
        b.cone(0.1, 0.34, 4, [-side * 0.06 + side * 0.0, 0, 0], PAL.bone, { rot: [0, 0, -side * Math.PI / 2], amt: 0.3 }); const m = b.mesh(); castAll(m); return m; };
      const boneMain = new THREE.Group(); boneMain.position.set(0.3, -5.0, 0.2); boneMain.scale.setScalar(1.5);
      const hA = new THREE.Group(), hB = new THREE.Group(); hA.add(boneHalf(720, 0.75, -1)); hB.add(boneHalf(721, 0.75, 1)); boneMain.add(hA, hB); gD.add(boneMain);
      const boneOther = (seed, len, pos, rz) => { const b = B(seed); b.cyl(0.09, 0.09, len, 6, [0, 0, 0], PAL.bone, { rot: [0, 0, Math.PI / 2], amt: 0.3 }); for (const s of [-1, 1]) { b.ico(0.17, 0, [s * len / 2, 0.09, 0], PAL.bone, { amt: 0.3 }); b.ico(0.15, 0, [s * len / 2, -0.1, 0], PAL.tooth, { amt: 0.3 }); } const m = b.mesh(); m.position.set(...pos); m.rotation.z = rz; castAll(m); gD.add(m); return m; };
      boneOther(722, 1.7, [-3.2, -5.9, 0.2], 0.45); boneOther(723, 1.5, [3.6, -4.6, 0.2], -0.3); boneOther(725, 1.4, [3.4, -6.5, 0.2], 0.2); boneOther(726, 1.1, [-5.2, -4.6, 0.2], -0.5);
      const shardG = (() => { const b = B(727); b.ico(0.05, 0, [0, 0, 0], PAL.bone, { amt: 0.3 }); return b.geo(); })();
      const shards = Array.from({ length: 8 }, (_, i) => { const m = new THREE.Mesh(shardG, MAT); m.visible = false; gD.add(m); return { m, v: [(K.hash(i, 1) - 0.5) * 2.6, 1.2 + K.hash(i, 2) * 1.6, (K.hash(i, 3) - 0.2) * 1.2] }; });
      const flashTex = K.canvasTex(128, 128, (c, w, h) => { const g = c.createRadialGradient(w / 2, h / 2, 2, w / 2, h / 2, w / 2); g.addColorStop(0, 'rgba(255,243,208,1)'); g.addColorStop(1, 'rgba(255,243,208,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h); });
      const flash = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: flashTex, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })); flash.position.set(0.3, -5.0, 0.7); gD.add(flash);
      const boneLight = new THREE.PointLight('#ffd9a0', 10, 0, 2); boneLight.position.set(0.5, -4.3, 4); gD.add(boneLight);

      // ================================================= E/T: o terreno de dia (estado depende de te)
      const gE = new THREE.Group(); gE.position.x = OX.E; scene.add(gE);
      const lotI = QT.lot(S, gE, { tSign: SIGN_T, tScrew: SCREW_T, tBar: BAR_T, tMeet: 10.9, tCar: [5.6, 6.9, 8.2] });

      // ================================================= G: grua alta, contorno de luz
      const gG = new THREE.Group(); gG.position.x = OX.G; scene.add(gG);
      const PL = { x: 15.3, z: 7.3 };
      { gG.add(LP.ground({ x0: -140, x1: 140, z0: -110, z1: 110, n: 60, m: 50, h: () => -0.02, col: () => '#b4b49a', seed: 12 }));
        const rb = B(800); for (let k = -4; k <= 4; k++) { rb.box(300, 0.08, 4, [0, 0.04, k * 30], '#4b505b', { amt: 0.25, shade: 0.04 }); rb.box(4, 0.08, 240, [k * 32, 0.05, 0], '#4b505b', { amt: 0.25, shade: 0.04 }); }
        rb.box(PL.x * 2, 0.12, PL.z * 2, [0, 0.07, 0], '#383d48', { amt: 0.25, shade: 0.04 });
        for (let i = -6; i <= 6; i++) for (const rz of [-4, 0, 4]) rb.box(0.16, 0.02, 3, [i * 2.2, 0.15, rz], PAL.stripe, { amt: 0.05, shade: 0 });
        const rm = rb.mesh(); rm.castShadow = false; castAll(rm); gG.add(rm);
        const hv = QT.houseGeos(), list = [];
        for (let ix = -9; ix <= 9; ix++) for (let iz = -8; iz <= 8; iz++) { const x = ix * 10 + (K.hash(ix, iz) - 0.5) * 2, z = iz * 10 + (K.hash(iz, ix + 3) - 0.5) * 2;
          if (Math.abs(x) < PL.x + 4 && Math.abs(z) < PL.z + 5) continue; if ([...Array(9)].some((_, k) => Math.abs(x - (k - 4) * 32) < 4.2 || Math.abs(z - (k - 4) * 30) < 4.4)) continue;
          list.push({ x, z, w: 6 + K.hash(ix, iz + 9) * 2.4, h: 3.5 + K.hash(iz, ix + 5) * 6, d: 6 + K.hash(ix + 2, iz) * 2, v: Math.abs(ix * 3 + iz) % 6 }); }
        const cnt = new Array(6).fill(0); list.forEach((h) => cnt[h.v]++);
        const mI = hv.map((geo, v) => { const m = new THREE.InstancedMesh(geo, MAT, Math.max(1, cnt[v])); m.count = cnt[v]; m.castShadow = true; m.receiveShadow = true; m.frustumCulled = false; gG.add(m); return m; }), c2 = new Array(6).fill(0);
        for (const h of list) K.place(mI[h.v], c2[h.v]++, [h.x, 0, h.z], null, [h.w, h.h, h.d]); mI.forEach((m) => { m.instanceMatrix.needsUpdate = true; }); }
      const glowBar = new THREE.MeshStandardMaterial({ color: '#000', emissive: '#ffd890', emissiveIntensity: 3.2, flatShading: true });
      const curtainTex = K.canvasTex(8, 128, (c, w, h) => { const g = c.createLinearGradient(0, h, 0, 0); g.addColorStop(0, 'rgba(255,225,160,0.85)'); g.addColorStop(1, 'rgba(255,225,160,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h); });
      const curtainMat = new THREE.MeshBasicMaterial({ map: curtainTex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false, opacity: 0.55 });
      const SIDES = [[-PL.x, -PL.z, 0, PL.x * 2], [PL.x, -PL.z, -Math.PI / 2, PL.z * 2], [PL.x, PL.z, Math.PI, PL.x * 2], [-PL.x, PL.z, Math.PI / 2, PL.z * 2]];
      const sideG = SIDES.map(([x, z, ry, L]) => { const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; const bar = new THREE.Mesh(new THREE.BoxGeometry(1, 0.32, 0.8).translate(0.5, 0.2, 0), glowBar); const cur2 = new THREE.Mesh(new THREE.PlaneGeometry(1, 7).translate(0.5, 3.5, 0), curtainMat); g.add(bar, cur2); gG.add(g); return { g, L, bar, cur2 }; });
      const plotSpot = new THREE.SpotLight('#ffe2b0', 0, 0, 0.5, 0.8, 2); plotSpot.position.set(0, 90, 8); plotSpot.target.position.set(0, 0, 0); gG.add(plotSpot, plotSpot.target);

      // ================================================= A: auditório
      const gA = new THREE.Group(); gA.position.x = OX.A; scene.add(gA);
      { const b = B(900);
        b.box(40, 0.3, 42, [0, -0.15, 3], '#5a4030', { amt: 0.5, seg: 4 }); b.box(40, 12, 0.5, [0, 6, -16.2], '#8a7a68', { amt: 0.3 }); b.box(40, 12, 0.5, [0, 6, 24.2], '#8a7a68', { amt: 0.3 });
        for (const s of [-1, 1]) b.box(0.5, 12, 42, [s * 20.2, 6, 4], '#8f8070', { amt: 0.3 });
        b.box(28, 0.7, 7.5, [0, 0.35, -12.3], '#6e4a36', { amt: 0.4 });
        for (const s of [-1, 1]) { b.box(4.2, 9.6, 0.5, [s * 9.2, 5.0, -15.4], '#7a2a34', { amt: 0.5, seg: 4 }); b.box(0.14, 9.8, 0.2, [s * 7.0, 5.0, -15.1], PAL.gold, { amt: 0.3 }); }
        b.box(13.8, 8.0, 0.24, [0, 5.2, -15.9], '#1b1d22', { amt: 0.2 });
        for (let i = 0; i < 10; i++) { const z = -2 + i * 2.0, y = i * 0.12; for (const s of [-1, 1]) { b.box(8.6, y + 0.1, 1.5, [s * 6.2, (y + 0.1) / 2 - 0.1, z + 0.1], '#4a3426', { amt: 0.3 }); b.box(8.0, 0.1, 0.62, [s * 6.2, y + 0.46, z], '#5b2a2f', { amt: 0.3 }); b.box(8.0, 0.62, 0.12, [s * 6.2, y + 0.8, z + 0.36], '#5b2a2f', { amt: 0.3 }); } }
        const m = b.mesh(); castAll(m); gA.add(m);
        const gl = B(901); for (const s of [-1, 1]) for (let k = 0; k < 8; k++) gl.box(0.2, 0.8, 0.5, [s * 19.8, 4.2, -12 + k * 5], '#ffd48a', { amt: 0.2, shade: 0 });
        gA.add(new THREE.Mesh(gl.geo(), LP.glowMat('#ffd48a', 2.2))); }
      const SK = [PAL.skinA, PAL.skinB, PAL.skinC], SH = ['#f3ecdc', '#4a5a86', '#b8493a', '#2f8a5a', '#e0b040', '#7a4a86', '#2e8f9c', '#e8892a', '#d6c9ae', '#3a3a46'];
      { const b = B(910), r = K.rng(911);
        for (let i = 0; i < 10; i++) { const z = -2 + i * 2.0, y = i * 0.12; for (const s of [-1, 1]) for (let k = 0; k < 8; k++) { if (r() < 0.16) continue; const x = s * (2.7 + k * 0.95), sh = SH[Math.floor(r() * SH.length)], skin = SK[Math.floor(r() * 3)];
          if (RAISE.some(([, rx, rrow]) => Math.abs(rx - x) < 0.6 && rrow === i)) continue;
          b.cyl(0.2, 0.17, 0.62, 7, [x, y + 0.82, z - 0.02], sh, { amt: 0.6, jit: 0.01 }); b.ico(0.13, 1, [x, y + 1.3, z - 0.02], skin, { amt: 0.3, jit: 0.008 }); for (const ax of [-0.25, 0.25]) b.cyl(0.055, 0.05, 0.5, 6, [x + ax, y + 0.78, z + 0.04], sh, { amt: 0.5 }); } }
        const m = b.mesh(); castAll(m); gA.add(m); }
      const raisers = RAISE.map(([t0, x, row], i) => { const y = row * 0.12, z = -2 + row * 2.0, g = new THREE.Group(); g.position.set(x, y, z);
        const b = B(930 + i); b.cyl(0.2, 0.17, 0.62, 7, [0, 0.82, -0.02], SH[[0, 4, 7, 6][i % 4]], { amt: 0.6, jit: 0.01 }); b.ico(0.13, 1, [0, 1.3, -0.02], SK[i % 3], { amt: 0.3, jit: 0.008 }); const body = b.mesh(); castAll(body); g.add(body);
        const arm = (sd) => { const p = new THREE.Group(); p.position.set(sd * 0.24, 1.05, 0); const a = B(940 + i * 3 + sd); a.cyl(0.085, 0.075, 0.86, 6, [0, -0.43, 0], SH[[0, 4, 7, 6][i % 4]], { amt: 0.3 }); a.ico(0.12, 0, [0, -0.9, 0], SK[i % 3], { amt: 0.3 }); const m = a.mesh(); castAll(m); p.add(m); g.add(p); return p; };
        const aL = arm(-1), aR = arm(1); aL.rotation.x = -0.4; aR.rotation.x = -0.4; gA.add(g); return { g, aR, aL, t0 }; });
      const screenTex = K.canvasTex(1280, 720, () => {});
      const drawScreen = (c, w, h, t) => {
        const mp = K.smooth(T_MEMO, T_MEMO + 2.3, t);
        c.fillStyle = '#dfe7ec'; c.fillRect(0, 0, w, h);
        c.fillStyle = '#c3cfd8'; for (let i = 0; i < 9; i++) for (let j = 0; j < 5; j++) c.fillRect(30 + i * 140, 24 + j * 150, 112, 120);
        const px = w * 0.17, py = h * 0.17, pw = w * 0.66, ph = h * 0.66;
        c.fillStyle = '#eef2f4'; c.fillRect(px - 26, py - 26, pw + 52, ph + 52);
        c.fillStyle = mp < 0.5 ? '#59606b' : '#9fc06a'; c.fillRect(px, py, pw, ph);
        if (mp > 0.3 && mp < 0.5) { c.fillStyle = '#9fc06a'; c.globalAlpha = (mp - 0.3) / 0.2; c.fillRect(px, py, pw, ph); c.globalAlpha = 1; }
        if (mp < 0.55) { c.globalAlpha = 1 - K.clamp(mp / 0.55); c.fillStyle = '#eef0ea'; for (let i = 0; i < 12; i++) { c.fillRect(px + 40 + i * 70, py + 40, 9, ph * 0.36); c.fillRect(px + 40 + i * 70, py + ph * 0.6, 9, ph * 0.36); } c.globalAlpha = 1; }
        if (mp > 0.15) { const a = K.clamp((mp - 0.15) / 0.5); c.globalAlpha = a; c.strokeStyle = '#efe3c8'; c.lineWidth = 34; c.lineCap = 'round'; c.beginPath(); c.moveTo(px + 20, py + ph * 0.82); c.bezierCurveTo(px + pw * 0.3, py + ph * 0.95, px + pw * 0.35, py + ph * 0.3, px + pw * 0.55, py + ph * 0.45); c.bezierCurveTo(px + pw * 0.7, py + ph * 0.55, px + pw * 0.8, py + ph * 0.2, px + pw - 20, py + ph * 0.18); c.stroke();
          c.fillStyle = '#e8e0cc'; c.fillRect(w / 2 - 70, h / 2 - 70, 140, 140); c.strokeStyle = '#8a7a60'; c.lineWidth = 8; c.strokeRect(w / 2 - 70, h / 2 - 70, 140, 140);
          const rr = K.rng(5); for (let i = 0; i < 16; i++) { const x = px + 50 + rr() * (pw - 100), y = py + 50 + rr() * (ph - 100); if (Math.abs(x - w / 2) < 110 && Math.abs(y - h / 2) < 110) continue; if (i / 16 > a) break; c.fillStyle = '#3f7d4a'; c.beginPath(); c.arc(x, y, 34, 0, 6.283); c.fill(); c.fillStyle = '#5d9a5e'; c.beginPath(); c.arc(x - 8, y - 8, 20, 0, 6.283); c.fill(); }
          for (const [bx, by] of [[0.2, 0.3], [0.78, 0.7], [0.45, 0.82]]) { c.fillStyle = '#7a5a40'; c.fillRect(px + pw * bx, py + ph * by, 70, 20); }
          c.globalAlpha = 1; }
        c.strokeStyle = '#22303c'; c.lineWidth = 12; c.strokeRect(px, py, pw, ph);
      };
      screenTex.redraw((c, w, h) => drawScreen(c, w, h, 0)); let scKey = -1;
      const screen = new THREE.Mesh(new THREE.PlaneGeometry(13, 7.3), new THREE.MeshBasicMaterial({ map: screenTex, fog: false, color: '#e8e8e8' })); screen.position.set(0, 5.2, -15.76); gA.add(screen);
      const screenLight = new THREE.PointLight('#d8e6ff', 30, 0, 2); screenLight.position.set(0, 4.5, -10); gA.add(screenLight);
      const roomLight = new THREE.PointLight('#ffcf98', 60, 0, 2); roomLight.position.set(0, 9, 6); gA.add(roomLight);

      const P = {}; for (const z of Object.keys(CAM)) { P[z] = K.mpath(CAM[z]); P[z + 'A'] = K.mpath(AIM[z]); }
      const S2 = { fogHex: '#dbe7f0', dip: 0 };
      return {
        update(t) {
          const z = zoneOf(t), dip = dipAt(t), ox = OX[z];
          const lp = P[z](t), la = P[z + 'A'](t);
          let l = LTc[z === 'G' ? 'G' : z];
          if (z === 'G') l = mixLT(LTc.G, LTc.DUSK, K.smooth(23.4, 29.0, t));
          const p = [lp[0] + ox, lp[1], lp[2]], a = [la[0] + ox, la[1], la[2]];
          K.look(camera, p, a, FOV[z]); K.focus(camera, a, APER[z]); sky.position.copy(camera.position);
          const c0 = z === 'D' ? [0, -2, 0] : z === 'A' ? [ox, 2, 0] : z === 'G' ? [ox, 0, 0] : [ox, 0, 2];
          sun.target.position.set(c0[0], c0[1], c0[2]); sun.position.set(c0[0] + l.d.x * 70, c0[1] + l.d.y * 70, c0[2] + l.d.z * 70); sun.color.copy(l.sun); sun.intensity = l.pow; sun.visible = l.pow > 0;
          skyL.target.position.set(c0[0], c0[1], c0[2]); skyL.intensity = l.sky; skyL.visible = l.sky > 0; scene.environmentIntensity = l.env;
          const u = sky.material.uniforms; u.top.value.copy(l.top); u.mid.value.copy(l.mid); u.low.value.copy(l.low); u.gd.value.copy(l.d); u.gc.value.copy(l.sun); u.gk.value = l.glow;
          _fog.copy(l.fog); scene.fog.color.copy(_fog); const fr = FOGR[z]; scene.fog.near = fr[0] * (1 - 0.9 * dip); scene.fog.far = fr[1] * (1 - 0.8 * dip);
          if (z === 'A') { _a.copy(_fog).lerp(_b.set('#eef2f6'), K.smooth(47.2, 48.5, t)); S2.fogHex = '#' + _a.getHexString(); } else S2.fogHex = '#' + _fog.getHexString(); S2.dip = dip;
          gD.visible = z === 'D'; gE.visible = z === 'E' || z === 'T'; gG.visible = z === 'G'; gA.visible = z === 'A';
          // ---- D
          if (z === 'D') {
            const press = K.smooth(4.3, 5.1, t), trem = K.smooth(4.6, 6.0, t) * (t < T_CRACK ? 1 : 0);
            carsD[0].position.y = 0.05 - 0.07 * press + Math.sin(t * 55) * 0.012 * trem;
            arrows.forEach((ar, i) => { const k = K.ease.out(K.clamp((t - (T_ARROW + 0.12 * i)) / 1.5)), Ltot = (ARTOP - ARBOT[i]) * k, ls = Math.max(0.001, Ltot - 0.55), pulse = 1 + 0.025 * Math.sin(t * 6 - i * 0.7) * (k >= 1 ? 1 : 0);
              ar.g.visible = k > 0.001; ar.shaft.scale.set(1, ls, 1); ar.shaft.position.y = ARTOP - ls / 2; ar.head.position.y = ARTOP - ls - 0.27; ar.head.visible = k > 0.1; ar.g.scale.set(pulse, 1, pulse); });
            const k = K.clamp((t - T_CRACK) / 0.55), e = K.ease.out(k), tr = Math.sin(t * 70) * 0.006 * K.smooth(4.6, 6.0, t) * (t < T_CRACK ? 1 : 0);
            hA.rotation.z = 0.55 * e; hA.position.set(-0.16 * e, 0.13 * e + tr, 0); hB.rotation.z = -0.42 * e; hB.position.set(0.16 * e, -0.11 * e - tr, 0);
            const tau = t - T_CRACK; shards.forEach((sh, i) => { sh.m.visible = tau > 0 && tau < 1.1; if (!sh.m.visible) return; sh.m.position.set(0.3 + sh.v[0] * tau, -5.0 + sh.v[1] * tau - 4.0 * tau * tau, 0.3 + sh.v[2] * tau); sh.m.scale.setScalar(Math.max(0.01, 1 - tau / 1.1)); sh.m.rotation.set(tau * 8, tau * 6, 0); });
            flash.material.opacity = 0.9 * Math.max(0, 1 - Math.max(0, tau) / 0.28) * (tau >= 0 ? 1 : 0); flash.scale.setScalar(1.2 + Math.max(0, tau) * 7); boneLight.intensity = 10 + 140 * Math.max(0, 1 - Math.max(0, tau) / 0.4) * (tau >= 0 ? 1 : 0);
          }
          // ---- E / T
          if (z === 'E' || z === 'T') lotI.update(z === 'T' ? 99 : t);
          // ---- G: contorno desenhado, cidade escurece
          if (z === 'G') {
            const prog = K.ease.inOut(K.seg(t, 24.3, 28.0)), pulse = 1 + 0.18 * Math.sin(t * 2.4) * K.smooth(28, 29, t);
            sideG.forEach((s, i) => { const k = K.clamp(prog * 4 - i); s.g.visible = k > 0.002; s.bar.scale.set(s.L * k, 1, 1); s.cur2.scale.set(s.L * k, 1, 1); });
            glowBar.emissiveIntensity = 3.2 * pulse; curtainMat.opacity = 0.55 * pulse;
            plotSpot.intensity = 14000 * K.smooth(24.5, 29.5, t); plotSpot.position.set(0, 90, 8);
          }
          // ---- A: mãos, telão
          if (z === 'A') {
            raisers.forEach((r) => { const k = K.smooth(r.t0, r.t0 + 0.5, t) * (1 - K.smooth(r.t0 + 1.7, r.t0 + 2.2, t)); r.aR.rotation.x = -0.4 - 2.6 * k + Math.sin(t * 9 + r.t0) * 0.05 * k; r.aR.rotation.z = 0.1 * k; });
            const key = Math.round(t * 24); if (key !== scKey && t > 36) { scKey = key; screenTex.redraw((c, w, h) => drawScreen(c, w, h, t)); }
          }
        },
        overlay(ctx, t, W, H) {
          if (S2.dip > 0.002) { ctx.globalAlpha = 0.96 * S2.dip; ctx.fillStyle = S2.fogHex; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }
          const fs = Math.round(H * 0.056); ctx.font = `400 ${fs}px "Anton"`; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
          for (const [txt, t0, t1] of [['PRETOS NOVOS, RIO DE JANEIRO', 24.1, 27.9], ['20 A 30 MIL PESSOAS', 28.9, 31.4]]) { if (t < t0 || t > t1 + 0.4) continue; const k = K.clamp((t - t0) / 0.45) * (1 - K.clamp((t - t1) / 0.4)), e = 1 - (1 - k) * (1 - k);
            ctx.globalAlpha = e; ctx.shadowColor = 'rgba(0,0,0,0.8)'; ctx.shadowBlur = fs * 0.35; ctx.shadowOffsetY = fs * 0.05; ctx.fillStyle = '#fff4dc'; ctx.fillText(txt, W / 2, H * 0.9 + (1 - e) * fs * 0.35); }
          ctx.globalAlpha = 1; ctx.shadowBlur = 0;
        },
      };
    },

    sound(k) {
      const EV = []; window.__events = EV;
      const ev = (t, kind, note, o = {}) => EV.push(Object.assign({ t: +t.toFixed(2), kind, reason: `scene:B12@${t.toFixed(2)}`, note }, o));
      window.__leito = 'a quiet low-rise city street in daylight, very far away, light wind';
      window.__leitoEnv = [[0, 0.3, 0], [8.3, 0.3, 0], [19.3, 0.36, 0], [22.4, 0.3, 0], [30.7, 0.36, 1], [34.7, 0.3, 1], [36, 0.3, 1], [46.8, 0.3, 1], [48.6, 0.3, 0], [48.7, 0.4, 0], [DUR, 0.4, 0]];
      k.noise(0, { dur: DUR, color: 'brown', filter: 'lowpass', f: 400, a: 1.2, hold: 1, gain: 0.14, bus: 'amb' });
      ev(0, 'ambient', 'ambiente baixo do dia na cidade, ao longe', { som: 'a quiet daytime city ambience far away with a light breeze', som_dur: DUR, som_inicio: true });
      // D: peso, setas, estalo
      for (let i = 0; i < 5; i++) { const t = 2.74 + 0.12 * i; k.play('whoosh', t, { dur: 0.7, gain: 0.22, pan: -0.4 + i * 0.2 }); if (i % 2 === 0) ev(t, 'whoosh', 'seta de peso desce pelas camadas', { som: 'sint' }); }
      k.play('thud', 3.5, { gain: 0.5, f: 70 }); ev(3.5, 'thud', 'o peso do carro aperta o chão', { som: 'sint' });
      k.noise(4.4, { dur: 1.8, color: 'brown', filter: 'lowpass', f: 240, a: 0.5, hold: 0.8, gain: 0.3 });
      k.play('click', T_CRACK, { gain: 1.0 }); k.play('impact', T_CRACK, { gain: 0.45 }); k.play('thud', T_CRACK, { gain: 0.5, f: 80 }); ev(T_CRACK, 'impact', 'estalo seco: o osso racha', { som: 'sint' });
      // E: carros saem, cavaletes, grupos, placa
      k.play('car', 8.3, { dur: 1.6, gain: 0.3, pan: 0.2 });
      k.play('roller', 8.95, { dur: 1.1, gain: 0.5, pan: -0.3 }); ev(9.0, 'roller', 'cavalete arrastado até a entrada', { som: 'sint' });
      k.play('thud', 10.32, { gain: 0.7, f: 110 }); k.play('slap', 10.32, { gain: 0.35, f: 200 }); ev(10.32, 'thud', 'cavalete bate no chão e fecha a entrada', { som: 'sint' });
      ev(12.0, 'ambient', 'duas equipes se encontram na rua, passos e conversa baixa', { som: 'soft footsteps and quiet murmur of a few people meeting on a sidewalk', som_dur: 4, som_inicio: true });
      k.play('thud', 17.4, { gain: 0.5, f: 140 }); ev(17.4, 'thud', 'a placa encosta nos postes', { som: 'sint' });
      SCREW_T.forEach((t, i) => { k.play('buzz', t, { dur: 0.3, gain: 0.25, f: 1200 }); ev(t, 'buzz', 'parafusadeira prende a placa', { som: 'sint' }); });
      ev(19.5, 'ambient', 'rua de cidade baixa, de perto, com um pássaro', { som: 'a calm low-rise neighbourhood street, close, with a bird and a breeze', som_dur: 3, som_inicio: true });
      // G: vento alto, contorno de luz
      k.noise(22.4, { dur: 13.6, color: 'pink', filter: 'bandpass', f: 500, a: 2, hold: 9, gain: 0.07, bus: 'amb' });
      ev(22.6, 'ambient', 'vento alto, de longe, sobre uma cidade', { som: 'high altitude wind over a city, distant and soft', som_dur: 13, som_inicio: true });
      k.play('riser', 24.3, { dur: 3.7, gain: 0.14 }); k.play('ding', 28.0, { gain: 0.3, f: 'A4' }); k.tone(28.0, { f: 'A2', dur: 0.9, a: 0.01, hold: 0.25, gain: 0.45, act: true }); ev(28.0, 'ding', 'o contorno de luz fecha o terreno', { som: 'sint' });
      // A: plateia
      ev(36.0, 'ambient', 'murmúrio de plateia num auditório', { som: 'low murmur of an audience in a large hall', som_dur: 12.5, som_inicio: true });
      [37.9, 39.0, 41.3, 42.5].forEach((t) => { k.play('swish', t, { gain: 0.12 }); });
      k.play('ding', T_MEMO, { gain: 0.3, f: 'E5' }); k.tone(T_MEMO, { f: 'E2', dur: 0.9, a: 0.01, hold: 0.25, gain: 0.45, act: true }); ev(T_MEMO, 'ding', 'o desenho do memorial aparece no telão', { som: 'sint' });
      k.play('whoosh', 46.8, { gain: 0.35, dur: 1.4 }); ev(46.8, 'whoosh', 'a câmera entra no telão', { som: 'sint' });
      // T
      ev(48.7, 'ambient', 'cidade baixa de dia, ao longe, pássaros', { som: 'a quiet low-rise city by day, far away, with a few birds', som_dur: 4, som_inicio: true });
      k.play('birds', 49.4, { gain: 0.12 });
    },
  };
})());
