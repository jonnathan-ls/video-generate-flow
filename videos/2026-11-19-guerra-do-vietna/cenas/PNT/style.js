// PNT: ponte entre o gancho (Saigon, 1975) e a âncora (dezembro de 1965), no estilo Low-Poly, com o kit comum.
// "Foi assim que a guerra acabou. Mas esta história começa quase dez anos antes."
// Saigon ao entardecer; o helicóptero parte, o tempo volta (o helicóptero recua, o contador desce de 1975 a 1965)
// e a câmera sobe para as nuvens, de onde a âncora começa.
window.STYLE = window.registerStyle((() => {
  const L = window.LP();
  const { THREE, K, PAL, B, SWAY, treeGeo, palmGeo, hueyParts, house, paperSheet, smoke, SMOKE_LIGHT, birds, terrain, forest } = L;
  const REW = 2.9, REW1 = 5.4; // o tempo volta entre "Mas" e "antes"
  const smooth = K.smooth;
  // tempo da história: anda até REW e depois volta depressa
  const tau = (t) => (t < REW ? t : REW - 2.2 * (t - REW));

  return L.style({
    id: 'vietna-pnt-lowpoly', name: 'Low-Poly: Vietnã ponte (1975 → 1965)', base: 7.07, RESP: [], TS: [],
    lights: ['dusk'], sea: [], night: [], amp: [1],
    build({ GR, upd, N }) {
      const G = GR[0];
      const gh = (x, z) => smooth(50, 90, Math.hypot(x, z)) * (1 + 4 * (0.5 + 0.5 * N.fbm(x * 0.04, z * 0.04, 3, 91)));
      G.add(terrain(300, 300, 100, 100, 0, 0, gh, (c, n, i) => L.tone((Math.abs(c.x % 8) < 1.0 || Math.abs(c.z % 8) < 1.0) && Math.hypot(c.x, c.z) < 40 ? PAL.road : PAL.meadow, i * 1.3, 1.1), 9001));
      const b = B(9002), r = K.rng(9003);
      for (let i = -4; i <= 4; i++) for (let j = -4; j <= 3; j++) {
        if (Math.abs(i) < 1 && Math.abs(j) < 1) continue;
        const x = i * 8 + 4, z = j * 8 + 4;
        for (let q = 0; q < 2; q++) house(b, 2.4 + r() * 1.2, 2.4 + r() * 1.0, 1.4 + r() * (Math.hypot(x, z) < 20 ? 4 : 2.2), ['#f2d7a0', PAL.cream, '#e9b8a0', '#cfe0d8', '#d9c39a'][(i + j + q + 8) % 5], ['#b0573a', '#8e5a46', '#6b6157'][(i * 3 + j + q + 12) % 3], [x + (q ? 1.6 : -1.6), 0, z + (q ? -1.2 : 1.2)]);
      }
      // prédio do telhado de onde o helicóptero sai
      b.box(6, 4.6, 6, [0, 2.3, 0], '#e8e4da', { amt: 0.2 }); b.box(6.2, 0.2, 6.2, [0, 4.7, 0], '#a7a193'); b.cyl(1.4, 1.4, 0.04, 16, [0, 4.82, 0], '#e9c46a');
      for (let k = 0; k < 4; k++) b.box(0.9, 1.2, 0.06, [-2.1 + k * 1.4, 2.6, 3.02], '#3d4f60');
      G.add(b.mesh({ cast: true }));
      const tr = []; for (let i = 0; i < 260; i++) { const a = r() * 6.28, d = 10 + r() * 80, x = Math.cos(a) * d, z = Math.sin(a) * d; if (Math.abs(x % 8) < 1.6 || Math.abs(z % 8) < 1.6) continue; tr.push({ x, z, y: gh(x, z), s: 1.0 + r() * 1.0, k: r() < 0.6 ? 1 : 0, rot: r() * 6 }); }
      forest(G, tr, [treeGeo(9010, PAL.jungle), palmGeo(9011)], SWAY);
      // o helicóptero: decola do telhado e some; quando o tempo volta, ele recua e pousa de novo
      const h = hueyParts(9020), hg = new THREE.Group(); hg.add(h.body); h.rotor.position.y = 0.73; hg.add(h.rotor); hg.scale.setScalar(2.2); G.add(hg);
      const hp = (s) => { const u = Math.max(0, s - 0.4); return [-1.2 * u * u, 4.9 + Math.min(u * 1.6, 1.0 + u * 0.9), -0.8 * u * u]; };
      upd[0].push((t) => { const s = Math.max(0, tau(t)); hg.position.set(...hp(s)); hg.rotation.set(0, 0.6, 0.12 * smooth(0.4, 1.4, s)); h.rotor.rotation.y = t * 24; });
      const dust = smoke(120, SMOKE_LIGHT, [{ p: () => [0, 4.9, 0], t0: 0.3, t1: 1.6, every: 0.05, life: 1.2, size: 0.12, grow: 2.2, rise: 0.1, drift: [0.4, 0.2], spread: 0.8, seed: 9030 }]);
      G.add(dust.im); upd[0].push(dust.update);
      // contador de anos: 1975 → 1965, um ano por passo
      const years = Array.from({ length: 11 }, (_, k) => { const y = 1975 - k; const p = paperSheet(3.2, 1.3, (ctx, W, H) => { ctx.fillStyle = '#f4efe2'; ctx.fillRect(0, 0, W, H); ctx.fillStyle = '#c8352f'; ctx.fillRect(0, H - 18, W, 18); ctx.fillStyle = '#22303c'; ctx.font = `700 ${Math.round(H * 0.78)}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.fillText(String(y), W / 2, H * 0.8); }, { glow: 0.7, cast: false }); p.visible = false; G.add(p); return p; });
      upd[0].push((t) => {
        const s = K.spring(t - 2.3, 3, 0.5), k = Math.min(10, Math.max(0, Math.floor((t - REW) / ((REW1 - REW) / 10)) + (t >= REW ? 1 : 0)));
        years.forEach((p, i) => { p.visible = i === (t < REW ? 0 : k) && s > 0.01; p.position.set(0, 8.6 + 0.08 * Math.sin(t * 2), 3.0); p.scale.setScalar(Math.max(0.001, s) * (1 + 0.05 * (i === k ? 1 - K.seg(t, REW + (k - 1) * 0.24, REW + (k - 1) * 0.24 + 0.2) : 0))); p.rotation.set(-0.15, 0, 0); });
      });
      const bA = birds(14, [0, 0, 0], 18, 9, 9040); G.add(bA.im); upd[0].push(bA.update);
    },

    keys: [
      [0.0, [9.0, 7.0, 16.0], [0.0, 5.0, 0.0]], [1.6, [6.0, 8.0, 14.0], [-0.6, 6.0, -0.4]], [2.9, [2.0, 9.0, 13.0], [-1.0, 7.0, 0.0]], [4.4, [0.0, 9.4, 11.0], [0.0, 8.0, 2.0]], [5.6, [0.0, 10.0, 10.0], [0.0, 8.6, 3.0]], [6.5, [0.0, 16.0, 8.0], [0.0, 14.0, 2.0]], [7.07, [0.0, 27.0, 6.0], [0.0, 24.0, 0.0]],
    ],
    fov: [[0, 40], [7.07, 40]],
    ap: [[0, 0.02], [5.6, 0.0], [7.07, 0.0]],

    sound({ P, PR, N, T, ev, sign, whoosh, boom, W, K }) {
      P('wind', 0.0, { dur: 7.0, gain: 0.4 }); P('birds', 0.3, { dur: 3, n: 4, gain: 0.3 });
      P('heli', 0.2, { dur: 2.8, gain: 1.0 }); ev(0.4, 'heli', 'o helicóptero decola do telhado');
      P('pop', 2.3, { gain: 0.9, f: 420 }); P('swish', 2.35, { gain: 0.6 }); ev(2.3, 'pop', 'o contador 1975 aparece');
      P('glitch', 2.5, { gain: 1.6 }); P('riser', 2.5, { dur: 2.9, gain: 0.6 }); ev(2.5, 'glitch', 'o tempo volta (vão antes de "Mas")');
      for (let k = 0; k < 10; k++) { P('tick', REW + k * 0.24, { gain: 0.8, f: 1400 + k * 60 }); P('paper', REW + k * 0.24, { gain: 1.4 }); } ev(REW + 0.1, 'paper', 'as folhas dos anos viram de 1975 a 1965');
      P('heli', REW + 0.2, { dur: 2.2, gain: 0.6 });
      P('ding', REW1, { gain: 0.9 }); ev(REW1, 'ding', 'para em 1965', 'word:antes.');
      whoosh(6.5);
    },
  });
})());
