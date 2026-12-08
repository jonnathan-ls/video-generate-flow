// CP2: cartão da parte 2 (antes do B04, o Brasil de Castelo Branco e a escalada). Formação de B-52 sobre a selva, fumaça ao longe.
window.STYLE = window.registerStyle((() => {
  const L = window.LP();
  const { THREE, K, PAL, SWAY, treeGeo, palmGeo, b52Geo, terrain, forest, smoke, SMOKE_DARK } = L;
  return L.chapterCard({
    id: 'vietna-cp2', part: 'parte 2', kicker: 'PARTE 2  ·  1964–1968', title: 'O BRASIL E A ESCALADA', light: 'br',
    build(G, upd) {
      const N = K.noise(12), gh = (x, z) => 1 + 5 * (0.5 + 0.5 * N.fbm(x * 0.03, z * 0.03, 3, 22));
      G.add(terrain(300, 260, 110, 100, 0, -40, gh, (c, n, i) => L.tone(n.y < 0.85 ? PAL.forest : PAL.jungle, i * 1.3, 1.1), 12001));
      const r = K.rng(12002), sp = []; for (let i = 0; i < 420; i++) { const x = -120 + r() * 240, z = 10 - r() * 120; sp.push({ x, z, y: gh(x, z), s: 1.6 + r() * 1.4, k: r() < 0.7 ? 1 : 0, rot: r() * 6 }); }
      forest(G, sp, [treeGeo(12010, PAL.jungle), palmGeo(12011)], SWAY);
      const bg = b52Geo(12020), FORM = [[0, 0, 0], [2.6, 0.4, -3], [2.6, 0.4, 3], [5.2, 0.8, -6], [5.2, 0.8, 0], [5.2, 0.8, 6]];
      const planes = FORM.map(() => { const m = new THREE.Mesh(bg, L.MAT); m.scale.setScalar(1.7); m.castShadow = true; G.add(m); return m; });
      upd.push((t) => planes.forEach((m, i) => { const [dx, dy, dz] = FORM[i]; m.position.set(20 - 10 * t + dx * 1.6, 11.5 + dy, -12 + dz * 1.6); m.rotation.set(0.04 * Math.sin(t + i), 0, 0); }));
      const sm = smoke(300, SMOKE_DARK, [[-30, -70], [-12, -85], [16, -78]].map(([x, z], i) => ({ p: () => [x, gh(x, z), z], t0: -6, every: 0.08, life: 6, size: 0.9, grow: 3, rise: 2.2, drift: [0.6, 0.1], spread: 1.2, seed: 12030 + i })));
      G.add(sm.im); upd.push(sm.update);
    },
    keys: [[0, [-6, 8, 27], [4, 13, -30]], [5, [2, 9, 24], [-4, 14, -30]]],
    sound({ P }) { P('wind', 0, { dur: 5, gain: 0.3 }); P('jet', 0.1, { dur: 4.8, gain: 0.55 }); },
  });
})());
