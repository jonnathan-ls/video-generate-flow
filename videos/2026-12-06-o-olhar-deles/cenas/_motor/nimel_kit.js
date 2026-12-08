// nimel_kit.js — Base oficial compartilhada do estilo fixo nimel-hibrido (studio/estilos/nimel-hibrido/base/).
// Inclui: papel algodão sereno, partículas suaves, desenho e escrita progressivos ao vivo (sem ícone de caneta),
// molduras sketch 16:9 variadas nas margens seguras de 84 px, transições que se transformam (morphRect),
// deriva viva contínua (aliveDrift), camadas reais com recorte de sujeito (drawSubjectCutout) e parallax 2.5D
// (drawDepthParallax), além de integração em tempo real com a Mesa de Prévia ao Vivo (__MESA_OVERRIDES).
window.createNimelKit = function createNimelKit(ctx, W = 1920, H = 1080) {
  const COL = {
    paper: '#F2ECE0',
    paperWarm: '#EDE4D3',
    paperCard: '#FAF6ED',
    ink: '#18191E',
    inkSoft: '#353740',
    inkMuted: '#6A6760',
    terra: '#C8563C',
    terraLight: '#DE7A61',
    ochre: '#C88A4B',
    slate: '#3A5468',
    sage: '#4B6B5D',
    tape: 'rgba(232, 218, 186, 0.80)',
  };

  const FONT_SANS = '"InterLocal", "Inter", "Liberation Sans", sans-serif';
  const FONT_SERIF = '"Liberation Serif", "DejaVu Serif", Georgia, serif';
  const FONT_MONO = '"DejaVu Sans Mono", "Liberation Mono", monospace';

  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const easeOut = (t) => 1 - Math.pow(1 - clamp(t), 3);
  const easeInOut = (t) => { const x = clamp(t); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
  const easeOutBack = (t) => { const x = clamp(t), c1 = 1.32, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };
  const invLerp = (a, b, v) => clamp((v - a) / (b - a));
  const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };

  // Live Mesa integration: stores active drawn clip rectangles and listens for instant user adjustments!
  window.__MESA_OVERRIDES = window.__MESA_OVERRIDES || { clips: {}, scenes: {} };
  window.__MESA_DRAWN_CLIPS = {};
  window.__lastSeekT = 0;

  if (!window.__mesaListenerBound) {
    window.__mesaListenerBound = true;
    window.addEventListener('message', async (ev) => {
      const d = ev && ev.data;
      if (!d || typeof d !== 'object') return;
      if (d.type === 'MESA_OVERRIDES') {
        window.__MESA_OVERRIDES = d.overrides || { clips: {}, scenes: {} };
        if (typeof window.seek === 'function') {
          await window.seek(window.__lastSeekT || 0);
        }
      } else if (d.type === 'MESA_SEEK' && typeof window.seek === 'function') {
        window.__lastSeekT = Number(d.t) || 0;
        await window.seek(window.__lastSeekT);
        if (window.parent && window.parent !== window) {
          window.parent.postMessage({
            type: 'MESA_FRAME_STATE',
            t: window.__lastSeekT,
            duration: window.DURATION || 0,
            clips: window.__MESA_DRAWN_CLIPS || {},
          }, '*');
        }
      }
    });
  }

  const TILE_W = 960, TILE_H = 540;
  const paperTile = document.createElement('canvas');
  paperTile.width = TILE_W;
  paperTile.height = TILE_H;
  const ptCtx = paperTile.getContext('2d');
  (() => {
    ptCtx.fillStyle = COL.paper;
    ptCtx.fillRect(0, 0, TILE_W, TILE_H);
    const clouds = [
      [140, 120, 165, 'rgba(182, 156, 118, 0.34)'],
      [480, 90,  150, 'rgba(255, 253, 246, 0.48)'],
      [790, 170, 175, 'rgba(176, 150, 114, 0.32)'],
      [260, 370, 185, 'rgba(255, 252, 242, 0.45)'],
      [620, 410, 165, 'rgba(184, 158, 120, 0.34)'],
      [880, 460, 150, 'rgba(200, 138, 75, 0.22)'],
      [110, 470, 145, 'rgba(58, 84, 104, 0.14)'],
      [430, 270, 140, 'rgba(186, 162, 126, 0.28)'],
    ];
    for (const [cx, cy, r, col] of clouds) {
      for (const ox of [-TILE_W, 0, TILE_W]) {
        for (const oy of [-TILE_H, 0, TILE_H]) {
          const rg = ptCtx.createRadialGradient(cx + ox, cy + oy, 8, cx + ox, cy + oy, r);
          rg.addColorStop(0, col);
          rg.addColorStop(1, 'rgba(242,236,224,0)');
          ptCtx.fillStyle = rg;
          ptCtx.beginPath(); ptCtx.arc(cx + ox, cy + oy, r, 0, Math.PI * 2); ptCtx.fill();
        }
      }
    }
    for (let i = 0; i < 14000; i++) {
      const x = hash(i * 3.17) * TILE_W;
      const y = hash(i * 7.31) * TILE_H;
      const w = 2.6 + hash(i * 2.1) * 5.2;
      const h = 2.2 + hash(i * 5.3) * 4.0;
      const dark = hash(i * 9.7) > 0.46;
      ptCtx.fillStyle = dark ? 'rgba(104, 84, 58, 0.12)' : 'rgba(255, 253, 247, 0.18)';
      ptCtx.fillRect(x, y, w, h);
    }
  })();

  const gridTile = document.createElement('canvas');
  gridTile.width = TILE_W;
  gridTile.height = TILE_H;
  const gtCtx = gridTile.getContext('2d');
  (() => {
    const gx = 48, gy = 45;
    gtCtx.strokeStyle = 'rgba(24, 25, 30, 0.055)';
    gtCtx.lineWidth = 1.2;
    for (let x = 0; x < TILE_W; x += gx) {
      gtCtx.beginPath(); gtCtx.moveTo(x + 0.5, 0); gtCtx.lineTo(x + 0.5, TILE_H); gtCtx.stroke();
    }
    for (let y = 0; y < TILE_H; y += gy) {
      gtCtx.beginPath(); gtCtx.moveTo(0, y + 0.5); gtCtx.lineTo(TILE_W, y + 0.5); gtCtx.stroke();
    }
    gtCtx.fillStyle = 'rgba(24, 25, 30, 0.14)';
    for (let x = 0; x < TILE_W; x += gx) {
      for (let y = 0; y < TILE_H; y += gy) {
        gtCtx.fillRect(x - 1.2, y - 1.2, 2.4, 2.4);
      }
    }
  })();

  // Mesa: guarda onde cada texto e clipe caiu na tela (0–1) para o comentário preso ao elemento. Não muda o desenho.
  function _mesaReg(tipo, nome, x, y, w, h) {
    try {
      const m = ctx.getTransform(), cw = ctx.canvas.width, ch = ctx.canvas.height;
      const pts = [[x, y], [x + w, y], [x, y + h], [x + w, y + h]].map(([a, b]) => [m.a * a + m.c * b + m.e, m.b * a + m.d * b + m.f]);
      const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]);
      (window.__MESA_ELEMENTS = window.__MESA_ELEMENTS || []).push({ tipo, nome: String(nome).slice(0, 80),
        x: Math.min(...xs) / cw, y: Math.min(...ys) / ch, w: (Math.max(...xs) - Math.min(...xs)) / cw, h: (Math.max(...ys) - Math.min(...ys)) / ch });
    } catch (e) { /* só a mesa usa */ }
  }

  function drawLivingPaperBackground(t, paperSpeed = 138) {
    window.__lastSeekT = t;
    window.__MESA_DRAWN_CLIPS = {};
    window.__MESA_ELEMENTS = [];

    const ox = -(((t * paperSpeed) % TILE_W) + TILE_W) % TILE_W;
    const oy = -(((t * (paperSpeed * 0.38)) % TILE_H) + TILE_H) % TILE_H;
    for (let x = ox - TILE_W; x < W + TILE_W; x += TILE_W) {
      for (let y = oy - TILE_H; y < H + TILE_H; y += TILE_H) {
        ctx.drawImage(paperTile, x, y);
      }
    }

    const gx = (((t * 24) % TILE_W) + TILE_W) % TILE_W;
    const gy = -(((t * 10) % TILE_H) + TILE_H) % TILE_H;
    for (let x = gx - TILE_W; x < W + TILE_W; x += TILE_W) {
      for (let y = gy - TILE_H; y < H + TILE_H; y += TILE_H) {
        ctx.drawImage(gridTile, x, y);
      }
    }

    ctx.save();
    for (let i = 0; i < 8; i++) {
      const rx = ((hash(i * 11.3) * (W + 520) + t * (54 + i * 8)) % (W + 520)) - 260;
      const ry = ((hash(i * 23.7) * (H + 320) - t * (18 + i * 3)) % (H + 320) + (H + 320)) % (H + 320) - 160;
      const rad = 135 + hash(i * 5.9) * 155;
      const cWash = i % 3 === 0 ? 'rgba(200,138,75,0.09)' : (i % 3 === 1 ? 'rgba(58,84,104,0.075)' : 'rgba(75,107,93,0.075)');
      const wrg = ctx.createRadialGradient(rx, ry, 10, rx, ry, rad);
      wrg.addColorStop(0, cWash);
      wrg.addColorStop(1, 'rgba(242,236,224,0)');
      ctx.fillStyle = wrg;
      ctx.beginPath(); ctx.arc(rx, ry, rad, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = i % 2 === 0 ? 'rgba(58, 84, 104, 0.08)' : 'rgba(200, 138, 75, 0.09)';
      ctx.lineWidth = 1.5;
      ctx.setLineDash(i % 2 === 0 ? [10, 10] : []);
      ctx.beginPath(); ctx.arc(rx, ry, rad * 0.72, 0, Math.PI * 2); ctx.stroke();
    }
    ctx.setLineDash([]);
    ctx.restore();

    const lx = W * 0.5 + Math.sin(t * 0.45) * 380;
    const ly = H * 0.45 + Math.cos(t * 0.34) * 190;
    const rg = ctx.createRadialGradient(lx, ly, 60, W * 0.5, H * 0.5, W * 0.72);
    rg.addColorStop(0, 'rgba(255, 250, 236, 0.25)');
    rg.addColorStop(0.6, 'rgba(242, 236, 224, 0.0)');
    rg.addColorStop(1, 'rgba(130, 108, 78, 0.16)');
    ctx.fillStyle = rg;
    ctx.fillRect(0, 0, W, H);

    ctx.save();
    for (let i = 0; i < 42; i++) {
      const spd = 40 + hash(i * 4.3) * 48;
      const sx = ((hash(i * 19.3) * W + t * spd) % (W + 100)) - 50;
      const sy = ((hash(i * 29.7) * H + Math.sin(t * 0.72 + i * 1.7) * 42 - t * 14) % H + H) % H;
      const sr = 3.0 + hash(i * 7.1) * 5.0;
      ctx.fillStyle = i % 3 === 0 ? 'rgba(200,138,75,0.16)' : (i % 3 === 1 ? 'rgba(58,84,104,0.12)' : 'rgba(200,86,60,0.11)');
      ctx.beginPath(); ctx.arc(sx, sy, sr, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }

  function applySceneCamera(lt, dur, dir = 1) {
    const f = clamp(lt / Math.max(0.5, dur));
    const zoom = lerp(0.992, 1.010, f);
    const tx = dir * lerp(-10, 10, f);
    const ty = lerp(4, -4, f);
    ctx.translate(W / 2 + tx, H / 2 + ty);
    ctx.scale(zoom, zoom);
    ctx.translate(-W / 2, -H / 2);
  }

  // Continuous organic micro-motion so NO element ever stays 100% static waiting for narration (ref: 81Wyc063P3w 6:40)
  function aliveDrift(t, seed = 1, ampPx = 4.0, speed = 0.55) {
    const ph1 = seed * 2.17, ph2 = seed * 4.63;
    return {
      dx: Math.sin(t * speed + ph1) * ampPx,
      dy: Math.cos(t * (speed * 0.78) + ph2) * (ampPx * 0.72),
      scale: 1 + Math.sin(t * (speed * 0.52) + ph1) * 0.008,
      rot: Math.sin(t * (speed * 0.44) + ph2) * 0.0045,
    };
  }

  // Smoothly transforms a lateral card/frame into a hero/next composition instead of dry-cutting (ref: 81Wyc063P3w 7:26)
  function morphRect(fromBox, toBox, prog) {
    const e = easeInOut(clamp(prog));
    const arc = Math.sin(clamp(prog) * Math.PI) * -14;
    return {
      x: lerp(fromBox.x, toBox.x, e),
      y: lerp(fromBox.y, toBox.y, e) + arc,
      w: lerp(fromBox.w, toBox.w, e),
      h: lerp(fromBox.h ?? Math.round(fromBox.w * 9 / 16), toBox.h ?? Math.round(toBox.w * 9 / 16), e),
      rot: lerp(fromBox.rot || 0, toBox.rot || 0, e),
      scale: 1 + Math.sin(clamp(prog) * Math.PI) * 0.025,
    };
  }

  function brushWash(x, y, rx, ry, rot, color, alpha = 0.14) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.globalAlpha = alpha;
    for (let k = 0; k < 3; k++) {
      ctx.save();
      ctx.translate((k - 1) * rx * 0.11, (k - 1) * ry * 0.08);
      ctx.scale(1, ry / rx);
      const rg = ctx.createRadialGradient(0, 0, rx * 0.05, 0, 0, rx * (0.95 - k * 0.08));
      rg.addColorStop(0, color);
      rg.addColorStop(0.68, color);
      rg.addColorStop(1, 'rgba(242,236,224,0)');
      ctx.fillStyle = rg;
      ctx.beginPath(); ctx.arc(0, 0, rx, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }
    ctx.restore();
  }

  function inkPoly(pts, prog = 1, width = 3.0, color = COL.ink, seed = 1, closed = false) {
    const p = clamp(prog);
    if (p <= 0.001 || pts.length < 2) return;
    const list = closed ? [...pts, pts[0]] : pts;
    const segs = [];
    let total = 0;
    for (let i = 1; i < list.length; i++) {
      const d = Math.hypot(list[i][0] - list[i - 1][0], list[i][1] - list[i - 1][1]);
      segs.push(d);
      total += d;
    }
    const maxLen = total * p;
    let tipX = list[0][0], tipY = list[0][1];
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    for (let pass = 0; pass < 2; pass++) {
      ctx.strokeStyle = color;
      ctx.lineWidth = pass === 0 ? width : width * 0.52;
      ctx.globalAlpha = pass === 0 ? 0.96 : 0.34;
      ctx.beginPath();
      let acc = 0;
      const off = pass === 0 ? 0 : 0.95;
      ctx.moveTo(list[0][0] + off, list[0][1] - off * 0.5);
      for (let i = 1; i < list.length; i++) {
        const len = segs[i - 1];
        if (acc >= maxLen) break;
        const frac = Math.min(1, (maxLen - acc) / (len || 1));
        const nx = lerp(list[i - 1][0], list[i][0], frac) + (pass ? (hash(seed + i * 3.1) - 0.5) * 1.4 : 0);
        const ny = lerp(list[i - 1][1], list[i][1], frac) + (pass ? (hash(seed + i * 7.7) - 0.5) * 1.4 : 0);
        ctx.lineTo(nx, ny);
        if (pass === 0) { tipX = nx; tipY = ny; }
        acc += len;
      }
      ctx.stroke();
    }
    if (p > 0.01 && p < 0.99) {
      ctx.fillStyle = color;
      ctx.globalAlpha = 0.72;
      ctx.beginPath(); ctx.arc(tipX, tipY, Math.max(2.2, width * 0.78), 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }

  function inkSmooth(pts, prog = 1, width = 3.0, color = COL.ink, seed = 1) {
    const p = clamp(prog);
    if (p <= 0.001 || pts.length < 2) return;
    const dense = [];
    const steps = 10;
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[Math.max(0, i - 1)];
      const p1 = pts[i];
      const p2 = pts[i + 1];
      const p3 = pts[Math.min(pts.length - 1, i + 2)];
      for (let s = 0; s < steps; s++) {
        const u = s / steps, u2 = u * u, u3 = u2 * u;
        const x = 0.5 * ((2 * p1[0]) + (-p0[0] + p2[0]) * u + (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * u2 + (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * u3);
        const y = 0.5 * ((2 * p1[1]) + (-p0[1] + p2[1]) * u + (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * u2 + (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * u3);
        dense.push([x, y]);
      }
    }
    dense.push(pts[pts.length - 1]);
    inkPoly(dense, p, width, color, seed, false);
  }

  function inkEllipse(cx, cy, rx, ry, prog = 1, width = 2.6, color = COL.ink, rot = 0, seed = 5) {
    const n = 44;
    const pts = [];
    const ca = Math.cos(rot), sa = Math.sin(rot);
    for (let i = 0; i <= n; i++) {
      const a = (i / n) * Math.PI * 2;
      const wob = 1 + (hash(seed + i * 1.7) - 0.5) * 0.014;
      const lx = Math.cos(a) * rx * wob;
      const ly = Math.sin(a) * ry * wob;
      pts.push([cx + lx * ca - ly * sa, cy + lx * sa + ly * ca]);
    }
    inkPoly(pts, prog, width, color, seed, false);
  }

  function inkHatchBox(x, y, w, h, prog = 1, spacing = 8, color = 'rgba(24,25,30,0.22)', angle = -0.72) {
    const p = clamp(prog);
    if (p <= 0) return;
    ctx.save();
    ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.1;
    const diag = Math.hypot(w, h);
    ctx.translate(x + w / 2, y + h / 2);
    ctx.rotate(angle);
    const total = Math.ceil((diag * 2) / spacing);
    const count = Math.floor(total * p);
    for (let i = 0; i < count; i++) {
      const lx = -diag + i * spacing;
      ctx.beginPath(); ctx.moveTo(lx, -diag); ctx.lineTo(lx, diag); ctx.stroke();
    }
    ctx.restore();
  }

  function writeText(text, x, y, prog = 1, opts = {}) {
    const p = clamp(prog);
    if (p <= 0.001) return;
    const { font, color = COL.ink, align = 'left', baseline = 'alphabetic', size = 48 } = opts;
    ctx.save();
    if (font) ctx.font = font;
    ctx.fillStyle = color;
    ctx.textAlign = align;
    ctx.textBaseline = baseline;
    const tw = ctx.measureText(text).width;
    let x0 = x;
    if (align === 'center') x0 = x - tw / 2;
    else if (align === 'right') x0 = x - tw;

    const padY = size * 1.35;
    const yTop = baseline === 'middle' ? y - padY * 0.6 : (baseline === 'top' ? y - 10 : y - padY);
    const clipH = padY * 1.55;
    if (p > 0.3) _mesaReg('texto', text, x0 - 14, yTop, tw + 28, clipH);
    const revealW = (tw + 32) * easeOut(p);
    const slant = Math.min(24, size * 0.28);

    ctx.beginPath();
    ctx.moveTo(x0 - 14, yTop);
    ctx.lineTo(x0 - 14 + revealW + slant, yTop);
    ctx.lineTo(x0 - 14 + revealW, yTop + clipH);
    ctx.lineTo(x0 - 14, yTop + clipH);
    ctx.closePath();
    ctx.clip();
    ctx.fillText(text, x, y);
    ctx.restore();
  }

  function drawMaskingTape(x, y, w, h, rot) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.fillStyle = COL.tape;
    ctx.shadowColor = 'rgba(24,25,30,0.12)';
    ctx.shadowBlur = 4;
    ctx.shadowOffsetY = 2;
    ctx.beginPath();
    ctx.moveTo(-w / 2, -h / 2);
    ctx.lineTo(w / 2, -h / 2 + 1.5);
    ctx.lineTo(w / 2 - 3, 0);
    ctx.lineTo(w / 2 + 1, h / 2);
    ctx.lineTo(-w / 2 + 2, h / 2 - 1);
    ctx.lineTo(-w / 2 - 2, 0);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(170,152,118,0.35)';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.restore();
  }

  // Real subject cutout layering (BEN2 recorte.py / SAM 2 objeto.py): draws ink/text BEHIND subject and foreground cutout on top (ref: 81Wyc063P3w 10:12)
  function drawSubjectCutout(cutoutMedia, x, y, w, h, drawBehindFn, opts = {}) {
    const { alpha = 1, rot = 0, scale = 1, outlineInk = true } = opts;
    if (alpha <= 0.01) return;
    if (typeof drawBehindFn === 'function') {
      ctx.save();
      drawBehindFn();
      ctx.restore();
    }
    if (!cutoutMedia) return;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(x + w / 2, y + h / 2);
    ctx.rotate(rot);
    ctx.scale(scale, scale);
    if (outlineInk) {
      ctx.shadowColor = 'rgba(24, 25, 30, 0.24)';
      ctx.shadowBlur = 18;
      ctx.shadowOffsetX = 4;
      ctx.shadowOffsetY = 8;
    }
    ctx.drawImage(cutoutMedia, -w / 2, -h / 2, w, h);
    ctx.restore();
  }

  // 2.5D multi-slice depth parallax from Depth Anything V2 map (profundidade.py; ref: 5w1MaQHh-xc 6:43)
  function drawDepthParallax(colorImg, x, y, w, h, camX = 0, camY = 0, opts = {}) {
    if (!colorImg) return;
    const slices = opts.slices || 4;
    ctx.save();
    ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
    for (let s = 0; s < slices; s++) {
      const depthFactor = (s + 1) / slices;
      const z = 1.04 + depthFactor * 0.035;
      const dw = w * z, dh = h * z;
      const px = camX * depthFactor, py = camY * depthFactor;
      ctx.globalAlpha = s === 0 ? 1 : (0.28 / slices);
      ctx.drawImage(colorImg, x - (dw - w) / 2 + px, y - (dh - h) / 2 + py, dw, dh);
    }
    ctx.restore();
  }

  function drawVideoFrame(videos, key, x, y, w, opts = {}) {
    const ov = (window.__MESA_OVERRIDES && window.__MESA_OVERRIDES.clips && window.__MESA_OVERRIDES.clips[key]) || {};
    const effX = x + (Number(ov.dx) || 0);
    const effY = y + (Number(ov.dy) || 0);
    const effW = w * (Number(ov.scale) || 1);

    const v = videos[key];
    const h = Math.round(effW * 9 / 16);
    const {
      rot = 0, alpha = 1, polaroid = false, tape = false, caption = '',
      border = 12, scale = 1, panX = 0, panY = 0, videoZoom = 1.03,
      frameStyle = polaroid ? 'polaroid-tape' : 'sketch-double',
      drawProg = 1, capProg = 1
    } = opts;
    if (alpha <= 0.01) return { x: effX, y: effY, w: effW, h };

    const effRot = rot + ((Number(ov.rotDeg) || 0) * Math.PI / 180);
    const effFrame = ov.frameStyle || frameStyle;
    const effCaption = (ov.caption !== undefined && ov.caption !== null) ? ov.caption : caption;
    const effPanX = panX + (Number(ov.panX) || 0);
    const effPanY = panY + (Number(ov.panY) || 0);
    const effZoom = videoZoom * (Number(ov.videoZoom) || 1);

    _mesaReg('clipe', key, effX, effY, effW, h);
    window.__MESA_DRAWN_CLIPS[key] = {
      key,
      x: Math.round(effX),
      y: Math.round(effY),
      w: Math.round(effW),
      h: Math.round(h),
      frameStyle: effFrame,
      caption: effCaption,
    };

    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(effX + effW / 2, effY + h / 2);
    ctx.rotate(effRot);
    ctx.scale(scale, scale);

    const padTop = border, padSide = border;
    const padBot = effCaption ? 48 : border;
    const fw = effW + padSide * 2, fh = h + padTop + padBot;
    const vx = -effW / 2, vy = -fh / 2 + padTop;

    ctx.save();
    ctx.shadowColor = 'rgba(24, 25, 30, 0.22)';
    ctx.shadowBlur = 22;
    ctx.shadowOffsetX = 5;
    ctx.shadowOffsetY = 10;
    ctx.fillStyle = COL.paperCard;
    ctx.fillRect(-fw / 2, -fh / 2, fw, fh);
    ctx.restore();

    ctx.save();
    ctx.beginPath(); ctx.rect(vx, vy, effW, h); ctx.clip();
    if (v && v.readyState >= 2) {
      const z = effZoom;
      const dw = effW * z, dh = h * z;
      ctx.drawImage(v, vx - (dw - effW) / 2 + effPanX, vy - (dh - h) / 2 + effPanY, dw, dh);
    } else {
      ctx.fillStyle = '#D9D0C0';
      ctx.fillRect(vx, vy, effW, h);
    }
    ctx.fillStyle = 'rgba(242, 232, 210, 0.035)';
    ctx.fillRect(vx, vy, effW, h);
    ctx.restore();

    const dp = clamp(drawProg);
    if (effFrame === 'sketch-double') {
      inkPoly([[-fw / 2, -fh / 2], [fw / 2, -fh / 2], [fw / 2, fh / 2], [-fw / 2, fh / 2]], dp, 2.4, COL.ink, 301, true);
      inkPoly([[vx, vy], [vx + effW, vy], [vx + effW, vy + h], [vx, vy + h]], dp, 1.5, COL.inkSoft, 302, true);
      const ovTick = 8 * dp;
      ctx.strokeStyle = COL.terra;
      ctx.lineWidth = 1.8;
      for (const [cx, cy, dx, dy] of [
        [-fw / 2, -fh / 2, -1, -1], [fw / 2, -fh / 2, 1, -1],
        [-fw / 2, fh / 2, -1, 1],   [fw / 2, fh / 2, 1, 1]
      ]) {
        ctx.beginPath();
        ctx.moveTo(cx, cy); ctx.lineTo(cx + dx * ovTick, cy);
        ctx.moveTo(cx, cy); ctx.lineTo(cx, cy + dy * ovTick);
        ctx.stroke();
      }
    } else if (effFrame === 'corner-mounts') {
      inkPoly([[vx, vy], [vx + effW, vy], [vx + effW, vy + h], [vx, vy + h]], dp, 1.8, COL.ink, 305, true);
      ctx.strokeStyle = 'rgba(24,25,30,0.22)';
      ctx.lineWidth = 1.2;
      ctx.strokeRect(-fw / 2, -fh / 2, fw, fh);
      const bk = 34 * dp;
      ctx.fillStyle = COL.ink;
      for (const [cx, cy, dx, dy] of [
        [-fw / 2 - 2, -fh / 2 - 2, 1, 1], [fw / 2 + 2, -fh / 2 - 2, -1, 1],
        [-fw / 2 - 2, fh / 2 + 2, 1, -1], [fw / 2 + 2, fh / 2 + 2, -1, -1]
      ]) {
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + dx * bk, cy);
        ctx.lineTo(cx, cy + dy * bk);
        ctx.closePath();
        ctx.fill();
      }
    } else {
      inkPoly([[-fw / 2, -fh / 2], [fw / 2, -fh / 2], [fw / 2, fh / 2], [-fw / 2, fh / 2]], dp, 2.0, COL.inkSoft, 308, true);
      inkPoly([[vx, vy], [vx + effW, vy], [vx + effW, vy + h], [vx, vy + h]], dp, 1.5, COL.ink, 309, true);
      if (tape || effFrame === 'polaroid-tape') {
        drawMaskingTape(-fw / 2 + 44, -fh / 2 + 6, 66, 19, -0.50);
        drawMaskingTape(fw / 2 - 44, -fh / 2 + 6, 66, 19, 0.48);
      }
    }

    if (effCaption) {
      writeText(effCaption, 0, fh / 2 - padBot / 2 + 2, capProg, {
        font: `italic 600 19px ${FONT_SERIF}`,
        color: COL.inkSoft,
        align: 'center',
        baseline: 'middle',
        size: 20,
      });
    }
    ctx.restore();
    return { x: effX, y: effY, w: effW, h };
  }

  function drawTag(text, x, y, bg = COL.ink, fg = COL.paper, prog = 1) {
    const p = clamp(prog);
    if (p <= 0.01) return 0;
    ctx.save();
    ctx.font = `700 17px ${FONT_MONO}`;
    const tw = ctx.measureText(text).width;
    const pw = tw + 24, ph = 34;
    const curW = pw * easeOut(p);
    ctx.fillStyle = bg;
    ctx.beginPath(); ctx.roundRect(x, y, Math.max(8, curW), ph, 4); ctx.fill();
    writeText(text, x + 12, y + ph / 2 + 1, invLerp(0.15, 1.0, p), {
      font: `700 17px ${FONT_MONO}`,
      color: fg,
      align: 'left',
      baseline: 'middle',
      size: 18,
    });
    ctx.restore();
    return pw;
  }

  function drawEditorialBorder() {
    ctx.save();
    ctx.strokeStyle = 'rgba(24, 25, 30, 0.28)';
    ctx.lineWidth = 1.6;
    ctx.strokeRect(36, 36, W - 72, H - 72);
    ctx.strokeStyle = 'rgba(24, 25, 30, 0.13)';
    ctx.lineWidth = 1;
    ctx.strokeRect(44, 44, W - 88, H - 88);
    ctx.strokeStyle = 'rgba(24, 25, 30, 0.35)';
    ctx.lineWidth = 1.2;
    for (const [cx, cy] of [[36, 36], [W - 36, 36], [36, H - 36], [W - 36, H - 36]]) {
      ctx.beginPath();
      ctx.moveTo(cx - 10, cy); ctx.lineTo(cx + 10, cy);
      ctx.moveTo(cx, cy - 10); ctx.lineTo(cx, cy + 10);
      ctx.stroke();
    }
    ctx.restore();
  }

  return {
    COL, FONT_SANS, FONT_SERIF, FONT_MONO,
    clamp, lerp, easeOut, easeInOut, easeOutBack, invLerp, hash,
    drawLivingPaperBackground, applySceneCamera, aliveDrift, morphRect,
    brushWash, inkPoly, inkSmooth, inkEllipse, inkHatchBox, writeText,
    drawMaskingTape, drawSubjectCutout, drawDepthParallax,
    drawVideoFrame, drawTag, drawEditorialBorder,
  };
};
