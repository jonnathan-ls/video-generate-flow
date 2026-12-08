// CP3: cartão da parte 3 (antes do B06, os EUA perdem o apoio em casa até a queda de Saigon). Saigon ao entardecer, helicóptero indo embora.
window.STYLE = window.registerStyle((() => {
  const L = window.LP();
  const { THREE, K, PAL, B, SWAY, treeGeo, palmGeo, hueyParts, house, terrain, forest, birds } = L;
  return L.chapterCard({
    id: 'vietna-cp3', part: 'parte 3', kicker: 'PARTE 3  ·  1968–1975', title: 'O FIM DA GUERRA', light: 'dusk',
    build(G, upd) {
      const N = K.noise(13), gh = (x, z) => K.smooth(50, 90, Math.hypot(x, z)) * (1 + 4 * (0.5 + 0.5 * N.fbm(x * 0.04, z * 0.04, 3, 93)));
      G.add(terrain(300, 300, 100, 100, 0, 0, gh, (c, n, i) => L.tone((Math.abs(c.x % 8) < 1.0 || Math.abs(c.z % 8) < 1.0) && Math.hypot(c.x, c.z) < 40 ? PAL.road : PAL.meadow, i * 1.3, 1.1), 13001));
      const b = B(13002), r = K.rng(13003);
      for (let i = -5; i <= 5; i++) for (let j = -6; j <= 2; j++) {
        const x = i * 8 + 4, z = j * 8 + 4;
        for (let q = 0; q < 2; q++) house(b, 2.4 + r() * 1.2, 2.4 + r(), 1.4 + r() * 3.4, ['#f2d7a0', PAL.cream, '#e9b8a0', '#cfe0d8', '#d9c39a'][(i + j + q + 12) % 5], ['#b0573a', '#8e5a46', '#6b6157'][(i * 3 + j + q + 18) % 3], [x + (q ? 1.6 : -1.6), 0, z + (q ? -1.2 : 1.2)]);
      }
      G.add(b.mesh({ cast: true }));
      const tr = []; for (let i = 0; i < 200; i++) { const a = r() * 6.28, d = 10 + r() * 80, x = Math.cos(a) * d, z = Math.sin(a) * d; if (Math.abs(x % 8) < 1.6 || Math.abs(z % 8) < 1.6) continue; tr.push({ x, z, y: gh(x, z), s: 1 + r(), k: r() < 0.6 ? 1 : 0, rot: r() * 6 }); }
      forest(G, tr, [treeGeo(13010, PAL.jungle), palmGeo(13011)], SWAY);
      const h = hueyParts(13020), hg = new THREE.Group(); hg.add(h.body); h.rotor.position.y = 0.73; hg.add(h.rotor); hg.scale.setScalar(4.2); G.add(hg);
      upd.push((t) => { hg.position.set(16 - 7 * t, 13.5 + 0.4 * t, -10 - 1.2 * t); hg.rotation.set(0, -0.2, 0.1); h.rotor.rotation.y = t * 24; });
      const bA = birds(12, [0, 0, -20], 22, 12, 13040); G.add(bA.im); upd.push(bA.update);
    },
    keys: [[0, [8, 12, 22], [-4, 12, -24]], [5, [4, 13, 20], [-10, 14, -30]]],
    sound({ P }) { P('wind', 0, { dur: 5, gain: 0.35 }); P('heli', 0, { dur: 5, gain: 0.5 }); },
  });
})());
