// Motor do filme no estilo Área de Trabalho: uma tela de computador genérica onde a análise acontece.
// Janelas abrem e fecham no ritmo da fala, um cursor aponta e clica, a câmera passeia pela mesa.
// Tudo é desenhado num canvas 2D e enviado à GPU (three.js) como textura; render em Vulkan + nvenc.
import * as THREE from 'three';
import { build, clamp, lerp, ease, easeOut, back, prog, C, NFR } from './cenas.js';

const { CY, MG, BL, TX, GR, RD, YE, OR } = C;
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
const shadowed = (g, fn, blur = 40, dy = 16, a = .32) => { g.save(); g.shadowColor = `rgba(10,10,40,${a})`; g.shadowBlur = blur; g.shadowOffsetY = dy; fn(); g.restore(); };
const font = (g, px, fam = 'Inter', w = 800) => { g.font = `${w} ${px}px ${fam}`; };
const ctext = (g, s, x, y) => { g.textAlign = 'center'; g.fillText(s, x, y); g.textAlign = 'left'; };
function wrap(g, s, maxw) { const out = []; let line = ''; for (const wd of s.split(' ')) { const tt = line ? line + ' ' + wd : wd; if (g.measureText(tt).width > maxw && line) { out.push(line); line = wd; } else line = tt; } if (line) out.push(line); return out; }
const typed = (s, t, t0, cps = 26) => { if (t < t0) return ''; const n = Math.min(s.length, Math.ceil((t - t0) * Math.max(cps, s.length / .9))); return s.slice(0, n); };

