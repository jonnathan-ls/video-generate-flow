// terreno.js (v7): o terreno do estacionamento da Pupileira de dia para B10 (zonas E, T e Z).
// Rua, calçada, muro, carros saindo, cavaletes, encontro Iphan/Santa Casa, contorno do sítio, placa SÍTIO ARQUEOLÓGICO parafusada.
(() => {
  const QK = window.QK, { PAL, B, MAT } = QK;
  const castAll = (o) => o.traverse((m) => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });
  const carGeo = (c, seed) => {
    const cb = B(seed);
    cb.box(1.8, 0.7, 4.1, [0, 0.55, 0], c, { amt: 0.4 });
    cb.box(1.6, 0.6, 2.2, [0, 1.15, -0.2], c, { amt: 0.4 });
    cb.box(1.62, 0.45, 2.0, [0, 1.17, -0.2], '#2a3446', { amt: 0.2 });
    for (const [wx, wz] of [[-0.9, 1.3], [0.9, 1.3], [-0.9, -1.3], [0.9, -1.3]]) {
      cb.cyl(0.34, 0.34, 0.25, 7, [wx, 0.34, wz], '#1a1a1e', { rot: [0, 0, Math.PI / 2], amt: 0.2 });
    }
    return cb.geo();
  };
  const houseGeos = () => [PAL.facadeA, PAL.facadeB, PAL.facadeC, PAL.facadeD, '#e6b9b0', PAL.whitewash].map((c, i) => {
    const b = B(60 + i);
    b.box(1, 1, 1, [0, 0.5, 0], c, { amt: 0.5 });
    for (let fy = 0.28; fy < 0.9; fy += 0.3) for (const fx of [-0.25, 0.25]) b.box(0.14, 0.14, 0.02, [fx, fy, 0.51], '#4a3a30', { amt: 0.2 });
    b.cone(0.78, 0.35, 4, [0, 1.17, 0], PAL.roof, { rot: [0, Math.PI / 4, 0], scale: [1, 1, 0.9] });
    return b.geo();
  });
  const signTex = () => K.canvasTex(1024, 600, (c, w, h) => {
    c.fillStyle = '#1f4a7a'; c.fillRect(0, 0, w, h);
    c.strokeStyle = '#f3ecdc'; c.lineWidth = 14; c.strokeRect(24, 24, w - 48, h - 48);
    c.fillStyle = '#f3ecdc'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.letterSpacing = '3px';
    c.font = '400 185px "Anton"'; c.fillText('SÍTIO', w / 2, 150);
    c.font = '400 132px "Anton"'; c.fillText('ARQUEOLÓGICO', w / 2, 315);
    c.fillStyle = '#f2c86b'; c.font = '600 34px "Inter"'; c.fillText('CAMPO DA PÓLVORA · IPHAN / SANTA CASA', w / 2, 445);
    c.fillStyle = 'rgba(243,236,220,0.65)'; c.fillRect(210, 505, w - 420, 10);
  });

  function lot(S, parent, o = {}) {
    const THREE = S.THREE, g = new THREE.Group(); parent.add(g);
    g.add(QK.ground({ x0: -140, x1: 140, z0: -100, z1: 100, n: 56, m: 40, h: () => -0.02, col: () => '#b4b49a', seed: 8 }));
    const b = B(500);
    b.box(280, 0.08, 7, [0, 0.04, 16], '#4b505b', { amt: 0.25, shade: 0.04 });
    b.box(280, 0.1, 5, [0, 0.05, 10], '#d2cdc0', { amt: 0.2, shade: 0.04 });
    b.box(40, 0.1, 19.2, [0, 0.05, -2.4], '#4b505b', { amt: 0.25, shade: 0.04 });
    for (let i = -7; i <= 7; i++) for (const rz of [-10, -6.2, -2.4]) b.box(0.14, 0.02, 3.4, [i * 2.6, 0.11, rz], PAL.stripe, { amt: 0.05, shade: 0 });
    for (let x = -100; x < 100; x += 6) b.box(2.4, 0.02, 0.16, [x, 0.09, 16], '#e8e0b0', { amt: 0.05, shade: 0 });
    for (const s of [-1, 1]) {
      b.box(17.6, 1.1, 0.3, [s * 11.2, 0.55, 7.2], PAL.whitewash, { amt: 0.3 });
      b.box(17.8, 0.12, 0.42, [s * 11.2, 1.16, 7.2], '#d8c8a0', { amt: 0.2 });
      b.box(0.45, 1.6, 0.45, [s * 2.6, 0.8, 7.2], PAL.whitewash, { amt: 0.3 });
      b.box(0.3, 1.1, 19.2, [s * 20, 0.55, -2.4], PAL.whitewash, { amt: 0.3 });
    }
    b.box(40, 1.1, 0.3, [0, 0.55, -12], PAL.whitewash, { amt: 0.3 });
    const base = b.mesh(); base.castShadow = false; castAll(base); g.add(base);

    // Árvores e casario em volta
    for (const [x, z, s, c] of [[-13.5, 9.8, 1.0, '#74a857'], [14, 9.8, 1.1, '#5d9160'], [-26, 9.6, 1.2, '#86ad5c'], [27, 9.6, 1.0, '#74a857'], [-17.5, -9.5, 1.1, '#5d9160'], [17.5, -9.5, 1.0, '#74a857']]) {
      const m = new THREE.Mesh(QK.treeGeo(Math.round(x * 7), c, s * 1.3), MAT); m.position.set(x, 0, z); castAll(m); g.add(m);
    }
    const hv = houseGeos(), list = [];
    const row = (z, x0, dx, n, hh, sh) => {
      for (let i = 0; i < n; i++) {
        const x = x0 + i * dx + (K.hash(i, z) - 0.5) * 1.2;
        list.push({ x, z: z + (K.hash(i, 3) - 0.5) * 2, w: 6.2 + K.hash(i, 5) * 2.2, h: hh + K.hash(i, 7) * 5 + sh, d: 6 + K.hash(i, 9) * 2, v: (((i + Math.round(z)) % 6) + 6) % 6 });
      }
    };
    row(-18, -95, 9.6, 21, 4.5, 0); row(-32, -90, 9.6, 20, 6, 1); row(-47, -96, 9.6, 21, 7, 2); row(50, -95, 9.8, 20, 5, 0);
    for (const s of [-1, 1]) for (let i = 0; i < 6; i++) list.push({ x: s * (27 + i * 9.4), z: -1 - K.hash(i, 21) * 5, w: 6.4, h: 4.5 + K.hash(i, 23) * 4, d: 6.5, v: (i + (s > 0 ? 2 : 0)) % 6 });
    const cnt = new Array(6).fill(0); list.forEach((h) => cnt[h.v]++);
    const mI = hv.map((geo, v) => { const m = new THREE.InstancedMesh(geo, MAT, Math.max(1, cnt[v])); m.count = cnt[v]; m.castShadow = true; m.receiveShadow = true; m.frustumCulled = false; g.add(m); return m; }), c2 = new Array(6).fill(0);
    for (const h of list) K.place(mI[h.v], c2[h.v]++, [h.x, 0, h.z], null, [h.w, h.h, h.d]);
    mI.forEach((m) => { m.instanceMatrix.needsUpdate = true; });

    // Postes de luz
    {
      const pb = B(510);
      for (const x of [-34, -17, 22, 38]) {
        pb.cyl(0.08, 0.1, 6.2, 6, [x, 3.1, 12.8], PAL.iron, { amt: 0.2 });
        pb.box(1.2, 0.12, 0.3, [x + 0.5, 6.2, 12.8], PAL.iron, { amt: 0.2 });
      }
      const m = pb.mesh(); castAll(m); g.add(m);
    }

    // Perímetro luminoso do sítio arqueológico (acende em "registrado como sítio arqueológico")
    const perimMat = new THREE.MeshStandardMaterial({ color: '#000', emissive: '#ffcf70', emissiveIntensity: 0, flatShading: true, transparent: true, opacity: 0 });
    const perimG = new THREE.Group(); g.add(perimG);
    {
      const bars = [[39.6, 0.16, 0.35, 0, 0.16, -11.7], [39.6, 0.16, 0.35, 0, 0.16, 6.9], [0.35, 0.16, 18.8, -19.7, 0.16, -2.4], [0.35, 0.16, 18.8, 19.7, 0.16, -2.4]];
      bars.forEach(([w, h, d, x, y, z]) => {
        const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), perimMat);
        m.position.set(x, y, z); perimG.add(m);
      });
    }

    // Carros saindo
    const carCols = ['#b83a3a', '#d8dce4', '#3a5ab8'];
    const cars = carCols.map((c, i) => { const m = new THREE.Mesh(carGeo(c, 20 + i), MAT); castAll(m); g.add(m); return m; });
    const carT = o.tCar || [8.4, 9.2, 10.0], carX = [-1.2, 0.3, 1.2], carSide = [1, -1, 1];

    // Cavaletes fechando a entrada
    const cav = (() => {
      const cb = B(520);
      for (const sx of [-1.05, 1.05]) for (const sz of [-1, 1]) cb.box(0.09, 1.05, 0.09, [sx, 0.5, sz * 0.22], '#d8d2c0', { amt: 0.3, rot: [-sz * 0.22, 0, 0] });
      for (const y of [0.88, 0.58]) for (let i = 0; i < 8; i++) cb.box(2.7 / 8 + 0.01, 0.2, 0.06, [-1.35 + (i + 0.5) * 2.7 / 8, y, 0.0], i % 2 ? '#f4f0e6' : '#e8452f', { amt: 0.15 });
      return cb.geo();
    })();
    const cavL = new THREE.Mesh(cav, MAT), cavR = new THREE.Mesh(cav, MAT); castAll(cavL); castAll(cavR); g.add(cavL, cavR);
    const tBar = o.tBar || [10.2, 11.1, 10.45, 11.35];

    // Placa SÍTIO ARQUEOLÓGICO + 4 parafusos
    const SX = -7.0, SZ = 9.5;
    const sign = new THREE.Group(); sign.position.set(SX, 0, SZ); g.add(sign);
    {
      const pb = B(530);
      for (const sx of [-1.25, 1.25]) pb.cyl(0.07, 0.08, 3.4, 6, [sx, 1.7, -0.12], PAL.iron, { amt: 0.2 });
      const pm = pb.mesh(); castAll(pm); sign.add(pm);
    }
    const board = new THREE.Group(); sign.add(board);
    {
      const bb = B(531); bb.box(3.3, 1.95, 0.14, [0, 2.25, 0], '#2b2f38', { amt: 0.2 });
      const bm = bb.mesh(); castAll(bm); board.add(bm);
      const tex = signTex();
      const pl = new THREE.Mesh(new THREE.PlaneGeometry(3.14, 1.84), new THREE.MeshStandardMaterial({ map: tex, emissiveMap: tex, emissive: '#ffffff', emissiveIntensity: 0.24, roughness: 0.8 }));
      pl.position.set(0, 2.25, 0.075); board.add(pl);
    }
    const screwM = new THREE.MeshStandardMaterial({ color: '#c8ccd2', metalness: 0.5, roughness: 0.4, flatShading: true });
    const tSign = o.tSign != null ? o.tSign : 15.8;
    const tScrew = o.tScrew || [16.55, 16.90, 17.25, 17.60];
    const tPerim = o.tPerim != null ? o.tPerim : 14.2;
    const screws = [[-1.45, 1.5], [1.45, 1.5], [-1.45, 3.0], [1.45, 3.0]].map(([x, y]) => {
      const m = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.05, 6), screwM);
      m.rotation.x = Math.PI / 2; m.position.set(x, y, 0.1); board.add(m); return m;
    });

    // Pessoas: trabalhadores dos cavaletes, grupos do acordo Iphan + Santa Casa, instaladores da placa
    const mk = (seed, shirt, pants, extra = {}) => {
      const f = QK.figure(Object.assign({ shirt, pants, skin: [PAL.skinA, PAL.skinB, PAL.skinC][seed % 3], seed: 600 + seed }, extra));
      castAll(f.g); g.add(f.g); return f;
    };
    const wDrill = mk(1, '#f3b01a', '#3a3a46'), wHold = mk(2, '#e8892a', '#4a5a86');
    const gA = [mk(3, '#4a5a86', '#2f3a4a'), mk(4, '#f3ecdc', '#7a5a40', { hat: 'brim', hatC: '#d6c9ae' }), mk(5, '#2e8f9c', '#3a3a46')];
    const gB = [mk(6, '#b8493a', '#2f3a4a'), mk(7, '#f3ecdc', '#f3ecdc', { skirt: '#f3ecdc', hat: 'wrap', hatC: '#f3ecdc' }), mk(8, '#7a4a86', '#3a3a46')];
    const wl = mk(9, '#f3b01a', '#3a3a46'), wr = mk(10, '#e8892a', '#4a5a86');

    const tMeet = o.tMeet != null ? o.tMeet : 9.15;
    const out = {
      g, SX, SZ, parkedCars: cars,
      update(te) {
        // Carros saem pela entrada e viram na rua
        cars.forEach((m, i) => {
          const k = te - carT[i], x = carX[i];
          m.visible = k > -0.01 && k < 4.6;
          if (!m.visible) return;
          const kz = K.clamp(k / 1.55), turn = K.clamp((k - 1.45) / 0.7), along = Math.max(0, k - 1.65);
          const z = K.lerp(-3, 15.6, K.ease.inOut(kz));
          const sd = carSide[i];
          m.position.set(x + sd * (along * along * 3.4 + K.ease.inOut(turn) * 3.0), 0.1, z + K.ease.inOut(turn) * 0.3);
          m.rotation.y = sd * Math.PI / 2 * K.ease.inOut(turn);
        });
        // Cavaletes fechando a entrada
        const kL = K.ease.out(K.clamp((te - tBar[0]) / (tBar[1] - tBar[0])));
        const kR = K.ease.outBack(K.clamp((te - tBar[2]) / (tBar[3] - tBar[2])), 1.3);
        cavL.position.set(K.lerp(-13, -1.3, kL), 0.1, 7.9);
        cavR.position.set(K.lerp(13, 1.3, kR), 0.1, 7.9);
        const walkOut = K.clamp((te - (tBar[3] + 0.15)) / 2.2);
        wl.g.visible = wr.g.visible = te > tBar[0] - 0.6 && te < tBar[3] + 2.5;
        wl.g.position.set(cavL.position.x - 1.7 - walkOut * 12, Math.abs(Math.sin(te * 6)) * 0.03, 8.9);
        wr.g.position.set(cavR.position.x + 1.7 + walkOut * 12, Math.abs(Math.sin(te * 6 + 1)) * 0.03, 8.9);
        wl.g.rotation.y = walkOut < 0.02 ? Math.PI / 2 : -Math.PI / 2;
        wr.g.rotation.y = walkOut < 0.02 ? -Math.PI / 2 : Math.PI / 2;
        for (const w of [wl, wr]) { const a = walkOut < 0.02 ? -1.15 : -0.2; w.armL.rotation.x = a; w.armR.rotation.x = a; }

        // Acordo Iphan + Santa Casa
        const vis = te > tMeet - 0.1 && te < tMeet + 6.4;
        [[gA, -1], [gB, 1]].forEach(([grp, sd], gi) => grp.forEach((f, i) => {
          f.g.visible = vis; if (!vis) return;
          const kIn = K.ease.out(K.clamp((te - tMeet) / 1.4));
          const leave = Math.max(0, te - (tMeet + 3.4));
          const x0 = 9 + i * 1.2, x1 = 0.62 + i * 1.0;
          const x = sd * (K.lerp(x0, x1, kIn) + leave * leave * 1.4 + Math.max(0, leave - 0.4) * 2.2);
          f.g.position.set(x, Math.abs(Math.sin(te * 5 + i * 2 + gi)) * 0.03 * (kIn < 0.98 || leave > 0 ? 1 : 0.2), 12.2 - (gi ? 0.48 : 0) + (i ? (gi ? -1 : 1) * 0.6 * i : 0));
          f.g.rotation.y = leave > 0.35 ? (sd > 0 ? Math.PI / 2 : -Math.PI / 2) : (sd > 0 ? -Math.PI / 2 : Math.PI / 2);
          const shake = i === 0 ? K.smooth(tMeet + 1.5, tMeet + 1.8, te) * (1 - K.smooth(tMeet + 3.0, tMeet + 3.3, te)) : 0;
          f.armR.rotation.x = -0.15 - 1.3 * shake - 0.12 * Math.sin(te * 1.7 + i);
          f.armL.rotation.x = -0.18 - 0.1 * Math.sin(te * 1.3 + i);
        }));

        // Contorno luminoso do sítio arqueológico
        const pk = K.smooth(tPerim, tPerim + 1.0, te) * (te > 40 ? 0.35 : 0.85);
        perimG.visible = pk > 0.01;
        perimMat.opacity = pk;
        perimMat.emissiveIntensity = 2.4 * pk;

        // Placa SÍTIO ARQUEOLÓGICO desce e é parafusada
        const ks = K.clamp((te - tSign) / 0.52);
        sign.visible = te > tSign - 0.02;
        board.position.y = (1 - K.ease.outBack(ks, 1.4)) * 2.3;
        screws.forEach((m, i) => {
          const k = te - tScrew[i];
          m.visible = k > -0.01 && sign.visible;
          m.rotation.y = Math.min(k, 0.35) * 40;
          m.position.z = 0.1 + 0.05 * (1 - K.clamp(k / 0.35));
        });
        const wv = te > tSign - 1.1 && te < tScrew[3] + 2.6;
        const walkIn = K.clamp((te - (tSign - 1.1)) / 0.9);
        const walkAway = K.clamp((te - (tScrew[3] + 0.45)) / 2.0);
        wDrill.g.visible = wHold.g.visible = wv;
        wDrill.g.position.set(SX - 2.3 - 6 * (1 - K.ease.out(walkIn)) - walkAway * 13, Math.abs(Math.sin(te * 6)) * 0.03 * (1 - walkIn * 0.8), SZ + 0.7 - walkAway * 1.7);
        wDrill.g.rotation.y = walkAway > 0.02 ? -Math.PI / 2 : Math.PI / 2;
        wHold.g.position.set(SX + 2.3 + 6 * (1 - K.ease.out(walkIn)) + walkAway * 13, Math.abs(Math.sin(te * 6 + 1)) * 0.03 * (1 - walkIn * 0.8), SZ + 0.7 - walkAway * 1.7);
        wHold.g.rotation.y = walkAway > 0.02 ? Math.PI / 2 : -Math.PI / 2;
        const busy = te > tScrew[0] - 0.25 && te < tScrew[3] + 0.35;
        wDrill.armR.rotation.x = busy ? -1.2 + 0.12 * Math.sin(te * 40) : -0.25;
        wDrill.armL.rotation.x = busy ? -0.9 : -0.2;
        wHold.armR.rotation.x = wHold.armL.rotation.x = walkAway > 0.02 ? -0.2 : -1.0;
      },
    };
    return out;
  }
  window.QT = { lot, carGeo, houseGeos, castAll };
})();
