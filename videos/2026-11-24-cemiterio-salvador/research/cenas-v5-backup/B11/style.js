// B11 — cenas 56–62 do mapa (88,8 s; o cartão 55 é o CP7). O arquivo. Início do bloco = 589,6 s.
// A (0–21,2): sala de arquivo de dia; porta pesada abre (0,3–1,7), onze volumes na estante (pulsam um a um em "onze volumes" 1,7–3,5), travelling até as três molduras (Banguê no meio, 6,7–7,4);
//   esquife carregado por duas silhuetas (plano médio lateral, 8,5–18,2) sai pela porta lateral rumo ao terreno (respiro 18,2–21,2: a câmera segue atrás deles ao ar livre).
// Z (21,2–88,8): sala de leitura à luz de lâmpada, mesa comprida com três estações; a câmera viaja pela mesa sem corte.
//   livro: página de registro com colunas, pena em "nome"(22,6) "etnia"(23,2) "viagem"(24,6) "dono"(26,6) "custou"(27,6), câmera corre pelas colunas, canto das marcas (31,8–33,5; respiro 33,9–39,9);
//   páginas viram cada vez mais rápido (40,2–56), contador até "80 mil" (43,3), "80 A 100 MIL" (54,3); respiro 56,3–60,3 desliza ao certificado;
//   certificado genérico e pilha de livros: o livro fecha em "guardados" (71,72), selo genérico (72,1); em 74,3 a câmera desliza ao mapa: a cruz esmaece em "apagando" (82,5) e o traço do Campo Santo fica forte; respiro 84,8–88,8 com o mapa sozinho.
// Gatilhos de words.json. Sem Math.random/Date.
window.PRELOAD = [
  new Promise((res) => { const s = document.createElement('script'); s.src = './qkit.js'; s.onload = res; s.onerror = res; document.head.appendChild(s); }),
  new Promise((res) => { const im = new Image(); im.onload = () => { window.__livro = im; res(); }; im.onerror = () => res(); im.src = './livro.jpg'; }),
];

