// B05: herbicidas, Gallup 1965, Hanói, Tet 1968 (voz12b 314,3–382,4 s) no estilo Low-Poly, com o kit comum (_motor/lib/lowpoly.js).
// Seis lugares: aviões pulverizam a floresta, os 100 bonecos do Gallup (24%), Hanói com Le Duan, a trilha para o Sul,
// o Sul à noite com cem cidades atacadas ao mesmo tempo (respiro), a TV na sala americana mostrando Saigon.
window.STYLE = window.registerStyle((() => {
  const L = window.LP();
  const { THREE, K, PAL, B, SWAY, CROWDM, glowMat, treeGeo, palmGeo, personGeo, crowdGeo, truckGeo, planeGeo, hutGeo, house,
    paperSheet, walkers, blasts, flag, clothFlag, drawNVN, drawRed, smoke, SMOKE_LIGHT, SMOKE_MID, FIRE, birds, terrain, forest } = L;
  const TS = [16.6, 30.7, 43.6, 47.6, 60.6];
  const RESP = [{ s0: 28.84, s1: 32.44, d: 2.5, at: 29.44 }, { s0: 59.58, s1: 63.18, d: 3.0, at: 60.18 }];
  const SPRAY0 = 6.6, PCT = 23.3, TET = 56.2;

  return L.style({
    id: 'vietna-b05-lowpoly', name: 'Low-Poly: Vietnã B05 (herbicidas, Gallup, Tet)', base: 68.1, RESP, TS,
    lights: ['day', 'day', 'hanoi', 'dusk', 'night', 'night'], sea: [], night: [4, 5], amp: [1, 1, 1, 1, 0.5, 0.2],
    build({ GR, upd, N }) {
      const smooth = K.smooth;
      // ============================================================ 0 · 1962–1971: aviões espalham herbicida, a floresta perde a cor
      {
        const G = GR[0];
        const gh = (x, z) => 0.3 + (1.5 + 6 * (0.5 + 0.5 * N.fbm(x * 0.03, z * 0.03, 3, 51))) * smooth(0, 30, Math.abs(z + 2) + Math.abs(x) * 0.1);
        G.add(terrain(280, 240, 120, 100, 0, -10, gh, (c, n, i) => L.tone(K.hash(Math.floor(c.x * 0.2), Math.floor(c.z * 0.2)) > 0.5 ? '#7f8a52' : '#8f8a5c', i * 1.3, 1.1), 5001));
        const r = K.rng(5002), dead = [], live = [];
        for (let i = 0; i < 900; i++) { const x = -60 + r() * 120, z = -40 + r() * 60; if (z > 11 || Math.hypot(x - 7.5, z - 9.5) < 3.5 || (z > 6 && Math.abs(x - 2) < 6)) continue; const p = { x, z, y: gh(x, z) - 0.05, s: 1.3 + r() * 1.2, k: 0, rot: r() * 6 }; dead.push(p); live.push(p); }
        forest(G, dead, [treeGeo(5003, '#9a8f72')], SWAY, false);
        const green = treeGeo(5004, PAL.jungle);
        // o rastro dos aviões: faixa |z - zl| < 7 seca depois que o avião passa (x maior → passa antes)
        const passT = (x) => SPRAY0 + (30 - x) / 5.5;
        upd[0].push(walkers(G, green, live.length, (t, i) => { const p = live[i], band = Math.abs(p.z + 4) < 9 + 3 * K.hash(i, 3); const u = band ? K.seg(t, passT(p.x) + 1.0 + K.hash(i, 4) * 2.5, passT(p.x) + 3.0 + K.hash(i, 4) * 2.5) : 0; if (u >= 1) return null; return [[p.x, p.y, p.z], [0, p.rot, 0], p.s * (1.02 - u) * 1.01]; }));
        const pg = planeGeo(5010, '#8c9287'), PL = [[0, -6, 0], [1, -2, 0.6], [2, 2, 1.2]];
        const ppos = (t, i) => [30 + PL[i][2] * 3 - (t - SPRAY0) * 5.5, 7.5 + i * 0.25, PL[i][1]];
        upd[0].push(walkers(G, pg, 3, (t, i) => (t < 2.6 ? null : [ppos(t, i), [0, 0, 0.03 * Math.sin(t + i)], 1.5])));
        const mist = smoke(900, SMOKE_LIGHT, [0, 1, 2].map((i) => ({ p: (tb) => { const p = ppos(tb, i); return [p[0] + 0.6, p[1] - 0.3, p[2]]; }, t0: SPRAY0, t1: 16.6, every: 0.03, life: 3.0, size: 0.12, grow: 2.4, rise: -1.6, drift: [0.6, 0.2], spread: 0.6, seed: 5020 + i })));
        G.add(mist.im); upd[0].push(mist.update);
        // tambores com a faixa laranja
        const b = B(5030); for (let k = 0; k < 9; k++) { const x = 7 + (k % 3) * 0.55, z = 9 + Math.floor(k / 3) * 0.55, y = gh(x, z); b.cyl(0.24, 0.24, 0.75, 9, [x, y + 0.38, z], '#3d4a3a', { amt: 0.2 }); b.cyl(0.245, 0.245, 0.1, 9, [x, y + 0.42, z], '#e8822a', { amt: 0.1 }); } G.add(b.mesh());
        const sY = flag('', '1962–1971', { height: 1.9, side: -1, BH: 0.6 }); sY.group.position.set(-3, gh(-3, 12), 12); G.add(sY.group);
        const s19 = flag('19 MILHÕES', 'DE GALÕES', { height: 2.6, side: 1, BH: 0.7 }); s19.group.position.set(2.6, gh(2.6, 10), 10); G.add(s19.group);
        const sAL = flag('11 MILHÕES', 'AGENTE LARANJA', { height: 2.0, side: -1, BH: 0.62 }); sAL.group.position.set(6.2, gh(6.2, 9.4), 9.4); G.add(sAL.group);
        upd[0].push((t) => { sY.pop(t, 3.4, 16.0); s19.pop(t, 9.0, 16.1); sAL.pop(t, 13.3, 16.2); });
        const bA = birds(10, [0, 0, 0], 16, 10, 5040); G.add(bA.im); upd[0].push(bA.update);
      }

      // ============================================================ 1 · GALLUP 1965: em 100 americanos, 24 diziam que foi um erro
      {
        const G = GR[1];
        const gh = (x, z) => smooth(30, 60, Math.hypot(x, z)) * (1 + 4 * (0.5 + 0.5 * N.fbm(x * 0.05, z * 0.05, 3, 52)));
        G.add(terrain(240, 240, 100, 100, 0, 0, gh, (c, n, i) => L.tone(Math.abs(c.z - 7) < 1.3 ? PAL.road : (Math.abs(c.z - 8.6) < 0.3 ? PAL.stone : PAL.grass), i * 1.3, 1.1), 5101));
        const b = B(5102), r = K.rng(5103);
        for (let k = 0; k < 14; k++) { const s = k % 2 ? 1 : -1, x = -24 + (k >> 1) * 7; house(b, 3.6, 3.2, 2.0 + r() * 0.6, ['#f1e6d0', '#d7e3ea', '#efd9c0', '#e2e8d4'][k % 4], ['#7a5a4a', '#5d6670', '#8e5a46'][k % 3], [x, 0, s > 0 ? 14 : -7]); if (s < 0 && Math.abs(x) < 6) continue; b.box(3.8, 0.4, 0.06, [x, 0.2, s > 0 ? 12 : -5], '#f4f1ea'); }
        b.box(0.06, 1.0, 0.06, [-5.2, 0.5, 9.3], PAL.iron); b.box(0.36, 0.22, 0.2, [-5.2, 1.05, 9.3], '#2d5aa0');
        G.add(b.mesh());
        const tr = []; for (let i = 0; i < 60; i++) { const x = -30 + r() * 60, z = r() < 0.5 ? 10.5 + r() : -3.5 - r() * 2; if (Math.abs(x) < 7 && z < 0) continue; tr.push({ x, z, y: 0, s: 1.2 + r() * 0.6, k: 0, rot: r() * 6 }); }
        forest(G, tr, [treeGeo(5110, PAL.forest)]);
        const GRID = Array.from({ length: 100 }, (_, i) => ({ x: -2.7 + (i % 10) * 0.6, z: -3.2 + Math.floor(i / 10) * 0.6 }));
        const RED = new Set(); { const rr = K.rng(5111); while (RED.size < 24) RED.add(Math.floor(rr() * 100)); }
        const redIdx = [...RED];
        const pBase = crowdGeo('#e8e1d0', '#3d4654', false, 5120), pRed = crowdGeo('#d5262b', '#3d4654', false, 5121);
        upd[1].push(walkers(G, pBase, 100, (t, i) => { const g = GRID[i], born = K.spring(t - 17.4 - i * 0.012, 3, 0.45); if (born <= 0.001) return null; if (RED.has(i) && t > PCT) return null; return [[g.x, 0, g.z], [0, -Math.PI / 2, 0], [1, Math.max(0.01, born), 1]]; }));
        upd[1].push(walkers(G, pRed, 24, (t, i) => { const g = GRID[redIdx[i]], u = K.spring(t - PCT - i * 0.02, 3, 0.45); if (t < PCT) return null; const fwd = 0.25 * K.seg(t, PCT + 0.3, PCT + 0.9, K.ease.out); return [[g.x, 0.05 * Math.max(0, u - 1), g.z + fwd], [0, -Math.PI / 2, 0], [1, Math.max(0.01, Math.min(1.15, u)), 1]]; }));
        const sG = flag('', 'GALLUP · 1965', { height: 1.7, side: -1, BH: 0.55 }); sG.group.position.set(-3.6, 0, 3.4); G.add(sG.group);
        const s24 = flag('24%', 'DIZIAM QUE FOI UM ERRO', { height: 2.6, side: 1, BH: 0.8 }); s24.group.position.set(3.4, 0, 3.2); G.add(s24.group);
        upd[1].push((t) => { sG.pop(t, 20.5, 30.1); s24.pop(t, PCT + 0.1, 30.2); const pulse = t > 28.1 && t < 29.1 ? 1 + 0.12 * Math.sin((t - 28.1) * 12) * K.smooth(29.1, 28.6, t) : 1; s24.group.scale.setScalar(pulse); });
        const bA = birds(8, [0, 0, 2], 10, 6, 5130); G.add(bA.im); upd[1].push(bA.update);
      }

      // ============================================================ 2 · HANÓI: Le Duan no palanque, bandeiras vermelhas
      {
        const G = GR[2];
        const gh = (x, z) => smooth(36, 64, Math.hypot(x, z)) * (1 + 5 * (0.5 + 0.5 * N.fbm(x * 0.05, z * 0.05, 3, 53)));
        G.add(terrain(240, 240, 100, 100, 0, 0, gh, (c, n, i) => L.tone(gh(c.x, c.z) > 0.4 ? PAL.hill : (Math.abs(c.z - 1.5) < 6 && Math.abs(c.x) < 9 ? '#cdbfa6' : PAL.grass), i * 1.3, 1.1), 5201));
        const b = B(5202), r = K.rng(5203);
        b.box(12, 0.06, 7, [-16, 0.03, 4], '#3f8fa6', { amt: 0.2 });
        for (let k = 0; k < 4; k++) { const s = 1 - k * 0.2; b.box(2.4 * s, 0.6, 2.4 * s, [-16, 0.4 + k * 0.75, -1.5], '#e8d9b5'); const rg = new THREE.ConeGeometry(1, 0.35, 4, 1); rg.rotateY(Math.PI / 4); b.raw(rg, [-16, 0.85 + k * 0.75, -1.5], '#7a3b2c', { scale: [2.2 * s, 1, 2.2 * s] }); }
        b.box(10, 3.2, 3.6, [0, 1.6, -7], '#e8c97a', { amt: 0.4 }); b.box(10.4, 0.3, 4, [0, 3.35, -7], '#c0603e'); for (let k = 0; k < 8; k++) b.box(0.6, 1.0, 0.05, [-4.2 + k * 1.2, 1.9, -5.18], '#2f4b57');
        b.box(3.2, 0.6, 1.6, [0, 0.3, -3.6], '#a5302a', { amt: 0.3 }); b.box(0.6, 0.8, 0.35, [0, 1.0, -3.15], '#7a2a25');
        for (const s of [-1, 1]) for (let k = 0; k < 8; k++) house(b, 2.6, 2.6, 1.6 + r() * 1.6, ['#e9cf8f', PAL.cream, '#d9c39a'][k % 3], '#8e5a46', [s * (8 + (k % 4) * 3.4), 0, -12 + Math.floor(k / 4) * 5 + r()]);
        G.add(b.mesh());
        const tr = []; for (let i = 0; i < 120; i++) { const a = r() * 6.28, d = 22 + r() * 50; tr.push({ x: Math.cos(a) * d, z: Math.sin(a) * d, y: gh(Math.cos(a) * d, Math.sin(a) * d), s: 1.3 + r(), k: r() < 0.5 ? 0 : 1, rot: r() * 6 }); }
        forest(G, tr, [treeGeo(5210, PAL.forest), palmGeo(5211)]);
        const flags = [-4, -2, 2, 4].map((x, i) => { const f = clothFlag(i % 2 ? drawRed : drawNVN, 1.0, 0.66, 3.4, 'hn' + i); f.group.position.set(x, 0, -4.6); G.add(f.group); return f; });
        upd[2].push((t) => flags.forEach((f, i) => f.hoist(t, 31.2 + i * 0.25, 32.2 + i * 0.25)));
        const leader = new THREE.Mesh(personGeo('#e8e1d0', '#4b4f55', 5220, false), L.MAT); leader.castShadow = true; leader.scale.setScalar(4.2); G.add(leader);
        upd[2].push((t) => { leader.position.set(0, 0.55 + 0.02 * Math.abs(Math.sin(t * 4)) * (t > 33.6 && t < 37.7 ? 1 : 0), -3.6); leader.rotation.set(0, -Math.PI / 2, 0.04 * Math.sin(t * 3)); });
        const crowdM = new THREE.InstancedMesh(crowdGeo('#e8e1d0', '#55633d', true, 5230), CROWDM, 160); crowdM.castShadow = true; crowdM.frustumCulled = false; G.add(crowdM);
        upd[2].push((t) => { for (let i = 0; i < 160; i++) { const x = -6 + (i % 20) * 0.6 + (K.hash(i, 1) - 0.5) * 0.2, z = 0.2 + Math.floor(i / 20) * 0.6, cheer = t > 37.7 && t < 40 ? 0.08 * Math.abs(Math.sin(t * 8 + i)) : 0; K.place(crowdM, i, [x, cheer, z], [0, Math.PI / 2 + Math.PI, 0], 1); } crowdM.instanceMatrix.needsUpdate = true; });
        const sH = flag('', 'HANÓI', { height: 1.6, side: -1, BH: 0.55 }); sH.group.position.set(-7.6, 0, 4.4); G.add(sH.group);
        const sLD = flag('', 'LE DUAN', { height: 2.2, side: 1, BH: 0.6 }); sLD.group.position.set(2.2, 0, -2.6); G.add(sLD.group);
        const sDez = flag('', 'DEZEMBRO DE 1965', { height: 2.0, side: -1, BH: 0.6 }); sDez.group.position.set(-3.0, 0, 6.0); G.add(sDez.group);
        upd[2].push((t) => { sH.pop(t, 31.6, 43.0); sLD.pop(t, 33.0, 43.0); sDez.pop(t, 38.7, 43.1); });
        const bA = birds(12, [-6, 0, -4], 12, 8, 5240); G.add(bA.im); upd[2].push(bA.update);
      }

      // ============================================================ 3 · A TRILHA: os dois lados se preparam para uma guerra longa
      {
        const G = GR[3];
        const rc = (z) => 3 * Math.sin(z * 0.08);
        const gh = (x, z) => 0.2 + smooth(1.4, 10, Math.abs(x - rc(z))) * (1.5 + 6 * (0.5 + 0.5 * N.fbm(x * 0.04, z * 0.04, 3, 54)));
        G.add(terrain(220, 220, 100, 100, 0, 0, gh, (c, n, i) => L.tone(Math.abs(c.x - rc(c.z)) < 1.2 ? '#b08a5e' : PAL.jungle, i * 1.3, 1.1), 5301));
        const r = K.rng(5302), sp = []; for (let i = 0; i < 700; i++) { const z = -100 + r() * 200, x = rc(z) + (r() < 0.5 ? -1 : 1) * (1.6 + r() * 60); sp.push({ x, z, y: gh(x, z) - 0.05, s: 1.4 + r() * 1.4, k: r() < 0.5 ? 0 : 1, rot: r() * 6 }); }
        forest(G, sp, [treeGeo(5303, PAL.jungle), palmGeo(5304)], SWAY, false);
        const trk = truckGeo(5305), porter = personGeo('#55633d', '#3d4a3a', 5306, false);
        upd[3].push(walkers(G, trk, 5, (t, i) => { const z = -30 + i * 6 + (t - 43.6) * 2.2, x = rc(z); return [[x, gh(x, z), z], [0, -Math.PI / 2 + 0.24 * Math.cos(z * 0.08), 0], 1.4]; }));
        upd[3].push(walkers(G, porter, 30, (t, i) => { const z = -10 + i * 1.1 + (t - 43.6) * 0.9, x = rc(z) + (i % 2 ? 0.75 : -0.75); return [[x, gh(x, z) + 0.02 * Math.abs(Math.sin(t * 8 + i)), z], [0, -Math.PI / 2, 0], 1]; }));
        const dust = smoke(160, SMOKE_LIGHT, [0, 1, 2, 3, 4].map((i) => ({ p: (tb) => { const z = -30 + i * 6 + (tb - 43.6) * 2.2; return [rc(z), gh(rc(z), z) + 0.1, z - 0.8]; }, t0: 43.6, t1: 47.6, every: 0.08, life: 1.6, size: 0.18, grow: 2.2, rise: 0.3, drift: [0.3, 0.2], spread: 0.3, seed: 5310 + i })));
        G.add(dust.im); upd[3].push(dust.update);
      }

      // ============================================================ 4 · TET, 30–31/1/1968: mais de cem cidades atacadas ao mesmo tempo
      const CITIES = []; { const r = K.rng(5401); for (let i = 0; i < 18; i++) CITIES.push({ x: -22 + (i % 6) * 7 + r() * 3, z: -24 + Math.floor(i / 6) * 12 + r() * 4 }); }
      {
        const G = GR[4];
        const coast = (z) => 18 + 5 * Math.sin(z * 0.05);
        const gh = (x, z) => (x > coast(z) ? -1 : 0.2 + smooth(0, 14, coast(z) - x) * (0.6 + 4 * (0.5 + 0.5 * N.fbm(x * 0.03, z * 0.03, 3, 55))));
        G.add(terrain(320, 320, 130, 130, 0, 0, gh, (c, n, i) => L.tone(gh(c.x, c.z) < 0 ? '#2f6f86' : (gh(c.x, c.z) > 2.5 ? PAL.jungle : PAL.meadow), i * 1.3, 1.1), 5402));
        const b = B(5403), win = B(5404), r = K.rng(5405);
        CITIES.forEach((c, ci) => { for (let k = 0; k < 7; k++) { const x = c.x + (r() - 0.5) * 3, z = c.z + (r() - 0.5) * 3, h = 0.6 + r() * 0.8, y = gh(x, z); house(b, 1.3, 1.3, h + 0.3, PAL.cream, '#8e5a46', [x, y, z]); win.box(0.3, 0.2, 0.02, [x, y + h * 0.5, z + 0.66], '#ffd27a', { amt: 0.1, shade: 0 }); } });
        G.add(b.mesh()); G.add(win.mesh({ mat: glowMat('#ffd890', 2.2), cast: false }));
        const sp = []; for (let i = 0; i < 600; i++) { const x = -150 + r() * 165, z = -150 + r() * 300; if (CITIES.some((c) => Math.hypot(c.x - x, c.z - z) < 3)) continue; if (gh(x, z) < 0.3) continue; sp.push({ x, z, y: gh(x, z) - 0.05, s: 1.4 + r() * 1.4, k: r() < 0.5 ? 0 : 1, rot: r() * 6 }); }
        forest(G, sp, [treeGeo(5406, PAL.jungle), treeGeo(5407, PAL.forest)], SWAY, false);
        upd[4].push(blasts(G, CITIES.map((c, i) => ({ t: TET + (K.hash(i, 9) - 0.5) * 0.5, p: [c.x, gh(c.x, c.z) + 0.6, c.z], s: 1.2 })), 5410, { life: 4.0, smokeFor: 3.0, light: 120, max: 700 }));
        const fires = smoke(500, FIRE, CITIES.map((c, i) => ({ p: () => [c.x + 0.3, gh(c.x, c.z) + 0.4, c.z], t0: TET + 0.4, every: 0.06, life: 1.0, size: 0.4, grow: 1.6, rise: 1.8, drift: [0.1, 0.1], spread: 0.6, seed: 5420 + i })));
        G.add(fires.im); upd[4].push(fires.update);
        const glow = new THREE.PointLight('#ff9a50', 0, 40, 2); glow.position.set(-4, 8, -12); G.add(glow); upd[4].push((t) => { glow.intensity = 60 * K.smooth(TET, TET + 1, t) * (0.85 + 0.15 * Math.sin(t * 13)); });
        const s68 = flag('30–31', 'DE JANEIRO DE 1968', { height: 2.4, side: -1, BH: 0.7 }); s68.group.position.set(-8, gh(-8, 10), 10); G.add(s68.group);
        const sTet = flag('', 'TET · ANO-NOVO LUNAR', { height: 2.8, side: 1, BH: 0.7 }); sTet.group.position.set(3, gh(3, 8), 8); G.add(sTet.group);
        const s70 = flag('70 MIL', 'SOLDADOS COMUNISTAS', { height: 3.4, side: -1, BH: 0.8 }); s70.group.position.set(-12, gh(-12, -6), -6); G.add(s70.group);
        const s100 = flag('+100', 'CIDADES E VILAS', { height: 4.0, side: 1, BH: 0.9 }); s100.group.position.set(4, gh(4, -8), -8); G.add(s100.group);
        upd[4].push((t) => { s68.pop(t, 48.9, 60.0); sTet.pop(t, 52.6, 60.0); s70.pop(t, 54.4, 60.1); s100.pop(t, 57.3, 60.2); });
      }

      // ============================================================ 5 · A SALA AMERICANA: Saigon em chamas aparece na televisão
      {
        const G = GR[5];
        const b = B(5501);
        b.box(16, 0.1, 12, [0, -0.05, 0], '#6a5244', { amt: 0.5 }); b.box(16, 5, 0.2, [0, 2.5, -4], '#b9a98e', { amt: 0.3 }); b.box(0.2, 5, 12, [-6, 2.5, 0], '#ad9d84', { amt: 0.3 });
        b.box(1.6, 0.5, 0.6, [0, 0.25, -2.6], '#5b3b28', { amt: 0.4 }); b.box(1.3, 1.0, 0.8, [0, 1.0, -2.6], '#4a3426', { amt: 0.3 }); b.box(1.1, 0.8, 0.02, [0, 1.0, -2.19], '#141414');
        b.box(2.6, 0.45, 0.9, [0, 0.35, 1.8], '#7d6a8a', { amt: 0.4 }); b.box(2.6, 0.7, 0.25, [0, 0.8, 2.2], '#6d5a7a', { amt: 0.4 });
        b.box(0.5, 0.6, 0.5, [2.2, 0.3, 1.6], '#5b3b28'); b.cyl(0.03, 0.03, 0.5, 5, [2.2, 0.85, 1.6], PAL.iron); b.cone(0.2, 0.25, 8, [2.2, 1.2, 1.6], '#e8d9b5');
        G.add(b.mesh({ cast: true }));
        const fam = personGeo('#4b4f55', '#2c323b', 5510, false);
        upd[5].push(walkers(G, fam, 3, (t, i) => [[-0.7 + i * 0.7, 0.55, 1.75], [0, Math.PI / 2, 0], [1.2, 1.0 + 0.2 * (i % 2), 1.2]]));
        const tv = paperSheet(1.06, 0.76, (ctx, W, H) => { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1b2238'); g.addColorStop(1, '#3a2a2a'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
          ctx.fillStyle = '#0d0f14'; for (let i = 0; i < 14; i++) { const w = 20 + 30 * K.hash(i, 3), h = 60 + 140 * K.hash(i, 4); ctx.fillRect(i * W / 14, H - h, w + 10, h); }
          for (let i = 0; i < 6; i++) { const x = W * K.hash(i, 5), y = H * (0.55 + 0.25 * K.hash(i, 6)), rg = ctx.createRadialGradient(x, y, 2, x, y, 60); rg.addColorStop(0, 'rgba(255,220,140,1)'); rg.addColorStop(0.4, 'rgba(255,120,40,0.8)'); rg.addColorStop(1, 'rgba(255,80,20,0)'); ctx.fillStyle = rg; ctx.fillRect(x - 60, y - 60, 120, 120); }
          ctx.fillStyle = 'rgba(255,255,255,0.06)'; for (let y = 0; y < H; y += 4) ctx.fillRect(0, y, W, 1); ctx.fillStyle = '#f4f1ea'; ctx.font = '700 34px "Bebas Neue", sans-serif'; ctx.fillText('SAIGON', 24, 44); }, { glow: 1.3 });
        tv.position.set(0, 1.0, -2.18); G.add(tv);
        const lamp = new THREE.PointLight('#ffc98a', 6, 0, 1.6); lamp.position.set(2.2, 1.4, 1.6); G.add(lamp); const tvL = new THREE.PointLight('#9fb6ff', 18, 0, 1.6); tvL.position.set(0, 1.1, -1.4); G.add(tvL);
        upd[5].push((t) => { const f = 0.8 + 0.2 * Math.sin(t * 23) * Math.sin(t * 7.3); tv.material.emissiveIntensity = 1.3 * f; tvL.intensity = 18 * f + (Math.sin(t * 3.1) > 0.92 ? 10 : 0); });
        const sSg = flag('', 'COMBATES EM SAIGON', { height: 0.9, side: 1, BH: 0.3 }); sSg.group.position.set(0.95, 0.5, -2.2); G.add(sSg.group);
        upd[5].push((t) => sSg.pop(t, 61.4, 70));
      }
    },

    keys: [
      [0.0, [30.0, 12.0, 24.0], [20.0, 6.0, 0.0]], [3.0, [34.0, 11.0, 18.0], [48.0, 7.0, 0.0]], [6.6, [38.0, 10.0, 14.0], [30.0, 7.5, 0.0]], [10.0, [20.0, 10.0, 15.0], [10.0, 6.5, 0.0]], [13.0, [10.0, 4.6, 16.0], [7.0, 1.2, 9.0]], [15.6, [2.0, 9.0, 18.0], [-8.0, 5.0, 0.0]], [16.6, [0.0, 27.0, 14.0], [-4.0, 24.0, 4.0]],
      [17.4, [0.0, 6.0, 9.0], [0.0, 0.3, -0.5]], [20.4, [-3.0, 3.4, 6.5], [-0.5, 0.6, -0.5]], [23.2, [2.5, 3.6, 6.0], [0.0, 0.5, -0.5]], [26.0, [4.0, 2.8, 5.0], [1.5, 0.8, 0.5]], [28.8, [1.5, 4.0, 6.5], [1.5, 1.4, 1.0]], [29.4, [1.3, 4.6, 6.8], [1.5, 1.6, 1.0]], [30.1, [1.1, 5.4, 7.2], [1.5, 1.8, 1.0]], [30.7, [0.0, 27.0, 6.0], [-4.0, 24.0, -4.0]],
      [31.3, [-12.0, 6.0, 12.0], [-6.0, 1.5, -2.0]], [33.0, [-3.0, 3.6, 8.0], [0.0, 1.2, -3.6]], [35.6, [1.6, 2.2, 0.6], [0.0, 1.3, -3.6]], [38.6, [-2.0, 3.0, 6.5], [-1.0, 1.0, 0.0]], [41.5, [4.0, 5.0, 10.0], [0.0, 1.5, -4.0]], [43.1, [3.0, 10.0, 8.0], [0.0, 8.0, 0.0]], [43.6, [2.0, 27.0, 6.0], [-2.0, 24.0, -4.0]],
      [44.2, [6.0, 7.0, 4.0], [0.0, 1.0, -10.0]], [46.2, [-5.0, 6.5, -2.0], [0.0, 1.0, -16.0]], [47.1, [-4.0, 10.0, -4.0], [0.0, 8.0, -16.0]], [47.6, [-2.0, 27.0, -4.0], [0.0, 24.0, -16.0]],
      [48.4, [-4.0, 12.0, 26.0], [-6.0, 1.0, 4.0]], [52.4, [8.0, 9.0, 18.0], [0.0, 1.0, 0.0]], [55.8, [-4.0, 13.0, 14.0], [-6.0, 0.0, -10.0]], [58.2, [4.0, 13.0, 16.0], [-3.0, 0.0, -8.0]], [60.0, [2.0, 15.0, 20.0], [-3.0, 0.0, -8.0]], [60.6, [0.0, 30.0, 20.0], [-4.0, 24.0, 8.0]],
      [61.2, [0.1, 1.05, -1.5], [0.0, 1.0, -2.2]], [63.5, [0.05, 1.1, -0.9], [0.0, 1.0, -2.2]], [66.4, [0.0, 1.5, 0.8], [0.0, 1.0, -2.2]], [68.1, [1.2, 2.0, 3.6], [0.0, 0.9, -1.6]],
    ],
    fov: [[0, 40], [16.6, 40], [17.4, 38], [30.7, 40], [31.3, 38], [43.6, 40], [44.2, 38], [47.6, 40], [48.4, 40], [60.6, 40], [61.2, 38], [68.1, 40]],
    ap: [[0, 0.0], [17.4, 0.03], [30.7, 0.0], [31.3, 0.02], [43.6, 0.0], [44.2, 0.01], [47.6, 0.0], [60.6, 0.0], [61.2, 0.03], [68.1, 0.02]],

    sound({ P, PR, N, T, ev, sign, whoosh, boom, W, K }) {
      // 0 · herbicidas
      P('wind', 0, { dur: 16.6, gain: 0.35 }); P('birds', 0.2, { dur: 6, n: 6, gain: 0.5 }); ev(0, 'ambient', 'floresta: vento e pássaros');
      P('prop', 2.6, { dur: 12, gain: 0.8 }); ev(2.6, 'prop', 'aviões de pulverização chegam', 'word:aviões');
      sign(3.4, 'E6', -0.3, 'placa 1962–1971', 'word:1962');
      N(SPRAY0, { dur: 9.5, color: 'white', filter: 'highpass', f: 3000, a: 0.6, hold: 8, gain: 0.2 }); ev(SPRAY0, 'spray', 'névoa sai das asas', 'word:espalham');
      sign(9.0, 'G6', 0.3, 'placa 19 MILHÕES DE GALÕES', 'word:19');
      P('wind', 10, { dur: 5, gain: 0.25 }); for (let k = 0; k < 8; k++) P('tock', 10.5 + k * 0.5, { gain: 0.15, f: 180 + k * 10 }); ev(10.5, 'leaves', 'árvores perdem as folhas atrás dos aviões');
      P('thud', 13.2, { gain: 0.7, f: 110 }); P('tock', 13.25, { gain: 0.5, f: 300 }); ev(13.2, 'thud', 'tambores de faixa laranja', 'word:11');
      sign(13.3, 'C6', -0.3, 'placa 11 MILHÕES · AGENTE LARANJA', 'word:Agente');
      whoosh(16.1);
      // 1 · Gallup
      P('wind', 16.6, { dur: 13.2, gain: 0.3 }); P('birds', 16.8, { dur: 10, n: 6, gain: 0.45 }); P('car', 17.0, { dur: 6, gain: 0.25 }); ev(16.6, 'ambient', 'rua de subúrbio');
      for (let k = 0; k < 20; k++) P('pop', 17.4 + k * 0.06, { gain: 0.6, f: 420 + k * 18 }); ev(17.4, 'pop', '100 bonecos brotam no gramado', 'word:americanos');
      sign(20.5, 'E6', -0.3, 'placa GALLUP · 1965', 'word:Gallup');
      for (let k = 0; k < 24; k++) P('pop', PCT + k * 0.02, { gain: 0.7, f: 700 + k * 10 }); P('ding', PCT + 0.1, { gain: 1.0, f: 1100 }); ev(PCT, 'pop', '24 bonecos ficam vermelhos e dão um passo', 'word:24%');
      sign(PCT + 0.1, 'A6', 0.3, 'placa 24% DIZIAM QUE FOI UM ERRO', 'word:24%');
      P('ding', 28.2, { gain: 0.45, f: 880 }); P('ding', 28.5, { gain: 0.35, f: 1320 }); ev(28.2, 'ding', 'o 24% pulsa: guarde esse número', 'word:Guarde');
      whoosh(30.2);
      // 2 · Hanói
      P('wind', 30.7, { dur: 12.9, gain: 0.3 }); P('crowd', 30.6, { dur: 12.4, n: 16, from: 0.3, to: 0.35, gain: 0.45 }); ev(30.7, 'ambient', 'praça cheia em Hanói');
      [0, 1, 2, 3].forEach((i) => P('flagRaise', 31.2 + i * 0.25, { dur: 1.0, gain: 0.9, pan: -0.4 + i * 0.27 })); ev(31.2, 'flag', 'bandeiras vermelhas sobem');
      sign(31.6, 'D6', -0.3, 'placa HANÓI', 'word:Hanói'); sign(33.0, 'F6', 0.3, 'placa LE DUAN', 'word:Le');
      P('mic', 33.6, { dur: 4.1, gain: 1.2 }); ev(33.6, 'mic', 'Le Duan discursa no palanque', 'word:afirma');
      P('applause', 37.7, { dur: 2.3, gain: 1.2 }); P('crowd', 37.7, { dur: 2.3, n: 10, from: 0.6, to: 0.3, gain: 1.0 }); ev(37.7, 'crowd', 'a praça aplaude', 'word:batalha');
      sign(38.7, 'C6', -0.3, 'placa DEZEMBRO DE 1965', 'word:dezembro');
      whoosh(43.1);
      // 3 · trilha
      P('birds', 43.6, { dur: 4, n: 3, gain: 0.35 }); P('wind', 43.6, { dur: 4, gain: 0.3 }); ev(43.6, 'ambient', 'trilha na mata ao entardecer');
      P('engine', 43.6, { dur: 4, f: 50, gain: 0.5 }); P('march', 43.7, { dur: 3.8, every: 0.25, n: 15, gain: 0.5 }); ev(43.6, 'engine', 'caminhões e carregadores descem a trilha', 'word:preparam');
      whoosh(47.1);
      // 4 · Tet
      P('wind', 47.6, { dur: 12.7, gain: 0.35 }); T(47.6, { f: 70, type: 'sine', dur: 8, a: 1, hold: 6, gain: 0.03 }); ev(47.6, 'ambient', 'noite quieta sobre o Sul');
      P('bell', 48.6, { gain: 0.3, f: 520 }); ev(48.6, 'bell', 'sino distante de ano-novo');
      sign(48.9, 'C6', -0.3, 'placa 30–31 DE JANEIRO DE 1968', 'word:noite'); sign(52.6, 'E6', 0.3, 'placa TET · ANO-NOVO LUNAR', 'word:ano-novo');
      for (let k = 0; k < 8; k++) P('pop', 52.8 + k * 0.18, { gain: 0.25, f: 1600 + k * 120, pan: -0.5 + k * 0.14 }); ev(52.8, 'pop', 'fogos de ano-novo estalam');
      sign(54.4, 'G6', -0.3, 'placa 70 MIL SOLDADOS COMUNISTAS', 'word:70');
      for (let i = 0; i < 9; i++) P('bomb', TET + (i - 4) * 0.06, { dist: 0.5 + 0.05 * i, gain: 0.5, pan: -0.6 + i * 0.15 }); P('barrage', TET + 0.3, { dur: 3.5, gain: 0.6 }); ev(TET, 'bomb', 'explosões em todas as cidades ao mesmo tempo', 'word:atacam');
      sign(57.3, 'A6', 0.3, 'placa +100 CIDADES E VILAS', 'word:cem');
      N(58.0, { dur: 5, color: 'brown', filter: 'lowpass', f: 400, a: 1, hold: 3, gain: 0.3 }); P('cannon', 59.0, { dist: 0.6, gain: 0.6 }); P('cannon', 60.0, { dist: 0.6, gain: 0.5 }); ev(58.0, 'fire', 'cidades queimam no respiro');
      whoosh(60.2);
      // 5 · TV
      P('crowd', 60.5, { dur: 4, n: 6, from: 0.15, to: 0.1, gain: 0.2 }); N(60.4, { dur: 7.7, color: 'white', filter: 'bandpass', f: 2500, a: 0.2, hold: 7, gain: 0.12 }); ev(60.4, 'tv', 'chiado da TV com combates em Saigon', 'word:Combates');
      for (let k = 0; k < 6; k++) P('cannon', 61.0 + k * 0.7, { dist: 0.6, gain: 0.3 }); ev(61.0, 'shot', 'tiros abafados na TV');
      sign(60.6, 'D6', 0.2, 'placa COMBATES EM SAIGON', 'word:Saigon');
      P('tock', 66.6, { gain: 0.4, f: 220 }); P('click', 67.0, { gain: 0.3 }); ev(66.6, 'tock', 'a família na sala, a guerra na tela', 'word:televisão');
    },
  });
})());
