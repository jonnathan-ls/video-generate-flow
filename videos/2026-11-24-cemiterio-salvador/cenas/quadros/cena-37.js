// cena 37a — "estacionamento": corte lateral de dia. Em cima, o retângulo cinza do estacionamento com faixas brancas
// (a última sendo pintada a rolo) e carros chegando; embaixo, as 4 camadas (asfalto, entulho ocre, areia clara, terra
// escura) e, no fundo, contornos de covas. Câmera desliza de lado. Still no ápice (t = 5).
window.STYLE = window.registerStyle((() => {
  const { PAL, B } = LP;
  const APEX = 5;
  return {
    id: 'cemiterio-q37', name: 'Cena 37 — Estacionamento', duration: 6, fonts: [LP.FONT],
    render: { samples: 40, shutter: 0.3, tone: 'neutral', exposure: 1.0, bloom: 0.2, bloomThreshold: 1.4, vignette: 0.12, grain: 0.01, fov: 36, near: 0.2, far: 500, background: '#cfe2f2', shadows: true },
    build(S) {
      const { THREE, scene, camera } = S;
      const SUN = new THREE.Vector3(0.45, 0.8, 0.5).normalize();
      K.env(S, { top: '#8cb6e0', horizon: '#e6eef4', bottom: '#8c8070', intensity: 0.75, panels: [{ pos: [0, 6, 30], size: [30, 10], color: '#ffffff', power: 1.6 }] });
      K.sun(S, { pos: [SUN.x * 60, SUN.y * 60, SUN.z * 60], target: [0, -1, -4], color: '#fff2dc', power: 3.6, size: 34, soft: 1.2, mapSize: 4096, far: 160, normalBias: 0.03 });
      K.skyLight(S, { color: '#b8d0ee', power: 0.9, size: 34, center: [0, 0, -4], mapSize: 2048, spread: 0.9 });
      scene.fog = new THREE.Fog('#dbe7f0', 50, 220);
      const sky = LP.sky(S, { top: '#6fa3d6', mid: '#bcd7ee', low: '#e4eef5', glowDir: [SUN.x, SUN.y, SUN.z], glowC: '#ffffff', glow: 0.2 });

      // ---------------- o bloco em corte (face cortada em z = 0, voltada para a câmera)
      const X0 = -16, X1 = 16, ZB = -12;
      const b = B(37), rr = K.rng(37);
      for (const L of LP.LAYERS) {
        const h = L.y0 - L.y1, yc = (L.y0 + L.y1) / 2;
        // a face em pedaços, para ter facetas e variação de tom
        const n = 16;
        for (let i = 0; i < n; i++) { const w = (X1 - X0) / n; b.box(w * 1.02, h, 0.6, [X0 + (i + 0.5) * w, yc, -0.3], [L.col, LP.tone ? L.col : L.col], { amt: 0.55, jit: L.name === 'asfalto' ? 0.01 : 0.05, seg: 2 }); }
        b.box(X1 - X0, h, -ZB - 0.6, [0, yc, (ZB - 0.6) / 2], L.col, { amt: 0.3 });
        // textura: pedrinhas no entulho, grãos na areia, torrões na terra
        const nbits = L.name === 'entulho' ? 90 : L.name === 'areia' ? 40 : L.name === 'terra' ? 30 : 0;
        for (let i = 0; i < nbits; i++) {
          const x = X0 + 0.3 + rr() * (X1 - X0 - 0.6), y = L.y1 + 0.08 + rr() * (h - 0.16), s = (L.name === 'entulho' ? 0.08 + rr() * 0.14 : 0.04 + rr() * 0.07);
          const c = L.name === 'entulho' ? ['#a8733a', '#d9a35a', '#8e8a84', '#b9603e'][i % 4] : L.name === 'areia' ? '#dcc58e' : '#4a2e20';
          b.ico(s, 0, [x, y, 0.02], c, { amt: 0.4, scale: [1.3, 0.8, 0.5] });
        }
      }
      // terra embaixo do bloco (continua, mais escura) para não flutuar
      for (let i = 0; i < 16; i++) b.box(2.02, 8, -ZB, [X0 + (i + 0.5) * 2, -7.6, ZB / 2], ['#4a2f22', '#503325'], { amt: 0.5, jit: 0.04 });
      // contornos de covas na terra: retângulos rasos, só o contorno (sem conteúdo)
      for (const [x, w] of [[-11, 1.9], [-7.6, 1.8], [-4.1, 2.0], [-0.6, 1.8], [2.9, 1.9], [6.4, 1.8], [9.9, 2.0], [13.2, 1.7]]) {
        const y = -3.12, h = 0.62, t = 0.07, c = '#8a6248';
        b.box(w, t, 0.04, [x, y + h / 2, 0.03], c); b.box(w, t, 0.04, [x, y - h / 2, 0.03], c);
        b.box(t, h, 0.04, [x - w / 2, y, 0.03], c); b.box(t, h, 0.04, [x + w / 2, y, 0.03], c);
        b.box(w - t * 2, h - t * 2, 0.02, [x, y, 0.015], '#3e271c', { amt: 0.2 });
      }
      const bm = b.mesh(); bm.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } }); scene.add(bm);

      // ---------------- em cima: faixas brancas e carros
      const top = B(38);
      const stripeX = []; for (let i = 0; i < 11; i++) stripeX.push(-14 + i * 2.8);
      stripeX.forEach((x, i) => { const L = i === 7 ? 2.3 : 4.6; top.box(0.14, 0.012, L, [x, 0.006, -1.2 - L / 2], PAL.stripe, { amt: 0.1, jit: 0 }); });
      top.box(32, 0.012, 0.14, [0, 0.006, -6.0], PAL.stripe, { amt: 0.1, jit: 0 });
      // rolo de tinta na faixa que está sendo pintada (sem a pessoa: só o rolo e o cabo)
      top.cyl(0.09, 0.09, 0.3, 8, [stripeX[7], 0.1, -3.62], PAL.stripe, { rot: [0, 0, Math.PI / 2], amt: 0.1 });
      top.cyl(0.015, 0.015, 1.4, 5, [stripeX[7], 0.65, -4.1], PAL.woodLight, { rot: [-0.7, 0, 0] });
      top.box(0.5, 0.18, 0.4, [stripeX[7] + 0.6, 0.09, -2.9], '#d8d8d8', { amt: 0.2 });
      // calçada e meio-fio no fundo
      top.box(34, 0.18, 1.6, [0, 0.09, -12.6], '#c9c4ba', { amt: 0.3 });
      scene.add(top.mesh());
      const cars = [];
      const car = (x, z, c, ry, seed) => {
        const cb = B(seed);
        cb.box(1.8, 0.7, 4.1, [0, 0.55, 0], c, { amt: 0.4 }); cb.box(1.6, 0.6, 2.2, [0, 1.15, -0.2], c, { amt: 0.4 });
        cb.box(1.62, 0.45, 2.0, [0, 1.17, -0.2], '#2a3446', { amt: 0.2 });
        for (const [wx, wz] of [[-0.9, 1.3], [0.9, 1.3], [-0.9, -1.3], [0.9, -1.3]]) cb.cyl(0.34, 0.34, 0.25, 7, [wx, 0.34, wz], '#1a1a1e', { rot: [0, 0, Math.PI / 2], amt: 0.2 });
        const m = cb.mesh(); m.position.set(x, 0, z); m.rotation.y = ry; m.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } }); scene.add(m); return m;
      };
      [[-12.6, '#b83a3a'], [-9.8, '#d8dce4'], [-4.2, '#3a5ab8'], [1.4, '#cfcfd6'], [4.2, '#4a4f5c']].forEach(([x, c], i) => car(x, -3.6, c, 0, 50 + i));
      cars.push({ m: car(9.8, -9, '#e0b040', Math.PI / 2, 70), x0: 22, x1: 9.8 }); // chegando pela rua do fundo
      cars.push({ m: car(-6.9, -9.3, '#5a8a6a', -Math.PI / 2, 71), x0: -26, x1: -18 });
      // ---------------- cidade de dia ao fundo (Centro Histórico: sobrados coloridos e a torre de igreja)
      const city = B(39);
      for (let i = 0; i < 16; i++) { const x = -44 + i * 6, z = -30 - K.hash(i, 1) * 4, h = 4 + K.hash(i, 2) * 5; city.box(5.6, h, 4, [x, h / 2, z], [PAL.facadeA, PAL.facadeB, PAL.facadeC, PAL.facadeD, '#e6b9b0', PAL.whitewash][i % 6], { amt: 0.45 });
        for (let fy = 1.6; fy < h - 0.8; fy += 1.6) for (let fx = -1.3; fx <= 1.3; fx += 1.3) city.box(0.5, 0.8, 0.06, [x + fx, fy, z + 2.02], '#4a3a30', { amt: 0.2 });
        city.cone(3.1, 1.2, 4, [x, h + 0.55, z], PAL.roof, { rot: [0, Math.PI / 4, 0], scale: [1, 1, 0.9] }); }
      city.box(3, 13, 3, [7, 6.5, -36], PAL.whitewash, { amt: 0.3 }); city.cone(2.2, 3, 4, [7, 14.5, -36], '#7f9aa3', { rot: [0, Math.PI / 4, 0] });
      scene.add(city.mesh());
      scene.add(LP.ground({ x0: -80, x1: 80, z0: -120, z1: -12.6, n: 50, m: 30, h: () => 0, col: (x, z) => '#b9b4aa', seed: 2 }));

      const slide = K.track([[0, -6], [APEX, 0.5, 'out'], [6, 0.7]]);
      return {
        update(t) {
          for (const c of cars) { const k = K.seg(t, 0, APEX, K.ease.out); c.m.position.x = K.lerp(c.x0, c.x1, k); }
          const x = slide(t);
          K.look(camera, [x + 2.5, 3.6, 16], [x, -1.5, -2], 38); K.focus(camera, [x, -1.5, 0], 0.01);
          sky.position.copy(camera.position);
        },
      };
    },
    sound() {},
  };
})());
