// SH1b: cópia de B05/style.js (não link) com a cruz e o Y no tempo das palavras do Short SH1 e a ~30% antes delas.
// B05 v7 — Ato 2a (260,926–325,486 s -> 64,560 s local, C17–C20).
// Um único escritório de pesquisa noturno contínuo (sem cortes secos, linguagem de grua Low-Poly):
//   C17 (0.00–17.29 s): mesa à noite sob luz lunar -> luminária quente acende ("Silvana Olivieri" 3.03) -> cadernos + mapa moderno de Salvador -> caneta risca círculo amplo ("localizar exatamente" 4.73) -> lupa busca sem achar ponto exato.
//   C18 (17.29–35.43 s): livro do séc. XIX (Antônio Joaquim Damázio) abre com página virando ("livro" 19.19) -> close no brasão da Santa Casa (21.97–26.8) -> lupa percorre texto e pousa no mapa moderno vazio ("livro não é coordenada" 27.97) -> [respiro 2] 33.43–35.43 s.
//   C19 (35.23–50.63 s): câmera sobe para 3 molduras simétricas acendendo em sequência (36.8, 37.4, 38.0) com plantas reais em Domínio Público: Frézier 1716 (esq), Bellin 1764 (centro) e 3ª planta sépia (dir) -> avanço sobre Bellin 1764 -> lupa percorre o traçado colonial.
//   C20 (51.33–64.56 s): zoom lento e hipnótico sob a lente da lupa até o canto próximo ao Campo da Pólvora -> cruz brilha em âmbar ("cruz" 55.11) -> letra Y se ilumina ao lado ("letra Y" 56.87) -> [respiro 2] 62.56–64.56 s sobre a cruz e o Y sob a lupa.
window.PRELOAD = [
  new Promise((res) => { const s = document.createElement('script'); s.src = './qkit.js'; s.onload = res; s.onerror = res; document.head.appendChild(s); }),
  new Promise((res) => { const im = new Image(); im.onload = () => { window.__bellin = im; res(); }; im.onerror = () => res(); im.src = './mapa-salvador-1764-bellin.jpg'; }),
  new Promise((res) => { const im = new Image(); im.onload = () => { window.__frezier = im; res(); }; im.onerror = () => res(); im.src = './mapa-salvador-1716-frezier.jpg'; }),
];

