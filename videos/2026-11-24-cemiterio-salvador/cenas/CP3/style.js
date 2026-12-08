// CP3: cartão curto v7 (2,0 s, sem narração, só o nome do capítulo: "QUINTO DIA").
window.STYLE = window.registerStyle((() => {
  const L = window.LP();
  const { THREE, K, B, SWAY, palmGeo, cloudGeo, terrain, forest, house, paperSheet } = L;
  const DUR = 2.0, IN = 0.08, SG = 1, SEED = 2300, FEAT = 'tarp', NIGHT = true, MODERN = true;
  const TITLE = 'QUINTO DIA';
  const fit = (ctx, txt, font, maxW, size) => { let s = size; do { ctx.font = font(s); s -= 4; } while (ctx.measureText(txt).width > maxW && s > 24); };
  return L.style({
    id: 'cemiterio-cp3', name: 'Low-Poly: cartão Quinto dia', base: DUR, RESP: [], TS: [],
    lights: ['night'], sea: [0], night: [0], amp: [1],
    build({ GR, upd, camera, scene }) {
      const G = GR[0], U = upd[0];
      const N = K.noise(SEED), r = K.rng(SEED + 1);
      const inl = (x, z) => -z - 6 + 1.6 * N.fbm(x * 0.04, 0.3, 2, 3);
      const gh = (x, z) => { const d = inl(x, z); if (d < 0) return -1.6 + d * 0.05; if (d < 6) return 0.35 + d * 0.05; if (d < 12) return 0.65 + 8.6 * K.smooth(6, 12, d); return 9.25 + 1.4 * N.fbm(x * 0.05, z * 0.05, 3, 9); };
      G.add(terrain(280, 200, 120, 90, 0, -60, gh, (c, n, i) => { const d = inl(c.x, c.z); return L.tone(d < 0.3 ? '#d8c79a' : d < 6 ? '#a9a36e' : d < 12 ? '#5f8a4c' : '#93ad66', i * 1.3, 1.1); }, SEED + 2));
      const WALL = ['#f4efe2', '#f1d27a', '#8fc0d8', '#e9a86a', '#f6f1e6', '#d98a8a'], ROOF = ['#b8553a', '#a64a33', '#c46a45'];
      const hb = B(SEED + 3);
      const row = (z0, z1, x0, x1, n, sc) => { for (let k = 0; k < n; k++) { const x = x0 + r() * (x1 - x0), z = z0 + r() * (z1 - z0), d = inl(x, z); if (d < 0.6 || (d > 6.2 && d < 12.3)) continue;
        const w = (0.9 + r() * 0.8) * sc, h = (0.8 + r() * 1.0) * sc * (MODERN && r() < 0.18 ? 3.2 : 1); house(hb, w, 0.9 * sc + r() * 0.4, h, WALL[(r() * WALL.length) | 0], ROOF[(r() * ROOF.length) | 0], [x, gh(x, z) - 0.05, z]); } };
      row(-7.5, -11, -60, 60, 120, 1.0);
      row(-19, -42, -70, 70, 260, 1.2);
      { const x = -6 * SG, z = -19.5, y = gh(x, z), c = '#f7f3ea';
        hb.box(3.2, 3.0, 4.4, [x, y + 1.5, z], c, { amt: 0.4 }); for (const dx of [-1.25, 1.25]) { hb.box(1.0, 5.2, 1.0, [x + dx, y + 2.6, z + 1.8], c, { amt: 0.4 }); hb.cone(0.75, 1.1, 4, [x + dx, y + 5.75, z + 1.8], '#5f7f86'); }
        const rg = new THREE.ConeGeometry(1, 0.9, 4, 1); rg.rotateY(Math.PI / 4); hb.raw(rg, [x, y + 3.45, z], ROOF[0], { scale: [2.4, 1, 3.2] }); }
      G.add(hb.mesh({ cast: true }));
      const sp = []; for (let k = 0; k < 120; k++) { const x = -80 + r() * 160, z = -10 - r() * 10, d = inl(x, z); if (d < 5 || d > 12.5) continue; sp.push({ x, z, y: gh(x, z), s: 1.1 + r() * 0.8, k: 0, rot: r() * 6, lean: (r() - 0.5) * 0.2 }); }
      forest(G, sp, [palmGeo(SEED + 4)], SWAY);
      for (let k = 0; k < 4; k++) { const sb = B(SEED + 10 + k); sb.box(1.8, 0.35, 0.55, [0, 0.12, 0], '#6b4a32', { amt: 0.4 }); sb.cyl(0.04, 0.05, 2.4, 5, [0.15, 1.3, 0], '#4a3524');
        const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.Float32BufferAttribute([0.2, 0.4, 0, 0.2, 2.5, 0, 1.5, 0.45, 0], 3)); sg.computeVertexNormals(); sb.raw(sg, [0, 0, 0], '#f1e8d2', { amt: 0.2 }); sb.raw(sg.clone().rotateY(Math.PI), [0.4, 0, 0], '#f1e8d2', { amt: 0.2 });
        const m = sb.mesh({ cast: true }), x0 = (-16 + k * 11) * SG, z0 = -1 + (k % 2) * 3.5, v = 0.45 + 0.2 * k; m.scale.setScalar(1.3); G.add(m);
        U.push((t) => { m.position.set(x0 + v * t * SG, 0.02 + 0.07 * Math.sin(t * 2.2 + k), z0); m.rotation.set(0.05 * Math.sin(t * 1.8 + k), SG > 0 ? Math.PI : 0, 0.04 * Math.sin(t * 1.4 + k * 2)); }); }
      const fx = 15 * SG, fz = -21.5, fy = gh(fx, fz);
      if (FEAT === 'tarp') { const tb = B(SEED + 22); tb.box(9, 0.04, 6, [fx, fy + 0.05, fz], '#5c5f63', { amt: 0.3 });
        for (const [dx, dz] of [[-1.6, -1.2], [1.6, -1.2], [-1.6, 1.2], [1.6, 1.2]]) tb.cyl(0.05, 0.05, 1.3, 4, [fx + dx, fy + 0.65, fz + dz], '#9a9a9a');
        tb.box(3.6, 0.06, 2.8, [fx, fy + 1.32, fz], '#2f6fd6', { amt: 0.5 }); tb.box(2.6, 0.1, 1.8, [fx, fy + 0.02, fz], '#7a5a3a', { amt: 0.5 });
        G.add(tb.mesh({ cast: true })); }
      for (let k = 0; k < 7; k++) { const m = new THREE.Mesh(cloudGeo(SEED + 30 + k), L.MAT); m.position.set(-80 + k * 26 + r() * 8, 34 + r() * 8, -85 - r() * 30); m.scale.setScalar(2.6 + r() * 1.6); G.add(m); U.push((t) => { m.rotation.y = 0.03 * t; }); }
      const sheet = paperSheet(5.4, 1.55, (g, W, H) => {
        g.fillStyle = '#f4efe2'; g.fillRect(0, 0, W, H);
        for (let k = 0; k < 1200; k++) { g.fillStyle = `rgba(120,90,60,${0.02 + 0.03 * K.hash(k, 7)})`; g.fillRect(K.hash(k, 1) * W, K.hash(k, 2) * H, 2, 2); }
        g.fillStyle = '#c8352f'; g.fillRect(0, H - H * 0.09, W, H * 0.09);
        g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#22303c';
        fit(g, TITLE, (s) => `400 ${s}px "Anton"`, W * 0.88, Math.round(H * 0.54));
        g.fillText(TITLE, W / 2, H * 0.47);
      }, { px: 1600, glow: 0.9, cast: false });
      const hold = new THREE.Group(); hold.add(sheet); camera.add(hold); if (!camera.parent) scene.add(camera);
      sheet.material.transparent = true;
      U.push((t) => {
        const s = K.spring(t - IN, 3.2, 0.62), u = K.seg(t, IN, IN + 0.28);
        hold.position.set(0, -0.15 + 0.045 * Math.sin(t * 2.2), -6.8);
        hold.rotation.set(-0.95 * (1 - u) * (1 - u) + 0.02 * Math.sin(t * 1.6), 0.03 * Math.sin(t * 1.2), 0);
        hold.scale.setScalar(Math.max(0.001, 0.88 + 0.12 * s));
        sheet.material.opacity = Math.min(1, K.seg(t, 0, IN + 0.14));
      });
    },
    keys: [[0, [-10.5 * SG, 6.4, 26], [-1 * SG, 6.0, -18]], [DUR, [-6.5 * SG, 7.2, 22], [1.5 * SG, 6.3, -18]]],
    fov: [[0, 40], [DUR, 38]], ap: [[0, 0.0], [DUR, 0.0]],
    sound({ P, ev }) {
      window.__leito = 'steady rain and night wind over coastal city';
      P('wind', 0, { dur: DUR, gain: 0.28 }); P('waves', 0, { dur: DUR, gain: 0.26 });
      P('thud', 0.08, { gain: 1.0, f: 74 }); P('impact', 0.08, { gain: 0.48, f: 86 });
      ev(0.08, 'thud', 'batida grave curta: Quinto dia', null, 'a single deep low cinematic drum thud');
    },
  });
})());
