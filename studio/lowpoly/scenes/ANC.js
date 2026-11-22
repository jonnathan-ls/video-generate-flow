// scenes/ANC.js: amostra-âncora de 60 s (gancho do Vietnã) em voo 3D contínuo. Direção: lab/lowpoly-ancora/direcao.md
// Seis lugares do mesmo mundo, longe um do outro no eixo x; a câmera passa de um ao outro por nuvem, luz ou escuro.
//   A mar (x=0)  B Brasil (1000)  C mesa (2000)  D Tonkin à noite (3000)  E base aérea (4000)  F Hanói 1945 (5000)
// Toda ação cai na palavra (R18); todo som leva motivo (R16).
(function () {
  const LP = window.LP, { THREE, K } = window, A = window.LPA, C = window.LPC, PAL = LP.PAL, B = LP.B;
  window.LPScene = function (props) {
    const WORDS = props.words, DUR = props.durationSec, T = C.timer(WORDS, 'ANC'), seg = K.seg, lerp = K.lerp, E = K.ease;
    const W = {
      ano: T('1965.'), soldados: T('soldados'), guerra: T('guerra'), mundo: T('mundo.'), emb: T('embaixador'), pres: T('presidente'),
      tropas: T('tropas'), emprest: T('empréstimo'), n150: T('150'), doc: T('documento'), regis: T('registra'), resp: T('respondeu.'), fim: T('fim'),
      comecou: T('começou.'), ataque: T('ataque'), nunca: T('nunca'), levou: T('levou'), meio: T('meio'), hanoi: T('Hanói.'), ho: T('Ho'),
      a1945: T('1945,'), multidao: T('multidão'), n500: T('500'),
    };
    // trocas de lugar (centro da passagem) e tipo
    const X = [
      { t: 8.95, kind: 'cloud' }, { t: 16.45, kind: 'flash' }, { t: 30.85, kind: 'dark', half: 0.5 }, { t: 40.75, kind: 'cloud', half: 0.45 }, { t: 45.3, kind: 'cloud' },
    ];
    const SETS = ['sea', 'brasil', 'room', 'night', 'base', 'hanoi'];
    const OX = { sea: 0, brasil: 1000, room: 2000, night: 3000, base: 4000, hanoi: 5000 };
    const setAt = (t) => { let i = 0; while (i < X.length && t >= X[i].t) i++; return SETS[i]; };

    return {
      id: 'vietna-lowpoly-ANC', name: 'Low-Poly: amostra-âncora 60 s', duration: DUR,
      fonts: ['400 100px "Anton"', '800 40px "Inter"'], render: Object.assign({}, LP.RENDER, { far: 900 }),
      build(S) {
        const { scene, camera } = S;
        const rig = LP.rig(S, { center: [0, 0, 0], size: 120 });
        const G = {}; for (const s of SETS) { G[s] = new THREE.Group(); G[s].position.x = OX[s]; scene.add(G[s]); }
        const trees = (b, list, h = 1) => { for (const [x, z, s] of list) { const k = (s || 1) * h; b.cyl(0.25 * k, 0.35 * k, 2.2 * k, 5, [x, 1.1 * k, z], PAL.trunk, { amt: 0.4 }).ico(1.6 * k, 0, [x, 3.0 * k, z], [PAL.forest, PAL.meadow, '#4f7f52'], { jit: 0.2 * k, amt: 0.8 }); } return b; };
        const rng = K.rng(11);

        // ================================================================ A) mar, comboio rumo à guerra (1965)
        const sea = G.sea;
        const waterA = A.water(520, 360, { nx: 70, nz: 50, amp: 0.22, seed: 3 }); waterA.position.x = 80; sea.add(waterA);
        const convoy = [];
        for (let i = 0; i < 6; i++) {
          const sh = A.freighter({ seed: 30 + i, hull: i % 2 ? '#4a5058' : '#3a3f46', band: PAL.hullGrey });
          const wk = A.wake(sh.L, sh.beam); sh.group.add(wk);
          sh.x0 = -18 - i * 34; sh.z = (i % 2 ? 1 : -1) * 9 + (i === 0 ? 9 : 0); sh.wk = wk; sh.ph = i * 1.3;
          sh.smoke = LP.smoke(sea, { n: 22, life: 3.2, size: 0.6, grow: 2.4, rise: 1.8, wind: [-3.2, 0, 0.6], seed: 40 + i, opacity: 0.6, color: '#9e9890' });
          sea.add(sh.group); convoy.push(sh);
        }
        const VS = 4.2;   // velocidade do comboio (m/s), proa em +x
        const shipX = (sh, t) => sh.x0 + VS * t;
        const planes = [0, 1, 2].map((i) => { const p = A.c119({ seed: 60 + i }); p.group.scale.setScalar(0.9); sea.add(p.group); return p; });
        const planeX = (i, t) => -150 + (t - 2.6 - i * 0.55) * 30;
        // costa com mata e fumaça
        const coast = B(5);
        coast.raw(new THREE.PlaneGeometry(160, 360, 24, 50).rotateX(-Math.PI / 2), [250, 0.5, 0], [PAL.forest, '#4f7f52', PAL.meadow], { jit: 0.6 });
        for (let i = 0; i < 14; i++) coast.ico(10 + rng() * 14, 1, [230 + rng() * 80, -2, -160 + i * 25 + rng() * 10], [PAL.forest, '#4f7f52', PAL.oliveDark], { jit: 2.5, scale: [1.3, 0.55 + rng() * 0.4, 1] });
        coast.box(14, 1.2, 360, [176, 0.2, 0], PAL.sand, { amt: 0.5 });
        sea.add(coast.mesh());
        const coastSmoke = [[205, 1.5, -30], [228, 3, 22], [214, 1.5, 58]].map((p, i) => ({ p, s: A.pillar(sea, { seed: 70 + i, n: 44, life: 7, size: 1.1, grow: 3.2, rise: 4, wind: [-1.6, 0, 0.6], opacity: 0.7 }) }));
        const heli = A.heli({ seed: 33 }); sea.add(heli.group);

        // ================================================================ B) Brasil: palácio de governo genérico, carro, tropa
        const br = G.brasil;
        br.add(LP.ground(300, 300, [PAL.grass, PAL.meadow, '#9db45f'], { seed: 7, nx: 40, nz: 40 }));
        const brB = B(8);
        brB.box(300, 0.12, 12, [0, 0.06, 26], PAL.road, { amt: 0.3 });                        // avenida (carro anda em +x)
        for (let i = -14; i <= 14; i++) brB.box(3, 0.02, 0.3, [i * 10, 0.13, 26], PAL.roadLine, { amt: 0.1 });
        brB.box(10, 0.14, 12, [0, 0.07, 14], PAL.stone, { amt: 0.3 });                         // acesso à porta
        brB.box(120, 0.12, 40, [40, 0.06, 56], PAL.stone, { amt: 0.4 });                        // esplanada da tropa
        // palácio: laje sobre colunas finas, caixa de vidro recuada
        brB.box(60, 0.9, 16, [0, 7.0, 0], PAL.white, { amt: 0.25, shade: 0.1 }).box(60, 0.6, 16, [0, 1.2, 0], PAL.white, { amt: 0.25 });
        brB.box(54, 5.0, 11, [0, 4.0, 0], PAL.glass, { amt: 0.3 });
        for (let i = 0; i < 9; i++) brB.box(0.5, 6.4, 0.9, [-28 + i * 7, 3.9, 8.2], PAL.white, { amt: 0.2 });
        trees(brB, [[-45, 18], [-40, -14], [38, -16], [48, 16], [-60, 4], [62, -2], [-30, 92], [30, 96, 1.2], [80, 88], [-70, 86]], 1.6);
        br.add(brB.mesh());
        const brWin = LP.glowMat('#ffe9b8', 1.0); const winM = new THREE.Mesh(new THREE.PlaneGeometry(8, 3.6), brWin); winM.position.set(0, 4.2, 5.56); br.add(winM);
        const flagBR = LP.flag('br', { w: 5, h: 3.4, pole: 16 }); flagBR.position.set(-14, 0, 22); br.add(flagBR);
        const flagBR2 = LP.flag('br', { w: 3, h: 2, pole: 9 }); flagBR2.position.set(16, 0, 44); br.add(flagBR2);
        // carro preto (sedã): proa em +x, rodas giram pela distância
        const car = new THREE.Group(); {
          const b = B(91); b.box(4.6, 0.8, 1.8, [0, 0.75, 0], '#1d2125', { amt: 0.3 }).box(2.4, 0.7, 1.6, [-0.3, 1.45, 0], '#1d2125', { amt: 0.3 })
            .box(0.05, 0.55, 1.4, [0.92, 1.45, 0], PAL.glass).box(2.0, 0.5, 0.05, [-0.3, 1.45, 0.81], PAL.glass).box(2.0, 0.5, 0.05, [-0.3, 1.45, -0.81], PAL.glass)
            .box(0.1, 0.2, 1.4, [2.32, 0.7, 0], '#c9c4b8');
          car.add(b.mesh()); car.wheels = [];
          for (const [x, z] of [[1.5, 0.9], [1.5, -0.9], [-1.5, 0.9], [-1.5, -0.9]]) { const w = B(92).cyl(0.36, 0.36, 0.25, 8, [0, 0, 0], PAL.ink, { rot: [Math.PI / 2, 0, 0] }).mesh(); w.position.set(x, 0.36, z); car.add(w); car.wheels.push(w); }
        }
        br.add(car);
        const carX = (t) => { const u = seg(t, 8.6, 11.6, E.out); return lerp(-90, -2, u); };   // freia na porta
        const tropaBR = A.column({ n: 40, kind: 'us', files: 5, gap: 1.3, seed: 5, rifle: true }); tropaBR.group.position.set(10, 0.12, 56); br.add(tropaBR.group);
        const tropaBR2 = A.column({ n: 40, kind: 'us', files: 5, gap: 1.3, seed: 9, rifle: true }); tropaBR2.group.position.set(-8, 0.12, 63); br.add(tropaBR2.group);

        // ================================================================ C) mesa: dinheiro e máquina de escrever
        const room = G.room;
        room.add(C.desk(5, { w: 70, d: 44 }));
        const bricks = [], brickGeo = B(13).box(3.0, 0.55, 1.4, [0, 0.275, 0], '#7f9c70', { amt: 0.35 }).box(0.6, 0.57, 1.42, [0, 0.276, 0], '#efe6cf', { amt: 0.15 }).geo();
        for (let s = 0; s < 12; s++) for (let j = 0; j < 8; j++) {
          const m = new THREE.Mesh(brickGeo, LP.MAT); m.castShadow = m.receiveShadow = true;
          m.userData = { x: -20 + (s % 4) * 3.4, z: 2 + Math.floor(s / 4) * 1.8, y: j * 0.56, t: W.emprest + 0.1 + (j * 12 + s) * 0.024, rot: (K.hash(s, j) - 0.5) * 0.08 };
          room.add(m); bricks.push(m);
        }
        // máquina de escrever (olha para +z, onde está a câmera)
        const tw = new THREE.Group(); tw.position.set(8, 0, -2); room.add(tw);
        tw.add(B(21).box(15, 2.6, 8, [0, 1.3, 0], '#2b2f33', { amt: 0.3 }).box(14, 1.0, 4.5, [0, 2.2, 2.2], '#2b2f33', { amt: 0.3, rot: [0.35, 0, 0] }).box(16, 0.5, 2.2, [0, 3.0, -3.2], '#22262a').mesh());
        const keys = [];
        for (let r = 0; r < 4; r++) for (let c = 0; c < 11 - (r === 3 ? 2 : 0); c++) {
          const k = B(22 + r).cyl(0.42, 0.42, 0.3, 8, [0, 0, 0], PAL.paper, { amt: 0.1 }).cyl(0.06, 0.06, 0.8, 4, [0, -0.5, 0], PAL.iron).mesh();
          const base = [-5.4 + c * 1.08 + r * 0.3 + (r === 3 ? 1.08 : 0), 2.95 - r * 0.32 + 0.3, 3.9 - r * 0.85]; k.position.set(...base); k.userData.base = base; tw.add(k); keys.push(k);
        }
        const carriage = new THREE.Group(); carriage.position.set(0, 3.6, -3.4); tw.add(carriage);
        carriage.add(B(23).cyl(1.0, 1.0, 17, 10, [0, 0, 0], '#1b1d20', { rot: [0, 0, Math.PI / 2], amt: 0.2 }).cyl(0.5, 0.5, 0.6, 8, [9.0, 0, 0], PAL.stone, { rot: [0, 0, Math.PI / 2] }).box(0.4, 0.4, 1.8, [-8.8, 0.8, 0.6], PAL.stone).mesh());
        const paper = new THREE.Group(); paper.position.set(0, 0.6, 0); paper.rotation.x = -0.32; carriage.add(paper);
        const pTex = C.paperTex(680, 880, (c, w, h) => { c.fillStyle = '#f6efdc'; c.fillRect(0, 0, w, h); c.fillStyle = '#22303c'; c.font = '700 54px "Courier New", monospace'; c.fillText('MEMORANDO', 50, 90); c.fillRect(50, 108, 580, 4); c.font = '400 28px "Courier New", monospace'; c.fillText('Washington, 1965', 50, 160); });
        const sheet = new THREE.Mesh(new THREE.PlaneGeometry(8.5, 11), new THREE.MeshStandardMaterial({ map: pTex, roughness: 0.92, side: THREE.DoubleSide })); sheet.position.y = 5.5; sheet.castShadow = true; paper.add(sheet);
        const LINES = 6, lineMat = new THREE.MeshBasicMaterial({ color: '#3a434c' }), lines = [];
        for (let i = 0; i < LINES; i++) { const g = new THREE.PlaneGeometry(1, 0.22); g.translate(0.5, 0, 0); const m = new THREE.Mesh(g, lineMat); m.position.set(-3.6, 8.6 - i * 0.75, 0.02); m.userData.w = i === LINES - 1 ? 4.6 : 7.2 - (i * 1.3) % 1.6; paper.add(m); lines.push(m); }
        const tarjaGeo = new THREE.PlaneGeometry(1, 0.7); tarjaGeo.translate(0.5, 0, 0);
        const tarja = new THREE.Mesh(tarjaGeo, new THREE.MeshBasicMaterial({ color: '#1f2a3c' })); tarja.position.set(-3.75, 8.6 - (LINES - 1) * 0.75, 0.03); paper.add(tarja);
        const typeT0 = W.doc + 0.1, lineDur = 0.62;   // datilografa 6 linhas a partir de "documento"
        const typed = (t) => K.clamp((t - typeT0) / lineDur, 0, LINES);   // linhas (fração)

        // ================================================================ D) Golfo de Tonkin, noite de 1964
        const night = G.night;
        const waterD = A.water(400, 300, { nx: 60, nz: 46, amp: 0.2, seed: 9, cols: ['#20384a', '#18303f', '#2a4656'] }); waterD.position.x = 40; night.add(waterD);
        const dd = A.ship({ L: 26, beam: 3.2, free: 1.5, draft: 1.0, funnels: 2, holds: 0, hull: '#6f7a85', band: '#3c434a', house: '#8d97a1', funnel: '#6f7a85', seed: 77 });
        const guns = B(78); for (const gx of [8.5, 5.5, -10]) guns.box(1.6, 0.8, 1.6, [gx, dd.free + 0.45, 0], '#7d8892', { amt: 0.3 }).cyl(0.1, 0.1, 2.0, 5, [gx + (gx > 0 ? 1.4 : -1.4), dd.free + 0.6, 0], PAL.iron, { rot: [0, 0, Math.PI / 2] });
        dd.group.add(guns.mesh());
        const port = LP.glowMat('#ffd58a', 2.2); for (let i = 0; i < 8; i++) for (const s of [1, -1]) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.18, 0.05), port); m.position.set(-8 + i * 2.1, dd.free * 0.6, s * 1.62); dd.group.add(m); }
        const radar = B(79).box(2.2, 0.15, 0.12, [0, 0, 0], PAL.iron).mesh(); radar.position.set(-2.6, dd.free + 5.6, 0); dd.group.add(radar);
        const flash = new THREE.Mesh(new THREE.IcosahedronGeometry(1.2, 1), LP.glowMat('#ffcf7a', 6)); flash.visible = false; dd.group.add(flash);
        const ddWake = A.wake(dd.L, dd.beam); dd.group.add(ddWake); night.add(dd.group);
        const VD = 3.0, ddX = (t) => -10 + VD * (t - 31);
        const moon = new THREE.Mesh(new THREE.SphereGeometry(6, 16, 10), LP.glowMat('#e8eefc', 1.6)); moon.position.set(-80, 70, -200); night.add(moon);
        // rastros de torpedo e ecos de radar que nunca chegam
        const trackMat = new THREE.MeshBasicMaterial({ color: '#dff4ff', transparent: true, opacity: 0, depthWrite: false });
        const tracks = [-14, 0, 12].map((dx, i) => { const g = new THREE.PlaneGeometry(1, 0.45); g.translate(-0.5, 0, 0); const m = new THREE.Mesh(g, trackMat); m.rotation.x = -Math.PI / 2; m.userData = { dx, z0: -70 - i * 6, ang: 0 }; night.add(m); return m; });
        const blipMat = LP.glowMat('#ffb070', 1.4); const blips = tracks.map(() => { const m = new THREE.Mesh(new THREE.IcosahedronGeometry(0.3, 1), blipMat); night.add(m); return m; });

        // ================================================================ E) base aérea, tropas chegando (dia)
        const base = G.base;
        base.add(LP.ground(320, 260, [PAL.sand, PAL.khaki, '#c9b07c', PAL.grass], { seed: 12, nx: 40, nz: 34 }));
        const bb = B(14);
        bb.box(260, 0.1, 16, [0, 0.05, 0], PAL.road, { amt: 0.25 });
        for (let i = -12; i <= 12; i++) bb.box(5, 0.02, 0.5, [i * 10, 0.11, 0], PAL.roadLine, { amt: 0.1 });
        for (let r = 0; r < 4; r++) for (let c = 0; c < 10; c++) bb.cone(2.6, 2.4, 4, [-30 + c * 7, 1.2, 36 + r * 7], [PAL.olive, PAL.oliveDark], { rot: [0, Math.PI / 4, 0], scale: [1.4, 1, 1], amt: 0.5 });
        for (let i = 0; i < 9; i++) bb.ico(14 + rng() * 10, 1, [-120 + i * 30, -3, -70 - rng() * 30], [PAL.forest, '#4f7f52'], { jit: 2, scale: [1.3, 0.6, 1] });
        base.add(bb.mesh());
        const parked = [0, 1, 2].map((i) => { const p = A.c119({ seed: 80 + i }); p.group.scale.setScalar(1.3); p.group.position.set(-40 + i * 24, 2.6, -18); base.add(p.group); return p; });
        const lander = A.c119({ seed: 85 }); lander.group.scale.setScalar(1.3); base.add(lander.group);
        const landX = (t) => lerp(-170, 40, seg(t, 40.4, 45.6, (u) => 1 - Math.pow(1 - u, 1.6)));
        const landY = (x) => 2.6 + Math.max(0, (20 - x) * 0.13);
        const cols = [0, 1, 2, 3].map((i) => { const c = A.column({ n: 36, kind: 'us', files: 4, gap: 1.2, seed: 20 + i }); c.group.position.set(-20 + i * 9, 0.1, 12); c.group.rotation.y = -Math.PI / 2; base.add(c.group); return c; });

        // ================================================================ F) Hanói, 2 de setembro de 1945
        const ha = G.hanoi;
        ha.add(LP.ground(320, 300, [PAL.grass, PAL.meadow, '#9db45f'], { seed: 17, nx: 40, nz: 40 }));
        const hb = B(18);
        hb.box(130, 0.1, 100, [0, 0.05, 2], '#cdbf9c', { amt: 0.4 });                              // praça
        hb.box(14, 2.2, 7, [0, 1.1, -44], '#b78b5a', { amt: 0.35 }).box(15, 0.3, 8, [0, 2.3, -44], '#8c5f3c');    // palanque de madeira
        hb.box(0.3, 4.5, 0.3, [-6.5, 4.6, -46.5], PAL.trunk).box(0.3, 4.5, 0.3, [6.5, 4.6, -46.5], PAL.trunk).box(14, 0.3, 4, [0, 6.9, -45], PAL.paper, { amt: 0.2 });
        trees(hb, Array.from({ length: 26 }, (_, i) => { const a = i / 26 * Math.PI * 2; return [Math.cos(a) * 78 + (K.hash(i, 1) - 0.5) * 6, Math.sin(a) * 64 + 2, 1.1 + K.hash(i, 2) * 0.5]; }), 1.5);
        ha.add(hb.mesh());
        const banner = new THREE.Mesh(new THREE.PlaneGeometry(13, 1.8), new THREE.MeshStandardMaterial({ map: LP.flagTexture('vm'), roughness: 0.9 })); banner.position.set(0, 1.25, -40.45); ha.add(banner);
        const houses = []; let hs = 60;
        for (const [x0, z0, dx, dz, n, ry] of [[-110, -95, 22, 0, 11, 0], [-110, 100, 22, 0, 11, Math.PI], [-118, -70, 0, 22, 8, Math.PI / 2], [118, -70, 0, 22, 8, -Math.PI / 2]]) {
          for (let i = 0; i < n; i++) { const h = A.house({ w: 14, d: 10, h: 8 + K.hash(i, hs) * 6, floors: 2 + (i % 2), seed: hs++, wall: [PAL.cream, '#e9d39a', '#f0c98a', PAL.creamDark][i % 4] }); h.group.position.set(x0 + dx * i, 0, z0 + dz * i); h.group.rotation.y = ry; ha.add(h.group); houses.push(h); }
        }
        const flagsH = [];
        for (const [x, z, s] of [[-9, -40, 1], [9, -40, 1], [-30, -48, 1.3], [30, -48, 1.3], [-50, 30, 1], [50, 30, 1], [0, 46, 1.2]]) { const f = LP.flag('vm', { w: 3.2 * s, h: 2.1 * s, pole: 10 * s }); f.position.set(x, 0, z); ha.add(f); flagsH.push(f); }
        const ho = A.soldier({ kind: 'suitlight', seed: 4, rifle: false }); ho.group.position.set(0, 2.45, -43.5); ho.group.rotation.y = -Math.PI / 2; ha.add(ho.group);
        // multidão: 3 tipos de pessoa, instanciados
        const person = (shirt, hat, seed) => { const b = B(seed).box(0.42, 0.95, 0.3, [0, 0.95, 0], shirt, { amt: 0.4 }).box(0.36, 0.5, 0.28, [0, 0.25, 0], hat === 'none' ? PAL.ink : PAL.slate, { amt: 0.4 }).ico(0.14, 1, [0, 1.58, 0], PAL.skin, { amt: 0.3 }); if (hat === 'con') b.cone(0.3, 0.22, 8, [0, 1.78, 0], '#d9c48a'); else if (hat === 'pith') b.ico(0.18, 1, [0, 1.66, 0], '#e8dcb8', { scale: [1, 0.7, 1] }); else b.ico(0.14, 1, [0, 1.66, 0], PAL.ink, { scale: [1, 0.55, 1] }); return b.geo(); };
        const kinds = [person(PAL.cream, 'con', 1), person('#f4efe2', 'none', 2), person(PAL.khaki, 'pith', 3), person('#c9b79a', 'con', 4)];
        const spots = []; for (let i = 0; i < 4800; i++) { const x = (K.hash(i, 31) - 0.5) * 124, z = -36 + K.hash(i, 37) * 86; if (Math.abs(x) < 2.2 && z > 20) continue; spots.push([x, z, K.hash(i, 41) * 6.28]); }
        const crowd = kinds.map((g, k) => { const list = spots.filter((_, i) => i % kinds.length === k); const im = new THREE.InstancedMesh(g, LP.MAT, list.length); im.castShadow = im.receiveShadow = true; im.userData.list = list; ha.add(im); return im; });
        const _m4 = new THREE.Matrix4(), _q = new THREE.Quaternion(), _p = new THREE.Vector3(), _s = new THREE.Vector3(1, 1, 1), _e = new THREE.Euler();
        const smallFlags = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.8, 0.5).translate(0.4, 0, 0), new THREE.MeshStandardMaterial({ color: PAL.vmRed, side: THREE.DoubleSide, roughness: 0.9 }), 160); ha.add(smallFlags);

        const base2 = LP.makeOverlay(WORDS, [
          { text: 'BRASIL', sub: 'dezembro de 1965', t0: 9.4, t1: 12.6 },
          { text: 'GOLFO DE TONKIN', sub: 'agosto de 1964', t0: W.ataque - 0.4, t1: 40.4 },
          { text: 'HANÓI', sub: 'Vietnã', t0: W.hanoi - 0.1, t1: 52.6 },
        ]);
        // ----------------------------------------------------------- passagens (nuvem, luz, escuro), desenhadas por cima
        let cloudCv = null;
        const cloudBank = (w, h) => {
          const cv = document.createElement('canvas'); cv.width = w; cv.height = Math.round(h * 2.6); const c = cv.getContext('2d'), Hb = cv.height, r = K.rng(5);
          for (let i = 0; i < 260; i++) {
            const y = Hb * (0.12 + 0.76 * r()), core = 1 - Math.abs(y / Hb - 0.5) * 2, rad = (80 + r() * 260) * (w / 1920) * (0.6 + core);
            const x = r() * w, g = c.createRadialGradient(x, y, 0, x, y, rad); g.addColorStop(0, `rgba(255,255,255,${0.5 + 0.5 * core})`); g.addColorStop(1, 'rgba(255,255,255,0)');
            c.fillStyle = g; c.fillRect(x - rad, y - rad, rad * 2, rad * 2);
          }
          return cv;
        };
        const passOverlay = (ctx, t, w, h) => {
          for (const x of X) {
            const half = x.half || 0.7, u = (t - x.t) / half;
            if (Math.abs(u) > 1) continue;
            const cover = 1 - Math.abs(u);
            if (x.kind === 'cloud') {
              cloudCv = cloudCv && cloudCv.width === w ? cloudCv : cloudBank(w, h);
              const Hb = cloudCv.height, y0 = lerp(-Hb, h / 2 - Hb / 2, E.inOut(cover));
              ctx.save(); ctx.globalAlpha = 0.95; ctx.drawImage(cloudCv, 0, u < 0 ? y0 : -y0 - Hb + h); ctx.restore();
              ctx.fillStyle = `rgba(246,244,240,${K.smooth(0.55, 0.95, cover)})`; ctx.fillRect(0, 0, w, h);
            } else if (x.kind === 'flash') { ctx.fillStyle = `rgba(255,248,232,${K.smooth(0.1, 0.9, cover)})`; ctx.fillRect(0, 0, w, h); }
            else { ctx.fillStyle = `rgba(24,34,54,${0.9 * K.smooth(0.05, 0.85, cover)})`; ctx.fillRect(0, 0, w, h); }
          }
        };

        // ----------------------------------------------------------- câmeras (uma por lugar; K.path = movimento contínuo)
        const P = (keys) => K.path(keys);
        const camA = P([[0, [-30, 3.2, 20, -14, 2.5, 6]], [3.2, [-6, 8, 30, -24, 2, 0]], [6.0, [14, 26, 52, -40, 0, 0]], [7.8, [24, 30, 48, 150, 6, 0]], [9.7, [36, 75, 40, 180, 20, 0]]]);
        const camB = P([[8.2, [-110, 70, 70, -80, 0, 26]], [9.8, [-92, 9, 44, -70, 1, 26]], [11.6, [-26, 6, 46, -2, 2, 22]], [13.4, [-6, 10, 52, 2, 4, 6]], [15.0, [14, 12, 92, 18, 1, 58]], [16.0, [6, 7, 40, 0, 4, 8]], [16.9, [1, 4.8, 12, 0, 4.2, 5]]]);
        const camC = P([[16.0, [2, 52, 40, 0, 0, 0]], [18.6, [-6, 30, 30, -10, 0, 4]], [21.6, [-14, 13, 18, -14, 1.5, 4]], [23.2, [-2, 11, 18, 6, 3, 0]], [26.6, [8, 13, 13, 8, 7, -6]]]);
        const camD = P([[30.4, [-40, 60, 40, -6, 0, 0]], [33.0, [-22, 5, 16, 0, 2, 0]], [36.2, [-6, 6, 22, 8, 2, 0]], [38.6, [-22, 26, 44, 20, 0, -30]], [41.2, [-10, 70, 50, 26, 10, -30]]]);
        const camE = P([[40.0, [-160, 80, 60, -110, 10, 0]], [41.8, [-140, 26, 46, -90, 10, 0]], [43.6, [-60, 22, 60, -20, 4, 10]], [45.0, [-20, 40, 70, 0, 10, 20]], [46.0, [-10, 90, 60, 0, 30, 20]]]);
        const camF = P([[44.6, [-60, 110, 160, -40, 0, 60]], [47.5, [-50, 38, 130, -30, 4, 60]], [50.2, [-24, 24, 84, -10, 3, 40]], [53.0, [-4, 10, 30, 0, 3, -20]], [55.0, [2, 7, 8, 0, 3.6, -43]], [57.2, [10, 30, 30, 0, 0, -20]], [DUR, [20, 66, 92, 0, 0, -6]]]);
        const camFor = { sea: camA, brasil: camB, room: camC, night: camD, base: camE, hanoi: camF };
        const fogFor = { sea: [70, 420], brasil: [80, 360], room: [200, 400], night: [40, 260], base: [90, 420], hanoi: [100, 420] };
        const modeFor = { sea: 'day', brasil: 'day', room: 'day', night: 'night', base: 'day', hanoi: 'day' };
        const _w = new THREE.Vector3(), _n = new THREE.Vector3();

        return {
          overlay(ctx, t, w, h) {
            C.dateOverlay(ctx, t, w, h, { top: 'DEZEMBRO', big: '1965', t0: 0.05, tBig: W.ano - 0.1, t1: 3.0 });
            if (setAt(t) === 'brasil') {
              C.pinLabel(ctx, t, w, h, camera, [OX.brasil + carX(t), 3.2, 26], 'EMBAIXADOR DOS EUA', W.emb, { align: 'left', t1: W.pres - 0.2 });
              C.pinLabel(ctx, t, w, h, camera, [OX.brasil + 2, 7.6, 6], 'PRESIDENTE DO BRASIL', W.pres, { align: 'left', t1: W.tropas - 0.3 });
            }
            C.statOverlay(ctx, t, w, h, { big: 'US$ 150 MILHÕES', label: 'empréstimo', t0: W.n150 - 0.05, t1: W.doc - 0.2, size: 110 });
            C.statOverlay(ctx, t, w, h, { top: 'mais de', big: 'MEIO MILHÃO', label: 'de soldados americanos', t0: W.meio - 0.1, t1: 44.8, size: 110 });
            C.dateOverlay(ctx, t, w, h, { top: '2 DE SETEMBRO', big: '1945', t0: 46.0, tBig: W.a1945 - 0.1, t1: 50.0 });
            if (setAt(t) === 'hanoi') C.pinLabel(ctx, t, w, h, camera, [OX.hanoi, 5.2, -43.5], 'HO CHI MINH', W.ho - 0.05, { align: 'left', t1: 56.0 });
            C.statOverlay(ctx, t, w, h, { top: 'cerca de', big: '500 MIL', label: 'pessoas, segundo as fontes', t0: W.n500 - 0.05, t1: DUR, size: 120 });
            passOverlay(ctx, t, w, h);
            base2(ctx, t, w, h);
          },
          update(t) {
            const set = setAt(t);
            for (const s of SETS) G[s].visible = s === set;
            rig.set(modeFor[set]);
            const ox = OX[set], cp = camFor[set](t);
            K.look(camera, [ox + cp[0], cp[1], cp[2]], [ox + cp[3], cp[4], cp[5]], set === 'room' ? 34 : 38);
            K.focus(camera, [ox + cp[3], cp[4], cp[5]], 0.015);
            rig.move([ox + cp[3], 0, cp[5]]); rig.follow(camera.position);
            scene.fog.near = fogFor[set][0]; scene.fog.far = fogFor[set][1];

            if (set === 'sea') {
              waterA.userData.update(t);
              convoy.forEach((sh, i) => {
                const x = shipX(sh, t); sh.group.position.set(x, Math.sin(t * 1.1 + sh.ph) * 0.12, sh.z);
                sh.group.rotation.set(Math.sin(t * 0.9 + sh.ph) * 0.025, 0, Math.sin(t * 0.7 + sh.ph) * 0.012); sh.wk.userData.update(0.7);
                const m = sh.mouths[0]; sh.smoke.update(t, () => [x + m[0], m[1], sh.z + m[2], 1]);
              });
              planes.forEach((p, i) => { const x = planeX(i, t); p.group.visible = x > -160 && x < 260; p.group.position.set(x, 24 + i * 3, -10 + i * 9); A.face(p.group, 1, 0); p.update(t); });
              coastSmoke.forEach((c, i) => c.s.update(t, () => [c.p[0], c.p[1], c.p[2], 1]));
              const a = t * 0.45; heli.group.position.set(196 + Math.cos(a) * 24, 18, Math.sin(a) * 24); A.face(heli.group, -Math.sin(a), Math.cos(a)); heli.group.rotation.z = -0.12; heli.update(t);
            }
            if (set === 'brasil') {
              const x = carX(t); car.position.set(x, 0.12, 26); A.face(car, 1, 0); car.wheels.forEach((w) => (w.rotation.z = -(x + 90) / 0.36));
              flagBR.userData.update(t, 1, 1); flagBR2.userData.update(t + 1.3, 1, 1);
              const d = Math.max(0, t - 12.6) * 1.3; tropaBR.group.position.x = 10 + d; tropaBR2.group.position.x = -8 + d; tropaBR.update(d); tropaBR2.update(d);
              LP.setGlow(brWin, 1 + 2.5 * seg(t, 15.6, 16.4, E.in));
            }
            if (set === 'room') {
              for (const m of bricks) { const u = seg(t, m.userData.t, m.userData.t + 0.22, E.in); m.visible = t >= m.userData.t; m.position.set(m.userData.x, m.userData.y + (1 - u) * 5, m.userData.z); m.rotation.y = m.userData.rot; }
              const L = typed(t), li = Math.floor(L), fr = L - li;
              lines.forEach((m, i) => { const k = i < li ? 1 : i === li ? fr : 0; m.visible = k > 0.01; m.scale.x = Math.max(0.01, m.userData.w * k); });
              // carro desliza para a esquerda conforme a linha é escrita e volta no fim (o papel vai junto)
              const typing = t >= typeT0 && L < LINES;
              carriage.position.x = typing ? lerp(3.6, -3.6, fr) : 0;
              const tick = Math.floor(t / 0.075); keys.forEach((k, i) => { const down = typing && (K.hash(tick, 3) * keys.length | 0) === i; k.position.y = k.userData.base[1] - (down ? 0.25 : 0); });
              tarja.scale.x = Math.max(0.001, 7.5 * seg(t, W.resp - 0.15, W.resp + 0.35, E.out)); tarja.visible = t > W.resp - 0.15;
              if (t > 26.4) {   // vai até a tarja, de frente para o papel, e entra no preto
                tarja.getWorldPosition(_w); _w.x += 3.4; _n.set(0, Math.sin(0.32), Math.cos(0.32));
                const u = seg(t, 26.4, 30.9, E.inOut), from = camC(26.6), dist = lerp(13, 0.6, seg(t, 27.6, 30.9, E.in));
                const pos = [lerp(OX.room + from[0], _w.x + _n.x * dist, u), lerp(from[1], _w.y + _n.y * dist, u), lerp(from[2], _w.z + _n.z * dist, u)];
                const tgt = [lerp(OX.room + from[3], _w.x, u), lerp(from[4], _w.y, u), lerp(from[5], _w.z, u)];
                K.look(camera, pos, tgt, 34); K.focus(camera, tgt, 0.01);
              }
            }
            if (set === 'night') {
              waterD.userData.update(t);
              const x = ddX(t); dd.group.position.set(x, Math.sin(t * 1.2) * 0.1, 0); dd.group.rotation.x = Math.sin(t * 0.8) * 0.03; ddWake.userData.update(0.6);
              radar.rotation.y = t * 2.4;
              const fireT = [37.75, 38.25, 38.8, 39.25]; const ft = fireT.find((f) => t >= f && t < f + 0.12);
              flash.visible = !!ft; if (ft) { flash.position.set(8.5 + 2.4, dd.free + 0.6, -1.4); flash.scale.setScalar(1 - (t - ft) / 0.12 + 0.3); }
              const show = seg(t, W.ataque - 0.1, W.ataque + 0.4), gone = seg(t, W.nunca - 0.1, W.nunca + 0.7, E.in);
              tracks.forEach((m, i) => {
                const tx = ddX(40.3) + m.userData.dx, tz = -2.5, run = seg(t, W.ataque + i * 0.25, 40.3, E.linear);
                const sx = tx - 10, sz = m.userData.z0, hx = lerp(sx, tx, run * 0.85), hz = lerp(sz, tz, run * 0.85);
                const len = Math.hypot(hx - sx, hz - sz); m.position.set(hx, 0.25, hz); m.rotation.z = Math.atan2(-(hz - sz), hx - sx); m.scale.set(Math.max(0.01, Math.min(len, 22)), 1, 1);
                m.visible = show > 0 && gone < 1; blips[i].position.set(hx, 0.5, hz); blips[i].visible = m.visible; blips[i].scale.setScalar((1 - gone) * (0.8 + 0.3 * Math.sin(t * 9 + i)));
              });
              trackMat.opacity = 0.6 * show * (1 - gone);
            }
            if (set === 'base') {
              const x = landX(t); lander.group.position.set(x, landY(x), 0); A.face(lander.group, 1, 0); lander.group.rotation.z = x < 20 ? 0.06 : 0.02; lander.update(t);
              parked.forEach((p, i) => p.update(t * (i === 1 ? 1 : 0.0) + i));
              cols.forEach((c, i) => { const d = Math.max(0, t - 40.6) * 1.25; c.group.position.z = 12 + d; c.update(d + i * 0.4); });
            }
            if (set === 'hanoi') {
              crowd.forEach((im) => {
                const list = im.userData.list;
                for (let i = 0; i < list.length; i++) {
                  const [x, z, ph] = list[i], face = Math.atan2(-(-44 - z), 0 - x) ;   // todos olham para o palanque
                  const bob = 0.04 * Math.abs(Math.sin(t * 2.2 + ph)), cheer = seg(t, W.n500 - 0.2 + ph * 0.05, W.n500 + 0.4 + ph * 0.05) * 0.12 * Math.abs(Math.sin(t * 7 + ph));
                  _e.set(0, face + Math.sin(t * 0.8 + ph) * 0.15, 0); _q.setFromEuler(_e); _p.set(x, 0.1 + bob + cheer, z); _m4.compose(_p, _q, _s); im.setMatrixAt(i, _m4);
                }
                im.instanceMatrix.needsUpdate = true;
              });
              for (let i = 0; i < 160; i++) { const sp = spots[(i * 29) % spots.length]; _e.set(0, Math.sin(t * 2 + i) * 0.6 + 1.2, 0); _q.setFromEuler(_e); _p.set(sp[0], 2.6 + 0.08 * Math.sin(t * 3 + i), sp[1]); _m4.compose(_p, _q, _s); smallFlags.setMatrixAt(i, _m4); }
              smallFlags.instanceMatrix.needsUpdate = true;
              flagsH.forEach((f, i) => f.userData.update(t + i * 0.7, 1, 1));
              ho.pose(0, 0, 0.12 + 0.1 * Math.max(0, Math.sin(t * 1.7)));
            }
          },
        };
      },

      // ================================================================ som (cada evento com motivo, R16)
      sound(k) {
        const { ev, rng } = C.sfx(k, 41);
        const amb = (t0, t1, o, reason) => { k.noise(t0, Object.assign({ dur: t1 - t0, a: 0.5, hold: Math.max(0.1, t1 - t0 - 1.0), bus: 'amb' }, o)); ev(t0, 'ambient', reason, reason); };
        // A) mar
        amb(0, 9.3, { color: 'brown', filter: 'lowpass', f: 420, gain: 0.05 }, 'mar aberto com o comboio na tela');
        k.tone(0.25, { f: 98, type: 'sawtooth', dur: 1.5, gain: 0.03, a: 0.08, hold: 1.1, filter: 'lowpass', f2: 380 });
        ev(0.25, 'horn', 'scene:ANC@0.2', 'apito do navio que abre o comboio');
        k.tone(3.6, { f: [[0, 92], [2.2, 118], [4.4, 86]], type: 'sawtooth', dur: 4.4, gain: 0.03, a: 1.6, hold: 1.0, filter: 'lowpass', f2: 520, bus: 'amb', pan: -0.3 });
        ev(3.6, 'sweep', 'scene:ANC@3.6', 'aviões de transporte entram no quadro e passam sobre a câmera');
        k.play('whoosh', 8.3, { gain: 0.3, dur: 1.2 }); ev(8.3, 'whoosh', 'word:mundo', 'câmera sobe para as nuvens');
        // B) Brasil
        amb(9.0, 16.4, { color: 'pink', filter: 'lowpass', f: 900, gain: 0.02 }, 'vento aberto na esplanada');
        k.tone(9.2, { f: [[0, 70], [1.6, 95], [2.4, 60]], type: 'sawtooth', dur: 2.6, gain: 0.025, a: 0.3, hold: 1.6, filter: 'lowpass', f2: 300, pan: -0.2 });
        ev(9.2, 'ambient', 'word:embaixador', 'motor do carro preto que anda até o palácio');
        C.steps(k, rng, W.tropas - 0.1, 15.9, { gain: 0.05, dt: 0.46, f: 160 }); ev(W.tropas - 0.1, 'steps', 'word:tropas', 'tropa marchando na esplanada');
        k.play('riser', 15.6, { gain: 0.18, dur: 0.8 }); ev(15.6, 'riser', 'scene:ANC@15.6', 'a janela acende e a câmera entra');
        // C) mesa
        amb(16.4, 30.9, { color: 'brown', filter: 'lowpass', f: 260, gain: 0.03 }, 'sala de reunião');
        for (let i = 0; i < 12; i++) k.play('slap', W.emprest + 0.1 + i * 0.2, { gain: 0.12, pan: -0.3 });
        ev(W.emprest + 0.1, 'slap', 'word:empréstimo', 'maços de cédulas caem na mesa');
        k.play('pop', W.n150 - 0.05, { gain: 0.25, f: 520 }); ev(W.n150 - 0.05, 'pin', 'word:150', 'o valor aparece');
        for (let i = 0; i < 6; i++) { const t0 = W.doc + 0.1 + i * 0.62; k.play('typing', t0, { n: 6, rate: 0.085, gain: 0.35, pan: 0.2 }); k.play('bell', t0 + 0.58, { gain: 0.06 }); }
        ev(W.doc + 0.1, 'typing', 'word:documento', 'a máquina datilografa o memorando');
        k.play('tape', W.resp - 0.15, { gain: 0.22, dur: 0.5 }); ev(W.resp - 0.15, 'tape', 'word:respondeu', 'tarja preta cobre a resposta');
        k.tone(28.2, { f: [[0, 90], [2.6, 60]], dur: 2.6, gain: 0.04, a: 1.4, hold: 0.8, filter: 'lowpass', f2: 300, bus: 'amb' }); ev(28.2, 'ambient', 'scene:ANC@28.2', 'a câmera se aproxima da tarja e tudo escurece');
        // D) noite no mar
        amb(30.9, 41.0, { color: 'brown', filter: 'lowpass', f: 300, gain: 0.05 }, 'mar à noite');
        for (let x = 32.0; x < 40.4; x += 1.3) k.play('blip', x, { f: 'A5', dur: 0.09, gain: 0.25, pan: 0.2 });
        ev(32.0, 'blip', 'scene:ANC@32', 'radar girando no mastro do navio');
        k.noise(W.ataque, { dur: 3.2, color: 'pink', filter: 'bandpass', f: [[0, 700], [3.2, 1600]], q: 1.1, gain: 0.05, a: 1.0, hold: 1.6, pan: -0.3 }); ev(W.ataque, 'hiss', 'word:ataque', 'rastros de torpedo correm na água');
        for (const f of [37.75, 38.25, 38.8, 39.25]) k.play('thud', f, { gain: 0.22, f: 90 });
        ev(37.75, 'thud', 'scene:ANC@37.75', 'o navio dispara contra os ecos do radar');
        k.play('erase', W.nunca, { gain: 0.18, dur: 0.6 }); ev(W.nunca, 'erase', 'word:nunca', 'rastros e ecos somem');
        k.play('whoosh', 40.6, { gain: 0.3, dur: 0.8 }); ev(40.6, 'whoosh', 'scene:ANC@40.6', 'passagem para o dia');
        // E) base aérea
        k.tone(41.0, { f: [[0, 105], [4.2, 80]], type: 'sawtooth', dur: 4.3, gain: 0.03, a: 0.4, hold: 3.2, filter: 'lowpass', f2: 500, bus: 'amb' }); ev(41.0, 'ambient', 'word:levou', 'motor do avião de transporte pousando');
        C.steps(k, rng, 41.6, 44.8, { gain: 0.04, dt: 0.42, f: 170 }); ev(41.6, 'ambient', 'scene:ANC@41.6', 'colunas de soldados marchando');
        k.play('whoosh', 44.9, { gain: 0.28, dur: 0.9 }); ev(44.9, 'whoosh', 'scene:ANC@44.9', 'passagem pelas nuvens');
        // F) Hanói
        amb(45.8, DUR, { color: 'pink', filter: 'bandpass', f: 650, q: 0.6, gain: 0.045 }, 'rumor da multidão na praça');
        k.play('pop', W.a1945 - 0.05, { gain: 0.22, f: 520 }); ev(W.a1945 - 0.05, 'pin', 'word:1945', 'a data aparece');
        k.noise(W.n500 - 0.1, { dur: 1.8, color: 'pink', filter: 'bandpass', f: 900, q: 0.7, gain: 0.07, a: 0.4, hold: 0.8 }); ev(W.n500 - 0.1, 'cheer', 'word:500', 'a multidão se agita');
      },
    };
  };
})();
