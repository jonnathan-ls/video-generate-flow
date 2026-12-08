// BAN: fundo da capa do canal (cena do CP1 sem cartão), quadro parado para a capa 2560x1440.
window.STYLE = window.registerStyle((() => {
  const L = window.LP();
  const { THREE, K, PAL, B, SWAY, treeGeo, palmGeo, karstGeo, hutGeo, birds, terrain, forest } = L;
  return L.chapterCard({
    id: 'lacre-banner', part: 'capa', noCard: true, kicker: 'PARTE 1  ·  1945–1964', title: 'COMO A GUERRA COMEÇOU', light: 'dawn',
    build(G, upd) {
      const N = K.noise(11), paddy = (x, z) => z > -18 && Math.abs(x) < 60;
      const gh = (x, z) => (paddy(x, z) ? 0 : 0.6 + 2 * (0.5 + 0.5 * N.fbm(x * 0.05, z * 0.05, 3, 12)));
      G.add(terrain(260, 200, 110, 90, 0, -20, gh, (c, n, i) => L.tone(paddy(c.x, c.z) ? (Math.abs(c.x % 5) < 0.3 || Math.abs(c.z % 4) < 0.3 ? '#8f8a5c' : '#86b4a8') : PAL.jungle, i * 1.3, 1.1), 11001));
      const r = K.rng(11002);
      for (let i = 0; i < 14; i++) { const x = -90 + i * 13 + r() * 5, z = -30 - r() * 30; const m = new THREE.Mesh(karstGeo(11010 + i, 10 + r() * 14, 4 + r() * 3), L.MAT); m.position.set(x, 0, z); m.castShadow = m.receiveShadow = true; G.add(m); }
      const sp = []; for (let i = 0; i < 200; i++) { const x = -100 + r() * 200, z = -18 - r() * 40; sp.push({ x, z, y: gh(x, z), s: 1.3 + r(), k: r() < 0.5 ? 1 : 0, rot: r() * 6 }); }
      forest(G, sp, [treeGeo(11020, PAL.jungle), palmGeo(11021)], SWAY);
      const hg = hutGeo(11030); [[-8, -16], [-4, -17], [9, -15.5]].forEach(([x, z], i) => { const m = new THREE.Mesh(hg, L.MAT); m.position.set(x, 0, z); m.rotation.y = i; m.scale.setScalar(1.6); m.castShadow = true; G.add(m); });
      const bA = birds(10, [0, 0, -10], 20, 10, 11040); G.add(bA.im); upd.push(bA.update);
    },
    keys: [[0, [0, 9, 30], [0, 7, -20]], [5, [0, 9, 30], [0, 7, -20]]], fov: [[0, 46], [5, 46]],
    sound({ P }) { P('wind', 0, { dur: 5, gain: 0.35 }); P('birds', 0.2, { dur: 4.5, n: 5, gain: 0.35 }); },
  });
})());
