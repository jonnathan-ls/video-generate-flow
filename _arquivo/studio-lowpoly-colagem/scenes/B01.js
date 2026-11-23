// scenes/B01.js: bloco 1 do vídeo (parágrafos 4–7, 63 s). Direção: lab/vietna-lowpoly/direcao_B01.md
// Seis lugares do mesmo mundo, longe um do outro no eixo x; a câmera passa de um ao outro por nuvem, luz ou escuro.
//   A desembarque 1946 (x=0)  B usina de Hanói à noite (1000)  C porto (2000)  D dominós (3000)  E Dien Bien Phu (4000)  F mapa de Genebra (5000)
(function () {
  const LP = window.LP, { THREE, K } = window, A = window.LPA, C = window.LPC, PAL = LP.PAL, B = LP.B;
  window.LPScene = function (props) {
    const WORDS = props.words, DUR = props.durationSec, T = C.timer(WORDS, 'B01'), E = K.ease;
    const W = {
      y1946: T('1946,'), n15: T('15'), desemb: T('desembarcam'), d19: T('19'), ataca: T('ataca'), guerra: T('guerra'),
      eua: T('Estados'), n78: T('78%'), eisen: T('Eisenhower'), domino: T('dominó:'), cai: T('cai,'), tambem: T('também.'),
      nao: T('Não'), d13: T('13'), perde: T('perde'), dien: T('Dien'), d20: T('20'), y1954c: T('1954,', 3), traca: T('traça'), divide: T('divide'), eleicoes: T('eleições'),
    };
    const X = [{ t: 8.95, kind: 'dark', half: 0.5 }, { t: 17.6, kind: 'flash', half: 0.5 }, { t: 29.8, kind: 'cloud', half: 0.6 }, { t: 37.6, kind: 'cloud', half: 0.6 }, { t: 49.3, kind: 'cloud', half: 0.6 }];
    const SETS = ['beach', 'hanoi', 'port', 'domino', 'dbp', 'map'];
    const OX = { beach: 0, hanoi: 1000, port: 2000, domino: 3000, dbp: 4000, map: 5000 };
    const PASS = C.passes(X), setAt = (t) => SETS[PASS.at(t)];
    const labels = LP.makeOverlay([], [
      { text: 'PRINCÍPIO DO DOMINÓ', sub: 'presidente Eisenhower', t0: W.domino - 0.1, t1: 37.2 },
      { text: 'DIEN BIEN PHU', sub: '13 de março a 7 de maio de 1954', t0: W.d13 - 0.1, t1: 48.9 },
      { text: 'ACORDO DE GENEBRA', sub: 'linha militar provisória', t0: W.traca - 0.1, t1: DUR - 0.4 },
    ]);

    return {
      id: 'vietna-lowpoly-B01', name: 'Low-Poly: bloco 1', duration: DUR,
      fonts: ['400 100px "Anton"', '800 40px "Inter"'], render: Object.assign({}, LP.RENDER, { far: 900 }),
      build(S) {
        const { scene, camera } = S;
        const rig = LP.rig(S, { center: [0, 0, 0], size: 120 });
        const G = {}; for (const s of SETS) { G[s] = new THREE.Group(); G[s].position.x = OX[s]; scene.add(G[s]); }
        const hills = (b, list, cols) => { for (const [x, z, r, hy] of list) b.ico(r, 1, [x, -r * 0.25, z], cols, { jit: r * 0.08, scale: [1.2, hy || 0.6, 1] }); };

        // ================================================================ A) desembarque francês, março de 1946
        const ga = G.beach;
        const seaA = A.water(280, 320, { nx: 56, nz: 60, amp: 0.2, seed: 5 }); seaA.position.x = -30; ga.add(seaA);
        const shoreA = B(301);
        shoreA.box(22, 0.5, 320, [115, 0.1, 0], PAL.sand, { amt: 0.5 });
        shoreA.raw(new THREE.PlaneGeometry(200, 320, 20, 30).rotateX(-Math.PI / 2), [226, 0.3, 0], [PAL.meadow, PAL.grass, PAL.forest], { jit: 0.4 });
        hills(shoreA, [[190, -60, 26, 0.7], [210, 20, 30, 0.6], [180, 80, 22, 0.8], [240, -10, 34, 0.7]], [PAL.forest, '#4f7f52', PAL.meadow]);
        ga.add(shoreA.mesh());
        const shipsA = [0, 1, 2].map((i) => { const s = A.freighter({ seed: 310 + i, hull: '#59626b', band: PAL.hullGrey }); s.group.position.set(-10 + i * 26, 0, -34 - i * 8); s.ph = i; ga.add(s.group); return s; });
        const flagShip = LP.flag('fr', { w: 1.4, h: 0.95, pole: 3 }); shipsA[0].group.add(flagShip); flagShip.position.set(-shipsA[0].L / 2 + 0.6, 1.4, 0);
        const barge = (seed) => { const b = B(seed); b.box(6, 1.1, 2.8, [0, 0.2, 0], PAL.oliveDark, { amt: 0.4 }).box(0.3, 1.2, 2.8, [3.1, 0.5, 0], PAL.olive, { amt: 0.4 }).box(1.2, 1.0, 1.4, [-2.3, 1.2, 0], PAL.olive); for (let k = 0; k < 6; k++) b.ico(0.22, 0, [-1 + (k % 3) * 0.9, 1.05, (k < 3 ? -0.5 : 0.5)], PAL.khakiDark); const g = new THREE.Group(); g.add(b.mesh()); return g; };
        const barges = [0, 1, 2, 3, 4].map((i) => { const g = barge(320 + i); g.userData = { z: -16 + i * 8, t1: 6.0 + (i % 3) * 0.5, x0: -10 - i * 7 }; ga.add(g); return g; });
        const bargeX = (b, t) => { const u = K.seg(t, 0, b.userData.t1, E.out); return K.lerp(b.userData.x0, 101, u); };
        const cols = [0, 1].map((i) => { const c = A.column({ n: 14, kind: 'fr', files: 2, seed: 330 + i * 9 }); A.face(c.group, 1, 0); ga.add(c.group); return c; });
        const flagA = LP.flag('fr', { w: 2.2, h: 1.5, pole: 6 }); flagA.position.set(122, 0.4, -6); ga.add(flagA);

        // ================================================================ B) usina elétrica de Hanói, noite de 19/12/1946
        const gb = G.hanoi;
        gb.add(LP.ground(500, 500, [PAL.oliveDark, PAL.forest], { seed: 12, nx: 30, nz: 30 }));
        gb.add(C.city({ nx: 8, nz: 8, seed: 341, skip: (x, z) => Math.hypot(x, z) < 16, tall: 0.05 }).group);
        const plantGlow = LP.glowMat(PAL.gold, 1.6), plant = A.powerplant({ seed: 351, glow: plantGlow }); gb.add(plant.group);
        const blastB = A.blast({ r: 8, seed: 352, debris: 26 }); blastB.group.position.set(0, 5, 2); gb.add(blastB.group);
        const fireB = A.fire({ n: 10, w: 11, h: 3, seed: 353, power: 1.8 }); fireB.group.position.set(0, 7.4, 0); gb.add(fireB.group);
        const smokeB = A.pillar(gb, { seed: 354, n: 40, life: 6, size: 1.4, grow: 3.4, rise: 3.2, wind: [1.4, 0, -0.6] });
        const lampB = new THREE.PointLight('#ff9a3c', 0, 80, 1.6); lampB.position.set(0, 10, 4); gb.add(lampB);

        // ================================================================ C) porto: ajuda americana chega à guerra francesa
        const gc = G.port;
        const seaC = A.water(300, 140, { nx: 50, nz: 26, amp: 0.14, seed: 7 }); seaC.position.set(0, 0, -60); gc.add(seaC);
        const dock = B(361); dock.box(140, 1.8, 60, [0, 0.6, 28], PAL.stone, { amt: 0.4 }).box(140, 0.3, 1.0, [0, 1.6, -1.5], PAL.creamDark);
        for (let i = 0; i < 6; i++) dock.box(14, 6, 10, [-60 + i * 22, 4.4, 50], i % 2 ? PAL.brick : PAL.creamDark, { amt: 0.5 }).cone(9.5, 2.2, 4, [-60 + i * 22, 8.5, 50], PAL.roof, { rot: [0, Math.PI / 4, 0], scale: [1, 1, 0.7] });
        gc.add(dock.mesh());
        const shipC = A.freighter({ seed: 362, holds: 2 }); shipC.group.position.set(-4, 0, -9); gc.add(shipC.group);
        const flagUS = LP.flag('us', { w: 1.6, h: 1.05, pole: 3.4 }); shipC.group.add(flagUS); flagUS.position.set(-shipC.L / 2 + 0.5, 1.4, 0);
        const crane = A.crane({ h: 9, jib: 10, seed: 363 }); crane.group.position.set(0, 1.5, 1.5); gc.add(crane.group);
        const crateGeo = B(364).box(1.6, 1.1, 1.1, [0, 0, 0], PAL.khaki, { amt: 0.5 }).box(1.65, 0.12, 1.15, [0, 0.3, 0], PAL.khakiDark).geo();
        const crateMat = LP.MAT, hookCrate = new THREE.Mesh(crateGeo, crateMat); hookCrate.castShadow = true; gc.add(hookCrate);
        const NCR = 12, stack = Array.from({ length: NCR }, (_, i) => { const m = new THREE.Mesh(crateGeo, crateMat); m.castShadow = true; m.receiveShadow = true; m.position.set(6 + (i % 4) * 1.8, 2.15 + Math.floor(i / 8) * 1.15, 6 + Math.floor((i % 8) / 4) * 1.3); gc.add(m); return m; });
        const CYC = 1.9, cyc0 = W.eua - 0.4;
        const flagC = LP.flag('fr', { w: 2, h: 1.35, pole: 6 }); flagC.position.set(16, 1.6, 9); gc.add(flagC);
        const guards = [0, 1, 2].map((i) => { const s = A.soldier({ kind: 'fr', seed: 365 + i }); s.group.position.set(13 + i * 1.2, 1.5, 4 + i * 0.6); A.face(s.group, -1, -0.4); s.pose(0, 0, 0); gc.add(s.group); return s; });

        // ================================================================ D) dominós
        const gd = G.domino;
        gd.add(LP.ground(400, 400, [PAL.grass, PAL.meadow, '#9db45f'], { seed: 14, nx: 40, nz: 40 }));
        const hd = B(371); hills(hd, [[-90, -70, 30, 0.5], [60, -90, 36, 0.5], [110, 30, 28, 0.6], [-120, 40, 26, 0.6]], [PAL.forest, PAL.meadow]); gd.add(hd.mesh());
        const ND = 16, dPath = (i) => { const u = i / (ND - 1); return [-32 + 64 * u, 0, 8 * Math.sin(u * Math.PI * 1.3)]; };
        const tileGeo = (() => { const b = B(372); b.box(0.7, 3.4, 1.7, [0, 1.7, 0], PAL.cream, { amt: 0.25, shade: 0.06 }).box(0.72, 0.08, 1.5, [0, 1.7, 0], PAL.ink, { amt: 0 });
          for (const s of [-1, 1]) for (const [y, z] of [[0.6, -0.45], [1.1, 0], [0.6, 0.45], [2.3, -0.45], [2.8, 0.45], [2.55, 0]]) b.box(0.08, 0.22, 0.22, [s * 0.36, y, z], PAL.ink, { amt: 0 });
          return b.geo(); })();
        const tiles = Array.from({ length: ND }, (_, i) => {
          const p = dPath(i), q = dPath(Math.min(ND - 1, i + 1)), r0 = dPath(Math.max(0, i - 1)), g = new THREE.Group(), piv = new THREE.Group(), m = new THREE.Mesh(tileGeo, LP.MAT);
          m.castShadow = true; m.receiveShadow = true; m.position.x = -0.35; piv.position.x = 0.35; piv.add(m); g.add(piv);
          g.position.set(...p); A.face(g, q[0] - r0[0], q[2] - r0[2]); gd.add(g);
          return { g, piv, t0: W.cai + i * 0.13, last: i === ND - 1 };
        });
        const LEAN = Math.asin((4.0 - 0.7) / 3.4 > 1 ? 1 : (4.0 - 0.7) / 3.4);

        // ================================================================ E) Dien Bien Phu, 1954
        const ge = G.dbp;
        ge.add(LP.ground(500, 500, [PAL.meadow, '#8a9a5a', PAL.khaki], { seed: 16, nx: 40, nz: 40 }));
        const he = B(381), rE = K.rng(381);
        for (let i = 0; i < 16; i++) { const a = i / 16 * 6.28, R = 75 + rE() * 25; he.ico(20 + rE() * 12, 1, [Math.cos(a) * R, -4, Math.sin(a) * R], [PAL.forest, '#4f7f52', PAL.oliveDark], { jit: 2, scale: [1.3, 0.75 + rE() * 0.3, 1.1] }); }
        he.box(70, 0.12, 6, [0, 0.06, 10], PAL.road, { amt: 0.3 });
        for (let i = 0; i < 9; i++) { const a = i / 9 * 6.28, x = Math.cos(a) * 16, z = Math.sin(a) * 12 - 8; he.cyl(2.6, 3.0, 1.1, 8, [x, 0.55, z], PAL.khaki, { amt: 0.5 }).cyl(1.8, 1.8, 0.4, 8, [x, 1.0, z], PAL.khakiDark); }
        for (let i = 0; i < 14; i++) { const a = i / 14 * 6.28; he.box(7, 0.3, 1.2, [Math.cos(a) * 26, 0.12, Math.sin(a) * 20 - 6], '#5d5747', { amt: 0.3, rot: [0, -a + Math.PI / 2, 0] }); }
        ge.add(he.mesh());
        const frE = LP.flag('fr', { w: 2.4, h: 1.6, pole: 7 }), vmE = LP.flag('vm', { w: 2.4, h: 1.6, pole: 7 }); frE.position.set(0, 0, -6); vmE.position.set(0, 0, -6); ge.add(frE, vmE);
        const shellsE = [[-12, 4], [8, -14], [20, 2], [-4, -20], [14, 12], [-20, -10]].map(([x, z], i) => { const b = A.blast({ r: 3.2, seed: 390 + i, debris: 10 }); b.group.position.set(x, 1, z); ge.add(b.group); return { b, t0: 40.4 + i * 0.95 }; });
        const smokeE = [[-12, 4], [20, 2]].map(([x, z], i) => ({ p: [x, 1, z], s: A.pillar(ge, { seed: 397 + i, n: 30, life: 6, size: 1.0, grow: 3, rise: 2.4, wind: [1.2, 0, 0.4] }) }));

        // ================================================================ F) mapa de Genebra: o país dividido no paralelo 17
        const gf = G.map;
        const seaF = A.water(260, 200, { nx: 44, nz: 34, amp: 0.06, seed: 9 }); seaF.position.y = -0.4; gf.add(seaF);
        const VN = [[102.1, 22.4], [103.0, 22.8], [104.0, 22.8], [105.3, 23.3], [106.7, 22.8], [107.4, 21.6], [106.6, 20.8], [105.9, 19.7], [105.6, 18.9], [106.5, 17.9], [107.1, 17.0], [108.2, 16.1], [108.9, 15.2], [109.2, 13.7], [109.3, 12.3], [109.0, 11.4], [108.0, 10.7], [106.8, 10.4], [106.6, 9.6], [105.1, 8.6], [104.8, 9.3], [104.9, 10.4], [105.1, 10.9], [106.2, 11.0], [107.5, 12.3], [107.5, 13.5], [107.6, 14.6], [107.3, 15.3], [106.5, 16.3], [105.6, 17.4], [104.6, 18.4], [103.9, 19.3], [104.2, 20.0], [103.1, 20.8], [102.2, 21.5]];
        const LAT = 17.0, mx = (lon) => (lon - 106) * 4, mz = (lat) => -(lat - 16) * 4;
        const clip = (pts, north) => { const out = [], inside = (p) => (north ? p[1] >= LAT : p[1] <= LAT);
          for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length];
            if (inside(a)) out.push(a);
            if (inside(a) !== inside(b)) { const u = (LAT - a[1]) / (b[1] - a[1]); out.push([a[0] + u * (b[0] - a[0]), LAT]); } }
          return out; };
        const half = (north) => { const sh = new THREE.Shape(); clip(VN, north).forEach((p, j) => (j ? sh.lineTo(mx(p[0]), -mz(p[1])) : sh.moveTo(mx(p[0]), -mz(p[1]))));
          const geo = new THREE.ExtrudeGeometry(sh, { depth: 1.2, bevelEnabled: false, curveSegments: 1 }); geo.rotateX(-Math.PI / 2);
          const g = new THREE.Group(); g.add(B(400 + (north ? 1 : 2)).raw(geo, [0, 0, 0], north ? [PAL.meadow, PAL.grass, PAL.forest] : [PAL.grass, '#9db45f', PAL.meadow], { amt: 0.9, shade: 0.12 }).mesh()); gf.add(g); return g; };
        const north = half(true), south = half(false);
        const lineXs = clip(VN, true).filter((p) => Math.abs(p[1] - LAT) < 1e-6).map((p) => mx(p[0])), lx0 = Math.min(...lineXs) - 1.5, lx1 = Math.max(...lineXs) + 1.5;
        const lineF = B(403).box(1, 0.35, 0.7, [-0.5, 0, 0], PAL.vmRed, { amt: 0.1 }).mesh(); lineF.position.set(lx1, 1.35, mz(LAT)); gf.add(lineF);
        const ballotF = B(404).box(2.2, 2.0, 2.2, [0, 1, 0], PAL.paper, { amt: 0.2 }).box(1.0, 0.1, 0.2, [0, 2.02, 0], PAL.ink).box(0.9, 1.3, 0.05, [0.2, 2.6, 0], PAL.white, { rot: [0, 0, -0.15] }).mesh(); gf.add(ballotF);
        ballotF.position.set(mx(106.4), 1.2, mz(LAT));

        // ----------------------------------------------------------- câmeras (uma por lugar; K.path = movimento contínuo)
        const P = (keys) => K.path(keys);
        const camA = P([[0, [-24, 5, 26, 18, 1, -4]], [3.5, [26, 9, 30, 66, 1, -6]], [6.5, [76, 8, 28, 104, 1, 0]], [9.3, [100, 6, 20, 124, 1.5, 2]]]);
        const camB = P([[8.6, [-64, 52, 74, 0, 4, 0]], [W.ataca, [-28, 15, 40, 0, 6, 0]], [14.5, [-32, 24, 48, 0, 6, 0]], [17.9, [-56, 62, 84, 0, 4, 0]]]);
        const camC = P([[17.3, [-42, 28, 50, -2, 4, -4]], [22, [-24, 12, 34, 0, 5, -2]], [26.5, [-6, 9, 28, 6, 3, 4]], [30.1, [16, 26, 44, 6, 2, 2]]]);
        const tp = (i, dy = 0) => { const p = dPath(i); return [p[0], dy, p[2]]; }, off = (p, a) => [p[0] - 9, 6.5, p[2] + 16, p[0] + 3, 1.6, p[2]];
        const camD = P([[29.5, [-70, 48, 64, -26, 2, 6]], [33.0, [-48, 9, 28, -30, 1.8, 4]], [W.cai, off(tp(0))], [W.cai + 1.0, off(tp(7))], [W.cai + 2.0, off(tp(15))], [37.9, [36, 30, 46, 24, 2, -4]]]);
        const camE = (t) => { const u = K.seg(t, 37.0, 49.8), a = 0.9 + u * 1.1, R = K.lerp(88, 50, E.inOut(K.clamp(u * 1.4))), y = K.lerp(42, 20, E.inOut(K.clamp(u * 1.4))) + 40 * K.smooth(0.85, 1, u); return [Math.cos(a) * R, y, Math.sin(a) * R, 0, 3, -4]; };
        const camF = P([[48.6, [0, 170, 70, 0, 0, 0]], [52, [-6, 92, 60, 0, 0, -2]], [W.traca, [-10, 64, 50, 0, 0, -4]], [58.5, [-16, 62, 52, 0, 0, -2]], [DUR, [-20, 78, 62, 0, 0, 0]]]);
        const camFor = { beach: camA, hanoi: camB, port: camC, domino: camD, dbp: camE, map: camF };
        const modeFor = { beach: 'day', hanoi: 'night', port: 'day', domino: 'day', dbp: 'grey', map: 'day' };
        const fogFor = { beach: [80, 420], hanoi: [40, 260], port: [80, 380], domino: [80, 400], dbp: [70, 330], map: [140, 500] };

        return {
          overlay(ctx, t, w, h) {
            C.dateOverlay(ctx, t, w, h, { top: 'MARÇO', big: '1946', t0: W.y1946 - 0.6, tBig: W.y1946 - 0.1, t1: 5.3 });
            C.statOverlay(ctx, t, w, h, { top: 'cerca de', big: '15 MIL', label: 'soldados franceses', t0: W.n15 - 0.1, t1: 8.6, size: 120 });
            C.dateOverlay(ctx, t, w, h, { top: '19 DE DEZEMBRO', big: '1946', t0: W.d19 - 0.1, tBig: W.d19 + 0.6, t1: 13.0 });
            C.statOverlay(ctx, t, w, h, { top: '1954', big: '78%', label: 'do custo da guerra francesa', t0: W.n78 - 0.1, t1: 29.5, size: 140, bar: { frac: 0.78, t0: W.n78 } });
            C.dateOverlay(ctx, t, w, h, { top: '20 DE JULHO', big: '1954', t0: W.d20 - 0.1, tBig: W.y1954c - 0.1, t1: W.traca - 0.3 });
            if (setAt(t) === 'map') {
              C.pinLabel(ctx, t, w, h, camera, [OX.map + mx(105.2), 2, mz(20.5) - 1.5 * K.seg(t, W.divide, W.divide + 1.2, E.inOut)], 'NORTE', W.divide, { align: 'left' });
              C.pinLabel(ctx, t, w, h, camera, [OX.map + mx(107.2), 2, mz(13.5) + 1.5 * K.seg(t, W.divide, W.divide + 1.2, E.inOut)], 'SUL', W.divide + 0.3, { align: 'left' });
              C.pinLabel(ctx, t, w, h, camera, [OX.map + mx(106.4), 4.6, mz(LAT)], 'ELEIÇÕES GERAIS', W.eleicoes, { align: 'right' });
            }
            labels(ctx, t, w, h);
            PASS.draw(ctx, t, w, h);
          },
          update(t) {
            const set = setAt(t);
            for (const s of SETS) G[s].visible = s === set;
            rig.set(modeFor[set]);
            const ox = OX[set], cp = camFor[set](t);
            K.look(camera, [ox + cp[0], cp[1], cp[2]], [ox + cp[3], cp[4], cp[5]], 38);
            K.focus(camera, [ox + cp[3], cp[4], cp[5]], 0.015);
            rig.move([ox + cp[3], 0, cp[5]]); rig.follow(camera.position);
            scene.fog.near = fogFor[set][0]; scene.fog.far = fogFor[set][1];

            if (set === 'beach') {
              seaA.userData.update(t);
              shipsA.forEach((s, i) => { s.group.position.x = -10 + i * 26 + t * 0.8; s.group.position.y = Math.sin(t * 1.1 + s.ph) * 0.12; s.group.rotation.x = 0.02 * Math.sin(t * 0.9 + s.ph); });
              flagShip.userData.update(t, 1, 1);
              barges.forEach((b, i) => { const x = bargeX(b, t); b.position.set(x, Math.sin(t * 2 + i) * 0.1 * (x < 100 ? 1 : 0.2), b.userData.z); b.rotation.x = 0.04 * Math.sin(t * 1.7 + i) * (x < 100 ? 1 : 0); });
              cols.forEach((c, i) => { const t0 = W.desemb - 0.6 + i * 0.5, d = Math.max(0, t - t0) * 1.4; c.group.position.set(104 + d, 0.35, -3 + i * 8); c.group.visible = t > t0 - 0.2; c.update(d, t > t0 ? 1 : 0); });
              flagA.userData.update(t, K.seg(t, W.desemb, W.desemb + 1.4, E.inOut), 1);
            } else if (set === 'hanoi') {
              const ua = t - W.ataca;
              LP.setGlow(plantGlow, ua < 0 ? 1 + 0.05 * Math.sin(t * 9) : Math.max(0.04, 1 - K.seg(ua, 0.05, 0.6) * 0.96 + (ua < 0.9 ? 0.4 * Math.sin(ua * 40) * (1 - ua) : 0)));
              blastB.update(ua / 1.3);
              fireB.update(t, K.seg(ua, 0.3, 1.6, E.out));
              smokeB.update(t, () => [0, 9, 0, ua > 0.4 ? 1 : 0]);
              lampB.intensity = ua > 0 ? 60 * K.seg(ua, 0, 0.3) * (0.8 + 0.2 * Math.sin(t * 13)) : 0;
            } else if (set === 'port') {
              seaC.userData.update(t);
              shipC.group.position.y = Math.sin(t * 1.0) * 0.1; shipC.group.rotation.x = 0.015 * Math.sin(t * 0.8);
              flagUS.userData.update(t, 1, 1); flagC.userData.update(t, 1, 0.8);
              const k = Math.max(0, (t - cyc0) / CYC), n = Math.floor(k), u = k - n;
              const yaw = K.lerp(Math.PI / 2, -0.25, E.inOut(K.seg(u, 0.15, 0.7))), drop = 6.5 - 3.5 * Math.sin(Math.PI * K.seg(u, 0.05, 0.85));
              crane.update(t < cyc0 ? Math.PI / 2 : yaw, t < cyc0 ? 5 : drop);
              crane.hook.updateMatrixWorld(); const hp = crane.hook.getWorldPosition(new THREE.Vector3()); gc.worldToLocal(hp);
              hookCrate.visible = t > cyc0 && u > 0.08 && u < 0.85 && n < NCR; hookCrate.position.set(hp.x, hp.y - 0.75, hp.z);
              stack.forEach((m, i) => { const a = t - (cyc0 + (i + 0.85) * CYC); m.visible = i < 2 || a > 0; m.scale.setScalar(i < 2 ? 1 : Math.max(0.001, K.spring(a, 3, 0.5))); });
              guards.forEach((s, i) => s.pose(0, 0, 0));
            } else if (set === 'domino') {
              tiles.forEach((d) => { const u = K.seg(t, d.t0, d.t0 + 0.32, E.in); d.piv.rotation.z = -(d.last ? Math.PI / 2 - 0.05 : LEAN) * u; });
            } else if (set === 'dbp') {
              const down = K.seg(t, W.perde, W.perde + 1.0, E.inOut), up = K.seg(t, W.perde + 1.0, W.perde + 2.2, E.inOut);
              frE.visible = down < 0.98; vmE.visible = up > 0.02;
              frE.userData.update(t, 1 - down, 0.9); vmE.userData.update(t, up, 0.9);
              shellsE.forEach((s) => s.b.update((t - s.t0) / 1.1));
              smokeE.forEach((s, i) => s.s.update(t, () => [s.p[0], s.p[1], s.p[2], t > 40.6 + i ? 1 : 0]));
            } else {
              seaF.userData.update(t);
              const g = K.seg(t, W.traca, W.traca + 1.6, E.inOut), sp = K.seg(t, W.divide, W.divide + 1.2, E.inOut);
              lineF.visible = g > 0.001; lineF.scale.x = Math.max(0.001, (lx1 - lx0) * g);
              north.position.z = -1.5 * sp; south.position.z = 1.5 * sp; lineF.position.z = mz(LAT);
              const bu = t - W.eleicoes; ballotF.visible = bu > 0; ballotF.scale.setScalar(Math.max(0.001, K.spring(bu, 2.4, 0.45)) * 1.4);
              ballotF.position.y = 1.2 + 0.25 * Math.sin(t * 2);
            }
          },
        };
      },

      // ================================================================ som (cada evento com motivo, R16)
      sound(k) {
        const { ev, rng } = C.sfx(k, 43);
        const amb = (t0, t1, o, reason) => { k.noise(t0, Object.assign({ dur: t1 - t0, a: 0.5, hold: Math.max(0.1, t1 - t0 - 1.0), bus: 'amb' }, o)); ev(t0, 'ambient', reason, reason); };
        // A) desembarque
        amb(0, 9.2, { color: 'brown', filter: 'lowpass', f: 420, gain: 0.05 }, 'scene:B01@0');
        k.tone(0.4, { f: [[0, 62], [6.0, 70]], type: 'sawtooth', dur: 6.2, gain: 0.022, a: 0.6, hold: 4.8, filter: 'lowpass', f2: 300, pan: -0.2, bus: 'amb' }); ev(0.4, 'motor', 'scene:B01@0.4', 'motor das barcaças a caminho da praia');
        k.play('pop', W.y1946 - 0.05, { gain: 0.22, f: 520 }); ev(W.y1946 - 0.05, 'label', 'word:1946', 'a data aparece');
        k.play('tock', W.n15 - 0.05, { gain: 0.3, f: 700 }); ev(W.n15 - 0.05, 'label', 'word:15', 'o número aparece');
        C.steps(k, rng, W.desemb - 0.5, 9.0, { gain: 0.05, dt: 0.42, f: 170 }); ev(W.desemb - 0.5, 'steps', 'scene:B01@' + (W.desemb - 0.5).toFixed(2), 'colunas sobem a praia');
        // B) usina
        amb(9.0, 17.6, { color: 'brown', filter: 'lowpass', f: 240, gain: 0.04 }, 'scene:B01@9');
        k.tone(9.2, { f: 100, dur: W.ataca - 9.2, gain: 0.02, a: 0.4, hold: W.ataca - 9.8, bus: 'amb' }); ev(9.2, 'hum', 'scene:B01@9.2', 'zumbido da usina ligada');
        k.play('pop', W.d19 - 0.05, { gain: 0.2, f: 520 }); ev(W.d19 - 0.05, 'label', 'word:19', 'a data aparece');
        k.play('impact', W.ataca, { gain: 0.5 }); ev(W.ataca, 'impact', 'word:ataca', 'explosão na usina');
        k.noise(W.ataca + 0.4, { dur: 17.4 - W.ataca, color: 'pink', filter: 'bandpass', f: 1400, q: 0.5, gain: 0.03, a: 0.5, hold: 17.4 - W.ataca - 1.4, bus: 'amb' }); ev(W.ataca + 0.4, 'ambient', 'scene:B01@11.9', 'fogo crepitando no galpão');
        // C) porto
        k.play('riser', 16.9, { gain: 0.15, dur: 0.6 }); ev(16.9, 'riser', 'scene:B01@16.9', 'a luz do dia entra');
        amb(17.6, 30.0, { color: 'brown', filter: 'lowpass', f: 380, gain: 0.04 }, 'scene:B01@17.6');
        k.tone(W.eua - 0.4, { f: [[0, 80], [11, 92]], type: 'sawtooth', dur: 11.6, gain: 0.018, a: 0.5, hold: 10.4, filter: 'lowpass', f2: 340, pan: 0.2, bus: 'amb' }); ev(W.eua - 0.4, 'motor', 'scene:B01@' + (W.eua - 0.4).toFixed(2), 'guindaste descarregando caixotes');
        for (let i = 2; i < NCR_SOUND; i++) { const tt = W.eua - 0.4 + (i + 0.85) * 1.9; if (tt < 29.5) k.play('slap', tt, { gain: 0.1, pan: 0.2 }); }
        k.play('tick', W.n78 - 0.05, { gain: 0.35 }); ev(W.n78 - 0.05, 'label', 'word:78', 'a barra enche até 78%');
        // D) dominós
        k.play('whoosh', 29.4, { gain: 0.26, dur: 0.9 }); ev(29.4, 'whoosh', 'scene:B01@29.4', 'passagem pelas nuvens');
        amb(30.0, 37.8, { color: 'pink', filter: 'lowpass', f: 800, gain: 0.02 }, 'scene:B01@30');
        k.play('pop', W.domino - 0.05, { gain: 0.2, f: 600 }); ev(W.domino - 0.05, 'label', 'word:dominó', 'rótulo do princípio do dominó');
        for (let i = 0; i < 16; i++) k.play('tock', W.cai + i * 0.13 + 0.3, { gain: 0.12 + 0.01 * i, f: 520 + (i % 3) * 40, pan: -0.5 + i / 16 });
        ev(W.cai + 0.3, 'tock', 'word:cai', 'os dominós caem em cadeia');
        // E) Dien Bien Phu
        amb(37.3, W.perde, { color: 'pink', filter: 'lowpass', f: 600, gain: 0.035 }, 'scene:B01@37.3');
        k.play('pop', W.d13 - 0.05, { gain: 0.2, f: 520 }); ev(W.d13 - 0.05, 'label', 'word:13', 'rótulo de Dien Bien Phu');
        for (let i = 0; i < 6; i++) k.play('thud', 40.4 + i * 0.95, { gain: 0.16, f: 70, pan: -0.4 + i * 0.15 });
        ev(40.4, 'artillery', 'scene:B01@40.4', 'artilharia cai sobre a base');
        k.play('swish', W.perde + 0.2, { gain: 0.25, dur: 0.6 }); ev(W.perde + 0.2, 'flag', 'word:perde', 'a bandeira francesa desce');
        // silêncio curto em "perde"; volta o vento só para a passagem
        k.noise(W.perde + 2.0, { dur: 49.6 - W.perde - 2.0, color: 'pink', filter: 'lowpass', f: 700, gain: 0.02, a: 0.6, hold: 0.4, bus: 'amb' });
        // F) mapa
        k.play('whoosh', 48.9, { gain: 0.24, dur: 0.9 }); ev(48.9, 'whoosh', 'scene:B01@48.9', 'passagem pelas nuvens');
        amb(49.4, DUR, { color: 'brown', filter: 'lowpass', f: 360, gain: 0.035 }, 'scene:B01@49.4');
        k.play('pop', W.y1954c - 0.05, { gain: 0.2, f: 520 }); ev(W.y1954c - 0.05, 'label', 'word:1954#3', 'a data aparece');
        k.play('stroke', W.traca, { material: 'marker', dur: 1.5, gain: 0.5 }); ev(W.traca, 'stroke', 'word:traça', 'a linha é traçada no mapa');
        k.play('slap', W.divide + 0.1, { gain: 0.12 }); ev(W.divide + 0.1, 'slide', 'word:divide', 'norte e sul se afastam');
        k.play('pop', W.eleicoes, { gain: 0.18, f: 640 }); ev(W.eleicoes, 'label', 'word:eleições', 'urna aparece na linha');
      },
    };
  };
  const NCR_SOUND = 12;
})();
