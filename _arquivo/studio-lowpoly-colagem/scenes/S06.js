// scenes/S06.js: os EUA ficam do lado francês (1950–1954). Sete tomadas:
//   1) cargueiro chega ao cais de Saigon, paralelo ao cais;     2) a pasta dos Documentos do Pentágono desliza na mesa;
//   3) o guindaste iça o caixote do navio e o pousa no cais;      4) C-47 cruza o vale e lança suprimentos de paraquedas (78%);
//   5) jipe cruza o acampamento (mais de 3/4);                    6) flashes na entrevista de Eisenhower;
//   7) dominó: a primeira peça balança e cai, as vizinhas caem em sequência.
// Toda ação cai na palavra (R18); todo som leva motivo (R16). Navio na água, avião com o nariz para onde voa, jipe na estrada.
(function () {
  const LP = window.LP, { THREE, K } = window, A = window.LPA, C = window.LPC, PAL = LP.PAL, B = LP.B;
  window.LPScene = function (props) {
    const WORDS = props.words, DUR = props.durationSec, T = C.timer(WORDS, 'S06'), seg = K.seg, lerp = K.lerp;
    const W = {
      fr: T('francês'), docs: T('Documentos'), pent: T('Pentágono,'), c10: T('10'), y1950: T('1950'), y1954: T('1954,'), c78: T('78%'), custo: T('custo'),
      miller: T('Miller'), tres: T('três'), abril: T('abril'), ike: T('Eisenhower'), princ: T('princípio'), pais: T('país'), cai: T('cai,'), sete: T('7'),
    };
    const SHOTS = [
      { t0: 0, t1: 3.0, set: 'port' }, { t0: 3.0, t1: 5.8, set: 'desk' }, { t0: 5.8, t1: 10.2, set: 'port' }, { t0: 10.2, t1: 16.2, set: 'valley' },
      { t0: 16.2, t1: 21.0, set: 'camp' }, { t0: 21.0, t1: 27.0, set: 'press' }, { t0: 27.0, t1: DUR + 0.2, set: 'dom' },
    ];
    const labels = [
      { text: 'INDOCHINA FRANCESA', sub: '1950', t0: W.fr, t1: 2.9 },
      { text: 'DOCUMENTOS DO PENTÁGONO', sub: 'estudo encomendado em 1967', t0: W.pent, t1: 5.7 },
      { text: '7 DE ABRIL DE 1954', sub: 'entrevista coletiva', t0: W.abril, t1: 25.4 },
      { text: 'DWIGHT EISENHOWER', sub: 'presidente dos EUA', t0: W.ike, t1: 26.9 },
      { text: 'PRINCÍPIO DO DOMINÓ', sub: 'Eisenhower, 7 de abril de 1954', t0: W.princ, t1: 31.88 },
    ];
    const PX = 0, DX = 300, VX = 600, CP = 900, PR = 1200, DM = 1500;
    const SHIP_X = (t) => -46 + 46 * seg(t, 0, 2.7, K.ease.out);     // cargueiro entra da esquerda e encosta
    const DROPS = [12.0, 12.45, 12.9];
    const PLANE_X = (t) => lerp(-42, 46, seg(t, 10.2, 16.2));
    const FLASH = [[21.4, 0], [22.4, 2], [24.1, 4], [25.3, 1], [26.3, 3]];   // [início da rajada, fotógrafo]
    const ND = 7, DS = 1.5, DT0 = W.cai;
    return {
      id: 'vietna-lowpoly-S06', name: 'Low-Poly: os EUA do lado francês (S06)', duration: DUR,
      fonts: ['400 100px "Anton"', '800 40px "Inter"'], render: LP.RENDER,
      build(S) {
        const { scene, camera } = S;
        const rig = LP.rig(S, { center: [0, 0, 0], size: 90 });
        const rng = K.rng(61);
        // ------------------------------------------------ porto de Saigon
        const port = new THREE.Group(); scene.add(port); port.position.set(PX, 0, 0);
        const water = A.water(400, 120, { seed: 5 }); water.position.set(0, -0.02, 20); port.add(water);
        {
          const q = B(201);
          q.box(300, 2.2, 14, [0, 1.1, -23], PAL.stone, { amt: 0.55, shade: 0.08 }).box(300, 0.3, 1.2, [0, 2.3, -16.5], PAL.creamDark, { amt: 0.4 });
          for (let i = 0; i < 14; i++) q.cyl(0.35, 0.4, 0.8, 6, [-60 + i * 9, 1.3, -15.9], PAL.ink, { amt: 0.3 });
          for (let i = 0; i < 10; i++) q.box(1.4, 1.2, 1.4, [-45 + i * 10, 2.9, -26 + (i % 2) * 1.5], i % 3 ? PAL.trunk : PAL.khaki, { amt: 0.7 });
          port.add(q.mesh());
          const land = LP.ground(300, 90, [PAL.meadow, PAL.grass, PAL.stone], { seed: 9, jit: 0.3 }); land.position.set(0, 2.2, -78); port.add(land);
          for (let i = 0; i < 9; i++) { const ho = A.house({ w: 14, d: 8, h: 6 + rng() * 3, wall: i % 2 ? PAL.cream : PAL.sand, roof: PAL.brick, floors: 2, seed: 210 + i * 7, shutters: false }); ho.group.position.set(-60 + i * 16, 2.2, -38 - rng() * 6); port.add(ho.group); }
          const bk = B(202); for (let i = 0; i < 24; i++) bk.cone(2.2 + rng() * 2, 5 + rng() * 4, 6, [-100 + rng() * 200, 4.5, -48 - rng() * 30], rng() > 0.45 ? PAL.forest : PAL.meadow, { jit: 0.4, amt: 1.2 });
          port.add(bk.mesh({ cast: false }));
        }
        const ship = A.freighter({ L: 26, beam: 5, free: 1.8, draft: 1.3, hull: '#3a3f46', band: PAL.hullRed, funnel: '#8a95a0', house: PAL.cream }); port.add(ship.group);
        const wake = A.wake(26, 5); ship.group.add(wake);
        const smoke = LP.smoke(port, { n: 30, life: 3.2, color: PAL.smoke, size: 0.5, grow: 2.8, rise: 1.6, wind: [1.0, 0, 0.1], seed: 3, opacity: 0.6 });
        const flagUS = LP.flag('fr', { w: 1.4, h: 0.95, pole: 2.4 }); flagUS.position.set(-ship.L * 0.34, ship.free + 2.3, 0); ship.group.add(flagUS);
        const crane = A.crane({ h: 9, jib: 10, seed: 11 }); crane.group.position.set(-3, 2.3, -22); crane.group.rotation.y = -Math.PI / 2; port.add(crane.group);
        const crate = B(36).box(1.5, 1.3, 1.4, [0, -0.7, 0], PAL.trunk, { amt: 0.7 }).mesh(); crane.hook.add(crate);
        crane.update(0, 6.6, 9.0);
        const crates2 = new THREE.Group(); port.add(crates2);
        // ------------------------------------------------ mesa
        const dk = new THREE.Group(); scene.add(dk); dk.position.set(DX, 0, 0); dk.add(C.desk(8, { w: 52, d: 30 }));
        const pasta = C.folder('PENTÁGONO', '#b99a66'); dk.add(pasta);
        // ------------------------------------------------ vale
        const vl = new THREE.Group(); scene.add(vl); vl.position.set(VX, 0, 0);
        {
          const g = LP.ground(300, 140, [PAL.grass, PAL.meadow, PAL.forest], { seed: 15, jit: 0.15 }); g.position.set(0, 0, -30); vl.add(g);
          const b = B(71);
          for (let i = 0; i < 12; i++) b.cone(14 + rng() * 10, 12 + rng() * 14, 7, [-120 + i * 24 + rng() * 6, 6, -70 - rng() * 20], i % 2 ? PAL.forest : PAL.meadow, { jit: 1.2, amt: 1, shade: 0.1 });
          for (let i = 0; i < 40; i++) b.cone(1.6 + rng(), 4 + rng() * 2, 6, [-90 + rng() * 180, 2.2, -20 - rng() * 40], PAL.forest, { jit: 0.3, amt: 1.1 });
          b.box(300, 0.05, 5, [0, 0.04, -12], PAL.water, { amt: 0.2 });
          vl.add(b.mesh({ cast: false }));
        }
        const plane = A.c47({ seed: 21, roundel: PAL.frFlagBlue }); plane.group.scale.setScalar(0.85); vl.add(plane.group);
        const chutes = DROPS.map((t0, i) => {
          const g = new THREE.Group();
          const can = B(80 + i).ico(1.6, 1, [0, 2.6, 0], i % 2 ? PAL.white : PAL.coral, { scale: [1, 0.55, 1], amt: 0.4 }).mesh();
          const rope = new THREE.Group(); for (const [x, z] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const l = new THREE.Mesh(new THREE.BoxGeometry(0.03, 2.7, 0.03), new THREE.MeshBasicMaterial({ color: '#2f343b' })); l.position.set(x * 0.7, 1.35, z * 0.7); l.rotation.z = -x * 0.25; l.rotation.x = z * 0.25; rope.add(l); }
          const box = B(90 + i).box(1.1, 0.9, 1.1, [0, 0, 0], PAL.khakiDark, { amt: 0.5 }).mesh();
          g.add(can, rope, box); g.userData = { can, rope, t0 }; vl.add(g); return g;
        });
        // ------------------------------------------------ acampamento
        const cp = new THREE.Group(); scene.add(cp); cp.position.set(CP, 0, 0);
        {
          const g = LP.ground(260, 100, [PAL.sand, PAL.stone, PAL.creamDark], { seed: 19, jit: 0.1 }); g.position.set(0, -0.03, -20); cp.add(g);
          const b = B(75);
          b.box(200, 0.05, 6, [0, 0.03, -2], '#a58d68', { amt: 0.3 });                              // estrada de terra
          for (let i = 0; i < 6; i++) { const x = -40 + i * 16; b.box(7, 3, 4.5, [x, 1.5, -14 - (i % 2) * 3], PAL.oliveDark, { amt: 0.4 }).cone(5.2, 2.2, 4, [x, 4.1, -14 - (i % 2) * 3], PAL.olive, { amt: 0.4, rot: [0, Math.PI / 4, 0] }); }
          for (let i = 0; i < 24; i++) b.cone(2.2 + rng() * 1.6, 5 + rng() * 4, 6, [-100 + rng() * 200, 3, -40 - rng() * 20], PAL.forest, { jit: 0.3, amt: 1 });
          cp.add(b.mesh());
        }
        const jeep = A.jeep({ seed: 41, color: PAL.olive, driver: 'fr' }); cp.add(jeep.group);
        const dust = LP.smoke(cp, { n: 26, life: 1.6, color: '#c8b48c', size: 0.35, grow: 1.8, rise: 0.5, wind: [-0.5, 0, 0.1], seed: 5, opacity: 0.55 });
        const parked = A.c47({ seed: 23, roundel: PAL.frFlagBlue, gear: true }); parked.group.scale.setScalar(0.85); parked.group.position.set(14, 2.0, -26); A.face(parked.group, 1, 0); cp.add(parked.group);
        // ------------------------------------------------ entrevista
        const pr = new THREE.Group(); scene.add(pr); pr.position.set(PR, 0, 0);
        {
          const b = B(88);
          b.box(40, 0.3, 30, [0, -0.15, 0], '#8a6a4a', { amt: 0.4 }).box(14, 0.6, 6, [0, 0.3, -9], PAL.trunk, { amt: 0.4 });
          b.box(40, 9, 0.4, [0, 4.5, -13], '#3b4658', { amt: 0.3 });                                       // cortina azul
          b.box(2.6, 1.3, 1.1, [0, 1.25, -8.4], PAL.trunk, { amt: 0.4 }).cyl(0.03, 0.03, 0.7, 5, [-0.3, 2.2, -8.4], PAL.iron).box(0.5, 0.12, 0.12, [-0.3, 2.5, -8.4], PAL.iron);
          pr.add(b.mesh());
        }
        const flagUSA = LP.flag('us', { w: 2.2, h: 1.45, pole: 5.5 }); flagUSA.position.set(-5, 0.6, -11.5); flagUSA.rotation.y = Math.PI / 2; pr.add(flagUSA);
        const ike = A.soldier({ kind: 'suit', seed: 12, rifle: false }); ike.group.position.set(0, 0.6, -9.2); ike.group.rotation.y = Math.PI / 2; ike.pose(0, 0, 0); pr.add(ike.group);
        const press = [], flashes = [];
        for (let i = 0; i < 9; i++) {
          const s = A.soldier({ kind: ['suit', 'suitlight', 'civil'][i % 3], seed: 30 + i * 3, rifle: false });
          const row = i < 5 ? 0 : 1, col = i < 5 ? i : i - 5;
          s.group.position.set((col - 2) * 2.3 + row * 1.1 + (rng() - 0.5) * 0.4, 0, -1.5 + row * 2.4); s.group.rotation.y = Math.PI / 2;
          pr.add(s.group); press.push(s);
          const cam = B(40 + i).box(0.3, 0.22, 0.22, [0, 0, 0], PAL.iron).cyl(0.06, 0.08, 0.14, 6, [0.2, 0, 0], PAL.hullGrey, { rot: [0, 0, Math.PI / 2] }).mesh(); cam.position.set(0.0, 1.45, 0.0); s.group.add(cam); s.cam = cam;
          const fl = new THREE.Mesh(new THREE.IcosahedronGeometry(0.5, 1), new THREE.MeshBasicMaterial({ color: new THREE.Color('#fff6dd').multiplyScalar(4), transparent: true, opacity: 0, depthWrite: false, fog: false }));
          fl.position.set(0.35, 1.5, 0); s.group.add(fl); flashes.push(fl);
        }
        const flashLight = new THREE.PointLight('#fff1cc', 0, 40, 2); flashLight.position.set(0, 3.5, -3); pr.add(flashLight);
        // ------------------------------------------------ dominós
        const dm = new THREE.Group(); scene.add(dm); dm.position.set(DM, 0, 0); dm.add(C.desk(9, { w: 52, d: 30 }));
        const doms = [];
        const cols = [PAL.accent, PAL.teal, PAL.gold, PAL.coral, PAL.slate, PAL.hullRed, PAL.forest];
        for (let i = 0; i < ND; i++) {
          const piv = new THREE.Group(); piv.position.set(-ND * DS / 2 + i * DS + 0.25, 0.06, 0);
          const t = B(120 + i).box(0.5, 2.6, 1.5, [-0.25, 1.3, 0], cols[i], { amt: 0.2, shade: 0.04 }).box(0.52, 0.08, 1.52, [-0.25, 1.3, 0], PAL.white, { amt: 0.0 });
          for (const z of [-0.4, 0, 0.4]) t.cyl(0.13, 0.13, 0.06, 8, [0.03, 1.85, z], PAL.white, { rot: [0, 0, Math.PI / 2], amt: 0 });
          piv.add(t.mesh()); dm.add(piv); doms.push(piv);
        }
        const base = LP.makeOverlay(WORDS, labels);
        const stats = [
          [{ big: 'US$ 10 milhões', label: 'em 1950', t0: W.c10, tl: W.y1950 - 0.4, t1: 10.15, size: 100 }, 5.8, 10.3],
          [{ big: '1954', t0: W.y1954, t1: W.c78 - 0.05, size: 120 }, 10.2, 13.1],
          [{ big: '78%', top: '1954', label: 'do custo da guerra francesa', t0: W.c78, tl: W.custo, t1: 16.15, size: 140, bar: { frac: 0.78, t0: W.c78 } }, 13.0, 16.3],
          [{ big: 'MILLER CENTER', t0: W.miller, t1: W.tres - 0.05, size: 70 }, 16.2, 20.1],
          [{ big: 'mais de 3/4', label: 'Miller Center, Univ. da Virgínia', t0: W.tres - 0.02, t1: 20.95, size: 110 }, 20.0, 21.1],
        ];
        return {
          overlay(ctx, t, w, h) { base(ctx, t, w, h); for (const [o, a, b] of stats) if (t >= a && t <= b) C.statOverlay(ctx, t, w, h, o); },
          update(t) {
            let si = 0; while (si < SHOTS.length - 1 && t >= SHOTS[si].t1) si++;
            const sh = SHOTS[si];
            port.visible = sh.set === 'port'; dk.visible = sh.set === 'desk'; vl.visible = sh.set === 'valley'; cp.visible = sh.set === 'camp'; pr.visible = sh.set === 'press'; dm.visible = sh.set === 'dom';
            rig.set(sh.set === 'press' ? 'grey' : 'day'); rig.move([{ port: PX, desk: DX, valley: VX, camp: CP, press: PR, dom: DM }[sh.set], 0, 0]); rig.follow(camera.position);
            if (sh.set === 'port') {
              water.userData.update(t);
              const x = SHIP_X(t), v = (SHIP_X(t) - SHIP_X(t - 0.1)) / 0.1;
              ship.group.position.set(x, 0.04 * Math.sin(t * 1.1), -13.2); ship.group.rotation.set(0, 0, 0.012 * Math.sin(t * 0.9));
              wake.userData.update(K.clamp(v / 5, 0, 1)); flagUS.userData.update(t, 1, 0.9);
              smoke.update(t, (tt) => { const m = ship.mouths[0], xx = SHIP_X(tt); return [xx + m[0], ship.group.position.y + m[1], -13.2, tt > 0 ? 1 : 0]; });
              if (si === 0) {
                const u = seg(t, 0, 3.0, K.ease.inOut);
                K.look(camera, [lerp(-20, -10, u), lerp(5.2, 4.6, u), 12], [lerp(-18, -6, u), 2.8, -14], 42); K.focus(camera, [x, 3, -13.2], 0.04);
                crane.group.visible = false;
              } else {
                crane.group.visible = true;
                // iça em "10" (6.2–7.4), traz sobre o cais (7.4–8.9), pousa (8.9–9.8)
                const lift = seg(t, 6.2, 7.4, K.ease.inOut), swing = seg(t, 7.4, 8.9, K.ease.inOut), low = seg(t, 8.9, 9.8, K.ease.inOut);
                const drop = 6.6 - 3.25 * lift + 2.85 * low, reach = 9.0 - 5.8 * swing;
                crane.update(0.03 * Math.sin(t * 0.5), drop, reach);
                const u = seg(t, 5.8, 10.2, K.ease.inOut);
                K.look(camera, [lerp(-12, -9, u), 4.2, 12], [lerp(-5, -3, u), 4.0, -15], 44); K.focus(camera, [-3, 4, -16], 0.04);
              }
            }
            if (sh.set === 'desk') {
              const e = seg(t, 3.18, 3.88, K.ease.out);
              pasta.position.set(lerp(-26, 0.8, e), 0, lerp(2, 0.5, e)); pasta.rotation.y = lerp(-0.4, 0.05, e);
              const u = seg(t, 3.0, 5.8, K.ease.inOut); K.look(camera, [DX + 2 - 1.5 * u, 18 - 2.5 * u, 8], [DX + 0.5, 0, 0.5], 36); K.focus(camera, [DX, 0, 0.5], 0.02);
            }
            if (sh.set === 'valley') {
              const px = PLANE_X(t); plane.group.position.set(px, 9.5 + 0.2 * Math.sin(t * 1.3), -10); A.face(plane.group, 1, 0); plane.group.rotation.z = 0.03; plane.update(t);
              chutes.forEach((g) => {
                const d = g.userData, u = t - d.t0; g.visible = u >= 0;
                if (!g.visible) return;
                const x0 = PLANE_X(d.t0) - 3, fall = u < 0.45 ? 4.9 * u * u : 0.99 + 2.8 * (u - 0.45);
                const open = seg(u, 0.35, 0.85, K.ease.out);
                const y = Math.max(0.45, 8.6 - fall); g.position.set(x0 + 1.0 * u, y, -10 + 0.3 * Math.sin(u * 2));
                d.can.visible = d.rope.visible = open > 0.02; d.can.scale.setScalar(Math.max(0.05, open)); d.rope.scale.setScalar(Math.max(0.05, open));
                g.rotation.z = 0.06 * Math.sin(u * 3);
              });
              const u = seg(t, 10.2, 16.2, K.ease.inOut);
              K.look(camera, [VX + lerp(-26, 22, u), 3.4, 26], [VX + lerp(-10, 14, u), 6.2, -8], 44); K.focus(camera, [VX + lerp(-10, 14, u), 7, -10], 0.03);
            }
            if (sh.set === 'camp') {
              const d = 5.2 * (t - 16.2), x = -26 + d;
              jeep.group.position.set(x, 0, -2); A.face(jeep.group, 1, 0); jeep.update(d);
              dust.update(t, (tt) => [-26 + 5.2 * (tt - 16.2) - 1.9, 0.3, -2, tt > 16.3 ? 1 : 0]);
              const u = seg(t, 16.2, 21.0, K.ease.inOut);
              K.look(camera, [CP + lerp(-14, 6, u), 2.4, 10], [CP + lerp(-14, 8, u) + 4, 1.4, -4], 44); K.focus(camera, [CP + x, 1, -2], 0.03);
            }
            if (sh.set === 'press') {
              flagUSA.userData.update(t, 1, 0.8);
              let fl = 0, who = -1;
              for (const [t0, pi] of FLASH) for (let j = 0; j < 3; j++) { const tf = t0 + j * 0.17, dd = t - tf; if (dd >= 0 && dd < 0.14) { fl = 1 - dd / 0.14; who = (pi + j * 3) % 9; } }
              flashes.forEach((f, i) => { f.material.opacity = i === who ? fl : 0; f.scale.setScalar(1 + 2.5 * (1 - fl)); });
              flashLight.intensity = fl * 160; if (who >= 0) flashLight.position.set(press[who].group.position.x, 2.2, press[who].group.position.z + 0.3);
              press.forEach((s, i) => { const busy = FLASH.some(([t0]) => t > t0 - 0.2 && t < t0 + 0.6); s.pose(0, 0, busy ? 0.42 : 0.2); s.cam.position.y = 1.42; });
              ike.pose(0, 0, 0);
              const u = seg(t, 21.0, 27.0, K.ease.inOut); K.look(camera, [PR + lerp(-3, 2, u), 1.9, 8], [PR, 2.0, -9], 42); K.focus(camera, [PR, 2, -9], 0.03);
            }
            if (sh.set === 'dom') {
              doms.forEach((p, i) => {
                const wob = i === 0 ? 0.07 * Math.sin((t - (W.pais - 0.05)) * 18) * seg(t, W.pais - 0.05, W.pais, K.ease.out) * (1 - seg(t, W.pais + 0.28, W.cai - 0.02)) : 0;
                const ti = DT0 + i * 0.3, last = i === ND - 1, ang = last ? 1.45 : 0.62;
                const f = seg(t, ti, ti + (last ? 0.5 : 0.34), K.ease.in);
                p.rotation.z = -(ang * f) + (t < ti ? -wob : 0);
                p.position.y = 0.06 + (f > 0 && !last ? 0 : 0);
              });
              const u = seg(t, 27.0, DUR, K.ease.inOut); K.look(camera, [DM + lerp(-5, 3, u), lerp(7.5, 6.0, u), 12.5], [DM + lerp(-1, 2.5, u), 1.2, 0], 40); K.focus(camera, [DM + 1, 1.2, 0], 0.03);
            }
          },
        };
      },
      sound(k) {
        const { ev, rng } = C.sfx(k, 41);
        // 1) cargueiro: motor chegando e encosto
        k.tone(0.1, { f: [[0, 54], [1.5, 48], [2.9, 44]], type: 'sawtooth', dur: 2.9, gain: 0.05, a: 0.3, hold: 2.2, filter: 'lowpass', f2: 210, bus: 'amb', pan: -0.2 });
        k.noise(0.1, { dur: 2.9, color: 'brown', filter: 'bandpass', f: 190, q: 0.8, gain: 0.04, a: 0.4, hold: 2.2, bus: 'amb', pan: -0.2 });
        ev(0.2, 'ambient', 'motor do cargueiro chegando ao cais de Saigon', 'cama de motor');
        // 2) pasta
        k.play('paper', 3.35, { gain: 0.25, pan: 0.2 }); ev(3.35, 'paper', 'word:Documentos', 'a pasta dos Documentos do Pentágono desliza na mesa');
        // 3) guindaste: guincho ao içar, caixote no cais
        k.tone(6.2, { f: [[0, 96], [1.2, 124]], type: 'sawtooth', dur: 3.4, gain: 0.03, a: 0.2, hold: 2.8, filter: 'lowpass', f2: 700, pan: 0.3 });
        for (let x = 0; x < 3.3; x += 0.12) k.play('tock', 6.2 + x, { gain: 0.04, f: 620 + rng() * 260, pan: 0.3 });
        ev(6.25, 'crane', 'scene:S06@6.2', 'guindaste iça o caixote do navio');
        k.play('thud', 9.8, { gain: 0.3, f: 110, pan: 0.3 }); ev(9.8, 'thud', 'scene:S06@9.8', 'o caixote pousa no cais');
        // 4) avião: motores e paraquedas abrindo
        k.tone(10.2, { f: [[0, 108], [3, 124], [6, 110]], type: 'sawtooth', dur: 6, gain: 0.024, a: 0.8, hold: 4.6, filter: 'lowpass', f2: 650, bus: 'amb', pan: 0.0 });
        ev(10.3, 'ambient', 'motores do C-47 cruzando o vale', 'cama de motor do avião');
        for (const t of DROPS) k.play('swish', t + 0.4, { gain: 0.13, dur: 0.5, pan: 0.1 });
        ev(DROPS[0] + 0.3, 'chute', 'scene:S06@12.3', 'os paraquedas dos suprimentos abrem');
        // 5) jipe
        k.tone(16.2, { f: [[0, 86], [4.8, 96]], type: 'sawtooth', dur: 4.8, gain: 0.022, a: 0.4, hold: 4.0, filter: 'lowpass', f2: 520, bus: 'amb', pan: 0.0 });
        k.noise(16.2, { dur: 4.8, color: 'brown', filter: 'lowpass', f: 300, gain: 0.03, a: 0.3, hold: 4.0, bus: 'amb' });
        ev(16.3, 'engine', 'scene:S06@16.3', 'o jipe cruza o acampamento na estrada de terra');
        // 6) flashes
        k.noise(21.0, { dur: 5.9, color: 'pink', filter: 'bandpass', f: 600, q: 0.5, gain: 0.012, a: 0.6, hold: 4.6, bus: 'amb' });
        ev(21.1, 'ambient', 'sala de imprensa: murmúrio de jornalistas', 'cama de sala');
        FLASH.forEach(([t0], i) => {
          for (let j = 0; j < 3; j++) { k.play('shutter', t0 + j * 0.17, { gain: 0.2, pan: (rng() - 0.5) * 0.8 }); }
          ev(t0, 'shutter', i === 0 ? 'word:7' : i === 3 ? 'word:presidente' : 'scene:S06@' + t0.toFixed(2), 'rajada de flashes na entrevista coletiva');
        });
        // 7) dominó
        k.play('tock', W.pais, { gain: 0.1, f: 300, pan: 0 });
        for (let i = 0; i < ND; i++) k.play('tock', DT0 + i * 0.3 + (i === ND - 1 ? 0.35 : 0.28), { gain: 0.14, f: 360 + i * 25, pan: -0.3 + i * 0.1 });
        ev(DT0, 'domino', 'word:cai,', 'a primeira peça cai e as vizinhas caem em sequência');
      },
    };
  };
})();
