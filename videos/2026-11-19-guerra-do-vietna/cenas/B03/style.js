// B03: Golfo de Tonkin, agosto de 1964 (voz12b 191,6–250,6 s) no estilo Low-Poly, com o kit comum (_motor/lib/lowpoly.js).
// Seis lugares: golfo de dia (2/8), golfo à noite (4/8), Capitólio, plenários (416×0, 88×2), mesa da resolução, sala de rádio (estudo da NSA, radar vazio).
window.STYLE = window.registerStyle((() => {
  const L = window.LP();
  const { THREE, K, PAL, B, SWAY, CROWDM, glowMat, treeGeo, palmGeo, personGeo, crowdGeo, carGeo, destroyerGeo, shipGeo, karstGeo, house,
    paperSheet, walkers, blasts, flag, clothFlag, drawUS50, smoke, SMOKE_LIGHT, SMOKE_MID, FIRE, birds, terrain, forest } = L;
  const TS = [12.0, 17.6, 26.8, 33.0, 38.8];
  const RESP = [{ s0: 51.15, s1: 54.75, d: 3.0, at: 51.75 }];
  const ATK = 9.8, GUNS = [9.95, 10.35, 10.75], NGUNS = [13.6, 14.0, 14.45, 15.1], HOUSE_T = 28.9, SEN_T = 31.75, STAMP = 50.85, PIN = 55.4;
  const splashAt = (list, seed) => smoke(220, SMOKE_LIGHT, list.map((s, i) => ({ p: () => s.p, t0: s.t, t1: s.t + 0.15, every: 0.02, life: 1.4, size: 0.22, grow: 1.8, rise: 2.2, drift: [0.1, 0.1], spread: 0.35, seed: seed + i })));
  const buoy = (b, x, z) => { b.cyl(0.18, 0.24, 0.35, 7, [x, 0.05, z], PAL.accent, { amt: 0.2 }); b.box(0.1, 0.1, 0.1, [x, 0.28, z], PAL.cream); };

  return L.style({
    id: 'vietna-b03-lowpoly', name: 'Low-Poly: Vietnã B03 (Golfo de Tonkin)', base: 59.0, RESP, TS,
    lights: ['day', 'night', 'day', 'office', 'office', 'night'], sea: [0, 1], night: [1, 5], amp: [1, 0.6],
    build({ GR, upd, N }) {
      const smooth = K.smooth;
      // ============================================================ 0 · GOLFO DE TONKIN, 2/8/1964: torpedeiras contra o Maddox
      const MAD = (t) => [3.0 - 0.32 * t, 0, 0];
      {
        const G = GR[0];
        const ch = (x, z) => (z < -34 ? smooth(-34, -44, z) * (2 + 3 * (0.5 + 0.5 * N.fbm(x * 0.05, z * 0.05, 3, 31))) : -1);
        G.add(terrain(260, 80, 120, 40, 0, -60, ch, (c, n, i) => L.tone(ch(c.x, c.z) > 0.6 ? PAL.jungle : PAL.sand, i * 1.3, 1.1), 3001));
        const r = K.rng(3002), b = B(3003);
        for (let i = 0; i < 16; i++) { const x = -80 + i * 10 + r() * 4, z = -40 - r() * 14; const km = new THREE.Mesh(karstGeo(3010 + i, 6 + r() * 8, 2.5 + r() * 2), L.MAT); km.position.set(x, 0, z); G.add(km); }
        buoy(b, 5.2, 4.6); buoy(b, -1.4, -5.4); buoy(b, -6.8, -2.2);
        G.add(b.mesh());
        const sp = []; for (let i = 0; i < 160; i++) { const x = -110 + r() * 220, z = -46 - r() * 20; sp.push({ x, z, y: ch(x, z) - 0.05, s: 1.4 + r(), k: r() < 0.4 ? 1 : 0, rot: r() * 6 }); }
        forest(G, sp, [treeGeo(3020, PAL.jungle), palmGeo(3021)], SWAY, false);
        const mad = new THREE.Mesh(destroyerGeo(), L.MAT); mad.castShadow = true; G.add(mad);
        upd[0].push((t) => { const p = MAD(t); mad.position.set(p[0], 0.02 * Math.sin(t * 1.3), p[2]); mad.rotation.set(0.015 * Math.sin(t * 0.9), 0, 0.02 * Math.sin(t * 1.1)); });
        const wake = smoke(240, SMOKE_LIGHT, [{ p: (tb) => { const p = MAD(tb); return [p[0] + 3.6, 0.05, p[2]]; }, t0: 0, every: 0.06, life: 3.5, size: 0.14, grow: 2.4, rise: 0.02, drift: [0.4, 0.05], spread: 0.25, seed: 3030 }]);
        G.add(wake.im); upd[0].push(wake.update);
        // três torpedeiras saem da costa, disparam e dão a volta
        const boat = shipGeo(3040, 2.2), BOATS = [[-9, -30], [-3, -32], [3, -31]];
        const bpos = (t, i) => { const [x0, z0] = BOATS[i], u = K.seg(t, 6.6, ATK, K.ease.inOut), v = K.seg(t, ATK + 0.3, 12, K.ease.in); return [x0 + 2 * u - 10 * v, 0, z0 + 22 * u + 4 * v]; };
        upd[0].push(walkers(G, boat, 3, (t, i) => (t < 6.2 ? null : [bpos(t, i), [0, Math.PI / 2 + 1.4 * K.seg(t, ATK + 0.2, 11.4), 0], 0.8])));
        const bw = smoke(200, SMOKE_LIGHT, [0, 1, 2].map((i) => ({ p: (tb) => { const p = bpos(tb, i); return [p[0], 0.05, p[2] - 0.9]; }, t0: 6.4, every: 0.05, life: 2.2, size: 0.12, grow: 2.2, rise: 0.02, drift: [0.2, 0.05], spread: 0.15, seed: 3050 + i })));
        G.add(bw.im); upd[0].push(bw.update);
        // rastros dos torpedos (passam por trás do navio)
        const trail = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 0.03, 0.12), glowMat('#f4f8f6', 1.2), 3); trail.frustumCulled = false; G.add(trail);
        upd[0].push((t) => { for (let i = 0; i < 3; i++) { const p0 = bpos(ATK, i), u = K.seg(t, ATK, ATK + 2.4), len = Math.max(0.01, 14 * u); const ang = Math.atan2(MAD(ATK + 2)[0] + 6 - p0[0], 2 - p0[2]); K.place(trail, i, [p0[0] + Math.sin(ang) * len / 2, 0.04, p0[2] + 1 + Math.cos(ang) * len / 2], [0, ang + Math.PI / 2, 0], [len, 1, t > ATK ? 1 : 0.001]); } trail.instanceMatrix.needsUpdate = true; });
        const muz = smoke(80, FIRE, GUNS.map((g, i) => ({ p: () => { const p = MAD(g); return [p[0] - 2.4, 0.7, p[2] - 0.4]; }, t0: g, t1: g + 0.06, every: 0.02, life: 0.25, size: 0.3, grow: 1.2, rise: 0.2, drift: [0, 0.5], spread: 0.15, seed: 3060 + i })));
        const spl = splashAt(GUNS.map((g, i) => ({ t: g + 0.45, p: [bpos(g, i)[0] + 1.6 - i, 0, bpos(g, i)[2] - 1.5] })), 3070);
        G.add(muz.im, spl.im); upd[0].push(muz.update, spl.update);
        const s64 = flag('', 'AGOSTO DE 1964', { height: 1.6, side: -1, BH: 0.55 }); s64.group.position.set(5.2, 0.3, 4.6); G.add(s64.group);
        const sGo = flag('', 'GOLFO DE TONKIN', { height: 1.9, side: 1, BH: 0.6 }); sGo.group.position.set(-1.4, 0.3, -5.4); G.add(sGo.group);
        const s2 = flag('2', 'DE AGOSTO', { height: 1.6, side: 1, BH: 0.55 }); s2.group.position.set(-6.8, 0.3, -2.2); G.add(s2.group);
        upd[0].push((t) => { s64.pop(t, 0.9, 6.0); sGo.pop(t, 4.2, 9.0); s2.pop(t, 7.4, 11.6); });
        const bA = birds(10, [0, 0, -10], 14, 6, 3080); G.add(bA.im); upd[0].push(bA.update);
      }

      // ============================================================ 1 · GOLFO À NOITE, 4/8/1964: holofote e tiros contra o nada
      {
        const G = GR[1];
        const b = B(3101); buoy(b, 5.5, 1.0); buoy(b, -4.2, 3.0); G.add(b.mesh());
        const mad = new THREE.Mesh(destroyerGeo(), L.MAT); mad.castShadow = true; G.add(mad);
        upd[1].push((t) => { mad.position.set(1.5 - 0.3 * (t - 12), 0.03 * Math.sin(t * 1.6), 0); mad.rotation.set(0.03 * Math.sin(t * 1.2), 0, 0.03 * Math.sin(t * 1.4)); });
        const beam = new THREE.Mesh(new THREE.ConeGeometry(1.6, 16, 14, 1, true), new THREE.MeshBasicMaterial({ color: '#dfe8ff', transparent: true, opacity: 0.13, depthWrite: false, side: THREE.DoubleSide }));
        beam.geometry.translate(0, -8, 0); beam.geometry.rotateX(-Math.PI / 2); const bg = new THREE.Group(); bg.add(beam); G.add(bg);
        const lamp = new THREE.SpotLight('#dfe8ff', 120, 30, 0.12, 0.6, 1.4); bg.add(lamp); lamp.target.position.set(0, 0, -10); bg.add(lamp.target);
        upd[1].push((t) => { bg.position.set(1.5 - 0.3 * (t - 12) - 0.55, 2.0, 0); bg.rotation.set(-0.12, 0.6 * Math.sin((t - 12) * 0.7) + 0.3, 0); });
        const muz = smoke(80, FIRE, NGUNS.map((g, i) => ({ p: () => [1.5 - 0.3 * (g - 12) - 2.6, 0.7, -0.3], t0: g, t1: g + 0.06, every: 0.02, life: 0.25, size: 0.3, grow: 1.2, rise: 0.2, drift: [0, 0.5], spread: 0.15, seed: 3110 + i })));
        const spl = splashAt(NGUNS.map((g, i) => ({ t: g + 0.6, p: [-8 - i * 2.5, 0, -10 + i * 3] })), 3120);
        G.add(muz.im, spl.im); upd[1].push(muz.update, spl.update);
        const s4 = flag('4', 'DE AGOSTO', { height: 1.6, side: 1, BH: 0.55 }); s4.group.position.set(5.5, 0.3, 1.0); G.add(s4.group);
        const s2a = flag('', 'SEGUNDO ATAQUE?', { height: 1.6, side: -1, BH: 0.55 }); s2a.group.position.set(-4.2, 0.3, 3.0); G.add(s2a.group);
        upd[1].push((t) => { s4.pop(t, 12.7, 17.0); s2a.pop(t, 15.9, 17.2); });
      }

      // ============================================================ 2 · CAPITÓLIO, três dias depois
      {
        const G = GR[2];
        const gh = (x, z) => smooth(36, 64, Math.hypot(x, z + 10)) * (1 + 4 * (0.5 + 0.5 * N.fbm(x * 0.05, z * 0.05, 3, 32)));
        G.add(terrain(240, 240, 100, 100, 0, -10, gh, (c, n, i) => L.tone(Math.abs(c.x) < 2.2 && c.z > -12 ? PAL.stone : (Math.abs(c.z - 4) < 1.4 ? PAL.road : PAL.grass), i * 1.3, 1.1), 3201));
        const b = B(3202), r = K.rng(3203);
        b.box(18, 3.0, 5, [0, 1.5, -15], '#f3efe6', { amt: 0.3 }); b.box(18.6, 0.35, 5.6, [0, 3.15, -15], '#e2dccf');
        for (let k = 0; k < 12; k++) b.cyl(0.2, 0.24, 3.0, 7, [-5.5 + k * 1.0, 1.5, -12.3], '#faf7f0', { amt: 0.2 });
        b.box(7, 0.6, 1.2, [0, 3.6, -12.6], '#e2dccf'); for (let k = 0; k < 5; k++) b.box(5 + k * 0.6, 0.18, 0.5, [0, 0.09 + k * 0.18, -11.4 + k * -0.3], '#e8e2d4');
        b.cyl(2.6, 2.8, 2.2, 14, [0, 4.4, -15], '#f3efe6', { amt: 0.2 }); for (let k = 0; k < 14; k++) { const a = k / 14 * 6.28; b.cyl(0.1, 0.1, 2.0, 5, [Math.cos(a) * 2.9, 4.4, -15 + Math.sin(a) * 2.9], '#faf7f0'); }
        b.raw(new THREE.SphereGeometry(2.6, 14, 6, 0, Math.PI * 2, 0, Math.PI / 2), [0, 5.5, -15], '#f6f3ec', { amt: 0.2 }); b.cyl(0.35, 0.45, 1.0, 8, [0, 8.4, -15], '#f3efe6');
        for (const s of [-1, 1]) for (let k = 0; k < 5; k++) house(b, 3.2, 3, 1.8 + r() * 1.2, ['#e9dcc4', PAL.cream, '#d9c39a'][k % 3], '#8e5a46', [s * (14 + k * 4.2), 0, 10 + r() * 6]);
        G.add(b.mesh());
        const tr = []; for (let i = 0; i < 70; i++) { const s = i % 2 ? 1 : -1; tr.push({ x: s * (3.5 + r() * 9), z: -6 + r() * 8, y: 0, s: 1.1 + r() * 0.5, k: 0, rot: r() * 6 }); }
        for (let i = 0; i < 90; i++) { const a = r() * 6.28, d = 38 + r() * 40; tr.push({ x: Math.cos(a) * d, z: -10 + Math.sin(a) * d, y: gh(Math.cos(a) * d, -10 + Math.sin(a) * d), s: 1.6 + r(), k: 0, rot: r() * 6 }); }
        forest(G, tr, [treeGeo(3220, PAL.forest)]);
        const us = clothFlag(drawUS50, 1.3, 0.7, 2.0, 'us2'); us.group.position.set(0, 8.9, -15); G.add(us.group); us.hoist(99, 0, 1);
        const cars = [0, 1, 2].map((i) => { const c = carGeo(); G.add(c); return c; });
        upd[2].push((t) => cars.forEach((c, i) => { const x = ((t - 17.6) * (3 + i) + i * 11) % 60 - 30; c.position.set(i % 2 ? -x : x, 0, 4 + (i % 2 ? 0.5 : -0.5)); c.rotation.y = i % 2 ? Math.PI : 0; }));
        const pg = personGeo('#3d4654', '#2c323b', 3230, false);
        upd[2].push(walkers(G, pg, 24, (t, i) => { const lane = (i % 2 ? 0.6 : -0.6), u = ((t - 17.6) * 0.55 + i * 0.7) % 14; return [[lane + 0.2 * Math.sin(i), Math.max(0, (u - 9.5)) * 0.18, 3 - u], [0, Math.PI, 0], 1]; }));
        const s3 = flag('3', 'DIAS DEPOIS', { height: 1.6, side: -1, BH: 0.55 }); s3.group.position.set(-2.6, 0, 2.6); G.add(s3.group);
        const sMed = flag('', 'TODAS AS MEDIDAS NECESSÁRIAS', { height: 2.6, side: 1, BH: 0.62 }); sMed.group.position.set(3.4, 0, -6.4); G.add(sMed.group);
        upd[2].push((t) => { s3.pop(t, 18.0, 26.2); sMed.pop(t, 23.0, 26.5); });
        const bC = birds(12, [0, 0, -14], 12, 9, 3240); G.add(bC.im); upd[2].push(bC.update);
      }

      // ============================================================ 3 · PLENÁRIOS: a Câmara levanta (416×0), o Senado levanta (88×2)
      const hemi = (G, cx, rows, r0, seed, shirt, standT, keepSeated) => {
        const b = B(seed), S = [];
        for (let k = 0; k < rows; k++) { const r = r0 + k * 0.6, n = Math.floor(r * 2.6 / 0.36); b.box(0.01, 0.01, 0.01, [cx, 0, 0], '#000');
          for (let j = 0; j < n; j++) { const a = -1.3 + 2.6 * (j + 0.5) / n, x = cx + Math.sin(a) * r, z = -Math.cos(a) * r, y = k * 0.2; b.box(0.34, 0.2 + y, 0.22, [x, (0.2 + y) / 2, z], '#7a4f3a', { rot: [0, -a, 0], amt: 0.4 }); S.push({ x, y: y + 0.2, z, a, d: Math.abs(a) }); } }
        b.box(2.4, 0.9, 1.0, [cx, 0.45, 1.6], '#6b4a33'); b.box(0.5, 1.2, 0.4, [cx, 0.6, 2.4], '#5a3e2b');
        G.add(b.mesh());
        const geo = crowdGeo(shirt, '#2c323b', false, seed + 1); geo.scale(1.5, 1.5, 1.5);
        return walkers(G, geo, S.length, (t, i) => { const s = S[i], no = keepSeated(i, S.length); const u = no ? 0 : K.spring(t - standT - s.d * 0.35 - K.hash(i, 9) * 0.25, 3, 0.45); return [[s.x, s.y + 0.02, s.z], [0, -s.a, 0], [1, 0.62 + 0.38 * Math.max(0, Math.min(1.1, u)), 1]]; });
      };
      {
        const G = GR[3];
        const b = B(3301);
        b.box(60, 0.1, 30, [12, -0.05, -2], '#7d3b34', { amt: 0.4 }); b.box(60, 7, 0.3, [12, 3.5, -11], '#e6dccb', { amt: 0.3 }); b.box(0.3, 7, 30, [-10, 3.5, -2], '#e0d5c2', { amt: 0.3 }); b.box(0.3, 7, 30, [13, 3.5, -2], '#e0d5c2', { amt: 0.3 });
        for (let k = 0; k < 8; k++) { const x = -8 + k * 2.6; if (Math.abs(x) < 2.6) continue; b.box(0.5, 6.6, 0.4, [x, 3.3, -10.7], '#f3eee4', { amt: 0.2 }); }
        b.box(4, 1.6, 0.1, [0, 4.8, -10.8], '#20262e'); b.box(4, 1.6, 0.1, [26, 4.8, -10.8], '#20262e');
        G.add(b.mesh());
        upd[3].push(hemi(G, 0, 10, 3.0, 3310, '#e8e1d0', HOUSE_T, () => false));
        upd[3].push(hemi(G, 26, 4, 2.6, 3320, '#dcd3c0', SEN_T, (i) => i === 3 || i === 17));
        // placares no alto das paredes
        const board = (num, cx, t0) => { const m = paperSheet(3.8, 1.4, (ctx, W, H) => { ctx.fillStyle = '#20262e'; ctx.fillRect(0, 0, W, H); ctx.fillStyle = '#ffd27a'; ctx.font = `700 ${Math.round(H * 0.62)}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(num, W / 2, H * 0.55); }, { glow: 1.2 }); m.position.set(cx, 4.8, -10.7); G.add(m); upd[3].push((t) => { m.scale.setScalar(Math.max(0.001, K.spring(t - t0, 3, 0.45))); }); };
        board('416 × 0', 0, HOUSE_T + 0.2); board('88 × 2', 26, SEN_T + 0.2);
        const sCa = flag('', 'CÂMARA', { height: 1.3, side: -1, BH: 0.5 }); sCa.group.position.set(-2.4, 0, 2.4); G.add(sCa.group);
        const sSe = flag('', 'SENADO', { height: 1.3, side: 1, BH: 0.5 }); sSe.group.position.set(28.2, 0, 2.2); G.add(sSe.group);
        upd[3].push((t) => { sCa.pop(t, 27.4, 30.4); sSe.pop(t, 31.0, 32.6); });
      }

      // ============================================================ 4 · A RESOLUÇÃO: não é declaração de guerra, mas dá poder ao presidente
      {
        const G = GR[4];
        const b = B(3401);
        b.box(16, 0.1, 12, [0, -0.05, 0], '#6f5a48', { amt: 0.5 }); b.box(16, 5, 0.2, [0, 2.5, -4], '#d9d2c2', { amt: 0.3 }); b.box(0.2, 5, 12, [-6, 2.5, 0], '#cfc6b2', { amt: 0.3 });
        b.box(3.4, 0.1, 1.7, [0, 0.95, -1.4], '#5b3b28', { amt: 0.4 }); for (const [x, z] of [[-1.6, -2.1], [1.6, -2.1], [-1.6, -0.7], [1.6, -0.7]]) b.box(0.08, 0.9, 0.08, [x, 0.45, z], '#4a3020');
        b.box(0.7, 0.16, 0.12, [1.1, 1.08, -1.9], '#c9a23a'); b.box(0.66, 0.1, 0.02, [1.1, 1.1, -1.83], '#2c2c2c');
        b.cyl(0.03, 0.03, 0.7, 5, [-1.2, 1.35, -1.9], PAL.iron); b.cone(0.22, 0.25, 8, [-1.2, 1.7, -1.8], '#2f4a5a', { rot: [0.5, 0, 0] });
        G.add(b.mesh({ cast: true }));
        const lampL = new THREE.PointLight('#ffd9a0', 24, 0, 1.6); lampL.position.set(-1.2, 1.55, -1.6); G.add(lampL);
        const doc = (title, red) => paperSheet(0.62, 0.86, (ctx, W, H) => { ctx.fillStyle = '#f7f1e2'; ctx.fillRect(0, 0, W, H); ctx.fillStyle = '#22303c'; ctx.textAlign = 'center'; ctx.font = '700 30px serif'; title.forEach((l, i) => ctx.fillText(l, W / 2, 70 + i * 38)); ctx.fillStyle = '#9aa0a6'; for (let i = 0; i < 12; i++) ctx.fillRect(50, 200 + i * 34, 300 + 90 * K.hash(i, 6), 12); if (red) { ctx.save(); ctx.translate(W / 2, H * 0.62); ctx.rotate(-0.25); ctx.strokeStyle = '#c7362b'; ctx.lineWidth = 9; ctx.strokeRect(-170, -48, 340, 96); ctx.fillStyle = '#c7362b'; ctx.font = '700 64px "Bebas Neue", sans-serif'; ctx.textBaseline = 'middle'; ctx.fillText(red, 0, 4); ctx.restore(); } }, { glow: 0.3 });
        const war = doc(['DECLARAÇÃO', 'DE GUERRA'], null), res = doc(['RESOLUÇÃO DO', 'GOLFO DE TONKIN'], null), resA = doc(['RESOLUÇÃO DO', 'GOLFO DE TONKIN'], 'APROVADA');
        [war, res, resA].forEach((m) => { m.rotation.x = -Math.PI / 2; G.add(m); });
        const pen = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.32, 6), L.MAT); pen.geometry.rotateZ(1.2); G.add(pen);
        const ink = new THREE.Mesh(new THREE.BoxGeometry(1, 0.004, 0.012), glowMat('#1d2a6a', 1)); G.add(ink);
        upd[4].push((t) => {
          war.position.set(-0.75 - 0.5 * K.seg(t, 34.0, 35.0, K.ease.inOut), 1.006, -1.3); war.rotation.z = 0.12 + 0.25 * K.seg(t, 34.0, 35.0);
          const slide = K.seg(t, 35.4, 36.4, K.ease.inOut), p = [0.15 + 0.9 * slide, 1.008, -1.25 - 0.25 * slide];
          res.position.set(...p); resA.position.set(p[0], p[1] + 0.001, p[2]); res.visible = t < 33.75; resA.visible = !res.visible;
          const s = K.seg(t, 36.6, 37.8); pen.position.set(p[0] - 0.2 + 0.36 * s, 1.1 + 0.03 * Math.abs(Math.sin(t * 22)) * (s > 0 && s < 1 ? 1 : 0) + 0.12 * (1 - K.smooth(36.2, 36.6, t)), p[2] + 0.28); ink.scale.x = Math.max(0.001, 0.36 * s); ink.position.set(p[0] - 0.2 + 0.18 * s, 1.012, p[2] + 0.3);
        });
        const stamp = new THREE.Group(); { const sb = B(3410); sb.cyl(0.06, 0.08, 0.22, 7, [0, 0.2, 0], '#5a3e2b'); sb.box(0.26, 0.06, 0.16, [0, 0.05, 0], '#a42a22'); stamp.add(sb.mesh()); } G.add(stamp);
        upd[4].push((t) => { const d = Math.abs(t - 33.72), y = t < 33.72 ? 0.5 * K.smooth(33.72, 33.3, t) : 0.5 * K.smooth(33.9, 34.4, t); stamp.position.set(0.15, 1.01 + y, -1.2); stamp.rotation.z = -0.25; stamp.visible = t > 33.1 && t < 34.6; });
      }

      // ============================================================ 5 · SALA DE RÁDIO: estudo da NSA (2005), radar vazio, interceptações encaixadas
      {
        const G = GR[5];
        const b = B(3501);
        b.box(16, 0.1, 12, [0, -0.05, 0], '#4f5650', { amt: 0.5 }); b.box(16, 5, 0.2, [0, 2.5, -4], '#8d958c', { amt: 0.3 }); b.box(0.2, 5, 12, [-6, 2.5, 0], '#848b82', { amt: 0.3 });
        b.box(3.4, 0.1, 1.7, [0, 0.95, -1.4], '#6b6a5e', { amt: 0.4 }); for (const [x, z] of [[-1.6, -2.1], [1.6, -2.1], [-1.6, -0.7], [1.6, -0.7]]) b.box(0.08, 0.9, 0.08, [x, 0.45, z], PAL.iron);
        b.box(0.9, 0.55, 0.7, [1.25, 1.27, -1.75], '#5d6b62', { amt: 0.3 });
        b.box(2.6, 1.6, 0.06, [-1.0, 2.1, -3.88], '#b59a72', { amt: 0.5 });
        b.box(1.6, 1.0, 0.05, [2.6, 2.4, -3.88], '#0d1628'); b.box(1.7, 0.08, 0.1, [2.6, 1.86, -3.85], '#c9c2b0');
        G.add(b.mesh({ cast: true }));
        const win = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 0.9), glowMat('#2a4a7a', 0.9)); win.position.set(2.6, 2.4, -3.84); G.add(win);
        const lampL = new THREE.PointLight('#ffd9a0', 22, 0, 1.6); lampL.position.set(-0.6, 2.2, -0.8); G.add(lampL);
        // radar: tela redonda com varredura girando, sem nenhum ponto
        const rad = new THREE.Group(); rad.position.set(1.25, 1.62, -1.34); rad.rotation.x = -0.6; G.add(rad);
        rad.add(new THREE.Mesh(new THREE.CircleGeometry(0.28, 32), glowMat('#0f3a24', 1.4)));
        for (const rr of [0.1, 0.19, 0.27]) { const ring = new THREE.Mesh(new THREE.RingGeometry(rr - 0.004, rr, 40), glowMat('#3fd27a', 1.6)); ring.position.z = 0.002; rad.add(ring); }
        const sweep = new THREE.Mesh(new THREE.PlaneGeometry(0.27, 0.012), glowMat('#8dffb0', 3)); sweep.geometry.translate(0.135, 0, 0.004); rad.add(sweep);
        const radL = new THREE.PointLight('#5dff98', 2.5, 0, 2); radL.position.set(1.25, 1.75, -1.2); G.add(radL);
        upd[5].push((t) => { sweep.rotation.z = -t * 2.4; });
        // pasta que abre e o estudo
        const study = (red) => paperSheet(0.62, 0.86, (ctx, W, H) => { ctx.fillStyle = '#f7f1e2'; ctx.fillRect(0, 0, W, H); ctx.fillStyle = '#22303c'; ctx.textAlign = 'center'; ctx.font = '700 34px monospace'; ctx.fillText('NSA · 2005', W / 2, 70); ctx.font = '400 26px monospace'; ctx.fillText('ESTUDO INTERNO', W / 2, 110); ctx.fillText('GOLFO DE TONKIN', W / 2, 142); ctx.fillStyle = '#9aa0a6'; for (let i = 0; i < 14; i++) ctx.fillRect(50, 190 + i * 30, 300 + 90 * K.hash(i, 7), 11); if (red) { ctx.save(); ctx.translate(W / 2, H * 0.62); ctx.rotate(-0.2); ctx.strokeStyle = '#c7362b'; ctx.lineWidth = 9; ctx.strokeRect(-200, -70, 400, 140); ctx.fillStyle = '#c7362b'; ctx.font = '700 58px "Bebas Neue", sans-serif'; ctx.textBaseline = 'middle'; ctx.fillText('NÃO HOUVE', 0, -22); ctx.fillText('ATAQUE', 0, 34); ctx.restore(); } }, { glow: 0.35 });
        const st0 = study(false), st1 = study(true); [st0, st1].forEach((m) => { m.rotation.x = -Math.PI / 2; m.position.set(-0.2, 1.008, -1.15); G.add(m); });
        const cover = new THREE.Group(); { const cb = B(3510); cb.box(0.7, 0.012, 0.94, [0.35, 0, 0], '#c8a560', { amt: 0.3 }); cb.box(0.3, 0.013, 0.08, [0.35, 0.001, 0.2], '#f2e8d0'); cover.add(cb.mesh()); } cover.position.set(-0.55, 1.02, -1.15); G.add(cover);
        upd[5].push((t) => { cover.rotation.z = Math.PI * K.seg(t, 40.6, 41.4, K.ease.out); st0.visible = t < STAMP; st1.visible = !st0.visible; st0.scale.setScalar(K.lerp(0.001, 1, K.seg(t, 40.6, 41.0)) || 0.001); });
        const stamp = new THREE.Group(); { const sb = B(3511); sb.cyl(0.06, 0.08, 0.22, 7, [0, 0.2, 0], '#5a3e2b'); sb.box(0.3, 0.06, 0.2, [0, 0.05, 0], '#a42a22'); stamp.add(sb.mesh()); } G.add(stamp);
        upd[5].push((t) => { const y = t < STAMP ? 0.5 * K.smooth(STAMP, STAMP - 0.4, t) : 0.5 * K.smooth(STAMP + 0.2, STAMP + 0.8, t); stamp.position.set(-0.2, 1.01 + y, -1.1); stamp.visible = t > STAMP - 0.6 && t < STAMP + 1.0; });
        // interceptações: tiras de papel voam e se encaixam no quadro, uma a uma
        const stripTex = K.canvasTex(512, 102, (ctx, W, H) => { ctx.fillStyle = '#f4eedf'; ctx.fillRect(0, 0, W, H); ctx.fillStyle = '#22303c'; ctx.font = '700 30px monospace'; ctx.fillText('INTERCEPTAÇÃO', 16, 40); ctx.fillStyle = '#9aa0a6'; ctx.fillRect(16, 60, 400, 10); ctx.fillRect(16, 80, 300, 10); });
        const strip = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.7, 0.14), new THREE.MeshStandardMaterial({ map: stripTex, emissiveMap: stripTex, emissive: '#ffffff', emissiveIntensity: 0.3, roughness: 0.9 }), 8); strip.frustumCulled = false; G.add(strip);
        const pinM = new THREE.InstancedMesh(new THREE.SphereGeometry(0.025, 6, 4), glowMat('#e9684a', 1.5), 8); pinM.frustumCulled = false; G.add(pinM);
        upd[5].push((t) => { for (let i = 0; i < 8; i++) { const t0 = PIN + i * 0.38, u = K.seg(t, t0, t0 + 0.5, K.ease.out), fit = K.seg(t, 56.3, 57.3, K.ease.inOut); const ox = (K.hash(i, 21) - 0.5) * 1.0, oy = (K.hash(i, 22) - 0.5) * 0.12, tx = -1.0 + ox * (1 - fit), ty = 2.5 - i * 0.18 + oy * (1 - fit), tz = -3.83 + i * 0.002; const p = [K.lerp(1.25, tx, u), K.lerp(1.3, ty, u), K.lerp(-1.6, tz, u)]; const sc = t < t0 ? 0.001 : 1; K.place(strip, i, p, [0, 0, (1 - u) * 2 + (1 - fit) * (K.hash(i, 23) - 0.5) * 0.5], [sc, sc, sc]); K.place(pinM, i, [p[0] - 0.3, p[1], p[2] + 0.01], [0, 0, 0], u > 0.98 ? 1 : 0.001); } strip.instanceMatrix.needsUpdate = true; pinM.instanceMatrix.needsUpdate = true; });
        const head = paperSheet(1.6, 0.3, (ctx, W, H) => { ctx.fillStyle = '#c7362b'; ctx.fillRect(0, 0, W, H); ctx.fillStyle = '#fff6e4'; ctx.font = `700 ${Math.round(H * 0.48)}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('4 DE AGOSTO: ATAQUE', W / 2, H * 0.55); }, { glow: 0.6 }); head.position.set(-1.0, 2.75, -3.82); G.add(head);
        upd[5].push((t) => head.scale.setScalar(Math.max(0.001, K.spring(t - 57.1, 3, 0.45))));
        const s05 = flag('2005', '', { height: 0.8, side: 1, BH: 0.3 }); s05.group.position.set(-1.35, 1.0, -0.8); G.add(s05.group);
        upd[5].push((t) => s05.pop(t, 40.7, 50.0));
      }
    },

    keys: [
      [0.0, [11.0, 3.2, 9.0], [2.0, 0.8, 0.0]], [4.0, [5.0, 2.4, 7.0], [-2.0, 1.0, -5.0]], [7.0, [-2.0, 5.5, 9.0], [-4.0, 0.0, -14.0]], [9.6, [-7.0, 4.0, 5.0], [-2.0, 0.4, -6.0]], [11.2, [-6.0, 11.0, 7.0], [-4.0, 8.0, -4.0]], [12.0, [-6.0, 27.0, 6.0], [-10.0, 24.0, -4.0]],
      [12.8, [9.0, 4.5, 10.0], [0.0, 1.0, 0.0]], [15.0, [4.0, 2.6, 6.5], [-5.0, 1.0, -6.0]], [16.8, [2.0, 8.0, 8.0], [0.0, 4.0, 0.0]], [17.6, [0.0, 27.0, 6.0], [-4.0, 24.0, -4.0]],
      [18.4, [7.0, 9.0, 22.0], [0.0, 3.0, -10.0]], [21.0, [2.5, 4.0, 11.0], [0.0, 4.0, -14.0]], [23.4, [-2.0, 2.8, 2.6], [2.4, 1.6, -6.0]], [25.6, [0.6, 3.4, -0.6], [3.4, 1.4, -6.4]], [26.3, [0.0, 10.0, -4.0], [0.0, 8.0, -14.0]], [26.8, [-2.0, 27.0, -8.0], [-6.0, 24.0, -16.0]],
      [27.6, [0.0, 7.0, 10.0], [0.0, 1.0, -4.0]], [29.6, [3.0, 4.6, 6.5], [0.0, 1.6, -5.0]], [30.8, [12.0, 6.0, 8.0], [22.0, 1.8, -4.0]], [31.8, [27.5, 3.2, 3.6], [26.0, 0.9, -2.4]], [32.4, [26.5, 9.0, 4.0], [26.0, 6.0, -2.0]], [33.0, [26.0, 27.0, 4.0], [22.0, 24.0, -6.0]],
      [33.8, [2.2, 3.0, 2.6], [0.0, 1.0, -1.2]], [36.0, [1.4, 2.5, 1.2], [0.6, 1.0, -1.4]], [37.8, [0.4, 2.8, 1.6], [0.6, 1.1, -1.5]], [38.3, [-0.5, 6.0, 2.0], [-1.0, 5.0, -2.0]], [38.8, [-1.0, 27.0, 2.0], [-5.0, 24.0, -6.0]],
      [39.6, [2.4, 3.4, 3.2], [0.0, 1.1, -1.0]], [42.0, [1.0, 2.6, 1.6], [-0.2, 1.0, -1.1]], [46.0, [0.4, 2.35, 0.7], [-0.2, 1.0, -1.1]], [50.9, [0.1, 2.2, 0.3], [-0.2, 1.0, -1.1]], [51.6, [0.9, 2.0, 0.2], [1.2, 1.4, -1.45]], [52.6, [1.2, 1.95, -0.45], [1.25, 1.5, -1.5]], [53.8, [1.15, 2.05, -0.2], [1.2, 1.5, -1.5]],
      [55.2, [0.6, 2.4, 1.6], [-0.6, 2.2, -3.6]], [57.4, [-0.4, 2.4, 0.8], [-1.0, 2.25, -3.8]], [59.0, [-1.1, 2.45, 1.4], [-1.0, 2.3, -3.8]],
    ],
    fov: [[0, 38], [12, 40], [12.8, 38], [17.6, 40], [18.4, 38], [26.8, 40], [27.6, 38], [33, 40], [33.8, 32], [38.8, 40], [39.6, 34], [51.6, 34], [53.0, 30], [55.2, 34], [59, 34]],
    ap: [[0, 0.03], [11.5, 0.0], [12.8, 0.02], [17.6, 0.0], [18.4, 0.03], [26.8, 0.0], [27.6, 0.02], [33, 0.0], [33.8, 0.02], [38.8, 0.0], [39.6, 0.02], [59, 0.02]],

    sound({ P, PR, N, T, ev, sign, whoosh, boom, W, K }) {
      // 0 · golfo de dia
      P('waves', 0, { dur: 12, every: 2.0, gain: 0.45 }); P('wind', 0, { dur: 12, gain: 0.35 }); P('birds', 0.4, { dur: 5, n: 4, gain: 0.4 }); ev(0, 'ambient', 'mar aberto: ondas e vento');
      P('engine', 0, { dur: 12, f: 34, gain: 0.35 }); ev(0.1, 'engine', 'motor do Maddox');
      sign(0.9, 'E6', 0.3, 'placa AGOSTO DE 1964', 'word:Agosto'); sign(4.2, 'G6', -0.2, 'placa GOLFO DE TONKIN', 'word:Tonkin'); sign(7.4, 'D6', -0.3, 'placa 2 DE AGOSTO', 'word:agosto');
      [0, 1, 2].forEach((i) => P('engine', 6.4 + i * 0.2, { dur: 5, f: 70 + i * 8, gain: 0.35, pan: -0.4 + i * 0.3 })); ev(6.4, 'engine', 'torpedeiras saem da costa');
      [0, 1, 2].forEach((i) => P('splash', ATK + i * 0.08, { gain: 0.6, pan: -0.3 + i * 0.3 })); ev(ATK, 'splash', 'torpedos caem na água', 'word:atacam');
      GUNS.forEach((g, i) => { P('cannon', g, { dist: 0.25, gain: 0.85 - i * 0.1, pan: 0.2 }); P('splash', g + 0.45, { gain: 0.6, pan: -0.3 }); }); ev(GUNS[0], 'shot', 'canhões do Maddox respondem'); ev(GUNS[0] + 0.45, 'splash', 'colunas de água perto das lanchas');
      whoosh(11.5);
      // 1 · golfo à noite
      P('waves', 12.0, { dur: 5.6, every: 2.4, gain: 0.4 }); P('wind', 12.0, { dur: 5.6, gain: 0.4 }); ev(12.0, 'ambient', 'mar à noite');
      P('searchlight', 12.4, { gain: 0.6 }); ev(12.4, 'light', 'holofote acende e varre o mar');
      sign(12.7, 'C6', 0.3, 'placa 4 DE AGOSTO', 'word:agosto');
      NGUNS.forEach((g, i) => { P('cannon', g, { dist: 0.3, gain: 0.8 - i * 0.08, pan: -0.2 }); P('splash', g + 0.6, { gain: 0.45, pan: -0.5 }); }); ev(NGUNS[0], 'shot', 'tiros no escuro, contra nada'); ev(NGUNS[0] + 0.6, 'splash', 'água vazia');
      sign(15.9, 'A5', -0.3, 'placa SEGUNDO ATAQUE?', 'word:segundo');
      whoosh(17.1);
      // 2 · Capitólio
      P('wind', 17.6, { dur: 9.2, gain: 0.3 }); P('birds', 17.8, { dur: 8, n: 5, gain: 0.45 }); P('car', 18.0, { dur: 8, gain: 0.4 }); ev(17.6, 'ambient', 'Washington: carros e pássaros');
      P('march', 18.2, { dur: 8, every: 0.4, n: 20, gain: 0.35 }); ev(18.2, 'step', 'gente sobe a escadaria');
      P('flap', 19.0, { dur: 7, every: 0.26, gain: 0.45 }); ev(19.0, 'flag', 'bandeira no alto da cúpula', 'word:Congresso');
      sign(18.0, 'E6', -0.3, 'placa 3 DIAS DEPOIS', 'word:Três'); sign(23.0, 'G6', 0.3, 'placa TODAS AS MEDIDAS NECESSÁRIAS', 'word:texto');
      whoosh(26.3);
      // 3 · plenários
      P('crowd', 26.9, { dur: 6, n: 12, from: 0.25, to: 0.3, gain: 0.4 }); ev(26.9, 'crowd', 'plenário cheio');
      sign(27.4, 'C6', -0.3, 'placa CÂMARA', 'word:Câmara');
      P('stamp', HOUSE_T - 0.1, { gain: 0.7 }); P('applause', HOUSE_T + 0.1, { dur: 1.8, gain: 0.6 }); for (let k = 0; k < 10; k++) P('tock', HOUSE_T + k * 0.06, { gain: 0.3, f: 220 + k * 15 }); ev(HOUSE_T, 'crowd', 'a Câmara levanta: 416 a zero', 'word:416');
      P('ding', HOUSE_T + 0.2, { gain: 0.5, f: 1200 }); ev(HOUSE_T + 0.2, 'ding', 'placar 416 × 0 acende');
      sign(31.0, 'E6', 0.3, 'placa SENADO', 'word:Senado');
      P('applause', SEN_T + 0.1, { dur: 1.4, gain: 0.5 }); for (let k = 0; k < 6; k++) P('tock', SEN_T + k * 0.07, { gain: 0.3, f: 240 + k * 15 }); P('ding', SEN_T + 0.2, { gain: 0.5, f: 1400 }); ev(SEN_T, 'crowd', 'o Senado levanta: 88 a 2', 'word:88');
      whoosh(32.5);
      // 4 · resolução
      T(33.0, { f: 60, type: 'sine', dur: 5.8, a: 0.4, hold: 5, gain: 0.03 }); ev(33.0, 'ambient', 'sala silenciosa');
      P('stamp', 33.72, { gain: 1.0 }); ev(33.72, 'stamp', 'carimbo APROVADA na resolução', 'word:declaração');
      P('paper', 34.0, { gain: 0.55 }); ev(34.0, 'paper', 'declaração de guerra empurrada de lado');
      P('paper', 35.4, { gain: 0.6 }); ev(35.4, 'paper', 'resolução desliza até o presidente');
      P('stroke', 36.6, { dur: 1.2, gain: 0.6 }); ev(36.6, 'stroke', 'caneta assina', 'word:poder');
      whoosh(38.3);
      // 5 · sala de rádio
      T(38.8, { f: 55, type: 'sine', dur: 20, a: 0.5, hold: 19, gain: 0.04 }); P('waves', 38.8, { dur: 20, every: 3.0, gain: 0.18 }); ev(38.8, 'ambient', 'zumbido da sala, mar lá fora');
      P('paper', 40.6, { gain: 0.6 }); P('flap', 40.6, { dur: 0.3, gain: 0.4 }); ev(40.6, 'paper', 'pasta abre e o estudo aparece', 'word:2005');
      sign(40.7, 'D6', 0.2, 'placa 2005', 'word:2005');
      P('stamp', STAMP, { gain: 1.0 }); ev(STAMP, 'stamp', 'carimbo NÃO HOUVE ATAQUE', 'word:houve');
      for (let k = 0; k < 3; k++) P('sonar', 51.6 + k * 2.6, { gain: 0.5 - k * 0.08 }); ev(51.6, 'sonar', 'radar varre o mar vazio, sem eco');
      for (let i = 0; i < 8; i++) { P('paper', PIN + i * 0.38, { gain: 0.35 }); P('tock', PIN + i * 0.38 + 0.45, { gain: 0.35, f: 700 }); } ev(PIN, 'paper', 'tiras de interceptação voam para o quadro'); ev(PIN + 0.45, 'pin', 'cada tira é presa');
      P('click', 56.3, { gain: 0.5 }); P('swish', 56.3, { gain: 0.4 }); ev(56.3, 'click', 'as tiras se alinham numa coluna', 'word:encaixarem');
      P('stamp', 57.1, { gain: 0.8 }); P('pop', 57.12, { gain: 0.4, f: 500 }); ev(57.1, 'stamp', 'faixa 4 DE AGOSTO: ATAQUE cai no quadro', 'word:versão');
    },
  });
})());
