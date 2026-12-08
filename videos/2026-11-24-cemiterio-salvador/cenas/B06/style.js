// B06 v7 — Ato 2b (325,486–383,611 s -> 58,125 s local, C21–C24).
// 4 zonas ligadas por transições suaves de névoa (J = [17.35, 33.68, 54.10]):
//   O (x = 0,    0.00–17.35 s, C21): planta central Bellin 1764 com oscilação/grade de distorção ("mudam de escala" 3.69, "distorcer" 5.14) -> 3 mapas históricos (Bellin 1764, Frézier 1716, 3º traçado antigo) deslizam e se alinham em transparência ("Cruzou três mapas" 8.84) -> ponto convergente brilha ("mesmo ponto" 13.37) -> [respiro 2] 15.30–17.30 s.
//   A (x = 500,  17.35–33.68 s, C22): sobreposição dos mapas antigos fundindo na vista aérea/satélite estilizada Low-Poly de Salvador ("imagem de satélite" 22.91) -> marcador passa por igreja (26.85) e praça (27.87) e CRAVA no retângulo cinza do estacionamento da Pupileira ("Caiu exatamente" 28.49) -> [respiro 2] cruz piscando no asfalto 31.63–33.63 s.
//   D (x = 1000, 33.68–54.10 s, C23 + C24a): mesa de autorizações ao lado da planta antiga -> brasão da Santa Casa acende ("Santa Casa" 35.07) -> caneta assina autorização ("autorizou" 41.19) -> documento do Iphan desliza (43.81) e recebe carimbo oficial ("liberou" 46.27) -> [respiro 2] 47.31–49.31 s -> Rehook pt1 ("Ter a autorização..." 49.31 -> cruz atravessa o papel em "cruz estava certa" 52.21 e primeiras gotas).
//   R (x = 1500, 54.10–58.125 s, C24b Rehook): dissolve para a noite chuvosa sobre o asfalto encharcado do estacionamento da Pupileira com faixas brilhando na água, chuva pesada e cruz âmbar no piso -> prepara corte seco para CP3 ("Quinto dia").
window.PRELOAD = [
  new Promise((res) => { const s = document.createElement('script'); s.src = './qkit.js'; s.onload = res; s.onerror = res; document.head.appendChild(s); }),
  new Promise((res) => { const im = new Image(); im.onload = () => { window.__bellin = im; res(); }; im.onerror = () => res(); im.src = './mapa-salvador-1764-bellin.jpg'; }),
  new Promise((res) => { const im = new Image(); im.onload = () => { window.__frezier = im; res(); }; im.onerror = () => res(); im.src = './mapa-salvador-1716-frezier.jpg'; }),
];