// ---------- glifos ----------
function dogG(g, x, y, r, col) {
  g.fillStyle = col;
  [-1, 1].forEach((sd) => { g.beginPath(); g.ellipse(x + sd * r * .78, y + r * .08, r * .3, r * .62, -sd * .38, 0, 7); g.fill(); });
  g.beginPath(); g.arc(x, y, r * .74, 0, 7); g.fill();
  g.fillStyle = 'rgba(255,255,255,.9)'; g.beginPath(); g.ellipse(x, y + r * .34, r * .36, r * .28, 0, 0, 7); g.fill();
  g.fillStyle = TX; [-1, 1].forEach((sd) => { g.beginPath(); g.arc(x + sd * r * .28, y - r * .1, r * .085, 0, 7); g.fill(); });
  g.beginPath(); g.ellipse(x, y + r * .22, r * .12, r * .08, 0, 0, 7); g.fill();
}
function wolfG(g, x, y, r, col) {
  g.fillStyle = col;
  [-1, 1].forEach((sd) => { g.beginPath(); g.moveTo(x + sd * r * .72, y - r * .1); g.lineTo(x + sd * r * .62, y - r * 1.12); g.lineTo(x + sd * r * .12, y - r * .62); g.closePath(); g.fill(); });
  g.beginPath(); g.ellipse(x, y, r * .7, r * .74, 0, 0, 7); g.fill();
  g.beginPath(); g.moveTo(x - r * .4, y + r * .1); g.lineTo(x, y + r * .92); g.lineTo(x + r * .4, y + r * .1); g.closePath(); g.fill();
  g.fillStyle = 'rgba(255,255,255,.85)'; g.beginPath(); g.moveTo(x - r * .26, y + r * .22); g.lineTo(x, y + r * .82); g.lineTo(x + r * .26, y + r * .22); g.closePath(); g.fill();
  g.fillStyle = TX; [-1, 1].forEach((sd) => { g.beginPath(); g.ellipse(x + sd * r * .28, y - r * .12, r * .1, r * .05, sd * .4, 0, 7); g.fill(); });
  g.beginPath(); g.ellipse(x, y + r * .74, r * .1, r * .07, 0, 0, 7); g.fill();
}
function humanG(g, x, y, r, col) {
  g.fillStyle = col; g.beginPath(); g.arc(x, y - r * .32, r * .4, 0, 7); g.fill();
  g.beginPath(); g.ellipse(x, y + r * .78, r * .78, r * .62, 0, Math.PI, 0); g.fill();
}
function heartG(g, x, y, r, col) {
  g.fillStyle = col; g.beginPath(); g.moveTo(x, y + r * .7);
  g.bezierCurveTo(x - r * 1.1, y - r * .1, x - r * .55, y - r * .95, x, y - r * .35);
  g.bezierCurveTo(x + r * .55, y - r * .95, x + r * 1.1, y - r * .1, x, y + r * .7); g.fill();
}
function boxG(g, x, y, r, col) { g.fillStyle = col; rr(g, x - r * .7, y - r * .35, r * 1.4, r * .95, r * .12); g.fill(); g.fillRect(x - r * .8, y - r * .62, r * 1.6, r * .24); g.fillStyle = 'rgba(255,255,255,.8)'; rr(g, x - r * .16, y - r * .1, r * .32, r * .36, r * .06); g.fill(); }
function faceG(g, x, y, r, col) { dogG(g, x, y, r, col); g.strokeStyle = TX; g.lineWidth = r * .09; g.lineCap = 'round'; [-1, 1].forEach((sd) => { g.beginPath(); g.moveTo(x + sd * r * .1, y - r * .36); g.lineTo(x + sd * r * .42, y - r * .28); g.stroke(); }); }
function brainG(g, x, y, r, col) { g.fillStyle = col; g.beginPath(); g.ellipse(x - r * .1, y - r * .05, r * .8, r * .55, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(x + r * .45, y + r * .35, r * .32, r * .22, 0, 0, 7); g.fill(); g.strokeStyle = 'rgba(255,255,255,.7)'; g.lineWidth = r * .08; g.beginPath(); g.moveTo(x - r * .6, y); g.quadraticCurveTo(x - r * .2, y - r * .35, x + r * .3, y - r * .05); g.stroke(); }
function pairG(g, x, y, r, col) { humanG(g, x - r * .42, y, r * .7, TX); dogG(g, x + r * .45, y + r * .2, r * .55, col); }
function sprayG(g, x, y, r, col) { g.fillStyle = col; rr(g, x - r * .35, y - r * .3, r * .7, r * 1.05, r * .12); g.fill(); g.fillStyle = TX; g.fillRect(x - r * .15, y - r * .6, r * .3, r * .3); g.fillStyle = col; [[.35, -.75], [.6, -.6], [.5, -.95]].forEach(([a, b]) => { g.beginPath(); g.arc(x + r * a, y + r * b, r * .08, 0, 7); g.fill(); }); }
const GLYPH = { dog: dogG, wolf: wolfG, human: humanG, heart: heartG, box: boxG, face: faceG, brain: brainG, pair: pairG, spray: sprayG, baby: (g, x, y, r, c) => humanG(g, x, y + r * .15, r * .7, c) };
const icon = (g, name, x, y, r, col) => (GLYPH[name] || dogG)(g, x, y, r, col);

// ---------- janela genérica ----------
function win(g, x, y, w, h, title, body, o = {}) {
  const th = o.th || 40;
  shadowed(g, () => { rr(g, x, y, w, h, 14); g.fillStyle = o.bg || '#ffffff'; g.fill(); });
  g.save(); rr(g, x, y, w, h, 14); g.clip();
  g.fillStyle = o.bar || '#eef0f5'; g.fillRect(x, y, w, th);
  [['#ff5f57', 0], ['#febc2e', 1], ['#28c840', 2]].forEach(([c, i]) => { g.fillStyle = c; g.beginPath(); g.arc(x + 22 + i * 22, y + th / 2, 7, 0, 7); g.fill(); });
  font(g, 17); g.fillStyle = o.tc || 'rgba(29,34,48,.7)'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(title, x + w / 2, y + th / 2 + 1); g.textAlign = 'left'; g.textBaseline = 'alphabetic';
  body && body(x, y + th, w, h - th); g.restore();
  g.lineWidth = 1.5; g.strokeStyle = 'rgba(0,0,0,.12)'; rr(g, x, y, w, h, 14); g.stroke();
}
function cursorShape(g, x, y, press, k = 1) {
  g.save(); g.translate(x, y); const sc = (press ? .88 : 1) * 1.25 * k; g.scale(sc, sc);
  g.beginPath(); g.moveTo(0, 0); g.lineTo(0, 30); g.lineTo(7, 23); g.lineTo(12, 34); g.lineTo(17, 32); g.lineTo(12, 21); g.lineTo(22, 21); g.closePath();
  g.shadowColor = 'rgba(0,0,0,.35)'; g.shadowBlur = 8; g.shadowOffsetY = 3; g.fillStyle = '#111'; g.fill(); g.shadowBlur = 0; g.shadowOffsetY = 0; g.lineWidth = 2.2; g.strokeStyle = '#fff'; g.stroke(); g.restore();
}
function chip(g, x, y, text, col, px = 30) {
  font(g, px); const tw = g.measureText(text).width, w = tw + px * 1.3, h = px * 1.75;
  shadowed(g, () => { rr(g, x - w / 2, y - h / 2, w, h, h / 2); g.fillStyle = col; g.fill(); }, 24, 8, .3);
  g.fillStyle = '#fff'; g.textBaseline = 'middle'; ctext(g, text, x, y + 1); g.textBaseline = 'alphabetic';
}
function arrow(g, x1, y1, x2, y2, col, lw = 5, head = 16) {
  g.strokeStyle = col; g.fillStyle = col; g.lineWidth = lw; g.lineCap = 'round';
  g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke();
  const a = Math.atan2(y2 - y1, x2 - x1); g.beginPath(); g.moveTo(x2 + Math.cos(a) * 4, y2 + Math.sin(a) * 4); g.lineTo(x2 - Math.cos(a - .45) * head, y2 - Math.sin(a - .45) * head); g.lineTo(x2 - Math.cos(a + .45) * head, y2 - Math.sin(a + .45) * head); g.closePath(); g.fill();
}

export async function start() {
  const q = new URLSearchParams(location.search);
  const PW = +(q.get('w') || 1920), PH = +(q.get('h') || 1080), s = PW / 1920;
  const words = (await (await fetch('./words.json')).json()).words;
  const D = build(words);
  if (D.miss.length) console.warn('palavras não achadas: ' + JSON.stringify(D.miss));
  const canvas = document.getElementById('c'); canvas.width = PW; canvas.height = PH;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, preserveDrawingBuffer: true });
  renderer.setSize(PW, PH, false); renderer.outputColorSpace = THREE.SRGBColorSpace;
  const cv = document.createElement('canvas'); cv.width = PW; cv.height = PH; const g = cv.getContext('2d');
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.minFilter = THREE.LinearFilter; tex.generateMipmaps = false;
  const scene = new THREE.Scene(); scene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.MeshBasicMaterial({ map: tex })));
  const hud = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

  // ---------- quadros dos clipes (carrega só o que a cena pede) ----------
  const cache = new Map(); let tick = 0;
  const key = (clip, i) => clip + '/' + i;
  const frameAt = (it, t) => { const a = it.a || 0, b = it.b ?? NFR[it.clip] - 1, L = Math.max(1, b - a), P = 2 * L; const f = (t - it.t0) * 15 * (it.sp || 1) + (it.off || 0); const m = ((f % P) + P) % P; return a + (m <= L ? m : P - m); };
  const img = (clip, i) => { const e = cache.get(key(clip, i)); if (e) { e.last = tick; return e.im; } return null; };
  async function ensure(t) {
    tick++; const need = [];
    for (const it of D.items) if (it.kind === 'video' && t >= it.t0 - .05 && t <= it.t1) { const i = Math.round(frameAt(it, Math.max(t, it.t0))); if (!cache.has(key(it.clip, i))) need.push([it.clip, i]); }
    await Promise.all(need.map(async ([clip, i]) => { const im = new Image(); im.src = `./clips/${clip}/f_${String(i + 1).padStart(4, '0')}.jpg`; try { await im.decode(); } catch (e) { console.error('quadro', clip, i); } cache.set(key(clip, i), { im, last: tick }); }));
    if (cache.size > 500) { const arr = [...cache.entries()].sort((a, b) => a[1].last - b[1].last); for (let i = 0; i < arr.length - 380; i++) cache.delete(arr[i][0]); }
  }

  // ---------- câmera ----------
  const K = D.cams.sort((a, b) => a.t - b.t); const HOME = { cx: 960, cy: 540, z: 1 };
  const evalKey = (i, t) => { const k = K[i], p = ease(prog(t, k.t, k.d)), push = 1 + (k.push ?? .035) * easeOut(prog(t, k.t + k.d, 8)); return { z: lerp(k.from.z, k.z, p) * push, cx: lerp(k.from.cx, k.cx, p), cy: lerp(k.from.cy, k.cy, p) }; };
  K.forEach((k, i) => { k.from = i === 0 ? HOME : evalKey(i - 1, k.t); });
  function camAt(t) {
    let i = -1; for (let j = 0; j < K.length; j++) { if (K[j].t <= t) i = j; else break; }
    const c = i < 0 ? { ...HOME } : evalKey(i, t);
    c.z *= 1 + .012 * Math.sin(.37 * t); c.cx += 14 * Math.sin(.23 * t); c.cy += 9 * Math.sin(.31 * t);
    const hw = 960 / c.z, hh = 540 / c.z; c.cx = clamp(c.cx, -380 + hw, 2300 - hw); c.cy = clamp(c.cy, -280 + hh, 1360 - hh);
    return c;
  }
  const toScreen = (c, x, y) => [(x - c.cx) * c.z + 960, (y - c.cy) * c.z + 540];

  // ---------- geometria derivada ----------
  const vidH = (w) => 40 + w * 9 / 16 + 48;
  for (const it of D.items) {
    if (it.kind === 'video') it.h = vidH(it.w);
    if (it.kind === 'dialog') { it.w = it.w || 780; it.h = it.h || 270; it.x = it.x ?? (1920 - it.w) / 2; it.y = it.y ?? 600; }
  }
  const lupaPoint = (L, t) => { const sv = L.src, fr = frameAt(sv, t); const uv = typeof L.uv === 'function' ? L.uv(fr) : L.uv; return [sv.x + uv[0] * sv.w, sv.y + 40 + uv[1] * sv.w * 9 / 16]; };
  const btnPos = (it, k = 0) => [it.x + it.w - 88 - k * 150, it.y + it.h - 46];

  // cursor: alvos manuais + automáticos (lupa abre com clique; caixa de diálogo clica no botão)
  const CUR = D.cur.map((c) => ({ ...c }));
  for (const it of D.items) {
    if (it.kind === 'lupa' && it.click !== false) CUR.push({ t: it.t0 - .05, lupa: it, click: true });
    if (it.kind === 'dialog' && it.click) { const [x, y] = btnPos(it, it.clickBtn || 0); CUR.push({ t: it.click, x, y, click: true, sp: 's' }); }
    if (it.kind === 'comment' && it.click) CUR.push({ t: it.click, x: it.x + it.w - 110, y: it.y + it.h - 54, click: true });
  }
  CUR.sort((a, b) => a.t - b.t);
  const curScreen = (c, k, t) => { if (k.sp === 's') return [k.x, k.y]; if (k.lupa) return toScreen(c, ...lupaPoint(k.lupa, Math.max(t, k.lupa.t0))); return toScreen(c, k.x, k.y); };
  const pressed = (t) => CUR.some((k) => k.click && t >= k.t && t < k.t + .1);

  // ---------- papel de parede vivo ----------
  const wall = document.createElement('canvas'); wall.width = 800; wall.height = 450; const wg = wall.getContext('2d');
  function paintWall(t) {
    const gr = wg.createLinearGradient(0, 0, 800, 450); gr.addColorStop(0, '#6a8dff'); gr.addColorStop(.5, '#b58cff'); gr.addColorStop(1, '#ffb38a'); wg.fillStyle = gr; wg.fillRect(0, 0, 800, 450);
    [[150, 100, 210, '#5ee7ff', .11], [650, 350, 260, '#ff7ab8', .08], [550, 75, 180, '#fff1a8', .13], [125, 400, 200, '#8a7dff', .09]].forEach(([x, y, r, c, f], i) => {
      x += 40 * Math.sin(t * f + i); y += 26 * Math.cos(t * f * 1.3 + i * 2);
      const rg = wg.createRadialGradient(x, y, 0, x, y, r); rg.addColorStop(0, c + 'cc'); rg.addColorStop(1, c + '00'); wg.fillStyle = rg; wg.fillRect(0, 0, 800, 450);
    });
  }
  const dockTimes = {}; for (const it of D.items) if (!it.ui) (dockTimes[it.kind] = dockTimes[it.kind] || []).push(it.t0);
  const DOCK = [['video', '#ff6b5b', '▶'], ['notes', '#ffc62a', '✎'], ['article', '#2f6bff', '¶'], ['graph', '#12b8d8', '◎'], ['brain', '#e0337e', '✦'], ['timer', '#28c840', '◷']];

  function drawDesk(t) {
    paintWall(t); g.drawImage(wall, -400, -300, 2720, 1680);
    g.fillStyle = 'rgba(255,255,255,.55)'; g.fillRect(-400, 0, 2720, 38);
    font(g, 16); g.fillStyle = TX; g.fillText('●  Arquivo   Editar   Ver   Janela', 24, 25); g.textAlign = 'right'; g.fillText('qua 9:41', 1896, 25); g.textAlign = 'left';
    [['clipes', 1470], ['estudos', 1580], ['notas', 1690], ['cheiros', 1800]].forEach(([n, x]) => {
      g.fillStyle = 'rgba(255,255,255,.88)'; rr(g, x, 78, 74, 58, 10); g.fill(); g.fillStyle = 'rgba(255,255,255,.6)'; rr(g, x, 70, 34, 16, 5); g.fill();
      font(g, 15); g.fillStyle = '#fff'; ctext(g, n, x + 37, 158);
    });
    // dock
    const dw = DOCK.length * 86 + 30, dx = 960 - dw / 2, dy = 992;
    g.fillStyle = 'rgba(255,255,255,.35)'; rr(g, dx, dy, dw, 80, 22); g.fill(); g.strokeStyle = 'rgba(255,255,255,.6)'; g.lineWidth = 1.5; g.stroke();
    DOCK.forEach(([k, col, sym], i) => {
      let b = 0; for (const t0 of dockTimes[k] || []) { const p = prog(t, t0 - .3, .5); if (p > 0 && p < 1) b = Math.max(b, Math.sin(p * Math.PI)); }
      const x = dx + 22 + i * 86, y = dy + 10 - b * 22;
      g.fillStyle = col; rr(g, x, y, 62, 60, 15); g.fill(); g.fillStyle = '#fff'; font(g, 30); ctext(g, sym, x + 31, y + 41);
    });
  }

  // ---------- conteúdo das janelas ----------
  const BODY = {
    video(it, t, x, y, w, h) {
      const fr = frameAt(it, t), im = img(it.clip, Math.round(fr)), bh = w * 9 / 16;
      g.fillStyle = '#000'; g.fillRect(x, y, w, h); if (im) g.drawImage(im, x, y, w, bh);
      const by = y + bh, cb = 48; g.fillStyle = '#16181f'; g.fillRect(x, by, w, cb);
      g.fillStyle = '#fff'; g.beginPath(); g.moveTo(x + 24, by + 14); g.lineTo(x + 24, by + 34); g.lineTo(x + 40, by + 24); g.closePath(); g.fill();
      const px = x + 62, pw = w - 200, pr = clamp((t - it.t0) / Math.max(1, it.t1 - it.t0));
      g.fillStyle = 'rgba(255,255,255,.25)'; rr(g, px, by + 21, pw, 6, 3); g.fill(); g.fillStyle = BL; rr(g, px, by + 21, pw * (.05 + .9 * pr), 6, 3); g.fill();
      const el = Math.max(0, t - it.t0); font(g, 15); g.fillStyle = 'rgba(255,255,255,.8)'; g.fillText(`0:${String(Math.floor(el)).padStart(2, '0')}`, px + pw + 16, by + 30);
    },
    lupa(it, t, x, y, w, h) {
      const sv = it.src, [px, py] = lupaPoint(it, t), im = img(sv.clip, Math.round(frameAt(sv, t))), Z = it.zoom || 3;
      g.fillStyle = '#000'; g.fillRect(x, y, w, h);
      if (im) { g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); g.translate(x + w / 2, y + h / 2); g.scale(Z, Z); g.translate(-px, -py); g.drawImage(im, sv.x, sv.y + 40, sv.w, sv.w * 9 / 16); g.restore(); }
      if (it.up) { const a = ease(prog(t, it.up - .05, .35)); if (a > 0) arrow(g, x + w - 40, y + h - 24, x + w - 40, y + h - 24 - 100 * a, GR, 8, 22); }
      if (it.label) { const a = prog(t, it.labelT || it.t0 + .4, .3); if (a > 0) { g.globalAlpha = a; chip(g, x + w / 2, y + h - 34, it.label, it.labelC || MG, 24); g.globalAlpha = 1; } }
    },
    notes(it, t, x, y, w, h) {
      g.fillStyle = '#fffdf3'; g.fillRect(x, y, w, h); const fs = it.fs || 44; font(g, fs, it.fam || 'Inter'); let ty = y + fs * 1.45; let lastI = -1;
      it.lines.forEach(([str, t0, col], i) => { if (t < t0) return; lastI = i; const sh = typed(str, t, t0); g.fillStyle = col || TX; g.fillText(sh, x + 30, ty); ty += fs * 1.38; });
      if (lastI >= 0 && t * 2 % 1 < .55) { const [str, t0] = it.lines[lastI], sh = typed(str, t, t0); const ly = y + fs * 1.45 + lastI * fs * 1.38; g.fillStyle = TX; g.fillRect(x + 34 + g.measureText(sh).width, ly - fs * .85, 4, fs); }
      (it.marks || []).forEach(([li, word, t0, col]) => { const p = ease(prog(t, t0, .3)); if (p <= 0) return; const [str] = it.lines[li]; const i0 = str.indexOf(word); const ox = g.measureText(str.slice(0, i0)).width, ww = g.measureText(word).width, ly = y + fs * 1.45 + li * fs * 1.38; g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = col || YE; g.fillRect(x + 26 + ox, ly - fs * .9, (ww + 8) * p, fs * 1.15); g.restore(); });
    },
    article(it, t, x, y, w, h) {
      g.fillStyle = '#fff'; g.fillRect(x, y, w, h); const col = it.color || BL, P = 44;
      g.fillStyle = col; g.fillRect(x, y, w, 10);
      font(g, 22); g.fillStyle = col; g.fillText(it.journal.toUpperCase(), x + P, y + 56); g.textAlign = 'right'; g.fillStyle = 'rgba(29,34,48,.55)'; g.fillText(it.year, x + w - P, y + 56); g.textAlign = 'left';
      const mini = h < 360; font(g, mini ? 30 : 42, 'Fraunces', 700); g.fillStyle = TX; let ty = y + (mini ? 104 : 120);
      for (const ln of wrap(g, it.title, w - 2 * P)) { g.fillText(ln, x + P, ty); ty += mini ? 38 : 52; }
      if (mini) return;
      font(g, 20); g.fillStyle = 'rgba(29,34,48,.6)'; for (const ln of wrap(g, it.authors, w - 2 * P)) { ty += 4; g.fillText(ln, x + P, ty); ty += 26; }
      ty += 22; g.fillStyle = 'rgba(29,34,48,.1)'; g.fillRect(x + P, ty - 14, w - 2 * P, 2);
      font(g, 30); (it.hl || []).forEach(([str, t0]) => {
        const p = ease(prog(t, t0, .45)), tw = g.measureText(str).width;
        ty += 22; for (let i = 0; i < 2; i++) { g.fillStyle = 'rgba(29,34,48,.09)'; rr(g, x + P, ty, (w - 2 * P) * (i ? .62 : .9), 14, 7); g.fill(); ty += 30; }
        ty += 18; if (p > 0) { g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = YE; g.fillRect(x + P - 6, ty - 10, (tw + 12) * p, 46); g.restore(); }
        g.fillStyle = TX; g.fillText(str, x + P, ty + 24); ty += 52;
      });
      for (let i = 0; i < 3 && ty < y + h - 90; i++) { g.fillStyle = 'rgba(29,34,48,.09)'; rr(g, x + P, ty + 10, (w - 2 * P) * [.85, .94, .5][i], 14, 7); g.fill(); ty += 32; }
      let cx = x + P; (it.tags || []).forEach(([str, t0, c]) => { const p = prog(t, t0, .3); if (p <= 0) return; font(g, 24); const tw = g.measureText(str).width + 32; g.globalAlpha = p; g.fillStyle = c || col; rr(g, cx, y + h - 70, tw, 44, 22); g.fill(); g.fillStyle = '#fff'; g.fillText(str, cx + 16, y + h - 39); g.globalAlpha = 1; cx += tw + 14; });
    },
    count(it, t, x, y, w, h) {
      g.fillStyle = '#f7f8fc'; g.fillRect(x, y, w, h); let ty = y + 26;
      it.groups.forEach((gr) => {
        if (t < gr.t) return; const r = gr.r || 26, step = r * 2.5, cols = Math.max(1, Math.floor((w - 60) / step)), rows = Math.ceil(gr.n / cols);
        font(g, 30); g.fillStyle = gr.color; const p0 = prog(t, gr.t, .3); g.globalAlpha = p0; g.fillText(gr.label, x + 30, ty + 30); g.globalAlpha = 1;
        const iy = ty + 52 + r; const dt = Math.min(.07, 1.1 / gr.n);
        for (let i = 0; i < gr.n; i++) { const p = prog(t, gr.t + .15 + i * dt, .3); if (p <= 0) continue; const b = back(p), cx = x + 30 + r + (i % cols) * step, cy = iy + Math.floor(i / cols) * step * .95; g.save(); g.translate(cx, cy); g.scale(b, b); icon(g, gr.icon, 0, 0, r, gr.color); g.restore(); }
        ty = iy + rows * step * .95 + 10;
      });
    },
    bars(it, t, x, y, w, h) {
      g.fillStyle = '#f7f8fc'; g.fillRect(x, y, w, h); const n = it.rows.length, rh = Math.min(170, (h - 40) / n), y0 = y + 20 + (h - 40 - rh * n) / 2;
      it.rows.forEach((r, i) => {
        const ry = y0 + i * rh, p = prog(t, r.t, .3); if (p <= 0) return; g.globalAlpha = p;
        icon(g, r.icon, x + 70, ry + rh / 2, 34, r.color); font(g, 30); g.fillStyle = TX; g.fillText(r.label, x + 130, ry + rh / 2 - 22);
        const bx = x + 130, bw = w - 180, by = ry + rh / 2 - 4; g.fillStyle = 'rgba(29,34,48,.1)'; rr(g, bx, by, bw, 34, 17); g.fill();
        const v = r.v * easeOut(prog(t, r.t + .2, 1.1)); if (v > 0) { g.fillStyle = r.color; rr(g, bx, by, Math.max(34, bw * v), 34, 17); g.fill(); }
        if (r.note) { const q = prog(t, r.noteT || r.t + 1, .3); if (q > 0) { g.globalAlpha = p * q; font(g, 24); g.fillStyle = r.noteC || r.color; g.textAlign = 'right'; g.fillText(r.note, x + w - 50, ry + rh / 2 - 22); g.textAlign = 'left'; } }
        if (r.up && v > 0) { const k = (t * 1.2) % 1; g.globalAlpha = p * (1 - k); arrow(g, bx + bw * v - 20, by + 60 - 30 * k, bx + bw * v - 20, by + 30 - 30 * k, r.color, 5, 12); }
        g.globalAlpha = 1;
      });
    },
    timer(it, t, x, y, w, h) {
      g.fillStyle = '#f7f8fc'; g.fillRect(x, y, w, h); const cx = x + w / 2, cy = y + h * .44, R = Math.min(w, h) * .3;
      const p = easeOut(prog(t, it.t0 + .3, it.dur || 1.6)), sec = Math.round(p * it.to);
      g.lineWidth = 18; g.strokeStyle = 'rgba(29,34,48,.1)'; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.stroke();
      g.strokeStyle = it.color || GR; g.lineCap = 'round'; g.beginPath(); g.arc(cx, cy, R, -Math.PI / 2, -Math.PI / 2 + p * Math.PI * 2 - .001); g.stroke();
      font(g, R * .55); g.fillStyle = TX; ctext(g, `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`, cx, cy + R * .2);
      if (it.label) { font(g, 28); g.fillStyle = 'rgba(29,34,48,.7)'; ctext(g, it.label, cx, y + h - 34); }
    },
    files(it, t, x, y, w, h) {
      g.fillStyle = '#fff'; g.fillRect(x, y, w, h); const rh = (h - 30) / it.rows.length;
      it.rows.forEach((r, i) => {
        const ry = y + 15 + i * rh, p = prog(t, r.t, .3); if (p <= 0) return; g.globalAlpha = p;
        const hl = it.hl && it.hl[0] === i && t >= it.hl[1], dim = it.dim && it.dim[0] === i && t >= it.dim[1];
        if (hl) { const q = ease(prog(t, it.hl[1], .3)); g.fillStyle = `rgba(47,107,255,${.14 * q})`; rr(g, x + 12, ry + 4, w - 24, rh - 8, 12); g.fill(); }
        const pulse = Math.sin(Math.PI * prog(t, r.t, .6)) * 6;
        g.fillStyle = '#eef1f7'; g.beginPath(); g.moveTo(x + 40, ry + 14 - pulse); g.lineTo(x + 84, ry + 14 - pulse); g.lineTo(x + 100, ry + 30 - pulse); g.lineTo(x + 100, ry + rh - 14); g.lineTo(x + 40, ry + rh - 14); g.closePath(); g.fill(); g.strokeStyle = 'rgba(29,34,48,.2)'; g.lineWidth = 2; g.stroke();
        icon(g, r.icon, x + 70, ry + rh / 2 + 4, 16, r.color);
        font(g, 30); g.fillStyle = dim ? 'rgba(29,34,48,.4)' : TX; g.fillText(r.name, x + 126, ry + rh / 2 + 11);
        if (hl) chip(g, x + w - 120, ry + rh / 2, 'mais forte', BL, 22);
        if (dim) { font(g, 22); g.fillStyle = 'rgba(29,34,48,.45)'; g.textAlign = 'right'; g.fillText('ficou atrás', x + w - 40, ry + rh / 2 + 8); g.textAlign = 'left'; }
        g.globalAlpha = 1;
      });
    },
    brain(it, t, x, y, w, h) {
      g.fillStyle = '#121624'; g.fillRect(x, y, w, h); const cx = x + w * .5, cy = y + h * .5, R = Math.min(w, h * 1.6) * .32;
      g.strokeStyle = 'rgba(94,231,255,.18)'; g.lineWidth = 1; for (let i = 1; i < 8; i++) { g.beginPath(); g.moveTo(x + w * i / 8, y); g.lineTo(x + w * i / 8, y + h); g.stroke(); g.beginPath(); g.moveTo(x, y + h * i / 8); g.lineTo(x + w, y + h * i / 8); g.stroke(); }
      g.fillStyle = '#cfd3e6'; g.beginPath(); g.ellipse(cx - R * .1, cy - R * .08, R * 1.2, R * .78, -.08, 0, 7); g.fill();
      g.fillStyle = '#b9bed6'; g.beginPath(); g.ellipse(cx + R * .9, cy + R * .48, R * .42, R * .3, .2, 0, 7); g.fill(); g.fillRect(cx + R * .32, cy + R * .45, R * .2, R * .62);
      g.strokeStyle = 'rgba(18,22,36,.25)'; g.lineWidth = 4; for (let i = 0; i < 6; i++) { g.beginPath(); const yy = cy - R * .55 + i * R * .2; g.moveTo(cx - R * 1.05, yy); g.bezierCurveTo(cx - R * .5, yy - R * .18, cx + R * .2, yy + R * .18, cx + R * .95, yy - R * .05); g.stroke(); }
      let lv = 0; const L = it.levels || []; for (let i = 0; i < L.length; i++) { if (t >= L[i][0]) { const nx = L[i + 1]; const p = ease(prog(t, L[i][0], .5)); const prev = i ? L[i - 1][1] : 0; lv = lerp(prev, L[i][1], p); if (nx && t >= nx[0]) continue; } }
      lv *= 1 + .08 * Math.sin(t * 6);
      const kx = cx - R * .05, ky = cy - R * .02;
      if (lv > 0) { const rg = g.createRadialGradient(kx, ky, 0, kx, ky, R * .75 * (.5 + lv * .7)); rg.addColorStop(0, `rgba(255,214,90,${.95 * clamp(lv)})`); rg.addColorStop(.4, `rgba(255,120,60,${.6 * clamp(lv)})`); rg.addColorStop(1, 'rgba(255,80,60,0)'); g.fillStyle = rg; g.beginPath(); g.arc(kx, ky, R, 0, 7); g.fill(); }
      g.fillStyle = lv > .05 ? `rgba(255,${200 + 40 * clamp(lv)},120,1)` : '#8b90aa'; g.beginPath(); g.ellipse(kx, ky, R * .2, R * .11, -.5, 0, 7); g.fill();
      if (it.lab) { const p = prog(t, it.lab, .35); if (p > 0) { g.globalAlpha = p; g.strokeStyle = '#fff'; g.lineWidth = 3; g.beginPath(); g.moveTo(kx + R * .15, ky - R * .1); g.lineTo(kx + R * .7, ky - R * .95); g.lineTo(kx + R * 1.3, ky - R * .95); g.stroke(); font(g, 30); g.fillStyle = '#fff'; g.fillText('núcleo caudado', kx + R * .75, ky - R * 1.02); g.globalAlpha = 1; } }
      font(g, 20); g.fillStyle = 'rgba(94,231,255,.8)'; g.fillText(it.hud || 'fMRI  ·  cão acordado', x + 24, y + 38);
    },
    scanner(it, t, x, y, w, h) {
      g.fillStyle = '#eef1f6'; g.fillRect(x, y, w, h); const cx = x + w * .58, cy = y + h * .48, R = Math.min(w, h) * .34;
      g.fillStyle = '#ffffff'; rr(g, cx - R * 1.2, cy - R * 1.25, R * 2.4, R * 2.5, R * .5); g.fill(); g.strokeStyle = 'rgba(29,34,48,.12)'; g.lineWidth = 3; g.stroke();
      g.fillStyle = '#2a2f40'; g.beginPath(); g.arc(cx, cy, R * .62, 0, 7); g.fill(); g.fillStyle = '#3a4158'; g.beginPath(); g.arc(cx, cy, R * .5, 0, 7); g.fill();
      g.fillStyle = '#d7dbe6'; rr(g, x + 30, cy + R * .2, cx - x - 30 + R * .3, R * .16, 8); g.fill();
      const din = it.dogIn ? easeOut(prog(t, it.dogIn, 2.2)) : 0, dx = lerp(x + w * .18, cx - R * .05, din);
      dogG(g, dx, cy + R * .05, R * .22, OR);
      (it.noise || []).forEach((t0) => { const p = prog(t, t0, 1.4); if (p <= 0 || p >= 1) return; for (let k = 0; k < 3; k++) { const q = (p * 1.6 + k * .3) % 1; g.strokeStyle = `rgba(224,51,126,${1 - q})`; g.lineWidth = 6; g.beginPath(); g.arc(cx, cy, R * (1.3 + q * .6), -1.1, 1.1); g.stroke(); g.beginPath(); g.arc(cx, cy, R * (1.3 + q * .6), Math.PI - 1.1, Math.PI + 1.1); g.stroke(); } font(g, 64); g.fillStyle = MG; const j = Math.sin(t * 90) * 4; ctext(g, 'BRRRRM', cx + j, y + 80 + j * .5); });
    },
    box(it, t, x, y, w, h) {
      g.fillStyle = '#f7f8fc'; g.fillRect(x, y, w, h); let cx = x + w / 2, cy = y + h * .45; const bw = w * .42, bh = h * .3;
      const sh = it.shake && t > it.shake[0] && t < it.shake[1] ? Math.sin(t * 70) * 7 : 0; cx += sh;
      const op = it.open ? ease(prog(t, it.open, .5)) : 0, cl = it.lock ? ease(prog(t, it.lock, .4)) : 0, lid = op * (1 - cl);
      g.fillStyle = '#ffffff'; rr(g, cx - bw / 2, cy - bh / 2, bw, bh, 18); g.fill(); g.strokeStyle = 'rgba(29,34,48,.25)'; g.lineWidth = 4; g.stroke();
      if (lid > .2) { g.fillStyle = OR; g.beginPath(); g.ellipse(cx, cy - bh * .1, bw * .18, bh * .16, 0, 0, 7); g.fill(); font(g, 24); g.fillStyle = '#fff'; ctext(g, 'comida', cx, cy - bh * .05); }
      g.save(); g.translate(cx - bw / 2, cy - bh / 2); g.rotate(-lid * .9); g.fillStyle = BL; rr(g, -10, -26, bw + 20, 30, 10); g.fill(); g.restore();
      if (cl > 0) { const ly = lerp(cy - bh * 1.6, cy - bh / 2 + 10, easeOut(prog(t, it.lock + .2, .35))); g.globalAlpha = prog(t, it.lock + .2, .15); g.strokeStyle = TX; g.lineWidth = 9; g.beginPath(); g.arc(cx, ly - 8, 22, Math.PI, 0); g.stroke(); g.fillStyle = YE; rr(g, cx - 34, ly - 8, 68, 54, 10); g.fill(); g.fillStyle = TX; g.beginPath(); g.arc(cx, ly + 16, 7, 0, 7); g.fill(); g.globalAlpha = 1; }
      [['dog', CY, 'cães', -1], ['wolf', '#7a8199', 'lobos', 1]].forEach(([k, c, lab, sd]) => { const gx = x + w / 2 + sd * w * .26, gy = y + h * .82; icon(g, k, gx, gy, 38, c); font(g, 26); g.fillStyle = TX; ctext(g, lab, gx, gy + 72);
        if (it.ok) { const p = prog(t, it.ok, .3); if (p > 0 && (!it.lock || t < it.lock)) { g.globalAlpha = p; g.fillStyle = GR; g.beginPath(); g.arc(gx + 44, gy - 34, 20, 0, 7); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 5; g.beginPath(); g.moveTo(gx + 34, gy - 34); g.lineTo(gx + 42, gy - 26); g.lineTo(gx + 55, gy - 43); g.stroke(); g.globalAlpha = 1; } } });
    },
    muscle(it, t, x, y, w, h) {
      g.fillStyle = it.wolf ? '#e9e6e1' : '#f6eadc'; g.fillRect(x, y, w, h);
      let raise = 0; if (!it.wolf) for (const [a, b] of it.pulls || []) raise = Math.max(raise, Math.min(ease(prog(t, a, .45)), 1 - ease(prog(t, b, .45))));
      const cx = x + w * .54, cy = y + h * .58, rx = w * .17 * (1 + .1 * raise), ry = h * .1 * (1 + .14 * raise);
      // origem do músculo (testa) e ponta de dentro da sobrancelha
      const ox = cx - rx * 1.5, oy = cy - ry * 4.6, bx = cx - rx * .95, by = cy - ry * 1.9 - raise * h * .1;
      if (!it.wolf) {
        g.lineCap = 'round'; g.strokeStyle = '#e5484d'; g.lineWidth = w * .045 * (1 + .25 * raise); g.beginPath(); g.moveTo(ox, oy); g.quadraticCurveTo(ox - rx * .15, (oy + by) / 2, bx, by); g.stroke();
        g.strokeStyle = 'rgba(255,255,255,.45)'; g.lineWidth = 2; for (let k = -1; k <= 1; k++) { g.beginPath(); g.moveTo(ox + k * 6, oy + 6); g.quadraticCurveTo(ox - rx * .15 + k * 6, (oy + by) / 2, bx + k * 6, by - 4); g.stroke(); }
        if (raise > .1) { g.globalAlpha = raise; arrow(g, bx - rx * .55, by + 40, bx - rx * .55, by - 50, GR, 7, 18); g.globalAlpha = 1; }
      } else {
        g.strokeStyle = 'rgba(229,72,77,.45)'; g.lineWidth = 2.5; g.setLineDash([6, 9]); for (let k = -2; k <= 2; k++) { g.beginPath(); g.moveTo(ox + k * 9, oy); g.lineTo(bx + k * 7, by); g.stroke(); } g.setLineDash([]);
      }
      // sobrancelha
      g.strokeStyle = it.wolf ? '#6d6a66' : '#6b4a2f'; g.lineWidth = h * .045; g.lineCap = 'round';
      g.beginPath(); g.moveTo(bx, by); g.quadraticCurveTo(cx, cy - ry * 2.6 - raise * h * .05, cx + rx * 1.15, cy - ry * 1.7); g.stroke();
      // olho
      g.fillStyle = '#fff'; g.beginPath(); g.moveTo(cx - rx, cy); g.quadraticCurveTo(cx, cy - ry * 2, cx + rx, cy); g.quadraticCurveTo(cx, cy + ry * 2, cx - rx, cy); g.fill(); g.strokeStyle = TX; g.lineWidth = 5; g.stroke();
      g.fillStyle = '#4a2c17'; g.beginPath(); g.arc(cx, cy, ry * .95, 0, 7); g.fill(); g.fillStyle = '#111'; g.beginPath(); g.arc(cx, cy, ry * .5, 0, 7); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(cx + ry * .3, cy - ry * .35, ry * .2, 0, 7); g.fill();
      (it.labels || []).forEach(([str, t0, px, py, col]) => { const p = prog(t, t0, .3); if (p <= 0) return; g.globalAlpha = p; chip(g, x + w * px, y + h * py, str, col || MG, Math.round(w * .036)); g.globalAlpha = 1; });
    },
    graph(it, t, x, y, w, h) {
      g.fillStyle = it.bg || '#f7f8fc'; g.fillRect(x, y, w, h); const R = Math.min(w, h) * (it.r || .1);
      const N = {}; it.nodes.forEach((n) => { N[n.id] = { ...n, X: x + n.x * w, Y: y + n.y * h }; });
      (it.edges || []).forEach((e) => {
        const p = ease(prog(t, e.t, .6)); if (p <= 0) return; const A = N[e.a], B = N[e.b], bend = e.bend || 0;
        const mx = (A.X + B.X) / 2 - (B.Y - A.Y) * bend, my = (A.Y + B.Y) / 2 + (B.X - A.X) * bend;
        const pt = (u) => [(1 - u) * (1 - u) * A.X + 2 * (1 - u) * u * mx + u * u * B.X, (1 - u) * (1 - u) * A.Y + 2 * (1 - u) * u * my + u * u * B.Y];
        const L = Math.hypot(B.X - A.X, B.Y - A.Y), u0 = (R * 1.15) / L, u1 = 1 - (R * 1.3) / L, ue = lerp(u0, u1, p);
        g.strokeStyle = e.color || BL; g.lineWidth = 7; g.lineCap = 'round'; g.beginPath(); for (let k = 0; k <= 24; k++) { const [px, py] = pt(lerp(u0, ue, k / 24)); k ? g.lineTo(px, py) : g.moveTo(px, py); } g.stroke();
        const [ax, ay] = pt(ue), [bx2, by2] = pt(ue - .02); arrow(g, bx2, by2, ax, ay, e.color || BL, 7, 20);
        if (p >= 1) for (let k = 0; k < 3; k++) { const u = lerp(u0, u1, ((t * .5 + k / 3) % 1)); const [px, py] = pt(u); g.fillStyle = '#fff'; g.beginPath(); g.arc(px, py, 5, 0, 7); g.fill(); }
        if (e.label) { const [lx, ly] = pt(.5); g.globalAlpha = p; chip(g, lx, ly, e.label, e.color || BL, 24); g.globalAlpha = 1; }
      });
      Object.values(N).forEach((n) => {
        const p = prog(t, n.t, .35); if (p <= 0) return; const b = back(p), pul = n.pulse ? 1 + .08 * Math.max(0, Math.sin(Math.PI * prog(t, n.pulse, .6))) : 1;
        g.save(); g.translate(n.X, n.Y); g.scale(b * pul, b * pul);
        shadowed(g, () => { g.fillStyle = '#fff'; g.beginPath(); g.arc(0, 0, R, 0, 7); g.fill(); }, 20, 6, .2);
        g.strokeStyle = n.color || BL; g.lineWidth = 6; g.beginPath(); g.arc(0, 0, R, 0, 7); g.stroke();
        icon(g, n.icon, 0, n.icon === 'human' ? R * .05 : 0, R * .62, n.color || BL); g.restore();
        if (n.label) { g.globalAlpha = clamp(p * 2); font(g, Math.round(R * .42)); g.fillStyle = TX; ctext(g, n.label, n.X, n.Y + R * 1.55); g.globalAlpha = 1; }
      });
    },
    checklist(it, t, x, y, w, h) {
      g.fillStyle = '#fff'; g.fillRect(x, y, w, h); const n = it.items.length, rh = Math.min(130, (h - 40) / n), fs = it.fs || 40;
      it.items.forEach(([str, t0, st], i) => {
        const p = prog(t, t0, .3); if (p <= 0) return; const ry = y + 30 + i * rh + (h - 60 - rh * n) / 2;
        g.globalAlpha = p; g.strokeStyle = 'rgba(29,34,48,.35)'; g.lineWidth = 4; rr(g, x + 40, ry + rh / 2 - 26, 52, 52, 12); g.stroke();
        const q = ease(prog(t, t0 + .35, .3));
        if (q > 0 && st !== 'todo') { if (st === 'no') { g.strokeStyle = RD; g.lineWidth = 7; g.beginPath(); g.moveTo(x + 54, ry + rh / 2 - 12); g.lineTo(x + 54 + 24 * q, ry + rh / 2 - 12 + 24 * q); g.moveTo(x + 78, ry + rh / 2 - 12); g.lineTo(x + 78 - 24 * q, ry + rh / 2 - 12 + 24 * q); g.stroke(); } else { g.fillStyle = GR; rr(g, x + 40, ry + rh / 2 - 26, 52, 52, 12); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 7; g.beginPath(); g.moveTo(x + 52, ry + rh / 2); g.lineTo(x + 52 + 10 * q, ry + rh / 2 + 10 * q); g.lineTo(x + 62 + 18 * q, ry + rh / 2 + 10 - 22 * q); g.stroke(); } }
        if (st === 'todo' && q > 0) { font(g, 36); g.fillStyle = MG; g.globalAlpha = p * q; ctext(g, '?', x + 66, ry + rh / 2 + 13); g.globalAlpha = p; }
        font(g, fs); g.fillStyle = st === 'no' ? 'rgba(29,34,48,.55)' : TX; g.fillText(typed(str, t, t0, 40), x + 120, ry + rh / 2 + fs * .36);
        g.globalAlpha = 1;
      });
    },
    comment(it, t, x, y, w, h) {
      g.fillStyle = '#fff'; g.fillRect(x, y, w, h);
      g.fillStyle = '#ffe2c2'; g.beginPath(); g.arc(x + 70, y + 80, 40, 0, 7); g.fill(); dogG(g, x + 70, y + 84, 30, OR);
      g.strokeStyle = 'rgba(29,34,48,.25)'; g.lineWidth = 3; g.beginPath(); g.moveTo(x + 130, y + 120); g.lineTo(x + w - 40, y + 120); g.stroke();
      const sh = typed(it.text, t, it.tt, 22); font(g, 32); g.fillStyle = sh ? TX : 'rgba(29,34,48,.4)'; g.fillText(sh || 'Adicione um comentário…', x + 130, y + 100);
      if (sh && t * 2 % 1 < .55) { g.fillStyle = TX; g.fillRect(x + 134 + g.measureText(sh).width, y + 72, 3, 36); }
      (it.chips || []).forEach(([str, t0, c], i) => { const p = prog(t, t0, .3); if (p <= 0) return; g.globalAlpha = p; chip(g, x + 230 + i * 300, y + 200, str, c, 28); g.globalAlpha = 1; });
      const pr = it.click && t >= it.click && t < it.click + .12; g.fillStyle = pr ? '#1d4fd6' : BL; rr(g, x + w - 190, y + h - 80, 160, 52, 26); g.fill(); font(g, 24); g.fillStyle = '#fff'; ctext(g, 'Comentar', x + w - 110, y + h - 46);
    },
  };

  // ---------- itens do mundo e da tela ----------
  function openState(it, t) {
    if (t < it.t0 || t > it.t1) return null;
    const po = prog(t, it.t0, .35), pc = prog(t, it.t1 - .25, .25);
    if (pc > 0) return { sc: .85 + .15 * (1 - ease(pc)), a: 1 - ease(pc) };
    return { sc: back(po), a: clamp(po * 2.5) };
  }
  function drawWorldItem(it, t) {
    const st = openState(it, t); if (!st) return;
    if (it.kind === 'lupa' && (t < it.src.t0 || t > it.src.t1)) return;
    let ox = it.ox ?? it.x + it.w / 2, oy = it.oy ?? it.y + it.h / 2;
    if (it.kind === 'lupa') { const [px, py] = lupaPoint(it, t); ox = px; oy = py; }
    g.save(); g.globalAlpha = st.a; g.translate(ox, oy); g.scale(st.sc, st.sc); g.translate(-ox, -oy);
    if (it.kind === 'chip') { chip(g, it.x, it.y, it.text, it.color || MG, it.px || 30); g.restore(); return; }
    if (it.kind === 'lupa') {
      const [px, py] = lupaPoint(it, t), bw = it.box || 90; g.strokeStyle = 'rgba(255,255,255,.95)'; g.lineWidth = 3; g.setLineDash([8, 6]); g.strokeRect(px - bw / 2, py - bw * .3, bw, bw * .6); g.setLineDash([]);
      const tx = px < it.x ? it.x : it.x + it.w, ty = clamp(py, it.y + 30, it.y + it.h - 30); g.beginPath(); g.moveTo(px + (tx > px ? bw / 2 : -bw / 2), py); g.lineTo(tx, ty); g.stroke();
    }
    win(g, it.x, it.y, it.w, it.h, it.title || '', (x, y, w, h) => BODY[it.kind](it, t, x, y, w, h), { th: 40, bg: it.kind === 'video' ? '#000' : '#fff' });
    g.restore();
  }
  function drawUI(it, t) {
    if (it.kind === 'toast') {
      const p = prog(t, it.t0, .45), out = ease(prog(t, it.t1 - .35, .35)); if (p <= 0 || t > it.t1) return; const x = lerp(lerp(1960, 1330, back(p)), 1960, out), y = it.y, w = 540, h = 150;
      shadowed(g, () => { rr(g, x, y, w, h, 18); g.fillStyle = 'rgba(255,255,255,.97)'; g.fill(); }, 50, 20, .4);
      g.fillStyle = it.color; rr(g, x + 22, y + 24, 46, 46, 12); g.fill(); g.fillStyle = '#fff'; font(g, 26); ctext(g, it.sym || '♥', x + 45, y + 57);
      font(g, 15); g.fillStyle = 'rgba(29,34,48,.5)'; g.fillText((it.app || 'ANÁLISE') + '  ·  agora', x + 84, y + 42);
      font(g, 16); g.fillStyle = it.color; g.fillText(it.sub.toUpperCase(), x + 84, y + 66);
      font(g, it.title.length > 15 ? 40 : 54); g.fillStyle = TX; g.fillText(it.title, x + 24, y + 128); return;
    }
    if (it.kind === 'spotlight') {
      const a = ease(prog(t, it.t0, .4)) * (1 - ease(prog(t, it.t1 - .3, .3))); if (a <= 0) return;
      g.fillStyle = `rgba(10,12,30,${.55 * a})`; g.fillRect(0, 0, 1920, 1080);
      const w = 1240, h = 120, x = 960 - w / 2, y = 470 - 20 * (1 - a); g.globalAlpha = a;
      shadowed(g, () => { rr(g, x, y, w, h, 28); g.fillStyle = 'rgba(250,250,255,.96)'; g.fill(); }, 60, 24, .5);
      g.strokeStyle = 'rgba(29,34,48,.55)'; g.lineWidth = 6; g.beginPath(); g.arc(x + 62, y + 56, 20, 0, 7); g.stroke(); g.beginPath(); g.moveTo(x + 76, y + 70); g.lineTo(x + 92, y + 86); g.stroke();
      const sh = typed(it.text, t, it.t0 + .35, 30); font(g, 52); g.fillStyle = TX; g.fillText(sh, x + 120, y + 79);
      if (t * 2 % 1 < .55) g.fillRect(x + 124 + g.measureText(sh).width, y + 34, 4, 56);
      font(g, 20); g.fillStyle = 'rgba(255,255,255,.85)'; g.fillText('CAPÍTULO', x + 10, y - 18); g.globalAlpha = 1; return;
    }
    if (it.kind === 'dialog') {
      const st = openState(it, t); if (!st) return; g.save(); g.globalAlpha = st.a; const ox = it.x + it.w / 2, oy = it.y + it.h / 2; g.translate(ox, oy); g.scale(st.sc, st.sc); g.translate(-ox, -oy);
      win(g, it.x, it.y, it.w, it.h, it.title || 'Aviso', (x, y, w, h) => {
        const ic = it.icon || 'warn';
        if (ic === 'warn') { g.fillStyle = YE; g.beginPath(); g.moveTo(x + 66, y + 34); g.lineTo(x + 108, y + 108); g.lineTo(x + 24, y + 108); g.closePath(); g.fill(); g.fillStyle = TX; font(g, 44); ctext(g, '!', x + 66, y + 100); }
        else if (ic === 'ask') { g.fillStyle = BL; g.beginPath(); g.arc(x + 66, y + 74, 40, 0, 7); g.fill(); g.fillStyle = '#fff'; font(g, 48); ctext(g, '?', x + 66, y + 91); }
        else if (ic === 'lock') { g.strokeStyle = TX; g.lineWidth = 8; g.beginPath(); g.arc(x + 66, y + 62, 20, Math.PI, 0); g.stroke(); g.fillStyle = YE; rr(g, x + 34, y + 60, 64, 52, 10); g.fill(); }
        else icon(g, ic, x + 66, y + 74, 40, ic === 'spray' ? CY : OR);
        font(g, it.fs || 40); g.fillStyle = TX; let ty = y + 72; for (const ln of wrap(g, it.text, w - 170)) { g.fillText(ln, x + 132, ty); ty += (it.fs || 40) * 1.2; }
        if (it.sub) { font(g, 26); g.fillStyle = 'rgba(29,34,48,.6)'; g.fillText(it.sub, x + 132, ty + 4); }
      });
      (it.btns || ['OK']).forEach((b, k) => { const [bx, by] = btnPos(it, k), pr = it.click && (it.clickBtn || 0) === k && t >= it.click && t < it.click + .12; g.fillStyle = k === 0 ? (pr ? '#1d4fd6' : BL) : '#e4e7ef'; rr(g, bx - 64, by - 24, 128, 48, 12); g.fill(); g.fillStyle = k === 0 ? '#fff' : TX; font(g, 22); ctext(g, b, bx, by + 8); });
      g.restore();
    }
  }

  function draw(t) {
    const c = camAt(t);
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, PW, PH);
    g.setTransform(c.z * s, 0, 0, c.z * s, (960 - c.cx * c.z) * s, (540 - c.cy * c.z) * s);
    g.lineJoin = 'round';
    drawDesk(t);
    const live = D.items.filter((it) => !it.ui && t >= it.t0 && t <= it.t1).map((it) => { let k = it.t0; for (const r of it.raise || []) if (r <= t) k = Math.max(k, r); return [k, it]; }).sort((a, b) => a[0] - b[0]);
    for (const [, it] of live) drawWorldItem(it, t);
    g.setTransform(s, 0, 0, s, 0, 0);
    for (const it of D.items) if (it.ui && t >= it.t0 && t <= it.t1) drawUI(it, t);
    // cursor
    let i = -1; for (let j = 0; j < CUR.length; j++) { if (CUR[j].t - .6 <= t) i = j; else break; }
    if (i >= 0) {
      const k = CUR[i], b = curScreen(c, k, t), a = i > 0 ? curScreen(c, CUR[i - 1], t) : [b[0] + 420, b[1] + 300], p = ease(prog(t, k.t - .6, .6));
      let x = lerp(a[0], b[0], p), y = lerp(a[1], b[1], p); const idle = clamp((t - k.t - .3) / 1); x += idle * 10 * Math.sin(t * 1.1); y += idle * 7 * Math.sin(t * .8 + 1);
      CUR.forEach((q) => { if (q.click) { const pp = prog(t, q.t, .4); if (pp > 0 && pp < 1) { g.strokeStyle = BL; g.globalAlpha = 1 - pp; g.lineWidth = 4; g.beginPath(); g.arc(x, y, 8 + 46 * easeOut(pp), 0, 7); g.stroke(); g.globalAlpha = 1; } } });
      cursorShape(g, x, y, pressed(t));
    }
  }

  window.seek = async (t) => { await ensure(t); draw(t); tex.needsUpdate = true; renderer.render(scene, hud); renderer.getContext().finish(); };
  window.DURATION = D.dur; window.__miss = D.miss; window.__ready = true;
}
