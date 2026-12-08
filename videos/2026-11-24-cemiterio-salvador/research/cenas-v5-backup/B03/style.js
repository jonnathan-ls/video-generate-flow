// B03 — cenas 16–18 do mapa (47,4 s). A revolta à noite.
// N: rua estreita de Salvador à noite → grua até a vista de mapa, luzes acendem (gente se levantando) ·
// M: o amuleto (papel dobrado com traços abstratos, sem árabe falso) numa moldura escura, à luz de vela ·
// D: amanhece, soldados fecham a rua, as luzes do mapa se apagam · P: papéis do processo se empilham ·
// G: respiro, amanhece sobre os telhados, ruas vazias. Sem violência: tiros só ao longe, no som.
window.PRELOAD = [
  new Promise((res) => { const s = document.createElement('script'); s.src = './qkit.js'; s.onload = res; s.onerror = res; document.head.appendChild(s); }),
];

window.STYLE = window.registerStyle((() => {
  const DUR = 47.4;
  const MX = 300, PX = 600;
  const J = [21.8, 30.0, 34.0, 43.2];
  const zoneOf = (t) => (t < J[0] ? 'N' : t < J[1] ? 'M' : t < J[2] ? 'D' : t < J[3] ? 'P' : 'G');

  const CAM = {
    N: [[0, [0.4, 1.7, 14]], [4, [0.2, 1.75, 5]], [8, [0, 1.8, -3]], [10.85, [0, 1.9, -7]], [12.6, [0.5, 12, -2]], [15.5, [3, 34, 4]], [21.8, [5, 46, 6]]],
    NA: [[0, [0, 1.7, -12]], [8, [0, 1.6, -24]], [10.85, [0, 1.4, -14]], [12.6, [0, 0, -22]], [21.8, [0, 0, -24]]],
    M: [[21.8, [MX + 0.55, 1.45, 2.2]], [26.1, [MX + 0.18, 1.38, 1.15]], [30.0, [MX - 0.22, 1.36, 1.08]]],
    MA: [[21.8, [MX + 0.05, 1.3, 0]], [26.1, [MX, 1.32, 0]], [30.0, [MX, 1.32, 0]]],
    D: [[30.0, [5, 46, 6]], [31.8, [4, 24, -10]], [33.2, [2, 6, -22]], [34.0, [1.6, 2.6, -24]]],
    DA: [[30.0, [0, 0, -24]], [31.8, [0, 0, -30]], [33.2, [0, 1.2, -34]], [34.0, [0, 1.3, -34]]],
    P: [[34.0, [PX + 1.3, 1.45, 1.5]], [36.0, [PX + 1.1, 1.5, 1.3]], [43.2, [PX + 1.0, 1.85, 1.2]]],
    PA: [[34.0, [PX, 0.85, 0]], [36.0, [PX, 0.88, 0]], [43.2, [PX, 1.12, 0]]],
    G: [[43.2, [1, 9, -34]], [DUR, [2, 21, -18]]],
    GA: [[43.2, [0, 3, -60]], [DUR, [0, 0, -52]]],
  };
  const FOV = { N: 42, M: 36, D: 42, P: 40, G: 42 };
  const APER = { N: 0.012, M: 0.01, D: 0.012, P: 0.006, G: 0.01 };
  const CENTER = { N: [0, 0, -24], M: [MX, 1.2, 0], D: [0, 0, -28], P: [PX, 0.85, 0], G: [0, 0, -40] };
  const FOGR = { N: [18, 120], M: [6, 30], D: [25, 140], P: [8, 40], G: [30, 160] };
  // luz por lugar: noite (lua), vela, amanhecer, sala de manhã
  const LT = {
    N: { top: '#070b1e', mid: '#141c3c', low: '#24304e', fog: '#121830', sun: '#8fa8e0', pow: 0.9, elev: 0.5, env: 0.16, glow: 0.15 },
    M: { top: '#000000', mid: '#050302', low: '#0a0604', fog: '#0c0806', sun: '#000000', pow: 0.0, elev: 0.5, env: 0.03, glow: 0 },
    D: { top: '#5a76aa', mid: '#e6ae98', low: '#ffcca6', fog: '#c7a6a4', sun: '#ffb27a', pow: 2.6, elev: 0.1, env: 0.4, glow: 0.6 },
    P: { top: '#5a76aa', mid: '#e6ae98', low: '#ffcca6', fog: '#5a4a44', sun: '#ffd2a0', pow: 2.4, elev: 0.25, env: 0.3, glow: 0.4 },
    G: { top: '#6a8ac0', mid: '#f0c0a0', low: '#ffd8b0', fog: '#d2b4ac', sun: '#ffc08a', pow: 3.2, elev: 0.14, env: 0.5, glow: 0.6 },
  };
  const TAGS = [[5.4, 10.6, 'JANEIRO DE 1835, SALVADOR']];

  return {
    id: 'cemiterio-B03', name: 'B03 a revolta à noite', duration: DUR, fonts: ['400 150px "Anton"'],
    render: { samples: 40, shutter: 0.3, tone: 'neutral', exposure: 1.15, bloom: 0.55, bloomThreshold: 0.9, vignette: 0.14, grain: 0.014, fov: 42, near: 0.03, far: 700, background: '#121830', shadows: true },

    build(S) {
      const { THREE, scene, camera } = S;
      const LP = window.QK, { PAL, B } = LP;
      const MAT = LP.MAT;
      const castAll = (o) => o.traverse((m) => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });
      const C = (h) => new THREE.Color(h);

      K.env(S, { top: '#8fb0d0', horizon: '#ffd2a8', bottom: '#a08a6a', intensity: 0.3 });
      const sun = K.sun(S, { pos: [30, 30, -10], target: [0, 0, -24], color: '#8fa8e0', power: 0.9, size: 60, soft: 1.4, mapSize: 4096, far: 160, normalBias: 0.03 });
      const skyL = K.skyLight(S, { color: '#a9bfe8', power: 0.4, size: 50, center: [0, 0, -24], mapSize: 2048, spread: 0.9 });
      scene.fog = new THREE.Fog('#121830', 18, 120);
      const sky = LP.sky(S, { top: '#070b1e', mid: '#141c3c', low: '#24304e', glowDir: [0.85, 0.3, -0.15], glowC: '#8fa8e0', glow: 0.15 });
      const LTc = {}; for (const z in LT) { const o = LT[z]; LTc[z] = Object.assign({}, o, { top: C(o.top), mid: C(o.mid), low: C(o.low), fog: C(o.fog), sun: C(o.sun) }); }
      const dipAt = (t) => { let d = 0; for (const j of J) d = Math.max(d, 1 - K.smooth(0, 0.5, Math.abs(t - j))); return d; };
      const N = K.noise(8);

      // ================================================= a cidade (x 0): ruas estreitas em grade
      const XS = [-48, -32, -16, 0, 16, 32, 48], ZS = [22, -10, -34, -58, -92], SW = 2.1;
      scene.add(LP.ground({ x0: -120, x1: 120, z0: -150, z1: 60, n: 120, m: 100, h: (x, z) => N.fbm(x * 0.03, z * 0.03) * 0.25, col: (x, z) => {
        const onX = XS.some((sx) => Math.abs(x - sx) < SW + 0.2) && z < 24 && z > -94, onZ = ZS.some((sz) => Math.abs(z - sz) < SW + 0.2) && Math.abs(x) < 50;
        return onX || onZ ? (K.hash(x, z) < 0.5 ? '#9a8a78' : '#8c7c6c') : (Math.abs(x) < 50 && z < 24 && z > -94 ? '#6e5a48' : (K.hash(x * 2, z) < 0.5 ? PAL.forest : PAL.grass));
      }, seed: 81 }));
      const lit = B(910);
      { const b = B(900), r = K.rng(31), facade = [PAL.whitewash, PAL.facadeA, PAL.facadeB, PAL.facadeC || PAL.facadeA, PAL.facadeD, '#e6b9b0', '#f0d9a0'];
        for (let i = 0; i < XS.length - 1; i++) for (let j = 0; j < ZS.length - 1; j++) {
          const xa = XS[i] + SW, xb = XS[i + 1] - SW, za = ZS[j] - SW, zb = ZS[j + 1] + SW;
          for (const side of [0, 1]) {
            let z = za; const d = (xb - xa) / 2;
            while (z > zb + 2) {
              const w = Math.min(3 + r() * 2.5, z - zb), h = 4.2 + Math.floor(r() * 3) * 2.4 + r() * 0.6, x = side ? xb - d / 2 : xa + d / 2, zc = z - w / 2;
              const col = facade[Math.floor(r() * facade.length)];
              b.box(d - 0.1, h, w - 0.08, [x, h / 2, zc], col, { amt: 0.45 });
              b.cone(Math.max(d, w) * 0.72, 1.2, 4, [x, h + 0.6, zc], [PAL.roof, PAL.roofDark], { rot: [0, Math.PI / 4, 0], scale: [d / Math.max(d, w), 1, w / Math.max(d, w)], amt: 0.6 });
              const fx = side ? xb - d + 0.03 : xa + d - 0.03; void fx;
              const faceX = side ? xb - d - 0.03 + d * 0 : xa + d + 0.03; void faceX;
              // janelas nas fachadas que dão para as ruas de x (lado da rua)
              const wx = side ? xa + d + (d - 0.1) * 0 : 0; void wx;
              const streetX = side ? x + d / 2 - 0.02 : x - d / 2 + 0.02, sgn = side ? 1 : -1;
              const fl = Math.floor(h / 2.4);
              for (let f = 0; f < fl; f++) for (let k = 0; k < Math.max(1, Math.floor(w / 1.6)); k++) {
                const wz = zc - w / 2 + (k + 0.5) * w / Math.max(1, Math.floor(w / 1.6)), wy = 1.3 + f * 2.4;
                if (r() < 0.16) lit.box(0.06, 0.8, 0.5, [streetX + sgn * 0.03, wy, wz], '#ffb060', { amt: 0 });
                else b.box(0.06, 0.9, 0.55, [streetX + sgn * 0.03, wy, wz], f === 0 && k === 0 ? PAL.wood : '#3a2c24', { amt: 0.3 });
              }
              z -= w;
            }
          }
        }
        // igrejas
        for (const [cx, cz] of [[8, -46], [-24, -22], [40, -76]]) {
          b.box(6, 7, 9, [cx, 3.5, cz], PAL.whitewash, { amt: 0.4 }); b.cone(5.6, 2.2, 4, [cx, 8.1, cz], PAL.roof, { rot: [0, Math.PI / 4, 0], scale: [0.7, 1, 1] });
          for (const sx of [-1, 1]) { b.box(2, 11, 2, [cx + sx * 2.4, 5.5, cz + 4.6], PAL.whitewash, { amt: 0.4 }); b.cone(1.5, 2.6, 4, [cx + sx * 2.4, 12.3, cz + 4.6], '#7f9aa3', { rot: [0, Math.PI / 4, 0] }); }
        }
        const m = b.mesh(); scene.add(m);
      }
      const litM = new THREE.Mesh(lit.geo(), LP.glowMat('#ffb060', 2.2)); scene.add(litM);
      // lampiões na rua principal (luz quente que treme)
      const lamps = [];
      for (const [x, z] of [[-1.95, 8], [1.95, 0], [-1.95, -8], [1.95, -18], [-1.95, -27]]) {
        const b = B(950 + lamps.length); b.box(0.05, 0.05, 0.4, [x + (x < 0 ? 0.18 : -0.18), 3.2, z], PAL.iron, { rot: [0, Math.PI / 2, 0] });
        const lm = b.mesh(); scene.add(lm);
        const fl = new THREE.Mesh(new THREE.IcosahedronGeometry(0.12, 0), LP.glowMat('#ffa040', 5)); fl.position.set(x + (x < 0 ? 0.35 : -0.35), 3.0, z); scene.add(fl);
        const pl = new THREE.PointLight('#ffa050', 6, 0, 2); pl.position.copy(fl.position); scene.add(pl);
        lamps.push({ fl, pl, ph: lamps.length * 1.7 });
      }
      // gente se levantando: pontos de luz pelo mapa (tochas)
      const PTS = [];
      { const r = K.rng(55);
        for (let i = 0; i < 26; i++) {
          const onX = r() < 0.5; let x, z;
          if (onX) { x = XS[1 + Math.floor(r() * 5)]; z = 18 - r() * 104; } else { z = ZS[Math.floor(r() * 4)]; x = -44 + r() * 88; }
          PTS.push({ x, z, t0: 11.0 + i * 0.33 + r() * 0.15, t1: 30.4 + r() * 2.6 });
        }
        PTS.sort((a, b) => a.t0 - b.t0);
      }
      const ptGeo = new THREE.IcosahedronGeometry(1, 1), ptMat = LP.glowMat('#ffa848', 7);
      const halo = new THREE.MeshBasicMaterial({ color: '#ff9a40', transparent: true, opacity: 0.18, depthWrite: false, fog: false });
      const ptM = PTS.map((p) => { const g = new THREE.Group(); const c = new THREE.Mesh(ptGeo, ptMat); c.scale.setScalar(0.7); g.add(c); const h = new THREE.Mesh(new THREE.CircleGeometry(3.2, 16), halo); h.rotation.x = -Math.PI / 2; h.position.y = -0.8; g.add(h); g.position.set(p.x, 1.6, p.z); g.scale.setScalar(0.001); scene.add(g); return g; });
      const ptL = [0, 3, 7, 11, 16, 21].map((i) => { const l = new THREE.PointLight('#ffa050', 0, 0, 2); l.position.set(PTS[i].x, 2.5, PTS[i].z); scene.add(l); return { l, i }; });
      // revoltosos correndo pela esquina em "se levantaram"
      const runners = [0, 1, 2, 3].map((i) => {
        const f = LP.figure({ seed: 970 + i, shirt: i % 2 ? PAL.cotton : '#e8dcc0', pants: PAL.cotton, skin: [PAL.skinA, PAL.skinB, PAL.skinC, PAL.skinB][i], hat: i === 2 ? 'wrap' : null });
        f.g.rotation.y = Math.PI / 2; castAll(f.g); scene.add(f.g); return { f, ph: i * 0.9 };
      });
      // soldados ao amanhecer fechando a rua
      const soldiers = [0, 1, 2, 3, 4].map((i) => {
        const f = LP.figure({ seed: 990 + i, shirt: PAL.indigo, pants: PAL.cotton, skin: [PAL.skinA, PAL.skinB, PAL.skinC, PAL.skinA, PAL.skinB][i], hat: 'brim', hatC: '#2a2a30' });
        const mb = B(995 + i); mb.cyl(0.025, 0.03, 1.4, 5, [0.04, -0.25, 0.08], PAL.wood, { amt: 0.3 }); f.armR.add(mb.mesh()); f.armR.rotation.x = -0.15;
        castAll(f.g); scene.add(f.g); return f;
      });

      // ================================================= M: o amuleto à luz de vela (x 300)
      { const b = B(1100);
        b.box(4, 3, 0.2, [MX, 1.5, -0.12], '#3a2a20', { amt: 0.3, seg: 3 });
        b.box(1.6, 0.06, 0.7, [MX + 0.1, 0.9, 0.3], PAL.wood, { amt: 0.4 });
        b.box(1.5, 0.86, 0.6, [MX + 0.1, 0.43, 0.3], '#4a3426', { amt: 0.3 });
        // moldura escura (caixa rasa)
        b.box(0.62, 0.05, 0.1, [MX, 1.56, 0.03], '#241812', { amt: 0.3 }); b.box(0.62, 0.05, 0.1, [MX, 1.08, 0.03], '#241812', { amt: 0.3 });
        b.box(0.05, 0.53, 0.1, [MX - 0.285, 1.32, 0.03], '#241812', { amt: 0.3 }); b.box(0.05, 0.53, 0.1, [MX + 0.285, 1.32, 0.03], '#241812', { amt: 0.3 });
        b.box(0.56, 0.44, 0.01, [MX, 1.32, -0.01], '#2e221a', { amt: 0.2 });
        // vela
        b.cyl(0.035, 0.038, 0.18, 8, [MX + 0.42, 1.02, 0.25], '#efe3c8', { amt: 0.2 });
        b.cyl(0.07, 0.08, 0.02, 8, [MX + 0.42, 0.94, 0.25], PAL.iron, { amt: 0.2 });
        scene.add(b.mesh());
      }
      const amTex = K.canvasTex(900, 1200, (c, w, h) => {
        c.fillStyle = '#d9c494'; c.fillRect(0, 0, w, h);
        for (let i = 0; i < 900; i++) { c.fillStyle = `rgba(120,80,40,${0.05 + K.hash(i, 1) * 0.07})`; c.fillRect(K.hash(i, 2) * w, K.hash(i, 3) * h, 3 + K.hash(i, 4) * 8, 2 + K.hash(i, 5) * 5); }
        // dobras
        c.strokeStyle = 'rgba(110,74,40,0.5)'; c.lineWidth = 6; c.beginPath(); c.moveTo(w / 2, 0); c.lineTo(w / 2, h); c.moveTo(0, h / 3); c.lineTo(w, h / 3); c.moveTo(0, 2 * h / 3); c.lineTo(w, 2 * h / 3); c.stroke();
        // traços abstratos: quadrado com grade, pontos e traços curtos (sem letra nenhuma)
        c.strokeStyle = 'rgba(40,22,10,0.92)'; c.fillStyle = 'rgba(40,22,10,0.92)'; c.lineWidth = 9; c.lineCap = 'round';
        const x0 = 190, y0 = 300, s = 520; c.strokeRect(x0, y0, s, s);
        for (let k = 1; k < 4; k++) { c.beginPath(); c.moveTo(x0 + k * s / 4, y0); c.lineTo(x0 + k * s / 4, y0 + s); c.moveTo(x0, y0 + k * s / 4); c.lineTo(x0 + s, y0 + k * s / 4); c.stroke(); }
        for (let a = 0; a < 4; a++) for (let b2 = 0; b2 < 4; b2++) { c.beginPath(); c.arc(x0 + (a + 0.5) * s / 4, y0 + (b2 + 0.5) * s / 4, 14 + K.hash(a, b2) * 10, 0, Math.PI * 2); c.fill(); }
        c.lineWidth = 7;
        for (let i = 0; i < 9; i++) { const yy = 120 + i * 0; void yy; }
        for (let row = 0; row < 2; row++) for (let i = 0; i < 7; i++) { const xx = 120 + i * 100, yy = row ? 960 : 150; c.beginPath(); c.moveTo(xx, yy); c.quadraticCurveTo(xx + 30, yy - 40 + K.hash(i, row) * 30, xx + 70, yy + 10); c.stroke(); }
        c.globalCompositeOperation = 'multiply';
        const g = c.createRadialGradient(w / 2, h / 2, h * 0.2, w / 2, h / 2, h * 0.62); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(1, 'rgba(110,70,30,1)'); c.fillStyle = g; c.fillRect(0, 0, w, h);
        c.globalCompositeOperation = 'source-over';
      });
      const amMat = new THREE.MeshStandardMaterial({ map: amTex, roughness: 0.85, side: THREE.DoubleSide });
      const amL = new THREE.Mesh(new THREE.PlaneGeometry(0.18, 0.32), amMat), amR = new THREE.Mesh(new THREE.PlaneGeometry(0.18, 0.32), amMat);
      amL.geometry.translate(0.09, 0, 0); amR.geometry.translate(-0.09, 0, 0);
      { const uvL = amL.geometry.attributes.uv, uvR = amR.geometry.attributes.uv; for (let i = 0; i < uvL.count; i++) { uvL.setX(i, uvL.getX(i) * 0.5 + 0.5); uvR.setX(i, uvR.getX(i) * 0.5); } }
      amL.position.set(MX - 0.0, 1.32, 0.03); amR.position.set(MX + 0.0, 1.32, 0.03);
      amL.rotation.y = 0.0; const amG = new THREE.Group(); scene.add(amG);
      amL.position.set(MX, 1.32, 0.035); amR.position.set(MX, 1.32, 0.035); amL.rotation.y = -0.18; amR.rotation.y = 0.18;
      amL.receiveShadow = amR.receiveShadow = true; amL.castShadow = amR.castShadow = true; amG.add(amL, amR);
      const flame = new THREE.Mesh(new THREE.ConeGeometry(0.018, 0.07, 6), LP.glowMat('#ffb050', 6)); flame.position.set(MX + 0.42, 1.15, 0.25); scene.add(flame);
      const candle = new THREE.PointLight('#ffa040', 1.2, 0, 2); candle.position.set(MX + 0.42, 1.2, 0.3); candle.castShadow = true; candle.shadow.mapSize.set(1024, 1024); candle.shadow.bias = -0.002; scene.add(candle);

      // ================================================= P: papéis do processo (x 600)
      { const b = B(1200);
        b.box(8, 0.02, 8, [PX, 0, 0], '#5a4636', { amt: 0.3 });
        b.box(8, 4, 0.3, [PX, 2, -1.6], PAL.whitewash, { amt: 0.3, seg: 2 });
        b.box(1.4, 0.06, 0.9, [PX, 0.76, 0], PAL.wood, { amt: 0.4 });
        for (const [lx, lz] of [[-0.62, -0.37], [0.62, -0.37], [-0.62, 0.37], [0.62, 0.37]]) b.box(0.07, 0.73, 0.07, [PX + lx, 0.365, lz], PAL.wood, { amt: 0.3 });
        b.cyl(0.035, 0.045, 0.06, 8, [PX + 0.5, 0.82, -0.25], '#1d2430', { amt: 0.2 });
        scene.add(b.mesh());
      }
      const sheetTex = [0, 1, 2].map((v) => K.canvasTex(512, 720, (c, w, h) => {
        c.fillStyle = ['#e2cfa4', '#dcc69a', '#e8d6ae'][v]; c.fillRect(0, 0, w, h);
        c.strokeStyle = 'rgba(30,18,8,0.92)'; c.lineWidth = 3.5; c.lineCap = 'round';
        const r = K.rng(60 + v);
        c.lineWidth = 6; c.beginPath(); for (let x = 140; x < 380; x += 4) { const y = 70 + Math.sin(x * 0.12) * 7; x === 140 ? c.moveTo(x, y) : c.lineTo(x, y); } c.stroke(); c.lineWidth = 3.5;
        for (let ly = 130; ly < h - 60; ly += 34) { let x = 50 + r() * 20; while (x < w - 80) { const len = 30 + r() * 80; c.beginPath(); for (let xx = x; xx < x + len; xx += 3) { const y = ly + Math.sin(xx * 0.15 + v) * 6 + Math.sin(xx * 0.43) * 4; xx === x ? c.moveTo(xx, y) : c.lineTo(xx, y); } c.stroke(); x += len + 14; } }
        const g = c.createRadialGradient(w / 2, h / 2, h * 0.25, w / 2, h / 2, h * 0.7); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(110,70,30,0.55)'); c.fillStyle = g; c.fillRect(0, 0, w, h);
      }));
      const sheetMats = sheetTex.map((tx) => new THREE.MeshStandardMaterial({ map: tx, roughness: 0.85 }));
      const sheetGeo = new THREE.BoxGeometry(0.42, 0.007, 0.3);
      const SH = 62, sheets = [];
      for (let i = 0; i < SH; i++) {
        const m = new THREE.Mesh(sheetGeo, sheetMats[i % 3]); m.castShadow = true; m.receiveShadow = true;
        const t0 = i < 10 ? -1 : 35.9 + (i - 10) * 0.12;
        sheets.push({ m, t0, y: 0.795 + i * 0.0078, ry: (K.hash(i, 1) - 0.5) * 0.35, dx: (K.hash(i, 2) - 0.5) * 0.05, dz: (K.hash(i, 3) - 0.5) * 0.04 });
        m.position.set(PX + sheets[i].dx, sheets[i].y, sheets[i].dz); m.rotation.y = sheets[i].ry; scene.add(m);
      }
      K.spot(S, { pos: [PX + 2.5, 2.4, 0.6], target: [PX, 0.9, 0], color: '#ffd0a0', power: 50, angle: 0.4, penumbra: 0.7, soft: 0.3, mapSize: 2048, far: 10 });

      const P = {}; for (const z of ['N', 'M', 'D', 'P', 'G']) { P[z] = K.mpath(CAM[z]); P[z + 'A'] = K.mpath(CAM[z + 'A']); }
      const _d = new THREE.Vector3(), _fog = new THREE.Color();
      const S2 = { fogHex: '#121830', dip: 0 };
      return {
        update(t) {
          const z = zoneOf(t), p = P[z](t), a = P[z + 'A'](t);
          K.look(camera, p, a, FOV[z]); K.focus(camera, a, APER[z]);
          sky.position.copy(camera.position);
          const l = LTc[z], dip = dipAt(t), c0 = CENTER[z];
          let pow = l.pow;
          if (z === 'D') pow *= 0.35 + 0.65 * K.smooth(30, 33.5, t);
          _d.set(0.85, l.elev, -0.15).normalize();
          if (z === 'P') _d.set(0.9, 0.35, 0.3).normalize();
          sun.target.position.set(c0[0], c0[1], c0[2]); sun.position.set(c0[0] + _d.x * 70, c0[1] + _d.y * 70, c0[2] + _d.z * 70);
          sun.color.copy(l.sun); sun.intensity = pow; sun.visible = pow > 0;
          skyL.target.position.set(c0[0], c0[1], c0[2]); skyL.intensity = z === 'M' ? 0 : 0.5 * (0.3 + pow / 3);
          scene.environmentIntensity = l.env;
          const u = sky.material.uniforms; u.top.value.copy(l.top); u.mid.value.copy(l.mid); u.low.value.copy(l.low); u.gd.value.copy(_d); u.gc.value.copy(l.sun); u.gk.value = l.glow;
          _fog.copy(l.fog); scene.fog.color.copy(_fog);
          const fr = FOGR[z]; scene.fog.near = fr[0] * (1 - 0.9 * dip); scene.fog.far = fr[1] * (1 - 0.8 * dip);
          S2.fogHex = '#' + _fog.getHexString(); S2.dip = dip;
          // noite: janelas e lampiões
          const night = z === 'N' ? 1 : z === 'D' ? 1 - K.smooth(30.2, 33.5, t) : 0;
          litM.visible = night > 0.02; litM.material.emissiveIntensity = 2.2 * night;
          for (const lp of lamps) { const fk = 0.85 + 0.15 * Math.sin(t * 11 + lp.ph) * Math.sin(t * 7.3 + lp.ph * 2); lp.pl.intensity = 6 * fk * night; lp.fl.visible = night > 0.02; lp.fl.scale.setScalar(fk); }
          // pontos de luz: acendem a partir de "se levantaram", apagam ao amanhecer
          PTS.forEach((q, i) => {
            const on = K.clamp(K.spring(t - q.t0, 2.6, 0.5)), off = K.smooth(q.t1, q.t1 + 0.5, t);
            const fk = 0.9 + 0.1 * Math.sin(t * 9 + i);
            const s = (z === 'N' || z === 'D') ? Math.max(0.001, on * (1 - off) * fk) : 0.001;
            ptM[i].scale.setScalar(s); ptM[i].visible = s > 0.01;
          });
          for (const pl of ptL) { const q = PTS[pl.i]; pl.l.intensity = (z === 'N' || z === 'D') ? 220 * K.clamp(K.spring(t - q.t0, 2.6, 0.5)) * (1 - K.smooth(q.t1, q.t1 + 0.5, t)) : 0; }
          // corredores na esquina z -10
          runners.forEach((rn, i) => {
            const k = (t - 10.9 - i * 0.28) / 1.9, vis = z === 'N' && k > 0 && k < 1;
            rn.f.g.visible = vis; if (!vis) return;
            rn.f.g.position.set(-7 + k * 15, Math.abs(Math.sin((t + rn.ph) * 9)) * 0.08, -10.6 + (i % 2) * 1.1);
            rn.f.armL.rotation.x = Math.sin((t + rn.ph) * 9) * 0.8; rn.f.armR.rotation.x = -Math.sin((t + rn.ph) * 9) * 0.8;
          });
          // soldados fecham a rua (esquina z -34)
          soldiers.forEach((f, i) => {
            const k = K.clamp((t - 30.4 - i * 0.12) / 2.6), turn = K.smooth(33.0, 33.5, t);
            f.g.visible = z === 'D';
            f.g.position.set(-2 + i * 1.0, k > 0 && k < 1 ? Math.abs(Math.sin(t * 7 + i)) * 0.04 : 0, K.lerp(-44, -34.5, k));
            f.g.rotation.y = K.lerp(0, 0, turn);
          });
          // vela
          if (z === 'M') {
            const fk = 1 + 0.12 * Math.sin(t * 13) * Math.sin(t * 5.7) + 0.06 * Math.sin(t * 29);
            candle.intensity = 1.25 * fk; flame.scale.set(1, fk, 1); flame.rotation.z = 0.08 * Math.sin(t * 6.1);
          }
          candle.visible = z === 'M';
          // papéis caindo na pilha
          for (const s of sheets) {
            if (s.t0 < 0) continue;
            const k = K.clamp((t - s.t0) / 0.28), e = 1 - (1 - k) * (1 - k);
            s.m.visible = t > s.t0;
            s.m.position.y = s.y + (1 - e) * 0.45; s.m.rotation.y = s.ry + (1 - e) * 0.6; s.m.rotation.z = (1 - e) * 0.25;
          }
        },
        overlay(ctx, t, W, H) {
          if (S2.dip > 0.002) { ctx.globalAlpha = 0.96 * S2.dip; ctx.fillStyle = S2.fogHex; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }
          for (const [t0, t1, txt] of TAGS) {
            if (t < t0 || t > t1) continue;
            const a = K.smooth(t0, t0 + 0.4, t) * (1 - K.smooth(t1 - 0.4, t1, t)), fs = Math.round(H * 0.042);
            ctx.globalAlpha = a; ctx.font = `400 ${fs}px "Anton"`; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
            ctx.shadowColor = 'rgba(0,0,0,0.7)'; ctx.shadowBlur = fs * 0.4;
            ctx.fillStyle = '#e9b06a'; ctx.fillRect(W * 0.06, H * 0.86 - fs * 0.95, fs * 0.16, fs * 1.1);
            ctx.fillStyle = '#fff4dc'; ctx.fillText(txt, W * 0.06 + fs * 0.45, H * 0.86);
            ctx.shadowBlur = 0; ctx.globalAlpha = 1;
          }
        },
      };
    },

    sound(k) {
      const EV = []; window.__events = EV;
      const ev = (t, kind, note, o = {}) => EV.push(Object.assign({ t: +t.toFixed(2), kind, reason: `scene:B03@${t.toFixed(2)}`, note }, o));
      window.__leito = 'quiet night in an old colonial town, crickets and a distant dog';
      window.__leitoEnv = [[0, 0.5, 0], [1.5, 0.9, 0], [10.5, 0.9, 0], [11, 1, 0], [21.6, 1, 0], [22, 0.25, 1], [29.8, 0.25, 1], [30.2, 0.7, 0], [32.3, 0.7, 0], [32.6, 0.08, 0], [34, 0.08, 0], [34.2, 0.3, 1], [43, 0.3, 1], [43.4, 0.8, 0], [DUR, 0.6, 0]];
      k.play('wind', 0, { dur: DUR, gain: 0.06 });
      // sinos distantes
      [0.3, 1.9, 3.5].forEach((t) => k.play('bell', t, { gain: 0.35, f: 330 }));
      ev(0.3, 'bell', 'sinos distantes na noite', { som: 'distant church bells ringing at night', som_dur: 4.5 });
      // passos apressados em "se levantaram"
      for (let t = 10.85; t < 13.3; t += 0.2) k.play('slap', t, { gain: 0.32, pan: (t * 3) % 1 - 0.5 });
      ev(10.85, 'slap', 'passos apressados de várias pessoas', { som: 'many people running barefoot on a cobblestone street', som_dur: 2.5 });
      // luzes acendendo (algumas, não todas)
      [11.0, 12.7, 14.4, 16.1, 17.8].forEach((t, i) => { k.play('swish', t, { gain: 0.25, pan: (i % 2 ? 0.4 : -0.4) }); ev(t, 'swish', 'tocha acendendo', { som: 'sint' }); });
      // passagens
      for (const t of [21.55, 29.75, 33.75, 42.95]) { k.play('whoosh', t, { dur: 0.45, gain: 0.55 }); ev(t, 'whoosh', 'passagem pela névoa', { som: 'sint' }); }
      // o amuleto
      k.play('paper', 22.12, { dur: 0.6, gain: 0.5 });
      ev(22.12, 'paper', 'papel pequeno sendo desdobrado', { som: 'unfolding a small piece of old paper' });
      k.noise(22.3, { dur: 7.4, color: 'pink', filter: 'bandpass', f: 2400, a: 0.4, hold: 6, gain: 0.05, bus: 'amb' });
      ev(22.3, 'ambient', 'vela crepitando', { som: 'a candle flame crackling softly in a quiet room', som_dur: 7.4, som_inicio: true });
      // tiros ao longe em "três horas"
      [31.06, 31.4, 31.9].forEach((t) => k.play('impact', t, { gain: 0.22 }));
      ev(31.06, 'impact', 'tiros distantes ao amanhecer', { som: 'distant musket shots echoing over a town at dawn', som_dur: 1.6 });
      // papéis empilhando
      for (let t = 35.94; t < 42.6; t += 0.36) k.play('paper', t, { dur: 0.25, gain: 0.3 });
      ev(35.94, 'paper', 'folhas caindo numa pilha sobre a mesa', { som: 'sheets of paper dropping onto a stack on a wooden table', som_dur: 3 });
      // vento da manhã
      k.noise(43.4, { dur: 4, color: 'pink', filter: 'lowpass', f: 900, a: 0.8, hold: 2, gain: 0.08, bus: 'amb' });
      ev(43.4, 'ambient', 'vento da manhã sobre os telhados', { som: 'soft morning wind over rooftops', som_dur: 4 });
    },
  };
})());
