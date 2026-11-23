// B04: Brasil 1964 e a escalada 1965–1969 (voz12b 250,6–314,3 s) no estilo Low-Poly, com o kit comum (_motor/lib/lowpoly.js).
// Sete lugares: Brasília (tanques, bandeira), a carta de Castelo Branco, a balança carta × soldados, Rolling Thunder,
// desembarque em Da Nang (respiro), 75 mil → 125 mil, o pico de 543 mil em 1969.
window.STYLE = window.registerStyle((() => {
  const L = window.LP();
  const { THREE, K, PAL, B, SWAY, CROWDM, glowMat, treeGeo, palmGeo, personGeo, crowdGeo, tankGeo, truckGeo, lstGeo, karstGeo, house,
    paperSheet, walkers, blasts, flag, clothFlag, drawBrazil, drawUS50, smoke, SMOKE_LIGHT, SMOKE_MID, SMOKE_DARK, FIRE, birds, terrain, forest } = L;
  const TS = [10.6, 20.3, 28.6, 36.4, 45.7, 55.8];
  const RESP = [{ s0: 41.68, s1: 45.28, d: 3.0, at: 42.28 }];
  const HOIST = 9.2, TYPE_T = 11.4, FLY = 18.6, DROP = 23.1, LAND = [37.4, 38.0, 38.6], BOMBS = [34.9, 35.15, 35.4, 35.65, 35.9];
  const jetGeo = (seed) => { const b = B(seed); const f = new THREE.ConeGeometry(0.16, 2.2, 7, 2); f.rotateZ(Math.PI / 2); b.raw(f, [0, 0, 0], '#8f968c', { amt: 0.4 });
    b.box(0.9, 0.04, 1.6, [0.35, 0, 0], '#858c82', { rot: [0, 0, 0], scale: [1, 1, 1] }); b.box(0.35, 0.45, 0.04, [0.95, 0.22, 0], '#858c82'); b.box(0.3, 0.03, 0.7, [0.95, 0.02, 0], '#858c82'); b.box(0.3, 0.1, 0.14, [-0.6, 0.1, 0], PAL.glass); return b.geo(); };

  return L.style({
    id: 'vietna-b04-lowpoly', name: 'Low-Poly: Vietnã B04 (Brasil 1964, escalada)', base: 63.7, RESP, TS,
    lights: ['br', 'office', 'day', 'day', 'day', 'day', 'map'], sea: [4], night: [], amp: [1, 1, 1, 1, 1, 1, 0.6],
    build({ GR, upd, N }) {
      const smooth = K.smooth;
      // ============================================================ 0 · BRASÍLIA, 1º/4/1964: tanques, e a bandeira sobe para Castelo Branco
      {
        const G = GR[0];
        const gh = (x, z) => smooth(40, 70, Math.hypot(x, z + 10)) * (1 + 3 * (0.5 + 0.5 * N.fbm(x * 0.04, z * 0.04, 3, 41)));
        G.add(terrain(240, 240, 100, 100, 0, -10, gh, (c, n, i) => L.tone(Math.abs(c.x) < 3 && c.z > -14 ? PAL.road : (K.hash(Math.floor(c.x * 0.2), Math.floor(c.z * 0.2)) > 0.5 ? '#c9b77a' : '#b8b26c'), i * 1.3, 1.1), 4001));
        const b = B(4002), r = K.rng(4003);
        b.box(20, 0.25, 7, [0, 2.6, -18], '#f4f1ea', { amt: 0.2 }); b.box(18, 2.2, 5.6, [0, 1.4, -18], '#2f4b57', { amt: 0.2 }); b.box(20, 0.25, 7, [0, 0.3, -18], '#f4f1ea', { amt: 0.2 });
        for (let k = 0; k < 9; k++) { const x = -9 + k * 2.25; b.box(0.1, 2.4, 0.5, [x, 1.4, -14.4], '#f4f1ea'); b.box(0.4, 0.1, 0.5, [x, 0.3, -14.3], '#f4f1ea'); }
        b.box(6, 0.2, 2.5, [0, 0.4, -13.2], '#e8e4da', { rot: [0.15, 0, 0] });
        b.box(0.04, 0.02, 30, [0, 0.03, 0], PAL.roadLine);
        G.add(b.mesh());
        const tr = []; for (let i = 0; i < 160; i++) { const a = r() * 6.28, d = 18 + r() * 60; const x = Math.cos(a) * d, z = -10 + Math.sin(a) * d; if (Math.abs(x) < 12 && z > -24 && z < 8) continue; tr.push({ x, z, y: gh(x, z), s: 1.0 + r() * 0.8, k: r() < 0.6 ? 0 : 1, rot: r() * 6 }); }
        forest(G, tr, [treeGeo(4010, '#8aa25a'), treeGeo(4011, PAL.forest)]);
        const br = clothFlag(drawBrazil, 1.5, 1.05, 4.6, 'br0'); br.group.position.set(3.2, 0, -11.5); G.add(br.group);
        upd[0].push((t) => br.hoist(t, HOIST, HOIST + 1.4));
        const tg = tankGeo(4020, '#5e6b46');
        upd[0].push(walkers(G, tg, 4, (t, i) => { const z = K.lerp(16 + i * 3, -6 + i * 2.4, K.seg(t, 2.4 + i * 0.35, 8.2 + i * 0.35, K.ease.out)); return [[i % 2 ? 1.0 : -1.0, 0.02 * Math.abs(Math.sin(t * 20 + i)), z], [0, Math.PI / 2, 0], 1.3]; }));
        const exh = smoke(140, SMOKE_MID, [0, 1, 2, 3].map((i) => ({ p: (tb) => [(i % 2 ? 1.0 : -1.0) + 0.5, 0.5, K.lerp(16 + i * 3, -6 + i * 2.4, K.seg(tb, 2.4 + i * 0.35, 8.2 + i * 0.35, K.ease.out)) + 1.0], t0: 2.4, t1: 9.0, every: 0.1, life: 1.4, size: 0.07, grow: 1.8, rise: 0.4, drift: [0.2, 0.3], spread: 0.15, seed: 4030 + i })));
        G.add(exh.im); upd[0].push(exh.update);
        const pg = crowdGeo('#f1ead8', '#4b4f55', true, 4040);
        upd[0].push(walkers(G, pg, 30, (t, i) => { const side = i % 2 ? 1 : -1, z = 6 - (i >> 1) * 1.2, back = K.seg(t, 3.0 + K.hash(i, 1) * 1.5, 4.5 + K.hash(i, 1) * 1.5, K.ease.out); return [[side * (3.6 + 1.6 * back + 0.3 * K.hash(i, 2)), 0, z], [0, side * Math.PI / 2 * (1 - back) + (back > 0 ? side * Math.PI / 2 : 0), 0], 1]; }));
        const s64 = flag('1º', 'DE ABRIL DE 1964', { height: 1.9, side: -1, BH: 0.6 }); s64.group.position.set(-3.2, 0, 7.0); G.add(s64.group);
        const sJG = flag('', 'JOÃO GOULART DEPOSTO', { height: 2.2, side: 1, BH: 0.6 }); sJG.group.position.set(4.2, 0, 1.0); G.add(sJG.group);
        const sCB = flag('', 'CASTELO BRANCO', { height: 1.9, side: -1, BH: 0.6 }); sCB.group.position.set(1.4, 0, -10.6); G.add(sCB.group);
        upd[0].push((t) => { s64.pop(t, 2.8, 10.2); sJG.pop(t, 7.3, 10.3); sCB.pop(t, 9.3, 10.4); });
        const bA = birds(12, [0, 0, -14], 12, 8, 4050); G.add(bA.im); upd[0].push(bA.update);
      }

      // ============================================================ 1 · A CARTA: 11/8/1964, para o presidente Johnson
      {
        const G = GR[1];
        const b = B(4101);
        b.box(16, 0.1, 12, [0, -0.05, 0], '#6f5a48', { amt: 0.5 }); b.box(16, 5, 0.2, [0, 2.5, -4], '#e4dccb', { amt: 0.3 }); b.box(0.2, 5, 12, [-6, 2.5, 0], '#d8cfbd', { amt: 0.3 });
        b.box(1.8, 1.4, 0.06, [2.4, 2.4, -3.88], '#9fc6e6'); b.box(1.9, 0.08, 0.12, [2.4, 1.66, -3.84], '#efe6d2'); b.box(0.06, 1.4, 0.08, [2.4, 2.4, -3.84], '#efe6d2');
        b.box(3.4, 0.1, 1.7, [0, 0.95, -1.4], '#5b3b28', { amt: 0.4 }); for (const [x, z] of [[-1.6, -2.1], [1.6, -2.1], [-1.6, -0.7], [1.6, -0.7]]) b.box(0.08, 0.9, 0.08, [x, 0.45, z], '#4a3020');
        b.box(0.9, 0.24, 0.6, [-0.3, 1.12, -1.5], '#3e4a44', { amt: 0.3 }); b.box(0.95, 0.08, 0.14, [-0.3, 1.3, -1.72], '#2a302c'); b.cyl(0.05, 0.05, 1.0, 8, [-0.3, 1.32, -1.72], '#1d2320', { rot: [0, 0, Math.PI / 2] });
        for (let k = 0; k < 12; k++) b.box(0.05, 0.03, 0.05, [-0.6 + (k % 6) * 0.11, 1.26, -1.32 + Math.floor(k / 6) * 0.08], '#e8e1d0');
        b.cyl(0.03, 0.03, 0.7, 5, [1.1, 1.35, -1.9], PAL.iron); b.cone(0.22, 0.25, 8, [1.1, 1.7, -1.8], '#2f5a3e', { rot: [0.5, 0, 0] });
        G.add(b.mesh({ cast: true }));
        const brf = clothFlag(drawBrazil, 0.5, 0.35, 1.2, 'br1'); brf.group.position.set(-1.4, 1.0, -1.9); G.add(brf.group); brf.hoist(99, 0, 1);
        const lampL = new THREE.PointLight('#ffd9a0', 22, 0, 1.6); lampL.position.set(1.1, 1.55, -1.6); G.add(lampL);
        const letter = paperSheet(0.5, 0.7, (ctx, W, H) => { ctx.fillStyle = '#f7f1e2'; ctx.fillRect(0, 0, W, H); ctx.fillStyle = '#22303c'; ctx.font = '700 26px serif'; ctx.fillText('11 DE AGOSTO DE 1964', 30, 60); ctx.font = '400 24px serif'; ctx.fillText('Ao Presidente Lyndon Johnson', 30, 104); ctx.fillStyle = '#9aa0a6'; for (let i = 0; i < 12; i++) ctx.fillRect(30, 150 + i * 36, 300 + 100 * K.hash(i, 8), 12); }, { glow: 0.3 });
        letter.geometry.translate(0, 0.35, 0); G.add(letter);
        const env = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.015, 0.4), new THREE.MeshStandardMaterial({ color: '#efe3c4', roughness: 0.9, emissive: '#efe3c4', emissiveIntensity: 0.2 })); G.add(env);
        upd[1].push((t) => {
          const u = K.seg(t, TYPE_T, TYPE_T + 5.6), fold = K.seg(t, FLY - 1.6, FLY - 1.0, K.ease.inOut);
          letter.visible = t < FLY - 1.0; letter.position.set(-0.3, 1.3, -1.72); letter.rotation.set(-0.25, 0, 0); letter.scale.set(1, Math.max(0.01, 0.1 + 0.9 * u) * (1 - fold * 0.98), 1);
          const f = K.seg(t, FLY, FLY + 1.6, K.ease.in); env.visible = t > FLY - 1.0 && f < 0.95; env.position.set(K.lerp(-0.3, 2.4, f), 1.05 + 1.5 * f + 0.15 * Math.sin(f * 6), K.lerp(-1.1, -4.6, f)); env.rotation.set(0.3 * f, 0.8 * f, 0.4 * Math.sin(f * 5));
        });
        const sAg = flag('11', 'DE AGOSTO', { height: 0.8, side: -1, BH: 0.28 }); sAg.group.position.set(-1.2, 1.0, -0.8); G.add(sAg.group);
        upd[1].push((t) => sAg.pop(t, 11.2, 19.6));
      }

      // ============================================================ 2 · A BALANÇA: carta custa pouco, soldados são outra conta
      {
        const G = GR[2];
        const gh = (x, z) => smooth(20, 50, Math.hypot(x, z)) * (1 + 5 * (0.5 + 0.5 * N.fbm(x * 0.05, z * 0.05, 3, 42)));
        G.add(terrain(240, 240, 100, 100, 0, 0, gh, (c, n, i) => L.tone(gh(c.x, c.z) > 0.5 ? PAL.hill : PAL.meadow, i * 1.3, 1.1), 4201));
        const b = B(4202), r = K.rng(4203);
        b.cyl(0.9, 1.1, 0.3, 8, [0, 0.15, 0], '#6b4f38'); b.cyl(0.12, 0.14, 3.0, 7, [0, 1.6, 0], '#7d5e40'); b.cone(0.2, 0.3, 6, [0, 3.2, 0], '#c9a23a');
        G.add(b.mesh());
        const beam = new THREE.Group(); beam.position.set(0, 3.0, 0); G.add(beam);
        { const bb = B(4204); bb.box(5.0, 0.12, 0.16, [0, 0, 0], '#c9a23a', { amt: 0.2 }); beam.add(bb.mesh()); }
        const pans = [-1, 1].map((s) => { const g = new THREE.Group(); const bb = B(4205 + s); bb.cyl(0.9, 0.7, 0.12, 10, [0, 0, 0], '#c9a23a', { amt: 0.2 }); for (let k = 0; k < 3; k++) { const a = k / 3 * 6.28; bb.cyl(0.01, 0.01, 1.4, 3, [Math.cos(a) * 0.4, 0.7, Math.sin(a) * 0.4], PAL.iron, { rot: [Math.sin(a) * 0.28, 0, -Math.cos(a) * 0.28] }); } g.add(bb.mesh()); G.add(g); return g; });
        const env = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.02, 0.26), new THREE.MeshStandardMaterial({ color: '#efe3c4', roughness: 0.9, emissive: '#efe3c4', emissiveIntensity: 0.2 })); G.add(env);
        const sold = personGeo(PAL.olive, PAL.oliveDark, 4210, true);
        let tilt = 0;
        upd[2].push((t) => { tilt = 0.12 * K.spring(t - 20.9, 2, 0.5) - 0.42 * K.spring(t - DROP, 2.2, 0.4); beam.rotation.z = tilt;
          pans.forEach((g, i) => { const s = i ? 1 : -1; g.position.set(s * 2.4 * Math.cos(tilt), 3.0 + s * 2.4 * Math.sin(tilt) - 1.4, 0); });
          env.position.set(-2.4 * Math.cos(tilt), pans[0].position.y + 0.08 + 1.2 * (1 - K.seg(t, 20.6, 21.2, K.ease.out)), 0); env.rotation.y = 0.3; });
        upd[2].push(walkers(G, sold, 14, (t, i) => { const t0 = DROP - 0.5 + i * 0.04; if (t < t0) return null; const u = K.seg(t, t0, t0 + 0.4, K.ease.in), p = pans[1].position; return [[p.x + (K.hash(i, 1) - 0.5) * 1.0, p.y + 0.06 + 2.0 * (1 - u), (K.hash(i, 2) - 0.5) * 1.0], [0, K.hash(i, 3) * 6, 0], 0.9]; }));
        // e a guerra vai precisar de muitos: fileiras brotam até o horizonte
        upd[2].push(walkers(G, sold, 600, (t, i) => { const row = Math.floor(i / 30), col = i % 30, t0 = 24.6 + row * 0.12 + col * 0.004; const u = K.spring(t - t0, 3, 0.45); if (u <= 0.001) return null; return [[-8.7 + col * 0.6, 0, -4 - row * 0.7], [0, Math.PI / 2, 0], [1, Math.max(0.01, u), 1]]; }));
        const sC = flag('', 'CARTA', { height: 1.3, side: -1, BH: 0.5 }); sC.group.position.set(-3.6, 0, 1.6); G.add(sC.group);
        const sS = flag('', 'SOLDADOS', { height: 1.3, side: 1, BH: 0.5 }); sS.group.position.set(3.6, 0, 1.6); G.add(sS.group);
        upd[2].push((t) => { sC.pop(t, 20.8, 28.0); sS.pop(t, 23.1, 28.0); });
        const bA = birds(10, [0, 0, -6], 10, 7, 4220); G.add(bA.im); upd[2].push(bA.update);
      }

      // ============================================================ 3 · ROLLING THUNDER, março de 1965: jatos e bombas no Norte
      {
        const G = GR[3];
        const rc = (x) => 2.5 * Math.sin(x * 0.06);
        const gh = (x, z) => { const d = Math.abs(z - rc(x)); return 0.3 + smooth(4, 26, d) * (1.5 + 8 * (0.5 + 0.5 * N.fbm(x * 0.04, z * 0.04, 3, 43))); };
        G.add(terrain(260, 260, 120, 120, 0, 0, gh, (c, n, i) => L.tone(Math.abs(c.z - rc(c.x)) < 1.4 ? '#a38c6a' : (gh(c.x, c.z) > 2 ? PAL.jungle : '#9cbf62'), i * 1.3, 1.1), 4301));
        const r = K.rng(4302), sp = []; for (let i = 0; i < 600; i++) { const x = -110 + r() * 220, z = -110 + r() * 220; if (Math.abs(z - rc(x)) < 4) continue; sp.push({ x, z, y: gh(x, z) - 0.05, s: 1.2 + r() * 1.2, k: r() < 0.5 ? 0 : 1, rot: r() * 6 }); }
        forest(G, sp, [treeGeo(4303, PAL.jungle), treeGeo(4304, PAL.forest)], SWAY, false);
        const b = B(4305); for (let k = 0; k < 6; k++) house(b, 1.4, 1.2, 0.8, '#c7a774', '#8e5a46', [-14 + k * 1.8, gh(-14 + k * 1.8, -5), -5 - (k % 2) * 1.4]); G.add(b.mesh());
        const trk = truckGeo(4306);
        upd[3].push(walkers(G, trk, 6, (t, i) => { const x = -20 + i * 3 + (t - 28.6) * 1.2, z = rc(x); if (t > BOMBS[0] + 0.15 && Math.abs(x - 2) < 6) return null; return [[x, gh(x, z), z], [0, -Math.atan(0.15 * Math.cos(x * 0.06)), 0], 1.4]; }));
        const jg = jetGeo(4310), JETS = [0, 1, 2], jp = (t, i) => { const u = (t - 29.9 - i * 0.25) * 14; return [60 - u, 9 + i * 0.7, -10 + i * 3 + 0.08 * u]; };
        upd[3].push(walkers(G, jg, 3, (t, i) => (t < 31.0 ? null : [jp(t, i), [0, 0.08, 0.1 * Math.sin(t * 2 + i)], 1.6])));
        const bombG = (() => { const bb = B(4311); bb.cyl(0.06, 0.06, 0.4, 6, [0, 0, 0], '#4a4f45', { rot: [0, 0, Math.PI / 2] }); return bb.geo(); })();
        const BP = BOMBS.map((bt, i) => { const x = -4 + i * 3, z = rc(x) + (i % 2 ? 0.6 : -0.6); return { t: bt, x, z, y: gh(x, z) }; });
        upd[3].push(walkers(G, bombG, BP.length, (t, i) => { const B0 = BP[i], t0 = B0.t - 1.0; if (t < t0 || t > B0.t) return null; const u = (t - t0); return [[B0.x + 6 * (1 - u), B0.y + 8.5 * (1 - u * u), B0.z], [0, 0, -0.8 * u], 1.4]; }));
        upd[3].push(blasts(G, BP.map((p) => ({ t: p.t, p: [p.x, p.y + 0.3, p.z], s: 0.75 })), 4320, { life: 4.0, smokeFor: 1.0, light: 260 }));
        const sM = flag('', 'MARÇO DE 1965', { height: 2.0, side: -1, BH: 0.6 }); sM.group.position.set(-6.0, gh(-6, 4), 4); G.add(sM.group);
        const sR = flag('', 'ROLLING THUNDER', { height: 2.3, side: 1, BH: 0.6 }); sR.group.position.set(6.0, gh(6, 5), 5); G.add(sR.group);
        upd[3].push((t) => { sM.pop(t, 29.4, 36.0); sR.pop(t, 32.8, 36.1); });
      }

      // ============================================================ 4 · DA NANG, 8/3/1965: 3.500 fuzileiros desembarcam (respiro na praia)
      {
        const G = GR[4];
        const gh = (x, z) => (z < 2 ? -1 : 0.15 + smooth(2, 9, z) * 0.6 + smooth(18, 40, z) * (2 + 8 * (0.5 + 0.5 * N.fbm(x * 0.04, z * 0.04, 3, 44))));
        G.add(terrain(260, 160, 120, 80, 0, 50, gh, (c, n, i) => L.tone(c.z < 12 ? PAL.sand : (gh(c.x, c.z) > 2 ? PAL.jungle : PAL.meadow), i * 1.3, 1.1), 4401));
        const r = K.rng(4402), sp = []; for (let i = 0; i < 360; i++) { const x = -110 + r() * 220, z = 12 + r() * 70; sp.push({ x, z, y: gh(x, z) - 0.05, s: 1.3 + r() * 1.2, k: r() < 0.5 ? 2 : (r() < 0.5 ? 0 : 1), rot: r() * 6 }); }
        forest(G, sp, [treeGeo(4403, PAL.jungle), treeGeo(4404, PAL.forest), palmGeo(4405)], SWAY, false);
        const km = [[-30, 40], [-18, 52], [24, 46], [40, 38]]; km.forEach(([x, z], i) => { const m = new THREE.Mesh(karstGeo(4410 + i, 10 + i * 2, 4), L.MAT); m.position.set(x, gh(x, z), z); G.add(m); });
        const lg = lstGeo(4420), LX = [-5, 0, 5];
        upd[4].push(walkers(G, lg, 3, (t, i) => { const u = K.seg(t, LAND[i] - 4, LAND[i], K.ease.out); return [[LX[i], 0.02 * Math.sin(t * 1.4 + i), K.lerp(-22, 0.6, u)], [0, 0, 0.02 * Math.sin(t * 1.1 + i)], 1.8]; }));
        const sw = smoke(240, SMOKE_LIGHT, LX.map((x, i) => ({ p: (tb) => [x, 0.05, K.lerp(-22, 0.6, K.seg(tb, LAND[i] - 4, LAND[i], K.ease.out)) - 2.6], t0: LAND[i] - 4, t1: LAND[i] + 0.3, every: 0.05, life: 2.4, size: 0.18, grow: 2.2, rise: 0.02, drift: [0.2, 0.05], spread: 0.3, seed: 4430 + i })));
        G.add(sw.im); upd[4].push(sw.update);
        const mar = personGeo(PAL.olive, PAL.oliveDark, 4440, true);
        upd[4].push(walkers(G, mar, 150, (t, i) => { const l = i % 3, j = Math.floor(i / 3), t0 = LAND[l] + 0.3 + j * 0.16; if (t < t0) return null; const d = (t - t0) * 0.75, z = 2.4 + d, x = LX[l] + ((j % 2) ? 0.3 : -0.3) + 0.15 * Math.sin(j); return [[x, gh(x, z) + 0.02 * Math.abs(Math.sin(t * 9 + i)), z], [0, -Math.PI / 2, 0], 1.1]; }));
        const us = clothFlag(drawUS50, 0.9, 0.5, 2.6, 'us4'); us.group.position.set(2.0, gh(2, 9), 9); G.add(us.group);
        upd[4].push((t) => us.hoist(t, 44.2, 45.4));
        const sDN = flag('8', 'DE MARÇO · DA NANG', { height: 2.0, side: -1, BH: 0.6 }); sDN.group.position.set(-3.4, gh(-3.4, 5), 5); G.add(sDN.group);
        const s35 = flag('3.500', 'FUZILEIROS', { height: 2.4, side: 1, BH: 0.62 }); s35.group.position.set(3.8, gh(3.8, 4.5), 4.5); G.add(s35.group);
        upd[4].push((t) => { sDN.pop(t, 37.0, 45.0); s35.pop(t, 37.9, 45.2); });
        const bA = birds(10, [0, 0, 10], 12, 7, 4450); G.add(bA.im); upd[4].push(bA.update);
      }

      // ============================================================ 5 · JULHO DE 1965: 75 mil → 125 mil, o recrutamento dobra
      {
        const G = GR[5];
        const gh = (x, z) => smooth(30, 60, Math.hypot(x, z)) * (1.5 + 7 * (0.5 + 0.5 * N.fbm(x * 0.04, z * 0.04, 3, 45)));
        G.add(terrain(240, 240, 110, 110, 0, 0, gh, (c, n, i) => L.tone(gh(c.x, c.z) > 0.5 ? PAL.jungle : (Math.abs(c.x) < 1.2 || Math.abs(c.z) < 1.2 ? '#c9b48c' : '#b9b27c'), i * 1.3, 1.1), 4501));
        const r = K.rng(4502), sp = []; for (let i = 0; i < 500; i++) { const a = r() * 6.28, d = 30 + r() * 60; sp.push({ x: Math.cos(a) * d, z: Math.sin(a) * d, y: gh(Math.cos(a) * d, Math.sin(a) * d) - 0.05, s: 1.4 + r() * 1.4, k: r() < 0.5 ? 0 : 1, rot: r() * 6 }); }
        forest(G, sp, [treeGeo(4503, PAL.forest), treeGeo(4504, PAL.jungle)], SWAY, false);
        // cada quadrado é uma formação; 3 quadrados (75 mil) → 5 quadrados (125 mil)
        const sold = personGeo(PAL.olive, PAL.oliveDark, 4510, true);
        const SQ = [[-6, -4, 46.0], [0, -4, 46.4], [6, -4, 46.8], [-3, 3, 51.4], [3, 3, 51.8]];
        upd[5].push(walkers(G, sold, SQ.length * 64, (t, i) => { const q = SQ[Math.floor(i / 64)], j = i % 64, u = K.spring(t - q[2] - (j % 8) * 0.02, 3, 0.45); if (u <= 0.001) return null; return [[q[0] - 1.75 + (j % 8) * 0.5, 0.015 * Math.abs(Math.sin(t * 6 + j)), q[1] - 1.75 + Math.floor(j / 8) * 0.5], [0, Math.PI / 2, 0], [1, Math.max(0.01, u), 1]]; }));
        // duas filas de recrutas entram no campo; em "dobra" a segunda fila acelera
        upd[5].push(walkers(G, personGeo('#e8e1d0', '#3d4654', 4511, false), 60, (t, i) => { const lane = i % 2, j = Math.floor(i / 2), sp2 = lane && t > 54.9 ? 1 : 0; const t0 = 46 + j * (lane ? 0.5 : 0.8) - (sp2 ? 0 : 0); if (lane && t < 54.6) return null; const d = (t - (lane ? 54.6 : 46) - j * (lane ? 0.35 : 0.7)) * 1.1; if (d < 0 || d > 26) return null; return [[lane ? 0.6 : -0.6, 0.02 * Math.abs(Math.sin(t * 9 + i)), 22 - d], [0, -Math.PI / 2, 0], 1]; }));
        const s65 = flag('', 'JULHO DE 1965', { height: 1.8, side: -1, BH: 0.6 }); s65.group.position.set(-3.0, 0, 6.5); G.add(s65.group);
        const s75 = flag('75 MIL', '', { height: 2.6, side: -1, BH: 0.9 }); s75.group.position.set(-9.6, 0, -2); G.add(s75.group);
        const s125 = flag('125 MIL', '', { height: 3.4, side: 1, BH: 1.0 }); s125.group.position.set(5.5, 0, -7.5); G.add(s125.group);
        const sRec = flag('× 2', 'RECRUTAMENTO MENSAL', { height: 1.9, side: 1, BH: 0.6, numAfter: true }); sRec.group.position.set(2.2, 0, 9.0); G.add(sRec.group);
        upd[5].push((t) => { s65.pop(t, 46.1, 55.2); s75.pop(t, 49.8, 55.2); s125.pop(t, 51.2, 55.3); sRec.pop(t, 53.8, 55.4); });
      }

      // ============================================================ 6 · ABRIL DE 1969: o pico, 543 mil — bases por todo o Sul
      {
        const G = GR[6];
        const coast = (z) => -18 + 6 * Math.sin(z * 0.05) + z * 0.25;
        const gh = (x, z) => (x > coast(z) ? -1 : 0.2 + smooth(0, 14, coast(z) - x) * (1 + 6 * (0.5 + 0.5 * N.fbm(x * 0.03, z * 0.03, 3, 46))));
        G.add(terrain(300, 300, 130, 130, -20, 0, gh, (c, n, i) => L.tone(gh(c.x, c.z) < 0.4 ? PAL.sand : (gh(c.x, c.z) > 3 ? PAL.jungle : PAL.meadow), i * 1.3, 1.1), 4601));
        const r = K.rng(4602), sp = []; for (let i = 0; i < 700; i++) { const x = -150 + r() * 160, z = -150 + r() * 300; if (gh(x, z) < 0.5) continue; sp.push({ x, z, y: gh(x, z) - 0.05, s: 1.6 + r() * 1.6, k: r() < 0.5 ? 0 : 1, rot: r() * 6 }); }
        forest(G, sp, [treeGeo(4603, PAL.forest), treeGeo(4604, PAL.jungle)], SWAY, false);
        // bases: grupos de barracas e uma bandeirinha, acendendo uma a uma até cobrir o mapa
        const tentGeo = (() => { const bb = B(4605); const g = new THREE.CylinderGeometry(0.01, 0.6, 0.5, 4, 1); g.rotateY(Math.PI / 4); bb.raw(g, [0, 0.25, 0], PAL.khaki, { scale: [1.4, 1, 0.9], amt: 0.5 }); bb.box(0.03, 0.9, 0.03, [0.6, 0.45, 0], PAL.iron); bb.box(0.3, 0.18, 0.02, [0.75, 0.8, 0], '#e9684a'); return bb.geo(); })();
        const BASES = []; for (let i = 0; i < 260; i++) { const z = -60 + r() * 120, x = coast(z) - 2 - r() * 40; if (gh(x, z) < 0.5) continue; BASES.push({ x, z, y: gh(x, z), t0: 56.3 + Math.hypot(x + 10, z) * 0.06 + r() * 1.5 }); }
        upd[6].push(walkers(G, tentGeo, BASES.length, (t, i) => { const B0 = BASES[i], u = K.spring(t - B0.t0, 3, 0.45); if (u <= 0.001) return null; return [[B0.x, B0.y, B0.z], [0, K.hash(i, 4) * 6, 0], [2.2, Math.max(0.01, u) * 2.2, 2.2]]; }));
        const hp = L.hueyParts(4610), hg = new THREE.Group(); hg.add(hp.body); hp.rotor.position.y = 0.73; hg.add(hp.rotor); G.add(hg);
        upd[6].push((t) => { const u = t - 55.8; hg.position.set(-14 + u * 1.3, 6 + Math.sin(u) * 0.3, 18 - u * 2.6); hg.rotation.set(0, 2.0, 0.1); hp.rotor.rotation.y = t * 40; });
        const s69 = flag('', 'ABRIL DE 1969', { height: 2.0, side: -1, BH: 0.6 }); s69.group.position.set(-12, gh(-12, 12), 12); G.add(s69.group);
        const s543 = flag('543 MIL', '', { height: 6.0, side: 1, BH: 2.0 }); s543.group.position.set(-20, gh(-20, 0), 0); G.add(s543.group);
        upd[6].push((t) => { s69.pop(t, 56.3, 70); s543.pop(t, 59.6, 70); });
        const bA = birds(12, [-14, 0, 6], 14, 9, 4620); G.add(bA.im); upd[6].push(bA.update);
      }
    },

    keys: [
      [0.0, [5.0, 2.4, 13.0], [0.0, 1.0, 4.0]], [3.0, [-5.0, 2.0, 8.5], [0.0, 1.0, 2.0]], [6.5, [6.0, 3.0, 4.0], [0.0, 1.2, -4.0]], [9.0, [6.5, 2.4, -2.0], [3.2, 3.4, -11.5]], [10.1, [5.0, 3.4, -4.0], [3.2, 3.8, -11.5]], [10.6, [4.0, 27.0, -6.0], [0.0, 24.0, -14.0]],
      [11.4, [0.8, 2.3, 1.2], [-0.3, 1.3, -1.6]], [14.0, [-0.6, 2.0, 0.6], [-0.3, 1.35, -1.6]], [17.0, [-1.0, 2.2, 1.2], [-0.1, 1.4, -1.6]], [18.8, [0.4, 2.2, 1.0], [2.0, 2.0, -3.5]], [19.8, [1.6, 5.0, 0.6], [2.4, 4.0, -3.0]], [20.3, [1.6, 27.0, 0.0], [-2.0, 24.0, -8.0]],
      [21.0, [-5.0, 3.6, 7.5], [-1.5, 2.0, 0.0]], [23.4, [2.5, 3.4, 6.5], [1.5, 1.8, 0.0]], [25.4, [0.0, 5.0, 10.0], [0.0, 1.0, -8.0]], [27.6, [0.0, 9.0, 13.0], [0.0, 1.0, -18.0]], [28.6, [0.0, 27.0, 10.0], [-4.0, 24.0, 0.0]],
      [29.4, [-12.0, 10.0, 14.0], [-6.0, 2.0, 0.0]], [32.4, [-4.0, 7.0, 12.0], [2.0, 4.0, 0.0]], [34.6, [5.0, 8.0, 16.0], [2.0, 1.5, 0.0]], [35.9, [6.0, 10.0, 17.0], [2.0, 2.0, 0.0]], [36.4, [6.0, 27.0, 12.0], [0.0, 24.0, 2.0]],
      [37.2, [10.0, 4.0, 10.0], [0.0, 0.8, 0.0]], [39.4, [5.0, 2.6, 8.0], [0.0, 0.8, 2.0]], [41.5, [-3.0, 3.0, 9.5], [0.0, 0.8, 4.0]], [43.0, [-6.0, 6.5, 2.0], [0.0, 1.0, 6.0]], [44.6, [-2.0, 4.5, 6.0], [2.0, 2.4, 9.0]], [45.2, [0.0, 10.0, 6.0], [0.0, 8.0, 10.0]], [45.7, [0.0, 27.0, 6.0], [-4.0, 24.0, 0.0]],
      [46.4, [-12.0, 10.0, 14.0], [0.0, 0.5, -2.0]], [49.6, [-8.0, 6.0, 9.0], [-4.0, 1.0, -3.0]], [51.6, [8.0, 6.0, 9.0], [4.0, 1.0, 0.0]], [53.8, [4.0, 3.6, 13.0], [1.0, 1.0, 6.0]], [55.2, [2.0, 10.0, 12.0], [0.0, 7.0, 4.0]], [55.8, [2.0, 27.0, 10.0], [-4.0, 24.0, 0.0]],
      [56.6, [-2.0, 12.0, 22.0], [-12.0, 2.0, 8.0]], [59.4, [-6.0, 14.0, 14.0], [-20.0, 3.0, 0.0]], [61.6, [-4.0, 26.0, 26.0], [-24.0, 0.0, -6.0]], [63.7, [-6.0, 20.0, 22.0], [-24.0, 0.0, -8.0]],
    ],
    fov: [[0, 38], [10.6, 40], [11.4, 34], [20.3, 40], [21.0, 38], [28.6, 40], [29.4, 38], [36.4, 40], [37.2, 38], [45.7, 40], [46.4, 38], [55.8, 40], [56.6, 40], [63.7, 44]],
    ap: [[0, 0.03], [10, 0.0], [11.4, 0.02], [20.3, 0.0], [21.0, 0.03], [28.6, 0.0], [29.4, 0.01], [36.4, 0.0], [37.2, 0.02], [45.7, 0.0], [46.4, 0.02], [55.8, 0.0], [63.7, 0.0]],

    sound({ P, PR, N, T, ev, sign, whoosh, boom, W, K }) {
      // 0 · Brasília
      P('wind', 0, { dur: 10.6, gain: 0.35 }); P('birds', 0.3, { dur: 4, n: 4, gain: 0.45 }); P('crowd', 0.2, { dur: 4, n: 6, from: 0.2, to: 0.3, gain: 0.3 }); ev(0, 'ambient', 'esplanada: vento, pássaros, gente');
      sign(2.8, 'E6', -0.3, 'placa 1º DE ABRIL DE 1964', 'word:abril');
      [0, 1, 2, 3].forEach((i) => P('engine', 2.4 + i * 0.35, { dur: 6.5, f: 38 + i * 3, gain: 0.55, pan: i % 2 ? 0.3 : -0.3 })); for (let k = 0; k < 30; k++) P('click', 2.6 + k * 0.2, { gain: 0.22 }); ev(2.4, 'engine', 'tanques sobem a avenida');
      P('shouts', 3.2, { gain: 0.45 }); P('march', 3.0, { dur: 2, every: 0.13, n: 14, gain: 0.45 }); ev(3.0, 'crowd', 'gente abre caminho');
      sign(7.3, 'G6', 0.3, 'placa JOÃO GOULART DEPOSTO', 'word:deposto');
      P('flagRaise', HOIST, { dur: 1.4, after: 1.0, gain: 1.0, pan: 0.3 }); ev(HOIST, 'flag', 'bandeira do Brasil sobe no palácio', 'word:Castelo');
      sign(9.3, 'C6', -0.2, 'placa CASTELO BRANCO', 'word:Castelo');
      whoosh(10.1);
      // 1 · a carta
      T(10.6, { f: 60, type: 'sine', dur: 9.7, a: 0.4, hold: 9, gain: 0.03 }); P('birds', 10.8, { dur: 8, n: 3, gain: 0.25 }); ev(10.6, 'ambient', 'escritório, janela aberta');
      sign(11.2, 'E6', -0.2, 'placa 11 DE AGOSTO', 'word:11');
      P('typewriter', TYPE_T, { dur: 5.6, gain: 0.8 }); ev(TYPE_T, 'type', 'máquina escreve a carta para Johnson', 'word:escreve');
      P('bell', TYPE_T + 5.6, { gain: 0.4, f: 1500 }); ev(TYPE_T + 5.6, 'bell', 'fim da linha');
      P('paper', FLY - 1.6, { gain: 0.6 }); ev(FLY - 1.6, 'paper', 'carta dobrada no envelope');
      P('swish', FLY + 0.1, { gain: 0.6 }); P('flap', FLY, { dur: 1.2, every: 0.15, gain: 0.4 }); ev(FLY, 'swish', 'envelope voa pela janela');
      whoosh(19.8);
      // 2 · a balança
      P('wind', 20.3, { dur: 8.3, gain: 0.32 }); P('birds', 20.5, { dur: 6, n: 4, gain: 0.4 }); ev(20.3, 'ambient', 'campo aberto');
      P('paper', 20.6, { gain: 0.5 }); P('tock', 21.1, { gain: 0.5, f: 900 }); ev(21.0, 'tock', 'carta cai no prato: a balança mal se mexe', 'word:carta');
      sign(20.8, 'C6', -0.3, 'placa CARTA', 'word:Apoiar');
      for (let k = 0; k < 14; k++) P('tock', DROP - 0.1 + k * 0.04, { gain: 0.35, f: 320 + (k % 4) * 40 }); P('thud', DROP + 0.05, { gain: 1.0, f: 90 }); P('impact', DROP + 0.05, { gain: 0.6 }); ev(DROP, 'thud', 'soldados caem no prato e a balança despenca', 'word:Soldados');
      sign(23.1, 'E6', 0.3, 'placa SOLDADOS', 'word:Soldados');
      P('march', 24.6, { dur: 3.6, every: 0.18, n: 20, gain: 0.55 }); for (let k = 0; k < 20; k++) P('pop', 24.6 + k * 0.12, { gain: 0.3, f: 400 + k * 20 }); ev(24.6, 'pop', 'fileiras de soldados brotam até o horizonte', 'word:guerra');
      whoosh(28.1);
      // 3 · Rolling Thunder
      P('wind', 28.6, { dur: 7.8, gain: 0.35 }); P('birds', 28.8, { dur: 3, n: 3, gain: 0.35 }); ev(28.6, 'ambient', 'serras do Norte');
      P('engine', 28.8, { dur: 6, f: 55, gain: 0.35 }); ev(28.8, 'engine', 'caminhões na estrada');
      sign(29.4, 'D6', -0.3, 'placa MARÇO DE 1965', 'word:março');
      P('jet', 31.6, { dur: 4.4, gain: 0.95 }); ev(31.6, 'jet', 'jatos passam baixo', 'word:começa');
      sign(32.8, 'F6', 0.3, 'placa ROLLING THUNDER', 'word:Rolling');
      BOMBS.forEach((bt, i) => { P('whoosh', bt - 0.9, { gain: 0.25 }); P('bomb', bt, { dist: 0.3 + i * 0.05, gain: 0.95 - i * 0.08, pan: -0.4 + i * 0.2 }); }); ev(BOMBS[0], 'bomb', 'bombas na estrada', 'word:bombardeios');
      whoosh(35.9);
      // 4 · Da Nang
      P('waves', 36.4, { dur: 9.3, every: 2.0, gain: 0.5 }); P('wind', 36.4, { dur: 9.3, gain: 0.35 }); ev(36.4, 'ambient', 'praia: ondas e vento');
      LAND.forEach((tl, i) => { P('engine', tl - 4, { dur: 4.4, f: 48 + i * 4, gain: 0.4, pan: -0.4 + i * 0.4 }); P('hull', tl, { gain: 0.8, pan: -0.4 + i * 0.4 }); P('splash', tl - 0.2, { gain: 0.5 }); }); ev(LAND[0] - 4, 'engine', 'barcos de desembarque chegam'); ev(LAND[0], 'hull', 'casco encosta na areia');
      sign(37.0, 'C6', -0.3, 'placa 8 DE MARÇO · DA NANG', 'word:dia');
      P('march', LAND[0] + 0.3, { dur: 8, every: 0.3, n: 28, gain: 0.6 }); ev(LAND[0] + 0.3, 'step', 'fuzileiros marcham na areia', 'word:desembarcam');
      sign(37.9, 'E6', 0.3, 'placa 3.500 FUZILEIROS', 'word:3.500');
      P('flagRaise', 44.2, { dur: 1.2, after: 1.0, gain: 0.9, pan: 0.2 }); ev(44.2, 'flag', 'bandeira americana fincada na praia', 'word:ganha');
      whoosh(45.2);
      // 5 · 75 mil → 125 mil
      P('wind', 45.7, { dur: 10.1, gain: 0.3 }); P('march', 45.9, { dur: 9.6, every: 0.45, n: 22, gain: 0.5 }); ev(45.7, 'ambient', 'campo de treino');
      sign(46.1, 'D6', -0.3, 'placa JULHO DE 1965', 'word:julho');
      [46.0, 46.4, 46.8].forEach((t, i) => P('stamp', t, { gain: 0.45, pan: -0.3 + i * 0.3 })); ev(46.0, 'stamp', 'três formações aparecem');
      sign(49.8, 'E6', -0.3, 'placa 75 MIL', 'word:75');
      [51.4, 51.8].forEach((t, i) => P('stamp', t, { gain: 0.6, pan: -0.2 + i * 0.4 })); ev(51.4, 'stamp', 'mais duas formações', 'word:125');
      sign(51.2, 'A6', 0.3, 'placa 125 MIL', 'word:125');
      P('march', 54.6, { dur: 1.2, every: 0.2, n: 6, gain: 0.5 }); P('march', 54.9, { dur: 1.0, every: 0.12, n: 8, gain: 0.55 }); ev(54.6, 'step', 'segunda fila de recrutas entra acelerada', 'word:dobra');
      sign(53.8, 'C6', 0.2, 'placa RECRUTAMENTO MENSAL × 2', 'word:recrutamento');
      whoosh(55.3);
      // 6 · 1969
      P('wind', 55.8, { dur: 7.9, gain: 0.4 }); P('heli', 55.8, { dur: 7.9, gain: 0.5, pan: -0.2 }); ev(55.8, 'heli', 'helicóptero cruza o mapa');
      sign(56.3, 'E6', -0.3, 'placa ABRIL DE 1969', 'word:abril');
      for (let k = 0; k < 24; k++) P('pop', 56.4 + k * 0.28, { gain: 0.25 + 0.01 * k, f: 380 + (k % 6) * 60, pan: -0.5 + (k % 5) * 0.25 }); ev(56.4, 'pop', 'bases acendem por todo o Sul');
      P('riser', 58.6, { dur: 1.0, gain: 0.4 }); sign(59.6, 'A6', 0.3, 'placa 543 MIL', 'word:543');
    },
  });
})());