window.STYLE = window.registerStyle((() => {
  const DUR = 58.125;
  const AX = 500, DX = 1000, RX = 1500;
  const J = [17.35, 33.68, 54.10];
  const zoneOf = (t) => (t < J[0] ? 'O' : t < J[1] ? 'A' : t < J[2] ? 'D' : 'R');

  // Gatilhos exatos de media/pt-br-historia/cemiterio/blocos/B06/words.json e respiros.json
  const T = {
    distort0: 3.60,   // "mudam de escala. Podem distorcer quarteirões inteiros."
    distort1: 7.35,
    slide0: 8.85,     // "Cruzou três mapas históricos"
    converge: 13.35,  // "apontavam para o mesmo ponto"
    resp1a: 15.299,   // [respiro 2] 3 plantas alinhadas com o ponto aceso no centro
    resp1b: 17.299,
    satScan: 22.85,   // "imagem de satélite atual de Salvador"
    church: 26.85,    // "numa igreja"
    plaza: 27.87,     // "nem numa praça"
    caiu: 28.49,      // "Caiu exatamente no estacionamento da Pupileira"
    resp2a: 31.633,   // [respiro 2] vista de satélite do estacionamento com cruz piscando
    resp2b: 33.633,
    scCrest: 35.07,   // "Santa Casa"
    sign0: 41.15,     // "autorizou a pesquisa arqueológica"
    sign1: 43.05,
    doc2: 43.80,      // "Iphan, o órgão federal do patrimônio"
    stamp: 46.27,     // "liberou a escavação"
    resp3a: 47.309,   // [respiro 2] carimbo do Iphan sobre autorização ao lado da planta
    resp3b: 49.309,
    rehook0: 49.31,   // "Ter a autorização no papel era uma coisa"
    crossProj: 52.21, // "Provar que a cruz estava certa"
    rainCut: 54.10,   // "abrindo o asfalto debaixo de chuva forte, era outra"
  };

  // Molduras na Zona O (mesma proporção do B05 para continuidade exata!)
  const FR = { x: [-4.95, 0.0, 4.95], y: 4.65, z: -5.72, w: [4.54, 4.54, 4.54], h: 2.60 };
  const MARK = { x: 0.46, y: 0.34 };

  const CAM = {
    O: [
      [0.0,  [0.52, 4.98, -3.55]],
      [3.5,  [0.15, 4.72, -0.35]],
      [7.2,  [0.0,  4.70, 1.45]],
      [9.4,  [0.0,  4.75, 5.20]],
      [12.6, [0.22, 4.82, 1.95]],
      [14.2, [0.42, 4.94, -1.05]],
      [15.3, [0.46, 4.96, -1.55]],
      [J[0], [0.50, 4.99, -2.65]],
    ],
    OA: [
      [0.0,  [0.46, 4.98, -5.70]],
      [3.5,  [0.10, 4.68, -5.70]],
      [7.2,  [0.0,  4.65, -5.70]],
      [9.4,  [0.0,  4.65, -5.70]],
      [12.6, [0.30, 4.82, -5.70]],
      [14.2, [0.46, 4.96, -5.70]],
      [15.3, [0.46, 4.96, -5.70]],
      [J[0], [0.46, 4.96, -5.70]],
    ],
    A: [
      [J[0], [AX + 0, 102, 26]],
      [21.5, [AX + 6, 88, 30]],
      [24.5, [AX + 4, 72, 28]],
      [26.8, [AX - 18, 60, 16]],
      [27.9, [AX + 18, 60, 16]],
      [28.9, [AX + 0, 52, 22]],
      [31.6, [AX - 10, 44, 18]],
      [J[1], [AX - 22, 36, 6]],
    ],
    AA: [
      [J[0], [AX, 0, -4]],
      [21.5, [AX, 0, -6]],
      [24.5, [AX, 0, -4]],
      [26.8, [AX - 32, 0, -22]],
      [27.9, [AX + 30, 0, -22]],
      [28.9, [AX, 0, 0]],
      [31.6, [AX, 0, 0]],
      [J[1], [AX + 2, 0, 0]],
    ],
    D: [
      [J[1], [DX - 1.0, 5.2, 5.2]],
      [36.5, [DX - 0.8, 3.9, 3.8]],
      [40.6, [DX - 0.6, 3.8, 4.0]],
      [43.2, [DX + 0.9, 4.4, 4.6]],
      [46.3, [DX + 2.3, 4.0, 3.6]],
      [47.5, [DX + 0.5, 5.6, 5.9]],
      [49.3, [DX + 0.9, 5.3, 5.5]],
      [51.8, [DX + 2.1, 4.0, 3.7]],
      [J[2], [DX + 2.3, 2.8, 2.5]],
    ],
    DA: [
      [J[1], [DX - 0.6, 0.1, 0.3]],
      [36.5, [DX - 0.8, 0.1, -0.5]],
      [40.6, [DX - 0.6, 0.1, 1.3]],
      [43.2, [DX + 1.2, 0.1, 0.3]],
      [46.3, [DX + 2.5, 0.1, 1.0]],
      [47.5, [DX + 0.1, 0.1, 0.25]],
      [49.3, [DX + 0.6, 0.1, 0.35]],
      [51.8, [DX + 2.3, 0.1, 0.5]],
      [J[2], [DX + 2.4, 0.1, 0.6]],
    ],
    R: [
      [J[2], [RX - 6.8, 2.45, 13.8]],
      [56.2, [RX - 2.6, 1.75, 8.2]],
      [DUR,  [RX - 0.6, 1.35, 4.4]],
    ],
    RA: [
      [J[2], [RX + 0.5, 0.35, 0.0]],
      [56.2, [RX + 0.2, 0.22, -0.8]],
      [DUR,  [RX + 0.0, 0.18, -1.6]],
    ],
  };

  const FOV = { O: 35, A: 36, D: 36, R: 40 };
  const APER = { O: 0.005, A: 0.010, D: 0.006, R: 0.012 };
  const CENTER = { O: [0, 4.6, -5.7], A: [AX, 0, 0], D: [DX, 0, 0], R: [RX, 0, 0] };
  const FOGR = { O: [24, 90], A: [85, 380], D: [22, 85], R: [14, 72] };
  const LT = {
    O: { top: '#0e1320', mid: '#151b2c', low: '#1b2134', fog: '#141928', sun: '#000000', pow: 0, dir: [0.3, 0.8, 0.5], env: 0.34, sky: 0, glow: 0 },
    A: { top: '#6aa0d4', mid: '#bdd8ef', low: '#eedcc4', fog: '#e8d9c4', sun: '#fff2dc', pow: 3.8, dir: [0.45, 0.8, 0.5], env: 0.78, sky: 0.9, glow: 0.22 },
    D: { top: '#140f0b', mid: '#1c140e', low: '#241a12', fog: '#1b130d', sun: '#000000', pow: 0, dir: [0.3, 0.8, 0.5], env: 0.30, sky: 0, glow: 0 },
    R: { top: '#090d1a', mid: '#131b30', low: '#1d2740', fog: '#141c30', sun: '#8eb4ff', pow: 0.55, dir: [-0.3, 0.8, -0.5], env: 0.28, sky: 0.22, glow: 0.06 },
  };

  // ---- Texturas de plantas históricas + documentos + selos
  const makeArchiveTex = (imgGetter, crop, opts = {}) => K.canvasTex(1600, 1000, (c, w, h) => {
    const g = c.createRadialGradient(w / 2, h / 2, h * 0.2, w / 2, h / 2, w * 0.65);
    g.addColorStop(0, opts.tint || '#ead8b2'); g.addColorStop(1, '#c8ad7c');
    c.fillStyle = g; c.fillRect(0, 0, w, h);
    const im = imgGetter ? imgGetter() : null;
    if (im && im.width) {
      c.save();
      c.filter = 'contrast(1.24) sepia(0.16) brightness(0.87)';
      c.drawImage(im, im.width * crop[0], im.height * crop[1], im.width * crop[2], im.height * crop[3], 0, 0, w, h);
      c.filter = 'none';
      c.restore();
    } else {
      // 3º traçado histórico colonial desenhado a bico de pena
      const R = K.rng(1788);
      const ink = 'rgba(58,34,16,0.84)'; c.strokeStyle = ink;
      c.lineWidth = 6; c.strokeRect(28, 28, w - 56, h - 56); c.lineWidth = 2; c.strokeRect(44, 44, w - 88, h - 88);
      c.fillStyle = 'rgba(104,132,130,0.24)';
      c.beginPath(); c.moveTo(44, h - 44);
      for (let x = 44; x <= w - 44; x += 30) c.lineTo(x, h - 210 - Math.sin(x * 0.0065) * 68 + K.hash(x, 5) * 18);
      c.lineTo(w - 44, h - 44); c.closePath(); c.fill();
      c.lineWidth = 2.5; c.beginPath();
      for (let x = 44; x <= w - 44; x += 30) { const y = h - 210 - Math.sin(x * 0.0065) * 68 + K.hash(x, 5) * 18; x === 44 ? c.moveTo(x, y) : c.lineTo(x, y); }
      c.stroke();
      c.save(); c.translate(w * 0.48, h * 0.46); c.rotate(-0.11);
      for (let gx = -6; gx <= 5; gx++) for (let gy = -3; gy <= 2; gy++) {
        const x = gx * 86 + R() * 10, y = gy * 74 + R() * 10, ww = 60 + R() * 16, hh = 50 + R() * 14;
        c.lineWidth = 2.2; c.strokeRect(x, y, ww, hh);
        c.lineWidth = 0.8; c.globalAlpha = 0.4;
        for (let k = 8; k < ww + hh; k += 9) { c.beginPath(); c.moveTo(x + Math.min(k, ww), y + Math.max(0, k - ww)); c.lineTo(x + Math.max(0, k - hh), y + Math.min(k, hh)); c.stroke(); }
        c.globalAlpha = 1;
      }
      c.restore();
      const rx = w - 180, ry = 180; c.lineWidth = 2.2; c.beginPath(); c.arc(rx, ry, 52, 0, 7); c.stroke();
      c.beginPath(); c.moveTo(rx, ry - 78); c.lineTo(rx + 12, ry); c.lineTo(rx, ry + 78); c.lineTo(rx - 12, ry); c.closePath(); c.stroke();
      c.beginPath(); c.moveTo(rx - 78, ry); c.lineTo(rx, ry - 12); c.lineTo(rx + 78, ry); c.lineTo(rx, ry + 12); c.closePath(); c.stroke();
    }
    // Marca da cruz no ponto comum (MARK.x = 0.46 / 4.54 = +0.1013 -> u = 0.6013; MARK.y = 0.34 / 2.60 = +0.1308 -> v = 0.3692)
    if (opts.drawCross) {
      const cx = (0.5 + MARK.x / FR.w[1]) * w, cy = (0.5 - MARK.y / FR.h) * h;
      c.save();
      c.fillStyle = 'rgba(246, 226, 184, 0.72)'; c.beginPath(); c.arc(cx + 18, cy, 46, 0, 7); c.fill();
      c.strokeStyle = opts.crossCol || '#b83c18'; c.lineWidth = 10; c.lineCap = 'round';
      c.beginPath(); c.moveTo(cx, cy - 30); c.lineTo(cx, cy + 30); c.moveTo(cx - 20, cy - 8); c.lineTo(cx + 20, cy - 8); c.stroke();
      if (opts.drawY) {
        c.beginPath(); c.moveTo(cx + 34, cy - 22); c.lineTo(cx + 48, cy + 2); c.lineTo(cx + 62, cy - 22); c.moveTo(cx + 48, cy + 2); c.lineTo(cx + 48, cy + 28); c.stroke();
      }
      c.restore();
    }
    const vg = c.createRadialGradient(w / 2, h / 2, h * 0.38, w / 2, h / 2, w * 0.68);
    vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(55,34,14,0.26)');
    c.fillStyle = vg; c.fillRect(0, 0, w, h);
  });

  // Grade de distorção luminosa ("mudam de escala / distorcer quarteirões inteiros")
  const distortGridTex = () => K.canvasTex(1024, 640, (c, w, h) => {
    c.strokeStyle = 'rgba(255, 138, 72, 0.85)'; c.lineWidth = 3;
    for (let x = 64; x < w; x += 96) { c.beginPath(); c.moveTo(x, 24); c.lineTo(x, h - 24); c.stroke(); }
    for (let y = 64; y < h; y += 96) { c.beginPath(); c.moveTo(24, y); c.lineTo(w - 24, y); c.stroke(); }
    c.strokeStyle = 'rgba(255, 198, 102, 0.95)'; c.lineWidth = 5;
    c.strokeRect(24, 24, w - 48, h - 48);
  });

  // Assinatura da Santa Casa (curva suave)
  const sigPt = (s) => [0.14 + 0.56 * s + 0.03 * Math.sin(s * 29) * (1 - s * 0.4), 0.818 + 0.028 * Math.sin(s * 20) * (1 - s) - 0.02 * Math.sin(s * 8 + 1) + (s > 0.86 ? (s - 0.86) * 0.12 : 0)];

  // Documentos da Zona D (1: Autorização da Santa Casa com brasão; 2: Liberação do Iphan)
  const docTex = (kind, sigP) => {
    const tex = K.canvasTex(840, 1160, null);
    tex.draw = (p) => tex.redraw((c, w, h) => {
      c.fillStyle = '#f2e9d4'; c.fillRect(0, 0, w, h);
      const R = K.rng(kind === 1 ? 5 : 8);
      for (let i = 0; i < 90; i++) { c.fillStyle = `rgba(120,90,50,${R() * 0.045})`; c.beginPath(); c.arc(R() * w, R() * h, 4 + R() * 24, 0, 7); c.fill(); }
      c.strokeStyle = 'rgba(42,32,22,0.72)'; c.lineWidth = 5; c.strokeRect(34, 34, w - 68, h - 68);
      c.lineWidth = 1.6; c.strokeRect(48, 48, w - 96, h - 96);

      if (kind === 1) {
        // Brasão da Santa Casa no topo da autorização
        const cx = w / 2, cy = 148;
        c.fillStyle = '#7e2f24'; c.strokeStyle = '#3a2212'; c.lineWidth = 5;
        c.beginPath(); c.moveTo(cx - 52, cy - 54); c.lineTo(cx + 52, cy - 54); c.lineTo(cx + 52, cy + 8);
        c.quadraticCurveTo(cx + 48, cy + 56, cx, cy + 78); c.quadraticCurveTo(cx - 48, cy + 56, cx - 52, cy + 8); c.closePath(); c.fill(); c.stroke();
        c.fillStyle = '#d8b058'; c.fillRect(cx - 49, cy - 51, 48, 54); c.fillRect(cx + 1, cy + 3, 48, 48);
        c.fillStyle = '#f6e7c4'; c.fillRect(cx - 8, cy - 30, 16, 60); c.fillRect(cx - 26, cy - 9, 52, 16);
        c.fillStyle = '#24201c'; c.textAlign = 'center'; c.textBaseline = 'middle';
        c.font = '600 32px "Playfair"'; c.fillText('SANTA CASA DA BAHIA', w / 2, 266);
        c.font = '600 54px "Playfair"'; c.fillText('AUTORIZAÇÃO', w / 2, 330);
        c.fillRect(w / 2 - 200, 372, 400, 4);
        c.fillStyle = 'rgba(42,40,38,0.62)';
        for (let y = 424; y < 780; y += 38) c.fillRect(98, y, (w - 196) * (0.68 + 0.30 * K.hash(y, 1)) * (K.hash(y, 6) < 0.14 ? 0.55 : 1), 12);
        // Linha de assinatura + assinatura azul animada
        c.strokeStyle = 'rgba(40,30,22,0.75)'; c.lineWidth = 3; c.beginPath(); c.moveTo(110, 960); c.lineTo(560, 960); c.stroke();
        c.fillStyle = 'rgba(40,42,48,0.55)'; c.font = '600 22px "Inter"'; c.textAlign = 'left'; c.fillText('PESQUISA ARQUEOLÓGICA · PUPILEIRA', 110, 996);
        c.strokeStyle = '#182b6e'; c.lineWidth = 7; c.lineCap = 'round'; c.lineJoin = 'round';
        if (p > 0.005) {
          c.beginPath(); const n = Math.max(2, Math.floor(p * 140));
          for (let i = 0; i <= n; i++) { const [u, v] = sigPt(i / 140); i ? c.lineTo(u * w, v * h) : c.moveTo(u * w, v * h); }
          c.stroke();
        }
      } else {
        // Documento oficial de liberação do IPHAN
        c.fillStyle = '#22262c'; c.textAlign = 'center'; c.textBaseline = 'middle';
        c.font = '600 34px "Inter"'; c.fillText('IPHAN · PATRIMÔNIO HISTÓRICO', w / 2, 130);
        c.font = '600 56px "Playfair"'; c.fillText('LIBERAÇÃO', w / 2, 206);
        c.font = '600 26px "Inter"'; c.fillStyle = '#4a3d30'; c.fillText('ESCAVAÇÃO ARQUEOLÓGICA', w / 2, 258);
        c.fillStyle = '#22262c'; c.fillRect(w / 2 - 210, 294, 420, 4);
        c.fillStyle = 'rgba(40,42,48,0.60)';
        for (let y = 348; y < 740; y += 38) c.fillRect(98, y, (w - 196) * (0.66 + 0.32 * K.hash(y, 2)) * (K.hash(y, 7) < 0.14 ? 0.55 : 1), 12);
        c.setLineDash([10, 9]); c.strokeStyle = 'rgba(40,30,22,0.42)'; c.lineWidth = 3;
        c.beginPath(); c.arc(w * 0.66, h * 0.78, 128, 0, 7); c.stroke(); c.setLineDash([]);
        c.fillStyle = 'rgba(40,42,48,0.52)'; c.fillRect(102, 916, 250, 11); c.fillRect(102, 952, 180, 11);
      }
    });
    tex.draw(sigP || 0); return tex;
  };

  // Selo oficial carimbado do IPHAN (vermelho-bordô com textura desgastada de carimbo)
  const iphanSealTex = () => K.canvasTex(512, 512, (c, w, h) => {
    const R = K.rng(41), col = '#9c1f2c'; c.translate(w / 2, h / 2);
    c.strokeStyle = col; c.fillStyle = col;
    c.lineWidth = 16; c.beginPath(); c.arc(0, 0, 232, 0, 7); c.stroke();
    c.lineWidth = 5; c.beginPath(); c.arc(0, 0, 198, 0, 7); c.stroke();
    for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2; c.beginPath(); c.arc(Math.cos(a) * 172, Math.sin(a) * 172, 5.5, 0, 7); c.fill(); }
    c.textAlign = 'center'; c.textBaseline = 'middle';
    c.font = '400 92px "Anton"'; c.fillText('IPHAN', 0, -24);
    c.fillRect(-130, 32, 260, 7);
    c.font = '600 32px "Inter"'; c.fillText('AUTORIZADO', 0, 74);
    // Desgaste sutil de tinta de carimbo
    c.globalCompositeOperation = 'destination-out';
    for (let i = 0; i < 260; i++) { c.globalAlpha = 0.4 + R() * 0.45; c.beginPath(); c.arc((R() - 0.5) * 460, (R() - 0.5) * 460, 1 + R() * 3.5, 0, 7); c.fill(); }
  });

  return {
    id: 'cemiterio-B06', name: 'B06 Ato 2b v7', duration: DUR,
    fonts: ['400 150px "Anton"', '600 150px "Inter"', '600 150px "Playfair"'],
    render: { samples: 32, shutter: 0.30, tone: 'neutral', exposure: 1.02, bloom: 0.26, bloomThreshold: 1.38, vignette: 0.15, grain: 0.012, fov: 36, near: 0.05, far: 900, background: '#0e1320', shadows: true },

    build(S) {
      const { THREE, scene, camera } = S;
      const LP = window.QK, { PAL, B } = LP, MAT = LP.MAT;
      const C = (h) => new THREE.Color(h);
      const castAll = (o) => o.traverse((m) => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });
      const M4 = new THREE.Matrix4(), _p = new THREE.Vector3(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _s = new THREE.Vector3(), _fog = new THREE.Color();
      const inst = (geo, n, mat) => { const m = new THREE.InstancedMesh(geo, mat || MAT, n); m.castShadow = true; m.receiveShadow = true; m.frustumCulled = false; scene.add(m); return m; };

      K.env(S, { top: '#8ab4df', horizon: '#e6eef4', bottom: '#8c8070', intensity: 0.42, panels: [{ pos: [0, 8, 30], size: [30, 10], color: '#ffffff', power: 1.6 }] });
      const sun = K.sun(S, { pos: [30, 50, 30], target: [AX, 0, 0], color: '#fff2dc', power: 3.8, size: 80, soft: 1.2, mapSize: 4096, far: 260, normalBias: 0.03 });
      const skyL = K.skyLight(S, { color: '#b8d0ee', power: 0.9, size: 80, center: [AX, 0, 0], mapSize: 2048, spread: 0.9 });
      scene.fog = new THREE.Fog('#141928', 24, 90);
      const sky = LP.sky(S, { top: '#0e1320', mid: '#151b2c', low: '#1b2134', glowDir: [0.45, 0.8, 0.5], glowC: '#ffffff', glow: 0 });
      const LTc = {}; for (const z in LT) { const o = LT[z]; LTc[z] = Object.assign({}, o, { top: C(o.top), mid: C(o.mid), low: C(o.low), fog: C(o.fog), sun: C(o.sun), d: new THREE.Vector3(...o.dir).normalize() }); }
      const dipAt = (t) => { let d = 0; for (const j of J) d = Math.max(d, 1 - K.smooth(0, 0.42, Math.abs(t - j))); return d; };

      // ================================================= O: 3 MAPAS HISTÓRICOS ALINHADOS (x = 0)
      {
        const b = B(1);
        b.box(56, 14, 0.4, [0, 4.0, -6.0], '#3b4d54', { amt: 0.35, seg: 8, segY: 3 });
        b.box(56, 4.2, 0.18, [0, -0.9, -5.78], '#2b2524', { amt: 0.4, seg: 6 });
        b.box(56, 0.16, 0.26, [0, 1.25, -5.75], '#6b4b36', { amt: 0.4, seg: 6 });
        const m = b.mesh(); castAll(m); scene.add(m);
      }
      const bellinTex = makeArchiveTex(() => window.__bellin, [0.040, 0.074, 0.912, 0.785], { drawCross: true, drawY: true, crossCol: '#5a2410' });
      const frezierTex = makeArchiveTex(() => window.__frezier, [0.044, 0.052, 0.908, 0.805], { drawCross: true, crossCol: '#c44a1e' });
      const thirdTex = makeArchiveTex(null, null, { drawCross: true, crossCol: '#d97a28' });
      const wallPapers = [];
      const wallLight = new THREE.SpotLight('#ffd8a4', 92, 0, 0.88, 0.85, 1.35);
      wallLight.position.set(0, 9.2, 4.5); wallLight.target.position.set(0, 4.65, -5.7); scene.add(wallLight, wallLight.target);
      const mapTexList = [frezierTex, bellinTex, thirdTex];

      FR.x.forEach((fx, i) => {
        const fw = FR.w[i] + 0.28, fh = FR.h + 0.28, bd = 0.14;
        const b = B(20 + i);
        b.box(fw, bd, 0.14, [fx, FR.y + fh / 2 - bd / 2, FR.z - 0.03], PAL.wood, { amt: 0.4 });
        b.box(fw, bd, 0.14, [fx, FR.y - fh / 2 + bd / 2, FR.z - 0.03], PAL.wood, { amt: 0.4 });
        b.box(bd, fh, 0.14, [fx - fw / 2 + bd / 2, FR.y, FR.z - 0.03], PAL.wood, { amt: 0.4 });
        b.box(bd, fh, 0.14, [fx + fw / 2 - bd / 2, FR.y, FR.z - 0.03], PAL.wood, { amt: 0.4 });
        b.box(fw - 0.1, fh - 0.1, 0.04, [fx, FR.y, FR.z - 0.06], '#cdb992', { amt: 0.3 });
        b.box(1.1, 0.07, 0.12, [fx, FR.y + fh / 2 + 0.34, FR.z + 0.08], '#b8903e', { amt: 0.3 });
        const fm = b.mesh(); castAll(fm); scene.add(fm);

        const bar = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.06, 0.09), new THREE.MeshStandardMaterial({ color: '#000', emissive: '#ffdaa2', emissiveIntensity: 1.5, flatShading: true }));
        bar.position.set(fx, FR.y + fh / 2 + 0.31, FR.z + 0.09); scene.add(bar);

        const pm = new THREE.Mesh(
          new THREE.PlaneGeometry(FR.w[i], FR.h),
          new THREE.MeshStandardMaterial({ map: mapTexList[i], color: ['#c2b294', '#cbb68e', '#c6b08c'][i], roughness: 0.92, transparent: true, opacity: 1.0, emissive: '#22180c', emissiveIntensity: 0.04, depthWrite: i === 1 })
        );
        pm.position.set(fx, FR.y, FR.z + (i === 1 ? 0 : 0.025 + i * 0.01));
        pm.renderOrder = i === 1 ? 1 : 2 + i;
        scene.add(pm);
        wallPapers.push(pm);
      });

      // Grade de distorção de escala sobre a planta central ("mudam de escala / distorcer quarteirões")
      const distortGrid = new THREE.Mesh(
        new THREE.PlaneGeometry(FR.w[1], FR.h),
        new THREE.MeshBasicMaterial({ map: distortGridTex(), transparent: true, opacity: 0, depthWrite: false })
      );
      distortGrid.position.set(FR.x[1], FR.y, FR.z + 0.018); distortGrid.renderOrder = 6; scene.add(distortGrid);

      // Ponto convergente radiante + 3 anéis concêntricos ("os três apontavam para o mesmo ponto")
      const convG = new THREE.Group();
      convG.position.set(FR.x[1] + MARK.x, FR.y + MARK.y, FR.z + 0.065);
      scene.add(convG);
      const convBack = new THREE.Mesh(new THREE.CircleGeometry(0.24, 24), new THREE.MeshBasicMaterial({ color: '#2b1408', transparent: true, opacity: 0.55, depthWrite: false }));
      convBack.position.z = -0.008; convG.add(convBack);
      const convCore = new THREE.Mesh(new THREE.CircleGeometry(0.11, 24), new THREE.MeshBasicMaterial({ color: '#ffae38', transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }));
      convG.add(convCore);
      const convCrossMat = new THREE.MeshStandardMaterial({ color: '#2a0e06', emissive: '#ff8a18', emissiveIntensity: 2.2, flatShading: true });
      const cc1 = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.28, 0.016), convCrossMat);
      const cc2 = new THREE.Mesh(new THREE.BoxGeometry(0.19, 0.036, 0.016), convCrossMat); cc2.position.y = 0.035;
      convG.add(cc1, cc2);
      const convRings = [0, 1, 2].map((i) => {
        const rm = new THREE.Mesh(new THREE.RingGeometry(0.18 + i * 0.14, 0.212 + i * 0.14, 36), new THREE.MeshBasicMaterial({ color: '#ff7e1c', transparent: true, opacity: 0, depthWrite: false }));
        convG.add(rm); return rm;
      });
      const convLight = new THREE.PointLight('#ffaa38', 0, 4, 2);
      convLight.position.set(FR.x[1] + MARK.x, FR.y + MARK.y, FR.z + 0.8); scene.add(convLight);

      // ================================================= A: VISTA AÉREA / SATÉLITE DE SALVADOR ATUAL (x = 500)
      {
        scene.add(LP.ground({ x0: AX - 190, x1: AX + 115, z0: -140, z1: 140, n: 84, m: 64, h: (x, z) => -0.2 + (K.hash(Math.round(x), Math.round(z)) - 0.5) * 0.05, col: (x, z) => (K.hash(Math.round(x / 8), Math.round(z / 8)) < 0.3 ? '#b6c98a' : '#d9cba2'), seed: 31 }));
        scene.add(LP.ground({ x0: AX + 112, x1: AX + 420, z0: -200, z1: 200, n: 36, m: 36, h: (x, z) => -1.2 + 0.18 * Math.sin(x * 0.4 + z * 0.3), col: (x) => (x < AX + 122 ? '#e9dcb4' : '#2e8f9c'), seed: 32 }));
      }
      const XL = [-100, -60, -22, 22, 60, 100], ZL = [-70, -42, -14, 14, 42, 70];
      const roadG = (() => { const b = B(33); b.box(1, 0.06, 1, [0, 0.03, 0], '#686e78', { amt: 0.2, shade: 0.04 }); return b.geo(); })();
      {
        const rI = inst(roadG, XL.length + ZL.length); let n = 0;
        for (const x of XL) K.place(rI, n++, [AX + x, 0, 0], null, [4, 1, 150]);
        for (const z of ZL) K.place(rI, n++, [AX, 0, z], null, [240, 1, 4]);
        rI.instanceMatrix.needsUpdate = true; rI.castShadow = false;
      }
      const hv = [PAL.facadeA, PAL.facadeB, PAL.facadeC, PAL.facadeD, '#e6b9b0', PAL.whitewash].map((c, i) => {
        const b = B(60 + i); b.box(1, 1, 1, [0, 0.5, 0], c, { amt: 0.5 });
        b.cone(0.78, 0.4, 4, [0, 1.2, 0], i % 2 ? PAL.roof : PAL.roofDark, { rot: [0, Math.PI / 4, 0], scale: [1, 1, 0.9] });
        return b.geo();
      });
      const HS = [];
      {
        const r = K.rng(77);
        for (let bi = 0; bi < XL.length - 1; bi++) for (let bj = 0; bj < ZL.length - 1; bj++) {
          const cx = (XL[bi] + XL[bi + 1]) / 2, cz = (ZL[bj] + ZL[bj + 1]) / 2;
          if ((cx === 0 && cz === 0) || (cx === 41 && cz === 0) || (cx === -41 && cz === -28) || (cx === 41 && cz === -28)) continue;
          const x0 = XL[bi] + 4.5, x1 = XL[bi + 1] - 4.5, z0 = ZL[bj] + 4.5, z1 = ZL[bj + 1] - 4.5;
          for (let x = x0; x < x1 - 4; x += 7.4) for (let z = z0; z < z1 - 3.5; z += 7.8) {
            if (r() < 0.12) continue;
            HS.push({ x: x + 3 + (r() - 0.5) * 1.4, z: z + 3 + (r() - 0.5) * 1.4, w: 4.6 + r() * 1.8, h: 2.6 + r() * 3.0, d: 4.4 + r() * 1.8, v: Math.floor(r() * 6) });
          }
        }
      }
      {
        const cnt = new Array(6).fill(0); HS.forEach((h) => cnt[h.v]++);
        const mI = hv.map((g, v) => inst(g, Math.max(1, cnt[v])));
        const c2 = new Array(6).fill(0);
        for (const h of HS) K.place(mI[h.v], c2[h.v]++, [AX + h.x, 0, h.z], null, [h.w, h.h, h.d]);
        mI.forEach((m) => { m.instanceMatrix.needsUpdate = true; });
      }
      // Retângulo cinza do estacionamento da Pupileira cheio de faixas e carros
      const LOT = { x: AX, z: 0, w: 34, d: 17 };
      {
        const b = B(40);
        b.box(LOT.w + 2, 0.08, LOT.d + 2, [LOT.x, 0.04, LOT.z], '#cfcac0', { amt: 0.2, shade: 0.05 });
        b.box(LOT.w, 0.12, LOT.d, [LOT.x, 0.07, LOT.z], '#474c57', { amt: 0.25, shade: 0.05 });
        for (const rz of [-4.35, 4.35]) for (let i = 0; i <= 12; i++) b.box(0.18, 0.02, 4.9, [LOT.x - 15.6 + i * 2.6, 0.145, LOT.z + rz], PAL.stripe, { amt: 0.05, shade: 0 });
        b.box(33, 0.02, 0.15, [LOT.x, 0.145, 0], PAL.stripe, { amt: 0.05, shade: 0 });
        const m = b.mesh(); m.receiveShadow = true; scene.add(m);
      }
      const carGeo = (c, seed) => {
        const cb = B(seed);
        cb.box(1.8, 0.7, 4.1, [0, 0.55, 0], c, { amt: 0.4 });
        cb.box(1.6, 0.6, 2.2, [0, 1.15, -0.2], c, { amt: 0.4 });
        cb.box(1.62, 0.45, 2.0, [0, 1.17, -0.2], '#2a3446', { amt: 0.2 });
        for (const [wx, wz] of [[-0.9, 1.3], [0.9, 1.3], [-0.9, -1.3], [0.9, -1.3]]) cb.cyl(0.34, 0.34, 0.25, 7, [wx, 0.34, wz], '#1a1a1e', { rot: [0, 0, Math.PI / 2], amt: 0.2 });
        return cb.geo();
      };
      {
        const cols = ['#b83a3a', '#d8dce4', '#3a5ab8', '#cfcfd6', '#4a4f5c', '#e0b040', '#2f8a5a', '#e8e8ea'];
        const slots = Array.from({ length: 8 }, () => []);
        for (const [ri, rz] of [-4.35, 4.35].entries()) for (let i = 0; i < 12; i++) {
          if (K.hash(i, ri + 3) < 0.14) continue;
          const ci = Math.floor(K.hash(i * 2.1, ri + 9) * 8);
          slots[ci].push([LOT.x - 14.3 + i * 2.6 + (K.hash(i, ri) - 0.5) * 0.25, LOT.z + rz, ri ? Math.PI : 0]);
        }
        cols.forEach((c, ci) => {
          if (!slots[ci].length) return;
          const m = inst(carGeo(c, 90 + ci), slots[ci].length);
          slots[ci].forEach((s, k) => K.place(m, k, [s[0], 0.1, s[1]], [0, s[2], 0], 1.12));
          m.instanceMatrix.needsUpdate = true;
        });
      }
      // Casarão amarelo da Pupileira + Igreja colonial + Praça arborizada com chafariz
      const buildPupileira = (px, py, pz, ry, seed) => {
        const b = B(seed), Y = '#e8c660', Yd = '#d9b24a';
        b.box(12.4, 6.4, 6.6, [0, 3.2, 0], [Y, Yd], { amt: 0.4 });
        b.box(13.0, 0.4, 7.2, [0, 6.5, 0], '#f3ecdc', { amt: 0.3 });
        b.cone(8.8, 2.7, 4, [0, 8.0, 0], PAL.roof, { rot: [0, Math.PI / 4, 0], scale: [1.0, 1, 0.58] });
        for (const fx of [-4.6, -2.3, 0, 2.3, 4.6]) for (const fy of [1.85, 4.65]) {
          b.box(1.05, 1.5, 0.12, [fx, fy, 3.33], '#fbf4e4', { amt: 0.2 });
          b.box(0.8, 1.25, 0.14, [fx, fy, 3.35], '#3a2a20', { amt: 0.2 });
        }
        b.box(1.7, 2.9, 0.16, [0, 1.45, 3.35], '#4a2e22', { amt: 0.3 });
        const m = b.mesh(); m.position.set(px, py, pz); m.rotation.y = ry; castAll(m); scene.add(m); return m;
      };
      buildPupileira(AX + 41, 0, -1, -Math.PI / 2, 95);
      {
        const b = B(96), W = '#f1e6cc';
        b.box(9, 6, 15, [0, 3, 0], W, { amt: 0.35 }); b.box(15, 6, 8, [0, 3, -1], W, { amt: 0.35 });
        b.cone(7.4, 4.4, 4, [0, 8.2, 0], PAL.roof, { rot: [0, Math.PI / 4, 0], scale: [0.62, 1, 1.0] });
        b.cone(6.2, 3.8, 4, [0, 8.0, -1], PAL.roofDark, { rot: [0, Math.PI / 4, 0], scale: [1.0, 1, 0.62] });
        b.box(4, 11, 4, [0, 5.5, 9], W, { amt: 0.35 }); b.cone(3.2, 3.6, 4, [0, 12.8, 9], PAL.roof, { rot: [0, Math.PI / 4, 0] });
        b.box(0.4, 2.6, 0.4, [0, 16.0, 9], '#d9a441', { amt: 0.2 }); b.box(1.5, 0.4, 0.4, [0, 16.5, 9], '#d9a441', { amt: 0.2 });
        const m = b.mesh(); m.position.set(AX - 41, 0, -28); castAll(m); scene.add(m);
      }
      {
        const b = B(97);
        b.cyl(11, 11.4, 0.2, 18, [0, 0.1, 0], '#cfc08e', { amt: 0.3 });
        b.cyl(8, 8.4, 0.24, 18, [0, 0.12, 0], '#b6c98a', { amt: 0.5 });
        b.cyl(2.6, 2.8, 0.7, 12, [0, 0.4, 0], '#d9d2c0', { amt: 0.3 });
        b.cyl(1.9, 1.9, 0.5, 12, [0, 0.8, 0], '#58b0bd', { amt: 0.3 });
        b.cyl(0.4, 0.5, 2.0, 8, [0, 1.6, 0], '#d9d2c0', { amt: 0.3 });
        for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283, rr = 9.2; b.cyl(0.18, 0.22, 1.0, 5, [Math.cos(a) * rr, 0.7, Math.sin(a) * rr], PAL.trunk); b.ico(1.5, 1, [Math.cos(a) * rr, 2.2, Math.sin(a) * rr], ['#5d9160', '#74a857'], { amt: 0.5, jit: 0.15 }); }
        const m = b.mesh(); m.position.set(AX + 41, 0, -28); castAll(m); scene.add(m);
      }
      // Sobreposição do mapa histórico Bellin 1764 sobre a vista aérea (dissolve em "imagem de satélite")
      const ovMat = new THREE.MeshBasicMaterial({ map: bellinTex, transparent: true, opacity: 0, depthWrite: false, fog: false });
      const ovMap = new THREE.Mesh(new THREE.PlaneGeometry(118, 68), ovMat);
      ovMap.rotation.x = -Math.PI / 2;
      ovMap.position.set(LOT.x - (MARK.x / FR.w[1]) * 118, 12, LOT.z + (MARK.y / FR.h) * 68);
      ovMap.renderOrder = 5; scene.add(ovMap);

      // Linha de varredura de satélite
      const scanBar = new THREE.Mesh(new THREE.PlaneGeometry(140, 1.8), new THREE.MeshBasicMaterial({ color: '#7ee6ff', transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
      scanBar.rotation.x = -Math.PI / 2; scanBar.position.set(AX, 12.5, 0); scene.add(scanBar);

      // Pino + Cruz antiga piscando sobre o estacionamento
      const pin = new THREE.Group();
      {
        const b = B(98); b.cone(0.95, 3.2, 8, [0, 1.6, 0], '#ff6428', { rot: [Math.PI, 0, 0], amt: 0.2 });
        const head = new THREE.Mesh(new THREE.IcosahedronGeometry(1.55, 1), new THREE.MeshStandardMaterial({ color: '#000', emissive: '#ff962a', emissiveIntensity: 1.8, flatShading: true }));
        head.position.y = 4.3; pin.add(head, b.mesh()); pin.userData.head = head; pin.scale.setScalar(1.45); scene.add(pin);
      }
      // Cruz âmbar luminosa projetada sobre o asfalto do estacionamento no [respiro 2]
      const lotCrossG = new THREE.Group();
      const lotCrossMat = new THREE.MeshBasicMaterial({ color: '#ffbe44', transparent: true, opacity: 0, depthWrite: false, fog: false });
      const lc1 = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 9.6), lotCrossMat); lc1.rotation.x = -Math.PI / 2;
      const lc2 = new THREE.Mesh(new THREE.PlaneGeometry(6.6, 1.3), lotCrossMat); lc2.rotation.x = -Math.PI / 2; lc2.position.z = -1.6;
      lotCrossG.add(lc1, lc2); lotCrossG.position.set(AX, 0.24, 0); lotCrossG.renderOrder = 6; scene.add(lotCrossG);

      const ringM = new THREE.Mesh(new THREE.RingGeometry(0.84, 1.0, 36), new THREE.MeshBasicMaterial({ color: '#ff9c3a', transparent: true, opacity: 0, depthWrite: false, fog: false }));
      ringM.rotation.x = -Math.PI / 2; scene.add(ringM);
      const pinLight = new THREE.PointLight('#ff8438', 0, 0, 2); scene.add(pinLight);

      // Perímetro luminoso dourado do estacionamento
      const edgeMat = new THREE.MeshStandardMaterial({ color: '#000', emissive: '#ffd24a', emissiveIntensity: 1.8, flatShading: true });
      const edges = [[0, -1], [1, 0], [0, 1], [-1, 0]].map(([dx, dz], i) => {
        const horiz = dx === 0, L = horiz ? LOT.w + 1.2 : LOT.d + 1.2;
        const m = new THREE.Mesh(new THREE.BoxGeometry(L, 0.22, 0.55), edgeMat);
        const g = new THREE.Group(); m.position.x = L / 2; g.add(m); g.rotation.y = horiz ? 0 : Math.PI / 2;
        g.userData = { i, ox: horiz ? -(LOT.w + 1.2) / 2 : (dx > 0 ? (LOT.w + 1.2) / 2 : -(LOT.w + 1.2) / 2), oz: dz !== 0 ? dz * (LOT.d + 1.2) / 2 : -(LOT.d + 1.2) / 2 };
        scene.add(g); return g;
      });

      // ================================================= D: MESA DE AUTORIZAÇÕES (SANTA CASA + IPHAN) AO LADO DA PLANTA (x = 1000)
      const dDoc1 = docTex(1, 0), dDoc2 = docTex(2, 0), dSeal = iphanSealTex();
      const D1 = [DX - 0.85, 0.068, 0.25], D2 = [DX + 2.55, 0.072, -0.05], DWd = 3.55, DHt = 4.90;
      {
        const b = B(50);
        b.box(32, 0.3, 18, [DX, -0.15, 0], [PAL.woodLight, '#5a3a28', '#6a4630'], { amt: 0.5, seg: 8 });
        b.box(18, 0.04, 9.4, [DX - 0.5, 0.02, 0.2], '#293832', { amt: 0.45, seg: 4 });
        b.cyl(0.36, 0.42, 0.46, 8, [DX - 7.8, 0.23, -3.1], '#1f2430', { amt: 0.3 });
        b.cyl(0.18, 0.2, 0.18, 8, [DX - 7.8, 0.54, -3.1], '#2b3d5a', { amt: 0.3 });
        b.box(1.3, 0.65, 0.95, [DX + 7.2, 0.32, -2.8], '#b08a3c', { amt: 0.3 });
        const m = b.mesh(); castAll(m); scene.add(m);
      }
      // Planta histórica (Bellin 1764) aberta à esquerda na mesa de autorizações
      const deskPlan = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 3.5), new THREE.MeshStandardMaterial({ map: bellinTex, color: '#c6b28c', roughness: 0.92 }));
      deskPlan.rotation.set(-Math.PI / 2, 0, 0.08); deskPlan.position.set(DX - 5.15, 0.058, 0.35); deskPlan.receiveShadow = true; scene.add(deskPlan);

      const mkDoc = (tex, p, ry) => {
        const m = new THREE.Mesh(new THREE.PlaneGeometry(DWd, DHt), new THREE.MeshStandardMaterial({ map: tex, color: '#cfc09e', roughness: 0.92 }));
        m.rotation.set(-Math.PI / 2, 0, ry); m.position.set(...p); m.receiveShadow = true; m.castShadow = true; scene.add(m); return m;
      };
      const doc1 = mkDoc(dDoc1, D1, 0.03), doc2 = mkDoc(dDoc2, D2, -0.025);

      // Halo no brasão da Santa Casa (35.07 s)
      const crestRing = new THREE.Mesh(new THREE.RingGeometry(0.46, 0.55, 32), new THREE.MeshBasicMaterial({ color: '#ffd068', transparent: true, opacity: 0, depthWrite: false }));
      crestRing.rotation.x = -Math.PI / 2; crestRing.position.set(D1[0] - 0.04, D1[1] + 0.015, D1[2] - 1.82); scene.add(crestRing);

      // Selo oficial carimbado do IPHAN sobre doc2
      const sealM = new THREE.Mesh(new THREE.PlaneGeometry(1.55, 1.55), new THREE.MeshStandardMaterial({ map: dSeal, transparent: true, roughness: 0.8, opacity: 0, emissive: '#3a0a10', emissiveIntensity: 0.14 }));
      sealM.rotation.set(-Math.PI / 2, 0, -0.025); scene.add(sealM);

      // Caneta tinteiro + carimbo oficial 3D
      const pen = new THREE.Group();
      {
        const b = B(51);
        b.cyl(0.065, 0.08, 1.85, 7, [0, 1.05, 0], '#1b2a5a', { amt: 0.3 });
        b.cyl(0.07, 0.07, 0.13, 7, [0, 0.56, 0], '#c9a24a', { amt: 0.3 });
        b.cone(0.065, 0.28, 6, [0, 0.14, 0], '#d9d2c0', { rot: [Math.PI, 0, 0], amt: 0.3 });
        const m = b.mesh(); m.castShadow = true; pen.add(m); pen.rotation.x = 0.72; scene.add(pen);
      }
      const stampG = new THREE.Group();
      {
        const b = B(52);
        b.cyl(0.34, 0.40, 0.85, 8, [0, 1.25, 0], '#4a2e22', { amt: 0.3 });
        b.cyl(0.74, 0.78, 0.32, 12, [0, 0.52, 0], '#2a2a30', { amt: 0.3 });
        b.cyl(0.78, 0.78, 0.11, 14, [0, 0.30, 0], '#9c1f2c', { amt: 0.2 });
        const m = b.mesh(); m.castShadow = true; stampG.add(m); scene.add(stampG);
      }
      // Projeção luminosa da cruz sobre o documento em C24 ("Provar que a cruz estava certa", 52.21 s)
      const docCrossG = new THREE.Group();
      const docCrossMat = new THREE.MeshBasicMaterial({ color: '#ffbe44', transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false });
      const dc1 = new THREE.Mesh(new THREE.PlaneGeometry(0.24, 2.35), docCrossMat); dc1.rotation.x = -Math.PI / 2;
      const dc2 = new THREE.Mesh(new THREE.PlaneGeometry(1.55, 0.24), docCrossMat); dc2.rotation.x = -Math.PI / 2; dc2.position.z = -0.35;
      docCrossG.add(dc1, dc2); docCrossG.position.set(D2[0], D2[1] + 0.025, D2[2] + 0.1); scene.add(docCrossG);

      const deskLamp = new THREE.SpotLight('#ffd7a0', 0, 0, 0.88, 0.85, 1.45);
      deskLamp.position.set(DX - 4.5, 8.2, 2.4); deskLamp.target.position.set(DX + 0.2, 0, 0.2);
      deskLamp.castShadow = true; deskLamp.shadow.mapSize.setScalar(2048); deskLamp.shadow.bias = -0.0005; scene.add(deskLamp, deskLamp.target);
      const stormDeskL = new THREE.PointLight('#6b9dff', 0, 26, 1.6);
      stormDeskL.position.set(DX + 2.0, 5.0, 2.0); scene.add(stormDeskL);

      // ================================================= R: NOITE CHUVOSA NO ASFALTO DO ESTACIONAMENTO (x = 1500, Rehook C24 -> CP3)
      {
        const b = B(150);
        // Asfalto molhado facetado escuro
        b.box(72, 0.2, 54, [RX, -0.1, 0], ['#242a36', '#282f3c', '#1f2530'], { amt: 0.35, seg: 10 });
        // Meio-fio e calçada
        b.box(72, 0.28, 3.2, [RX, 0.14, -14.2], '#4b505c', { amt: 0.3, seg: 6 });
        const m = new THREE.Mesh(b.geo(), LP.WET); m.receiveShadow = true; scene.add(m);
        // Faixas brancas brilhando sob a chuva
        const sb = B(151);
        for (let i = -5; i <= 5; i++) {
          sb.box(0.22, 0.025, 6.2, [RX + i * 3.1, 0.015, -3.5], '#e6edf6', { amt: 0.08, shade: 0 });
          sb.box(0.22, 0.025, 6.2, [RX + i * 3.1, 0.015, 6.2], '#e6edf6', { amt: 0.08, shade: 0 });
        }
        sb.box(36, 0.025, 0.18, [RX, 0.015, 1.4], '#e6edf6', { amt: 0.08, shade: 0 });
        const sm = new THREE.Mesh(sb.geo(), LP.WET); sm.receiveShadow = true; scene.add(sm);
        // Poças espelhadas facetadas
        const pMat = new THREE.MeshStandardMaterial({ color: '#1b2638', roughness: 0.06, metalness: 0.35, flatShading: true });
        for (const [px, pz, rx, rz] of [[-2.4, 3.2, 2.6, 1.8], [1.8, -1.2, 3.2, 2.1], [-0.4, 6.8, 2.2, 1.5], [4.5, 4.4, 2.8, 1.7], [-5.2, -0.6, 2.4, 1.6]]) {
          const pm = new THREE.Mesh(new THREE.CircleGeometry(1, 10), pMat);
          pm.rotation.x = -Math.PI / 2; pm.scale.set(rx, rz, 1); pm.position.set(RX + px, 0.022, pz); pm.receiveShadow = true; scene.add(pm);
        }
      }
      // Casarão da Pupileira + janelas acesas + poste de luz quente ao fundo na noite chuvosa
      buildPupileira(RX + 2.0, 0.1, -21.5, 0, 155);
      {
        const winMat = LP.glowMat('#ffca74', 2.4);
        for (const fx of [-2.6, -0.3, 2.0, 4.3, 6.6]) for (const fy of [1.95, 4.75]) {
          if (K.hash(fx, fy) < 0.25) continue;
          const wm = new THREE.Mesh(new THREE.PlaneGeometry(0.78, 1.22), winMat);
          wm.position.set(RX + fx, fy, -18.08); scene.add(wm);
        }
        // Poste de iluminação do estacionamento
        const pb = B(156);
        pb.cyl(0.11, 0.15, 7.6, 7, [RX - 8.5, 3.8, -11.5], '#2e3440', { amt: 0.3 });
        pb.box(1.8, 0.14, 0.22, [RX - 7.7, 7.55, -11.5], '#2e3440', { amt: 0.3 });
        scene.add(pb.mesh());
        const bulb = new THREE.Mesh(new THREE.IcosahedronGeometry(0.32, 1), LP.glowMat('#ffd288', 5.5));
        bulb.position.set(RX - 6.9, 7.38, -11.5); scene.add(bulb);
      }
      const rainLamp = new THREE.SpotLight('#ffcf86', 0, 0, 1.05, 0.88, 1.35);
      rainLamp.position.set(RX - 6.9, 7.3, -11.5); rainLamp.target.position.set(RX - 1.2, 0, 1.2);
      rainLamp.castShadow = true; rainLamp.shadow.mapSize.setScalar(2048); scene.add(rainLamp, rainLamp.target);
      const rainRim = new THREE.PointLight('#6a98e8', 0, 40, 1.5);
      rainRim.position.set(RX + 8, 6.5, 6); scene.add(rainRim);
      // Reflexos facetados no asfalto encharcado
      LP.waterStreak(S, [RX - 6.9, 0.03, -11.5], [RX - 2.6, 1.75, 8.2], { color: '#ffcf86', len: 18, width: 1.4, n: 18, y: 0.028, k: 0.65, seed: 15 });
      LP.waterStreak(S, [RX + 2.0, 0.03, -18.0], [RX - 2.6, 1.75, 8.2], { color: '#9cc4ff', len: 20, width: 2.2, n: 16, y: 0.028, k: 0.45, seed: 16 });

      // Cruz âmbar brilhando no asfalto molhado (elo visual com C20/C22/C31!)
      const wetCrossMat = new THREE.MeshBasicMaterial({ color: '#ffbe44', transparent: true, opacity: 0.88, blending: THREE.AdditiveBlending, depthWrite: false });
      const wc1 = new THREE.Mesh(new THREE.PlaneGeometry(0.32, 3.6), wetCrossMat); wc1.rotation.x = -Math.PI / 2; wc1.position.set(RX, 0.032, -0.8);
      const wc2 = new THREE.Mesh(new THREE.PlaneGeometry(2.3, 0.32), wetCrossMat); wc2.rotation.x = -Math.PI / 2; wc2.position.set(RX, 0.032, -1.4);
      scene.add(wc1, wc2);

      // 320 gotas de chuva 3D inclinadas (usadas no fim da Zona D + toda a Zona R) + 40 respingos nas poças
      const NR = 320;
      const rainDropGeo = new THREE.CylinderGeometry(0.008, 0.016, 0.68, 4);
      const rainMat = new THREE.MeshBasicMaterial({ color: '#c4dcff', transparent: true, opacity: 0.55, depthWrite: false });
      const rainI = inst(rainDropGeo, NR, rainMat); rainI.castShadow = false;
      const RAIN = Array.from({ length: NR }, (_, i) => ({
        x: (K.hash(i, 1) - 0.5) * 26, z: (K.hash(i, 2) - 0.5) * 26,
        ph: K.hash(i, 3), v: 13 + K.hash(i, 4) * 5, top: 10 + K.hash(i, 5) * 4,
      }));
      const NSPL = 40;
      const splashGeo = new THREE.RingGeometry(0.06, 0.10, 12); splashGeo.rotateX(-Math.PI / 2);
      const splashMat = new THREE.MeshBasicMaterial({ color: '#d8e8ff', transparent: true, opacity: 0.5, depthWrite: false });
      const splashI = inst(splashGeo, NSPL, splashMat); splashI.castShadow = false;
      const SPLASH = Array.from({ length: NSPL }, (_, i) => ({
        x: RX + (K.hash(i, 11) - 0.5) * 14, z: (K.hash(i, 12) - 0.5) * 16, ph: K.hash(i, 13), rate: 1.8 + K.hash(i, 14) * 1.1,
      }));

      const P = {}; for (const z of ['O', 'A', 'D', 'R']) { P[z] = K.mpath(CAM[z]); P[z + 'A'] = K.mpath(CAM[z + 'A']); }
      const S2 = { fogHex: '#141928', dip: 0 };
      let lastSig = -1;

      return {
        update(t) {
          const z = zoneOf(t), dip = dipAt(t), l = LTc[z], c0 = CENTER[z];
          const p = P[z](t), a = P[z + 'A'](t);
          K.look(camera, p, a, FOV[z]); K.focus(camera, a, APER[z]);
          sky.position.copy(camera.position);

          sun.target.position.set(c0[0], c0[1], c0[2]);
          sun.position.set(c0[0] + l.d.x * 70, c0[1] + l.d.y * 70, c0[2] + l.d.z * 70);
          sun.color.copy(l.sun); sun.intensity = l.pow; sun.visible = l.pow > 0;
          skyL.target.position.set(c0[0], c0[1], c0[2]); skyL.intensity = l.sky; skyL.visible = l.sky > 0;
          scene.environmentIntensity = l.env;

          const u = sky.material.uniforms;
          u.top.value.copy(l.top); u.mid.value.copy(l.mid); u.low.value.copy(l.low);
          u.gd.value.copy(l.d); u.gc.value.copy(l.sun); u.gk.value = l.glow;
          _fog.copy(l.fog); scene.fog.color.copy(_fog);
          const fr = FOGR[z]; scene.fog.near = fr[0] * (1 - 0.88 * dip); scene.fog.far = fr[1] * (1 - 0.78 * dip);
          S2.fogHex = '#' + _fog.getHexString(); S2.dip = dip;

          const inO = z === 'O', inA = z === 'A', inD = z === 'D', inR = z === 'R';

          // ---- O: distorção de escala (C21a) -> 3 mapas deslizam e alinham em transparência (C21b) -> ponto brilha (C21c + [respiro 2])
          wallLight.visible = inO;
          if (inO) {
            const distEnv = K.smooth(T.distort0 - 0.2, T.distort0 + 0.45, t) * (1 - K.smooth(T.distort1 - 0.45, T.distort1 + 0.25, t));
            const sx = 1 + 0.085 * Math.sin((t - T.distort0) * 3.8) * distEnv;
            const sy = 1 - 0.065 * Math.sin((t - T.distort0) * 3.8 + 0.7) * distEnv;
            const rz = 0.032 * Math.sin((t - T.distort0) * 2.6) * distEnv;
            wallPapers[1].scale.set(sx, sy, 1); wallPapers[1].rotation.z = rz;
            distortGrid.scale.set(sx, sy, 1); distortGrid.rotation.z = rz;
            distortGrid.material.opacity = 0.72 * distEnv; distortGrid.visible = distEnv > 0.01;

            // Deslizamento das 2 outras plantas sobre a central em transparência
            const kL = K.ease.inOut(K.seg(t, T.slide0, T.slide0 + 2.35));
            const kR = K.ease.inOut(K.seg(t, T.slide0 + 1.15, T.slide0 + 3.45));
            wallPapers[0].position.set(K.lerp(FR.x[0], FR.x[1], kL), FR.y, FR.z + 0.025 + 0.012 * kL);
            wallPapers[0].rotation.z = 0.04 * Math.sin(kL * Math.PI);
            wallPapers[0].material.opacity = K.lerp(1.0, 0.52, kL);
            wallPapers[2].position.set(K.lerp(FR.x[2], FR.x[1], kR), FR.y, FR.z + 0.042 + 0.012 * kR);
            wallPapers[2].rotation.z = -0.04 * Math.sin(kR * Math.PI);
            wallPapers[2].material.opacity = K.lerp(1.0, 0.50, kR);

            // Ponto convergente acende em "os três apontavam para o mesmo ponto" (13.35 s)
            const ck = K.smooth(T.converge - 0.1, T.converge + 0.55, t);
            const pulse = 0.86 + 0.14 * Math.sin((t - T.converge) * 4.6);
            convG.visible = ck > 0.01;
            convBack.material.opacity = 0.52 * ck;
            convCore.material.opacity = 0.65 * ck * pulse;
            convCrossMat.emissiveIntensity = 2.4 * ck * pulse;
            convLight.intensity = 1.1 * ck * pulse; convLight.visible = ck > 0.01;
            convRings.forEach((rm, i) => {
              const phase = ((t - T.converge) * 0.85 + i * 0.33) % 1;
              const rr = phase > 0 ? phase : 0;
              rm.scale.setScalar(0.65 + rr * 1.55);
              rm.material.opacity = ck * (1 - rr) * 0.78;
            });
          } else {
            distortGrid.visible = false; convG.visible = false; convLight.visible = false;
          }

          // ---- A: mapa antigo funde no satélite -> pino passa por igreja e praça -> crava no estacionamento -> cruz piscando
          if (inA) {
            const ovFade = t < T.satScan - 0.4 ? 0.82 : 0.82 * (1 - K.smooth(T.satScan - 0.4, T.satScan + 2.2, t));
            ovMat.opacity = Math.max(0, ovFade); ovMap.visible = ovFade > 0.004;
            ovMap.position.y = 12 + 12 * K.smooth(T.satScan - 0.6, T.satScan + 2.2, t);

            // Barra de varredura digital em "imagem de satélite"
            const scanP = K.seg(t, T.satScan - 0.15, T.satScan + 1.65);
            scanBar.visible = scanP > 0.005 && scanP < 0.995;
            scanBar.position.z = K.lerp(-58, 58, scanP);
            scanBar.material.opacity = Math.sin(scanP * Math.PI) * 0.65;

            // Pino: surge em 24.8 -> igreja (-41,-28) em 26.85 -> praça (+41,-28) em 27.87 -> volta ao centro e CRAVA em 28.49!
            const kx = K.track([[24.8, 0, 'linear'], [25.8, 0, 'linear'], [26.65, -41, 'inOut'], [27.25, -41, 'linear'], [27.80, 41, 'inOut'], [28.15, 41, 'linear'], [28.45, 0, 'inOut']])(t);
            const kz = K.track([[24.8, 0, 'linear'], [25.8, 0, 'linear'], [26.65, -28, 'inOut'], [27.25, -28, 'linear'], [27.80, -28, 'inOut'], [28.15, -28, 'linear'], [28.45, 0, 'inOut']])(t);
            const drop = K.clamp((t - (T.caiu - 0.25)) / 0.28), fall = drop * drop;
            const hover = t < T.caiu - 0.25 ? 16 + Math.sin(t * 4.5) * 0.9 : K.lerp(16, 0.15, fall);
            const bounce = t > T.caiu ? Math.abs(Math.sin((t - T.caiu) * 10)) * 2.5 * Math.exp(-(t - T.caiu) * 4.2) : 0;
            const sc = K.ease.outBack(K.clamp((t - 24.8) / 0.42), 2.2);
            pin.visible = t > 24.78;
            pin.position.set(AX + kx, hover + bounce, kz);
            pin.scale.setScalar(Math.max(0.001, 1.45 * sc));

            const blink = t >= T.resp2a - 0.2 ? 0.45 + 0.55 * Math.cos((t - T.resp2a) * Math.PI * 2 / 0.90) : (t >= T.caiu ? 1.0 : 0.45);
            pin.userData.head.material.emissiveIntensity = 0.8 + 1.8 * blink;

            // Cruz antiga piscando sobre o asfalto do estacionamento
            const lotCrossOn = K.smooth(T.caiu + 0.15, T.caiu + 0.65, t);
            lotCrossG.visible = lotCrossOn > 0.01;
            lotCrossMat.opacity = 0.85 * lotCrossOn * blink;

            const rk = t > T.caiu ? ((t - T.caiu) % 0.92) / 0.92 : 0;
            ringM.visible = t > T.caiu;
            ringM.position.set(AX, 0.26, 0);
            ringM.scale.setScalar(1.2 + rk * 15);
            ringM.material.opacity = 0.78 * (1 - rk) * (0.55 + 0.45 * blink);
            pinLight.position.set(AX + kx, 6.5, kz + 0.5);
            pinLight.intensity = t > T.caiu ? 140 * (0.4 + 0.6 * blink) : 0; pinLight.visible = true;

            for (const g of edges) {
              const k = K.ease.inOut(K.seg(t, 29.5 + g.userData.i * 0.30, 30.2 + g.userData.i * 0.30));
              g.visible = k > 0.001; g.position.set(AX + g.userData.ox, 0.22, g.userData.oz);
              g.children[0].scale.x = Math.max(0.001, k);
            }
          } else {
            ovMap.visible = scanBar.visible = pin.visible = lotCrossG.visible = ringM.visible = pinLight.visible = false;
            edges.forEach((g) => { g.visible = false; });
          }

          // ---- D: Santa Casa -> assinatura -> Iphan -> carimbo -> [respiro 2] -> Rehook cruz no papel + esfriamento p/ chuva
          deskLamp.visible = inD; stormDeskL.visible = inD;
          if (inD) {
            const stormMix = K.smooth(T.crossProj - 0.1, J[2] - 0.15, t);
            deskLamp.intensity = 148 * (1 - 0.72 * stormMix);
            stormDeskL.intensity = 42 * stormMix;

            // Halo no brasão da Santa Casa (35.07 s)
            const cg = K.smooth(T.scCrest - 0.25, T.scCrest + 0.4, t) * (1 - K.smooth(39.4, 40.3, t));
            crestRing.visible = cg > 0.01;
            crestRing.material.opacity = 0.72 * cg * (0.75 + 0.25 * Math.sin(t * 4.5));

            // Assinatura no documento da Santa Casa (41.15–43.05 s)
            const sp = K.seg(t, T.sign0, T.sign1), q = Math.round(sp * 150);
            if (q !== lastSig) { lastSig = q; dDoc1.draw(sp); }
            const [su, sv] = sigPt(K.clamp(sp));
            const wx = D1[0] + (su - 0.5) * DWd, wz = D1[2] + (sv - 0.5) * DHt;
            const penIn = K.ease.out(K.seg(t, T.sign0 - 1.1, T.sign0));
            const penOut = K.ease.inOut(K.seg(t, T.sign1 + 0.08, T.sign1 + 0.85));
            pen.position.set(K.lerp(wx + 2.8, wx, penIn) + 3.2 * penOut, 0.08 + (1 - penIn) * 1.1 + 1.5 * penOut, K.lerp(wz - 0.6, wz, penIn));
            pen.visible = t > T.sign0 - 1.2 && t < T.sign1 + 0.95;

            // Documento do Iphan desliza (43.80 s) + Carimbo bate em "liberou" (46.27 s)
            const ks = K.ease.out(K.seg(t, T.doc2, T.doc2 + 0.95));
            doc2.position.set(K.lerp(DX + 9.5, D2[0], ks), D2[1] + Math.sin(Math.PI * ks) * 0.45, D2[2]);
            doc2.rotation.z = -0.025 + (1 - ks) * 0.18;
            doc2.visible = t >= T.doc2 - 0.05;

            const sx = doc2.position.x + (0.66 - 0.5) * DWd, sz2 = D2[2] + (0.78 - 0.5) * DHt;
            const kd = K.ease.inOut(K.seg(t, T.stamp - 0.48, T.stamp - 0.02));
            const ku = K.ease.out(K.seg(t, T.stamp + 0.12, T.stamp + 0.72));
            stampG.position.set(sx, t < T.stamp - 0.48 ? 3.8 : 0.1 + 3.7 * (1 - kd) + 3.6 * ku, sz2);
            stampG.visible = t > T.stamp - 1.5 && t < T.stamp + 1.05;

            const sk = K.ease.outBack(K.clamp((t - T.stamp) / 0.22), 2.0);
            sealM.visible = t >= T.stamp;
            sealM.scale.setScalar(Math.max(0.001, sk));
            sealM.position.set(sx, doc2.position.y + 0.015, sz2);
            sealM.material.opacity = 0.94; sealM.rotation.z = doc2.rotation.z;

            // Projeção luminosa da cruz atravessando o papel (C24 Rehook, 52.21 s)
            const cp = K.smooth(T.crossProj - 0.08, T.crossProj + 0.65, t);
            docCrossG.visible = cp > 0.01;
            docCrossMat.opacity = 0.85 * cp * (0.8 + 0.2 * Math.sin(t * 7));
            docCrossG.scale.setScalar(0.85 + 0.2 * cp);
          } else {
            pen.visible = stampG.visible = sealM.visible = crestRing.visible = docCrossG.visible = false;
          }

          // ---- R: Noite chuvosa no asfalto do estacionamento da Pupileira (54.10–58.125 s)
          rainLamp.visible = inR; rainRim.visible = inR;
          if (inR) {
            const flash = Math.exp(-Math.pow((t - 55.55) * 9, 2)) * 1.4;
            rainLamp.intensity = 290 + 90 * flash;
            rainRim.intensity = 65 + 140 * flash;
            wetCrossMat.opacity = 0.78 + 0.22 * Math.sin(t * 5.2);
          }
          // Gotas de chuva 3D (começam leves no fim da Zona D em 52.8 s e ficam pesadas na Zona R!)
          const rainOn = (inD && t > 52.6) || inR;
          rainI.visible = rainOn;
          if (rainOn) {
            const cx = inR ? RX : DX + 1.8;
            const dens = inR ? 1.0 : K.smooth(52.6, J[2], t);
            for (let i = 0; i < NR; i++) {
              const q = RAIN[i];
              const show = i < NR * dens;
              const u2 = ((t * q.v / q.top + q.ph) % 1 + 1) % 1;
              const y = q.top * (1 - u2);
              const slant = (q.top - y) * 0.14;
              _p.set(cx + q.x - slant, y, q.z);
              _e.set(0, 0, -0.14); _q.setFromEuler(_e);
              _s.set(1, inR ? 1.35 : 0.85, 1); if (!show) _s.setScalar(0.001);
              M4.compose(_p, _q, _s); rainI.setMatrixAt(i, M4);
            }
            rainI.instanceMatrix.needsUpdate = true;
          }
          // Respingos nas poças (Zona R)
          splashI.visible = inR;
          if (inR) {
            for (let i = 0; i < NSPL; i++) {
              const sp = SPLASH[i], u2 = ((t * sp.rate + sp.ph) % 1 + 1) % 1;
              const sc = 0.2 + u2 * 2.4;
              _p.set(sp.x, 0.032, sp.z); _q.identity(); _s.setScalar(u2 < 0.85 ? sc : 0.001);
              M4.compose(_p, _q, _s); splashI.setMatrixAt(i, M4);
            }
            splashI.instanceMatrix.needsUpdate = true;
          }
        },

        overlay(ctx, t, W, H) {
          if (S2.dip > 0.002) { ctx.globalAlpha = 0.94 * S2.dip; ctx.fillStyle = S2.fogHex; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }
          const CAPS = [
            [9.1,  15.0, 'SOBREPOSIÇÃO DE 3 MAPAS HISTÓRICOS · MESMO PONTO'],
            [29.6, 33.4, 'ESTACIONAMENTO DA PUPILEIRA · NAZARÉ, SALVADOR'],
            [46.5, 51.8, 'AUTORIZAÇÃO DA SANTA CASA · LIBERAÇÃO DO IPHAN'],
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
      const ev = (t, kind, note, o = {}) => EV.push(Object.assign({ t: +t.toFixed(2), kind, reason: `scene:B06@${t.toFixed(2)}`, note }, o));
      window.__leito = 'quiet archive room shifting to high city breeze and sudden heavy rain on asphalt';
      window.__leitoEnv = [
        [0, 0.34, 1], [15.2, 0.58, 1], [17.2, 0.38, 1],
        [17.6, 0.42, 0], [31.5, 0.68, 0], [33.5, 0.40, 0],
        [33.9, 0.32, 1], [47.2, 0.58, 1], [52.0, 0.35, 1],
        [54.0, 0.88, 0], [DUR, 0.92, 0],
      ];
      // Leito contínuo grave-suave (sem mascarar a fala 200-4000 Hz) + chuva forte na Zona R
      k.noise(0, { dur: 54.0, color: 'brown', filter: 'lowpass', f: 185, a: 0.6, hold: 52.5, gain: 0.11, bus: 'amb' });
      k.noise(53.8, { dur: DUR - 53.8, color: 'pink', filter: 'lowpass', f: 1400, a: 0.35, hold: DUR - 54.4, gain: 0.22, bus: 'amb' });

      // C21: distorção de escala -> 3 mapas deslizam em sequência -> convergência no ponto -> [respiro 2]
      k.play('buzz', T.distort0, { dur: 0.42, f: 135, gain: 0.78 }); k.play('thud', T.distort0, { gain: 0.85, f: 112 });
      ev(T.distort0, 'buzz', 'grade de distorção mostra mudança de escala no mapa manual', { som: 'sint' });

      [T.slide0, T.slide0 + 1.45, T.slide0 + 2.75].forEach((t, i) => {
        k.play('paper', t, { dur: 0.48, gain: 1.05, pan: (i - 1) * 0.3 });
        k.play('thud', t + 0.05, { gain: 0.82, f: 108 - i * 8, pan: (i - 1) * 0.3 });
        ev(t, 'paper', `mapa histórico ${i + 1} desliza e assenta em transparência`, { som: 'sint' });
      });

      k.play('thud', T.converge, { gain: 1.25, f: 68 }); k.play('stamp', T.converge, { gain: 0.68 }); k.play('ding', T.converge + 0.04, { gain: 0.48, f: 'E5' });
      ev(T.converge, 'thud', 'os três mapas convergem no mesmo ponto iluminado', { som: 'sint' });

      k.noise(T.resp1a, { dur: 2.0, color: 'brown', filter: 'lowpass', f: 380, a: 0.25, hold: 1.3, gain: 0.18, bus: 'amb' });
      k.play('thud', T.resp1a + 0.12, { gain: 0.78, f: 62 });
      ev(T.resp1a + 0.12, 'thud', 'respiro 2 três plantas alinhadas com ponto aceso', { som: 'sint' });

      // C22: transição para satélite -> varredura digital -> igreja / praça -> CRAVA no estacionamento -> [respiro 2] cruz piscando
      k.play('whoosh', J[0] - 0.22, { dur: 0.45, gain: 0.82 }); k.play('thud', J[0] - 0.18, { gain: 0.75, f: 92 });
      ev(J[0] - 0.22, 'whoosh', 'mapa antigo abre na vista aérea de Salvador', { som: 'sint' });

      k.play('whoosh', T.satScan, { dur: 0.48, gain: 0.78, top: 2200 }); k.play('thud', T.satScan, { gain: 0.76, f: 102 });
      ev(T.satScan, 'whoosh', 'transição digital suave para imagem de satélite atual', { som: 'sint' });

      k.play('tock', T.church, { gain: 0.82, f: 560, pan: -0.35 }); k.play('thud', T.church, { gain: 0.65, f: 120 });
      ev(T.church, 'tock', 'marcador passa sobre igreja sem parar', { som: 'sint' });
      k.play('tock', T.plaza, { gain: 0.82, f: 620, pan: 0.35 }); k.play('thud', T.plaza, { gain: 0.65, f: 124 });
      ev(T.plaza, 'tock', 'marcador passa sobre praça sem parar', { som: 'sint' });

      k.play('impact', T.caiu, { gain: 1.25 }); k.play('thud', T.caiu, { gain: 1.32, f: 64 }); k.play('stamp', T.caiu, { gain: 0.85 });
      ev(T.caiu, 'impact', 'ponto crava exatamente no estacionamento da Pupileira', { som: 'sint' });

      // Pulsos suaves da cruz piscando no [respiro 2] (31.63–33.63 s)
      [T.resp2a + 0.05, T.resp2a + 0.95].forEach((t) => { k.play('thud', t, { gain: 0.88, f: 62 }); k.play('ding', t + 0.03, { gain: 0.32, f: 'D5' }); });
      ev(T.resp2a + 0.05, 'thud', 'respiro 2 cruz antiga piscando sobre o asfalto do estacionamento', { som: 'sint' });

      // C23: transição para mesa -> brasão Santa Casa -> caneta assinando -> documento Iphan -> carimbo oficial -> [respiro 2]
      k.play('whoosh', J[1] - 0.22, { dur: 0.45, gain: 0.80 }); k.play('thud', J[1] - 0.18, { gain: 0.74, f: 88 });
      ev(J[1] - 0.22, 'whoosh', 'transição para mesa de autorizações ao lado da planta', { som: 'sint' });

      k.play('paper', T.scCrest, { dur: 0.48, gain: 0.98 }); k.play('thud', T.scCrest, { gain: 0.72, f: 112 });
      ev(T.scCrest, 'paper', 'documento da Santa Casa com brasão em destaque', { som: 'sint' });

      k.play('stroke', T.sign0, { dur: 0.52, material: 'pen', gain: 1.25 }); k.play('thud', T.sign0, { gain: 0.72, f: 118 });
      ev(T.sign0, 'stroke', 'caneta tinteiro assina autorização da Santa Casa', { som: 'sint' });
      k.play('stroke', T.sign0 + 1.05, { dur: 0.48, material: 'pen', gain: 1.1 }); k.play('thud', T.sign0 + 1.05, { gain: 0.65, f: 122 });
      ev(T.sign0 + 1.05, 'stroke', 'assinatura finalizada na autorização da Santa Casa', { som: 'sint' });

      k.play('paper', T.doc2, { dur: 0.50, gain: 1.05 }); k.play('thud', T.doc2 + 0.05, { gain: 0.76, f: 114 });
      ev(T.doc2, 'paper', 'documento oficial do Iphan desliza sobre a mesa', { som: 'sint' });

      k.play('stamp', T.stamp, { gain: 1.32 }); k.play('thud', T.stamp, { gain: 1.22, f: 82 });
      ev(T.stamp, 'stamp', 'carimbo oficial do Iphan bate liberando a escavação', { som: 'sint' });

      k.noise(T.resp3a, { dur: 2.0, color: 'brown', filter: 'lowpass', f: 380, a: 0.25, hold: 1.3, gain: 0.18, bus: 'amb' });
      k.play('paper', T.resp3a + 0.18, { dur: 0.55, gain: 0.85 }); k.play('thud', T.resp3a + 0.18, { gain: 0.65, f: 84 });
      ev(T.resp3a + 0.18, 'paper', 'respiro 2 carimbo do Iphan sobre autorização ao lado da planta', { som: 'sint' });

      // C24 Rehook: cruz atravessa papel -> trovão distante e chuva pesada no asfalto encharcado!
      k.play('thud', T.crossProj, { gain: 1.10, f: 66 }); k.play('whoosh', T.crossProj, { dur: 0.50, gain: 0.75 });
      ev(T.crossProj, 'thud', 'marca da cruz projeta sobre o documento preparando a tempestade', { som: 'sint' });

      k.play('impact', T.rainCut - 0.15, { gain: 1.28 }); k.play('thud', T.rainCut - 0.15, { gain: 1.30, f: 52 });
      ev(T.rainCut - 0.15, 'impact', 'trovão distante e chuva forte caindo sobre o asfalto do estacionamento', { som: 'distant low thunder rumble followed by sudden heavy rain pouring onto wet asphalt', som_dur: 3.9, som_ganho: 2.8 });
    },
  };
})());
