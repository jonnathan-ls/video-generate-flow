// B02 v7 — Ato 1a (52,688–112,455 s -> 59,767 s local, C07–C09).
// 4 lugares no mesmo mundo 3D ligados por mergulho suave na névoa:
//   F (x = 0,   0.00–7.80 s):  asfalto e prédios se desmontam -> terreno aberto + moldura simétrica com salvador-colonial-rugendas.jpg + marca 300 m
//   Q (x = 300, 7.80–17.11 s): Largo da Pólvora com Casa da Pólvora, barris de madeira, guardas e estrutura vazia de execuções + [respiro 2]
//   C (x = 600, 17.11–25.70 s): ciclo de sol (150 anos), fila com redes e tábuas diante da moldura simétrica com cena-10-rugendas-enterro-de-um-negro.jpg (margem recortada)
//   K (x = 900, 25.70–31.85 s): mesa da Câmara / Santa Casa com livro antigo aberto e pena riscando nomes curtos
//   G (x = 0,   31.85–59.77 s): retorno ao campo sob céu cinzento -> covas rasas coletivas + [respiro 2] -> câmera rasante com névoa (João José Reis) -> citação Jeane Dias ("depósito de corpos") + [respiro 2]
window.PRELOAD = [
  new Promise((res) => { const s = document.createElement('script'); s.src = './qkit.js'; s.onload = res; s.onerror = res; document.head.appendChild(s); }),
  new Promise((res) => { const im = new Image(); im.onload = () => { window.__rugVista = im; res(); }; im.onerror = () => res(); im.src = './salvador-colonial-rugendas.jpg'; }),
  new Promise((res) => { const im = new Image(); im.onload = () => { window.__rugEnterro = im; res(); }; im.onerror = () => res(); im.src = './cena-10-rugendas-enterro-de-um-negro.jpg'; }),
];

