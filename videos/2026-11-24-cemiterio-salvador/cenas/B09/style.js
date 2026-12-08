// B09 v7 — Ato 4a (505,833–587,859 s -> 82,026 s local, C34–C38).
// 2 zonas no mesmo mundo 3D ligadas por transição suave de névoa (J = 20.32 s):
//   A (x = 0,   0.000–20.320 s, C34–C35): sala de arquivo da Santa Casa de dia -> porta abre (0.15–1.35) -> 11 volumes grossos pulsam um a um na estante (1.68–3.50) -> travelling às 3 molduras (centro com cena-58-livro-bangue-1764-1772.jpg de longe, 5.2–8.1) -> esquife simples de madeira (banguê) carregado por 2 silhuetas sai pela arcada rumo ao antigo terreno (8.43–18.32) -> [respiro 2] (18.317–20.317) seguindo o esquife ao ar livre.
//   Z (x = 300, 20.320–82.026 s, C36–C38): sala de leitura à luz de lâmpada quente com 4 estações contínuas na mesa comprida:
//     - Livro aberto (SB = 300): close da página real cena-22-56-livro-bangue-p71v-72.jpg (sem ano na tela!), realces âmbar e pena percorrendo NOME (21.75), ETNIA (22.35), VIAGEM (23.73), DONO (25.37), CUSTO (26.71) e MARCAS DE PROPRIEDADE no canto (30.35) -> [respiro 2] (32.993–34.993).
//     - Virada de páginas (34.99–49.8): folhas viram cada vez mais rápido com contador subindo até 80 MIL (37.93) -> páginas em branco intercaladas em "nem chegavam ao livro / caridade" (42.5–47.5) -> para em 80 A 100 MIL (48.45).
//     - Comparativo 3D limpo (SG = 307.5, 50.39–59.46): barra comparativa lado a lado CAMPO DA PÓLVORA (80–100 MIL) vs PRETOS NOVOS, RIO (20–30 MIL) -> [respiro 2] (57.458–59.458).
//     - Dois lados (SC = 315.5 e SM = 321.5, 59.46–82.026): diploma MEMÓRIA DO MUNDO — UNESCO (2009) iluminado -> livro fecha em "guardados" (68.43) e selo pousa em "reconhecimento oficial" (69.37) -> desliza ao mapa onde Campo Santo ganha força (75.63) e contorno do Campo da Pólvora apaga em "apagando" (77.77) -> [respiro 2] (80.026–82.026) recua enquadrando os dois lados juntos.
window.PRELOAD = [
  new Promise((res) => { const s = document.createElement('script'); s.src = './qkit.js'; s.onload = res; s.onerror = res; document.head.appendChild(s); }),
  new Promise((res) => { const im = new Image(); im.onload = () => { window.__livroCapa = im; res(); }; im.onerror = () => res(); im.src = './cena-58-livro-bangue-1764-1772.jpg'; }),
  new Promise((res) => { const im = new Image(); im.onload = () => { window.__livroPag = im; res(); }; im.onerror = () => res(); im.src = './cena-22-56-livro-bangue-p71v-72.jpg'; }),
];

