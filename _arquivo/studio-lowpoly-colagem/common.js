// common.js: utilidades compartilhadas por S01–S06 (tempo por palavra, caminhos, mesa, papel, mapa, overlays e som).
// Convenção de som: cada evento leva `reason` (R16). Reason "word:X" fica a ≤ 0,3 s da palavra X.
(function () {
  const { THREE, K } = window, LP = window.LP, A = window.LPA, PAL = LP.PAL, B = LP.B;
  const C = (window.LPC = {});
  const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]/g, '');

  // tempo da n-ésima ocorrência de uma palavra do props (R18: a ação cai nela)
  C.timer = (WORDS, tag) => (name, n = 1) => {
    const k = norm(name), hits = WORDS.filter((w) => norm(w.word) === k), hit = hits[n - 1];
    if (!hit) throw new Error(tag + ': palavra não encontrada: ' + name + '#' + n);
    return Math.max(0, hit.start);
  };

  // caminho 3D com distância acumulada: at(s) -> { p, dx, dz }
  C.pathOf = (pts) => {
    const cum = [0];
    for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1], pts[i][2] - pts[i - 1][2]));
    return {
      len: cum[cum.length - 1],
      at(s) {
        s = K.clamp(s, 0, cum[cum.length - 1]);
        let i = 1; while (i < pts.length - 1 && cum[i] < s) i++;
        const a = pts[i - 1], b = pts[i], sl = cum[i] - cum[i - 1] || 1, u = (s - cum[i - 1]) / sl;
        return { p: [K.lerp(a[0], b[0], u), K.lerp(a[1], b[1], u), K.lerp(a[2], b[2], u)], dx: b[0] - a[0], dz: b[2] - a[2] };
      },
    };
  };
  // pessoa que anda por um caminho: passada presa à distância (sem patinar)
  C.walker = (path, { t0, v = 1.2, s0 = 0, kind = 'civil', seed = 1, rifle = false, scale = 1, flag = null }) => {
    const s = A.soldier({ kind, seed, rifle, scale });
    s.group.visible = false;
    if (flag) s.group.add(flag);
    return {
      group: s.group, soldier: s,
      update(t, yOff = 0.0) {
        const on = t >= t0, sp = s0 + Math.max(0, t - t0) * v;
        s.group.visible = on && sp <= path.len + 0.01;
        if (!s.group.visible) return;
        const q = path.at(sp);
        s.group.position.set(q.p[0], q.p[1] + yOff, q.p[2]);
        A.face(s.group, q.dx || 1, q.dz);
        s.pose(sp, 1, 0);
      },
    };
  };
  // bandeirinha de mão (pau + pano) para quem marcha; wave anima
  C.handFlag = (kind, seed = 1) => {
    const f = LP.flag(kind, { w: 0.62, h: 0.42, pole: 1.9 });
    f.position.set(0.05, 0.55, 0.25);
    return f;
  };

  // ------------------------------------------------------------------ overlays 2D
  const fitFont = (ctx, text, font, px, maxW) => { let p = px; ctx.font = font(p); while (ctx.measureText(text).width > maxW && p > 20) { p -= 4; ctx.font = font(p); } return p; };
  // data grande no centro (padrão da colagem: mês pequeno em cima, ano grande)
  C.dateOverlay = (ctx, t, w, h, { top, big, t0, t1, tBig }) => {
    if (t < t0 || t > t1 + 0.3) return;
    const k = w / 1920, a = Math.min(K.ease.out(K.clamp((t - t0) / 0.3)), 1 - K.clamp((t - t1) / 0.3));
    const a2 = K.ease.out(K.clamp((t - (tBig == null ? t0 : tBig)) / 0.3));
    ctx.save(); ctx.globalAlpha = a; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = 'rgba(12,10,9,0.52)'; ctx.fillRect(w / 2 - 520 * k, h * 0.07, 1040 * k, 360 * k);
    ctx.fillStyle = PAL.gold; ctx.fillRect(w / 2 - 520 * k, h * 0.07, 1040 * k, 8 * k);
    ctx.shadowColor = 'rgba(0,0,0,0.8)'; ctx.shadowBlur = 16 * k; ctx.shadowOffsetY = 5 * k;
    const p1 = fitFont(ctx, top, (p) => `400 ${p * k}px "Anton"`, 96, 960);
    ctx.fillStyle = PAL.gold; ctx.fillText(top, w / 2, h * 0.07 + 125 * k);
    ctx.globalAlpha = a * a2; ctx.fillStyle = PAL.paper;
    ctx.font = `400 ${250 * k}px "Anton"`; ctx.fillText(big, w / 2, h * 0.07 + 335 * k + (1 - a2) * 20 * k);
    ctx.restore();
  };
  // número em destaque (stat) no canto superior direito; label entra em tl; barra opcional
  C.statOverlay = (ctx, t, w, h, o) => {
    const { big, label, t0, t1, tl, top, bar, size = 120 } = o;
    if (t < t0 || t > t1 + 0.3) return;
    const k = w / 1920, a = Math.min(K.ease.out(K.clamp((t - t0) / 0.28)), 1 - K.clamp((t - t1) / 0.3));
    const al = K.ease.out(K.clamp((t - (tl == null ? t0 : tl)) / 0.28));
    ctx.save(); ctx.globalAlpha = a; ctx.textAlign = 'right'; ctx.textBaseline = 'alphabetic';
    ctx.font = `400 ${size * k}px "Anton"`; const bw = ctx.measureText(big).width;
    ctx.font = `800 ${34 * k}px "Inter"`; const lw = label ? ctx.measureText(label.toUpperCase()).width : 0;
    const boxW = Math.max(bw, lw) + 80 * k, boxH = (top ? 60 : 0) * k + (size + 40) * k + (label ? 58 : 0) * k + (bar ? 36 : 0) * k, x1 = w - 70 * k, y0 = 70 * k;
    ctx.fillStyle = 'rgba(14,12,10,0.74)'; ctx.fillRect(x1 - boxW, y0, boxW, boxH);
    ctx.fillStyle = PAL.gold; ctx.fillRect(x1 - 10 * k, y0, 10 * k, boxH);
    let y = y0 + 22 * k;
    if (top) { ctx.font = `800 ${32 * k}px "Inter"`; ctx.fillStyle = PAL.gold; y += 34 * k; ctx.fillText(top.toUpperCase(), x1 - 40 * k, y); y += 14 * k; }
    ctx.font = `400 ${size * k}px "Anton"`; ctx.fillStyle = PAL.paper; ctx.shadowColor = 'rgba(0,0,0,0.7)'; ctx.shadowBlur = 10 * k;
    y += size * 0.92 * k; ctx.fillText(big, x1 - 40 * k, y); ctx.shadowBlur = 0;
    if (label) { ctx.globalAlpha = a * al; ctx.font = `800 ${34 * k}px "Inter"`; ctx.fillStyle = PAL.gold; y += 46 * k; ctx.fillText(label.toUpperCase(), x1 - 40 * k, y); }
    if (bar) {
      const f = bar.frac * K.ease.out(K.clamp((t - bar.t0) / 0.9)), bx = x1 - boxW + 30 * k, bwid = boxW - 80 * k, by = y + 16 * k;
      ctx.globalAlpha = a; ctx.fillStyle = 'rgba(255,255,255,0.18)'; ctx.fillRect(bx, by, bwid, 14 * k);
      ctx.fillStyle = PAL.gold; ctx.fillRect(bx, by, bwid * f, 14 * k);
    }
    ctx.restore();
  };
  // rótulo preso a um ponto do mundo (projeção da câmera)
  const _v = new THREE.Vector3();
  C.pinLabel = (ctx, t, w, h, cam, pos, text, t0, { align = 'right', t1 = 1e9, dy = -70 } = {}) => {
    if (t < t0 || t > t1) return;
    const k = w / 1920, a = K.ease.out(K.clamp((t - t0) / 0.25));
    cam.updateMatrixWorld(); _v.set(pos[0], pos[1], pos[2]).project(cam);
    if (_v.z > 1) return;
    const x = (_v.x * 0.5 + 0.5) * w, y = (-_v.y * 0.5 + 0.5) * h + dy * k;
    ctx.save(); ctx.globalAlpha = a; ctx.font = `800 ${34 * k}px "Inter"`; ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
    const tw = ctx.measureText(text).width + 36 * k, bx = align === 'right' ? x - tw - 14 * k : x + 14 * k;
    ctx.fillStyle = 'rgba(14,12,10,0.8)'; ctx.fillRect(bx, y - 28 * k, tw, 56 * k); ctx.fillStyle = PAL.gold; ctx.fillRect(align === 'right' ? bx + tw - 6 * k : bx, y - 28 * k, 6 * k, 56 * k);
    ctx.fillStyle = PAL.paper; ctx.fillText(text, bx + 18 * k, y + 2 * k);
    ctx.restore();
  };

  // ------------------------------------------------------------------ mesa, papel, pasta
  C.paperTex = (w, h, draw) => K.canvasTex(w, h, draw);
  // mesa de madeira vista de cima: superfície em y = 0 (topo), centrada em (0,0)
  C.desk = (seed = 3, { w = 46, d = 28 } = {}) => {
    const g = new THREE.Group(), b = B(seed), rng = K.rng(seed);
    b.box(w, 0.8, d, [0, -0.4, 0], PAL.trunk, { amt: 0.35, shade: 0.06 });
    for (let i = -4; i <= 4; i++) b.box(w, 0.02, 0.07, [0, 0.01, i * d / 9], PAL.brickDark, { amt: 0.2 });
    b.box(16, 0.05, 11, [-3, 0.04, 2.5], '#3f4f45', { amt: 0.2, shade: 0.04 });   // mata-borrão verde
    b.cyl(0.55, 0.6, 0.7, 8, [12.5, 0.35, -7.5], PAL.ink, { amt: 0.2 });          // tinteiro
    b.cyl(0.07, 0.07, 3.2, 6, [11.0, 0.12, -5.0], PAL.coral, { rot: [0, 0.6, Math.PI / 2], amt: 0.3 });  // lápis
    b.cyl(0.9, 0.7, 1.0, 8, [-14.5, 0.5, -8.0], PAL.cream, { amt: 0.2 });         // xícara
    b.cyl(0.78, 0.78, 0.04, 8, [-14.5, 1.0, -8.0], '#5b3b2c', { amt: 0.1 });
    g.add(b.mesh());
    return g;
  };
  // pasta de cartolina com etiqueta
  C.folder = (label, color = '#c9a96a') => {
    const g = new THREE.Group(), b = B(11);
    b.box(5.6, 0.16, 4.0, [0, 0.08, 0], color, { amt: 0.35, shade: 0.06 }).box(2.0, 0.16, 0.5, [-1.6, 0.08, -2.2], color, { amt: 0.35 });
    g.add(b.mesh());
    const tex = K.canvasTex(512, 256, (c) => {
      c.fillStyle = '#f4ecd8'; c.fillRect(0, 0, 512, 256); c.strokeStyle = '#a0432f'; c.lineWidth = 8; c.strokeRect(10, 10, 492, 236);
      c.fillStyle = '#22303c'; c.textAlign = 'center'; c.textBaseline = 'middle'; let p = 74; c.font = `400 ${p}px "Anton"`;
      while (c.measureText(label).width > 470 && p > 24) { p -= 4; c.font = `400 ${p}px "Anton"`; }
      c.fillText(label, 256, 134);
    });
    const lab = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 1.8), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9 }));
    lab.rotation.x = -Math.PI / 2; lab.position.set(0, 0.175, 0.2); g.add(lab);
    return g;
  };
  // folha de papel com textura (topo em y = 0.06)
  C.sheet = (w, d, tex) => {
    const g = new THREE.Group(), b = B(17).box(w, 0.06, d, [0, 0.03, 0], PAL.paper, { amt: 0.12, shade: 0.02 });
    g.add(b.mesh({ cast: true }));
    const top = new THREE.Mesh(new THREE.PlaneGeometry(w * 0.99, d * 0.99), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.92 }));
    top.rotation.x = -Math.PI / 2; top.position.y = 0.062; top.receiveShadow = true; g.add(top);
    return g;
  };

  // ------------------------------------------------------------------ mapa-múndi low-poly
  const LL = (lon, lat) => [lon * 0.4, -lat * 0.4];
  C.ll = LL;
  const LAND = {
    na: [[-168, 66], [-140, 70], [-95, 72], [-80, 63], [-62, 58], [-55, 50], [-67, 44], [-76, 35], [-81, 25], [-97, 26], [-105, 22], [-95, 16], [-83, 9], [-80, 8], [-90, 15], [-110, 24], [-117, 32], [-125, 42], [-125, 49], [-140, 60], [-165, 58]],
    gl: [[-55, 60], [-45, 60], [-20, 70], [-25, 82], [-60, 82], [-70, 76]],
    sa: [[-80, 8], [-62, 10], [-50, 0], [-35, -6], [-39, -18], [-48, -26], [-58, -38], [-65, -42], [-68, -54], [-74, -50], [-72, -30], [-71, -18], [-81, -5]],
    eu: [[-10, 36], [-9, 43], [-2, 48], [5, 52], [8, 56], [12, 56], [20, 60], [28, 70], [60, 70], [100, 76], [140, 72], [170, 66], [160, 58], [142, 50], [135, 35], [122, 30], [122, 22], [108, 19], [107, 11], [105, 9], [100, 13], [100, 4], [104, 1], [98, 8], [92, 22], [80, 15], [77, 8], [72, 20], [66, 25], [57, 25], [52, 16], [43, 13], [36, 28], [34, 31], [27, 36], [22, 37], [13, 38], [3, 37], [-5, 36]],
    af: [[-17, 21], [-6, 36], [10, 37], [32, 31], [43, 12], [51, 12], [40, -15], [33, -27], [20, -35], [12, -17], [9, 4], [-8, 4], [-17, 14]],
    au: [[114, -22], [130, -12], [142, -11], [153, -26], [147, -38], [132, -33], [115, -34]],
  };
  C.worldMap = (colors = [PAL.meadow, PAL.grass, PAL.forest, PAL.sand]) => {
    const g = new THREE.Group();
    const sea = new THREE.Mesh(new THREE.PlaneGeometry(190, 90), new THREE.MeshStandardMaterial({ color: '#2b6684', roughness: 0.8 }));
    sea.rotation.x = -Math.PI / 2; sea.position.set(15, -0.4, -2); sea.receiveShadow = true; g.add(sea);
    const b = B(401);
    let i = 0;
    for (const key of Object.keys(LAND)) {
      const sh = new THREE.Shape(); LAND[key].forEach((p, j) => { const q = LL(p[0], p[1]); j ? sh.lineTo(q[0], -q[1]) : sh.moveTo(q[0], -q[1]); });
      const geo = new THREE.ExtrudeGeometry(sh, { depth: 0.7, bevelEnabled: false }); geo.rotateX(-Math.PI / 2);
      // depois de rotateX(-90°): (x, y, z) -> (x, z, -y); y do shape = -z mundo, então z mundo = -(-lat*0.4)... já está em -lat*0.4
      b.raw(geo, [0, -0.4, 0], colors[i++ % colors.length], { amt: 0.9, shade: 0.12 });
    }
    // grade de meridianos (low-poly, só traços finos)
    for (let lon = -180; lon <= 180; lon += 30) b.box(0.06, 0.02, 80, [lon * 0.4, 0.33, -2], '#ffffff', { amt: 0.0, shade: 0 });
    for (let lat = -60; lat <= 80; lat += 30) b.box(150, 0.02, 0.06, [10, 0.33, -lat * 0.4], '#ffffff', { amt: 0.0, shade: 0 });
    g.add(b.mesh({ cast: false }));
    return g;
  };
  // alfinete 3D (haste + cabeça); anima com pop(u)
  C.pin = (color = PAL.accent) => {
    const g = new THREE.Group();
    g.add(B(5).cyl(0.06, 0.06, 1.6, 6, [0, 0.8, 0], PAL.iron).ico(0.45, 1, [0, 1.8, 0], color, { amt: 0.2 }).mesh());
    g.userData.pop = (u) => { g.visible = u > 0; g.scale.setScalar(1.9 * Math.max(0.001, K.ease.out(K.clamp(u)))); };
    return g;
  };

  // ------------------------------------------------------------------ som
  C.sfx = (k, seed = 7) => {
    const EVENTS = (window.LP_EVENTS = window.LP_EVENTS || []);
    return {
      rng: K.rng(seed),
      ev: (t, kind, reason, note) => EVENTS.push({ t: +t.toFixed(2), kind, reason, note }),
    };
  };
  // cama de passos (uma série de tock, não um som por pé) + ruído grave de piso
  C.steps = (k, rng, t0, t1, { gain = 0.075, pan = 0, f = 200, dt = 0.44 } = {}) => {
    for (let x = t0; x < t1; x += dt) k.play('tock', x, { gain, f: f + rng() * 80, pan });
    k.noise(t0, { dur: t1 - t0, color: 'brown', filter: 'bandpass', f: 260, q: 0.9, gain: 0.022, a: 0.2, hold: Math.max(0.1, t1 - t0 - 0.4), bus: 'amb', pan });
  };

  // ------------------------------------------------------------------ peças dos blocos do vídeo inteiro (PNT, B01…)
  // passagens entre lugares: X = [{ t, kind: 'cloud'|'flash'|'dark', half }]; desenhar no overlay
  C.passes = (X) => {
    let cv = null;
    const bank = (w, h) => {
      const c0 = document.createElement('canvas'); c0.width = w; c0.height = Math.round(h * 2.6); const c = c0.getContext('2d'), Hb = c0.height, r = K.rng(5);
      for (let i = 0; i < 260; i++) {
        const y = Hb * (0.12 + 0.76 * r()), core = 1 - Math.abs(y / Hb - 0.5) * 2, rad = (80 + r() * 260) * (w / 1920) * (0.6 + core);
        const x = r() * w, g = c.createRadialGradient(x, y, 0, x, y, rad); g.addColorStop(0, `rgba(255,255,255,${0.5 + 0.5 * core})`); g.addColorStop(1, 'rgba(255,255,255,0)');
        c.fillStyle = g; c.fillRect(x - rad, y - rad, rad * 2, rad * 2);
      }
      return c0;
    };
    const at = (t) => { let i = 0; while (i < X.length && t >= X[i].t) i++; return i; };
    const draw = (ctx, t, w, h) => {
      for (const x of X) {
        const half = x.half || 0.7, u = (t - x.t) / half;
        if (Math.abs(u) > 1) continue;
        const cover = 1 - Math.abs(u);
        if (x.kind === 'cloud') {
          cv = cv && cv.width === w ? cv : bank(w, h);
          const Hb = cv.height, y0 = K.lerp(-Hb, h / 2 - Hb / 2, K.ease.inOut(cover));
          ctx.save(); ctx.globalAlpha = 0.95; ctx.drawImage(cv, 0, u < 0 ? y0 : -y0 - Hb + h); ctx.restore();
          ctx.fillStyle = `rgba(246,244,240,${K.smooth(0.55, 0.95, cover)})`; ctx.fillRect(0, 0, w, h);
        } else if (x.kind === 'flash') { ctx.fillStyle = `rgba(255,248,232,${K.smooth(0.1, 0.9, cover)})`; ctx.fillRect(0, 0, w, h); }
        else { ctx.fillStyle = `rgba(24,34,54,${0.9 * K.smooth(0.05, 0.85, cover)})`; ctx.fillRect(0, 0, w, h); }
      }
    };
    return { at, draw };
  };
  // cidade de telhados (Saigon, Hanói): quarteirões em grade com ruas; devolve { group, roofs: [[x,h,z]] }
  C.city = ({ nx = 8, nz = 8, block = 14, street = 5, seed = 201, walls = [PAL.cream, PAL.creamDark, PAL.stone, '#e8d6b4'], roofs = [PAL.roof, PAL.brick, PAL.brickDark, '#c86e4c'], tall = 0.15, skip = () => false } = {}) => {
    const g = new THREE.Group(), r = K.rng(seed), b = B(seed), cell = block + street, x0 = -nx * cell / 2, z0 = -nz * cell / 2, tops = [];
    b.box(nx * cell + 20, 0.1, nz * cell + 20, [0, 0.05, 0], PAL.road, { amt: 0.2 });
    for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) {
      const cx = x0 + i * cell + cell / 2, cz = z0 + j * cell + cell / 2;
      if (skip(cx, cz)) continue;
      b.box(block, 0.25, block, [cx, 0.12, cz], PAL.stone, { amt: 0.3 });
      for (let a = 0; a < 2; a++) for (let c = 0; c < 2; c++) {
        if (r() < 0.12) { b.ico(2.2, 0, [cx + (a - 0.5) * block / 2, 2.6, cz + (c - 0.5) * block / 2], [PAL.forest, PAL.meadow, '#4f7f52'], { jit: 0.3 }); continue; }
        const w = block / 2 - 0.8 - r() * 1.2, d = block / 2 - 0.8 - r() * 1.2, h = (r() < tall ? 9 + r() * 8 : 3 + r() * 4), px = cx + (a - 0.5) * block / 2, pz = cz + (c - 0.5) * block / 2;
        const wall = walls[Math.floor(r() * walls.length)], roof = roofs[Math.floor(r() * roofs.length)];
        b.box(w, h, d, [px, h / 2 + 0.25, pz], wall, { amt: 0.5 });
        if (h > 8) b.box(w + 0.3, 0.3, d + 0.3, [px, h + 0.4, pz], PAL.creamDark, { amt: 0.3 });
        else b.cone(Math.max(w, d) * 0.74, 1.8, 4, [px, h + 0.25 + 0.9, pz], roof, { rot: [0, Math.PI / 4, 0], scale: [w / Math.max(w, d), 1, d / Math.max(w, d)] });
        tops.push([px, h, pz]);
      }
    }
    g.add(b.mesh());
    return { group: g, roofs: tops, span: [nx * cell, nz * cell] };
  };
  // ano que rola (contador): de a para b entre t0 e t1; centro alto da tela
  C.yearRoll = (ctx, t, w, h, { a, b, t0, t1, tIn = 0, tOut = 1e9, top = null }) => {
    if (t < tIn || t > tOut + 0.3) return;
    const k = w / 1920, al = Math.min(K.ease.out(K.clamp((t - tIn) / 0.3)), 1 - K.clamp((t - tOut) / 0.3));
    const v = K.lerp(a, b, K.ease.inOut(K.clamp((t - t0) / (t1 - t0)))), lo = Math.floor(v), hi = lo + 1, f = v - lo;
    ctx.save(); ctx.globalAlpha = al; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
    const bx = w / 2 - 420 * k, by = h * 0.08, bw = 840 * k, bh = (top ? 330 : 270) * k;
    ctx.fillStyle = 'rgba(12,10,9,0.52)'; ctx.fillRect(bx, by, bw, bh); ctx.fillStyle = PAL.gold; ctx.fillRect(bx, by, bw, 8 * k);
    ctx.shadowColor = 'rgba(0,0,0,0.8)'; ctx.shadowBlur = 16 * k; ctx.shadowOffsetY = 5 * k;
    if (top) { ctx.font = `400 ${84 * k}px "Anton"`; ctx.fillStyle = PAL.gold; ctx.fillText(top, w / 2, by + 105 * k); }
    ctx.beginPath(); ctx.rect(bx, by + (top ? 110 : 20) * k, bw, 240 * k); ctx.clip();
    ctx.font = `400 ${230 * k}px "Anton"`; ctx.fillStyle = PAL.paper; const base = by + (top ? 320 : 230) * k, step = 240 * k;
    if (f > 0.001) { ctx.fillText(String(hi), w / 2, base - (1 - f) * step); ctx.fillText(String(lo), w / 2, base + f * step); }
    else ctx.fillText(String(lo), w / 2, base);
    ctx.restore();
  };
})();
