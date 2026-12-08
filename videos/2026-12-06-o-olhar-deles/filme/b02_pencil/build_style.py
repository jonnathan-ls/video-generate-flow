import pathlib

src = pathlib.Path("studio/estilos/pencil/base/style.js").read_text(encoding="utf-8")
# Extract NOISE, pencilKit, and PAPER_FILTER verbatim from official base
i_start = src.index("  const NOISE = `")
i_end = src.index("  // ================================================================ THE STYLE")
KIT_CODE = src[i_start:i_end]

CUSTOM_STYLE = r"""{
  const DURATION = 27.0;
  const PAPER = '#f2ede0', GRAPHITE = '#33343a', ACCENT = '#c8563c', WASH = '#e69c78';
""" + KIT_CODE + r"""
  // ================================================================ NIMEL CAPÍTULO 1 — 6 PENCIL SKETCH 3D BURSTS
  registerStyle({
    id: 'pencil-sketch-nimel-cap1',
    name: 'Pencil Sketch — Nimel Cap 1',
    family: 'Filters over 3D',
    topic: 'O Músculo Que Lobos Não Têm (6 cenas científicas em Lápis)',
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
        smudgeA: { value: new THREE.Vector4(360, 140, 220, 65) },
        smudgeB: { value: new THREE.Vector4(1620, 80, 210, 55) },
      });

      K.sun(S, { pos: [-8, 15, 10], target: [0, 1.5, 0], power: Math.PI, size: 12, soft: 0.22 });
      scene.add(new THREE.AmbientLight('#ffffff', Math.PI * 0.34));

      // Ground plane with subtle cast shadows
      solid(new THREE.PlaneGeometry(120, 120).rotateX(-Math.PI / 2), { edges: false, cast: false, angle: 0.45, fan: 0, lift: 0.08 });

      // Page-space helper (resolution-independent 1920x1080 virtual canvas!)
      const FV = 2 * Math.tan(THREE.MathUtils.degToRad(S.R.fov) / 2) / 1080;
      const PZ = -1 / FV, PAGE_AT = 8;
      const onPage = (x, y) => [x, y, PZ];

      // Helper to sketch an expressive anatomical eye (almond lids, iris ring, hatched pupil, cornea highlight)
      const sketchEye = (parent, cx, cy, cz, r, at) => {
        const list = [];
        // Upper & lower almond eyelid curves (double-pass graphite sketch)
        for (const pass of [0, 1]) {
          const segs = 16, off = pass * 0.04, w = pass === 0 ? 4.4 : 2.6, ink = pass === 0 ? 0.92 : 0.45;
          for (let i = 0; i < segs; i++) {
            const u0 = i / segs, u1 = (i + 1) / segs;
            const x0 = cx + (u0 * 2 - 1) * r * 1.45, x1 = cx + (u1 * 2 - 1) * r * 1.45;
            const yU0 = cy + Math.sin(u0 * Math.PI) * r * 0.92 + off, yU1 = cy + Math.sin(u1 * Math.PI) * r * 0.92 + off;
            const yL0 = cy - Math.sin(u0 * Math.PI) * r * 0.72 - off, yL1 = cy - Math.sin(u1 * Math.PI) * r * 0.72 - off;
            list.push(line([x0, yU0, cz], [x1, yU1, cz], { at: at + i * 0.015, dur: 0.08, w, ink, wobble: 0.8 }));
            list.push(line([x0, yL0, cz], [x1, yL1, cz], { at: at + 0.1 + i * 0.015, dur: 0.08, w: w * 0.85, ink: ink * 0.9, wobble: 0.8 }));
          }
        }
        // Iris outer ring
        for (let k = 0; k < 22; k++) {
          const a0 = k / 22 * 6.283, a1 = (k + 1) / 22 * 6.283, ir = r * 0.66;
          list.push(line([cx + Math.cos(a0) * ir, cy + Math.sin(a0) * ir, cz + 0.02], [cx + Math.cos(a1) * ir, cy + Math.sin(a1) * ir, cz + 0.02],
            { at: at + 0.22 + k * 0.008, dur: 0.05, w: 3.6, ink: 0.88, wobble: 0.6 }));
        }
        // Radial iris hatching + dark sketched pupil
        for (let k = 0; k < 14; k++) {
          const a = k / 14 * 6.283;
          list.push(line([cx + Math.cos(a) * r * 0.32, cy + Math.sin(a) * r * 0.32, cz + 0.02], [cx + Math.cos(a) * r * 0.63, cy + Math.sin(a) * r * 0.63, cz + 0.02],
            { at: at + 0.38 + k * 0.008, dur: 0.05, w: 2.2, ink: 0.55, wobble: 0.5 }));
        }
        for (let k = 0; k < 10; k++) {
          const yy = cy + (k / 9 - 0.5) * r * 0.52;
          const dx = Math.sqrt(Math.max(0.01, (r * 0.3) ** 2 - (yy - cy) ** 2));
          list.push(line([cx - dx, yy, cz + 0.03], [cx + dx, yy, cz + 0.03], { at: at + 0.45 + k * 0.01, dur: 0.05, w: 4.8, ink: 0.94, wobble: 0.4 }));
        }
        strokes(list, { parent, ghost: 0 });
      };

      const makePageGroup = () => {
        const g = new THREE.Group();
        scene.add(g);
        return g;
      };
      const addGuide = (arr, x0, x1, y, size, at) => {
        for (const s of [-0.54, 0.54]) arr.push(line(onPage(x0, y + s * size), onPage(x1, y + s * size), { at, dur: 0.22, w: 1.8, ink: 0.22, wobble: 0.5 }));
      };
      const addCircledNum = (arr, num, cx, cy, sz, at) => {
        arr.push(...write(String(num), { x: cx - sz * 0.24, y: cy, size: sz * 0.78, w: 5.2, map: onPage, at, accent: 1, ext: 0.5, slant: 0.02 }).list);
        const R0 = sz * 0.86, M = 24, turns = 1.12, ph = 2.1;
        for (let k = 0; k < M; k++) {
          const a0 = ph + k / M * turns * 6.283, a1 = ph + (k + 1.25) / M * turns * 6.283;
          const r0 = R0 * (1 + 0.09 * k / M), r1 = R0 * (1 + 0.09 * (k + 1) / M);
          arr.push(line(onPage(cx + Math.cos(a0) * r0 * 1.05, cy + Math.sin(a0) * r0), onPage(cx + Math.cos(a1) * r1 * 1.05, cy + Math.sin(a1) * r1),
            { at: at + 0.04 + k * 0.005, dur: 0.02, w: 3.4, accent: 1, wobble: 0, loose: 0, ink: 0.88 }));
        }
      };

      // Helper to build a curved 3D brow arch geometry
      const makeArchGeo = (rx, ry, depth, thick) => {
        const sh = new THREE.Shape();
        const segs = 14;
        for (let i = 0; i <= segs; i++) {
          const u = i / segs, a = Math.PI * (0.12 + 0.76 * u);
          const x = Math.cos(a) * rx, y = Math.sin(a) * ry;
          if (i === 0) sh.moveTo(x, y); else sh.lineTo(x, y);
        }
        for (let i = segs; i >= 0; i--) {
          const u = i / segs, a = Math.PI * (0.12 + 0.76 * u);
          const x = Math.cos(a) * (rx - thick), y = Math.sin(a) * (ry - thick * 0.85);
          sh.lineTo(x, y);
        }
        sh.closePath();
        return new THREE.ExtrudeGeometry(sh, { depth, bevelEnabled: false, curveSegments: 8 }).translate(0, 0, -depth / 2);
      };

      // ================================================================ SEGMENT P0 (0.0 - 3.0s): CAPÍTULO 1 CARD
      const g0 = new THREE.Group(); scene.add(g0);
      const p0 = makePageGroup();
      {
        const ink = [];
        // Minimal 3D architectural eye & brow sketch at right-center
        solid(new THREE.SphereGeometry(1.15, 16, 12), { parent: g0, pos: [2.8, 1.8, 0], at: 0.25, lineDur: 0.5, fillAt: 0.45, fillDur: 0.6, seed: 11, crease: 38 });
        sketchEye(g0, 2.8, 1.8, 1.18, 1.08, 0.35);
        solid(makeArchGeo(2.0, 1.35, 0.55, 0.42), { parent: g0, pos: [2.8, 2.35, 0.25], at: 0.55, lineDur: 0.5, fillAt: 0.75, fillDur: 0.55, wash: WASH, washAt: 1.05, washDur: 0.5, seed: 12, over: 0.14 });
        // Sketch construction lines around eye
        const cLines = [
          line([0.2, 1.8, 0.3], [5.4, 1.8, 0.3], { at: 0.15, dur: 0.4, w: 2.0, ink: 0.28, dash: 14 }),
          line([2.8, 0.1, 0.3], [2.8, 4.1, 0.3], { at: 0.2, dur: 0.4, w: 2.0, ink: 0.28, dash: 14 }),
        ];
        strokes(cLines, { parent: g0, ghost: 0.1 });

        // Left-aligned hand-lettered Chapter 1 card on page
        const l0 = write('CAPITULO 01', { x: -830, y: 210, size: 46, w: 6.0, map: onPage, at: 0.12, cps: 18, accent: 1, ext: 0.6 });
        addGuide(ink, -860, -200, 210, 46, 0.05);
        const l1 = write('O MUSCULO QUE', { x: -830, y: 60, size: 74, w: 8.2, map: onPage, at: 0.55, cps: 18, ext: 0.7 });
        const l2 = write('LOBOS NAO TEM', { x: -830, y: -58, size: 74, w: 8.2, map: onPage, at: 1.15, cps: 18, ext: 0.7 });
        addGuide(ink, -860, 40, 60, 74, 0.45);
        addGuide(ink, -860, 40, -58, 74, 1.05);
        ink.push(...l0.list, ...l1.list, ...l2.list);
        ink.push(line(onPage(-835, -135), onPage(-835 + l2.width + 20, -130), { at: 1.85, dur: 0.4, w: 6.2, accent: 1, wobble: 1.5 }));
        const sub = write('ANATOMIA COMPARADA  PNAS 2019', { x: -830, y: -210, size: 30, w: 4.2, map: onPage, at: 1.45, cps: 42, ink: 0.65, ext: 0.4 });
        ink.push(...sub.list);
        strokes(ink, { parent: p0, onTop: true });
      }

      // ================================================================ SEGMENT P1 (3.0 - 8.0s): LAOM -> CABINHO PUXADOR
      const g1 = new THREE.Group(); scene.add(g1);
      const p1 = makePageGroup();
      {
        const t0 = 3.0;
        // 3D Canine skull orbital socket + eyeball + brow ridge
        solid(new THREE.BoxGeometry(3.8, 2.8, 1.6), { parent: g1, pos: [-1.8, 1.7, -0.8], at: t0 + 0.1, lineDur: 0.5, fillAt: t0 + 0.35, fillDur: 0.6, construct: true, seed: 21, over: 0.15 });
        solid(new THREE.SphereGeometry(1.05, 16, 12), { parent: g1, pos: [-1.8, 1.75, 0.25], at: t0 + 0.45, lineDur: 0.45, fillAt: t0 + 0.7, fillDur: 0.5, seed: 22, crease: 35 });
        sketchEye(g1, -1.8, 1.75, 1.32, 0.96, t0 + 0.55);
        solid(makeArchGeo(1.75, 1.2, 0.55, 0.38), { parent: g1, pos: [-1.8, 2.45, 0.45], at: t0 + 0.85, lineDur: 0.45, fillAt: t0 + 1.1, fillDur: 0.5, wash: WASH, washAt: t0 + 1.5, washDur: 0.55, seed: 23, over: 0.12 });

        const ink = [];
        const h1 = write('ANATOMIA DO OLHO CANINO', { x: -850, y: 445, size: 36, w: 5.0, map: onPage, at: t0 + 0.1, cps: 28, ink: 0.75 });
        addGuide(ink, -880, 120, 445, 36, t0 + 0.05);
        ink.push(...h1.list);

        const lat1 = write('LEVATOR ANGULI', { x: 110, y: 200, size: 42, w: 5.6, map: onPage, at: t0 + 0.4, cps: 20 });
        const lat2 = write('OCULI MEDIALIS', { x: 110, y: 126, size: 42, w: 5.6, map: onPage, at: t0 + 1.15, cps: 20 });
        ink.push(...lat1.list, ...lat2.list);
        // Playful terracotta strike-through on "feitiço de filme"
        ink.push(line(onPage(95, 206), onPage(110 + lat1.width + 18, 194), { at: t0 + 2.25, dur: 0.35, w: 5.6, accent: 1, wobble: 1.4 }));
        ink.push(line(onPage(95, 132), onPage(110 + lat2.width + 18, 120), { at: t0 + 2.55, dur: 0.35, w: 5.6, accent: 1, wobble: 1.4 }));

        // Simplified name: CABINHO PUXADOR
        addCircledNum(ink, 1, 135, -35, 44, t0 + 3.0);
        const simp = write('CABINHO PUXADOR', { x: 205, y: -35, size: 48, w: 6.8, map: onPage, at: t0 + 3.15, cps: 18, accent: 1, ext: 0.7 });
        addGuide(ink, 80, 880, -35, 48, t0 + 2.95);
        ink.push(...simp.list);
        // Leader arrow pointing left toward the 3D washed brow muscle
        ink.push(line(onPage(82, -35), onPage(-165, 125), { at: t0 + 3.7, dur: 0.32, w: 3.4, accent: 1, wobble: 1.0 }));
        ink.push(line(onPage(-165, 125), onPage(-130, 122), { at: t0 + 4.0, dur: 0.08, w: 3.8, accent: 1, wobble: 0 }));
        ink.push(line(onPage(-165, 125), onPage(-148, 92), { at: t0 + 4.04, dur: 0.08, w: 3.8, accent: 1, wobble: 0 }));
        strokes(ink, { parent: p1, onTop: true });
      }

      // ================================================================ SEGMENT P2 (8.0 - 13.0s): ANIMATED PULL-CABLE RAISING THE BROW
      const g2 = new THREE.Group(); g2.position.set(-0.6, -0.55, 0); scene.add(g2);
      const p2 = makePageGroup();
      let p2Brow = null, p2Cable = null;
      {
        const t0 = 8.0;
        // Static eyeball + lower socket
        solid(new THREE.SphereGeometry(1.15, 16, 12), { parent: g2, pos: [-1.4, 1.5, 0], at: t0 + 0.05, lineDur: 0.35, fillAt: t0 + 0.2, fillDur: 0.45, seed: 31, crease: 36 });
        sketchEye(g2, -1.4, 1.5, 1.18, 1.05, t0 + 0.12);
        // Animated pivoting brow arch!
        p2Brow = new THREE.Group();
        p2Brow.position.set(-2.9, 2.35, 0.25); // pivot at outer corner so inner corner lifts up!
        g2.add(p2Brow);
        solid(makeArchGeo(1.85, 1.15, 0.55, 0.42), { parent: p2Brow, pos: [1.5, -0.1, 0], at: t0 + 0.15, lineDur: 0.4, fillAt: t0 + 0.35, fillDur: 0.45, seed: 32, over: 0.12 });

        // Hero LAOM pull-cable cylinder with terracotta marker wash!
        p2Cable = solid(new THREE.CylinderGeometry(0.18, 0.24, 1.9, 10).rotateZ(-0.22), {
          parent: g2, pos: [-0.25, 3.65, 0.35], at: t0 + 0.35, lineDur: 0.35, fillAt: t0 + 0.55, fillDur: 0.4,
          wash: WASH, washAt: t0 + 0.75, washDur: 0.5, seed: 33, over: 0.08, crease: 45
        });

        // Tension arrows above the pull-cable
        const arrs = [];
        for (let i = 0; i < 3; i++) {
          const x = -0.55 + i * 0.35;
          arrs.push(
            line([x, 3.9, 0.65], [x, 4.95, 0.65], { at: t0 + 1.3 + i * 0.18, dur: 0.28, w: 5.5, accent: 1, wobble: 0.8 }),
            line([x - 0.18, 4.65, 0.65], [x, 4.95, 0.65], { at: t0 + 1.55 + i * 0.18, dur: 0.08, w: 4.5, accent: 1, wobble: 0 }),
            line([x + 0.18, 4.65, 0.65], [x, 4.95, 0.65], { at: t0 + 1.58 + i * 0.18, dur: 0.08, w: 4.5, accent: 1, wobble: 0 })
          );
        }
        strokes(arrs, { parent: g2, ghost: 0 });

        const ink = [];
        const hd = write('MECANICA DO MOVIMENTO · AU101', { x: -850, y: 445, size: 36, w: 5.0, map: onPage, at: t0 + 0.1, cps: 28, ink: 0.75 });
        addGuide(ink, -880, 220, 445, 36, t0 + 0.05);
        ink.push(...hd.list);

        addCircledNum(ink, 1, 160, 140, 44, t0 + 0.9);
        const n1 = write('PUXA PARA CIMA', { x: 230, y: 140, size: 46, w: 6.4, map: onPage, at: t0 + 1.05, cps: 20, accent: 1, ext: 0.6 });
        addGuide(ink, 110, 880, 140, 46, t0 + 0.85);
        ink.push(...n1.list);

        addCircledNum(ink, 2, 160, -20, 44, t0 + 2.1);
        const n2 = write('CANTO INTERNO', { x: 230, y: -20, size: 46, w: 6.2, map: onPage, at: t0 + 2.25, cps: 20, ext: 0.6 });
        addGuide(ink, 110, 880, -20, 46, t0 + 2.05);
        ink.push(...n2.list);

        // Leader lines
        ink.push(line(onPage(105, 140), onPage(-55, 180), { at: t0 + 1.55, dur: 0.25, w: 3.2, accent: 1 }));
        ink.push(line(onPage(105, -20), onPage(-65, 55), { at: t0 + 2.8, dur: 0.25, w: 3.2, ink: 0.85 }));
        strokes(ink, { parent: p2, onTop: true });
      }

      // ================================================================ SEGMENT P3 (13.0 - 17.5s): WOLF BROW RIDGE + ERASER RUB
      const g3 = new THREE.Group(); scene.add(g3);
      const p3 = makePageGroup();
      const p3Fade = { value: 1 };
      {
        const t0 = 13.0;
        // Sharper, flatter wolf brow ridge in cool graphite
        solid(new THREE.BoxGeometry(4.4, 0.72, 0.75), { parent: g3, pos: [-1.2, 2.85, 0.1], rot: [0, 0, -0.06], at: t0 + 0.1, lineDur: 0.45, fillAt: t0 + 0.35, fillDur: 0.5, seed: 41, over: 0.16 });
        solid(new THREE.SphereGeometry(1.05, 16, 12), { parent: g3, pos: [-1.4, 1.55, 0], at: t0 + 0.25, lineDur: 0.4, fillAt: t0 + 0.45, fillDur: 0.45, seed: 42, crease: 36 });
        sketchEye(g3, -1.4, 1.55, 1.08, 0.92, t0 + 0.28);

        // Dashed ghost muscle (gets erased by PAPER_FILTER rub!)
        const ghostM = [];
        for (let i = 0; i < 6; i++) {
          const x = -0.5 + i * 0.16;
          ghostM.push(line([x, 3.1, 0.35], [x + 0.25, 4.75, 0.35], { at: t0 + 0.5 + i * 0.06, dur: 0.22, w: 3.4, ink: 0.75, dash: 14, wobble: 1.1 }));
        }
        strokes(ghostM, { parent: g3, ghost: 0, opacity: p3Fade });

        // 3 faint loose fibers remaining after eraser
        const looseF = [
          line([-0.3, 3.2, 0.4], [-0.15, 3.65, 0.4], { at: t0 + 2.3, dur: 0.25, w: 2.0, ink: 0.38, wobble: 1.8 }),
          line([0.05, 3.15, 0.4], [0.22, 3.55, 0.4], { at: t0 + 2.45, dur: 0.25, w: 2.0, ink: 0.35, wobble: 1.8 }),
          line([-0.08, 3.35, 0.4], [0.02, 3.72, 0.4], { at: t0 + 2.6, dur: 0.25, w: 1.8, ink: 0.32, wobble: 1.8 }),
        ];
        strokes(looseF, { parent: g3, ghost: 0 });

        const ink = [];
        const hd = write('LOBO CINZENTO · CANIS LUPUS', { x: -850, y: 445, size: 36, w: 5.0, map: onPage, at: t0 + 0.1, cps: 28, ink: 0.75 });
        addGuide(ink, -880, 220, 445, 36, t0 + 0.05);
        ink.push(...hd.list);

        const w1 = write('CABO AUSENTE', { x: 140, y: 140, size: 48, w: 6.4, map: onPage, at: t0 + 0.9, cps: 18 });
        addGuide(ink, 110, 860, 140, 48, t0 + 0.8);
        ink.push(...w1.list);
        // Strike through + terracotta "SEM FORCA" when eraser rubs!
        ink.push(line(onPage(125, 145), onPage(140 + w1.width + 16, 136), { at: t0 + 1.85, dur: 0.32, w: 5.2, accent: 1, wobble: 1.2 }));
        const w2 = write('FIBRAS SOLTAS', { x: 140, y: 15, size: 42, w: 5.4, map: onPage, at: t0 + 2.05, cps: 20, ink: 0.7 });
        const w3 = write('SEM FORCA', { x: 140, y: -105, size: 52, w: 7.4, map: onPage, at: t0 + 2.65, cps: 16, accent: 1, ext: 0.7 });
        ink.push(...w2.list, ...w3.list);
        strokes(ink, { parent: p3, onTop: true });
      }

      // ================================================================ SEGMENT P4 (17.5 - 22.0s): OPTICAL TRICK (BIG EYES + SAD BROW)
      const g4 = new THREE.Group(); g4.position.set(-1.35, -0.1, 0); g4.scale.setScalar(0.84); scene.add(g4);
      const p4 = makePageGroup();
      {
        const t0 = 17.5;
        // Paired expressive eyes + rising inner brows
        for (const sx of [-1, 1]) {
          solid(new THREE.SphereGeometry(1.12, 16, 12), { parent: g4, pos: [sx * 1.9 - 1.5, 1.75, 0], at: t0 + 0.1 + (sx > 0 ? 0.15 : 0), lineDur: 0.4, fillAt: t0 + 0.3, fillDur: 0.45, seed: 50 + sx, crease: 36 });
          sketchEye(g4, sx * 1.9 - 1.5, 1.75, 1.15, 0.95, t0 + 0.18 + (sx > 0 ? 0.12 : 0));
          solid(makeArchGeo(1.48, 0.92, 0.45, 0.35), {
            parent: g4, pos: [sx * 1.9 - 1.5, 2.65, 0.2], rot: [0, 0, sx * 0.28],
            at: t0 + 0.55, lineDur: 0.4, fillAt: t0 + 0.8, fillDur: 0.45,
            wash: WASH, washAt: t0 + 1.15, washDur: 0.5, seed: 55 + sx, over: 0.1
          });
        }
        // Dashed proportion circles around eyes (baby-eye optical enlargement)
        const rings = [];
        for (const sx of [-1, 1]) {
          const cx = sx * 1.9 - 1.5;
          for (let k = 0; k < 24; k++) {
            const a0 = k / 24 * 6.283, a1 = (k + 1) / 24 * 6.283, r = 1.52;
            rings.push(line([cx + Math.cos(a0) * r, 1.75 + Math.sin(a0) * r, 1.15], [cx + Math.cos(a1) * r, 1.75 + Math.sin(a1) * r, 1.15],
              { at: t0 + 0.9 + k * 0.015, dur: 0.06, w: 3.0, accent: 1, dash: 10, wobble: 0.6 }));
          }
        }
        strokes(rings, { parent: g4, ghost: 0 });

        const ink = [];
        const hd = write('ILUSAO OPTICA DUPLA', { x: -850, y: 445, size: 36, w: 5.0, map: onPage, at: t0 + 0.1, cps: 28, ink: 0.75 });
        addGuide(ink, -880, 100, 445, 36, t0 + 0.05);
        ink.push(...hd.list);

        addCircledNum(ink, 1, 210, 150, 42, t0 + 0.8);
        const n1 = write('OLHOS MAIORES', { x: 275, y: 150, size: 42, w: 6.0, map: onPage, at: t0 + 0.95, cps: 22, ext: 0.6 });
        addGuide(ink, 160, 880, 150, 42, t0 + 0.75);
        ink.push(...n1.list);

        addCircledNum(ink, 2, 210, -20, 42, t0 + 1.85);
        const n2 = write('ARCO TRISTE', { x: 275, y: -20, size: 44, w: 6.6, map: onPage, at: t0 + 2.0, cps: 20, accent: 1, ext: 0.6 });
        addGuide(ink, 160, 880, -20, 44, t0 + 1.8);
        ink.push(...n2.list);
        strokes(ink, { parent: p4, onTop: true });
      }

      // ================================================================ SEGMENT P5 (22.0 - 27.0s): 27 CÃES vs 9 LOBOS — 3D COLUMNS
      const g5 = new THREE.Group(); g5.position.set(-1.45, -0.35, 0); g5.scale.setScalar(0.82); scene.add(g5);
      const p5 = makePageGroup();
      let colDog = null, colWolf = null;
      {
        const t0 = 22.0;
        // Architectural base plinth
        solid(new THREE.BoxGeometry(8.2, 0.35, 3.2), { parent: g5, pos: [-1.2, 0.175, 0], at: t0 + 0.05, lineDur: 0.35, fillAt: t0 + 0.2, fillDur: 0.4, seed: 61, over: 0.15 });
        // Tall 3D Column: CÃES (27) with terracotta marker wash
        colDog = solid(new THREE.BoxGeometry(2.1, 4.6, 1.8), {
          parent: g5, pos: [-2.8, 2.65, 0], at: t0 + 0.35, lineDur: 0.55, fillAt: t0 + 0.65, fillDur: 0.6,
          wash: WASH, washAt: t0 + 1.05, washDur: 0.65, construct: true, seed: 62, over: 0.14
        });
        // Short 3D Column: LOBOS (9) in cool graphite
        colWolf = solid(new THREE.BoxGeometry(2.1, 1.15, 1.8), {
          parent: g5, pos: [0.5, 0.925, 0], at: t0 + 0.6, lineDur: 0.45, fillAt: t0 + 0.9, fillDur: 0.5,
          seed: 63, over: 0.12
        });
        // Upward arrow beside CÃES column
        const upA = [
          line([-4.45, 0.6, 0.8], [-4.45, 4.95, 0.8], { at: t0 + 1.4, dur: 0.4, w: 6.2, accent: 1, wobble: 0.8 }),
          line([-4.78, 4.5, 0.8], [-4.45, 4.95, 0.8], { at: t0 + 1.78, dur: 0.08, w: 5.0, accent: 1, wobble: 0 }),
          line([-4.12, 4.5, 0.8], [-4.45, 4.95, 0.8], { at: t0 + 1.82, dur: 0.08, w: 5.0, accent: 1, wobble: 0 }),
        ];
        strokes(upA, { parent: g5, ghost: 0 });

        const ink = [];
        const hd = write('TESTE DE 2 MINUTOS · KAMINSKI 2019', { x: -850, y: 445, size: 36, w: 5.0, map: onPage, at: t0 + 0.1, cps: 30, ink: 0.75 });
        addGuide(ink, -880, 320, 445, 36, t0 + 0.05);
        ink.push(...hd.list);

        addCircledNum(ink, 1, 195, 190, 44, t0 + 1.1);
        const c1 = write('27 CAES', { x: 265, y: 190, size: 52, w: 7.2, map: onPage, at: t0 + 1.25, cps: 18, accent: 1, ext: 0.7 });
        const c1s = write('MAIS VEZES E FORCA', { x: 265, y: 112, size: 32, w: 4.5, map: onPage, at: t0 + 1.8, cps: 24, ink: 0.8 });
        addGuide(ink, 145, 880, 190, 52, t0 + 1.05);
        ink.push(...c1.list, ...c1s.list);

        addCircledNum(ink, 2, 195, -55, 44, t0 + 2.2);
        const c2 = write('9 LOBOS', { x: 265, y: -55, size: 48, w: 6.2, map: onPage, at: t0 + 2.35, cps: 18, ext: 0.6 });
        const c2s = write('QUASE NENHUM MOVIMENTO', { x: 265, y: -125, size: 28, w: 4.0, map: onPage, at: t0 + 2.85, cps: 26, ink: 0.65 });
        addGuide(ink, 145, 880, -55, 48, t0 + 2.15);
        ink.push(...c2.list, ...c2s.list);
        strokes(ink, { parent: p5, onTop: true });
      }

      const segs = [
        { a: 0.0, b: 3.0, g: g0, p: p0, cam: (u) => [[0.5 - u * 0.9, 2.2 + u * 0.3, 12.2 - u * 0.6], [0.4, 1.9, 0]] },
        { a: 3.0, b: 8.0, g: g1, p: p1, cam: (u) => [[-0.4 - u * 1.1, 2.6 + u * 0.35, 11.4 - u * 0.7], [-0.4, 2.0, 0]] },
        { a: 8.0, b: 13.0, g: g2, p: p2, cam: (u) => [[-0.2 + u * 0.8, 3.0 + u * 0.4, 11.2 - u * 0.6], [-0.2, 2.3, 0]] },
        { a: 13.0, b: 17.5, g: g3, p: p3, cam: (u) => [[-0.6 + u * 0.9, 2.7 + u * 0.3, 11.4 - u * 0.5], [-0.4, 2.2, 0]] },
        { a: 17.5, b: 22.0, g: g4, p: p4, cam: (u) => [[0.2 - u * 0.8, 2.4 + u * 0.3, 12.0 - u * 0.7], [0.0, 2.0, 0]] },
        { a: 22.0, b: 27.1, g: g5, p: p5, cam: (u) => [[-2.4 + u * 1.2, 4.0 + u * 0.5, 15.6 - u * 0.7], [-0.4, 1.9, 0]] },
      ];
      const sc = new THREE.Vector3();

      return {
        update(t) {
          kit.U.uTime.value = t;
          kit.U.uBoil.value = Math.floor(t * 7.5 + 0.5);

          let active = segs[0];
          for (const s of segs) {
            const on = t >= s.a && t < s.b;
            s.g.visible = on;
            s.p.visible = on;
            if (on) active = s;
          }
          const u = K.clamp((t - active.a) / Math.max(0.1, active.b - active.a), 0, 1);
          const [eye, tgt] = active.cam(u);
          K.look(camera, eye, tgt);
          camera.updateMatrixWorld();

          active.p.position.copy(camera.position);
          active.p.quaternion.copy(camera.quaternion);
          active.p.scale.setScalar(PAGE_AT * FV);
          active.p.updateMatrixWorld();

          // Live brow-pull animation in P2 (8.0 - 13.0s)
          if (active === segs[2] && p2Brow && p2Cable) {
            const pull = K.smooth(9.0, 11.4, t) * 0.92 + 0.08 * Math.sin(t * 3.0) * K.smooth(11.0, 11.8, t);
            p2Brow.rotation.z = pull * 0.28;
            p2Cable.scale.y = 1.0 - pull * 0.24;
            p2Cable.position.y = 3.65 + pull * 0.22;
          }

          // Live eraser rub in P3 (13.0 - 17.5s)
          if (active === segs[3]) {
            const e = K.smooth(14.5, 15.35, t);
            p3Fade.value = 1 - 0.86 * e;
            if (e > 0) {
              sc.set(-0.05, 3.9, 0.35).project(camera);
              rub.set((sc.x * 0.5 + 0.5) * S.W, (sc.y * 0.5 + 0.5) * S.H, 165 * e, 34 + 22 * e);
            } else rub.set(-9999, -9999, 0, 0);
          } else {
            rub.set(-9999, -9999, 0, 0);
          }
        },
      };
    },

    sound(k) {
      const r = globalThis.K.rng(17);
      const pencil = (t, dur, gain = 0.75, pan = 0) => k.play('stroke', t, { material: 'pencil', dur, gain: gain * 0.5, pan });
      const lines = (t, n, gap, dur, gain, pan) => { for (let i = 0; i < n; i++) pencil(t + i * gap, dur * r.range(0.8, 1.2), gain * r.range(0.8, 1.1), pan + r.range(-0.15, 0.15)); };
      // P0 (0-3s): chapter card lettering + underline
      lines(0.15, 10, 0.08, 0.09, 0.65, -0.35);
      pencil(1.85, 0.35, 0.85, -0.2);
      // P1 (3-8s): anatomy + strike-through + CABINHO PUXADOR
      lines(3.15, 8, 0.09, 0.14, 0.6, -0.25);
      k.play('stroke', 4.5, { material: 'marker', dur: 0.45, gain: 0.55, pan: -0.2 });
      pencil(5.25, 0.32, 0.85, 0.35); pencil(5.55, 0.32, 0.85, 0.35);
      lines(6.15, 8, 0.07, 0.08, 0.65, 0.35);
      // P2 (8-13s): marker wash + pull arrows
      k.play('stroke', 8.75, { material: 'marker', dur: 0.45, gain: 0.6, pan: -0.1 });
      lines(9.3, 6, 0.16, 0.18, 0.75, 0.0);
      // P3 (13-17.5s): dashed ghost + authentic eraser rub!
      lines(13.5, 6, 0.07, 0.1, 0.55, -0.1);
      k.play('erase', 14.55, { gain: 1.5, dur: 0.65, pan: -0.1 });
      pencil(14.85, 0.32, 0.8, 0.4);
      // P4 (17.5-22s): optical rings + marker
      k.play('stroke', 18.65, { material: 'marker', dur: 0.45, gain: 0.55, pan: -0.15 });
      lines(18.4, 8, 0.09, 0.09, 0.55, 0.0);
      // P5 (22-27s): 3D columns + marker wash + upward arrow
      lines(22.35, 8, 0.08, 0.14, 0.65, -0.25);
      k.play('stroke', 23.05, { material: 'marker', dur: 0.55, gain: 0.65, pan: -0.3 });
      pencil(23.4, 0.38, 0.9, -0.4);
      k.play('tock', 23.82, { gain: 0.8, f: 520, pan: -0.3 });
    },
  });
}
"""

out = pathlib.Path("videos/2026-12-06-o-olhar-deles/filme/b02_pencil/base/style.js")
out.write_text(CUSTOM_STYLE, encoding="utf-8")
print(f"Wrote {out} ({len(CUSTOM_STYLE)} bytes)")
