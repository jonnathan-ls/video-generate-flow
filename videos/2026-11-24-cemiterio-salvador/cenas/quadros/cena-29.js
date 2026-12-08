// cena 29a — "quatro mil": Cemiterada, outubro de 1836. Multidão de silhuetas sem rosto, com machados e estandartes
// das irmandades, avança sobre o muro novo do Campo Santo (capela atrás). Tarde dourada; câmera baixa recuando à frente
// da multidão. O alvo é o muro; ninguém é ferido. Still no ápice (t = 6).
window.STYLE = window.registerStyle((() => {
  const { PAL, B } = LP;
  const APEX = 6;
  return {
    id: 'cemiterio-q29', name: 'Cena 29 — Quatro mil', duration: 7, fonts: [LP.FONT],
    render: { samples: 40, shutter: 0.4, tone: 'neutral', exposure: 1.0, bloom: 0.35, bloomThreshold: 1.2, vignette: 0.16, grain: 0.012, fov: 40, near: 0.2, far: 500, background: '#f2c690', shadows: true },
    build(S) {
      const { THREE, scene, camera } = S;
      const SUN = new THREE.Vector3(-0.7, 0.2, -0.55).normalize(); // contraluz dourada atrás da multidão
      K.env(S, { top: '#90aed0', horizon: '#ffcf96', bottom: '#9a8060', intensity: 0.65, panels: [{ pos: [SUN.x * 30, SUN.y * 30, SUN.z * 30], size: [10, 10], color: '#ffc27a', power: 14, round: true }, { pos: [6, 6, 20], size: [14, 8], color: '#ffe0b8', power: 2.2 }] });
      K.sun(S, { pos: [SUN.x * 60, SUN.y * 60, SUN.z * 60], target: [0, 0, -8], color: '#ffc78a', power: 4.4, size: 40, soft: 1.6, mapSize: 4096, far: 160, normalBias: 0.03 });
      K.skyLight(S, { color: '#a9bfe8', power: 0.7, size: 40, center: [0, 1, -8], mapSize: 2048, spread: 0.9 });
      scene.fog = new THREE.Fog('#f0c490', 35, 170);
      const sky = LP.sky(S, { top: '#7aa2cc', mid: '#f3c99c', low: '#f8d6a8', glowDir: [SUN.x, SUN.y, SUN.z], glowC: '#ffcf8a', glow: 0.7 });
      const N = K.noise(29);
      scene.add(LP.ground({ x0: -90, x1: 90, z0: -110, z1: 30, n: 100, m: 70, h: (x, z) => N.fbm(x * 0.05, z * 0.05) * 0.5 + Math.max(0, -z - 40) * 0.12, col: (x, z) => (Math.abs(x - 1.5 - (z - 9.5) * 0.78) < 9 ? (K.hash(x, z) < 0.5 ? '#c79e70' : '#bb926a') : (K.hash(x * 2, z) < 0.5 ? PAL.grass : PAL.meadow)), seed: 6 }));

      // ---------------- o muro novo do Campo Santo (caiado, à direita, em diagonal), portão e capela atrás
      const w = B(30);
      const WALL_Z = (x) => -4 - (x - 4) * 0.9; // diagonal
      for (let i = 0; i < 12; i++) {
        const x = 4 + i * 2.4, z = WALL_Z(x);
        if (i === 3) { w.box(0.9, 4.2, 0.9, [x - 1.2, 2.1, z + 1.1], PAL.whitewash, { amt: 0.3 }); w.box(0.9, 4.2, 0.9, [x + 1.2, 2.1, z - 1.1], PAL.whitewash, { amt: 0.3 }); w.box(0.12, 2.8, 2.6, [x, 1.4, z], PAL.iron, { rot: [0, 0.73, 0], amt: 0.2 }); continue; }
        w.box(3.35, 3.2, 0.55, [x, 1.6, z], PAL.whitewash, { rot: [0, 0.73, 0], amt: 0.35 });
        w.box(3.4, 0.22, 0.75, [x, 3.3, z], '#e3d7c0', { rot: [0, 0.73, 0], amt: 0.3 });
      }
      // capela
      w.box(7, 6.5, 11, [22, 3.25, -30], PAL.whitewash, { rot: [0, 0.73, 0], amt: 0.35 });
      w.cone(6.6, 3, 4, [22, 8, -30], PAL.roof, { rot: [0, 0.73 + Math.PI / 4, 0], scale: [0.75, 1, 1.15] });
      w.box(2.6, 10, 2.6, [17.5, 5, -25.5], PAL.whitewash, { rot: [0, 0.73, 0], amt: 0.35 }); w.cone(2, 2.6, 4, [17.5, 11.3, -25.5], PAL.roof, { rot: [0, 0.73 + Math.PI / 4, 0] });
      w.box(0.3, 1.4, 0.15, [17.5, 13.3, -25.5], PAL.iron); w.box(0.9, 0.15, 0.15, [17.5, 13.5, -25.5], PAL.iron, { rot: [0, 0.73, 0] });
      // morro com a cidade ao longe, à esquerda
      for (let i = 0; i < 18; i++) { const x = -70 + i * 6, z = -70 - K.hash(i, 1) * 12, y = Math.max(0, -z - 40) * 0.12 + 0.3, h = 3 + K.hash(i, 2) * 4; w.box(5.5, h, 5, [x, y + h / 2, z], [PAL.facadeA, PAL.facadeB, PAL.facadeD, PAL.whitewash], { amt: 0.5 }); w.cone(4, 1.3, 4, [x, y + h + 0.6, z], PAL.roof, { rot: [0, Math.PI / 4, 0], scale: [1, 1, 0.9] }); }
      scene.add(w.mesh());
      for (const [x, z, h, s] of [[-24, -30, 9, 1], [-14, -44, 8, 2], [32, -12, 8, 3], [-34, -18, 7, 4], [8, -50, 9, 5]]) { const m = new THREE.Mesh(LP.palmGeo(s, h), LP.MAT); m.position.set(x, 0, z); m.castShadow = true; scene.add(m); }

      // ---------------- a multidão (silhuetas sem rosto), vindo da esquerda/fundo em direção ao muro e à câmera
      const rr = K.rng(1836);
      const crowd = new THREE.Group(); scene.add(crowd);
      const skins = [PAL.skinA, PAL.skinB, PAL.skinC, PAL.skinB];
      const shirts = [PAL.cotton, PAL.cottonDark, '#d9c7a0', PAL.indigo, '#9c5a3c', PAL.cotton, '#e8dcc0'];
      const tool = (kind) => { const b = B(Math.floor(rr() * 1e6)); if (kind === 'axe') { b.cyl(0.03, 0.035, 1.0, 5, [0, 0.5, 0], PAL.woodLight, { amt: 0.3 }); b.box(0.06, 0.22, 0.26, [0, 0.92, 0.1], PAL.iron, { amt: 0.3 }); } return b.mesh(); };
      const banner = (c, c2) => { const b = B(Math.floor(rr() * 1e6)); b.cyl(0.03, 0.03, 3.6, 5, [0, 1.8, 0], PAL.wood, { amt: 0.3 }); b.box(0.9, 0.05, 0.05, [0, 3.45, 0], PAL.wood); b.box(0.85, 1.15, 0.04, [0, 2.8, 0], c, { amt: 0.6 }); b.box(0.1, 0.6, 0.05, [0, 2.85, 0.01], c2); b.box(0.38, 0.1, 0.05, [0, 3.0, 0.01], c2); b.box(0.85, 0.08, 0.05, [0, 2.2, 0.01], PAL.gold); return b.mesh(); };
      const bannerCols = [[PAL.redCloth, PAL.gold], ['#3b4f9a', PAL.whitewash], ['#6a3a7a', PAL.gold], [PAL.whitewash, PAL.redCloth], ['#2f6a4a', PAL.gold], [PAL.redCloth, PAL.whitewash]];
      const people = [];
      let nb = 0;
      for (let i = 0; i < 340; i++) {
        // faixa larga em diagonal: frente perto da câmera, fundo até a cidade
        const d = Math.pow(rr(), 0.8) * 52, lat = (rr() - 0.5) * (7 + d * 0.45);
        const x = 1.5 - d * 0.62 + lat * 0.8, z = 9.5 - d * 0.8 - lat * 0.6;
        if (Math.hypot(x - 7.5, z - 15.8) < 7) continue;
        const f = LP.figure({ seed: i + 7, shirt: shirts[i % shirts.length], pants: rr() < 0.5 ? PAL.cotton : '#a89070', skin: skins[i % 4], hat: rr() < 0.3 ? 'brim' : (rr() < 0.3 ? 'wrap' : null), hatC: rr() < 0.5 ? '#3a2f26' : PAL.cotton, skirt: rr() < 0.18 ? [PAL.cotton, PAL.indigo, '#e8dcc0'][i % 3] : undefined });
        f.g.position.set(x, 0, z); f.g.rotation.y = Math.atan2(0.62, 0.8) + (rr() - 0.5) * 0.4; // olhando para a frente/direita (muro)
        const s = 0.92 + rr() * 0.16; f.g.scale.setScalar(s);
        const r = rr();
        if (r < 0.32) { const a = tool('axe'); a.position.set(0, -0.85, 0.05); a.rotation.x = 0.2; f.armR.add(a); f.armR.rotation.x = -2.5 + rr() * 0.5; }
        else if (r < 0.42 && nb < 12 && d > 3) { const [c, c2] = bannerCols[nb++ % bannerCols.length]; const bm = banner(c, c2); bm.position.set(0.35, 0, 0.15); bm.rotation.y = 0.2 * (rr() - 0.5); f.g.add(bm); f.armR.rotation.x = -1.2; }
        else { f.armL.rotation.x = (rr() - 0.5) * 0.8; f.armR.rotation.x = (rr() - 0.5) * 0.8; }
        f.g.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
        crowd.add(f.g); people.push({ g: f.g, x, z, ph: rr() * 6 });
      }
      // poeira levantada pelos pés
      const dust = B(55); const dr = K.rng(5);
      for (let i = 0; i < 70; i++) { const d = dr() * 40, x = 1.5 - d * 0.62 + (dr() - 0.5) * 10, z = 9.5 - d * 0.8 + (dr() - 0.5) * 6; dust.ico(0.5 + dr() * 0.9, 0, [x, 0.3 + dr() * 0.5, z], ['#e8c9a0', '#f0d6b0'], { scale: [1.6, 0.5, 1.2], amt: 0.3 }); }
      const dm = dust.mesh(); dm.material = dm.material.clone(); dm.material.transparent = true; dm.material.opacity = 0.32; dm.material.depthWrite = false; dm.castShadow = false; scene.add(dm);

      // câmera baixa, recuando à frente da multidão (que anda em direção a ela e ao muro)
      const back = K.track([[0, 0], [APEX, 1, 'out'], [7, 1.04]]);
      return {
        update(t) {
          for (const p of people) { p.g.position.x = p.x + t * 0.5; p.g.position.z = p.z + t * 0.65; p.g.position.y = Math.abs(Math.sin((t + p.ph) * 4.8)) * 0.04; }
          const k = back(t);
          const pos = [4.5 + k * 3.0, 1.3, 12 + k * 3.8];
          K.look(camera, pos, [-2.5 + k * 3.0, 2.2, -12 + k * 3.8], 46, 0.0); K.focus(camera, [2 + k * 3.4, 1.4, 4 + k * 4.2], 0.03);
          sky.position.copy(camera.position);
        },
      };
    },
    sound() {},
  };
})());
