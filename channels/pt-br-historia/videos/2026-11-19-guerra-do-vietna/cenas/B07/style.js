// B07: 1971–1975 e o custo (Documentos do Pentágono, B-52 em dezembro de 1972, acordo de Paris, saída das tropas,
// helicópteros em Saigon, tanques no palácio, 58.220 nomes e 3,8 milhões) no estilo Low-Poly, com o kit comum.
// Dois respiros: o acordo assinado em Paris e a bandeira subindo no palácio.
window.STYLE = window.registerStyle((() => {
  const L = window.LP();
  const { THREE, K, PAL, B, SWAY, glowMat, treeGeo, palmGeo, personGeo, crowdGeo, planeGeo, b52Geo, tankGeo, hueyParts, house,
    paperSheet, walkers, blasts, flag, clothFlag, drawUS50, drawSVN, drawNVN, smoke, SMOKE_LIGHT, SMOKE_MID, FIRE, birds, terrain, forest } = L;
  const TS = [13.2, 24.0, 31.8, 37.2, 47.2, 56.0];
  const RESP = [{ s0: 29.69, s1: 33.29, d: 2.5, at: 30.29 }, { s0: 53.48, s1: 57.08, d: 3.0, at: 54.08 }];
  const SIGN = 28.6, GATE = 50.3, PRG = 53.6;
  const BOMBS = []; { const r = K.rng(7101); for (let i = 0; i < 26; i++) BOMBS.push({ t: 18.4 + i * 0.12, p: [-24 + i * 1.7 + (r() - 0.5) * 2, 0.4, -6 + (r() - 0.5) * 8], s: 0.8 }); }
  const smooth = K.smooth;
  const drawPRG = (ctx, W, H) => { ctx.fillStyle = '#d5262b'; ctx.fillRect(0, 0, W, H / 2); ctx.fillStyle = '#1f5fae'; ctx.fillRect(0, H / 2, W, H / 2); ctx.fillStyle = '#f8d81c'; ctx.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? H * 0.12 : H * 0.3; ctx.lineTo(W / 2 + r * Math.cos(a), H / 2 + r * Math.sin(a)); } ctx.fill(); };
  const doc = (lines, opt = {}) => paperSheet(opt.w || 0.5, opt.h || 0.7, (ctx, W, H) => { ctx.fillStyle = '#f7f1e2'; ctx.fillRect(0, 0, W, H); ctx.fillStyle = '#22303c'; ctx.textAlign = 'center'; ctx.font = `700 ${opt.fs || 34}px serif`; lines.forEach((l, i) => ctx.fillText(l, W / 2, 70 + i * (opt.fs || 34) * 1.25)); ctx.fillStyle = '#9aa0a6'; for (let i = 0; i < 9; i++) ctx.fillRect(40, 70 + lines.length * 46 + i * 30, W - 80 - 60 * K.hash(i, lines.length), 10); if (opt.sig) { ctx.strokeStyle = '#1f3a6e'; ctx.lineWidth = 4; ctx.beginPath(); for (let k = 0; k < 3; k++) { ctx.moveTo(60 + k * 140, H - 60); for (let x = 0; x < 100; x += 6) ctx.lineTo(60 + k * 140 + x, H - 60 - 14 * Math.sin(x * 0.2 + k)); } ctx.stroke(); } }, { glow: 0.35, px: 360 });

  return L.style({
    id: 'vietna-b07-lowpoly', name: 'Low-Poly: Vietnã B07 (1971–1975 e o custo)', base: 73.2, RESP, TS,
    lights: ['office', 'dusk', 'office', 'day', 'day', 'day', 'grey'], sea: [], night: [], amp: [0.2, 1, 0.2, 1, 1, 1, 0.5],
    build({ GR, upd, N }) {
      // ============================================================ 0 · 1971: a gráfica imprime os Documentos do Pentágono
      {
        const G = GR[0], b = B(7001);
        b.box(16, 0.1, 12, [0, -0.05, 0], '#5d5a55', { amt: 0.3 }); b.box(16, 6, 0.2, [0, 3, -4.5], '#8a7f70', { amt: 0.3 }); for (let k = 0; k < 4; k++) b.box(1.4, 2.2, 0.05, [-5 + k * 3.4, 3.4, -4.38], '#cfd9e2');
        b.box(3.6, 1.2, 1.6, [-1.5, 0.6, -1.5], '#47707a', { amt: 0.4 }); b.box(3.8, 0.12, 1.8, [-1.5, 1.26, -1.5], '#2f343b'); b.box(2.2, 0.06, 0.9, [1.4, 0.75, -1.5], '#c9c2b0'); b.box(0.1, 0.75, 0.9, [2.5, 0.375, -1.5], '#2f343b');
        b.box(1.4, 0.7, 1.0, [3.4, 0.35, 0.8], '#6b4a34', { amt: 0.4 });
        G.add(b.mesh({ cast: true }));
        const rollers = [-2.6, -1.5, -0.4].map((x, i) => { const r = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 1.5, 12), L.MAT); r.geometry.rotateX(Math.PI / 2); const c = new THREE.Color(i === 1 ? '#c9c2b0' : '#22252b'); const cols = []; for (let k = 0; k < r.geometry.attributes.position.count; k++) cols.push(c.r, c.g, c.b); r.geometry.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3)); r.position.set(x, 1.55, -1.5); r.castShadow = true; G.add(r); return r; });
        upd[0].push((t) => rollers.forEach((r, i) => { r.rotation.z = -t * 6 * (i % 2 ? -1 : 1); }));
        // jornais saindo da prensa, um a cada 0.5 s, e se empilhando
        const news = Array.from({ length: 16 }, (_, i) => { const p = paperSheet(0.8, 0.55, (ctx, W, H) => { ctx.fillStyle = '#efe9da'; ctx.fillRect(0, 0, W, H); ctx.fillStyle = '#22303c'; ctx.font = '700 44px serif'; ctx.textAlign = 'center'; ctx.fillText('DOCUMENTOS', W / 2, 60); ctx.fillText('DO PENTÁGONO', W / 2, 106); ctx.fillStyle = '#9aa0a6'; for (let k = 0; k < 6; k++) ctx.fillRect(30 + (k % 2) * (W / 2), 140 + Math.floor(k / 2) * 40, W / 2 - 50, 12); }, { glow: 0.35, px: 300 }); G.add(p); return p; });
        upd[0].push((t) => news.forEach((p, i) => { const t0 = 2.8 + i * 0.5, u = K.seg(t, t0, t0 + 0.6, K.ease.out); p.visible = t > t0; p.position.set(0.6 + 1.0 * u, 0.79 + 0.005 * i * (u >= 1 ? 1 : 0), -1.5); p.rotation.set(-Math.PI / 2, 0, (K.hash(i, 3) - 0.5) * 0.2); }));
        // a pilha de 7 mil páginas cresce na mesa
        const stack = new THREE.Mesh(new THREE.BoxGeometry(0.6, 1, 0.8), new THREE.MeshStandardMaterial({ color: '#f4efe2', roughness: 0.9 })); stack.castShadow = true; G.add(stack);
        const lines = new THREE.Mesh(new THREE.BoxGeometry(0.61, 1, 0.81), new THREE.MeshBasicMaterial({ color: '#cfc6b0', wireframe: true, transparent: true, opacity: 0.25 })); G.add(lines);
        upd[0].push((t) => { const h = 0.02 + 1.4 * K.seg(t, 8.4, 10.4, K.ease.out); [stack, lines].forEach((m) => { m.scale.set(1, h, 1); m.position.set(3.4, 0.7 + h / 2, 0.8); }); });
        const s71 = flag('', '1971', { height: 1.4, side: -1, BH: 0.55 }); s71.group.position.set(-3.4, 0, 0.6); G.add(s71.group);
        const sDP = flag('', 'DOCUMENTOS DO PENTÁGONO', { height: 2.0, side: 1, BH: 0.5 }); sDP.group.position.set(-2.6, 0, 0.4); G.add(sDP.group);
        const s7 = flag('7 MIL', 'PÁGINAS · ESTUDO SECRETO', { height: 2.6, side: -1, BH: 0.65 }); s7.group.position.set(4.9, 0, -0.6); G.add(s7.group);
        upd[0].push((t) => { s71.pop(t, 2.0, 12.6); sDP.pop(t, 4.5, 12.6); s7.pop(t, 8.6, 12.7); });
      }

      // ============================================================ 1 · DEZEMBRO DE 1972: B-52 sobre o Norte; 15 são perdidos
      {
        const G = GR[1];
        const gh = (x, z) => 0.2 + smooth(20, 60, Math.hypot(x, z)) * (1 + 6 * (0.5 + 0.5 * N.fbm(x * 0.04, z * 0.04, 3, 71)));
        G.add(terrain(300, 300, 110, 110, 0, 0, gh, (c, n, i) => L.tone(PAL.meadow, i * 1.3, 1.1), 7102));
        const b = B(7103), r = K.rng(7104);
        for (let k = 0; k < 40; k++) { const x = -26 + r() * 52, z = -16 + r() * 22; house(b, 1.4, 1.4, 0.8 + r() * 1.2, ['#e9cf8f', PAL.cream, '#d9c39a'][k % 3], '#8e5a46', [x, gh(x, z), z]); }
        G.add(b.mesh());
        const tr = []; for (let i = 0; i < 200; i++) { const a = r() * 6.28, d = 30 + r() * 60; tr.push({ x: Math.cos(a) * d, z: Math.sin(a) * d, y: gh(Math.cos(a) * d, Math.sin(a) * d), s: 1.5 + r(), k: r() < 0.5 ? 1 : 0, rot: r() * 6 }); }
        forest(G, tr, [treeGeo(7110, PAL.jungle), palmGeo(7111)], SWAY);
        const bg = b52Geo(7120), FORM = [[0, 0, 0], [2.6, 0.4, -3], [2.6, 0.4, 3], [5.2, 0.8, -6], [5.2, 0.8, 0], [5.2, 0.8, 6]];
        const bpos = (t, i) => [34 - (t - 14.0) * 5.2 + FORM[i][0] * 2, 12 + FORM[i][1], -6 + FORM[i][2] * 1.6];
        upd[1].push(walkers(G, bg, 6, (t, i) => { const p = bpos(t, i); const fall = i >= 4 ? K.seg(t, 21.6 + (i - 4) * 0.4, 24.0) : 0; return [[p[0], p[1] - 14 * fall * fall, p[2]], [0.3 * fall, 0, 0.5 * fall], 1.8]; }));
        upd[1].push(blasts(G, BOMBS, 7130, { life: 2.6, smokeFor: 2.5, light: 200, max: 500 }));
        const trail = smoke(300, SMOKE_MID, [4, 5].map((i) => ({ p: (tb) => { const p = bpos(tb, i), f = K.seg(tb, 21.6 + (i - 4) * 0.4, 24.0); return [p[0] + 1.5, p[1] - 14 * f * f, p[2]]; }, t0: 21.6 + (i - 4) * 0.4, t1: 24.0, every: 0.04, life: 2.2, size: 0.25, grow: 2.2, rise: 0.4, drift: [0.4, 0.1], spread: 0.15, seed: 7140 + i })));
        G.add(trail.im); upd[1].push(trail.update);
        const flak = smoke(200, SMOKE_MID, [0, 1, 2, 3, 4, 5].map((i) => ({ p: () => [-10 + i * 7, 10 + (i % 3), -6 + (i % 2 ? 6 : -6)], t0: 19.8 + i * 0.25, t1: 20.0 + i * 0.25, every: 0.03, life: 1.8, size: 0.25, grow: 2.4, rise: 0.1, drift: [0.2, 0.1], spread: 0.4, seed: 7150 + i })));
        G.add(flak.im); upd[1].push(flak.update);
        const sD = flag('', 'DEZEMBRO DE 1972', { height: 2.4, side: -1, BH: 0.7 }); sD.group.position.set(-6, gh(-6, 12), 12); G.add(sD.group);
        const sB = flag('', 'BOMBARDEIROS B-52', { height: 2.8, side: 1, BH: 0.7 }); sB.group.position.set(4, gh(4, 10), 10); G.add(sB.group);
        const s15 = flag('15', 'B-52 PERDIDOS', { height: 3.2, side: -1, BH: 0.8 }); s15.group.position.set(-2, gh(-2, 6), 6); G.add(s15.group);
        upd[1].push((t) => { sD.pop(t, 14.3, 23.4); sB.pop(t, 18.9, 23.4); s15.pop(t, 21.6, 23.5); });
      }

      // ============================================================ 2 · PARIS, 27/1/1973: o acordo é assinado (respiro)
      {
        const G = GR[2], b = B(7201);
        b.box(16, 0.1, 12, [0, -0.05, 0], '#7a3b2c', { amt: 0.3 }); b.box(16, 6, 0.2, [0, 3, -4.5], '#ece4cf', { amt: 0.2 }); for (const x of [-4, 0, 4]) { b.box(1.4, 3.2, 0.06, [x, 2.6, -4.38], '#9fb6c8'); b.box(0.1, 3.4, 0.08, [x, 2.6, -4.34], '#c9a65a'); }
        b.cyl(2.3, 2.3, 0.1, 28, [0, 0.8, -0.8], '#2f5a3a', { amt: 0.2 }); b.cyl(0.6, 0.8, 0.8, 10, [0, 0.4, -0.8], '#4a3426');
        for (let k = 0; k < 8; k++) { const a = k / 8 * 6.28; b.box(0.45, 0.9, 0.45, [Math.cos(a) * 2.8, 0.45, -0.8 + Math.sin(a) * 2.8], '#5b3b28'); }
        b.cyl(0.02, 0.02, 2.6, 6, [-0.6, 3.6, -0.8], '#c9a65a'); b.ico(0.4, [-0.6, 2.3, -0.8], '#fff3d6');
        G.add(b.mesh({ cast: true }));
        const fl = [[drawUS50, -2.6], [drawSVN, -1.0], [drawNVN, 1.0], [drawPRG, 2.6]].map(([d, x], i) => { const f = clothFlag(d, 0.8, 0.53, 2.3, 'pa' + i); f.group.position.set(x, 0, -3.8); G.add(f.group); return f; });
        upd[2].push((t) => fl.forEach((f, i) => f.hoist(t, 22.5, 23.4)));
        const people = personGeo('#3d4654', '#2c323b', 7210, false);
        upd[2].push(walkers(G, people, 8, (t, i) => { const a = i / 8 * 6.28; return [[Math.cos(a) * 2.8, 0.25, -0.8 + Math.sin(a) * 2.8], [0, -a + Math.PI, 0.02 * Math.sin(t * 2 + i)], 2.4]; }));
        const docs = [0, 1, 2, 3].map((k) => { const d = doc(['ACORDO DE PARIS', '27 · 1 · 1973'], { sig: k === 0, fs: 30 }); const a = (k / 4) * 6.28 + 0.4; d.position.set(Math.cos(a) * 1.4, 0.86, -0.8 + Math.sin(a) * 1.4); d.rotation.set(-Math.PI / 2, 0, -a + Math.PI / 2); G.add(d); return d; });
        const sig = doc(['ACORDO DE PARIS', '27 · 1 · 1973'], { sig: true, fs: 30 }); G.add(sig);
        const pens = [0, 1, 2, 3].map((k) => { const pb = B(7220 + k); pb.cyl(0.02, 0.015, 0.3, 6, [0, 0.15, 0], '#22252b'); pb.cyl(0.021, 0.021, 0.05, 6, [0, 0.28, 0], '#c9a65a'); const m = pb.mesh(); G.add(m); return m; });
        upd[2].push((t) => { const a0 = 0.4; docs[0].visible = false; sig.visible = true; sig.position.copy(docs[0].position); sig.rotation.copy(docs[0].rotation);
          const draw = K.seg(t, SIGN, SIGN + 1.4); sig.material.opacity = 1; docs.forEach((d, k) => { if (k) d.visible = true; });
          pens.forEach((p, k) => { const a = (k / 4) * 6.28 + a0, cx = Math.cos(a) * 1.4, cz = -0.8 + Math.sin(a) * 1.4, w = K.seg(t, SIGN + k * 0.15, SIGN + 1.4 + k * 0.15), down = w > 0 && w < 1 ? 1 : 0; p.position.set(cx + 0.15 * Math.sin(w * 20), 0.86 + 0.02 + (1 - down) * 0.08, cz + 0.1 * (w - 0.5)); p.rotation.set(0.5, 0, 0.4); });
          sig.material.map.offset.set(0, 0); sig.scale.setScalar(1 + 0.02 * draw); });
        const sD = flag('27 DE JANEIRO', 'DE 1973', { height: 1.6, side: -1, BH: 0.55 }); sD.group.position.set(-2.0, 0, 1.6); G.add(sD.group);
        const sA = flag('', 'ACORDO DE PARIS', { height: 2.0, side: 1, BH: 0.6 }); sA.group.position.set(1.8, 0, 1.8); G.add(sA.group);
        upd[2].push((t) => { sD.pop(t, 25.2, 31.3); sA.pop(t, 29.2, 31.3); });
      }

      // ============================================================ 3 · 29/3/1973: a última bandeira americana desce
      {
        const G = GR[3];
        const gh = (x, z) => smooth(30, 70, Math.hypot(x, z)) * (1 + 5 * (0.5 + 0.5 * N.fbm(x * 0.04, z * 0.04, 3, 73)));
        G.add(terrain(260, 260, 100, 100, 0, 0, gh, (c, n, i) => L.tone(Math.abs(c.z + 4) < 3 ? '#8f8d86' : PAL.khaki, i * 1.3, 1.1), 7301));
        const b = B(7302), r = K.rng(7303);
        for (let k = 0; k < 20; k++) b.box(1.6, 0.02, 0.15, [-30 + k * 3.2, 0.02, -4], '#f4f1ea');
        for (let k = 0; k < 4; k++) b.box(3, 2.4, 3, [-14 + k * 4, 1.2, -12], '#a09a6c');
        G.add(b.mesh());
        const tr = []; for (let i = 0; i < 80; i++) { const a = r() * 6.28, d = 24 + r() * 40; tr.push({ x: Math.cos(a) * d, z: Math.sin(a) * d, y: gh(Math.cos(a) * d, Math.sin(a) * d), s: 1.4 + r(), k: r() < 0.6 ? 1 : 0, rot: r() * 6 }); }
        forest(G, tr, [treeGeo(7310, PAL.jungle), palmGeo(7311)], SWAY);
        const fUS = clothFlag(drawUS50, 1.0, 0.66, 3.6, 'us73'); fUS.group.position.set(1.5, 0, 2); G.add(fUS.group);
        upd[3].push((t) => { const a = 33.6, c = 35.6; fUS.hoist(t < a ? 0 : a + c - t, a, c); if (t < a) fUS.hoist(99, 0, 1); });
        const guard = personGeo('#55633d', '#3d4a3a', 7320, true);
        upd[3].push(walkers(G, guard, 2, (t, i) => [[1.5 + (i ? 0.6 : -0.6), 0, 2.4], [0, -Math.PI / 2, 0], 1.8]));
        const cargo = new THREE.Mesh(planeGeo(7330, '#7e8a7a'), L.MAT); cargo.castShadow = true; G.add(cargo);
        upd[3].push((t) => { const u = Math.max(0, t - 32.0); cargo.position.set(4 - 1.0 * u * u - 2 * u, 1.2 + Math.max(0, u - 2) * Math.max(0, u - 2) * 1.2, -4); cargo.rotation.set(0, 0, -0.18 * K.seg(t, 33.4, 34.4)); cargo.scale.setScalar(4.5); });
        const sD = flag('29 DE MARÇO', 'DE 1973', { height: 2.0, side: -1, BH: 0.65 }); sD.group.position.set(-1.4, 0, 4.6); G.add(sD.group);
        const sN = flag('', 'SEM FORÇAS AMERICANAS', { height: 2.4, side: 1, BH: 0.55 }); sN.group.position.set(3.6, 0, 4.4); G.add(sN.group);
        upd[3].push((t) => { sD.pop(t, 31.8, 36.6); sN.pop(t, 33.6, 36.7); });
      }

      // ============================================================ 4 · SAIGON, 29/4/1975: helicópteros tiram gente às pressas
      {
        const G = GR[4];
        const gh = (x, z) => smooth(30, 70, Math.hypot(x, z)) * (1 + 3 * (0.5 + 0.5 * N.fbm(x * 0.04, z * 0.04, 3, 74)));
        G.add(terrain(260, 260, 100, 100, 0, 0, gh, (c, n, i) => L.tone(PAL.road, i * 1.3, 1.1), 7401));
        const b = B(7402), r = K.rng(7403);
        for (let k = 0; k < 70; k++) { const x = -30 + (k % 10) * 6 + r(), z = -30 + Math.floor(k / 10) * 7 + r(); if (Math.hypot(x, z) < 5) continue; house(b, 3.6, 3.6, 2 + r() * 6, ['#e9cf8f', PAL.cream, '#d7e3ea', '#efd9c0', '#e2e8d4'][k % 5], ['#8e5a46', '#5d6670', '#7a5a4a'][k % 3], [x, 0, z]); }
        b.box(5, 6, 5, [0, 3, 0], '#e2e8d4', { amt: 0.3 }); b.box(3.2, 0.1, 3.2, [0, 6.05, 0], '#5d666d'); b.cyl(1.2, 1.2, 0.02, 20, [0, 6.11, 0], '#f4ead6'); b.box(0.06, 1.8, 0.6, [-1.9, 7.0, 0], PAL.iron, { rot: [0, 0, 0.4] });
        G.add(b.mesh());
        const tr = []; for (let i = 0; i < 60; i++) { const x = -40 + r() * 80, z = -40 + r() * 80; tr.push({ x, z, y: 0, s: 1.4 + r(), k: 1, rot: r() * 6 }); }
        forest(G, tr, [palmGeo(7410)], SWAY);
        const hel = [0, 1, 2].map((i) => { const h = hueyParts(7420 + i), g = new THREE.Group(); g.add(h.body); h.rotor.position.y = 0.73; g.add(h.rotor); g.scale.setScalar(2.2); G.add(g); return { g, rotor: h.rotor }; });
        const HL = [43.4, 45.6, 47.8];
        upd[4].push((t) => hel.forEach(({ g, rotor }, i) => { const t0 = HL[i], land = K.seg(t, t0 - 2.2, t0, K.ease.out), go = K.seg(t, t0 + 1.0, t0 + 3.4, K.ease.in);
          g.visible = land > 0 && go < 1; g.position.set(-24 * (1 - land) + 22 * go, 6.12 + 10 * (1 - land) + 9 * go * go, 0.0 - 12 * go); g.rotation.set(0, Math.PI, 0.12 * (1 - land) - 0.12 * go); rotor.rotation.y = t * 34; }));
        const q = crowdGeo('#cfd9e2', '#3d4654', false, 7430);
        upd[4].push(walkers(G, q, 18, (t, i) => { const gone = HL.findIndex((h) => t > h + 0.2 + (i % 6) * 0.12 && Math.floor(i / 6) === HL.indexOf(h)); if (gone >= 0) return null; const k = i - Math.floor(i / 6) * 0; return [[-1.4 + (i % 6) * 0.35, 6.1, 1.6 + Math.floor(i / 6) * 0.35], [0, Math.PI, 0], 2]; }));
        const street = crowdGeo('#e9c46a', '#3d4654', true, 7431);
        upd[4].push(walkers(G, street, 80, (t, i) => [[-6 + (i % 20) * 0.6 + 0.2 * Math.sin(t + i), 0, 5.2 + Math.floor(i / 20) * 0.6], [0, Math.PI, 0], 2]));
        const sM = flag('', 'MAS A GUERRA CONTINUA', { height: 3.0, side: -1, BH: 0.6 }); sM.group.position.set(-4.6, 6.1, 2.4); G.add(sM.group);
        const sD = flag('29 DE ABRIL', 'DE 1975', { height: 2.6, side: 1, BH: 0.7 }); sD.group.position.set(2.0, 6.1, 1.8); G.add(sD.group);
        const sS = flag('', 'SAIGON', { height: 2.0, side: -1, BH: 0.6 }); sS.group.position.set(-2.4, 6.1, 2.4); G.add(sS.group);
        upd[4].push((t) => { sM.pop(t, 37.7, 41.0); sD.pop(t, 41.2, 46.6); sS.pop(t, 46.0, 46.7); });
      }

      // ============================================================ 5 · 30/4/1975: tanques derrubam o portão; a bandeira sobe no palácio (respiro)
      {
        const G = GR[5];
        const gh = (x, z) => smooth(30, 70, Math.hypot(x, z)) * (1 + 3 * (0.5 + 0.5 * N.fbm(x * 0.04, z * 0.04, 3, 75)));
        G.add(terrain(260, 260, 100, 100, 0, 0, gh, (c, n, i) => L.tone(Math.abs(c.x) < 2.6 && c.z > -6 ? PAL.road : PAL.grass, i * 1.3, 1.1), 7501));
        const b = B(7502), r = K.rng(7503);
        b.box(16, 4, 4, [0, 2.4, -10], '#f1e6d0', { amt: 0.3 }); for (let k = 0; k < 14; k++) b.box(0.4, 3.0, 0.3, [-7.2 + k * 1.1, 2.3, -7.9], '#d9c9ac'); b.box(16.4, 0.3, 4.4, [0, 4.5, -10], '#cdbfa6'); b.box(6, 0.8, 4, [0, 0.4, -10], '#cdbfa6');
        b.box(4.4, 0.6, 4.4, [0, 4.95, -10], '#e2d6bd');
        for (const s of [-1, 1]) { for (let k = 0; k < 8; k++) b.box(0.12, 1.4, 0.12, [s * (3 + k * 1.2), 0.7, 6], PAL.iron); b.box(9.6, 0.1, 0.1, [s * 7.2, 1.3, 6], PAL.iron); b.box(0.6, 1.8, 0.6, [s * 2.9, 0.9, 6], '#e2d6bd'); }
        G.add(b.mesh());
        const tr = []; for (let i = 0; i < 70; i++) { const x = -40 + r() * 80, z = -30 + r() * 60; if (Math.abs(x) < 10 && z > -14 && z < 10) continue; tr.push({ x, z, y: gh(x, z), s: 1.4 + r(), k: r() < 0.5 ? 1 : 0, rot: r() * 6 }); }
        forest(G, tr, [treeGeo(7510, PAL.forest), palmGeo(7511)], SWAY);
        // portão em duas folhas que caem quando o tanque passa
        const gates = [-1, 1].map((s) => { const gb = B(7520 + s + 1); for (let k = 0; k < 6; k++) gb.box(0.06, 1.6, 0.06, [s * (0.2 + k * 0.4), 0.8, 0], PAL.iron); gb.box(2.4, 0.08, 0.06, [s * 1.2, 1.4, 0], PAL.iron); gb.box(2.4, 0.08, 0.06, [s * 1.2, 0.2, 0], PAL.iron); const m = gb.mesh(); m.position.set(s * 2.6 * 0 , 0, 6); const g = new THREE.Group(); g.position.set(-s * 2.6, 0, 6); m.position.set(0, 0, 0); g.add(m); G.add(g); return { g, s }; });
        upd[5].push((t) => gates.forEach(({ g, s }) => { const u = K.seg(t, GATE, GATE + 0.6, K.ease.in); g.rotation.set(-u * 1.45, s * u * 0.3, 0); }));
        const tk = tankGeo(7530, '#55633d');
        upd[5].push(walkers(G, tk, 3, (t, i) => { const z = 26 - (t - 47.4 - i * 1.0) * 6.9; const zz = Math.max(z, -4 + i * 2.6); return [[(i - 1) * 1.8 * (zz < 6 ? 1 : 0.3), 0, zz], [0, -Math.PI / 2, 0], 2.0]; }));
        const dust = smoke(200, SMOKE_LIGHT, [0, 1, 2].map((i) => ({ p: (tb) => { const z = Math.max(26 - (tb - 47.4 - i) * 6.9, -4 + i * 2.6); return [(i - 1) * 1.8 * (z < 6 ? 1 : 0.3), 0.3, z + 1.4]; }, t0: 47.4 + i, t1: 53.0, every: 0.07, life: 1.6, size: 0.2, grow: 2.4, rise: 0.4, drift: [0.3, 0.1], spread: 0.4, seed: 7540 + i })));
        G.add(dust.im); upd[5].push(dust.update);
        const fP = clothFlag(drawPRG, 1.2, 0.8, 3.0, 'prg75'); fP.group.position.set(0, 5.25, -10); G.add(fP.group); upd[5].push((t) => fP.hoist(t, PRG, PRG + 1.2));
        const fS = clothFlag(drawSVN, 1.2, 0.8, 3.0, 'svn75'); fS.group.position.set(0.4, 5.25, -10); G.add(fS.group); upd[5].push((t) => { const a = 51.4, c = 52.6; fS.hoist(t < a ? 99 : a + c - t, a, c); if (t < a) fS.hoist(99, 0, 1); });
        const sD = flag('', '30 DE ABRIL', { height: 1.8, side: -1, BH: 0.6 }); sD.group.position.set(-4.0, 0, 10); G.add(sD.group);
        const sP = flag('', 'PALÁCIO PRESIDENCIAL', { height: 2.6, side: 1, BH: 0.6 }); sP.group.position.set(4.4, 0, -4); G.add(sP.group);
        const sR = flag('', 'O SUL SE RENDE', { height: 2.4, side: -1, BH: 0.65 }); sR.group.position.set(-4.6, 0, -3.6); G.add(sR.group);
        upd[5].push((t) => { sD.pop(t, 47.8, 55.4); sP.pop(t, 50.6, 55.4); sR.pop(t, 52.6, 55.5); });
        const bA = birds(10, [0, 0, -8], 12, 9, 7550); G.add(bA.im); upd[5].push(bA.update);
      }

      // ============================================================ 6 · O CUSTO: 58.220 nomes no muro; do lado vietnamita, 3,8 milhões
      {
        const G = GR[6];
        const gh = (x, z) => 0.0 + smooth(14, 70, Math.hypot(x, z)) * (1 + 5 * (0.5 + 0.5 * N.fbm(x * 0.04, z * 0.04, 3, 76)));
        G.add(terrain(300, 300, 110, 110, 0, 0, gh, (c, n, i) => L.tone(PAL.grass, i * 1.3, 1.1), 7601));
        // o muro em V, preto e polido, com nomes que aparecem em linhas
        const wall = [-1, 1].map((s) => { const p = paperSheet(9, 1.8, (ctx, W, H) => { ctx.fillStyle = '#15181c'; ctx.fillRect(0, 0, W, H); ctx.fillStyle = '#9aa3ad'; for (let row = 0; row < 26; row++) for (let c = 0; c < 22; c++) { if (K.hash(row * 31 + c, s + 3) < 0.12) continue; ctx.fillRect(10 + c * (W / 22), 8 + row * (H / 26), W / 22 - 14 - 20 * K.hash(row, c), 3); } }, { glow: 0.18, px: 1400 }); p.position.set(s * 4.3, 0.9, -4 - 1.5 * 0); p.rotation.set(0, -s * 0.2, 0); G.add(p); return p; });
        const cover = [-1, 1].map((s) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(9, 1.8), new THREE.MeshStandardMaterial({ color: '#15181c', roughness: 0.3, metalness: 0.2 })); m.position.copy(wall[s > 0 ? 1 : 0].position).add(new THREE.Vector3(0, 0, 0.005)); m.rotation.copy(wall[s > 0 ? 1 : 0].rotation); G.add(m); return m; });
        upd[6].push((t) => cover.forEach((m, k) => { const u = K.seg(t, 56.5 + k * 0.4, 60.6 + k * 0.4); m.scale.set(1, Math.max(0.001, 1 - u), 1); m.position.y = 0.9 + 0.9 * u; }));
        const vis = personGeo('#cfd9e2', '#3d4654', 7610, false);
        upd[6].push(walkers(G, vis, 6, (t, i) => [[-6 + i * 2.2 + 0.2 * (t - 55), 0, -2.6 + 0.2 * (i % 2)], [0, Math.PI / 2 - 0.4 * (i % 2), 0], 2.4]));
        // campo de incensos e marcos: cresce colina acima para os mortos vietnamitas
        const N_M = 1200, mk = B(7620); mk.box(0.08, 0.3, 0.04, [0, 0.15, 0], '#f4f1ea'); const mg = mk.geo();
        const r = K.rng(7621), MK = Array.from({ length: N_M }, () => { const a = (r() - 0.5) * 2.2 + Math.PI / 2, d = 6 + r() * 40; return [Math.cos(a) * d + 18, Math.sin(a) * d * 0.6 + 10, r()]; });
        upd[6].push(walkers(G, mg, N_M, (t, i) => { const [x, z, k] = MK[i]; const born = 63.4 + (Math.hypot(x - 18, z - 10) / 46) * 7; const s = K.spring(t - born, 3, 0.5); if (s <= 0.01) return null; return [[x, gh(x, z), z], [0, k * 3, 0], [1.2, 1.2 * s, 1.2]]; }));
        const glowM = new THREE.InstancedMesh(new THREE.SphereGeometry(0.04, 5, 3), glowMat('#ffbf6a', 3), N_M); glowM.frustumCulled = false; G.add(glowM);
        upd[6].push((t) => { for (let i = 0; i < N_M; i++) { const [x, z, k] = MK[i], born = 63.4 + (Math.hypot(x - 18, z - 10) / 46) * 7, on = t > born + 0.3 ? 1 : 0.001; K.place(glowM, i, [x, gh(x, z) + 0.4, z], [0, 0, 0], on * (1 + 0.2 * Math.sin(t * 9 + k * 40))); } glowM.instanceMatrix.needsUpdate = true; });
        const smk = smoke(400, SMOKE_LIGHT, [0, 1, 2, 3, 4, 5].map((i) => ({ p: () => [MK[i * 37][0], gh(MK[i * 37][0], MK[i * 37][1]) + 0.4, MK[i * 37][1]], t0: 64 + i * 0.4, every: 0.12, life: 3.5, size: 0.05, grow: 2.2, rise: 0.6, drift: [0.2, 0.1], spread: 0.05, seed: 7630 + i })));
        G.add(smk.im); upd[6].push(smk.update);
        const sAN = flag('', 'ARQUIVO NACIONAL DOS EUA', { height: 2.2, side: -1, BH: 0.55 }); sAN.group.position.set(-3.6, 0, 1.0); G.add(sAN.group);
        const s58 = flag('58.220', 'MILITARES AMERICANOS MORTOS', { height: 2.8, side: 1, BH: 0.85 }); s58.group.position.set(1.4, 0, -1.4); G.add(s58.group);
        const sVN = flag('', 'SEM CONTAGEM ÚNICA', { height: 2.2, side: -1, BH: 0.6 }); sVN.group.position.set(12, gh(12, 8), 8); G.add(sVN.group);
        const s38 = flag('3,8 MILHÕES', 'DE MORTES VIOLENTAS · ESTIMATIVA DE 2008', { height: 3.4, side: 1, BH: 0.85 }); s38.group.position.set(18, gh(18, 10), 10); G.add(s38.group);
        upd[6].push((t) => { sAN.pop(t, 56.0, 80); s58.pop(t, 57.7, 80); sVN.pop(t, 63.2, 80); s38.pop(t, 68.7, 80); });
        const bA = birds(8, [6, 0, 4], 14, 8, 7640); G.add(bA.im); upd[6].push(bA.update);
      }
    },

    keys: [
      [0.0, [-4.5, 2.6, 4.5], [-1.5, 1.4, -1.5]], [2.8, [-1.0, 2.4, 2.4], [-0.6, 1.2, -1.5]], [5.6, [1.2, 2.6, 2.4], [1.2, 0.8, -1.5]], [8.4, [4.6, 2.4, 3.6], [3.4, 1.2, 0.8]], [11.2, [5.6, 3.4, 4.8], [3.4, 1.6, 0.8]], [12.7, [4.0, 7.0, 4.0], [2.0, 5.0, 0.0]], [13.2, [2.0, 27.0, 6.0], [0.0, 24.0, 0.0]],
      [13.8, [30.0, 16.0, 20.0], [26.0, 12.0, -6.0]], [16.4, [22.0, 15.0, 16.0], [14.0, 12.0, -6.0]], [18.6, [8.0, 12.0, 18.0], [-2.0, 2.0, -6.0]], [21.2, [0.0, 10.0, 16.0], [-6.0, 8.0, -6.0]], [23.0, [-4.0, 12.0, 18.0], [-10.0, 4.0, -6.0]], [23.5, [-4.0, 16.0, 16.0], [-6.0, 14.0, 0.0]], [24.0, [-4.0, 27.0, 14.0], [-6.0, 24.0, 0.0]],
      [24.6, [0.0, 4.6, 6.4], [0.0, 1.0, -1.2]], [27.0, [-2.4, 2.8, 3.6], [0.0, 0.9, -0.8]], [28.6, [0.9, 2.0, 1.8], [0.9, 0.9, 0.4]], [30.0, [1.4, 1.7, 1.2], [0.9, 0.86, 0.3]], [31.3, [1.4, 3.0, 2.0], [1.0, 2.0, 0.0]], [31.8, [0.0, 27.0, 4.0], [0.0, 24.0, -2.0]],
      [32.4, [10.0, 4.0, 12.0], [2.0, 2.0, -2.0]], [33.6, [4.6, 2.6, 7.0], [1.5, 2.4, 2.0]], [35.6, [3.0, 1.6, 5.0], [1.5, 2.0, 2.0]], [36.7, [2.0, 6.0, 6.0], [1.0, 5.0, 0.0]], [37.2, [0.0, 27.0, 6.0], [-2.0, 24.0, 0.0]],
      [37.8, [-18.0, 22.0, 26.0], [0.0, 4.0, 0.0]], [41.0, [-10.0, 14.0, 16.0], [0.0, 6.0, 0.0]], [43.6, [-6.0, 9.0, 9.0], [-1.0, 6.6, 0.5]], [46.0, [4.0, 9.5, 9.0], [0.0, 7.0, 0.0]], [46.7, [2.0, 12.0, 8.0], [0.0, 10.0, 0.0]], [47.2, [0.0, 27.0, 8.0], [0.0, 24.0, 0.0]],
      [47.8, [6.0, 4.0, 30.0], [0.0, 1.0, 16.0]], [50.0, [4.0, 3.5, 17.0], [0.0, 1.0, 4.0]], [52.2, [-3.0, 3.0, 4.0], [0.0, 2.0, -6.0]], [53.6, [-1.0, 3.0, -1.0], [0.0, 6.0, -10.0]], [55.3, [-0.6, 3.6, -2.0], [0.0, 7.0, -10.0]], [55.6, [-0.4, 9.0, -2.0], [0.0, 9.0, -8.0]], [56.0, [0.0, 27.0, 0.0], [0.0, 24.0, -6.0]],
      [56.5, [0.0, 2.6, 8.0], [0.0, 1.0, -4.0]], [58.4, [-2.0, 1.8, 3.4], [-3.0, 1.0, -4.0]], [60.6, [2.6, 2.4, 5.0], [4.0, 1.0, -4.0]], [62.8, [10.0, 4.0, 22.0], [14.0, 1.0, 8.0]], [66.0, [14.0, 5.0, 24.0], [17.0, 1.0, 9.0]], [69.4, [20.0, 4.0, 20.0], [18.0, 2.0, 10.0]], [73.2, [8.0, 12.0, 34.0], [18.0, 0.0, 6.0]],
    ],
    fov: [[0, 40], [13.2, 40], [13.8, 40], [24.0, 40], [24.6, 36], [31.8, 40], [32.4, 40], [37.2, 40], [37.8, 40], [47.2, 40], [47.8, 38], [56.0, 40], [56.5, 40], [73.2, 40]],
    ap: [[0, 0.02], [13.2, 0.0], [24.0, 0.0], [24.6, 0.03], [31.8, 0.0], [32.4, 0.01], [56.0, 0.0], [56.5, 0.02], [62.8, 0.0], [73.2, 0.0]],

    sound({ P, PR, N, T, ev, sign, whoosh, boom, W, K }) {
      // 0 · gráfica
      P('roller', 0.3, { dur: 12.5, gain: 0.7 }); P('press', 0.5, { gain: 0.6 }); ev(0.3, 'roller', 'a prensa gira');
      sign(2.0, 'C6', -0.3, 'placa 1971', 'word:1971');
      for (let i = 0; i < 16; i++) P('paper', 2.8 + i * 0.5, { gain: 0.45, pan: 0.2 }); ev(2.8, 'paper', 'jornais saem da prensa um a um', 'word:vazam');
      sign(4.5, 'E6', 0.3, 'placa DOCUMENTOS DO PENTÁGONO', 'word:Documentos');
      for (let k = 0; k < 10; k++) P('paper', 8.4 + k * 0.2, { gain: 0.35, pan: 0.5 }); P('thud', 10.4, { gain: 0.7, f: 120 }); ev(8.4, 'paper', 'a pilha de 7 mil páginas sobe', 'word:7');
      sign(8.6, 'G6', -0.3, 'placa 7 MIL PÁGINAS', 'word:7');
      whoosh(12.7);
      // 1 · B-52
      P('wind', 13.2, { dur: 10.8, gain: 0.35 }); P('engine', 14.0, { dur: 9.5, f: 38, gain: 0.8 }); P('jet', 14.2, { dur: 8, gain: 0.5 }); ev(14.0, 'engine', 'formação de B-52 ronca no céu', 'word:dezembro');
      sign(14.3, 'C6', -0.3, 'placa DEZEMBRO DE 1972', 'word:dezembro');
      BOMBS.forEach((b, i) => { if (i % 2 === 0) P('bomb', b.t, { dist: 0.5, gain: 0.55, pan: -0.6 + i * 0.05 }); }); ev(18.4, 'bomb', 'tapete de bombas sobre o Norte', 'word:maciços');
      sign(18.9, 'E6', 0.3, 'placa BOMBARDEIROS B-52', 'word:bombardeiros');
      for (let i = 0; i < 6; i++) P('cannon', 19.8 + i * 0.25, { dist: 0.7, gain: 0.5, pan: -0.4 + i * 0.16 }); ev(19.8, 'cannon', 'antiaérea estoura no céu');
      P('riser', 21.6, { dur: 2.2, gain: 0.5 }); P('whoosh', 22.2, { gain: 0.6 }); boom(23.6, 0.6); ev(21.6, 'riser', 'dois B-52 caem soltando fumaça', 'word:Quinze');
      sign(21.6, 'G5', -0.3, 'placa 15 B-52 PERDIDOS', 'word:Quinze');
      whoosh(23.5);
      // 2 · Paris
      N(24.0, { dur: 6.9, color: 'pink', filter: 'lowpass', f: 500, a: 0.4, hold: 6, gain: 0.04 }); P('shutter', 24.6, { gain: 0.5 }); P('shutter', 25.3, { gain: 0.4 }); ev(24.6, 'shutter', 'fotógrafos em Paris');
      sign(25.2, 'D6', -0.3, 'placa 27 DE JANEIRO DE 1973', 'word:27');
      for (let k = 0; k < 4; k++) P('stroke', SIGN + k * 0.15, { dur: 1.3, gain: 0.8, pan: -0.4 + k * 0.25 }); ev(SIGN, 'stroke', 'quatro canetas assinam o acordo', 'word:assinado');
      sign(29.2, 'F6', 0.3, 'placa ACORDO DE PARIS', 'word:acordo');
      P('thud', 30.1, { gain: 0.5, f: 200 }); P('applause', 30.2, { dur: 2.6, gain: 0.6 }); ev(30.1, 'applause', 'canetas pousam; aplausos no respiro');
      whoosh(31.3);
      // 3 · tropas saem
      P('wind', 31.3, { dur: 5.9, gain: 0.35 }); P('prop', 31.4, { dur: 5, gain: 0.7 }); ev(32.0, 'prop', 'o último avião decola', 'word:29');
      sign(31.8, 'C6', -0.3, 'placa 29 DE MARÇO DE 1973', 'word:29');
      P('flagRaise', 33.6, { dur: 2, gain: 0.8 }); P('bell', 33.7, { gain: 0.35, f: 420 }); ev(33.6, 'flag', 'a bandeira americana desce', 'word:não');
      sign(33.6, 'A5', 0.3, 'placa SEM FORÇAS AMERICANAS', 'word:forças');
      whoosh(36.7);
      // 4 · Saigon 1975
      P('wind', 37.2, { dur: 10, gain: 0.35 }); P('crowd', 37.3, { dur: 9.9, n: 14, from: 0.4, to: 0.6, gain: 0.6 }); P('shouts', 41.0, { dur: 6, n: 10, gain: 0.5 }); ev(37.3, 'crowd', 'multidão na rua de Saigon');
      sign(37.7, 'E6', -0.3, 'placa MAS A GUERRA CONTINUA', 'word:Paris'); sign(41.2, 'C6', 0.3, 'placa 29 DE ABRIL DE 1975', 'word:abril');
      P('heli', 41.2, { dur: 6.0, gain: 0.9 }); ev(41.2, 'heli', 'helicópteros pousam no telhado e partem cheios', 'word:helicópteros');
      sign(46.0, 'G6', -0.3, 'placa SAIGON', 'word:Saigon');
      whoosh(46.7);
      // 5 · palácio
      P('engine', 47.4, { dur: 6, f: 55, gain: 0.8 }); P('march', 47.6, { dur: 5, every: 0.12, n: 40, gain: 0.3 }); ev(47.4, 'engine', 'tanques avançam pela avenida', 'word:tanques');
      sign(47.8, 'D6', -0.3, 'placa 30 DE ABRIL', 'word:30,');
      P('impact', GATE, { gain: 1.0 }); P('thud', GATE + 0.3, { gain: 0.8, f: 90 }); boom(GATE, 0.5); ev(GATE, 'impact', 'o tanque derruba o portão', 'word:palácio');
      sign(50.6, 'F6', 0.3, 'placa PALÁCIO PRESIDENCIAL', 'word:palácio');
      P('flagRaise', 51.4, { dur: 1.2, gain: 0.6 }); ev(51.4, 'flag', 'a bandeira do Sul desce', 'word:Sul');
      sign(52.6, 'A5', -0.3, 'placa O SUL SE RENDE', 'word:Sul');
      P('flagRaise', PRG, { dur: 3.5, gain: 0.9 }); P('wind', PRG, { dur: 3.5, gain: 0.4 }); ev(PRG, 'flag', 'respiro: a bandeira sobe no palácio');
      whoosh(55.6);
      // 6 · o custo
      P('wind', 56.0, { dur: 17.2, gain: 0.3 }); P('birds', 56.3, { dur: 6, n: 4, gain: 0.3 }); ev(56.0, 'ambient', 'muro em silêncio');
      sign(56.0, 'C6', -0.3, 'placa ARQUIVO NACIONAL DOS EUA', 'word:Arquivo');
      P('shimmer', 56.5, { gain: 0.5 }); for (let k = 0; k < 12; k++) P('tick', 56.7 + k * 0.36, { gain: 0.4, f: 1800 }); ev(56.5, 'shimmer', 'os nomes surgem no muro, linha por linha');
      sign(57.7, 'E5', 0.3, 'placa 58.220 MILITARES AMERICANOS MORTOS', 'word:58.220');
      sign(63.2, 'D6', -0.3, 'placa SEM CONTAGEM ÚNICA', 'word:não');
      for (let k = 0; k < 14; k++) P('plim', 63.4 + k * 0.5, { gain: 0.25, f: 600 + (k % 5) * 90, pan: -0.5 + (k % 7) * 0.15 }); ev(63.4, 'plim', 'marcos e incensos acendem colina acima', 'word:única.');
      sign(68.7, 'C5', 0.3, 'placa 3,8 MILHÕES DE MORTES VIOLENTAS', 'word:3,8');
      T(70.0, { f: 110, type: 'sine', dur: 3.2, a: 1, hold: 1.5, gain: 0.05 }); ev(70.0, 'tone', 'nota grave de fecho');
    },
  });
})());
