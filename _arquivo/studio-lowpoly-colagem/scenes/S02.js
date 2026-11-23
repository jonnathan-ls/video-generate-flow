// scenes/S02.js: a mesma reunião (dez/1965). Sete tomadas em três cenários (mesa, sala, pátio) e a parede do calendário:
//   1) mesa vista de cima: a pasta do empréstimo desliza (stat US$ 150 milhões);
//   2) sala: o embaixador sai da porta e anda até a mesa;   3) pátio do quartel: coluna brasileira marcha, bandeira do Brasil;
//   4) mesa: duas pastas se afastam ("separados") e voltam a se juntar ("mesma conversa");
//   5) máquina de escrever bate o cabeçalho do telegrama;    6) o memorando chega, o selo cai, a pasta o cobre ("no fim");
//   7) calendário: folhas arrancadas de 1965 a 1945.
// Toda ação cai na palavra (R18); todo som leva motivo (R16). Pessoa entra pela porta; pés no piso; escala coerente.
(function () {
  const LP = window.LP, { THREE, K } = window, A = window.LPA, C = window.LPC, PAL = LP.PAL, B = LP.B;
  window.LPScene = function (props) {
    const WORDS = props.words, DUR = props.durationSec, T = C.timer(WORDS, 'S02'), seg = K.seg, lerp = K.lerp;
    const W = {
      emp: T('empréstimo'), c150: T('150'), mi: T('milhões'), emb: T('embaixador'), trop: T('tropas'), bras: T('brasileiras'),
      dois: T('dois'), sep: T('separados,'), mesma: T('mesma', 2), conv: T('conversa.'), doc: T('documento,'), vamos: T('vamos'), fim: T('fim'),
      antes: T('Antes,'), estados: T('Estados'), cheg: T('chegaram'), pedido: T('pedido.', 2),
    };
    const SHOTS = [
      { t0: 0, t1: 4.4, set: 'desk' }, { t0: 4.4, t1: 8.4, set: 'office' }, { t0: 8.4, t1: 11.9, set: 'yard' }, { t0: 11.9, t1: 17.2, set: 'desk' },
      { t0: 17.2, t1: 20.55, set: 'desk' }, { t0: 20.55, t1: 23.6, set: 'desk' }, { t0: 23.6, t1: DUR + 0.2, set: 'cal' },
    ];
    const labels = [
      { text: 'LINCOLN GORDON', sub: 'embaixador dos EUA no Brasil', t0: W.emb, t1: 8.2 },
      { text: 'MEMORANDO DE 31/12/1965', sub: 'a resposta: no fim do vídeo', t0: W.doc, t1: 23.4 },
    ];
    const DX = 0, OX = 300, YX = 600, CX = 900;       // origens dos cenários
    const TW_X = 19;                                  // máquina de escrever sobre a mesa
    const TXT = ['TELEGRAMA DO RIO,', '17 DE DEZEMBRO DE 1965'];
    const ALLCH = TXT.join('\n'); const T_TYPE0 = 17.55, T_TYPE1 = 20.15;
    const YEARS = [1965, 1960, 1955, 1950, 1945];
    const TEAR = [23.9, 24.95, 26.0, 27.05];           // folhas arrancadas

    return {
      id: 'vietna-lowpoly-S02', name: 'Low-Poly: a mesma reunião (S02)', duration: DUR,
      fonts: ['400 100px "Anton"', '800 40px "Inter"'], render: LP.RENDER,
      build(S) {
        const { scene, camera } = S;
        const rig = LP.rig(S, { center: [0, 0, 0], size: 70 });
        // ============================================================ mesa (tomadas 1, 4, 5, 6)
        const deskG = new THREE.Group(); scene.add(deskG); deskG.position.set(DX, 0, 0);
        deskG.add(C.desk(4, { w: 52, d: 30 }));
        const fA = C.folder('EMPRÉSTIMO', '#c9a96a'), fB = C.folder('TROPAS', '#a9b58a'), fC = C.folder('MEMORANDO', '#c98a6a');
        deskG.add(fA, fB, fC);
        // máquina de escrever
        const tw = new THREE.Group(); tw.position.set(TW_X, 0, 1.2); deskG.add(tw);
        {
          const b = B(63);
          b.box(7.6, 1.2, 4.6, [0, 0.6, 0], PAL.iron, { amt: 0.2 }).box(7.2, 0.5, 2.4, [0, 1.35, 1.0], PAL.ink, { amt: 0.2, rot: [-0.18, 0, 0] })
            .box(7.8, 0.9, 1.4, [0, 2.1, -1.5], PAL.hullGrey, { amt: 0.3 }).cyl(0.42, 0.42, 7.6, 10, [0, 3.3, -1.9], PAL.ink, { rot: [0, 0, Math.PI / 2], amt: 0.2 });
          for (const s of [-1, 1]) b.cyl(0.32, 0.32, 0.3, 8, [s * 4.0, 3.3, -1.9], PAL.gold, { rot: [0, 0, Math.PI / 2] });
          tw.add(b.mesh());
        }
        const keys = [];
        for (let r = 0; r < 3; r++) for (let c = 0; c < 9; c++) {
          const k = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.18, 8), new THREE.MeshStandardMaterial({ color: '#e8e0cc', roughness: 0.6 }));
          k.position.set(-3.0 + c * 0.75 + (r % 2) * 0.35, 1.7 - r * 0.07, 0.1 + r * 0.6 + 0.35); tw.add(k); keys.push(k);
        }
        const ptex = C.paperTex(512, 400, (c) => { c.fillStyle = '#f6efdc'; c.fillRect(0, 0, 512, 400); });
        const paper = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 4.4), new THREE.MeshStandardMaterial({ map: ptex, roughness: 0.9, side: THREE.DoubleSide }));
        paper.position.set(0, 4.9, -2.2); paper.rotation.x = -0.38; tw.add(paper);
        let typedN = -1;
        const drawTyped = (n) => {
          if (n === typedN) return; typedN = n;
          ptex.redraw((c, w, h) => {
            c.fillStyle = '#f6efdc'; c.fillRect(0, 0, w, h); c.fillStyle = '#22303c'; c.font = '700 40px "Courier New", monospace'; c.textBaseline = 'alphabetic';
            const txt = ALLCH.slice(0, n).split('\n'); txt.forEach((l, i) => c.fillText(l, 22, 150 + i * 70));
          });
        };
        // selo de cera
        const seal = new THREE.Group();
        seal.add(B(71).cyl(0.85, 0.95, 0.22, 10, [0, 0.11, 0], PAL.hullRed, { amt: 0.3 }).cyl(0.5, 0.5, 0.06, 10, [0, 0.25, 0], '#7e2c20', { amt: 0.2 }).mesh());
        deskG.add(seal);
        const memoTex = C.paperTex(512, 700, (c, w, h) => {
          c.fillStyle = '#f6efdc'; c.fillRect(0, 0, w, h); c.fillStyle = '#22303c'; c.font = '700 44px "Courier New", monospace'; c.fillText('MEMORANDUM', 40, 90); c.fillRect(40, 106, 430, 4);
          c.font = '400 24px "Courier New", monospace'; c.fillText('December 31, 1965', 40, 150); c.fillStyle = '#9aa2a8'; for (let i = 0; i < 9; i++) c.fillRect(40, 210 + i * 40, 430 - (i * 71) % 150, 13);
        });
        const memo = C.sheet(6.0, 8.2, memoTex); deskG.add(memo);

        // ============================================================ sala do embaixador (tomada 2)
        const office = new THREE.Group(); scene.add(office); office.position.set(OX, 0, 0);
        {
          const b = B(81);
          b.box(26, 0.3, 16, [0, -0.15, -1], '#a77c55', { amt: 0.5, shade: 0.06 });                        // piso de tábuas
          for (let i = -6; i <= 6; i++) b.box(26, 0.02, 0.05, [0, 0.01, -1 + i * 1.15], PAL.trunk, { amt: 0.2 });
          // parede do fundo (z = -6) com vão de porta em x ∈ [-3.8, -2.6], 2,4 m de altura
          b.box(9.2, 4.4, 0.4, [-8.4, 2.2, -6], PAL.cream, { amt: 0.4 }).box(15.6, 4.4, 0.4, [5.2, 2.2, -6], PAL.cream, { amt: 0.4 });
          b.box(1.2, 2.0, 0.4, [-3.2, 3.4, -6], PAL.cream, { amt: 0.4 });
          b.box(0.1, 2.4, 0.5, [-3.85, 1.2, -6], PAL.trunk).box(0.1, 2.4, 0.5, [-2.55, 1.2, -6], PAL.trunk).box(1.4, 0.1, 0.5, [-3.2, 2.4, -6], PAL.trunk);
          b.box(0.4, 4.4, 16, [-13, 2.2, -1], PAL.cream, { amt: 0.4 }).box(0.4, 4.4, 16, [13, 2.2, -1], PAL.creamDark, { amt: 0.4 });
          b.box(26, 0.3, 0.2, [0, 0.15, -5.75], PAL.trunk);                                                  // rodapé
          // janela
          b.box(2.4, 1.8, 0.1, [6.0, 2.6, -5.75], PAL.glass).box(2.7, 0.14, 0.3, [6.0, 1.65, -5.7], PAL.trunk).box(0.1, 1.8, 0.14, [6.0, 2.6, -5.7], PAL.trunk).box(2.4, 0.1, 0.14, [6.0, 2.6, -5.7], PAL.trunk);
          b.box(1.4, 3.2, 3.0, [-3.2, 1.6, -8.0], '#2d2a28', { amt: 0.1 });                                  // corredor atrás da porta (escuro)
          // estante
          b.box(3.6, 2.6, 0.6, [-8.2, 1.3, -5.5], PAL.trunk, { amt: 0.4 });
          for (let i = 0; i < 4; i++) for (let j = 0; j < 8; j++) b.box(0.3, 0.42 + (j % 3) * 0.06, 0.4, [-9.6 + j * 0.4, 0.4 + i * 0.58 + 0.15, -5.2], [PAL.brick, PAL.slate, PAL.khaki, PAL.cream][(i + j) % 4], { amt: 0.4 });
          office.add(b.mesh());
          const dk = A.desk({ seed: 95 }); dk.group.scale.setScalar(1.15); dk.group.position.set(1.4, 0, -1.4); office.add(dk.group);
          const ch = B(96).box(0.7, 0.1, 0.7, [0, 0.55, 0], PAL.hullRed, { amt: 0.3 }).box(0.7, 0.8, 0.1, [0, 0.95, -0.35], PAL.hullRed, { amt: 0.3 });
          for (const [x, z] of [[-0.3, -0.3], [0.3, -0.3], [-0.3, 0.3], [0.3, 0.3]]) ch.box(0.06, 0.55, 0.06, [x, 0.27, z], PAL.iron);
          const chair = ch.mesh(); chair.position.set(1.4, 0, -2.7); office.add(chair);
        }
        const flagUS = LP.flag('us', { w: 1.3, h: 0.85, pole: 3.4 }); flagUS.position.set(4.2, 0, -5.2); office.add(flagUS);
        const gordon = C.walker(C.pathOf([[-3.2, 0, -5.6], [-3.2, 0, -4.2], [-1.9, 0, -1.4], [-0.5, 0, 1.0]]), { t0: 4.5, v: 1.9, kind: 'suit', seed: 7, scale: 1.0 });
        office.add(gordon.group);

        // ============================================================ pátio do quartel (tomada 3)
        const yard = new THREE.Group(); scene.add(yard); yard.position.set(YX, 0, 0);
        {
          const g = LP.ground(140, 90, [PAL.sand, PAL.stone, PAL.creamDark], { seed: 41, jit: 0.1 }); g.position.set(0, -0.02, -10); yard.add(g);
          const rng = K.rng(51);
          for (let i = 0; i < 5; i++) { const ho = A.house({ w: 17, d: 7, h: 4.6, wall: i % 2 ? PAL.cream : PAL.sand, roof: PAL.brick, floors: 1, seed: 600 + i * 5, shutters: true }); ho.group.position.set(-34 + i * 17.5, 0, -24 - (i % 2) * 2); yard.add(ho.group); }
          const b = B(55);
          for (let i = 0; i < 12; i++) b.cone(2.0 + rng() * 1.6, 5 + rng() * 4, 6, [-50 + rng() * 100, 3, -38 - rng() * 14], rng() > 0.4 ? PAL.forest : PAL.meadow, { jit: 0.3, amt: 1, shade: 0.1 });
          b.box(60, 0.04, 8, [0, 0.03, -4], PAL.road, { amt: 0.3 });
          for (let i = 0; i < 6; i++) b.box(1.1, 0.04, 0.2, [-24 + i * 9, 0.06, -4], PAL.roadLine, { amt: 0.1 });
          yard.add(b.mesh({ cast: false }));
        }
        const flagBR = LP.flag('br', { w: 3.0, h: 2.1, pole: 9.0 }); flagBR.position.set(10, 0, -13); yard.add(flagBR);
        const colBR = A.column({ n: 12, files: 2, gap: 1.3, kind: 'us', seed: 3 }); yard.add(colBR.group);

        // ============================================================ parede do calendário (tomada 7)
        const cal = new THREE.Group(); scene.add(cal); cal.position.set(CX, 0, 0);
        {
          const b = B(91);
          b.box(40, 22, 0.6, [0, 11, -1.2], '#e9d9bf', { amt: 0.3, shade: 0.04 });
          b.box(40, 0.5, 6, [0, -0.25, 1.6], PAL.trunk, { amt: 0.4 });
          b.box(9.6, 12.6, 0.4, [0, 12.0, -0.6], '#3d4a58', { amt: 0.2 }).box(2.6, 0.5, 0.5, [0, 18.9, -0.5], PAL.gold);                  // cartão do calendário
          cal.add(b.mesh());
        }
        const pages = YEARS.map((y, i) => {
          const tx = K.canvasTex(512, 640, (c, w, h) => {
            c.fillStyle = '#f7f0df'; c.fillRect(0, 0, w, h); c.fillStyle = PAL.hullRed; c.fillRect(0, 0, w, 120);
            c.fillStyle = PAL.paper; c.font = '400 70px "Anton"'; c.textAlign = 'center'; c.fillText('ANO', w / 2, 90);
            c.fillStyle = '#22303c'; c.font = '400 250px "Anton"'; c.fillText(String(y), w / 2, 400);
            c.fillStyle = '#9aa2a8'; for (let r = 0; r < 4; r++) c.fillRect(70, 470 + r * 34, 372 - r * 40, 10);
          });
          const g = new THREE.Group(), m = new THREE.Mesh(new THREE.PlaneGeometry(8.8, 11), new THREE.MeshStandardMaterial({ map: tx, roughness: 0.9, side: THREE.DoubleSide }));
          m.position.y = -5.5; g.add(m); g.position.set(0, 17.4, -0.3 + (YEARS.length - i) * 0.03); cal.add(g); return g;
        });

        const base = LP.makeOverlay(WORDS, labels);
        const stat1 = { big: 'US$ 150 milhões', label: 'empréstimo ao Brasil', t0: W.c150, tl: W.mi, t1: 4.35 };
        const stat3 = { big: 'TROPAS', label: 'o pedido: soldados brasileiros no Vietnã', t0: W.trop, tl: W.bras, t1: 11.85, size: 140 };
        const slide = (g, t, a, b, from, to, rot0 = 0, ease = K.ease.out) => { const e = seg(t, a, b, ease); g.position.set(lerp(from[0], to[0], e), 0, lerp(from[1], to[1], e)); g.rotation.y = lerp(rot0, 0, e); };
        return {
          overlay(ctx, t, w, h) { base(ctx, t, w, h); if (t < 4.5) C.statOverlay(ctx, t, w, h, stat1); if (t > 8.3 && t < 12.2) C.statOverlay(ctx, t, w, h, stat3); },
          update(t) {
            let si = 0; while (si < SHOTS.length - 1 && t >= SHOTS[si].t1) si++;
            const shot = SHOTS[si];
            deskG.visible = shot.set === 'desk'; office.visible = shot.set === 'office'; yard.visible = shot.set === 'yard'; cal.visible = shot.set === 'cal';
            rig.set(shot.set === 'office' ? 'grey' : 'day');
            const org = { desk: DX, office: OX, yard: YX, cal: CX }[shot.set];
            rig.move([org, 0, 0]); rig.follow(camera.position);

            // ------------------------------------------------ mesa: pastas, máquina, memorando, selo
            if (shot.set === 'desk') {
              // pasta do empréstimo: desliza em "empréstimo" (1.6–2.45); depois fica
              if (t < 4.4) slide(fA, t, 1.6, 2.45, [24, -3], [-4.5, 1.0], 0.5);
              else if (t < 11.9) fA.position.set(-4.5, 0, 1.0);
              // pasta das tropas entra pela direita (12.0–12.7)
              slide(fB, t, 12.0, 12.75, [26, 3.0], [4.5, 1.0], -0.4);
              fB.visible = t >= 12.0;
              fA.visible = t >= 1.6 && t < 20.55;
              // separam em "separados" (dois→sep) e voltam em "mesma conversa"
              const sepU = seg(t, W.dois, W.sep + 0.5, K.ease.inOut) * (1 - seg(t, W.mesma - 0.1, W.conv + 0.35, K.ease.inOut));
              if (t >= 12.75 && t < 20.55) { fA.position.set(-4.5 - 7 * sepU, 0, 1.0); fB.position.set(4.5 + 7 * sepU, 0, 1.0); }
              fB.visible = t >= 12.0 && t < 20.55;
              // memorando, selo e pasta final
              const mIn = seg(t, W.doc - 0.05, W.doc + 0.65, K.ease.out);
              memo.visible = t >= W.doc - 0.05 && t < 23.7;
              memo.position.set(lerp(26, -2.0, mIn), 0.05, lerp(4, 0.5, mIn)); memo.rotation.y = lerp(0.4, 0.04, mIn);
              const drop = seg(t, W.vamos + 0.0, W.vamos + 0.22, K.ease.in);
              seal.visible = t >= W.vamos - 0.4 && t < 23.7;
              seal.position.set(-2.0, lerp(7.0, 0.13, drop), 0.8); seal.scale.setScalar(1);
              const cover = seg(t, W.fim - 0.05, W.fim + 0.75, K.ease.inOut);
              fC.visible = t >= W.fim - 0.05 && t < 23.7;
              fC.position.set(lerp(24, -2.0, cover), 0.35, lerp(-2, 0.7, cover)); fC.rotation.y = lerp(-0.3, 0, cover);
              // máquina de escrever: texto surge letra a letra; teclas descem na batida
              const n = Math.floor(K.clamp((t - T_TYPE0) / (T_TYPE1 - T_TYPE0)) * ALLCH.length);
              if (si === 4) drawTyped(Math.min(n, ALLCH.length));
              tw.visible = si === 4;
              keys.forEach((k0, i) => { const ph = (t - T_TYPE0) * 11 + i * 0.7; k0.position.y = 1.7 - 0.07 * Math.floor(i / 9) - (si === 4 && t > T_TYPE0 && t < T_TYPE1 && Math.sin(ph * 2.3) > 0.82 ? 0.12 : 0); });
              if (si === 4) { paper.position.y = lerp(4.0, 4.9, seg(t, 17.2, 17.6, K.ease.out)); }
              if (si !== 4 && t < 17.2) { tw.visible = false; }
              const pt = { 0: [DX + 1, 18, 8.0, DX + 0.5, 0, 0.5], 3: [DX, 18.5, 8.5, DX, 0, 1.0], 5: [DX - 1.5, 17, 7.5, DX - 2, 0, 1.0] }[si];
              if (si === 4) {
                const u = seg(t, 17.2, 20.55, K.ease.inOut);
                K.look(camera, [DX + lerp(21, 20, u), lerp(11.5, 9.0, u), lerp(11.5, 8.4, u)], [DX + 19.4, lerp(2.6, 3.4, u), 0], 38);
                K.focus(camera, [DX + 19.4, 3, 0], 0.02);
              } else {
                const u = seg(t, shot.t0, shot.t1, K.ease.inOut);
                K.look(camera, [pt[0] - 0.8 * u + (si === 0 ? 0.8 : 0), pt[1] - 2.0 * u, pt[2] - 0.8 * u], [pt[3], pt[4], pt[5]], 36);
                K.focus(camera, [pt[3], 0, pt[5]], 0.02);
              }
            }
            // ------------------------------------------------ sala: o embaixador entra
            if (si === 1) {
              gordon.update(t, 0.0);
              flagUS.userData.update(t, 1, 0.5);
              const u = seg(t, 4.4, 8.4, K.ease.inOut);
              K.look(camera, [OX + lerp(4.8, 3.2, u), lerp(1.9, 1.8, u), lerp(7.6, 6.6, u)], [OX + lerp(0.2, -0.4, u), 1.15, -2.6], 42);
              K.focus(camera, [OX - 1.4, 1.1, -2.6], 0.03);
            }
            // ------------------------------------------------ pátio: coluna marcha
            if (si === 2) {
              flagBR.userData.update(t, seg(t, 8.5, 9.2, K.ease.out), 1.0);
              const d = 1.35 * Math.max(0, t - 8.4);
              colBR.group.position.set(-6 + d, 0.02, -4);
              colBR.update(d, 1);
              const u = seg(t, 8.4, 11.9, K.ease.inOut);
              K.look(camera, [YX + lerp(-7, -2, u), lerp(1.6, 1.9, u), 6.5], [YX + lerp(-5, 0, u), 1.5, -4], 42);
              K.focus(camera, [YX + lerp(-5, 0, u), 1.5, -4], 0.03);
            }
            // ------------------------------------------------ calendário: folhas arrancadas
            if (si === 6) {
              pages.forEach((pg, i) => {
                const tt = TEAR[i];
                if (tt == null) { pg.visible = true; pg.rotation.set(0, 0, 0); pg.position.z = -0.3 + (YEARS.length - i) * 0.03; return; }
                const u = seg(t, tt, tt + 0.55, K.ease.in);
                pg.visible = t < tt + 0.62;
                pg.rotation.set(-1.6 * u, 0, 0.5 * u * (i % 2 ? 1 : -1));
                pg.position.set(0.0 + 3.5 * u * (i % 2 ? 1 : -1), 17.4 + 3.0 * u, -0.3 + (YEARS.length - i) * 0.03 + 5.5 * u);
              });
              const u = seg(t, 23.6, DUR, K.ease.inOut);
              K.look(camera, [CX + lerp(2.0, 0.4, u), lerp(14.5, 12.8, u), lerp(21, 14.5, u)], [CX, 12.2, 0], lerp(38, 36, u));
              K.focus(camera, [CX, 12.2, 0], 0.03);
            }
          },
        };
      },

      // ================================================================ som (cada evento com motivo, R16)
      sound(k) {
        const { ev, rng } = C.sfx(k, 33);
        // mesa: pasta do empréstimo
        k.play('paper', 1.62, { gain: 0.25, pan: 0.2 });
        ev(1.62, 'paper', 'scene:S02@1.6', 'a pasta do empréstimo desliza na mesa');
        k.noise(0.05, { dur: 4.2, color: 'brown', filter: 'lowpass', f: 230, gain: 0.02, a: 0.5, hold: 3.4, bus: 'amb' });
        ev(0.3, 'ambient', 'sala do governo: ruído baixo de escritório', 'cama de sala');
        // sala: passos do embaixador
        C.steps(k, rng, 4.6, 8.3, { gain: 0.07, pan: -0.1, dt: 0.52 });
        ev(4.6, 'steps', 'scene:S02@4.6', 'passos do embaixador entrando na sala');
        // pátio: coluna marcha
        C.steps(k, rng, 8.5, 11.8, { gain: 0.085, pan: 0, dt: 0.42, f: 190 });
        ev(8.5, 'steps', 'scene:S02@8.5', 'a coluna de soldados marcha no pátio');
        // pastas se afastam e se juntam
        k.play('paper', 12.05, { gain: 0.22, pan: 0.3 }); ev(12.05, 'paper', 'scene:S02@12.0', 'a pasta das tropas entra na mesa');
        k.play('paper', W.sep - 0.45, { gain: 0.22, pan: -0.2 }); ev(W.sep - 0.45, 'paper', 'word:assuntos', 'as pastas se afastam: assuntos separados');
        k.play('paper', W.mesma + 0.0, { gain: 0.22, pan: 0.0 }); ev(W.mesma, 'paper', 'word:mesma#2', 'as pastas voltam a se juntar: mesma conversa');
        // máquina de escrever: série de teclas, uma por letra
        const n = ALLCH.length;
        for (let i = 0; i < n; i++) { const t = 17.55 + (i / n) * (20.15 - 17.55); if (ALLCH[i] === ' ' || ALLCH[i] === '\n') continue; k.play('tock', t, { gain: 0.065, f: 1100 + rng() * 500, pan: 0.2 }); k.noise(t, { dur: 0.03, filter: 'highpass', f: 2400, gain: 0.05, pan: 0.2 }); }
        k.play('bell', 19.9, { gain: 0.12, f: 1900, pan: 0.2 });
        ev(17.55, 'typing', 'scene:S02@17.6', 'a máquina de escrever bate o cabeçalho do telegrama');
        // memorando, selo, pasta
        k.play('paper', W.doc, { gain: 0.25, pan: 0.2 }); ev(W.doc, 'paper', 'word:documento', 'o memorando desliza até a mesa');
        k.play('stamp', W.vamos + 0.22, { gain: 0.4, f: 120, pan: 0.0 });
        ev(W.vamos + 0.22, 'stamp', 'word:vamos', 'o selo de cera cai sobre o memorando');
        k.play('paper', W.fim + 0.1, { gain: 0.25, pan: 0.2 }); ev(W.fim + 0.1, 'paper', 'word:fim', 'a pasta cobre o memorando: fica guardada para o fim');
        // calendário: folha arrancada
        for (const tt of TEAR) { k.play('paper', tt + 0.05, { gain: 0.3, pan: (rng() - 0.5) * 0.4, dur: 0.4 }); k.play('swish', tt + 0.08, { gain: 0.1, dur: 0.3 }); }
        TEAR.forEach((tt, i) => ev(tt + 0.05, 'tear', i === 3 ? 'word:pedido' : 'scene:S02@' + (tt + 0.05).toFixed(2), 'folha ' + (i + 1) + ' do calendário arrancada (' + YEARS[i] + ')'));
      },
    };
  };
})();