window.STYLE = window.registerStyle((() => {
  const DUR = 82.026;
  const J = 20.32, ZX = 300;
  const DIPC = '#281c14';
  const zoneOf = (t) => (t < J ? 'A' : 'Z');

  // Estações ao longo da mesa comprida na zona Z
  const SB = ZX;          // livro aberto + páginas virando
  const SG = ZX + 8.0;    // barra comparativa 3D (Salvador vs Rio)
  const SC = ZX + 16.5;   // diploma UNESCO + pilha de livros da Santa Casa
  const SM = ZX + 22.3;   // mapa com Campo da Pólvora apagando vs Campo Santo

  // Gatilhos exatos de media/pt-br-historia/cemiterio/blocos/B09/words.json
  const T = {
    door0: 0.15, door1: 1.35,
    vols: 1.68,          // "onze volumes"
    bangueTit: 6.83,     // "Livros do Banguê."
    esquife: 8.43,       // "Banguê era o esquife simples"
    transporte: 14.95,   // "transporte e cobrava pelo enterro"
    resp1a: 18.317, resp1b: 20.317,
    nome: 21.75,         // "um nome."
    etnia: 22.35,        // "etnia"
    viagem: 23.73,       // "viagem"
    dono: 25.37,         // "nome do dono."
    custo: 26.71,        // "custou"
    marcas: 30.35,       // "marcas de propriedade"
    resp2a: 32.993, resp2b: 34.993,
    flips0: 35.15,       // "Em pouco mais de um século..."
    mil80: 37.93,        // "oitenta mil"
    semLivro: 43.13,     // "muitos enterros nem chegavam ao livro"
    caridade: 46.65,     // "caridade."
    mil100: 48.45,       // "oitenta e cem mil pessoas."
    medida: 50.39,       // "Para ter uma medida:"
    pretos: 53.59,       // "Pretos Novos"
    vinte30: 55.49,      // "vinte a trinta mil"
    resp3a: 57.458, resp3b: 59.458,
    diploma: 62.11,      // "diploma Memória do Mundo"
    unesco: 63.93,       // "UNESCO."
    santaCasa: 64.99,    // "Para a Santa Casa"
    guardados: 68.43,    // "guardados"
    oficial: 69.37,      // "reconhecimento oficial."
    olivieri: 70.75,     // "Silvana Olivieri via de outro jeito."
    novo: 75.63,         // "cemitério novo"
    apagando: 77.77,     // "apagando a existência do Campo da Pólvora."
    resp4a: 80.026, resp4b: 82.026,
  };

  // Carregadores do banguê (Zona A)
  const WALK0 = 8.40, WSPD = 1.65, WX0 = 2.6, WZ = 0.9;
  const carrierX = (t) => WX0 + WSPD * (t - WALK0);

  // Colunas sobre a página real aberta (PW = 5.4, PD = 3.5)
  const PW = 5.4, PD = 3.5;
  const COLS = [
    ['NOME',   0.25, 1.25, T.nome],
    ['ETNIA',  1.25, 2.15, T.etnia],
    ['VIAGEM', 2.15, 3.05, T.viagem],
    ['DONO',   3.05, 3.95, T.dono],
    ['CUSTO',  3.95, 4.65, T.custo],
    ['MARCAS', 4.65, 5.25, T.marcas],
  ];
  const PEN = K.track([
    [J,      [SB + 0.1, 1.75, -0.5]],
    [21.4,   [SB + 0.75, 0.96, -1.25], 'out'],
    [22.1,   [SB + 0.75, 0.78, -1.25], 'linear'],
    [22.35,  [SB + 1.70, 0.78, -1.25], 'inOut'],
    [23.73,  [SB + 2.60, 0.78, -1.25], 'inOut'],
    [25.37,  [SB + 3.50, 0.78, -1.25], 'inOut'],
    [26.71,  [SB + 4.30, 0.78, -1.25], 'inOut'],
    [28.5,   [SB + 4.60, 0.95,  0.40], 'inOut'],
    [30.2,   [SB + 4.95, 0.78, -0.80], 'inOut'],
    [32.6,   [SB + 4.95, 0.78,  0.55], 'inOut'],
    [34.2,   [SB + 6.40, 2.30,  0.55], 'inOut'],
  ]);

  // Viradas de página (35.15 até 48.35): intercalando páginas em branco em 42.5–47.6!
  const FLIPS = [];
  {
    let t = T.flips0, d = 0.85, idx = 0;
    while (t < T.mil100 - 0.15) {
      const blank = t > 42.4 && t < 47.6 && (idx % 2 === 1);
      FLIPS.push({ t0: +t.toFixed(3), d, blank });
      t += Math.max(0.11, d * 0.56);
      d = Math.max(0.22, d * 0.89);
      idx++;
    }
  }
  const fmtN = (n) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');

  // Câmeras Zona A (sala de arquivo -> 11 volumes -> moldura de longe -> esquife saindo -> [respiro 2])
  const CAMA = K.mpath([
    [0.0,   [0.0,  1.75, 18.5]],
    [1.65,  [0.0,  1.85,  9.8]],
    [3.5,   [0.4,  1.95,  3.3]],
    [5.2,   [3.8,  2.25,  4.0]],
    [7.2,   [10.0, 2.60,  5.9]],
    [8.4,   [5.6,  1.70,  6.5]],
    [11.2,  [9.8,  1.70,  6.1]],
    [14.5,  [14.8, 1.70,  5.8]],
    [17.0,  [16.2, 1.65,  6.5]],
    [18.32, [16.0, 1.60,  5.8]],
    [J,     [15.8, 1.55,  3.6]],
  ]);
  const AIMA = K.mpath([
    [0.0,   [0.0,  2.15, -4.2]],
    [1.65,  [0.2,  2.15, -5.3]],
    [3.5,   [0.3,  2.15, -5.3]],
    [5.2,   [6.2,  2.55, -5.5]],
    [7.2,   [10.2, 2.85, -5.7]],
    [8.4,   [3.9,  1.20, WZ]],
    [11.2,  [8.4,  1.20, WZ]],
    [14.5,  [13.6, 1.20, WZ]],
    [17.0,  [18.5, 1.25, 1.1]],
    [18.32, [21.2, 1.25, 0.9]],
    [J,     [26.0, 1.25, 0.9]],
  ]);
  const FOVA = K.track([[0, 40], [3.5, 38], [7.2, 34], [8.4, 36], [J, 38]]);

  // Câmeras Zona Z (close página real -> viradas -> barra comparativa -> UNESCO/Santa Casa -> Mapa apagando -> Dois Lados)
  const PY = 0.72;
  const CAMZ = K.mpath([
    [J,      [SB + 0.1, 3.55, 4.1]],
    [21.75,  [SB + 0.7, 2.65, 2.75]],
    [22.9,   [SB + 1.7, 2.65, 2.75]],
    [24.4,   [SB + 2.7, 2.65, 2.75]],
    [26.2,   [SB + 3.8, 2.65, 2.75]],
    [28.4,   [SB + 3.6, 3.20, 3.45]],
    [30.35,  [SB + 4.5, 2.05, 2.65]],
    [32.99,  [SB + 4.35, 1.92, 2.35]],
    [34.99,  [SB + 4.65, 1.88, 1.95]],
    // C37 virada de páginas
    [36.5,   [SB + 0.9, 5.10, 5.85]],
    [43.0,   [SB + 0.3, 5.35, 5.15]],
    [48.5,   [SB + 0.8, 4.75, 4.95]],
    // C37 barra comparativa 3D (SG)
    [50.6,   [SG - 0.5, 3.05, 8.50]],
    [53.8,   [SG + 0.0, 2.95, 8.20]],
    [57.46,  [SG + 0.3, 2.85, 7.95]],
    [59.46,  [SG + 0.7, 2.95, 8.15]],
    // C38 diploma UNESCO + livros Santa Casa (SC)
    [61.6,   [SC - 0.6, 4.15, 5.60]],
    [64.2,   [SC + 0.0, 4.25, 5.05]],
    [66.8,   [SC + 0.2, 3.35, 5.10]],
    [68.8,   [SC + 0.4, 2.85, 4.65]],
    [70.6,   [SC + 0.8, 3.15, 5.05]],
    // C38 mapa Olivieri apagando Campo da Pólvora (SM)
    [72.6,   [SM - 1.2, 4.10, 4.40]],
    [75.6,   [SM - 0.4, 3.55, 3.50]],
    [77.8,   [SM - 1.2, 2.35, 2.35]],
    [79.7,   [SM - 1.1, 2.60, 2.65]],
    // [respiro 2] (80.026–82.026): recua enquadrando OS DOIS LADOS juntos (SC à esquerda + SM à direita)
    [80.8,   [(SC + SM) / 2 - 0.2, 4.35, 9.60]],
    [DUR,    [(SC + SM) / 2 + 0.3, 4.55, 10.40]],
  ]);
  const AIMZ = K.mpath([
    [J,      [SB + 0.6, PY, -0.5]],
    [21.75,  [SB + 0.7, PY, -0.8]],
    [22.9,   [SB + 1.7, PY, -0.8]],
    [24.4,   [SB + 2.7, PY, -0.8]],
    [26.2,   [SB + 3.8, PY, -0.8]],
    [28.4,   [SB + 3.0, PY,  0.0]],
    [30.35,  [SB + 4.8, PY, -0.15]],
    [32.99,  [SB + 4.85, PY, -0.20]],
    [34.99,  [SB + 4.85, PY, -0.05]],
    [36.5,   [SB + 0.0, 0.50, 0.0]],
    [43.0,   [SB + 0.0, 0.50, 0.0]],
    [48.5,   [SB + 0.0, 0.50, 0.0]],
    [50.6,   [SG + 0.0, 1.90, 0.0]],
    [53.8,   [SG + 0.0, 1.85, 0.0]],
    [57.46,  [SG + 0.0, 1.85, 0.0]],
    [59.46,  [SG + 0.2, 1.90, 0.0]],
    [61.6,   [SC + 0.0, 4.25, -1.8]],
    [64.2,   [SC + 0.0, 4.35, -1.9]],
    [66.8,   [SC + 0.0, 2.75, -0.2]],
    [68.8,   [SC + 0.0, 2.15,  0.4]],
    [70.6,   [SC + 0.4, 2.25,  0.2]],
    [72.6,   [SM - 0.3, 0.05,  0.0]],
    [75.6,   [SM + 0.2, 0.05,  0.0]],
    [77.8,   [SM - 1.4, 0.05, -0.2]],
    [79.7,   [SM - 1.1, 0.05, -0.1]],
    [80.8,   [(SC + SM) / 2, 2.05, -0.5]],
    [DUR,    [(SC + SM) / 2, 2.15, -0.5]],
  ]);
  const FOVZ = K.track([[J, 38], [29, 35], [33, 32], [36, 38], [50, 36], [60, 38], [72, 36], [80, 40], [DUR, 40]]);

  // Mapa na estação SM (4.8 x 3.3 m)
  const MW = 4.8, MH = 3.3, CROSS = [-1.65, 0.28], CS = [1.05, -0.10];
  const crossK = K.track([[0, 1], [T.apagando - 0.1, 1], [80.1, 0.08]]);
  const csK = K.track([[0, 0.45], [T.novo - 0.2, 0.45], [T.apagando + 0.3, 1.0]]);

  // ---------------- Texturas de página real, páginas em branco, certificado UNESCO e mapa
  const realPageTex = () => K.canvasTex(2048, 1580, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, w, 0);
    g.addColorStop(0, '#c8b282'); g.addColorStop(0.08, '#e8d7a8'); g.addColorStop(1, '#dfd09e');
    c.fillStyle = g; c.fillRect(0, 0, w, h);
    const im = window.__livroPag;
    if (im) {
      // Recorte limpo focado no miolo manuscrito sem margem de mesa e sem ano impresso
      const sx = im.width * 0.06, sy = im.height * 0.08, sw = im.width * 0.88, sh = im.height * 0.84;
      c.save();
      c.filter = 'contrast(1.14) brightness(0.95) sepia(0.22)';
      c.drawImage(im, sx, sy, sw, sh, 0, 0, w, h);
      c.restore();
    }
    // Vinheta de encadernação na lombada + faixa discreta de marcas à tinta na margem direita
    const vg = c.createLinearGradient(0, 0, w * 0.14, 0);
    vg.addColorStop(0, 'rgba(55,32,14,0.48)'); vg.addColorStop(1, 'rgba(55,32,14,0)');
    c.fillStyle = vg; c.fillRect(0, 0, w * 0.14, h);
    // Marcas de propriedade desenhadas a tinta escura no canto direito da margem
    c.strokeStyle = 'rgba(34,18,8,0.88)'; c.lineWidth = 8; c.lineCap = 'round';
    const mx = w * 0.905;
    for (let r = 0; r < 6; r++) {
      const cy = h * (0.24 + r * 0.12), s = 30;
      c.beginPath();
      if (r % 3 === 0) { c.arc(mx, cy, s * 0.65, 0, 6.283); c.moveTo(mx - s, cy); c.lineTo(mx + s, cy); }
      else if (r % 3 === 1) { c.moveTo(mx - s * 0.7, cy + s * 0.55); c.lineTo(mx, cy - s * 0.75); c.lineTo(mx + s * 0.7, cy + s * 0.55); c.closePath(); }
      else { c.moveTo(mx, cy - s * 0.8); c.lineTo(mx, cy + s * 0.8); c.moveTo(mx - s * 0.65, cy - s * 0.15); c.lineTo(mx + s * 0.65, cy - s * 0.15); }
      c.stroke();
    }
  });

  const ledgerTex = (seed, blank = false) => K.canvasTex(1200, 820, (c, w, h) => {
    const R = K.rng(seed);
    const g = c.createLinearGradient(0, 0, w, 0);
    g.addColorStop(0, blank ? '#d6c69c' : '#cdb88a');
    g.addColorStop(0.08, blank ? '#f3e9cc' : '#e8d8aa');
    g.addColorStop(1, blank ? '#ece0be' : '#e2d09e');
    c.fillStyle = g; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 360; i++) {
      c.fillStyle = `rgba(120,80,40,${R() * 0.045})`;
      c.beginPath(); c.arc(R() * w, R() * h, 2 + R() * 18, 0, 7); c.fill();
    }
    if (blank) {
      // Página em branco com apenas pautas pálidas ("enterros que nem chegavam ao livro")
      c.strokeStyle = 'rgba(110,80,50,0.16)'; c.lineWidth = 1.6;
      for (let y = 90; y < h - 50; y += 52) { c.beginPath(); c.moveTo(55, y); c.lineTo(w - 55, y); c.stroke(); }
      return;
    }
    c.strokeStyle = 'rgba(65,38,18,0.62)'; c.lineWidth = 3;
    c.strokeRect(50, 48, w - 100, h - 96);
    for (const x of [240, 440, 640, 840, 1010]) { c.beginPath(); c.moveTo(x, 48); c.lineTo(x, h - 48); c.stroke(); }
    c.strokeStyle = 'rgba(42,24,12,0.78)'; c.lineWidth = 2.6;
    for (let r = 0; r < 12; r++) {
      const y = 110 + r * 54;
      for (const [x0, x1] of [[65, 225], [255, 425], [455, 625], [655, 825], [855, 990]]) {
        const len = (x1 - x0) * (0.45 + R() * 0.5);
        c.beginPath();
        for (let dx = 0; dx < len; dx += 4) {
          const yy = y + Math.sin(dx * 0.22 + r + seed) * 3.5 + Math.cos(dx * 0.09 + x0) * 2.5;
          dx === 0 ? c.moveTo(x0, yy) : c.lineTo(x0 + dx, yy);
        }
        c.stroke();
      }
    }
  });

  const certTex = () => K.canvasTex(1500, 1100, (c, w, h) => {
    const R = K.rng(62);
    const g = c.createRadialGradient(w / 2, h / 2, h * 0.18, w / 2, h / 2, w * 0.8);
    g.addColorStop(0, '#f8eed6'); g.addColorStop(1, '#dcc799');
    c.fillStyle = g; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 420; i++) {
      c.fillStyle = `rgba(120,80,40,${R() * 0.045})`;
      c.beginPath(); c.arc(R() * w, R() * h, 3 + R() * 20, 0, 7); c.fill();
    }
    c.strokeStyle = '#6a4a22'; c.lineWidth = 16; c.strokeRect(46, 46, w - 92, h - 92);
    c.lineWidth = 4; c.strokeRect(80, 80, w - 160, h - 160);
    for (const [x, y] of [[120, 120], [w - 120, 120], [120, h - 120], [w - 120, h - 120]]) {
      c.beginPath(); c.arc(x, y, 28, 0, 7); c.stroke();
      c.beginPath(); c.arc(x, y, 11, 0, 7); c.fill();
    }
    c.fillStyle = '#26190e'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.font = '600 132px "Playfair"'; c.fillText('MEMÓRIA', w / 2, 245); c.fillText('DO MUNDO', w / 2, 395);
    c.fillStyle = '#7a5418'; c.fillRect(w / 2 - 350, 480, 700, 7);
    c.fillStyle = '#2a4a6e'; c.font = '400 96px "Anton"'; c.fillText('UNESCO  ·  2009', w / 2, 585);
    c.fillStyle = '#4a3520'; c.font = '600 46px "Inter"'; c.fillText('LIVROS DO BANGUÊ · SANTA CASA DA BAHIA', w / 2, 710);
    c.fillStyle = 'rgba(40,30,20,0.42)';
    for (let i = 0; i < 2; i++) c.fillRect(w / 2 - 380 + i * 40, 810 + i * 44, 760 - i * 80, 10);
    // Selo dourado oficial
    c.save(); c.translate(w - 245, h - 220);
    c.fillStyle = '#c9962f'; c.beginPath(); c.arc(0, 0, 112, 0, 7); c.fill();
    c.strokeStyle = '#7a5418'; c.lineWidth = 8;
    c.beginPath(); c.arc(0, 0, 96, 0, 7); c.stroke();
    c.beginPath(); c.arc(0, 0, 50, 0, 7); c.stroke();
    for (let i = 0; i < 24; i++) {
      const a = i / 24 * Math.PI * 2;
      c.beginPath(); c.moveTo(Math.cos(a) * 58, Math.sin(a) * 58); c.lineTo(Math.cos(a) * 88, Math.sin(a) * 88); c.stroke();
    }
    c.restore();
  });

  const mapTex = () => K.canvasTex(1440, 990, (c, w, h) => {
    const R = K.rng(88);
    const g = c.createRadialGradient(w / 2, h / 2, h * 0.2, w / 2, h / 2, w * 0.8);
    g.addColorStop(0, '#ecd9ae'); g.addColorStop(1, '#c4a068');
    c.fillStyle = g; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 1100; i++) {
      c.fillStyle = `rgba(120,80,40,${R() * 0.055})`;
      c.beginPath(); c.arc(R() * w, R() * h, 2 + R() * 20, 0, 7); c.fill();
    }
    const ink = 'rgba(70,42,20,0.82)'; c.strokeStyle = ink; c.lineCap = 'round';
    c.lineWidth = 9; c.strokeRect(30, 30, w - 60, h - 60); c.lineWidth = 3; c.strokeRect(52, 52, w - 104, h - 104);
    c.fillStyle = 'rgba(105,138,142,0.32)';
    c.beginPath(); c.moveTo(w - 60, 52);
    for (let y = 52; y <= h - 52; y += 30) c.lineTo(w - 60 - (210 + Math.sin(y * 0.01) * 80 + K.hash(y, 3) * 20), y);
    c.lineTo(w - 60, h - 52); c.closePath(); c.fill();
    c.lineWidth = 3; c.beginPath();
    for (let y = 52; y <= h - 52; y += 30) {
      const x = w - 60 - (210 + Math.sin(y * 0.01) * 80 + K.hash(y, 3) * 20);
      y === 52 ? c.moveTo(x, y) : c.lineTo(x, y);
    }
    c.stroke();
    c.save(); c.translate(w / 2, h / 2); c.rotate(0.14); c.translate(-w / 2, -h / 2);
    for (let gy = 0; gy < 8; gy++) for (let gx = 0; gx < 9; gx++) {
      const x = 120 + gx * 112 + R() * 8, y = 100 + gy * 108 + R() * 8;
      if (x > w - 380) continue;
      c.lineWidth = 2.4; c.strokeRect(x, y, 66 + R() * 20, 70 + R() * 20);
    }
    c.restore();
    const rx = 180, ry = 200; c.lineWidth = 2.5;
    c.beginPath(); c.arc(rx, ry, 54, 0, 7); c.stroke();
    c.beginPath(); c.moveTo(rx, ry - 80); c.lineTo(rx + 12, ry); c.lineTo(rx, ry + 80); c.lineTo(rx - 12, ry); c.closePath(); c.stroke();
  });

  const overlayTex = (kind) => K.canvasTex(1440, 990, (c, w, h) => {
    const px = (u, v) => [(0.5 + u / MW) * w, (0.5 - v / MH) * h];
    c.lineCap = 'round'; c.lineJoin = 'round';
    if (kind === 'cross') {
      const [cx, cy] = px(CROSS[0], CROSS[1]);
      c.strokeStyle = 'rgba(165,42,20,0.92)'; c.lineWidth = 10; c.setLineDash([18, 12]);
      c.strokeRect(cx - 165, cy - 190, 560, 410); c.setLineDash([]);
      c.strokeStyle = 'rgba(30,14,6,0.96)'; c.lineWidth = 42;
      c.beginPath(); c.moveTo(cx, cy - 140); c.lineTo(cx, cy + 170); c.moveTo(cx - 95, cy - 65); c.lineTo(cx + 95, cy - 65); c.stroke();
      c.lineWidth = 34;
      c.beginPath(); c.moveTo(cx + 185, cy - 120); c.lineTo(cx + 250, cy - 10); c.lineTo(cx + 315, cy - 120); c.moveTo(cx + 250, cy - 10); c.lineTo(cx + 250, cy + 165); c.stroke();
      c.fillStyle = 'rgba(34,16,8,0.95)'; c.font = '400 54px "Anton"'; c.textAlign = 'center';
      c.fillText('CAMPO DA PÓLVORA', cx + 115, cy + 275);
    } else {
      const [cx, cy] = px(CS[0], CS[1]);
      c.strokeStyle = 'rgba(30,14,6,0.96)'; c.lineWidth = 30; c.strokeRect(cx - 210, cy - 140, 420, 280);
      c.lineWidth = 16;
      for (const [dx, dy] of [[-210, -140], [210, -140], [-210, 140], [210, 140]]) { c.beginPath(); c.arc(cx + dx, cy + dy, 22, 0, 7); c.stroke(); }
      c.lineWidth = 22; c.strokeRect(cx - 66, cy - 48, 132, 96);
      c.beginPath(); c.moveTo(cx, cy - 48); c.lineTo(cx, cy - 112); c.moveTo(cx - 26, cy - 86); c.lineTo(cx + 26, cy - 86); c.stroke();
      c.fillStyle = 'rgba(34,16,8,0.95)'; c.font = '400 54px "Anton"'; c.textAlign = 'center';
      c.fillText('CAMPO SANTO', cx, cy + 215);
    }
  });

  return {
    id: 'cemiterio-B09', name: 'B09 Ato 4a v7', duration: DUR,
    fonts: ['400 150px "Anton"', '600 150px "Playfair"', '600 150px "Inter"'],
    render: { samples: 32, shutter: 0.30, tone: 'neutral', exposure: 1.08, bloom: 0.34, bloomThreshold: 1.15, vignette: 0.13, grain: 0.012, fov: 38, near: 0.05, far: 900, background: '#cfe2f2', shadows: true },

    build(S) {
      const { THREE, scene, camera } = S;
      const LP = window.QK, { PAL, B, MAT } = LP;
      const C = (h) => new THREE.Color(h);
      const castAll = (o) => o.traverse((m) => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });
      const inst = (par, geo, n, mat) => { const m = new THREE.InstancedMesh(geo, mat || MAT, n); m.castShadow = true; m.receiveShadow = true; m.frustumCulled = false; par.add(m); return m; };
      const std = (o) => new THREE.MeshStandardMaterial(Object.assign({ roughness: 0.9 }, o));

      K.env(S, { top: '#8cb6e0', horizon: '#e6eef4', bottom: '#8c8070', intensity: 0.55, panels: [{ pos: [0, 6, 30], size: [30, 10], color: '#ffffff', power: 1.4 }] });
      const sun = K.sun(S, { pos: [-30, 55, 70], target: [8, 0, 2], color: '#ffe8c4', power: 3.3, size: 60, soft: 1.0, mapSize: 4096, far: 260, normalBias: 0.03 });
      const skyL = K.skyLight(S, { color: '#b8d0ee', power: 0.82, size: 60, center: [20, 0, 0], mapSize: 2048, spread: 0.9 });
      scene.fog = new THREE.Fog('#f2e2cc', 90, 340);
      const sky = LP.sky(S, { top: '#6fa9d6', mid: '#cfe0ec', low: '#f6e4cc', glowDir: [-0.4, 0.45, 0.8], glowC: '#ffe6c0', glow: 0.3 });
      const LTA = { top: C('#6fa9d6'), mid: C('#cfe0ec'), low: C('#f6e4cc'), fog: C('#f2e2cc') };
      const LTZ = { top: C('#0f111c'), mid: C('#161824'), low: C('#1d1e2b'), fog: C('#1a130e') };
      const dipAt = (t) => 1 - K.smooth(0, 0.38, Math.abs(t - J));

      const frameG = (w, h, tex, seed) => {
        const g = new THREE.Group(), b = B(seed), bd = 0.16, dp = 0.12;
        b.box(w, bd, dp, [0, h / 2 - bd / 2, 0], PAL.woodLight, { amt: 0.5 });
        b.box(w, bd, dp, [0, -h / 2 + bd / 2, 0], PAL.woodLight, { amt: 0.5 });
        b.box(bd, h, dp, [-w / 2 + bd / 2, 0, 0], PAL.woodLight, { amt: 0.5 });
        b.box(bd, h, dp, [w / 2 - bd / 2, 0, 0], PAL.woodLight, { amt: 0.5 });
        b.box(w, h, dp * 0.4, [0, 0, -dp * 0.35], PAL.wood, { amt: 0.4 });
        g.add(b.mesh());
        const pic = new THREE.Mesh(
          new THREE.PlaneGeometry(w - 2 * bd, h - 2 * bd),
          new THREE.MeshStandardMaterial({ map: tex, emissiveMap: tex, emissive: '#ffffff', emissiveIntensity: 0.25, roughness: 0.85 })
        );
        pic.position.z = 0.012; pic.receiveShadow = true; g.add(pic); castAll(g); return g;
      };
      const cols = ['#6e3a24', '#5a2e1e', '#3c3226', '#7a4a2a', '#2f3a2e', '#8a5a34', '#4a2430', '#6a5a40'];

      // ================================================= A: SALA DE ARQUIVO DA SANTA CASA + ESQUIFE BANGUÊ (x = 0)
      const gA = new THREE.Group(); scene.add(gA);
      gA.add(LP.ground({ x0: -70, x1: 120, z0: -60, z1: 70, n: 60, m: 40, h: () => -0.03, col: (x, z) => (K.hash(Math.floor(x / 2), Math.floor(z / 2)) < 0.3 ? '#d4b886' : '#dfc796'), seed: 21 }));
      gA.add(LP.ground({ x0: -14, x1: 18, z0: -6, z1: 8, n: 32, m: 14, h: () => 0.03, col: (x, z) => (((Math.floor(x) + Math.floor(z)) & 1) ? '#b09370' : '#9a7d5a'), seed: 22 }));
      {
        const b = B(100), WC = '#e9dcc0', WT = { amt: 0.35, seg: 4, segY: 2 };
        b.box(32.4, 7, 0.4, [2, 3.5, -6.2], WC, WT);
        b.box(0.4, 7, 14.4, [-14.2, 3.5, 1], WC, WT);
        b.box(12.7, 7, 0.4, [-7.65, 3.5, 8.2], WC, WT);
        b.box(16.9, 7, 0.4, [9.75, 3.5, 8.2], WC, WT);
        b.box(2.6, 3.7, 0.4, [0, 5.15, 8.2], WC, WT);
        b.box(0.4, 7, 5.6, [18.2, 3.5, -3.6], WC, WT);
        b.box(0.4, 7, 2.8, [18.2, 3.5, 7.0], WC, WT);
        b.box(0.4, 3.6, 6.4, [18.2, 5.2, 2.4], WC, WT);
        b.box(32.8, 0.4, 14.8, [2, 7.2, 1], '#5a4030', { amt: 0.4, seg: 6 });
        for (let i = -3; i <= 4; i++) b.box(0.4, 0.5, 14.4, [i * 4 - 0.5, 6.9, 1], '#3a281c', { amt: 0.4 });
        b.box(32.4, 1.2, 0.5, [2, 0.6, -5.9], '#4a2e22', { amt: 0.35, seg: 6 });
        b.box(0.5, 1.2, 14.4, [-13.9, 0.6, 1], '#4a2e22', { amt: 0.35 });
        b.box(4.4, 0.18, 0.5, [-7, 1.45, -5.95], '#3a281c');
        b.box(4.4, 0.18, 0.5, [-7, 4.55, -5.95], '#3a281c');
        b.box(0.18, 3.2, 0.5, [-9.1, 3, -5.95], '#3a281c');
        b.box(0.18, 3.2, 0.5, [-4.9, 3, -5.95], '#3a281c');
        b.box(0.1, 3.1, 0.3, [-7, 3, -5.9], '#3a281c');
        b.box(4.2, 0.1, 0.3, [-7, 3, -5.9], '#3a281c');
        for (const x of [-11, -7.5, -4, 4, 7.5, 11, 14.5]) {
          b.box(1.1, 1.6, 0.12, [x, 3.0, 8.45], '#3a2a20', { amt: 0.2 });
          b.box(1.5, 0.12, 0.2, [x, 2.15, 8.5], '#e0d0b0', { amt: 0.2 });
          b.box(0.5, 1.5, 0.08, [x - 0.62, 3.0, 8.5], '#5a3a28', { amt: 0.3 });
          b.box(0.5, 1.5, 0.08, [x + 0.62, 3.0, 8.5], '#5a3a28', { amt: 0.3 });
        }
        const m = b.mesh(); castAll(m); gA.add(m);
      }
      const win = new THREE.Mesh(new THREE.PlaneGeometry(4.0, 3.0), new THREE.MeshBasicMaterial({ color: '#f4f8ff', fog: false }));
      win.position.set(-7, 3, -5.95); gA.add(win);

      // Estante com os 11 volumes grossos dos Livros do Banguê
      const vols = [];
      {
        const b = B(110), r = K.rng(111);
        b.box(7.8, 4.8, 0.2, [0, 2.4, -5.8], '#3a281c', { amt: 0.35, seg: 4 });
        for (const x of [-3.9, 3.9]) b.box(0.22, 4.8, 1.0, [x, 2.4, -5.35], '#4a2e22', { amt: 0.35 });
        for (const y of [0.15, 1.75, 3.15, 4.75]) b.box(7.8, 0.14, 1.0, [0, y, -5.35], '#5a3a28', { amt: 0.4, seg: 4 });
        for (const [y0, h0] of [[0.22, 1.4], [3.22, 1.3]]) {
          let x = -3.6;
          while (x < 3.5) {
            const w = 0.14 + r() * 0.2, h = 0.8 + r() * (h0 - 0.8);
            b.box(w, h, 0.6, [x + w / 2, y0 + h / 2, -5.3], cols[Math.floor(r() * cols.length)], { amt: 0.7 });
            x += w + 0.012;
          }
        }
        const m = b.mesh(); castAll(m); gA.add(m);
        for (let i = 0; i < 11; i++) {
          const vb = B(120 + i), h = 1.14 + 0.1 * K.hash(i, 3), c0 = cols[i % cols.length];
          vb.box(0.46, h, 0.78, [0, h / 2, 0], c0, { amt: 0.5 });
          vb.box(0.48, 0.06, 0.8, [0, h * 0.2, 0.01], PAL.gold, { amt: 0.2 });
          vb.box(0.48, 0.06, 0.8, [0, h * 0.78, 0.01], PAL.gold, { amt: 0.2 });
          vb.box(0.3, 0.2, 0.04, [0, h * 0.5, 0.4], '#d8c690', { amt: 0.2 });
          const vm = vb.mesh(); vm.position.set(-2.5 + i * 0.5, 1.82, -5.2); castAll(vm); gA.add(vm); vols.push(vm);
        }
      }

      // 3 molduras iguais na parede (centro com cena-58-livro-bangue-1764-1772.jpg vista de longe)
      const livroCapaTex = K.canvasTex(1280, 985, (c, w, h) => {
        c.fillStyle = '#6a5038'; c.fillRect(0, 0, w, h);
        const im = window.__livroCapa;
        if (im) { c.filter = 'contrast(1.12) brightness(0.94) sepia(0.22)'; c.drawImage(im, 0, 0, w, h); c.filter = 'none'; }
        const g = c.createRadialGradient(w / 2, h / 2, h * 0.3, w / 2, h / 2, w * 0.72);
        g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(60,34,16,0.52)');
        c.fillStyle = g; c.fillRect(0, 0, w, h);
      });
      const linho = K.canvasTex(256, 360, (c, w, h) => {
        c.fillStyle = '#6a5440'; c.fillRect(0, 0, w, h);
        for (let i = 0; i < 800; i++) {
          c.fillStyle = `rgba(30,20,12,${0.15 + K.hash(i, 1) * 0.2})`;
          c.fillRect(K.hash(i, 2) * w, K.hash(i, 3) * h, 1 + K.hash(i, 4) * 3, 1);
        }
      });
      const KX = 10.2;
      [[-3.25, linho, 131], [0, livroCapaTex, 132], [3.25, linho, 133]].forEach(([dx, tx, sd]) => {
        const f = frameG(2.9, 2.35, tx, sd); f.position.set(KX + dx, 3.0, -5.74); gA.add(f);
      });

      // Porta dupla de madeira com tachas de ferro
      const doorL = new THREE.Group(), doorR = new THREE.Group();
      {
        for (const [g, sx] of [[doorL, 1], [doorR, -1]]) {
          const b = B(140 + sx);
          b.box(1.25, 3.3, 0.16, [sx * 0.62, 1.65, 0], '#4a2e22', { amt: 0.4, seg: 3, segY: 4 });
          for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) b.cyl(0.05, 0.05, 0.05, 6, [sx * (0.25 + i * 0.35), 0.5 + j * 0.8, 0.1], '#2a2a2e', { amt: 0.2, rot: [Math.PI / 2, 0, 0] });
          b.box(1.25, 0.1, 0.2, [sx * 0.62, 0.9, 0.02], '#30343c', { amt: 0.2 });
          b.box(1.25, 0.1, 0.2, [sx * 0.62, 2.5, 0.02], '#30343c', { amt: 0.2 });
          const m = b.mesh(); castAll(m); g.add(m);
        }
        doorL.position.set(-1.3, 0, 8.2); doorR.position.set(1.3, 0, 8.2); gA.add(doorL, doorR);
      }

      // Iluminação interna da sala de arquivo
      const winSpot = new THREE.SpotLight('#eaf2ff', 520, 0, 0.5, 0.55, 1.4);
      winSpot.position.set(-7, 3.2, -9.5); winSpot.target.position.set(-3.5, 0, 3.0);
      winSpot.castShadow = true; winSpot.shadow.mapSize.setScalar(2048); winSpot.shadow.bias = -0.0004;
      gA.add(winSpot, winSpot.target);
      for (const [x, z, p] of [[0, -2.0, 56], [10, -2.0, 52], [-6, 1.0, 22], [14, 3.5, 22]]) {
        const l = new THREE.PointLight('#ffc888', p, 0, 2); l.position.set(x, 5.4, z); gA.add(l);
        const lm = new THREE.Mesh(new THREE.IcosahedronGeometry(0.2, 0), LP.glowMat('#ffd9a0', 4)); lm.position.set(x, 5.4, z); gA.add(lm);
        const ch = B(150 + x); ch.cyl(0.01, 0.01, 1.4, 4, [x, 6.2, z], '#30343c', { amt: 0 }); gA.add(ch.mesh());
      }

      // Rua colonial e terreno aberto do Campo da Pólvora lá fora (x > 20)
      {
        const hv = [PAL.facadeA, PAL.facadeB, PAL.facadeC, PAL.facadeD, '#e6b9b0', PAL.whitewash].map((c, i) => {
          const b = B(160 + i); b.box(1, 1, 1, [0, 0.5, 0], c, { amt: 0.5 });
          for (let fy = 0.28; fy < 0.9; fy += 0.3) for (const fx of [-0.25, 0.25]) b.box(0.14, 0.14, 0.02, [fx, fy, 0.51], '#4a3a30', { amt: 0.2 });
          b.cone(0.78, 0.35, 4, [0, 1.17, 0], PAL.roof, { rot: [0, Math.PI / 4, 0], scale: [1, 1, 0.9] });
          return b.geo();
        });
        const rr = K.rng(171), list = [];
        for (let i = 0; i < 42; i++) {
          const side = i % 2 ? 1 : -1, x = 24 + rr() * 68, z = side * (9.5 + rr() * 8) + (side > 0 ? 5 : -4), ww = 6 + rr() * 3;
          list.push({ x, z, w: ww, h: 5 + rr() * 5, d: 6 + rr() * 2, v: i % 6, ry: side > 0 ? Math.PI : 0 });
        }
        for (let i = 0; i < 14; i++) list.push({ x: -40 + rr() * 80, z: 26 + rr() * 24, w: 6 + rr() * 3, h: 5 + rr() * 6, d: 6, v: i % 6, ry: Math.PI });
        const cnt = new Array(6).fill(0); list.forEach((h) => cnt[h.v]++);
        const mI = hv.map((g, v) => inst(gA, g, Math.max(1, cnt[v]))), c2 = new Array(6).fill(0);
        for (const h of list) K.place(mI[h.v], c2[h.v]++, [h.x, 0, h.z], [0, h.ry, 0], [h.w, h.h, h.d]);
        mI.forEach((m) => { m.instanceMatrix.needsUpdate = true; });
        const tg = (() => { const b = B(41); b.cyl(0.14, 0.2, 1.8, 5, [0, 0.9, 0], PAL.trunk); b.ico(1.5, 1, [0, 2.9, 0], ['#5d9160', '#74a857', '#86ad5c'], { amt: 0.6, jit: 0.16 }); return b.geo(); })();
        const tl = [[26, -9], [25, 10], [36, -10], [40, 11], [50, -9], [54, 11], [66, -9], [70, 11], [-8, 14], [4, 15], [14, 13]];
        const tm = inst(gA, tg, tl.length); tl.forEach(([x, z], i) => K.place(tm, i, [x, 0, z], null, 1.3 + 0.2 * (i % 3))); tm.instanceMatrix.needsUpdate = true;
        // Terreno escuro de covas rasas ao longe (x = 46..75) para onde o banguê segue
        const fb = B(188);
        fb.box(34, 0.08, 18, [56, 0.01, 0.5], '#6b4a34', { amt: 0.7, seg: 6 });
        for (let i = 0; i < 8; i++) fb.box(2.2, 0.05, 0.95, [44 + (i % 4) * 5.2, 0.05, -3.5 + Math.floor(i / 4) * 5.5], '#422a1c', { amt: 0.5 });
        const fm = fb.mesh(); fm.receiveShadow = true; gA.add(fm);
      }

      // Esquife simples de madeira (banguê) carregado por 2 silhuetas + 1 acompanhante
      const cars = new THREE.Group(); gA.add(cars);
      const carr = [
        LP.figure({ shirt: '#efe6d2', pants: '#7a5a40', skin: PAL.skinB, seed: 301 }),
        LP.figure({ shirt: '#b8493a', pants: '#4a5a86', skin: PAL.skinA, seed: 302, hat: 'brim', hatC: '#d6c9ae' }),
        LP.figure({ shirt: '#f3ecdc', pants: '#f3ecdc', skirt: '#f3ecdc', hat: 'wrap', hatC: '#f3ecdc', skin: PAL.skinC, seed: 303 }),
      ];
      carr.forEach((f) => { f.g.rotation.y = Math.PI / 2; castAll(f.g); cars.add(f.g); });
      {
        const b = B(310);
        for (const z of [-0.24, 0.24]) b.cyl(0.032, 0.032, 3.1, 6, [0, 1.0, z], '#7a5a40', { rot: [0, 0, Math.PI / 2], amt: 0.3 });
        b.box(1.95, 0.08, 0.66, [0, 1.07, 0], '#6a4a36', { amt: 0.4 });
        b.box(1.75, 0.34, 0.48, [0, 1.28, 0], '#8d8f94', { amt: 0.35, jit: 0.015, seg: 3 });
        b.ico(0.2, 0, [0.6, 1.5, 0], '#8d8f94', { amt: 0.3, scale: [1.2, 0.5, 0.9] });
        const m = b.mesh(); castAll(m); cars.add(m); cars.userData.bier = m;
      }
      const mG = (() => { const b = B(320); b.ico(0.02, 0, [0, 0, 0], '#fff4d8', { amt: 0.1 }); return b.geo(); })();
      const motesA = inst(gA, mG, 70, new THREE.MeshBasicMaterial({ color: '#fff4d8', transparent: true, opacity: 0.55, depthWrite: false })); motesA.castShadow = false;

      // ================================================= Z: SALA DE LEITURA À LUZ DE LÂMPADA (x = 300)
      const gZ = new THREE.Group(); scene.add(gZ);
      {
        const b = B(400);
        b.box(110, 0.3, 40, [ZX + 12, -3.2, 0], '#2a1c14', { amt: 0.4, seg: 8 });
        b.box(110, 16, 0.4, [ZX + 12, 4.5, -9], '#243238', { amt: 0.35, seg: 8, segY: 3 });
        b.box(110, 1.4, 0.3, [ZX + 12, -1.5, -8.8], '#1c1410', { amt: 0.3, seg: 8 });
        b.box(44, 0.3, 7.6, [SB + 11.5, -0.15, 0], [PAL.woodLight, '#5a3a28', '#6a4630'], { amt: 0.5, seg: 14, segY: 1 });
        b.box(44.4, 0.16, 7.9, [SB + 11.5, -0.38, 0], '#3e2a1e', { amt: 0.4, seg: 6 });
        for (let i = 0; i < 6; i++) for (const z of [-3.3, 3.3]) b.box(0.5, 3.0, 0.5, [SB - 6 + i * 7.2, -1.9, z], PAL.wood, { amt: 0.4 });
        const m = b.mesh(); castAll(m); gZ.add(m);
      }
      // Estantes de fundo na sala de leitura
      {
        const b = B(410), r = K.rng(411);
        for (let bay = 0; bay < 9; bay++) {
          const bx = SB - 6 + bay * 8.2;
          b.box(7.6, 11, 0.8, [bx, 3.4, -8.4], '#2a1c14', { amt: 0.35 });
          for (let row = 0; row < 5; row++) {
            const y0 = -1.4 + row * 1.9;
            b.box(7.6, 0.1, 0.9, [bx, y0 - 0.05, -8.0], '#4a2e22', { amt: 0.4 });
            let x = bx - 3.6;
            while (x < bx + 3.4) {
              const w = 0.14 + r() * 0.2, h = 1.0 + r() * 0.7;
              b.box(w, h, 0.55, [x + w / 2, y0 + h / 2, -8.0], cols[Math.floor(r() * cols.length)], { amt: 0.7 });
              x += w + 0.012;
            }
          }
        }
        const m = b.mesh(); castAll(m); gZ.add(m);
      }
      // 4 luminárias verdes de biblioteca (deslocadas acima/ao lado do certificado para nunca tapar o texto!)
      const lampCfgs = [
        [SB + 2.0, 4.45, 0.75],
        [SG,       5.65, 0.90],
        [SC + 2.7, 5.75, 0.85],
        [SM + 1.8, 5.50, 0.85],
      ];
      const lampXs = lampCfgs.map((c) => c[0]);
      const zl = lampCfgs.map(([x, y, z], i) => {
        const l = new THREE.PointLight('#ffc884', i >= 2 ? 62 : 48, 0, 2);
        l.position.set(x, y, z); l.castShadow = true; l.shadow.mapSize.setScalar(1024); l.shadow.bias = -0.002; l.shadow.radius = 4; gZ.add(l);
        const sh = new THREE.Mesh(new THREE.ConeGeometry(0.7, 0.55, 8, 1, true), std({ color: '#2a5a3e', emissive: '#ffcf80', emissiveIntensity: 0.9, side: THREE.DoubleSide, flatShading: true }));
        sh.position.set(x, y + 0.27, z); gZ.add(sh);
        const bulb = new THREE.Mesh(new THREE.IcosahedronGeometry(0.16, 1), LP.glowMat('#fff0c0', 5));
        bulb.position.set(x, y - 0.03, z); gZ.add(bulb);
        const ch = B(420 + i); ch.cyl(0.012, 0.012, 6, 4, [x, y + 3.2, z], '#30343c', { amt: 0 }); gZ.add(ch.mesh());
        return l;
      });
      const zCool = new THREE.PointLight('#9a96d8', 7, 0, 2); zCool.position.set(SB + 8, 6.2, 6.5); gZ.add(zCool);
      const zCool2 = new THREE.PointLight('#9a96d8', 7, 0, 2); zCool2.position.set(SC + 3, 6.2, 6.5); gZ.add(zCool2);

      // ---- Estação 1 (SB): Livro aberto com página real cena-22-56-livro-bangue-p71v-72.jpg + viradas rápidas
      const realTex = realPageTex();
      const pageTexL = ledgerTex(8, false);
      {
        const b = B(430);
        b.box(5.75, 0.2, 3.8, [SB + 2.8, 0.1, 0], '#4a2a1a', { amt: 0.4, seg: 4 });
        b.box(5.75, 0.2, 3.8, [SB - 2.8, 0.1, 0], '#4a2a1a', { amt: 0.4, seg: 4 });
        b.box(0.5, 0.26, 3.8, [SB, 0.12, 0], '#3a1e12', { amt: 0.3 });
        const m = b.mesh(); castAll(m); gZ.add(m);
      }
      const stackR = new THREE.Mesh(new THREE.BoxGeometry(PW, 1, PD), std({ color: '#e6d6a6' }));
      const stackL = new THREE.Mesh(new THREE.BoxGeometry(PW, 1, PD), std({ color: '#e6d6a6' }));
      stackR.castShadow = stackL.castShadow = stackR.receiveShadow = stackL.receiveShadow = true;
      gZ.add(stackR, stackL);
      const pageMat = (tex) => new THREE.MeshStandardMaterial({ map: tex, roughness: 0.90, side: THREE.DoubleSide });
      const topR = new THREE.Mesh(new THREE.PlaneGeometry(PW, PD), pageMat(realTex)); topR.rotation.x = -Math.PI / 2; topR.receiveShadow = true; gZ.add(topR);
      const topL = new THREE.Mesh(new THREE.PlaneGeometry(PW, PD), pageMat(pageTexL)); topL.rotation.x = -Math.PI / 2; topL.receiveShadow = true; gZ.add(topL);

      const writtenMats = [ledgerTex(11, false), ledgerTex(12, false), ledgerTex(13, false)].map(pageMat);
      const blankMat = pageMat(ledgerTex(19, true));
      const flips = FLIPS.map((f, i) => {
        const g = new THREE.Group();
        const m = new THREE.Mesh(new THREE.PlaneGeometry(PW, PD, 12, 1), f.blank ? blankMat : writtenMats[i % writtenMats.length]);
        m.rotation.x = -Math.PI / 2; m.position.x = PW / 2; m.castShadow = true; m.receiveShadow = true;
        g.add(m); g.position.set(SB, 0.4, 0); g.visible = false; gZ.add(g); g.userData.m = m;
        return g;
      });

      // Realces âmbar sutis percorrendo as colunas manuscritas da página real
      const hl = COLS.slice(0, 5).map(([name, u0, u1, tw]) => {
        const grp = new THREE.Group();
        const m = new THREE.Mesh(
          new THREE.PlaneGeometry(u1 - u0 - 0.06, PD - 0.34),
          new THREE.MeshBasicMaterial({ color: '#ffa834', transparent: true, opacity: 0.0, depthWrite: false })
        );
        m.rotation.x = -Math.PI / 2; m.position.set(SB + (u0 + u1) / 2, 0.725, 0.02);
        const tag = LP.label(name, { size: 0.24, color: '#1b1108', bg: '#f2b84b', pad: 0.16, emissive: 0.35 });
        tag.rotation.x = -Math.PI / 2; tag.position.set(SB + (u0 + u1) / 2, 0.745, -PD / 2 + 0.24);
        grp.add(m, tag); grp.userData = { m, tag, tw }; gZ.add(grp);
        return grp;
      });
      const markHl = new THREE.Mesh(
        new THREE.PlaneGeometry(0.58, 2.75),
        new THREE.MeshBasicMaterial({ color: '#ff9634', transparent: true, opacity: 0, depthWrite: false })
      );
      markHl.rotation.x = -Math.PI / 2; markHl.position.set(SB + 4.92, 0.725, 0.15); gZ.add(markHl);
      const markTag = LP.label('MARCAS', { size: 0.22, color: '#1b1108', bg: '#ff9634', pad: 0.16, emissive: 0.4 });
      markTag.rotation.x = -Math.PI / 2; markTag.position.set(SB + 4.92, 0.745, -PD / 2 + 0.24); markTag.visible = false; gZ.add(markTag);

      // Pena e tinteiro
      const quill = new THREE.Group();
      {
        const b = B(440);
        b.cone(0.012, 0.35, 5, [0, 0.17, 0], '#2a2018', { amt: 0.2, rot: [Math.PI, 0, 0] });
        b.cyl(0.012, 0.014, 0.9, 5, [0, 0.8, 0], '#e8dcc0', { amt: 0.3 });
        b.box(0.1, 1.0, 0.012, [0.05, 1.1, 0], '#f3ecdc', { amt: 0.3, rot: [0, 0, -0.1] });
        const m = b.mesh(); castAll(m); quill.add(m); quill.rotation.set(0.2, 0, -0.5); gZ.add(quill);
      }
      {
        const b = B(441);
        b.cyl(0.2, 0.24, 0.3, 8, [SB - 5.6, 0.15, -1.6], '#1f2430', { amt: 0.3 });
        b.cyl(0.11, 0.13, 0.12, 8, [SB - 5.6, 0.36, -1.6], '#2b3d5a', { amt: 0.3 });
        const m = b.mesh(); castAll(m); gZ.add(m);
      }

      // ---- Estação 2 (SG): Barra comparativa 3D limpa (Campo da Pólvora 80–100 mil vs Pretos Novos, Rio 20–30 mil)
      const gChart = new THREE.Group(); gChart.position.set(SG, 0.02, -0.15); gZ.add(gChart);
      {
        // Placa base de pedra/madeira escura com régua de fundo sutil
        const b = B(445);
        b.box(5.6, 0.14, 2.2, [0, 0.07, 0], '#2e2118', { amt: 0.35 });
        b.box(5.2, 0.03, 0.04, [0, 0.15, -0.78], '#8d785a', { amt: 0.1 });
        b.box(5.2, 0.02, 0.03, [0, 1.15, -0.82], '#5e4e3a', { amt: 0.1 });
        b.box(5.2, 0.02, 0.03, [0, 2.15, -0.82], '#5e4e3a', { amt: 0.1 });
        b.box(5.2, 0.02, 0.03, [0, 3.15, -0.82], '#5e4e3a', { amt: 0.1 });
        const bm = b.mesh(); castAll(bm); gChart.add(bm);
      }
      // Barra Salvador (80 a 100 mil): 80 mil sólido âmbar + faixa superior 80–100 mil translúcida
      const barSalv = (() => {
        const b = B(446);
        b.box(1.38, 1.0, 0.85, [0, 0.5, 0], ['#e29d38', '#d48b2a', '#ebb04a'], { amt: 0.45, seg: 2, segY: 4 });
        const m = b.mesh(); m.position.set(-1.35, 0.14, 0); castAll(m); gChart.add(m); return m;
      })();
      const barSalvCap = new THREE.Mesh(
        new THREE.BoxGeometry(1.38, 0.65, 0.85),
        new THREE.MeshStandardMaterial({ color: '#ffca64', emissive: '#e89628', emissiveIntensity: 0.35, transparent: true, opacity: 0.62, flatShading: true, roughness: 0.6 })
      );
      barSalvCap.position.set(-1.35, 0.14 + 2.65 + 0.325, 0); gChart.add(barSalvCap);

      // Barra Rio — Pretos Novos (20 a 30 mil): proporcional exata (25/90 = 0.28 da altura)
      const barRio = (() => {
        const b = B(447);
        b.box(1.38, 1.0, 0.85, [0, 0.5, 0], ['#4b8b96', '#3e7984', '#5c9ca6'], { amt: 0.45, seg: 2, segY: 2 });
        const m = b.mesh(); m.position.set(1.35, 0.14, 0); castAll(m); gChart.add(m); return m;
      })();
      const barRioCap = new THREE.Mesh(
        new THREE.BoxGeometry(1.38, 0.32, 0.85),
        new THREE.MeshStandardMaterial({ color: '#7cc2cc', emissive: '#3e7984', emissiveIntensity: 0.28, transparent: true, opacity: 0.62, flatShading: true, roughness: 0.6 })
      );
      barRioCap.position.set(1.35, 0.14 + 0.66 + 0.16, 0); gChart.add(barRioCap);

      // Placas 3D limpas sobre e sob as barras
      const lblSalvTop = LP.label('80 A 100 MIL', { size: 0.30, color: '#fff6e0', bg: '#9e5c16', pad: 0.18, emissive: 0.5 });
      lblSalvTop.position.set(-1.35, 3.85, 0.12); gChart.add(lblSalvTop);
      const lblSalvBot = LP.label('CAMPO DA PÓLVORA · SALVADOR', { size: 0.17, color: '#f6ebd0', bg: '#221810', pad: 0.18, emissive: 0.28 });
      lblSalvBot.position.set(-1.35, 0.28, 0.72); lblSalvBot.rotation.x = -0.35; gChart.add(lblSalvBot);

      const lblRioTop = LP.label('20 A 30 MIL', { size: 0.28, color: '#eef8fa', bg: '#28565e', pad: 0.18, emissive: 0.48 });
      lblRioTop.position.set(1.35, 1.52, 0.12); gChart.add(lblRioTop);
      const lblRioBot = LP.label('PRETOS NOVOS · RIO', { size: 0.17, color: '#d8eef2', bg: '#162428', pad: 0.18, emissive: 0.28 });
      lblRioBot.position.set(1.35, 0.28, 0.72); lblRioBot.rotation.x = -0.35; gChart.add(lblRioBot);

      // ---- Estação 3 (SC): Certificado UNESCO (2009) + pilha de livros da Santa Casa que fecha com selo
      const stackG = new THREE.Group(); gZ.add(stackG);
      {
        const b = B(450), r = K.rng(451), BC = ['#6e3a24', '#3c3226', '#2f3a2e', '#7a4a2a', '#4a2430', '#6a5a40'];
        for (let i = 0; i < 6; i++) {
          const y = 0.16 + i * 0.32, off = (r() - 0.5) * 0.16, w = 2.45 + r() * 0.26;
          b.box(w, 0.3, 1.8, [SC + off, y, 0.55], BC[i], { amt: 0.5, seg: 2 });
          b.box(w - 0.12, 0.2, 1.82, [SC + off, y, 0.57], '#e6d6a6', { amt: 0.2 });
          b.box(w + 0.02, 0.05, 1.84, [SC + off, y + 0.14, 0.55], PAL.gold, { amt: 0.2 });
        }
        const m = b.mesh(); castAll(m); stackG.add(m);
      }
      const TOPY = 0.16 + 6 * 0.32 - 0.1, TZ = 0.55;
      const topBook = new THREE.Group(); topBook.position.set(SC, TOPY, TZ); gZ.add(topBook);
      {
        const b = B(452);
        b.box(2.5, 0.07, 1.8, [0, 0.035, 0], '#4a2430', { amt: 0.4 });
        b.box(2.36, 0.2, 1.68, [0, 0.17, 0], '#e6d6a6', { amt: 0.2 });
        const m = b.mesh(); castAll(m); topBook.add(m);
        const tp = new THREE.Mesh(new THREE.PlaneGeometry(2.3, 1.6), pageMat(ledgerTex(14, false)));
        tp.rotation.x = -Math.PI / 2; tp.position.y = 0.272; tp.receiveShadow = true; topBook.add(tp);
      }
      const cover = new THREE.Group(); cover.position.set(0, 0.27, -0.9); topBook.add(cover);
      {
        const b = B(453);
        b.box(2.5, 0.07, 1.8, [0, 0.035, 0.9], '#4a2430', { amt: 0.4 });
        b.box(2.0, 0.02, 1.2, [0, 0.08, 0.9], PAL.gold, { amt: 0.2 });
        const m = b.mesh(); castAll(m); cover.add(m);
      }
      const certM = new THREE.Mesh(
        new THREE.PlaneGeometry(3.4, 2.5),
        new THREE.MeshStandardMaterial({ map: certTex(), emissive: '#352512', emissiveIntensity: 0.38, roughness: 0.88 })
      );
      certM.position.set(SC, 4.45, -1.95); certM.rotation.x = -0.09; certM.receiveShadow = true; gZ.add(certM);
      {
        const b = B(454);
        b.box(3.6, 0.12, 0.12, [SC, 3.16, -2.0], '#4a2e22');
        b.box(3.6, 0.12, 0.12, [SC, 5.74, -2.0], '#4a2e22');
        b.box(0.12, 2.7, 0.12, [SC - 1.8, 4.45, -2.0], '#4a2e22');
        b.box(0.12, 2.7, 0.12, [SC + 1.8, 4.45, -2.0], '#4a2e22');
        b.box(0.1, 5.0, 0.1, [SC - 1.4, 2.5, -2.5], '#4a2e22', { rot: [0.12, 0, 0] });
        b.box(0.1, 5.0, 0.1, [SC + 1.4, 2.5, -2.5], '#4a2e22', { rot: [0.12, 0, 0] });
        const m = b.mesh(); castAll(m); gZ.add(m);
      }
      const sealM = (() => {
        const b = B(455);
        b.cyl(0.42, 0.45, 0.07, 14, [0, 0, 0], '#c9962f', { amt: 0.3 });
        b.cyl(0.3, 0.3, 0.09, 14, [0, 0.01, 0], '#e0b04a', { amt: 0.3 });
        for (let i = 0; i < 12; i++) {
          const a = i / 12 * 6.283;
          b.box(0.04, 0.1, 0.14, [Math.cos(a) * 0.37, 0.01, Math.sin(a) * 0.37], '#8a6420', { rot: [0, -a, 0], amt: 0.2 });
        }
        const m = b.mesh(); castAll(m); m.position.set(SC, TOPY + 0.34, TZ); m.visible = false; gZ.add(m); return m;
      })();

      // ---- Estação 4 (SM): Mapa da mesa com Campo da Pólvora apagando vs Campo Santo forte (ao lado de SC!)
      {
        const mp = new THREE.Mesh(new THREE.PlaneGeometry(MW, MH), new THREE.MeshStandardMaterial({ map: mapTex(), roughness: 0.92 }));
        mp.rotation.set(-Math.PI / 2, 0, 0.03); mp.position.set(SM, 0.03, 0.25); mp.receiveShadow = true; gZ.add(mp);
      }
      const ovMat = (kind) => new THREE.MeshBasicMaterial({ map: overlayTex(kind), transparent: true, opacity: 1, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 });
      const crossO = new THREE.Mesh(new THREE.PlaneGeometry(MW, MH), ovMat('cross'));
      const csO = new THREE.Mesh(new THREE.PlaneGeometry(MW, MH), ovMat('cs'));
      for (const m of [crossO, csO]) { m.rotation.set(-Math.PI / 2, 0, 0.03); m.position.set(SM, 0.046, 0.25); gZ.add(m); }
      csO.position.y = 0.052;
      {
        const b = B(460);
        b.cyl(0.1, 0.11, 0.3, 8, [SM + 2.8, 0.15, 1.3], '#1f2430', { amt: 0.3 });
        b.box(0.85, 0.02, 0.55, [SM + 2.6, 0.02, -1.2], '#e8dcc0', { rot: [0, -0.28, 0], amt: 0.3 });
        const m = b.mesh(); castAll(m); gZ.add(m);
      }
      const motesZ = inst(gZ, mG, 90, new THREE.MeshBasicMaterial({ color: '#ffe0a0', transparent: true, opacity: 0.45, depthWrite: false })); motesZ.castShadow = false;

      const S2 = { dip: 0 };
      return {
        update(t) {
          const z = zoneOf(t), inA = z === 'A', dip = dipAt(t);
          S2.dip = dip; gA.visible = inA; gZ.visible = !inA;
          const p = inA ? CAMA(t) : CAMZ(t), a = inA ? AIMA(t) : AIMZ(t), fov = inA ? FOVA(t) : FOVZ(t);
          K.look(camera, p, a, fov); K.focus(camera, a, inA ? 0.014 : 0.010); sky.position.copy(camera.position);
          sun.visible = inA; skyL.visible = inA; scene.environmentIntensity = inA ? 0.55 : 0.24;
          sun.intensity = 3.3; skyL.intensity = inA ? 0.82 : 0;
          const l = inA ? LTA : LTZ, u = sky.material.uniforms;
          u.top.value.copy(l.top); u.mid.value.copy(l.mid); u.low.value.copy(l.low); u.gk.value = inA ? 0.3 : 0;
          scene.fog.color.copy(l.fog); scene.fog.near = inA ? 90 : 38; scene.fog.far = inA ? 340 : 120;

          if (inA) {
            const dk = K.ease.inOut(K.seg(t, T.door0, T.door1));
            doorL.rotation.y = dk * 1.75; doorR.rotation.y = -dk * 1.75;
            vols.forEach((v, i) => {
              const k = K.clamp((t - (T.vols + i * 0.16)) / 0.5), pz = Math.sin(Math.PI * k);
              v.position.z = -5.2 + 0.44 * pz; v.position.y = 1.82 + 0.05 * pz;
            });
            const cx = carrierX(t), vis = t > 6.8 && cx < 72;
            cars.visible = vis;
            const bob = Math.abs(Math.sin(t * 5.2)) * 0.035, sway = Math.sin(t * 2.6) * 0.012;
            cars.position.set(cx, bob, WZ); cars.userData.bier.rotation.z = sway;
            carr[0].g.position.set(1.15, 0, 0); carr[1].g.position.set(-1.15, 0, 0); carr[2].g.position.set(-3.1, 0, 0.9);
            carr.forEach((f, i) => {
              f.g.position.y = Math.abs(Math.sin(t * 5.2 + i * 0.5)) * 0.035;
              f.armL.rotation.x = i < 2 ? -0.55 : -0.2 + 0.2 * Math.sin(t * 2.6);
              f.armR.rotation.x = i < 2 ? -0.55 : -0.2 - 0.2 * Math.sin(t * 2.6);
            });
            for (let i = 0; i < 70; i++) {
              const x = -9 + K.hash(i, 1) * 16 + 0.5 * Math.sin(t * 0.3 + i);
              const y = 0.4 + K.hash(i, 2) * 4 + 0.3 * Math.sin(t * 0.5 + i * 2);
              const zz = -4 + K.hash(i, 3) * 9 + 0.4 * Math.cos(t * 0.35 + i);
              K.place(motesA, i, [x, y, zz], null, 0.7 + K.hash(i, 4));
            }
            motesA.instanceMatrix.needsUpdate = true;
          } else {
            zl.forEach((lp, i) => {
              lp.castShadow = Math.abs(p[0] - lampXs[i]) < 12;
              lp.intensity = (i >= 2 ? 62 : 48) + 1.4 * Math.sin(t * 7 + i);
            });
            // C36: realces âmbar nas colunas da página real + pena
            hl.forEach((grp) => {
              const k = K.ease.out(K.seg(t, grp.userData.tw - 0.12, grp.userData.tw + 0.35));
              const fade = 1 - K.smooth(29.6, 30.8, t);
              grp.userData.m.material.opacity = 0.28 * k * fade;
              grp.userData.tag.visible = k > 0.02 && fade > 0.02;
              grp.userData.tag.scale.setScalar(Math.max(0.001, k * fade));
            });
            const mk = K.smooth(T.marcas - 0.15, T.marcas + 0.45, t) * (1 - K.smooth(34.7, 35.4, t));
            markHl.material.opacity = 0.36 * mk;
            markTag.visible = mk > 0.02; markTag.scale.setScalar(Math.max(0.001, mk));
            const pq = PEN(t);
            quill.position.set(pq[0] + 0.12, pq[1], pq[2]);
            quill.visible = t > J && t < 35.0;
            quill.rotation.z = -0.5 + 0.05 * Math.sin(t * 9) * (pq[1] < 0.85 ? 1 : 0);

            // C37: páginas virando (com páginas em branco intercaladas)
            let done = 0;
            flips.forEach((g, i) => {
              const f = FLIPS[i], k = K.clamp((t - f.t0) / f.d), e = K.ease.inOut(k);
              g.visible = k > 0 && k < 1;
              if (k >= 1) done++;
              g.rotation.z = Math.PI * e;
              const bend = Math.sin(Math.PI * e) * 0.32;
              g.userData.m.scale.set(1, 1, 1 - bend * 0.08);
            });
            const prog = done / Math.max(1, FLIPS.length);
            const hR = 0.50 - 0.28 * prog, hL = 0.22 + 0.28 * prog;
            stackR.scale.y = hR; stackR.position.set(SB + PW / 2 + 0.02, 0.2 + hR / 2, 0);
            topR.position.set(SB + PW / 2 + 0.02, 0.2 + hR + 0.006, 0);
            stackL.scale.y = hL; stackL.position.set(SB - PW / 2 - 0.02, 0.2 + hL / 2, 0);
            topL.position.set(SB - PW / 2 - 0.02, 0.2 + hL + 0.006, 0);
            flips.forEach((g) => { g.position.y = 0.2 + Math.max(hR, hL) + 0.012; });

            // C37: barra comparativa 3D limpa (Salvador 80–100 mil vs Pretos Novos, Rio 20–30 mil)
            const kS = K.ease.out(K.seg(t, T.medida, T.medida + 1.6));
            const kSC = K.ease.out(K.seg(t, T.medida + 0.8, T.medida + 1.9));
            const kR = K.ease.out(K.seg(t, T.pretos, T.vinte30 + 0.9));
            const kRC = K.ease.out(K.seg(t, T.vinte30, T.vinte30 + 1.1));
            barSalv.scale.y = Math.max(0.001, 2.65 * kS); barSalv.visible = kS > 0.005;
            barSalvCap.scale.y = Math.max(0.001, kSC); barSalvCap.position.y = 0.14 + 2.65 * kS + 0.325 * kSC; barSalvCap.visible = kSC > 0.01;
            lblSalvTop.visible = kSC > 0.25; lblSalvTop.scale.setScalar(Math.max(0.001, K.ease.outBack(K.clamp((kSC - 0.25) / 0.75), 1.4)));
            barRio.scale.y = Math.max(0.001, 0.66 * kR); barRio.visible = kR > 0.005;
            barRioCap.scale.y = Math.max(0.001, kRC); barRioCap.position.y = 0.14 + 0.66 * kR + 0.16 * kRC; barRioCap.visible = kRC > 0.01;
            lblRioTop.visible = kRC > 0.25; lblRioTop.scale.setScalar(Math.max(0.001, K.ease.outBack(K.clamp((kRC - 0.25) / 0.75), 1.4)));

            // C38: livro fecha em "guardados" + selo dourado em "reconhecimento oficial"
            const ck = K.seg(t, T.guardados, T.guardados + 0.42, K.ease.in);
            cover.rotation.x = -2.55 * (1 - ck);
            const sk = K.ease.outBack(K.clamp((t - T.oficial) / 0.35), 1.9);
            sealM.visible = t > T.oficial; sealM.scale.setScalar(Math.max(0.001, sk));

            // C38: mapa (Campo da Pólvora apaga, Campo Santo ganha força)
            crossO.material.opacity = crossK(t);
            csO.material.opacity = csK(t);

            for (let i = 0; i < 90; i++) {
              const x = SB - 2 + K.hash(i, 1) * 30;
              const y = 0.5 + K.hash(i, 2) * 5.2 + 0.28 * Math.sin(t * 0.5 + i * 2);
              const zz = -3 + K.hash(i, 3) * 7 + 0.28 * Math.cos(t * 0.35 + i);
              K.place(motesZ, i, [x, y, zz], null, 0.6 + K.hash(i, 4));
            }
            motesZ.instanceMatrix.needsUpdate = true;
          }
        },

        overlay(ctx, t, W, H) {
          if (S2.dip > 0.002) { ctx.globalAlpha = 0.90 * S2.dip; ctx.fillStyle = DIPC; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }

          // Títulos curtos de destaque em C34 e C37 (contador 80 MIL -> 80 A 100 MIL)
          const bigItems = [];
          bigItems.push(['11 VOLUMES', T.vols, 3.85, 0.90, 0.068]);
          bigItems.push(['LIVROS DO BANGUÊ', T.bangueTit, 8.20, 0.90, 0.068]);

          if (t >= T.flips0 && t <= 50.15) {
            const kc = K.ease.out(K.seg(t, T.flips0, T.mil80 + 0.35));
            const txt = t < T.mil80 + 0.35 ? fmtN(80000 * kc) : (t < T.mil100 ? '80 MIL' : '80 A 100 MIL');
            bigItems.push([txt, T.flips0, 49.85, 0.85, t < T.mil100 ? 0.12 : 0.11]);
          }
          ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
          for (const [txt, t0, t1, ypos, sz] of bigItems) {
            if (t < t0 || t > t1 + 0.4) continue;
            const fs = Math.round(H * sz); ctx.font = `400 ${fs}px "Anton"`;
            const k = K.clamp((t - t0) / 0.35) * (1 - K.clamp((t - t1) / 0.38));
            const e = 1 - (1 - k) * (1 - k);
            ctx.globalAlpha = e;
            ctx.shadowColor = 'rgba(0,0,0,0.85)'; ctx.shadowBlur = fs * 0.28; ctx.shadowOffsetY = fs * 0.04;
            ctx.fillStyle = '#fff4dc';
            ctx.fillText(txt, W / 2, H * ypos + (1 - e) * fs * 0.30);
          }
          ctx.globalAlpha = 1; ctx.shadowBlur = 0;

          // Legendas discretas de contexto (barra lateral âmbar padrão v7)
          const CAPS = [
            [3.20, 6.40, 'CENTRO DE MEMÓRIA · SANTA CASA DA BAHIA'],
            [42.80, 47.40, 'SEM REGISTRO · ENTERROS POR CARIDADE'],
            [51.40, 59.35, 'COMPARATIVO DE ESTIMATIVAS · SALVADOR vs. RIO DE JANEIRO'],
            [62.00, 65.80, 'MEMÓRIA DO MUNDO · UNESCO (2009)'],
            [80.05, 81.95, 'LIVROS PRESERVADOS (SANTA CASA)  ·  CAMPO APAGADO NO MAPA (OLIVIERI)'],
          ];
          for (const [t0, t1, txt] of CAPS) {
            if (t < t0 || t > t1) continue;
            const a = K.smooth(t0, t0 + 0.32, t) * (1 - K.smooth(t1 - 0.32, t1, t));
            const fs = Math.round(H * 0.024);
            ctx.save(); ctx.globalAlpha = a; ctx.font = `600 ${fs}px "Inter"`;
            ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
            ctx.shadowColor = 'rgba(0,0,0,0.88)'; ctx.shadowBlur = 12;
            ctx.fillStyle = '#ebb366'; ctx.fillRect(W * 0.055, H * 0.915 - fs * 0.88, 6, fs * 1.05);
            ctx.fillStyle = '#fff3d8'; ctx.fillText(txt, W * 0.055 + 18, H * 0.915);
            ctx.restore();
          }
        },
      };
    },

    sound(k) {
      const EV = []; window.__events = EV;
      const ev = (t, kind, note, o = {}) => EV.push(Object.assign({ t: +t.toFixed(2), kind, reason: `scene:B09@${t.toFixed(2)}`, note }, o));
      window.__leito = 'quiet room tone of an old colonial archive shifting into a warm silent reading room with faint paper';
      window.__leitoEnv = [
        [0, 0.36, 0], [18.3, 0.52, 0], [20.3, 0.42, 0],
        [20.6, 0.36, 1], [33.0, 0.50, 1], [35.0, 0.38, 1],
        [57.4, 0.52, 1], [59.5, 0.38, 1], [80.0, 0.54, 1], [DUR, 0.50, 1],
      ];
      // Leito grave-suave contínuo (nunca silêncio digital e sem mascarar 200-4000 Hz)
      k.noise(0, { dur: DUR, color: 'brown', filter: 'lowpass', f: 195, a: 0.6, hold: DUR - 1.2, gain: 0.12, bus: 'amb' });

      // C34: porta pesada da sala de arquivo + 11 volumes pulsando
      k.play('thud', 0.35, { gain: 1.08, f: 66 }); k.play('stamp', 0.38, { gain: 0.52 });
      ev(0.35, 'thud', 'porta pesada da sala de arquivo se abre', { som: 'sint' });

      for (let i = 0; i < 11; i++) {
        const t = +(T.vols + i * 0.16 + 0.08).toFixed(2);
        k.play('tock', t, { gain: 0.28, f: 165 + i * 10, pan: -0.45 + i * 0.09 });
        if (i === 0 || i === 5 || i === 10) k.play('thud', t, { gain: 0.85, f: 88 + i * 2 });
      }
      ev(T.vols + 0.08, 'thud', 'onze volumes dos Livros do Banguê pulsam na estante', { som: 'sint' });

      k.play('thud', T.bangueTit, { gain: 0.96, f: 72 });
      ev(T.bangueTit, 'thud', 'moldura do Livro do Banguê em destaque', { som: 'sint' });

      // C35: passos carregando o esquife de madeira + madeira rangendo + [respiro 2]
      for (let i = 0; i < 18; i++) {
        const t = +(T.esquife + 0.15 + i * 0.62).toFixed(2);
        if (t > 19.9) break;
        k.play('thud', t, { gain: i % 3 === 0 ? 0.82 : 0.42, f: 92 + (i % 2) * 14, pan: Math.max(-0.5, Math.min(0.5, -0.3 + i * 0.05)) });
      }
      ev(T.esquife + 0.15, 'thud', 'passos lentos das silhuetas carregando o esquife banguê', { som: 'sint' });
      k.play('thud', T.transporte, { gain: 0.92, f: 78 });
      ev(T.transporte, 'thud', 'esquife segue pela rua rumo ao Campo da Pólvora', { som: 'sint' });

      // [respiro 2] C35 (18.317–20.317)
      k.noise(T.resp1a, { dur: 2.0, color: 'brown', filter: 'lowpass', f: 320, a: 0.25, hold: 1.35, gain: 0.18, bus: 'amb' });
      k.play('thud', T.resp1a + 0.20, { gain: 0.76, f: 68 });
      ev(T.resp1a + 0.20, 'thud', 'respiro 2 esquife some na direção do terreno de covas', { som: 'sint' });

      // Transição A -> Z (sala de leitura)
      k.play('whoosh', J - 0.16, { dur: 0.55, gain: 0.72 }); k.play('thud', J - 0.08, { gain: 0.96, f: 68 });
      ev(J - 0.08, 'thud', 'transição para a sala de leitura com o livro aberto', { som: 'sint' });

      // C36: colunas na página real + marcas de propriedade + [respiro 2]
      COLS.slice(0, 5).forEach(([n, , , tw], i) => {
        k.play('stroke', tw, { dur: 0.35, material: 'pen', gain: 0.42 });
        k.play('thud', tw, { gain: 0.82, f: 96 - i * 4 });
        if (i === 0 || i === 2 || i === 4) ev(tw, 'thud', `pena destaca coluna ${n} na folha manuscrita`, { som: 'sint' });
      });
      k.play('stroke', T.marcas, { dur: 0.55, material: 'pen', gain: 0.45 });
      k.play('thud', T.marcas, { gain: 1.05, f: 62 });
      ev(T.marcas, 'thud', 'canto lateral revela marcas de propriedade feitas no corpo', { som: 'sint' });

      // [respiro 2] C36 (32.993–34.993)
      k.noise(T.resp2a, { dur: 2.0, color: 'brown', filter: 'lowpass', f: 280, a: 0.22, hold: 1.40, gain: 0.17, bus: 'amb' });
      k.play('thud', T.resp2a + 0.18, { gain: 0.74, f: 60 });
      ev(T.resp2a + 0.18, 'thud', 'respiro 2 folha manuscrita parada na marca a tinta', { som: 'sint' });

      // C37: cascata de páginas virando até 80 mil -> páginas em branco -> para em 80 a 100 mil -> barra Pretos Novos -> [respiro 2]
      FLIPS.forEach((f, i) => {
        k.play('paper', f.t0, { dur: Math.min(0.28, f.d * 0.6), gain: 0.35, pan: -0.25 + (i % 5) * 0.12 });
      });
      k.play('thud', T.flips0 + 0.10, { gain: 0.92, f: 86 });
      ev(T.flips0 + 0.10, 'thud', 'páginas do livro começam a virar em cascata', { som: 'sint' });

      k.play('thud', T.mil80, { gain: 1.12, f: 64 }); k.play('tock', T.mil80, { gain: 0.35, f: 340 });
      ev(T.mil80, 'thud', 'contador alcança oitenta mil registros', { som: 'sint' });

      k.play('thud', T.semLivro, { gain: 0.92, f: 74 });
      ev(T.semLivro, 'thud', 'páginas em branco intercalam os enterros sem registro', { som: 'sint' });

      k.play('stamp', T.mil100, { gain: 0.85 }); k.play('thud', T.mil100, { gain: 1.22, f: 52 });
      ev(T.mil100, 'thud', 'virada para seca em oitenta a cem mil pessoas', { som: 'sint' });

      k.play('thud', T.medida, { gain: 0.98, f: 76 });
      ev(T.medida, 'thud', 'barra de Salvador sobe na escala comparativa', { som: 'sint' });

      k.play('thud', T.pretos, { gain: 1.02, f: 68 }); k.play('ding', T.pretos + 0.04, { gain: 0.28, f: 'D5' });
      ev(T.pretos, 'thud', 'barra comparativa de Pretos Novos no Rio surge ao lado', { som: 'sint' });

      // [respiro 2] C37 (57.458–59.458)
      k.noise(T.resp3a, { dur: 2.0, color: 'brown', filter: 'lowpass', f: 290, a: 0.22, hold: 1.40, gain: 0.18, bus: 'amb' });
      k.play('thud', T.resp3a + 0.18, { gain: 0.78, f: 62 });
      ev(T.resp3a + 0.18, 'thud', 'respiro 2 barra comparativa limpa parada na tela', { som: 'sint' });

      // C38: diploma UNESCO -> livro fecha em "guardados" -> selo -> mapa apagando Campo da Pólvora -> [respiro 2] dois lados
      k.play('ding', T.diploma, { gain: 0.34, f: 'E5' }); k.play('thud', T.diploma, { gain: 1.02, f: 70 });
      ev(T.diploma, 'thud', 'diploma Memória do Mundo UNESCO 2009 iluminado', { som: 'sint' });

      k.play('impact', T.guardados, { gain: 1.08 }); k.play('thud', T.guardados, { gain: 1.15, f: 58 });
      ev(T.guardados, 'impact', 'livro encadernado fecha firme em guardados', { som: 'sint' });

      k.play('stamp', T.oficial, { gain: 0.78 }); k.play('thud', T.oficial, { gain: 1.02, f: 66 });
      ev(T.oficial, 'thud', 'selo oficial dourado pousa sobre os volumes preservados', { som: 'sint' });

      k.play('paper', T.olivieri, { dur: 0.45, gain: 0.38 }); k.play('thud', T.olivieri, { gain: 0.90, f: 78 });
      ev(T.olivieri, 'thud', 'câmera desliza ao mapa histórico segundo Olivieri', { som: 'sint' });

      k.play('thud', T.apagando, { gain: 1.16, f: 50 });
      ev(T.apagando, 'thud', 'contorno do Campo da Pólvora esmaece no mapa', { som: 'sint' });

      // [respiro 2] C38 (80.026–82.026): composição final dos dois lados
      k.noise(T.resp4a, { dur: 2.0, color: 'brown', filter: 'lowpass', f: 300, a: 0.22, hold: 1.38, gain: 0.18, bus: 'amb' });
      k.play('thud', T.resp4a + 0.15, { gain: 0.82, f: 56 });
      ev(T.resp4a + 0.15, 'thud', 'respiro 2 livros preservados e contorno apagado lado a lado', { som: 'sint' });
    },
  };
})());