window.STYLE = window.registerStyle((() => {
  const DUR = 88.8;
  const J = 21.2, ZX = 300;
  const DIPC = '#1c130d';
  const zoneOf = (t) => (t < J ? 'A' : 'Z');
  // estações da mesa (x do mundo)
  const SB = ZX, SC = ZX + 15, SM = ZX + 30;
  // ---- A: gatilhos
  const DOOR = [0.2, 1.4];
  const VOL = 1.7;                         // onze volumes: um a cada 0,16 s
  const WALK0 = 8.5, WSPD = 1.6, WX0 = 2.5, WZ = 0.8;
  const carrierX = (t) => WX0 + WSPD * (t - WALK0);
  // ---- Z: colunas da página (u em metros a partir da lombada, página 5,2 x 3,4)
  const PW = 5.2, PD = 3.4;
  const COLS = [['NOME', 0.25, 1.15, 22.6], ['ETNIA', 1.15, 2.05, 23.2], ['VIAGEM', 2.05, 2.95, 24.6], ['DONO', 2.95, 3.85, 26.6], ['CUSTO', 3.85, 4.55, 27.6], ['MARCAS', 4.55, 5.1, 31.8]];
  const PEN = K.track([[21.0, [SB + 0.2, 1.7, -0.5]], [22.4, [SB + 0.7, 0.95, -1.3], 'out'], [22.9, [SB + 0.7, 0.76, -1.3], 'linear'], [23.1, [SB + 1.6, 0.76, -1.3], 'inOut'], [24.4, [SB + 2.5, 0.76, -1.3], 'inOut'], [26.4, [SB + 3.4, 0.76, -1.3], 'inOut'], [27.4, [SB + 4.2, 0.76, -1.3], 'inOut'], [28.6, [SB + 4.4, 0.95, 0.6], 'inOut'], [30.0, [SB + 4.8, 0.9, 0.0], 'inOut'], [31.6, [SB + 4.8, 0.76, -1.2], 'inOut'], [33.6, [SB + 4.8, 0.76, 0.4], 'inOut'], [34.8, [SB + 6.5, 2.4, 0.4], 'inOut']]);
  // virada de páginas cada vez mais rápida
  const FLIPS = []; { let t = 40.2, d = 0.95; for (let i = 0; i < 46; i++) { FLIPS.push({ t0: +t.toFixed(3), d }); t += Math.max(0.11, d * 0.55); d = Math.max(0.24, d * 0.9); if (t > 56.0) break; } }
  const fmtN = (n) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  const CLOSE = 71.5;

  // câmeras
  const CAMA = K.mpath([[0, [0.0, 1.7, 19.0]], [1.7, [0.0, 1.8, 10.5]], [3.4, [0.5, 1.9, 3.4]], [5.4, [3.6, 2.2, 3.8]], [7.4, [9.8, 2.6, 5.8]], [8.5, [5.8, 1.7, 6.4]], [11.0, [9.5, 1.7, 6.0]], [14.0, [14.3, 1.7, 5.8]], [16.4, [16.0, 1.6, 6.8]],
    [18.0, [16.0, 1.6, 6.2]], [19.5, [15.8, 1.55, 5.0]], [J, [15.8, 1.5, 3.4]]]);
  const AIMA = K.mpath([[0, [0.0, 2.1, -4]], [1.7, [0.3, 2.1, -5.3]], [3.4, [0.4, 2.1, -5.3]], [5.4, [6.0, 2.5, -5.5]], [7.4, [10.0, 2.8, -5.7]], [8.5, [3.9, 1.2, WZ]], [11.0, [7.7, 1.2, WZ]], [14.0, [12.5, 1.2, WZ]], [16.4, [17.8, 1.3, 1.2]],
    [18.0, [20.5, 1.3, 0.9]], [19.5, [23.0, 1.3, 0.9]], [J, [26.5, 1.3, 0.9]]]);
  const FOVA = K.track([[0, 40], [3.4, 38], [7.4, 34], [8.5, 36], [J, 38]]);
  const PY = 0.7;
  const CAMZ = K.mpath([[J, [SB + 0.0, 3.6, 4.2]], [22.6, [SB + 0.6, 2.7, 2.9]], [24.0, [SB + 1.6, 2.7, 2.9]], [26.0, [SB + 2.9, 2.7, 2.9]], [27.6, [SB + 3.9, 2.7, 2.9]], [29.2, [SB + 3.4, 3.3, 3.8]], [31.0, [SB + 4.3, 2.0, 2.6]], [33.5, [SB + 4.0, 1.6, 2.0]], [36.5, [SB + 4.5, 1.55, 1.3]], [39.8, [SB + 3.9, 1.5, 1.7]],
    [41.5, [SB + 1.0, 5.2, 6.0]], [48.0, [SB + 0.4, 5.6, 5.2]], [56.3, [SB + 0.9, 4.8, 5.0]], [58.4, [SC - 6.5, 4.2, 6.6]], [60.4, [SC - 2.2, 3.8, 6.0]], [64.0, [SC - 0.4, 3.9, 6.2]], [68.0, [SC + 0.2, 3.7, 5.4]], [70.4, [SC + 0.6, 3.3, 4.6]], [72.5, [SC + 1.0, 3.9, 5.0]],
    [74.3, [SC + 2.0, 3.8, 5.8]], [76.5, [SM - 3.5, 4.2, 5.0]], [78.5, [SM - 1.0, 3.8, 3.8]], [81.0, [SM - 1.4, 2.4, 2.4]], [82.6, [SM - 1.5, 1.9, 1.6]], [84.8, [SM - 1.4, 2.7, 2.7]], [DUR, [SM - 0.4, 5.2, 5.6]]]);
  const AIMZ = K.mpath([[J, [SB + 0.6, PY, -0.6]], [22.6, [SB + 0.6, PY, -0.9]], [24.0, [SB + 1.6, PY, -0.9]], [26.0, [SB + 2.9, PY, -0.9]], [27.6, [SB + 3.9, PY, -0.9]], [29.2, [SB + 2.8, PY, 0]], [31.0, [SB + 4.6, PY, 0.2]], [33.5, [SB + 4.8, PY, 0.2]], [36.5, [SB + 4.8, PY, 0.5]], [39.8, [SB + 4.6, PY, -0.2]],
    [41.5, [SB + 0.0, 0.5, 0.0]], [48.0, [SB + 0.0, 0.5, 0.0]], [56.3, [SB + 0.0, 0.5, 0.0]], [58.4, [SC - 2.0, 2.6, -0.5]], [60.4, [SC - 0.4, 3.7, -0.8]], [64.0, [SC, 4.2, -1.6]], [68.0, [SC, 3.8, -1.2]], [70.4, [SC, 2.2, 0.5]], [72.5, [SC, 2.3, 0.4]],
    [74.3, [SC + 1.5, 2.4, -0.4]], [76.5, [SM, 0.0, 0.0]], [78.5, [SM, 0.0, 0.0]], [81.0, [SM - 1.8, 0.0, -0.2]], [82.6, [SM - 1.9, 0.0, -0.5]], [84.8, [SM - 1.0, 0.0, 0.0]], [DUR, [SM, 0.0, 0.0]]]);
  const FOVZ = K.track([[J, 38], [29, 36], [33, 32], [40, 38], [60, 38], [DUR, 38]]);
  // cruz e traço do Campo Santo no mapa (coordenadas locais do mapa, 4,8 x 3,3 m)
  const MW = 4.8, MH = 3.3, CROSS = [-1.9, 0.3], CS = [0.9, -0.1];
  const crossK = K.track([[0, 1], [82.4, 1], [84.8, 0.07]]), csK = K.track([[0, 0.5], [82.4, 0.5], [84.6, 1.0]]);

  // ---------------- texturas
  const ledgerTex = (seed, o = {}) => K.canvasTex(2340, 1530, (c, w, h) => {
    const R = K.rng(seed), ppm = w / PW;
    const g = c.createLinearGradient(0, 0, w, 0); g.addColorStop(0, '#cdb88a'); g.addColorStop(0.06, '#e8d8aa'); g.addColorStop(1, '#e2d09e'); c.fillStyle = g; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 900; i++) { c.fillStyle = `rgba(120,80,40,${R() * 0.06})`; c.beginPath(); c.arc(R() * w, R() * h, 3 + R() * 26, 0, 7); c.fill(); }
    c.strokeStyle = 'rgba(70,40,20,0.7)'; c.lineWidth = 5; c.lineCap = 'round';
    for (const [, u0] of COLS) { c.beginPath(); c.moveTo(u0 * ppm, 0.12 * ppm); c.lineTo(u0 * ppm, h - 0.12 * ppm); c.stroke(); }
    c.beginPath(); c.moveTo(0.25 * ppm, 0.12 * ppm); c.lineTo(5.1 * ppm, 0.12 * ppm); c.moveTo(0.25 * ppm, 0.6 * ppm); c.lineTo(5.1 * ppm, 0.6 * ppm); c.moveTo(5.1 * ppm, 0.12 * ppm); c.lineTo(5.1 * ppm, h - 0.12 * ppm); c.stroke();
    c.fillStyle = '#2a1a10'; c.font = '400 92px "Anton"'; c.textAlign = 'center'; c.textBaseline = 'middle';
    COLS.forEach(([name, u0, u1], ci) => { c.font = ci === 5 ? '400 64px "Anton"' : '400 92px "Anton"'; c.fillText(name, (u0 + u1) / 2 * ppm, 0.37 * ppm + 4); });
    // linhas de escrita (rabisco de pena, ilegível) em cada coluna
    c.strokeStyle = 'rgba(40,24,12,0.82)'; c.lineWidth = 4.2;
    const rows = 13, y0 = 0.82 * ppm, pitch = (h - 0.4 * ppm - y0) / rows;
    for (let r = 0; r < rows; r++) { const y = y0 + r * pitch; c.strokeStyle = 'rgba(70,40,20,0.22)'; c.lineWidth = 2; c.beginPath(); c.moveTo(0.25 * ppm, y + 12); c.lineTo(5.1 * ppm, y + 12); c.stroke(); c.strokeStyle = 'rgba(40,24,12,0.82)'; c.lineWidth = 4.2;
      COLS.forEach(([name, u0, u1], ci) => { if (ci === 5) return; const wmax = (u1 - u0) * ppm - 40, len = wmax * (ci === 0 || ci === 3 ? 0.55 + R() * 0.45 : ci === 4 ? 0.3 + R() * 0.3 : 0.4 + R() * 0.4);
        c.beginPath(); for (let x = 0; x < len; x += 3) { const yy = y + Math.sin(x * 0.19 + r) * 5 + Math.sin(x * 0.07 + ci) * 4; x === 0 ? c.moveTo(u0 * ppm + 20, yy) : c.lineTo(u0 * ppm + 20 + x, yy); } c.stroke(); }); }
    // marcas de propriedade: sinais abstratos em tinta grossa (não são letras)
    c.strokeStyle = 'rgba(30,14,6,0.95)'; c.lineWidth = 11;
    for (let r = 0; r < rows; r += 1) { if (r % 2 === 1 && !o.allMarks) continue; const cx = 4.82 * ppm, cy = y0 + r * pitch - 4, s = 40, k = Math.floor(K.hash(r, seed) * 5);
      c.beginPath(); if (k === 0) { c.arc(cx, cy, s * 0.6, 0, 7); c.moveTo(cx - s * 0.9, cy); c.lineTo(cx + s * 0.9, cy); } else if (k === 1) { c.moveTo(cx - s * 0.7, cy + s * 0.5); c.lineTo(cx, cy - s * 0.7); c.lineTo(cx + s * 0.7, cy + s * 0.5); c.closePath(); } else if (k === 2) { c.moveTo(cx - s * 0.6, cy - s * 0.6); c.lineTo(cx + s * 0.6, cy + s * 0.6); c.moveTo(cx + s * 0.6, cy - s * 0.6); c.lineTo(cx - s * 0.6, cy + s * 0.6); } else if (k === 3) { c.moveTo(cx, cy - s * 0.8); c.lineTo(cx, cy + s * 0.8); c.moveTo(cx - s * 0.6, cy - s * 0.2); c.lineTo(cx + s * 0.6, cy - s * 0.2); c.moveTo(cx - s * 0.4, cy + s * 0.5); c.lineTo(cx + s * 0.4, cy + s * 0.5); } else { c.arc(cx, cy, s * 0.55, 0, 7); c.moveTo(cx + s * 0.2, cy); c.arc(cx, cy, s * 0.2, 0, 7); } c.stroke(); }
  });
  const certTex = () => K.canvasTex(1500, 1100, (c, w, h) => {
    const R = K.rng(62); const g = c.createRadialGradient(w / 2, h / 2, h * 0.2, w / 2, h / 2, w * 0.8); g.addColorStop(0, '#f6ecd2'); g.addColorStop(1, '#dcc89a'); c.fillStyle = g; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 500; i++) { c.fillStyle = `rgba(120,80,40,${R() * 0.05})`; c.beginPath(); c.arc(R() * w, R() * h, 3 + R() * 22, 0, 7); c.fill(); }
    c.strokeStyle = '#6a4a22'; c.lineWidth = 16; c.strokeRect(46, 46, w - 92, h - 92); c.lineWidth = 4; c.strokeRect(80, 80, w - 160, h - 160);
    for (const [x, y] of [[120, 120], [w - 120, 120], [120, h - 120], [w - 120, h - 120]]) { c.beginPath(); c.arc(x, y, 30, 0, 7); c.stroke(); c.beginPath(); c.arc(x, y, 12, 0, 7); c.fill(); }
    c.fillStyle = '#26190e'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = '600 150px "Playfair"'; c.fillText('MEMÓRIA', w / 2, 270); c.fillText('DO MUNDO', w / 2, 430);
    c.fillRect(w / 2 - 330, 520, 660, 8); c.font = '600 250px "Playfair"'; c.fillText('2009', w / 2, 700);
    c.fillStyle = 'rgba(40,30,20,0.5)'; for (let i = 0; i < 3; i++) c.fillRect(w / 2 - 440 + i * 30, 850 + i * 40, 880 - i * 60, 12);
    // selo genérico (anéis e raios, sem logotipo)
    c.save(); c.translate(w - 270, h - 270); c.fillStyle = '#c9962f'; c.beginPath(); c.arc(0, 0, 118, 0, 7); c.fill(); c.strokeStyle = '#7a5418'; c.lineWidth = 8; c.beginPath(); c.arc(0, 0, 102, 0, 7); c.stroke(); c.beginPath(); c.arc(0, 0, 52, 0, 7); c.stroke();
    for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2; c.beginPath(); c.moveTo(Math.cos(a) * 62, Math.sin(a) * 62); c.lineTo(Math.cos(a) * 92, Math.sin(a) * 92); c.stroke(); } c.restore();
  });
  const mapTex = () => K.canvasTex(1440, 990, (c, w, h) => {
    const R = K.rng(88); const g = c.createRadialGradient(w / 2, h / 2, h * 0.2, w / 2, h / 2, w * 0.8); g.addColorStop(0, '#ecd9ae'); g.addColorStop(1, '#c4a068'); c.fillStyle = g; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 1300; i++) { c.fillStyle = `rgba(120,80,40,${R() * 0.06})`; c.beginPath(); c.arc(R() * w, R() * h, 2 + R() * 22, 0, 7); c.fill(); }
    const ink = 'rgba(70,42,20,0.82)'; c.strokeStyle = ink; c.lineCap = 'round'; c.lineWidth = 9; c.strokeRect(30, 30, w - 60, h - 60); c.lineWidth = 3; c.strokeRect(52, 52, w - 104, h - 104);
    c.fillStyle = 'rgba(110,140,140,0.30)'; c.beginPath(); c.moveTo(w - 60, 52); for (let y = 52; y <= h - 52; y += 30) c.lineTo(w - 60 - (210 + Math.sin(y * 0.01) * 80 + K.hash(y, 3) * 20), y); c.lineTo(w - 60, h - 52); c.closePath(); c.fill();
    c.lineWidth = 3; c.beginPath(); for (let y = 52; y <= h - 52; y += 30) { const x = w - 60 - (210 + Math.sin(y * 0.01) * 80 + K.hash(y, 3) * 20); y === 52 ? c.moveTo(x, y) : c.lineTo(x, y); } c.stroke();
    c.save(); c.translate(w / 2, h / 2); c.rotate(0.16); c.translate(-w / 2, -h / 2);
    for (let gy = 0; gy < 8; gy++) for (let gx = 0; gx < 9; gx++) { const x = 120 + gx * 112 + R() * 8, y = 100 + gy * 108 + R() * 8; if (x > w - 380) continue; c.lineWidth = 2.4; c.strokeRect(x, y, 66 + R() * 20, 70 + R() * 20); c.lineWidth = 0.9; c.globalAlpha = 0.4; for (let k = 8; k < 140; k += 10) { c.beginPath(); c.moveTo(x + Math.min(k, 70), y + Math.max(0, k - 70)); c.lineTo(x + Math.max(0, k - 72), y + Math.min(k, 72)); c.stroke(); } c.globalAlpha = 1; }
    c.restore();
    const rx = 190, ry = 210; c.lineWidth = 2.5; c.beginPath(); c.arc(rx, ry, 56, 0, 7); c.stroke(); c.beginPath(); c.moveTo(rx, ry - 84); c.lineTo(rx + 13, ry); c.lineTo(rx, ry + 84); c.lineTo(rx - 13, ry); c.closePath(); c.stroke();
  });
  const overlayTex = (kind) => K.canvasTex(1440, 990, (c, w, h) => {
    const px = (u, v) => [(0.5 + u / MW) * w, (0.5 - v / MH) * h];
    c.lineCap = 'round'; c.lineJoin = 'round';
    if (kind === 'cross') { const [cx, cy] = px(CROSS[0], CROSS[1]); c.strokeStyle = 'rgba(30,14,6,0.96)'; c.lineWidth = 44; c.beginPath(); c.moveTo(cx, cy - 150); c.lineTo(cx, cy + 190); c.moveTo(cx - 100, cy - 70); c.lineTo(cx + 100, cy - 70); c.stroke();
      c.lineWidth = 36; c.beginPath(); c.moveTo(cx + 190, cy - 130); c.lineTo(cx + 260, cy - 10); c.lineTo(cx + 330, cy - 130); c.moveTo(cx + 260, cy - 10); c.lineTo(cx + 260, cy + 180); c.stroke(); }
    else { const [cx, cy] = px(CS[0], CS[1]); c.strokeStyle = 'rgba(30,14,6,0.96)'; c.lineWidth = 30; c.strokeRect(cx - 230, cy - 150, 460, 300); c.lineWidth = 16;
      for (const [dx, dy] of [[-230, -150], [230, -150], [-230, 150], [230, 150]]) { c.beginPath(); c.arc(cx + dx, cy + dy, 24, 0, 7); c.stroke(); }
      c.lineWidth = 22; c.strokeRect(cx - 70, cy - 52, 140, 104); c.beginPath(); c.moveTo(cx, cy - 52); c.lineTo(cx, cy - 120); c.moveTo(cx - 28, cy - 92); c.lineTo(cx + 28, cy - 92); c.stroke();
      c.setLineDash([22, 18]); c.lineWidth = 12; c.beginPath(); c.moveTo(cx - 230, cy + 60); c.bezierCurveTo(cx - 420, cy + 60, cx - 520, cy + 260, cx - 700, cy + 120); c.stroke(); }
  });

  return {
    id: 'cemiterio-B11', name: 'B11 o arquivo', duration: DUR, fonts: ['400 150px "Anton"', '600 150px "Playfair"'],
    render: { samples: 40, shutter: 0.3, tone: 'neutral', exposure: 1.1, bloom: 0.35, bloomThreshold: 1.1, vignette: 0.12, grain: 0.012, fov: 38, near: 0.05, far: 900, background: '#cfe2f2', shadows: true },

    build(S) {
      const { THREE, scene, camera } = S;
      const LP = window.QK, { PAL, B, MAT } = LP;
      const C = (h) => new THREE.Color(h);
      const castAll = (o) => o.traverse((m) => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });
      const M4 = new THREE.Matrix4(), _fog = new THREE.Color();
      const inst = (par, geo, n, mat) => { const m = new THREE.InstancedMesh(geo, mat || MAT, n); m.castShadow = true; m.receiveShadow = true; m.frustumCulled = false; par.add(m); return m; };
      const std = (o) => new THREE.MeshStandardMaterial(Object.assign({ roughness: 0.9 }, o));

      K.env(S, { top: '#8cb6e0', horizon: '#e6eef4', bottom: '#8c8070', intensity: 0.55, panels: [{ pos: [0, 6, 30], size: [30, 10], color: '#ffffff', power: 1.4 }] });
      const sun = K.sun(S, { pos: [-30, 55, 70], target: [8, 0, 2], color: '#ffe8c4', power: 3.4, size: 60, soft: 1.0, mapSize: 4096, far: 260, normalBias: 0.03 });
      const skyL = K.skyLight(S, { color: '#b8d0ee', power: 0.8, size: 60, center: [20, 0, 0], mapSize: 2048, spread: 0.9 });
      scene.fog = new THREE.Fog('#f2e2cc', 90, 340);
      const sky = LP.sky(S, { top: '#6fa9d6', mid: '#cfe0ec', low: '#f6e4cc', glowDir: [-0.4, 0.45, 0.8], glowC: '#ffe6c0', glow: 0.3 });
      const LTA = { top: C('#6fa9d6'), mid: C('#cfe0ec'), low: C('#f6e4cc'), fog: C('#f2e2cc') }, LTZ = { top: C('#0c0e18'), mid: C('#12141f'), low: C('#181a26'), fog: C('#150f0b') };
      const dipAt = (t) => 1 - K.smooth(0, 0.55, Math.abs(t - J));
      const frameG = (w, h, tex, seed, mat) => { const g = new THREE.Group(), b = B(seed), bd = 0.16, dp = 0.12;
        b.box(w, bd, dp, [0, h / 2 - bd / 2, 0], PAL.woodLight, { amt: 0.5 }); b.box(w, bd, dp, [0, -h / 2 + bd / 2, 0], PAL.woodLight, { amt: 0.5 }); b.box(bd, h, dp, [-w / 2 + bd / 2, 0, 0], PAL.woodLight, { amt: 0.5 }); b.box(bd, h, dp, [w / 2 - bd / 2, 0, 0], PAL.woodLight, { amt: 0.5 });
        b.box(w, h, dp * 0.4, [0, 0, -dp * 0.35], PAL.wood, { amt: 0.4 }); g.add(b.mesh());
        const pic = new THREE.Mesh(new THREE.PlaneGeometry(w - 2 * bd, h - 2 * bd), mat || new THREE.MeshStandardMaterial({ map: tex, emissiveMap: tex, emissive: '#ffffff', emissiveIntensity: 0.25, roughness: 0.85 })); pic.position.z = 0.012; pic.receiveShadow = true; g.add(pic); castAll(g); return g; };
      const matBook = new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 0.8 });
      const cols = ['#6e3a24', '#5a2e1e', '#3c3226', '#7a4a2a', '#2f3a2e', '#8a5a34', '#4a2430', '#6a5a40'];

      // ================================================= A: sala de arquivo de dia + pátio
      const gA = new THREE.Group(); scene.add(gA);
      gA.add(LP.ground({ x0: -70, x1: 120, z0: -60, z1: 70, n: 60, m: 40, h: () => -0.03, col: (x, z) => (K.hash(Math.floor(x / 2), Math.floor(z / 2)) < 0.3 ? '#d4b886' : '#dfc796'), seed: 21 }));
      gA.add(LP.ground({ x0: -14, x1: 18, z0: -6, z1: 8, n: 32, m: 14, h: () => 0.03, col: (x, z) => (((Math.floor(x) + Math.floor(z)) & 1) ? '#b09370' : '#9a7d5a'), seed: 22 }));
      { const b = B(100), WC = '#e9dcc0', WT = { amt: 0.35, seg: 4, segY: 2 };
        b.box(32.4, 7, 0.4, [2, 3.5, -6.2], WC, WT);                        // fundo inteiro (a janela é só a luz de fora, pintada pela luz do spot)
        b.box(0.4, 7, 14.4, [-14.2, 3.5, 1], WC, WT);
        b.box(12.7, 7, 0.4, [-7.65, 3.5, 8.2], WC, WT); b.box(16.9, 7, 0.4, [9.75, 3.5, 8.2], WC, WT); b.box(2.6, 3.7, 0.4, [0, 5.15, 8.2], WC, WT);   // frente com a porta (x -1,3..1,3)
        b.box(0.4, 7, 5.6, [18.2, 3.5, -3.6], WC, WT); b.box(0.4, 7, 2.8, [18.2, 3.5, 7.0], WC, WT); b.box(0.4, 3.6, 6.4, [18.2, 5.2, 2.4], WC, WT);  // direita com arcada z -0,8..5,6
        b.box(32.8, 0.4, 14.8, [2, 7.2, 1], '#5a4030', { amt: 0.4, seg: 6 });
        for (let i = -3; i <= 4; i++) b.box(0.4, 0.5, 14.4, [i * 4 - 0.5, 6.9, 1], '#3a281c', { amt: 0.4 });
        b.box(32.4, 1.2, 0.5, [2, 0.6, -5.9], '#4a2e22', { amt: 0.35, seg: 6 }); b.box(0.5, 1.2, 14.4, [-13.9, 0.6, 1], '#4a2e22', { amt: 0.35 });
        // janela no fundo: moldura escura e vidraças (luz do dia entra por um spot)
        b.box(4.4, 0.18, 0.5, [-7, 1.45, -5.95], '#3a281c'); b.box(4.4, 0.18, 0.5, [-7, 4.55, -5.95], '#3a281c'); b.box(0.18, 3.2, 0.5, [-9.1, 3, -5.95], '#3a281c'); b.box(0.18, 3.2, 0.5, [-4.9, 3, -5.95], '#3a281c'); b.box(0.1, 3.1, 0.3, [-7, 3, -5.9], '#3a281c'); b.box(4.2, 0.1, 0.3, [-7, 3, -5.9], '#3a281c');
        for (const x of [-11, -7.5, -4, 4, 7.5, 11, 14.5]) { b.box(1.1, 1.6, 0.12, [x, 3.0, 8.45], '#3a2a20', { amt: 0.2 }); b.box(1.5, 0.12, 0.2, [x, 2.15, 8.5], '#e0d0b0', { amt: 0.2 }); b.box(0.5, 1.5, 0.08, [x - 0.62, 3.0, 8.5], '#5a3a28', { amt: 0.3 }); b.box(0.5, 1.5, 0.08, [x + 0.62, 3.0, 8.5], '#5a3a28', { amt: 0.3 }); }
        const m = b.mesh(); castAll(m); gA.add(m); }
      const win = new THREE.Mesh(new THREE.PlaneGeometry(4.0, 3.0), new THREE.MeshBasicMaterial({ color: '#f4f8ff', fog: false })); win.position.set(-7, 3, -5.95); gA.add(win);
      // estante com os onze volumes
      const vols = []; { const b = B(110), r = K.rng(111);
        b.box(7.8, 4.8, 0.2, [0, 2.4, -5.8], '#3a281c', { amt: 0.35, seg: 4 }); for (const x of [-3.9, 3.9]) b.box(0.22, 4.8, 1.0, [x, 2.4, -5.35], '#4a2e22', { amt: 0.35 });
        for (const y of [0.15, 1.75, 3.15, 4.75]) b.box(7.8, 0.14, 1.0, [0, y, -5.35], '#5a3a28', { amt: 0.4, seg: 4 });
        for (const [y0, h0] of [[0.22, 1.4], [3.22, 1.3]]) { let x = -3.6; while (x < 3.5) { const w = 0.14 + r() * 0.2, h = 0.8 + r() * (h0 - 0.8); b.box(w, h, 0.6, [x + w / 2, y0 + h / 2, -5.3], cols[Math.floor(r() * cols.length)], { amt: 0.7 }); x += w + 0.012; } }
        const m = b.mesh(); castAll(m); gA.add(m);
        for (let i = 0; i < 11; i++) { const vb = B(120 + i), h = 1.12 + 0.1 * K.hash(i, 3), c0 = cols[i % cols.length];
          vb.box(0.46, h, 0.78, [0, h / 2, 0], c0, { amt: 0.5 }); vb.box(0.48, 0.06, 0.8, [0, h * 0.2, 0.01], PAL.gold, { amt: 0.2 }); vb.box(0.48, 0.06, 0.8, [0, h * 0.78, 0.01], PAL.gold, { amt: 0.2 }); vb.box(0.3, 0.2, 0.04, [0, h * 0.5, 0.4], '#d8c690', { amt: 0.2 });
          const vm = vb.mesh(); vm.position.set(-2.5 + i * 0.5, 1.82, -5.2); castAll(vm); gA.add(vm); vols.push(vm); } }
      // três molduras iguais (a do meio com a página do Banguê)
      const livroTex = K.canvasTex(1400, 1273, (c, w, h) => { c.fillStyle = '#6a5038'; c.fillRect(0, 0, w, h); const im = window.__livro; if (im) { c.filter = 'contrast(1.15) brightness(0.92) sepia(0.25)'; c.drawImage(im, 0, 0, w, h); c.filter = 'none'; }
        const g = c.createRadialGradient(w / 2, h / 2, h * 0.3, w / 2, h / 2, w * 0.7); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(60,34,16,0.55)'); c.fillStyle = g; c.fillRect(0, 0, w, h); });
      const linho = K.canvasTex(256, 400, (c, w, h) => { c.fillStyle = '#6a5440'; c.fillRect(0, 0, w, h); for (let i = 0; i < 900; i++) { c.fillStyle = `rgba(30,20,12,${0.15 + K.hash(i, 1) * 0.2})`; c.fillRect(K.hash(i, 2) * w, K.hash(i, 3) * h, 1 + K.hash(i, 4) * 3, 1); } });
      const KX = 10.2; [[-3.25, linho, 131], [0, livroTex, 132], [3.25, linho, 133]].forEach(([dx, tx, sd]) => { const f = frameG(2.9, 2.6, tx, sd); f.position.set(KX + dx, 3.0, -5.74); gA.add(f); });
      // porta dupla (abre para dentro) com tachas de ferro
      const doorL = new THREE.Group(), doorR = new THREE.Group(); { for (const [g, sx] of [[doorL, 1], [doorR, -1]]) { const b = B(140 + sx); b.box(1.25, 3.3, 0.16, [sx * 0.62, 1.65, 0], '#4a2e22', { amt: 0.4, seg: 3, segY: 4 }); for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) b.cyl(0.05, 0.05, 0.05, 6, [sx * (0.25 + i * 0.35), 0.5 + j * 0.8, 0.1], '#2a2a2e', { amt: 0.2, rot: [Math.PI / 2, 0, 0] });
        b.box(1.25, 0.1, 0.2, [sx * 0.62, 0.9, 0.02], '#30343c', { amt: 0.2 }); b.box(1.25, 0.1, 0.2, [sx * 0.62, 2.5, 0.02], '#30343c', { amt: 0.2 }); const m = b.mesh(); castAll(m); g.add(m); }
        doorL.position.set(-1.3, 0, 8.2); doorR.position.set(1.3, 0, 8.2); gA.add(doorL, doorR); }
      // luzes da sala: janela (spot frio, projeta a esquadria), lustres quentes, feixe da porta
      const winSpot = new THREE.SpotLight('#eaf2ff', 520, 0, 0.5, 0.55, 1.4); winSpot.position.set(-7, 3.2, -9.5); winSpot.target.position.set(-3.5, 0, 3.0); winSpot.castShadow = true; winSpot.shadow.mapSize.setScalar(2048); winSpot.shadow.bias = -0.0004; gA.add(winSpot, winSpot.target);
      for (const [x, z, p] of [[0, -2.0, 55], [10, -2.0, 50], [-6, 1.0, 22], [14, 3.5, 20]]) { const l = new THREE.PointLight('#ffc888', p, 0, 2); l.position.set(x, 5.4, z); gA.add(l); const lm = new THREE.Mesh(new THREE.IcosahedronGeometry(0.2, 0), LP.glowMat('#ffd9a0', 4)); lm.position.set(x, 5.4, z); gA.add(lm); const ch = B(150 + x); ch.cyl(0.01, 0.01, 1.4, 4, [x, 6.2, z], '#30343c', { amt: 0 }); gA.add(ch.mesh()); }
      // lá fora: casario, palmeiras e muro do pátio rumo ao terreno
      { const hv = [PAL.facadeA, PAL.facadeB, PAL.facadeC, PAL.facadeD, '#e6b9b0', PAL.whitewash].map((c, i) => { const b = B(160 + i); b.box(1, 1, 1, [0, 0.5, 0], c, { amt: 0.5 }); for (let fy = 0.28; fy < 0.9; fy += 0.3) for (const fx of [-0.25, 0.25]) b.box(0.14, 0.14, 0.02, [fx, fy, 0.51], '#4a3a30', { amt: 0.2 }); b.cone(0.78, 0.35, 4, [0, 1.17, 0], PAL.roof, { rot: [0, Math.PI / 4, 0], scale: [1, 1, 0.9] }); return b.geo(); });
        const rr = K.rng(171), list = []; for (let i = 0; i < 46; i++) { const side = i % 2 ? 1 : -1, x = 24 + rr() * 80, z = side * (9 + rr() * 8) + (side > 0 ? 6 : -4), ww = 6 + rr() * 3; list.push({ x, z, w: ww, h: 5 + rr() * 5, d: 6 + rr() * 2, v: i % 6, ry: side > 0 ? Math.PI : 0 }); }
        for (let i = 0; i < 14; i++) list.push({ x: -40 + rr() * 80, z: 26 + rr() * 24, w: 6 + rr() * 3, h: 5 + rr() * 6, d: 6, v: i % 6, ry: Math.PI });
        const cnt = new Array(6).fill(0); list.forEach((h) => cnt[h.v]++); const mI = hv.map((g, v) => inst(gA, g, Math.max(1, cnt[v]))), c2 = new Array(6).fill(0);
        for (const h of list) K.place(mI[h.v], c2[h.v]++, [h.x, 0, h.z], [0, h.ry, 0], [h.w, h.h, h.d]); mI.forEach((m) => { m.instanceMatrix.needsUpdate = true; });
        const pg = palmGeo ? null : null; const tg = (() => { const b = B(41); b.cyl(0.14, 0.2, 1.8, 5, [0, 0.9, 0], PAL.trunk); b.ico(1.5, 1, [0, 2.9, 0], ['#5d9160', '#74a857', '#86ad5c'], { amt: 0.6, jit: 0.16 }); return b.geo(); })(), tl = [[26, -9], [25, 10], [36, -10], [40, 11], [50, -9], [54, 11], [66, -9], [70, 11], [-8, 14], [4, 15], [14, 13]];
        const tm = inst(gA, tg, tl.length); tl.forEach(([x, z], i) => K.place(tm, i, [x, 0, z], null, 1.3 + 0.2 * (i % 3))); tm.instanceMatrix.needsUpdate = true; }
      function palmGeo() {}
      // esquife carregado por duas silhuetas + uma acompanhante
      const cars = new THREE.Group(); gA.add(cars);
      const carr = [LP.figure({ shirt: '#efe6d2', pants: '#7a5a40', skin: PAL.skinB, seed: 301 }), LP.figure({ shirt: '#b8493a', pants: '#4a5a86', skin: PAL.skinA, seed: 302, hat: 'brim', hatC: '#d6c9ae' }), LP.figure({ shirt: '#f3ecdc', pants: '#f3ecdc', skirt: '#f3ecdc', hat: 'wrap', hatC: '#f3ecdc', skin: PAL.skinC, seed: 303 })];
      carr.forEach((f) => { f.g.rotation.y = Math.PI / 2; castAll(f.g); cars.add(f.g); });
      { const b = B(310); for (const z of [-0.22, 0.22]) b.cyl(0.03, 0.03, 3.0, 6, [0, 1.0, z], '#7a5a40', { rot: [0, 0, Math.PI / 2], amt: 0.3 });
        b.box(1.9, 0.07, 0.62, [0, 1.07, 0], '#6a4a36', { amt: 0.4 }); b.box(1.7, 0.34, 0.46, [0, 1.28, 0], '#8d8f94', { amt: 0.35, jit: 0.015, seg: 3 }); b.ico(0.2, 0, [0.6, 1.5, 0], '#8d8f94', { amt: 0.3, scale: [1.2, 0.5, 0.9] });
        const m = b.mesh(); castAll(m); m.userData.bier = true; cars.add(m); cars.userData.bier = m; }
      // poeira na luz da sala
      const mG = (() => { const b = B(320); b.ico(0.02, 0, [0, 0, 0], '#fff4d8', { amt: 0.1 }); return b.geo(); })(), motesA = inst(gA, mG, 70, new THREE.MeshBasicMaterial({ color: '#fff4d8', transparent: true, opacity: 0.55, depthWrite: false })); motesA.castShadow = false;

      // ================================================= Z: sala de leitura à luz de lâmpada
      const gZ = new THREE.Group(); scene.add(gZ);
      { const b = B(400);
        b.box(120, 0.3, 40, [ZX + 15, -3.2, 0], '#2a1c14', { amt: 0.4, seg: 8 }); b.box(120, 16, 0.4, [ZX + 15, 4.5, -9], '#26343a', { amt: 0.35, seg: 8, segY: 3 }); b.box(120, 1.4, 0.3, [ZX + 15, -1.5, -8.8], '#1c1410', { amt: 0.3, seg: 8 });
        b.box(46, 0.3, 7.2, [SB + 15, -0.15, 0], [PAL.woodLight, '#5a3a28', '#6a4630'], { amt: 0.5, seg: 14, segY: 1 }); b.box(46.4, 0.16, 7.5, [SB + 15, -0.38, 0], '#3e2a1e', { amt: 0.4, seg: 6 });
        for (let i = 0; i < 6; i++) for (const z of [-3.2, 3.2]) b.box(0.5, 3.0, 0.5, [SB - 6 + i * 9, -1.9, z], PAL.wood, { amt: 0.4 });
        const m = b.mesh(); castAll(m); gZ.add(m); }
      { const b = B(410), r = K.rng(411); for (let bay = 0; bay < 10; bay++) { const bx = SB - 6 + bay * 9; b.box(8.2, 11, 0.8, [bx, 3.4, -8.4], '#2a1c14', { amt: 0.35 });
          for (let row = 0; row < 5; row++) { const y0 = -1.4 + row * 1.9; b.box(8.2, 0.1, 0.9, [bx, y0 - 0.05, -8.0], '#4a2e22', { amt: 0.4 }); let x = bx - 3.9; while (x < bx + 3.7) { const w = 0.14 + r() * 0.2, h = 1.0 + r() * 0.7; b.box(w, h, 0.55, [x + w / 2, y0 + h / 2, -8.0], cols[Math.floor(r() * cols.length)], { amt: 0.7 }); x += w + 0.012; } } }
        const m = b.mesh(); castAll(m); gZ.add(m); }
      const zl = [SB + 2.2, SC + 3.8, SM].map((x, i) => { const l = new THREE.PointLight('#ffc27a', 46, 0, 2); l.position.set(x, 4.3, 0.6); l.castShadow = true; l.shadow.mapSize.setScalar(1024); l.shadow.bias = -0.002; l.shadow.radius = 4; gZ.add(l);
        const sh = new THREE.Mesh(new THREE.ConeGeometry(0.7, 0.55, 8, 1, true), std({ color: '#2a5a3e', emissive: '#ffcf80', emissiveIntensity: 0.9, side: THREE.DoubleSide, flatShading: true })); sh.position.set(x, 4.55, 0.6); gZ.add(sh);
        const bulb = new THREE.Mesh(new THREE.IcosahedronGeometry(0.16, 1), LP.glowMat('#fff0c0', 5)); bulb.position.set(x, 4.25, 0.6); gZ.add(bulb);
        const ch = B(420 + i); ch.cyl(0.012, 0.012, 6, 4, [x, 7.5, 0.6], '#30343c', { amt: 0 }); gZ.add(ch.mesh()); return l; });
      const zCool = new THREE.PointLight('#9a96d8', 6, 0, 2); zCool.position.set(SB + 6, 6, 6); gZ.add(zCool); const zCool2 = new THREE.PointLight('#9a96d8', 6, 0, 2); zCool2.position.set(SM - 4, 6, 6); gZ.add(zCool2);
      // livro de registros aberto (lombada em SB)
      const pageTexR = ledgerTex(7), pageTexL = ledgerTex(8, { allMarks: true });
      { const b = B(430); b.box(5.55, 0.2, 3.7, [SB + 2.7, 0.1, 0], '#4a2a1a', { amt: 0.4, seg: 4 }); b.box(5.55, 0.2, 3.7, [SB - 2.7, 0.1, 0], '#4a2a1a', { amt: 0.4, seg: 4 }); b.box(0.5, 0.26, 3.7, [SB, 0.12, 0], '#3a1e12', { amt: 0.3 });
        const m = b.mesh(); castAll(m); gZ.add(m); }
      const stackR = new THREE.Mesh(new THREE.BoxGeometry(5.2, 1, 3.4), std({ color: '#e6d6a6' })), stackL = new THREE.Mesh(new THREE.BoxGeometry(5.2, 1, 3.4), std({ color: '#e6d6a6' })); stackR.castShadow = stackL.castShadow = true; stackR.receiveShadow = stackL.receiveShadow = true; gZ.add(stackR, stackL);
      const pageMat = (tex) => new THREE.MeshStandardMaterial({ map: tex, roughness: 0.92, side: THREE.DoubleSide });
      const topR = new THREE.Mesh(new THREE.PlaneGeometry(PW, PD), pageMat(pageTexR)); topR.rotation.x = -Math.PI / 2; topR.receiveShadow = true; gZ.add(topR);
      const topL = new THREE.Mesh(new THREE.PlaneGeometry(PW, PD), pageMat(pageTexL)); topL.rotation.x = -Math.PI / 2; topL.receiveShadow = true; gZ.add(topL);
      const flipTex = [ledgerTex(11), ledgerTex(12), ledgerTex(13)];
      const flips = FLIPS.map((f, i) => { const g = new THREE.Group(); const m = new THREE.Mesh(new THREE.PlaneGeometry(PW, PD, 14, 1), pageMat(flipTex[i % 3])); m.rotation.x = -Math.PI / 2; m.position.x = PW / 2; m.castShadow = true; m.receiveShadow = true; g.add(m); g.position.set(SB, 0.4, 0); g.visible = false; gZ.add(g); g.userData.m = m; return g; });
      // faixas de realce das colunas (crescem na palavra)
      const hl = COLS.slice(0, 5).map(([, u0, u1, tw]) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(u1 - u0 - 0.06, 0.34), new THREE.MeshBasicMaterial({ color: '#ffa22a', transparent: true, opacity: 0.0, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.position.set(SB + (u0 + u1) / 2, 0.72, -PD / 2 + 0.37); m.userData = { u0, u1, tw }; gZ.add(m); return m; });
      const markHl = new THREE.Mesh(new THREE.PlaneGeometry(0.52, 2.55), new THREE.MeshBasicMaterial({ color: '#ff8a3a', transparent: true, opacity: 0, depthWrite: false })); markHl.rotation.x = -Math.PI / 2; markHl.position.set(SB + 4.83, 0.72, 0.45); gZ.add(markHl);
      // pena
      const quill = new THREE.Group(); { const b = B(440); b.cone(0.012, 0.35, 5, [0, 0.17, 0], '#2a2018', { amt: 0.2, rot: [Math.PI, 0, 0] }); b.cyl(0.012, 0.014, 0.9, 5, [0, 0.8, 0], '#e8dcc0', { amt: 0.3 }); b.box(0.1, 1.0, 0.012, [0.05, 1.1, 0], '#f3ecdc', { amt: 0.3, rot: [0, 0, -0.1] }); const m = b.mesh(); castAll(m); quill.add(m); quill.rotation.set(0.2, 0, -0.5); gZ.add(quill); }
      { const b = B(441); b.cyl(0.2, 0.24, 0.3, 8, [SB - 5.6, 0.15, -1.6], '#1f2430', { amt: 0.3 }); b.cyl(0.11, 0.13, 0.12, 8, [SB - 5.6, 0.36, -1.6], '#2b3d5a', { amt: 0.3 }); const m = b.mesh(); castAll(m); gZ.add(m); }
      // pilha de livros + livro de cima que fecha + certificado no cavalete
      const stackG = new THREE.Group(); gZ.add(stackG);
      { const b = B(450), r = K.rng(451), BC = ['#6e3a24', '#3c3226', '#2f3a2e', '#7a4a2a', '#4a2430', '#6a5a40'];
        for (let i = 0; i < 6; i++) { const y = 0.16 + i * 0.32, off = (r() - 0.5) * 0.18, w = 2.5 + r() * 0.3; b.box(w, 0.3, 1.8, [SC + off, y, 0.5], BC[i], { amt: 0.5, seg: 2 }); b.box(w - 0.12, 0.2, 1.82, [SC + off, y, 0.52], '#e6d6a6', { amt: 0.2 }); b.box(w + 0.02, 0.05, 1.84, [SC + off, y + 0.14, 0.5], PAL.gold, { amt: 0.2 }); }
        const m = b.mesh(); castAll(m); stackG.add(m); }
      const TOPY = 0.16 + 6 * 0.32 - 0.1, TZ = 0.5;
      const topBook = new THREE.Group(); topBook.position.set(SC, TOPY, TZ); gZ.add(topBook);
      { const b = B(452); b.box(2.5, 0.07, 1.8, [0, 0.035, 0], '#4a2430', { amt: 0.4 }); b.box(2.36, 0.2, 1.68, [0, 0.17, 0], '#e6d6a6', { amt: 0.2 }); const m = b.mesh(); castAll(m); topBook.add(m);
        const tp = new THREE.Mesh(new THREE.PlaneGeometry(2.3, 1.6), pageMat(ledgerTex(14))); tp.rotation.x = -Math.PI / 2; tp.position.y = 0.272; tp.receiveShadow = true; topBook.add(tp); }
      const cover = new THREE.Group(); cover.position.set(0, 0.27, -0.9); topBook.add(cover);
      { const b = B(453); b.box(2.5, 0.07, 1.8, [0, 0.035, 0.9], '#4a2430', { amt: 0.4 }); b.box(2.0, 0.02, 1.2, [0, 0.08, 0.9], PAL.gold, { amt: 0.2 }); const m = b.mesh(); castAll(m); cover.add(m); }
      const certM = new THREE.Mesh(new THREE.PlaneGeometry(3.3, 2.42), new THREE.MeshStandardMaterial({ map: certTex(), emissiveMap: null, emissive: '#2a1c0a', emissiveIntensity: 0.35, roughness: 0.9 })); certM.position.set(SC, 4.5, -2.0); certM.rotation.x = -0.1; certM.receiveShadow = true; gZ.add(certM);
      { const b = B(454); b.box(3.5, 0.12, 0.12, [SC, 3.2, -2.05], '#4a2e22'); b.box(3.5, 0.12, 0.12, [SC, 5.8, -2.05], '#4a2e22'); b.box(0.12, 2.7, 0.12, [SC - 1.75, 4.5, -2.05], '#4a2e22'); b.box(0.12, 2.7, 0.12, [SC + 1.75, 4.5, -2.05], '#4a2e22'); b.box(0.1, 5.0, 0.1, [SC - 1.4, 2.5, -2.55], '#4a2e22', { rot: [0.12, 0, 0] }); b.box(0.1, 5.0, 0.1, [SC + 1.4, 2.5, -2.55], '#4a2e22', { rot: [0.12, 0, 0] }); const m = b.mesh(); castAll(m); gZ.add(m); }
      const sealM = (() => { const b = B(455); b.cyl(0.42, 0.45, 0.07, 14, [0, 0, 0], '#c9962f', { amt: 0.3 }); b.cyl(0.3, 0.3, 0.09, 14, [0, 0.01, 0], '#e0b04a', { amt: 0.3 }); for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; b.box(0.04, 0.1, 0.14, [Math.cos(a) * 0.37, 0.01, Math.sin(a) * 0.37], '#8a6420', { rot: [0, -a, 0], amt: 0.2 }); } const m = b.mesh(); castAll(m); m.position.set(SC, TOPY + 0.34, TZ); m.visible = false; gZ.add(m); return m; })();
      // mapa na mesa, com a cruz e o traço do Campo Santo
      { const mp = new THREE.Mesh(new THREE.PlaneGeometry(MW, MH), new THREE.MeshStandardMaterial({ map: mapTex(), roughness: 0.92 })); mp.rotation.set(-Math.PI / 2, 0, 0.04); mp.position.set(SM, 0.03, 0); mp.receiveShadow = true; gZ.add(mp); }
      const ovMat = (kind) => new THREE.MeshBasicMaterial({ map: overlayTex(kind), transparent: true, opacity: 1, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 });
      const crossO = new THREE.Mesh(new THREE.PlaneGeometry(MW, MH), ovMat('cross')), csO = new THREE.Mesh(new THREE.PlaneGeometry(MW, MH), ovMat('cs'));
      for (const m of [crossO, csO]) { m.rotation.set(-Math.PI / 2, 0, 0.04); m.position.set(SM, 0.045, 0); gZ.add(m); } csO.position.y = 0.05;
      { const b = B(460); b.cyl(0.1, 0.11, 0.3, 8, [SM - 3.4, 0.15, 1.2], '#1f2430', { amt: 0.3 }); b.box(0.9, 0.02, 0.6, [SM + 3.2, 0.02, 1.4], '#e8dcc0', { rot: [0, 0.3, 0], amt: 0.3 }); const m = b.mesh(); castAll(m); gZ.add(m); }
      const motesZ = inst(gZ, mG, 80, new THREE.MeshBasicMaterial({ color: '#ffe0a0', transparent: true, opacity: 0.45, depthWrite: false })); motesZ.castShadow = false;

      const S2 = { dip: 0 };
      return {
        update(t) {
          const z = zoneOf(t), inA = z === 'A', dip = dipAt(t); S2.dip = dip; gA.visible = inA; gZ.visible = !inA;
          let p, a, fov; if (inA) { p = CAMA(t); a = AIMA(t); fov = FOVA(t); } else { p = CAMZ(t); a = AIMZ(t); fov = FOVZ(t); }
          K.look(camera, p, a, fov); K.focus(camera, a, inA ? 0.02 : 0.014); sky.position.copy(camera.position);
          sun.visible = inA; skyL.visible = inA; scene.environmentIntensity = inA ? 0.55 : 0.2; sun.intensity = 3.4; skyL.intensity = inA ? 0.8 : 0;
          const l = inA ? LTA : LTZ, u = sky.material.uniforms; u.top.value.copy(l.top); u.mid.value.copy(l.mid); u.low.value.copy(l.low); u.gk.value = inA ? 0.3 : 0; scene.fog.color.copy(l.fog); scene.fog.near = inA ? 90 : 40; scene.fog.far = inA ? 340 : 120;
          if (inA) {
            // porta
            const dk = K.ease.inOut(K.seg(t, DOOR[0], DOOR[1])); doorL.rotation.y = dk * 1.75; doorR.rotation.y = -dk * 1.75;
            // onze volumes pulsam um a um
            vols.forEach((v, i) => { const k = K.clamp((t - (VOL + i * 0.16)) / 0.5), pz = Math.sin(Math.PI * k); v.position.z = -5.2 + 0.42 * pz; v.position.y = 1.82 + 0.05 * pz; });
            // carregadores
            const cx = carrierX(t), vis = t > 6.8 && cx < 70; cars.visible = vis; const bob = Math.abs(Math.sin(t * 5.2)) * 0.035, sway = Math.sin(t * 2.6) * 0.012;
            cars.position.set(cx, bob, WZ); cars.userData.bier.rotation.z = sway;
            carr[0].g.position.set(1.15, 0, 0); carr[1].g.position.set(-1.15, 0, 0.0); carr[2].g.position.set(-3.1, 0, 0.9);
            carr.forEach((f, i) => { f.g.position.y = Math.abs(Math.sin(t * 5.2 + i * 0.5)) * 0.035; f.armL.rotation.x = i < 2 ? -0.55 : -0.2 + 0.2 * Math.sin(t * 2.6); f.armR.rotation.x = i < 2 ? -0.55 : -0.2 - 0.2 * Math.sin(t * 2.6); });
            motesA.visible = true; for (let i = 0; i < 70; i++) { const x = -9 + K.hash(i, 1) * 9 + 0.5 * Math.sin(t * 0.3 + i), y = 0.4 + K.hash(i, 2) * 4 + 0.3 * Math.sin(t * 0.5 + i * 2), zz = -4 + K.hash(i, 3) * 9 + 0.4 * Math.cos(t * 0.35 + i); K.place(motesA, i, [x, y, zz], null, 0.7 + K.hash(i, 4)); } motesA.instanceMatrix.needsUpdate = true;
          } else {
            // lâmpadas: só as da estação perto da câmera projetam sombra
            zl.forEach((lp, i) => { const sx = [SB + 2.2, SC + 3.8, SM][i]; lp.castShadow = Math.abs(p[0] - sx) < 14; lp.intensity = 46 + 1.4 * Math.sin(t * 7 + i); });
            // realces, pena
            hl.forEach((m) => { const k = K.ease.out(K.seg(t, m.userData.tw - 0.1, m.userData.tw + 0.35)), fade = 1 - K.smooth(30.2, 31.4, t); m.scale.x = Math.max(0.001, k); m.position.x = SB + m.userData.u0 + 0.03 + (m.userData.u1 - m.userData.u0 - 0.06) * k / 2; m.material.opacity = 0.3 * fade * (k > 0.01 ? 1 : 0); });
            markHl.material.opacity = 0.38 * K.smooth(31.6, 32.3, t) * (1 - K.smooth(34.5, 36.0, t));
            const pq = PEN(t); quill.position.set(pq[0] + 0.12, pq[1], pq[2]); quill.visible = t > 21.0 && t < 35.5; quill.rotation.z = -0.5 + 0.05 * Math.sin(t * 9) * (pq[1] < 0.6 ? 1 : 0);
            // livro: viradas de página
            const fl = FLIPS; let done = 0;
            flips.forEach((g, i) => { const f = fl[i], k = K.clamp((t - f.t0) / f.d), e = K.ease.inOut(k); g.visible = k > 0 && k < 1; if (k >= 1) done++;
              g.rotation.z = Math.PI * e; g.userData.m.geometry.attributes.position; const bend = Math.sin(Math.PI * e) * 0.35; g.userData.m.rotation.y = 0; g.position.y = 0.4 + 0.02 * i * 0; g.userData.m.scale.set(1, 1, 1 - bend * 0.08); });
            const prog = done / fl.length, hR = 0.5 - 0.3 * prog, hL = 0.2 + 0.3 * prog;
            stackR.scale.y = hR; stackR.position.set(SB + PW / 2 + 0.02, 0.2 + hR / 2, 0); topR.position.set(SB + PW / 2 + 0.02, 0.2 + hR + 0.005, 0); stackL.scale.y = hL; stackL.position.set(SB - PW / 2 - 0.02, 0.2 + hL / 2, 0); topL.position.set(SB - PW / 2 - 0.02, 0.2 + hL + 0.005, 0);
            flips.forEach((g, i) => { g.position.y = 0.2 + Math.max(hR, hL) + 0.01; });
            // livro de cima fecha em "guardados"
            const ck = K.seg(t, CLOSE, CLOSE + 0.4, K.ease.in); cover.rotation.x = -2.6 * (1 - ck) - 0.05 * Math.sin(Math.PI * K.seg(t, CLOSE + 0.4, CLOSE + 0.9)) * 0; stackG.position.y = 0; topBook.position.y = TOPY - 0.05 * Math.exp(-Math.max(0, t - CLOSE - 0.4) * 9) * (t > CLOSE + 0.4 ? 1 : 0) * 0;
            const sk = K.ease.outBack(K.clamp((t - 72.1) / 0.3), 2.0); sealM.visible = t > 72.1; sealM.scale.setScalar(Math.max(0.001, sk));
            // mapa: a cruz esmaece e o traço do Campo Santo fica forte
            crossO.material.opacity = crossK(t); csO.material.opacity = csK(t);
            motesZ.visible = true; for (let i = 0; i < 80; i++) { const x = SB + K.hash(i, 1) * 36 - 2, y = 0.6 + K.hash(i, 2) * 5 + 0.3 * Math.sin(t * 0.5 + i * 2), zz = -3 + K.hash(i, 3) * 7 + 0.3 * Math.cos(t * 0.35 + i); K.place(motesZ, i, [x, y, zz], null, 0.6 + K.hash(i, 4)); } motesZ.instanceMatrix.needsUpdate = true;
          }
        },
        overlay(ctx, t, W, H) {
          const items = [];
          items.push(['11 VOLUMES', 1.7, 3.7, 0.9, 0.075], ['SANTA CASA DA BAHIA', 4.0, 6.1, 0.9, 0.06], ['LIVROS DO BANGUÊ', 6.8, 9.0, 0.9, 0.075]);
          // contador de registros
          const kc = K.ease.out(K.seg(t, 40.3, 43.3)); const cnt = fmtN(80000 * kc);
          items.push([t < 43.4 ? cnt : '80.000', 40.3, 47.3, 0.82, 0.14], ['80 A 100 MIL', 54.3, 56.9, 0.82, 0.12]);
          ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
          for (const [txt, t0, t1, ypos, sz] of items) { if (t < t0 || t > t1 + 0.5) continue; const fs = Math.round(H * sz); ctx.font = `400 ${fs}px "Anton"`;
            const k = K.clamp((t - t0) / 0.45) * (1 - K.clamp((t - t1) / 0.5)), e = 1 - (1 - k) * (1 - k);
            ctx.globalAlpha = e; ctx.shadowColor = 'rgba(0,0,0,0.85)'; ctx.shadowBlur = fs * 0.3; ctx.shadowOffsetY = fs * 0.05; ctx.fillStyle = '#fff4dc'; ctx.fillText(txt, W / 2, H * ypos + (1 - e) * fs * 0.35); }
          ctx.globalAlpha = 1; ctx.shadowBlur = 0;
          if (S2.dip > 0.002) { ctx.globalAlpha = 0.96 * S2.dip; ctx.fillStyle = DIPC; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }
        },
      };
    },

    sound(k) {
      const EV = []; window.__events = EV;
      const ev = (t, kind, note, o = {}) => EV.push(Object.assign({ t: +t.toFixed(2), kind, reason: `scene:B11@${t.toFixed(2)}`, note }, o));
      window.__leito = 'quiet room tone of an old archive, faint air and distant city, very low';
      window.__leitoEnv = [[0, 0.45, 0], [18, 0.5, 0], [20.8, 0.4, 0.3], [21.6, 0.4, 1], [33.9, 0.4, 1], [56.3, 0.4, 1], [84.8, 0.35, 1], [DUR, 0.3, 1]];
      // ambiente baixo no bloco inteiro (nunca silêncio digital)
      k.noise(0, { dur: DUR, color: 'brown', filter: 'lowpass', f: 400, a: 1.2, hold: DUR - 1.6, gain: 0.14, bus: 'amb' });
      ev(0, 'ambient', 'rua de dia numa cidade colonial, vento e pássaros ao longe', { som: 'calm sunny street outside an old colonial building, soft wind and a few distant birds', som_dur: 5, som_inicio: true });
      ev(2.0, 'ambient', 'sala de arquivo antiga, ar parado e eco leve', { som: 'quiet old archive room with high ceiling, still air and faint echo', som_dur: 14, som_inicio: true });
      // porta pesada
      k.play('door', 0.4, { gain: 0.9 }); k.play('thud', 0.4, { gain: 0.5, f: 70 }); k.play('wind', 0.3, { dur: 2.5, gain: 0.08 }); ev(0.4, 'door', 'porta pesada de madeira abre', { som: 'sint' });
      // onze volumes: um toque seco em cada
      for (let i = 0; i < 11; i++) { const t = +(VOL + i * 0.16 + 0.12).toFixed(2); k.play('tock', t, { gain: 0.16, f: 150 + i * 6, pan: -0.5 + i * 0.1 }); ev(t, 'tock', `volume ${i + 1} desliza na estante`, { som: 'sint' }); }
      k.play('swish', 5.4, { gain: 0.1, dur: 1.2 });
      // passos dos carregadores e o esquife (a partir de 8,5)
      for (let i = 0; i < 20; i++) { const t = +(8.55 + i * 0.6).toFixed(2); if (t > 20.8) break; k.play('thud', t, { gain: 0.11, f: 95 + (i % 2) * 14, pan: Math.max(-0.6, Math.min(0.6, -0.3 + i * 0.04)) }); if (i % 3 === 0) ev(t, 'thud', 'passos dos carregadores', { som: 'sint' }); }
      k.play('flap', 8.6, { dur: 9, gain: 0.06, every: 0.5 });
      ev(17.6, 'ambient', 'rua aberta de dia, passos na terra e vento', { som: 'open street in daylight, footsteps on dirt and a light wind', som_dur: 4, som_inicio: true });
      // passa para a sala de leitura
      k.play('whoosh', 20.7, { gain: 0.35, dur: 1.0 }); ev(20.7, 'whoosh', 'a luz do dia some e a sala de leitura aparece', { som: 'sint' });
      ev(21.4, 'ambient', 'sala de leitura silenciosa, papel e lâmpada', { som: 'very quiet reading room with a lamp humming and faint paper rustle', som_dur: 18, som_inicio: true });
      // pena em cada coluna
      COLS.slice(0, 5).forEach(([n, , , tw]) => { k.play('stroke', tw, { gain: 0.5, dur: 0.6 }); ev(tw, 'stroke', `pena risca a coluna ${n}`, { som: 'sint' }); });
      k.play('stroke', 31.6, { gain: 0.5, dur: 1.6 }); ev(31.7, 'stroke', 'pena aponta as marcas de propriedade', { som: 'sint' }); k.play('thud', 32.1, { gain: 0.5, f: 78 }); ev(32.1, 'thud', 'toque grave nas marcas de propriedade', { som: 'sint' });
      // páginas viram cada vez mais rápido; contador
      FLIPS.forEach((f, i) => { k.play('paper', f.t0 + f.d * 0.35, { dur: Math.max(0.12, f.d * 0.6), gain: 0.14 + Math.min(0.08, i * 0.004), pan: -0.3 + (i % 3) * 0.3 }); if (i < 10 || i % 4 === 0) ev(+(f.t0 + f.d * 0.35).toFixed(2), 'paper', 'página vira', { som: 'sint' }); });
      for (let t = 40.4; t < 43.3; t += 0.07) k.play('tick', +t.toFixed(2), { gain: 0.05, f: 2600 + (t - 40.4) * 400 });
      k.play('riser', 41.4, { gain: 0.14, dur: 1.9 }); k.play('ding', 43.3, { gain: 0.3, f: 'A4' }); k.play('thud', 43.3, { gain: 0.45, f: 62 }); ev(43.3, 'ding', 'o contador chega a 80 mil', { som: 'sint' });
      k.play('riser', 53.6, { gain: 0.12, dur: 0.8 }); k.play('ding', 54.4, { gain: 0.3, f: 'D5' }); k.play('thud', 54.4, { gain: 0.4, f: 58 }); ev(54.4, 'ding', '"80 a 100 mil" aparece', { som: 'sint' });
      // desliza ao certificado
      k.play('whoosh', 56.6, { gain: 0.3, dur: 1.6 }); ev(56.6, 'whoosh', 'a câmera desliza pela mesa até o certificado', { som: 'sint' });
      k.play('paper', 61.4, { dur: 0.5, gain: 0.2 }); k.play('ding', 63.9, { gain: 0.16, f: 'E5' }); ev(63.9, 'ding', 'o certificado em 2009', { som: 'sint' });
      // livro fecha em "guardados"; selo
      k.play('thud', CLOSE + 0.38, { gain: 1.0, f: 66 }); k.play('impact', CLOSE + 0.38, { gain: 0.4 }); k.play('paper', CLOSE + 0.3, { dur: 0.3, gain: 0.2 }); ev(CLOSE + 0.38, 'thud', 'o livro fecha com um baque seco', { som: 'sint' });
      k.play('stamp', 72.15, { gain: 0.7 }); k.play('thud', 72.15, { gain: 0.3, f: 90 }); ev(72.15, 'stamp', 'selo genérico pousa sobre a pilha', { som: 'sint' });
      // mapa
      k.play('whoosh', 74.5, { gain: 0.3, dur: 1.8 }); ev(74.5, 'whoosh', 'a câmera desliza ao mapa', { som: 'sint' });
      k.play('erase', 82.5, { dur: 2.2, gain: 0.3 }); k.play('thud', 82.55, { gain: 0.5, f: 55 }); ev(82.55, 'thud', 'grave baixo em "apagando"', { som: 'sint' });
      k.noise(84.8, { dur: 4, color: 'brown', filter: 'lowpass', f: 120, a: 1.5, hold: 1.5, gain: 0.06, bus: 'amb' });
    },
  };
})());
