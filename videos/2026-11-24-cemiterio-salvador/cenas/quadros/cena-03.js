// cena 03 — "gerações": a grua sobe do buraco e mostra o estacionamento, os prédios antigos, a cidade à noite e a baía com barcos.
// Still no ápice (t = 8). Correções 1, 3 e 4 do mapa.
window.STYLE = window.registerStyle((() => {
  const { PAL, B, MAT, WET, tone } = LP;
  const APEX = 8;
  const CAM0 = [1.5, 1.2, 6.5], CAM1 = [3, 12, 19.5]; // começa baixa, junto à borda do buraco
  const AIM0 = [0, -1.2, -1], AIM1 = [-2, -4.5, -22];
  const WATER_Y = -12;

  function building(b, x, z, w, d, h, face, seed, glow) {
    const cols = [PAL.facadeA, PAL.facadeB, PAL.facadeC, PAL.facadeD, '#e6b9b0', '#d8cf9a'];
    const c = cols[Math.floor(K.hash(seed, 3) * cols.length)];
    b.box(w, h, d, [x, h / 2, z], c, { amt: 0.5 });
    b.box(w + 0.3, 0.25, d + 0.3, [x, h + 0.1, z], PAL.whitewash, { amt: 0.3 });
    // telhado de quatro águas de telha
    b.cone(Math.max(w, d) * 0.72, 1.6, 4, [x, h + 0.95, z], [PAL.roof, PAL.roofDark], { amt: 0.7, rot: [0, Math.PI / 4, 0], scale: [w / Math.max(w, d) * 1.0, 1, d / Math.max(w, d) * 1.0] });
    // janelas na fachada que olha para `face` (+x, -x, +z)
    const floors = Math.max(1, Math.floor((h - 1) / 3)), per = Math.max(2, Math.floor(w / 1.7));
    for (let f = 0; f < floors; f++) for (let i = 0; i < per; i++) {
      const u = (i + 0.5) / per - 0.5, y = 1.9 + f * 3;
      const lit = K.hash(seed + f * 7, i * 3.1) < 0.55;
      const ww = 0.7, wh = 1.3;
      let p, sz;
      if (face === 'z') { p = [x + u * w, y, z + d / 2 + 0.03]; sz = [ww, wh, 0.08]; }
      else if (face === 'x') { p = [x + w / 2 + 0.03, y, z + u * d]; sz = [0.08, wh, ww]; }
      else { p = [x - w / 2 - 0.03, y, z + u * d]; sz = [0.08, wh, ww]; }
      if (face !== 'z' && i >= Math.max(2, Math.floor(d / 1.7))) continue;
      if (lit) glow.box(sz[0], sz[1], sz[2], p, [PAL.window, '#ffc070', '#ffe2a8'], { amt: 0.6, shade: 0 });
      else b.box(sz[0], sz[1], sz[2], p, '#3a3550', { amt: 0.4 });
    }
  }

  return {
    id: 'cemiterio-q03', name: 'Cena 03 — gerações', duration: 9, fonts: [LP.FONT],
    render: { samples: 40, shutter: 0.3, tone: 'neutral', exposure: 1.15, bloom: 0.45, bloomThreshold: 1.0, vignette: 0.14, grain: 0.012, fov: 44, near: 0.3, far: 700, background: '#1a2140', shadows: true },

    build(S) {
      const { THREE, scene, camera } = S;
      // ------------------------------------------------ noite: céu, lua, luz fria
      const MOON = new THREE.Vector3(0.2, 0.045, -1).normalize();
      K.env(S, { top: '#2a3a66', horizon: '#3a4470', bottom: '#151a2a', intensity: 0.55, panels: [{ pos: [MOON.x * 40, 30, MOON.z * 40], size: [8, 8], color: '#cfe0ff', power: 6, round: true }] });
      K.sun(S, { pos: [18, 40, -40], target: [0, 0, -8], color: '#9fb6ff', power: 0.9, size: 34, soft: 1.5, mapSize: 4096, far: 140, normalBias: 0.03 });
      K.skyLight(S, { color: '#6f86c8', power: 0.5, size: 34, center: [0, -2, -10], mapSize: 2048, spread: 0.85 });
      scene.fog = new THREE.Fog('#232b4c', 60, 330);
      const sky = LP.sky(S, { top: '#0f1530', mid: '#263259', low: '#3e4672', glowDir: [MOON.x, MOON.y, MOON.z], glowC: '#9fb6ff', glow: 0.55 });
      const moon = new THREE.Mesh(new THREE.CircleGeometry(7, 9), new THREE.MeshBasicMaterial({ color: '#fff4dc', fog: false }));
      moon.position.copy(MOON.clone().multiplyScalar(320)); moon.lookAt(0, 0, 0); scene.add(moon);

      // ------------------------------------------------ estacionamento com o buraco (camadas visíveis nas paredes)
      scene.add(LP.pitBlock({ box: [-16, 16, -20, 14], hole: [-3.75, 3.75, -2.5, 2.5], floor: 3.0 }));
      const deco = B(11);
      // faixas brancas das vagas
      for (let i = -6; i <= 6; i++) {
        if (Math.abs(i * 2.5) < 5.5) continue;
        deco.box(0.12, 0.02, 4.6, [i * 2.5, 0.012, -6.5], PAL.stripe, { amt: 0.2 });
        deco.box(0.12, 0.02, 4.6, [i * 2.5, 0.012, 7.5], PAL.stripe, { amt: 0.2 });
      }
      deco.box(30, 0.02, 0.12, [0, 0.012, -9], PAL.stripe, { amt: 0.2 });
      // poças (escuras e brilhantes)
      const pud = B(12);
      [[-7, 3, 2.2, 1.2], [6.5, -3.5, 1.6, 1.0], [9, 4, 2.4, 0.9], [-10, -2, 1.8, 1.1]].forEach(([x, z, w, d], i) => pud.box(w, 0.01, d, [x, 0.006, z], '#20283a', { amt: 0.3, jit: 0 }));
      const pm = pud.mesh({ mat: new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 0.05, metalness: 0.2 }) }); scene.add(pm);
      // carros estacionados (poucos, fundo do lote)
      const car = (x, z, c, ry, seed) => {
        const b = B(seed);
        b.box(1.8, 0.7, 4.1, [0, 0.55, 0], c, { amt: 0.4 }); b.box(1.6, 0.6, 2.2, [0, 1.15, -0.2], c, { amt: 0.4 });
        b.box(1.62, 0.45, 2.0, [0, 1.17, -0.2], '#1d2436', { amt: 0.2 });
        for (const [wx, wz] of [[-0.9, 1.3], [0.9, 1.3], [-0.9, -1.3], [0.9, -1.3]]) b.cyl(0.34, 0.34, 0.25, 7, [wx, 0.34, wz], '#1a1a1e', { rot: [0, 0, Math.PI / 2], amt: 0.2 });
        const m = b.mesh(); m.position.set(x, 0, z); m.rotation.y = ry; scene.add(m);
      };
      [[-12.5, -6.6, '#b83a3a'], [-7.5, -6.6, '#d8dce4'], [7.5, -6.6, '#3a5ab8'], [12.5, -6.6, '#cfcfd6'], [-12.5, 7.6, '#4a4f5c'], [12.5, 7.6, '#b8b8c0']].forEach(([x, z, c], i) => car(x, z, c, 0, 30 + i));
      scene.add(deco.mesh());

      // ------------------------------------------------ lona azul em 4 postes curtos (sem cordas cruzando)
      const tb = B(21);
      const TX0 = -5.2, TX1 = -1.4, TZ0 = -2.9, TZ1 = 0.9, HF = 2.35, HB = 2.0;
      for (const [x, z, h] of [[TX0, TZ0, HB], [TX1, TZ0, HB], [TX0, TZ1, HF], [TX1, TZ1, HF]]) tb.cyl(0.05, 0.06, h, 6, [x, h / 2, z], '#9aa0a8', { amt: 0.2 });
      // 2 amarras curtas atrás
      for (const x of [TX0, TX1]) {
        const a = new THREE.Vector3(x, HB, TZ0), p = new THREE.Vector3(x - (x < -3 ? 0.4 : -0.4), 0, TZ0 - 1.0), mid = a.clone().add(p).multiplyScalar(0.5), L = a.distanceTo(p);
        const g = new THREE.CylinderGeometry(0.012, 0.012, L, 4); g.lookAt(new THREE.Vector3().subVectors(p, a)); g.rotateX(0);
        const m = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, L, 4), MAT); m.position.copy(mid); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3().subVectors(a, p).normalize()); scene.add(m);
        tb.box(0.08, 0.15, 0.08, [p.x, 0.07, p.z], '#7a6a50', { amt: 0.3 });
      }
      const tarpG = new THREE.PlaneGeometry(TX1 - TX0 + 0.5, TZ1 - TZ0 + 0.5, 6, 6); tarpG.rotateX(-Math.PI / 2);
      { const p = tarpG.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), u = (z + (TZ1 - TZ0 + 0.5) / 2) / (TZ1 - TZ0 + 0.5); const sag = (1 - Math.pow(2 * x / (TX1 - TX0 + 0.5), 2)) * (1 - Math.pow(2 * u - 1, 2)) * 0.22; p.setY(i, K.lerp(HB, HF, u) + 0.04 - sag + (K.hash(i, 4) - 0.5) * 0.05); } }
      tarpG.translate((TX0 + TX1) / 2, 0, (TZ0 + TZ1) / 2);
      tb.raw(tarpG, [0, 0, 0], [PAL.tarp, '#2a62c4', '#3a7ae0'], { amt: 0.6, shade: 0.25 });
      const tarp = tb.mesh(); tarp.material = new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 0.5, side: THREE.DoubleSide }); scene.add(tarp);

      // ------------------------------------------------ luz de trabalho: lanterna pendurada + preenchimento baixo no buraco
      LP.lantern(S, [-2.6, 1.55, -0.7], { power: 26, hang: 0.55 });
      const fill = new THREE.PointLight('#ffcf9a', 9, 0, 2); fill.position.set(1.2, -2.2, 0.8); scene.add(fill);
      // régua amarela na parede do fundo
      const rul = LP.ruler(3, { width: 0.16 }); rul.position.set(1.8, 0.02, -2.48); scene.add(rul);

      // ------------------------------------------------ 3 arqueólogos de capa, na borda iluminada, com contraluz fria
      const crew = [
        { p: [-1.6, 0, 3.15], ry: Math.PI + 0.25, coat: PAL.coatY, pose: 'point' },
        { p: [1.4, 0, 3.05], ry: Math.PI - 0.15, coat: PAL.coatO, pose: 'shovel' },
        { p: [4.35, 0, 0.4], ry: -Math.PI / 2 - 0.2, coat: PAL.coatY, pose: 'note' },
      ];
      const SC = 1.32;
      crew.forEach((c, i) => {
        const f = LP.figure({ coat: c.coat, seed: 50 + i, skin: PAL.skinB });
        f.g.scale.setScalar(SC); f.g.position.set(...c.p); f.g.rotation.y = c.ry;
        if (c.pose === 'point') { f.armR.rotation.x = -1.25; f.armR.rotation.z = 0.05; }
        if (c.pose === 'shovel') {
          f.armL.rotation.x = -0.6; f.armR.rotation.x = -0.35;
          const sb = B(60); sb.cyl(0.025, 0.025, 1.5, 5, [0.15, 0.85, 0.32], '#8a6a4a', { rot: [0.25, 0, 0], amt: 0.3 }); sb.box(0.26, 0.32, 0.03, [0.15, 0.16, 0.5], '#6a7078', { amt: 0.3 });
          f.g.add(sb.mesh());
        }
        if (c.pose === 'note') { f.armL.rotation.x = -0.9; f.armR.rotation.x = -0.8; const nb = B(61); nb.box(0.3, 0.02, 0.4, [0, 1.0, 0.4], PAL.paper, { amt: 0.2 }); f.g.add(nb.mesh()); }
        f.g.traverse((o) => { if (o.isMesh) { o.castShadow = true; } });
        scene.add(f.g);
      });
      // contraluz fria por trás deles (desenha o contorno das capas contra o asfalto)
      K.spot(S, { pos: [1, 7.5, -9], target: [0.8, 1.2, 2.6], color: '#a9c4ff', power: 520, angle: 0.42, penumbra: 0.7, soft: 0.4, mapSize: 2048, far: 30 });
      // luz quente frontal baixa na borda (vem do buraco e da lanterna)
      const edge = new THREE.PointLight('#ffc890', 30, 0, 2); edge.position.set(0.5, 2.6, 6.5); scene.add(edge);

      // ------------------------------------------------ prédios antigos dos lados e cidade descendo até a baía
      const bld = B(70), glow = B(71);
      // lado esquerdo (fachada para +x) e direito (fachada para -x)
      let z = -19;
      for (let i = 0; z < 13; i++) { const d = 5 + K.hash(i, 1) * 3, h = 7 + Math.floor(K.hash(i, 2) * 3) * 3; building(bld, -20.5, z + d / 2, 8, d, h, 'x', 100 + i, glow); z += d + 0.2; }
      z = -19;
      for (let i = 0; z < 13; i++) { const d = 5 + K.hash(i, 5) * 3, h = 7 + Math.floor(K.hash(i, 6) * 3) * 3; building(bld, 20.5, z + d / 2, 8, d, h, '-x', 200 + i, glow); z += d + 0.2; }
      // igreja antiga no alto, à esquerda do fundo
      bld.box(9, 11, 12, [-27, 5.5, -25], PAL.whitewash, { amt: 0.4 });
      bld.cone(7.5, 3, 4, [-27, 12.5, -25], PAL.roof, { rot: [0, Math.PI / 4, 0], scale: [0.9, 1, 1.2] });
      for (const tx of [-30, -24]) { bld.box(3, 17, 3, [tx, 8.5, -19.5], PAL.whitewash, { amt: 0.4 }); bld.cone(2.3, 3.2, 4, [tx, 18.6, -19.5], '#7f9aa3', { rot: [0, Math.PI / 4, 0] }); glow.box(0.9, 1.6, 0.1, [tx, 13.5, -17.95], '#ffd48a', { shade: 0 }); }
      const glowMat = new THREE.MeshStandardMaterial({ vertexColors: true, color: '#000', emissive: '#ffffff', emissiveIntensity: 0, flatShading: true });
      glowMat.onBeforeCompile = (sh) => { sh.fragmentShader = sh.fragmentShader.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n totalEmissiveRadiance = vColor.rgb * 2.2;'); };
      // encosta: casas em degraus até a orla (Cidade Baixa)
      const slope = (zz) => K.lerp(0, WATER_Y + 1.5, K.clamp((-zz - 20.5) / 8));
      for (let row = 0; row < 4; row++) for (let i = -9; i <= 9; i++) {
        const zz = -23.5 - row * 3.6, yy = slope(zz), x = i * 6.4 + (row % 2) * 3.2 + (K.hash(i, row) - 0.5) * 1.5;
        if (row === 0 && x < -20) continue;
        const h = 4 + Math.floor(K.hash(i, row + 9) * 3) * 2.5;
        const b0 = B(300 + row * 40 + i), g0 = B(900 + row * 40 + i);
        building(b0, 0, 0, 5.4, 3.2, h, 'z', 300 + row * 40 + i, g0);
        const m = b0.mesh(); m.position.set(x, yy - 0.5, zz); scene.add(m);
        if (!g0.empty()) { const gm0 = new THREE.Mesh(g0.geo(), glowMat); gm0.position.copy(m.position); scene.add(gm0); }
      }
      // a encosta em si (rocha/mato escuro) e a orla
      scene.add(LP.ground({ x0: -90, x1: 90, z0: -38, z1: -20, n: 50, m: 14, h: (x, zz) => slope(zz) - 0.6 + (K.hash(x * 0.3, zz * 0.3) - 0.5) * 0.4, col: (x, zz, y) => y > -4 ? '#3c4636' : '#4a4648', seed: 8 }));
      // orla com armazéns iluminados
      for (let i = -12; i <= 12; i++) {
        const x = i * 7 + K.hash(i, 40) * 2, h = 3 + K.hash(i, 41) * 3;
        const b1 = B(500 + i); b1.box(6, h, 4, [x, WATER_Y + 0.5 + h / 2, -37], [PAL.facadeA, PAL.facadeC, '#c9b8a8'], { amt: 0.5 }); scene.add(b1.mesh());
        if (K.hash(i, 42) < 0.7) glow.box(1.2, 0.8, 0.1, [x + (K.hash(i, 43) - 0.5) * 3, WATER_Y + 1.6, -34.95], ['#ffd48a', '#ffe9c0'], { shade: 0 });
      }
      // a cidade segue pela orla à esquerda, até longe (luzes em camadas)
      for (let i = 0; i < 70; i++) {
        const u = i / 70, ang = u * 1.1, R = 60 + u * 150;
        const x = -70 - Math.sin(ang) * 40 - u * 60 + (K.hash(i, 50) - 0.5) * 10, zz = -45 - u * 190, h = 3 + K.hash(i, 51) * 8;
        const bb = B(700 + i); bb.box(5 + K.hash(i, 52) * 4, h, 5, [x, WATER_Y + h / 2, zz], [PAL.facadeA, PAL.facadeC, '#b8a898'], { amt: 0.5 }); scene.add(bb.mesh());
        for (let k = 0; k < 3; k++) if (K.hash(i, 60 + k) < 0.65) glow.box(0.9, 0.7, 0.1, [x + (k - 1) * 1.5, WATER_Y + 1.5 + K.hash(i, 70 + k) * (h - 2), zz + 2.55], ['#ffd48a', '#ffe9c0', '#ffc070'], { shade: 0 });
        if (i % 5 === 0) LP.waterStreak(S, [x + 3, 0, zz + 3], CAM1, { color: '#ffcf8a', len: 18, width: 1.2, n: 8, y: WATER_Y + 0.12, k: 0.4, seed: 90 + i });
      }
      scene.add(bld.mesh());
      const glowMesh = new THREE.Mesh(glow.geo(), glowMat);
      scene.add(glowMesh);
      // postes de luz no lote
      for (const [x, zz] of [[-12, 0], [12, -1], [0, -14]]) {
        const pb = B(80 + x); pb.cyl(0.07, 0.09, 5.5, 6, [x, 2.75, zz], PAL.iron, { amt: 0.2 }); pb.box(0.7, 0.12, 0.3, [x + 0.3, 5.5, zz], PAL.iron, { amt: 0.2 }); scene.add(pb.mesh());
        const bulb = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.06, 0.22), LP.glowMat('#ffc070', 5)); bulb.position.set(x + 0.4, 5.43, zz); scene.add(bulb);
        const l = new THREE.PointLight('#ffb460', 28, 0, 2); l.position.set(x + 0.4, 5.2, zz); scene.add(l);
      }

      // ------------------------------------------------ baía facetada com reflexos, ilha ao fundo e 4 barcos com luz
      const sea = LP.ground({ x0: -260, x1: 260, z0: -330, z1: -36, n: 90, m: 70, h: (x, zz) => WATER_Y + (K.hash(x * 0.21, zz * 0.17) - 0.5) * 0.35, col: (x, zz) => zz > -120 ? '#1d3f5c' : '#24456a', seed: 9, mat: new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 0.22, metalness: 0.1 }) });
      scene.add(sea);
      scene.add(LP.ground({ x0: -260, x1: 60, z0: -300, z1: -250, n: 40, m: 6, h: (x, zz) => WATER_Y - 0.3 + Math.max(0, 6 - Math.abs(zz + 275) * 0.35) * (0.6 + K.hash(x * 0.05, 1) * 0.6), col: () => '#1e2840', seed: 10 }));
      const camApex = CAM1;
      // reflexo da lua: rastro largo do horizonte até perto da orla
      const moonW = [MOON.x * 280, WATER_Y + 0.05, -300];
      LP.waterStreak(S, moonW, camApex, { color: '#d8e4ff', len: 250, width: 9, n: 70, y: WATER_Y + 0.12, k: 0.55, seed: 3 });
      // luzes da orla refletidas
      for (let i = -12; i <= 12; i += 2) LP.waterStreak(S, [i * 7 + 1, 0, -36.5], camApex, { color: '#ffcf8a', len: -14, width: 1.0, n: 8, y: WATER_Y + 0.12, k: 0.45, seed: 20 + i });
      // barcos
      const boats = [[-21, -72, 0.5], [7, -98, -0.4], [22, -66, 1.1], [-9, -140, 0.2]];
      boats.forEach(([x, zz, ry], i) => {
        const b = B(600 + i), gl = B(620 + i);
        b.box(3, 1.1, 10, [0, 0.2, 0], ['#e8e2d4', '#c9c2b4'], { amt: 0.4 }); b.cone(1.2, 2.2, 4, [0, 0.2, 5], '#e8e2d4', { rot: [Math.PI / 2, Math.PI / 4, 0], scale: [1, 1, 0.55] });
        b.box(1.8, 1.3, 2.8, [0, 1.3, -0.8], '#f0ece0', { amt: 0.3 }); b.cyl(0.05, 0.05, 4, 4, [0, 2.6, 0.6], PAL.iron);
        gl.box(1.6, 0.5, 0.1, [0, 1.45, 0.62], '#ffd48a', { shade: 0 }); gl.ico(0.32, 0, [0, 4.65, 0.6], '#ffffff', { shade: 0 });
        gl.ico(0.26, 0, [-1.55, 0.9, 2.5], '#ff3a3a', { shade: 0 }); gl.ico(0.26, 0, [1.55, 0.9, 2.5], '#3aff7a', { shade: 0 });
        const g = new THREE.Group(); g.add(b.mesh());
        const gm = new THREE.Mesh(gl.geo(), glowMesh.material); g.add(gm);
        g.position.set(x, WATER_Y, zz); g.rotation.y = ry; scene.add(g);
        LP.waterStreak(S, [x, 0, zz], camApex, { color: '#ffd9a0', len: 16, width: 1.4, n: 10, y: WATER_Y + 0.13, k: 0.65, seed: 40 + i });
      });
      // luzes da ilha
      for (let i = 0; i < 26; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.4, 0.4), LP.glowMat('#ffd9a0', 3)); m.position.set(-240 + i * 11 + K.hash(i, 9) * 6, WATER_Y + 0.6 + K.hash(i, 8) * 1.5, -251); scene.add(m); }

      // ------------------------------------------------ chuva fina (pouca, para não esconder nada)
      const rainN = 900, rain = new THREE.InstancedMesh(new THREE.BoxGeometry(0.008, 0.45, 0.008), new THREE.MeshBasicMaterial({ color: '#cfd8ee', transparent: true, opacity: 0.22, depthWrite: false }), rainN);
      const rr = K.rng(9), M4 = new THREE.Matrix4(), rpos = [];
      for (let i = 0; i < rainN; i++) rpos.push([(rr() - 0.5) * 40, rr() * 16, -12 + rr() * 38, rr()]);
      scene.add(rain);

      const camP = K.track([[0, CAM0], [APEX, CAM1], [9, CAM1]]);
      const camA = K.track([[0, AIM0], [APEX, AIM1], [9, AIM1]]);
      return {
        update(t) {
          const p = camP(t), a = camA(t);
          K.look(camera, p, a, 44); K.focus(camera, [0, 0.5, 2], 0.03);
          sky.position.copy(camera.position);
          for (let i = 0; i < rainN; i++) { const r = rpos[i]; const y = ((r[1] - t * 9 - r[3] * 16) % 16 + 16) % 16; M4.makeTranslation(r[0], y, r[2]); rain.setMatrixAt(i, M4); }
          rain.instanceMatrix.needsUpdate = true;
        },
      };
    },
    sound() {},
  };
})());
