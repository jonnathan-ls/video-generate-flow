// CP8: cartão da parte 8 ("O CHÃO DEVOLVIDO"). Salvador vista da baía: cidade baixa na beira, a escarpa verde, a cidade alta no topo.
// Gerado por um modelo único dos 8 cartões (muda luz, lado da câmera e um detalhe: montes de terra, cruz, lona e carros).
window.STYLE = window.registerStyle((() => {
  const L = window.LP();
  const { THREE, K, PAL, B, SWAY, palmGeo, cloudGeo, birds, terrain, forest, house } = L;
  const DUR = 6.60, SG = -1, SEED = 2800, FEAT = 'tarp', NIGHT = false, MODERN = true;
  return L.chapterCard({
    id: 'cemiterio-CP8'.toLowerCase(), part: 'parte 8', kicker: 'PARTE 8', title: 'O CHÃO DEVOLVIDO', light: 'day', sea: true, night: NIGHT, dur: DUR,
    build(G, upd) {
      const N = K.noise(SEED), r = K.rng(SEED + 1);
      // distância terra adentro: d<0 mar; 0-6 cidade baixa; 6-12 escarpa; >12 cidade alta
      const inl = (x, z) => -z - 6 + 1.6 * N.fbm(x * 0.04, 0.3, 2, 3);
      const gh = (x, z) => { const d = inl(x, z); if (d < 0) return -1.6 + d * 0.05; if (d < 6) return 0.35 + d * 0.05; if (d < 12) return 0.65 + 8.6 * K.smooth(6, 12, d); return 9.25 + 1.4 * N.fbm(x * 0.05, z * 0.05, 3, 9); };
      G.add(terrain(280, 200, 120, 90, 0, -60, gh, (c, n, i) => { const d = inl(c.x, c.z); return L.tone(d < 0.3 ? '#d8c79a' : d < 6 ? '#a9a36e' : d < 12 ? '#5f8a4c' : '#93ad66', i * 1.3, 1.1); }, SEED + 2));
      const WALL = ['#f4efe2', '#f1d27a', '#8fc0d8', '#e9a86a', '#f6f1e6', '#d98a8a'], ROOF = ['#b8553a', '#a64a33', '#c46a45'];
      const hb = B(SEED + 3);
      const row = (z0, z1, x0, x1, n, sc) => { for (let k = 0; k < n; k++) { const x = x0 + r() * (x1 - x0), z = z0 + r() * (z1 - z0), d = inl(x, z); if (d < 0.6 || (d > 6.2 && d < 12.3)) continue;
        const w = (0.9 + r() * 0.8) * sc, h = (0.8 + r() * 1.0) * sc * (MODERN && r() < 0.18 ? 3.2 : 1); house(hb, w, 0.9 * sc + r() * 0.4, h, WALL[(r() * WALL.length) | 0], ROOF[(r() * ROOF.length) | 0], [x, gh(x, z) - 0.05, z]); } };
      row(-7.5, -11, -60, 60, 120, 1.0);      // cidade baixa
      row(-19, -42, -70, 70, 260, 1.2);       // cidade alta
      // igreja de duas torres na borda da cidade alta
      { const x = -6 * SG, z = -19.5, y = gh(x, z), c = '#f7f3ea';
        hb.box(3.2, 3.0, 4.4, [x, y + 1.5, z], c, { amt: 0.4 }); for (const dx of [-1.25, 1.25]) { hb.box(1.0, 5.2, 1.0, [x + dx, y + 2.6, z + 1.8], c, { amt: 0.4 }); hb.cone(0.75, 1.1, 4, [x + dx, y + 5.75, z + 1.8], '#5f7f86'); }
        const rg = new THREE.ConeGeometry(1, 0.9, 4, 1); rg.rotateY(Math.PI / 4); hb.raw(rg, [x, y + 3.45, z], ROOF[0], { scale: [2.4, 1, 3.2] }); }
      G.add(hb.mesh({ cast: true }));
      // palmeiras na escarpa e na beira
      const sp = []; for (let k = 0; k < 120; k++) { const x = -80 + r() * 160, z = -10 - r() * 10, d = inl(x, z); if (d < 5 || d > 12.5) continue; sp.push({ x, z, y: gh(x, z), s: 1.1 + r() * 0.8, k: 0, rot: r() * 6, lean: (r() - 0.5) * 0.2 }); }
      forest(G, sp, [palmGeo(SEED + 4)], SWAY);
      // saveiros (vela triangular) balançando na baía
      for (let k = 0; k < 4; k++) { const sb = B(SEED + 10 + k); sb.box(1.8, 0.35, 0.55, [0, 0.12, 0], '#6b4a32', { amt: 0.4 }); sb.cyl(0.04, 0.05, 2.4, 5, [0.15, 1.3, 0], '#4a3524');
        const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.Float32BufferAttribute([0.2, 0.4, 0, 0.2, 2.5, 0, 1.5, 0.45, 0], 3)); sg.computeVertexNormals(); sb.raw(sg, [0, 0, 0], '#f1e8d2', { amt: 0.2 }); sb.raw(sg.clone().rotateY(Math.PI), [0.4, 0, 0], '#f1e8d2', { amt: 0.2 });
        const m = sb.mesh({ cast: true }), x0 = (-16 + k * 11) * SG, z0 = -1 + (k % 2) * 3.5, v = 0.25 + 0.15 * k; m.scale.setScalar(1.3); G.add(m);
        upd.push((t) => { m.position.set(x0 + v * t * SG, 0.02 + 0.06 * Math.sin(t * 1.7 + k), z0); m.rotation.set(0.05 * Math.sin(t * 1.3 + k), SG > 0 ? Math.PI : 0, 0.04 * Math.sin(t * 1.1 + k * 2)); }); }
      // detalhe do capítulo, no campo da cidade alta à frente da igreja
      const fx = 15 * SG, fz = -21.5, fy = gh(fx, fz);
      if (FEAT === 'mounds') { const mb = B(SEED + 20); for (let k = 0; k < 9; k++) mb.cone(0.9 + r() * 0.6, 0.5 + r() * 0.4, 6, [fx + (k % 3 - 1) * 2.4, fy + 0.15, fz + ((k / 3) | 0) * 2 - 2], ['#7a5a3a', '#8a6844'], { jit: 0.1, amt: 0.6 }); G.add(mb.mesh({ cast: true })); }
      if (FEAT === 'cross') { const cb = B(SEED + 21); cb.box(0.35, 4.2, 0.35, [fx, fy + 2.1, fz], '#6b4a32', { amt: 0.4 }); cb.box(2.2, 0.32, 0.32, [fx, fy + 3.1, fz], '#6b4a32', { amt: 0.4 }); cb.box(1.6, 0.4, 1.6, [fx, fy + 0.2, fz], '#bfb6a2', { amt: 0.5 }); G.add(cb.mesh({ cast: true })); }
      if (FEAT === 'tarp') { const tb = B(SEED + 22); tb.box(9, 0.04, 6, [fx, fy + 0.05, fz], '#5c5f63', { amt: 0.3 });
        for (const [dx, dz] of [[-1.6, -1.2], [1.6, -1.2], [-1.6, 1.2], [1.6, 1.2]]) tb.cyl(0.05, 0.05, 1.3, 4, [fx + dx, fy + 0.65, fz + dz], '#9a9a9a');
        tb.box(3.6, 0.06, 2.8, [fx, fy + 1.32, fz], '#2f6fd6', { amt: 0.5 }); tb.box(2.6, 0.1, 1.8, [fx, fy + 0.02, fz], '#7a5a3a', { amt: 0.5 });
        const cw = ['#c8352f', '#e6e2da', '#2a3540', '#8fa3b5']; for (let k = 0; k < 6; k++) { const x = fx - 4 + (k % 3) * 1.1 + (k > 2 ? 6.2 : 0), z = fz + 2.2; tb.box(0.9, 0.35, 0.45, [x, fy + 0.25, z], cw[k % 4], { amt: 0.3 }); tb.box(0.5, 0.25, 0.4, [x, fy + 0.52, z], '#2a3540', { amt: 0.2 }); }
        G.add(tb.mesh({ cast: true })); }
      for (let k = 0; k < 7; k++) { const m = new THREE.Mesh(cloudGeo(SEED + 30 + k), L.MAT); m.position.set(-80 + k * 26 + r() * 8, 34 + r() * 8, -85 - r() * 30); m.scale.setScalar(2.6 + r() * 1.6); G.add(m); upd.push((t) => { m.position.x += 0; m.rotation.y = 0.02 * t; }); }
      if (!NIGHT) { const bA = birds(8, [2 * SG, 12, -10], 14, 8, SEED + 40); G.add(bA.im); upd.push(bA.update); }
    },
    keys: [[0, [-11 * SG, 6.5, 27], [-1 * SG, 6.0, -18]], [DUR, [-3 * SG, 8.0, 21], [3 * SG, 6.5, -18]]],
    sound({ P }) { P('wind', 0, { dur: DUR, gain: 0.3 }); P('waves', 0, { dur: DUR, gain: 0.35 }); if (!NIGHT) P('birds', 0.6, { dur: DUR - 1, n: 4, gain: 0.3 }); },
  });
})());
