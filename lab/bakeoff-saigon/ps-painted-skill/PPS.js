// PPS.js: queda de Saigon (15 s) no estilo Painted, pela skill estilo-painted. Direção: direcao.md (nesta pasta).
// Mundo e tempos herdados de studio/lowpoly/scenes/PSK.js; o look (luz, pincelada no material, Kuwahara, tela de linho) é daqui.
// Mundo único ao longo de +x: heliponto (x≈0) → avenida (z=0) → grade e portão (x=70) → palácio (x≈88, frente para −x).
(function () {
  const LP = window.LP, { THREE, K } = window, A = window.LPA, C = window.LPC, PAL = LP.PAL, B = LP.B;
  window.LPScene = function (props) {
    const WORDS = props.words, DUR = props.durationSec, T = C.timer(WORDS, 'PPS'), seg = K.seg, lerp = K.lerp;
    const W = { heli: T('helicópteros'), lift: T('evacuam'), no: T('No'), tanques: T('tanques'), hit: T('palácio'), duong: T('Duong'), dois: T('dois'), deporem: T('deporem'), armas: T('armas.') };
    const ROOF = 7, PADY = 8.4, GATE_X = 70, PALX = 88;
    const tankX = (t) => {
      if (t < 4.9) return 30;
      if (t < W.hit) return 30 + 13 * (t - 4.9);
      const x0 = 30 + 13 * (W.hit - 4.9), Tb = 0.9, u = Math.min(t - W.hit, Tb);
      return x0 + 13 * u - (13 / (2 * Tb)) * u * u;               // freia até parar 0,9 s depois do portão
    };
    const labels = [{ text: 'Saigon', sub: '29 de abril', t0: 0.25, t1: 4.6 }, { text: '30 de abril', t0: W.no, t1: 8.6 }];
    const ease = K.ease.inOut;
    return {
      id: 'saigon-painted-PPS', name: 'Painted: queda de Saigon (skill)', duration: DUR,
      fonts: ['400 100px "Anton"', '800 40px "Inter"'], render: Object.assign({}, LP.RENDER, { samples: 24, tone: 'neutral', bloom: 0.5, bloomThreshold: 1.05, vignette: 0, grain: 0, saturation: 1.12, contrast: 1.04, fov: 34, background: '#f0a878' }),
      build(S) {
        const { scene, camera } = S;
        LP.MODES.painted = { sun: '#ffc27c', sunP: 4.4, sky: '#7c74c8', skyP: 1.15, env: 0.5, top: '#3f72c0', pale: '#8f96cc', haze: '#d9a59e', fog: [70, 300] };
        Object.assign(PAL, { meadow: '#5f8a36', grass: '#a3a83a', forest: '#2f6b3c', roof: '#a5532f', brickDark: '#a5532f', sand: '#e6c79c', coral: '#c8724a', teal: '#5d7f8a' });
        const rig = LP.rig(S, { center: [45, 0, 0], size: 120 });
        PAINT.material(LP.MAT);
        PAINT.filters(S);
        const rng = K.rng(9);
        // ------------------------------------------------ chão, avenida, cidade
        const g = LP.ground(260, 160, ['#5f8a36', '#6b8f3c', '#57803a'], { seed: 4, jit: 0.04 }); g.position.set(45, -0.03, -10); scene.add(g);
        const b = B(21);
        b.box(120, 0.06, 8, [30, 0.03, 0], PAL.road, { amt: 0.2 });
        for (let i = 0; i < 20; i++) b.box(2, 0.04, 0.22, [-25 + i * 6, 0.07, 0], PAL.roadLine, { amt: 0.05 });
        b.box(120, 0.12, 1.4, [30, 0.06, 4.7], PAL.stone, { amt: 0.2 }).box(120, 0.12, 1.4, [30, 0.06, -4.7], PAL.stone, { amt: 0.2 });
        scene.add(b.mesh({ cast: false }));
        for (let i = 0; i < 11; i++) for (const s of [-1, 1]) {
          if (s < 0 && i < 2) continue;
          const h = 5 + rng() * 5, ho = A.house({ w: 7 + rng() * 3, d: 7, h, wall: [PAL.cream, PAL.sand, PAL.creamDark, PAL.coral, PAL.teal][(i + (s > 0 ? 1 : 3)) % 5], roof: PAL.brickDark, floors: Math.max(2, Math.round(h / 3)), seed: 300 + i * 2 + (s > 0 ? 1 : 0) });
          ho.group.position.set(-6 + i * 7.5, 0, s > 0 ? 24 : -11); if (s > 0) ho.group.rotation.y = Math.PI; scene.add(ho.group);
        }
        const tb = B(23);
        for (let i = 0; i < 40; i++) { const x = -30 + rng() * 150, z = -28 - rng() * 40; tb.cyl(0.18, 0.25, 2.6, 6, [x, 1.3, z], PAL.trunk).ico(1.4 + rng(), 1, [x, 3.4, z], PAL.forest, { amt: 0.8 }); }
        for (let i = 0; i < 8; i++) { const x = 8 + i * 7.5, z = -6.4; tb.cyl(0.12, 0.16, 2.2, 6, [x, 1.1, z], PAL.trunk).ico(1.0, 1, [x, 2.9, z], PAL.meadow, { amt: 0.7 }); }
        scene.add(tb.mesh());
        // ------------------------------------------------ prédio com heliponto (29 de abril)
        const hb = B(31);
        hb.box(12, ROOF, 10, [0, ROOF / 2, -7], PAL.creamDark, { amt: 0.3 });
        for (let f = 0; f < 2; f++) for (let i = 0; i < 4; i++) hb.box(1.3, 1.2, 0.08, [-4.2 + i * 2.8, 2 + f * 3, -1.96], PAL.glass);
        hb.box(7, 1.4, 6, [1.5, PADY - 0.7, -6.5], PAL.stone, { amt: 0.3 });                 // plataforma do heliponto
        hb.cyl(2.6, 2.6, 0.04, 16, [1.5, PADY + 0.02, -6.5], PAL.iron);
        for (let i = 0; i < 6; i++) hb.box(0.9, 0.22, 1.2, [-3.6 + i * 0.6, ROOF + 0.11 + i * 0.235, -3.0], PAL.stone, { amt: 0.2 }); // escada até a plataforma
        hb.box(0.06, 1.0, 0.06, [-4, ROOF + 0.5, -2.35], PAL.iron).box(4, 0.06, 0.06, [-1.9, ROOF + 1.6, -2.35], PAL.iron, { rot: [0, 0, 0.34] });
        scene.add(hb.mesh());
        const heli = A.heli({ seed: 31, body: '#55653f' }); heli.group.scale.setScalar(0.95); scene.add(heli.group);
        const heli2 = A.heli({ seed: 37, body: '#4d5c3a' }); heli2.group.scale.setScalar(0.9); scene.add(heli2.group);
        const stair = C.pathOf([[-6.2, ROOF, -3.0], [-3.9, ROOF, -3.0], [-0.9, PADY, -3.0], [0.4, PADY, -4.6]]);
        const civ = [1.7, 2.4, 3.1].map((arr, i) => C.walker(stair, { t0: 0, v: 1.25, s0: stair.len - 1.25 * arr, kind: ['civil', 'civil2', 'civil3'][i], seed: 50 + i * 4 }));
        civ.forEach((w) => scene.add(w.group));
        const marine = A.soldier({ kind: 'us', seed: 61, rifle: true }); marine.group.position.set(-0.6, PADY, -4.9); A.face(marine.group, 1, 1); scene.add(marine.group);
        // ------------------------------------------------ tanque (30 de abril)
        const tank = A.tank({ seed: 51, color: '#5f6d3c' }); scene.add(tank.group);
        const dust = LP.smoke(scene, { n: 24, life: 1.1, color: PAL.sand, size: 0.28, grow: 1.5, rise: 0.6, wind: [-1.6, 0, 0.3], seed: 5, opacity: 0.35 });
        const hitDust = LP.smoke(scene, { n: 20, life: 1.4, color: PAL.smoke, size: 0.6, grow: 2.6, rise: 1.4, wind: [1.2, 0, 0.6], seed: 7, opacity: 0.6 });
        // ------------------------------------------------ grade, portão e palácio
        const fb = B(41);
        for (const s of [-1, 1]) {
          fb.box(0.4, 0.8, 22, [GATE_X, 0.4, s * 15], PAL.cream, { amt: 0.2 }).box(0.6, 2.8, 0.6, [GATE_X, 1.4, s * 4.2], PAL.creamDark);
          for (let i = 0; i < 18; i++) fb.box(0.08, 2.0, 0.08, [GATE_X, 1.8, s * (5.4 + i * 1.2)], PAL.iron);
        }
        scene.add(fb.mesh());
        const panels = [1, -1].map((s) => {
          const pv = new THREE.Group(); pv.position.set(GATE_X, 0, s * 3.9);
          const pb = B(43 + s); pb.box(0.12, 2.2, 3.9, [0, 1.25, -s * 1.95], PAL.iron, { amt: 0.2 });
          for (let i = 0; i < 6; i++) pb.box(0.06, 2.0, 0.06, [0.05, 1.25, -s * (0.3 + i * 0.65)], '#c9a23a');
          pv.add(pb.mesh()); scene.add(pv); return { pv, s };
        });
        const pal = B(47), PZ = 0;
        pal.box(4, 0.9, 34, [PALX - 3.6, 0.45, PZ], PAL.stone, { amt: 0.2 });                  // escadaria
        pal.box(2, 0.45, 34, [PALX - 5.4, 0.22, PZ], PAL.stone, { amt: 0.2 });
        pal.box(10, 10, 30, [PALX + 3, 5, PZ], PAL.cream, { amt: 0.3 });
        pal.box(11, 0.5, 32, [PALX + 3, 10.25, PZ], PAL.white).box(11, 0.4, 32, [PALX + 3, 4.1, PZ], PAL.white);
        for (let i = 0; i < 22; i++) pal.box(0.9, 5.4, 0.22, [PALX - 2.25, 7.1, PZ - 13.5 + i * 1.28], PAL.white, { amt: 0.1 }); // aletas
        for (let i = 0; i < 12; i++) pal.box(0.08, 2.6, 1.6, [PALX - 2.05, 2.2, PZ - 13 + i * 2.35], PAL.glass);
        scene.add(pal.mesh());
        const pole = B(49).cyl(0.07, 0.07, 6, 6, [PALX + 3, 13.3, PZ], PAL.iron).mesh(); scene.add(pole);
        const flagTex = K.canvasTex(256, 170, (c) => { c.fillStyle = '#f5c91e'; c.fillRect(0, 0, 256, 170); c.fillStyle = '#d02a2a'; for (let i = 0; i < 3; i++) c.fillRect(0, 62 + i * 18, 256, 10); });
        const flag = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 1.7, 12, 1), new THREE.MeshStandardMaterial({ map: flagTex, side: THREE.DoubleSide, roughness: 0.9 }));
        flag.position.set(PALX + 3, 15.3, PZ + 1.3); flag.rotation.y = Math.PI / 2; scene.add(flag);
        const flagBase = flag.geometry.attributes.position.array.slice();
        const minh = A.soldier({ kind: 'suit', seed: 71, rifle: false, scale: 1.05 }); minh.group.position.set(PALX - 3.0, 0.9, 1.2); A.face(minh.group, -1, 0); minh.pose(0, 0, 0); scene.add(minh.group);
        const aide = A.soldier({ kind: 'suitlight', seed: 73, rifle: false }); aide.group.position.set(PALX - 2.6, 0.9, 2.6); A.face(aide.group, -1, -0.2); aide.pose(0, 0, 0); scene.add(aide.group);
        const SOL = [5.0, 6.3, 7.6].map((z, i) => {
          const s = A.soldier({ kind: 'us', seed: 80 + i * 3, rifle: false }); s.group.position.set(PALX - 7.2, 0, z); A.face(s.group, -1, -0.15); s.pose(0, 0, 0); scene.add(s.group);
          const r = B(90 + i).box(0.9, 0.07, 0.07, [0, 0, 0], PAL.iron, { amt: 0.2 }).box(0.25, 0.12, 0.06, [-0.35, -0.06, 0], PAL.trunk).mesh();
          scene.add(r); return { s, r, z, t0: W.deporem + i * 0.26 };
        });
        
        const minhPos = [PALX - 3.0, 3.0, 1.2];
        return {
          overlay(ctx, t, w, h) {
            for (const L of labels) PAINT.ink(ctx, t, w, h, L.text, L.sub, L.t0, L.t1);
            PAINT.ink(ctx, t, w, h, 'Duong Van Minh', 'presidente do Sul', W.duong, 12.0);
            PAINT.ink(ctx, t, w, h, '2 dias', 'no cargo', W.dois, 13.4, true);
            const f = 0.8 * seg(t, 14.4, 15.0);
            if (f > 0) { ctx.fillStyle = `rgba(32,22,40,${f})`; ctx.fillRect(0, 0, w, h); }
          },
          update(t) {
            rig.set('painted'); rig.follow(camera.position);
            // helicóptero: pousado, decola em "evacuam" de nariz para +x
            const u = Math.max(0, t - W.lift), up = Math.min(u, 0.6);
            heli.group.position.set(1.5 + 2.2 * u * u, PADY + 0.05 + 1.6 * up + 3.2 * Math.max(0, u - 0.4) ** 1.3, -6.5 + 0.6 * u);
            A.face(heli.group, 1, -0.1); heli.group.rotation.z = -0.18 * K.clamp(u / 0.8); heli.update(t, 1);
            heli.group.visible = t < 7;
            heli2.group.position.set(-34 + 6 * t, 16 + Math.sin(t) * 0.3, -32); A.face(heli2.group, 1, 0); heli2.group.rotation.z = -0.12; heli2.update(t + 0.3, 1);
            heli2.group.visible = t < 7;
            civ.forEach((c) => c.update(t));
            marine.pose(0, 0, t > 0.8 && t < 3.3 ? 0.6 + 0.4 * Math.sin(t * 7) : 0);
            // tanque
            const tx = tankX(t); tank.group.position.set(tx, 0, 0); A.face(tank.group, 1, 0); tank.update(tx);
            tank.group.visible = t > 4.4;
            const moving = t > 4.9 && t < W.hit + 0.9;
            dust.update(t, () => [tx - 3, 0.4, 0, moving ? 1 : 0]);
            hitDust.update(t, () => [GATE_X + 1, 0.6, 0, t > W.hit && t < W.hit + 0.7 ? 1 : 0]);
            for (const p of panels) { const v = ease(seg(t, W.hit, W.hit + 0.7)); p.pv.rotation.y = -p.s * 0.9 * v; p.pv.rotation.z = -1.45 * v; }
            // bandeira ao vento
            const pa = flag.geometry.attributes.position;
            for (let i = 0; i < pa.count; i++) { const x = flagBase[i * 3] + 1.3; pa.array[i * 3 + 2] = Math.sin(x * 2.2 - t * 6) * 0.12 * x; }
            pa.needsUpdate = true;
            // fuzis: das mãos para o chão
            for (const q of SOL) {
              const v = ease(seg(t, q.t0, q.t0 + 0.45)), bend = Math.sin(Math.PI * seg(t, q.t0 - 0.1, q.t0 + 0.7));
              q.s.group.rotation.z = 0.35 * bend;
              q.r.position.set(PALX - 7.2 - 0.45 - 0.5 * v, lerp(1.0, 0.05, v), q.z + 0.1);
              q.r.rotation.set(0, 0.2, lerp(-1.25, 0, v));
            }
            // câmera: um voo contínuo em +x
            const A1 = { p: [lerp(-15, -8, seg(t, 0, 3.5)), 14.5, 14], q: [1.5, PADY, -6] };
            const hp = heli.group.position, fA = ease(seg(t, 3.3, 4.6));
            const camA = { p: [A1.p[0] + fA * (hp.x - 6), 14.5 + fA * 1.5, 14 + fA * 2], q: [lerp(A1.q[0], hp.x + 2, fA), lerp(A1.q[1], hp.y, fA), lerp(-6, hp.z, fA)] };
            const tc = Math.min(tx, GATE_X + 4);
            const camB = { p: [tc - 10, 4.6, 12], q: [tc + 7, 1.3, -0.5] };
            const fC = ease(seg(t, 8.0, 10.2)), fD = ease(seg(t, 12.6, 14.2));
            const camC = { p: [lerp(tc - 10, PALX - 16, fC), lerp(4.6, 4.2, fC), lerp(12, 15, fC)], q: [lerp(tc + 7, PALX - 3, fC), lerp(1.3, 2.2, fC), lerp(-0.5, 2, fC)] };
            const camD = { p: [lerp(PALX - 16, PALX - 13, fD), lerp(4.2, 2.3, fD), lerp(15, 13.5, fD)], q: [lerp(PALX - 3, PALX - 7.4, fD), lerp(2.2, 0.7, fD), lerp(2, 6.3, fD)] };
            const mix = (a, b2, f) => ({ p: a.p.map((v, i) => lerp(v, b2.p[i], f)), q: a.q.map((v, i) => lerp(v, b2.q[i], f)) });
            let cam = mix(camA, camB, ease(seg(t, 4.5, 5.6)));
            if (t > 8.0) cam = camC;
            if (t > 12.6) cam = camD;
            if (t > 10.2 && t <= 12.6) { const d = 0.35 * (t - 10.2); cam = { p: [cam.p[0] + d, cam.p[1], cam.p[2] - d * 0.4], q: cam.q }; }
            if (t > 12.6) { const d = 0.35 * 2.4; cam = { p: [cam.p[0] + d * (1 - fD), cam.p[1], cam.p[2] - d * 0.4 * (1 - fD)], q: cam.q }; }
            K.look(camera, cam.p, cam.q, t < 4.6 ? 38 : 40);
            K.focus(camera, cam.q, 0.02);
          },
        };
      },
      sound(k) {
        const { ev, rng } = C.sfx(k, 41);
        k.noise(0.05, { dur: 14.6, color: 'pink', filter: 'lowpass', f: 700, gain: 0.012, a: 0.6, hold: 13, bus: 'amb' });
        ev(0.05, 'ambient', 'scene:PPS@0', 'cama de cidade e vento, baixa');
        for (let x = 0.1; x < 6.2; x += 0.09) { const near = x < W.lift ? 1 : Math.max(0, 1 - (x - W.lift) / 2.6); k.noise(x, { dur: 0.06, color: 'brown', filter: 'lowpass', f: 380, gain: 0.03 + 0.05 * near, a: 0.004, pan: x < W.lift ? -0.2 : -0.2 + (x - W.lift) * 0.3 }); }
        ev(0.1, 'rotor', 'scene:PPS@0.1', 'pás do CH-46 batendo no telhado');
        C.steps(k, rng, 1.2, 3.2, { gain: 0.05, dt: 0.36, f: 260 });
        ev(1.2, 'steps', 'scene:PPS@1.2', 'civis subindo a escada do heliponto');
        k.noise(W.lift, { dur: 1.6, color: 'brown', filter: 'bandpass', f: 220, q: 0.7, gain: 0.05, a: 0.3, hold: 0.6 });
        ev(W.lift, 'rotor', 'word:evacuam', 'o helicóptero decola: rotor sobe de força');
        k.play('whoosh', W.no, { gain: 0.35, pan: 0.3 });
        ev(W.no, 'whoosh', 'word:No', 'salto de 29 para 30 de abril, câmera desce para a avenida');
        k.noise(5.0, { dur: 3.9, color: 'brown', filter: 'lowpass', f: 160, gain: 0.05, a: 0.6, hold: 2.9 });
        for (let x = 5.1; x < W.hit + 0.8; x += 0.16) k.play('tock', x, { gain: 0.03, f: 120 + rng() * 40, pan: 0.1 });
        ev(W.tanques, 'engine', 'word:tanques', 'motor e esteiras do tanque na avenida');
        k.play('impact', W.hit, { gain: 0.55 });
        ev(W.hit, 'impact', 'word:palácio', 'o tanque derruba o portão do palácio');
        k.play('pop', W.duong, { gain: 0.18, pan: 0.2 });
        ev(W.duong, 'label', 'word:Duong', 'rótulo com o nome de Duong Van Minh');
        k.play('thud', W.dois, { gain: 0.3 });
        ev(W.dois, 'hit', 'word:dois', 'número 2 DIAS entra');
        for (const q of SOLT()) k.play('slap', q, { gain: 0.22, pan: -0.2 });
        ev(W.deporem, 'clack', 'word:deporem', 'três fuzis tocam o chão, um a um');
        ev(W.armas, 'silence', 'word:armas', 'som cai junto com a imagem');
        function SOLT() { return [0, 1, 2].map((i) => W.deporem + i * 0.26 + 0.45); }
      },
    };
  };
})();
