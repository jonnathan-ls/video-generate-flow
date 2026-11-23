// scenes/S04.js: 2 de setembro de 1945, praça de Ba Dinh. Seis tomadas:
//   1) moradores caminham para a praça (avenida de Hanói);  2) a multidão, de costas, ergue os braços em "lê" (Ho Chi Minh no palanque);
//   3) punhos e bandeiras se agitam, ≈ 500 mil;             4) a bandeira do Viet Minh sobe no mastro em "praça";
//   5) as duas declarações deslizam sobre a mesa;           6) a multidão ergue os braços em "pede", sob as bandeiras.
// Toda ação cai na palavra (R18); todo som leva motivo (R16). Gente anda no piso; multidão de costas para a câmera, de frente para o palanque.
(function () {
  const LP = window.LP, { THREE, K } = window, A = window.LPA, C = window.LPC, PAL = LP.PAL, B = LP.B;
  window.LPScene = function (props) {
    const WORDS = props.words, DUR = props.durationSec, T = C.timer(WORDS, 'S04'), seg = K.seg, lerp = K.lerp;
    const W = {
      hanoi: T('Hanói.'), ho: T('Ho'), le: T('lê'), c500: T('500'), pess: T('pessoas,'), praca: T('praça', 1), dinh: T('Dinh.'), amer: T('americana'), indep: T('Independência'),
      dir: T('Direitos'), pede: T('pede'), set: T('setembro'),
    };
    const SHOTS = [
      { t0: 0, t1: 4.4, set: 'av' }, { t0: 4.4, t1: 7.3, set: 'sq' }, { t0: 7.3, t1: 10.6, set: 'sq' }, { t0: 10.6, t1: 13.3, set: 'sq' },
      { t0: 13.3, t1: 19.2, set: 'desk' }, { t0: 19.2, t1: DUR + 0.2, set: 'sq' },
    ];
    const labels = [
      { text: 'HO CHI MINH', sub: 'lê a declaração de independência', t0: W.ho, t1: 7.1 },
      { text: 'DECLARAÇÃO DE INDEPENDÊNCIA', sub: 'Estados Unidos, 1776', t0: W.amer, t1: 16.3 },
      { text: 'DIREITOS DO HOMEM E DO CIDADÃO', sub: 'França, 1789', t0: W.dir, t1: 19.0 },
    ];
    const AX = 0, SQ = 300, DK = 600;
    const raiseAt = [W.le, 99, 99];
    return {
      id: 'vietna-lowpoly-S04', name: 'Low-Poly: 2 de setembro de 1945 (S04)', duration: DUR,
      fonts: ['400 100px "Anton"', '800 40px "Inter"'], render: LP.RENDER,
      build(S) {
        const { scene, camera } = S;
        const rig = LP.rig(S, { center: [0, 0, 0], size: 90 });
        const rng = K.rng(9);
        // ------------------------------------------------ avenida
        const av = new THREE.Group(); scene.add(av); av.position.set(AX, 0, 0);
        {
          const g = LP.ground(160, 70, [PAL.sand, PAL.stone, PAL.creamDark], { seed: 3, jit: 0.1 }); g.position.set(0, -0.03, -6); av.add(g);
          const b = B(11); b.box(160, 0.05, 9, [0, 0.03, -1], PAL.road, { amt: 0.3 });
          for (let i = 0; i < 14; i++) b.box(1.3, 0.04, 0.2, [-60 + i * 9, 0.06, -1], PAL.roadLine, { amt: 0.1 });
          av.add(b.mesh({ cast: false }));
          for (let i = 0; i < 12; i++) for (const s of [-1, 1]) {
            const ho = A.house({ w: 8 + rng() * 3, d: 7, h: 6 + rng() * 3, wall: [PAL.cream, PAL.sand, PAL.creamDark, '#d6b98c'][i % 4], roof: PAL.brick, floors: 2 + (i % 2), seed: 700 + i * 3 + (s > 0 ? 1 : 0), shutters: true });
            ho.group.position.set(-52 + i * 10.5, 0, s > 0 ? -10.5 : 15); if (s < 0) ho.group.rotation.y = Math.PI; av.add(ho.group);
          }
          const tb = B(13); for (let i = 0; i < 16; i++) { const x = -56 + i * 8, z = -5.6; tb.cyl(0.14, 0.2, 3.2, 6, [x, 1.6, z], PAL.trunk).ico(1.3, 1, [x, 3.8, z], PAL.forest, { amt: 0.8, scale: [1, 0.8, 1] }); }
          av.add(tb.mesh());
        }
        const walkers = [];
        for (let i = 0; i < 12; i++) {
          const lane = (i % 3) - 1, fl = i % 2 === 0 ? C.handFlag('vm', i) : null;
          const p = C.pathOf([[44, 0, -1.4 + lane * 1.2], [-34, 0, -1.4 + lane * 1.2 + (rng() - 0.5) * 0.4]]);
          const w = C.walker(p, { t0: 0, v: 1.25 + (i % 3) * 0.05, s0: 26 + i * 1.3 + rng() * 0.6, kind: ['civil', 'civil2', 'civil3'][i % 3], seed: 40 + i * 3, flag: fl });
          if (fl) w.flag = fl; av.add(w.group); walkers.push(w);
        }
        // ------------------------------------------------ praça de Ba Dinh
        const sq = new THREE.Group(); scene.add(sq); sq.position.set(SQ, 0, 0);
        {
          const g = LP.ground(260, 190, [PAL.stone, PAL.sand, PAL.creamDark], { seed: 5, jit: 0.1 }); g.position.set(0, -0.03, -20); sq.add(g);
          const b = B(21);
          b.box(20, 2.4, 8, [0, 1.2, -20], PAL.cream, { amt: 0.4 }).box(21, 0.3, 9, [0, 2.55, -20], PAL.creamDark).box(20, 0.2, 1, [0, 0.1, -15.4], PAL.stone);
          for (let i = 0; i < 6; i++) b.box(20, 0.4, 0.9 - i * 0.12, [0, 0.2 + i * 0.4, -15.8 - i * 0.2 + 0.0 * i], PAL.cream, { amt: 0.3 });
          b.box(2.0, 1.2, 1.0, [0, 3.3, -18.6], PAL.trunk, { amt: 0.4 });                                  // pódio
          b.cyl(0.03, 0.03, 0.8, 5, [0, 4.2, -18.5], PAL.iron);                                          // microfone
          b.box(20, 6.0, 0.4, [0, 5.6, -24], PAL.vmRed, { amt: 0.15, shade: 0.04 });                         // faixa de fundo
          for (const x of [-9.4, 9.4]) b.cyl(0.14, 0.14, 7, 6, [x, 6.1, -23.6], PAL.iron);
          for (let i = 0; i < 18; i++) b.ico(2.2 + rng(), 1, [-80 + i * 10 + rng() * 3, 2.8, -42 - rng() * 8], PAL.forest, { amt: 1, scale: [1, 0.9, 1] }).cyl(0.2, 0.3, 2, 6, [-80 + i * 10, 1, -42], PAL.trunk);
          for (let i = 0; i < 8; i++) b.box(10 + rng() * 6, 5 + rng() * 4, 8, [-70 + i * 20 + rng() * 4, 3, -62 - rng() * 6], [PAL.cream, PAL.sand, PAL.creamDark][i % 3], { amt: 0.8 });
          sq.add(b.mesh());
        }
        const hcm = A.soldier({ kind: 'suitlight', seed: 77, rifle: false }); hcm.group.position.set(0.0, 2.7, -19.6); hcm.group.rotation.y = Math.PI / 2; hcm.pose(0, 0, 0); hcm.group.scale.setScalar(1.05); sq.add(hcm.group);
        const mastFlag = LP.flag('vm', { w: 4.4, h: 2.9, pole: 15 }); mastFlag.position.set(14, 0, -12); sq.add(mastFlag);
        const stageFlags = [-9.4, 9.4].map((x) => { const f = LP.flag('vm', { w: 2.4, h: 1.6, pole: 7 }); f.position.set(x, 2.55, -23.4); f.rotation.y = Math.PI / 2; sq.add(f); return f; });
        // multidão: filas de costas, rostos para o palanque (-z)
        const crowd = [];
        const CN = 160;
        for (let i = 0; i < CN; i++) {
          const kinds = ['civil', 'civil2', 'civil3'];
          const s = A.soldier({ kind: kinds[i % 3], seed: 100 + i * 2.1, rifle: false, scale: 0.92 + K.hash(i, 3) * 0.14 });
          const row = Math.floor(i / 16), col = i % 16;
          s.group.position.set(-15 + col * 2.0 + (row % 2) * 1.0 + (rng() - 0.5) * 0.5, 0, 0.5 + row * 1.5 + (rng() - 0.5) * 0.4);
          s.group.rotation.y = Math.PI / 2 + (rng() - 0.5) * 0.4;   // olha para -z
          s.lag = rng() * 0.35; s.fr = rng();
          if (i % 7 === 0) { const f = C.handFlag('vm', i); f.position.set(0.05, 0.55, 0.28); s.group.add(f); s.flag = f; }
          sq.add(s.group); crowd.push(s);
        }
        // ------------------------------------------------ mesa com as declarações
        const dk = new THREE.Group(); scene.add(dk); dk.position.set(DK, 0, 0);
        dk.add(C.desk(6, { w: 52, d: 30 }));
        const usTex = C.paperTex(640, 880, (c, w, h) => {
          c.fillStyle = '#eadcb4'; c.fillRect(0, 0, w, h); c.fillStyle = '#3a2f22'; c.textAlign = 'center';
          c.font = '400 40px "Anton"'; c.fillText('IN CONGRESS, JULY 4, 1776', w / 2, 90);
          c.font = '700 30px "Courier New", monospace'; c.fillText('The unanimous Declaration of', w / 2, 170); c.fillText('the thirteen united States', w / 2, 210); c.fillText('of America', w / 2, 250);
          c.fillStyle = '#6b5a40'; for (let i = 0; i < 13; i++) c.fillRect(70, 320 + i * 34, 500 - (i * 53) % 130, 9);
          c.font = 'italic 44px serif'; c.fillStyle = '#2d2a6b'; c.fillText('John Hancock', w - 220, h - 70);
        });
        const frTex = C.paperTex(640, 880, (c, w, h) => {
          c.fillStyle = '#e6e0c6'; c.fillRect(0, 0, w, h); c.fillStyle = '#26324a'; c.textAlign = 'center';
          c.font = '400 38px "Anton"'; c.fillText('DÉCLARATION DES DROITS', w / 2, 90); c.fillText("DE L'HOMME ET DU CITOYEN", w / 2, 140);
          c.font = '700 28px "Courier New", monospace'; c.fillText('1789', w / 2, 190);
          for (const x0 of [60, 340]) { c.strokeStyle = '#26324a'; c.lineWidth = 4; c.beginPath(); c.moveTo(x0, 760); c.lineTo(x0, 330); c.arc(x0 + 120, 330, 120, Math.PI, 0); c.lineTo(x0 + 240, 760); c.closePath(); c.stroke();
            c.fillStyle = '#7b8190'; for (let i = 0; i < 9; i++) c.fillRect(x0 + 30, 390 + i * 36, 180 - (i * 29) % 60, 9); }
        });
        const dUS = C.sheet(8.0, 11.0, usTex), dFR = C.sheet(8.0, 11.0, frTex); dk.add(dUS, dFR);

        const base = LP.makeOverlay(WORDS, labels);
        const stat3 = { big: '≈ 500 mil', top: 'PRAÇA BA ĐÌNH', label: 'pessoas, segundo estimativas', t0: W.c500 - 0.1, tl: W.pess, t1: 10.55, size: 110 };
        const stat4 = { big: 'Ba Đình', label: 'praça de Hanói, 2 de setembro de 1945', t0: W.praca, tl: W.dinh, t1: 13.25, size: 120 };
        const armK = (s, t) => {
          if (t < 10.7) { const up = seg(t, W.le + s.lag, W.le + s.lag + 0.35, K.ease.out); return t < 7.3 ? up : up * (0.7 + 0.3 * Math.sin(t * 5 + s.fr * 9)); }
          const up2 = seg(t, W.pede + s.lag, W.pede + s.lag + 0.35, K.ease.out); return t < W.pede ? 0.0 : up2 * (0.85 + 0.15 * Math.sin(t * 4 + s.fr * 9));
        };
        return {
          overlay(ctx, t, w, h) {
            base(ctx, t, w, h);
            C.dateOverlay(ctx, t, w, h, { top: 'HANÓI · 2 DE SETEMBRO', big: '1945', t0: W.set - 0.1, tBig: 1.8, t1: 4.2 });
            if (t > 7.2 && t < 10.9) C.statOverlay(ctx, t, w, h, stat3);
            if (t > 10.5 && t < 13.6) C.statOverlay(ctx, t, w, h, stat4);
          },
          update(t) {
            let si = 0; while (si < SHOTS.length - 1 && t >= SHOTS[si].t1) si++;
            const sh = SHOTS[si];
            av.visible = sh.set === 'av'; sq.visible = sh.set === 'sq'; dk.visible = sh.set === 'desk';
            rig.set('day'); rig.move([{ av: AX, sq: SQ, desk: DK }[sh.set], 0, 0]); rig.follow(camera.position);
            if (si === 0) {
              walkers.forEach((w) => { w.update(t); if (w.flag) w.flag.userData.update(t + w.group.id, 1, 1.4); });
              const cx = 6 - 1.15 * t;
              K.look(camera, [cx + 2, 1.8, 6.5], [cx - 5, 1.3, -1.4], 40);
              K.focus(camera, [cx - 4, 1.3, -1.4], 0.03);
            }
            if (sh.set === 'sq') {
              crowd.forEach((s) => { s.pose(0, 0, armK(s, t)); if (s.flag) s.flag.userData.update(t + s.fr * 5, 1, 1.2); });
              mastFlag.userData.update(t, si === 3 ? seg(t, W.praca, W.praca + 1.5, K.ease.inOut) : 1, 1.2);
              stageFlags.forEach((f) => f.userData.update(t, 1, 1));
              hcm.pose(0, 0, 0.0);
              if (si === 1) { const u = seg(t, 4.4, 7.3, K.ease.inOut); K.look(camera, [SQ + lerp(-1, 1, u), 1.9, 23], [SQ, lerp(3.2, 3.6, u), -12], 44); K.focus(camera, [SQ, 3, -4], 0.03); }
              if (si === 2) { const u = seg(t, 7.3, 10.6, K.ease.inOut); K.look(camera, [SQ + lerp(-9, 6, u), 4.4, lerp(22, 19, u)], [SQ + lerp(-2, 2, u), 1.9, 4], 46); K.focus(camera, [SQ, 1.8, 6], 0.03); }
              if (si === 3) { const u = seg(t, 10.6, 13.3, K.ease.inOut); K.look(camera, [SQ + lerp(6, 10, u), 1.9, 14], [SQ + 14, lerp(6, 9.5, u), -12], 46); K.focus(camera, [SQ + 14, 9, -12], 0.03); }
              if (si === 5) { const u = seg(t, 19.2, DUR, K.ease.inOut); K.look(camera, [SQ + lerp(3, -2, u), 2.0, 23], [SQ + lerp(0, 3, u), 3.6, -12], 44); K.focus(camera, [SQ, 3, -4], 0.03); }
            }
            if (si === 4) {
              const a = seg(t, W.indep - 0.1, W.indep + 0.7, K.ease.out), bb = seg(t, W.dir - 0.4, W.dir + 0.4, K.ease.out);
              dUS.visible = t >= W.indep - 0.1; dFR.visible = t >= W.dir - 0.4;
              dUS.position.set(lerp(-30, -6.0, a), 0.05, lerp(2, 0.5, a)); dUS.rotation.y = lerp(-0.4, 0.06, a);
              dFR.position.set(lerp(30, 5.2, bb), 0.09, lerp(2, 0.0, bb)); dFR.rotation.y = lerp(0.4, -0.05, bb);
              const u = seg(t, 13.3, 19.2, K.ease.inOut);
              K.look(camera, [DK + lerp(1, -1, u), lerp(21, 17.5, u), 7], [DK, 0, 0.5], 38); K.focus(camera, [DK, 0, 0.5], 0.02);
            }
          },
        };
      },
      sound(k) {
        const { ev, rng } = C.sfx(k, 37);
        C.steps(k, rng, 0.1, 4.3, { gain: 0.06, pan: 0, dt: 0.4, f: 220 });
        ev(0.1, 'steps', 'scene:S04@0.1', 'moradores caminham para a praça');
        // multidão: murmúrio contínuo e ovação quando os braços sobem
        k.noise(4.4, { dur: 18.3, color: 'pink', filter: 'bandpass', f: 600, q: 0.5, gain: 0.014, a: 0.8, hold: 16, bus: 'amb' });
        ev(4.5, 'ambient', 'praça de Ba Dinh lotada: murmúrio da multidão', 'cama de multidão');
        const cheer = (t, d, g, reason, w, n) => { k.noise(t, { dur: d, color: 'pink', filter: 'bandpass', f: [[0, 500], [d * 0.5, 1100], [d, 600]], q: 0.5, gain: g, a: 0.25, hold: d * 0.4 }); ev(t, 'crowd', reason, n); };
        cheer(W.le - 0.02, 2.2, 0.06, 'word:lê', 'lê', 'a multidão ergue os braços e grita quando Ho Chi Minh começa a ler');
        cheer(W.c500 - 0.1, 1.6, 0.05, 'word:500', '500', 'a multidão se agita: ≈ 500 mil pessoas');
        // bandeira sobe no mastro (catraca + pano)
        for (let x = 0; x < 1.5; x += 0.09) k.noise(W.praca + x, { dur: 0.14, filter: 'bandpass', f: 700 + rng() * 900, q: 1.1, gain: 0.1, pan: 0.3 });
        k.play('whoosh', W.praca, { gain: 0.16, dur: 0.8, top: 1700, pan: 0.3 });
        ev(W.praca, 'flag', 'word:praça', 'a bandeira do Viet Minh sobe no mastro da praça');
        k.play('paper', W.indep, { gain: 0.25, pan: -0.3 }); ev(W.indep, 'paper', 'word:Independência', 'a Declaração americana desliza na mesa');
        k.play('paper', W.dir - 0.25, { gain: 0.25, pan: 0.3 }); ev(W.dir - 0.25, 'paper', 'word:Direitos', 'a declaração francesa desliza na mesa');
        cheer(W.pede - 0.02, 2.4, 0.06, 'word:pede', 'pede', 'a multidão ergue os braços quando ele pede o reconhecimento');
      },
    };
  };
})();
