// B02: Vietnã 1955–1963 (voz12b 122,5–191,6 s) no estilo Low-Poly, com o kit comum (_motor/lib/lowpoly.js).
// Sete lugares: praça de Saigon (urna), rio no paralelo 17, campo de treino, Hue, cruzamento do monge, telegrama, golpe.
window.STYLE = window.registerStyle((() => {
  const L = window.LP();
  const { THREE, K, PAL, MAT, B, U, wave, SWAY, CROWDM, glowMat, treeGeo, palmGeo, personGeo, crowdGeo, hueyParts, carGeo, tankGeo, truckGeo, house, SMOKE_MID,
    paperSheet, born, walkers, blasts, flag, clothFlag, drawSVN, drawUS50, smoke, SMOKE_DARK, SMOKE_LIGHT, FIRE, birds, terrain, forest, hills, puffGeo } = L;
  const TS = [11.0, 18.3, 33.0, 43.0, 51.4, 59.6];
  const RESP = [{ s0: 48.6, s1: 51.3, d: 3.0, at: 51.15 }, { s0: 65.3, s1: 66.6, d: 2.5, at: 66.44 }];
  const HUEY = [[-6, 0, -4, 28.8], [4, 0, -7, 29.6], [9, 0, 2, 30.4]];
  const SHOTS = [39.3, 39.45, 39.62, 39.9];
  const GOLPE = 65.3, DARK = 67.0;

  return L.style({
    id: 'vietna-b02-lowpoly', name: 'Low-Poly: Vietnã B02 (1955–1963)', base: 69.1, RESP, TS,
    lights: ['day', 'br', 'day', 'dusk', 'grey', 'office', 'night'], sea: [1], night: [6], amp: [1, 0.35],
    cheer: (t) => (t > 38.5 && t < 43 ? 1 : 0),
    build({ GR, upd, N }) {
      const smooth = K.smooth;
      // ============================================================ 0 · SAIGON 1955: a urna acorrentada e a fila que vai embora
      {
        const G = GR[0];
        const gh = (x, z) => smooth(30, 60, Math.hypot(x, z)) * (1 + 5 * (0.5 + 0.5 * N.fbm(x * 0.05, z * 0.05, 3, 3)));
        G.add(terrain(220, 220, 100, 100, 0, -20, gh, (c, n, i) => tone2(gh(c.x, c.z) > 0.4 ? PAL.hill : (Math.abs(c.x) < 7 && c.z > -16 ? PAL.stone : PAL.grass), i), 2001));
        const b = B(2002), r = K.rng(2003);
        // palácio ao fundo: corpo, colunas, frontão
        b.box(14, 3.2, 4, [0, 1.6, -22], PAL.cream, { amt: 0.4 }); b.box(15, 0.4, 4.6, [0, 3.4, -22], PAL.creamDark, { amt: 0.3 });
        for (let k = 0; k < 9; k++) b.cyl(0.18, 0.22, 3.0, 7, [-5.6 + k * 1.4, 1.5, -19.7], '#f6efe2', { amt: 0.3 });
        b.box(6, 0.7, 0.5, [0, 3.95, -19.9], PAL.creamDark, { amt: 0.3 }); b.box(3, 0.5, 0.5, [0, 4.5, -19.9], PAL.creamDark, { amt: 0.3 });
        for (const s of [-1, 1]) for (let k = 0; k < 6; k++) { const x = s * (10 + k * 3.6 + r()), z = -6 - r() * 14, w = 2.4 + r(), h = 1.6 + r() * 1.4; house(b, w, 2.6, h, [PAL.ochre, PAL.cream, '#e9cf8f'][k % 3], PAL.terracotta, [x, 0, z]); }
        b.box(14, 0.05, 30, [0, 0.03, -4], '#d8ccb3', { amt: 0.3 });
        // mesa, urna e corrente
        b.box(1.6, 0.08, 0.8, [0, 0.78, 3.5], '#8a6a4a'); for (const [x, z] of [[-0.7, 3.2], [0.7, 3.2], [-0.7, 3.8], [0.7, 3.8]]) b.box(0.06, 0.76, 0.06, [x, 0.38, z], '#6b4f38');
        b.box(0.6, 0.55, 0.45, [0, 1.1, 3.5], '#e8e1d0', { amt: 0.2 }); b.box(0.3, 0.02, 0.05, [0, 1.385, 3.5], PAL.ink);
        for (let k = 0; k < 9; k++) b.box(0.08, 0.05, 0.03, [-0.32 + k * 0.08, 1.12 + 0.18 * Math.sin(k * 0.7), 3.74], '#9a9a9a', { rot: [0, 0, k % 2 ? 0.6 : -0.6], amt: 0.1 });
        b.box(0.14, 0.16, 0.06, [0, 0.98, 3.77], '#c9a23a');
        G.add(b.mesh());
        const tr = []; for (let i = 0; i < 26; i++) { const s = i % 2 ? 1 : -1; tr.push({ x: s * (7.8 + r() * 0.5), z: 6 - i * 1.2, y: 0, s: 1.3 + r() * 0.4, k: 0, rot: r() * 6 }); }
        for (let i = 0; i < 120; i++) { const a = r() * 6.28, d = 34 + r() * 40; tr.push({ x: Math.cos(a) * d, z: -20 + Math.sin(a) * d, y: gh(Math.cos(a) * d, -20 + Math.sin(a) * d), s: 1.6 + r(), k: 1, rot: r() * 6 }); }
        forest(G, tr, [palmGeo(2020), treeGeo(2021, PAL.forest)]);
        const svn = clothFlag(drawSVN, 1.6, 1.05, 4.0, 'svn0'); svn.group.position.set(0, 4.6, -22); G.add(svn.group); svn.hoist(99, 0, 1);
        // a fila: vira de costas em "nunca" e se espalha
        const qg = crowdGeo('#f1ead8', '#4b4f55', true, 2030);
        upd[0].push(walkers(G, qg, 22, (t, i) => {
          const x0 = (i % 2 ? 0.25 : -0.25), z0 = 2.7 - i * 0.55, u = Math.max(0, t - 1.5 - i * 0.04), turn = K.seg(t, 1.5 + i * 0.04, 2.0 + i * 0.04, K.ease.inOut);
          const dir = (K.hash(i, 3) - 0.5) * 1.6, d = 0.9 * u;
          return [[x0 + Math.sin(dir) * d, 0.02 * Math.abs(Math.sin(t * 9 + i)) * (u > 0 ? 1 : 0), z0 - Math.cos(dir) * d], [0, turn * (Math.PI + dir), 0]];
        }));
        const s55 = flag('', '1955', { height: 1.6, side: -1, BH: 0.55 }); s55.group.position.set(-1.6, 0, 2.2); G.add(s55.group);
        const sDiem = flag('', 'NGO DINH DIEM', { height: 2.4, side: 1, BH: 0.6 }); sDiem.group.position.set(2.4, 0, -17.4); G.add(sDiem.group);
        upd[0].push((t) => { s55.pop(t, 3.2, 10.6); sDiem.pop(t, 6.6, 10.7); });
        const bA = birds(12, [0, 0, -18], 12, 7, 2040); G.add(bA.im); upd[0].push(bA.update);
      }
      // tom com variação (atalho)
      function tone2(hex, i) { return L.tone(hex, i * 1.3, 1.1); }

      // ============================================================ 1 · O RIO NO PARALELO 17: a cerca cresce, a bandeira americana sobe
      const FENCE_T = 13.0, US_T = 15.5, BAR_T = 12.6;
      {
        const G = GR[1];
        const rc = (x) => 0.9 * Math.sin(x * 0.08);
        const bh = (x, z) => { const d = Math.abs(z - rc(x)); return d < 3.2 ? -1.0 + 0.6 * smooth(1.5, 3.2, d) : 0.25 + smooth(10, 40, d) * (1 + 6 * (0.5 + 0.5 * N.fbm(x * 0.05, z * 0.05, 3, 6))); };
        G.add(terrain(240, 200, 120, 100, 0, 0, bh, (c, n, i) => tone2(Math.abs(c.z - rc(c.x)) < 4 ? PAL.sand : (K.hash(Math.floor(c.x * 0.3), Math.floor(c.z * 0.3)) > 0.5 ? PAL.meadow : PAL.grass), i), 2101));
        const r = K.rng(2102), sp = [];
        for (let i = 0; i < 520; i++) { const x = -110 + r() * 220, z = (r() < 0.5 ? -1 : 1) * (6 + r() * 70); if (Math.abs(x) < 6 && Math.abs(z) < 12) continue; sp.push({ x, z, y: bh(x, z) - 0.05, s: 1.3 + r() * 1.3, k: r() < 0.25 ? 2 : r() < 0.6 ? 0 : 1, rot: r() * 6 }); }
        forest(G, sp, [treeGeo(2103, PAL.forest), treeGeo(2104, PAL.jungle), palmGeo(2105)], SWAY, false);
        const b = B(2110);
        b.box(1.6, 0.12, 8.0, [0, 0.35, 0], '#a07a52', { amt: 0.6 }); for (let k = 0; k < 6; k++) for (const x of [-0.7, 0.7]) b.cyl(0.07, 0.08, 1.6, 5, [x, -0.4, -3.5 + k * 1.4], '#7d5e40');
        for (let k = 0; k < 14; k++) b.box(1.66, 0.04, 0.2, [0, 0.43, -3.6 + k * 0.56], '#b68e62', { amt: 0.5 });
        b.box(0.6, 1.1, 0.6, [1.4, 0.55 + 0.25, 4.6], '#ece2cc'); b.box(0.75, 0.08, 0.75, [1.4, 1.42, 4.6], PAL.terracotta);
        G.add(b.mesh());
        // cancela que baixa
        const bar = new THREE.Group(); bar.position.set(-0.85, 1.0, 4.2); G.add(bar);
        { const bb = B(2111); bb.box(1.7, 0.08, 0.08, [0.85, 0, 0], '#e9684a', { amt: 0.2 }); for (let k = 0; k < 4; k++) bb.box(0.2, 0.085, 0.085, [0.2 + k * 0.42, 0, 0], '#f4ead6', { amt: 0.1 }); bar.add(bb.mesh()); }
        { const bb = B(2112); bb.box(0.15, 1.0, 0.15, [-0.85, 0.5, 4.2], PAL.iron); G.add(bb.mesh()); }
        // cerca que brota ao longo da margem sul
        const postGeo = (() => { const bb = B(2113); bb.cyl(0.04, 0.05, 1.0, 5, [0, 0.5, 0], '#6b5a48'); bb.box(0.02, 0.02, 1.5, [0, 0.75, 0.75], '#8a8a8a', { amt: 0.1 }); bb.box(0.02, 0.02, 1.5, [0, 0.45, 0.75], '#8a8a8a', { amt: 0.1 }); return bb.geo(); })();
        const FP = []; for (let k = -40; k <= 40; k++) { const x = k * 1.5; if (Math.abs(x) < 1.2) continue; FP.push({ x, z: rc(x) + 3.6, d: Math.abs(x) }); }
        upd[1].push(walkers(G, postGeo, FP.length, (t, i) => { const f = FP[i], u = K.spring(t - FENCE_T - f.d * 0.025, 3, 0.4); if (u <= 0.001) return null; return [[f.x, bh(f.x, f.z), f.z], [0, Math.PI / 2, 0], [1, Math.max(0.01, u), 1]]; }));
        upd[1].push((t) => { bar.rotation.z = -K.lerp(1.4, 0, K.seg(t, BAR_T, BAR_T + 0.7, K.ease.out)); });
        const svn = clothFlag(drawSVN, 1.0, 0.66, 3.2, 'svn1'), us = clothFlag(drawUS50, 1.0, 0.6, 3.2, 'us1');
        svn.group.position.set(2.6, bh(2.6, 6), 6); us.group.position.set(3.8, bh(3.8, 6.4), 6.4); G.add(svn.group, us.group);
        upd[1].push((t) => { svn.hoist(99, 0, 1); us.hoist(t, US_T, US_T + 1.3); });
        const s17 = flag('17', 'PARALELO', { height: 2.0, side: 1, BH: 0.6, numAfter: true }); s17.group.position.set(-2.6, bh(-2.6, 5.5), 5.5); G.add(s17.group);
        upd[1].push((t) => s17.pop(t, 11.4, 18.0));
        const bR = birds(10, [0, 0, 0], 9, 4.5, 2120); G.add(bR.im); upd[1].push(bR.update);
      }

      // ============================================================ 2 · CAMPO DE TREINO: 685 → 16 MIL, helicópteros pousam
      {
        const G = GR[2];
        const gh = (x, z) => smooth(26, 50, Math.hypot(x, z)) * (1.5 + 7 * (0.5 + 0.5 * N.fbm(x * 0.04, z * 0.04, 3, 8)));
        G.add(terrain(240, 240, 110, 110, 0, 0, gh, (c, n, i) => tone2(gh(c.x, c.z) > 0.5 ? (K.hash(Math.floor(c.x * 0.3), Math.floor(c.z * 0.3)) > 0.5 ? PAL.jungle : PAL.forest) : (Math.abs(c.x) < 2 || Math.abs(c.z) < 1.5 ? '#c9b48c' : '#b9b27c'), i), 2201));
        const r = K.rng(2202), sp = []; for (let i = 0; i < 520; i++) { const a = r() * 6.28, d = 28 + r() * 60; sp.push({ x: Math.cos(a) * d, z: Math.sin(a) * d, y: gh(Math.cos(a) * d, Math.sin(a) * d) - 0.05, s: 1.4 + r() * 1.4, k: r() < 0.5 ? 0 : 1, rot: r() * 6 }); }
        forest(G, sp, [treeGeo(2203, PAL.forest), treeGeo(2204, PAL.jungle)], SWAY, false);
        const tentGeo = (() => { const bb = B(2205); const g = new THREE.CylinderGeometry(0.01, 1.0, 0.8, 4, 1); g.rotateY(Math.PI / 4); bb.raw(g, [0, 0.4, 0], PAL.khaki, { scale: [1.4, 1, 0.9], amt: 0.5 }); return bb.geo(); })();
        const TENT = []; for (let gx = -4; gx <= 4; gx++) for (let gz = -3; gz <= 3; gz++) { if (Math.abs(gx) < 1 && Math.abs(gz) < 1) continue; TENT.push({ x: gx * 3.2 + (r() - 0.5) * 0.4, z: gz * 3.0 + (r() - 0.5) * 0.4, d: Math.hypot(gx, gz), rot: (r() - 0.5) * 0.1 }); }
        upd[2].push(walkers(G, tentGeo, TENT.length, (t, i) => { const T = TENT[i], t0 = T.d < 1.6 ? -1 : 28.6 + T.d * 0.35, u = K.spring(t - t0, 3, 0.45); if (u <= 0.001) return null; return [[T.x, 0, T.z], [0, T.rot, 0], [1, Math.max(0.01, u), 1]]; }));
        const sold = personGeo(PAL.olive, PAL.oliveDark, 2206, true);
        // formações: uma pequena (685), depois várias aparecem (16 mil)
        const FORM = [[0, 0, 0]]; for (let k = 0; k < 10; k++) { const a = k / 10 * 6.28 + 0.3, d = 7 + (k % 3) * 3.5; FORM.push([Math.cos(a) * d, k, Math.sin(a) * d]); }
        upd[2].push(walkers(G, sold, FORM.length * 24, (t, i) => {
          const f = FORM[Math.floor(i / 24)], j = i % 24, t0 = f[1] === 0 ? 18.3 : 28.8 + f[1] * 0.22; if (t < t0) return null;
          const step = Math.sin(t * 6 + (j % 6)) * 0.25 * (j < 12 ? 1 : -1), drill = K.smooth(t0, t0 + 0.4, t);
          return [[f[0] + (j % 6) * 0.38 - 0.95, 0.015 * Math.abs(Math.sin(t * 6 + j)), f[2] + Math.floor(j / 6) * 0.42 - 0.6 + 0.08 * step], [0, Math.PI / 2, 0], [1, drill, 1]];
        }));
        // helicópteros chegam e pousam
        HUEY.forEach(([x, y, z, tl], i) => {
          const h = hueyParts(2210 + i); const g = new THREE.Group(); g.add(h.body); h.rotor.position.y = 0.73; g.add(h.rotor); G.add(g);
          upd[2].push((t) => { const u = K.seg(t, tl - 4, tl, K.ease.out); g.visible = t > tl - 4.5; g.position.set(x + 22 * (1 - u), 0.02 + 9 * Math.pow(1 - u, 1.6), z - 6 * (1 - u)); g.rotation.set(0, 0.3, 0.15 * (1 - u)); h.rotor.rotation.y = t * (u < 1 ? 40 : 40 * Math.max(0.3, 1 - (t - tl) * 0.15)); });
        });
        const dust = smoke(160, SMOKE_LIGHT, HUEY.map(([x, , z, tl], i) => ({ p: () => [x, 0.1, z], t0: tl - 0.8, t1: tl + 1.2, every: 0.05, life: 1.6, size: 0.35, grow: 2.2, rise: 0.25, drift: [0.6, 0.3], spread: 1.6, seed: 2220 + i })));
        G.add(dust.im); upd[2].push(dust.update);
        const s61 = flag('', 'MAIO DE 1961', { height: 1.7, side: -1, BH: 0.55 }); s61.group.position.set(-2.3, 0, 2.4); G.add(s61.group);
        const s685 = flag('685', 'ASSESSORES', { height: 2.2, side: 1, BH: 0.6 }); s685.group.position.set(1.9, 0, 1.4); G.add(s685.group);
        const s16 = flag('16 MIL', 'NO FIM DE 1963', { height: 5.0, side: 1, BH: 1.6 }); s16.group.position.set(-3, 0, 6); G.add(s16.group);
        upd[2].push((t) => { s61.pop(t, 20.7, 27.6); s685.pop(t, 23.2, 27.8); s16.pop(t, 31.0, 32.8); });
      }

      // ============================================================ 3 · HUE, MAIO DE 1963: a polícia atira, a multidão corre
      {
        const G = GR[3];
        const gh = (x, z) => smooth(30, 55, Math.hypot(x, z)) * (1 + 5 * (0.5 + 0.5 * N.fbm(x * 0.05, z * 0.05, 3, 10)));
        G.add(terrain(220, 220, 100, 100, 0, 0, gh, (c, n, i) => tone2(gh(c.x, c.z) > 0.4 ? PAL.hill : (Math.abs(c.z) < 3 ? PAL.road : '#c8bea6'), i), 2301));
        const b = B(2302), r = K.rng(2303);
        b.box(8, 2.6, 4, [0, 1.3, -6], '#e8dcc0', { amt: 0.4 }); b.box(8.4, 0.3, 4.4, [0, 2.75, -6], PAL.creamDark);
        b.cyl(0.05, 0.09, 5.0, 4, [2.4, 5.4, -6], PAL.iron); for (let k = 0; k < 4; k++) b.box(0.9 - k * 0.18, 0.04, 0.04, [2.4, 4.2 + k * 0.8, -6], PAL.iron);
        for (let k = 0; k < 18; k++) { const s = k % 2 ? 1 : -1, x = -22 + (k >> 1) * 5 + r(), z = s * (6 + r() * 3); if (Math.abs(x) < 5 && s < 0) continue; if (Math.abs(x) < 10 && s > 0) continue; house(b, 3 + r(), 3, 1.6 + r() * 1.4, [PAL.ochre, '#e9cf8f', PAL.cream][k % 3], '#8e5a46', [x, 0, z]); }
        G.add(b.mesh());
        const tr = []; for (let i = 0; i < 140; i++) { const a = r() * 6.28, d = 20 + r() * 50; tr.push({ x: Math.cos(a) * d, z: Math.sin(a) * d, y: gh(Math.cos(a) * d, Math.sin(a) * d), s: 1.3 + r(), k: r() < 0.5 ? 0 : 1, rot: r() * 6 }); }
        forest(G, tr, [treeGeo(2320, PAL.forest), palmGeo(2321)]);
        const crowdM = new THREE.InstancedMesh(crowdGeo('#e39a3c', '#5b4a3a', false, 2330), CROWDM, 90); crowdM.castShadow = true; crowdM.frustumCulled = false; G.add(crowdM);
        const C0 = Array.from({ length: 90 }, (_, i) => ({ x: -4 + (i % 15) * 0.55 + (K.hash(i, 1) - 0.5) * 0.3, z: -1.0 + Math.floor(i / 15) * 0.55 + (K.hash(i, 2) - 0.5) * 0.3, a: (K.hash(i, 3) - 0.5) * 2.6 }));
        upd[3].push((t) => { C0.forEach((c, i) => { const u = Math.max(0, t - SHOTS[0] - 0.1 - K.hash(i, 4) * 0.3), d = 2.2 * u * (1 - 0.15 * Math.min(u, 3)); K.place(crowdM, i, [c.x + Math.sin(c.a) * d, 0.03 * Math.abs(Math.sin(t * 13 + i)) * (u > 0 ? 1 : 0), c.z + Math.cos(c.a) * d], [0, u > 0 ? c.a : Math.PI, 0], 1); }); crowdM.instanceMatrix.needsUpdate = true; });
        const pol = personGeo('#d9d2b4', '#5d6670', 2331, true);
        upd[3].push(walkers(G, pol, 12, (t, i) => [[-3.5 + i * 0.7, 0, -3.6], [0, 0, 0], 1]));
        const muz = smoke(60, FIRE, SHOTS.map((s, i) => ({ p: () => [-3.0 + i * 1.6, 0.32, -3.3], t0: s, t1: s + 0.06, every: 0.02, life: 0.18, size: 0.18, grow: 1, rise: 0, drift: [0, 0.6], spread: 0.1, seed: 2340 + i })));
        const gun = smoke(80, SMOKE_LIGHT, SHOTS.map((s, i) => ({ p: () => [-3.0 + i * 1.6, 0.32, -3.2], t0: s, t1: s + 0.1, every: 0.03, life: 1.6, size: 0.15, grow: 1.6, rise: 0.4, drift: [0.2, 0.4], spread: 0.15, seed: 2350 + i })));
        G.add(muz.im, gun.im); upd[3].push(muz.update, gun.update);
        const sHue = flag('', 'HUE · MAIO DE 1963', { height: 2.0, side: -1, BH: 0.55 }); sHue.group.position.set(-4.4, 0, 3.2); G.add(sHue.group);
        const s9 = flag('9', 'MORTOS', { height: 2.4, side: 1, BH: 0.62 }); s9.group.position.set(3.4, 0, 2.6); G.add(s9.group);
        upd[3].push((t) => { sHue.pop(t, 36.4, 42.6); s9.pop(t, 41.7, 42.8); });
      }

      // ============================================================ 4 · SAIGON, 11/6/1963: o anel de monges e a coluna de fumaça (sem fogo, sem close)
      {
        const G = GR[4];
        const gh = (x, z) => smooth(40, 70, Math.hypot(x, z)) * (1 + 4 * (0.5 + 0.5 * N.fbm(x * 0.05, z * 0.05, 3, 11)));
        G.add(terrain(240, 240, 100, 100, 0, 0, gh, (c, n, i) => tone2(gh(c.x, c.z) > 0.4 ? PAL.hill : (Math.abs(c.x) < 2.2 || Math.abs(c.z) < 2.2 ? PAL.road : '#c9bfa8'), i), 2401));
        const b = B(2402), r = K.rng(2403);
        for (let gx = -5; gx <= 5; gx++) for (let gz = -5; gz <= 5; gz++) { if (gx === 0 || gz === 0) continue; if (r() < 0.15) continue; const x = gx * 5.5 + (gx > 0 ? -1 : 1) * 0.6, z = gz * 5.5 + (gz > 0 ? -1 : 1) * 0.6, h = 1.4 + r() * 2.6; house(b, 4.2, 4.2, h, [PAL.cream, '#e9cf8f', PAL.ochre, '#d9c39a'][(gx * 7 + gz * 3 + 99) % 4], '#8e5a46', [x, 0, z]); }
        b.box(0.04, 0.02, 60, [0, 0.05, 0], PAL.roadLine); b.box(60, 0.02, 0.04, [0, 0.05, 0], PAL.roadLine);
        G.add(b.mesh());
        const car = carGeo(); car.position.set(0.9, 0, -0.6); car.rotation.y = 0.4; G.add(car);
        const monk = new THREE.InstancedMesh(crowdGeo('#e8912c', '#e8912c', false, 2420), CROWDM, 60); monk.castShadow = true; monk.frustumCulled = false; G.add(monk);
        for (let i = 0; i < 60; i++) { const ring = i < 30 ? 2.2 : 3.0, a = (i % 30) / 30 * 6.28; K.place(monk, i, [Math.cos(a) * ring, 0, Math.sin(a) * ring], [0, -a - Math.PI / 2, 0], 1); } monk.instanceMatrix.needsUpdate = true;
        const people = new THREE.InstancedMesh(crowdGeo('#f1ead8', '#4b4f55', true, 2421), CROWDM, 80); people.castShadow = true; people.frustumCulled = false; G.add(people);
        for (let i = 0; i < 80; i++) { const a = r() * 6.28, d = 4.5 + r() * 3; K.place(people, i, [Math.cos(a) * d, 0, Math.sin(a) * d], [0, -a - Math.PI / 2, 0], 1); } people.instanceMatrix.needsUpdate = true;
        const col = smoke(420, SMOKE_MID, [{ p: () => [0, 0.4, 0], t0: 45.7, every: 0.03, life: 7, size: 0.2, grow: 2.8, rise: 1.5, drift: [0.45, 0.2], spread: 0.7, seed: 2430 }]);
        G.add(col.im); upd[4].push(col.update);
        const sSai = flag('11', 'DE JUNHO DE 1963 · SAIGON', { height: 3.0, side: 1, BH: 0.8 }); sSai.group.position.set(4.0, 0, 4.0); G.add(sSai.group);
        upd[4].push((t) => sSai.pop(t, 43.3, 51.0));
        const bS = birds(10, [0, 0, 0], 14, 9, 2440); G.add(bS.im); upd[4].push(bS.update);
      }

      // ============================================================ 5 · AGOSTO DE 1963: o telegrama sai do teleimpressor
      const TEL_T = 52.7;
      {
        const G = GR[5];
        const b = B(2502);
        b.box(16, 0.1, 12, [0, -0.05, 0], '#8a6a4f', { amt: 0.5 }); b.box(16, 5, 0.2, [0, 2.5, -4], '#d7cdb8', { amt: 0.3 }); b.box(0.2, 5, 12, [-6, 2.5, 0], '#cfc4ad', { amt: 0.3 });
        b.box(2.4, 2.0, 0.05, [1.5, 2.6, -3.88], '#2c3e5a', { amt: 0.2 }); b.box(2.6, 0.12, 0.15, [1.5, 1.55, -3.85], '#efe6d2');
        b.box(3.2, 0.1, 1.6, [0, 0.95, -1.4], '#6b4a33', { amt: 0.4 }); for (const [x, z] of [[-1.5, -2.1], [1.5, -2.1], [-1.5, -0.7], [1.5, -0.7]]) b.box(0.08, 0.9, 0.08, [x, 0.45, z], '#5a3e2b');
        b.box(0.9, 0.42, 0.7, [-0.4, 1.21, -1.55], '#5f6b5c', { amt: 0.3 }); b.box(0.8, 0.06, 0.25, [-0.4, 1.45, -1.3], '#3a403a'); b.box(0.7, 0.05, 0.1, [-0.4, 1.44, -1.82], '#e8e1d0');
        b.cyl(0.03, 0.03, 0.7, 5, [1.0, 1.35, -1.8], PAL.iron); b.cone(0.22, 0.25, 8, [1.0, 1.7, -1.7], '#2f5a3e', { rot: [0.5, 0, 0] });
        for (let k = 0; k < 4; k++) b.box(0.3, 0.04, 0.4, [0.9 + k * 0.02, 1.02 + k * 0.04, -1.0], '#efe6d2', { amt: 0.1 });
        G.add(b.mesh({ cast: true }));
        const lamp = new THREE.PointLight('#ffd9a0', 30, 0, 1.6); lamp.position.set(1.0, 1.55, -1.5); G.add(lamp);
        const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 6), glowMat('#ffe7b8', 4)); bulb.position.set(1.0, 1.6, -1.6); G.add(bulb);
        // a folha: sai da máquina e se desenrola sobre a mesa
        const sheet = paperSheet(0.62, 1.6, (ctx, W, H) => {
          ctx.fillStyle = '#f7f1e2'; ctx.fillRect(0, 0, W, H); ctx.fillStyle = '#22303c'; ctx.font = '700 34px monospace';
          ctx.fillText('TELEGRAMA', 30, 70); ctx.font = '400 24px monospace'; ctx.fillText('WASHINGTON → SAIGON', 30, 112); ctx.fillText('AO EMBAIXADOR', 30, 146);
          ctx.fillStyle = '#9aa0a6'; for (let i = 0; i < 26; i++) ctx.fillRect(30, 200 + i * 44, 300 + 150 * K.hash(i, 5), 14);
        }, { glow: 0.35 });
        sheet.geometry.translate(0, -0.8, 0); G.add(sheet);
        upd[5].push((t) => { const u = K.seg(t, TEL_T - 0.4, TEL_T + 3.5); sheet.position.set(-0.4, 1.46, -1.8); sheet.rotation.set(-Math.PI / 2 + 0.25 * (1 - u) + 0.04 * Math.sin(t * 12) * (u > 0 && u < 1 ? 1 : 0), 0, 0); sheet.scale.set(1, Math.max(0.01, 0.15 + 0.85 * u), 1); });
        const sAgo = flag('', 'AGOSTO DE 1963', { height: 0.8, side: -1, BH: 0.28 }); sAgo.group.position.set(-1.25, 1.0, -0.8); G.add(sAgo.group);
        upd[5].push((t) => sAgo.pop(t, 51.6, 59.2));
      }

      // ============================================================ 6 · SAIGON, 1º/11/1963: tanques até o palácio, clarão, as janelas apagam
      {
        const G = GR[6];
        const gh = (x, z) => smooth(35, 60, Math.hypot(x, z + 10)) * (1 + 5 * (0.5 + 0.5 * N.fbm(x * 0.05, z * 0.05, 3, 12)));
        G.add(terrain(220, 220, 100, 100, 0, -10, gh, (c, n, i) => tone2(gh(c.x, c.z) > 0.4 ? PAL.hill : (Math.abs(c.x) < 2.6 && c.z > -14 ? PAL.road : '#a9a28c'), i), 2601));
        const b = B(2602), r = K.rng(2603), on = B(2604), off = B(2605);
        b.box(12, 3.0, 4, [0, 1.5, -18], PAL.cream, { amt: 0.4 }); b.box(12.4, 0.35, 4.4, [0, 3.15, -18], PAL.creamDark);
        b.box(14, 0.9, 0.3, [0, 0.45, -14], '#d8cdb5'); b.box(2.4, 0.04, 0.3, [0, 0.05, -14], PAL.road);
        for (let rr = 0; rr < 2; rr++) for (let k = 0; k < 10; k++) { const p = [-4.5 + k, 0.9 + rr * 1.2, -15.98]; on.box(0.45, 0.6, 0.03, p, '#ffd27a', { amt: 0.1, shade: 0 }); off.box(0.45, 0.6, 0.03, p, '#2c3440', { amt: 0.2 }); }
        for (let k = 0; k < 16; k++) { const s = k % 2 ? 1 : -1, z = 8 - (k >> 1) * 3.2; house(b, 2.4, 2.6, 1.6 + r() * 1.2, [PAL.ochre, PAL.cream, '#e9cf8f'][k % 3], PAL.terracotta, [s * (5 + r()), 0, z]); b.cyl(0.025, 0.03, 1.2, 4, [s * 3.0, 0.6, z], PAL.iron); on.ico(0.1, 0, [s * 3.0, 1.25, z], '#fff0c8'); off.ico(0.1, 0, [s * 3.0, 1.25, z], '#3a3f46'); }
        G.add(b.mesh());
        const ON = on.mesh({ mat: glowMat('#ffd890', 2.4), cast: false }), OFF = off.mesh({ cast: false }); G.add(ON, OFF);
        const svn = clothFlag(drawSVN, 1.2, 0.8, 2.4, 'svn6'); svn.group.position.set(0, 3.3, -18); G.add(svn.group); svn.hoist(99, 0, 1);
        const tg = tankGeo(2620, '#5e6b46');
        upd[6].push(walkers(G, tg, 4, (t, i) => { const z = K.lerp(10 + i * 2.6, -10.5 + i * 2.2, K.seg(t, 59.7 + i * 0.3, 64.8 + i * 0.3, K.ease.out)); return [[(i % 2 ? 0.9 : -0.9), 0.02 * Math.abs(Math.sin(t * 20 + i)), z], [0, Math.PI / 2, 0], 1.3]; }));
        const exh = smoke(120, SMOKE_DARK, [0, 1, 2, 3].map((i) => ({ p: (tb) => [(i % 2 ? 0.9 : -0.9) + 0.5, 0.5, K.lerp(10 + i * 2.6, -10.5 + i * 2.2, K.seg(tb, 59.7 + i * 0.3, 64.8 + i * 0.3, K.ease.out)) + 1.0], t0: 59.6, t1: 65.4, every: 0.12, life: 1.6, size: 0.12, grow: 1.6, rise: 0.4, drift: [0.2, 0.3], spread: 0.1, seed: 2630 + i })));
        G.add(exh.im); upd[6].push(exh.update);
        upd[6].push(blasts(G, [{ t: GOLPE, p: [0, 1.0, -15.5], s: 1.4 }, { t: 66.45, p: [3.2, 2.2, -16.5], s: 1.0 }], 2640, { life: 4.5, smokeFor: 1.2 }));
        const glowL = new THREE.PointLight('#ffc070', 60, 0, 1.6); glowL.position.set(0, 3, -12); G.add(glowL);
        upd[6].push((t) => { const lit = t < DARK || (t < DARK + 0.35 && Math.sin(t * 90) > 0); ON.visible = lit; OFF.visible = !lit; glowL.intensity = lit ? 60 : 0; });
        const sNov = flag('1º', 'DE NOVEMBRO DE 1963', { height: 2.0, side: 1, BH: 0.6 }); sNov.group.position.set(-3.6, 0, 2.0); G.add(sNov.group);
        upd[6].push((t) => sNov.pop(t, 60.4, 66.2));
      }
    },

    // câmera: uma viagem só; nas trocas sobe até as nuvens (y≈27) e desce no lugar seguinte
    keys: [
      [0.0, [1.6, 1.5, 7.6], [0.0, 1.0, 3.5]], [2.2, [2.8, 1.9, 9.2], [0.0, 0.9, 4.5]], [5.0, [4.0, 3.0, 6.0], [0.0, 1.6, -6.0]], [8.0, [2.0, 4.6, -4.0], [0.0, 3.5, -20.0]], [10.2, [0.0, 10.0, -8.0], [0.0, 8.0, -20.0]], [11.0, [0.0, 27.0, -10.0], [-4.0, 24.0, -20.0]],
      [11.8, [-9.0, 9.0, 16.0], [0.0, 0.5, 2.0]], [13.4, [-6.0, 4.0, 11.0], [0.0, 0.5, 3.0]], [15.6, [5.5, 3.2, 11.0], [3.0, 1.8, 6.0]], [17.4, [6.0, 8.0, 12.0], [3.0, 3.0, 4.0]], [18.3, [5.0, 27.0, 8.0], [0.0, 24.0, -2.0]],
      [19.4, [12.0, 10.0, 14.0], [0.0, 0.5, 0.0]], [22.5, [5.0, 3.0, 6.5], [0.0, 0.6, 0.0]], [26.0, [-3.5, 2.6, 6.0], [0.0, 0.6, 0.0]], [28.8, [-9.0, 5.0, 9.0], [1.0, 0.5, -1.0]], [31.2, [-16.0, 18.0, 18.0], [0.0, 0.0, 0.0]], [32.4, [-12.0, 22.0, 12.0], [-6.0, 22.0, 2.0]], [33.0, [-10.0, 27.0, 10.0], [-14.0, 24.0, 0.0]],
      [34.0, [9.0, 7.0, 12.0], [0.0, 1.0, -3.0]], [36.5, [5.0, 3.6, 8.5], [-1.0, 1.0, -2.0]], [39.2, [1.5, 2.8, 5.5], [-0.5, 0.8, -1.5]], [41.0, [-1.0, 6.5, 8.0], [0.0, 0.6, 0.0]], [42.3, [-4.0, 12.0, 12.0], [-2.0, 9.0, 2.0]], [43.0, [-4.0, 27.0, 10.0], [-8.0, 24.0, 0.0]],
      [44.0, [16.0, 16.0, 18.0], [0.0, 2.0, 0.0]], [46.5, [12.0, 13.0, 13.0], [0.0, 3.0, 0.0]], [49.0, [3.0, 12.0, 17.0], [0.0, 4.0, 0.0]], [50.6, [-6.0, 14.0, 15.0], [0.0, 6.0, 0.0]], [51.4, [-6.0, 27.0, 12.0], [-10.0, 25.0, 0.0]],
      [51.9, [1.6, 3.0, 1.8], [-0.4, 1.1, -1.5]], [52.4, [1.5, 2.95, 1.7], [-0.4, 1.1, -1.5]], [53.2, [1.1, 2.75, 1.2], [-0.4, 1.08, -1.45]], [54.0, [0.5, 2.5, 0.5], [-0.4, 1.05, -1.4]], [57.0, [-1.0, 2.3, 0.6], [-0.4, 1.0, -1.3]], [58.8, [-1.8, 2.8, 1.5], [-0.2, 1.2, -1.8]], [59.6, [-1.6, 5.5, 2.6], [0.0, 5.5, -3.0]],
      [60.4, [7.0, 6.0, 18.0], [0.0, 0.8, 4.0]], [62.5, [4.5, 2.6, 9.0], [0.0, 0.8, 0.0]], [64.6, [3.5, 3.0, -2.0], [0.0, 1.2, -14.0]], [66.4, [6.0, 4.5, -4.0], [0.0, 1.6, -16.0]], [69.1, [8.0, 7.0, -1.0], [0.0, 1.6, -16.0]],
    ],
    fov: [[0, 36], [10, 40], [11, 40], [12, 36], [18.3, 40], [19.4, 36], [31.2, 40], [33, 40], [34, 36], [43, 40], [44, 34], [51.4, 40], [52, 32], [59.6, 40], [60.4, 36], [69.1, 36]],
    ap: [[0, 0.05], [10, 0.0], [11.8, 0.03], [18.3, 0.0], [19.4, 0.03], [30, 0.0], [34, 0.03], [43, 0.0], [44, 0.0], [51.4, 0.0], [52, 0.02], [59, 0.0], [60.4, 0.03], [69.1, 0.02]],

    sound({ P, PR, N, T, ev, sign, whoosh, boom, W, K }) {
      // 0 · Saigon 1955
      P('wind', 0, { dur: 11, gain: 0.35 }); P('birds', 0.3, { dur: 9, n: 6, gain: 0.5 }); ev(0, 'ambient', 'praça: vento e pássaros');
      P('crowd', 0.2, { dur: 3.5, n: 6, from: 0.25, to: 0.15, gain: 0.3 }); ev(0.2, 'ambient', 'murmúrio da fila');
      P('march', 1.6, { dur: 4, every: 0.32, n: 12, gain: 0.55 }); for (let i = 0; i < 8; i++) P('tock', 1.6 + i * 0.11, { gain: 0.35, f: 300 + 40 * (i % 3) }); ev(1.6, 'step', 'a fila vira de costas e vai embora', 'word:nunca');
      P('click', 0.9, { gain: 0.5 }); P('tock', 1.0, { gain: 0.4, f: 900 }); ev(0.9, 'chain', 'corrente bate na urna');
      sign(3.2, 'E6', -0.3, 'placa 1955', 'word:1955'); sign(6.6, 'G6', 0.3, 'placa NGO DINH DIEM', 'word:Ngo');
      P('flap', 6.0, { dur: 5, every: 0.24, gain: 0.5, pan: 0.1 }); ev(6.0, 'flag', 'bandeira do Sul bate no palácio');
      whoosh(10.5);
      // 1 · rio no paralelo 17
      P('waves', 11.0, { dur: 7.3, every: 2.2, gain: 0.35 }); P('wind', 11.0, { dur: 7.3, gain: 0.35 }); P('birds', 11.5, { dur: 6, n: 4, gain: 0.45 }); ev(11.0, 'ambient', 'rio e vento');
      sign(11.4, 'D6', -0.2, 'placa PARALELO 17', 'word:linha');
      P('thud', BAR(0.7), { gain: 0.9, f: 160 }); P('tock', BAR(0.68), { gain: 0.7, f: 420 }); ev(BAR(0.68), 'thud', 'cancela baixa na ponte');
      for (let k = 0; k < 14; k++) P('tock', 13.05 + k * 0.075, { gain: 0.5 - k * 0.02, f: 260 + (k % 4) * 30, pan: (k % 2 ? 0.4 : -0.4) * (k / 14) }); P('thud', 13.05, { gain: 0.8, f: 120 }); ev(13.05, 'fence', 'postes da cerca brotam na margem', 'word:fronteira');
      P('flagRaise', 15.5, { dur: 1.3, after: 1.5, gain: 1.0, pan: 0.3 }); ev(15.5, 'flag', 'bandeira americana sobe ao lado da do Sul', 'word:americanos');
      whoosh(17.8);
      // 2 · campo de treino
      P('wind', 18.3, { dur: 14.7, gain: 0.35 }); P('birds', 18.6, { dur: 8, n: 5, gain: 0.4 }); ev(18.3, 'ambient', 'campo aberto');
      P('march', 18.6, { dur: 14, every: 0.5, n: 30, gain: 0.55 }); ev(18.6, 'step', 'formação marcha no lugar');
      sign(20.7, 'C6', -0.3, 'placa MAIO DE 1961', 'word:maio'); sign(23.2, 'E6', 0.3, 'placa 685 ASSESSORES', 'word:685');
      HUEY.forEach(([, , , tl], i) => { P('heli', tl - 4.2, { dur: 6.5, gain: 0.75 - i * 0.12, pan: [-0.3, 0.2, 0.5][i] }); P('thud', tl, { gain: 0.8, f: 90, pan: [-0.3, 0.2, 0.5][i] }); });
      ev(HUEY[0][3] - 4.2, 'heli', 'helicópteros chegam'); ev(HUEY[0][3], 'thud', 'helicóptero pousa');
      for (let k = 0; k < 10; k++) P('pop', 28.9 + k * 0.22, { gain: 0.35, f: 500 + k * 25 }); ev(28.9, 'pop', 'barracas brotam em volta');
      sign(31.0, 'A6', 0.1, 'placa 16 MIL', 'word:16');
      whoosh(32.5);
      // 3 · Hue
      P('wind', 33.0, { dur: 10, gain: 0.3 }); P('crowd', 33.2, { dur: 6.0, n: 14, from: 0.35, to: 0.5, gain: 0.5 }); ev(33.2, 'crowd', 'ato budista: multidão');
      P('bell', 34.0, { gain: 0.35, f: 420 }); ev(34.0, 'bell', 'sino do pagode');
      sign(36.4, 'D6', -0.3, 'placa HUE · MAIO DE 1963', 'word:maio');
      SHOTS.forEach((s, i) => P('cannon', s, { dist: 0.15, gain: [0.75, 0.55, 0.6, 0.5][i], pan: -0.3 + i * 0.2 })); ev(SHOTS[0], 'shot', 'polícia atira', 'word:atira');
      P('shouts', 39.5, { gain: 0.8 }); P('march', 39.5, { dur: 3, every: 0.12, n: 25, gain: 0.6 }); ev(39.5, 'crowd', 'gritos e correria');
      sign(41.7, 'G6', 0.3, 'placa 9 MORTOS', 'word:nove');
      whoosh(42.5);
      // 4 · o monge: quase silêncio, só cidade distante, fumaça e um sino
      P('wind', 43.0, { dur: 8.4, gain: 0.28 }); P('crowd', 43.2, { dur: 7.5, n: 8, from: 0.12, to: 0.12, gain: 0.2 }); ev(43.0, 'ambient', 'cruzamento: cidade abafada');
      sign(43.3, 'E6', 0.3, 'placa 11 DE JUNHO DE 1963 · SAIGON', 'word:11');
      N(45.7, { dur: 5.5, color: 'brown', filter: 'lowpass', f: 500, a: 1.2, hold: 3.6, gain: 0.12 }); ev(45.7, 'smoke', 'coluna de fumaça sobe do centro', 'word:imola');
      P('bell', 51.15, { gain: 0.5, f: 330 }); P('bell', 51.15 + 0.01, { gain: 0.2, f: 660 }); ev(51.15, 'bell', 'sino grave no respiro');
      whoosh(51.0);
      // 5 · telegrama
      T(51.5, { f: 60, type: 'sine', dur: 8, a: 0.5, hold: 7, gain: 0.04 }); ev(51.5, 'ambient', 'zumbido da sala');
      P('typewriter', TEL(0), { dur: 3.8, gain: 0.8 }); ev(TEL(0), 'type', 'teleimpressor imprime o telegrama', 'word:telegrama');
      P('bell', TEL(3.8), { gain: 0.4, f: 1400 }); ev(TEL(3.8), 'bell', 'campainha do fim da mensagem');
      P('paper', TEL(4.2), { gain: 0.6 }); sign(51.6, 'C6', -0.2, 'placa AGOSTO DE 1963', 'word:agosto');
      whoosh(59.1);
      // 6 · golpe
      P('wind', 59.6, { dur: 9.5, gain: 0.3 }); ev(59.6, 'ambient', 'noite em Saigon');
      [0, 1, 2, 3].forEach((i) => P('engine', 59.7 + i * 0.3, { dur: 5.4, f: 38 + i * 3, gain: 0.55, pan: i % 2 ? 0.3 : -0.3 })); for (let k = 0; k < 30; k++) P('click', 59.9 + k * 0.17, { gain: 0.25 }); ev(59.7, 'engine', 'tanques avançam pela avenida');
      sign(60.4, 'D6', -0.3, 'placa 1º DE NOVEMBRO DE 1963', 'word:1º');
      boom(GOLPE, { dist: 0.3, gain: 1.0, note: 'clarão no portão do palácio', reason: 'word:golpe' });
      boom(66.45, { dist: 0.45, gain: 0.8, pan: 0.3, note: 'segunda explosão no respiro' }); N(66.5, { dur: 2, color: 'brown', filter: 'lowpass', f: 600, a: 0.05, hold: 1, gain: 0.15 });
      T(DARK - 0.05, { f: [[0, 100], [0.5, 30]], type: 'sawtooth', dur: 0.6, gain: 0.07, filter: 'lowpass', f2: 300 }); P('click', DARK, { gain: 0.6 }); ev(DARK, 'click', 'janelas do palácio apagam', 'word:seguinte');
      function BAR(x) { return 12.6 + x; }
      function TEL(x) { return 52.7 + x; }
    },
  });
})());