window.STYLE = window.registerStyle((() => {
  const DUR = 64.560;

  // Gatilhos exatos de media/pt-br-historia/cemiterio/blocos/B05/words.json e respiros.json
  const T = {
    lamp: 2.85,          // acende chegando em "Silvana Olivieri" (3.03)
    circle0: 4.73,       // "localizar exatamente" -> caneta risca círculo amplo
    circle1: 7.55,
    scan0: 8.70,         // "região geral em torno do Campo da Pólvora" -> lupa varre o mapa
    bookOpen0: 19.15,    // "livro do século dezenove" -> página grossa vira
    bookOpen1: 20.15,
    sealHi: 22.00,       // "contador da própria Santa Casa, Antônio Joaquim Damázio"
    lupaBook0: 27.90,    // "Só que um livro não é coordenada" -> lupa vai do livro ao mapa vazio
    resp1a: 33.426,      // [respiro 2] livro aberto ao lado do mapa moderno vazio
    resp1b: 35.426,
    frameL: 36.85,       // "plantas e mapas desenhados à mão no século dezoito" -> 3 molduras acendem
    frameC: 37.40,
    frameR: 37.95,
    lupaWall0: 45.60,    // "vasculhou arquivos antigos" -> lupa percorre planta central
    zoom0: 51.33,        // "Numa dessas plantas, num canto do papel"
    cross: 54.83,   // Short SH1: em "cruz" (7,60 s do Short)        // "Uma cruz."
    letterY: 55.80, // Short SH1: em "Y" (8,62 s do Short)      // "a letra Y."
    resp2a: 62.560,      // [respiro 2] a cruz e a letra Y imóveis sob a lente da lupa
    resp2b: 64.560,
  };

  // Coordenadas das 3 molduras simétricas na parede de arquivo (proporção paisagem real das gravuras)
  const FR = {
    x: [-4.95, 0.0, 4.95],
    y: 4.65,
    z: -5.72,
    w: [4.10, 4.82, 4.10],
    h: 2.88,
  };
  const PW_C = 4.54, PH_C = 2.60; // área útil do papel da planta central (Bellin 1764)
  // Marca da cruz e Y no canto superior direito próximo ao Campo da Pólvora (h. Magasin a Poudre) na Bellin 1764
  const MARK = { x: 0.46, y: 0.34 }; // coordenadas locais no papel da moldura central (em metros)

  // Posições dos objetos na mesa de pesquisa
  const LAMP = [-4.6, 0, -2.2];
  const BK = [-1.55, 0.28, 0.95];  // livro do séc. XIX (esquerda da mesa)
  const DM = [3.45, 0.035, 0.95];  // mapa moderno de Salvador (direita da mesa)
  const DMW = 4.70, DMH = 3.38;

  // Trajetória contínua de câmera (nunca parada > 2,5 s; suave como grua)
  const CAM = {
    pos: [
      [0.0,  [-1.2, 5.4, 8.2]],
      [2.85, [0.4, 4.3, 6.6]],
      [4.73, [2.2, 3.8, 5.2]],
      [8.2,  [3.6, 3.3, 4.1]],
      [12.6, [4.2, 3.1, 3.7]],
      [16.6, [2.6, 3.3, 4.4]],
      [18.8, [-1.4, 2.7, 3.9]],
      [21.8, [-0.55, 2.05, 2.75]],
      [25.2, [-0.35, 1.85, 2.45]],
      [27.9, [-0.2, 2.35, 3.3]],
      [31.5, [1.05, 3.35, 4.85]],
      [33.43,[1.05, 3.65, 5.25]],
      [35.43,[0.85, 4.15, 5.85]],
      [37.4, [0.2, 4.85, 6.2]],
      [40.6, [0.0, 4.75, 2.3]],
      [45.5, [-0.35, 4.65, -0.55]],
      [48.8, [0.25, 4.85, -1.65]],
      [51.33,[0.38, 4.92, -2.65]],
      [54.8, [0.48, 4.98, -4.18]],
      [56.87,[0.56, 4.99, -4.46]],
      [60.2, [0.58, 4.99, -4.58]],
      [62.56,[0.58, 4.99, -4.64]],
      [DUR,  [0.54, 5.01, -4.72]],
    ],
    aim: [
      [0.0,  [0.8, 0.7, 0.6]],
      [2.85, [1.5, 0.4, 0.7]],
      [4.73, [3.3, 0.1, 0.9]],
      [8.2,  [3.5, 0.1, 0.9]],
      [12.6, [3.3, 0.1, 0.9]],
      [16.6, [1.5, 0.25, 0.9]],
      [18.8, [-1.5, 0.35, 0.9]],
      [21.8, [-0.48, 0.36, 0.55]],
      [25.2, [-0.45, 0.36, 0.75]],
      [27.9, [0.4, 0.25, 0.9]],
      [31.5, [1.1, 0.2, 0.95]],
      [33.43,[1.0, 0.2, 0.95]],
      [35.43,[0.8, 0.7, 0.0]],
      [37.4, [0.0, 4.65, -5.7]],
      [40.6, [0.0, 4.65, -5.7]],
      [45.5, [-0.15, 4.65, -5.7]],
      [48.8, [0.25, 4.85, -5.7]],
      [51.33,[0.44, 4.96, -5.7]],
      [54.8, [0.52, 4.99, -5.7]],
      [56.87,[0.58, 4.99, -5.7]],
      [60.2, [0.58, 4.99, -5.7]],
      [62.56,[0.58, 4.99, -5.7]],
      [DUR,  [0.58, 4.99, -5.7]],
    ],
  };

  // ---- Texturas procedurais + imagens históricas em Domínio Público
  // 1) Mapa moderno estilizado de Salvador (Nazaré / Campo da Pólvora / Dique / Baía) — sem indicação do cemitério
  const drawDeskMap = (c, w, h, circleP, pulseQ) => {
    const R = K.rng(77);
    c.fillStyle = '#ece3cf'; c.fillRect(0, 0, w, h);
    // Baía de Todos-os-Santos à esquerda
    c.fillStyle = '#7bb8c6';
    c.beginPath(); c.moveTo(0, 0);
    for (let y = 0; y <= h; y += 36) c.lineTo(w * (0.22 + 0.045 * Math.sin(y * 0.011) + 0.025 * K.hash(y, 3)), y);
    c.lineTo(0, h); c.closePath(); c.fill();
    // Dique do Tororó (lago oval ao leste)
    c.fillStyle = '#6eaab8';
    c.beginPath(); c.ellipse(w * 0.76, h * 0.56, w * 0.095, h * 0.19, -0.25, 0, Math.PI * 2); c.fill();
    // Áreas verdes / parques
    c.fillStyle = '#b4cf96';
    for (const [x, y, rx, ry] of [[0.54, 0.34, 0.065, 0.055], [0.46, 0.74, 0.07, 0.055], [0.85, 0.25, 0.06, 0.07]]) {
      c.beginPath(); c.ellipse(w * x, h * y, w * rx, h * ry, 0.2, 0, Math.PI * 2); c.fill();
    }
    // Malha urbana moderna (quarteirões cinza claro)
    c.fillStyle = '#ded4be';
    for (let gx = 0; gx < 10; gx++) for (let gy = 0; gy < 8; gy++) {
      const bx = w * (0.28 + gx * 0.065), by = h * (0.10 + gy * 0.105);
      if (Math.hypot((bx - w * 0.76) / (w * 0.12), (by - h * 0.56) / (h * 0.23)) < 1.0) continue;
      if (R() < 0.15) continue;
      c.fillRect(bx, by, w * (0.044 + R() * 0.012), h * (0.062 + R() * 0.02));
    }
    // Ruas e avenidas modernas
    c.strokeStyle = '#a7a095'; c.lineWidth = 5;
    for (let i = 0; i < 9; i++) {
      c.beginPath(); c.moveTo(w * 0.22, h * (0.10 + i * 0.10));
      c.bezierCurveTo(w * 0.44, h * (0.07 + i * 0.10 + (R() - 0.5) * 0.06), w * 0.68, h * (0.12 + i * 0.095), w * 0.95, h * (0.09 + i * 0.10));
      c.stroke();
    }
    c.lineWidth = 3.5;
    for (let i = 0; i < 12; i++) {
      c.beginPath(); c.moveTo(w * (0.26 + i * 0.06), h * 0.04);
      c.lineTo(w * (0.28 + i * 0.058 + (R() - 0.5) * 0.03), h * 0.96); c.stroke();
    }
    // Avenidas principais (Largo / Campo da Pólvora / Nazaré)
    c.strokeStyle = '#d69c5a'; c.lineWidth = 8;
    c.beginPath(); c.moveTo(w * 0.24, h * 0.84); c.bezierCurveTo(w * 0.42, h * 0.62, w * 0.56, h * 0.46, w * 0.84, h * 0.16); c.stroke();
    c.beginPath(); c.moveTo(w * 0.34, h * 0.10); c.bezierCurveTo(w * 0.45, h * 0.38, w * 0.55, h * 0.58, w * 0.66, h * 0.92); c.stroke();
    // Moldura cartográfica + rótulo limpo do bairro
    c.strokeStyle = 'rgba(55,40,24,0.65)'; c.lineWidth = 6; c.strokeRect(14, 14, w - 28, h - 28);
    c.fillStyle = 'rgba(42,38,34,0.72)'; c.font = '600 26px "Inter"'; c.textAlign = 'left';
    c.fillText('SALVADOR · NAZARÉ', 38, 56);
    c.font = '600 20px "Inter"'; c.fillStyle = 'rgba(65,58,48,0.68)';
    c.fillText('CAMPO DA PÓLVORA', w * 0.44, h * 0.30);
    c.fillText('DIQUE', w * 0.72, h * 0.58);

    // Círculo amplo riscado à caneta em "localizar exatamente" (área geral sem ponto exato!)
    if (circleP > 0.005) {
      const cx = w * 0.52, cy = h * 0.47, rx = w * 0.175, ry = h * 0.215;
      // Preenchimento muito suave da zona incerta
      c.save();
      c.fillStyle = `rgba(212, 84, 52, ${(0.07 + 0.05 * pulseQ) * Math.min(1, circleP * 1.4)})`;
      c.beginPath(); c.ellipse(cx, cy, rx, ry, -0.14, 0, Math.PI * 2 * Math.min(1, circleP)); c.fill();
      // Traço manual a caneta vermelha-âmbar
      c.strokeStyle = '#c8422b'; c.lineWidth = 9; c.lineCap = 'round';
      c.beginPath();
      const steps = Math.max(2, Math.floor(circleP * 120));
      for (let i = 0; i <= steps; i++) {
        const a = -Math.PI * 0.65 + (i / 120) * Math.PI * 2.06;
        const wob = 1 + 0.025 * Math.sin(a * 5) + 0.015 * Math.cos(a * 3);
        const px = cx + Math.cos(a) * rx * wob, py = cy + Math.sin(a) * ry * wob;
        i === 0 ? c.moveTo(px, py) : c.lineTo(px, py);
      }
      c.stroke();
      // Interrogação sutil no meio quando a narração diz "ninguém sabia apontar o lugar exato"
      if (pulseQ > 0.02) {
        c.globalAlpha = 0.55 * pulseQ;
        c.fillStyle = '#b43a24'; c.font = '700 84px "Playfair"'; c.textAlign = 'center'; c.textBaseline = 'middle';
        c.fillText('?', cx, cy + 4);
      }
      c.restore();
    }
  };
  const circlePenUV = (u) => {
    const a = -Math.PI * 0.65 + u * Math.PI * 2.06;
    const wob = 1 + 0.025 * Math.sin(a * 5) + 0.015 * Math.cos(a * 3);
    return [0.52 + Math.cos(a) * 0.175 * wob, 0.47 + Math.sin(a) * 0.215 * wob];
  };

  // 2) Páginas do livro antigo do século XIX (Antônio Joaquim Damázio, contador da Santa Casa)
  const bookTex = (right) => K.canvasTex(640, 880, (c, w, h) => {
    const R = K.rng(right ? 19 : 29);
    const g = c.createLinearGradient(0, 0, w, 0);
    g.addColorStop(right ? 0 : 1, '#b69966');
    g.addColorStop(right ? 0.13 : 0.87, '#ebd9ad');
    g.addColorStop(right ? 1 : 0, '#dfcb96');
    c.fillStyle = g; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 220; i++) {
      c.fillStyle = `rgba(110,76,38,${R() * 0.065})`;
      c.beginPath(); c.arc(R() * w, R() * h, 4 + R() * 26, 0, 7); c.fill();
    }
    // Moldura fina da página
    c.strokeStyle = 'rgba(72,46,24,0.38)'; c.lineWidth = 2.5; c.strokeRect(36, 36, w - 72, h - 72);

    if (right) {
      // Brasão / selo antigo da Santa Casa no alto da página
      const cx = w / 2, cy = 196;
      c.save();
      c.fillStyle = '#7e2f24'; c.strokeStyle = '#3a2212'; c.lineWidth = 7;
      c.beginPath();
      c.moveTo(cx - 82, cy - 84); c.lineTo(cx + 82, cy - 84); c.lineTo(cx + 82, cy + 12);
      c.quadraticCurveTo(cx + 76, cy + 88, cx, cy + 122);
      c.quadraticCurveTo(cx - 76, cy + 88, cx - 82, cy + 12);
      c.closePath(); c.fill(); c.stroke();
      // Quartéis dourados + cruz da Misericórdia no centro
      c.fillStyle = '#d8b058';
      c.fillRect(cx - 78, cy - 80, 76, 84); c.fillRect(cx + 2, cy + 4, 76, 76);
      c.strokeStyle = '#3a2212'; c.lineWidth = 5;
      c.beginPath(); c.moveTo(cx, cy - 84); c.lineTo(cx, cy + 118); c.moveTo(cx - 82, cy + 4); c.lineTo(cx + 82, cy + 4); c.stroke();
      // Cruz central destacada em creme-ouro
      c.fillStyle = '#f6e7c4'; c.strokeStyle = '#3a2212'; c.lineWidth = 3;
      c.fillRect(cx - 12, cy - 48, 24, 96); c.strokeRect(cx - 12, cy - 48, 24, 96);
      c.fillRect(cx - 42, cy - 14, 84, 24); c.strokeRect(cx - 42, cy - 14, 84, 24);
      // Coroa de arcos no alto
      c.strokeStyle = '#3a2212'; c.lineWidth = 6;
      c.beginPath(); c.moveTo(cx - 66, cy - 96);
      for (let i = 0; i < 4; i++) c.quadraticCurveTo(cx - 66 + 33 * i + 16, cy - 150, cx - 66 + 33 * (i + 1), cy - 96);
      c.stroke();
      // Título institucional sob o brasão
      c.fillStyle = '#321e10'; c.textAlign = 'center'; c.font = '600 28px "Playfair"';
      c.fillText('SANTA CASA DA MISERICÓRDIA', cx, cy + 166);
      c.font = '600 20px "Playfair"'; c.fillStyle = '#5c3c20';
      c.fillText('MEMÓRIA HISTÓRICA · SÉC. XIX', cx, cy + 198);
      c.restore();
    }

    // Caligrafia manuscrita do século XIX (linhas sinuosas de tinta ferrogálica)
    c.strokeStyle = 'rgba(44,26,14,0.82)'; c.lineWidth = 3.2; c.lineCap = 'round';
    const y0 = right ? 445 : 92;
    for (let y = y0; y < h - 64; y += 34) {
      let x = 66;
      while (x < w - 72) {
        const len = 24 + R() * 82;
        c.beginPath();
        for (let xx = x; xx < Math.min(x + len, w - 66); xx += 3) {
          const yy = y + Math.sin(xx * 0.22 + y) * 3.5 + Math.cos(xx * 0.09) * 1.5;
          xx === x ? c.moveTo(xx, yy) : c.lineTo(xx, yy);
        }
        c.stroke();
        x += len + 14;
      }
    }
  });

  // 3) Textura das plantas históricas reais (Bellin 1764 e Frézier 1716) recortadas dentro da margem de gravura
  const makeArchiveTex = (imgGetter, crop, fallbackSeed) => K.canvasTex(2048, 1280, (c, w, h) => {
    const g = c.createRadialGradient(w / 2, h / 2, h * 0.25, w / 2, h / 2, w * 0.65);
    g.addColorStop(0, '#ead8b2'); g.addColorStop(1, '#c8ae7d');
    c.fillStyle = g; c.fillRect(0, 0, w, h);
    const im = imgGetter();
    if (im && im.width) {
      c.save();
      c.filter = 'contrast(1.22) sepia(0.16) brightness(0.88)';
      c.drawImage(im, im.width * crop[0], im.height * crop[1], im.width * crop[2], im.height * crop[3], 0, 0, w, h);
      c.filter = 'none';
      c.restore();
    } else {
      // Fallback sépia cartográfico se imagem não carregar
      const R = K.rng(fallbackSeed);
      c.strokeStyle = 'rgba(65,38,18,0.75)'; c.lineWidth = 4; c.strokeRect(36, 36, w - 72, h - 72);
      for (let i = 0; i < 42; i++) c.strokeRect(180 + R() * 1400, 140 + R() * 900, 60 + R() * 110, 45 + R() * 80);
    }
    // Vinheta suave nas bordas da folha para casar com a moldura Low-Poly
    const vg = c.createRadialGradient(w / 2, h / 2, h * 0.38, w / 2, h / 2, w * 0.66);
    vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(60,36,16,0.28)');
    c.fillStyle = vg; c.fillRect(0, 0, w, h);
  });

  // 4) 3ª planta histórica sépia (moldura direita, bico de pena coerente com o acervo)
  const thirdMapTex = () => K.canvasTex(1200, 840, (c, w, h) => {
    const R = K.rng(1785);
    const g = c.createRadialGradient(w / 2, h / 2, h * 0.2, w / 2, h / 2, w * 0.72);
    g.addColorStop(0, '#ecdbb4'); g.addColorStop(1, '#c6a570');
    c.fillStyle = g; c.fillRect(0, 0, w, h);
    const ink = 'rgba(62,38,18,0.82)'; c.strokeStyle = ink; c.fillStyle = ink;
    c.lineWidth = 6; c.strokeRect(28, 28, w - 56, h - 56); c.lineWidth = 2; c.strokeRect(42, 42, w - 84, h - 84);
    // Baía em hachura na parte inferior
    c.fillStyle = 'rgba(110,136,134,0.26)';
    c.beginPath(); c.moveTo(42, h - 42);
    for (let x = 42; x <= w - 42; x += 28) c.lineTo(x, h - 180 - Math.sin(x * 0.008) * 58 + K.hash(x, 7) * 16);
    c.lineTo(w - 42, h - 42); c.closePath(); c.fill();
    c.lineWidth = 2.5; c.beginPath();
    for (let x = 42; x <= w - 42; x += 28) { const y = h - 180 - Math.sin(x * 0.008) * 58 + K.hash(x, 7) * 16; x === 42 ? c.moveTo(x, y) : c.lineTo(x, y); }
    c.stroke();
    // Quadras coloniais inclinadas + fortificação
    c.save(); c.translate(w * 0.48, h * 0.46); c.rotate(-0.14);
    for (let gx = -5; gx <= 4; gx++) for (let gy = -3; gy <= 2; gy++) {
      const x = gx * 78 + R() * 8, y = gy * 66 + R() * 8, ww = 54 + R() * 14, hh = 44 + R() * 14;
      c.lineWidth = 2; c.strokeRect(x, y, ww, hh);
      c.lineWidth = 0.8; c.globalAlpha = 0.4;
      for (let k = 8; k < ww + hh; k += 8) { c.beginPath(); c.moveTo(x + Math.min(k, ww), y + Math.max(0, k - ww)); c.lineTo(x + Math.max(0, k - hh), y + Math.min(k, hh)); c.stroke(); }
      c.globalAlpha = 1;
    }
    c.restore();
    // Rosa dos ventos
    const rx = w - 165, ry = 165; c.lineWidth = 2; c.beginPath(); c.arc(rx, ry, 46, 0, 7); c.stroke();
    c.beginPath(); c.moveTo(rx, ry - 70); c.lineTo(rx + 10, ry); c.lineTo(rx, ry + 70); c.lineTo(rx - 10, ry); c.closePath(); c.stroke();
    c.beginPath(); c.moveTo(rx - 70, ry); c.lineTo(rx, ry - 10); c.lineTo(rx + 70, ry); c.lineTo(rx, ry + 10); c.closePath(); c.stroke();
  });

  return {
    id: 'cemiterio-B05', name: 'B05 Ato 2a v7', duration: DUR,
    fonts: ['400 150px "Anton"', '600 150px "Inter"', '600 150px "Playfair"'],
    render: { samples: 32, shutter: 0.30, tone: 'neutral', exposure: 1.02, bloom: 0.26, bloomThreshold: 1.38, vignette: 0.16, grain: 0.012, fov: 36, near: 0.05, far: 260, background: '#101422', shadows: true },

    build(S) {
      const { THREE, scene, camera } = S;
      const LP = window.QK, { PAL, B } = LP, MAT = LP.MAT;
      const castAll = (o) => o.traverse((m) => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });
      const M4 = new THREE.Matrix4(), _p = new THREE.Vector3(), _q = new THREE.Quaternion(), _s = new THREE.Vector3();
      const inst = (geo, n, mat) => { const m = new THREE.InstancedMesh(geo, mat || MAT, n); m.castShadow = false; m.receiveShadow = false; m.frustumCulled = false; scene.add(m); return m; };

      // Ambiente e céu noturno do escritório de pesquisa
      K.env(S, { top: '#24304a', horizon: '#36445e', bottom: '#1c1814', intensity: 0.34, panels: [{ pos: [0, 8, 22], size: [26, 10], color: '#ffe5c4', power: 1.4 }] });
      scene.fog = new THREE.Fog('#141928', 24, 85);
      const sky = LP.sky(S, { top: '#0e1320', mid: '#151b2c', low: '#1b2134', glowDir: [0.3, 0.7, 0.5], glowC: '#9ab4ee', glow: 0.08 });

      // ---- Arquitetura do escritório: chão, parede, lambril, mesa, cadernos, tinteiro
      {
        const b = B(1);
        b.box(56, 0.3, 36, [0, -3.15, -4], '#2a1d16', { amt: 0.5, seg: 6 });
        b.box(56, 14, 0.4, [0, 4.0, -6.0], '#3b4d54', { amt: 0.35, seg: 8, segY: 3 });
        b.box(56, 4.2, 0.18, [0, -0.9, -5.78], '#2b2524', { amt: 0.4, seg: 6 });
        b.box(56, 0.16, 0.26, [0, 1.25, -5.75], '#6b4b36', { amt: 0.4, seg: 6 });
        b.box(56, 0.24, 0.3, [0, 10.6, -5.75], '#5a4030', { amt: 0.4, seg: 6 });
        // Mesa de pesquisa
        b.box(22, 0.3, 8.6, [0, -0.15, 0.3], [PAL.woodLight, '#5a3a28', '#6a4630'], { amt: 0.5, seg: 7 });
        for (const [x, z] of [[-10.2, -3.7], [10.2, -3.7], [-10.2, 4.2], [10.2, 4.2]]) b.box(0.6, 2.9, 0.6, [x, -1.6, z], PAL.wood, { amt: 0.4 });
        b.box(22.4, 0.14, 8.9, [0, -0.32, 0.3], '#3e2a1e', { amt: 0.4, seg: 4 });
        // Mata-borrão verde escuro sob o livro e cadernos de pesquisa ao redor do mapa moderno
        b.box(5.4, 0.04, 3.8, [BK[0], 0.025, BK[2]], '#2a3933', { amt: 0.45, seg: 3 });
        // Cadernos abertos e pilhas de notas ao redor do mapa moderno
        b.box(1.55, 0.07, 2.05, [6.65, 0.04, -0.65], '#2e4152', { amt: 0.35, rot: [0, -0.18, 0] });
        b.box(1.42, 0.09, 1.90, [6.65, 0.055, -0.65], '#f1e7cf', { amt: 0.2, rot: [0, -0.18, 0] });
        b.box(1.45, 0.06, 1.95, [6.55, 0.035, 1.85], '#6c3c2a', { amt: 0.35, rot: [0, 0.24, 0] });
        b.box(1.32, 0.08, 1.82, [6.55, 0.05, 1.85], '#eee4ca', { amt: 0.2, rot: [0, 0.24, 0] });
        b.box(1.70, 0.05, 1.25, [1.55, 0.03, -1.65], '#ede2c6', { amt: 0.25, rot: [0, 0.12, 0] });
        b.box(1.50, 0.05, 1.95, [-5.4, 0.04, 1.8], '#e8dcc0', { amt: 0.25, rot: [0, 0.22, 0] });
        // Tinteiro e porta-lápis
        b.cyl(0.28, 0.34, 0.38, 8, [-6.1, 0.19, -1.7], '#1e2432', { amt: 0.3 });
        b.cyl(0.16, 0.18, 0.16, 8, [-6.1, 0.45, -1.7], '#2d4160', { amt: 0.3 });
        const m = b.mesh(); castAll(m); scene.add(m);
      }

      // Estante de livros à esquerda (profundidade do escritório)
      {
        const b = B(2), r = K.rng(3), cols = ['#6e3a24', '#5a2e1e', '#3c3226', '#7a4a2a', '#2f3a2e', '#8a5a34', '#4a2430', '#6a5a40'];
        b.box(5.2, 9.5, 0.9, [-12.2, 1.6, -5.2], '#3a281c', { amt: 0.35, seg: 4 });
        for (let row = 0; row < 5; row++) {
          let x = -14.5; const y0 = -2.6 + row * 1.9;
          b.box(5.2, 0.12, 0.95, [-12.2, y0 - 0.06, -5.0], '#5a3a28', { amt: 0.4, seg: 4 });
          while (x < -10.0) { const w = 0.14 + r() * 0.18, h = 1.0 + r() * 0.6; b.box(w, h, 0.62, [x + w / 2, y0 + h / 2, -4.95], cols[Math.floor(r() * cols.length)], { amt: 0.7 }); x += w + 0.015; }
        }
        const m = b.mesh(); castAll(m); scene.add(m);
      }

      // ---- Luminária de mesa quente (acende em T.lamp com duas piscadas sutis)
      const lampShadeMat = new THREE.MeshStandardMaterial({ color: '#285a3e', emissive: '#ffcf80', emissiveIntensity: 0, flatShading: true, roughness: 0.55, side: THREE.DoubleSide });
      const bulbMat = new THREE.MeshStandardMaterial({ color: '#000', emissive: '#fff0c4', emissiveIntensity: 0, flatShading: true });
      {
        const b = B(4);
        b.cyl(0.55, 0.65, 0.16, 8, [LAMP[0], 0.08, LAMP[2]], '#b58d3e', { amt: 0.3 });
        b.cyl(0.07, 0.07, 2.3, 6, [LAMP[0], 1.25, LAMP[2]], '#b58d3e', { amt: 0.3 });
        b.cyl(0.06, 0.06, 1.5, 6, [LAMP[0] + 0.6, 2.35, LAMP[2]], '#b58d3e', { rot: [0, 0, -1.0], amt: 0.3 });
        const m = b.mesh(); castAll(m); scene.add(m);
        const sh = new THREE.Mesh(new THREE.ConeGeometry(0.95, 0.82, 8, 1, true), lampShadeMat); sh.position.set(LAMP[0] + 1.15, 2.85, LAMP[2]); scene.add(sh);
        const bulb = new THREE.Mesh(new THREE.IcosahedronGeometry(0.18, 1), bulbMat); bulb.position.set(LAMP[0] + 1.15, 2.62, LAMP[2]); scene.add(bulb);
      }
      const lampSpot = new THREE.SpotLight('#ffd8a0', 0, 0, 1.12, 0.85, 1.45);
      lampSpot.position.set(LAMP[0] + 1.25, 3.2, LAMP[2] + 0.5); lampSpot.target.position.set(1.2, 0, 0.9);
      lampSpot.castShadow = true; lampSpot.shadow.mapSize.setScalar(2048); lampSpot.shadow.bias = -0.0005; scene.add(lampSpot, lampSpot.target);
      const lampDeskFill = new THREE.PointLight('#ffce92', 0, 0, 1.8); lampDeskFill.position.set(2.8, 3.2, 1.6); scene.add(lampDeskFill);
      const moonSpot = new THREE.SpotLight('#8fb0ff', 145, 0, 0.95, 0.9, 1.35);
      moonSpot.position.set(-8, 9.5, 9); moonSpot.target.position.set(1.0, 0, 0.6); moonSpot.castShadow = true; moonSpot.shadow.mapSize.setScalar(2048); scene.add(moonSpot, moonSpot.target);

      // ---- Livro do século XIX (Antônio Joaquim Damázio, contador da Santa Casa)
      {
        const b = B(5);
        b.box(4.85, 0.16, 3.45, [BK[0], 0.11, BK[2]], '#4a2818', { amt: 0.4, seg: 4 });
        b.box(0.26, 0.20, 3.45, [BK[0], 0.15, BK[2]], '#381c10', { amt: 0.3 });
        b.box(2.26, 0.12, 3.16, [BK[0] - 1.15, 0.25, BK[2]], '#e5d4a6', { amt: 0.2 });
        b.box(2.26, 0.14, 3.16, [BK[0] + 1.15, 0.26, BK[2]], '#e5d4a6', { amt: 0.2 });
        const m = b.mesh(); castAll(m); scene.add(m);
      }
      const lpTex = bookTex(false), rpTex = bookTex(true);
      const mkPage = (tex, ox) => {
        const m = new THREE.Mesh(new THREE.PlaneGeometry(2.20, 3.08, 6, 1), new THREE.MeshStandardMaterial({ map: tex, color: '#cfbe9a', roughness: 0.92, side: THREE.DoubleSide }));
        m.rotation.x = -Math.PI / 2; m.position.set(BK[0] + ox, 0.335, BK[2]); m.receiveShadow = true; scene.add(m); return m;
      };
      mkPage(lpTex, -1.14); mkPage(rpTex, 1.14);
      const flip = new THREE.Group();
      {
        const m = new THREE.Mesh(new THREE.PlaneGeometry(2.20, 3.08, 8, 1), new THREE.MeshStandardMaterial({ map: rpTex, color: '#cfbe9a', roughness: 0.92, side: THREE.DoubleSide }));
        m.rotation.x = -Math.PI / 2; m.position.x = 1.14; m.castShadow = true; flip.add(m); flip.position.set(BK[0], 0.355, BK[2]); scene.add(flip);
      }
      // Halo suave destacando o brasão da Santa Casa no alto da página direita
      const sealGlow = new THREE.Mesh(new THREE.RingGeometry(0.42, 0.50, 32), new THREE.MeshBasicMaterial({ color: '#d87e24', transparent: true, opacity: 0, depthWrite: false }));
      sealGlow.rotation.x = -Math.PI / 2; sealGlow.position.set(BK[0] + 1.14, 0.346, BK[2] - 0.85); scene.add(sealGlow);

      // ---- Mapa moderno de Salvador (direita da mesa) + caneta animada riscando círculo amplo
      const deskMapTex = K.canvasTex(1280, 920, (c, w, h) => drawDeskMap(c, w, h, 0, 0));
      const deskMap = new THREE.Mesh(new THREE.PlaneGeometry(DMW, DMH), new THREE.MeshStandardMaterial({ map: deskMapTex, color: '#d8cfb8', roughness: 0.90 }));
      deskMap.rotation.set(-Math.PI / 2, 0, 0.03); deskMap.position.set(DM[0], DM[1], DM[2]); deskMap.receiveShadow = true; scene.add(deskMap);
      let lastCircleKey = -1;

      // Caneta animada 3D que desenha o círculo amplo no mapa moderno
      const pen = new THREE.Group();
      {
        const b = B(51);
        b.cyl(0.055, 0.068, 1.65, 7, [0, 0.95, 0], '#243558', { amt: 0.3 });
        b.cyl(0.06, 0.06, 0.12, 7, [0, 0.52, 0], '#d4aa48', { amt: 0.3 });
        b.cone(0.055, 0.24, 6, [0, 0.12, 0], '#c8422b', { rot: [Math.PI, 0, 0], amt: 0.25 });
        const m = b.mesh(); m.castShadow = true; pen.add(m); pen.rotation.set(0.55, 0.25, -0.35); scene.add(pen);
      }

      // ---- Lupa metálica 3D hero (viaja da mesa/mapa moderno -> livro -> parede de arquivos -> enquadra cruz + Y!)
      const lupa = new THREE.Group();
      {
        const rim = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.044, 8, 24), new THREE.MeshStandardMaterial({ color: '#7a561e', roughness: 0.38, metalness: 0.55, flatShading: true }));
        rim.castShadow = true; lupa.add(rim);
        const glass = new THREE.Mesh(new THREE.CircleGeometry(0.43, 24), new THREE.MeshStandardMaterial({ color: '#d0e8f8', transparent: true, opacity: 0.10, roughness: 0.08, metalness: 0.05, side: THREE.DoubleSide }));
        lupa.add(glass);
        // Reflexo diagonal suave no vidro da lupa
        const glint = new THREE.Mesh(new THREE.PlaneGeometry(0.09, 0.56), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.10, depthWrite: false, side: THREE.DoubleSide }));
        glint.position.set(-0.15, 0.07, 0.01); glint.rotation.z = -0.55; lupa.add(glint);
        const hb = B(7);
        hb.cyl(0.038, 0.045, 0.16, 8, [0, -0.54, 0], '#7a561e', { amt: 0.25 });
        hb.cyl(0.048, 0.058, 0.96, 7, [0, -1.08, 0], '#3a2014', { amt: 0.35 });
        const hm = hb.mesh(); castAll(hm); lupa.add(hm);
        scene.add(lupa);
      }

      // ---- Mariposa + partículas de poeira iluminadas
      const moth = new THREE.Group();
      {
        const b = B(8); b.ico(0.05, 0, [0, 0, 0], '#cfc6b0', { amt: 0.3, scale: [0.6, 0.6, 1.5] }); moth.add(b.mesh());
        const wm = new THREE.MeshStandardMaterial({ color: '#d8cfb8', roughness: 0.9, side: THREE.DoubleSide, flatShading: true });
        const wg = new THREE.BufferGeometry(); wg.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0.02, 0.28, 0, 0.14, 0.2, 0, -0.16], 3)); wg.computeVertexNormals();
        for (const s of [-1, 1]) { const w = new THREE.Group(); const m = new THREE.Mesh(wg, wm); m.scale.x = s; w.add(m); moth.add(w); moth.userData['w' + (s > 0 ? 'R' : 'L')] = w; }
        moth.scale.setScalar(1.4); scene.add(moth);
      }
      const dustG = (() => { const b = B(9); b.ico(0.018, 0, [0, 0, 0], '#fff0d0', { amt: 0.1 }); return b.geo(); })();
      const motes = inst(dustG, 60, new THREE.MeshBasicMaterial({ color: '#ffecc2', transparent: true, opacity: 0.5, depthWrite: false }));

      // ---- 3 Molduras simétricas na parede de arquivo com plantas REAIS (Frézier 1716, Bellin 1764, 3ª planta sépia)
      const texLeft = makeArchiveTex(() => window.__frezier, [0.044, 0.052, 0.908, 0.805], 1716);
      const texCenter = makeArchiveTex(() => window.__bellin, [0.040, 0.074, 0.912, 0.785], 1764);
      const texRight = thirdMapTex();
      const mapTextures = [texLeft, texCenter, texRight];
      const frameLights = [], barMats = [], framePaperMats = [];

      FR.x.forEach((fx, i) => {
        const fw = FR.w[i], fh = FR.h, bd = 0.14;
        const b = B(20 + i);
        b.box(fw, bd, 0.14, [fx, FR.y + fh / 2 - bd / 2, FR.z - 0.03], PAL.wood, { amt: 0.4 });
        b.box(fw, bd, 0.14, [fx, FR.y - fh / 2 + bd / 2, FR.z - 0.03], PAL.wood, { amt: 0.4 });
        b.box(bd, fh, 0.14, [fx - fw / 2 + bd / 2, FR.y, FR.z - 0.03], PAL.wood, { amt: 0.4 });
        b.box(bd, fh, 0.14, [fx + fw / 2 - bd / 2, FR.y, FR.z - 0.03], PAL.wood, { amt: 0.4 });
        b.box(fw - 0.1, fh - 0.1, 0.04, [fx, FR.y, FR.z - 0.06], '#cdb992', { amt: 0.3 });
        // Arandela de latão sobre cada moldura
        b.box(1.15, 0.07, 0.12, [fx, FR.y + fh / 2 + 0.34, FR.z + 0.08], '#b8903e', { amt: 0.3 });
        b.box(0.05, 0.32, 0.05, [fx, FR.y + fh / 2 + 0.17, FR.z - 0.02], '#b8903e', { amt: 0.3 });
        const fm = b.mesh(); castAll(fm); scene.add(fm);

        const pMat = new THREE.MeshStandardMaterial({ map: mapTextures[i], color: '#cbb58d', roughness: 0.92, emissive: '#22180c', emissiveIntensity: 0.03 });
        const pm = new THREE.Mesh(new THREE.PlaneGeometry(fw - 2 * bd, fh - 2 * bd), pMat);
        pm.position.set(fx, FR.y, FR.z); pm.receiveShadow = true; scene.add(pm);
        framePaperMats.push(pMat);

        const bm = new THREE.MeshStandardMaterial({ color: '#000', emissive: '#ffdaa2', emissiveIntensity: 0, flatShading: true });
        const bar = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.06, 0.09), bm);
        bar.position.set(fx, FR.y + fh / 2 + 0.31, FR.z + 0.09); scene.add(bar);
        barMats.push(bm);

        const sl = new THREE.SpotLight('#ffd8a4', 0, 0, 0.72, 0.85, 1.4);
        sl.position.set(fx, FR.y + fh / 2 + 0.55, FR.z + 2.6);
        sl.target.position.set(fx, FR.y, FR.z);
        sl.castShadow = false; scene.add(sl, sl.target);
        frameLights.push(sl);
      });

      // ---- A marca minúscula no canto da planta central (Bellin 1764): CRUZ + LETRA Y com alto contraste em âmbar!
      const markG = new THREE.Group();
      markG.position.set(FR.x[1] + MARK.x, FR.y + MARK.y, FR.z + 0.010);
      scene.add(markG);

      // Disco sépia suave de contraste sob a cruz + Y (escurece levemente para a tinta e o âmbar saltarem!)
      const patchTex = K.canvasTex(256, 256, (c, w, h) => {
        const rg = c.createRadialGradient(w / 2, h / 2, 12, w / 2, h / 2, w * 0.48);
        rg.addColorStop(0, 'rgba(64, 38, 16, 0.46)');
        rg.addColorStop(0.58, 'rgba(72, 42, 18, 0.22)');
        rg.addColorStop(1, 'rgba(72, 42, 18, 0)');
        c.fillStyle = rg; c.fillRect(0, 0, w, h);
      });
      const markPatch = new THREE.Mesh(new THREE.PlaneGeometry(0.46, 0.36), new THREE.MeshBasicMaterial({ map: patchTex, transparent: true, opacity: 0.78, depthWrite: false }));
      markPatch.position.set(0.08, 0.0, -0.004); markG.add(markPatch);

      // Halo âmbar contido ao redor da cruz e do Y (sem estourar o papel!)
      const haloTex = K.canvasTex(256, 256, (c, w, h) => {
        const rg = c.createRadialGradient(w / 2, h / 2, 6, w / 2, h / 2, w * 0.48);
        rg.addColorStop(0, 'rgba(255, 162, 42, 0.52)');
        rg.addColorStop(0.48, 'rgba(225, 108, 22, 0.20)');
        rg.addColorStop(1, 'rgba(225, 100, 18, 0)');
        c.fillStyle = rg; c.fillRect(0, 0, w, h);
      });
      const markHalo = new THREE.Mesh(new THREE.PlaneGeometry(0.44, 0.34), new THREE.MeshBasicMaterial({ map: haloTex, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }));
      markHalo.position.set(0.08, 0.0, -0.002); markG.add(markHalo);

      // Segmentos 3D da cruz e do Y: núcleo tinta escura + borda âmbar luminosa (legível mesmo em tela de celular!)
      const crossInkMat = new THREE.MeshBasicMaterial({ color: '#2b1206', toneMapped: false }); // Short SH1: a cruz vira âmbar em "cruz" (como o Y)
      const yInkMat = new THREE.MeshBasicMaterial({ color: '#2b1206', toneMapped: false }); // Short SH1: o Y vira âmbar na palavra
      const crossGlowMat = new THREE.MeshBasicMaterial({ color: '#2b1206', toneMapped: false });
      const yGlowMat = new THREE.MeshBasicMaterial({ color: '#2b1206', toneMapped: false });
      const C_INK = new THREE.Color('#2b1206'), C_AMB = new THREE.Color('#ff9418'), C_RIM = new THREE.Color('#ffc65a');
      const mkSeg = (x0, y0, x1, y1, mat, glowM, thick = 0.019) => {
        const L = Math.hypot(x1 - x0, y1 - y0), g = new THREE.Group();
        g.position.set(x0, y0, 0); g.rotation.z = Math.atan2(y1 - y0, x1 - x0);
        const bgGeo = new THREE.BoxGeometry(L + thick * 1.15, thick * 1.55, 0.005); bgGeo.translate(L / 2, 0, -0.002);
        const fgGeo = new THREE.BoxGeometry(L + thick * 0.65, thick * 0.92, 0.008); fgGeo.translate(L / 2, 0, 0.002);
        g.add(new THREE.Mesh(bgGeo, glowM), new THREE.Mesh(fgGeo, mat));
        markG.add(g); return g;
      };
      const crossSegs = [
        mkSeg(0.0, -0.080, 0.0, 0.080, crossInkMat, crossGlowMat, 0.020),
        mkSeg(-0.052, 0.024, 0.052, 0.024, crossInkMat, crossGlowMat, 0.019),
      ];
      const ySegs = [
        mkSeg(0.112, 0.068, 0.156, 0.004, yInkMat, yGlowMat, 0.019),
        mkSeg(0.200, 0.068, 0.156, 0.004, yInkMat, yGlowMat, 0.019),
        mkSeg(0.156, 0.004, 0.156, -0.078, yInkMat, yGlowMat, 0.019),
      ];
      const markLight = new THREE.PointLight('#ffaa38', 0, 1.8, 2);
      markLight.position.set(FR.x[1] + MARK.x + 0.08, FR.y + MARK.y, FR.z + 0.45);
      scene.add(markLight);

      const camPos = K.mpath(CAM.pos), camAim = K.mpath(CAM.aim);

      return {
        update(t) {
          const p = camPos(t), a = camAim(t);
          const fov = t > 50 ? K.lerp(36, 30, K.smooth(50.0, 56.5, t)) : 36;
          const aper = t > 51 ? 0.003 : 0.007;
          K.look(camera, p, a, fov); K.focus(camera, a, aper);
          sky.position.copy(camera.position);

          // 1) Luminária de mesa (acende em T.lamp com 2 piscadas rápidas e aquece a mesa sem estourar o papel)
          const lk = t < T.lamp ? 0 : (t < T.lamp + 0.09 ? 1 : t < T.lamp + 0.18 ? 0.28 : 1);
          const deskDim = 1 - 0.60 * K.smooth(36.0, 41.0, t);
          lampShadeMat.emissiveIntensity = 1.45 * lk;
          bulbMat.emissiveIntensity = 5.0 * lk;
          lampSpot.intensity = 105 * lk * deskDim;
          lampDeskFill.intensity = 4.5 * lk * deskDim;
          moonSpot.intensity = 110 * (1 - 0.62 * lk) * (1 - 0.5 * K.smooth(36.0, 41.0, t));

          // 2) Mariposa + poeira no feixe da luminária
          {
            const ang = t * 2.9, r = 0.68 + 0.22 * Math.sin(t * 1.3), cx = LAMP[0] + 1.15, cz = LAMP[2];
            moth.position.set(cx + Math.cos(ang) * r, 2.8 + 0.25 * Math.sin(t * 2.1), cz + Math.sin(ang) * r);
            moth.rotation.y = -ang + Math.PI;
            const fl = Math.sin(t * 44) * 0.85; moth.userData.wR.rotation.z = fl; moth.userData.wL.rotation.z = -fl;
            moth.visible = t < 38;
          }
          {
            for (let i = 0; i < 60; i++) {
              const x = (t < 37 ? LAMP[0] + 1.5 : 0) + (K.hash(i, 1) - 0.4) * 7.5 + Math.sin(t * 0.32 + i) * 0.35;
              const y = (t < 37 ? 0.35 : 3.4) + ((K.hash(i, 2) * 2.8 + t * 0.11) % 2.9);
              const z = (t < 37 ? LAMP[2] + 1.6 : -4.4) + (K.hash(i, 3) - 0.5) * 3.8;
              _p.set(x, y, z); _q.identity(); _s.setScalar(t > T.lamp ? 1.0 : 0.001);
              M4.compose(_p, _q, _s); motes.setMatrixAt(i, M4);
            }
            motes.instanceMatrix.needsUpdate = true;
          }

          // 3) C17: Caneta risca círculo amplo no mapa moderno (4.73–7.55 s) + pulso de dúvida (12.4–16.6 s & 29–35.4 s)
          {
            const cp = K.seg(t, T.circle0, T.circle1, K.ease.inOut);
            const q1 = K.smooth(12.4, 13.4, t) * (1 - K.smooth(16.6, 17.5, t));
            const q2 = K.smooth(29.2, 30.2, t) * (1 - K.smooth(35.3, 36.2, t));
            const pulseQ = Math.max(q1, q2) * (0.65 + 0.35 * Math.sin(t * 5.2));
            const key = Math.round(cp * 120) * 100 + Math.round(pulseQ * 40);
            if (key !== lastCircleKey && t < 37.5) {
              lastCircleKey = key;
              deskMapTex.redraw((c, w, h) => drawDeskMap(c, w, h, cp, pulseQ));
            }
            const [u, v] = circlePenUV(cp);
            const wx = DM[0] + (u - 0.5) * DMW, wz = DM[2] + (v - 0.5) * DMH;
            const penIn = K.ease.out(K.seg(t, T.circle0 - 0.9, T.circle0));
            const penOut = K.ease.inOut(K.seg(t, T.circle1 + 0.1, T.circle1 + 1.1));
            pen.position.set(K.lerp(DM[0] + 2.8, wx, penIn) + 2.4 * penOut, 0.05 + (1 - penIn) * 0.9 + 1.1 * penOut, K.lerp(DM[2] + 1.4, wz, penIn) - 0.8 * penOut);
            pen.visible = t > T.circle0 - 1.0 && t < T.circle1 + 1.2;
          }

          // 4) C18: Página do livro do séc. XIX vira em T.bookOpen0 + brilho suave no brasão da Santa Casa
          {
            const k = K.ease.inOut(K.seg(t, T.bookOpen0, T.bookOpen1));
            flip.rotation.z = -Math.PI * k;
            flip.position.y = 0.355 + Math.sin(Math.PI * k) * 0.52;
            flip.position.x = BK[0] - 0.02 * Math.sin(Math.PI * k);
            const sg = K.smooth(T.sealHi - 0.3, T.sealHi + 0.6, t) * (1 - K.smooth(26.6, 27.6, t));
            sealGlow.material.opacity = 0.65 * sg * (0.75 + 0.25 * Math.sin(t * 4.5));
            sealGlow.scale.setScalar(1.0 + 0.06 * Math.sin(t * 4.5));
          }

          // 5) Lupa metálica 3D contínua: mesa (C17–C18) -> parede sobre Bellin 1764 (C19–C20)
          {
            if (t < 37.0) {
              // Na mesa: varre mapa moderno (C17), sobe para o livro (27.9 s), volta ao mapa vazio para [respiro 2] (33.43–35.43 s)
              const scan = K.seg(t, T.scan0, 16.2, K.ease.inOut);
              const lBook = K.seg(t, T.lupaBook0, 30.2, K.ease.inOut);
              const lBack = K.seg(t, 30.3, 32.8, K.ease.inOut);
              let lx = DM[0] - 1.35 + Math.sin(scan * Math.PI * 2.2) * 0.72 + scan * 0.95;
              let lz = DM[2] + 0.55 + Math.cos(scan * Math.PI * 1.8) * 0.52;
              let ly = 0.32 + 0.14 * Math.sin(scan * Math.PI);
              if (t >= T.lupaBook0 - 0.2) {
                const bx = K.lerp(lx, BK[0] + 1.05, lBook), bz = K.lerp(lz, BK[2] + 0.45, lBook);
                lx = K.lerp(bx, DM[0] + 0.15, lBack);
                lz = K.lerp(bz, DM[2] + 0.05, lBack);
                ly = 0.42 + 0.28 * Math.sin(lBook * Math.PI) + 0.24 * Math.sin(lBack * Math.PI);
              }
              lupa.position.set(lx, ly, lz);
              lupa.rotation.set(-Math.PI / 2 + 0.18, 0, -0.52 + 0.12 * Math.sin(t * 0.9));
              lupa.scale.setScalar(0.95);
              lupa.visible = true;
            } else {
              // Na parede de arquivo: entra em 45.6 s varrendo Bellin 1764 e trava enquadrando Cruz + Y (54.8–64.56 s)
              const win = K.seg(t, T.lupaWall0, 47.4, K.ease.out);
              const sweep = K.seg(t, 47.4, 54.6, K.ease.inOut);
              const tx = FR.x[1] + MARK.x + 0.075, ty = FR.y + MARK.y - 0.005;
              const wx = K.lerp(FR.x[1] - 1.45, tx, sweep) + Math.sin(sweep * Math.PI * 2) * 0.25 * (1 - sweep);
              const wy = K.lerp(FR.y - 0.42, ty, sweep) + Math.sin(sweep * Math.PI) * 0.22 * (1 - sweep);
              const wz = FR.z + 0.13 + (1 - win) * 1.45;
              const micro = t > 55.0 ? Math.sin((t - 55.0) * 1.4) * 0.006 : 0;
              lupa.position.set(wx + micro, wy + micro * 0.6, wz);
              lupa.rotation.set(0, 0, K.lerp(-0.65, -0.58, sweep));
              lupa.scale.setScalar(K.lerp(0.85, 0.56, K.smooth(51.0, 55.0, t)));
              lupa.visible = t >= T.lupaWall0 - 0.1;
            }
          }

          // 6) C19: 3 molduras acendem em sequência (Frézier 1716, Bellin 1764, 3ª planta) com contraste nítido
          const fStarts = [T.frameL, T.frameC, T.frameR];
          const focusDim = 1 - 0.45 * K.smooth(53.0, 56.8, t);
          fStarts.forEach((ft, i) => {
            const on = K.smooth(ft, ft + 0.65, t);
            const dim = i === 1 ? (0.58 + 0.42 * focusDim) : focusDim;
            barMats[i].emissiveIntensity = 1.65 * on;
            frameLights[i].intensity = (i === 1 ? 46 : 38) * on * dim;
            framePaperMats[i].emissiveIntensity = (i === 1 ? 0.04 : 0.03) * on * dim;
          });

          // 7) C20: Marca da Cruz (55.11 s) e Letra Y (56.87 s) em alto contraste + brilho âmbar sob a lupa
          {
            const kc = K.smooth(T.cross - 0.03, T.cross + 0.18, t);   // Short SH1: acende rápido, na palavra
            const ky = K.smooth(T.letterY - 0.03, T.letterY + 0.18, t);
            const breathe = 0.86 + 0.14 * Math.sin(t * 3.6);
            const preVis = K.smooth(50.5, 53.0, t);
            crossSegs.forEach((m) => { m.scale.setScalar(0.82 + 0.18 * kc); m.visible = preVis > 0.01; });
            // Short SH1: antes da palavra cada marca fica a ~30% (tinta apagada no papel); acende inteira na palavra
            const oc = preVis * (0.3 + 0.7 * kc), oy = preVis * (0.3 + 0.7 * ky);
            for (const [mt, o] of [[crossInkMat, oc], [crossGlowMat, oc], [yInkMat, oy], [yGlowMat, oy]]) { mt.transparent = o < 0.995; mt.opacity = Math.min(1, o); }
            ySegs.forEach((m) => { m.scale.setScalar(0.82 + 0.18 * ky); m.visible = preVis > 0.01; });
            crossInkMat.color.lerpColors(C_INK, C_AMB, kc * (0.9 + 0.1 * breathe));
            yInkMat.color.lerpColors(C_INK, C_AMB, ky * (0.9 + 0.1 * breathe));
            crossGlowMat.color.lerpColors(C_INK, C_RIM, kc * breathe);
            yGlowMat.color.lerpColors(C_INK, C_RIM, ky * breathe);
            markHalo.material.opacity = (0.36 * kc + 0.30 * ky) * breathe;
            markHalo.scale.setScalar(0.95 + 0.08 * breathe);
            markLight.intensity = (0.28 * kc + 0.24 * ky) * breathe;
          }
        },

        overlay(ctx, t, W, H) {
          // Legendas discretas e factuais (mesmo padrão elegante do B04)
          const CAPS = [
            [3.05, 6.85,  'SILVANA OLIVIERI · PESQUISADORA DA UFBA'],
            [22.1, 26.8,  'ANTÔNIO JOAQUIM DAMÁZIO · CONTADOR DA SANTA CASA'],
            [37.6, 43.8,  'PLANTAS DO SÉC. XVIII · FRÉZIER (1716) E BELLIN (1764)'],
            [57.2, 64.2,  'CÓDIGO DO DESENHISTA · CRUZ E LETRA Y'],
          ];
          for (const [t0, t1, txt] of CAPS) {
            if (t < t0 || t > t1) continue;
            const a = K.smooth(t0, t0 + 0.35, t) * (1 - K.smooth(t1 - 0.35, t1, t));
            const fs = Math.round(H * 0.025);
            ctx.save(); ctx.globalAlpha = a; ctx.font = `600 ${fs}px "Inter"`;
            ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
            ctx.shadowColor = 'rgba(0,0,0,0.88)'; ctx.shadowBlur = 12;
            ctx.fillStyle = '#ebb366'; ctx.fillRect(W * 0.055, H * 0.905 - fs * 0.88, 6, fs * 1.05);
            ctx.fillStyle = '#fff3d8'; ctx.fillText(txt, W * 0.055 + 18, H * 0.905);
            ctx.restore();
          }
        },
      };
    },

    sound(k) {
      const EV = []; window.__events = EV;
      const ev = (t, kind, note, o = {}) => EV.push(Object.assign({ t: +t.toFixed(2), kind, reason: `scene:B05@${t.toFixed(2)}`, note }, o));
      window.__leito = 'quiet research office at night with soft room tone and faint distant clock';
      window.__leitoEnv = [
        [0, 0.34, 1], [16.8, 0.34, 1], [33.2, 0.34, 1], [33.5, 0.62, 1], [35.5, 0.36, 1],
        [51.0, 0.34, 1], [55.0, 0.30, 1], [62.4, 0.62, 1], [DUR, 0.58, 1],
      ];
      // Leito contínuo grave-suave de escritório à noite (abaixo da faixa principal da fala -> F7 limpo)
      k.noise(0, { dur: DUR, color: 'brown', filter: 'lowpass', f: 180, a: 0.8, hold: DUR - 1.6, gain: 0.11, bus: 'amb' });

      // C17: luminária acendendo -> caneta riscando círculo no mapa moderno -> lupa varrendo papel
      k.play('click', T.lamp, { gain: 1.05 }); k.play('thud', T.lamp, { gain: 0.92, f: 118 });
      ev(T.lamp, 'click', 'luminária de mesa acende sobre o mapa de Salvador', { som: 'sint' });

      k.play('stroke', T.circle0, { dur: 0.52, material: 'marker', gain: 1.15 }); k.play('thud', T.circle0, { gain: 0.72, f: 115 });
      ev(T.circle0, 'stroke', 'caneta risca círculo amplo ao redor do Campo da Pólvora', { som: 'sint' });
      k.play('stroke', T.circle0 + 1.45, { dur: 0.45, material: 'marker', gain: 0.95 }); k.play('thud', T.circle0 + 1.45, { gain: 0.62, f: 120 });
      ev(T.circle0 + 1.45, 'stroke', 'caneta fecha círculo amplo no mapa moderno', { som: 'sint' });

      k.play('paper', T.scan0, { dur: 0.52, gain: 0.98 }); k.play('thud', T.scan0 + 0.04, { gain: 0.72, f: 108 });
      ev(T.scan0, 'paper', 'lupa desliza sobre o mapa moderno em busca do ponto exato', { som: 'sint' });

      // C18: livro do século XIX abrindo -> brasão da Santa Casa -> lupa sobre livro e mapa vazio -> [respiro 2]
      k.play('paper', T.bookOpen0, { dur: 0.55, gain: 1.08 }); k.play('thud', T.bookOpen0, { gain: 0.92, f: 96 });
      ev(T.bookOpen0, 'paper', 'livro antigo do século XIX abre com lombada e página grossa', { som: 'sint' });

      k.play('paper', 22.8, { dur: 0.48, gain: 0.95 }); k.play('thud', 22.8, { gain: 0.68, f: 110 });
      ev(22.8, 'paper', 'close na página antiga com brasão da Santa Casa', { som: 'sint' });

      k.play('whoosh', T.lupaBook0, { dur: 0.48, gain: 0.78 }); k.play('thud', T.lupaBook0 + 0.12, { gain: 0.72, f: 104 });
      ev(T.lupaBook0, 'whoosh', 'lupa percorre o livro e pousa sobre o mapa moderno vazio', { som: 'sint' });

      k.noise(T.resp1a, { dur: 2.0, color: 'brown', filter: 'lowpass', f: 420, a: 0.25, hold: 1.3, gain: 0.20, bus: 'amb' });
      k.play('paper', T.resp1a + 0.15, { dur: 0.65, gain: 0.82 }); k.play('thud', T.resp1a + 0.15, { gain: 0.64, f: 84 });
      ev(T.resp1a + 0.15, 'paper', 'respiro 2 livro aberto ao lado do mapa moderno vazio', { som: 'sint' });

      // C19: 3 molduras de arquivo acendendo em sequência -> papel grosso das plantas -> lupa percorrendo Bellin
      [0, 0.22, 0.44].forEach((dt, i) => {
        k.play('click', T.frameL + dt, { gain: 0.92, pan: (i - 1) * 0.35 });
        k.play('tock', T.frameL + dt, { gain: 0.62, f: 340 + i * 50, pan: (i - 1) * 0.35 });
      });
      k.play('thud', T.frameL, { gain: 0.92, f: 92 });
      ev(T.frameL, 'click', 'três molduras de mapas do século XVIII acendem na parede', { som: 'sint' });

      k.play('paper', 41.3, { dur: 0.55, gain: 1.02 }); k.play('thud', 41.3, { gain: 0.80, f: 98 });
      ev(41.3, 'paper', 'papel grosso da planta antiga de 1764', { som: 'sint' });

      k.play('whoosh', T.lupaWall0, { dur: 0.48, gain: 0.80 }); k.play('thud', T.lupaWall0 + 0.08, { gain: 0.74, f: 102 });
      ev(T.lupaWall0, 'whoosh', 'lupa metálica percorre as ruas coloniais da planta', { som: 'sint' });

      // C20: zoom hipnótico -> "Uma cruz." (55.11) -> "a letra Y." (56.87) -> [respiro 2] (62.56–64.56)
      k.play('whoosh', T.zoom0, { dur: 0.52, gain: 0.72 }); k.play('thud', T.zoom0 + 0.05, { gain: 0.82, f: 74 });
      ev(T.zoom0, 'whoosh', 'zoom lento e firme até o canto do papel', { som: 'sint' });

      k.play('thud', T.cross, { gain: 1.25, f: 68 }); k.play('stamp', T.cross, { gain: 0.68 }); k.play('ding', T.cross + 0.04, { gain: 0.42, f: 'D5' });
      ev(T.cross, 'thud', 'toque grave limpo revelando a pequena cruz no canto do mapa', { som: 'sint' });

      k.play('thud', T.letterY, { gain: 1.15, f: 78 }); k.play('ding', T.letterY + 0.04, { gain: 0.48, f: 'A5' });
      ev(T.letterY, 'thud', 'letra Y iluminando ao lado da cruz', { som: 'sint' });

      k.noise(T.resp2a, { dur: 2.0, color: 'brown', filter: 'lowpass', f: 380, a: 0.25, hold: 1.3, gain: 0.18, bus: 'amb' });
      k.play('thud', T.resp2a + 0.12, { gain: 0.82, f: 58 }); k.play('ding', T.resp2a + 0.18, { gain: 0.36, f: 'D5' });
      ev(T.resp2a + 0.12, 'thud', 'respiro 2 a cruz e a letra Y imóveis sob a lente da lupa', { som: 'sint' });
    },
  };
})());
