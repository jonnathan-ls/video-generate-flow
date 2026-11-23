// scenes/B02.js: bloco 2 do vídeo (parágrafos 8–11, 69,1 s). Direção: lab/vietna-lowpoly/direcao_B02.md
// Sete lugares no eixo x: A urna em Saigon (0)  B fronteira no rio (1000)  C campo de treino (2000)  D Hue (3000)
//   E cruzamento de Saigon (4000)  F telegrama (5000)  G golpe à noite (6000)
(function () {
  const LP = window.LP, { THREE, K } = window, A = window.LPA, C = window.LPC, PAL = LP.PAL, B = LP.B;
  window.LPScene = function (props) {
    const WORDS = props.words, DUR = props.durationSec, T = C.timer(WORDS, 'B02'), E = K.ease;
    const W = {
      nunca: T('nunca'), y1955: T('1955,'), diem: T('Diem,'), recusa: T('recusa'), fronteira: T('fronteira'), americanos: T('americanos'),
      eles: T('Eles'), y1963: T('1963,'), n685: T('685'), n16: T('16'), crise: T('crise.'), atira: T('atira'), nove: T('nove'),
      junho: T('junho,'), monge: T('monge'), imola: T('imola'), agosto: T('agosto,'), manda: T('manda'), irmao: T('irmão,'), derrubado: T('derrubado.'),
      novembro: T('novembro'), golpe: T('golpe'), seguinte: T('seguinte,'), morto: T('morto.'),
    };
    const X = [{ t: 11.0, kind: 'cloud', half: 0.6 }, { t: 18.3, kind: 'flash', half: 0.5 }, { t: 33.0, kind: 'cloud', half: 0.6 }, { t: 43.0, kind: 'dark', half: 0.5 }, { t: 50.8, kind: 'cloud', half: 0.6 }, { t: 59.6, kind: 'dark', half: 0.5 }];
    const SETS = ['urna', 'rio', 'campo', 'hue', 'monge', 'tele', 'golpe'];
    const OX = { urna: 0, rio: 1000, campo: 2000, hue: 3000, monge: 4000, tele: 5000, golpe: 6000 };
    const PASS = C.passes(X), setAt = (t) => SETS[PASS.at(t)];
    const labels = LP.makeOverlay([], [
      { text: 'NGO DINH DIEM', sub: 'primeiro-ministro do Sul', t0: W.diem - 0.5, t1: 10.7 },
      { text: 'PARALELO 17', sub: 'a linha vira fronteira', t0: 11.4, t1: 18.0 },
      { text: 'HUE', sub: 'maio de 1963', t0: 36.3, t1: 39.0 },
      { text: 'SAIGON', sub: '11 de junho de 1963', t0: 43.3, t1: 50.5 },
      { text: 'GOLPE MILITAR', sub: 'Saigon', t0: W.golpe - 0.1, t1: 68.6 },
    ]);

    return {
      id: 'vietna-lowpoly-B02', name: 'Low-Poly: bloco 2', duration: DUR,
      fonts: ['400 100px "Anton"', '800 40px "Inter"'], render: Object.assign({}, LP.RENDER, { far: 900 }),
      build(S) {
        const { scene, camera } = S;
        const rig = LP.rig(S, { center: [0, 0, 0], size: 120 });
        const G = {}; for (const s of SETS) { G[s] = new THREE.Group(); G[s].position.x = OX[s]; scene.add(G[s]); }
        // palácio genérico com janelas que acendem (usado em A e G)
        const palace = (g, seed, glow) => {
          const b = B(seed); b.box(30, 0.3, 26, [0, 0.15, 0], PAL.stone, { amt: 0.3 }).box(18, 4.5, 7, [0, 2.4, -6], PAL.white, { amt: 0.25 }).box(19, 0.5, 8, [0, 4.9, -6], PAL.creamDark, { amt: 0.3 });
          for (let i = 0; i < 8; i++) b.box(0.5, 3.8, 0.5, [-7.5 + i * 2.14, 2.1, -2.3], PAL.cream, { amt: 0.2 });
          g.add(b.mesh());
          if (glow) { const w = B(seed + 1); for (let i = 0; i < 7; i++) for (const y of [1.5, 3.4]) w.box(1.2, 1.1, 0.1, [-6.4 + i * 2.14, y, -2.45], '#ffffff'); const m = new THREE.Mesh(w.geo(), glow); g.add(m); }
          const f = LP.flag('svn', { w: 2.2, h: 1.45, pole: 6.5 }); f.position.set(0, 0.3, 4); g.add(f); return f;
        };

        // ================================================================ A) urna acorrentada na praça (1955)
        const ga = G.urna;
        ga.add(LP.ground(600, 600, [PAL.grass, PAL.meadow, '#9db45f'], { seed: 21, nx: 40, nz: 40 }));
        ga.add(C.city({ nx: 8, nz: 8, seed: 501, skip: (x, z) => Math.abs(x) < 20 && Math.abs(z) < 36, tall: 0.06 }).group);
        const flagA = palace(ga, 502);
        const urn = B(503); urn.box(2.4, 1.2, 2.4, [0, 0.6, 0], PAL.trunk, { amt: 0.4 }).box(2.6, 2.6, 2.6, [0, 2.5, 0], PAL.paper, { amt: 0.2 }).box(1.2, 0.1, 0.2, [0, 3.82, 0], PAL.ink);
        const urnG = new THREE.Group(); urnG.add(urn.mesh()); urnG.position.set(2, 0, 16); ga.add(urnG);
        const chain = new THREE.Group(); urnG.add(chain);
        const cb = B(504); cb.box(2.75, 0.18, 0.18, [0, 2.2, 1.35], PAL.iron, { amt: 0.2 }).box(2.75, 0.18, 0.18, [0, 3.0, 1.35], PAL.iron).box(0.18, 0.18, 2.75, [1.35, 2.6, 0], PAL.iron).box(0.18, 0.18, 2.75, [-1.35, 2.6, 0], PAL.iron).box(0.6, 0.7, 0.3, [0, 2.4, 1.5], PAL.gold, { amt: 0.2 });
        chain.add(cb.mesh());
        const queue = Array.from({ length: 12 }, (_, i) => { const s = A.soldier({ kind: ['civil', 'civil2', 'civil3'][i % 3], seed: 510 + i, rifle: false, scale: 0.95 + K.hash(i, 5) * 0.1 }); s.base = [2 - 2.5 - i * 1.3, 0, 16 + (i % 2) * 0.5]; s.lag = K.hash(i, 9) * 0.5; ga.add(s.group); return s; });

        // ================================================================ B) rio na linha (fronteira de fato)
        const gb = G.rio;
        gb.add(LP.ground(500, 500, [PAL.meadow, PAL.grass, PAL.forest], { seed: 23, nx: 40, nz: 40 }));
        const river = A.water(500, 22, { nx: 80, nz: 6, amp: 0.12, seed: 24 }); river.position.y = 0.05; gb.add(river);
        const rb = B(521); rb.box(500, 0.4, 4, [0, 0.1, -12.5], PAL.sand, { amt: 0.4 }).box(500, 0.4, 4, [0, 0.1, 12.5], PAL.sand, { amt: 0.4 });
        rb.box(4.5, 0.4, 30, [0, 1.6, 0], PAL.trunk, { amt: 0.4 }); for (let i = 0; i < 6; i++) rb.box(0.5, 2.0, 0.5, [-2, 0.8, -10 + i * 4], PAL.trunk).box(0.5, 2.0, 0.5, [2, 0.8, -10 + i * 4], PAL.trunk);
        rb.box(0.4, 1.4, 0.4, [-3, 1.0, 16], PAL.white).box(0.4, 1.4, 0.4, [3, 1.0, 16], PAL.white);
        hillsB(rb); gb.add(rb.mesh());
        function hillsB(b) { for (const [x, z, r] of [[-90, -80, 30], [40, -110, 36], [120, -70, 28], [-140, 90, 30], [80, 100, 34]]) b.ico(r, 1, [x, -r * 0.25, z], [PAL.forest, '#4f7f52', PAL.meadow], { jit: r * 0.08, scale: [1.3, 0.6, 1] }); }
        const gate = B(522).box(6.2, 0.3, 0.3, [3.1, 0, 0], PAL.white, { amt: 0.1 }).box(1.2, 0.32, 0.32, [1.5, 0, 0], PAL.vmRed).box(1.2, 0.32, 0.32, [4.0, 0, 0], PAL.vmRed).mesh(); gate.position.set(-3, 1.6, 16); gb.add(gate);
        const NP = 30, posts = Array.from({ length: NP }, (_, i) => { const m = B(530 + i).box(0.35, 2.2, 0.35, [0, 1.1, 0], PAL.trunk, { amt: 0.4 }).box(4.4, 0.12, 0.12, [2.2, 1.6, 0], PAL.iron).box(4.4, 0.12, 0.12, [2.2, 0.9, 0], PAL.iron).mesh(); const side = i % 2 ? 1 : -1, k = Math.floor(i / 2); m.position.set(side * (6 + k * 4.4) - (side < 0 ? 4.4 : 0), 0.3, 18); m.userData.t0 = W.fronteira + k * 0.12; gb.add(m); return m; });
        const vmB = LP.flag('vm', { w: 2, h: 1.35, pole: 6 }); vmB.position.set(8, 0.3, -17); gb.add(vmB);
        const svnB = LP.flag('svn', { w: 2, h: 1.35, pole: 6 }); svnB.position.set(8, 0.3, 21); gb.add(svnB);
        const usB = LP.flag('us', { w: 2, h: 1.35, pole: 6 }); usB.position.set(11.5, 0.3, 21); gb.add(usB);
        const guardsB = [0, 1].map((i) => { const s = A.soldier({ kind: 'us', seed: 540 + i }); s.group.position.set(-5 + i * 1.4, 0.3, 19); A.face(s.group, 0, -1); s.pose(0, 0, 0); gb.add(s.group); return s; });

        // ================================================================ C) campo de treino (1961 → 1963)
        const gc = G.campo;
        gc.add(LP.ground(700, 700, [PAL.khaki, PAL.sand, PAL.meadow], { seed: 25, nx: 50, nz: 50 }));
        const tentGeo = B(551).cone(3.2, 2.6, 4, [0, 1.3, 0], PAL.olive, { amt: 0.3, rot: [0, Math.PI / 4, 0], scale: [1, 1, 0.7] }).geo();
        const rC = K.rng(552), tents = [];
        for (let i = 0; i < 90; i++) { const ring = i < 8 ? 0 : 1 + Math.floor((i - 8) / 20), a = ring === 0 ? Math.PI * (1.1 + rC() * 0.8) : rC() * 6.28, R = ring === 0 ? 12 + rC() * 6 : 20 + ring * 18 + rC() * 14;
          const m = new THREE.Mesh(tentGeo, LP.MAT); m.castShadow = m.receiveShadow = true; m.position.set(Math.cos(a) * R, 0, Math.sin(a) * R); m.rotation.y = rC() * 0.4;
          m.userData.t0 = ring === 0 ? -1 : W.y1963 + (ring - 1) * 0.6 + rC() * 0.5; gc.add(m); tents.push(m); }
        const forms = [0, 1, 2, 3, 4, 5].map((i) => { const c = A.crowd({ n: i === 0 ? 24 : 30, w: 10, d: 6, seed: 560 + i * 7, kinds: ['us'] }); const a = i === 0 ? 0 : (i - 1) / 5 * 6.28 + 0.4, R = i === 0 ? 0 : 34; c.group.position.set(Math.cos(a) * R, 0, Math.sin(a) * R + (i ? 0 : 2)); c.people.forEach((p) => { p.group.rotation.y = 0; A.face(p.group, 0, 1); }); c.t0 = i === 0 ? -1 : W.n16 - 2.6 + i * 0.35; gc.add(c.group); return c; });
        const flagC = LP.flag('us', { w: 2, h: 1.35, pole: 7 }); flagC.position.set(-4, 0, -5); gc.add(flagC);
        const flagC2 = LP.flag('svn', { w: 2, h: 1.35, pole: 7 }); flagC2.position.set(4, 0, -5); gc.add(flagC2);
        const helisC = [0, 1].map((i) => { const h = A.heli({ seed: 570 + i }); h.group.scale.setScalar(1.4); gc.add(h.group); return h; });
        const heliPos = (i, t) => { const t0 = 22 + i * 3.5, u = K.seg(t, t0, t0 + 6, E.out), x0 = -120 + i * 30, x1 = -24 + i * 48, z1 = 22 - i * 40; return [K.lerp(x0, x1, u), K.lerp(30, 0.3, K.seg(t, t0 + 2, t0 + 6.5, E.inOut)), K.lerp(-60, z1, u)]; };

        // ================================================================ D) Hue, maio de 1963
        const gd = G.hue;
        gd.add(LP.ground(500, 500, [PAL.road, PAL.stone, PAL.meadow], { seed: 27, nx: 40, nz: 40 }));
        const hb = B(581); hb.box(22, 7, 10, [0, 3.5, -16], PAL.creamDark, { amt: 0.4 }).box(23, 0.6, 11, [0, 7.3, -16], PAL.brickDark).cyl(0.25, 0.4, 16, 5, [7, 15, -16], PAL.iron, { amt: 0.2 }).box(0.1, 6, 0.1, [7, 18, -15.5], PAL.iron);
        for (let i = 0; i < 6; i++) hb.box(1.6, 1.8, 0.1, [-8 + i * 3.2, 4.5, -10.95], PAL.ink, { amt: 0.1 });
        gd.add(hb.mesh());
        for (let i = 0; i < 10; i++) { const side = i % 2 ? 1 : -1, hh = A.house({ w: 7, d: 6, h: 6, seed: 590 + i, wall: [PAL.cream, PAL.sand, PAL.creamDark][i % 3], floors: 2 }); hh.group.position.set(side * 24, 0, -24 + Math.floor(i / 2) * 12); A.face(hh.group, -side, 0); gd.add(hh.group); }
        const crowdD = A.crowd({ n: 60, w: 26, d: 12, seed: 600, kinds: ['civil', 'civil2', 'civil3', 'monk'] }); crowdD.group.position.set(0, 0, 2); gd.add(crowdD.group);
        crowdD.people.forEach((p, i) => { p.base = p.group.position.clone(); p.dir = Math.atan2(p.base.x, p.base.z + 14) + (K.hash(i, 31) - 0.5) * 0.8; p.v = 2.4 + K.hash(i, 33) * 1.6; p.lag2 = K.hash(i, 35) * 0.5; A.face(p.group, 0, -1); });
        const police = Array.from({ length: 9 }, (_, i) => { const s = A.soldier({ kind: 'police', seed: 620 + i, rifle: true }); s.group.position.set(-8 + i * 2, 0, -9); A.face(s.group, 0, 1); s.pose(0, 0, 0); gd.add(s.group); return s; });
        const flashMat = LP.glowMat('#ffd27a', 4), flashes = police.map((s, i) => { const m = new THREE.Mesh(new THREE.IcosahedronGeometry(0.35, 0), flashMat); m.position.set(-8 + i * 2, 1.4, -7.8); gd.add(m); return m; });

        // ================================================================ E) cruzamento de Saigon, 11 de junho de 1963 (de longe)
        const ge = G.monge;
        ge.add(LP.ground(500, 500, [PAL.meadow, PAL.grass], { seed: 29, nx: 40, nz: 40 }));
        const rd = B(631); rd.box(300, 0.08, 12, [0, 0.04, 0], PAL.road, { amt: 0.2 }).box(12, 0.09, 300, [0, 0.045, 0], PAL.road, { amt: 0.2 });
        for (let i = -12; i <= 12; i++) if (Math.abs(i) > 1) rd.box(3, 0.1, 0.3, [i * 8, 0.06, 0], PAL.roadLine).box(0.3, 0.1, 3, [0, 0.06, i * 8], PAL.roadLine);
        ge.add(rd.mesh());
        ge.add(C.city({ nx: 8, nz: 8, block: 16, street: 6, seed: 632, skip: (x, z) => Math.abs(x) < 12 || Math.abs(z) < 12, tall: 0.05 }).group);
        const car = B(633).box(4.2, 1.0, 1.9, [0, 0.7, 0], '#8fb3c9', { amt: 0.2 }).box(2.4, 0.9, 1.7, [-0.2, 1.6, 0], '#8fb3c9').box(2.2, 0.7, 1.75, [-0.2, 1.6, 0], PAL.glass);
        for (const [x, z] of [[1.4, 0.9], [-1.4, 0.9], [1.4, -0.9], [-1.4, -0.9]]) car.cyl(0.42, 0.42, 0.3, 8, [x, 0.42, z], PAL.ink, { rot: [Math.PI / 2, 0, 0] });
        const carM = car.mesh(); carM.position.set(4, 0, -3); carM.rotation.y = 0.3; ge.add(carM);
        const monks = Array.from({ length: 34 }, (_, i) => { const s = A.soldier({ kind: 'monk', seed: 640 + i, rifle: false, scale: 0.95 }), a = i / 34 * 6.28, R = 7 + (i % 2) * 1.3; s.group.position.set(Math.cos(a) * R, 0, Math.sin(a) * R); A.face(s.group, -Math.cos(a), -Math.sin(a)); s.pose(0, 0, 0); ge.add(s.group); return s; });
        const smokeE = A.pillar(ge, { seed: 680, n: 34, life: 7, size: 0.7, grow: 2.4, rise: 2.6, wind: [0.6, 0, -0.3] });

        // ================================================================ F) telegrama (agosto de 1963)
        const gf = G.tele;
        gf.add(C.desk(691, { w: 60, d: 40 }));
        const tt = B(692); tt.box(14, 5, 12, [0, 2.5, -10], PAL.iron, { amt: 0.25 }).box(14.4, 0.6, 12.4, [0, 5.3, -10], PAL.ink).box(10, 0.4, 0.6, [0, 0.2, -3.9], PAL.ink);
        for (let r = 0; r < 4; r++) for (let c = 0; c < 10; c++) tt.cyl(0.32, 0.32, 0.3, 6, [-4.5 + c, 5.75, -14 + r * 1.1], PAL.cream);
        gf.add(tt.mesh());
        const teleTex = C.paperTex(640, 880, (c, w, h) => {
          c.fillStyle = '#f2ead2'; c.fillRect(0, 0, w, h); c.fillStyle = '#26303a'; c.font = '700 60px "Courier New", monospace'; c.fillText('TELEGRAMA', 40, 90); c.fillRect(40, 108, 560, 4);
          c.font = '400 30px "Courier New", monospace'; c.fillText('DE: WASHINGTON', 40, 170); c.fillText('PARA: EMBAIXADOR, SAIGON', 40, 214); c.fillText('AGOSTO DE 1963', 40, 258);
          c.fillStyle = 'rgba(38,48,58,0.35)'; for (let i = 0; i < 16; i++) c.fillRect(40, 320 + i * 34, 360 + ((i * 97) % 200), 12);
        });
        const sheetF = new THREE.Mesh(new THREE.PlaneGeometry(8.8, 12), new THREE.MeshStandardMaterial({ map: teleTex, roughness: 0.92 })); sheetF.rotation.x = -Math.PI / 2; sheetF.receiveShadow = true; gf.add(sheetF);
        const lampF = new THREE.PointLight('#ffcf8a', 70, 70, 1.4); lampF.position.set(-10, 14, 6); gf.add(lampF);
        const lampM = B(693).cyl(2.2, 3, 1.4, 8, [-14, 0.7, -2], PAL.ink).cyl(0.2, 0.2, 10, 6, [-14, 6, -2], PAL.iron).cone(3, 2.8, 8, [-12, 11.6, 2], '#3f4f45', { rot: [0.6, 0, -0.4] }).mesh(); gf.add(lampM);

        // ================================================================ G) golpe à noite (1º de novembro de 1963)
        const gg = G.golpe;
        gg.add(LP.ground(600, 600, [PAL.grass, PAL.meadow], { seed: 31, nx: 40, nz: 40 }));
        gg.add(C.city({ nx: 8, nz: 8, seed: 701, skip: (x, z) => (Math.abs(x) < 20 && Math.abs(z) < 26) || (Math.abs(x) < 6), tall: 0 }).group);
        const avenue = B(702).box(10, 0.08, 400, [0, 0.04, 0], PAL.road, { amt: 0.2 }).mesh(); gg.add(avenue);
        const winGlow = LP.glowMat(PAL.gold, 1.4), flagG = palace(gg, 703, winGlow);
        const tanks = [0, 1, 2].map((i) => { const tk = A.tank({ seed: 710 + i }); tk.group.scale.setScalar(1.6); A.face(tk.group, 0, -1); gg.add(tk.group); return tk; });
        const tankZ = (i, t) => 80 + i * 11 - Math.min(66, Math.max(0, t - 60.0 - i * 0.6) * 12);
        const blastG = A.blast({ r: 4, seed: 720, debris: 16 }); blastG.group.position.set(-5, 5, -6); gg.add(blastG.group);
        const smokeG = A.pillar(gg, { seed: 721, n: 28, life: 6, size: 1.0, grow: 2.6, rise: 2.2, wind: [1, 0, -0.4] });
        const lampG = new THREE.PointLight('#ff9a3c', 0, 60, 1.6); lampG.position.set(-5, 8, 0); gg.add(lampG);

        // ----------------------------------------------------------- câmeras
        const P = (keys) => K.path(keys);
        const camA = P([[0, [-12, 3.4, 25, 2, 2.6, 16]], [W.nunca + 0.4, [-9, 4.8, 27, 0, 2.2, 16]], [W.diem - 1, [-6, 14, 34, 0, 4, 4]], [11.4, [-4, 22, 26, 0, 5, -6]]]);
        const camB = P([[10.6, [-40, 26, 50, 0, 1, 8]], [W.fronteira, [-22, 9, 36, 0, 1.5, 14]], [W.americanos, [-4, 7, 38, 9, 3, 20]], [18.7, [10, 12, 44, 12, 4, 20]]]);
        const camC = P([[18.0, [-30, 9, 38, 0, 2, 0]], [W.n685, [-16, 7, 28, 0, 1.6, 0]], [27.5, [-30, 22, 40, 0, 1, 0]], [W.n16, [-40, 70, 80, 0, 0, 0]], [33.4, [-34, 96, 90, 0, 0, -6]]]);
        const camD = P([[32.6, [-30, 36, 52, 0, 2, -6]], [W.crise , [-12, 7, 26, 0, 2.6, -2]], [W.atira, [-6, 5, 18, 0, 2, -4]], [40.6, [-14, 14, 32, 0, 1, 0]], [43.4, [-22, 32, 50, 0, 0, 0]]]);
        const camE = (t) => { const u = K.seg(t, 42.6, 51.2), a = 2.2 + u * 0.7, R = 62 - 6 * u, y = 44 - 4 * u; return [Math.cos(a) * R, y, Math.sin(a) * R, 0, 4 + 6 * u, 0]; };
        const camF = P([[50.4, [-6, 30, 26, 0, 0, -2]], [W.manda + 0.6, [-4, 20, 16, 0, 0, 0]], [56, [2, 15, 13, 0, 0, 2]], [60, [6, 14, 14, 0, 0, 3]]]);
        const camG = P([[59.2, [-36, 40, 120, 0, 2, 70]], [W.golpe - 1, [-26, 22, 60, 0, 2, 20]], [W.golpe + 0.5, [-28, 22, 46, 0, 3, -2]], [DUR, [-30, 26, 52, 0, 3, 6]]]);
        const camFor = { urna: camA, rio: camB, campo: camC, hue: camD, monge: camE, tele: camF, golpe: camG };
        const modeFor = { urna: 'day', rio: 'day', campo: 'day', hue: 'grey', monge: 'grey', tele: 'dark', golpe: 'night' };
        const fogFor = { urna: [80, 400], rio: [80, 420], campo: [100, 500], hue: [60, 300], monge: [70, 320], tele: [40, 200], golpe: [50, 300] };

        return {
          overlay(ctx, t, w, h) {
            C.dateOverlay(ctx, t, w, h, { top: '', big: '1955', t0: W.y1955 - 0.2, tBig: W.y1955, t1: 5.6 });
            C.statOverlay(ctx, t, w, h, { top: 'maio de 1961', big: '685', label: 'assessores militares americanos', t0: W.n685 - 0.1, t1: 27.6, size: 140 });
            C.statOverlay(ctx, t, w, h, { top: 'fim de 1963', big: '16 MIL', label: 'assessores americanos', t0: W.n16 - 0.1, t1: 32.8, size: 140 });
            C.statOverlay(ctx, t, w, h, { top: 'Hue', big: '9', label: 'mortos', t0: W.nove - 0.1, t1: 42.8, size: 140 });
            C.dateOverlay(ctx, t, w, h, { top: 'AGOSTO', big: '1963', t0: W.agosto - 0.1, tBig: W.agosto + 0.3, t1: 55.0 });
            C.dateOverlay(ctx, t, w, h, { top: '1º DE NOVEMBRO', big: '1963', t0: W.novembro - 0.6, tBig: W.novembro + 0.6, t1: 63.6 });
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

            if (set === 'urna') {
              flagA.userData.update(t, 1, 1);
              chain.scale.setScalar(Math.max(0.001, K.spring(t - W.nunca, 3, 0.5)));
              queue.forEach((s, i) => { const a = t - W.nunca - 0.3 - s.lag, d = Math.max(0, a) * 1.3; const [x, , z] = s.base;
                if (a > 0) { s.group.position.set(x - d * 0.2, 0, z + d); A.face(s.group, -0.2, 1); s.pose(d, 1, 0); } else { s.group.position.set(x, 0, z); A.face(s.group, 1, 0); s.pose(0.4 * Math.sin(t * 0.7 + i), 0.15, 0); } });
            } else if (set === 'rio') {
              river.userData.update(t);
              posts.forEach((m) => { const u = t - m.userData.t0; m.visible = u > 0; m.scale.set(1, Math.max(0.001, K.spring(u, 3, 0.5)), 1); });
              vmB.userData.update(t, 1, 1); svnB.userData.update(t, 1, 1); usB.userData.update(t, K.seg(t, W.americanos, W.americanos + 1.6, E.inOut), 1);
            } else if (set === 'campo') {
              tents.forEach((m) => { const u = t - m.userData.t0; m.visible = u > 0; m.scale.setScalar(Math.max(0.001, K.spring(u, 3, 0.5))); });
              forms.forEach((c) => { const u = t - c.t0; c.group.visible = u > 0; c.group.scale.setScalar(Math.max(0.001, K.spring(u, 2.6, 0.55))); c.people.forEach((p, j) => p.pose(Math.sin(t * 3 + j) * 0.05, 0, 0)); });
              flagC.userData.update(t, 1, 1); flagC2.userData.update(t, 1, 1);
              helisC.forEach((h, i) => { const p = heliPos(i, t); h.group.position.set(...p); A.face(h.group, 1, 0.6); h.update(t, 1 - 0.6 * K.seg(t, 28.5 + i * 3.5, 30 + i * 3.5)); });
            } else if (set === 'hue') {
              const ua = t - W.atira;
              flashes.forEach((m, i) => { const ph = (ua - i * 0.07) * 7; m.visible = ua > 0 && ua < 1.2 && (Math.floor(ph) % 2 === 0); });
              crowdD.people.forEach((p, i) => { const a = ua - 0.15 - p.lag2;
                if (a > 0) { const d = a * p.v; p.group.position.set(p.base.x + Math.sin(p.dir) * d, 0, p.base.z + Math.cos(p.dir) * d); A.face(p.group, Math.sin(p.dir), Math.cos(p.dir)); p.pose(d, 1, 0); }
                else { p.group.position.copy(p.base); A.face(p.group, 0, -1); p.pose(0, 0, t > W.crise - 1 && i % 3 === 0 ? 0.6 + 0.4 * Math.sin(t * 2 + i) : 0); } });
              police.forEach((s, i) => s.pose(0, 0, ua > -0.3 && ua < 1.5 ? 1 : 0));
            } else if (set === 'monge') {
              smokeE.update(t, () => [0, 1, 0, t > W.imola ? 1 : 0]);
            } else if (set === 'tele') {
              const u = K.seg(t, W.manda - 0.2, W.manda + 3.8, (x) => x);
              sheetF.position.set(0, 0.08, -8 + u * 12);
              lampF.intensity = 70 * (0.95 + 0.05 * Math.sin(t * 5));
            } else {
              flagG.userData.update(t, 1, 1);
              tanks.forEach((tk, i) => { const z = tankZ(i, t); tk.group.position.set(-2.5 + (i % 2) * 5, 0, z); tk.update(80 - z); });
              const ub = t - W.golpe;
              blastG.update(ub / 1.2);
              smokeG.update(t, () => [-5, 5, -6, ub > 0.3 ? 1 : 0]);
              lampG.intensity = ub > 0 ? 50 * K.seg(ub, 0, 0.2) * (1 - 0.7 * K.seg(ub, 0.6, 2.5)) : 0;
              LP.setGlow(winGlow, 1 - 0.95 * K.seg(t, W.seguinte, W.seguinte + 0.8));
            }
          },
        };
      },

      // ================================================================ som
      sound(k) {
        const { ev, rng } = C.sfx(k, 61);
        const amb = (t0, t1, o, reason, note) => { k.noise(t0, Object.assign({ dur: t1 - t0, a: 0.5, hold: Math.max(0.1, t1 - t0 - 1.0), bus: 'amb' }, o)); ev(t0, 'ambient', reason, note); };
        // A
        amb(0, 11.2, { color: 'pink', filter: 'lowpass', f: 600, gain: 0.03 }, 'scene:B02@0', 'vento na praça');
        k.play('pop', W.y1955 - 0.05, { gain: 0.2, f: 520 }); ev(W.y1955 - 0.05, 'label', 'word:1955', 'a data aparece');
        k.play('press', W.nunca + 0.05, { gain: 0.3 }); ev(W.nunca + 0.05, 'chain', 'word:nunca', 'corrente fecha a urna');
        C.steps(k, rng, W.nunca + 1.1, 9.5, { gain: 0.045, dt: 0.45, f: 180 }); ev(W.nunca + 1.1, 'steps', 'scene:B02@' + (W.nunca + 1.1).toFixed(2), 'a fila vai embora');
        k.play('pop', W.diem - 0.1, { gain: 0.16, f: 600 }); ev(W.diem - 0.1, 'label', 'word:Diem', 'rótulo de Diem');
        // B
        k.play('whoosh', 10.6, { gain: 0.24, dur: 0.9 }); ev(10.6, 'whoosh', 'scene:B02@10.6', 'nuvem até a fronteira');
        amb(11.0, 18.5, { color: 'brown', filter: 'lowpass', f: 900, gain: 0.03 }, 'scene:B02@11', 'água do rio');
        for (let i = 0; i < 8; i++) k.play('tock', W.fronteira + i * 0.24, { gain: 0.1, f: 260 + i * 10, pan: (i % 2 ? 0.4 : -0.4) });
        ev(W.fronteira, 'post', 'word:fronteira', 'postes da cerca brotam');
        k.play('swish', W.americanos, { gain: 0.2, dur: 1.2 }); ev(W.americanos, 'flag', 'word:americanos', 'a bandeira dos EUA sobe');
        // C
        k.play('riser', 17.8, { gain: 0.14, dur: 0.5 }); ev(17.8, 'riser', 'scene:B02@17.8', 'a luz abre no campo');
        amb(18.3, 33.2, { color: 'brown', filter: 'lowpass', f: 400, gain: 0.035 }, 'scene:B02@18.3', 'vento no campo');
        k.play('tick', W.n685 - 0.05, { gain: 0.3 }); ev(W.n685 - 0.05, 'label', 'word:685', 'o número aparece');
        k.tone(22, { f: [[0, 18], [11, 14]], type: 'sawtooth', dur: 11, gain: 0.02, a: 1.0, hold: 8.5, filter: 'lowpass', f2: 240, pan: -0.3, bus: 'amb' }); ev(22, 'rotor', 'scene:B02@22', 'helicópteros chegando e pousando');
        k.play('stamp', W.n16 - 0.05, { gain: 0.25 }); ev(W.n16 - 0.05, 'label', 'word:16', 'o número cresce para 16 mil');
        C.steps(k, rng, W.n16 - 2.3, 32.6, { gain: 0.04, dt: 0.3, f: 150 }); ev(W.n16 - 2.3, 'steps', 'scene:B02@28.7', 'novas formações surgem');
        // D
        k.play('whoosh', 32.6, { gain: 0.22, dur: 0.9 }); ev(32.6, 'whoosh', 'scene:B02@32.6', 'nuvem até Hue');
        k.noise(33.0, { dur: W.atira - 33.0, color: 'pink', filter: 'bandpass', f: 900, q: 0.6, gain: 0.035, a: 0.8, hold: W.atira - 34.2, bus: 'amb' }); ev(33.0, 'ambient', 'scene:B02@33', 'murmúrio da multidão');
        k.play('impact', W.atira, { gain: 0.32 }); ev(W.atira, 'impact', 'word:atira', 'a polícia atira');
        for (let i = 1; i < 4; i++) k.play('thud', W.atira + i * 0.28, { gain: 0.1, f: 120 });
        C.steps(k, rng, W.atira + 0.2, 42.8, { gain: 0.06, dt: 0.16, f: 200 }); ev(W.atira + 1.1, 'steps', 'scene:B02@' + (W.atira + 1.1).toFixed(2), 'a multidão corre');
        k.play('tick', W.nove - 0.05, { gain: 0.26 }); ev(W.nove - 0.05, 'label', 'word:nove', 'o número aparece');
        // E (quase silêncio)
        k.noise(43.0, { dur: 7.8, color: 'pink', filter: 'lowpass', f: 400, gain: 0.015, a: 1.0, hold: 5.8, bus: 'amb' }); ev(43.0, 'ambient', 'scene:B02@43', 'rua quieta');
        k.play('bell', W.monge, { gain: 0.12, f: 330 }); ev(W.monge, 'bell', 'word:monge', 'sino baixo, sem música');
        // F
        k.play('whoosh', 50.4, { gain: 0.2, dur: 0.9 }); ev(50.4, 'whoosh', 'scene:B02@50.4', 'salto para Washington');
        k.play('pop', W.agosto - 0.05, { gain: 0.18, f: 520 }); ev(W.agosto - 0.05, 'label', 'word:agosto', 'a data aparece');
        k.play('typing', W.manda - 0.2, { gain: 0.2, dur: 4.0 }); ev(W.manda - 0.2, 'typing', 'word:manda', 'o teleimpressor imprime');
        k.play('stamp', W.derrubado, { gain: 0.22 }); ev(W.derrubado, 'stamp', 'word:derrubado', 'carimbo na folha');
        // G
        amb(59.6, W.morto, { color: 'brown', filter: 'lowpass', f: 300, gain: 0.03 }, 'scene:B02@59.6', 'noite na cidade');
        k.tone(60.5, { f: [[0, 40], [5, 46]], type: 'sawtooth', dur: 5.2, gain: 0.026, a: 0.5, hold: 4.0, filter: 'lowpass', f2: 260, bus: 'amb' }); ev(60.5, 'motor', 'scene:B02@60.5', 'tanques avançam');
        k.play('pop', W.novembro - 0.1, { gain: 0.16, f: 520 }); ev(W.novembro - 0.1, 'label', 'word:novembro', 'a data aparece');
        k.play('impact', W.golpe, { gain: 0.45 }); ev(W.golpe, 'impact', 'word:golpe', 'explosão no palácio');
        // corte para silêncio em "morto"
      },
    };
  };
})();
