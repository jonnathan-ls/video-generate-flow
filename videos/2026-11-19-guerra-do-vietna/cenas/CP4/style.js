// CP4: cartão da parte 4 (antes do B08, o memorando de 31 de dezembro de 1965). Mesa à noite, luz de abajur sobre papéis.
window.STYLE = window.registerStyle((() => {
  const L = window.LP();
  const { THREE, K, PAL, B, paperSheet } = L;
  const ROOM = { top: '#14100c', pale: '#2a2018', haze: '#2a2018', glow: '#5a3a20', dir: L.V(-0.3, 0.9, 0.3), sun: '#ffd9a8', sunP: 1.2, sky: '#8a7a6a', skyP: 0.25, env: 0.18, near: 30, far: 120 };
  return L.chapterCard({
    id: 'vietna-cp4', part: 'parte 4', kicker: 'PARTE 4  ·  DEZEMBRO DE 1965', title: 'O DOCUMENTO', light: ROOM, night: true,
    build(G, upd) {
      const b = B(14001);
      b.box(30, 0.6, 20, [0, -0.3, 0], '#5b3a28', { amt: 0.3 });          // tampo da mesa
      b.box(1.6, 0.25, 1.6, [-7.5, 0.12, -3.5], '#2f343b'); b.cyl(0.12, 0.12, 3.2, 8, [-7.5, 1.7, -3.5], '#b08d57');   // abajur
      b.cyl(0.4, 1.4, 1.2, 12, [-7.5, 3.4, -3.5], '#2d4a3a', { amt: 0.2 });
      b.cyl(0.5, 0.5, 0.9, 10, [6.5, 0.45, -3.8], '#e9dfc8'); b.box(1.2, 0.5, 0.7, [4.6, 0.25, 2.8], '#6b2524');      // xícara e carimbo
      G.add(b.mesh({ cast: true }));
      const lamp = new THREE.PointLight('#ffc98a', 60, 40, 1.6); lamp.position.set(-7.5, 3.0, -3.5); G.add(lamp);
      const lines = (seed) => (g, W, H) => { g.fillStyle = '#efe7d4'; g.fillRect(0, 0, W, H); g.fillStyle = 'rgba(40,36,30,0.55)'; const r = K.rng(seed); for (let y = 60; y < H - 40; y += 22) g.fillRect(40, y, (W - 80) * (0.55 + 0.45 * r()), 7); };
      [[-2.5, -1.0, 0.2, 14010], [1.5, 1.2, -0.25, 14011], [-0.5, 3.2, 0.1, 14012]].forEach(([x, z, a, s], i) => { const p = paperSheet(4.2, 5.6, lines(s), { glow: 0.12 }); p.rotation.set(-Math.PI / 2, 0, a); p.position.set(x, 0.02 + i * 0.01, z); G.add(p); });
    },
    keys: [[0, [0, 11, 10], [0, 0, -1]], [5, [1, 9.5, 8.5], [0.5, 0, -1]]],
    sound({ P }) { P('typewriter', 2.2, { lines: 2, line: 0.9, gain: 0.3 }); },
  });
})());
