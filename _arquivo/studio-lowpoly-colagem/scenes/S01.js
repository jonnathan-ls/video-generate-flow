// scenes/S01.js: Vietnã, dezembro de 1965. Quatro tomadas:
//   1) mapa-múndi low-poly, data "DEZEMBRO 1965" (push-in sobre a América do Norte);
//   2) câmera desce do Norte ao Brasil: avião de transporte voa de Washington ao Brasil na palavra "pediu"; nomes do embaixador e do presidente;
//   3) a câmera abre para o mundo: avião cruza do Brasil ao Vietnã em "outro lado do mundo";
//   4) mesa: o memorando entra, push-in e a linha da citação é grifada em "registra".
// Toda ação cai na palavra (R18); todo som leva motivo (R16).
(function () {
  const LP = window.LP, { THREE, K } = window, A = window.LPA, C = window.LPC, PAL = LP.PAL, B = LP.B;
  window.LPScene = function (props) {
    const WORDS = props.words, DUR = props.durationSec, T = C.timer(WORDS, 'S01'), seg = K.seg, lerp = K.lerp;
    const W = {
      dez: T('dezembro'), ano: T('1965,'), emb: T('embaixador'), unidos: T('Unidos'), pediu: T('pediu'), pres: T('presidente'), brasil: T('Brasil.'),
      outro: T('outro'), mundo: T('mundo.'), regis: T('registra'),
    };
    const SHOTS = [{ t0: 0, t1: 3.0, set: 'map' }, { t0: 3.0, t1: 8.0, set: 'map' }, { t0: 8.0, t1: 10.6, set: 'map' }, { t0: 10.6, t1: DUR + 0.2, set: 'desk' }];
    const US = C.ll(-77, 38.9), BR = C.ll(-47.9, -15.8), VN = C.ll(106.7, 10.8);   // [x, z]
    const labels = [
      { text: 'LINCOLN GORDON', sub: 'embaixador dos EUA', t0: W.emb, t1: 6.2 },
      { text: 'CASTELO BRANCO', sub: 'presidente do Brasil', t0: W.pres, t1: 8.0 },
    ];
    const pinT = { us: W.unidos - 0.25, br: W.brasil - 0.3, vn: W.mundo + 0.45 };

    return {
      id: 'vietna-lowpoly-S01', name: 'Low-Poly: dezembro de 1965 (S01)', duration: DUR,
      fonts: ['400 100px "Anton"', '800 40px "Inter"'], render: LP.RENDER,
      build(S) {
        const { scene, camera } = S;
        const rig = LP.rig(S, { center: [0, 0, 0], size: 110 });
        // ------------------------------------------------------------ mapa
        const mapG = new THREE.Group(); scene.add(mapG);
        mapG.add(C.worldMap());
        const pinUS = C.pin(PAL.accent), pinBR = C.pin(PAL.gold), pinVN = C.pin(PAL.accent);
        pinUS.position.set(US[0], 0.3, US[1]); pinBR.position.set(BR[0], 0.3, BR[1]); pinVN.position.set(VN[0], 0.3, VN[1]);
        mapG.add(pinUS, pinBR, pinVN);
        // rota: pontos de um arco entre dois lugares; o avião vai à frente e deixa o traço
        const route = (a, b, h, n = 40, col = PAL.accent) => {
          const pts = []; for (let i = 0; i <= n; i++) { const u = i / n; pts.push([lerp(a[0], b[0], u), 0.5 + h * Math.sin(Math.PI * u), lerp(a[1], b[1], u)]); }
          const path = C.pathOf(pts), dots = new THREE.Group(), geo = new THREE.SphereGeometry(0.16, 6, 4), mat = new THREE.MeshBasicMaterial({ color: new THREE.Color(col).multiplyScalar(1.6), fog: false });
          const list = []; for (let i = 0; i < n * 2; i++) { const m = new THREE.Mesh(geo, mat); m.visible = false; dots.add(m); list.push(m); }
          mapG.add(dots);
          return { path, update(u) { list.forEach((m, i) => { const s = (i / list.length) * path.len; m.visible = s <= u * path.len && i % 2 === 0; if (m.visible) { const q = path.at(s); m.position.set(q.p[0], q.p[1], q.p[2]); } }); } };
        };
        const r1 = route(US, BR, 3.2), r2 = route(BR, VN, 9.0);
        const plane = A.c47({ seed: 21, roundel: PAL.usBlue }); plane.group.scale.setScalar(0.11); mapG.add(plane.group);
        const planeBig = A.c47({ seed: 22, roundel: PAL.usBlue }); planeBig.group.scale.setScalar(0.2); mapG.add(planeBig.group);
        plane.group.visible = planeBig.group.visible = false;
        const flyPlane = (pl, rt, u, scaleBank = 0) => {
          pl.group.visible = u > 0 && u < 1;
          if (!pl.group.visible) return;
          const q = rt.path.at(u * rt.path.len), q2 = rt.path.at(Math.min(rt.path.len, u * rt.path.len + 0.6));
          pl.group.position.set(q.p[0], q.p[1] + 0.2, q.p[2]);
          A.face(pl.group, q.dx, q.dz);                             // nariz para onde se move
          pl.group.rotation.z = Math.atan2(q2.p[1] - q.p[1], Math.hypot(q.dx, q.dz) * 0.6) * 0.8;   // sobe e desce junto com o arco
        };

        // ------------------------------------------------------------ mesa com o memorando
        const deskG = new THREE.Group(); scene.add(deskG);
        const DX = 400; deskG.position.set(DX, 0, 0);
        deskG.add(C.desk(5));
        const PW = 11.0, PD = 14.0;     // folha em unidades; textura 880x1120 (80 px/un)
        const QY = 640;                 // linha da citação (px)
        const tex = C.paperTex(880, 1120, (c, w, h) => {
          c.fillStyle = '#f6efdc'; c.fillRect(0, 0, w, h);
          c.fillStyle = '#22303c'; c.textAlign = 'left'; c.textBaseline = 'alphabetic';
          c.font = '700 64px "Courier New", monospace'; c.fillText('MEMORANDUM', 70, 120);
          c.fillRect(70, 140, 740, 5);
          c.font = '400 34px "Courier New", monospace'; c.fillText('Washington, December 31, 1965', 70, 205);
          c.fillStyle = '#9aa2a8'; for (let i = 0; i < 7; i++) c.fillRect(70, 270 + i * 46, 740 - ((i * 97) % 200), 16);
          c.fillStyle = '#22303c'; c.font = '400 36px "Courier New", monospace'; c.fillText('Gordon "made a very strong pitch', 70, QY - 4);
          c.fillText('on the troops"', 70, QY + 44);
          c.fillStyle = '#9aa2a8'; for (let i = 0; i < 7; i++) c.fillRect(70, QY + 120 + i * 46, 740 - ((i * 131) % 220), 16);
          c.fillStyle = '#5f6770'; c.font = '400 22px "Courier New", monospace';
          c.fillText('FRUS 1964–68, vol. XXXI, doc. 225', 70, h - 70); c.fillText('memorando de Bundy a Johnson · trecho', 70, h - 40);
        });
        const memo = C.sheet(PW, PD, tex); memo.position.y = 0.05; deskG.add(memo);
        // grifo: faixa amarela que cresce da esquerda para a direita
        const hlGeo = new THREE.PlaneGeometry(1, 1); hlGeo.translate(0.5, 0, 0);
        const hl = new THREE.Mesh(hlGeo, new THREE.MeshBasicMaterial({ color: '#ffe35a', transparent: true, opacity: 0.55, depthWrite: false, blending: THREE.MultiplyBlending, premultipliedAlpha: true }));
        hl.rotation.x = -Math.PI / 2; memo.add(hl);
        const hlZ = ((QY + 18) / 1120 - 0.5) * PD, hlH = 120 / 80;
        hl.position.set(-PW / 2 + 70 / 80, 0.09, hlZ); hl.scale.set(0.001, hlH, 1);

        const base = LP.makeOverlay(WORDS, labels);
        return {
          overlay(ctx, t, w, h) {
            base(ctx, t, w, h);
            C.dateOverlay(ctx, t, w, h, { top: 'DEZEMBRO', big: '1965', t0: W.dez, tBig: W.ano - 0.1, t1: 2.9 });
            if (t > 3.0 && t < 8.3) {
              C.pinLabel(ctx, t, w, h, camera, [US[0], 2.4, US[1]], 'ESTADOS UNIDOS', pinT.us, { align: 'right', t1: 8.0 });
              C.pinLabel(ctx, t, w, h, camera, [BR[0], 2.4, BR[1]], 'BRASIL', pinT.br, { align: 'right', t1: 10.6 });
            }
            if (t >= 8.0 && t < 10.7) {
              C.pinLabel(ctx, t, w, h, camera, [BR[0], 2.4, BR[1]], 'BRASIL', 0, { align: 'left', t1: 10.6 });
              C.pinLabel(ctx, t, w, h, camera, [VN[0], 2.4, VN[1]], 'VIETNÃ', pinT.vn, { align: 'right', t1: 10.6 });
            }
          },
          update(t) {
            let si = 0; while (si < SHOTS.length - 1 && t >= SHOTS[si].t1) si++;
            const shot = SHOTS[si];
            mapG.visible = shot.set === 'map'; deskG.visible = shot.set === 'desk';
            rig.set('day');
            rig.move(shot.set === 'map' ? [0, 0, 0] : [DX, 0, 0]); rig.follow(camera.position);
            pinUS.userData.pop(seg(t, pinT.us, pinT.us + 0.3)); pinBR.userData.pop(seg(t, pinT.br, pinT.br + 0.3)); pinVN.userData.pop(seg(t, pinT.vn, pinT.vn + 0.3));
            // rotas e aviões
            const u1 = seg(t, W.pediu, W.brasil - 0.4), u2 = seg(t, W.outro - 0.2, W.mundo + 0.5);
            r1.update(u1); r2.update(u2);
            flyPlane(plane, r1, u1); plane.update(t);
            flyPlane(planeBig, r2, u2); planeBig.update(t);
            // ------------------------------------------------ 1) data
            if (si === 0) {
              const u = seg(t, 0, 3.0, K.ease.inOut);
              K.look(camera, [lerp(-52, -44, u), lerp(40, 28, u), lerp(10, 3, u)], [lerp(-47, -40, u), 0, -13], 36);
              K.focus(camera, [-42, 0, -13], 0.02);
            }
            // ------------------------------------------------ 2) do Norte ao Brasil
            if (si === 1) {
              const u = seg(t, 3.0, 8.0, K.ease.inOut);
              K.look(camera, [lerp(-40, -20, u), lerp(26, 22, u), lerp(2, 20, u)], [lerp(-30, -19, u), 0, lerp(-13, 3, u)], 38);
              K.focus(camera, [lerp(-30, -19, u), 0, lerp(-13, 3, u)], 0.02);
            }
            // ------------------------------------------------ 3) abre para o mundo
            if (si === 2) {
              const u = seg(t, 8.0, 10.6, K.ease.inOut);
              K.look(camera, [lerp(-20, 6, u), lerp(22, 62, u), lerp(20, 38, u)], [lerp(-19, 12, u), 0, lerp(3, -2, u)], 38);
              K.focus(camera, [lerp(-19, 12, u), 0, -2], 0.02);
            }
            // ------------------------------------------------ 4) mesa: o memorando entra
            if (si === 3) {
              const e = seg(t, 10.7, 11.6, K.ease.out);
              memo.position.set(lerp(26, 1.5, e), 0.05, lerp(2, 0.5, e)); memo.rotation.y = lerp(0.35, -0.02, e);
              const push = seg(t, 11.2, DUR, K.ease.inOut);
              K.look(camera, [DX + lerp(2.0, 0.6, push), lerp(21, 10.5, push), lerp(7.5, 1.0, push)], [DX + lerp(1.5, 0.2, push), 0, lerp(0.5, 0.2, push)], lerp(36, 36, push));
              K.focus(camera, [DX + 1, 0, 0], 0.02);
              hl.scale.x = Math.max(0.001, 8.6 * seg(t, W.regis - 0.3, W.regis + 0.35, K.ease.out));
              hl.visible = t > W.regis - 0.3;
            }
          },
        };
      },

      // ================================================================ som (cada evento com motivo, R16)
      sound(k) {
        const { ev, rng } = C.sfx(k, 31);
        // data: som de pino de tela, uma vez, junto da palavra (marca o ano)
        k.play('pop', W.ano - 0.05, { gain: 0.25, f: 520, pan: 0 });
        ev(W.ano - 0.05, 'pin', 'word:1965', 'a data aparece');
        // alfinetes
        for (const [t, w, n] of [[pinT.us, 'Unidos', 'EUA'], [pinT.br, 'Brasil', 'Brasil'], [pinT.vn, 'mundo', 'Vietnã']]) {
          k.play('pop', t, { gain: 0.22, f: 700, pan: 0.1 });
          ev(t, 'pin', n === 'Vietnã' ? 'scene:S01@10.4' : 'word:' + w, 'alfinete: ' + n);
        }
        // rotas: avião cruza o mapa (zumbido de hélice e traço)
        k.tone(W.pediu, { f: [[0, 110], [1.8, 120]], type: 'sawtooth', dur: 1.8, gain: 0.02, a: 0.2, hold: 1.2, filter: 'lowpass', f2: 600, bus: 'amb', pan: -0.1 });
        k.play('swish', W.pediu, { gain: 0.14, dur: 0.9, pan: -0.1 });
        ev(W.pediu, 'sweep', 'word:pediu', 'a rota de Washington ao Brasil é traçada');
        k.tone(W.outro - 0.2, { f: [[0, 105], [1.7, 118]], type: 'sawtooth', dur: 1.8, gain: 0.02, a: 0.2, hold: 1.2, filter: 'lowpass', f2: 600, bus: 'amb', pan: 0.1 });
        k.play('swish', W.outro - 0.2, { gain: 0.14, dur: 0.9, pan: 0.1 });
        ev(W.outro - 0.2, 'sweep', 'word:outro', 'a rota do Brasil ao Vietnã é traçada');
        // memorando desliza na mesa
        k.play('paper', 10.72, { gain: 0.25, pan: 0.2 });
        ev(10.72, 'paper', 'scene:S01@10.7', 'o memorando desliza na mesa');
        // grifo: traço de marca-texto
        k.noise(W.regis - 0.2, { dur: 0.55, color: 'pink', filter: 'bandpass', f: 1800, q: 1.2, gain: 0.06, a: 0.1, hold: 0.3, pan: 0.15 });
        ev(W.regis - 0.2, 'highlight', 'word:registra', 'marca-texto grifa a linha da citação');
        // fundo de sala (maquina de escrever distante) para a mesa não ficar muda
        k.noise(10.7, { dur: DUR - 10.7, color: 'brown', filter: 'lowpass', f: 240, gain: 0.02, a: 0.6, hold: DUR - 12, bus: 'amb' });
        ev(10.9, 'ambient', 'sala do governo americano: ruído baixo de escritório', 'cama de sala');
      },
    };
  };
})();