window.STYLE = window.registerStyle((() => {
  const DUR = 59.767;
  const QX = 300, CX = 600, KX = 900;
  const J = [7.80, 17.11, 25.70, 31.85];
  const zoneOf = (t) => (t < J[0] ? 'F' : t < J[1] ? 'Q' : t < J[2] ? 'C' : t < J[3] ? 'K' : 'G');

  // ---------------- câmera por lugar (sempre em movimento, sem quadros congelados)
  const CAM = {
    F: [[0.0, [-9.5, 1.35, 12.2]], [2.8, [-4.5, 1.85, 9.8]], [5.4, [4.2, 2.35, 4.2]], [7.2, [7.6, 2.45, 0.2]], [7.80, [8.6, 3.6, -0.5]]],
    FA: [[0.0, [-3.0, 0.6, -12.0]], [2.8, [0.5, 1.2, -10.0]], [5.4, [8.6, 2.25, -5.8]], [7.2, [8.8, 2.25, -5.8]], [7.80, [9.0, 2.8, -6.5]]],
    Q: [[7.80, [QX - 13.5, 9.5, 19.0]], [9.6, [QX - 9.2, 3.4, 11.5]], [12.0, [QX - 4.2, 2.1, 6.2]], [14.4, [QX + 3.8, 2.3, 9.5]], [17.11, [QX + 6.5, 4.8, 15.5]]],
    QA: [[7.80, [QX - 4.5, 1.2, -7.0]], [9.6, [QX - 4.5, 1.1, -6.5]], [12.0, [QX - 3.5, 1.0, -5.5]], [14.4, [QX + 9.2, 2.0, -8.5]], [17.11, [QX + 5.0, 1.5, -7.5]]],
    C: [[17.11, [CX - 10.5, 6.8, 15.2]], [19.4, [CX - 6.5, 2.5, 11.0]], [22.6, [CX + 5.8, 2.35, 6.6]], [24.6, [CX + 9.4, 2.35, -0.2]], [25.70, [CX + 9.6, 2.35, -1.0]]],
    CA: [[17.11, [CX - 4.0, 1.2, -4.0]], [19.4, [CX - 3.0, 1.25, -3.5]], [22.6, [CX + 7.5, 2.1, -5.4]], [24.6, [CX + 9.6, 2.35, -5.8]], [25.70, [CX + 9.6, 2.35, -5.8]]],
    K: [[25.70, [KX + 0.85, 1.75, 1.25]], [27.8, [KX + 0.36, 1.30, 0.52]], [30.8, [KX + 0.28, 1.20, 0.24]], [31.85, [KX + 0.30, 1.26, 0.28]]],
    KA: [[25.70, [KX, 0.80, 0.0]], [27.8, [KX + 0.08, 0.80, 0.0]], [30.8, [KX + 0.06, 0.80, 0.08]], [31.85, [KX + 0.05, 0.80, 0.10]]],
    G: [
      [31.85, [1.5, 16.5, 7.0]],
      [35.0, [0.5, 11.2, 3.8]],
      [37.16, [1.8, 8.8, 2.6]],
      [39.16, [3.2, 5.4, 3.2]],
      [41.5, [4.6, 1.15, 2.6]],
      [45.5, [3.8, 1.05, -0.8]],
      [50.5, [2.6, 1.0, -4.4]],
      [53.5, [1.8, 2.1, -6.2]],
      [57.77, [1.4, 2.8, -7.8]],
      [DUR, [1.2, 3.0, -8.6]],
    ],
    GA: [
      [31.85, [1.0, 0.0, -4.5]],
      [35.0, [1.5, 0.0, -5.0]],
      [37.16, [2.0, 0.0, -5.2]],
      [39.16, [2.5, 0.2, -6.0]],
      [45.5, [2.0, 0.4, -8.5]],
      [50.5, [1.5, 0.2, -11.0]],
      [53.5, [1.4, 0.0, -11.5]],
      [DUR, [1.2, 0.0, -12.5]],
    ],
  };
  const FOV = { F: 42, Q: 40, C: 36, K: 38, G: 40 };
  const APER = { F: 0.012, Q: 0.014, C: 0.016, K: 0.004, G: 0.012 };
  const CENTER = { F: [0, 0, -4], Q: [QX, 0, -6], C: [CX + 4, 0, -2], K: [KX, 0.8, 0], G: [1, 0, -5] };
  const FOGR = { F: [32, 165], Q: [30, 150], C: [26, 130], K: [8, 52], G: [22, 135] };

  // ---------------- luz: tarde colonial -> céu cinzento sobre covas -> crepúsculo escuro na citação
  const LK = [
    [0.0, { top: '#7aa6ce', mid: '#f2d0ae', low: '#f8dbb8', fog: '#f0caa2', sun: '#ffd09c', pow: 4.1, elev: 0.22 }],
    [31.6, { top: '#7aa6ce', mid: '#f2d0ae', low: '#f8dbb8', fog: '#f0caa2', sun: '#ffd09c', pow: 4.1, elev: 0.22 }],
    [32.0, { top: '#6d7888', mid: '#a7adb6', low: '#c2c4c6', fog: '#a5aab2', sun: '#d8d5cc', pow: 1.9, elev: 0.28 }],
    [45.0, { top: '#596378', mid: '#8e9098', low: '#ada8a4', fog: '#8c8c94', sun: '#d4b89c', pow: 1.7, elev: 0.16 }],
    [51.5, { top: '#252b44', mid: '#594b5e', low: '#7a5a58', fog: '#4c3e48', sun: '#d98a58', pow: 0.9, elev: 0.08 }],
    [54.2, { top: '#111420', mid: '#221e28', low: '#2a2224', fog: '#1c181d', sun: '#8a5a3a', pow: 0.35, elev: 0.05 }],
    [DUR, { top: '#111420', mid: '#221e28', low: '#2a2224', fog: '#1c181d', sun: '#8a5a3a', pow: 0.35, elev: 0.05 }],
  ];

  const QUOTE = [
    [53.83, '“CHAMAMOS DE CEMITÉRIO,'],
    [55.25, 'MAS, NA VERDADE,'],
    [56.09, 'ERA UM DEPÓSITO DE CORPOS.”'],
  ];
  const TAGS = [
    [39.5, 44.3, 'JOÃO JOSÉ REIS · HISTORIADOR'],
    [51.5, 53.75, 'JEANE DIAS · ARQUEÓLOGA'],
  ];

  return {
    id: 'cemiterio-B02', name: 'B02 Ato 1a v7', duration: DUR, fonts: ['400 150px "Anton"', '600 150px "Inter"'],
    render: { samples: 32, shutter: 0.35, tone: 'neutral', exposure: 1.08, bloom: 0.36, bloomThreshold: 1.05, vignette: 0.16, grain: 0.012, fov: 42, near: 0.03, far: 700, background: '#f0caa2', shadows: true },

    build(S) {
      const { THREE, scene, camera } = S;
      const LP = window.QK, { PAL, B, MAT } = LP;
      const C = (h) => new THREE.Color(h);
      const castAll = (o) => o.traverse((m) => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });

      // ---------------- luz e céu animados
      K.env(S, { top: '#8db0d2', horizon: '#ffd2a8', bottom: '#9a8468', intensity: 0.58, panels: [{ pos: [25, 8, -5], size: [10, 10], color: '#ffc890', power: 9, round: true }] });
      const sun = K.sun(S, { pos: [50, 14, -8], target: [0, 0, -4], color: '#ffd09c', power: 4.1, size: 36, soft: 1.6, mapSize: 4096, far: 140, normalBias: 0.03 });
      const skyL = K.skyLight(S, { color: '#a8bee8', power: 0.78, size: 30, center: [0, 0, -4], mapSize: 2048, spread: 0.9 });
      scene.fog = new THREE.Fog('#f0caa2', 32, 165);
      const sky = LP.sky(S, { top: '#7aa6ce', mid: '#f2d0ae', low: '#f8dbb8', glowDir: [0.85, 0.22, -0.15], glowC: '#ffd8a0', glow: 0.48 });
      const LKc = LK.map(([t, o]) => [t, { top: C(o.top), mid: C(o.mid), low: C(o.low), fog: C(o.fog), sun: C(o.sun), pow: o.pow, elev: o.elev }]);
      const L = { top: C('#fff'), mid: C('#fff'), low: C('#fff'), fog: C('#fff'), sun: C('#fff'), pow: 1, elev: 0.2 };
      const lightAt = (t) => {
        let i = 0; while (i < LKc.length - 2 && t > LKc[i + 1][0]) i++;
        const [t0, a] = LKc[i], [t1, b] = LKc[i + 1], u = K.smooth(t0, t1, t);
        for (const k of ['top', 'mid', 'low', 'fog', 'sun']) L[k].copy(a[k]).lerp(b[k], u);
        L.pow = K.lerp(a.pow, b.pow, u); L.elev = K.lerp(a.elev, b.elev, u);
        return L;
      };
      const dipAt = (t) => { let d = 0; for (const j of J) d = Math.max(d, 1 - K.smooth(0, 0.38, Math.abs(t - j))); return d; };

      // ---------------- peças comuns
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

      // Helper para molduras simétricas escuras de madeira (sem estourar brilho)
      const linenTex = K.canvasTex(256, 400, (c, w, h) => {
        c.fillStyle = '#5a4634'; c.fillRect(0, 0, w, h);
        for (let i = 0; i < 800; i++) { c.fillStyle = `rgba(30,20,12,${0.14 + K.hash(i, 1) * 0.18})`; c.fillRect(K.hash(i, 2) * w, K.hash(i, 3) * h, 1 + K.hash(i, 4) * 3, 1); }
      });
      function wallFrame(x, y, z, w, h, tex, seed) {
        const g = new THREE.Group(), b = B(seed), bd = 0.14, dp = 0.1;
        b.box(w, bd, dp, [0, h / 2 - bd / 2, 0], PAL.wood, { amt: 0.45 }); b.box(w, bd, dp, [0, -h / 2 + bd / 2, 0], PAL.wood, { amt: 0.45 });
        b.box(bd, h, dp, [-w / 2 + bd / 2, 0, 0], PAL.wood, { amt: 0.45 }); b.box(bd, h, dp, [w / 2 - bd / 2, 0, 0], PAL.wood, { amt: 0.45 });
        b.box(w, h, dp * 0.4, [0, 0, -dp * 0.35], PAL.woodLight, { amt: 0.35 });
        g.add(b.mesh());
        const pic = new THREE.Mesh(new THREE.PlaneGeometry(w - 2 * bd, h - 2 * bd), new THREE.MeshStandardMaterial({ map: tex, color: '#e2d6c2', roughness: 0.86 }));
        pic.position.z = 0.012; pic.receiveShadow = true; g.add(pic);
        g.position.set(x, y, z); castAll(g); scene.add(g); return g;
      }

      // ================================================= F / G: O TERRENO (x = 0)
      const hillY = (z) => Math.max(0, -40 - z) * 0.32;
      scene.add(LP.ground({
        x0: -90, x1: 90, z0: -40, z1: 34, n: 84, m: 38,
        h: (x, z) => (Math.abs(x) < 36 && z > -24 ? -0.05 + N.fbm(x * 0.15, z * 0.15) * 0.08 : 0.05 + N.fbm(x * 0.08, z * 0.08) * 0.5),
        col: (x, z) => (Math.abs(x) < 26 && z > -20 ? (K.hash(x, z) < 0.5 ? '#8f6b49' : '#805e3e') : (K.hash(x * 2, z) < 0.55 ? PAL.grass : PAL.meadow)), seed: 21,
      }));
      // asfalto em placas que desmancham em 0.25..2.8 s ("Antes do asfalto e dos prédios")
      const TILES = [];
      for (let x = -30; x <= 30; x += 2) for (let z = -20; z <= 14; z += 2) TILES.push([x, z]);
      const tiles = new THREE.InstancedMesh(new THREE.BoxGeometry(1.96, 0.14, 1.96), new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.92, flatShading: true }), TILES.length);
      const dashIdx = TILES.map((p, i) => (p[0] === 0 && ((p[1] / 2) & 1) === 0 ? i : -1)).filter((i) => i >= 0);
      const dashes = new THREE.InstancedMesh(new THREE.BoxGeometry(0.16, 0.02, 1.2), new THREE.MeshStandardMaterial({ color: PAL.stripe, roughness: 0.7 }), dashIdx.length);
      const tc = new THREE.Color(), maxD = Math.hypot(36, 28);
      const tileDelay = TILES.map(([x, z], i) => 0.18 + Math.hypot(x + 6, z - 8) / maxD * 1.9 + K.hash(i, 5) * 0.25);
      TILES.forEach((p, i) => { tc.set(K.hash(i, 3) < 0.5 ? '#3d4048' : '#454a54').multiplyScalar(0.92 + K.hash(i, 4) * 0.16); tiles.setColorAt(i, tc); });
      tiles.castShadow = true; tiles.receiveShadow = true; tiles.frustumCulled = false; scene.add(tiles);
      dashes.frustumCulled = false; scene.add(dashes);
      const M4 = new THREE.Matrix4(), Z4 = new THREE.Matrix4().makeScale(0, 0, 0), _p = new THREE.Vector3(), _q = new THREE.Quaternion(), _s = new THREE.Vector3(), _e = new THREE.Euler(), DM = new THREE.Matrix4().makeTranslation(0, 0.08, 0);
      const tileKey = { v: -1 };
      const updTiles = (t) => {
        const key = Math.round(t * 120); if (key === tileKey.v) return; tileKey.v = key;
        tiles.visible = dashes.visible = t < 3.4;
        if (t >= 3.4) return;
        let di = 0;
        for (let i = 0; i < TILES.length; i++) {
          const k = K.clamp((t - tileDelay[i]) / 0.52), e = k * k;
          let m = null;
          if (k < 1) {
            _p.set(TILES[i][0], -0.25 * e, TILES[i][1]);
            _e.set((K.hash(i, 6) - 0.5) * 0.9 * e, 0, (K.hash(i, 7) - 0.5) * 0.9 * e); _q.setFromEuler(_e);
            const sc = 1 - e; _s.set(sc, Math.max(0.001, sc), sc); m = M4.compose(_p, _q, _s);
          }
          tiles.setMatrixAt(i, m || Z4);
          if (dashIdx[di] === i) { dashes.setMatrixAt(di, m ? M4.clone().multiply(DM) : Z4); di++; }
        }
        tiles.instanceMatrix.needsUpdate = true; dashes.instanceMatrix.needsUpdate = true;
      };
      // prédios modernos que afundam em nuvens de poeira (0.6..2.4 s)
      const modern = [];
      for (let i = 0; i < 6; i++) {
        const w = 6 + K.hash(i, 1) * 3.5, h = 10 + K.hash(i, 2) * 11, d = 5, x = -26 + i * 10, z = -23 - K.hash(i, 4) * 5;
        const b = B(300 + i), cc = ['#8d939c', '#a0a4ab', '#7c828c'][i % 3];
        b.box(w, h, d, [0, h / 2, 0], cc, { amt: 0.4 });
        for (let f = 1; f < h / 3; f++) b.box(w * 0.86, 0.7, 0.06, [0, f * 3, d / 2 + 0.02], '#4a5260', { amt: 0.2 });
        const m = b.mesh(); m.position.set(x, 0, z); scene.add(m);
        const dust = new THREE.Group(), dm = new THREE.MeshStandardMaterial({ color: '#cbb89a', transparent: true, opacity: 0, roughness: 1, flatShading: true, depthWrite: false });
        for (let k = 0; k < 5; k++) { const p = new THREE.Mesh(new THREE.IcosahedronGeometry(1.4 + K.hash(i, k) * 1.1, 0), dm); p.position.set((k - 2) * w / 4, 0.8, d / 2 + K.hash(k, i) * 1.2); dust.add(p); }
        dust.position.set(x, 0, z); scene.add(dust);
        modern.push({ m, dust, dm, t0: 0.65 + K.hash(i, 8) * 0.55 });
      }
      // cidade colonial no morro (sobe do chão em 1.8..3.4 s)
      const oldCity = new THREE.Group(); scene.add(oldCity);
      oldCity.add(LP.ground({ x0: -110, x1: 110, z0: -110, z1: -38, n: 55, m: 28, h: (x, z) => hillY(z) + N.fbm(x * 0.06, z * 0.06) * 0.8, col: (x, z) => (K.hash(x * 2, z) < 0.5 ? PAL.forest : PAL.meadow), seed: 22 }));
      { const b = B(330);
        for (let i = 0; i < 24; i++) { const x = -42 + i * 3.6 + K.hash(i, 1) * 1.4, z = -54 - K.hash(i, 2) * 14, w = 3 + K.hash(i, 3) * 2, h = 3 + K.hash(i, 4) * 3; house(b, x, hillY(z) - 0.3, z, w, h, 3.5, i); }
        church(b, 8, hillY(-64) - 0.3, -64, 1.0); church(b, -22, hillY(-60) - 0.3, -60, 0.8);
        oldCity.add(b.mesh());
        for (let i = 0; i < 8; i++) { const x = -38 + i * 10 + K.hash(i, 5) * 4, z = -49 - K.hash(i, 6) * 10; oldCity.add(palm(x, hillY(z), z, 6 + K.hash(i, 7) * 3, 40 + i)); }
      }
      // Muro colonial à direita de F com molduras simétricas exibindo salvador-colonial-rugendas.jpg (C07: 4.5–7.7 s; some em G!)
      const fWallG = new THREE.Group(); scene.add(fWallG);
      {
        const wb = B(345);
        wb.box(10.5, 4.4, 0.55, [8.8, 2.2, -6.2], PAL.whitewash, { amt: 0.4, seg: 3 });
        wb.box(10.9, 0.24, 0.72, [8.8, 4.5, -6.2], '#e2d6bf', { amt: 0.3 });
        fWallG.add(wb.mesh());
        const vistaTex = K.canvasTex(1600, 1140, (c, w, h) => {
          c.fillStyle = '#dfd0b4'; c.fillRect(0, 0, w, h);
          const im = window.__rugVista;
          if (im && im.width) {
            c.filter = 'contrast(1.10) brightness(1.04) sepia(0.08)';
            c.drawImage(im, 0, 0, im.width, im.height, 0, 0, w, h);
            c.filter = 'none';
          }
          const gr = c.createRadialGradient(w / 2, h / 2, h * 0.36, w / 2, h / 2, w * 0.68);
          gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(1, 'rgba(65,38,18,0.22)');
          c.fillStyle = gr; c.fillRect(0, 0, w, h);
        });
        const fC = wallFrame(8.8, 2.25, -5.85, 3.6, 2.55, vistaTex, 346);
        const fL = wallFrame(6.05, 2.25, -5.85, 1.55, 2.55, linenTex, 347);
        const fR = wallFrame(11.55, 2.25, -5.85, 1.55, 2.55, linenTex, 348);
        fWallG.add(fC, fL, fR);
      }

      // Covas rasas e coletiva + névoa baixa em G (31.85–59.77 s)
      const gravesG = new THREE.Group(); gravesG.visible = false; scene.add(gravesG);
      const graves = [];
      for (let i = 0; i < 16; i++) {
        const gx = -5.2 + (i % 4) * 3.2 + K.hash(i, 1) * 0.7, gz = -13.2 + Math.floor(i / 4) * 2.4 + K.hash(i, 2) * 0.5;
        const b = B(400 + i);
        b.box(1.9, 0.05, 0.85, [0, 0.02, 0], [PAL.soilDark, '#3e281c'], { amt: 0.4, rot: [0, (K.hash(i, 3) - 0.5) * 0.25, 0] });
        b.ico(0.5, 1, [0, 0.03, 0.75], [PAL.soil, '#7a5638'], { scale: [1.7, 0.32, 0.55], jit: 0.05, amt: 0.6 });
        const m = b.mesh(); m.position.set(gx, 0, gz); m.scale.setScalar(0.001); gravesG.add(m); graves.push({ m, t0: 32.8 + i * 0.14 });
      }
      const pit = B(420); pit.box(5.2, 0.05, 3.2, [0, 0.02, 0], ['#3a2419', '#2e1c13'], { amt: 0.3 }); pit.box(4.5, 0.05, 2.6, [0, 0.03, 0], '#22150e', { amt: 0.2 });
      for (let k = 0; k < 10; k++) pit.ico(0.12 + K.hash(k, 1) * 0.12, 0, [(K.hash(k, 2) - 0.5) * 4, 0.05, (K.hash(k, 3) - 0.5) * 2.4], PAL.soil, { amt: 0.6 });
      const pitM = pit.mesh(); pitM.position.set(3.0, 0, -3.0); pitM.scale.setScalar(0.001); gravesG.add(pitM);
      const pile = B(421); pile.ico(1.4, 1, [0, 0, 0], [PAL.soil, '#7a5638', PAL.soilDark], { scale: [1.3, 0.6, 1.0], jit: 0.12, amt: 0.7 });
      const pileM = pile.mesh(); pileM.position.set(-0.4, 0, -2.5); pileM.scale.setScalar(0.001); gravesG.add(pileM);
      { const b = B(430), r = K.rng(43); for (let k = 0; k < 130; k++) { const x = -7 + r() * 16, z = -16 + r() * 18; b.ico(0.08 + r() * 0.2, 0, [x, 0.02, z], [PAL.soil, PAL.soilDark, '#8a6a4a'], { amt: 0.7, scale: [1, 0.5, 1] }); } gravesG.add(b.mesh()); }
      // névoa baixa avançando para as casas coloniais (C09: 39.5–52.5 s)
      const mistN = 240, mistI = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 0), new THREE.MeshStandardMaterial({ color: '#c4bfb6', transparent: true, opacity: 0.28, roughness: 1, flatShading: true, depthWrite: false }), mistN);
      mistI.frustumCulled = false; mistI.visible = false; scene.add(mistI);
      const dr = K.rng(77), mistP = []; for (let i = 0; i < mistN; i++) mistP.push([-10 + dr() * 22, -2 + dr() * 14, dr(), 0.28 + dr() * 0.55]);

      // ================================================= Q: O LARGO DA PÓLVORA (x = 300)
      scene.add(LP.ground({
        x0: QX - 80, x1: QX + 80, z0: -70, z1: 40, n: 75, m: 50,
        h: (x, z) => (z < -22 ? 0.3 + Math.max(0, -z - 24) * 0.12 : 0) + N.fbm(x * 0.1, z * 0.1) * 0.12,
        col: (x, z) => (z < -22 || Math.abs(x - QX) > 26 ? (K.hash(x * 2, z) < 0.5 ? PAL.grass : PAL.meadow) : (K.hash(x, z) < 0.5 ? '#c9a27a' : '#bf9670')), seed: 31,
      }));
      { const b = B(500);
        // Casa da Pólvora
        b.box(7, 4, 5, [QX - 5, 2, -11], PAL.whitewash, { amt: 0.4 });
        b.cone(5.2, 1.6, 4, [QX - 5, 4.8, -11], PAL.roof, { rot: [0, Math.PI / 4, 0], scale: [1, 1, 0.72] });
        b.box(1.3, 2.2, 0.1, [QX - 5, 1.1, -8.45], '#2a1c14', { amt: 0.3 });
        b.box(7.4, 0.3, 5.4, [QX - 5, 0.15, -11], '#d8ccb4', { amt: 0.3 });
        // estrutura vazia de madeira ao fundo à direita ("servia para execuções públicas")
        const gx = QX + 10.5, gz = -9.5;
        b.box(3.4, 0.45, 2.6, [gx, 0.225, gz], '#6f4b34', { amt: 0.45 });
        b.box(0.24, 3.8, 0.24, [gx - 1.1, 2.35, gz], '#4d3222', { amt: 0.4 });
        b.box(0.24, 3.8, 0.24, [gx + 1.1, 2.35, gz], '#4d3222', { amt: 0.4 });
        b.box(2.7, 0.24, 0.24, [gx, 4.2, gz], '#4d3222', { amt: 0.4 });
        // casas coloniais + igreja ao fundo
        for (let i = 0; i < 12; i++) { const x = QX - 40 + i * 7 + K.hash(i, 1) * 2, z = -28 - K.hash(i, 2) * 6, w = 4 + K.hash(i, 3) * 2, h = 3.5 + K.hash(i, 4) * 3; house(b, x, 0.3 + Math.max(0, -z - 24) * 0.12 - 0.3, z, w, h, 4, 60 + i); }
        church(b, QX + 15, 0.3 + 10 * 0.12 - 0.3, -34, 1.0);
        scene.add(b.mesh());
        for (let i = 0; i < 6; i++) scene.add(palm(QX - 26 + i * 9 + K.hash(i, 3) * 3, 0, -18 - K.hash(i, 4) * 6, 6.5 + K.hash(i, 5) * 2, 60 + i));
      }
      // Barris de madeira da Coroa portuguesa
      const barrels = [];
      { const offs = [[-0.75, -0.35], [0, -0.4], [0.75, -0.35], [-0.38, 0.35], [0.38, 0.35]];
        let n = 0;
        for (const cx of [QX - 8, QX - 2]) for (const [ox, oz] of offs.concat([[0, -0.38]])) {
          const b = B(520 + n);
          b.cyl(0.31, 0.33, 0.9, 9, [0, 0.45, 0], [PAL.woodLight, '#7d5640'], { amt: 0.5 });
          b.cyl(0.335, 0.335, 0.05, 9, [0, 0.2, 0], PAL.iron, { amt: 0.2 }); b.cyl(0.335, 0.335, 0.05, 9, [0, 0.7, 0], PAL.iron, { amt: 0.2 });
          const m = b.mesh(), stacked = n % 6 === 5;
          m.position.set(cx + ox, stacked ? 0.9 : 0, oz); m.scale.setScalar(0.001); scene.add(m);
          barrels.push({ m, t0: 8.6 + n * 0.08 }); n++;
        }
      }
      // 3 soldados sob guarda (posicionados em Q e escondidos fora de Q)
      const soldiers = [0, 1, 2].map((i) => {
        const f = LP.figure({ seed: 600 + i, shirt: PAL.indigo, pants: PAL.cotton, skin: skins[i], hat: 'brim', hatC: '#2a2a30' });
        const mb = B(610 + i); mb.cyl(0.025, 0.03, 1.4, 5, [0.04, -0.25, 0.08], PAL.wood, { amt: 0.3 }); mb.cyl(0.012, 0.012, 0.4, 4, [0.04, 0.6, 0.08], PAL.iron, { amt: 0.2 });
        f.armR.add(mb.mesh()); f.armR.rotation.x = -0.15; castAll(f.g);
        f.g.position.set(QX - 7.5 + i * 2.5 + 3.8, 0, -7); f.g.visible = false; scene.add(f.g);
        return { f, xe: QX - 7.5 + i * 2.5, x0: QX - 7.5 + i * 2.5 + 3.8 };
      });

      // ================================================= C: A FILA E A MOLDURA DE RUGENDAS (x = 600)
      scene.add(LP.ground({
        x0: CX - 70, x1: CX + 70, z0: -60, z1: 20, n: 84, m: 48,
        h: (x, z) => (Math.abs(z) < 1.6 ? -0.02 : 0.05 + Math.max(0, -z - 12) * 0.08) + N.fbm(x * 0.08, z * 0.08) * 0.35,
        col: (x, z) => (Math.abs(z) < 1.8 ? (K.hash(x, z) < 0.5 ? '#c9a27a' : '#bf9670') : (z < -4 ? (K.hash(x * 2, z) < 0.5 ? PAL.grass : PAL.meadow) : (K.hash(x * 3, z) < 0.5 ? '#b89a6a' : PAL.grass))), seed: 41,
      }));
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
      }
      const cGroups = [];
      ['rede', 'tabua', 'rede', 'rede', 'tabua'].forEach((kind, gi) => { const g = carriers(kind, gi + 10); const x0 = CX - 15 + gi * 4.2, z = gi % 2 ? 0.25 : -0.25; g.position.set(x0, 0, z); scene.add(g); cGroups.push({ g, x0, ph: K.hash(gi, 2) * 6 }); });
      for (let i = 0; i < 3; i++) {
        const f = LP.figure({ seed: 200 + i, shirt: PAL.cotton, skirt: [PAL.cotton, '#e8dcc0', PAL.indigo][i % 3], skin: skins[i % 4], hat: 'wrap', hatC: i % 2 ? PAL.cotton : PAL.redCloth });
        const x0 = CX - 13.5 + i * 4.6; f.g.position.set(x0, 0, 1.25 + K.hash(i, 1) * 0.3); f.g.rotation.y = Math.PI / 2; f.armL.rotation.x = 0.2; f.armR.rotation.x = -0.2;
        castAll(f.g); scene.add(f.g); cGroups.push({ g: f.g, x0, ph: i });
      }
      // Moldura simétrica com a gravura pública de Rugendas (cena-10-rugendas-enterro-de-um-negro.jpg, MARGEM DE PAPEL RECORTADA!)
      const FRX = CX + 9.6, FRY = 2.35, FRZ = -5.85;
      const rugEnterroTex = K.canvasTex(1536, 1060, (c, w, h) => {
        c.fillStyle = '#6a5038'; c.fillRect(0, 0, w, h);
        const im = window.__rugEnterro;
        if (im && im.width) {
          // Recorte exato da litografia interna (elimina borda preta, margem de papel e legenda francesa inferior!)
          const sx = im.width * 0.212, sy = im.height * 0.160, sw = im.width * 0.584, sh = im.height * 0.620;
          c.filter = 'contrast(1.25) brightness(0.90) sepia(0.28)';
          c.drawImage(im, sx, sy, sw, sh, 0, 0, w, h);
          c.filter = 'none';
        }
        c.globalCompositeOperation = 'multiply'; c.fillStyle = 'rgba(218,176,120,0.42)'; c.fillRect(0, 0, w, h);
        const g = c.createRadialGradient(w / 2, h / 2, h * 0.32, w / 2, h / 2, w * 0.64); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(1, 'rgba(72,44,24,1)');
        c.fillStyle = g; c.fillRect(0, 0, w, h); c.globalCompositeOperation = 'source-over';
      });
      wallFrame(FRX, FRY, FRZ, 3.6, 2.5, rugEnterroTex, 731);
      wallFrame(FRX - 2.75, FRY, FRZ, 1.6, 2.5, linenTex, 732);
      wallFrame(FRX + 2.75, FRY, FRZ, 1.6, 2.5, linenTex, 733);
      K.spot(S, { pos: [FRX + 3.2, 5.2, 2.8], target: [FRX, FRY, FRZ], color: '#ffd098', power: 85, angle: 0.44, penumbra: 0.8, soft: 0.45, mapSize: 1024, far: 25 });

      // ================================================= K: LIVRO DA CÂMARA / SANTA CASA E PENA (x = 900)
      scene.add(LP.ground({ x0: KX - 20, x1: KX + 20, z0: -12, z1: 12, n: 36, m: 24, h: () => 0, col: (x, z) => ((Math.floor(x * 1.6) + Math.floor(z * 1.6)) & 1 ? '#a85a38' : '#b86a44'), seed: 51 }));
      { const b = B(800);
        b.box(14, 4.2, 0.4, [KX, 2.1, -2.7], PAL.whitewash, { amt: 0.35, seg: 3 });
        for (let i = -3; i <= 3; i++) b.box(0.6, 4.2, 0.5, [KX + i * 2.2, 2.1, -2.35], '#ece2cc', { amt: 0.3 });
        b.box(14, 0.35, 0.6, [KX, 3.9, -2.35], '#e2d6bf', { amt: 0.3 });
        b.box(1.6, 0.05, 1.0, [KX, 0.735, 0], PAL.wood, { amt: 0.4 });
        for (const [lx, lz] of [[-0.72, -0.42], [0.72, -0.42], [-0.72, 0.42], [0.72, 0.42]]) b.box(0.07, 0.71, 0.07, [KX + lx, 0.355, lz], PAL.wood, { amt: 0.3 });
        b.box(0.8, 0.02, 0.54, [KX, 0.77, 0], '#4a2618', { amt: 0.4 });
        b.box(0.37, 0.022, 0.5, [KX - 0.187, 0.785, 0], '#d9c296', { amt: 0.2 }); b.box(0.37, 0.022, 0.5, [KX + 0.187, 0.785, 0], '#d9c296', { amt: 0.2 });
        b.cyl(0.035, 0.045, 0.06, 8, [KX + 0.48, 0.79, -0.15], '#1d2430', { amt: 0.2 });
        b.box(0.3, 0.01, 0.4, [KX - 0.6, 0.765, -0.2], '#cfb88c', { amt: 0.3, rot: [0, 0.2, 0] });
        scene.add(b.mesh());
      }
      const PW = 2048, PH = 1384, PGW = 0.74, PGH = 0.5, PY = 0.797;
      const mkWords = (x0, x1, seed) => {
        const lines = [], r = K.rng(seed);
        for (let ly = 170; ly < PH - 120; ly += 74) { const ws = []; let x = x0 + r() * 40; while (x < x1 - 60) { const len = 50 + r() * 145; if (x + len > x1) break; ws.push([x, x + len, r() * 10]); x += len + 26 + r() * 20; } lines.push([ly, ws]); }
        return lines;
      };
      const LEFT = mkWords(110, PW / 2 - 70, 5), RIGHT = mkWords(PW / 2 + 70, PW - 110, 6);
      const RTOT = RIGHT.reduce((s, [, ws]) => s + ws.reduce((a, w) => a + (w[1] - w[0]), 0), 0);
      const wy = (x, ly, s) => ly + Math.sin(x * 0.11 + s) * 13 + Math.sin(x * 0.37 + s * 2) * 9;
      const drawWord = (c, ly, x0, x1, s) => { c.beginPath(); for (let x = x0; x <= x1; x += 4) { const y = wy(x, ly, s); if (x === x0) c.moveTo(x, y); else c.lineTo(x, y); } c.stroke(); };
      const penPos = [PW * 0.75, 200];
      const drawPage = (c, w, h, prog) => {
        c.fillStyle = '#d4b882'; c.fillRect(0, 0, w, h);
        for (let i = 0; i < 1200; i++) { c.fillStyle = `rgba(115,75,35,${0.04 + K.hash(i, 9) * 0.06})`; c.fillRect(K.hash(i, 1) * w, K.hash(i, 2) * h, 2 + K.hash(i, 3) * 6, 2 + K.hash(i, 4) * 4); }
        const gg = c.createLinearGradient(w / 2 - 85, 0, w / 2 + 85, 0); gg.addColorStop(0, 'rgba(65,36,15,0)'); gg.addColorStop(0.5, 'rgba(65,36,15,0.58)'); gg.addColorStop(1, 'rgba(65,36,15,0)'); c.fillStyle = gg; c.fillRect(w / 2 - 85, 0, 170, h);
        c.strokeStyle = 'rgba(145,55,36,0.55)'; c.lineWidth = 5; c.beginPath(); c.moveTo(90, 140); c.lineTo(90, h - 80); c.moveTo(PW / 2 + 52, 140); c.lineTo(PW / 2 + 52, h - 80); c.stroke();
        c.strokeStyle = 'rgba(28,16,8,0.95)'; c.lineWidth = 6; c.lineCap = 'round'; c.lineJoin = 'round';
        c.lineWidth = 10; drawWord(c, 105, 300, 760, 1); c.lineWidth = 6;
        for (const [ly, ws] of LEFT) for (const [a, b, s] of ws) drawWord(c, ly, a, b, s);
        let left = prog * RTOT;
        for (const [ly, ws] of RIGHT) for (const [a, b, s] of ws) {
          if (left <= 0) return; const len = b - a, e = Math.min(len, left); drawWord(c, ly, a, a + e, s); left -= e;
          penPos[0] = a + e; penPos[1] = wy(a + e, ly, s);
        }
      };
      const pageTex = K.canvasTex(PW, PH, (c, w, h) => drawPage(c, w, h, 0));
      const page = new THREE.Mesh(new THREE.PlaneGeometry(PGW, PGH), new THREE.MeshStandardMaterial({ map: pageTex, roughness: 0.9 }));
      page.rotation.x = -Math.PI / 2; page.position.set(KX, PY, 0); page.receiveShadow = true; scene.add(page);
      const pageKey = { v: -1 };
      const quill = new THREE.Group(); scene.add(quill);
      { const piv = new THREE.Group(); piv.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(0.45, 0.8, 0.4).normalize()); quill.add(piv);
        const b = B(820);
        b.cyl(0.003, 0.0015, 0.24, 5, [0, 0.12, 0], '#e8dcc0', { amt: 0.2 });
        b.box(0.035, 0.14, 0.004, [0.012, 0.2, 0], ['#f2ead8', '#d8ccb0'], { amt: 0.4, rot: [0, 0, -0.15] });
        b.ico(0.02, 1, [0.015, 0.04, 0.0], PAL.skinB, { scale: [1.2, 0.8, 1], amt: 0.3 });
        b.cyl(0.018, 0.022, 0.12, 6, [0.05, 0.1, 0.0], '#5a4030', { amt: 0.4, rot: [0, 0, -0.5] });
        piv.add(b.mesh()); }
      K.spot(S, { pos: [KX + 2.6, 1.6, -0.5], target: [KX, 0.8, 0], color: '#ffc078', power: 24, angle: 0.42, penumbra: 0.75, soft: 0.22, mapSize: 2048, far: 10 });
      const kFill = new THREE.PointLight('#ffd8b0', 0.5, 6, 2); kFill.position.set(KX - 0.8, 1.8, 1.2); scene.add(kFill);

      // ---------------- câmera e loop
      const P = {}; for (const z of ['F', 'Q', 'C', 'K', 'G']) { P[z] = K.mpath(CAM[z]); P[z + 'A'] = K.mpath(CAM[z + 'A']); }
      const _fog = new THREE.Color(), _d = new THREE.Vector3();
      const S2 = { fogHex: '#f0caa2', dip: 0 };

      return {
        update(t) {
          const z = zoneOf(t);
          const p = P[z](t), a = P[z + 'A'](t);
          K.look(camera, p, a, FOV[z]); K.focus(camera, a, APER[z]);
          sky.position.copy(camera.position);

          // Luz e ciclo solar de 150 anos no início de C (17.11–19.4 s)
          const l = lightAt(t), dip = dipAt(t);
          let elev = l.elev, az = 0.85, pow = l.pow;
          if (z === 'C' && t < 19.6) {
            const cyc = (t - 17.11) * 2.5;
            elev = 0.18 + 0.25 * Math.sin(cyc);
            az = Math.cos(cyc) * 0.9;
            pow = l.pow * (0.75 + 0.35 * Math.sin(cyc));
          }
          const c0 = CENTER[z];
          _d.set(az, Math.max(0.06, elev), -0.18).normalize();
          sun.target.position.set(c0[0], c0[1], c0[2]); sun.position.set(c0[0] + _d.x * 60, c0[1] + _d.y * 60, c0[2] + _d.z * 60);
          sun.color.copy(l.sun); sun.intensity = pow;
          skyL.target.position.set(c0[0], c0[1], c0[2]); skyL.intensity = 0.78 * (0.45 + 0.55 * pow / 4.1);
          scene.environmentIntensity = 0.58 * (0.35 + 0.65 * pow / 4.1);
          const u = sky.material.uniforms; u.top.value.copy(l.top); u.mid.value.copy(l.mid); u.low.value.copy(l.low); u.gd.value.copy(_d); u.gc.value.copy(l.sun); u.gk.value = 0.45;
          _fog.copy(l.fog); scene.fog.color.copy(_fog);
          const fr = FOGR[z]; scene.fog.near = fr[0] * (1 - 0.88 * dip); scene.fog.far = fr[1] * (1 - 0.78 * dip);
          S2.fogHex = '#' + _fog.getHexString(); S2.dip = dip;

          // Zona F
          updTiles(t);
          for (const md of modern) {
            const k = K.clamp((t - md.t0) / 1.15), e = k * k * (3 - 2 * k);
            md.m.scale.y = Math.max(0.001, 1 - e); md.m.visible = k < 1 && z === 'F';
            const dk = K.clamp((t - md.t0) / 1.9); md.dm.opacity = 0.55 * Math.sin(Math.PI * dk); md.dust.visible = dk > 0 && dk < 1 && z === 'F'; md.dust.scale.setScalar(0.4 + dk * 1.5); md.dust.position.y = dk * 1.8;
          }
          { const k = K.clamp((t - 1.5) / 1.8), e = 1 - Math.pow(1 - k, 3); oldCity.position.y = -14 * (1 - e); }
          fWallG.visible = z === 'F' && t > 2.4;
          if (fWallG.visible) { const s = K.ease.out(K.clamp((t - 2.4) / 1.1)); fWallG.position.y = -4.8 * (1 - s); }

          // Zona Q: barris + guardas
          soldiers.forEach((s) => { s.f.g.visible = z === 'Q'; });
          if (z === 'Q') {
            for (const b of barrels) { const s = Math.max(0.001, K.spring(t - b.t0, 2.8, 0.5)); b.m.scale.set(1, s, 1); b.m.visible = t > b.t0; }
            soldiers.forEach((s, i) => {
              const k = K.clamp((t - 8.8 - i * 0.15) / 2.0), turn = K.smooth(10.8, 11.4, t);
              s.f.g.position.set(K.lerp(s.x0, s.xe, k), (k > 0 && k < 1 ? Math.abs(Math.sin(t * 7 + i)) * 0.04 : 0), -7);
              s.f.g.rotation.y = K.lerp(-Math.PI / 2, 0, turn); s.f.g.visible = true;
            });
          }

          // Zona C: fila de carregadores
          if (z === 'C') {
            for (const gr of cGroups) { gr.g.position.x = gr.x0 + Math.max(0, t - 17.3) * 0.85; gr.g.position.y = Math.abs(Math.sin((t + gr.ph) * 5.0)) * 0.03; }
          }

          // Zona K: livro aberto + pena riscando nomes curtos
          if (z === 'K') {
            const prog = K.clamp((t - 26.2) / 5.0), key = Math.floor(prog * 360);
            if (key !== pageKey.v) { pageKey.v = key; pageTex.redraw((c, w, h) => drawPage(c, w, h, key / 360)); }
            const lift = prog <= 0 || prog >= 1 ? 0.03 : 0.002 + Math.max(0, Math.sin(t * 9.5)) * 0.004;
            quill.position.set(KX - PGW / 2 + penPos[0] / PW * PGW, PY + lift, -PGH / 2 + penPos[1] / PH * PGH);
          }

          // Zona G: covas rasas + cova coletiva + névoa avançando para as casas
          gravesG.visible = z === 'G';
          if (z === 'G') {
            for (const g of graves) g.m.scale.setScalar(Math.max(0.001, K.spring(t - g.t0, 2.5, 0.52)));
            pitM.scale.setScalar(Math.max(0.001, K.spring(t - 34.8, 2.1, 0.55)));
            pileM.scale.setScalar(Math.max(0.001, K.spring(t - 35.0, 2.1, 0.55)));
          }
          mistI.visible = z === 'G' && t > 39.2 && t < 54.0;
          if (mistI.visible) {
            const env = K.smooth(39.2, 40.6, t) * (1 - K.smooth(51.8, 53.8, t));
            const drift = K.smooth(44.2, 48.0, t) * 10.5;
            for (let i = 0; i < mistN; i++) {
              const d = mistP[i], ph = ((t - 39.2) * 0.18 + d[2]) % 1;
              _p.set(d[0] + Math.sin(ph * 6 + i) * 0.4, 0.25 + ph * 1.15, d[1] - ph * (4.5 + drift));
              _q.identity(); _s.setScalar(d[3] * env * Math.sin(Math.PI * ph));
              mistI.setMatrixAt(i, M4.compose(_p, _q, _s));
            }
            mistI.instanceMatrix.needsUpdate = true;
          }
        },

        overlay(ctx, t, W, H) {
          // mergulho suave na névoa nas trocas de lugar
          if (S2.dip > 0.002) { ctx.globalAlpha = 0.94 * S2.dip; ctx.fillStyle = S2.fogHex; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }

          // legenda discreta da gravura de Salvador colonial em C07 (5.0–7.5 s) e Rugendas enterro em C08 (23.2–25.5 s)
          const ARCH = [[5.0, 7.5, 'SALVADOR COLONIAL · GRAVURA DE RUGENDAS (SÉC. XIX)'], [22.8, 25.4, 'ENTERRO NA BAHIA · RUGENDAS (SÉC. XIX)']];
          for (const [t0, t1, txt] of ARCH) {
            if (t < t0 || t > t1) continue;
            const a = K.smooth(t0, t0 + 0.3, t) * (1 - K.smooth(t1 - 0.3, t1, t));
            const fs = Math.round(H * 0.025);
            ctx.save(); ctx.globalAlpha = a; ctx.font = `600 ${fs}px "Inter"`; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
            ctx.shadowColor = 'rgba(0,0,0,0.8)'; ctx.shadowBlur = 10;
            ctx.fillStyle = '#e9b06a'; ctx.fillRect(W * 0.055, H * 0.90 - fs * 0.9, 6, fs * 1.05);
            ctx.fillStyle = '#fff3d8'; ctx.fillText(txt, W * 0.055 + 18, H * 0.90);
            ctx.restore();
          }

          // créditos de historiador / arqueóloga
          for (const [t0, t1, txt] of TAGS) {
            if (t < t0 || t > t1) continue;
            const a = K.smooth(t0, t0 + 0.35, t) * (1 - K.smooth(t1 - 0.35, t1, t));
            const fs = Math.round(H * 0.038);
            ctx.save(); ctx.globalAlpha = a; ctx.font = `400 ${fs}px "Anton"`; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
            ctx.shadowColor = 'rgba(0,0,0,0.75)'; ctx.shadowBlur = 14;
            ctx.fillStyle = '#e9b06a'; ctx.fillRect(W * 0.06, H * 0.87 - fs * 0.95, 8, fs * 1.1);
            ctx.fillStyle = '#fff4dc'; ctx.fillText(txt, W * 0.06 + 24, H * 0.87);
            ctx.restore();
          }

          // citação limpa de Jeane Dias ("depósito de corpos"), desaparecendo no respiro final (58.6–59.7 s)
          const shown = QUOTE.filter(([t0]) => t >= t0);
          if (shown.length) {
            const fadeOut = 1 - K.smooth(58.55, 59.65, t);
            const fs = Math.round(H * 0.072), gap = fs * 1.24, y0 = H * 0.48 - gap;
            ctx.save();
            ctx.font = `400 ${fs}px "Anton"`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
            shown.forEach(([t0, txt], i) => {
              const k = K.clamp((t - t0) / 0.42), e = 1 - (1 - k) * (1 - k);
              ctx.globalAlpha = e * fadeOut;
              ctx.shadowColor = 'rgba(0,0,0,0.88)'; ctx.shadowBlur = 24; ctx.shadowOffsetY = 4;
              ctx.fillStyle = i === 2 ? '#ffd98e' : '#f2e9d6';
              ctx.fillText(txt, W / 2, y0 + i * gap + (1 - e) * 26);
            });
            ctx.restore();
          }
        },
      };
    },

    sound(k) {
      const EV = []; window.__events = EV;
      const ev = (t, kind, note, o = {}) => EV.push(Object.assign({ t: +t.toFixed(2), kind, reason: `scene:B02@${t.toFixed(2)}`, note }, o));
      window.__leito = 'warm wind over an open dirt field in colonial Bahia';
      window.__leitoEnv = [
        [0, 0.35, 0], [2.2, 0.9, 0], [7.6, 0.85, 0], [15.0, 0.95, 0], [17.1, 0.9, 0],
        [25.5, 0.4, 1], [31.7, 0.4, 1], [32.2, 0.95, 0], [37.1, 1.0, 0], [39.2, 0.85, 0],
        [52.5, 0.55, 0], [57.7, 0.75, 0], [DUR, 0.7, 0],
      ];
      k.play('wind', 0, { dur: DUR, gain: 0.12 });

      // C07: asfalto e prédios desmontando -> Largo da Pólvora + barris + execuções + respiro 2
      k.play('impact', 0.55, { gain: 0.72, f: 92 });
      [0.85, 1.15, 1.5, 1.9].forEach((t, i) => k.play('tock', t, { f: 380 + i * 35, gain: 0.35 }));
      ev(0.55, 'impact', 'asfalto rachando e recuando', { som: 'asphalt cracking and crumbling away in deep low rumble', som_dur: 2.2 });
      k.play('whoosh', 7.55, { dur: 0.55, gain: 0.55 });
      ev(7.55, 'whoosh', 'transição para o Largo da Pólvora', { som: 'sint' });
      [8.65, 8.9, 9.2].forEach((t, i) => { k.play('thud', t, { gain: 1.15 - i * 0.1, f: 110 }); k.play('tock', t, { f: 250, gain: 0.55 }); });
      ev(8.65, 'thud', 'barris de madeira e pólvora no largo', { som: 'heavy wooden barrels thumping down on dirt with wood creaking', som_dur: 1.5, som_ganho: 3.6 });
      k.play('thud', 13.75, { gain: 0.85, f: 72 });
      ev(13.75, 'thud', 'toque grave em execuções públicas', { som: 'a single deep solemn low drum hit' });
      k.play('whoosh', 15.15, { dur: 1.2, gain: 0.45 });
      k.play('thud', 15.20, { gain: 0.92, f: 60 });
      ev(15.20, 'thud', 'respiro 2 vento no largo aberto', { som: 'sint' });

      // C08: fila na terra -> livro da Câmara e pena -> covas rasas + respiro 2
      k.play('whoosh', 16.95, { dur: 0.45, gain: 0.5 });
      ev(16.95, 'whoosh', 'transição para a fila na estrada de terra', { som: 'sint' });
      [19.8, 20.4, 21.0, 21.6].forEach((t) => { k.play('slap', t, { gain: 1.2 }); k.play('thud', t, { gain: 0.95, f: 95 }); });
      ev(19.80, 'slap', 'passos lentos na terra seca', { som: 'sint' });
      k.play('whoosh', 25.55, { dur: 0.45, gain: 0.48 });
      ev(25.55, 'whoosh', 'transição para a mesa da Câmara', { som: 'sint' });
      k.play('paper', 26.25, { dur: 0.7, gain: 0.7 });
      ev(26.25, 'paper', 'livro antigo abrindo e pena riscando', { som: 'old heavy ledger page opening and quill pen scratching paper', som_dur: 4.5 });
      k.play('whoosh', 31.65, { dur: 0.5, gain: 0.52 });
      ev(31.65, 'whoosh', 'retorno ao campo aberto das covas', { som: 'sint' });
      k.play('stamp', 33.40, { gain: 1.2 }); k.play('thud', 33.40, { gain: 1.0, f: 88 });
      ev(33.40, 'impact', 'pá na terra', { som: 'a heavy shovel digging into soil with a deep dirt thud', som_ganho: 4.0 });
      k.play('thud', 35.20, { gain: 0.82, f: 84 });
      ev(35.20, 'thud', 'covas rasas e coletivas surgindo', { som: 'heavy soft earth being dropped on the ground' });
      k.play('whoosh', 37.20, { dur: 1.2, gain: 0.48 });
      k.play('thud', 37.25, { gain: 0.92, f: 58 });
      ev(37.25, 'thud', 'respiro 2 vento sobre as covas rasas', { som: 'sint' });

      // C09: névoa avançando -> citação Jeane Dias + respiro 2
      k.play('whoosh', 45.20, { dur: 1.5, gain: 0.5 });
      ev(45.20, 'whoosh', 'névoa avançando em direção às casas', { som: 'low eerie wind gust sweeping across dirt', som_dur: 2.4 });
      k.play('thud', 53.83, { gain: 0.75, f: 74 });
      ev(53.83, 'thud', 'entrada da citação de Jeane Dias', { som: 'a single soft deep resonant drum pulse' });
      k.play('whoosh', 57.80, { dur: 1.3, gain: 0.42 });
      ev(57.80, 'whoosh', 'respiro 2 vento baixo sob a frase final', { som: 'quiet low wind fading over dark earth', som_dur: 1.8 });
    },
  };
})());
