// scenes/S03.js: "a história começa vinte anos antes". Três tomadas:
//   1) Hanói, 1945: moradores caminham com bandeiras do Viet Minh pela avenida (passada presa à distância);
//   2) Saigon, 1975: helicóptero cruza o céu da cidade (nariz para onde voa, pás girando);
//   3) baía do Rio, 1965: a bandeira do Brasil bate ao vento no mastro (stat BRASIL na palavra).
(function () {
  const LP = window.LP, { THREE, K } = window, A = window.LPA, C = window.LPC, PAL = LP.PAL, B = LP.B;
  window.LPScene = function (props) {
    const WORDS = props.words, DUR = props.durationSec, T = C.timer(WORDS, 'S03'), seg = K.seg, lerp = K.lerp;
    const W = { hist: T('história'), hanoi: T('Hanói,'), saigon: T('Saigon.'), brasil: T('Brasil.') };
    const SHOTS = [{ t0: 0, t1: 4.2, set: 'hanoi' }, { t0: 4.2, t1: 7.2, set: 'saigon' }, { t0: 7.2, t1: DUR + 0.2, set: 'rio' }];
    const HX = 0, SX = 300, RX = 600;
    const labels = [{ text: 'SAIGON', sub: '1975', t0: W.saigon, t1: 7.1 }];
    return {
      id: 'vietna-lowpoly-S03', name: 'Low-Poly: a história começa (S03)', duration: DUR,
      fonts: ['400 100px "Anton"', '800 40px "Inter"'], render: LP.RENDER,
      build(S) {
        const { scene, camera } = S;
        const rig = LP.rig(S, { center: [0, 0, 0], size: 80 });
        const rng = K.rng(5);
        // ------------------------------------------------ Hanói 1945: avenida
        const hanoi = new THREE.Group(); scene.add(hanoi); hanoi.position.set(HX, 0, 0);
        {
          const g = LP.ground(160, 70, [PAL.sand, PAL.stone, PAL.creamDark], { seed: 3, jit: 0.1 }); g.position.set(0, -0.03, -6); hanoi.add(g);
          const b = B(11); b.box(160, 0.05, 9, [0, 0.03, -1], PAL.road, { amt: 0.3 });
          for (let i = 0; i < 14; i++) b.box(1.3, 0.04, 0.2, [-60 + i * 9, 0.06, -1], PAL.roadLine, { amt: 0.1 });
          hanoi.add(b.mesh({ cast: false }));
          for (let i = 0; i < 12; i++) for (const s of [-1, 1]) {
            const ho = A.house({ w: 8 + rng() * 3, d: 7, h: 6 + rng() * 3, wall: [PAL.cream, PAL.sand, PAL.creamDark, '#d6b98c'][i % 4], roof: PAL.brick, floors: 2 + (i % 2), seed: 700 + i * 3 + (s > 0 ? 1 : 0), shutters: true });
            ho.group.position.set(-52 + i * 10.5, 0, s > 0 ? -10.5 : 15); if (s < 0) ho.group.rotation.y = Math.PI; hanoi.add(ho.group);
          }
          const tb = B(13); for (let i = 0; i < 16; i++) { const x = -56 + i * 8, z = -5.6; tb.cyl(0.14, 0.2, 3.2, 6, [x, 1.6, z], PAL.trunk).ico(1.3, 1, [x, 3.8, z], PAL.forest, { amt: 0.8, scale: [1, 0.8, 1] }); }
          hanoi.add(tb.mesh());
        }
        const walkers = [], WP = C.pathOf([[-34, 0, -1.4], [40, 0, -1.4]]);
        for (let i = 0; i < 12; i++) {
          const lane = (i % 3) - 1, fl = i % 2 === 0 ? C.handFlag('vm', i) : null;
          const p = C.pathOf([[-34, 0, -1.4 + lane * 1.2 + (rng() - 0.5) * 0.4], [40, 0, -1.4 + lane * 1.2]]);
          const w = C.walker(p, { t0: 0, v: 1.25 + (i % 3) * 0.05, s0: 31 + i * 1.3 + rng() * 0.6, kind: ['civil', 'civil2', 'civil3'][i % 3], seed: 20 + i * 3, flag: fl });
          if (fl) w.flag = fl; hanoi.add(w.group); walkers.push(w);
        }
        const vmFlag = LP.flag('vm', { w: 1.5, h: 1.0, pole: 4.2 }); vmFlag.position.set(10, 0, 5.4); hanoi.add(vmFlag);
        // ------------------------------------------------ Saigon 1975: céu e prédios
        const sg = new THREE.Group(); scene.add(sg); sg.position.set(SX, 0, 0);
        {
          const g = LP.ground(220, 90, [PAL.road, PAL.stone, PAL.sand], { seed: 9 }); g.position.set(0, -0.03, -20); sg.add(g);
          for (let i = 0; i < 16; i++) for (const row of [0, 1]) {
            const h = 5 + rng() * 6; const ho = A.house({ w: 8 + rng() * 4, d: 8, h, wall: [PAL.cream, PAL.sand, PAL.creamDark, '#c9c2b2'][(i + row) % 4], roof: PAL.brickDark, floors: Math.max(2, Math.round(h / 3)), seed: 800 + i * 5 + row, shutters: false });
            ho.group.position.set(-60 + i * 8.5 + row * 4, 0, -12 - row * 14); sg.add(ho.group);
          }
        }
        const heli = A.heli({ seed: 31, body: '#4c5a3c' }); sg.add(heli.group);
        // ------------------------------------------------ baía do Rio 1965
        const rio = new THREE.Group(); scene.add(rio); rio.position.set(RX, 0, 0);
        {
          const wt = A.water(260, 120, { seed: 7 }); wt.position.set(0, -0.02, -30); rio.add(wt); rio.userData.water = wt;
          const b = B(31);
          b.box(30, 1.2, 12, [-4, 0.6, 4], PAL.stone, { amt: 0.5 });                       // cais de pedra
          b.cone(20, 26, 7, [-5, 13, -70], PAL.stone, { jit: 1.3, amt: 0.8, shade: 0.1 });  // Pão de Açúcar
          b.cone(26, 20, 7, [38, 10, -95], PAL.forest, { jit: 1.5, amt: 0.9 });
          b.cone(30, 34, 7, [-60, 17, -110], PAL.forest, { jit: 1.5, amt: 0.9 });
          for (let i = 0; i < 14; i++) b.box(5 + rng() * 5, 2 + rng() * 3, 4, [-60 + i * 9, 1.2, -52 - rng() * 12], [PAL.cream, PAL.sand, PAL.coral][i % 3], { amt: 0.8 });
          rio.add(b.mesh());
        }
        const flagBR = LP.flag('br', { w: 3.2, h: 2.24, pole: 5.6 }); flagBR.position.set(3.6, 1.2, 4.2); rio.add(flagBR);
        const boat = A.steamer({ L: 16, beam: 4, free: 1.8, funnels: 1, holds: 2, hull: '#3f4a52', band: PAL.hullRed, funnel: '#a7432f' }); boat.group.position.set(-20, 0, -24); rio.add(boat.group);

        const base = LP.makeOverlay(WORDS, labels);
        const bigOv = { big: 'BRASIL', label: '1965', t0: W.brasil, tl: W.brasil + 0.25, t1: DUR, size: 150 };
        return {
          overlay(ctx, t, w, h) {
            base(ctx, t, w, h);
            C.dateOverlay(ctx, t, w, h, { top: 'HANÓI', big: '1945', t0: W.hist, tBig: 0.9, t1: 4.1 });
            if (t > 7.2) C.statOverlay(ctx, t, w, h, bigOv);
          },
          update(t) {
            let si = 0; while (si < SHOTS.length - 1 && t >= SHOTS[si].t1) si++;
            const sh = SHOTS[si];
            hanoi.visible = sh.set === 'hanoi'; sg.visible = sh.set === 'saigon'; rio.visible = sh.set === 'rio';
            rig.set(sh.set === 'saigon' ? 'grey' : 'day');
            rig.move([{ hanoi: HX, saigon: SX, rio: RX }[sh.set], 0, 0]); rig.follow(camera.position);
            if (si === 0) {
              walkers.forEach((w) => { w.update(t); if (w.flag) w.flag.userData.update(t + w.group.id, 1, 1.4); });
              vmFlag.userData.update(t, 1, 1);
              const cx = -1.0 + 1.15 * t;
              K.look(camera, [cx - 2, 1.8, 6.5], [cx + 5, 1.3, -1.4], 40);
              K.focus(camera, [cx + 4, 1.3, -1.4], 0.03);
            }
            if (si === 1) {
              const u = seg(t, 4.2, 7.2);
              heli.group.position.set(lerp(-34, 34, u), lerp(10, 9, u), 2); heli.group.scale.setScalar(1.3);
              A.face(heli.group, 1, 0); heli.group.rotation.z = -0.07; heli.update(t, 1);
              K.look(camera, [SX + lerp(-16, 12, u), 2.4, 20], [SX + lerp(-26, 26, u) * 0.8, 8.4, 0], 44);
              K.focus(camera, [SX + heli.group.position.x, 12, -4], 0.02);
            }
            if (si === 2) {
              rio.userData.water && rio.userData.water.userData.update(t);
              flagBR.userData.update(t, 1, 1.7);
              const u = seg(t, 7.2, DUR, K.ease.inOut);
              boat.group.position.x = -20 + 3.2 * (t - 7.2); boat.group.rotation.y = Math.PI * 0 + 0;
              K.look(camera, [RX + lerp(-3.5, -1.5, u), 2.6, 15], [RX + lerp(1, 2.6, u), 4.0, -6], 46);
              K.focus(camera, [RX + 3.6, 5.2, 4.2], 0.03);
            }
          },
        };
      },
      sound(k) {
        const { ev, rng } = C.sfx(k, 35);
        C.steps(k, rng, 0.1, 4.1, { gain: 0.06, pan: 0.0, dt: 0.4, f: 220 });
        ev(0.1, 'steps', 'scene:S03@0.1', 'moradores de Hanói caminham com bandeiras');
        k.noise(0.1, { dur: 4, color: 'pink', filter: 'bandpass', f: 500, q: 0.6, gain: 0.012, a: 0.6, hold: 3, bus: 'amb' });
        ev(0.3, 'ambient', 'rua movimentada de Hanói: murmúrio distante', 'cama de rua');
        // helicóptero: pás batendo (pulso grave) com aproximação
        for (let x = 4.2; x < 7.2; x += 0.085) k.noise(x, { dur: 0.06, color: 'brown', filter: 'lowpass', f: 420, gain: 0.05 + 0.04 * Math.sin(Math.PI * (x - 4.2) / 3), a: 0.004, pan: -0.5 + (x - 4.2) / 3 });
        ev(4.2, 'rotor', 'scene:S03@4.2', 'pás do helicóptero sobre Saigon');
        // bandeira ao vento
        for (let x = 7.3; x < DUR - 0.2; x += 0.13) k.noise(x, { dur: 0.14, filter: 'bandpass', f: 600 + rng() * 900, q: 1.1, gain: 0.05, pan: 0.2 });
        k.noise(7.2, { dur: 2.7, color: 'pink', filter: 'lowpass', f: 500, gain: 0.02, a: 0.5, hold: 2, bus: 'amb' });
        ev(7.3, 'flag', 'scene:S03@7.3', 'a bandeira do Brasil bate ao vento na baía do Rio');
      },
    };
  };
})();
