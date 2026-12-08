// B06: 1968–1970 (Cronkite, 53%, My Lai, Johnson desiste, Brasil 1968 e AI-5, Nixon e a vietnamização, Kent State) no estilo Low-Poly, com o kit comum.
// Sete lugares. O respiro (2,5 s) fica sobre a vila vazia de My Lai, sem gente e sem violência na tela.
window.STYLE = window.registerStyle((() => {
  const L = window.LP();
  const { THREE, K, PAL, B, SWAY, CROWDM, glowMat, treeGeo, palmGeo, personGeo, crowdGeo, planeGeo, hutGeo, hueyParts, house,
    paperSheet, walkers, flag, clothFlag, drawUS50, drawSVN, drawBrazil, smoke, SMOKE_LIGHT, SMOKE_MID, birds, terrain, forest } = L;
  const TS = [6.5, 17.3, 29.6, 36.8, 50.6, 64.9];
  const RESP = [{ s0: 24.52, s1: 28.12, d: 2.5, at: 25.12 }, { s0: 48.86, s1: 52.46, d: 2.5, at: 49.46 }];
  const AI5 = 48.6, SHOT = 69.6;
  const smooth = K.smooth;
  // gramado de bonecos: n bonecos, `red` deles ficam vermelhos em tRed
  function pollGrid(G, upd, seed, o) {
    const GRID = Array.from({ length: 100 }, (_, i) => ({ x: o.x - 2.7 + (i % 10) * 0.6, z: o.z - 2.7 + Math.floor(i / 10) * 0.6 }));
    const RED = new Set(); { const rr = K.rng(seed); while (RED.size < o.red) RED.add(Math.floor(rr() * 100)); }
    const idx = [...RED];
    const gW = crowdGeo('#e8e1d0', '#3d4654', false, seed + 1), gR = crowdGeo('#d5262b', '#3d4654', false, seed + 2);
    upd.push(walkers(G, gW, 100, (t, i) => { const g = GRID[i], s = K.spring(t - o.born - i * 0.01, 3, 0.45); if (s <= 0.001 || (RED.has(i) && t > o.tRed)) return null; return [[g.x, 0, g.z], [0, -Math.PI / 2, 0], [1, Math.max(0.01, s), 1]]; }));
    upd.push(walkers(G, gR, o.red, (t, i) => { if (t < o.tRed) return null; const g = GRID[idx[i]], u = K.spring(t - o.tRed - i * 0.015, 3, 0.45); return [[g.x, 0, g.z + 0.25 * K.seg(t, o.tRed + 0.3, o.tRed + 0.9, K.ease.out)], [0, -Math.PI / 2, 0], [1, Math.max(0.01, Math.min(1.15, u)), 1]]; }));
  }

  return L.style({
    id: 'vietna-b06-lowpoly', name: 'Low-Poly: Vietnã B06 (1968–1970)', base: 73.4, RESP, TS,
    lights: ['office', 'day', 'dawn', 'office', 'br', 'day', 'day'], sea: [], night: [], amp: [0.2, 1, 0.6, 0.2, 1, 1, 1],
    build({ GR, upd, N }) {
      // ============================================================ 0 · ESTÚDIO DE TV: Cronkite no ar, fev 1968
      {
        const G = GR[0], b = B(6001);
        b.box(14, 0.1, 12, [0, -0.05, 0], '#3a3f47', { amt: 0.3 }); b.box(14, 6, 0.2, [0, 3, -4.6], '#4a5563', { amt: 0.3 });
        b.box(2.8, 0.8, 1.0, [0, 0.4, -2.0], '#6b4a34', { amt: 0.4 }); b.box(2.9, 0.06, 1.1, [0, 0.82, -2.0], '#4a3426');
        b.cyl(0.02, 0.02, 0.25, 5, [0.3, 0.97, -1.8], PAL.iron); b.ico(0.04, [0.3, 1.1, -1.8], '#22252b');
        // câmera de estúdio no tripé
        for (const a of [0, 2.1, 4.2]) b.cyl(0.02, 0.03, 1.3, 5, [2.4 + 0.25 * Math.cos(a), 0.6, 2.4 + 0.25 * Math.sin(a)], PAL.iron, { rot: [0.2 * Math.sin(a), 0, -0.2 * Math.cos(a)] });
        b.box(0.5, 0.42, 0.8, [2.4, 1.4, 2.4], '#5d666d', { amt: 0.3 }); b.cyl(0.13, 0.13, 0.4, 8, [2.4, 1.4, 1.85], '#22252b', { rot: [Math.PI / 2, 0, 0] });
        for (const x of [-4, 4]) { b.cyl(0.03, 0.03, 3.4, 5, [x, 1.7, 0.5], PAL.iron); b.cone(0.4, 0.5, 8, [x, 3.5, 0.5], '#22252b', { rot: [2.4, 0, 0] }); }
        G.add(b.mesh({ cast: true }));
        const tally = new THREE.Mesh(new THREE.SphereGeometry(0.04, 6, 4), glowMat('#ff3030', 3)); tally.position.set(2.4, 1.65, 2.05); G.add(tally);
        const wall = paperSheet(5.6, 2.6, (ctx, W, H) => { ctx.fillStyle = '#d9d3c2'; ctx.fillRect(0, 0, W, H); ctx.fillStyle = '#8fb47a'; ctx.beginPath(); ctx.moveTo(W * 0.42, H * 0.1); ctx.bezierCurveTo(W * 0.6, H * 0.2, W * 0.5, H * 0.5, W * 0.62, H * 0.92); ctx.lineTo(W * 0.56, H * 0.95); ctx.bezierCurveTo(W * 0.42, H * 0.6, W * 0.52, H * 0.35, W * 0.36, H * 0.14); ctx.fill(); ctx.fillStyle = '#22303c'; ctx.font = '700 60px "Bebas Neue", sans-serif'; ctx.fillText('VIETNÃ', W * 0.06, H * 0.2); }, { glow: 0.5 });
        wall.position.set(0, 2.4, -4.48); G.add(wall);
        const anchor = new THREE.Mesh(personGeo('#3d4654', '#2c323b', 6010, false), L.MAT); anchor.castShadow = true; anchor.scale.setScalar(3.6); G.add(anchor);
        upd[0].push((t) => { anchor.position.set(0, 0.15, -2.6); anchor.rotation.set(0.05 * Math.sin(t * 2.2) * (t > 0.5 ? 1 : 0), -Math.PI / 2, 0); tally.material.emissiveIntensity = 2.5 + Math.sin(t * 6); });
        const key = new THREE.SpotLight('#fff1d8', 60, 14, 0.5, 0.6, 1.4); key.position.set(-4, 3.4, 0.5); key.target.position.set(0, 1, -2.2); G.add(key, key.target);
        const sC = flag('', 'WALTER CRONKITE', { height: 1.5, side: -1, BH: 0.5 }); sC.group.position.set(-1.7, 0, -1.4); G.add(sC.group);
        const sI = flag('', 'ATOLADA NUM IMPASSE', { height: 1.9, side: 1, BH: 0.55 }); sI.group.position.set(1.7, 0, -1.2); G.add(sI.group);
        upd[0].push((t) => { sC.pop(t, 2.4, 6.0); sI.pop(t, 5.0, 6.0); });
      }

      // ============================================================ 1 · AGOSTO 1968: 53 em 100 dizem que foi um erro (1965: 24)
      {
        const G = GR[1];
        const gh = (x, z) => smooth(30, 60, Math.hypot(x, z)) * (1 + 4 * (0.5 + 0.5 * N.fbm(x * 0.05, z * 0.05, 3, 61)));
        G.add(terrain(240, 240, 100, 100, 0, 0, gh, (c, n, i) => L.tone(Math.abs(c.z + 6) < 1.3 ? PAL.road : PAL.grass, i * 1.3, 1.1), 6101));
        const b = B(6102), r = K.rng(6103);
        for (let k = 0; k < 10; k++) house(b, 3.6, 3.2, 2.0 + r() * 0.6, ['#f1e6d0', '#d7e3ea', '#efd9c0', '#e2e8d4'][k % 4], ['#7a5a4a', '#5d6670', '#8e5a46'][k % 3], [-22 + k * 5, 0, -10]);
        G.add(b.mesh());
        const tr = []; for (let i = 0; i < 50; i++) { const x = -30 + r() * 60, z = -14 - r() * 10; tr.push({ x, z, y: 0, s: 1.2 + r() * 0.6, k: 0, rot: r() * 6 }); }
        forest(G, tr, [treeGeo(6110, PAL.forest)]);
        pollGrid(G, upd[1], 6120, { x: -2.2, z: 0, red: 53, born: 7.0, tRed: 7.9 });
        pollGrid(G, upd[1], 6130, { x: 5.4, z: 0, red: 24, born: 12.9, tRed: 15.2 });
        const s68 = flag('53%', 'AGOSTO DE 1968', { height: 2.4, side: -1, BH: 0.75 }); s68.group.position.set(-5.6, 0, 3.4); G.add(s68.group);
        const sE = flag('', 'DIZEM QUE FOI UM ERRO', { height: 1.6, side: 1, BH: 0.5 }); sE.group.position.set(0.9, 0, 3.6); G.add(sE.group);
        const s65 = flag('24%', '1965', { height: 2.0, side: 1, BH: 0.7 }); s65.group.position.set(8.6, 0, 3.2); G.add(s65.group);
        upd[1].push((t) => { s68.pop(t, 8.0, 16.6); sE.pop(t, 10.6, 16.6); s65.pop(t, 15.2, 16.7); });
        const bA = birds(8, [0, 0, -4], 10, 6, 6140); G.add(bA.im); upd[1].push(bA.update);
      }

      // ============================================================ 2 · MY LAI, 16/3/1968: a vila fica vazia (respiro em silêncio)
      {
        const G = GR[2];
        const gh = (x, z) => -0.05 + smooth(14, 40, Math.hypot(x, z)) * (1 + 4 * (0.5 + 0.5 * N.fbm(x * 0.05, z * 0.05, 3, 62)));
        const paddy = (x, z) => x > 4 && Math.abs(z) < 12;
        G.add(terrain(220, 220, 100, 100, 0, 0, gh, (c, n, i) => L.tone(paddy(c.x, c.z) ? (Math.abs(((c.x - 4) % 3.5)) < 0.25 || Math.abs(c.z % 3.5) < 0.25 ? '#8f8a5c' : '#7fa8a0') : (Math.hypot(c.x + 2, c.z) < 7 ? '#c9b48a' : PAL.meadow), i * 1.3, 1.1), 6201));
        const b = B(6202), r = K.rng(6203);
        const HUTS = []; for (let i = 0; i < 12; i++) { const a = i / 12 * 6.28 + r() * 0.3, d = 3.6 + r() * 2.4; HUTS.push([-2 + Math.cos(a) * d, Math.sin(a) * d, a]); }
        const hg = hutGeo(6204); HUTS.forEach(([x, z, a]) => { const m = new THREE.Mesh(hg, L.MAT); m.position.set(x, 0, z); m.rotation.y = -a; m.scale.setScalar(1.6); m.castShadow = m.receiveShadow = true; G.add(m); });
        b.cyl(0.4, 0.45, 0.5, 9, [-2, 0.25, 0], PAL.stone); b.cyl(0.32, 0.32, 0.05, 9, [-2, 0.5, 0], '#2f4b57');
        for (let k = 0; k < 6; k++) b.cyl(0.18, 0.12, 0.2, 7, [-0.4 + r() * 2.5, 0.1, -1.5 + r() * 3], '#b08a5e', { rot: [r() < 0.5 ? 1.5 : 0, r() * 3, 0] });
        G.add(b.mesh({ cast: true }));
        const sp = []; for (let i = 0; i < 220; i++) { const a = r() * 6.28, d = 8 + r() * 40, x = -2 + Math.cos(a) * d, z = Math.sin(a) * d; if (paddy(x, z)) continue; sp.push({ x, z, y: gh(x, z), s: 1.3 + r() * 1.2, k: r() < 0.6 ? 1 : 0, rot: r() * 6 }); }
        forest(G, sp, [treeGeo(6210, PAL.jungle), palmGeo(6211)], SWAY);
        const smk = smoke(260, SMOKE_LIGHT, [3, 7, 10].map((h, i) => ({ p: () => [HUTS[h][0], 1.3, HUTS[h][1]], t0: 22.9 + i * 0.4, every: 0.1, life: 3.5, size: 0.1, grow: 1.8, rise: 1.2, drift: [0.35, 0.1], spread: 0.25, seed: 6220 + i })));
        G.add(smk.im); upd[2].push(smk.update);
        const hel = [0, 1].map((i) => { const h = hueyParts(6230 + i), g = new THREE.Group(); g.add(h.body); h.rotor.position.y = 0.73; g.add(h.rotor); g.scale.setScalar(1.3); g.rotation.set(0, Math.PI, 0.08); G.add(g); return { g, rotor: h.rotor }; });
        upd[2].push((t) => hel.forEach(({ g, rotor }, i) => { g.visible = t > 21.6 && t < 24.8; const u = t - 21.6; g.position.set(-30 + u * 13 + i * 3, 7 + i * 0.8 + u * 0.4, 6 - i * 3); rotor.rotation.y = t * 30; }));
        const sD = flag('16 DE MARÇO', 'DE 1968', { height: 2.0, side: -1, BH: 0.65 }); sD.group.position.set(-8, gh(-8, 6), 6); G.add(sD.group);
        const sM = flag('', 'MY LAI', { height: 1.7, side: 1, BH: 0.6 }); sM.group.position.set(3.0, 0, 3.6); G.add(sM.group);
        const sN = flag('347 A 504', 'MORTOS', { height: 2.4, side: -1, BH: 0.75 }); sN.group.position.set(-5.2, 0, 4.8); G.add(sN.group);
        upd[2].push((t) => { sD.pop(t, 18.3, 28.9); sM.pop(t, 24.5, 28.9); sN.pop(t, 26.7, 29.0); });
        const bA = birds(10, [-2, 0, 0], 14, 9, 6240); G.add(bA.im); upd[2].push((t) => { if (t < 22.5) bA.update(t); else bA.im.visible = false; });
      }

      // ============================================================ 3 · CASA BRANCA, 31/3/1968: Johnson não tenta a reeleição
      {
        const G = GR[3], b = B(6301);
        b.box(14, 0.1, 12, [0, -0.05, 0], '#2c4a6e', { amt: 0.3 }); b.cyl(2.2, 2.2, 0.02, 24, [0, 0.01, 0], '#d9c48a');
        b.box(14, 5, 0.2, [0, 2.5, -4], '#ece4cf', { amt: 0.2 }); for (const x of [-2.2, 2.2]) { b.box(1.2, 2.2, 0.06, [x, 2.4, -3.88], '#9fb6c8'); b.box(1.4, 2.4, 0.04, [x, 2.4, -3.9], '#f4f1ea'); }
        b.box(2.6, 0.8, 1.2, [0, 0.4, -2.2], '#5b3b28', { amt: 0.4 }); b.box(2.7, 0.06, 1.3, [0, 0.82, -2.2], '#4a3426');
        for (const x of [-0.25, 0, 0.25]) { b.cyl(0.015, 0.015, 0.3, 5, [x, 1.0, -1.85], PAL.iron); b.ico(0.045, [x, 1.17, -1.85], '#22252b'); }
        for (const x of [-2.6, 2.6]) { b.box(0.5, 0.42, 0.8, [x, 1.4, 1.8], '#5d666d', { amt: 0.3 }); b.cyl(0.03, 0.04, 1.2, 5, [x, 0.6, 1.8], PAL.iron); }
        G.add(b.mesh({ cast: true }));
        const fUS = clothFlag(drawUS50, 0.9, 0.6, 2.4, 'jUS'); fUS.group.position.set(-1.7, 0, -3.3); G.add(fUS.group);
        const fB = clothFlag((ctx, W, H) => { ctx.fillStyle = '#1f3a6e'; ctx.fillRect(0, 0, W, H); ctx.fillStyle = '#e9c46a'; ctx.beginPath(); ctx.arc(W / 2, H / 2, H * 0.25, 0, 6.28); ctx.fill(); }, 0.9, 0.6, 2.4, 'jPR'); fB.group.position.set(1.7, 0, -3.3); G.add(fB.group);
        upd[3].push((t) => { fUS.hoist(t, 28, 29); fB.hoist(t, 28, 29); });
        const lbj = new THREE.Mesh(personGeo('#3d4654', '#2c323b', 6310, false), L.MAT); lbj.castShadow = true; lbj.scale.setScalar(3.6); G.add(lbj);
        upd[3].push((t) => { lbj.position.set(0, 0.15, -2.8); lbj.rotation.set(0, -Math.PI / 2, 0.03 * Math.sin(t * 2.6)); });
        // cartaz de campanha que cai quando ele diz que não vai tentar
        const poster = paperSheet(0.9, 1.2, (ctx, W, H) => { ctx.fillStyle = '#f4f1ea'; ctx.fillRect(0, 0, W, H); ctx.fillStyle = '#1f3a6e'; ctx.fillRect(0, 0, W, H * 0.3); ctx.fillStyle = '#d5262b'; ctx.fillRect(0, H * 0.82, W, H * 0.18); ctx.fillStyle = '#1f3a6e'; ctx.font = '700 120px "Bebas Neue", sans-serif'; ctx.textAlign = 'center'; ctx.fillText('JOHNSON', W / 2, H * 0.55); ctx.fillText('1968', W / 2, H * 0.75); }, { glow: 0.4 });
        const pg = new THREE.Group(); poster.position.set(0, 0.6, 0); pg.add(poster); { const eb = B(6320); eb.box(0.05, 1.0, 0.05, [0, 0.5, 0], '#5b3b28'); pg.add(eb.mesh()); } pg.position.set(3.2, 0.1, -2.6); G.add(pg);
        upd[3].push((t) => { const u = K.seg(t, 33.9, 34.6, K.ease.in); pg.rotation.set(-u * 1.45, -0.5, 0); });
        const sD = flag('', '31 DE MARÇO', { height: 1.5, side: -1, BH: 0.5 }); sD.group.position.set(-2.0, 0, -0.6); G.add(sD.group);
        const sN = flag('', 'NÃO VAI TENTAR A REELEIÇÃO', { height: 1.9, side: 1, BH: 0.5 }); sN.group.position.set(1.6, 0, -0.4); G.add(sN.group);
        upd[3].push((t) => { sD.pop(t, 30.4, 36.1); sN.pop(t, 33.9, 36.2); });
      }

      // ============================================================ 4 · BRASIL 1968: greves em Contagem e Osasco; dezembro, o AI-5
      {
        const G = GR[4];
        const gh = (x, z) => smooth(26, 60, Math.hypot(x, z)) * (1 + 5 * (0.5 + 0.5 * N.fbm(x * 0.05, z * 0.05, 3, 64)));
        G.add(terrain(240, 240, 100, 100, 0, 0, gh, (c, n, i) => L.tone(Math.abs(c.z) < 2.2 ? PAL.road : (Math.abs(c.z) < 3 ? PAL.stone : PAL.grass), i * 1.3, 1.1), 6401));
        const b = B(6402), r = K.rng(6403);
        // fábrica com telhado serrilhado e chaminé
        b.box(14, 3.2, 7, [0, 1.6, -7.5], '#b9a98e', { amt: 0.4 }); for (let k = 0; k < 7; k++) { b.box(2, 0.9, 7, [-6 + k * 2, 3.6, -7.5], '#8a7f70', { rot: [0, 0, 0.35] }); b.box(0.1, 0.8, 6.8, [-5.1 + k * 2, 3.5, -7.5], '#2f4b57'); }
        b.box(4, 2.4, 0.1, [0, 1.2, -3.96], '#5d666d'); b.cyl(0.6, 0.8, 9, 10, [6.5, 4.5, -10], '#a5523e', { amt: 0.3 });
        for (let k = 0; k < 8; k++) house(b, 3.0, 3.0, 2.0 + r() * 1.5, ['#e9cf8f', PAL.cream, '#d7e3ea', '#efd9c0'][k % 4], '#8e5a46', [-18 + k * 5, 0, 7 + r()]);
        b.box(0.1, 3.2, 0.1, [-5, 1.6, 3.2], PAL.iron); b.box(0.5, 0.2, 0.2, [-4.8, 3.2, 3.2], PAL.iron);
        G.add(b.mesh());
        const chim = smoke(200, SMOKE_MID, [{ p: () => [6.5, 9.2, -10], t0: 36, every: 0.15, life: 5, size: 0.4, grow: 2.4, rise: 1.2, drift: [0.6, 0.2], spread: 0.2, seed: 6410 }]);
        G.add(chim.im); upd[4].push(chim.update);
        // grevistas andando pela rua; no AI-5 se dispersam e somem
        const N_W = 90, worker = crowdGeo('#d9d3c2', '#3d4654', false, 6420);
        const wpos = (t, i) => { const lane = i % 6, row = Math.floor(i / 6); const x = -14 + (t - 36.8) * 0.9 - row * 0.7 + (K.hash(i, 2) - 0.5) * 0.3, z = -1.6 + lane * 0.64; return [x, z]; };
        upd[4].push(walkers(G, worker, N_W, (t, i) => { let [x, z] = wpos(Math.min(t, AI5), i); const s = K.seg(t, AI5 + 0.2, AI5 + 1.6, K.ease.in); if (s >= 1) return null; z += Math.sign(z + 0.01) * s * 6 * (0.5 + K.hash(i, 3)); x += (K.hash(i, 4) - 0.5) * s * 4; return [[x, 0.04 * Math.abs(Math.sin(t * 7 + i)) * (1 - s), z], [0, 0, 0], 1 - 0.5 * s]; }));
        const placards = []; ['GREVE', 'VIETNÃ', 'GREVE', 'VIETNÃ', 'GREVE', 'SALÁRIO'].forEach((w, k) => { const p = paperSheet(0.7, 0.4, (ctx, W, H) => { ctx.fillStyle = '#f4f1ea'; ctx.fillRect(0, 0, W, H); ctx.fillStyle = w === 'VIETNÃ' ? '#d5262b' : '#22303c'; ctx.font = '700 120px "Bebas Neue", sans-serif'; ctx.textAlign = 'center'; ctx.fillText(w, W / 2, H * 0.72); }, { glow: 0.5 }); G.add(p); placards.push(p); });
        upd[4].push((t) => placards.forEach((p, k) => { const i = k * 13 + 3, [x, z] = wpos(Math.min(t, AI5), i), s = K.seg(t, AI5 + 0.2, AI5 + 0.9); p.visible = s < 1; p.position.set(x, 1.15 + 0.04 * Math.sin(t * 7 + k), z); p.rotation.set(0, Math.PI / 2 - 0.3, 0); p.scale.setScalar(1 - s); }));
        const fBR = clothFlag(drawBrazil, 0.9, 0.6, 3.2, 'br68'); fBR.group.position.set(-5, 0, 3.2); G.add(fBR.group); upd[4].push((t) => fBR.hoist(t, 36, 37));
        // o AI-5 cai do céu sobre a rua
        const ai5 = paperSheet(3.0, 4.0, (ctx, W, H) => { ctx.fillStyle = '#f7f1e2'; ctx.fillRect(0, 0, W, H); ctx.fillStyle = '#22303c'; ctx.textAlign = 'center'; ctx.font = '700 46px serif'; ctx.fillText('ATO INSTITUCIONAL', W / 2, 90); ctx.font = '700 120px "Bebas Neue", sans-serif'; ctx.fillStyle = '#a42a22'; ctx.fillText('Nº 5', W / 2, 230); ctx.fillStyle = '#9aa0a6'; for (let i = 0; i < 12; i++) ctx.fillRect(50, 300 + i * 32, 300 + 80 * K.hash(i, 7), 12); ctx.fillStyle = '#22303c'; ctx.font = '400 30px serif'; ctx.fillText('13 DE DEZEMBRO DE 1968', W / 2, H - 40); }, { glow: 0.45, px: 420 });
        G.add(ai5);
        upd[4].push((t) => { const u = K.seg(t, AI5 - 0.6, AI5, K.ease.in); ai5.visible = t > AI5 - 0.7; ai5.position.set(0, 0.03 + 14 * (1 - u), 0); ai5.rotation.set(-Math.PI / 2 + 0.6 * (1 - u), 0, 0.4 * (1 - u)); });
        const s68 = flag('1968', 'BRASIL', { height: 1.9, side: -1, BH: 0.65 }); s68.group.position.set(-7.6, 0, 3.4); G.add(s68.group);
        const sCO = flag('', 'GREVES EM CONTAGEM E OSASCO', { height: 2.3, side: 1, BH: 0.55 }); sCO.group.position.set(-1.0, 0, 3.4); G.add(sCO.group);
        const sAI = flag('', 'DEZEMBRO · AI-5', { height: 2.6, side: -1, BH: 0.65 }); sAI.group.position.set(3.4, 0, 3.6); G.add(sAI.group);
        upd[4].push((t) => { s68.pop(t, 37.8, 50.0); sCO.pop(t, 43.3, 50.0); sAI.pop(t, 46.1, 50.1); });
      }

      // ============================================================ 5 · NIXON, 1969: retiradas e a vietnamização
      {
        const G = GR[5];
        const gh = (x, z) => smooth(30, 70, Math.hypot(x, z)) * (1 + 5 * (0.5 + 0.5 * N.fbm(x * 0.04, z * 0.04, 3, 65)));
        G.add(terrain(260, 260, 100, 100, 0, 0, gh, (c, n, i) => L.tone(Math.abs(c.z + 4) < 3 ? '#8f8d86' : PAL.khaki, i * 1.3, 1.1), 6501));
        const b = B(6502), r = K.rng(6503);
        for (let k = 0; k < 20; k++) b.box(1.6, 0.02, 0.15, [-30 + k * 3.2, 0.02, -4], '#f4f1ea');
        b.box(1.4, 0.3, 1.0, [4, 0.15, 5], '#5d666d'); b.box(0.7, 0.95, 0.4, [4, 0.78, 4.85], '#7a2a25'); b.cyl(0.16, 0.16, 0.02, 10, [4, 0.95, 5.06], '#e9c46a', { rot: [Math.PI / 2, 0, 0] });
        for (let k = 0; k < 4; k++) b.box(3, 2.4, 3, [-14 + k * 4, 1.2, -12], '#a09a6c', { rot: [0, 0, 0] });
        b.box(0.1, 3, 0.1, [-6, 1.5, 2], PAL.iron);
        G.add(b.mesh());
        const tr = []; for (let i = 0; i < 80; i++) { const a = r() * 6.28, d = 24 + r() * 40; tr.push({ x: Math.cos(a) * d, z: Math.sin(a) * d, y: gh(Math.cos(a) * d, Math.sin(a) * d), s: 1.4 + r(), k: r() < 0.6 ? 1 : 0, rot: r() * 6 }); }
        forest(G, tr, [treeGeo(6510, PAL.jungle), palmGeo(6511)], SWAY);
        const nixon = new THREE.Mesh(personGeo('#3d4654', '#2c323b', 6520, false), L.MAT); nixon.castShadow = true; nixon.scale.setScalar(4.4); G.add(nixon);
        upd[5].push((t) => { nixon.visible = t < 57.0; nixon.position.set(4, 0.0, 4.3); nixon.rotation.set(0, -Math.PI / 2, 0.04 * Math.sin(t * 3)); });
        // avião de carga: os soldados sobem, ele decola em 60.4
        const cargo = new THREE.Mesh(planeGeo(6530, '#7e8a7a'), L.MAT); cargo.castShadow = true; G.add(cargo);
        const TO = 60.4, cpos = (t) => { const u = Math.max(0, t - TO); return [-6 - 1.2 * u * u - 2 * u, 1.2 + Math.max(0, u - 1.2) * Math.max(0, u - 1.2) * 1.0, -4]; };
        upd[5].push((t) => { const p = cpos(t); cargo.position.set(p[0], p[1], p[2]); cargo.rotation.set(0, 0, -0.18 * K.seg(t, TO + 1.0, TO + 2.0)); cargo.scale.setScalar(4.5); });
        const usS = personGeo('#55633d', '#3d4a3a', 6540, true), arvn = personGeo('#7e7a54', '#55633d', 6541, true);
        upd[5].push(walkers(G, usS, 24, (t, i) => { const u = (t - 57.2) * 2.2 - i * 0.55; if (u < 0 || t > TO + 0.1) return u < 0 && t < TO ? [[2 - (i % 2) * 0.5, 0, 1.8 + Math.floor(i / 2) * 0.55 - 6], [0, 0, 0], 1] : null; const x = 2 - u, z = -4 + 0.4; if (x < -3.5) return null; return [[x, 0.03 * Math.abs(Math.sin(t * 8 + i)), z + (i % 2) * 0.4], [0, Math.PI, 0], 1]; }));
        upd[5].push(walkers(G, arvn, 30, (t, i) => { const u = K.seg(t, 61.0 + (i % 10) * 0.08, 63.0 + (i % 10) * 0.08, K.ease.out); if (u <= 0) return null; const x = -2 + (i % 10) * 0.6, z = 6 + Math.floor(i / 10) * 0.6; return [[x, 0, z + (1 - u) * 6], [0, Math.PI / 2, 0], 1]; }));
        const fS = clothFlag(drawSVN, 0.9, 0.6, 3.0, 'svn69'); fS.group.position.set(-6, 0, 2); G.add(fS.group); upd[5].push((t) => fS.hoist(t, 61.2, 62.6));
        const sN = flag('', 'RICHARD NIXON', { height: 1.6, side: -1, BH: 0.55 }); sN.group.position.set(2.4, 0, 6.2); G.add(sN.group);
        const sDes = flag('', 'SAIR SEM PARECER DERROTADO', { height: 2.1, side: 1, BH: 0.5 }); sDes.group.position.set(5.6, 0, 6.0); G.add(sDes.group);
        const s69 = flag('1969', 'RETIRADAS', { height: 2.2, side: 1, BH: 0.7 }); s69.group.position.set(3.4, 0, -1.0); G.add(s69.group);
        const sV = flag('', 'VIETNAMIZAÇÃO', { height: 2.6, side: -1, BH: 0.6 }); sV.group.position.set(-4.2, 0, 8.6); G.add(sV.group);
        upd[5].push((t) => { sN.pop(t, 52.3, 56.6); sDes.pop(t, 53.5, 56.7); s69.pop(t, 57.3, 64.2); sV.pop(t, 61.2, 64.3); });
      }

      // ============================================================ 6 · KENT STATE, 4/5/1970: quatro estudantes mortos
      {
        const G = GR[6];
        const gh = (x, z) => 0.0 + 1.6 * smooth(2, -6, z) + smooth(30, 60, Math.hypot(x, z)) * 4 * (0.5 + 0.5 * N.fbm(x * 0.05, z * 0.05, 3, 66));
        G.add(terrain(240, 240, 100, 100, 0, 0, gh, (c, n, i) => L.tone(PAL.grass, i * 1.3, 1.1), 6601));
        const b = B(6602), r = K.rng(6603);
        b.box(12, 4, 4, [-2, 1.6 + 2, -11], '#a5523e', { amt: 0.4 }); for (let k = 0; k < 9; k++) b.box(0.7, 1.4, 0.05, [-6.4 + k * 1.1, 3.6, -8.98], '#2f4b57');
        b.box(5, 0.2, 4, [-2, 1.6 + 4.1, -11], '#5d666d');
        b.box(0.8, 1.2, 0.8, [3.6, 0.6, 1.0], '#c0603e'); b.cone(0.6, 0.6, 4, [3.6, 1.5, 1.0], '#8a7f70');
        G.add(b.mesh());
        const tr = []; for (let i = 0; i < 70; i++) { const x = -30 + r() * 60, z = -30 + r() * 40; if (Math.abs(x) < 9 && z > -10 && z < 10) continue; tr.push({ x, z, y: gh(x, z), s: 1.3 + r() * 0.7, k: 0, rot: r() * 6 }); }
        forest(G, tr, [treeGeo(6610, PAL.forest)], SWAY);
        const guard = personGeo('#55633d', '#3d4a3a', 6620, true), student = crowdGeo('#cfd9e2', '#3d4654', false, 6621), student2 = crowdGeo('#e9c46a', '#55633d', false, 6622);
        upd[6].push(walkers(G, guard, 14, (t, i) => { const x = -4.5 + i * 0.6, z = -4.6 - 0.4 * K.seg(t, SHOT + 0.5, SHOT + 2); return [[x, gh(x, z), z], [0, -Math.PI / 2, 0], 1]; }));
        const sPos = (t, i, two) => { const x = -6 + (i % 14) * 0.85 + (K.hash(i, two + 1) - 0.5) * 0.5, z0 = 2 + Math.floor(i / 14) * 0.8 + K.hash(i, two + 2) * 0.4; const s = K.seg(t, SHOT + 0.1 + K.hash(i, 5) * 0.3, SHOT + 1.6, K.ease.out); return [[x + (x * 0.4) * s, 0.04 * Math.abs(Math.sin(t * 6 + i)) * (1 - s), z0 + 6 * s], [0, -Math.PI / 2 + (s > 0.05 ? Math.PI : 0), 0], 1]; };
        upd[6].push(walkers(G, student, 56, (t, i) => sPos(t, i, 0)));
        upd[6].push(walkers(G, student2, 28, (t, i) => sPos(t, i + 56, 3)));
        // quatro velas acesas na grama
        const cb = B(6630); const CAND = [[-1.6, 1.0], [-0.6, 1.4], [0.5, 0.9], [1.4, 1.5]]; CAND.forEach(([x, z]) => cb.cyl(0.1, 0.1, 0.45, 8, [x, 0.22, z], '#f4f1ea')); const cm = cb.mesh(); G.add(cm);
        const fl = CAND.map(([x, z]) => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.075, 6, 4), glowMat('#ffcf7a', 4)); m.position.set(x, 0.52, z); G.add(m); return m; });
        const cl = new THREE.PointLight('#ffb060', 0, 4, 1.6); cl.position.set(0, 0.5, 1.2); G.add(cl);
        upd[6].push((t) => { const u = K.seg(t, 70.3, 71.3); cm.scale.set(1, Math.max(0.001, u), 1); fl.forEach((m, i) => { m.visible = u > 0.9; m.scale.setScalar(1 + 0.2 * Math.sin(t * 17 + i)); }); cl.intensity = 6 * u; });
        const s70 = flag('1970', 'TROPAS NO CAMBOJA', { height: 2.2, side: -1, BH: 0.7 }); s70.group.position.set(-5.8, gh(-5.8, 5.6), 5.6); G.add(s70.group);
        const sK = flag('4', 'ESTUDANTES MORTOS', { height: 2.0, side: 1, BH: 0.7 }); sK.group.position.set(2.6, 0, 3.6); G.add(sK.group);
        const sKS = flag('', 'KENT STATE', { height: 1.5, side: -1, BH: 0.55 }); sKS.group.position.set(-2.4, 0, 3.8); G.add(sKS.group);
        upd[6].push((t) => { s70.pop(t, 65.7, 80); sK.pop(t, 68.8, 80); sKS.pop(t, 71.8, 80); });
      }
    },

    keys: [
      [0.0, [2.6, 2.2, 5.2], [0.0, 1.3, -2.0]], [2.8, [1.0, 1.7, 2.6], [0.0, 1.4, -2.4]], [5.4, [-1.2, 1.9, 1.6], [0.0, 1.35, -2.5]], [6.0, [-1.0, 6.0, 2.0], [0.0, 5.0, -2.0]], [6.5, [0.0, 27.0, 4.0], [-2.0, 24.0, -4.0]],
      [7.1, [-2.0, 6.0, 10.0], [-2.0, 0.3, 0.0]], [9.5, [-4.0, 3.2, 6.0], [-2.0, 0.5, 0.0]], [12.0, [1.0, 4.4, 8.0], [1.0, 0.4, 0.0]], [14.6, [6.0, 3.4, 6.5], [4.4, 0.5, 0.0]], [16.4, [2.0, 5.0, 9.0], [2.0, 0.8, 0.0]], [16.9, [2.0, 10.0, 8.0], [0.0, 8.0, 0.0]], [17.3, [0.0, 27.0, 8.0], [-2.0, 24.0, 0.0]],
      [17.9, [-14.0, 8.0, 14.0], [-2.0, 1.0, 0.0]], [20.4, [-10.0, 5.0, 10.0], [-2.0, 1.0, 0.0]], [22.6, [-6.0, 6.5, 10.0], [-6.0, 6.0, 2.0]], [24.4, [-1.0, 6.5, 12.5], [-2.0, 1.0, 0.0]], [26.2, [-2.0, 5.5, 11.0], [-2.0, 0.8, 0.0]], [28.6, [-6.0, 4.0, 8.0], [-3.0, 1.2, 2.0]], [29.1, [-5.0, 10.0, 8.0], [-3.0, 8.0, 0.0]], [29.6, [-4.0, 27.0, 8.0], [-4.0, 24.0, 0.0]],
      [30.2, [0.0, 2.4, 4.6], [0.0, 1.2, -2.6]], [32.4, [-0.8, 1.8, 1.2], [0.0, 1.45, -2.7]], [34.0, [2.0, 1.8, 1.4], [2.6, 1.0, -2.4]], [35.8, [0.0, 2.6, 4.0], [0.0, 1.2, -2.6]], [36.3, [0.0, 8.0, 4.0], [0.0, 7.0, -2.0]], [36.8, [0.0, 27.0, 6.0], [-2.0, 24.0, -2.0]],
      [37.4, [-16.0, 6.0, 10.0], [-8.0, 1.5, 0.0]], [40.4, [-12.0, 3.0, 7.0], [-6.0, 1.2, 0.0]], [43.4, [-4.0, 3.0, 7.5], [-6.0, 1.2, 0.0]], [46.0, [2.0, 4.0, 9.0], [-2.0, 1.0, 0.0]], [48.0, [3.0, 7.0, 10.0], [0.0, 0.5, -1.0]], [49.7, [2.0, 8.0, 9.0], [0.0, 0.0, -0.5]], [50.2, [1.0, 11.0, 8.0], [0.0, 9.0, 0.0]], [50.6, [0.0, 27.0, 8.0], [-2.0, 24.0, 0.0]],
      [51.2, [8.0, 3.0, 11.0], [4.0, 1.3, 4.6]], [53.4, [6.4, 2.0, 8.0], [4.0, 1.4, 4.6]], [56.4, [7.0, 3.0, 9.0], [3.0, 1.2, 2.0]], [58.6, [6.0, 4.0, 6.0], [-2.0, 1.2, -3.0]], [60.8, [5.0, 4.0, 8.0], [-6.0, 2.0, -4.0]], [62.6, [2.0, 3.0, 12.0], [-2.0, 1.0, 5.0]], [64.4, [0.0, 9.0, 10.0], [-2.0, 7.0, 2.0]], [64.9, [0.0, 27.0, 10.0], [-2.0, 24.0, 0.0]],
      [65.5, [-10.0, 7.0, 14.0], [-2.0, 1.5, -4.0]], [68.4, [-3.0, 4.0, 10.0], [-1.0, 1.6, -4.0]], [70.0, [2.0, 3.0, 7.0], [0.0, 1.0, 0.0]], [71.8, [0.6, 1.8, 4.8], [0.0, 0.4, 1.2]], [73.4, [0.3, 1.3, 3.7], [0.0, 0.4, 1.2]],
    ],
    fov: [[0, 40], [6.5, 40], [7.1, 38], [17.3, 40], [17.9, 40], [29.6, 40], [30.2, 36], [36.8, 40], [37.4, 40], [50.6, 40], [51.2, 38], [64.9, 40], [65.5, 40], [73.4, 38]],
    ap: [[0, 0.03], [6.5, 0.0], [7.1, 0.02], [17.3, 0.0], [17.9, 0.0], [29.6, 0.0], [30.2, 0.03], [36.8, 0.0], [37.4, 0.0], [50.6, 0.0], [51.2, 0.02], [64.9, 0.0], [65.5, 0.0], [71.8, 0.04], [73.4, 0.02]],

    sound({ P, PR, N, T, ev, sign, whoosh, boom, W, K }) {
      // 0 · estúdio
      N(0, { dur: 6.5, color: 'pink', filter: 'lowpass', f: 600, a: 0.3, hold: 5.5, gain: 0.03 }); P('crtOn', 0.1, { gain: 0.5 }); ev(0.1, 'crtOn', 'a transmissão entra no ar');
      P('tick', 0.6, { gain: 0.3 }); P('mic', 0.9, { dur: 5, gain: 0.3 }); ev(0.9, 'mic', 'Cronkite fala no ar', 'word:fevereiro');
      sign(2.4, 'E6', -0.3, 'placa WALTER CRONKITE', 'word:Walter'); sign(5.0, 'C6', 0.3, 'placa ATOLADA NUM IMPASSE', 'word:atolada');
      whoosh(6.0);
      // 1 · pesquisa
      P('wind', 6.5, { dur: 10.8, gain: 0.3 }); P('birds', 6.7, { dur: 8, n: 5, gain: 0.4 }); ev(6.5, 'ambient', 'gramado de subúrbio');
      for (let k = 0; k < 20; k++) P('pop', 7.0 + k * 0.05, { gain: 0.22, f: 420 + k * 18 }); ev(7.0, 'pop', '100 bonecos brotam');
      for (let k = 0; k < 24; k++) P('pop', 7.9 + k * 0.03, { gain: 0.28, f: 700 + k * 12 }); P('ding', 8.0, { gain: 0.6, f: 1100 }); ev(7.9, 'pop', '53 bonecos ficam vermelhos', 'word:53%');
      sign(8.0, 'A6', -0.3, 'placa 53% AGOSTO DE 1968', 'word:53%'); sign(10.6, 'F6', 0.3, 'placa DIZEM QUE FOI UM ERRO', 'word:enviar');
      for (let k = 0; k < 14; k++) P('pop', 12.9 + k * 0.05, { gain: 0.18, f: 380 + k * 15, pan: 0.4 }); ev(12.9, 'pop', 'o gramado de 1965 brota ao lado', 'word:1965');
      for (let k = 0; k < 12; k++) P('pop', 15.2 + k * 0.03, { gain: 0.25, f: 650 + k * 12, pan: 0.4 }); sign(15.2, 'D6', 0.4, 'placa 24% 1965', 'word:24%');
      whoosh(16.9);
      // 2 · My Lai
      P('wind', 17.3, { dur: 11.8, gain: 0.35 }); P('birds', 17.5, { dur: 5, n: 6, gain: 0.45 }); ev(17.3, 'ambient', 'vila ao amanhecer: vento e pássaros');
      sign(18.3, 'C6', -0.3, 'placa 16 DE MARÇO DE 1968', 'word:16');
      P('heli', 21.6, { dur: 3.2, gain: 0.6, pan: -0.5 }); ev(21.6, 'heli', 'dois helicópteros passam', 'word:soldados');
      N(22.9, { dur: 6, color: 'brown', filter: 'lowpass', f: 300, a: 1.5, hold: 3, gain: 0.08 }); ev(22.9, 'fire', 'fumaça sobe das cabanas', 'word:matam');
      sign(24.5, 'E6', 0.3, 'placa MY LAI', 'word:My');
      P('wind', 25.0, { dur: 3, gain: 0.2 }); ev(25.0, 'silence', 'respiro: só o vento na vila vazia');
      sign(26.7, 'G5', -0.3, 'placa 347 A 504 MORTOS', 'word:347');
      whoosh(29.1);
      // 3 · Casa Branca
      N(29.6, { dur: 7.2, color: 'pink', filter: 'lowpass', f: 500, a: 0.3, hold: 6, gain: 0.03 }); P('shutter', 30.0, { gain: 0.4 }); P('shutter', 30.5, { gain: 0.3 }); ev(30.0, 'shutter', 'fotógrafos no Salão Oval');
      sign(30.4, 'D6', -0.3, 'placa 31 DE MARÇO', 'word:31'); P('mic', 31.9, { dur: 3.2, gain: 0.3 }); ev(31.9, 'mic', 'Johnson fala aos microfones', 'word:presidente');
      P('thud', 34.55, { gain: 0.8, f: 90 }); P('paper', 34.5, { gain: 0.4 }); ev(34.5, 'thud', 'cartaz JOHNSON 1968 cai no chão', 'word:não');
      sign(33.9, 'A5', 0.3, 'placa NÃO VAI TENTAR A REELEIÇÃO', 'word:não');
      whoosh(36.3);
      // 4 · Brasil
      P('wind', 36.8, { dur: 13.5, gain: 0.3 }); P('engine', 36.8, { dur: 13.6, f: 45, gain: 0.25 }); ev(36.8, 'ambient', 'fábrica e rua');
      P('flagRaise', 36.9, { dur: 1, gain: 0.4 }); P('march', 37.0, { dur: 11.5, every: 0.3, n: 38, gain: 0.45 }); P('shouts', 37.5, { dur: 11, n: 12, gain: 0.45 }); ev(37.0, 'march', 'grevistas marcham com cartazes', 'word:Brasil');
      sign(37.8, 'C6', -0.3, 'placa 1968 BRASIL', 'word:1968'); sign(43.3, 'E6', 0.3, 'placa GREVES EM CONTAGEM E OSASCO', 'word:greves');
      sign(46.1, 'G5', -0.3, 'placa DEZEMBRO · AI-5', 'word:dezembro');
      P('riser', AI5 - 1.2, { dur: 1.2, gain: 0.4 }); boom(AI5, 0.9); P('impact', AI5, { gain: 1.0 }); P('paper', AI5 + 0.05, { gain: 0.6 }); ev(AI5, 'impact', 'o AI-5 cai sobre a rua', 'word:AI-5');
      P('march', AI5 + 0.3, { dur: 1.3, every: 0.08, n: 16, gain: 0.5 }); ev(AI5 + 0.3, 'march', 'a multidão se dispersa correndo');
      whoosh(50.1);
      // 5 · Nixon e retiradas
      P('wind', 50.6, { dur: 14.3, gain: 0.35 }); P('shutter', 51.0, { gain: 0.35 }); P('mic', 52.3, { dur: 4, gain: 0.3 }); ev(52.3, 'mic', 'Nixon no púlpito', 'word:Richard');
      sign(52.3, 'D6', -0.3, 'placa RICHARD NIXON', 'word:Richard'); sign(53.5, 'F6', 0.3, 'placa SAIR SEM PARECER DERROTADO', 'word:desafio');
      P('march', 57.2, { dur: 3.2, every: 0.25, n: 13, gain: 0.5 }); P('prop', 57.0, { dur: 7.9, gain: 0.55 }); ev(57.2, 'march', 'soldados americanos sobem no avião', 'word:1969');
      sign(57.3, 'A6', 0.3, 'placa 1969 RETIRADAS', 'word:1969');
      P('jet', TO_(), { dur: 4, gain: 0.6, pan: -0.4 }); ev(TO_(), 'jet', 'o avião decola levando as tropas', 'word:retiradas');
      P('flagRaise', 61.2, { dur: 1.4, gain: 0.5 }); P('march', 61.0, { dur: 2.2, every: 0.2, n: 11, gain: 0.45 }); ev(61.0, 'march', 'soldados sul-vietnamitas assumem, bandeira sobe', 'word:vietnamização:');
      sign(61.2, 'C6', -0.3, 'placa VIETNAMIZAÇÃO', 'word:vietnamização:');
      whoosh(64.4);
      // 6 · Kent State
      P('wind', 64.9, { dur: 8.5, gain: 0.3 }); P('crowd', 65.0, { dur: 4.6, n: 14, from: 0.4, to: 0.5, gain: 0.45 }); P('shouts', 66.0, { dur: 3.4, n: 8, gain: 0.4 }); ev(65.0, 'crowd', 'estudantes protestam no gramado');
      sign(65.7, 'E6', -0.3, 'placa 1970 TROPAS NO CAMBOJA', 'word:1970');
      [0, 0.18, 0.4, 0.55].forEach((d, i) => P('cannon', SHOT + d, { dist: 0.6, gain: 0.35, pan: -0.2 + i * 0.1 })); ev(SHOT, 'shot', 'disparos da Guarda Nacional', 'word:morrem');
      P('march', SHOT + 0.2, { dur: 1.4, every: 0.07, n: 18, gain: 0.45 }); ev(SHOT + 0.2, 'march', 'estudantes correm');
      sign(68.8, 'A5', 0.3, 'placa 4 ESTUDANTES MORTOS', 'word:quatro');
      P('plim', 70.4, { gain: 0.35, f: 880 }); P('shimmer', 70.5, { gain: 0.25 }); ev(70.4, 'plim', 'quatro velas acendem');
      sign(71.8, 'D6', -0.3, 'placa KENT STATE', 'word:Kent');
      function TO_() { return 60.4; }
    },
  });
})());
