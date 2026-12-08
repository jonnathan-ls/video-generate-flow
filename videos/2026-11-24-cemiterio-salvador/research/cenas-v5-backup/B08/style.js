// B08 — cenas 40–46 do mapa (74,1 s; o cartão 39 é o CP5). O escritório dos mapas. Início do bloco = 417,4 s.
// O (0–48,9): mesa à noite (luminária acende em "decidiu" 4,92) → livro (página vira em "livro" 8,5) → desliza ao mapa da mesa (respiro 17,3–21,3)
//   → parede com três molduras (planta sépia no meio) → zoom até a marca: cruz (30,5) e Y (32,35) em tinta escura grossa → respiro (36,5–40,5, órbita mínima)
//   → recua, três mapas deslizam para o do meio em transparência, a cruz alinha (44–46,3).
// A (48,9–66,4): mapa antigo se funde na vista de cima low-poly do bairro; o ponto (pino) passa pela igreja e pela praça e CAI no estacionamento cheio de carros em "Caiu" (54,56);
//   respiro: o ponto pisca (56,7–61,7); contorno do terreno.
// D (66,4–fim): documento assinado (caneta, 68,2) → segundo papel entra → carimbo (selo genérico) bate em "liberou" (72,17).
// Gatilhos de words.json. Sem Math.random/Date.
window.PRELOAD = [
  new Promise((res) => { const s = document.createElement('script'); s.src = './qkit.js'; s.onload = res; s.onerror = res; document.head.appendChild(s); }),
];

