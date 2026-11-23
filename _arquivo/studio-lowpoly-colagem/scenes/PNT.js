// scenes/PNT.js: ponte do gancho (~5,9 s). "Foi assim que a guerra acabou. Mas esta história começa quase dez anos antes."
// Telhados de Saigon ao fim da tarde; helicópteros saem para o mar; a câmera sobe até as nuvens enquanto o ano rola de 1975
// para 1965. Termina dentro da nuvem (a âncora abre no mar).
(function () {
  const LP = window.LP, { THREE, K } = window, A = window.LPA, C = window.LPC, PAL = LP.PAL, B = LP.B;
  window.LPScene = function (props) {
    const WORDS = props.words, DUR = props.durationSec, T = C.timer(WORDS, 'PNT');
    const W = { acabou: T('acabou.'), mas: T('Mas'), quase: T('quase'), dez: T('dez'), antes: T('antes.') };
    const PASS = C.passes([{ t: DUR + 0.05, kind: 'cloud', half: 1.6 }]);
    return {
      id: 'vietna-lowpoly-PNT', name: 'Low-Poly: ponte', duration: DUR,
      fonts: ['400 100px "Anton"', '800 40px "Inter"'], render: Object.assign({}, LP.RENDER, { far: 900 }),
      build(S) {
        const { scene, camera } = S;
        const rig = LP.rig(S, { center: [0, 0, 0], size: 120 }); rig.set('day');
        scene.add(LP.ground(700, 700, [PAL.grass, PAL.meadow, '#9db45f'], { seed: 9, nx: 50, nz: 50 }));
        const city = C.city({ nx: 9, nz: 9, seed: 211, skip: (x, z) => Math.hypot(x - 10, z + 6) < 16, tall: 0.07 });
        scene.add(city.group);
        // praça com palácio baixo no meio (prédio genérico) e bandeira do Vietnã do Sul
        const pb = B(215);
        pb.box(22, 0.3, 18, [10, 0.15, -6], PAL.stone, { amt: 0.3 }).box(16, 4, 7, [10, 2.3, -8], PAL.white, { amt: 0.25 }).box(17, 0.5, 8, [10, 4.5, -8], PAL.creamDark, { amt: 0.3 });
        scene.add(pb.mesh());
        const fl = LP.flag('svn', { w: 2.4, h: 1.6, pole: 7 }); fl.position.set(10, 0, -1); scene.add(fl);
        // rio de Saigon a leste
        const river = A.water(70, 700, { nx: 14, nz: 90, amp: 0.15, seed: 4 }); river.position.set(130, 0.1, 0); scene.add(river);
        const bank = B(216); bank.box(10, 0.6, 700, [92, 0.2, 0], PAL.sand, { amt: 0.4 }); scene.add(bank.mesh());
        // helicópteros saindo da cidade para o mar
        const helis = [0, 1, 2].map((i) => { const h = A.heli({ seed: 230 + i }); h.group.scale.setScalar(1.3); scene.add(h.group); return h; });
        const heliP = (i, t) => [-30 + i * 14 + (t + i * 0.8) * 11, 22 + i * 4 + t * 1.2, 20 - i * 16 - t * 2.5];
        // nuvens facetadas acima da cidade (a câmera passa por elas)
        const cl = B(220), rr = K.rng(220);
        for (let i = 0; i < 26; i++) { const x = -60 + rr() * 160, z = -80 + rr() * 140, y = 120 + rr() * 30; for (let j = 0; j < 4; j++) cl.ico(8 + rr() * 9, 1, [x + (j - 1.5) * 9, y + rr() * 3, z + rr() * 6], ['#fff8ef', '#f4e7de', '#e9e2ea'], { jit: 1.4, scale: [1, 0.6, 0.9] }); }
        const clouds = cl.mesh({ cast: false }); scene.add(clouds);
        const cam = K.path([[0, [-34, 36, 52, 4, 2, -4]], [1.9, [-30, 48, 46, 10, 0, -8]], [3.5, [-22, 80, 40, 18, 0, -10]], [5.0, [-10, 122, 30, 28, 40, -14]], [DUR, [-4, 140, 24, 30, 90, -16]]]);
        return {
          overlay(ctx, t, w, h) {
            C.yearRoll(ctx, t, w, h, { a: 1975, b: 1965, t0: W.dez - 0.35, t1: W.antes + 0.25, tIn: 0.25, tOut: DUR - 0.35 });
            PASS.draw(ctx, t, w, h);
          },
          update(t) {
            const c = cam(t);
            K.look(camera, [c[0], c[1], c[2]], [c[3], c[4], c[5]], 36);
            K.focus(camera, [c[3], Math.min(c[4], 4), c[5]], 0.02);
            rig.move([c[3], 0, c[5]]); rig.follow(camera.position);
            river.userData.update(t);
            fl.userData.update(t, 1, 1);
            helis.forEach((hh, i) => { const p = heliP(i, t); hh.group.position.set(...p); A.face(hh.group, 11, -2.5); hh.group.rotation.z = -0.15; hh.update(t); });
            clouds.position.x = t * 1.5;
          },
        };
      },
      sound(k) {
        const { ev } = C.sfx(k, 52);
        k.noise(0, { dur: DUR, color: 'pink', filter: 'lowpass', f: 700, gain: 0.03, a: 0.3, hold: DUR - 0.8, bus: 'amb' }); ev(0, 'ambient', 'scene:PNT@0', 'vento sobre a cidade');
        k.tone(0, { f: [[0, 22], [DUR, 18]], type: 'sawtooth', dur: DUR, gain: 0.018, a: 0.3, hold: DUR - 1.2, filter: 'lowpass', f2: 260, pan: 0.3 }); ev(0, 'rotor', 'scene:PNT@0', 'rotor dos helicópteros que saem para o mar');
        k.play('riser', W.mas, { gain: 0.16, dur: DUR - W.mas }); ev(W.mas, 'riser', 'word:Mas', 'a câmera sobe para as nuvens');
        for (let i = 0; i < 10; i++) k.play('count', W.dez - 0.35 + (W.antes + 0.6 - W.dez) * (i / 10), { gain: 0.5 });
        ev(W.dez - 0.3, 'tick', 'word:dez', 'o ano rola de 1975 para 1965');
        k.play('whoosh', DUR - 1.1, { gain: 0.24, dur: 1.1 }); ev(DUR - 1.1, 'whoosh', 'scene:PNT@4.8', 'entra na nuvem');
      },
    };
  };
})();
