// B01 — abertura (cenas 01–05 do mapa, 40,65 s). Um plano só:
// rente ao asfalto molhado → arqueólogos chegam → entra sob a lona → desce no buraco (colher) → régua ("nada")
// → grua sobe entre a equipe até a vista alta (cidade, baía, barcos balançando) → respiro → mergulho no mapa molhado → cruz.
// Mundo portado da cena-03 (vista alta aprovada) com as 4 correções do mapa; mapa da cena-43 sem a letra.
window.PRELOAD = [new Promise((res) => { const s = document.createElement('script'); s.src = './qkit.js'; s.onload = res; s.onerror = res; document.head.appendChild(s); })];

window.STYLE = window.registerStyle((() => {
  const DUR = 40.65;
  const WATER_Y = -12;
  const MAPC = [3.0, 0.55, 4.2], MW = 1.2, MH = 0.9;
  const CROSS = [MAPC[0] + (1772 / 2048 - 0.5) * MW, MAPC[1] + 0.012, MAPC[2] + (1186 / 1536 - 0.5) * MH];
  const TX0 = -5.2, TX1 = -1.4, TZ0 = -2.9, TZ1 = 0.9, HF = 2.35, HB = 2.0;

  // ---------------- câmera: uma viagem só (mpath = sem passar do ponto, não atravessa parede)
  const CAMK = [
    [0.0, [0.8, 0.35, 16]], [3.0, [-0.6, 0.6, 12.0]], [5.5, [-3.2, 1.3, 6.0]],
    [7.42, [-3.1, 1.8, 1.3]], [9.6, [-3.0, -0.15, 1.45]], [11.9, [-2.7, -0.5, 1.2]],
    [13.6, [0.9, -1.2, 0.6]], [14.8, [-0.1, 0.6, 2.4]], [15.5, [0.0, 1.05, 3.9]], [16.3, [1.5, 1.25, 6.5]],
    [23.86, [3.0, 12.0, 19.5]], [27.86, [7.5, 14.5, 20.0]],
    [29.0, [4.2, 3.0, 7.0]], [30.0, [3.25, 1.55, 5.05]],
    [32.6, [CROSS[0] + 0.02, 0.86, CROSS[2] + 0.2]], [33.68, [CROSS[0] + 0.03, 0.88, CROSS[2] + 0.24]],
    [DUR, [CROSS[0] - 0.08, 1.12, CROSS[2] + 0.42]],
  ];
  const AIMK = [
    [0.0, [-3.0, 1.0, -1.0]], [5.5, [-2.6, 0.6, -1.4]],
    [7.42, [-2.0, -1.2, -1.2]], [9.6, [-0.9, -2.6, -0.8]], [11.9, [-0.7, -2.7, -0.8]],
    [13.6, [1.8, -1.0, -2.48]], [14.8, [0.6, -1.4, -1.6]], [16.3, [0.0, -1.2, -1.0]],
    [23.86, [-2.0, -4.5, -22]], [27.86, [-3.5, -5.5, -26]],
    [29.0, [3.1, 0.2, 3.2]], [30.0, [MAPC[0] + 0.1, MAPC[1], MAPC[2]]],
    [32.6, [CROSS[0], CROSS[1], CROSS[2] + 0.02]], [33.68, [CROSS[0], CROSS[1], CROSS[2] + 0.04]],
    [DUR, [CROSS[0] - 0.05, CROSS[1], CROSS[2] + 0.1]],
  ];
  const FOCK = [
    [0, [-1.5, 0.8, 3]], [5.5, [-2.6, 0.8, -0.8]], [9.6, [-1.0, -2.9, -0.8]], [11.9, [-0.8, -2.9, -0.8]],
    [13.6, [1.8, -1.0, -2.48]], [16.3, [0, 0, 0]], [23.86, [-2, -6, -30]], [27.86, [-2, -6, -30]],
    [30.0, MAPC], [32.6, CROSS], [DUR, CROSS],
  ];
  const APK = [[0, 0.025], [16.3, 0.02], [23.86, 0.004], [28.5, 0.004], [30, 0.006], [32.6, 0.003], [DUR, 0.003]];

  const CAPS = [
    [33.68, 'Como uma cidade perde um cemitério inteiro?'],
    [36.48, 'Quem está lá embaixo?'],
    [37.64, 'E aquela cruz no mapa estava certa?'],
  ];

  return {
    id: 'cemiterio-B01', name: 'B01 abertura', duration: DUR, fonts: ['400 150px "Anton"'],
    render: { samples: 40, shutter: 0.3, tone: 'neutral', exposure: 1.15, bloom: 0.45, bloomThreshold: 1.0, vignette: 0.14, grain: 0.012, fov: 44, near: 0.03, far: 700, background: '#1a2140', shadows: true },

    build(S) {
      const { THREE, scene, camera } = S;
      const LP = window.QK, { PAL, B, MAT } = LP;

      function building(b, x, z, w, d, h, face, seed, glow) {
        const cols = [PAL.facadeA, PAL.facadeB, PAL.facadeC, PAL.facadeD, '#e6b9b0', '#d8cf9a'];
        const c = cols[Math.floor(K.hash(seed, 3) * cols.length)];
        b.box(w, h, d, [x, h / 2, z], c, { amt: 0.5 });
        b.box(w + 0.3, 0.25, d + 0.3, [x, h + 0.1, z], PAL.whitewash, { amt: 0.3 });
        b.cone(Math.max(w, d) * 0.72, 1.6, 4, [x, h + 0.95, z], [PAL.roof, PAL.roofDark], { amt: 0.7, rot: [0, Math.PI / 4, 0], scale: [w / Math.max(w, d), 1, d / Math.max(w, d)] });
        const floors = Math.max(1, Math.floor((h - 1) / 3)), per = Math.max(2, Math.floor(w / 1.7));
        for (let f = 0; f < floors; f++) for (let i = 0; i < per; i++) {
          const u = (i + 0.5) / per - 0.5, y = 1.9 + f * 3, lit = K.hash(seed + f * 7, i * 3.1) < 0.55, ww = 0.7, wh = 1.3;
          let p, sz;
          if (face === 'z') { p = [x + u * w, y, z + d / 2 + 0.03]; sz = [ww, wh, 0.08]; }
          else if (face === 'x') { p = [x + w / 2 + 0.03, y, z + u * d]; sz = [0.08, wh, ww]; }
          else { p = [x - w / 2 - 0.03, y, z + u * d]; sz = [0.08, wh, ww]; }
          if (face !== 'z' && i >= Math.max(2, Math.floor(d / 1.7))) continue;
          if (lit) glow.box(sz[0], sz[1], sz[2], p, [PAL.window, '#ffc070', '#ffe2a8'], { amt: 0.6, shade: 0 });
          else b.box(sz[0], sz[1], sz[2], p, '#3a3550', { amt: 0.4 });
        }
      }

      // ---------------- noite: céu, lua, luz fria
      const MOON = new THREE.Vector3(0.2, 0.045, -1).normalize();
      K.env(S, { top: '#2a3a66', horizon: '#3a4470', bottom: '#151a2a', intensity: 0.55, panels: [{ pos: [MOON.x * 40, 30, MOON.z * 40], size: [8, 8], color: '#cfe0ff', power: 6, round: true }] });
      K.sun(S, { pos: [18, 40, -40], target: [0, 0, -8], color: '#9fb6ff', power: 0.9, size: 34, soft: 1.5, mapSize: 4096, far: 140, normalBias: 0.03 });
      K.skyLight(S, { color: '#6f86c8', power: 0.5, size: 34, center: [0, -2, -10], mapSize: 2048, spread: 0.85 });
      scene.fog = new THREE.Fog('#232b4c', 60, 330);
      const sky = LP.sky(S, { top: '#0f1530', mid: '#263259', low: '#3e4672', glowDir: [MOON.x, MOON.y, MOON.z], glowC: '#9fb6ff', glow: 0.55 });
      const moon = new THREE.Mesh(new THREE.CircleGeometry(7, 9), new THREE.MeshBasicMaterial({ color: '#fff4dc', fog: false }));
      moon.position.copy(MOON.clone().multiplyScalar(320)); moon.lookAt(0, 0, 0); scene.add(moon);

      // ---------------- estacionamento com o buraco
      scene.add(LP.pitBlock({ box: [-16, 16, -20, 14], hole: [-3.75, 3.75, -2.5, 2.5], floor: 3.0 }));
      // asfalto continua além do lote (nada de borda no plano rente)
      scene.add(LP.ground({ x0: -60, x1: 60, z0: 14, z1: 40, n: 30, m: 8, h: () => -0.02, col: () => PAL.asphalt || '#3d4048', seed: 3 }));
      const deco = B(11);
      for (let i = -6; i <= 6; i++) {
        if (Math.abs(i * 2.5) < 5.5) continue;
        deco.box(0.12, 0.02, 4.6, [i * 2.5, 0.012, -6.5], PAL.stripe, { amt: 0.2 });
        deco.box(0.12, 0.02, 4.6, [i * 2.5, 0.012, 7.5], PAL.stripe, { amt: 0.2 });
      }
      deco.box(30, 0.02, 0.12, [0, 0.012, -9], PAL.stripe, { amt: 0.2 });
      const pud = B(12);
      [[-7, 3, 2.2, 1.2], [6.5, -3.5, 1.6, 1.0], [9, 4, 2.4, 0.9], [-10, -2, 1.8, 1.1], [-1.5, 10.5, 2.6, 1.3], [1.8, 13.2, 1.8, 0.9]].forEach(([x, z, w, d]) => pud.box(w, 0.01, d, [x, 0.006, z], '#20283a', { amt: 0.3, jit: 0 }));
      scene.add(pud.mesh({ mat: new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 0.05, metalness: 0.2 }) }));
      const carMesh = (c, seed) => {
        const b = B(seed);
        b.box(1.8, 0.7, 4.1, [0, 0.55, 0], c, { amt: 0.4 }); b.box(1.6, 0.6, 2.2, [0, 1.15, -0.2], c, { amt: 0.4 });
        b.box(1.62, 0.45, 2.0, [0, 1.17, -0.2], '#1d2436', { amt: 0.2 });
        for (const [wx, wz] of [[-0.9, 1.3], [0.9, 1.3], [-0.9, -1.3], [0.9, -1.3]]) b.cyl(0.34, 0.34, 0.25, 7, [wx, 0.34, wz], '#1a1a1e', { rot: [0, 0, Math.PI / 2], amt: 0.2 });
        return b.mesh();
      };
      [[-12.5, -6.6, '#b83a3a'], [-7.5, -6.6, '#d8dce4'], [7.5, -6.6, '#3a5ab8'], [12.5, -6.6, '#cfcfd6'], [-12.5, 7.6, '#4a4f5c'], [12.5, 7.6, '#b8b8c0']].forEach(([x, z, c], i) => { const m = carMesh(c, 30 + i); m.position.set(x, 0, z); scene.add(m); });
      scene.add(deco.mesh());
      // carro que passa devagar no fundo do lote, faróis acesos ("estacionamento")
      const mover = new THREE.Group(); mover.add(carMesh('#8a2f2f', 39));
      { const hl = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.14, 0.05), LP.glowMat('#fff2d0', 6)); hl.position.set(0, 0.62, 2.07); mover.add(hl);
        const tl = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.12, 0.05), LP.glowMat('#ff3030', 3)); tl.position.set(0, 0.66, -2.07); mover.add(tl);
        const L = new THREE.PointLight('#fff0d0', 40, 0, 2); L.position.set(0, 0.7, 3.4); mover.add(L); }
      mover.rotation.y = Math.PI / 2; mover.position.set(-15, 0, -15.5); scene.add(mover);
      const carX = K.track([[1.6, -15, 'linear'], [4.6, 15, 'linear']]);

      // ---------------- lona azul em 4 postes curtos (sem cordas cruzando o quadro)
      const tb = B(21);
      for (const [x, z, h] of [[TX0, TZ0, HB], [TX1, TZ0, HB], [TX0, TZ1, HF], [TX1, TZ1, HF]]) tb.cyl(0.05, 0.06, h, 6, [x, h / 2, z], '#9aa0a8', { amt: 0.2 });
      for (const x of [TX0, TX1]) {
        const a = new THREE.Vector3(x, HB, TZ0), p = new THREE.Vector3(x - (x < -3 ? 0.4 : -0.4), 0, TZ0 - 1.0), mid = a.clone().add(p).multiplyScalar(0.5), L = a.distanceTo(p);
        const m = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, L, 4), MAT); m.position.copy(mid); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3().subVectors(a, p).normalize()); scene.add(m);
        tb.box(0.08, 0.15, 0.08, [p.x, 0.07, p.z], '#7a6a50', { amt: 0.3 });
      }
      const tarpG = new THREE.PlaneGeometry(TX1 - TX0 + 0.5, TZ1 - TZ0 + 0.5, 6, 6); tarpG.rotateX(-Math.PI / 2);
      { const p = tarpG.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), u = (z + (TZ1 - TZ0 + 0.5) / 2) / (TZ1 - TZ0 + 0.5); const sag = (1 - Math.pow(2 * x / (TX1 - TX0 + 0.5), 2)) * (1 - Math.pow(2 * u - 1, 2)) * 0.22; p.setY(i, K.lerp(HB, HF, u) + 0.04 - sag + (K.hash(i, 4) - 0.5) * 0.05); } }
      tarpG.translate((TX0 + TX1) / 2, 0, (TZ0 + TZ1) / 2);
      tb.raw(tarpG, [0, 0, 0], [PAL.tarp, '#2a62c4', '#3a7ae0'], { amt: 0.6, shade: 0.25 });
      const tarp = tb.mesh(); tarp.material = new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 0.5, side: THREE.DoubleSide }); scene.add(tarp);

      // ---------------- luz de trabalho: lanterna pendurada (balança) + preenchimento baixo
      const LPOS = [-2.6, 1.55, -0.7], HANG = 0.55;
      const lan = LP.lantern(S, LPOS, { power: 26, hang: HANG });
      const lanPivot = new THREE.Group(); lanPivot.position.set(LPOS[0], LPOS[1] + HANG + 0.16, LPOS[2]); scene.add(lanPivot);
      lanPivot.add(lan.g); lan.g.position.set(0, -HANG - 0.16, 0);
      const fill = new THREE.PointLight('#ffcf9a', 9, 0, 2); fill.position.set(1.2, -2.2, 0.8); scene.add(fill);
      const fill2 = new THREE.PointLight('#ffd8b0', 5, 0, 2); fill2.position.set(-2.0, -1.6, 1.4); scene.add(fill2);
      const rul = LP.ruler(3, { width: 0.16 }); rul.position.set(1.8, 0.9, -2.48); scene.add(rul);
      const rulY = K.track([[12.0, 0.9], [12.6, 0.02, 'out']]);

      // ---------------- arqueóloga ajoelhada no fundo, com colher de pedreiro
      const SC = 1.32, FLOOR = -3.0;
      const dig = LP.figure({ coat: PAL.coatY, seed: 55, skin: PAL.skinB });
      dig.g.scale.setScalar(SC); dig.g.position.set(-1.0, FLOOR - 0.55, -0.8); dig.g.rotation.set(0.35, 0.55, 0, 'YXZ');
      dig.armL.rotation.x = -0.5;
      { const tw = B(56); tw.cyl(0.02, 0.02, 0.18, 5, [0.0, -0.75, 0.05], PAL.wood); tw.box(0.1, 0.01, 0.16, [0, -0.86, 0.14], PAL.iron); dig.armR.add(tw.mesh()); }
      dig.g.traverse((o) => { if (o.isMesh) o.castShadow = true; }); scene.add(dig.g);
      K.spot(S, { pos: [-1.0, 5, -6], target: [-0.9, -2.8, -0.8], color: '#a9c4ff', power: 120, angle: 0.4, penumbra: 0.7, soft: 0.4, mapSize: 1024, far: 20 });
      // pá de terra mexida em volta dela
      { const sp = B(57), r = K.rng(57); for (let i = 0; i < 14; i++) sp.ico(0.06 + r() * 0.08, 0, [-1.0 + (r() - 0.5) * 1.4, FLOOR + 0.02, -0.3 + (r() - 0.5) * 1.0], ['#5a3a28', '#6a4630', '#4a3022'], { amt: 1 }); scene.add(sp.mesh()); }

      // ---------------- 3 arqueólogos de capa chegando pela direita, contraluz fria
      const crew = [
        { p: [-1.6, 0, 3.15], ry: Math.PI + 0.25, coat: PAL.coatY, pose: 'point', d: 0.0 },
        { p: [1.4, 0, 3.05], ry: Math.PI - 0.15, coat: PAL.coatO, pose: 'shovel', d: 0.25 },
        { p: [4.35, 0, 0.4], ry: -Math.PI / 2 - 0.2, coat: PAL.coatY, pose: 'note', d: 0.5 },
      ];
      const W0 = 2.9, W1 = 5.4, WALK = [5.2, 0, 0.7];
      crew.forEach((c, i) => {
        const f = LP.figure({ coat: c.coat, seed: 50 + i, skin: PAL.skinB });
        f.g.scale.setScalar(SC);
        if (c.pose === 'shovel') { const sb = B(60); sb.cyl(0.025, 0.025, 1.5, 5, [0.15, 0.85, 0.32], '#8a6a4a', { rot: [0.25, 0, 0], amt: 0.3 }); sb.box(0.26, 0.32, 0.03, [0.15, 0.16, 0.5], '#6a7078', { amt: 0.3 }); f.g.add(sb.mesh()); }
        if (c.pose === 'note') { const nb = B(61); nb.box(0.3, 0.02, 0.4, [0, 1.0, 0.4], PAL.paper, { amt: 0.2 }); f.g.add(nb.mesh()); }
        f.g.traverse((o) => { if (o.isMesh) o.castShadow = true; });
        scene.add(f.g); c.f = f;
        c.pose0 = c.pose === 'point' ? [0, -1.25] : c.pose === 'shovel' ? [-0.6, -0.35] : [-0.9, -0.8];
      });
      const poseCrew = (t) => {
        crew.forEach((c, i) => {
          const a = W0 + c.d, b = W1 + c.d * 0.6;
          const u = K.clamp((t - a) / (b - a)), ue = K.ease.out ? K.ease.out(u) : 1 - (1 - u) * (1 - u);
          const x = c.p[0] + WALK[0] * (1 - ue), z = c.p[2] + WALK[2] * (1 - ue);
          const walking = u < 1 ? Math.min(1, (1 - u) * 4) : 0, ph = (t - a) * 9.5;
          c.f.g.position.set(x, Math.abs(Math.sin(ph)) * 0.05 * walking, z);
          const turn = K.smooth(0.7, 1, u);
          c.f.g.rotation.y = K.lerp(-Math.PI / 2, c.ry, turn) + (t > b ? Math.sin(t * 0.7 + i) * 0.04 : 0);
          const sw = Math.sin(ph) * 0.55 * walking;
          c.f.armL.rotation.x = K.lerp(sw, c.pose0[0], 1 - walking);
          c.f.armR.rotation.x = K.lerp(-sw, c.pose0[1], 1 - walking) + (c.pose === 'point' ? Math.sin(t * 1.3) * 0.04 * (1 - walking) : 0);
        });
      };
      K.spot(S, { pos: [1, 7.5, -9], target: [0.8, 1.2, 2.6], color: '#a9c4ff', power: 520, angle: 0.42, penumbra: 0.7, soft: 0.4, mapSize: 2048, far: 30 });
      const edge = new THREE.PointLight('#ffc890', 30, 0, 2); edge.position.set(0.5, 2.6, 6.5); scene.add(edge);

      // ---------------- mesa com a planta antiga molhada (a "marca")
      { const tb2 = B(43);
        tb2.box(1.5, 0.05, 1.15, [MAPC[0], MAPC[1] - 0.03, MAPC[2]], [PAL.wood, '#4a2e1e', '#5a3a26'], { amt: 0.4 });
        for (const [dx, dz] of [[-0.68, -0.5], [0.68, -0.5], [-0.68, 0.5], [0.68, 0.5]]) tb2.box(0.05, MAPC[1] - 0.05, 0.05, [MAPC[0] + dx, (MAPC[1] - 0.05) / 2, MAPC[2] + dz], PAL.iron, { amt: 0.2 });
        const tm = tb2.mesh(); tm.receiveShadow = true; scene.add(tm); }
      const mapTex = K.canvasTex(2048, 1536, (c, w, h) => {
        const R = K.rng(1786);
        const g = c.createRadialGradient(w / 2, h / 2, h * 0.2, w / 2, h / 2, w * 0.7); g.addColorStop(0, '#ecd9ae'); g.addColorStop(1, '#c9a76e');
        c.fillStyle = g; c.fillRect(0, 0, w, h);
        for (let i = 0; i < 1800; i++) { c.fillStyle = `rgba(120,80,40,${R() * 0.06})`; c.beginPath(); c.arc(R() * w, R() * h, 2 + R() * 18, 0, 7); c.fill(); }
        const ink = 'rgba(70,42,20,0.85)'; c.strokeStyle = ink; c.fillStyle = ink; c.lineCap = 'round';
        c.lineWidth = 6; c.strokeRect(40, 40, w - 80, h - 80); c.lineWidth = 2; c.strokeRect(58, 58, w - 116, h - 116);
        c.lineWidth = 3; c.beginPath(); c.moveTo(560, 58); for (let y = 58; y <= h - 58; y += 40) c.lineTo(520 + Math.sin(y * 0.01) * 70 + R() * 14, y); c.stroke();
        c.lineWidth = 1.2; for (let y = 80; y < h - 70; y += 14) { c.beginPath(); c.moveTo(70, y); c.lineTo(470 + Math.sin(y * 0.01) * 70, y); c.globalAlpha = 0.35; c.stroke(); } c.globalAlpha = 1;
        for (let y = 70; y < h - 70; y += 10) { const x = 700 + Math.sin(y * 0.008) * 60; c.lineWidth = 1.5; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 26, y + 6); c.stroke(); }
        for (let gy = 0; gy < 8; gy++) for (let gx = 0; gx < 7; gx++) {
          const x = 820 + gx * 150 + R() * 10, y = 110 + gy * 135 + R() * 10, ww = 100 + R() * 30, hh = 85 + R() * 25;
          if (gx > 4 && gy > 4) continue;
          c.lineWidth = 2.4; c.strokeRect(x, y, ww, hh); c.lineWidth = 0.8; c.globalAlpha = 0.5;
          for (let k = 8; k < ww + hh; k += 9) { c.beginPath(); c.moveTo(x + Math.min(k, ww), y + Math.max(0, k - ww)); c.lineTo(x + Math.max(0, k - hh), y + Math.min(k, hh)); c.stroke(); }
          c.globalAlpha = 1;
        }
        for (const [x, y] of [[900, 250], [1210, 520], [1500, 300], [1050, 900]]) { c.lineWidth = 2; c.strokeRect(x, y, 34, 50); c.beginPath(); c.moveTo(x + 17, y - 4); c.lineTo(x + 17, y - 28); c.moveTo(x + 7, y - 18); c.lineTo(x + 27, y - 18); c.stroke(); }
        for (let i = 0; i < 26; i++) { const x = 1560 + R() * 380, y = 860 + R() * 560; if (Math.hypot(x - 1772, y - 1186) < 110) continue; c.lineWidth = 1.6; c.beginPath(); c.arc(x, y, 9 + R() * 5, 0, 7); c.stroke(); c.beginPath(); c.moveTo(x, y + 10); c.lineTo(x, y + 20); c.stroke(); }
        c.setLineDash([14, 10]); c.lineWidth = 2; c.beginPath(); c.moveTo(1500, 820); c.bezierCurveTo(1650, 1000, 1600, 1200, 1900, 1440); c.stroke(); c.setLineDash([]);
        const mx = 1772, my = 1186; c.strokeStyle = 'rgba(55,30,12,0.95)'; c.lineWidth = 5;
        c.beginPath(); c.moveTo(mx, my - 34); c.lineTo(mx, my + 34); c.moveTo(mx - 22, my - 12); c.lineTo(mx + 22, my - 12); c.stroke();
        c.lineWidth = 2; c.strokeStyle = ink; const rx = 1840, ry = 220; c.beginPath(); c.arc(rx, ry, 60, 0, 7); c.stroke(); c.beginPath(); c.moveTo(rx, ry - 90); c.lineTo(rx + 14, ry); c.lineTo(rx, ry + 90); c.lineTo(rx - 14, ry); c.closePath(); c.stroke();
        for (let i = 0; i < 60; i++) { const e = R() < 0.5; c.fillStyle = `rgba(110,70,30,${0.05 + R() * 0.08})`; c.beginPath(); c.arc(e ? (R() < 0.5 ? R() * 90 : w - R() * 90) : R() * w, e ? R() * h : (R() < 0.5 ? R() * 90 : h - R() * 90), 20 + R() * 50, 0, 7); c.fill(); }
        // manchas de chuva (papel molhado)
        for (let i = 0; i < 140; i++) { c.fillStyle = `rgba(90,60,30,${0.05 + R() * 0.07})`; c.beginPath(); c.arc(R() * w, R() * h, 4 + R() * 14, 0, 7); c.fill(); }
      });
      mapTex.anisotropy = 8;
      { const geo = new THREE.PlaneGeometry(MW, MH, 16, 12); geo.rotateX(-Math.PI / 2);
        const pa = geo.attributes.position, rr = K.rng(4);
        for (let i = 0; i < pa.count; i++) { const x = pa.getX(i); pa.setY(i, 0.003 + Math.abs(Math.sin(x * 5.2)) * 0.004 + rr() * 0.0015); }
        const paper = new THREE.Mesh(geo.toNonIndexed(), new THREE.MeshStandardMaterial({ map: mapTex, roughness: 0.72, metalness: 0.0, color: '#d8ccb8', flatShading: true }));
        paper.position.set(MAPC[0], MAPC[1], MAPC[2]); paper.receiveShadow = true; scene.add(paper); }
      // a cruz acende (tinta quente) — duas barrinhas emissivas sobre o traço do mapa
      const crossMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(0, 0, 0), transparent: true, opacity: 0, depthWrite: false, toneMapped: true });
      const cg = new THREE.Group(); cg.position.set(CROSS[0], CROSS[1] + 0.004, CROSS[2]); scene.add(cg);
      { const v = new THREE.Mesh(new THREE.BoxGeometry(0.008, 0.0005, 0.044), crossMat); cg.add(v);
        const hz = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.0005, 0.008), crossMat); hz.position.z = -12 / 1536 * MH; cg.add(hz); }
      const mapLight = new THREE.PointLight('#ffc890', 0.7, 0, 2); mapLight.position.set(MAPC[0] + 0.5, MAPC[1] + 0.8, MAPC[2] - 0.4); scene.add(mapLight);
      const crossLight = new THREE.PointLight('#ffb060', 0, 0, 2); crossLight.position.set(CROSS[0], CROSS[1] + 0.06, CROSS[2]); scene.add(crossLight);
      const glowK = K.track([[32.45, 0], [32.75, 1, 'out'], [34.2, 0.75], [DUR, 0.7]]);

      // ---------------- prédios antigos dos lados e cidade descendo até a baía
      const bld = B(70), glow = B(71);
      let z = -19;
      for (let i = 0; z < 13; i++) { const d = 5 + K.hash(i, 1) * 3, h = 7 + Math.floor(K.hash(i, 2) * 3) * 3; building(bld, -20.5, z + d / 2, 8, d, h, 'x', 100 + i, glow); z += d + 0.2; }
      z = -19;
      for (let i = 0; z < 13; i++) { const d = 5 + K.hash(i, 5) * 3, h = 7 + Math.floor(K.hash(i, 6) * 3) * 3; building(bld, 20.5, z + d / 2, 8, d, h, '-x', 200 + i, glow); z += d + 0.2; }
      // fundo atrás do plano rente (+z): mais casario, para não ter vazio na volta da câmera
      for (let i = -4; i <= 4; i++) { const w = 7, h = 7 + Math.floor(K.hash(i, 12) * 3) * 3; building(bld, i * 7.4, 22, w, 6, h, '-x', 400 + i, glow); }
      bld.box(9, 11, 12, [-27, 5.5, -25], PAL.whitewash, { amt: 0.4 });
      bld.cone(7.5, 3, 4, [-27, 12.5, -25], PAL.roof, { rot: [0, Math.PI / 4, 0], scale: [0.9, 1, 1.2] });
      for (const tx of [-30, -24]) { bld.box(3, 17, 3, [tx, 8.5, -19.5], PAL.whitewash, { amt: 0.4 }); bld.cone(2.3, 3.2, 4, [tx, 18.6, -19.5], '#7f9aa3', { rot: [0, Math.PI / 4, 0] }); glow.box(0.9, 1.6, 0.1, [tx, 13.5, -17.95], '#ffd48a', { shade: 0 }); }
      const glowMat = new THREE.MeshStandardMaterial({ vertexColors: true, color: '#000', emissive: '#ffffff', emissiveIntensity: 0, flatShading: true });
      glowMat.onBeforeCompile = (sh) => { sh.fragmentShader = sh.fragmentShader.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n totalEmissiveRadiance = vColor.rgb * 2.2;'); };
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
      scene.add(LP.ground({ x0: -90, x1: 90, z0: -38, z1: -20, n: 50, m: 14, h: (x, zz) => slope(zz) - 0.6 + (K.hash(x * 0.3, zz * 0.3) - 0.5) * 0.4, col: (x, zz, y) => y > -4 ? '#3c4636' : '#4a4648', seed: 8 }));
      for (let i = -12; i <= 12; i++) {
        const x = i * 7 + K.hash(i, 40) * 2, h = 3 + K.hash(i, 41) * 3;
        const b1 = B(500 + i); b1.box(6, h, 4, [x, WATER_Y + 0.5 + h / 2, -37], [PAL.facadeA, PAL.facadeC, '#c9b8a8'], { amt: 0.5 }); scene.add(b1.mesh());
        if (K.hash(i, 42) < 0.7) glow.box(1.2, 0.8, 0.1, [x + (K.hash(i, 43) - 0.5) * 3, WATER_Y + 1.6, -34.95], ['#ffd48a', '#ffe9c0'], { shade: 0 });
      }
      const CAMHI = [5, 13, 19.8];
      for (let i = 0; i < 70; i++) {
        const u = i / 70, ang = u * 1.1;
        const x = -70 - Math.sin(ang) * 40 - u * 60 + (K.hash(i, 50) - 0.5) * 10, zz = -45 - u * 190, h = 3 + K.hash(i, 51) * 8;
        const bb = B(700 + i); bb.box(5 + K.hash(i, 52) * 4, h, 5, [x, WATER_Y + h / 2, zz], [PAL.facadeA, PAL.facadeC, '#b8a898'], { amt: 0.5 }); scene.add(bb.mesh());
        for (let k = 0; k < 3; k++) if (K.hash(i, 60 + k) < 0.65) glow.box(0.9, 0.7, 0.1, [x + (k - 1) * 1.5, WATER_Y + 1.5 + K.hash(i, 70 + k) * (h - 2), zz + 2.55], ['#ffd48a', '#ffe9c0', '#ffc070'], { shade: 0 });
        if (i % 5 === 0) LP.waterStreak(S, [x + 3, 0, zz + 3], CAMHI, { color: '#ffcf8a', len: 18, width: 1.2, n: 8, y: WATER_Y + 0.12, k: 0.4, seed: 90 + i });
      }
      scene.add(bld.mesh());
      const glowMesh = new THREE.Mesh(glow.geo(), glowMat); scene.add(glowMesh);
      for (const [x, zz] of [[-12, 0], [12, -1], [0, -14]]) {
        const pb = B(80 + x); pb.cyl(0.07, 0.09, 5.5, 6, [x, 2.75, zz], PAL.iron, { amt: 0.2 }); pb.box(0.7, 0.12, 0.3, [x + 0.3, 5.5, zz], PAL.iron, { amt: 0.2 }); scene.add(pb.mesh());
        const bulb = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.06, 0.22), LP.glowMat('#ffc070', 5)); bulb.position.set(x + 0.4, 5.43, zz); scene.add(bulb);
        const l = new THREE.PointLight('#ffb460', 28, 0, 2); l.position.set(x + 0.4, 5.2, zz); scene.add(l);
      }

      // ---------------- baía facetada que se mexe, ilha, reflexos e 4 barcos maiores balançando
      const sea = LP.ground({ x0: -260, x1: 260, z0: -330, z1: -36, n: 90, m: 70, h: () => WATER_Y, col: (x, zz) => zz > -120 ? '#1d3f5c' : '#24456a', seed: 9, mat: new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 0.22, metalness: 0.1 }) });
      scene.add(sea);
      const seaMesh = sea.isMesh ? sea : (sea.children && sea.children[0]);
      const seaPos = seaMesh && seaMesh.geometry.attributes.position, seaBase = [];
      if (seaPos) for (let i = 0; i < seaPos.count; i++) seaBase.push(seaPos.getX(i), seaPos.getZ(i), K.hash(i, 77));
      const seaAt = (x, zz, t) => WATER_Y + 0.2 * Math.sin(x * 0.11 + t * 0.9) * Math.cos(zz * 0.09 - t * 0.7) + 0.12 * Math.sin(x * 0.27 - zz * 0.21 + t * 1.6);
      scene.add(LP.ground({ x0: -260, x1: 60, z0: -300, z1: -250, n: 40, m: 6, h: (x, zz) => WATER_Y - 0.3 + Math.max(0, 6 - Math.abs(zz + 275) * 0.35) * (0.6 + K.hash(x * 0.05, 1) * 0.6), col: () => '#1e2840', seed: 10 }));
      LP.waterStreak(S, [MOON.x * 280, WATER_Y + 0.05, -300], CAMHI, { color: '#d8e4ff', len: 250, width: 9, n: 70, y: WATER_Y + 0.32, k: 0.55, seed: 3 });
      for (let i = -12; i <= 12; i += 2) LP.waterStreak(S, [i * 7 + 1, 0, -36.5], CAMHI, { color: '#ffcf8a', len: -14, width: 1.0, n: 8, y: WATER_Y + 0.32, k: 0.45, seed: 20 + i });
      const boats = [[-21, -72, 0.5], [7, -98, -0.4], [22, -66, 1.1], [-9, -140, 0.2]].map(([x, zz, ry], i) => {
        const b = B(600 + i), gl = B(620 + i);
        b.box(3, 1.1, 10, [0, 0.2, 0], ['#e8e2d4', '#c9c2b4'], { amt: 0.4 }); b.cone(1.2, 2.2, 4, [0, 0.2, 5], '#e8e2d4', { rot: [Math.PI / 2, Math.PI / 4, 0], scale: [1, 1, 0.55] });
        b.box(1.8, 1.3, 2.8, [0, 1.3, -0.8], '#f0ece0', { amt: 0.3 }); b.cyl(0.05, 0.05, 4, 4, [0, 2.6, 0.6], PAL.iron);
        gl.box(1.6, 0.5, 0.1, [0, 1.45, 0.62], '#ffd48a', { shade: 0 }); gl.ico(0.32, 0, [0, 4.65, 0.6], '#ffffff', { shade: 0 });
        gl.ico(0.26, 0, [-1.55, 0.9, 2.5], '#ff3a3a', { shade: 0 }); gl.ico(0.26, 0, [1.55, 0.9, 2.5], '#3aff7a', { shade: 0 });
        const g = new THREE.Group(); g.add(b.mesh()); g.add(new THREE.Mesh(gl.geo(), glowMat));
        g.scale.setScalar(1.6); g.position.set(x, WATER_Y, zz); g.rotation.y = ry; scene.add(g);
        LP.waterStreak(S, [x, 0, zz], CAMHI, { color: '#ffd9a0', len: 20, width: 2.0, n: 10, y: WATER_Y + 0.33, k: 0.65, seed: 40 + i });
        return { g, x, zz, ry, ph: i * 1.7 };
      });
      for (let i = 0; i < 26; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.4, 0.4), LP.glowMat('#ffd9a0', 3)); m.position.set(-240 + i * 11 + K.hash(i, 9) * 6, WATER_Y + 0.6 + K.hash(i, 8) * 1.5, -251); scene.add(m); }

      // ---------------- chuva (não cai sob a lona nem colada na lente)
      const rainN = 1100, rain = new THREE.InstancedMesh(new THREE.BoxGeometry(0.008, 0.45, 0.008), new THREE.MeshBasicMaterial({ color: '#cfd8ee', transparent: true, opacity: 0.22, depthWrite: false }), rainN);
      const rr = K.rng(9), M4 = new THREE.Matrix4(), Z4 = new THREE.Matrix4().makeScale(0, 0, 0), rpos = [];
      for (let i = 0; i < rainN; i++) rpos.push([(rr() - 0.5) * 40, rr() * 19, -12 + rr() * 38, rr()]);
      rain.frustumCulled = false; scene.add(rain);

      const camP = K.mpath(CAMK), camA = K.mpath(AIMK), focP = K.mpath(FOCK), apT = K.track(APK);
      const digK = (t) => { // colher: golpes de 10,72 a 12,4, parada seca em "nada" (12,46)
        if (t < 10.6 || t > 12.46) return t > 12.46 ? -0.55 : -0.7 + Math.sin(t * 1.3) * 0.05;
        const hits = [10.9, 11.56, 12.2]; let v = -0.7;
        for (const h of hits) { const a = t - (h - 0.22); if (a >= 0 && a < 0.45) v = -0.7 - 0.55 * Math.sin(Math.PI * Math.min(1, a / 0.22) * 0.5) * (a < 0.22 ? 1 : Math.max(0, 1 - (a - 0.22) / 0.23)); }
        return v;
      };
      const _c = new THREE.Vector3();
      return {
        update(t) {
          const p = camP(t), a = camA(t);
          K.look(camera, p, a, 44); K.focus(camera, focP(t), apT(t));
          sky.position.copy(camera.position);
          // carro, equipe, colher, régua, lanterna
          mover.position.x = carX(t); mover.visible = t > 1.4 && t < 4.8;
          poseCrew(t);
          dig.armR.rotation.x = digK(t);
          rul.position.y = rulY(t);
          lanPivot.rotation.z = Math.sin(t * 1.4) * 0.06; lanPivot.rotation.x = Math.sin(t * 1.05 + 1) * 0.04;
          // mar e barcos (só quando aparecem)
          if (seaPos && t > 15 && t < 30) {
            for (let i = 0, j = 0; i < seaPos.count; i++, j += 3) seaPos.setY(i, seaAt(seaBase[j], seaBase[j + 1], t) + (seaBase[j + 2] - 0.5) * 0.3);
            seaPos.needsUpdate = true;
            boats.forEach((b) => { b.g.position.y = seaAt(b.x, b.zz, t) + 0.15 + Math.sin(t * 1.2 + b.ph) * 0.22; b.g.rotation.set(Math.sin(t * 0.8 + b.ph) * 0.05, b.ry, Math.sin(t * 1.0 + b.ph) * 0.07, 'YXZ'); });
          }
          // cruz acesa
          const gk = glowK(t); crossMat.opacity = Math.min(1, gk * 1.4); crossMat.color.setRGB(4.0 * gk, 1.6 * gk, 0.35 * gk); crossLight.intensity = 0.12 * gk;
          // chuva
          _c.copy(camera.position);
          for (let i = 0; i < rainN; i++) {
            const r = rpos[i], y = ((r[1] - t * 9 - r[3] * 19) % 19 + 19) % 19 - 3;
            const under = r[0] > TX0 - 0.1 && r[0] < TX1 + 0.1 && r[2] > TZ0 - 0.1 && r[2] < TZ1 + 0.1 && y < HF + 0.1;
            const near = (r[0] - _c.x) ** 2 + (y - _c.y) ** 2 + (r[2] - _c.z) ** 2 < 1.4;
            const inPit = y < -0.05 && !(r[0] > -3.75 && r[0] < 3.75 && r[2] > -2.5 && r[2] < 2.5);
            if (under || near || inPit) rain.setMatrixAt(i, Z4); else { M4.makeTranslation(r[0], y, r[2]); rain.setMatrixAt(i, M4); }
          }
          rain.instanceMatrix.needsUpdate = true;
        },
        overlay(ctx, t, W, H) {
          const fs = Math.round(H * 0.056); ctx.font = `400 ${fs}px "Anton"`; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
          const shown = CAPS.filter(([t0]) => t >= t0); if (!shown.length) return;
          const n = shown.length, base = H * 0.9, gap = fs * 1.18;
          shown.forEach(([t0, txt], i) => {
            const k = K.clamp((t - t0) / 0.5), e = 1 - (1 - k) * (1 - k), last = i === n - 1;
            const y = base - (n - 1 - i) * gap + (1 - e) * fs * 0.35;
            ctx.globalAlpha = e * (last ? 1 : 0.42);
            ctx.shadowColor = 'rgba(0,0,0,0.75)'; ctx.shadowBlur = fs * 0.35; ctx.shadowOffsetY = fs * 0.05;
            ctx.fillStyle = last ? '#fff4dc' : '#e8e0d0'; ctx.fillText(txt.toUpperCase(), W / 2, y);
          });
          ctx.globalAlpha = 1; ctx.shadowBlur = 0;
        },
      };
    },

    sound(k) {
      const EV = []; window.__events = EV;
      const ev = (t, kind, note, o = {}) => EV.push(Object.assign({ t: +t.toFixed(2), kind, reason: `scene:B01@${t.toFixed(2)}`, note }, o));
      window.__leito = 'steady heavy rain at night on asphalt and a plastic tarp';
      window.__leitoEnv = [[0, 1, 0], [7.2, 1, 0], [7.8, 0.75, 1], [13, 0.75, 1], [14.5, 0.8, 0.3], [17.3, 0.55, 0], [27.8, 0.5, 0], [29.2, 0.4, 0], [DUR, 0.4, 0]];
      k.play('wind', 0, { dur: DUR, gain: 0.15 });
      // chuva sintetizada fraca (referência de nível para o leito)
      k.noise(0, { dur: DUR, color: 'pink', filter: 'highpass', f: 1800, a: 0.6, hold: DUR - 1.2, gain: 0.05, bus: 'amb' });
      // carro passando no fundo ("estacionamento")
      k.play('car', 1.6, { dur: 2.8, gain: 0.45, pan: -0.4 });
      ev(2.14, 'rumble', 'carro passando devagar no lote molhado', { som: 'a car passing slowly on a wet street at night', som_dur: 2.6, som_ganho: 2.8 });
      // passos da equipe chegando
      [3.3, 3.75, 4.2, 4.65].forEach((t, i) => k.play('slap', t, { gain: 0.7 - i * 0.05, pan: 0.5 - i * 0.1 }));
      ev(3.3, 'slap', 'passos de bota no asfalto molhado', { som: 'sint' });
      // "cemitério": batida grave e baixa
      k.play('thud', 4.44, { gain: 0.5 });
      ev(4.44, 'thud', 'pulso grave em "cemitério"', { som: 'a deep soft low boom' });
      // colher na terra
      [10.9, 11.56, 12.2].forEach((t) => { k.play('impact', t, { gain: 0.75 }); if (t < 11) { k.play('stamp', t, { gain: 0.8 }); k.play('thud', t, { gain: 0.7 }); } ev(t, 'impact', 'colher de pedreiro na terra molhada', { som: 'sint' }); });
      // régua encostada na parede ("nada")
      k.play('thud', 12.6, { gain: 0.32 }); ev(12.6, 'thud', 'régua encostada na parede de terra', { som: 'a wooden ruler tapped against a dirt wall' });
      // a cidade ao longe quando a grua sobe
      k.noise(17.3, { dur: 0.5, color: 'brown', filter: 'lowpass', f: 300, a: 0.1, gain: 0.12 });
      ev(17.3, 'ambient', 'cidade e trânsito ao longe, de noite', { som: 'distant city traffic ambience at night', som_dur: 23, som_inicio: true });
      // mergulho no mapa
      k.play('thud', 27.9, { gain: 0.35 }); ev(27.9, 'thud', 'virada para o mapa', { som: 'a soft low whoosh of wind ending in a dull thump' });
      k.play('paper', 29.15, { gain: 0.6 }); ev(29.15, 'paper', 'papel molhado da planta antiga', { som: 'wet paper unfolding' });
      // a cruz acende
      k.play('ding', 32.62, { gain: 0.35 }); ev(32.62, 'ding', 'a cruz do mapa acende', { som: 'a soft warm chime' });
      // as três perguntas
      [35.58, 37.2, 39.56].forEach((t) => { k.play('thud', t, { gain: 0.4 }); ev(t, 'thud', 'pergunta na tela', { som: 'a deep dry drum hit' }); });
    },
  };
})());
