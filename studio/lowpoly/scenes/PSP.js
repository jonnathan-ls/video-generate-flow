// scenes/PSP.js: queda de Saigon em 15 s (teste "protocolo completo", lab/teste-protocolo/plano.md).
//   0,0–4,93  29 de abril: civis sobem ao telhado; o CH-46 decola em "evacuam".
//   4,93–8,8  30 de abril: o T-54 avança pela avenida e derruba o portão em "palácio".
//   8,8–12,8  câmera cruza o gramado até a silhueta de Minh; contador "2 dias" em "dois".
//   12,8–15   soldados do Sul deixam os fuzis no chão em "deporem as armas"; o quadro escurece.
(function () {
  const LP = window.LP, { THREE, K } = window, A = window.LPA, C = window.LPC, PAL = LP.PAL, B = LP.B;
  const seg = K.seg, lerp = K.lerp, L3 = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u), lerp(a[2], b[2], u)];

  // CH-46 Sea Knight: rotores em tandem, rampa traseira, nariz em +x
  function ch46(seed, body = '#56653f') {
    const group = new THREE.Group(), b = B(seed);
    b.box(11.5, 2.3, 2.3, [0, 1.75, 0], body, { amt: 0.4 })
      .ico(1.25, 1, [5.7, 1.55, 0], body, { scale: [1.2, 0.95, 0.95], amt: 0.4 })
      .box(0.08, 0.9, 1.7, [6.75, 2.05, 0], PAL.glass)
      .box(2.4, 1.5, 1.2, [4.2, 3.4, 0], body, { amt: 0.4 })          // pilone dianteiro (baixo)
      .box(3.2, 2.6, 1.3, [-4.6, 3.9, 0], body, { amt: 0.4 })         // pilone traseiro (alto)
      .box(0.06, 0.6, 2.32, [-5.0, 2.2, 0], '#e9e2cf');                // faixa clara da cauda
    for (const s of [1, -1]) b.box(3.0, 0.9, 0.9, [-0.6, 0.9, s * 1.55], body, { amt: 0.4 }).cyl(0.32, 0.32, 0.25, 8, [-0.6, 0.32, s * 1.6], PAL.ink, { rot: [Math.PI / 2, 0, 0] });
    b.cyl(0.25, 0.25, 0.2, 8, [4.6, 0.3, 0], PAL.ink, { rot: [Math.PI / 2, 0, 0] });
    group.add(b.mesh());
    const ramp = new THREE.Group(); ramp.position.set(-5.75, 0.6, 0); group.add(ramp);
    ramp.add(B(seed + 1).box(1.9, 0.12, 2.0, [-0.95, 0, 0], body, { amt: 0.3 }).mesh());
    const rotor = (x, y) => { const r = new THREE.Group(); r.position.set(x, y, 0); const rb = B(seed + 5 + x);
      for (let i = 0; i < 3; i++) { const a = i * 2 * Math.PI / 3; rb.box(7.6, 0.05, 0.36, [Math.cos(a) * 3.8, 0, -Math.sin(a) * 3.8], PAL.iron, { rot: [0, a, 0] }); }
      rb.cyl(0.25, 0.25, 0.3, 8, [0, 0, 0], PAL.iron); r.add(rb.mesh()); group.add(r); return r; };
    const r1 = rotor(4.2, 4.3), r2 = rotor(-4.6, 5.35);
    return { group, ramp, update(t) { r1.rotation.y = t * 21; r2.rotation.y = -t * 21 + 0.5; } };
  }

  // bandeira da República do Vietnã (amarela, três listras vermelhas)
  function rvnFlag(o) {
    const f = LP.flag('fr', o);
    const tex = K.canvasTex(512, 340, (c) => { c.fillStyle = '#f2c81e'; c.fillRect(0, 0, 512, 340); c.fillStyle = '#d0262a'; for (let i = 0; i < 3; i++) c.fillRect(0, 128 + i * 32, 512, 18); });
    f.children[1].material.map = tex; f.children[1].material.needsUpdate = true;
    return f;
  }

  window.LPScene = function (props) {
    const WORDS = props.words, DUR = props.durationSec, T = C.timer(WORDS, 'PSP');
    const W = { abril: T('abril,'), evac: T('evacuam'), no: T('No'), dia30: T('30,'), tanques: T('tanques'), palacio: T('palácio'), duong: T('Duong'), dois: T('dois'), deporem: T('deporem'), armas: T('armas.') };
    const CUT = W.no, S3 = 8.8, S4 = 12.8;
    const GATE = 140, PAL_X = 167;
    // tanque: 14 m/s; o nariz (+3,4 m) chega ao portão na palavra "palácio"; depois freia até parar no gramado
    const tankX = (t) => { const hit = GATE - 3.4; if (t <= W.palacio) return hit - 14 * (W.palacio - t); const u = Math.min(t - W.palacio, 1.6); return hit + 14 * u - 4.375 * u * u; };
    const labels = [
      { text: 'SAIGON', sub: '29 de abril', t0: W.abril - 0.6, t1: CUT - 0.35 },
      { text: '30 DE ABRIL', t0: W.dia30 - 0.25, t1: S3 - 0.2 },
      { text: 'DUONG VAN MINH', sub: 'presidente do Sul', t0: W.duong, t1: W.dois - 0.3 },
    ];
    return {
      id: 'saigon-lowpoly-PSP', name: 'Low-Poly: queda de Saigon (protocolo)', duration: DUR,
      fonts: ['400 100px "Anton"', '800 40px "Inter"'], render: LP.RENDER,
      build(S) {
        const { scene, camera } = S;
        const rig = LP.rig(S, { center: [0, 0, 0], size: 70 });
        const rng = K.rng(9);

        // ------------------------------------------------ cidade e telhado (29 de abril)
        const roof = new THREE.Group(); scene.add(roof);
        {
          const g = LP.ground(260, 260, [PAL.road, PAL.stone, PAL.sand], { seed: 4 }); g.position.set(0, -0.03, 0); roof.add(g);
          const b = B(21);
          b.box(18, 12, 14, [0, 6, 0], PAL.cream, { amt: 0.5 }).box(18.4, 0.4, 14.4, [0, 12.2, 0], PAL.creamDark)
            .box(9, 0.35, 9, [4, 14.6, 0], PAL.stone, { amt: 0.3 });                         // plataforma elevada
          for (const [x, z] of [[0, -4], [8, -4], [0, 4], [8, 4]]) b.box(0.35, 2.2, 0.35, [x, 13.4, z], PAL.iron);
          for (let i = 0; i < 8; i++) b.box(0.55, 0.12, 1.4, [-6 + i * 0.75, 12.4 + i * 0.3, -2.6], PAL.iron);   // escada até a plataforma
          b.box(5.6, 0.08, 0.08, [-3.3, 13.9, -3.3], PAL.iron, { rot: [0, 0, 0.38] });
          for (let f = 0; f < 4; f++) for (let c = 0; c < 7; c++) b.box(1.2, 1.4, 0.06, [-7.2 + c * 2.4, 1.8 + f * 2.9, 7.03], PAL.glass);
          roof.add(b.mesh());
          for (let i = 0; i < 34; i++) {
            const a = rng() * Math.PI * 2, r = 22 + rng() * 70, h = 5 + rng() * 9;
            const ho = A.house({ w: 7 + rng() * 5, d: 7 + rng() * 3, h, wall: [PAL.cream, PAL.sand, PAL.creamDark, '#c9c2b2'][i % 4], roof: PAL.brickDark, floors: Math.max(2, Math.round(h / 3)), seed: 300 + i, shutters: false });
            ho.group.position.set(Math.cos(a) * r, 0, Math.sin(a) * r - 20); roof.add(ho.group);
          }
          const tb = B(23); for (let i = 0; i < 18; i++) { const x = -60 + rng() * 120, z = 14 + rng() * 30; tb.cyl(0.2, 0.3, 3, 6, [x, 1.5, z], PAL.trunk).ico(1.8, 1, [x, 4, z], PAL.forest, { amt: 0.8 }); }
          roof.add(tb.mesh());
        }
        const heli = ch46(31); heli.group.position.set(4.2, 14.8, 0); roof.add(heli.group);
        const heli2 = ch46(37); heli2.group.scale.setScalar(0.9); roof.add(heli2.group);
        const STAIR = C.pathOf([[-11, 12.4, -2.6], [-6.3, 12.4, -2.6], [-0.7, 14.8, -2.6], [-0.4, 14.8, 0], [-1.6, 14.8, 0]]);
        const walkers = [];
        for (let i = 0; i < 7; i++) {
          const w = C.walker(STAIR, { t0: 0, v: 1.1, s0: 1.2 - i * 1.25, kind: ['civil', 'civil2', 'civil3'][i % 3], seed: 40 + i * 3 });
          roof.add(w.group); walkers.push(w);
        }
        const marine = A.soldier({ kind: 'us', seed: 71, rifle: false }); marine.group.position.set(-0.2, 14.8, -1.6); A.face(marine.group, -1, -0.4); roof.add(marine.group);

        // ------------------------------------------------ avenida, portão e palácio (30 de abril)
        const city = new THREE.Group(); scene.add(city);
        {
          const g = LP.ground(260, 200, [PAL.grass, PAL.meadow, PAL.sand], { seed: 6 }); g.position.set(140, -0.02, 0); city.add(g);
          const b = B(51);
          b.box(64, 0.05, 14, [108, 0.03, 0], PAL.road, { amt: 0.3 });
          for (let i = 0; i < 8; i++) b.box(2, 0.04, 0.22, [80 + i * 7.5, 0.06, 0], PAL.roadLine, { amt: 0.1 });
          b.box(28, 0.04, 9, [154, 0.03, 0], PAL.stone, { amt: 0.3 });                     // alameda de entrada
          // grade: muro baixo + barras, aberta só no portão (z -5..5)
          for (const s of [1, -1]) {
            b.box(0.6, 0.9, 40, [GATE, 0.45, s * 25], PAL.stone, { amt: 0.3 });
            for (let z = 5.6; z < 45; z += 0.7) b.box(0.08, 2.4, 0.08, [GATE, 1.5, s * z], PAL.iron);
            b.box(0.12, 0.1, 40, [GATE, 2.6, s * 25], PAL.iron);
            b.box(0.9, 3.2, 0.9, [GATE, 1.6, s * 5.3], PAL.stone, { amt: 0.3 });
          }
          // palácio: pódio, bloco, aletas verticais, laje saliente, sacada central, pavilhão no teto
          b.box(22, 1.6, 84, [PAL_X + 10, 0.8, 0], PAL.stone, { amt: 0.3 })
            .box(18, 13, 76, [PAL_X + 9, 8.1, 0], PAL.cream, { amt: 0.3 })
            .box(0.1, 11.4, 74, [PAL_X - 0.02, 8.3, 0], PAL.glass)
            .box(22, 0.7, 82, [PAL_X + 9, 14.9, 0], PAL.white, { amt: 0.2 })
            .box(10, 3, 24, [PAL_X + 9, 16.8, 0], PAL.cream, { amt: 0.3 })
            .box(12, 0.5, 26, [PAL_X + 9, 18.5, 0], PAL.white)
            .box(3.2, 0.35, 9, [PAL_X - 1.6, 6.9, 0], PAL.white)                            // sacada
            .box(0.06, 0.06, 9, [PAL_X - 3.15, 7.95, 0], PAL.iron);
          for (let z = -4.4; z <= 4.4; z += 0.55) b.box(0.05, 0.9, 0.05, [PAL_X - 3.15, 7.5, z], PAL.iron);
          for (let z = -37; z <= 37; z += 1.25) { if (Math.abs(z) < 4.6) continue; b.box(0.45, 11.6, 0.22, [PAL_X - 0.5, 8.3, z], PAL.white, { amt: 0.15 }); }
          b.box(1.2, 4.8, 9, [PAL_X - 0.6, 3.6, 0], PAL.white).box(0.12, 4.2, 6, [PAL_X - 0.05, 3.6, 0], PAL.glass);
          b.cyl(4, 4.2, 0.6, 12, [154, 0.3, 14], PAL.stone).cyl(3.4, 3.4, 0.1, 12, [154, 0.62, 14], PAL.water);   // fonte
          city.add(b.mesh());
          const tb = B(53);
          for (let i = 0; i < 9; i++) for (const s of [1, -1]) { const x = 78 + i * 7, z = s * 10.5; tb.cyl(0.2, 0.3, 3.4, 6, [x, 1.7, z], PAL.trunk).ico(2.2, 1, [x, 4.6, z], i % 2 ? PAL.forest : PAL.meadow, { amt: 0.8, scale: [1, 0.85, 1] }); }
          city.add(tb.mesh());
          for (let i = 0; i < 9; i++) for (const s of [1, -1]) {
            const h = 7 + rng() * 6, ho = A.house({ w: 6, d: 7, h, wall: [PAL.cream, PAL.sand, PAL.creamDark][i % 3], roof: PAL.brick, floors: Math.max(2, Math.round(h / 3)), seed: 500 + i * 2 + (s > 0 ? 1 : 0), shutters: true });
            ho.group.position.set(78 + i * 7, 0, s * 17); if (s < 0) ho.group.rotation.y = Math.PI; city.add(ho.group);
          }
        }
        // porta acesa atrás da sacada e a silhueta de Minh (preto chapado: sem rosto)
        const door = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 3.2), LP.glowMat('#ffd9a0', 1.6)); door.rotation.y = -Math.PI / 2; door.position.set(PAL_X - 0.1, 8.7, 0); city.add(door);
        const minh = A.soldier({ kind: 'suit', seed: 81, rifle: false });
        const ink = new THREE.MeshBasicMaterial({ color: '#0d0c0b' });
        minh.group.traverse((o) => { if (o.isMesh) o.material = ink; });
        minh.group.scale.setScalar(1.35); minh.group.position.set(PAL_X - 1.6, 7.07, 0.4); A.face(minh.group, -1, 0); minh.pose(0, 0, 0); city.add(minh.group);
        const flag = rvnFlag({ w: 3.0, h: 2.0, pole: 6 }); flag.position.set(PAL_X + 9, 19, 0); city.add(flag);
        // portão: duas folhas presas nas colunas (z = ±5), caem para dentro no impacto
        const leaves = [1, -1].map((s) => {
          const hinge = new THREE.Group(); hinge.position.set(GATE, 0, s * 4.9); city.add(hinge);
          const gb = B(60 + s); gb.box(0.14, 0.14, 4.8, [0, 2.9, -s * 2.4], PAL.iron).box(0.14, 0.14, 4.8, [0, 0.3, -s * 2.4], PAL.iron);
          for (let z = 0.3; z < 4.8; z += 0.45) gb.box(0.07, 2.7, 0.07, [0, 1.6, -s * z], PAL.iron);
          hinge.add(gb.mesh()); return { hinge, s };
        });
        const tank = A.tank({ seed: 51, color: '#5b6b3d' }); city.add(tank.group);
        const exhaust = LP.smoke(city, { n: 26, life: 2.2, color: '#9c968d', size: 0.35, grow: 2.4, rise: 1.0, wind: [-1.2, 0, 0.3], seed: 5, opacity: 0.6 });
        const dust = LP.smoke(city, { n: 30, life: 1.1, color: '#d8c8a6', size: 0.6, grow: 3.0, rise: 1.4, wind: [1.6, 0, 0], seed: 9, opacity: 0.7 });
        // soldados do Sul no gramado, olhando para o portão; fuzil M16 preto separado do corpo
        const guards = [];
        for (let i = 0; i < 6; i++) {
          const s = A.soldier({ kind: 'us', seed: 90 + i * 4, rifle: false }), z = -6.25 + i * 2.5;
          s.group.position.set(158.5, 0, z); A.face(s.group, -1, 0); s.pose(0, 0, 0); city.add(s.group);
          const rifle = B(95 + i).box(0.95, 0.08, 0.07, [0, 0, 0], '#1d1f22', { amt: 0.2 }).box(0.25, 0.16, 0.06, [-0.05, -0.1, 0], '#1d1f22').mesh();
          s.group.add(rifle);
          guards.push({ s, rifle, td: W.deporem + i * 0.14 });
        }

        const base = LP.makeOverlay([], labels);   // sem legenda queimada (style-guide): só rótulos de lugar, data e nome
        const camAt = (t) => {
          if (t < CUT) {
            const tt = Math.max(0, t - W.evac);
            const hp = heli.group.position;
            return { pos: [-30 + 4.3 * t, 7.5 + 2.6 * t, 31 - 1.4 * t], tgt: L3([0, 13.6, 0], [hp.x + 2, hp.y + 1, 0], K.ease.inOut(K.clamp(tt / 1.2))), fov: 40 };
          }
          const x = tankX(t);
          if (t < S3) return { pos: [x - 10, 3.0, 4.2], tgt: [x + 7, 1.6, -0.5], fov: 40 };
          if (t < S4) { const u = seg(t, S3, S4, K.ease.inOut), x8 = tankX(S3); return { pos: L3([x8 - 10, 3.0, 4.2], [150, 9.2, 7], u), tgt: L3([x8 + 7, 1.6, -0.5], [PAL_X - 1, 8.3, 0], u), fov: lerp(40, 30, u) }; }
          const u = seg(t, S4, DUR, K.ease.inOut);
          return { pos: L3([150, 9.2, 7], [150.5, 3.4, 12.5], u), tgt: L3([PAL_X - 1, 8.3, 0], [158, 1.1, -0.5], u), fov: lerp(30, 38, u) };
        };
        return {
          overlay(ctx, t, w, h) {
            base(ctx, t, w, h);
            if (t >= W.dois - 0.05) {
              const n = Math.min(2, 1 + Math.floor(seg(t, W.dois, W.dois + 0.3) * 2));
              C.statOverlay(ctx, t, w, h, { big: `${n} DIAS`, label: 'no cargo', t0: W.dois, tl: W.dois + 0.15, t1: S4 + 0.3, size: 150 });
            }
            if (t > W.armas) { ctx.fillStyle = `rgba(10,9,8,${0.82 * seg(t, W.armas, DUR, K.ease.inOut)})`; ctx.fillRect(0, 0, w, h); }   // o quadro fecha
          },
          update(t) {
            const day29 = t < CUT;
            roof.visible = day29; city.visible = !day29;
            rig.set(day29 ? 'grey' : 'day'); rig.move(day29 ? [0, 0, 0] : [150, 0, 0]);
            if (day29) {
              heli.update(t);
              const tt = Math.max(0, t - W.evac), up = K.ease.inOut(K.clamp(tt / 1.0));
              heli.group.position.set(4.2 + 5 * Math.pow(Math.max(0, tt - 0.35), 1.7), 14.8 + 4.2 * up + 2.2 * Math.max(0, tt - 0.6), 0);
              heli.group.rotation.set(0, 0, -0.14 * K.smooth(0.3, 1.1, tt) + 0.01 * Math.sin(t * 9) * up);
              heli.ramp.rotation.z = lerp(0.42, 0, K.smooth(-0.6, 0.2, tt));
              heli2.update(t + 0.3);
              heli2.group.position.set(lerp(-70, 30, t / 5), 30 + Math.sin(t) * 0.4, -60); heli2.group.rotation.z = -0.1;
              walkers.forEach((w) => w.update(t));
              marine.pose(0, 0, 0.35 + 0.25 * Math.sin(t * 5));
            } else {
              const x = tankX(t), prev = tankX(t - 0.05), moving = x - prev > 0.02;
              tank.group.position.set(x, 0, 0); tank.update(x);
              tank.group.rotation.z = 0.012 * Math.sin(t * 13) * (moving ? 1 : 0.2);
              exhaust.update(t, (tm) => { const xx = tankX(tm); return [xx - 3.1, 1.3, 0.9, tm >= CUT ? 1 : 0]; });
              dust.update(t, (tm) => [GATE + 0.5, 0.5, (K.hash(tm, 3) - 0.5) * 6, tm >= W.palacio && tm < W.palacio + 0.7 ? 1 : 0]);
              const g = seg(t, W.palacio, W.palacio + 0.55, K.ease.outBounce);
              leaves.forEach(({ hinge, s }) => { hinge.rotation.y = s * 1.2 * g; hinge.rotation.z = -1.35 * g; hinge.position.x = GATE + 0.9 * g; });
              flag.userData.update(t, 1, 1.3);
              minh.group.rotation.z = 0.015 * Math.sin(t * 1.7);
              guards.forEach(({ s, rifle, td }) => {
                const u = seg(t, td, td + 0.65, K.ease.inOut), bend = Math.sin(Math.PI * u);
                s.group.children[0].rotation.z = -0.45 * bend;
                rifle.position.set(lerp(0.32, 0.75, u), lerp(1.25, 0.06, u), lerp(0.33, 0.05, u));
                rifle.rotation.set(lerp(0, Math.PI / 2, u), 0, lerp(1.25, 0, u));
              });
            }
            const c = camAt(t);
            const shake = !day29 && t > W.palacio && t < W.palacio + 0.4 ? 0.06 * Math.sin(t * 90) * (1 - (t - W.palacio) / 0.4) : 0;
            K.look(camera, [c.pos[0], c.pos[1] + shake, c.pos[2]], c.tgt, c.fov);
            K.focus(camera, c.tgt, 0.02);
            rig.follow(camera.position);
          },
        };
      },
      sound(k) {
        const { ev, rng } = C.sfx(k, 41);
        // rotor do CH-46: pulso grave contínuo, cresce na decolagem e se afasta
        for (let x = 0.0; x < CUT; x += 0.09) {
          const up = K.clamp((x - W.evac) / 0.6), away = K.clamp((x - W.evac - 0.6) / 0.8);
          k.noise(x, { dur: 0.07, color: 'brown', filter: 'lowpass', f: 380 + 120 * up, gain: (0.05 + 0.03 * up) * (1 - 0.5 * away), a: 0.004, pan: -0.1 + 0.4 * away });
        }
        ev(0.0, 'rotor', 'scene:PSP@0', 'rotores do CH-46 girando no telhado');
        C.steps(k, rng, 0.2, 3.6, { gain: 0.035, pan: -0.3, dt: 0.46, f: 260 });
        k.noise(W.evac, { dur: 1.3, color: 'pink', filter: 'bandpass', f: [[0, 300], [1.3, 900]], q: 0.8, gain: 0.05, a: 0.4 });
        ev(W.evac, 'rotor', 'word:evacuam', 'o helicóptero decola (rotor sobe)');
        k.play('whoosh', CUT - 0.15, { gain: 0.35, dur: 0.45 });
        ev(CUT, 'whoosh', 'word:No', 'salto de 29 para 30 de abril (F3)');
        // motor e esteiras do tanque
        for (let x = CUT + 0.1; x < W.palacio + 1.6; x += 0.11) k.noise(x, { dur: 0.1, color: 'brown', filter: 'lowpass', f: 260, gain: 0.045 * (1 - K.clamp((x - W.palacio - 0.6) / 1.0) * 0.8), a: 0.01, pan: 0.15 });
        k.noise(CUT + 0.1, { dur: W.palacio + 1.5 - CUT, color: 'brown', filter: 'bandpass', f: 120, q: 0.7, gain: 0.03, a: 0.5, hold: W.palacio - CUT, bus: 'amb' });
        ev(W.tanques, 'engine', 'word:tanques', 'motor e esteiras do T-54 na avenida');
        k.play('impact', W.palacio, { gain: 0.7 });
        for (let i = 0; i < 4; i++) k.play('tock', W.palacio + 0.05 + i * 0.09, { gain: 0.12, f: 900 + rng() * 300 });
        ev(W.palacio, 'impact', 'word:palácio', 'o tanque derruba o portão (visual: tremor)');
        k.noise(W.palacio + 1.4, { dur: DUR - W.palacio - 1.4, color: 'pink', filter: 'lowpass', f: 600, gain: 0.012, a: 0.6, hold: 3, bus: 'amb' });
        ev(9.4, 'ambient', 'scene:PSP@9.4', 'vento e bandeira no gramado do palácio');
        k.play('swish', W.duong - 0.05, { gain: 0.3 });
        ev(W.duong, 'label', 'word:Duong', 'entra o rótulo com o nome');
        k.play('count', W.dois, { gain: 0.6 }); k.play('count', W.dois + 0.15, { gain: 0.6 });
        ev(W.dois, 'count', 'word:dois', 'contador 2 dias no cargo');
        for (let i = 0; i < 6; i++) k.play('thud', W.deporem + i * 0.14 + 0.55, { gain: 0.12, f: 180 + rng() * 40 });
        ev(W.deporem + 0.2, 'thud', 'word:deporem', 'fuzis tocam o chão, um após o outro');
        ev(W.armas, 'silence', 'word:armas', 'o som cai com o quadro escurecendo (F10)');
      },
    };
  };
})();
