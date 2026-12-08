// B10 — cenas 52–54 do mapa (44,0 s; o cartão 55 vem depois). O achado (momento épico). Início do bloco = 539,2 s.
// M (0–16): macro no fundo do buraco, à luz da lanterna que balança: o pincel varre a terra (partículas), surge o osso (~2–3,3) e o molar claro (~3,5–4,4); só som de pincel.
//   "Dezessete" (8,5): órbita curta no dente, três dentes menores afloram e aparece "17 DENTES". Pincel pára em 15,6 e sai.
// G (16–24): respiro 8 s: a câmera sobe do fundo, passa a borda e chega à lona; gotas batendo nela (impactos 17,6–23,2).
// T (24–29,3): lona recolhe, vista de cima: a planta com a cruz e o Y desce sobre o buraco e pousa em "certa" (25,0; grave longo).
// Q (29,3–44): a planta some, a câmera desce ao fundo; "QUEM ESTÁ LÁ EMBAIXO?" (29,3–31,6) aparece e some; aproxima da terra escura (respiro 40–44 com câmera ainda viajando).
// Gatilhos de words.json. Sem Math.random/Date.
window.PRELOAD = [
  new Promise((res) => { const s = document.createElement('script'); s.src = './qkit.js'; s.onload = res; s.onerror = res; document.head.appendChild(s); }),
];

