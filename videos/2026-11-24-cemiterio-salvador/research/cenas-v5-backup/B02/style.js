// B02 — cenas 08–14 do mapa (83,5 s). Um mundo, quatro lugares longe um do outro, ligados por mergulho na névoa:
// F (o terreno: asfalto se desfaz → terra aberta, cidade antiga, carregadores) → Q (largo da pólvora: barris, soldados)
// → C (fila com redes e tábuas + molduras com a gravura de Rugendas, porte da cena-10) → K (livro da Câmara, pena)
// → F de novo ao entardecer (covas rasas, cova coletiva, terra revolvida, poeira) → frase de Jeane Dias.
// Sem corpos, sem rosto, sem sangue. Planos médios/abertos com chão em volta.
window.PRELOAD = [
  new Promise((res) => { const s = document.createElement('script'); s.src = './qkit.js'; s.onload = res; s.onerror = res; document.head.appendChild(s); }),
  new Promise((res) => { const im = new Image(); im.onload = () => { window.__rug = im; res(); }; im.onerror = () => res(); im.src = './rugendas.jpg'; }),
];

window.STYLE = window.registerStyle((() => {
  const DUR = 83.5;
  const QX = 300, CX = 600, KX = 900;
  const J = [10.9, 26.9, 33.0, 41.0];
  const zoneOf = (t) => (t < J[0] ? 'F' : t < J[1] ? 'Q' : t < J[2] ? 'C' : t < J[3] ? 'K' : 'G');

  // ---------------- câmera por lugar
  const CAM = {
    F: [[0, [-9, 1.0, 12]], [3.2, [-5, 1.3, 10.5]], [6.6, [-1, 1.7, 7]], [9.6, [3, 1.9, 7]], [10.2, [4, 3.5, 7]], [10.9, [5, 9, 5]]],
    FA: [[0, [-4, 0.5, -14]], [3.2, [-1, 1, -14]], [6.6, [-4, 1.1, -4]], [9.6, [-0.7, 1.1, -4]], [10.2, [6, 4, -8]], [10.9, [7, 9, -12]]],
    Q: [[10.9, [QX - 14, 15, 24]], [12.3, [QX - 11, 4.8, 15]], [15.6, [QX - 7, 2.6, 9]], [16.9, [QX - 5.2, 1.7, 5.5]], [18.3, [QX - 5, 1.5, -0.5]], [19.6, [QX - 4.5, 1.6, 0.5]], [21.9, [QX - 2, 4.5, 10]], [26.4, [QX, 12, 24]], [26.9, [QX + 0.5, 15, 27]]],
    QA: [[10.9, [QX - 5, 0, -6]], [12.3, [QX - 5, 1.5, -8]], [16.9, [QX - 5, 1.1, -8]], [18.3, [QX - 5, 1.1, -8]], [19.6, [QX + 0.5, 1.1, -7]], [21.9, [QX, 0.5, -6]], [26.9, [QX, 2, -10]]],
    C: [[26.9, [CX - 9, 10, 18]], [27.6, [CX - 7, 2.9, 12.5]], [30.6, [CX + 3, 2.9, 12.5]], [32.9, [CX + 9.2, 2.5, 1.8]], [33.0, [CX + 9.25, 2.5, 1.7]]],
    CA: [[26.9, [CX - 5, 1.2, -4]], [27.6, [CX - 5.4, 1.25, -4]], [30.6, [CX + 4.6, 1.25, -4]], [32.9, [CX + 9.6, 2.35, -5.8]], [33.0, [CX + 9.6, 2.35, -5.8]]],
    K: [[33.0, [KX + 0.9, 1.9, 1.4]], [35.66, [KX + 0.35, 1.35, 0.55]], [40.2, [KX + 0.3, 1.25, 0.25]], [41.0, [KX + 0.32, 1.32, 0.3]]],
    KA: [[33.0, [KX, 0.8, 0]], [35.66, [KX + 0.1, 0.8, 0.0]], [40.2, [KX + 0.05, 0.8, 0.12]], [41.0, [KX + 0.05, 0.8, 0.12]]],
    G: [[41.0, [2, 22, 8]], [43.2, [0, 14, 4]], [45.0, [-1, 12, 2.5]], [48.8, [3, 11, 1.5]], [52.8, [6, 6.5, 3]], [54.6, [6.5, 1.2, 4.5]], [60.5, [5, 0.95, 0.5]], [64.9, [4, 0.85, -2.5]], [68.3, [3.2, 0.7, -4.6]], [69.6, [2.6, 2.2, -6.0]], [72.0, [2.2, 3.6, -6.6]], [78.5, [2.0, 3.6, -8.0]], [DUR, [1.95, 3.6, -8.4]]],
    GA: [[41.0, [1, 0, -4]], [48.8, [3, 0, -5]], [54.6, [3.5, 0.3, -6]], [68.3, [2, 0, -8.5]], [72.0, [2, 0, -8.8]], [DUR, [1.85, 0, -10.6]]],
  };
  const FOV = { F: 44, Q: 40, C: 36, K: 40, G: 40 };
  const APER = { F: 0.014, Q: 0.014, C: 0.03, K: 0.004, G: 0.01 };
  const CENTER = { F: [0, 0, -4], Q: [QX, 0, -6], C: [CX + 4, 0, -2], K: [KX, 0.8, 0], G: [1, 0, -4] };
  const FOGR = { F: [30, 170], Q: [30, 150], C: [25, 130], K: [8, 55], G: [26, 150] };

  // ---------------- luz: tarde → entardecer → crepúsculo
  const LK = [
    [0, { top: '#7ea6cc', mid: '#f2cfae', low: '#f7d9b8', fog: '#f0c8a0', sun: '#ffcf9e', pow: 4.2, elev: 0.2 }],
    [40.9, { top: '#7ea6cc', mid: '#f2cfae', low: '#f7d9b8', fog: '#f0c8a0', sun: '#ffcf9e', pow: 4.2, elev: 0.2 }],
    [41.1, { top: '#5d6f9e', mid: '#f0a878', low: '#f4b88a', fog: '#d9a080', sun: '#ffa060', pow: 3.2, elev: 0.12 }],
    [66, { top: '#5d6f9e', mid: '#f0a878', low: '#f4b88a', fog: '#d9a080', sun: '#ffa060', pow: 3.2, elev: 0.12 }],
    [70, { top: '#2e3760', mid: '#8a6a80', low: '#c08070', fog: '#7a6070', sun: '#ff8a50', pow: 1.4, elev: 0.06 }],
    [DUR, { top: '#2e3760', mid: '#8a6a80', low: '#c08070', fog: '#7a6070', sun: '#ff8a50', pow: 1.4, elev: 0.06 }],
  ];

  const QUOTE = [[74.15, '“CHAMAMOS DE CEMITÉRIO,'], [75.66, 'MAS, NA VERDADE,'], [76.72, 'ERA UM DEPÓSITO DE CORPOS.”']];
  const TAGS = [[53.0, 59.0, 'JOÃO JOSÉ REIS, HISTORIADOR'], [69.4, 74.0, 'JEANE DIAS, ARQUEÓLOGA']];

  return {
    id: 'cemiterio-B02', name: 'B02 o terreno', duration: DUR, fonts: ['400 150px "Anton"'],
    render: { samples: 40, shutter: 0.3, tone: 'neutral', exposure: 1.1, bloom: 0.4, bloomThreshold: 1.0, vignette: 0.14, grain: 0.012, fov: 44, near: 0.03, far: 700, background: '#f0c8a0', shadows: true },

    build(S) {
      const { THREE, scene, camera } = S;
      const LP = window.QK, { PAL, B } = LP;
      const MAT = LP.MAT;
      const C = (h) => new THREE.Color(h);
      const castAll = (o) => o.traverse((m) => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });

      // ------------------------------------------------ luz e céu (animados)
      K.env(S, { top: '#8fb0d0', horizon: '#ffd2a8', bottom: '#a08a6a', intensity: 0.6, panels: [{ pos: [25, 8, -5], size: [10, 10], color: '#ffc890', power: 10, round: true }] });
      const sun = K.sun(S, { pos: [50, 12, -8], target: [0, 0, -4], color: '#ffcf9e', power: 4.2, size: 36, soft: 1.6, mapSize: 4096, far: 140, normalBias: 0.03 });
      const skyL = K.skyLight(S, { color: '#a9bfe8', power: 0.8, size: 30, center: [0, 0, -4], mapSize: 2048, spread: 0.9 });
      scene.fog = new THREE.Fog('#f0c8a0', 30, 170);
      const sky = LP.sky(S, { top: '#7ea6cc', mid: '#f2cfae', low: '#f7d9b8', glowDir: [0.85, 0.2, -0.15], glowC: '#ffd8a0', glow: 0.5 });
      const LKc = LK.map(([t, o]) => [t, { top: C(o.top), mid: C(o.mid), low: C(o.low), fog: C(o.fog), sun: C(o.sun), pow: o.pow, elev: o.elev }]);
      const L = { top: C('#fff'), mid: C('#fff'), low: C('#fff'), fog: C('#fff'), sun: C('#fff'), pow: 1, elev: 0.2 };
      const lightAt = (t) => {
        let i = 0; while (i < LKc.length - 2 && t > LKc[i + 1][0]) i++;
        const [t0, a] = LKc[i], [t1, b] = LKc[i + 1], u = K.smooth(t0, t1, t);
        for (const k of ['top', 'mid', 'low', 'fog', 'sun']) L[k].copy(a[k]).lerp(b[k], u);
        L.pow = K.lerp(a.pow, b.pow, u); L.elev = K.lerp(a.elev, b.elev, u);
        return L;
      };
      const dipAt = (t) => { let d = 0; for (const j of J) d = Math.max(d, 1 - K.smooth(0, 0.5, Math.abs(t - j))); return d; };

      // ------------------------------------------------ peças comuns
      const N = K.noise(4);
      function house(b, x, y, z, w, h, d, seed) {
        b.box(w, h, d, [x, y + h / 2, z], [PAL.whitewash, PAL.facadeA, PAL.facadeD, PAL.facadeB][Math.floor(K.hash(seed, 1) * 4)], { amt: 0.5 });
        b.cone(Math.max(w, d) * 0.72, 1.3, 4, [x, y + h + 0.65, z], [PAL.roof, PAL.roofDark], { rot: [0, Math.PI / 4, 0], scale: [w / Math.max(w, d), 1, d / Math.max(w, d)], amt: 0.6 });
        const nw = Math.max(1, Math.floor(w / 1.8));
        for (let i = 0; i < nw; i++) b.box(0.55, 0.9, 0.06, [x - w / 2 + (i + 0.5) * w / nw, y + h * 0.5, z + d / 2 + 0.02], PAL.wood, { amt: 0.3 });
      }
      function church(b, x, y, z, s = 1) {
        b.box(8 * s, 6.5 * s, 7 * s, [x, y + 3.25 * s, z], PAL.whitewash, { amt: 0.4 });
        b.cone(6 * s, 2.4 * s, 4, [x, y + 7.7 * s, z], PAL.roof, { rot: [0, Math.PI / 4, 0], scale: [1, 1, 0.9] });
        for (const sx of [-1, 1]) { b.box(2.4 * s, 11 * s, 2.4 * s, [x + sx * 4.2 * s, y + 5.5 * s, z + 3 * s], PAL.whitewash, { amt: 0.4 }); b.cone(1.8 * s, 2.8 * s, 4, [x + sx * 4.2 * s, y + 12.4 * s, z + 3 * s], '#7f9aa3', { rot: [0, Math.PI / 4, 0] }); }
        b.box(1.6 * s, 2.6 * s, 0.1, [x, y + 1.3 * s, z + 3.55 * s], PAL.wood, { amt: 0.3 });
      }
      function palm(x, y, z, h, s) { const m = new THREE.Mesh(LP.palmGeo(s, h), MAT); m.position.set(x, y, z); m.castShadow = true; return m; }
      const skins = [PAL.skinA, PAL.skinB, PAL.skinA, PAL.skinC];
      function carriers(kind, gi) {
        const g = new THREE.Group(), sp = 2.6;
        for (const side of [-1, 1]) {
          const f = LP.figure({ seed: gi * 10 + side + 3, shirt: K.hash(gi, side) < 0.6 ? PAL.cotton : PAL.cottonDark, pants: K.hash(gi, side + 4) < 0.5 ? PAL.cotton : '#c8b89a', skin: skins[(gi + side + 4) % 4], hat: K.hash(gi, side + 7) < 0.35 ? 'wrap' : null });
          f.g.position.set(side * sp / 2, 0, 0); f.g.rotation.y = Math.PI / 2;
          if (kind === 'rede') { f.armL.rotation.x = -0.5; f.armR.rotation.x = -0.12; } else { f.armL.rotation.x = -0.55; f.armR.rotation.x = -0.55; }
          f.g.rotation.z = (K.hash(gi, side + 9) - 0.5) * 0.06; g.add(f.g);
        }
        const b = B(100 + gi);
        if (kind === 'rede') {
          b.cyl(0.04, 0.04, sp + 1.0, 6, [0, 1.5, 0], PAL.woodLight, { rot: [0, 0, Math.PI / 2], amt: 0.3 });
          const segs = 8, cols = [PAL.indigo, '#d9cdb0', PAL.redCloth, '#d9cdb0'];
          for (let i = 0; i < segs; i++) { const u = (i + 0.5) / segs, x = (u - 0.5) * (sp - 0.7), y = 1.2 - Math.sin(u * Math.PI) * 0.45; b.box((sp - 0.7) / segs * 1.05, 0.08, 0.62, [x, y, 0], cols[i % 4], { amt: 0.5, rot: [0, 0, Math.cos(u * Math.PI) * 0.5] }); }
          b.box(0.06, 0.5, 0.06, [-(sp - 0.6) / 2, 1.4, 0], '#d9cdb0', { rot: [0, 0, 0.5], amt: 0.3 }); b.box(0.06, 0.5, 0.06, [(sp - 0.6) / 2, 1.4, 0], '#d9cdb0', { rot: [0, 0, -0.5], amt: 0.3 });
          b.ico(0.42, 1, [0, 1.0, 0], [PAL.cotton, '#f4ecdc'], { scale: [2.0, 0.55, 0.62], jit: 0.03, amt: 0.6 });
        } else {
          b.box(sp - 0.2, 0.06, 0.6, [0, 0.92, 0], PAL.woodLight, { amt: 0.6 });
          b.ico(0.42, 1, [0, 1.1, 0], [PAL.cotton, '#f4ecdc'], { scale: [2.1, 0.4, 0.6], jit: 0.03, amt: 0.6 });
        }
        g.add(b.mesh()); castAll(g); return g;
      }

      // ================================================= F / G: o terreno (x 0)
      const hillY = (z) => Math.max(0, -40 - z) * 0.32;
      scene.add(LP.ground({ x0: -90, x1: 90, z0: -40, z1: 34, n: 90, m: 40, h: (x, z) => (Math.abs(x) < 36 && z > -24 ? -0.05 + N.fbm(x * 0.15, z * 0.15) * 0.08 : 0.05 + N.fbm(x * 0.08, z * 0.08) * 0.5), col: (x, z) => (Math.abs(x) < 26 && z > -20 ? (K.hash(x, z) < 0.5 ? '#9a7652' : '#8e6b49') : (K.hash(x * 2, z) < 0.55 ? PAL.grass : PAL.meadow)), seed: 21 }));
      // asfalto em placas que desmancham
      const TILES = [];
      for (let x = -34; x <= 34; x += 2) for (let z = -22; z <= 14; z += 2) TILES.push([x, z]);
      const tileMat = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.92, flatShading: true });
      const tiles = new THREE.InstancedMesh(new THREE.BoxGeometry(1.96, 0.14, 1.96), tileMat, TILES.length);
      const dashIdx = TILES.map((p, i) => (p[0] === 0 && ((p[1] / 2) & 1) === 0 ? i : -1)).filter((i) => i >= 0);
      const dashes = new THREE.InstancedMesh(new THREE.BoxGeometry(0.16, 0.02, 1.2), new THREE.MeshStandardMaterial({ color: PAL.stripe, roughness: 0.7 }), dashIdx.length);
      const tc = new THREE.Color();
      const maxD = Math.hypot(41, 31);
      const tileDelay = TILES.map(([x, z], i) => 0.3 + Math.hypot(x + 7, z - 9) / maxD * 2.6 + K.hash(i, 5) * 0.3);
      TILES.forEach((p, i) => { tc.set(K.hash(i, 3) < 0.5 ? '#3d4048' : '#454a54').multiplyScalar(0.92 + K.hash(i, 4) * 0.16); tiles.setColorAt(i, tc); });
      tiles.castShadow = true; tiles.receiveShadow = true; tiles.frustumCulled = false; scene.add(tiles);
      dashes.frustumCulled = false; scene.add(dashes);
      const M4 = new THREE.Matrix4(), Z4 = new THREE.Matrix4().makeScale(0, 0, 0), _p = new THREE.Vector3(), _q = new THREE.Quaternion(), _s = new THREE.Vector3(), _e = new THREE.Euler(), DM = new THREE.Matrix4().makeTranslation(0, 0.08, 0);
      const tileMatrix = (i, t) => {
        const k = K.clamp((t - tileDelay[i]) / 0.6), e = k * k;
        if (k >= 1) return null;
        _p.set(TILES[i][0], -0.25 * e, TILES[i][1]);
        _e.set((K.hash(i, 6) - 0.5) * 0.9 * e, 0, (K.hash(i, 7) - 0.5) * 0.9 * e); _q.setFromEuler(_e);
        const sc = 1 - e; _s.set(sc, Math.max(0.001, sc), sc);
        return M4.compose(_p, _q, _s);
      };
      const tileKey = { v: -1 };
      const updTiles = (t) => {
        const key = Math.round(t * 120); if (key === tileKey.v) return; tileKey.v = key;
        tiles.visible = dashes.visible = t < 4.5;
        if (t >= 4.5) return;
        let di = 0;
        for (let i = 0; i < TILES.length; i++) {
          const m = tileMatrix(i, t); tiles.setMatrixAt(i, m || Z4);
          if (dashIdx[di] === i) { dashes.setMatrixAt(di, m ? M4.clone().multiply(DM) : Z4); di++; }
        }
        tiles.instanceMatrix.needsUpdate = true; dashes.instanceMatrix.needsUpdate = true;
      };
      // prédios de hoje que murcham
      const modern = [];
      for (let i = 0; i < 7; i++) {
        const w = 6 + K.hash(i, 1) * 4, h = 10 + K.hash(i, 2) * 12, d = 5, x = -30 + i * 10 + K.hash(i, 3) * 2, z = -24 - K.hash(i, 4) * 6;
        const b = B(300 + i); const cc = ['#8d939c', '#a0a4ab', '#7c828c'][i % 3];
        b.box(w, h, d, [0, h / 2, 0], cc, { amt: 0.4 });
        for (let f = 1; f < h / 3; f++) b.box(w * 0.86, 0.7, 0.06, [0, f * 3, d / 2 + 0.02], '#4a5260', { amt: 0.2 });
        const m = b.mesh(); m.position.set(x, 0, z); scene.add(m);
        const dust = new THREE.Group(), dm = new THREE.MeshStandardMaterial({ color: '#cbb89a', transparent: true, opacity: 0, roughness: 1, flatShading: true, depthWrite: false });
        for (let k = 0; k < 6; k++) { const p = new THREE.Mesh(new THREE.IcosahedronGeometry(1.4 + K.hash(i, k) * 1.2, 0), dm); p.position.set((k - 2.5) * w / 5, 0.8, d / 2 + K.hash(k, i) * 1.5); dust.add(p); }
        dust.position.set(x, 0, z); scene.add(dust);
        modern.push({ m, dust, dm, t0: 1.3 + K.hash(i, 8) * 0.6 });
      }
      // cidade antiga no morro (sobe do chão)
      const oldCity = new THREE.Group(); scene.add(oldCity);
      oldCity.add(LP.ground({ x0: -110, x1: 110, z0: -110, z1: -38, n: 60, m: 30, h: (x, z) => hillY(z) + N.fbm(x * 0.06, z * 0.06) * 0.8, col: (x, z) => (K.hash(x * 2, z) < 0.5 ? PAL.forest : PAL.meadow), seed: 22 }));
      { const b = B(330);
        for (let i = 0; i < 26; i++) { const x = -45 + i * 3.6 + K.hash(i, 1) * 1.5, z = -55 - K.hash(i, 2) * 14, w = 3 + K.hash(i, 3) * 2, h = 3 + K.hash(i, 4) * 3; house(b, x, hillY(z) - 0.3, z, w, h, 3.5, i); }
        church(b, 8, hillY(-64) - 0.3, -64, 1.0); church(b, -22, hillY(-60) - 0.3, -60, 0.8);
        oldCity.add(b.mesh());
        for (let i = 0; i < 9; i++) { const x = -40 + i * 10 + K.hash(i, 5) * 4, z = -50 - K.hash(i, 6) * 10; oldCity.add(palm(x, hillY(z), z, 6 + K.hash(i, 7) * 3, 40 + i)); }
      }
      // carregadores no terreno
      const fCarr = ['rede', 'tabua', 'rede'].map((kind, gi) => { const g = carriers(kind, gi); scene.add(g); return g; });
      // covas (só ao entardecer)
      const gravesG = new THREE.Group(); gravesG.visible = false; scene.add(gravesG);
      const graves = [];
      for (let i = 0; i < 16; i++) {
        const gx = -5 + (i % 4) * 3.2 + K.hash(i, 1) * 0.8, gz = -13.4 + Math.floor(i / 4) * 2.4 + K.hash(i, 2) * 0.5;
        const b = B(400 + i);
        b.box(1.9, 0.05, 0.85, [0, 0.02, 0], [PAL.soilDark, '#3e281c'], { amt: 0.4, rot: [0, (K.hash(i, 3) - 0.5) * 0.25, 0] });
        b.ico(0.5, 1, [0, 0.03, 0.75], [PAL.soil, '#7a5638'], { scale: [1.7, 0.32, 0.55], jit: 0.05, amt: 0.6 });
        const m = b.mesh(); m.position.set(gx, 0, gz); m.scale.setScalar(0.001); gravesG.add(m); graves.push({ m, t0: 45.04 + i * 0.08 });
      }
      const pit = B(420); pit.box(5, 0.05, 3, [0, 0.02, 0], ['#3a2419', '#2e1c13'], { amt: 0.3 }); pit.box(4.4, 0.05, 2.5, [0, 0.03, 0], '#22150e', { amt: 0.2 });
      for (let k = 0; k < 10; k++) pit.ico(0.12 + K.hash(k, 1) * 0.12, 0, [(K.hash(k, 2) - 0.5) * 4, 0.05, (K.hash(k, 3) - 0.5) * 2.4], PAL.soil, { amt: 0.6 });
      const pitM = pit.mesh(); pitM.position.set(3.2, 0, -2.5); pitM.scale.setScalar(0.001); gravesG.add(pitM);
      const pile = B(421); pile.ico(1.4, 1, [0, 0, 0], [PAL.soil, '#7a5638', PAL.soilDark], { scale: [1.3, 0.6, 1.0], jit: 0.12, amt: 0.7 });
      const pileM = pile.mesh(); pileM.position.set(-0.4, 0, -2.0); pileM.scale.setScalar(0.001); gravesG.add(pileM);
      { const b = B(430), r = K.rng(43); for (let k = 0; k < 140; k++) { const x = -7 + r() * 16, z = -15 + r() * 17; b.ico(0.08 + r() * 0.2, 0, [x, 0.02, z], [PAL.soil, PAL.soilDark, '#8a6a4a'], { amt: 0.7, scale: [1, 0.5, 1] }); } gravesG.add(b.mesh()); }
      // poeira
      const dustN = 240, dustI = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 0), new THREE.MeshStandardMaterial({ color: '#c9a67a', transparent: true, opacity: 0.35, roughness: 1, flatShading: true, depthWrite: false }), dustN);
      dustI.frustumCulled = false; dustI.visible = false; scene.add(dustI);
      const dr = K.rng(77), dustP = []; for (let i = 0; i < dustN; i++) dustP.push([-3 + dr() * 12, -9 + dr() * 11, dr(), 0.025 + dr() * 0.06]);

      // ================================================= Q: o largo da pólvora (x 300)
      scene.add(LP.ground({ x0: QX - 80, x1: QX + 80, z0: -70, z1: 40, n: 80, m: 55, h: (x, z) => (z < -22 ? 0.3 + Math.max(0, -z - 24) * 0.12 : 0) + N.fbm(x * 0.1, z * 0.1) * 0.12, col: (x, z) => (z < -22 || Math.abs(x - QX) > 26 ? (K.hash(x * 2, z) < 0.5 ? PAL.grass : PAL.meadow) : (K.hash(x, z) < 0.5 ? '#c9a27a' : '#bf9670')), seed: 31 }));
      { const b = B(500);
        b.box(7, 4, 5, [QX - 5, 2, -11], PAL.whitewash, { amt: 0.4 });
        b.cone(5.2, 1.6, 4, [QX - 5, 4.8, -11], PAL.roof, { rot: [0, Math.PI / 4, 0], scale: [1, 1, 0.72] });
        b.box(1.3, 2.2, 0.1, [QX - 5, 1.1, -8.45], '#2a1c14', { amt: 0.3 });
        b.box(7.4, 0.3, 5.4, [QX - 5, 0.15, -11], '#d8ccb4', { amt: 0.3 });
        for (let i = 0; i < 12; i++) { const x = QX - 40 + i * 7 + K.hash(i, 1) * 2, z = -28 - K.hash(i, 2) * 6, w = 4 + K.hash(i, 3) * 2, h = 3.5 + K.hash(i, 4) * 3; house(b, x, 0.3 + Math.max(0, -z - 24) * 0.12 - 0.3, z, w, h, 4, 60 + i); }
        church(b, QX + 14, 0.3 + 10 * 0.12 - 0.3, -34, 1.0);
        const m = b.mesh(); scene.add(m);
        for (let i = 0; i < 6; i++) scene.add(palm(QX - 26 + i * 9 + K.hash(i, 3) * 3, 0, -18 - K.hash(i, 4) * 6, 6.5 + K.hash(i, 5) * 2, 60 + i));
      }
      const barrels = [];
      { const offs = [[-0.75, -0.35], [0, -0.4], [0.75, -0.35], [-0.38, 0.35], [0.38, 0.35]];
        let n = 0;
        for (const cx of [QX - 8, QX - 2]) for (const [ox, oz] of offs.concat([[0, -0.38, 1]])) {
          const b = B(520 + n); b.cyl(0.31, 0.33, 0.9, 9, [0, 0.45, 0], [PAL.woodLight, '#7d5640'], { amt: 0.5 });
          b.cyl(0.335, 0.335, 0.05, 9, [0, 0.2, 0], PAL.iron, { amt: 0.2 }); b.cyl(0.335, 0.335, 0.05, 9, [0, 0.7, 0], PAL.iron, { amt: 0.2 });
          const m = b.mesh(); const top = (offs.length === n % 6) ? 0 : 0; void top;
          const stacked = n % 6 === 5;
          m.position.set(cx + ox, stacked ? 0.9 : 0, oz); m.scale.setScalar(0.001); scene.add(m); barrels.push({ m, t0: 16.9 + n * 0.06 }); n++;
        }
      }
      const soldiers = [0, 1, 2].map((i) => {
        const f = LP.figure({ seed: 600 + i, shirt: PAL.indigo, pants: PAL.cotton, skin: skins[i], hat: 'brim', hatC: '#2a2a30' });
        const mb = B(610 + i); mb.cyl(0.025, 0.03, 1.4, 5, [0.04, -0.25, 0.08], PAL.wood, { amt: 0.3 }); mb.cyl(0.012, 0.012, 0.4, 4, [0.04, 0.6, 0.08], PAL.iron, { amt: 0.2 });
        f.armR.add(mb.mesh()); f.armR.rotation.x = -0.15; castAll(f.g); scene.add(f.g);
        return { f, xe: QX - 7.5 + i * 2.5, x0: QX - 7.5 + i * 2.5 + 3.5 };
      });

      // ================================================= C: a fila e as molduras (x 600) — porte da cena-10
      scene.add(LP.ground({ x0: CX - 70, x1: CX + 70, z0: -60, z1: 20, n: 90, m: 50, h: (x, z) => (Math.abs(z) < 1.6 ? -0.02 : 0.05 + Math.max(0, -z - 12) * 0.08) + N.fbm(x * 0.08, z * 0.08) * 0.35, col: (x, z) => (Math.abs(z) < 1.8 ? (K.hash(x, z) < 0.5 ? '#c9a27a' : '#bf9670') : (z < -4 ? (K.hash(x * 2, z) < 0.5 ? PAL.grass : PAL.meadow) : (K.hash(x * 3, z) < 0.5 ? '#b89a6a' : PAL.grass))), seed: 41 }));
      { const w = B(710);
        w.box(40, 4.6, 0.6, [CX + 6, 2.3, -6.2], PAL.whitewash, { amt: 0.4, seg: 4 });
        w.box(40.4, 0.25, 0.8, [CX + 6, 4.7, -6.2], '#e2d6bf', { amt: 0.3 });
        w.box(9, 7, 7, [CX + 17, 3.5, -16], PAL.whitewash, { amt: 0.4 });
        w.cone(6.5, 2.6, 4, [CX + 17, 8.3, -16], PAL.roof, { rot: [0, Math.PI / 4, 0], scale: [1, 1, 1.1] });
        w.box(2.8, 11, 2.8, [CX + 12, 5.5, -14], PAL.whitewash, { amt: 0.4 }); w.cone(2.1, 3, 4, [CX + 12, 12.5, -14], '#7f9aa3', { rot: [0, Math.PI / 4, 0] });
        w.box(1.6, 2.4, 0.1, [CX - 2, 1.2, -5.88], PAL.wood, { amt: 0.4 });
        for (let i = 0; i < 7; i++) { const x = CX - 40 + i * 7.5, h = 3.5 + K.hash(i, 3) * 3, z = -14 - K.hash(i, 4) * 4; w.box(6.8, h, 5, [x, h / 2, z], [PAL.facadeA, PAL.facadeB, PAL.facadeD, '#e6b9b0'], { amt: 0.5 }); w.cone(4.8, 1.4, 4, [x, h + 0.7, z], PAL.roof, { rot: [0, Math.PI / 4, 0], scale: [1, 1, 0.75] }); }
        scene.add(w.mesh());
        for (const [x, z, h, s] of [[-18, -7.5, 7, 1], [-9, -9, 8, 2], [-26, -11, 6.5, 3], [24, -7.5, 7.5, 4], [-3, -16, 9, 5]]) scene.add(palm(CX + x, 0, z, h, s));
        for (const [x, z, s] of [[-32, -8, 1.3], [30, -12, 1.5], [-14, -20, 1.6]]) { const m = new THREE.Mesh(LP.treeGeo(x, PAL.forest, s), MAT); m.position.set(CX + x, 0, z); m.castShadow = true; scene.add(m); }
        const fg = B(777), rr = K.rng(9);
        for (let i = 0; i < 70; i++) { const x = CX - 30 + rr() * 60, z = 2.6 + rr() * 6; if (rr() < 0.6) for (let k = 0; k < 3; k++) fg.cone(0.06 + rr() * 0.05, 0.25 + rr() * 0.3, 3, [x + (k - 1) * 0.12, 0.12, z + rr() * 0.1], [PAL.grass, PAL.meadow, '#a8a45a'], { amt: 0.5 }); else fg.ico(0.12 + rr() * 0.25, 0, [x, 0.05, z], [PAL.rock, PAL.rockDark], { amt: 0.6 }); }
        for (let i = 0; i < 40; i++) { const x = CX - 30 + rr() * 60, z = -2.6 - rr() * 3; fg.cone(0.08 + rr() * 0.06, 0.3 + rr() * 0.4, 3, [x, 0.15, z], [PAL.grass, PAL.meadow], { amt: 0.5 }); }
        scene.add(fg.mesh());
      }
      const cGroups = [];
      ['rede', 'tabua', 'rede', 'rede', 'tabua'].forEach((kind, gi) => { const g = carriers(kind, gi + 10); const x0 = CX - 16 + gi * 4.1, z = gi % 2 ? 0.25 : -0.25; g.position.set(x0, 0, z); scene.add(g); cGroups.push({ g, x0, ph: K.hash(gi, 2) * 6 }); });
      for (let i = 0; i < 3; i++) {
        const f = LP.figure({ seed: 200 + i, shirt: PAL.cotton, skirt: [PAL.cotton, '#e8dcc0', PAL.indigo][i % 3], skin: skins[i % 4], hat: 'wrap', hatC: i % 2 ? PAL.cotton : PAL.redCloth });
        const x0 = CX - 14.5 + i * 4.6; f.g.position.set(x0, 0, 1.25 + K.hash(i, 1) * 0.3); f.g.rotation.y = Math.PI / 2; f.armL.rotation.x = 0.2; f.armR.rotation.x = -0.2;
        castAll(f.g); scene.add(f.g); cGroups.push({ g: f.g, x0, ph: i });
      }
      // molduras: a do meio com a gravura de Rugendas (domínio público), escurecida e com borda escura
      const FRX = CX + 9.6, FRY = 2.35, FRZ = -5.86;
      const rugTex = K.canvasTex(1536, 1027, (c, w, h) => {
        c.fillStyle = '#6a5038'; c.fillRect(0, 0, w, h);
        const im = window.__rug;
        if (im) {
          const ar = im.width / im.height, tar = w / h; let sw = im.width, sh = im.height, sx = 0, sy = 0;
          if (ar > tar) { sw = im.height * tar; sx = (im.width - sw) / 2; } else { sh = im.width / tar; sy = (im.height - sh) / 2; }
          c.filter = 'contrast(1.3) brightness(0.86) sepia(0.35)'; c.drawImage(im, sx, sy, sw, sh, 0, 0, w, h); c.filter = 'none';
        }
        c.globalCompositeOperation = 'multiply'; c.fillStyle = 'rgba(214,164,104,0.55)'; c.fillRect(0, 0, w, h);
        const g = c.createRadialGradient(w / 2, h / 2, h * 0.3, w / 2, h / 2, w * 0.62); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(1, 'rgba(70,40,20,1)');
        c.fillStyle = g; c.fillRect(0, 0, w, h); c.globalCompositeOperation = 'source-over';
      });
      const linenTex = K.canvasTex(256, 400, (c, w, h) => { c.fillStyle = '#5a4634'; c.fillRect(0, 0, w, h); for (let i = 0; i < 900; i++) { c.fillStyle = `rgba(30,20,12,${0.15 + K.hash(i, 1) * 0.2})`; c.fillRect(K.hash(i, 2) * w, K.hash(i, 3) * h, 1 + K.hash(i, 4) * 3, 1); } });
      function frame(x, w, h, tex, seed) {
        const g = new THREE.Group(), b = B(seed), bd = 0.14, dp = 0.1;
        b.box(w, bd, dp, [0, h / 2 - bd / 2, 0], PAL.wood, { amt: 0.5 }); b.box(w, bd, dp, [0, -h / 2 + bd / 2, 0], PAL.wood, { amt: 0.5 });
        b.box(bd, h, dp, [-w / 2 + bd / 2, 0, 0], PAL.wood, { amt: 0.5 }); b.box(bd, h, dp, [w / 2 - bd / 2, 0, 0], PAL.wood, { amt: 0.5 });
        b.box(w, h, dp * 0.4, [0, 0, -dp * 0.35], PAL.woodLight, { amt: 0.4 });
        g.add(b.mesh());
        const pic = new THREE.Mesh(new THREE.PlaneGeometry(w - 2 * bd, h - 2 * bd), new THREE.MeshStandardMaterial({ map: tex, color: '#e8dcc8', roughness: 0.8 }));
        pic.position.z = 0.012; pic.receiveShadow = true; g.add(pic);
        g.position.set(x, FRY, FRZ + 0.05); castAll(g); scene.add(g); return g;
      }
      frame(FRX, 3.6, 2.5, rugTex, 731); frame(FRX - 2.75, 1.6, 2.5, linenTex, 732); frame(FRX + 2.75, 1.6, 2.5, linenTex, 733);
      K.spot(S, { pos: [FRX + 3.5, 5.5, 3], target: [FRX, FRY, FRZ], color: '#ffc890', power: 140, angle: 0.42, penumbra: 0.8, soft: 0.5, mapSize: 1024, far: 25 });

      // ================================================= K: o livro da Câmara (x 900)
      scene.add(LP.ground({ x0: KX - 20, x1: KX + 20, z0: -12, z1: 12, n: 40, m: 24, h: () => 0, col: (x, z) => ((Math.floor(x * 1.6) + Math.floor(z * 1.6)) & 1 ? '#a85a38' : '#b86a44'), seed: 51 }));
      { const b = B(800);
        b.box(14, 4.2, 0.4, [KX, 2.1, -2.7], PAL.whitewash, { amt: 0.35, seg: 3 });
        for (let i = -3; i <= 3; i++) b.box(0.6, 4.2, 0.5, [KX + i * 2.2, 2.1, -2.35], '#ece2cc', { amt: 0.3 });
        b.box(14, 0.35, 0.6, [KX, 3.9, -2.35], '#e2d6bf', { amt: 0.3 });
        b.box(1.2, 1.6, 0.06, [KX - 1.1, 2.0, -2.47], '#3a2a1e', { amt: 0.3 }); b.box(1.2, 1.6, 0.06, [KX + 1.1, 2.0, -2.47], '#3a2a1e', { amt: 0.3 });
        // mesa
        b.box(1.6, 0.05, 1.0, [KX, 0.735, 0], PAL.wood, { amt: 0.4 });
        for (const [lx, lz] of [[-0.72, -0.42], [0.72, -0.42], [-0.72, 0.42], [0.72, 0.42]]) b.box(0.07, 0.71, 0.07, [KX + lx, 0.355, lz], PAL.wood, { amt: 0.3 });
        // livro: capa de couro + blocos de página
        b.box(0.8, 0.02, 0.54, [KX, 0.77, 0], '#4a2618', { amt: 0.4 });
        b.box(0.37, 0.022, 0.5, [KX - 0.187, 0.785, 0], '#d9c296', { amt: 0.2 }); b.box(0.37, 0.022, 0.5, [KX + 0.187, 0.785, 0], '#d9c296', { amt: 0.2 });
        // tinteiro
        b.cyl(0.035, 0.045, 0.06, 8, [KX + 0.48, 0.79, -0.15], '#1d2430', { amt: 0.2 }); b.cyl(0.015, 0.015, 0.012, 6, [KX + 0.48, 0.826, -0.15], '#111', { amt: 0.1 });
        // cadeira e papéis
        b.box(0.3, 0.01, 0.4, [KX - 0.6, 0.765, -0.2], '#cfb88c', { amt: 0.3, rot: [0, 0.2, 0] });
        const m = b.mesh(); scene.add(m);
      }
      const PW = 2048, PH = 1384, PGW = 0.74, PGH = 0.5, PY = 0.797;
      // escrita: linhas de "palavras" ilegíveis (curvas), página esquerda pronta, direita sendo escrita
      const mkWords = (x0, x1, seed) => {
        const lines = [], r = K.rng(seed);
        for (let ly = 170; ly < PH - 120; ly += 74) { const ws = []; let x = x0 + r() * 40; while (x < x1 - 60) { const len = 50 + r() * 150; if (x + len > x1) break; ws.push([x, x + len, r() * 10]); x += len + 26 + r() * 20; } lines.push([ly, ws]); }
        return lines;
      };
      const LEFT = mkWords(110, PW / 2 - 70, 5), RIGHT = mkWords(PW / 2 + 70, PW - 110, 6);
      const RTOT = RIGHT.reduce((s, [, ws]) => s + ws.reduce((a, w) => a + (w[1] - w[0]), 0), 0);
      const wy = (x, ly, s) => ly + Math.sin(x * 0.11 + s) * 13 + Math.sin(x * 0.37 + s * 2) * 9;
      const drawWord = (c, ly, x0, x1, s) => { c.beginPath(); for (let x = x0; x <= x1; x += 4) { const y = wy(x, ly, s); if (x === x0) c.moveTo(x, y); else c.lineTo(x, y); } c.stroke(); };
      const penPos = [PW * 0.75, 200];
      const drawPage = (c, w, h, prog) => {
        c.fillStyle = '#d9bf8a'; c.fillRect(0, 0, w, h);
        for (let i = 0; i < 1400; i++) { c.fillStyle = `rgba(120,80,40,${0.04 + K.hash(i, 9) * 0.06})`; c.fillRect(K.hash(i, 1) * w, K.hash(i, 2) * h, 2 + K.hash(i, 3) * 6, 2 + K.hash(i, 4) * 4); }
        for (const side of [0, 1]) { const cx0 = side ? w * 0.75 : w * 0.25; const g = c.createRadialGradient(cx0, h / 2, h * 0.22, cx0, h / 2, w * 0.42); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(120,76,34,0.75)'); c.fillStyle = g; c.fillRect(side * w / 2, 0, w / 2, h); }
        const gg = c.createLinearGradient(w / 2 - 90, 0, w / 2 + 90, 0); gg.addColorStop(0, 'rgba(70,40,18,0)'); gg.addColorStop(0.5, 'rgba(70,40,18,0.6)'); gg.addColorStop(1, 'rgba(70,40,18,0)'); c.fillStyle = gg; c.fillRect(w / 2 - 90, 0, 180, h);
        c.strokeStyle = 'rgba(28,16,8,0.96)'; c.lineWidth = 6; c.lineCap = 'round'; c.lineJoin = 'round';
        // cabeçalho (traço mais grosso) e linha de margem
        c.lineWidth = 10; drawWord(c, 105, 300, 760, 1); c.lineWidth = 6;
        c.strokeStyle = 'rgba(150,60,40,0.55)'; c.beginPath(); c.moveTo(90, 140); c.lineTo(90, h - 80); c.moveTo(PW / 2 + 52, 140); c.lineTo(PW / 2 + 52, h - 80); c.stroke();
        c.strokeStyle = 'rgba(28,16,8,0.96)';
        for (const [ly, ws] of LEFT) for (const [a, b, s] of ws) drawWord(c, ly, a, b, s);
        let left = prog * RTOT;
        for (const [ly, ws] of RIGHT) for (const [a, b, s] of ws) {
          if (left <= 0) return; const len = b - a, e = Math.min(len, left); drawWord(c, ly, a, a + e, s); left -= e;
          penPos[0] = a + e; penPos[1] = wy(a + e, ly, s);
        }
      };
      const pageTex = K.canvasTex(PW, PH, (c, w, h) => drawPage(c, w, h, 0));
      const page = new THREE.Mesh(new THREE.PlaneGeometry(PGW, PGH), new THREE.MeshStandardMaterial({ map: pageTex, roughness: 0.88 }));
      page.rotation.x = -Math.PI / 2; page.position.set(KX, PY, 0); page.receiveShadow = true; scene.add(page);
      const pageKey = { v: -1 };
      // pena + mão com manga (sem rosto, só a mão entrando pela borda)
      const quill = new THREE.Group(); scene.add(quill);
      { const piv = new THREE.Group(); piv.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(0.45, 0.8, 0.4).normalize()); quill.add(piv);
        const b = B(820);
        b.cyl(0.003, 0.0015, 0.24, 5, [0, 0.12, 0], '#e8dcc0', { amt: 0.2 });
        b.box(0.035, 0.14, 0.004, [0.012, 0.2, 0], ['#f2ead8', '#d8ccb0'], { amt: 0.4, rot: [0, 0, -0.15] });
        b.ico(0.02, 1, [0.015, 0.04, 0.0], PAL.skinB, { scale: [1.2, 0.8, 1], amt: 0.3 });
        b.cyl(0.018, 0.022, 0.12, 6, [0.05, 0.1, 0.0], '#5a4030', { amt: 0.4, rot: [0, 0, -0.5] });
        const m = b.mesh(); piv.add(m); }
      K.spot(S, { pos: [KX + 3, 1.3, -0.6], target: [KX, 0.8, 0], color: '#ffb870', power: 60, angle: 0.35, penumbra: 0.7, soft: 0.25, mapSize: 2048, far: 10 });
      const kFill = new THREE.PointLight('#ffd8b0', 0.6, 0, 2); kFill.position.set(KX - 0.8, 1.8, 1.2); scene.add(kFill);

      // ------------------------------------------------ câmera
      const P = {}; for (const z of ['F', 'Q', 'C', 'K', 'G']) { P[z] = K.mpath(CAM[z]); P[z + 'A'] = K.mpath(CAM[z + 'A']); }
      const _fog = new THREE.Color(), _d = new THREE.Vector3();
      const S2 = { fogHex: '#f0c8a0', dip: 0 };
      return {
        update(t) {
          const z = zoneOf(t);
          const p = P[z](t), a = P[z + 'A'](t);
          K.look(camera, p, a, FOV[z]); K.focus(camera, a, APER[z]);
          sky.position.copy(camera.position);
          // luz
          const l = lightAt(t), dip = dipAt(t);
          let pow = l.pow;
          if (t > 21.9 && t < 26.9) pow *= 1 - 0.35 * K.smooth(21.9, 22.6, t) * (1 - K.smooth(24.5, 26.5, t));
          if (t > 76) pow *= 1 + 0.25 * Math.sin((t - 76) * 0.7);
          const c0 = CENTER[z];
          _d.set(0.85, l.elev, -0.15).normalize();
          sun.target.position.set(c0[0], c0[1], c0[2]); sun.position.set(c0[0] + _d.x * 60, c0[1] + _d.y * 60, c0[2] + _d.z * 60);
          sun.color.copy(l.sun); sun.intensity = pow;
          skyL.target.position.set(c0[0], c0[1], c0[2]); skyL.intensity = 0.8 * (0.5 + 0.5 * pow / 4.2);
          scene.environmentIntensity = 0.6 * (0.45 + 0.55 * pow / 4.2);
          const u = sky.material.uniforms; u.top.value.copy(l.top); u.mid.value.copy(l.mid); u.low.value.copy(l.low); u.gd.value.copy(_d); u.gc.value.copy(l.sun); u.gk.value = 0.5;
          _fog.copy(l.fog); scene.fog.color.copy(_fog);
          const fr = FOGR[z]; scene.fog.near = fr[0] * (1 - 0.9 * dip); scene.fog.far = fr[1] * (1 - 0.8 * dip);
          S2.fogHex = '#' + _fog.getHexString(); S2.dip = dip;
          // F
          updTiles(t);
          for (const md of modern) { const k = K.clamp((t - md.t0) / 1.4), e = k * k * (3 - 2 * k); md.m.scale.y = Math.max(0.001, 1 - e); md.m.visible = k < 1; const dk = K.clamp((t - md.t0) / 2.4); md.dm.opacity = 0.55 * Math.sin(Math.PI * dk); md.dust.visible = dk > 0 && dk < 1; md.dust.scale.setScalar(0.4 + dk * 1.6); md.dust.position.y = dk * 2; }
          { const k = K.clamp((t - 2.6) / 2.0), e = 1 - Math.pow(1 - k, 3); oldCity.position.y = -14 * (1 - e); }
          fCarr.forEach((g, i) => { const s = K.clamp(K.spring(t - 3.6 - i * 0.25, 2.2, 0.6)); g.visible = t > 3.6 && t < J[3]; g.scale.set(1, Math.max(0.001, s), 1); g.position.set(-6 + (t - 6.6) * 1.1 - i * 4.5, Math.abs(Math.sin((t + i) * 5.2)) * 0.03, -4 + (i % 2 ? 0.3 : -0.3)); });
          // G
          gravesG.visible = t > J[3] - 0.2;
          for (const g of graves) g.m.scale.setScalar(Math.max(0.001, K.spring(t - g.t0, 2.4, 0.5)));
          pitM.scale.setScalar(Math.max(0.001, K.spring(t - 46.88, 2.0, 0.55)));
          pileM.scale.setScalar(Math.max(0.001, K.spring(t - 46.95, 2.0, 0.55)));
          dustI.visible = t > 60.3 && t < 69;
          if (dustI.visible) {
            const env = K.smooth(60.3, 61.5, t) * (1 - K.smooth(66.5, 68.8, t));
            for (let i = 0; i < dustN; i++) {
              const d = dustP[i], ph = ((t - 60.3) * 0.25 + d[2]) % 1;
              _p.set(d[0] + ph * 3.5, ph * 2.2, d[1] + Math.sin(ph * 6 + i) * 0.3); _q.identity(); _s.setScalar(d[3] * env * Math.sin(Math.PI * ph));
              dustI.setMatrixAt(i, M4.compose(_p, _q, _s));
            }
            dustI.instanceMatrix.needsUpdate = true;
          }
          // Q
          for (const b of barrels) { const s = Math.max(0.001, K.spring(t - b.t0, 2.6, 0.5)); b.m.scale.set(1, s, 1); b.m.visible = t > b.t0; }
          soldiers.forEach((s, i) => {
            const k = K.clamp((t - 17.0 - i * 0.15) / 2.2), turn = K.smooth(19.2, 19.7, t);
            let x = K.lerp(s.x0, s.xe, k);
            if (i === 1 && t > 19.7) x = s.xe + Math.sin((t - 19.7) * 0.5) * 1.3;
            s.f.g.position.set(x, (k > 0 && k < 1 ? Math.abs(Math.sin(t * 7 + i)) * 0.04 : 0), -7);
            let ry = K.lerp(-Math.PI / 2, 0, turn);
            if (i === 1 && t > 19.7) ry = Math.cos((t - 19.7) * 0.5) > 0 ? K.lerp(0, -Math.PI / 2, K.smooth(0.6, 1, Math.abs(Math.cos((t - 19.7) * 0.5)))) : K.lerp(0, Math.PI / 2, K.smooth(0.6, 1, Math.abs(Math.cos((t - 19.7) * 0.5))));
            s.f.g.rotation.y = ry; s.f.g.visible = t > 15;
          });
          // C
          for (const gr of cGroups) { gr.g.position.x = gr.x0 + Math.max(0, t - 27.3) * 0.9; gr.g.position.y = Math.abs(Math.sin((t + gr.ph) * 5.2)) * 0.03; }
          // K
          if (z === 'K') {
            const prog = K.clamp((t - 35.0) / 5.6), key = Math.floor(prog * 400);
            if (key !== pageKey.v) { pageKey.v = key; pageTex.redraw((c, w, h) => drawPage(c, w, h, key / 400)); }
            const lift = prog <= 0 ? 0.03 : (prog >= 1 ? 0.03 : 0.002 + Math.max(0, Math.sin(t * 9)) * 0.004);
            quill.position.set(KX - PGW / 2 + penPos[0] / PW * PGW, PY + lift, -PGH / 2 + penPos[1] / PH * PGH);
          }
        },
        overlay(ctx, t, W, H) {
          // mergulho na névoa entre os lugares
          if (S2.dip > 0.002) { ctx.globalAlpha = 0.96 * S2.dip; ctx.fillStyle = S2.fogHex; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }
          // nome de quem fala, pequeno, embaixo à esquerda
          for (const [t0, t1, txt] of TAGS) {
            if (t < t0 || t > t1) continue;
            const a = K.smooth(t0, t0 + 0.4, t) * (1 - K.smooth(t1 - 0.4, t1, t)); const fs = Math.round(H * 0.042);
            ctx.globalAlpha = a; ctx.font = `400 ${fs}px "Anton"`; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
            ctx.shadowColor = 'rgba(0,0,0,0.7)'; ctx.shadowBlur = fs * 0.4;
            ctx.fillStyle = '#e9b06a'; ctx.fillRect(W * 0.06, H * 0.86 - fs * 0.95, fs * 0.16, fs * 1.1);
            ctx.fillStyle = '#fff4dc'; ctx.fillText(txt, W * 0.06 + fs * 0.45, H * 0.86);
            ctx.shadowBlur = 0; ctx.globalAlpha = 1;
          }
          // a frase de Jeane Dias, grande e fixa
          const shown = QUOTE.filter(([t0]) => t >= t0);
          if (shown.length) {
            const fs = Math.round(H * 0.075), gap = fs * 1.2, y0 = H * 0.5 - gap;
            ctx.font = `400 ${fs}px "Anton"`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
            shown.forEach(([t0, txt], i) => {
              const k = K.clamp((t - t0) / 0.5), e = 1 - (1 - k) * (1 - k);
              ctx.globalAlpha = e; ctx.shadowColor = 'rgba(0,0,0,0.8)'; ctx.shadowBlur = fs * 0.4; ctx.shadowOffsetY = fs * 0.05;
              ctx.fillStyle = i === 2 ? '#fff4dc' : '#ece2d0'; ctx.fillText(txt, W / 2, y0 + i * gap + (1 - e) * fs * 0.3);
            });
            ctx.globalAlpha = 1; ctx.shadowBlur = 0; ctx.shadowOffsetY = 0;
          }
        },
      };
    },

    sound(k) {
      const EV = []; window.__events = EV;
      const ev = (t, kind, note, o = {}) => EV.push(Object.assign({ t: +t.toFixed(2), kind, reason: `scene:B02@${t.toFixed(2)}`, note }, o));
      window.__leito = 'wind and distant birds over an open dirt field';
      window.__leitoEnv = [[0, 0.2, 0], [2.5, 0.9, 0], [10, 0.9, 0], [12, 0.7, 0], [23, 0.7, 0], [24, 1, 0], [27, 0.8, 0], [33, 0.4, 1], [40.6, 0.4, 1], [41.5, 0.9, 0], [48.8, 0.9, 0], [49.5, 1, 0], [52.8, 1, 0], [54, 0.6, 0], [60.2, 0.6, 0], [61, 1, 0], [66.5, 1, 0], [68, 0.45, 0], [73.6, 0.45, 0], [78.4, 0.45, 0], [78.9, 0.9, 0], [DUR, 0.8, 0]];
      k.play('wind', 0, { dur: DUR, gain: 0.1 });
      // a cidade de hoje some
      k.noise(0.05, { dur: 3, color: 'brown', filter: 'lowpass', f: 420, a: 0.05, hold: 0.8, gain: 0.14, bus: 'amb' });
      ev(0.05, 'ambient', 'trânsito da cidade sumindo', { som: 'city traffic ambience fading out', som_dur: 3, som_inicio: true });
      // asfalto quebrando
      k.play('impact', 0.5, { gain: 0.45 }); [0.8, 1.05, 1.3, 1.7, 2.1, 2.5].forEach((t, i) => k.play('tock', t, { f: 380 + i * 40, gain: 0.35, pan: (i % 2 ? 0.3 : -0.3) }));
      ev(0.5, 'impact', 'asfalto rachando e esfarelando', { som: 'asphalt cracking and crumbling into small pieces', som_dur: 3 });
      k.play('thud', 1.5, { gain: 0.55, f: 70 }); k.noise(1.5, { dur: 1.8, color: 'brown', filter: 'lowpass', f: 220, a: 0.05, gain: 0.25 });
      ev(1.5, 'rumble', 'paredes caindo ao longe', { som: 'distant rumble of collapsing concrete walls', som_dur: 2.2 });
      // pés descalços na terra
      for (let t = 7.2; t < 10.3; t += 0.55) k.play('slap', t, { gain: t < 7.3 ? 0.9 : 0.4, pan: 0.1 });
      ev(7.2, 'slap', 'pés descalços na terra seca', { som: 'bare footsteps walking on dry dirt', som_dur: 3 });
      // passagens (névoa)
      for (const t of [10.55, 26.6, 32.8, 40.7]) { k.play('whoosh', t, { dur: 0.45, gain: 0.6 }); ev(t, 'whoosh', 'passagem pela névoa', { som: 'sint' }); }
      // barris (pólvora)
      [16.96, 17.1, 17.25, 17.4].forEach((t, i) => { k.play('thud', t, { gain: 0.45 - i * 0.05, f: 150 }); k.play('tock', t, { f: 260, gain: 0.3 }); });
      ev(16.96, 'thud', 'barris de madeira postos no chão, madeira rangendo', { som: 'wooden barrels set down on dirt, wood creaking', som_dur: 1.6 });
      // botas dos soldados
      for (let t = 17.4; t < 19.4; t += 0.42) k.play('stamp', t, { gain: t < 17.5 ? 0.95 : 0.45, pan: 0.2 });
      ev(17.4, 'stamp', 'botas marchando na terra', { som: 'soldiers boots marching on dirt', som_dur: 2.2 });
      // "execuções": toque grave
      k.play('thud', 21.88, { gain: 0.8, f: 70 });
      ev(21.88, 'thud', 'toque grave em "execuções"', { som: 'a single deep low drum hit' });
      // a fila
      for (let t = 27.3; t < 32.6; t += 0.6) k.play('slap', t, { gain: t < 27.4 ? 0.9 : 0.32, pan: -0.1 });
      ev(27.30, 'slap', 'passos da fila na estrada de terra', { som: 'a slow procession of bare footsteps on a dirt road', som_dur: 5.5 });
      // o livro e a pena
      k.play('paper', 33.6, { gain: 0.6, dur: 0.5 });
      ev(33.6, 'paper', 'página pesada virando', { som: 'turning a heavy old book page' });
      k.play('erase', 35.66, { dur: 4.5, gain: 0.3 });
      ev(35.66, 'paper', 'pena riscando o papel', { som: 'a quill pen scratching on paper', som_dur: 4.5 });
      // covas
      k.play('stamp', 43.28, { gain: 0.35, pan: -0.3 });
      ev(43.28, 'impact', 'pá na terra, longe', { som: 'a shovel digging into dirt in the distance' });
      k.play('thud', 45.04, { gain: 0.9, f: 90 }); k.noise(45.04, { dur: 0.6, color: 'brown', filter: 'lowpass', f: 600, a: 0.02, gain: 0.18 });
      ev(45.04, 'thud', 'terra fofa caindo', { som: 'soft dirt being dropped on the ground' });
      k.play('press', 46.88, { gain: 1.0 }); k.play('thud', 46.88, { gain: 0.9, f: 80 });
      ev(46.88, 'thud', 'monte de terra despejado', { som: 'a heavy pile of dirt being dumped' });
      // rajada com poeira ("doenças")
            // começo de cada respiro: um acontecimento de som (F12)
      for (const [t, n, d] of [[23.3, 'rajada de vento no largo vazio', 'a gust of wind across an empty square'], [49.0, 'rajada de vento sobre as covas', 'a gust of wind over an open field'], [78.65, 'vento baixo sob a frase', 'a low soft wind gust']]) {
        k.play('whoosh', t, { dur: 0.9, gain: 0.4 }); k.noise(t, { dur: 2.5, color: 'pink', filter: 'bandpass', f: 600, a: 0.5, hold: 1, gain: 0.1, bus: 'amb' });
        ev(t, 'whoosh', n, { som: d, som_dur: 2.5 });
      }
      k.play('whoosh', 60.52, { dur: 0.45, gain: 0.45 }); k.noise(60.52, { dur: 4, color: 'pink', filter: 'bandpass', f: 700, a: 0.6, hold: 2, gain: 0.12, bus: 'amb' });
      ev(60.52, 'ambient', 'rajada de vento seco com poeira', { som: 'a gust of dry wind blowing dust over the ground', som_dur: 4 });
    },
  };
})());