window.STYLE = window.registerStyle((() => {
  const DUR = 74.1;
  const J = [48.9, 66.4];
  const AX = 500, DX = 1000;
  const zoneOf = (t) => (t < J[0] ? 'O' : t < J[1] ? 'A' : 'D');
  const T = { lamp: 4.92, page: 8.5, pageEnd: 9.4, wallLights: 22.0, cross: 30.5, ycross: 32.35, slide: 44.0, caiu: 54.56, sign: 68.2, signEnd: 69.6, doc2: 69.9, stamp: 72.17 };

  // ---- marca no mapa (coordenadas locais da moldura, em metros; papel 3,12 x 4,32): cruz e Y
  const PW = 3.12, PH = 4.32;
  const SEGS = [
    { s: [0.55, -1.36, 0.55, -0.74], t0: 30.5, t1: 30.95 },     // haste da cruz
    { s: [0.35, -0.95, 0.75, -0.95], t0: 30.95, t1: 31.28 },    // travessa
    { s: [0.95, -0.74, 1.15, -1.03], t0: 32.35, t1: 32.62 },    // Y: braço esquerdo
    { s: [1.35, -0.74, 1.15, -1.03], t0: 32.55, t1: 32.8 },     // Y: braço direito
    { s: [1.15, -1.03, 1.15, -1.36], t0: 32.78, t1: 33.05 },    // Y: haste
  ];
  const FR = { x: [-3.9, 0, 3.9], y: 4.6, z: -5.72, w: 3.4, h: 4.6 };

  const CAM = {
    O: [[0, [-1.0, 5.6, 8.0]], [2.5, [-2.2, 4.2, 7.0]], [4.92, [-2.0, 3.3, 6.0]], [6.9, [-1.0, 3.2, 5.0]], [8.5, [-1.2, 2.5, 3.8]], [12, [-0.6, 2.2, 3.0]], [17.3, [0.3, 2.4, 3.4]], [19.3, [1.9, 2.8, 3.8]], [21.3, [3.6, 3.0, 3.2]],
      [24, [1.0, 4.6, 6.5]], [27.84, [0, 4.7, 1.0]], [30.0, [0.3, 4.2, -2.2]], [32.0, [0.55, 3.85, -3.6]], [36.5, [0.62, 3.62, -4.15]], [38.5, [1.0, 3.7, -4.1]], [40.5, [0.85, 3.66, -4.1]],
      [43.0, [0, 4.7, 2.0]], [44.5, [0, 4.8, 5.5]], [46.5, [0, 4.7, 3.0]], [J[0], [0, 4.6, -0.5]]],
    OA: [[0, [-1.5, 0.6, 0.5]], [2.5, [-3.2, 1.0, -0.5]], [4.92, [-3.0, 1.2, -0.6]], [6.9, [-1.4, 0.3, 0.7]], [8.5, [-1.2, 0.3, 0.8]], [12, [-1.0, 0.3, 0.7]], [17.3, [0.3, 0.2, 0.8]], [19.3, [2.3, 0.1, 0.8]], [21.3, [3.8, 0.0, 0.9]],
      [24, [0, 4.6, -5.7]], [27.84, [0.1, 4.4, -5.7]], [30.0, [0.5, 3.9, -5.7]], [32.0, [0.75, 3.6, -5.7]], [36.5, [0.85, 3.55, -5.7]], [40.5, [0.85, 3.55, -5.7]],
      [43.0, [0, 4.6, -5.7]], [44.5, [0, 4.6, -5.7]], [46.5, [0, 4.6, -5.7]], [J[0], [0, 4.5, -5.7]]],
    A: [[J[0], [AX + 0, 95, 30]], [52, [AX + 6, 82, 32]], [54.5, [AX + 0, 60, 26]], [56.7, [AX - 8, 52, 24]], [59.2, [AX - 22, 50, 12]], [61.7, [AX - 30, 48, -4]], [64, [AX - 24, 38, -14]], [J[1], [AX - 14, 30, -18]]],
    AA: [[J[0], [AX + 0, 0, -6]], [52, [AX + 0, 0, -12]], [54.5, [AX + 0, 0, -2]], [56.7, [AX, 0, 0]], [61.7, [AX, 0, 0]], [64, [AX, 0, 0]], [J[1], [AX + 2, 0, 0]]],
    D: [[J[1], [DX - 4.5, 5.2, 5.0]], [68.2, [DX - 3.2, 3.8, 4.0]], [69.6, [DX - 2.4, 4.2, 4.4]], [70.6, [DX, 5.2, 4.8]], [T.stamp, [DX + 2.6, 4.0, 3.2]], [DUR, [DX + 3.1, 3.4, 2.4]]],
    DA: [[J[1], [DX - 2.4, 0, 0.8]], [68.2, [DX - 2.6, 0, 2.2]], [69.6, [DX - 2.0, 0, 1.8]], [70.6, [DX + 0.3, 0, 0.4]], [T.stamp, [DX + 3.0, 0, 0.8]], [DUR, [DX + 3.2, 0, 0.9]]],
  };
  const FOV = { O: 36, A: 36, D: 36 }, APER = { O: 0.008, A: 0.012, D: 0.006 };
  const CENTER = { O: [0, 0, 0], A: [AX, 0, 0], D: [DX, 0, 0] };
  const FOGR = { O: [40, 120], A: [80, 400], D: [40, 120] };
  const LT = {
    O: { top: '#10131f', mid: '#161a2a', low: '#1c2030', fog: '#161a28', sun: '#000000', pow: 0, dir: [0.3, 0.8, 0.5], env: 0.3, sky: 0, glow: 0 },
    A: { top: '#6fa3d6', mid: '#bcd7ee', low: '#f0dcc4', fog: '#ecdcc8', sun: '#fff2dc', pow: 3.6, dir: [0.45, 0.8, 0.5], env: 0.8, sky: 0.9, glow: 0.2 },
    D: { top: '#150f0a', mid: '#1c130d', low: '#241a12', fog: '#1c130d', sun: '#000000', pow: 0, dir: [0.3, 0.8, 0.5], env: 0.32, sky: 0, glow: 0 },
  };
  const DIPC = ['#d8c39a', '#1c130d'];

  // ---------------------------------------------------------------- texturas (papel, mapas, documentos)
  const inMark = (x, y) => x > 560 && x < 1000 && y > 900 && y < 1160;
  const mapTexture = (seed, o = {}) => K.canvasTex(1000, 1385, (c, w, h) => {
    const R = K.rng(seed);
    const g = c.createRadialGradient(w / 2, h / 2, h * 0.2, w / 2, h / 2, w * 0.9); g.addColorStop(0, o.tone || '#ecd9ae'); g.addColorStop(1, '#c4a068');
    c.fillStyle = g; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 1500; i++) { c.fillStyle = `rgba(120,80,40,${R() * 0.06})`; c.beginPath(); c.arc(R() * w, R() * h, 2 + R() * 22, 0, 7); c.fill(); }
    const ink = 'rgba(70,42,20,0.82)'; c.strokeStyle = ink; c.fillStyle = ink; c.lineCap = 'round';
    c.lineWidth = 7; c.strokeRect(34, 34, w - 68, h - 68); c.lineWidth = 2; c.strokeRect(52, 52, w - 104, h - 104);
    // baía: mancha de mar com hachura, de um lado
    const side = seed % 2 ? 1 : -1, cx0 = side > 0 ? w - 60 : 60;
    c.fillStyle = 'rgba(110,140,140,0.30)'; c.beginPath(); c.moveTo(cx0, 52); for (let y = 52; y <= h - 52; y += 30) c.lineTo(cx0 - side * (250 + Math.sin(y * 0.008 + seed) * 120 + K.hash(y, seed) * 24), y); c.lineTo(cx0, h - 52); c.closePath(); c.fill();
    c.lineWidth = 3; c.strokeStyle = ink; c.beginPath(); for (let y = 52; y <= h - 52; y += 30) { const x = cx0 - side * (250 + Math.sin(y * 0.008 + seed) * 120 + K.hash(y, seed) * 24); y === 52 ? c.moveTo(x, y) : c.lineTo(x, y); } c.stroke();
    c.lineWidth = 1.2; c.globalAlpha = 0.4; for (let y = 90; y < h - 80; y += 16) { const x0 = cx0 - side * (240 + Math.sin(y * 0.008 + seed) * 110); c.beginPath(); c.moveTo(cx0 - side * 30, y); c.lineTo(x0 + side * 24, y); c.stroke(); } c.globalAlpha = 1;
    // quadras e ruas (grade levemente girada)
    c.save(); c.translate(w / 2, h / 2); c.rotate(0.16 + (seed % 3) * 0.12); c.translate(-w / 2, -h / 2);
    for (let gy = 0; gy < 11; gy++) for (let gx = 0; gx < 6; gx++) {
      const x = 110 + gx * 100 + R() * 8, y = 100 + gy * 108 + R() * 8, ww = 68 + R() * 20, hh = 70 + R() * 20;
      const px = (side > 0 ? x : x + 160); if (inMark(px, y) && o.keepMark !== false) continue;
      if (side > 0 ? x > w - 420 : x < 400) continue;
      c.lineWidth = 2.2; c.strokeRect(x, y, ww, hh); c.lineWidth = 0.8; c.globalAlpha = 0.45;
      for (let k = 8; k < ww + hh; k += 9) { c.beginPath(); c.moveTo(x + Math.min(k, ww), y + Math.max(0, k - ww)); c.lineTo(x + Math.max(0, k - hh), y + Math.min(k, hh)); c.stroke(); } c.globalAlpha = 1;
    }
    c.restore();
    // igrejas (cruzinha sobre um retângulo) e linhas de relevo
    for (const [x, y] of [[300 + seed * 30 % 120, 260], [260, 720 + (seed % 3) * 40], [520, 520]]) { if (inMark(x, y)) continue; c.lineWidth = 2; c.strokeRect(x, y, 30, 44); c.beginPath(); c.moveTo(x + 15, y - 4); c.lineTo(x + 15, y - 24); c.moveTo(x + 6, y - 15); c.lineTo(x + 24, y - 15); c.stroke(); }
    c.setLineDash([12, 9]); c.lineWidth = 2; c.beginPath(); c.moveTo(150, 900); c.bezierCurveTo(300, 780, 420, 980, 560, 820); c.stroke(); c.setLineDash([]);
    // rosa dos ventos
    { const rx = side > 0 ? 180 : w - 180, ry = 190; c.lineWidth = 2; c.beginPath(); c.arc(rx, ry, 56, 0, 7); c.stroke(); c.beginPath(); c.moveTo(rx, ry - 84); c.lineTo(rx + 13, ry); c.lineTo(rx, ry + 84); c.lineTo(rx - 13, ry); c.closePath(); c.stroke(); c.beginPath(); c.moveTo(rx - 84, ry); c.lineTo(rx, ry - 13); c.lineTo(rx + 84, ry); c.lineTo(rx, ry + 13); c.closePath(); c.stroke(); }
    // cruzinha fina no mesmo ponto (nas outras plantas): o ponto em comum
    if (o.thinCross) { const cx = (0.5 + 0.55 / PW) * w, cy = (0.5 + 1.05 / PH) * h; c.lineWidth = 6; c.strokeStyle = 'rgba(55,30,12,0.8)'; c.beginPath(); c.moveTo(cx, cy - 100); c.lineTo(cx, cy + 100); c.moveTo(cx - 64, cy - 32); c.lineTo(cx + 64, cy - 32); c.stroke(); }
    // marca grossa (usada na vista de cima)
    if (o.mark) { c.strokeStyle = 'rgba(30,14,6,0.95)'; c.lineWidth = 24; c.lineCap = 'round'; for (const sg of SEGS) { const [x0, y0, x1, y1] = sg.s; c.beginPath(); c.moveTo((0.5 + x0 / PW) * w, (0.5 - y0 / PH) * h); c.lineTo((0.5 + x1 / PW) * w, (0.5 - y1 / PH) * h); c.stroke(); } }
    for (let i = 0; i < 70; i++) { const e = R() < 0.5; c.fillStyle = `rgba(110,70,30,${0.05 + R() * 0.08})`; c.beginPath(); c.arc(e ? (R() < 0.5 ? R() * 80 : w - R() * 80) : R() * w, e ? R() * h : (R() < 0.5 ? R() * 80 : h - R() * 80), 20 + R() * 50, 0, 7); c.fill(); }
  });
  // mapa da mesa (Salvador de hoje, estilizado): mar azul, terra creme, ruas cinza, parques verdes
  const deskMapTex = () => K.canvasTex(1100, 800, (c, w, h) => {
    const R = K.rng(77);
    c.fillStyle = '#e9e0cc'; c.fillRect(0, 0, w, h);
    c.fillStyle = '#8cc3cf'; c.beginPath(); c.moveTo(w * 0.56, 0); for (let y = 0; y <= h; y += 40) c.lineTo(w * (0.6 + 0.08 * Math.sin(y * 0.012) + 0.06 * K.hash(y, 3)), y); c.lineTo(w, h); c.lineTo(w, 0); c.closePath(); c.fill();
    c.fillStyle = '#b9d3a0'; for (const [x, y, r] of [[250, 220, 80], [430, 540, 60], [170, 600, 70]]) { c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }
    c.strokeStyle = '#a9a39a'; c.lineWidth = 7; for (let i = 0; i < 9; i++) { c.beginPath(); c.moveTo(40 + R() * 80, 60 + i * 80); c.bezierCurveTo(300, 40 + i * 80 + R() * 80, 520, 80 + i * 70 + R() * 60, 620 + R() * 60, 40 + i * 80); c.stroke(); }
    c.lineWidth = 4; for (let i = 0; i < 14; i++) { c.beginPath(); c.moveTo(60 + i * 38, 40 + R() * 40); c.lineTo(120 + i * 30 + R() * 60, h - 40 - R() * 40); c.stroke(); }
    c.strokeStyle = '#d95b43'; c.lineWidth = 6; c.beginPath(); c.moveTo(80, 700); c.bezierCurveTo(260, 520, 360, 600, 560, 300); c.stroke();
    c.strokeStyle = 'rgba(60,40,20,.6)'; c.lineWidth = 5; c.strokeRect(10, 10, w - 20, h - 20);
    for (let i = 0; i < 24; i++) { c.fillStyle = 'rgba(255,240,200,.35)'; c.fillRect(R() * w, R() * h, 70 + R() * 90, 3); }
  });
  const bookTex = (right) => K.canvasTex(512, 700, (c, w, h) => {
    const R = K.rng(right ? 9 : 19);
    const g = c.createLinearGradient(0, 0, w, 0); g.addColorStop(right ? 0 : 1, '#b49a68'); g.addColorStop(right ? 0.12 : 0.88, '#e6d4a4'); g.addColorStop(right ? 1 : 0, '#dcc994'); c.fillStyle = g; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 160; i++) { c.fillStyle = `rgba(110,80,40,${R() * 0.06})`; c.beginPath(); c.arc(R() * w, R() * h, 3 + R() * 20, 0, 7); c.fill(); }
    c.strokeStyle = 'rgba(40,24,12,0.82)'; c.lineWidth = 3.4; c.lineCap = 'round';
    const y0 = right ? 330 : 70;
    for (let y = y0; y < h - 50; y += 31) { let x = 56; while (x < w - 60) { const len = 22 + R() * 70; c.beginPath(); for (let xx = x; xx < Math.min(x + len, w - 56); xx += 3) { const yy = y + Math.sin(xx * 0.22) * 3; xx === x ? c.moveTo(xx, yy) : c.lineTo(xx, yy); } c.stroke(); x += len + 12; } }
    if (right) { // brasão genérico no alto: escudo em quatro quartéis, coroa de arcos, faixa
      const cx = w / 2, cy = 168; c.fillStyle = '#7a4f24'; c.strokeStyle = 'rgba(40,24,12,0.9)'; c.lineWidth = 7;
      c.beginPath(); c.moveTo(cx - 74, cy - 80); c.lineTo(cx + 74, cy - 80); c.lineTo(cx + 74, cy + 10); c.quadraticCurveTo(cx + 70, cy + 80, cx, cy + 112); c.quadraticCurveTo(cx - 70, cy + 80, cx - 74, cy + 10); c.closePath(); c.fill(); c.stroke();
      c.fillStyle = '#d9b25a'; c.fillRect(cx - 70, cy - 76, 68, 76); c.fillRect(cx + 2, cy + 2, 68, 70);
      c.strokeStyle = 'rgba(40,24,12,0.9)'; c.lineWidth = 5; c.beginPath(); c.moveTo(cx, cy - 80); c.lineTo(cx, cy + 110); c.moveTo(cx - 74, cy); c.lineTo(cx + 74, cy); c.stroke();
      c.fillStyle = 'rgba(40,24,12,0.9)'; c.beginPath(); c.arc(cx + 36, cy - 38, 14, 0, 7); c.fill(); c.beginPath(); c.arc(cx - 36, cy + 38, 14, 0, 7); c.fill();
      c.lineWidth = 6; c.beginPath(); c.moveTo(cx - 58, cy - 92); for (let i = 0; i < 4; i++) c.quadraticCurveTo(cx - 58 + 29 * i + 14, cy - 142, cx - 58 + 29 * (i + 1), cy - 92); c.stroke();
      c.lineWidth = 6; c.beginPath(); c.arc(cx, cy + 20, 100, 0.8, 2.34); c.stroke();
    }
  });
  const docTex = (kind, sigP) => {
    const tex = K.canvasTex(840, 1160, null);
    tex.draw = (p) => tex.redraw((c, w, h) => {
      c.fillStyle = '#efe6d0'; c.fillRect(0, 0, w, h);
      const R = K.rng(kind === 1 ? 5 : 8); for (let i = 0; i < 90; i++) { c.fillStyle = `rgba(120,90,50,${R() * 0.05})`; c.beginPath(); c.arc(R() * w, R() * h, 3 + R() * 24, 0, 7); c.fill(); }
      c.strokeStyle = 'rgba(40,30,22,0.7)'; c.lineWidth = 5; c.strokeRect(36, 36, w - 72, h - 72); c.lineWidth = 1.6; c.strokeRect(50, 50, w - 100, h - 100);
      c.fillStyle = '#22262c'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = '600 74px "Playfair"'; c.fillText(kind === 1 ? 'AUTORIZAÇÃO' : 'LIBERAÇÃO', w / 2, 150);
      c.fillRect(w / 2 - 190, 208, 380, 5);
      c.fillStyle = 'rgba(40,42,48,0.62)'; for (let y = 270; y < 760; y += 36) c.fillRect(100, y, (w - 200) * (0.68 + 0.32 * K.hash(y, kind)) * (K.hash(y, 5 + kind) < 0.12 ? 0.5 : 1), 12);
      if (kind === 1) {
        c.strokeStyle = 'rgba(40,30,22,0.75)'; c.lineWidth = 3; c.beginPath(); c.moveTo(110, 960); c.lineTo(520, 960); c.stroke();
        c.fillStyle = 'rgba(40,42,48,0.5)'; c.fillRect(110, 980, 220, 10);
        c.strokeStyle = '#1a2a6a'; c.lineWidth = 6.5; c.lineCap = 'round'; c.lineJoin = 'round';
        if (p > 0) { c.beginPath(); const n = Math.max(2, Math.floor(p * 140)); for (let i = 0; i <= n; i++) { const [u, v] = sigPt(i / 140); i ? c.lineTo(u * w, v * h) : c.moveTo(u * w, v * h); } c.stroke(); }
      } else {
        c.setLineDash([10, 9]); c.strokeStyle = 'rgba(40,30,22,0.45)'; c.lineWidth = 3; c.beginPath(); c.arc(w * 0.68, h * 0.8, 120, 0, 7); c.stroke(); c.setLineDash([]);
        c.fillStyle = 'rgba(40,42,48,0.5)'; c.fillRect(110, 940, 260, 10); c.fillRect(110, 970, 180, 10);
      }
    });
    tex.draw(sigP || 0); return tex;
  };
  const sigPt = (s) => [0.13 + 0.55 * s + 0.03 * Math.sin(s * 30) * (1 - s * 0.4), 0.8185 + 0.03 * Math.sin(s * 21) * (1 - s) - 0.022 * Math.sin(s * 8 + 1) + (s > 0.86 ? (s - 0.86) * 0.12 : 0)];
  const sealTex = () => K.canvasTex(512, 512, (c, w, h) => {
    const R = K.rng(41), col = '#8e2430'; c.translate(w / 2, h / 2);
    c.strokeStyle = col; c.fillStyle = col; c.lineWidth = 16; c.beginPath(); c.arc(0, 0, 236, 0, 7); c.stroke(); c.lineWidth = 5; c.beginPath(); c.arc(0, 0, 200, 0, 7); c.stroke();
    for (let i = 0; i < 28; i++) { const a = i / 28 * Math.PI * 2; c.beginPath(); c.arc(Math.cos(a) * 172, Math.sin(a) * 172, 6, 0, 7); c.fill(); }
    c.lineWidth = 9; c.beginPath(); c.moveTo(-110, -20); c.lineTo(0, -92); c.lineTo(110, -20); c.closePath(); c.stroke();
    for (const x of [-78, -26, 26, 78]) c.fillRect(x - 9, -10, 18, 100); c.fillRect(-120, 90, 240, 18); c.fillRect(-120, -22, 240, 10);
    for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + (i - 2) * 0.28; c.beginPath(); c.arc(Math.cos(a) * 150 * 0.0, 0, 0, 0, 0); } // sem estrelas: selo genérico
    c.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 320; i++) { c.globalAlpha = 0.5 + R() * 0.5; c.beginPath(); c.arc((R() - 0.5) * 480, (R() - 0.5) * 480, 1 + R() * 4, 0, 7); c.fill(); }
  });

  return {
    id: 'cemiterio-B08', name: 'B08 o escritório dos mapas', duration: DUR, fonts: ['400 150px "Anton"'],
    render: { samples: 40, shutter: 0.3, tone: 'neutral', exposure: 1.1, bloom: 0.3, bloomThreshold: 1.2, vignette: 0.12, grain: 0.012, fov: 36, near: 0.05, far: 900, background: '#10131f', shadows: true },

    build(S) {
      const { THREE, scene, camera } = S;
      const LP = window.QK, { PAL, B } = LP, MAT = LP.MAT;
      const C = (h) => new THREE.Color(h);
      const castAll = (o) => o.traverse((m) => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });
      const M4 = new THREE.Matrix4(), _p = new THREE.Vector3(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _s = new THREE.Vector3(), _fog = new THREE.Color();
      const inst = (geo, n, mat) => { const m = new THREE.InstancedMesh(geo, mat || MAT, n); m.castShadow = true; m.receiveShadow = true; m.frustumCulled = false; scene.add(m); return m; };
      const rng = K.rng(417);

      K.env(S, { top: '#8cb6e0', horizon: '#e6eef4', bottom: '#8c8070', intensity: 0.4, panels: [{ pos: [0, 6, 30], size: [30, 10], color: '#ffffff', power: 1.6 }] });
      const sun = K.sun(S, { pos: [30, 50, 30], target: [AX, 0, 0], color: '#fff2dc', power: 3.6, size: 80, soft: 1.2, mapSize: 4096, far: 260, normalBias: 0.03 });
      const skyL = K.skyLight(S, { color: '#b8d0ee', power: 0.9, size: 80, center: [AX, 0, 0], mapSize: 2048, spread: 0.9 });
      scene.fog = new THREE.Fog('#161a28', 40, 120);
      const sky = LP.sky(S, { top: '#10131f', mid: '#161a2a', low: '#1c2030', glowDir: [0.45, 0.8, 0.5], glowC: '#ffffff', glow: 0 });
      const LTc = {}; for (const z in LT) { const o = LT[z]; LTc[z] = Object.assign({}, o, { top: C(o.top), mid: C(o.mid), low: C(o.low), fog: C(o.fog), sun: C(o.sun), d: new THREE.Vector3(...o.dir).normalize() }); }
      const dipAt = (t) => { let d = 0; for (const j of J) d = Math.max(d, 1 - K.smooth(0, 0.55, Math.abs(t - j))); return d; };

      // ================================================= O: o escritório
      { const b = B(1);       // chão, parede, rodapé, mesa
        b.box(60, 0.3, 40, [0, -3.15, -4], '#2b1e17', { amt: 0.5, seg: 6 });
        b.box(60, 14, 0.4, [0, 4, -6.0], '#44575c', { amt: 0.35, seg: 8, segY: 3 });
        b.box(60, 4.2, 0.18, [0, -0.9, -5.78], '#2c2828', { amt: 0.4, seg: 6 }); b.box(60, 0.16, 0.26, [0, 1.25, -5.75], '#6a4a36', { amt: 0.4, seg: 6 });
        b.box(60, 0.25, 0.3, [0, 10.8, -5.75], '#5a4030', { amt: 0.4, seg: 6 });
        b.box(22, 0.3, 8.6, [0, -0.15, 0.2], [PAL.woodLight, '#5a3a28', '#6a4630'], { amt: 0.5, seg: 7 });
        for (const [x, z] of [[-10.2, -3.8], [10.2, -3.8], [-10.2, 4.1], [10.2, 4.1]]) b.box(0.6, 2.9, 0.6, [x, -1.6, z], PAL.wood, { amt: 0.4 });
        b.box(22.4, 0.14, 8.9, [0, -0.32, 0.2], '#3e2a1e', { amt: 0.4, seg: 4 });
        b.box(5.2, 0.05, 3.6, [-1.2, 0.03, 0.9], '#2e3a34', { amt: 0.5, seg: 3 });                  // mata de mesa verde sob o livro
        for (const [x, z, w, d, r] of [[-7.5, 2.5, 1.4, 1.9, 0.2], [-7.2, 2.7, 1.4, 1.9, -0.1], [6.8, -2.6, 1.5, 2.0, 0.12]]) b.box(w, 0.05, d, [x, 0.04, z], '#e8dcc0', { amt: 0.3, rot: [0, r, 0] });
        b.cyl(0.32, 0.38, 0.4, 8, [-6.8, 0.2, -2.0], '#1f2430', { amt: 0.3 }); b.cyl(0.18, 0.2, 0.18, 8, [-6.8, 0.48, -2.0], '#2b3d5a', { amt: 0.3 });   // tinteiro
        b.cyl(0.02, 0.02, 1.6, 5, [-6.4, 0.45, -1.4], '#d9d2c0', { rot: [0.1, 0, Math.PI / 2.2], amt: 0.3 });
        scene.add(b.mesh()); castAll(scene.children[scene.children.length - 1]); }
      { const b = B(2), r = K.rng(3), cols = ['#6e3a24', '#5a2e1e', '#3c3226', '#7a4a2a', '#2f3a2e', '#8a5a34', '#4a2430', '#6a5a40'];      // estante à esquerda
        b.box(5.2, 9.5, 0.9, [-12.5, 1.6, -5.2], '#3a281c', { amt: 0.35, seg: 4 });
        for (let row = 0; row < 5; row++) { let x = -14.8; const y0 = -2.6 + row * 1.9;
          b.box(5.2, 0.12, 0.95, [-12.5, y0 - 0.06, -5.0], '#5a3a28', { amt: 0.4, seg: 4 });
          while (x < -10.3) { const w = 0.14 + r() * 0.18, h = 1.0 + r() * 0.6; b.box(w, h, 0.62, [x + w / 2, y0 + h / 2, -4.95], cols[Math.floor(r() * cols.length)], { amt: 0.7 }); x += w + 0.015; } }
        const m = b.mesh(); castAll(m); scene.add(m); }
      // ---- luminária de mesa (copo da cúpula emissivo; a luz acende em "decidiu")
      const LAMP = [-4.6, 0, -2.4];
      const lampShadeMat = new THREE.MeshStandardMaterial({ color: '#2a5a3e', emissive: '#ffcf80', emissiveIntensity: 0, flatShading: true, roughness: 0.6, side: THREE.DoubleSide });
      { const b = B(4); b.cyl(0.55, 0.65, 0.16, 8, [LAMP[0], 0.08, LAMP[2]], '#b08a3c', { amt: 0.3 }); b.cyl(0.07, 0.07, 2.2, 6, [LAMP[0], 1.2, LAMP[2]], '#b08a3c', { amt: 0.3 });
        b.cyl(0.06, 0.06, 1.4, 6, [LAMP[0] + 0.55, 2.25, LAMP[2]], '#b08a3c', { rot: [0, 0, -1.0], amt: 0.3 });
        const m = b.mesh(); castAll(m); scene.add(m);
        const sh = new THREE.Mesh(new THREE.ConeGeometry(0.95, 0.8, 8, 1, true), lampShadeMat); sh.position.set(LAMP[0] + 1.1, 2.75, LAMP[2]); sh.rotation.z = 0.0; sh.castShadow = false; scene.add(sh);
        const bulb = new THREE.Mesh(new THREE.IcosahedronGeometry(0.18, 1), new THREE.MeshStandardMaterial({ color: '#000', emissive: '#fff0c0', emissiveIntensity: 0, flatShading: true })); bulb.position.set(LAMP[0] + 1.1, 2.55, LAMP[2]); scene.add(bulb); lampShadeMat.userData.bulb = bulb; }
      const lampSpot = new THREE.SpotLight('#ffd7a0', 0, 0, 0.95, 0.85, 1.6); lampSpot.position.set(LAMP[0] + 1.1, 2.5, LAMP[2]); lampSpot.target.position.set(-1.0, 0, 0.8); lampSpot.castShadow = true; lampSpot.shadow.mapSize.setScalar(2048); lampSpot.shadow.bias = -0.0005; scene.add(lampSpot, lampSpot.target);
      const lampFill = new THREE.PointLight('#ffc890', 0, 0, 2); lampFill.position.set(LAMP[0] + 1.6, 2.4, LAMP[2] + 0.6); scene.add(lampFill);
      const moonSpot = new THREE.SpotLight('#9fb6ff', 120, 0, 0.9, 0.9, 1.4); moonSpot.position.set(-9, 9, 9); moonSpot.target.position.set(0, 0, 0); moonSpot.castShadow = true; moonSpot.shadow.mapSize.setScalar(2048); scene.add(moonSpot, moonSpot.target);
      const wallSpot = new THREE.SpotLight('#ffd9a8', 0, 0, 0.7, 0.8, 1.5); wallSpot.position.set(0, 9.5, 5.0); wallSpot.target.position.set(0, 4.5, -5.7); wallSpot.castShadow = false; scene.add(wallSpot, wallSpot.target);
      // ---- livro aberto
      const BK = [-1.25, 0.3, 0.9];        // lombada
      { const b = B(5); b.box(4.9, 0.16, 3.5, [BK[0], 0.11, BK[2]], '#4a2a1a', { amt: 0.4, seg: 4 }); b.box(0.26, 0.2, 3.5, [BK[0], 0.15, BK[2]], '#3a1e12', { amt: 0.3 });
        b.box(2.3, 0.12, 3.2, [BK[0] - 1.17, 0.26, BK[2]], '#e2d0a0', { amt: 0.2 }); b.box(2.3, 0.14, 3.2, [BK[0] + 1.17, 0.27, BK[2]], '#e2d0a0', { amt: 0.2 });
        const m = b.mesh(); castAll(m); scene.add(m); }
      const lpTex = bookTex(false), rpTex = bookTex(true);
      const pg = (tex, x) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 3.1, 6, 1), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.92, side: THREE.DoubleSide })); m.rotation.x = -Math.PI / 2; m.position.set(BK[0] + x, 0.335, BK[2]); m.receiveShadow = true; scene.add(m); return m; };
      pg(lpTex, -1.16); pg(rpTex, 1.16);
      const flip = new THREE.Group(); { const m = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 3.1, 8, 1), new THREE.MeshStandardMaterial({ map: rpTex, roughness: 0.92, side: THREE.DoubleSide })); m.rotation.x = -Math.PI / 2; m.position.x = 1.16; m.castShadow = true; flip.add(m); flip.position.set(BK[0], 0.36, BK[2]); scene.add(flip); }
      // ---- mapa da mesa e lupa
      const DM = [4.0, 0.03, 0.9];
      { const m = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 3.35), new THREE.MeshStandardMaterial({ map: deskMapTex(), roughness: 0.9 })); m.rotation.set(-Math.PI / 2, 0, 0.05); m.position.set(DM[0], DM[1], DM[2]); m.receiveShadow = true; scene.add(m);
        const b = B(6); b.cyl(0.55, 0.55, 0.05, 14, [0, 0, 0], '#b08a3c', { amt: 0.3 }); const ring = b.mesh(); ring.position.set(DM[0] - 0.8, 0.5, DM[2] + 0.4); ring.rotation.set(0.0, 0, 0.0); castAll(ring); scene.add(ring);
        const gl = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.02, 14), new THREE.MeshStandardMaterial({ color: '#cfe8ff', transparent: true, opacity: 0.28, roughness: 0.1 })); gl.position.copy(ring.position); scene.add(gl);
        const hb = B(7); hb.cyl(0.05, 0.06, 1.1, 6, [0.55 + 0.45, 0, 0.35], '#4a2e22', { rot: [0, 0, 1.45], amt: 0.3 }); const hm = hb.mesh(); hm.position.copy(ring.position); hm.rotation.y = -0.4; castAll(hm); scene.add(hm); }
      // ---- mariposa ao redor da luminária + poeira na luz
      const moth = new THREE.Group(); { const b = B(8); b.ico(0.05, 0, [0, 0, 0], '#cfc6b0', { amt: 0.3, scale: [0.6, 0.6, 1.5] }); moth.add(b.mesh());
        const wm = new THREE.MeshStandardMaterial({ color: '#d8cfb8', roughness: 0.9, side: THREE.DoubleSide, flatShading: true });
        const wg = new THREE.BufferGeometry(); wg.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0.02, 0.28, 0, 0.14, 0.2, 0, -0.16], 3)); wg.computeVertexNormals();
        for (const s of [-1, 1]) { const w = new THREE.Group(); const m = new THREE.Mesh(wg, wm); m.scale.x = s; w.add(m); moth.add(w); moth.userData['w' + (s > 0 ? 'R' : 'L')] = w; } moth.scale.setScalar(1.5); scene.add(moth); }
      const dustG = (() => { const b = B(9); b.ico(0.018, 0, [0, 0, 0], '#fff0d0', { amt: 0.1 }); return b.geo(); })();
      const motes = inst(dustG, 60, new THREE.MeshBasicMaterial({ color: '#fff0d0', transparent: true, opacity: 0.55, depthWrite: false })); motes.castShadow = false;
      // ---- as três molduras na parede
      const papers = [], marks = [];
      FR.x.forEach((fx, i) => {
        const b = B(20 + i), bd = 0.15, w = FR.w, h = FR.h;
        b.box(w, bd, 0.14, [fx, FR.y + h / 2 - bd / 2, FR.z - 0.03], PAL.wood, { amt: 0.4 }); b.box(w, bd, 0.14, [fx, FR.y - h / 2 + bd / 2, FR.z - 0.03], PAL.wood, { amt: 0.4 });
        b.box(bd, h, 0.14, [fx - w / 2 + bd / 2, FR.y, FR.z - 0.03], PAL.wood, { amt: 0.4 }); b.box(bd, h, 0.14, [fx + w / 2 - bd / 2, FR.y, FR.z - 0.03], PAL.wood, { amt: 0.4 });
        b.box(w - 0.1, h - 0.1, 0.04, [fx, FR.y, FR.z - 0.06], '#cdbd98', { amt: 0.3 });
        b.box(0.9, 0.06, 0.1, [fx, FR.y + h / 2 + 0.35, FR.z + 0.05], '#b08a3c', { amt: 0.3 }); b.box(0.04, 0.3, 0.04, [fx, FR.y + h / 2 + 0.18, FR.z - 0.02], '#b08a3c', { amt: 0.3 });
        const fm = b.mesh(); castAll(fm); scene.add(fm);
        const pm = new THREE.Mesh(new THREE.PlaneGeometry(PW, PH), new THREE.MeshStandardMaterial({ map: mapTexture(11 + i * 2, { thinCross: i !== 1 }), roughness: 0.92, transparent: true, emissive: '#2a1e10', emissiveIntensity: 0.18 }));
        pm.position.set(fx, FR.y, FR.z); pm.receiveShadow = true; scene.add(pm); papers.push(pm);
      });
      const lightBar = new THREE.MeshStandardMaterial({ color: '#000', emissive: '#ffd9a0', emissiveIntensity: 0, flatShading: true });
      for (const fx of FR.x) { const m = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.08, 0.14), lightBar); m.position.set(fx, FR.y + FR.h / 2 + 0.36, FR.z + 0.05); scene.add(m); }
      // tinta escura grossa: cruz e Y desenhados (hastes crescendo a partir do início do traço)
      const ink = new THREE.MeshStandardMaterial({ color: '#1a0e08', roughness: 0.75, flatShading: true });
      const markG = new THREE.Group(); markG.position.set(FR.x[1], FR.y, FR.z + 0.012); scene.add(markG);
      for (const sg of SEGS) { const [x0, y0, x1, y1] = sg.s, L = Math.hypot(x1 - x0, y1 - y0), g = new THREE.Group(); g.position.set(x0, y0, 0); g.rotation.z = Math.atan2(y1 - y0, x1 - x0);
        const gm = new THREE.BoxGeometry(L + 0.07, 0.072, 0.014); gm.translate(L / 2, 0, 0); const m = new THREE.Mesh(gm, ink); m.castShadow = true; g.add(m); markG.add(g); marks.push({ m, t0: sg.t0, t1: sg.t1 }); }

      // ================================================= A: a vista de cima do bairro de hoje (low-poly)
      const aRoot = new THREE.Group(); scene.add(aRoot);
      { scene.add(LP.ground({ x0: AX - 190, x1: AX + 110, z0: -140, z1: 140, n: 90, m: 70, h: (x, z) => -0.2 + (K.hash(Math.round(x), Math.round(z)) - 0.5) * 0.05, col: (x, z) => (K.hash(Math.round(x / 8), Math.round(z / 8)) < 0.3 ? '#b6c98a' : '#d9cba2'), seed: 31 }));
        scene.add(LP.ground({ x0: AX + 108, x1: AX + 420, z0: -200, z1: 200, n: 40, m: 40, h: (x, z) => -1.2 + 0.18 * Math.sin(x * 0.4 + z * 0.3), col: (x, z, y) => (x < AX + 118 ? '#e9dcb4' : '#2e8f9c'), seed: 32 })); }
      const XL = [-100, -60, -22, 22, 60, 100], ZL = [-70, -42, -14, 14, 42, 70];
      const roadG = (() => { const b = B(33); b.box(1, 0.06, 1, [0, 0.03, 0], '#6a6f78', { amt: 0.2, shade: 0.04 }); return b.geo(); })();
      { const rI = inst(roadG, XL.length + ZL.length); let n = 0; for (const x of XL) { K.place(rI, n++, [AX + x, 0, 0], null, [4, 1, 150]); } for (const z of ZL) { K.place(rI, n++, [AX, 0, z], null, [240, 1, 4]); } rI.instanceMatrix.needsUpdate = true; rI.castShadow = false; }
      const hv = [PAL.facadeA, PAL.facadeB, PAL.facadeC, PAL.facadeD, '#e6b9b0', PAL.whitewash].map((c, i) => { const b = B(60 + i); b.box(1, 1, 1, [0, 0.5, 0], c, { amt: 0.5 }); b.cone(0.78, 0.4, 4, [0, 1.2, 0], i % 2 ? PAL.roof : PAL.roofDark, { rot: [0, Math.PI / 4, 0], scale: [1, 1, 0.9] }); return b.geo(); });
      const HS = []; { const r = K.rng(77);
        for (let bi = 0; bi < XL.length - 1; bi++) for (let bj = 0; bj < ZL.length - 1; bj++) {
          const cx = (XL[bi] + XL[bi + 1]) / 2, cz = (ZL[bj] + ZL[bj + 1]) / 2; if ((cx === 0 && cz === 0) || (cx === 41 && cz === 0) || (cx === -41 && cz === -28) || (cx === 41 && cz === -28)) continue;
          const x0 = XL[bi] + 4.5, x1 = XL[bi + 1] - 4.5, z0 = ZL[bj] + 4.5, z1 = ZL[bj + 1] - 4.5;
          for (let x = x0; x < x1 - 4; x += 7.4) for (let z = z0; z < z1 - 3.5; z += 7.8) { if (r() < 0.12) continue; HS.push({ x: x + 3 + (r() - 0.5) * 1.4, z: z + 3 + (r() - 0.5) * 1.4, w: 4.6 + r() * 1.8, h: 2.6 + r() * 3.0, d: 4.4 + r() * 1.8, v: Math.floor(r() * 6) }); } } }
      { const cnt = new Array(6).fill(0); HS.forEach((h) => cnt[h.v]++); const mI = hv.map((g, v) => inst(g, Math.max(1, cnt[v]))); const c2 = new Array(6).fill(0);
        for (const h of HS) { K.place(mI[h.v], c2[h.v]++, [AX + h.x, 0, h.z], null, [h.w, h.h, h.d]); } mI.forEach((m) => { m.instanceMatrix.needsUpdate = true; }); }
      // o estacionamento: retângulo cinza cheio de carros (24 vagas, a maioria ocupada)
      const LOT = { x: AX, z: 0, w: 34, d: 17 };
      { const b = B(40); b.box(LOT.w + 2, 0.08, LOT.d + 2, [LOT.x, 0.04, LOT.z], '#cfcac0', { amt: 0.2, shade: 0.05 }); b.box(LOT.w, 0.12, LOT.d, [LOT.x, 0.07, LOT.z], '#4b505b', { amt: 0.25, shade: 0.05 });
        for (const rz of [-4.35, 4.35]) for (let i = 0; i <= 12; i++) b.box(0.16, 0.02, 4.9, [LOT.x - 15.6 + i * 2.6, 0.14, LOT.z + rz], PAL.stripe, { amt: 0.05, shade: 0 });
        b.box(33, 0.02, 0.14, [LOT.x, 0.14, 0], PAL.stripe, { amt: 0.05, shade: 0 });
        const m = b.mesh(); m.receiveShadow = true; scene.add(m); }
      const carGeo = (c, seed) => { const cb = B(seed); cb.box(1.8, 0.7, 4.1, [0, 0.55, 0], c, { amt: 0.4 }); cb.box(1.6, 0.6, 2.2, [0, 1.15, -0.2], c, { amt: 0.4 }); cb.box(1.62, 0.45, 2.0, [0, 1.17, -0.2], '#2a3446', { amt: 0.2 });
        for (const [wx, wz] of [[-0.9, 1.3], [0.9, 1.3], [-0.9, -1.3], [0.9, -1.3]]) cb.cyl(0.34, 0.34, 0.25, 7, [wx, 0.34, wz], '#1a1a1e', { rot: [0, 0, Math.PI / 2], amt: 0.2 }); return cb.geo(); };
      { const cols = ['#b83a3a', '#d8dce4', '#3a5ab8', '#cfcfd6', '#4a4f5c', '#e0b040', '#2f8a5a', '#e8e8ea'], slots = [[], [], [], [], [], [], [], []];
        for (const [ri, rz] of [-4.35, 4.35].entries()) for (let i = 0; i < 12; i++) { if (K.hash(i, ri + 3) < 0.13) continue; const ci = Math.floor(K.hash(i * 2.1, ri + 9) * 8); slots[ci].push([LOT.x - 14.3 + i * 2.6 + (K.hash(i, ri) - 0.5) * 0.25, LOT.z + rz, ri ? Math.PI : 0]); }
        cols.forEach((c, ci) => { if (!slots[ci].length) return; const m = inst(carGeo(c, 90 + ci), slots[ci].length); slots[ci].forEach((s, k) => K.place(m, k, [s[0], 0.1, s[1]], [0, s[2], 0], 1.12)); m.instanceMatrix.needsUpdate = true; }); }
      // Pupileira (casarão amarelo) ao lado do lote; igreja; praça
      { const b = B(95), Y = '#e8c660', Yd = '#d9b24a';
        b.box(12, 6.2, 6.5, [0, 3.1, 0], [Y, Yd], { amt: 0.4 }); b.box(12.6, 0.4, 7.1, [0, 6.35, 0], '#f3ecdc', { amt: 0.3 });
        b.cone(8.6, 2.6, 4, [0, 7.8, 0], PAL.roof, { rot: [0, Math.PI / 4, 0], scale: [1.0, 1, 0.58] });
        for (const fx of [-4.6, -2.3, 0, 2.3, 4.6]) for (const fy of [1.8, 4.6]) { b.box(1.05, 1.5, 0.12, [fx, fy, 3.28], '#fbf4e4', { amt: 0.2 }); b.box(0.8, 1.25, 0.14, [fx, fy, 3.29], '#3a2a20', { amt: 0.2 }); }
        b.box(1.7, 2.9, 0.16, [0, 1.45, 3.3], '#4a2e22', { amt: 0.3 });
        const m = b.mesh(); m.position.set(AX + 41, 0, -1); m.rotation.y = -Math.PI / 2; castAll(m); scene.add(m); }
      { const b = B(96), W = '#f1e6cc';
        b.box(9, 6, 15, [0, 3, 0], W, { amt: 0.35 }); b.box(15, 6, 8, [0, 3, -1], W, { amt: 0.35 });
        b.cone(7.4, 4.4, 4, [0, 8.2, 0], PAL.roof, { rot: [0, Math.PI / 4, 0], scale: [0.62, 1, 1.0] }); b.cone(6.2, 3.8, 4, [0, 8.0, -1], PAL.roofDark, { rot: [0, Math.PI / 4, 0], scale: [1.0, 1, 0.62] });
        b.box(4, 11, 4, [0, 5.5, 9], W, { amt: 0.35 }); b.cone(3.2, 3.6, 4, [0, 12.8, 9], PAL.roof, { rot: [0, Math.PI / 4, 0] });
        b.box(0.4, 2.6, 0.4, [0, 16.0, 9], '#d9a441', { amt: 0.2 }); b.box(1.5, 0.4, 0.4, [0, 16.5, 9], '#d9a441', { amt: 0.2 });
        const m = b.mesh(); m.position.set(AX - 41, 0, -28); castAll(m); scene.add(m); }
      { const b = B(97); b.cyl(11, 11.4, 0.2, 18, [0, 0.1, 0], '#cfc08e', { amt: 0.3 }); b.cyl(8, 8.4, 0.24, 18, [0, 0.12, 0], '#b6c98a', { amt: 0.5 }); b.cyl(2.6, 2.8, 0.7, 12, [0, 0.4, 0], '#d9d2c0', { amt: 0.3 }); b.cyl(1.9, 1.9, 0.5, 12, [0, 0.8, 0], '#58b0bd', { amt: 0.3 }); b.cyl(0.4, 0.5, 2.0, 8, [0, 1.6, 0], '#d9d2c0', { amt: 0.3 });
        for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283, rr = 9.2; b.cyl(0.18, 0.22, 1.0, 5, [Math.cos(a) * rr, 0.7, Math.sin(a) * rr], PAL.trunk); b.ico(1.5, 1, [Math.cos(a) * rr, 2.2, Math.sin(a) * rr], ['#5d9160', '#74a857'], { amt: 0.5, jit: 0.15 }); }
        for (let i = 0; i < 6; i++) { const a = i / 6 * 6.283 + 0.26; b.box(1.6, 0.35, 0.5, [Math.cos(a) * 6, 0.35, Math.sin(a) * 6], PAL.woodLight, { rot: [0, -a, 0] }); }
        const m = b.mesh(); m.position.set(AX + 41, 0, -28); castAll(m); scene.add(m); }
      // mapa antigo sobre a vista de cima: a cruz cai no centro do estacionamento (escala 16,7 m por m do papel)
      const OK = 52 / PW, ovMat = new THREE.MeshBasicMaterial({ map: mapTexture(13, { mark: true, keepMark: true }), transparent: true, opacity: 0, depthWrite: false, fog: false });
      const ovMap = new THREE.Mesh(new THREE.PlaneGeometry(52, 72), ovMat); ovMap.rotation.x = -Math.PI / 2; ovMap.position.set(LOT.x - 0.55 * OK, 10, LOT.z + 1.05 * OK); ovMap.renderOrder = 5; scene.add(ovMap);
      // pino (o ponto) + anel
      const pin = new THREE.Group(); { const b = B(98); b.cone(0.9, 3.0, 8, [0, 1.5, 0], '#ff5a2a', { rot: [Math.PI, 0, 0], amt: 0.2 });
        const head = new THREE.Mesh(new THREE.IcosahedronGeometry(1.5, 1), new THREE.MeshStandardMaterial({ color: '#000', emissive: "#ff4a1a", emissiveIntensity: 1.5, flatShading: true })); head.position.y = 4.1; pin.add(head); pin.userData.head = head; pin.add(b.mesh()); pin.scale.setScalar(1.4); scene.add(pin); }
      const ringM = new THREE.Mesh(new THREE.RingGeometry(0.85, 1.0, 36), new THREE.MeshBasicMaterial({ color: '#ff7a3a', transparent: true, opacity: 0, depthWrite: false, fog: false })); ringM.rotation.x = -Math.PI / 2; scene.add(ringM);
      const pinLight = new THREE.PointLight('#ff6a3a', 0, 0, 2); scene.add(pinLight);
      // contorno do terreno (62–63,6)
      const edgeMat = new THREE.MeshStandardMaterial({ color: '#000', emissive: '#ffd24a', emissiveIntensity: 1.8, flatShading: true });
      const edges = [[0, -1], [1, 0], [0, 1], [-1, 0]].map(([dx, dz], i) => { const horiz = dx === 0, L = horiz ? LOT.w + 1.2 : LOT.d + 1.2; const m = new THREE.Mesh(new THREE.BoxGeometry(L, 0.18, 0.5), edgeMat); const g = new THREE.Group(); m.position.x = L / 2; g.add(m); g.rotation.y = horiz ? 0 : Math.PI / 2;
        g.userData = { L, i, ox: horiz ? -(LOT.w + 1.2) / 2 : (dx > 0 ? (LOT.w + 1.2) / 2 : -(LOT.w + 1.2) / 2), oz: dz !== 0 ? dz * (LOT.d + 1.2) / 2 : -(LOT.d + 1.2) / 2 }; scene.add(g); return g; });

      // ================================================= D: a mesa do documento
      const dDoc1 = docTex(1, 0), dDoc2 = docTex(2, 0), dSeal = sealTex();
      const D1 = [DX - 1.9, 0.065, 0.2], D2 = [DX + 2.4, 0.07, -0.2], DWd = 4.2, DHt = 5.8;
      { const b = B(50); b.box(30, 0.3, 18, [DX, -0.15, 0], [PAL.woodLight, '#5a3a28', '#6a4630'], { amt: 0.5, seg: 8 }); b.box(16, 0.05, 9, [DX + 0.5, 0.02, 0], '#2e3a34', { amt: 0.5, seg: 4 });
        b.cyl(0.4, 0.46, 0.5, 8, [DX - 7.8, 0.25, -3.2], '#1f2430', { amt: 0.3 }); b.cyl(0.2, 0.22, 0.2, 8, [DX - 7.8, 0.6, -3.2], '#2b3d5a', { amt: 0.3 });
        b.box(1.4, 0.7, 1.0, [DX + 8.2, 0.35, -3.0], '#b08a3c', { amt: 0.3 }); b.box(2.4, 0.07, 3.3, [DX + 6.3, 0.05, 2.6], '#e8dcc0', { amt: 0.3, rot: [0, 0.3, 0] });
        const m = b.mesh(); castAll(m); scene.add(m); }
      const mkDoc = (tex, p, ry) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(DWd, DHt), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9 })); m.rotation.set(-Math.PI / 2, 0, ry); m.position.set(...p); m.receiveShadow = true; m.castShadow = true; scene.add(m); return m; };
      const doc1 = mkDoc(dDoc1, D1, 0.04), doc2 = mkDoc(dDoc2, D2, -0.03);
      const sealM = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 1.7), new THREE.MeshStandardMaterial({ map: dSeal, transparent: true, roughness: 0.8, opacity: 0.0, emissive: '#3a0a10', emissiveIntensity: 0.1 })); sealM.rotation.set(-Math.PI / 2, 0, -0.03); scene.add(sealM);
      const sealXZ = [D2[0] + (0.68 - 0.5) * DWd * Math.cos(-0.03) + 0, D2[2] + (0.8 - 0.5) * DHt];
      sealM.position.set(sealXZ[0], D2[1] + 0.012, sealXZ[1]);
      const pen = new THREE.Group(); { const b = B(51); b.cyl(0.07, 0.085, 2.0, 7, [0, 1.15, 0], '#1b2a5a', { amt: 0.3 }); b.cyl(0.075, 0.075, 0.14, 7, [0, 0.62, 0], '#c9a24a', { amt: 0.3 }); b.cone(0.07, 0.3, 6, [0, 0.15, 0], '#d9d2c0', { rot: [Math.PI, 0, 0], amt: 0.3 }); b.cyl(0.02, 0.02, 0.2, 5, [0, 2.2, 0], '#c9a24a');
        const m = b.mesh(); m.castShadow = true; pen.add(m); pen.rotation.x = 0.75; pen.userData.m = m; scene.add(pen); }
      const stampG = new THREE.Group(); { const b = B(52); b.cyl(0.38, 0.44, 0.9, 8, [0, 1.3, 0], '#4a2e22', { amt: 0.3 }); b.cyl(0.8, 0.85, 0.34, 12, [0, 0.55, 0], '#2a2a30', { amt: 0.3 }); b.cyl(0.85, 0.85, 0.12, 14, [0, 0.32, 0], '#8e2430', { amt: 0.2 });
        const m = b.mesh(); m.castShadow = true; stampG.add(m); scene.add(stampG); }
      const deskLamp = new THREE.SpotLight('#ffd7a0', 0, 0, 0.8, 0.85, 1.5); deskLamp.position.set(DX - 6, 8, 2); deskLamp.target.position.set(DX + 0.4, 0, 0.3); deskLamp.castShadow = true; deskLamp.shadow.mapSize.setScalar(2048); deskLamp.shadow.bias = -0.0005; scene.add(deskLamp, deskLamp.target);

      const P = {}; for (const z of ['O', 'A', 'D']) { P[z] = K.mpath(CAM[z]); P[z + 'A'] = K.mpath(CAM[z + 'A']); }
      const S2 = { fogHex: '#161a28', dip: 0, dipHex: DIPC[0] };
      let lastSig = -1;
      return {
        update(t) {
          const z = zoneOf(t), dip = dipAt(t), l = LTc[z], c0 = CENTER[z];
          const p = P[z](t), a = P[z + 'A'](t);
          K.look(camera, p, a, FOV[z]); K.focus(camera, a, APER[z]); sky.position.copy(camera.position);
          sun.target.position.set(c0[0], c0[1], c0[2]); sun.position.set(c0[0] + l.d.x * 70, c0[1] + l.d.y * 70, c0[2] + l.d.z * 70); sun.color.copy(l.sun); sun.intensity = l.pow; sun.visible = l.pow > 0;
          skyL.target.position.set(c0[0], c0[1], c0[2]); skyL.intensity = l.sky; skyL.visible = l.sky > 0; scene.environmentIntensity = l.env;
          const u = sky.material.uniforms; u.top.value.copy(l.top); u.mid.value.copy(l.mid); u.low.value.copy(l.low); u.gd.value.copy(l.d); u.gc.value.copy(l.sun); u.gk.value = l.glow;
          _fog.copy(l.fog); scene.fog.color.copy(_fog); const fr = FOGR[z]; scene.fog.near = fr[0] * (1 - 0.9 * dip); scene.fog.far = fr[1] * (1 - 0.8 * dip);
          S2.fogHex = '#' + _fog.getHexString(); S2.dip = dip; S2.dipHex = DIPC[t < (J[0] + J[1]) / 2 ? 0 : 1];
          const inO = z === 'O', inA = z === 'A', inD = z === 'D';
          // ---- O: luminária (acende em "decidiu" com duas piscadas), luz de parede (molduras) e luz da lua
          const lk = t < T.lamp ? 0 : (t < T.lamp + 0.1 ? 1 : t < T.lamp + 0.2 ? 0.25 : t < T.lamp + 0.32 ? 1 : 1);
          const wk = K.smooth(T.wallLights, T.wallLights + 0.9, t);
          lampShadeMat.emissiveIntensity = 1.6 * lk; lampShadeMat.userData.bulb.material.emissiveIntensity = 6 * lk;
          lampSpot.intensity = inO ? 150 * lk : 0; lampFill.intensity = inO ? 5 * lk : 0; moonSpot.intensity = inO ? 150 * (1 - 0.5 * lk) : 0; wallSpot.intensity = inO ? 520 * wk : 0; lightBar.emissiveIntensity = 1.8 * wk;
          lampSpot.visible = lampFill.visible = moonSpot.visible = wallSpot.visible = inO;
          // mariposa
          { const ang = t * 3.1, r = 0.7 + 0.25 * Math.sin(t * 1.3), cx = LAMP[0] + 1.1, cz = LAMP[2]; moth.position.set(cx + Math.cos(ang) * r, 2.7 + 0.28 * Math.sin(t * 2.2) + 0.2 * Math.sin(ang * 2), cz + Math.sin(ang) * r); moth.rotation.y = -ang + Math.PI; const fl = Math.sin(t * 46) * 0.85; moth.userData.wR.rotation.z = fl; moth.userData.wL.rotation.z = -fl; moth.visible = inO && t < 30; }
          // poeira na luz da luminária
          { let n = 0; for (let i = 0; i < 60; i++) { const x = LAMP[0] + 1.1 + (K.hash(i, 1) - 0.3) * 5 + Math.sin(t * 0.3 + i) * 0.3, y = 0.3 + ((K.hash(i, 2) * 2.4 + t * 0.1) % 2.6), zz = LAMP[2] + (K.hash(i, 3) - 0.2) * 4; _p.set(x, y, zz); _q.identity(); _s.setScalar(inO && t > T.lamp ? 1 : 0.001); M4.compose(_p, _q, _s); motes.setMatrixAt(n++, M4); } motes.instanceMatrix.needsUpdate = true; motes.visible = inO; }
          // página do livro vira em "livro"
          { const k = K.ease.inOut(K.seg(t, T.page, T.pageEnd)); flip.rotation.z = -Math.PI * k; flip.position.y = 0.36 + Math.sin(Math.PI * k) * 0.55; flip.position.x = BK[0] - 0.02 * Math.sin(Math.PI * k); }
          // cruz e Y: hastes crescem
          for (const m of marks) { const k = K.ease.out(K.seg(t, m.t0, m.t1)); m.m.scale.x = Math.max(0.0001, k); m.m.visible = k > 0.001; }
          // três mapas: os dos lados deslizam para o do meio em transparência; a cruz alinha
          { const k = K.ease.inOut(K.seg(t, T.slide, T.slide + 2.3)), k2 = K.ease.inOut(K.seg(t, T.slide + 0.45, T.slide + 2.6));
            papers[0].position.set(K.lerp(FR.x[0], FR.x[1], k), FR.y, FR.z + 0.02 + 0.015 * k); papers[0].material.opacity = K.lerp(1, 0.58, k);
            papers[2].position.set(K.lerp(FR.x[2], FR.x[1], k2), FR.y, FR.z + 0.035 + 0.015 * k2); papers[2].material.opacity = K.lerp(1, 0.58, k2);
            papers[0].visible = papers[2].visible = inO; }
          // ---- A: mapa antigo funde na vista de cima; pino e anel; contorno do terreno
          { const fade = t < 49.9 ? 0.85 : t < 50.6 ? K.lerp(0.85, 0.5, K.seg(t, 49.9, 50.6)) : (0.5 * (1 - K.smooth(50.9, 52.8, t))) * (1 + 0.25 * Math.sin(t * 40) * (t < 51.2 ? 1 : 0));
            ovMat.opacity = inA ? Math.max(0, fade) : 0; ovMap.visible = inA && ovMat.opacity > 0.002; ovMap.position.y = 10 + 14 * K.smooth(49.0, 52.8, t);
            // pino: aparece em 51,4 sobre o ponto; igreja 52,3; praça 53,2; volta e cai em "Caiu" (54,56)
            const kx = K.track([[51.4, 0, 'linear'], [52.0, 0, 'linear'], [52.5, -41, 'inOut'], [53.0, -41, 'linear'], [53.55, 41, 'inOut'], [54.0, 41, 'linear'], [54.35, 0, 'inOut']])(t), kz = K.track([[51.4, 0], [52.0, 0, 'linear'], [52.5, -28, 'inOut'], [53.0, -28, 'linear'], [53.55, -28, 'inOut'], [54.0, -28, 'linear'], [54.35, 0, 'inOut']])(t);
            const drop = K.clamp((t - 54.2) / 0.38), fall = drop * drop;
            const hover = t < 54.2 ? 16 + Math.sin(t * 4.2) * 0.8 + (t > 52.3 && t < 52.95 ? Math.sin(t * 40) * 0.6 : 0) : K.lerp(16, 0, fall);
            const bounce = t > 54.58 ? Math.abs(Math.sin((t - 54.58) * 9)) * 2.4 * Math.exp(-(t - 54.58) * 4.2) : 0;
            const sc = K.ease.outBack(K.clamp((t - 51.4) / 0.4), 2.4);
            pin.visible = inA && t > 51.38; pin.position.set(AX + kx, hover + bounce, kz); pin.scale.setScalar(Math.max(0.001, 1.5 * sc));
            const blink = t > 56.6 && t < 61.8 ? 0.5 + 0.5 * Math.cos((t - 56.7) * Math.PI * 2 / 0.95) : (t >= 54.58 ? 1 : 0.4);
            pin.userData.head.material.emissiveIntensity = 0.6 + 1.6 * blink;
            const rk = t > 54.55 ? ((t - 54.55) % 0.95) / 0.95 : 0; ringM.visible = inA && t > 54.55 && t < 62; ringM.position.set(AX, 0.22, 0); ringM.scale.setScalar(1 + (t < 56.6 ? K.clamp((t - 54.55) / 1.2) * 9 : rk * 11)); ringM.material.opacity = t < 56.6 ? 0.8 * (1 - K.clamp((t - 54.55) / 1.4)) : 0.7 * (1 - rk) * blink;
            pinLight.position.set(AX + kx, 6, kz + 0.5); pinLight.intensity = inA && t > 54.5 ? 120 * (0.3 + 0.7 * blink) : 0; pinLight.visible = inA;
            for (const g of edges) { const k = K.ease.inOut(K.seg(t, 61.9 + g.userData.i * 0.35, 62.6 + g.userData.i * 0.35)); g.visible = inA && k > 0.001; g.position.set(AX + g.userData.ox, 0.2, g.userData.oz); g.children[0].scale.x = Math.max(0.001, k); } }
          // ---- D: documento 1 (assinatura), documento 2 desliza, carimbo bate em "liberou"
          { const sp = K.seg(t, T.sign, T.signEnd), q = Math.round(sp * 150); if (inD && q !== lastSig) { lastSig = q; dDoc1.draw(sp); }
            const ks = K.ease.out(K.seg(t, T.doc2, T.doc2 + 1.0)); doc2.position.set(K.lerp(DX + 10, D2[0], ks), D2[1] + Math.sin(Math.PI * ks) * 0.5, D2[2]); doc2.rotation.z = -0.03 + (1 - ks) * 0.2;
            const sx = doc2.position.x + (0.68 - 0.5) * DWd, sz2 = D2[2] + (0.8 - 0.5) * DHt;
            // caneta: chega, escreve (a ponta segue a assinatura), levanta e sai
            const [su, sv] = sigPt(K.clamp(sp)), wx = D1[0] + (su - 0.5) * DWd, wz = D1[2] + (sv - 0.5) * DHt;
            const penIn = K.ease.out(K.seg(t, 66.7, 68.1)), penOut = K.ease.inOut(K.seg(t, T.signEnd + 0.1, T.signEnd + 0.9));
            pen.position.set(K.lerp(wx + 3.0, wx, penIn) + 3.5 * penOut, 0.07 + (1 - penIn) * 1.2 + 1.6 * penOut + (sp > 0 && sp < 1 ? Math.abs(Math.sin(t * 22)) * 0.012 : 0), K.lerp(wz - 0.6, wz, penIn));
            pen.visible = inD && t < T.signEnd + 1.1;
            const kd = K.ease.inOut(K.seg(t, T.stamp - 0.5, T.stamp - 0.02)), ku = K.ease.out(K.seg(t, T.stamp + 0.12, T.stamp + 0.75));
            stampG.position.set(sx, 0.1 + 3.6 * (1 - kd) * (1 - 0) + 3.4 * ku + (t > T.stamp - 1.6 && t < T.stamp - 0.5 ? K.ease.inOut(K.seg(t, T.stamp - 1.6, T.stamp - 0.5)) * 0 : 0), sz2); stampG.visible = inD && t > T.stamp - 2.2 && t < T.stamp + 1.2;
            stampG.position.y = t < T.stamp - 0.5 ? 3.9 : 0.1 + 3.8 * (1 - kd) + 3.7 * ku;
            const sk = K.ease.outBack(K.clamp((t - T.stamp) / 0.22), 2.0); sealM.visible = inD && t >= T.stamp; sealM.scale.setScalar(Math.max(0.001, sk)); sealM.position.set(sx, doc2.position.y + 0.013, sz2); sealM.material.opacity = 0.93; sealM.rotation.z = doc2.rotation.z;
            deskLamp.intensity = inD ? 420 : 0; deskLamp.visible = inD; }
        },
        overlay(ctx, t, W, H) {
          if (S2.dip > 0.002) { ctx.globalAlpha = 0.96 * S2.dip; ctx.fillStyle = S2.dipHex; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }
          const fs = Math.round(H * 0.05); ctx.font = `400 ${fs}px "Anton"`; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
          const tags = [[3.4, 7.6, 'SILVANA OLIVIERI, PESQUISADORA DA UFBA'], [56.0, 62.2, 'ESTACIONAMENTO DA PUPILEIRA']];
          for (const [t0, t1, txt] of tags) { if (t < t0 || t > t1) continue; const k = K.clamp((t - t0) / 0.5) * (1 - K.clamp((t - (t1 - 0.5)) / 0.5)), e = 1 - (1 - k) * (1 - k);
            ctx.globalAlpha = e; ctx.shadowColor = 'rgba(0,0,0,0.8)'; ctx.shadowBlur = fs * 0.35; ctx.shadowOffsetY = fs * 0.05; ctx.fillStyle = '#fff4dc'; ctx.fillText(txt, W / 2, H * 0.9 + (1 - e) * fs * 0.3); }
          ctx.globalAlpha = 1; ctx.shadowBlur = 0;
        },
      };
    },

    sound(k) {
      const EV = []; window.__events = EV;
      const ev = (t, kind, note, o = {}) => EV.push(Object.assign({ t: +t.toFixed(2), kind, reason: `scene:B08@${t.toFixed(2)}`, note }, o));
      window.__leito = 'a quiet office at night, faint room tone with a distant clock ticking';
      window.__leitoEnv = [[0, 0.35, 0], [4.8, 0.3, 0], [17.3, 0.22, 0], [30.3, 0.22, 0], [36.5, 0.1, 1], [40.5, 0.1, 1], [43, 0.25, 0], [48.5, 0.3, 0], [49.4, 0.5, 0], [56.6, 0.35, 0], [61.7, 0.25, 0], [66.0, 0.25, 0], [67.0, 0.18, 0], [DUR, 0.15, 0]];
      // ambiente de fundo baixo no bloco inteiro (nunca silêncio digital)
      k.noise(0, { dur: DUR, color: 'brown', filter: 'lowpass', f: 240, a: 0.8, hold: DUR - 1.6, gain: 0.14, bus: 'amb' });
      k.noise(0, { dur: 16, color: 'pink', filter: 'lowpass', f: 900, a: 1.2, hold: 12, gain: 0.03, bus: 'amb' });
      k.noise(48.8, { dur: 18, color: 'pink', filter: 'lowpass', f: 1400, a: 1.5, hold: 14, gain: 0.05, bus: 'amb' });
      ev(0.1, 'ambient', 'escritório silencioso à noite, relógio ao longe', { som: 'a quiet office at night with a distant wall clock ticking and soft room tone', som_dur: 16, som_inicio: true });
      // mariposa e luminária
      for (let i = 0; i < 9; i++) k.play('flap', 0.4 + i * 0.45, { gain: 0.1, pan: -0.5 + (i % 3) * 0.3 });
      k.play('click', T0(4.9), { gain: 0.7 }); k.play('ding', 4.96, { gain: 0.18, f: 'E6' }); ev(4.92, 'click', 'luminária acende com dois estalos', { som: 'sint' });
      // livro: página vira
      k.play('paper', 8.45, { gain: 0.8, dur: 0.9 }); ev(8.5, 'paper', 'página grossa do livro antigo vira', { som: 'sint' });
      k.play('swish', 18.2, { gain: 0.25, dur: 0.9 }); k.play('paper', 18.4, { gain: 0.4, dur: 1.2 }); ev(18.4, 'paper', 'o livro e o mapa deslizam sobre a mesa', { som: 'sint' });
      // molduras: luzes de quadro acendem, papel
      k.play('click', 22.0, { gain: 0.45, pan: -0.4 }); k.play('click', 22.25, { gain: 0.45, pan: 0 }); k.play('click', 22.5, { gain: 0.45, pan: 0.4 });
      k.play('paper', 22.9, { gain: 0.6, dur: 1.3 }); ev(22.9, 'paper', 'papel grosso do mapa na moldura', { som: 'sint' });
      // zoom: tinta
      k.play('stroke', T.cross, { gain: 0.6, dur: 0.45 }); k.play('stroke', T.cross + 0.45, { gain: 0.5, dur: 0.33 }); ev(30.5, 'stroke', 'pena traça a cruz no mapa', { som: 'sint' });
      k.play('stroke', 32.35, { gain: 0.6, dur: 0.27 }); k.play('stroke', 32.55, { gain: 0.5, dur: 0.25 }); k.play('stroke', 32.78, { gain: 0.5, dur: 0.27 }); ev(32.35, 'stroke', 'pena traça o Y no mapa', { som: 'sint' });
      k.play('tock', 33.1, { gain: 0.5, f: 520 }); ev(33.1, 'tock', 'toque leve no fim do Y', { som: 'sint' });
      // três mapas deslizam
      for (const [t, g] of [[44.2, 0.55], [45.0, 0.5], [46.1, 0.6]]) { k.play('paper', t, { gain: g, dur: 0.7 }); k.play('thud', t + 0.5, { gain: 0.18, f: 120 }); ev(t, 'paper', 'camada de papel assenta sobre a moldura', { som: 'sint' }); }
      // mapa se funde no satélite
      k.play('whoosh', 48.45, { gain: 0.45, dur: 0.8 }); ev(48.45, 'whoosh', 'o mapa enche o quadro e abre na vista de cima', { som: 'sint' });
      k.play('buzz', 50.5, { gain: 0.3, dur: 0.4, f: 190 }); k.play('glitch', 50.52, { gain: 0.3 }); ev(50.52, 'buzz', 'zumbido digital curto em "satélite"', { som: 'sint' });
      ev(51.0, 'ambient', 'bairro visto de cima, vento fino e cidade ao longe', { som: 'a faint wind high above a neighbourhood with distant city hum', som_dur: 14, som_inicio: true });
      k.play('pop', 51.45, { gain: 0.4, f: 700 }); k.play('tick', 52.5, { gain: 0.3, f: 1500 }); k.play('tick', 53.5, { gain: 0.3, f: 1500 });
      // "Caiu"
      k.play('thud', T.caiu, { gain: 1.0, f: 78 }); k.play('impact', T.caiu, { gain: 0.35 }); ev(T.caiu, 'thud', 'baque curto do ponto caindo no estacionamento', { som: 'sint' });
      // pulsos baixos a cada piscada
      for (let i = 0; i < 5; i++) { const t = +(56.7 + i * 0.95).toFixed(2); k.play('thud', t, { gain: 0.35, f: 58 }); if (i < 3) ev(t, 'thud', 'pulso grave baixo do ponto que pisca', { som: 'sint' }); }
      k.play('ding', 62.0, { gain: 0.12, f: 'A5' });
      // documento: caneta, papel, carimbo
      k.play('whoosh', 66.1, { gain: 0.4, dur: 0.7 }); ev(66.1, 'whoosh', 'corte para a mesa do documento', { som: 'sint' });
      ev(66.6, 'ambient', 'mesa de escritório, sala silenciosa com ruído leve', { som: 'a quiet office desk with faint room tone and soft ticking', som_dur: 7, som_inicio: true });
      k.play('stroke', T.sign, { gain: 0.65, dur: 1.4 }); ev(T.sign, 'stroke', 'caneta tinteiro assina o documento', { som: 'sint' });
      k.play('paper', T.doc2, { gain: 0.6, dur: 0.9 }); ev(T.doc2, 'paper', 'segundo papel desliza sobre a mesa', { som: 'sint' });
      k.play('stamp', T.stamp, { gain: 1.0 }); k.play('thud', T.stamp, { gain: 0.5, f: 90 }); ev(T.stamp, 'stamp', 'carimbo do selo bate no papel em "liberou"', { som: 'sint' });
      k.play('paper', 72.9, { gain: 0.25, dur: 0.4 });
      function T0(x) { return x; }
    },
  };
})());