window.STYLE = window.registerStyle((() => {
  const DUR = 44.0;
  const PC = [0.9, -3.0, 0.5], PS = 4;                   // centro do trecho de terra do macro (mundo) e sua escala
  const T = { brushStop: 15.6, rise: 16.0, plan: 24.1, certa: 25.0, quem: 29.3, quemEnd: 31.6 };
  const HOLE = [-3.75, 3.75, -2.5, 2.5];
  // varredura do pincel (unidades do trecho, que tem escala 4): cx avança do osso ao dente; golpe a cada 0,62 s
  const STROKE = 0.62;
  const cxOf = (t) => (t < 4.4 ? -0.10 + 0.0285 * t : 0.0255 + 0.015 * Math.sin((t - 4.4) * 0.5));
  const brushAmp = (t) => 1 - K.smooth(14.6, 15.6, t);
  const brushXZ = (t) => { const a = brushAmp(t); return [cxOf(t) + 0.013 * a * Math.sin(2 * Math.PI * t / STROKE), 0.004 + 0.012 * Math.sin(t * 0.33) + 0.004 * a * Math.sin(4 * Math.PI * t / STROKE)]; };
  const brushOff = (t) => K.ease.inOut(K.seg(t, 15.7, 17.4));   // sai do quadro depois de parar

  // câmera: macro (aproxima, órbita curta em "dezessete"), sobe, planta, desce
  const MP = [];
  { const c = [PC[0] + 0.03, -2.97, PC[2]];
    const orb = (r, a, h) => [c[0] + r * Math.sin(a), h, c[2] + r * Math.cos(a)];
    MP.push([0, [0.80, -2.50, 1.62]], [4.0, [0.84, -2.54, 1.30]], [8.5, orb(0.62, 0.0, -2.54)], [10.5, orb(0.58, -0.35, -2.55)], [12.5, orb(0.55, -0.7, -2.53)], [14.5, orb(0.55, -0.95, -2.52)], [16.0, orb(0.55, -1.08, -2.52)]);
  }
  const CAMP = K.mpath(MP.concat([
    [17.8, [0.9, -1.0, 1.6]], [19.5, [2.2, 1.4, 2.8]], [21.5, [4.0, 2.6, 6.4]], [23.2, [3.0, 5.0, 8.2]], [24.1, [1.8, 8.2, 6.5]], [25.2, [0.5, 12.5, 2.0]], [29.0, [0.4, 10.5, 1.5]],
    [29.7, [0.6, 4.0, 1.8]], [31.6, [1.2, -2.2, 2.6]], [DUR, [1.55, -2.72, 1.1]]]));
  const AIMP = K.mpath([[0, [0.82, -2.97, 0.52]], [8.5, [0.93, -2.97, 0.5]], [16.0, [0.93, -2.97, 0.5]], [17.8, [0.7, -1.6, 0.3]], [19.5, [-1.5, 1.8, -0.5]], [21.5, [-3.8, 2.3, -0.9]], [23.2, [-2.5, 1.8, -0.5]],
    [24.1, [0.3, 0.6, 0]], [25.2, [0.4, 0, 0]], [29.0, [0.4, 0, 0]], [29.7, [0.7, -1.5, 0.4]], [31.6, [0.9, -2.9, 0.5]], [DUR, [1.0, -2.96, 0.45]]]);
  const FOVT = K.track([[0, 30], [15, 30], [19, 40], [24, 42], [29, 42], [32, 36], [DUR, 30]]);
  const APT = K.track([[0, 0.012], [16, 0.012], [19, 0.03], [29, 0.03], [32, 0.015], [DUR, 0.012]]);

  // gotas na lona: impactos programados (17,6–23,2), posições na lona
  const DROPS = []; { const r = K.rng(1010); for (let i = 0; i < 36; i++) DROPS.push({ t: +(17.5 + i * 0.16 + r() * 0.1).toFixed(2), x: -6.6 + r() * 4.6, z: -2.9 + r() * 4.3 }); }
  const TARP = { x0: -7.0, x1: -1.6, z0: -3.2, z1: 1.6, hi: 2.55, lo: 2.05 };
  const tarpY = (x, z) => K.lerp(TARP.hi, TARP.lo, (z - TARP.z0) / (TARP.z1 - TARP.z0));

  // planta com a cruz e o Y (tinta escura grossa, legível) sobre papel sépia
  const planTex = () => K.canvasTex(1400, 940, (c, w, h) => {
    const R = K.rng(53);
    const g = c.createRadialGradient(w / 2, h / 2, h * 0.2, w / 2, h / 2, w * 0.8); g.addColorStop(0, '#ecd9ae'); g.addColorStop(1, '#c4a068'); c.fillStyle = g; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 900; i++) { c.fillStyle = `rgba(120,80,40,${R() * 0.06})`; c.beginPath(); c.arc(R() * w, R() * h, 2 + R() * 22, 0, 7); c.fill(); }
    c.strokeStyle = 'rgba(70,42,20,0.8)'; c.lineCap = 'round'; c.lineWidth = 12; c.strokeRect(30, 30, w - 60, h - 60); c.lineWidth = 3; c.strokeRect(54, 54, w - 108, h - 108);
    c.save(); c.translate(w / 2, h / 2); c.rotate(0.12); c.translate(-w / 2, -h / 2);
    for (let gy = 0; gy < 6; gy++) for (let gx = 0; gx < 9; gx++) { const x = 90 + gx * 150 + R() * 10, y = 90 + gy * 140 + R() * 10; if (x > 280 && x < 1150 && y > 150 && y < 800) continue; c.lineWidth = 3; c.strokeRect(x, y, 96 + R() * 24, 90 + R() * 24); }
    c.restore();
    c.strokeStyle = 'rgba(70,42,20,0.7)'; c.lineWidth = 4; c.setLineDash([16, 12]); c.strokeRect(330, 190, 770, 560); c.setLineDash([]);   // contorno do terreno
    c.strokeStyle = 'rgba(28,12,4,0.96)'; c.lineWidth = 64; c.lineJoin = 'round';
    c.beginPath(); c.moveTo(500, 250); c.lineTo(500, 690); c.moveTo(380, 360); c.lineTo(620, 360); c.stroke();                                   // cruz
    c.beginPath(); c.moveTo(760, 250); c.lineTo(870, 440); c.lineTo(980, 250); c.moveTo(870, 440); c.lineTo(870, 690); c.stroke();               // Y
  });

  return {
    id: 'cemiterio-B10', name: 'B10 o achado', duration: DUR, fonts: ['400 150px "Anton"'],
    render: { samples: 40, shutter: 0.3, tone: 'neutral', exposure: 1.15, bloom: 0.35, bloomThreshold: 1.15, vignette: 0.13, grain: 0.012, fov: 30, near: 0.03, far: 900, background: '#10152a', shadows: true },

    build(S) {
      const { THREE, scene, camera } = S;
      const LP = window.QK, { PAL, B, MAT } = LP;
      const castAll = (o) => o.traverse((m) => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });
      const M4 = new THREE.Matrix4(), _c = new THREE.Vector3();
      const inst = (par, geo, n, mat) => { const m = new THREE.InstancedMesh(geo, mat || MAT, n); m.castShadow = true; m.receiveShadow = true; m.frustumCulled = false; par.add(m); return m; };
      const Z4 = new THREE.Matrix4().makeScale(0, 0, 0);

      K.env(S, { top: '#2a3a66', horizon: '#46507a', bottom: '#201a1a', intensity: 0.28, panels: [{ pos: [0, 6, 30], size: [30, 10], color: '#aab8ff', power: 0.8 }] });
      scene.fog = new THREE.Fog('#232b4c', 70, 330);
      const sky = LP.sky(S, { top: '#0f1530', mid: '#263259', low: '#3e4672', glowDir: [0.4, 0.9, -0.9], glowC: '#9fb6ff', glow: 0 });
      const moonSpot = new THREE.SpotLight('#a9c4ff', 240, 0, 0.55, 0.7, 2); moonSpot.position.set(1, 9, -9); moonSpot.target.position.set(-1, 0, 0); moonSpot.castShadow = true; moonSpot.shadow.mapSize.setScalar(2048); moonSpot.shadow.bias = -0.0004; scene.add(moonSpot, moonSpot.target);

      // ---- chão de asfalto em volta e o buraco com as camadas (o mesmo lugar do bloco 9)
      scene.add(LP.pitBlock({ box: [-16, 16, -20, 14], hole: HOLE, floor: 3.0 }));
      scene.add(LP.ground({ x0: -60, x1: 60, z0: 14, z1: 40, n: 30, m: 8, h: () => -0.02, col: () => '#3d4048', seed: 3 })); scene.add(LP.ground({ x0: -60, x1: -16, z0: -40, z1: 14, n: 20, m: 20, h: () => -0.02, col: () => '#3d4048', seed: 4 }));
      scene.add(LP.ground({ x0: 16, x1: 60, z0: -40, z1: 14, n: 20, m: 20, h: () => -0.02, col: () => '#3d4048', seed: 6 })); scene.add(LP.ground({ x0: -16, x1: 16, z0: -50, z1: -20, n: 20, m: 10, h: () => -0.02, col: () => '#3d4048', seed: 7 }));
      { const deco = B(11); for (let i = -6; i <= 6; i++) { if (Math.abs(i * 2.5) < 5.5) continue; deco.box(0.12, 0.02, 4.6, [i * 2.5, 0.012, -6.5], PAL.stripe, { amt: 0.2 }); deco.box(0.12, 0.02, 4.6, [i * 2.5, 0.012, 7.5], PAL.stripe, { amt: 0.2 }); } scene.add(deco.mesh()); }
      // prédios em volta com janelas acesas
      { const glowM = new THREE.MeshStandardMaterial({ vertexColors: true, color: '#000', emissive: '#ffffff', emissiveIntensity: 0, flatShading: true });
        glowM.onBeforeCompile = (sh) => { sh.fragmentShader = sh.fragmentShader.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n totalEmissiveRadiance = vColor.rgb * 2.2;'); };
        const bld = B(70), glow = B(71);
        const building = (x, z, w, d, h, face, seed) => { const cols = [PAL.facadeA, PAL.facadeB, PAL.facadeC, PAL.facadeD, '#e6b9b0', '#d8cf9a']; bld.box(w, h, d, [x, h / 2, z], cols[Math.floor(K.hash(seed, 3) * cols.length)], { amt: 0.5 }); bld.box(w + 0.3, 0.25, d + 0.3, [x, h + 0.1, z], PAL.whitewash, { amt: 0.3 });
          bld.cone(Math.max(w, d) * 0.72, 1.6, 4, [x, h + 0.95, z], [PAL.roof, PAL.roofDark], { amt: 0.7, rot: [0, Math.PI / 4, 0], scale: [w / Math.max(w, d), 1, d / Math.max(w, d)] });
          const floors = Math.max(1, Math.floor((h - 1) / 3)), per = Math.max(2, Math.floor((face === 'z' ? w : d) / 1.7));
          for (let f = 0; f < floors; f++) for (let i = 0; i < per; i++) { const u = (i + 0.5) / per - 0.5, y = 1.9 + f * 3, lit = K.hash(seed + f * 7, i * 3.1) < 0.55; let p, sz;
            if (face === 'z') { p = [x + u * w, y, z + d / 2 + 0.03]; sz = [0.7, 1.3, 0.08]; } else if (face === 'x') { p = [x + w / 2 + 0.03, y, z + u * d]; sz = [0.08, 1.3, 0.7]; } else { p = [x - w / 2 - 0.03, y, z + u * d]; sz = [0.08, 1.3, 0.7]; }
            if (lit) glow.box(sz[0], sz[1], sz[2], p, [PAL.window, '#ffc070', '#ffe2a8'], { amt: 0.6, shade: 0 }); else bld.box(sz[0], sz[1], sz[2], p, '#3a3550', { amt: 0.4 }); } };
        let zz = -19; for (let i = 0; zz < 13; i++) { const d = 5 + K.hash(i, 1) * 3, h = 7 + Math.floor(K.hash(i, 2) * 3) * 3; building(-20.5, zz + d / 2, 8, d, h, 'x', 100 + i); zz += d + 0.2; }
        zz = -19; for (let i = 0; zz < 13; i++) { const d = 5 + K.hash(i, 5) * 3, h = 7 + Math.floor(K.hash(i, 6) * 3) * 3; building(20.5, zz + d / 2, 8, d, h, '-x', 200 + i); zz += d + 0.2; }
        for (let i = -4; i <= 4; i++) building(i * 7.4, 22, 7, 6, 7 + Math.floor(K.hash(i, 12) * 3) * 3, '-x', 400 + i);
        for (let i = -4; i <= 4; i++) building(i * 7.8, -26, 7, 6, 6 + Math.floor(K.hash(i, 14) * 3) * 3, 'z', 450 + i);
        scene.add(bld.mesh()); scene.add(new THREE.Mesh(glow.geo(), glowM));
        for (const [x, z] of [[-12, 0], [12, -1], [0, -14]]) { const pb = B(80 + x); pb.cyl(0.07, 0.09, 5.5, 6, [x, 2.75, z], PAL.iron, { amt: 0.2 }); pb.box(0.7, 0.12, 0.3, [x + 0.3, 5.5, z], PAL.iron, { amt: 0.2 }); scene.add(pb.mesh());
          const bulb = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.06, 0.22), LP.glowMat('#ffc070', 5)); bulb.position.set(x + 0.4, 5.43, z); scene.add(bulb); const l = new THREE.PointLight('#ffb460', 28, 0, 2); l.position.set(x + 0.4, 5.2, z); scene.add(l); } }

      // ---- lona azul em 4 postes curtos (lado oeste), poste com braço para a lanterna, monte de terra
      const tarpMesh = (() => { const w = TARP.x1 - TARP.x0, d = TARP.z1 - TARP.z0, tg = new THREE.PlaneGeometry(w, d, 8, 6); tg.rotateX(-Math.PI / 2); const p = tg.attributes.position;
        for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i); p.setY(i, tarpY(0, z + (TARP.z0 + TARP.z1) / 2) + 0.05 - (1 - Math.pow(2 * x / w, 2)) * (1 - Math.pow(2 * z / d, 2)) * 0.2 + (K.hash(i, 4) - 0.5) * 0.05); }
        const b = B(21); b.raw(tg, [0, 0, 0], [PAL.tarp, '#2a62c4', '#3a7ae0'], { amt: 0.6, shade: 0.25 }); const m = b.mesh(); m.material = new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 0.5, side: THREE.DoubleSide }); castAll(m);
        m.position.set((TARP.x0 + TARP.x1) / 2, 0, (TARP.z0 + TARP.z1) / 2); scene.add(m); return m; })();
      { const b = B(22); for (const [x, z, h] of [[TARP.x0, TARP.z0, TARP.hi], [TARP.x1, TARP.z0, TARP.hi], [TARP.x0, TARP.z1, TARP.lo], [TARP.x1, TARP.z1, TARP.lo]]) { b.cyl(0.05, 0.06, h, 6, [x, h / 2, z], '#9aa0a8', { amt: 0.2 }); b.box(0.1, 0.16, 0.1, [x, 0.08, z], '#7a6a50', { amt: 0.3 }); }
        b.cyl(0.07, 0.08, 3.7, 6, [0.4, 1.85, -2.9], '#9aa0a8', { amt: 0.2 }); b.box(0.1, 0.1, 3.1, [0.4, 3.65, -1.35], '#9aa0a8', { amt: 0.2 });
        const m = b.mesh(); castAll(m); scene.add(m);
        const sp = B(23); sp.ico(1.4, 1, [0, 0, 0], ['#5a3a28', '#6a4630', '#4a3022'], { amt: 1, jit: 0.1, scale: [1.5, 0.8, 1.1] }); const sm = sp.mesh(); sm.position.set(6.2, 0, -1.0); castAll(sm); scene.add(sm); }

      // ---- lanterna pendurada do braço (balança), corda
      const LPOS = [0.4, -1.65, 0.1], HANG = 0.45;
      const lan = LP.lantern({ scene }, LPOS, { power: 8, hang: HANG, shadow: true });
      lan.light.shadow.camera.near = 0.05; lan.light.shadow.camera.far = 14; lan.light.shadow.mapSize.setScalar(2048); lan.light.shadow.bias = -0.0006; lan.light.shadow.radius = 3;
      lan.g.traverse((m) => { if (m.isMesh) m.castShadow = false; });
      const pivot = new THREE.Group(); pivot.position.set(LPOS[0], 3.6, LPOS[2]); scene.add(pivot); pivot.add(lan.g); lan.g.position.set(0, LPOS[1] - 3.6, 0);
      const rope = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 1, 4), new THREE.MeshStandardMaterial({ color: '#a89a78', roughness: 0.9 })); rope.scale.y = 3.6 - LPOS[1] - HANG - 0.16; rope.position.y = (3.6 + LPOS[1] + HANG + 0.16) / 2; pivot.add(rope);
      const fillTop = new THREE.PointLight('#8aa2e0', 10, 0, 2); fillTop.position.set(0.5, 3.4, 3.4); scene.add(fillTop);
      const fillLow = new THREE.PointLight('#ffcf9a', 1.2, 0, 2); fillLow.position.set(2.2, -2.2, 1.8); scene.add(fillLow);

      // ================================================= o trecho de terra do macro (escala 4)
      const patch = new THREE.Group(); patch.position.set(PC[0], PC[1] + 0.003, PC[2]); patch.scale.setScalar(PS); scene.add(patch);
      const SOIL = ['#4a3122', '#5a3a28', '#3a2418', '#6b4a34'];
      patch.add(LP.ground({ x0: -0.6, x1: 0.6, z0: -0.5, z1: 0.5, n: 44, m: 38, h: (x, z) => (0.0035 * Math.sin(x * 80 + 1) * Math.cos(z * 70) + 0.0015 * K.hash(Math.round(x * 90), Math.round(z * 90)) + 0.004) * (1 - K.smooth(0.42, 0.58, Math.hypot(x * 0.9, z * 1.1))), col: (x, z) => SOIL[Math.floor(K.hash(x * 53, z * 47) * 4) % 4], seed: 9 }));
      { const b = B(31), r = K.rng(32);
        for (let i = 0; i < 40; i++) { const a = r() * 6.283, rr = 0.06 + r() * 0.42; b.ico(0.0035 + r() * 0.008, 0, [Math.cos(a) * rr * 1.1, 0.002, Math.sin(a) * rr * 0.9], ['#8a8078', '#a39a8c', '#2e1d14', '#6a4630', '#c0a070'], { amt: 1, scale: [1, 0.6, 1] }); }
        for (let i = 0; i < 12; i++) { const a = r() * 6.283, rr = 0.1 + r() * 0.4; b.box(0.03 + r() * 0.04, 0.0022, 0.0022, [Math.cos(a) * rr, 0.0018, Math.sin(a) * rr], '#cdb98f', { rot: [0, r() * 6.28, 0.03], amt: 0.4 }); }
        const m = b.mesh(); castAll(m); patch.add(m); }
      // molar: coroa de faces com quatro cúspides e fissura, raízes enterradas; claro e pequeno (não é cogumelo)
      const toothGeo = (sc, seed, nc = 4) => { const b = B(seed), TC = ['#f6f0de', '#efe6cc', '#fbf6e6'];
        b.box(0.027 * sc, 0.013 * sc, 0.023 * sc, [0, 0.0065 * sc, 0], TC, { amt: 0.3, jit: 0.0007 * sc, seg: 2 });
        const cx = nc === 4 ? [[-0.0075, -0.0058], [0.0075, -0.0058], [-0.0075, 0.0058], [0.0075, 0.0058]] : [[-0.0072, 0], [0.0072, 0]];
        for (const [x, z] of cx) b.cone(0.0062 * sc, 0.0095 * sc, 5, [x * sc, 0.0175 * sc, z * sc], TC, { amt: 0.3, jit: 0.0004 * sc });
        b.cyl(0.0112 * sc, 0.0098 * sc, 0.007 * sc, 6, [0, -0.0025 * sc, 0], '#e2d4b0', { amt: 0.3, jit: 0.0006 * sc });
        b.cone(0.0058 * sc, 0.03 * sc, 5, [-0.0068 * sc, -0.0215 * sc, 0], '#d6c49a', { amt: 0.3, rot: [Math.PI, 0, 0.2] }); b.cone(0.0058 * sc, 0.027 * sc, 5, [0.0068 * sc, -0.0205 * sc, 0.001 * sc], '#cdb88c', { amt: 0.3, rot: [Math.PI, 0, -0.2] });
        return b.mesh(); };
      const tooth = toothGeo(1, 41); tooth.position.set(0.016, 0.009, 0.0); tooth.rotation.set(0.2, 0.4, -1.3); patch.add(tooth);
      const minor = [[0.14, 0.09, 0.7, 42, 4, 8.7], [-0.17, -0.1, 0.62, 43, 2, 9.2], [0.1, -0.17, 0.66, 44, 4, 9.7]].map(([x, z, sc, sd, nc, tr]) => { const m = toothGeo(sc, sd, nc); m.position.set(x, -0.012 * sc, z); m.rotation.set(0.3 + x, x * 7, -0.25); m.userData = { x, z, sc, tr }; patch.add(m); return m; });
      // osso: fragmento de diáfise com duas pontas, meio enterrado
      { const b = B(45), BC = ['#efe3c8', '#e4d6b4', '#f3e9d2'];
        b.box(0.06, 0.009, 0.011, [0, 0, 0], BC, { amt: 0.3, jit: 0.0008, seg: 3 }); b.ico(0.0105, 0, [-0.033, 0.0005, 0.003], BC, { amt: 0.3, scale: [1, 0.8, 1.1] }); b.ico(0.009, 0, [0.033, 0.0005, -0.003], BC, { amt: 0.3, scale: [1, 0.8, 1.1] });
        b.box(0.02, 0.009, 0.011, [0.045, -0.001, 0.012], BC, { amt: 0.3, rot: [0, 0.6, 0.1] });
        const m = b.mesh(); m.position.set(-0.052, 0.0035, 0.018); m.rotation.set(0.12, 0.35, 0.06); castAll(m); patch.add(m); }
      // monte de terra solta sobre o osso e o dente (sai quando o pincel passa)
      const clods = []; { const r = K.rng(61), geo = (() => { const b = B(60); b.ico(1, 0, [0, 0, 0], ['#4a3122', '#5a3a28', '#3a2418', '#6b4a34'], { amt: 1, jit: 0.1, scale: [1, 0.75, 1] }); return b.geo(); })();
        for (let i = 0; i < 34; i++) { const x = -0.095 + r() * 0.14, z = (r() - 0.5) * 0.06, hgt = 0.004 + 0.011 * (1 - Math.abs(z) / 0.03) * (0.6 + 0.4 * r());
          const m = new THREE.Mesh(geo, MAT); m.castShadow = true; m.receiveShadow = true; const rad = 0.007 + r() * 0.007; m.userData = { x, z, y: hgt, rad, tr: K.clamp((x + 0.098) / 0.0285 + (r() - 0.5) * 0.7, 0.5, 4.5), ang: r() * 6.28, sp: 0.5 + r() }; patch.add(m); clods.push(m); } }
      // pincel: ponta na origem, cabo para cima (inclinado)
      const brush = new THREE.Group(); { const b = B(70);
        b.cone(0.0075, 0.02, 6, [0, 0.01, 0], ['#e0c48a', '#c9a86a'], { amt: 0.5, jit: 0.0006, rot: [Math.PI, 0, 0], scale: [1, 1, 0.7] }); b.cyl(0.0042, 0.0042, 0.026, 7, [0, 0.034, 0], '#b0b4b8', { amt: 0.3 }); b.cyl(0.0042, 0.0058, 0.125, 7, [0, 0.109, 0], '#8a5a34', { amt: 0.4 });
        const m = b.mesh(); castAll(m); brush.add(m); brush.rotation.set(-0.38, 0, -0.95); patch.add(brush); }
      // poeira levantada pelo pincel
      const NDU = 40, dustG = (() => { const b = B(72); b.ico(1, 0, [0, 0, 0], ['#6b4a34', '#8a6a4a', '#4a3122'], { amt: 1 }); return b.geo(); })(), dust = inst(patch, dustG, NDU); dust.castShadow = false;

      // ---- gotas na lona (queda + marca do impacto)
      const dropM = new THREE.MeshBasicMaterial({ color: '#cfd8ee', transparent: true, opacity: 0.8, depthWrite: false });
      const dropI = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.012, 0.012, 0.28, 5), dropM, DROPS.length); dropI.frustumCulled = false; scene.add(dropI);
      const ringM = new THREE.MeshBasicMaterial({ color: '#dbe6ff', transparent: true, opacity: 0.7, depthWrite: false, side: THREE.DoubleSide });
      const ringI = new THREE.InstancedMesh(new THREE.RingGeometry(0.55, 1, 10), ringM, DROPS.length); ringI.frustumCulled = false; scene.add(ringI);
      // chuva geral (fora do buraco e fora da lona)
      const rainN = 900, rainM = new THREE.MeshBasicMaterial({ color: '#cfd8ee', transparent: true, opacity: 0, depthWrite: false });
      const rain = new THREE.InstancedMesh(new THREE.BoxGeometry(0.008, 0.45, 0.008), rainM, rainN); rain.frustumCulled = false; scene.add(rain);
      const rpos = []; { const rr = K.rng(9); for (let i = 0; i < rainN; i++) rpos.push([(rr() - 0.5) * 40, rr() * 19, -12 + rr() * 38, rr()]); }

      // ---- a planta (cruz e Y) que desce sobre o buraco
      const plan = new THREE.Mesh(new THREE.PlaneGeometry(7.0, 4.7), new THREE.MeshStandardMaterial({ map: planTex(), transparent: true, opacity: 0, roughness: 0.92, emissive: '#3a2a14', emissiveIntensity: 0.55, side: THREE.DoubleSide, depthWrite: false }));
      plan.rotation.set(-Math.PI / 2, 0, 0.03); plan.position.set(0.2, 6, -0.1); plan.visible = false; scene.add(plan);

      const lampPos = new THREE.Vector3();
      return {
        update(t) {
          const p = CAMP(t), a = AIMP(t); K.look(camera, p, a, FOVT(t)); K.focus(camera, a, APT(t)); sky.position.copy(camera.position);
          // lanterna balança
          pivot.rotation.z = Math.sin(t * 1.4) * 0.07; pivot.rotation.x = Math.sin(t * 1.05 + 1) * 0.05; lan.light.intensity = 8 + 0.7 * Math.sin(t * 9) + 0.4 * Math.sin(t * 3.1);
          // pincel
          const bx = brushXZ(t), off = brushOff(t), a0 = brushAmp(t);
          brush.position.set(bx[0] + 0.12 * off, 0.0035 + 0.0035 * (1 - a0) * 0 + 0.17 * off + 0.003 * Math.abs(Math.sin(Math.PI * t / STROKE)) * a0, bx[1] + 0.02 * off);
          brush.visible = t < 18.2; brush.rotation.z = -0.95 - 0.12 * Math.sin(2 * Math.PI * t / STROKE) * a0;
          // terra solta sai quando o pincel passa
          clods.forEach((m) => { const u = m.userData, k = K.clamp((t - u.tr) / 0.55), e = K.ease.out(k), s = u.rad * (1 - e) ; m.visible = s > 0.0004;
            m.scale.setScalar(Math.max(0.0001, s)); const dx = Math.cos(u.ang) * 0.05 * e * u.sp, dz = Math.sin(u.ang) * 0.05 * e * u.sp; m.position.set(u.x + dx, u.y * (1 - 0.4 * e) + 0.02 * Math.sin(Math.PI * k) * u.sp, u.z + dz); });
          // dentes menores afloram em "dezessete" (8,5)
          minor.forEach((m, i) => { const u = m.userData, k = K.ease.outBack(K.clamp((t - u.tr) / 0.5), 1.6); m.position.y = K.lerp(-0.012 * u.sc, 0.0015, K.clamp(k)); m.visible = k > 0.001; });
          tooth.position.y = 0.0075 + 0.0015 * K.ease.out(K.seg(t, 3.5, 4.4));
          // poeira
          for (let i = 0; i < NDU; i++) { const per = NDU * 0.11, te0 = i * 0.11, n = Math.floor((t - te0) / per), te = te0 + n * per, age = t - te;
            if (n < 0 || te > 15.4 || age < 0 || age > 0.85) { K.place(dust, i, [0, -5, 0], null, 0.0001); continue; }
            const bp = brushXZ(te), h1 = K.hash(i, n + 1), h2 = K.hash(i + 7, n + 2), s = 0.0022 + 0.0022 * h1 * (1 - age / 0.85);
            K.place(dust, i, [bp[0] + (h1 - 0.5) * 0.05 * age * 2 + 0.01 * age, 0.006 + 0.03 * age - 0.034 * age * age + 0.01 * h2, bp[1] + (h2 - 0.5) * 0.05 * age * 2], [t * 3, i, 0], s); }
          dust.instanceMatrix.needsUpdate = true;
          // lona recolhe (24,0–25,1); gotas e marcas
          const sh = K.ease.inOut(K.seg(t, 23.4, 24.9)), sx = Math.max(0.08, 1 - sh * 0.92); tarpMesh.scale.x = sx; tarpMesh.position.x = TARP.x0 + (TARP.x1 - TARP.x0) * sx / 2; tarpMesh.visible = sx > 0.081 || t < 25;
          DROPS.forEach((d, i) => { const k = (t - (d.t - 0.5)) / 0.5, hit = t - d.t, y = tarpY(0, d.z) + 0.07, live = t < 23.4;
            if (k < 0 || k > 1 || !live) dropI.setMatrixAt(i, Z4); else { M4.makeTranslation(d.x, y + 3.2 * (1 - k) + 0.14, d.z); dropI.setMatrixAt(i, M4); }
            if (hit < 0 || hit > 0.35 || !live) ringI.setMatrixAt(i, Z4); else { const q = hit / 0.35, r = 0.05 + 0.2 * q; M4.compose(new THREE.Vector3(d.x, y + 0.01, d.z), new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI / 2, 0, 0)), new THREE.Vector3(r, r, r)); ringI.setMatrixAt(i, M4); } });
          dropI.instanceMatrix.needsUpdate = true; ringI.instanceMatrix.needsUpdate = true; ringM.opacity = 0.7;
          // chuva geral
          rainM.opacity = 0.2 * K.smooth(16.5, 18.5, t); _c.copy(camera.position);
          for (let i = 0; i < rainN; i++) { const r = rpos[i], y = ((r[1] - t * 9 - r[3] * 19) % 19 + 19) % 19 - 3;
            const under = r[0] > TARP.x0 - 0.1 && r[0] < TARP.x1 + 0.1 && r[2] > TARP.z0 - 0.1 && r[2] < TARP.z1 + 0.1 && y < TARP.hi + 0.1 && sx > 0.5, near = (r[0] - _c.x) ** 2 + (y - _c.y) ** 2 + (r[2] - _c.z) ** 2 < 1.6,
              inPit = y < 0.2 && r[0] > HOLE[0] - 0.1 && r[0] < HOLE[1] + 0.1 && r[2] > HOLE[2] - 0.1 && r[2] < HOLE[3] + 0.1, grd = y < -0.05;
            if (under || near || inPit || grd) rain.setMatrixAt(i, Z4); else { M4.makeTranslation(r[0], y, r[2]); rain.setMatrixAt(i, M4); } }
          rain.instanceMatrix.needsUpdate = true;
          // planta
          const dsc = K.ease.outBack(K.seg(t, T.plan, T.certa, K.ease.linear), 1.2), fin = K.smooth(23.9, 24.5, t), fout = 1 - K.smooth(28.4, 29.6, t);
          plan.visible = t > 23.8 && fout > 0.001; plan.position.y = t < T.certa ? K.lerp(6.0, 0.45, dsc) : 0.45 + 0.04 * Math.sin((t - T.certa) * 1.1); plan.material.opacity = 0.72 * fin * fout; plan.rotation.z = 0.03 + (1 - dsc) * 0.25;
          plan.position.x = 0.2 + (1 - Math.min(1, dsc)) * 1.2;
        },
        overlay(ctx, t, W, H) {
          const items = [['17 DENTES', 8.5, 11.3, 0.1], ['QUEM ESTÁ LÁ EMBAIXO?', T.quem, T.quemEnd, 0.1]];
          for (const [txt, t0, t1, ypos] of items) { if (t < t0 || t > t1 + 0.5) continue; const fs = Math.round(H * (txt.length > 12 ? 0.075 : 0.085)); ctx.font = `400 ${fs}px "Anton"`; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
            const k = K.clamp((t - t0) / 0.45) * (1 - K.clamp((t - t1) / 0.5)), e = 1 - (1 - k) * (1 - k);
            ctx.globalAlpha = e; ctx.shadowColor = 'rgba(0,0,0,0.85)'; ctx.shadowBlur = fs * 0.35; ctx.shadowOffsetY = fs * 0.05; ctx.fillStyle = '#fff4dc'; ctx.fillText(txt, W / 2, H * (txt.length > 12 ? 0.52 : 0.9) + (1 - e) * fs * 0.35); }
          ctx.globalAlpha = 1; ctx.shadowBlur = 0;
        },
      };
    },

    sound(k) {
      const EV = []; window.__events = EV;
      const ev = (t, kind, note, o = {}) => EV.push(Object.assign({ t: +t.toFixed(2), kind, reason: `scene:B10@${t.toFixed(2)}`, note }, o));
      window.__leito = 'faint steady rain far above a deep dark excavation pit at night, hollow and quiet';
      window.__leitoEnv = [[0, 0.4, 1], [16.5, 0.5, 0.4], [24, 0.45, 0.2], [29, 0.4, 1], [DUR, 0.35, 1]];
      // ambiente baixo no bloco inteiro (nunca silêncio digital)
      k.noise(0, { dur: DUR, color: 'brown', filter: 'lowpass', f: 400, a: 1.2, hold: DUR - 1.6, gain: 0.14, bus: 'amb' });
      ev(0, 'ambient', 'ar oco no fundo de uma escavação, só o pincel na terra', { som: 'low hollow air at the bottom of a deep excavation pit at night, very quiet, faint dripping', som_dur: DUR, som_inicio: true });
      // pincel: um golpe a cada 0,62 s (só som de pincel até 15,6)
      for (let i = 0; i < 25; i++) { const t = +(i * STROKE + 0.05).toFixed(2); if (t > 15.4) break; k.noise(t, { dur: 0.36, color: 'pink', filter: 'bandpass', f: [[0, 2400], [0.36, 3800]], q: 0.8, gain: 0.26, a: 0.12, pan: -0.1 + 0.2 * (i % 2) }); k.noise(t + 0.04, { dur: 0.3, color: 'brown', filter: 'lowpass', f: 700, gain: 0.07, a: 0.1 });
        ev(t, 'stroke', 'pincel varre a terra seca', { som: 'sint' }); }
      // dentes menores afloram em "dezessete"
      [8.7, 9.2, 9.7].forEach((t, i) => { k.play('tick', t, { gain: 0.12, f: 3000 + i * 400, pan: -0.2 + i * 0.2 }); });
      // pincel pousa e sai
      k.play('tock', 15.95, { gain: 0.12, f: 380 }); ev(15.95, 'tock', 'pincel pousa na terra', { som: 'sint' }); k.play('swish', 16.9, { gain: 0.1 });
      // respiro: vento na subida, gotas na lona
      k.play('wind', 16.4, { dur: 7, gain: 0.1 });
      ev(17.0, 'ambient', 'chuva caindo numa lona de plástico', { som: 'steady rain dripping and tapping on a plastic tarp at night', som_dur: 7, som_inicio: true });
      DROPS.forEach((d, i) => { if (d.t > 23.2) return; k.play('tick', d.t, { gain: 0.07 + 0.05 * K.hash(i, 3), f: 700 + 800 * K.hash(i, 5), pan: Math.max(-0.8, Math.min(0.8, (d.x + 4) / 4)) }); if (i % 8 === 0) ev(d.t, 'tick', 'gota pesada bate na lona', { som: 'sint' }); });
      // a planta: papel desce, grave longo em "certa" (25,0)
      k.play('paper', 24.1, { dur: 0.9, gain: 0.22 }); ev(24.1, 'paper', 'a planta desce sobre o buraco', { som: 'sint' });
      k.play('thud', 25.0, { gain: 1.0, f: 42 }); k.play('thud', 25.18, { gain: 0.55, f: 36 }); k.noise(25.0, { dur: 2.8, color: 'brown', filter: 'lowpass', f: 90, a: 0.03, hold: 0.7, gain: 0.35 }); ev(25.0, 'thud', 'grave longo em "certa"', { som: 'sint' });
      // desce para o fundo; a pergunta
      k.play('whoosh', 28.9, { gain: 0.35, dur: 1.5 }); ev(28.9, 'whoosh', 'a câmera desce pelo buraco', { som: 'sint' });
      k.play('thud', 29.35, { gain: 0.5, f: 48 }); ev(29.35, 'thud', 'grave em "quem está lá embaixo"', { som: 'sint' });
      k.play('thud', 39.3, { gain: 0.38, f: 52 }); ev(39.3, 'thud', 'grave baixo em "livros"', { som: 'sint' });
      k.noise(30, { dur: 13.5, color: 'brown', filter: 'lowpass', f: 110, a: 2, hold: 9, gain: 0.07, bus: 'amb' });
    },
  };
})());
