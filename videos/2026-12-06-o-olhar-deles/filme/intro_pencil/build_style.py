import pathlib

src = pathlib.Path("studio/estilos/pencil/base/style.js").read_text(encoding="utf-8")
i_start = src.index("  const NOISE = `")
i_end = src.index("  // ================================================================ THE STYLE")
KIT_CODE = src[i_start:i_end]

CUSTOM_STYLE = r"""{
  const DURATION = 83.14;
  const PAPER = '#f2ede0', GRAPHITE = '#33343a', ACCENT = '#c8563c', WASH = '#e69c78';
""" + KIT_CODE + r"""
  // ================================================================ NIMEL INTRO v4 — LIVING PENCIL SKETCHBOOK (00:00 - 01:23.14)
  registerStyle({
    id: 'pencil-sketch-nimel-intro-v4',
    name: 'Pencil Sketch — Nimel Intro v4',
    family: 'Filters over 3D',
    topic: 'Seu Cachorro Mudou o Próprio Rosto Para Te Olhar (Introdução 00:00-01:23)',
    duration: DURATION,
    fonts: [],
    render: { samples: 12, preview: 4, shutter: 0, tone: 'linear', exposure: 1, bloom: 0, vignette: 0, grain: 0, fov: 30, near: 1, far: 200, background: PAPER },

    async build(S) {
      const { THREE, K, scene, camera } = S;
      const kit = pencilKit(S, { paper: PAPER, graphite: GRAPHITE, accent: ACCENT });
      const { solid, strokes, line, write } = kit;
      const disp = (hex) => { const n = parseInt(hex.slice(1), 16); return new THREE.Vector3((n >> 16 & 255) / 255, (n >> 8 & 255) / 255, (n & 255) / 255); };

      const rub = new THREE.Vector4(-9999, -9999, 0, 0);
      S.addFilter(PAPER_FILTER, {
        paper: { value: disp(PAPER) },
        rub: { value: rub },
        smudgeA: { value: new THREE.Vector4(320, 140, 210, 60) },
        smudgeB: { value: new THREE.Vector4(1640, 90, 200, 55) },
      });

      K.sun(S, { pos: [-8, 15, 10], target: [0, 1.5, 0], power: Math.PI, size: 12, soft: 0.22 });
      scene.add(new THREE.AmbientLight('#ffffff', Math.PI * 0.34));

      // Ground plane with subtle cast shadows
      solid(new THREE.PlaneGeometry(140, 140).rotateX(-Math.PI / 2), { edges: false, cast: false, angle: 0.45, fan: 0, lift: 0.08 });

      // Resolution-independent 1920x1080 virtual page coordinates
      const FV = 2 * Math.tan(THREE.MathUtils.degToRad(S.R.fov) / 2) / 1080;
      const PZ = -1 / FV, PAGE_AT = 8;
      const onPage = (x, y) => [x, y, PZ];

      // Helpers
      const makePageGroup = () => { const g = new THREE.Group(); scene.add(g); return g; };
      const addGuide = (arr, x0, x1, y, size, at) => {
        for (const s of [-0.54, 0.54]) arr.push(line(onPage(x0, y + s * size), onPage(x1, y + s * size), { at, dur: 0.22, w: 1.8, ink: 0.22, wobble: 0.5 }));
      };
      const addCircledNum = (arr, num, cx, cy, sz, at) => {
        arr.push(...write(String(num), { x: cx - sz * 0.24, y: cy, size: sz * 0.78, w: 5.2, map: onPage, at, accent: 1, ext: 0.5, slant: 0.02 }).list);
        const R0 = sz * 0.86, M = 22, turns = 1.12, ph = 2.1;
        for (let k = 0; k < M; k++) {
          const a0 = ph + k / M * turns * 6.283, a1 = ph + (k + 1.25) / M * turns * 6.283;
          arr.push(line(onPage(cx + Math.cos(a0) * R0, cy + Math.sin(a0) * R0), onPage(cx + Math.cos(a1) * R0, cy + Math.sin(a1) * R0),
            { at: at + 0.14 + k * 0.01, dur: 0.04, w: 3.4, ink: 0.88, accent: 1, wobble: 0.6 }));
        }
      };
      const addArrow = (arr, x0, y0, x1, y1, at, accent = 1, w = 4.0) => {
        arr.push(line(onPage(x0, y0), onPage(x1, y1), { at, dur: 0.28, w, ink: 0.9, accent, wobble: 0.7 }));
        const ang = Math.atan2(y1 - y0, x1 - x0), hl = 20;
        arr.push(line(onPage(x1, y1), onPage(x1 - Math.cos(ang - 0.5) * hl, y1 - Math.sin(ang - 0.5) * hl), { at: at + 0.24, dur: 0.1, w, ink: 0.9, accent, wobble: 0.5 }));
        arr.push(line(onPage(x1, y1), onPage(x1 - Math.cos(ang + 0.5) * hl, y1 - Math.sin(ang + 0.5) * hl), { at: at + 0.26, dur: 0.1, w, ink: 0.9, accent, wobble: 0.5 }));
      };
      const addCross = (arr, x0, y0, x1, y1, at, w = 8.5) => {
        arr.push(line(onPage(x0, y0), onPage(x1, y1), { at, dur: 0.24, w, ink: 0.95, accent: 1, wobble: 1.0 }));
        arr.push(line(onPage(x0, y1), onPage(x1, y0), { at: at + 0.16, dur: 0.24, w, ink: 0.95, accent: 1, wobble: 1.0 }));
      };
      const addCircle = (arr, cx, cy, rx, ry, at, accent = 1, w = 3.8) => {
        const M = 26, turns = 1.08;
        for (let k = 0; k < M; k++) {
          const a0 = 1.8 + k / M * turns * 6.283, a1 = 1.8 + (k + 1.2) / M * turns * 6.283;
          arr.push(line(onPage(cx + Math.cos(a0) * rx, cy + Math.sin(a0) * ry), onPage(cx + Math.cos(a1) * rx, cy + Math.sin(a1) * ry),
            { at: at + k * 0.012, dur: 0.05, w, ink: 0.88, accent, wobble: 0.7 }));
        }
      };

      // Expressive hand-sketched almond eye in 3D space
      const sketchEye = (parent, cx, cy, cz, r, at) => {
        const list = [];
        for (const pass of [0, 1]) {
          const segs = 16, off = pass * 0.04, w = pass === 0 ? 4.6 : 2.6, ink = pass === 0 ? 0.92 : 0.45;
          for (let i = 0; i < segs; i++) {
            const u0 = i / segs, u1 = (i + 1) / segs;
            const x0 = cx + (u0 * 2 - 1) * r * 1.45, x1 = cx + (u1 * 2 - 1) * r * 1.45;
            const yU0 = cy + Math.sin(u0 * Math.PI) * r * 0.92 + off, yU1 = cy + Math.sin(u1 * Math.PI) * r * 0.92 + off;
            const yL0 = cy - Math.sin(u0 * Math.PI) * r * 0.72 - off, yL1 = cy - Math.sin(u1 * Math.PI) * r * 0.72 - off;
            list.push(line([x0, yU0, cz], [x1, yU1, cz], { at: at + i * 0.014, dur: 0.08, w, ink, wobble: 0.8 }));
            list.push(line([x0, yL0, cz], [x1, yL1, cz], { at: at + 0.08 + i * 0.014, dur: 0.08, w: w * 0.85, ink: ink * 0.9, wobble: 0.8 }));
          }
        }
        for (let k = 0; k < 22; k++) {
          const a0 = k / 22 * 6.283, a1 = (k + 1) / 22 * 6.283, ir = r * 0.66;
          list.push(line([cx + Math.cos(a0) * ir, cy + Math.sin(a0) * ir, cz + 0.02], [cx + Math.cos(a1) * ir, cy + Math.sin(a1) * ir, cz + 0.02],
            { at: at + 0.2 + k * 0.008, dur: 0.05, w: 3.6, ink: 0.88, wobble: 0.6 }));
        }
        for (let k = 0; k < 14; k++) {
          const a = k / 14 * 6.283;
          list.push(line([cx + Math.cos(a) * r * 0.32, cy + Math.sin(a) * r * 0.32, cz + 0.02], [cx + Math.cos(a) * r * 0.63, cy + Math.sin(a) * r * 0.63, cz + 0.02],
            { at: at + 0.35 + k * 0.008, dur: 0.05, w: 2.2, ink: 0.55, wobble: 0.5 }));
        }
        for (let k = 0; k < 10; k++) {
          const yy = cy + (k / 9 - 0.5) * r * 0.52;
          const dx = Math.sqrt(Math.max(0.01, (r * 0.3) ** 2 - (yy - cy) ** 2));
          list.push(line([cx - dx, yy, cz + 0.03], [cx + dx, yy, cz + 0.03], { at: at + 0.42 + k * 0.01, dur: 0.05, w: 4.8, ink: 0.94, wobble: 0.4 }));
        }
        strokes(list, { parent, ghost: 0 });
      };

      const makeWorld = () => { const g = new THREE.Group(); g.visible = false; scene.add(g); return g; };

      // ================================================================ BEAT 1 (0.00 - 6.12s)
      // "Existe um músculo bem acima do olho do seu cachorro / que os lobos simplesmente não têm."
      // Left: 3D Eye + LAOM Muscle Fiber + Red X at 3.85s. Right: Clean paper for pinned real video (dog_close -> wolf).
      const g1 = makeWorld(), p1 = makePageGroup();
      {
        const skull = solid(K.roundedBox(3.4, 2.3, 1.5, 0.35, 5), { parent: g1, at: 0.0, dur: 0.55, angle: 0.65, fan: 0.25, lift: 0.05, crease: 22 });
        skull.position.set(-2.6, 1.9, 0);
        sketchEye(g1, -2.55, 1.65, 0.78, 0.56, 0.15);

        const brow1 = solid(K.roundedBox(1.85, 0.28, 0.36, 0.09, 4), { parent: g1, at: 0.3, dur: 0.4, angle: 0.5, lift: 0.05 });
        brow1.position.set(-2.55, 2.48, 0.8);
        g1.userData.brow = brow1;

        const muscle1 = solid(K.roundedBox(0.55, 0.95, 0.32, 0.12, 4), { parent: g1, at: 0.5, dur: 0.45, wash: WASH, angle: 0.9, lift: 0.04 });
        muscle1.position.set(-1.95, 2.95, 0.85);
        g1.userData.muscle = muscle1;

        const list = [];
        addGuide(list, -840, -120, 390, 48, 0.05);
        list.push(...write('MUSCULO LAOM', { x: -840, y: 390, size: 48, w: 5.5, map: onPage, at: 0.1, accent: 1, ext: 0.5 }).list);
        list.push(...write('ACIMA DO OLHO DO CAO', { x: -840, y: 332, size: 28, w: 3.8, map: onPage, at: 0.55, ext: 0.5 }).list);
        addArrow(list, -230, 290, 20, 220, 1.15, 1, 4.2);

        // Wolf absence reveal at 3.80s
        addCross(list, -560, 160, -340, 20, 3.82, 9.0);
        addGuide(list, -840, -140, -340, 40, 3.85);
        list.push(...write('LOBOS: AUSENTE', { x: -840, y: -340, size: 40, w: 5.2, map: onPage, at: 3.9, accent: 1, ext: 0.5 }).list);
        list.push(...write('EXCLUSIVO DOS CAES DOMESTICOS', { x: -840, y: -395, size: 24, w: 3.4, map: onPage, at: 4.35, ext: 0.5 }).list);
        strokes(list, { parent: p1, ghost: 0 });
      }

      // ================================================================ BEAT 2 (6.12 - 15.55s)
      // "Ele serve para uma coisa só: puxar o canto de dentro da sobrancelha para cima e montar aquela carinha que mistura ternura com um pedido mudo impossível de ignorar."
      const g2 = makeWorld(), p2 = makePageGroup();
      {
        const head2 = solid(K.roundedBox(4.1, 2.8, 1.8, 0.42, 5), { parent: g2, at: 6.12, dur: 0.65, angle: 0.6, fan: 0.25, lift: 0.05, crease: 22 });
        head2.position.set(-2.1, 2.0, 0);

        const eyeWrap = new THREE.Group();
        eyeWrap.position.set(-2.1, 1.65, 0.94);
        g2.add(eyeWrap);
        sketchEye(eyeWrap, 0, 0, 0, 0.68, 6.25);
        g2.userData.eyeWrap = eyeWrap;

        const browPivot = new THREE.Group();
        browPivot.position.set(-3.15, 2.6, 0.96);
        g2.add(browPivot);
        const browBar = solid(K.roundedBox(2.25, 0.34, 0.38, 0.1, 4), { parent: browPivot, at: 6.4, dur: 0.5, angle: 0.5, lift: 0.04 });
        browBar.position.set(1.08, 0, 0);
        g2.userData.browPivot = browPivot;

        const pullCable = solid(K.roundedBox(0.32, 1.35, 0.28, 0.09, 4), { parent: g2, at: 6.75, dur: 0.55, wash: WASH, angle: 0.95, lift: 0.04 });
        pullCable.position.set(-1.05, 3.25, 0.98);
        g2.userData.pullCable = pullCable;

        // 3D animated force arrows above inner brow
        const arrow3d = [];
        for (let i = 0; i < 3; i++) {
          const ax = -1.3 + i * 0.26;
          arrow3d.push(line([ax, 3.55, 1.05], [ax, 4.35, 1.05], { at: 7.4 + i * 0.14, dur: 0.35, w: 4.5, ink: 0.92, accent: 1, wobble: 0.6 }));
          arrow3d.push(line([ax, 4.35, 1.05], [ax - 0.12, 4.15, 1.05], { at: 7.65 + i * 0.14, dur: 0.12, w: 4.2, ink: 0.92, accent: 1, wobble: 0.5 }));
          arrow3d.push(line([ax, 4.35, 1.05], [ax + 0.12, 4.15, 1.05], { at: 7.65 + i * 0.14, dur: 0.12, w: 4.2, ink: 0.92, accent: 1, wobble: 0.5 }));
        }
        strokes(arrow3d, { parent: g2, ghost: 0 });

        const list = [];
        addGuide(list, 130, 840, 355, 42, 6.3);
        list.push(...write('MECANISMO DO OLHAR', { x: 130, y: 355, size: 42, w: 5.2, map: onPage, at: 6.35, accent: 1, ext: 0.5 }).list);

        addCircledNum(list, 1, 165, 225, 32, 7.1);
        list.push(...write('PUXA O CANTO INTERNO', { x: 225, y: 238, size: 30, w: 4.0, map: onPage, at: 7.25, ext: 0.5 }).list);
        list.push(...write('DA SOBRANCELHA PARA CIMA', { x: 225, y: 196, size: 25, w: 3.4, map: onPage, at: 7.75, ext: 0.5 }).list);

        addCircledNum(list, 2, 165, 65, 32, 10.2);
        list.push(...write('OLHOS PARECEM MAIORES', { x: 225, y: 78, size: 30, w: 4.0, map: onPage, at: 10.35, ext: 0.5 }).list);
        list.push(...write('TRACO INFANTIL + TERNURA', { x: 225, y: 36, size: 25, w: 3.4, map: onPage, at: 10.95, ext: 0.5 }).list);

        addCircledNum(list, 3, 165, -95, 32, 12.9);
        list.push(...write('PEDIDO MUDO', { x: 225, y: -82, size: 34, w: 4.8, map: onPage, at: 13.05, accent: 1, ext: 0.5 }).list);
        list.push(...write('IMPOSSIVEL DE IGNORAR', { x: 225, y: -126, size: 25, w: 3.4, map: onPage, at: 13.6, ext: 0.5 }).list);
        addCircle(list, 405, -84, 210, 44, 14.0, 1, 3.6);
        strokes(list, { parent: p2, ghost: 0 });
      }

      // ================================================================ BEAT 3 (15.55 - 24.58s)
      // "Sabe aquela expressão de 'eu não como há três semanas', mesmo que o pote tenha ficado vazio faz cinco minutos? Pois é, ela tem engenharia por trás."
      const g3 = makeWorld(), p3 = makePageGroup();
      {
        // Left: 3D Wall Calendar (3 weeks crossed off)
        const cal = solid(K.roundedBox(2.3, 2.7, 0.25, 0.08, 4), { parent: g3, at: 15.55, dur: 0.6, angle: 0.45, lift: 0.05 });
        cal.position.set(-4.3, 2.15, 0);
        const calTop = solid(K.roundedBox(2.34, 0.52, 0.3, 0.06, 3), { parent: g3, at: 15.75, dur: 0.4, wash: WASH, angle: 0.8 });
        calTop.position.set(-4.3, 3.25, 0.04);
        const calLines = [];
        for (let r = 0; r < 3; r++) {
          const yy = 2.55 - r * 0.65;
          calLines.push(line([-5.2, yy, 0.16], [-3.4, yy, 0.16], { at: 16.0 + r * 0.2, dur: 0.2, w: 2.5, ink: 0.6 }));
          calLines.push(line([-5.05, yy + 0.2, 0.17], [-3.55, yy - 0.2, 0.17], { at: 16.4 + r * 0.25, dur: 0.2, w: 5.0, ink: 0.9, accent: 1 }));
        }
        strokes(calLines, { parent: g3, ghost: 0 });

        // Center-Right: 3D Empty Dog Food Bowl + 3 tiny crumbs
        const bowlOuter = solid(new THREE.CylinderGeometry(1.45, 1.85, 0.95, 24), { parent: g3, at: 18.85, dur: 0.65, angle: 0.55, fan: 0.2, lift: 0.06, crease: 26 });
        bowlOuter.position.set(-0.4, 0.48, 0.5);
        const bowlRim = solid(new THREE.TorusGeometry(1.45, 0.11, 10, 26).rotateX(Math.PI / 2), { parent: g3, at: 19.1, dur: 0.45, angle: 0.4 });
        bowlRim.position.set(-0.4, 0.95, 0.5);
        for (const [cx, cz] of [[-0.6, 0.4], [-0.15, 0.65], [-0.4, 0.2]]) {
          const crumb = solid(K.roundedBox(0.14, 0.08, 0.12, 0.03, 2), { parent: g3, at: 19.5, dur: 0.25, wash: WASH });
          crumb.position.set(cx, 0.98, cz);
        }

        // Right: 3D Stopwatch showing 5 MIN
        const clockBody = solid(new THREE.CylinderGeometry(1.15, 1.15, 0.34, 24).rotateX(Math.PI / 2), { parent: g3, at: 19.4, dur: 0.55, angle: 0.5, lift: 0.05, crease: 26 });
        clockBody.position.set(2.9, 2.35, 0);
        const clockKnob = solid(new THREE.CylinderGeometry(0.2, 0.2, 0.38, 12), { parent: g3, at: 19.65, dur: 0.3, wash: WASH });
        clockKnob.position.set(2.9, 3.65, 0);
        const handPivot = new THREE.Group();
        handPivot.position.set(2.9, 2.35, 0.22);
        g3.add(handPivot);
        const handMesh = solid(K.roundedBox(0.11, 0.85, 0.08, 0.03, 2), { parent: handPivot, at: 19.75, dur: 0.3, wash: WASH });
        handMesh.position.set(0, 0.36, 0);
        g3.userData.handPivot = handPivot;

        const list = [];
        list.push(...write('"NAO COMO HA 3 SEMANAS"', { x: -850, y: 375, size: 36, w: 4.5, map: onPage, at: 15.8, ext: 0.5 }).list);
        addGuide(list, 240, 860, -155, 36, 19.0);
        list.push(...write('POTE VAZIO: 5 MINUTOS', { x: 240, y: -155, size: 34, w: 4.6, map: onPage, at: 19.2, accent: 1, ext: 0.5 }).list);
        // Engineering reveal at 21.8s
        addGuide(list, -850, 840, -350, 48, 21.85);
        list.push(...write('ENGENHARIA EVOLUTIVA POR TRAS', { x: -580, y: -350, size: 46, w: 5.5, map: onPage, at: 21.95, accent: 1, ext: 0.5 }).list);
        strokes(list, { parent: p3, ghost: 0 });
      }

      // ================================================================ BEAT 4 (24.58 - 31.90s)
      // "O erro que quase todo mundo comete é olhar para essa cena e achar que é só chantagem barata por petisco."
      const g4 = makeWorld(), p4 = makePageGroup();
      {
        // 3D Hatched Balance Scale + Dog Bone / Petisco
        const base4 = solid(new THREE.CylinderGeometry(1.1, 1.35, 0.35, 20), { parent: g4, at: 24.6, dur: 0.5, angle: 0.5 });
        base4.position.set(-2.2, 0.18, 0);
        const pole4 = solid(new THREE.CylinderGeometry(0.12, 0.16, 3.0, 12), { parent: g4, at: 24.8, dur: 0.45 });
        pole4.position.set(-2.2, 1.7, 0);
        const beamPivot = new THREE.Group();
        beamPivot.position.set(-2.2, 3.1, 0);
        g4.add(beamPivot);
        solid(K.roundedBox(3.8, 0.18, 0.22, 0.05, 3), { parent: beamPivot, at: 25.0, dur: 0.45 });
        // Dog bone sitting on left pan
        const bone = new THREE.Group();
        bone.position.set(-1.45, 0.35, 0);
        beamPivot.add(bone);
        solid(K.roundedBox(1.3, 0.26, 0.26, 0.08, 3), { parent: bone, at: 25.4, dur: 0.45, wash: WASH });
        for (const [bx, by] of [[-0.65, 0.14], [-0.65, -0.14], [0.65, 0.14], [0.65, -0.14]]) {
          const knob = solid(new THREE.SphereGeometry(0.2, 12, 10), { parent: bone, at: 25.6, dur: 0.35, wash: WASH, edges: false });
          knob.position.set(bx, by, 0);
        }
        g4.userData.beamPivot = beamPivot;

        const list = [];
        addGuide(list, 110, 840, 290, 44, 24.8);
        list.push(...write('O ERRO COMUM', { x: 110, y: 290, size: 44, w: 5.2, map: onPage, at: 24.9, accent: 1, ext: 0.5 }).list);
        list.push(...write('ACHAR QUE E SO', { x: 110, y: 170, size: 36, w: 4.2, map: onPage, at: 26.2, ext: 0.5 }).list);
        list.push(...write('CHANTAGEM POR PETISCO', { x: 110, y: 105, size: 36, w: 4.6, map: onPage, at: 27.1, ext: 0.5 }).list);
        // Big Red X at 28.5s
        addCross(list, 95, 195, 790, 75, 28.5, 9.0);
        list.push(...write('NAO E SO COMIDA.', { x: 110, y: -40, size: 38, w: 5.0, map: onPage, at: 29.4, accent: 1, ext: 0.5 }).list);
        strokes(list, { parent: p4, ghost: 0 });
      }

      // ================================================================ BEAT 5 (31.90 - 39.75s)
      // "Só que quatro estudos publicados em revistas pesadas como a PNAS e a Science mostraram algo muito mais interessante."
      const g5 = makeWorld(), p5 = makePageGroup();
      {
        // 4 Fanned 3D Scientific Journal Volumes (clearly separated in depth & angle)
        const vols = [
          { x: -5.4, z: -1.1, ry:  0.28, at: 32.0, wash: null },
          { x: -3.7, z: -0.4, ry:  0.14, at: 32.6, wash: null },
          { x: -2.0, z:  0.3, ry: -0.02, at: 33.2, wash: WASH }, // Science
          { x: -0.4, z:  1.0, ry: -0.18, at: 33.8, wash: WASH }, // PNAS
        ];
        vols.forEach((v, idx) => {
          const b = solid(K.roundedBox(1.45, 2.35, 0.28, 0.05, 3), { parent: g5, at: v.at, dur: 0.55, wash: v.wash, angle: 0.45 + idx * 0.12, lift: 0.05, crease: 18 });
          b.position.set(v.x, 1.35 + idx * 0.12, v.z);
          b.rotation.y = v.ry;
        });

        const list = [];
        addGuide(list, 60, 840, 355, 42, 32.1);
        list.push(...write('4 ESTUDOS CIENTIFICOS', { x: 60, y: 355, size: 40, w: 5.2, map: onPage, at: 32.2, accent: 1, ext: 0.5 }).list);

        addCircledNum(list, 1, 175, 220, 28, 33.0);
        list.push(...write('CURRENT BIOLOGY (2003)', { x: 230, y: 220, size: 28, w: 3.8, map: onPage, at: 33.15, ext: 0.5 }).list);

        addCircledNum(list, 2, 175, 110, 28, 33.8);
        list.push(...write('BEHAVIOURAL PROC. (2015)', { x: 230, y: 110, size: 28, w: 3.8, map: onPage, at: 33.95, ext: 0.5 }).list);

        addCircledNum(list, 3, 175, -10, 30, 35.2);
        list.push(...write('PNAS (2019)', { x: 230, y: -10, size: 38, w: 5.4, map: onPage, at: 35.3, accent: 1, ext: 0.5 }).list);
        addCircle(list, 390, -10, 175, 42, 35.75, 1, 3.6);

        addCircledNum(list, 4, 175, -135, 30, 36.7);
        list.push(...write('SCIENCE (2015)', { x: 230, y: -135, size: 38, w: 5.4, map: onPage, at: 36.8, accent: 1, ext: 0.5 }).list);
        addCircle(list, 425, -135, 210, 42, 37.25, 1, 3.6);

        strokes(list, { parent: p5, ghost: 0 });
      }

      // ================================================================ BEAT 6 (39.75 - 47.20s)
      // "Para conseguir falar com a gente, os cães mudaram o próprio rosto e abriram um circuito químico dentro do nosso corpo."
      const g6 = makeWorld(), p6 = makePageGroup();
      {
        // Left: Wolf head block -> Dog head block (face evolution)
        const wBlock = solid(K.roundedBox(2.0, 1.9, 1.4, 0.25, 4), { parent: g6, at: 39.8, dur: 0.55, angle: 0.6 });
        wBlock.position.set(-4.3, 2.0, 0);
        sketchEye(g6, -4.3, 1.9, 0.73, 0.36, 40.0);
        const wBrow = solid(K.roundedBox(1.3, 0.22, 0.28, 0.06, 3), { parent: g6, at: 40.1, dur: 0.35 });
        wBrow.position.set(-4.3, 2.48, 0.74);

        const dBlock = solid(K.roundedBox(2.0, 1.9, 1.4, 0.32, 4), { parent: g6, at: 41.2, dur: 0.55, angle: 0.5 });
        dBlock.position.set(-1.1, 2.0, 0);
        sketchEye(g6, -1.1, 1.85, 0.73, 0.44, 41.4);
        const dBrow = solid(K.roundedBox(1.3, 0.24, 0.28, 0.07, 3), { parent: g6, at: 41.5, dur: 0.35, wash: WASH });
        dBrow.position.set(-1.1, 2.58, 0.74);
        dBrow.rotation.z = 0.28;

        // Right: Chemical circuit loop (3D ring + pulsing nodes)
        const loopRing = solid(new THREE.TorusGeometry(1.45, 0.14, 12, 32), { parent: g6, at: 43.9, dur: 0.75, wash: WASH, angle: 0.85, crease: 26 });
        loopRing.position.set(3.1, 2.1, 0);
        g6.userData.loopRing = loopRing;
        for (let i = 0; i < 6; i++) {
          const a = i / 6 * Math.PI * 2;
          const node = solid(new THREE.SphereGeometry(0.22, 12, 10), { parent: g6, at: 44.3 + i * 0.12, dur: 0.3, wash: WASH, edges: false });
          node.position.set(3.1 + Math.cos(a) * 1.45, 2.1 + Math.sin(a) * 1.45, 0.18);
        }

        const list = [];
        list.push(...write('LOBO', { x: -750, y: 345, size: 32, w: 4.2, map: onPage, at: 40.1, ext: 0.5 }).list);
        addArrow(list, -610, 355, -455, 355, 41.0, 1, 4.5);
        list.push(...write('CAO', { x: -425, y: 345, size: 34, w: 4.8, map: onPage, at: 41.3, accent: 1, ext: 0.5 }).list);
        list.push(...write('MUDARAM O PROPRIO ROSTO', { x: -830, y: -300, size: 34, w: 4.6, map: onPage, at: 41.8, ext: 0.5 }).list);

        addGuide(list, 175, 835, 345, 40, 44.0);
        list.push(...write('CIRCUITO QUIMICO', { x: 175, y: 345, size: 40, w: 5.2, map: onPage, at: 44.1, accent: 1, ext: 0.5 }).list);
        list.push(...write('OCITOCINA: CAO + HUMANO', { x: 175, y: -300, size: 30, w: 4.2, map: onPage, at: 44.3, cps: 28, accent: 1, ext: 0.5 }).list);
        strokes(list, { parent: p6, ghost: 0 });
      }

      // ================================================================ BEAT 7 (47.20 - 61.88s)
      // "E no último desses estudos, cientistas treinaram cães acordados para entrar numa máquina de ressonância magnética só para descobrir o que acende na cabeça deles quando pensam em nós."
      const g7 = makeWorld(), p7 = makePageGroup();
      {
        // 3D Hatched fMRI Scanner Gantry + Sliding Bed
        const gantry = solid(K.roundedBox(3.8, 3.6, 2.1, 0.55, 5), { parent: g7, at: 47.25, dur: 0.85, angle: 0.55, fan: 0.2, lift: 0.05, crease: 22 });
        gantry.position.set(-2.3, 1.9, -0.4);
        const boreRing = solid(new THREE.TorusGeometry(1.05, 0.22, 12, 28), { parent: g7, at: 48.0, dur: 0.6, angle: 0.4 });
        boreRing.position.set(-2.3, 2.0, 0.68);
        const bed = solid(K.roundedBox(1.45, 0.28, 3.6, 0.06, 3), { parent: g7, at: 48.6, dur: 0.55, angle: 0.45 });
        bed.position.set(-2.3, 1.25, 1.75);
        // Awake dog head silhouette resting on bed
        const dogHead = solid(K.roundedBox(0.85, 0.72, 1.1, 0.22, 4), { parent: g7, at: 49.4, dur: 0.55, angle: 0.5 });
        dogHead.position.set(-2.3, 1.78, 2.05);
        const earL = solid(K.roundedBox(0.22, 0.55, 0.35, 0.07, 3), { parent: g7, at: 49.8, dur: 0.35 });
        earL.position.set(-2.78, 1.85, 1.9);
        const earR = solid(K.roundedBox(0.22, 0.55, 0.35, 0.07, 3), { parent: g7, at: 49.85, dur: 0.35 });
        earR.position.set(-1.82, 1.85, 1.9);

        // Exploded 3D Brain Cutaway rising above scanner at 53.2s
        const brainWrap = new THREE.Group();
        brainWrap.position.set(-2.3, 4.45, 0.2);
        g7.add(brainWrap);
        const brainShell = solid(K.roundedBox(2.2, 1.45, 1.5, 0.55, 5), { parent: brainWrap, at: 53.2, dur: 0.75, angle: 0.6, lift: 0.08, crease: 20 });
        const caudate = solid(new THREE.SphereGeometry(0.46, 16, 14), { parent: brainWrap, at: 55.2, dur: 0.6, wash: WASH, edges: false });
        caudate.position.set(0.1, 0.05, 0.62);
        g7.userData.brainWrap = brainWrap;
        g7.userData.caudate = caudate;

        const list = [];
        addGuide(list, 50, 840, 355, 40, 47.5);
        list.push(...write('RESSONANCIA MAGNETICA', { x: 50, y: 355, size: 38, w: 5.0, map: onPage, at: 47.6, accent: 1, ext: 0.5 }).list);

        addCircledNum(list, 1, 165, 220, 30, 49.2);
        list.push(...write('CAES TREINADOS ACORDADOS', { x: 225, y: 225, size: 28, w: 4.0, map: onPage, at: 49.35, ext: 0.5 }).list);
        list.push(...write('SEM SEDACAO, POR VONTADE PROPRIA', { x: 225, y: 185, size: 22, w: 3.2, map: onPage, at: 50.2, ext: 0.5 }).list);

        addCircledNum(list, 2, 165, 45, 30, 53.4);
        list.push(...write('O QUE ACENDE NO CEREBRO', { x: 225, y: 50, size: 30, w: 4.4, map: onPage, at: 53.55, accent: 1, ext: 0.5 }).list);
        list.push(...write('QUANDO PENSAM EM NOS?', { x: 225, y: 5, size: 28, w: 4.0, map: onPage, at: 56.2, ext: 0.5 }).list);
        addCircle(list, 470, 50, 260, 44, 57.0, 1, 3.6);
        strokes(list, { parent: p7, ghost: 0 });
      }

      // ================================================================ BEAT 8 (61.88 - 71.00s)
      // "Antes de ir para os laboratórios, repara em duas cenas que todo mundo que tem cachorro conhece de cor. A primeira começa antes mesmo de você girar a chave."
      // 67.60-71.00s: Right half reserved for pinned real video `door_2.mp4`!
      const g8 = makeWorld(), p8 = makePageGroup();
      {
        // Left: 3D Hatched Front Door + Recessed Panels + Turning Key
        const doorFrame = solid(K.roundedBox(2.4, 3.8, 0.3, 0.06, 3), { parent: g8, at: 62.1, dur: 0.7, angle: 0.55, lift: 0.05, crease: 18 });
        doorFrame.position.set(-3.1, 2.0, -0.2);
        const dp = [];
        for (const [y0, y1] of [[2.2, 3.5], [0.55, 1.85]]) {
          dp.push(line([-4.0, y0, -0.02], [-2.2, y0, -0.02], { at: 62.4, dur: 0.3, w: 3.4, ink: 0.75 }));
          dp.push(line([-2.2, y0, -0.02], [-2.2, y1, -0.02], { at: 62.5, dur: 0.3, w: 3.4, ink: 0.75 }));
          dp.push(line([-2.2, y1, -0.02], [-4.0, y1, -0.02], { at: 62.6, dur: 0.3, w: 3.4, ink: 0.75 }));
          dp.push(line([-4.0, y1, -0.02], [-4.0, y0, -0.02], { at: 62.7, dur: 0.3, w: 3.4, ink: 0.75 }));
        }
        strokes(dp, { parent: g8, ghost: 0 });
        const keyPivot = new THREE.Group();
        keyPivot.position.set(-2.25, 1.85, 0.35);
        g8.add(keyPivot);
        solid(new THREE.TorusGeometry(0.32, 0.08, 8, 18), { parent: keyPivot, at: 67.2, dur: 0.45, wash: WASH });
        const keyShaft = solid(K.roundedBox(0.85, 0.14, 0.12, 0.03, 2), { parent: keyPivot, at: 67.45, dur: 0.35, wash: WASH });
        keyShaft.position.set(0.65, 0, 0);
        g8.userData.keyPivot = keyPivot;

        const list = [];
        addGuide(list, -840, -100, 385, 44, 62.0);
        list.push(...write('DUAS CENAS DE COR', { x: -840, y: 385, size: 44, w: 5.2, map: onPage, at: 62.1, accent: 1, ext: 0.5 }).list);

        addCircledNum(list, 1, -800, 275, 30, 67.2);
        list.push(...write('ANTES DE GIRAR A CHAVE', { x: -740, y: 275, size: 30, w: 4.4, map: onPage, at: 67.4, accent: 1, ext: 0.5 }).list);
        addArrow(list, -230, 275, 25, 220, 67.9, 1, 4.2);

        list.push(...write('2  A SEGUNDA CENA (LOGO DEPOIS)', { x: -840, y: -360, size: 24, w: 3.0, map: onPage, at: 64.5, ext: 0.5 }).list);
        strokes(list, { parent: p8, ghost: 0 });
      }

      // ================================================================ BEAT 9 (71.00 - 77.04s)
      // "Ele já está lá pendurado na janela, quase sorrindo, com o rabo parecendo um limpador de para-brisa no máximo."
      // 74.28-79.20s: Right half reserved for pinned real video `dog_tail.mp4`!
      const g9 = makeWorld(), p9 = makePageGroup();
      {
        // Left: 3D Hatched Window Frame + Sill + Joyful Dog Silhouette + Animated Red Wiper Gauge
        const sill = solid(K.roundedBox(3.4, 0.28, 0.85, 0.06, 3), { parent: g9, at: 71.05, dur: 0.45, angle: 0.5 });
        sill.position.set(-2.8, 1.05, 0);
        const postL = solid(K.roundedBox(0.26, 2.9, 0.35, 0.05, 3), { parent: g9, at: 71.2, dur: 0.4 });
        postL.position.set(-4.3, 2.5, 0);
        const postR = solid(K.roundedBox(0.26, 2.9, 0.35, 0.05, 3), { parent: g9, at: 71.25, dur: 0.4 });
        postR.position.set(-1.3, 2.5, 0);
        const topBar = solid(K.roundedBox(3.4, 0.26, 0.38, 0.05, 3), { parent: g9, at: 71.35, dur: 0.4 });
        topBar.position.set(-2.8, 3.9, 0);

        // Joyful dog head perched on sill
        const dHead9 = solid(K.roundedBox(1.2, 1.1, 0.95, 0.3, 4), { parent: g9, at: 71.55, dur: 0.5, angle: 0.45 });
        dHead9.position.set(-2.8, 1.85, 0.15);
        sketchEye(g9, -3.1, 2.02, 0.66, 0.19, 71.7);
        sketchEye(g9, -2.5, 2.02, 0.66, 0.19, 71.75);

        // Animated Red Windshield-Wiper Tail Pivot + Dashed Red Arc
        const wiperPivot = new THREE.Group();
        wiperPivot.position.set(-2.8, 2.95, 0.5);
        g9.add(wiperPivot);
        const wiperArm = solid(K.roundedBox(0.18, 1.25, 0.16, 0.05, 3), { parent: wiperPivot, at: 73.6, dur: 0.35, wash: WASH });
        wiperArm.position.set(0, 0.62, 0);
        g9.userData.wiperPivot = wiperPivot;
        const arcLines = [];
        for (let k = 0; k < 12; k++) {
          if (k % 2 === 1) continue;
          const a0 = -0.95 + (k / 12) * 1.9, a1 = -0.95 + ((k + 1) / 12) * 1.9;
          arcLines.push(line([-2.8 + Math.sin(a0) * 1.35, 2.95 + Math.cos(a0) * 1.35, 0.52], [-2.8 + Math.sin(a1) * 1.35, 2.95 + Math.cos(a1) * 1.35, 0.52],
            { at: 73.7 + k * 0.03, dur: 0.15, w: 4.0, ink: 0.85, accent: 1 }));
        }
        strokes(arcLines, { parent: g9, ghost: 0 });

        const list = [];
        addGuide(list, -840, -100, 385, 42, 71.1);
        list.push(...write('PENDURADO NA JANELA', { x: -840, y: 385, size: 42, w: 5.0, map: onPage, at: 71.2, ext: 0.5 }).list);
        list.push(...write('MODO LIMPADOR: MAXIMO', { x: -840, y: -345, size: 38, w: 5.2, map: onPage, at: 73.9, accent: 1, ext: 0.5 }).list);
        addArrow(list, -230, -335, 30, -180, 74.4, 1, 4.2);
        strokes(list, { parent: p9, ghost: 0 });
      }

      // ================================================================ BEAT 10 (77.04 - 83.14s)
      // "A porta abre e vira uma festa sem tamanho pela sala, mesmo quando você só saiu dez minutos para comprar pão."
      const g10 = makeWorld(), p10 = makePageGroup();
      {
        // Left: 3D Hatched Door Swinging Wide Open!
        const doorHinge = new THREE.Group();
        doorHinge.position.set(-4.3, 0.2, 0);
        g10.add(doorHinge);
        const doorLeaf = solid(K.roundedBox(2.2, 3.6, 0.22, 0.05, 3), { parent: doorHinge, at: 77.05, dur: 0.5, angle: 0.5 });
        doorLeaf.position.set(1.1, 1.8, 0);
        g10.userData.doorHinge = doorHinge;

        // Right (revealed cleanly after 79.25s): 10 MIN Stopwatch + French Baguette Bread Bag
        const breadGroup = new THREE.Group();
        breadGroup.position.set(2.3, 0, 0);
        g10.add(breadGroup);
        const bag = solid(K.roundedBox(1.5, 2.0, 0.85, 0.08, 3), { parent: breadGroup, at: 79.4, dur: 0.55, angle: 0.55 });
        bag.position.set(0, 1.1, 0);
        const baguette = solid(new THREE.CylinderGeometry(0.24, 0.24, 1.8, 12), { parent: breadGroup, at: 79.75, dur: 0.45, wash: WASH });
        baguette.position.set(0.25, 2.35, 0);
        baguette.rotation.z = -0.25;
        g10.userData.breadGroup = breadGroup;

        const list = [];
        addGuide(list, -840, -100, 385, 44, 77.1);
        list.push(...write('A PORTA ABRE...', { x: -840, y: 385, size: 44, w: 5.2, map: onPage, at: 77.2, accent: 1, ext: 0.5 }).list);
        list.push(...write('FESTA PELA SALA!', { x: -840, y: 325, size: 32, w: 4.2, map: onPage, at: 78.1, ext: 0.5 }).list);

        addGuide(list, 80, 840, -295, 44, 79.6);
        list.push(...write('SO 10 MINUTOS', { x: 80, y: -295, size: 44, w: 5.4, map: onPage, at: 79.7, accent: 1, ext: 0.5 }).list);
        list.push(...write('PARA COMPRAR PAO', { x: 80, y: -355, size: 32, w: 4.2, map: onPage, at: 80.5, ext: 0.5 }).list);
        strokes(list, { parent: p10, ghost: 0 });
      }

      const worlds = [
        { g: g1, p: p1, t0: 0.00,  t1: 6.12 },
        { g: g2, p: p2, t0: 6.12,  t1: 15.55 },
        { g: g3, p: p3, t0: 15.55, t1: 24.58 },
        { g: g4, p: p4, t0: 24.58, t1: 31.90 },
        { g: g5, p: p5, t0: 31.90, t1: 39.75 },
        { g: g6, p: p6, t0: 39.75, t1: 47.20 },
        { g: g7, p: p7, t0: 47.20, t1: 61.88 },
        { g: g8, p: p8, t0: 61.88, t1: 71.00 },
        { g: g9, p: p9, t0: 71.00, t1: 77.04 },
        { g: g10, p: p10, t0: 77.04, t1: 83.20 },
      ];

      return {
        update(t) {
          kit.U.uTime.value = t;
          kit.U.uBoil.value = Math.floor(t * 7.5 + 0.5);

          for (const w of worlds) {
            const on = t >= w.t0 && t < w.t1;
            w.g.visible = on;
            w.p.visible = on;
          }

          // Default: no eraser rub
          rub.set(-9999, -9999, 0, 0);

          if (t < 6.12) {
            // Beat 1
            const u = K.seg(t, 0.0, 6.12, K.ease.inOut);
            K.look(camera, [K.lerp(-1.5, -0.4, u), K.lerp(2.2, 2.5, u), 14.5], [-0.4, 2.0, 0]);
            const pull = K.seg(t, 1.2, 2.8, K.ease.out) * (1 - K.seg(t, 3.7, 4.0, K.ease.in));
            g1.userData.brow.rotation.z = 0.24 * pull;
            g1.userData.brow.position.y = 2.48 + 0.14 * pull;
            g1.userData.muscle.scale.y = 1 - 0.18 * pull;
          } else if (t < 15.55) {
            // Beat 2: Brow puller + Optical illusion
            const u = K.seg(t, 6.12, 15.55, K.ease.inOut);
            K.look(camera, [K.lerp(-1.2, 0.9, u), K.lerp(2.3, 2.8, u), K.lerp(13.8, 12.6, u)], [-0.2, 2.0, 0]);
            const pull = K.seg(t, 7.0, 9.6, K.ease.out);
            g2.userData.browPivot.rotation.z = 0.34 * pull;
            g2.userData.pullCable.scale.y = 1 - 0.24 * pull;
            g2.userData.pullCable.position.y = 3.25 + 0.16 * pull;
            const eyeGrow = 1 + 0.22 * K.seg(t, 10.0, 12.5, K.ease.out);
            g2.userData.eyeWrap.scale.setScalar(eyeGrow);
          } else if (t < 24.58) {
            // Beat 3: Calendar -> Empty Bowl + 5 MIN Stopwatch -> Eraser rub
            const u = K.seg(t, 15.55, 24.58, K.ease.inOut);
            K.look(camera, [K.lerp(-3.2, 1.2, u), K.lerp(2.5, 2.9, u), K.lerp(14.5, 13.8, u)], [K.lerp(-1.8, 0.2, u), 1.8, 0]);
            const sweep = K.seg(t, 19.6, 21.5, K.ease.out);
            g3.userData.handPivot.rotation.z = -sweep * 1.1;
            // Eraser rub across "3 SEMANAS" at 21.6-22.7s
            if (t >= 21.6 && t <= 22.8) {
              const ru = (t - 21.6) / 1.2;
              rub.set(K.lerp(120, 760, ru), 915 + Math.sin(ru * 18) * 18, 220, 80);
            }
          } else if (t < 31.90) {
            // Beat 4: Balance Scale + Bone -> Red X -> Eraser
            const u = K.seg(t, 24.58, 31.90, K.ease.inOut);
            K.look(camera, [K.lerp(-1.5, 0.8, u), 2.5, 13.8], [-0.4, 1.9, 0]);
            g4.userData.beamPivot.rotation.z = Math.sin(t * 2.2) * 0.12 - 0.14;
            if (t >= 30.3 && t <= 31.7) {
              const ru = (t - 30.3) / 1.4;
              rub.set(K.lerp(1050, 1750, ru), 650 + Math.sin(ru * 20) * 24, 240, 90);
            }
          } else if (t < 39.75) {
            // Beat 5: 4 Scientific Journals
            const u = K.seg(t, 31.90, 39.75, K.ease.inOut);
            K.look(camera, [K.lerp(-2.2, 0.6, u), K.lerp(2.4, 3.0, u), 14.2], [-0.5, 1.7, 0]);
          } else if (t < 47.20) {
            // Beat 6: Wolf -> Dog + Chemical Loop
            const u = K.seg(t, 39.75, 47.20, K.ease.inOut);
            K.look(camera, [K.lerp(-2.8, 1.4, u), 2.4, 15.2], [K.lerp(-1.2, 0.4, u), 2.0, 0]);
            g6.userData.loopRing.rotation.z = -(t - 43.9) * 0.9;
          } else if (t < 61.88) {
            // Beat 7: fMRI Scanner + Exploded Brain + Pulsing Caudate
            const u = K.seg(t, 47.20, 61.88, K.ease.inOut);
            K.look(camera, [K.lerp(-1.8, 1.2, u), K.lerp(2.6, 3.7, u), K.lerp(15.4, 13.6, u)], [-0.4, K.lerp(2.0, 2.8, u), 0.2]);
            const rise = K.seg(t, 53.2, 55.0, K.ease.out);
            g7.userData.brainWrap.visible = t >= 53.15;
            g7.userData.brainWrap.position.y = K.lerp(3.2, 4.45, rise);
            const pulse = 1 + 0.14 * Math.sin(t * 5.0) * K.seg(t, 55.2, 56.0, K.ease.out);
            g7.userData.caudate.scale.setScalar(pulse);
          } else if (t < 71.00) {
            // Beat 8: Two Scenes + Key Turning
            const u = K.seg(t, 61.88, 71.00, K.ease.inOut);
            K.look(camera, [K.lerp(-2.0, -0.8, u), 2.3, 14.5], [-0.4, 2.0, 0]);
            const turn = K.seg(t, 68.0, 70.2, K.ease.inOut);
            g8.userData.keyPivot.rotation.z = -turn * 1.45;
          } else if (t < 77.04) {
            // Beat 9: Window + Dog + High-Speed Wiper
            const u = K.seg(t, 71.00, 77.04, K.ease.inOut);
            K.look(camera, [K.lerp(-1.8, -0.6, u), 2.4, 14.5], [-0.4, 2.1, 0]);
            const wag = Math.sin((t - 73.5) * 15.0) * 0.85 * K.seg(t, 73.5, 74.1, K.ease.out);
            g9.userData.wiperPivot.rotation.z = wag;
          } else {
            // Beat 10: Door Swinging Open + 10 MIN Bread Bag
            const u = K.seg(t, 77.04, 83.14, K.ease.inOut);
            K.look(camera, [K.lerp(-2.2, 0.8, u), 2.4, 14.8], [K.lerp(-1.0, 0.2, u), 2.0, 0]);
            const open = K.seg(t, 77.1, 78.9, K.ease.out);
            g10.userData.doorHinge.rotation.y = -open * 1.35;
            g10.userData.breadGroup.visible = t >= 79.35;
          }

          // Pin active page group to camera (scaled into near..far!)
          camera.updateMatrixWorld();
          for (const w of worlds) {
            if (w.p.visible) {
              w.p.position.copy(camera.position);
              w.p.quaternion.copy(camera.quaternion);
              w.p.scale.setScalar(PAGE_AT * FV);
              w.p.updateMatrixWorld();
            }
          }
        },
      };
    },

    // Faithful Pencil Sketch SFX — ONLY triggered when graphite, marker, or eraser actually acts on screen!
    sound(k) {
      const r = globalThis.K.rng(42);
      const pencil = (t, dur = 0.25, gain = 0.65, pan = 0) => k.play('stroke', t, { material: 'pencil', dur, gain: gain * 0.45, pan });
      const lines = (t, n, gap, dur, gain, pan) => { for (let i = 0; i < n; i++) pencil(t + i * gap, dur * r.range(0.8, 1.2), gain * r.range(0.8, 1.1), pan + r.range(-0.12, 0.12)); };
      const mark = (t, dur = 0.42, gain = 0.55, pan = 0) => k.play('stroke', t, { material: 'marker', dur, gain, pan });
      const erase = (t, dur = 0.85, gain = 1.3, pan = 0) => k.play('erase', t, { dur, gain, pan });

      // Beat 1: eye/LAOM draw + red X on wolf
      lines(0.10, 6, 0.09, 0.11, 0.65, -0.35);
      mark(0.55, 0.42, 0.50, -0.25);
      mark(3.82, 0.45, 0.60, -0.30);

      // Beat 2: brow mechanism + 3 notes + circle
      lines(6.20, 7, 0.09, 0.11, 0.65, -0.20);
      mark(6.80, 0.45, 0.55, -0.15);
      lines(10.25, 6, 0.08, 0.10, 0.55, 0.25);
      mark(14.00, 0.45, 0.55, 0.30);

      // Beat 3: calendar + bowl + stopwatch + eraser rub
      lines(15.65, 6, 0.09, 0.11, 0.60, -0.30);
      lines(18.90, 6, 0.09, 0.11, 0.65, 0.10);
      erase(21.65, 0.95, 1.35, -0.25);
      mark(22.05, 0.48, 0.55, 0.0);

      // Beat 4: balance/bone + red X + eraser
      lines(24.65, 6, 0.09, 0.11, 0.60, -0.25);
      mark(28.50, 0.48, 0.65, 0.20);
      erase(30.35, 1.00, 1.35, 0.25);

      // Beat 5: 4 scientific journals + PNAS + Science highlights
      lines(32.05, 7, 0.09, 0.10, 0.60, -0.25);
      lines(33.20, 5, 0.09, 0.10, 0.55, 0.25);
      mark(35.35, 0.45, 0.58, 0.30);
      mark(36.85, 0.45, 0.58, 0.30);

      // Beat 6: Wolf->Dog morph + chemical circuit
      lines(39.85, 6, 0.09, 0.11, 0.60, -0.30);
      mark(41.45, 0.42, 0.55, -0.10);
      mark(44.00, 0.50, 0.58, 0.30);

      // Beat 7: fMRI scanner + brain rise + caudate glow
      lines(47.30, 8, 0.09, 0.12, 0.65, -0.25);
      lines(49.40, 5, 0.09, 0.10, 0.55, -0.20);
      lines(53.25, 6, 0.09, 0.11, 0.60, -0.20);
      mark(55.25, 0.55, 0.60, 0.20);

      // Beat 8: two scenes + key turning
      lines(62.05, 6, 0.09, 0.11, 0.60, -0.30);
      mark(67.25, 0.42, 0.55, -0.25);

      // Beat 9: window + wiper arc
      lines(71.10, 6, 0.09, 0.11, 0.65, -0.30);
      mark(73.75, 0.45, 0.58, -0.25);

      // Beat 10: door opening + 10 min bread bag
      lines(77.10, 5, 0.09, 0.10, 0.60, -0.30);
      lines(79.45, 6, 0.09, 0.11, 0.60, 0.25);
      mark(79.75, 0.45, 0.55, 0.25);
    },
  });
}
"""

out = pathlib.Path("videos/2026-12-06-o-olhar-deles/filme/intro_pencil/base/style.js")
out.write_text(CUSTOM_STYLE, encoding="utf-8")
print("Wrote", out, "bytes:", len(CUSTOM_STYLE))
