// Cartum sobre mapa — base aprovada (15 s "Berlim 1936", revisor 9,0, usuário ≥ 7 em 2026-12-03). Prompt: studio/estilos/cartum/prompt.md.
// Mapa em aquarela (Natural Earth, domínio público) desenhado em canvas; bonecos de feltro/papel recortados por código.
(function (root) {
  const DUR = 16;
  // tempos das palavras no vídeo (words.json + 0,4 s de entrada da voz)
  const Wd = { julho: 0.4, seis: 2.41, brasil: 3.3, olimpiadas: 4.02, hitler: 4.9, duas: 5.5, delegacoes: 5.76, rivais: 6.38,
    presidente: 7.5, negou: 8.3, passaporte: 8.76, olimpico: 9.42, atletas: 10.1, outra: 10.8, maioria: 11.8, nao: 12.46,
    embarcou: 12.8, dia: 13.44, dois: 13.68, como: 14.22, marcado: 14.74 };
  const SC = { S1: 0, S2: 3, S3: 6.5, S4: 10 };

  // ---------------------------------------------------------------- tempos das ações (uma fonte só: imagem e som)
  const T = {
    card: 0.4, cardLand: 0.82, cardOut: 3.0,
    letters: Wd.brasil - 0.25, rioPin: 3.95,
    cbd: Wd.duas, cob: Wd.delegacoes, look: Wd.rivais, lookBack: 6.95,
    passUp: Wd.presidente, passDown: 7.95, stampAt: Wd.negou, passShow: Wd.passaporte, passOut: 9.85,
    athletes: Wd.atletas, draw0: 10.75, boat0: 11.0, cal: 11.8, flip: Wd.dia,
  };

  // eventos de som: t, kind (fx_check), reason, nota, [som do kit, opções]
  const EV = [];
  const ev = (t, kind, reason, note, snd, o) => { o = o || {}; if (kind !== 'impact' && kind !== 'stroke') o.gain = (o.gain || 1) * 2.4; EV.push({ t: +t.toFixed(3), kind, reason, note, snd, o }); };
  ev(T.card, 'paper', 'word:Julho', 'cartão de data desliza e cai', 'paper', { dur: 0.4, gain: 1.3, pan: -0.5 });
  ev(T.cardLand + 0.02, 'tape', 'scene:S1@0.84', 'fita crepe prende o cartão', 'tape', { dur: 0.35, gain: 1.2, pan: -0.5 });
  ev(T.letters + 0.14, 'paper', 'word:Brasil', 'letreiro BRASIL assenta no mapa (um som só)', 'paper', { dur: 0.55, gain: 1.6, pan: -0.1 });
  ev(T.rioPin + 0.3, 'pin', 'scene:S2@1.25', 'alfinete entra no Rio', 'click', { gain: 1.1, f: 2400 });
  ev(T.cbd + 0.42, 'thud', 'scene:S2@2.92', 'cartola CBD cai no mapa (feltro)', 'slap', { gain: 0.9, pan: -0.25 });
  ev(T.cob + 0.42, 'thud', 'scene:S2@3.18', 'cartola COB cai no mapa (feltro)', 'slap', { gain: 0.9, pan: 0.2 });
  ev(T.look + 0.02, 'pop', 'word:rivais', 'cabeças viram, balão !! estoura', 'pop', { gain: 1.4, f: 520 });
  ev(T.look + 0.28, 'hmpf', 'scene:S2@3.66', 'hmpf de foley dos cartolas', 'hmpf', { gain: 1 });
  ev(T.passUp, 'paper', 'word:presidente', 'passaporte levanta do mapa', 'paper', { dur: 0.35, gain: 1.2, pan: 0.2 });
  ev(T.stampAt, 'impact', 'word:negou', 'carimbo NEGADO bate (maior batida)', 'stamp', { gain: 1.6 });
  ev(T.passShow, 'paper', 'word:passaporte', 'passaporte carimbado se inclina para a câmera', 'paper', { dur: 0.3, gain: 0.9, pan: 0.2 });
  ev(T.passOut, 'swish', 'scene:S3@3.35', 'passaporte puxado para fora', 'swish', { gain: 2.2, pan: 0.5 });
  ev(T.athletes + 0.5, 'pop', 'scene:S4@0.6', 'grupo de atletas assenta no cais (um som só)', 'tock', { f: 470, gain: 1.8, pan: -0.25 });
  ev(T.draw0, 'stroke', 'scene:S4@0.75', 'lápis vermelho risca a rota', 'stroke', { material: 'pencil', dur: 4.4, gain: 1.4 });
  ev(T.boat0, 'paper', 'scene:S4@1', 'barquinho de papel parte do cais', 'paper', { dur: 0.3, gain: 0.8 });
  ev(T.cal, 'paper', 'scene:S4@1.8', 'mini-calendário cai no canto', 'paper', { dur: 0.3, gain: 1.1, pan: -0.5 });
  ev(T.cal + 0.4, 'tape', 'scene:S4@2.2', 'fita prende o calendário', 'tape', { dur: 0.3, gain: 6.5, pan: -0.3 });
  ev(T.flip, 'paper', 'word:dia', 'folha 1 JUL vira', 'paper', { dur: 0.25, gain: 1.2, pan: -0.5 });
  ev(T.flip + 0.24, 'tock', 'word:dois', 'aparece 2 JUL', 'tock', { f: 700, gain: 2.8, pan: -0.5 });
  root.CARTUM_EV = EV;
  root.CARTUM_SC = SC;
  if (typeof document === 'undefined') return; // node: só a lista de eventos

  const { THREE } = root;
  const PI = Math.PI;

  // ---------------------------------------------------------------- projeção
  const P = 37, LON0 = -95, LON1 = 58, LAT0 = -45, LAT1 = 74;
  const MW = (LON1 - LON0) * P, MH = (LAT1 - LAT0) * P;
  const mpx = (lon, lat) => [(lon - LON0) * P, (LAT1 - lat) * P];
  const wx = (lon) => (lon + 30) * 0.1, wz = (lat) => -(lat - 10) * 0.1;
  const W3 = (lon, lat) => [wx(lon), wz(lat)];
  const MAPW = (LON1 - LON0) * 0.1, MAPD = (LAT1 - LAT0) * 0.1, MAPCX = (wx(LON0) + wx(LON1)) / 2, MAPCZ = (wz(LAT0) + wz(LAT1)) / 2;

  const INK = '#1f1a17', BROWN = '#4a3524';

  // textura de feltro (ruído fino) usada como padrão nos recortes
  function feltCanvas() {
    const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'), r = K.rng('felt');
    const id = x.createImageData(256, 256);
    for (let i = 0; i < 256 * 256; i++) { const v = 128 + (r() - 0.5) * 70; id.data[i * 4] = id.data[i * 4 + 1] = id.data[i * 4 + 2] = v; id.data[i * 4 + 3] = 255; }
    x.putImageData(id, 0, 0);
    x.globalAlpha = 0.35; x.lineWidth = 1;
    for (let i = 0; i < 900; i++) { const a = r() * PI * 2, l = 3 + r() * 8, px = r() * 256, py = r() * 256; x.strokeStyle = r() < 0.5 ? '#fff' : '#000'; x.beginPath(); x.moveTo(px, py); x.lineTo(px + Math.cos(a) * l, py + Math.sin(a) * l); x.stroke(); }
    return c;
  }

  root.STYLES = [{
    id: 'cartum-mapa', name: 'Cartum sobre mapa', duration: DUR,
    fonts: ['400 100px "IM FELL English SC"', '700 100px "Old Standard TT"', '400 100px "Lilita One"'],
    render: { samples: 24, fov: 35, tone: 'neutral', bloom: 0.06, bloomThreshold: 1.4, vignette: 0.1, grain: 0.03, background: '#2a1d14', shutter: 0.5, shutterAt: (t) => 0.5 - 0.38 * Math.min(1, Math.max(0, (t - 12.55) / 0.2)) * (1 - Math.min(1, Math.max(0, (t - 13.9) / 0.4))), exposure: 1.6, saturation: 0.92, contrast: 1.02, lift: 0.01, near: 0.02, far: 120 },

    async build(S) {
      const { scene, camera } = S;
      const geo = await (await fetch('./geo.json')).json();
      const nz = K.noise(7);
      const FELT = feltCanvas();

      // ---------------------------------------------------------------- mapa em aquarela
      const ringPath = (rings) => { const p = new Path2D(); for (const ring of rings) { ring.forEach(([lo, la], i) => { const [x, y] = mpx(lo, la); i ? p.lineTo(x, y) : p.moveTo(x, y); }); p.closePath(); } return p; };
      const paths = {}; for (const k in geo) paths[k] = ringPath(geo[k]);
      const allLand = new Path2D(); for (const k in paths) allLand.addPath(paths[k]);
      const off = (w = MW, h = MH) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
      const mottle = (() => { const [c, x] = off(270, 226); const id = x.createImageData(270, 226); for (let j = 0; j < 226; j++) for (let i = 0; i < 270; i++) { const v = 128 + nz.fbm(i * 0.05, j * 0.05, 1.3, 4) * 85; const k = (j * 270 + i) * 4; id.data[k] = id.data[k + 1] = id.data[k + 2] = Math.max(0, Math.min(255, v)); id.data[k + 3] = 255; } x.putImageData(id, 0, 0); return c; })();

      const mapTex = K.canvasTex(MW, MH, (x) => {
        // papel creme manchado
        x.fillStyle = '#efe6d2'; x.fillRect(0, 0, MW, MH);
        x.globalCompositeOperation = 'overlay'; x.globalAlpha = 0.035; x.imageSmoothingEnabled = true; x.drawImage(mottle, 0, 0, MW, MH);
        x.globalCompositeOperation = 'source-over'; x.globalAlpha = 1;
        // oceano azul-papel
        { const [c, o] = off(); const og = o.createLinearGradient(0, 0, MW, MH); og.addColorStop(0, '#8aaecb'); og.addColorStop(1, '#80a5c2'); o.fillStyle = og; o.fillRect(0, 0, MW, MH);
          o.globalCompositeOperation = 'destination-out'; o.filter = 'blur(4px)'; o.fill(allLand); o.filter = 'none';
          x.globalAlpha = 0.88; x.drawImage(c, 0, 0); x.globalAlpha = 1; }
        // hachura paralela junto à costa
        { const [pc, po] = off(16, 7); po.strokeStyle = '#6f8288'; po.lineWidth = 1.1; po.beginPath(); po.moveTo(0, 3.5); po.lineTo(16, 3.5); po.stroke();
          for (const [lw, a] of [[30, 0.35]]) {
            const [c, o] = off(); o.strokeStyle = '#000'; o.lineWidth = lw; o.lineJoin = 'round'; o.stroke(allLand);
            o.globalCompositeOperation = 'destination-out'; o.fill(allLand);
            o.globalCompositeOperation = 'source-in'; o.fillStyle = o.createPattern(pc, 'repeat'); o.fillRect(0, 0, MW, MH);
            x.globalAlpha = a; x.drawImage(c, 0, 0); x.globalAlpha = 1;
          } }
        // lavagens de aquarela por região
        const COL = { SA: ['#ead2a4', '#b48f58'], NA: ['#e6dab4', '#a8946a'], AF: ['#e8c7bb', '#b07a6a'], EU: ['#e2cfd0', '#9b7a80'], BR: ['#cdd6b0', '#7e8c62'] };
        for (const k of ['SA', 'NA', 'AF', 'EU', 'BR']) {
          const [c, o] = off(), p = paths[k];
          o.fillStyle = COL[k][0];
          o.globalAlpha = 0.28; o.filter = 'blur(9px)'; o.fill(p); // tinta que escorre além da linha
          o.globalAlpha = 1; o.filter = 'blur(2.5px)'; o.fill(p);
          o.globalCompositeOperation = 'source-atop';
          o.globalAlpha = 0.6; o.strokeStyle = COL[k][1]; o.lineWidth = 9; o.filter = 'blur(5px)'; o.stroke(p); // borda que seca mais escura
          o.filter = 'none'; o.globalAlpha = 0.07; o.globalCompositeOperation = 'multiply'; o.drawImage(mottle, k.length * 13, 0, MW * 1.1, MH * 1.1);
          x.globalCompositeOperation = 'multiply'; x.drawImage(c, 0, 0); x.globalCompositeOperation = 'source-over';
        }
        // traço de costa a tinta
        x.strokeStyle = '#5a4532'; x.globalAlpha = 0.7; x.lineWidth = 2.2; x.lineJoin = 'round'; x.stroke(allLand);
        x.globalAlpha = 0.85; x.lineWidth = 3.2; x.stroke(paths.BR); x.globalAlpha = 1;
        // graticula
        x.strokeStyle = '#6b5a45'; x.globalAlpha = 0.16; x.lineWidth = 1.5; x.setLineDash([10, 8]);
        for (let lo = -90; lo <= LON1; lo += 10) { x.beginPath(); x.moveTo(...mpx(lo, LAT1)); x.lineTo(...mpx(lo, LAT0)); x.stroke(); }
        for (let la = -40; la <= 70; la += 10) { x.beginPath(); x.moveTo(...mpx(LON0, la)); x.lineTo(...mpx(LON1, la)); x.stroke(); }
        x.setLineDash([]); x.globalAlpha = 1;
        // Equador mais marcado
        x.strokeStyle = '#7a5a3a'; x.globalAlpha = 0.35; x.lineWidth = 2.5; x.beginPath(); x.moveTo(...mpx(LON0, 0)); x.lineTo(...mpx(LON1, 0)); x.stroke(); x.globalAlpha = 1;
        // rosa dos ventos a tinta
        { const [cx, cy] = mpx(-12, -27), R = 230; x.save(); x.translate(cx, cy); x.strokeStyle = BROWN; x.fillStyle = BROWN; x.globalAlpha = 0.8;
          x.lineWidth = 3; x.beginPath(); x.arc(0, 0, R * 0.78, 0, PI * 2); x.stroke(); x.lineWidth = 1.5; x.beginPath(); x.arc(0, 0, R * 0.7, 0, PI * 2); x.stroke();
          for (let i = 0; i < 64; i++) { const a = i / 64 * PI * 2, l = i % 8 ? 0.74 : 0.66; x.beginPath(); x.moveTo(Math.cos(a) * R * 0.7, Math.sin(a) * R * 0.7); x.lineTo(Math.cos(a) * R * l, Math.sin(a) * R * l); x.stroke(); }
          for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2 - PI / 2, L = i % 2 ? R * 0.45 : R, w = i % 2 ? 0.16 : 0.13;
            for (const s of [1, -1]) { x.beginPath(); x.moveTo(0, 0); x.lineTo(Math.cos(a) * L, Math.sin(a) * L); x.lineTo(Math.cos(a + s * w * 2.4) * L * 0.22, Math.sin(a + s * w * 2.4) * L * 0.22); x.closePath();
              if (s > 0) x.fill(); else { x.fillStyle = '#efe4cc'; x.fill(); x.fillStyle = BROWN; x.lineWidth = 2; x.stroke(); } } }
          x.font = '400 70px "IM FELL English SC"'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('N', 0, -R - 45); x.fillText('S', 0, R + 45); x.fillText('L', R + 45, 0); x.fillText('O', -R - 45, 0);
          x.restore(); }
        // barra de escala
        { const [sx, sy] = mpx(-24, -39); x.save(); x.translate(sx, sy); x.fillStyle = BROWN; x.strokeStyle = BROWN; x.lineWidth = 2.5; x.globalAlpha = 0.8;
          for (let i = 0; i < 5; i++) { x.strokeRect(i * 90, 0, 90, 18); if (i % 2 === 0) x.fillRect(i * 90, 0, 90, 18); }
          x.font = '400 38px "IM FELL English SC"'; x.textAlign = 'center'; ['0', '500', '1000', '1500', '2000', '2500'].forEach((s, i) => x.fillText(s, i * 90, -18)); x.fillText('L É G U A S', 225, 60); x.restore(); }
        // pontos do Rio e de Berlim
        for (const [lo, la] of [[-43.2, -22.9], [13.4, 52.5]]) { const [px, py] = mpx(lo, la); x.fillStyle = '#3a2618'; x.beginPath(); x.arc(px, py, 9, 0, PI * 2); x.fill(); x.strokeStyle = '#3a2618'; x.lineWidth = 3; x.beginPath(); x.arc(px, py, 17, 0, PI * 2); x.stroke(); }
        // borda do papel um pouco mais escura (envelhecida)
        const g = x.createLinearGradient(0, 0, 0, 60); g.addColorStop(0, 'rgba(150,115,70,0.18)'); g.addColorStop(1, 'rgba(120,90,50,0)');
        x.fillStyle = g; x.fillRect(0, 0, MW, 60); x.save(); x.translate(0, MH); x.scale(1, -1); x.fillRect(0, 0, MW, 60); x.restore();
        x.save(); x.rotate(-PI / 2); x.translate(-MH, 0); x.fillRect(0, 0, MH, 60); x.restore();
        x.save(); x.translate(MW, 0); x.rotate(PI / 2); x.fillRect(0, 0, MH, 60); x.restore();
      });
      const fiber = K.canvasTex(512, 512, (x) => { const id = x.createImageData(512, 512), r = K.rng('fib'); for (let j = 0; j < 512; j++) for (let i = 0; i < 512; i++) { const v = 128 + (r() - 0.5) * 40; const k = (j * 512 + i) * 4; id.data[k] = id.data[k + 1] = id.data[k + 2] = v; id.data[k + 3] = 255; } x.putImageData(id, 0, 0);
        x.globalAlpha = 0.25; for (let i = 0; i < 1500; i++) { const a = r() * PI, l = 4 + r() * 14, px = r() * 512, py = r() * 512; x.strokeStyle = r() < 0.5 ? '#fff' : '#000'; x.beginPath(); x.moveTo(px, py); x.lineTo(px + Math.cos(a) * l, py + Math.sin(a) * l); x.stroke(); } }, { repeat: [30, 25], data: true });
      const edgeMat = new THREE.MeshStandardMaterial({ color: '#efe5cf', roughness: 0.95 });
      const mapMat = new THREE.MeshStandardMaterial({ map: mapTex, roughness: 0.92, bumpMap: fiber, bumpScale: 0.12 });
      const mapMesh = new THREE.Mesh(new THREE.BoxGeometry(MAPW, 0.004, MAPD), [edgeMat, edgeMat, mapMat, edgeMat, edgeMat, edgeMat]);
      mapMesh.position.set(MAPCX, -0.002, MAPCZ); mapMesh.receiveShadow = true; mapMesh.castShadow = true; scene.add(mapMesh);

      // mesa de madeira escura + papéis espalhados
      const wood = K.canvasTex(1024, 1024, (x) => { x.fillStyle = '#3b2617'; x.fillRect(0, 0, 1024, 1024); const r = K.rng('wood');
        for (let j = 0; j < 1024; j += 2) { const v = nz.fbm(0.3, j * 0.012, 2, 4); x.fillStyle = `rgba(${v > 0 ? '90,58,32' : '20,12,6'},${Math.min(0.5, Math.abs(v) * 1.4)})`; x.fillRect(0, j, 1024, 2); }
        for (let i = 0; i < 70; i++) { x.strokeStyle = `rgba(15,8,4,${0.15 + r() * 0.2})`; x.lineWidth = 1 + r() * 2; const y = r() * 1024; x.beginPath(); x.moveTo(0, y); for (let px = 0; px <= 1024; px += 32) x.lineTo(px, y + Math.sin(px * 0.006 + i) * 6 + nz.n2(px * 0.01, i) * 10); x.stroke(); } }, { repeat: [10, 10] });
      const table = new THREE.Mesh(new THREE.PlaneGeometry(90, 90), new THREE.MeshStandardMaterial({ map: wood, roughness: 0.55, color: '#7a6450' }));
      table.rotation.x = -PI / 2; table.position.y = -0.0045; table.receiveShadow = true; scene.add(table);
      { const r = K.rng('sheets');
        const sheetTex = K.canvasTex(512, 680, (x) => { x.fillStyle = '#e8dcc0'; x.fillRect(0, 0, 512, 680); x.globalAlpha = 0.3; x.globalCompositeOperation = 'multiply'; x.drawImage(mottle, 0, 0, 512, 680); x.globalCompositeOperation = 'source-over'; x.globalAlpha = 0.25; x.strokeStyle = '#5a4532'; x.lineWidth = 2;
          for (let y = 90; y < 640; y += 34) { x.beginPath(); x.moveTo(50, y); x.lineTo(50 + 300 + r() * 110, y); x.stroke(); } });
        const sm = new THREE.MeshStandardMaterial({ map: sheetTex, roughness: 0.95 });
        const spots = [[-7.4, -3], [-7.6, 2.5], [-7.2, 5.8], [-3, 6.4], [2.5, 6.3], [7.6, 4.2], [7.7, -1.5], [7.3, -5.6], [2, -6.6], [-4, -6.5]];
        for (const [x, z] of spots) { const m = new THREE.Mesh(new THREE.BoxGeometry(2.2 + r() * 0.6, 0.003, 2.9 + r() * 0.5), [edgeMat, edgeMat, sm, edgeMat, edgeMat, edgeMat]); m.position.set(x, -0.0042 + r() * 0.0003 - 0.0015, z); m.rotation.y = r.range(-0.6, 0.6); m.receiveShadow = m.castShadow = true; scene.add(m); } }

      // ---------------------------------------------------------------- recortes de feltro/papel
      const RES = 1100, PAD = 10;
      const lw = (px) => px / RES;
      function cut(wu, hu, draw, o = {}) {
        const ax = o.ax == null ? 0.5 : o.ax, ay = o.ay || 0;
        const w = Math.ceil(wu * RES) + PAD * 2, h = Math.ceil(hu * RES) + PAD * 2;
        const tex = K.canvasTex(w, h, (c) => {
          c.setTransform(RES, 0, 0, -RES, PAD + wu * ax * RES, PAD + hu * (1 - ay) * RES); // unidades do mundo, y para cima, origem no pino
          c.lineJoin = 'round'; c.lineCap = 'round';
          draw(c);
        });
        const xc = (w / 2 - PAD - wu * ax * RES) / RES, yc = (PAD + hu * (1 - ay) * RES - h / 2) / RES;
        const g = new THREE.PlaneGeometry(w / RES, h / RES); g.translate(xc, yc, 0);
        const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ map: tex, alphaTest: 0.5, side: THREE.DoubleSide, roughness: 0.97 }));
        m.castShadow = true; m.receiveShadow = true; return m;
      }
      // preenche um caminho com cor + feltro + contorno
      function felt(c, path, color, o = {}) {
        c.fillStyle = color; c.fill(path);
        c.save(); c.clip(path); c.globalAlpha = o.felt == null ? 0.22 : o.felt; c.globalCompositeOperation = 'overlay';
        c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = c.createPattern(FELT, 'repeat'); c.fillRect(0, 0, 4000, 4000); c.restore();
        if (o.stroke !== false) { c.strokeStyle = INK; c.lineWidth = lw(o.lw || 5); c.stroke(path); }
      }
      const rr = (x, y, w, h, r) => { const p = new Path2D(); p.roundRect(x, y, w, h, r); return p; };
      const ell = (x, y, rx, ry, rot = 0) => { const p = new Path2D(); p.ellipse(x, y, rx, ry, rot, 0, PI * 2); return p; };
      const poly = (pts, close = true) => { const p = new Path2D(); pts.forEach(([x, y], i) => (i ? p.lineTo(x, y) : p.moveTo(x, y))); if (close) p.closePath(); return p; };
      const text = (c, s, x, y, font, color, rot = 0, spacing = 0) => { c.save(); c.translate(x, y); c.rotate(rot); c.scale(1 / RES, -1 / RES); c.font = font; c.letterSpacing = spacing + 'px'; c.fillStyle = color; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(s, 0, 0); c.restore(); };

      // ---------- cartola (genérico, faixa com a sigla)
      function cartola(o) {
        const g = new THREE.Group(), lean = new THREE.Group(); g.add(lean); lean.rotation.x = -0.32;
        const legs = cut(0.17, 0.15, (c) => {
          felt(c, poly([[-0.05, 0.13], [-0.055, 0.02], [-0.012, 0.02], [-0.004, 0.11], [0.004, 0.11], [0.012, 0.02], [0.055, 0.02], [0.05, 0.13]]), o.pants);
          felt(c, ell(-0.04, 0.016, 0.042, 0.017), '#1d1916'); felt(c, ell(0.04, 0.016, 0.042, 0.017), '#1d1916');
        }, { ay: 0 });
        lean.add(legs);
        const torso = cut(0.25, 0.19, (c) => {
          const body = new Path2D(); body.moveTo(-0.085, 0.0); body.lineTo(0.085, 0.0); body.bezierCurveTo(0.1, 0.07, 0.11, 0.14, 0.075, 0.17); body.lineTo(-0.075, 0.17); body.bezierCurveTo(-0.11, 0.14, -0.1, 0.07, -0.085, 0); body.closePath();
          felt(c, body, o.suit);
          felt(c, poly([[-0.032, 0.17], [0.032, 0.17], [0, 0.09]]), '#f1ebdd', { lw: 4 });
          felt(c, poly([[-0.008, 0.16], [0.008, 0.16], [0.012, 0.11], [0, 0.085], [-0.012, 0.11]]), o.tie, { lw: 3 });
          // faixa diagonal com a sigla
          c.save(); c.clip(body);
          const sash = poly([[-0.11, 0.17], [-0.06, 0.18], [0.12, 0.03], [0.07, 0.0]]); felt(c, sash, o.sash, { lw: 4 });
          c.restore();
          text(c, o.label, 0.036, 0.058, '700 62px "Old Standard TT"', '#1d1610', -0.72, 2);
          c.fillStyle = INK; for (const y of [0.04, 0.065]) { c.beginPath(); c.arc(-0.028, y, 0.005, 0, PI * 2); c.fill(); }
        });
        torso.position.set(0, 0.115, 0.002); lean.add(torso);
        // braços cruzados (uma peça)
        const arms = cut(0.24, 0.07, (c) => {
          // antebraço de baixo (mão direita sobe ao cotovelo esquerdo), depois o de cima cruzando em diagonal
          c.save(); c.rotate(0.32); felt(c, rr(-0.088, -0.017, 0.176, 0.034, 0.017), o.suit); felt(c, ell(-0.074, 0.0, 0.017, 0.016), '#e2c2a0', { lw: 4 }); c.restore();
          c.save(); c.rotate(-0.32); felt(c, rr(-0.088, -0.017, 0.176, 0.034, 0.017), o.suit);
          c.strokeStyle = INK; c.lineWidth = lw(3); c.beginPath(); c.moveTo(-0.05, -0.017); c.lineTo(-0.05, 0.017); c.stroke(); // punho
          felt(c, ell(0.074, 0.0, 0.017, 0.016), '#e2c2a0', { lw: 4 }); c.restore();
        });
        arms.position.set(0, 0.252, 0.006); lean.add(arms);
        // cabeça: pino no pescoço; texturas por direção e expressão
        const headPivot = new THREE.Group(); headPivot.position.set(0, 0.278, 0.008); lean.add(headPivot);
        const heads = {};
        const mkHead = (dir, expr) => cut(0.21, 0.2, (c) => {
          felt(c, rr(-0.022, -0.004, 0.044, 0.03, 0.01), '#d6b391', { lw: 4 }); // pescoço
          felt(c, ell(-dir * 0.07, 0.085, 0.017, 0.024), '#dcb896', { lw: 4 }); // orelha
          felt(c, ell(0, 0.085, 0.082, 0.078), '#e6c6a3');
          // nariz para o lado em que olha
          felt(c, ell(dir * 0.06, 0.078, 0.026, 0.02, dir * 0.3), '#dcae8a', { lw: 4 });
          // olhos
          const ex = [dir * 0.012, dir * 0.048]; c.fillStyle = INK;
          for (const x of ex) { if (expr === 'smug') { c.lineWidth = lw(5); c.beginPath(); c.moveTo(x - 0.011, 0.1); c.quadraticCurveTo(x, 0.094, x + 0.011, 0.1); c.strokeStyle = INK; c.stroke(); } else { c.beginPath(); c.ellipse(x + dir * 0.003, 0.098, 0.0075, 0.0095, 0, 0, PI * 2); c.fill(); } }
          // sobrancelhas (a expressão)
          c.strokeStyle = INK; c.lineWidth = lw(9);
          for (const [i, x] of ex.entries()) { c.beginPath();
            if (expr === 'angry') { const inner = (i === 1) === (dir > 0) ? 1 : -1; const xi = x + (inner * 0.014), xo = x - inner * 0.014; c.moveTo(xo, 0.128); c.lineTo(xi, 0.114); }
            else if (expr === 'smug') { c.moveTo(x - 0.014, 0.12); c.quadraticCurveTo(x, 0.135, x + 0.014, 0.125); }
            else { c.moveTo(x - 0.014, 0.121); c.lineTo(x + 0.014, 0.117); }
            c.stroke(); }
          // bigode / boca
          if (o.mustache) { felt(c, new Path2D(`M ${dir * 0.012} 0.052 Q ${dir * 0.04} 0.068 ${dir * 0.074} 0.05 Q ${dir * 0.045} 0.046 ${dir * 0.012} 0.052 Z`), '#5c4c3f', { lw: 3 }); }
          c.lineWidth = lw(5); c.beginPath();
          if (expr === 'angry') { c.moveTo(dir * 0.02, 0.036); c.quadraticCurveTo(dir * 0.04, 0.046, dir * 0.06, 0.036); }
          else if (expr === 'smug') { c.moveTo(dir * 0.018, 0.04); c.quadraticCurveTo(dir * 0.04, 0.03, dir * 0.062, 0.044); }
          else { c.moveTo(dir * 0.022, 0.038); c.lineTo(dir * 0.058, 0.038); }
          c.stroke();
          // queixo / bochecha
          c.globalAlpha = 0.25; c.fillStyle = '#c0705a'; c.beginPath(); c.arc(dir * 0.035, 0.06, 0.014, 0, PI * 2); c.fill(); c.globalAlpha = 1;
          // cabelo nas laterais
          felt(c, new Path2D(`M ${-dir * 0.082} 0.1 Q ${-dir * 0.09} 0.14 ${-dir * 0.06} 0.15 L ${-dir * 0.05} 0.13 Q ${-dir * 0.07} 0.12 ${-dir * 0.072} 0.095 Z`), o.hair, { lw: 3 });
        });
        for (const [k, d, e] of o.heads) { const m = mkHead(d, e); m.visible = false; headPivot.add(m); heads[k] = m; }
        const hat = cut(0.2, 0.15, (c) => {
          felt(c, rr(-0.085, 0, 0.17, 0.02, 0.01), '#1b1918');
          felt(c, poly([[-0.056, 0.012], [-0.062, 0.12], [0.062, 0.12], [0.056, 0.012]]), '#211e1c');
          felt(c, rr(-0.058, 0.02, 0.116, 0.02, 0.003), o.band, { lw: 3 });
        });
        hat.position.set(0, 0.148, 0.002); headPivot.add(hat);
        // verso (de costas): casaco com costura, faixa só como alça diagonal, nuca, chapéu por trás; braços escondidos
        const back = new THREE.Group(); back.rotation.y = PI; back.visible = false; lean.add(back);
        const bTorso = cut(0.25, 0.19, (c) => {
          const body = new Path2D(); body.moveTo(-0.085, 0.0); body.lineTo(0.085, 0.0); body.bezierCurveTo(0.1, 0.07, 0.11, 0.14, 0.075, 0.17); body.lineTo(-0.075, 0.17); body.bezierCurveTo(-0.11, 0.14, -0.1, 0.07, -0.085, 0); body.closePath();
          felt(c, body, o.suit);
          c.save(); c.clip(body); felt(c, poly([[0.11, 0.17], [0.075, 0.18], [-0.12, 0.03], [-0.09, 0.005]]), o.sash, { lw: 4 }); c.restore();
          c.strokeStyle = INK; c.lineWidth = lw(4); c.beginPath(); c.moveTo(0, 0.0); c.lineTo(0, 0.05); c.stroke(); // abertura do casaco
          c.lineWidth = lw(3); c.beginPath(); c.moveTo(-0.07, 0.165); c.quadraticCurveTo(0, 0.15, 0.07, 0.165); c.stroke(); // gola
          felt(c, rr(-0.03, 0.155, 0.06, 0.018, 0.008), '#f1ebdd', { lw: 3 }); // colarinho
          // cotovelos dos braços cruzados aparecendo dos lados
          felt(c, ell(-0.098, 0.11, 0.018, 0.03), o.suit, { lw: 4 }); felt(c, ell(0.098, 0.11, 0.018, 0.03), o.suit, { lw: 4 });
        });
        bTorso.position.set(0, 0.115, 0.002); back.add(bTorso);
        const bHeadPivot = new THREE.Group(); bHeadPivot.position.set(0, 0.278, 0.008); back.add(bHeadPivot);
        const bHead = cut(0.21, 0.2, (c) => {
          felt(c, rr(-0.022, -0.004, 0.044, 0.03, 0.01), '#d6b391', { lw: 4 });
          felt(c, ell(-0.08, 0.085, 0.017, 0.024), '#dcb896', { lw: 4 }); felt(c, ell(0.08, 0.085, 0.017, 0.024), '#dcb896', { lw: 4 });
          felt(c, ell(0, 0.085, 0.082, 0.078), '#e6c6a3');
          felt(c, new Path2D('M -0.08 0.1 Q -0.085 0.03 0 0.022 Q 0.085 0.03 0.08 0.1 Q 0.08 0.15 0 0.155 Q -0.08 0.15 -0.08 0.1 Z'), o.hair, { lw: 4 }); // cabelo da nuca
          c.strokeStyle = INK; c.lineWidth = lw(3); c.beginPath(); c.moveTo(-0.03, 0.04); c.quadraticCurveTo(0, 0.03, 0.03, 0.04); c.stroke();
        });
        bHeadPivot.add(bHead);
        const bHat = cut(0.2, 0.15, (c) => {
          felt(c, rr(-0.085, 0, 0.17, 0.02, 0.01), '#1b1918');
          felt(c, poly([[-0.056, 0.012], [-0.062, 0.12], [0.062, 0.12], [0.056, 0.012]]), '#211e1c');
          felt(c, rr(-0.058, 0.02, 0.116, 0.02, 0.003), o.band, { lw: 3 });
          c.strokeStyle = INK; c.lineWidth = lw(3); c.beginPath(); c.moveTo(0.03, 0.02); c.lineTo(0.03, 0.04); c.stroke(); // laço da fita atrás
        });
        bHat.position.set(0, 0.148, 0.002); bHeadPivot.add(bHat);
        g.userData = { lean, legs, torso, arms, headPivot, heads, hat, back, bHeadPivot };
        return g;
      }
      const cbd = cartola({ label: 'CBD', suit: '#3f4a40', pants: '#2f352f', tie: '#7a3b30', sash: '#a6b486', hair: '#8c8a84', band: '#5c6b4c', mustache: true,
        heads: [['away', -1, 'smug'], ['look', 1, 'angry']] });
      const cob = cartola({ label: 'COB', suit: '#3b3535', pants: '#2a2626', tie: '#2f3b55', sash: '#c08066', hair: '#2f2620', band: '#7a3d33', mustache: false,
        heads: [['away', 1, 'smug'], ['look', -1, 'angry'], ['stern', 1, 'stern']] });
      const CBD_P = [-1.96, 2.97], COB_P = [-1.6, 2.97];
      cbd.position.set(CBD_P[0], 0, CBD_P[1]); cob.position.set(COB_P[0], 0, COB_P[1]);
      scene.add(cbd, cob);
      // braço erguido do COB (segura o carimbo)
      // braços do COB: marionete com ombro e cotovelo (braço + antebraço, pino no cotovelo, sem esticar)
      const AL1 = 0.12, AL2 = 0.12;
      const mkArm = (sx) => {
        const sh = new THREE.Group(); sh.position.set(sx * 0.098, 0.245, 0.012); cob.userData.lean.add(sh);
        const upper = cut(0.15, 0.06, (c) => { felt(c, rr(-0.016, -0.02, AL1 + 0.03, 0.04, 0.02), '#3b3535'); }, { ax: 0.15, ay: 0.5 });
        const elbow = new THREE.Group(); elbow.position.set(AL1, 0, 0.003); upper.add(elbow);
        const fore = cut(0.17, 0.07, (c) => { felt(c, rr(-0.016, -0.018, AL2 + 0.004, 0.036, 0.018), '#3b3535');
          felt(c, rr(AL2 - 0.022, -0.02, 0.012, 0.04, 0.004), '#efe8da', { lw: 3 }); // punho da camisa
          felt(c, ell(AL2 + 0.006, 0, 0.024, 0.022), '#e2c2a0', { lw: 4 }); }, { ax: 0.12, ay: 0.5 });
        elbow.add(fore); sh.add(upper); sh.visible = false;
        return { sh, upper, fore, sx };
      };
      const armR = mkArm(1), armL = mkArm(-1);
      // IK de duas peças no plano do corpo; bend = lado para onde o cotovelo aponta
      const ik = (arm, wp, bend) => { cob.updateMatrixWorld(true); const lp = arm.sh.worldToLocal(wp.clone());
        const base = Math.atan2(lp.y, lp.x), d = Math.min(Math.hypot(lp.x, lp.y), AL1 + AL2 - 0.002);
        const a = Math.acos(K.clamp((AL1 * AL1 + d * d - AL2 * AL2) / (2 * AL1 * d), -1, 1)), g = Math.acos(K.clamp((AL1 * AL1 + AL2 * AL2 - d * d) / (2 * AL1 * AL2), -1, 1));
        arm.upper.rotation.z = base + bend * a; arm.fore.rotation.z = -bend * (PI - g); };
      // balão "!!"
      const balloon = cut(0.26, 0.2, (c) => {
        const p = new Path2D(); p.ellipse(0, 0.12, 0.11, 0.07, 0, 0, PI * 2); c.fillStyle = '#fbf8f0';
        const tail = poly([[-0.03, 0.07], [0.0, 0.0], [0.03, 0.07]]);
        c.fill(tail); c.fill(p); c.strokeStyle = '#111'; c.lineWidth = lw(6); c.stroke(p); c.stroke(tail);
        c.fillStyle = '#fbf8f0'; c.beginPath(); c.ellipse(0, 0.12, 0.106, 0.066, 0, 0, PI * 2); c.fill();
        text(c, '!!', 0, 0.118, '400 120px "Lilita One"', '#1a1a1a');
      }, { ay: 0 });
      const balloonG = new THREE.Group(); balloonG.position.set((CBD_P[0] + COB_P[0]) / 2, 0.0, CBD_P[1] - 0.02); balloonG.rotation.x = -0.32; scene.add(balloonG);
      const balloonPiv = new THREE.Group(); balloonPiv.position.set(0, 0.5, 0.02); balloonG.add(balloonPiv); balloonPiv.add(balloon);

      // ---------- passaporte de papel
      const PASS = [-1.49, 3.07], PW = 0.2, PD = 0.14;
      let stamped = false;
      const drawPass = (x, w, h) => {
        x.fillStyle = '#3e4b5e'; x.fillRect(0, 0, w, h);
        x.globalAlpha = 0.25; x.globalCompositeOperation = 'overlay'; x.fillStyle = x.createPattern(FELT, 'repeat'); x.fillRect(0, 0, w, h); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over';
        x.strokeStyle = '#c9b27a'; x.lineWidth = 6; x.strokeRect(22, 22, w - 44, h - 44); x.lineWidth = 2; x.strokeRect(34, 34, w - 68, h - 68);
        x.fillStyle = '#d8c48e'; x.textAlign = 'center'; x.textBaseline = 'middle';
        x.font = '700 58px "Old Standard TT"'; x.letterSpacing = '4px'; x.fillText('PASSAPORTE', w / 2, h * 0.3); x.fillText('OLÍMPICO', w / 2, h * 0.47);
        x.font = '400 40px "IM FELL English SC"'; x.letterSpacing = '6px'; x.fillText('BRASIL · 1936', w / 2, h * 0.78);
        x.beginPath(); x.arc(w / 2, h * 0.63, 14, 0, PI * 2); x.lineWidth = 3; x.stroke();
        x.letterSpacing = '0px';
        if (stamped) {
          x.save(); x.translate(w / 2, h * 0.52); x.rotate(-0.16);
          x.strokeStyle = '#b3241d'; x.fillStyle = '#b3241d'; x.globalAlpha = 0.92;
          x.lineWidth = 14; x.strokeRect(-250, -82, 500, 164); x.lineWidth = 5; x.strokeRect(-228, -62, 456, 124);
          x.font = '700 118px "Old Standard TT"'; x.letterSpacing = '10px'; x.fillText('NEGADO', 6, 6);
          // falhas da borracha
          x.globalCompositeOperation = 'destination-out'; const r = K.rng('gaps');
          for (let i = 0; i < 260; i++) { x.globalAlpha = 0.5 + r() * 0.5; x.beginPath(); x.ellipse(r.range(-260, 260), r.range(-90, 90), 2 + r() * 9, 1 + r() * 4, r() * PI, 0, PI * 2); x.fill(); }
          x.restore();
          // devolve o fundo azul onde a tinta falhou
          x.save(); x.globalCompositeOperation = 'destination-over'; x.fillStyle = '#3e4b5e'; x.fillRect(0, 0, w, h); x.restore();
        }
      };
      const passTex = K.canvasTex(800, 560, drawPass);
      const passMat = new THREE.MeshStandardMaterial({ map: passTex, roughness: 0.9 });
      const pageMat = new THREE.MeshStandardMaterial({ color: '#ece3cf', roughness: 0.95 });
      const passMesh = new THREE.Mesh(new THREE.BoxGeometry(PW, 0.004, PD), [pageMat, pageMat, passMat, pageMat, pageMat, pageMat]);
      passMesh.castShadow = passMesh.receiveShadow = true; passMesh.position.set(0, 0.002, -PD / 2);
      const passHinge = new THREE.Group(); passHinge.add(passMesh);
      const passG = new THREE.Group(); passG.position.set(PASS[0], 0, PASS[1] + PD / 2); passG.add(passHinge); scene.add(passG);

      // ---------- carimbo 3D
      const stamp = new THREE.Group();
      const woodMat = new THREE.MeshStandardMaterial({ color: '#8a5a33', roughness: 0.6 });
      const sBase = new THREE.Mesh(K.roundedBox(0.13, 0.035, 0.09, 0.008), woodMat); sBase.position.y = 0.024;
      const rubber = new THREE.Mesh(new THREE.BoxGeometry(0.122, 0.008, 0.082), new THREE.MeshStandardMaterial({ color: '#5a1612', roughness: 0.8 })); rubber.position.y = 0.004;
      const sNeck = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.02, 0.07, 20), woodMat); sNeck.position.y = 0.075;
      const sKnob = new THREE.Mesh(new THREE.SphereGeometry(0.03, 24, 16), new THREE.MeshStandardMaterial({ color: '#6b3b22', roughness: 0.5 })); sKnob.position.y = 0.12;
      for (const m of [sBase, rubber, sNeck, sKnob]) { m.castShadow = m.receiveShadow = true; stamp.add(m); }
      stamp.position.set(PASS[0], 1.5, PASS[1]); scene.add(stamp);
      const blobTex = K.canvasTex(128, 128, (x) => { const g = x.createRadialGradient(64, 64, 4, 64, 64, 62); g.addColorStop(0, 'rgba(40,28,18,0.85)'); g.addColorStop(0.6, 'rgba(40,28,18,0.35)'); g.addColorStop(1, 'rgba(40,28,18,0)'); x.clearRect(0, 0, 128, 128); x.fillStyle = g; x.fillRect(0, 0, 128, 128); });
      const stampBlob = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 0.12), new THREE.MeshBasicMaterial({ map: blobTex, transparent: true, depthWrite: false, opacity: 0 })); stampBlob.rotation.x = -PI / 2; scene.add(stampBlob);

      // ---------- letreiros do mapa (planos de tinta deitados)
      const label = (s, font, h, color = '#4a3524') => { const m = K.textPlane(s, { font, color, height: h, lit: true, letterSpacing: 0, pad: 8 }); m.material.roughness = 0.95; m.receiveShadow = true; m.material.opacity = 0.88; return m; };
      const lettersBR = [...'BRASIL'].map((ch, i) => { const m = label(ch, '400 220px "IM FELL English SC"', 0.3); scene.add(m); m.userData.home = [-2.6 + i * 0.27, 1.43 + i * 0.03]; m.visible = false; return m; });
      const oceano = label('O C E A N O    A T L Â N T I C O', '400 200px "IM FELL English SC"', 0.2, '#3e5260');
      oceano.position.set(0.55, 0.0012, 0.35); oceano.rotation.set(-PI / 2, 0, 0.86); scene.add(oceano);
      const alemanha = label('A L E M A N H A', '400 200px "IM FELL English SC"', 0.13);
      alemanha.position.set(wx(7.6), 0.0012, wz(50.3)); alemanha.rotation.set(-PI / 2, 0, 0.05); scene.add(alemanha);
      const berlim = label('Berlim', '700 120px "Old Standard TT"', 0.14, '#2e2116'); berlim.position.set(wx(13.4) + 0.33, 0.0012, wz(52.5) + 0.02); berlim.rotation.set(-PI / 2, 0, 0); scene.add(berlim);
      const rioL = label('Rio de Janeiro', '700 120px "Old Standard TT"', 0.06, '#2e2116'); rioL.geometry.computeBoundingBox(); { const bb = rioL.geometry.boundingBox, hw = (bb.max.x - bb.min.x) / 2; rioL.position.set(wx(-43.2) - 0.14 - hw, 0.0012, wz(-22.9) + 0.01); } rioL.rotation.set(-PI / 2, 0, 0.0); scene.add(rioL);
      const africa = label('Á F R I C A', '400 200px "IM FELL English SC"', 0.22); africa.position.set(wx(18), 0.0012, wz(8)); africa.rotation.set(-PI / 2, 0, 0); scene.add(africa);
      const europa = label('E U R O P A', '400 200px "IM FELL English SC"', 0.18); europa.position.set(wx(18), 0.0012, wz(58)); europa.rotation.set(-PI / 2, 0, 0.04); scene.add(europa);
      const amSul = label('A M É R I C A   D O   S U L', '400 200px "IM FELL English SC"', 0.16); amSul.position.set(wx(-66), 0.0012, wz(-30)); amSul.rotation.set(-PI / 2, 0, 1.15); scene.add(amSul);

      // ---------- alfinetes
      const pin = (color) => { const g = new THREE.Group(); const n = new THREE.Mesh(new THREE.CylinderGeometry(0.0025, 0.0012, 0.09, 8), new THREE.MeshStandardMaterial({ color: '#b8b8b8', metalness: 0.9, roughness: 0.3 })); n.position.y = 0.045;
        const h = new THREE.Mesh(new THREE.SphereGeometry(0.018, 20, 14), new THREE.MeshStandardMaterial({ color, roughness: 0.35 })); h.position.y = 0.092; n.castShadow = h.castShadow = true; g.add(n, h); g.rotation.z = -0.2; scene.add(g); return g; };
      const rioPin = pin('#b0322a'), berPin = pin('#2f4f7a');
      const RIO = W3(-43.2, -22.9), BER = W3(13.4, 52.5);
      berPin.position.set(BER[0], 0, BER[1]);

      // ---------- cais e atletas
      // cais pequeno de papel colado na costa (paralelo à praia) + píer curto de onde o barco sai
      const QA = [RIO[0] - 0.1, RIO[1] + 0.045], QB = [RIO[0] + 0.17, RIO[1] + 0.135];
      const qdx = 0.27, qdz = 0, QZ = RIO[1] + 0.045;
      const quayTex = K.canvasTex(512, 160, (x) => { x.fillStyle = '#d8cbad'; x.fillRect(0, 0, 512, 160); x.strokeStyle = '#7a6448'; x.lineWidth = 3; for (let i = 0; i < 512; i += 30) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, 160); x.stroke(); } x.lineWidth = 7; x.strokeRect(3, 3, 506, 154); });
      const quayMat = new THREE.MeshStandardMaterial({ map: quayTex, roughness: 0.95 });
      const quay = new THREE.Group(); scene.add(quay);
      { const deck = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.006, 0.075), [edgeMat, edgeMat, quayMat, edgeMat, edgeMat, edgeMat]); deck.position.set(RIO[0] + 0.035, 0.003, QZ);
        const pier = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.006, 0.1), [edgeMat, edgeMat, quayMat, edgeMat, edgeMat, edgeMat]); pier.position.set(QB[0], 0.003, QZ + 0.08);
        const postM = new THREE.MeshStandardMaterial({ color: '#8a7250', roughness: 0.9 });
        for (const [px, pz] of [[-0.1, 0.035], [0.0, 0.035], [0.1, 0.035], [0.17, 0.12]]) { const po = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.014, 8), postM); po.position.set(RIO[0] + 0.035 + px, 0.007, QZ + pz); quay.add(po); }
        for (const m of [deck, pier]) { m.castShadow = m.receiveShadow = true; quay.add(m); } }
      const ATH_COL = ['#3b4656', '#55595d', '#46524a', '#5a4a3c', '#3f3f4a', '#4e5560'];
      const athletes = ATH_COL.map((col, i) => {
        const g = new THREE.Group(); const lean = new THREE.Group(); lean.rotation.x = -0.18; g.add(lean);
        const sh = 0.8 + (i % 3) * 0.08;
        const fig = cut(0.13, 0.27, (c) => {
          // corpo de ombros caídos, sem rosto
          const b = new Path2D(); b.moveTo(-0.03, 0); b.lineTo(-0.032, 0.1); b.bezierCurveTo(-0.05, 0.11, -0.055, 0.17, -0.045, 0.185); b.quadraticCurveTo(0, 0.205 + sh * 0.0, 0.045, 0.185); b.bezierCurveTo(0.055, 0.17, 0.05, 0.11, 0.032, 0.1); b.lineTo(0.03, 0); b.closePath();
          felt(c, b, col);
          felt(c, ell(0.0, 0.222, 0.026, 0.03), col, { lw: 4 }); // cabeça baixa, sem rosto
          c.strokeStyle = INK; c.lineWidth = lw(3); c.beginPath(); c.moveTo(0, 0.0); c.lineTo(0, 0.08); c.stroke();
          // mala na mão
          felt(c, rr(0.034, 0.02, 0.05, 0.04, 0.005), '#6b4a2e', { lw: 4 }); c.lineWidth = lw(3); c.beginPath(); c.moveTo(0.05, 0.06); c.lineTo(0.05, 0.068); c.lineTo(0.066, 0.068); c.lineTo(0.066, 0.06); c.stroke();
          c.strokeStyle = '#c9a86a'; c.lineWidth = lw(3); c.beginPath(); c.moveTo(0.034, 0.04); c.lineTo(0.084, 0.04); c.stroke();
        });
        lean.add(fig); const s = [0.92, 1.04, 0.97, 1.08, 0.9, 1.0][i]; g.scale.setScalar(s); g.userData.s = s;
        g.position.set(QA[0] - 0.015 + [0, 0.068, 0.145, 0.205, 0.29, 0.355][i], 0.006, QZ + [-0.03, 0.022, -0.008, 0.034, -0.024, 0.012][i]);
        g.rotation.y = 0; g.visible = false; scene.add(g); return g;
      });

      // ---------- rota a lápis vermelho
      const routeLL = [[-40.2, -26.2], [-34, -12], [-28, 5], [-22, 25], [-14, 40], [-9.5, 44.5], [-6.0, 48.9], [-0.5, 50.2], [2.6, 52.0], [4.0, 54.6], [8.9, 53.5], [11.5, 52.7], [13.4, 52.5]];
      const curve = new THREE.CatmullRomCurve3([new THREE.Vector3(QB[0], 0, QB[1]), ...routeLL.slice(1).map(([lo, la]) => new THREE.Vector3(wx(lo), 0, wz(la)))], false, 'centripetal');
      const NS = 600, routeLen = curve.getLength();
      let U_SEA = 0; { let best = 1e9; const sx = wx(4.0), sz = wz(54.6); for (let i = 0; i <= 2000; i++) { const p = curve.getPointAt(i / 2000), d = (p.x - sx) ** 2 + (p.z - sz) ** 2; if (d < best) { best = d; U_SEA = i / 2000; } } }
      const dashTex = K.canvasTex(256, 32, (x) => { const r = K.rng('dash'); x.clearRect(0, 0, 256, 32); for (let i = 0; i < 900; i++) { const px = r() * 150, py = 8 + r() * 16; x.fillStyle = `rgba(${170 + r() * 30},${40 + r() * 20},${32 + r() * 15},${0.45 + r() * 0.5})`; x.fillRect(px, py, 2 + r() * 3, 1 + r() * 2); } });
      dashTex.wrapS = THREE.RepeatWrapping;
      const rp = [], ru = [], ri = [];
      for (let i = 0; i <= NS; i++) { const u = i / NS, p = curve.getPointAt(u), tg = curve.getTangentAt(u); const nx = -tg.z, nzv = tg.x, hw = 0.02; rp.push(p.x + nx * hw, 0.0016, p.z + nzv * hw, p.x - nx * hw, 0.0016, p.z - nzv * hw); const d = u * routeLen / 0.09; ru.push(d, 1, d, 0); if (i < NS) { const a = i * 2; ri.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } }
      const rg = new THREE.BufferGeometry(); rg.setAttribute('position', new THREE.Float32BufferAttribute(rp, 3)); rg.setAttribute('uv', new THREE.Float32BufferAttribute(ru, 2)); rg.setIndex(ri); rg.computeVertexNormals();
      const route = new THREE.Mesh(rg, new THREE.MeshStandardMaterial({ map: dashTex, transparent: true, alphaTest: 0.2, roughness: 0.9, side: THREE.DoubleSide, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }));
      route.receiveShadow = true; scene.add(route); rg.setDrawRange(0, 0);
      // lápis vermelho que risca
      const pencil = new THREE.Group();
      { const body = new THREE.Mesh(new THREE.CylinderGeometry(0.017, 0.017, 0.3, 6), new THREE.MeshStandardMaterial({ color: '#a8322a', roughness: 0.55 })); body.position.y = 0.07 + 0.15;
        const wood = new THREE.Mesh(new THREE.ConeGeometry(0.017, 0.07, 6), new THREE.MeshStandardMaterial({ color: '#e2c08f', roughness: 0.8 })); wood.rotation.x = PI; wood.position.y = 0.035;
        const lead = new THREE.Mesh(new THREE.ConeGeometry(0.0058, 0.026, 12), new THREE.MeshStandardMaterial({ color: '#7e1a14', roughness: 0.5 })); lead.rotation.x = PI; lead.position.y = 0.013;
        for (const m of [body, wood, lead]) { m.castShadow = false; pencil.add(m); } }
      // sombra curta ao longo do corpo (o lápis encosta no papel)
      const pShadowTex = K.canvasTex(256, 32, (x) => { const g = x.createLinearGradient(0, 0, 256, 0); g.addColorStop(0, 'rgba(40,25,12,0.55)'); g.addColorStop(1, 'rgba(40,25,12,0)'); x.fillStyle = g; x.beginPath(); x.moveTo(0, 16); x.lineTo(256, 4); x.lineTo(256, 28); x.closePath(); x.fill(); });
      const pShadow = new THREE.Mesh(new THREE.PlaneGeometry(0.2, 0.03), new THREE.MeshBasicMaterial({ map: pShadowTex, transparent: true, depthWrite: false })); pShadow.geometry.translate(0.1, 0, 0); pShadow.rotation.order = 'YXZ'; scene.add(pShadow);
      const tipBlob = new THREE.Mesh(new THREE.PlaneGeometry(0.03, 0.03), new THREE.MeshBasicMaterial({ map: blobTex, transparent: true, depthWrite: false, opacity: 0.8 })); tipBlob.rotation.x = -PI / 2; scene.add(tipBlob);
      const pencilTilt = new THREE.Group(); pencilTilt.add(pencil); pencil.rotation.set(0, 0, -(PI / 2 - PI / 6)); scene.add(pencilTilt); pencilTilt.visible = false;
      // barquinho de origami
      const boat = new THREE.Group();
      { const v = []; const tri = (a, b, c) => v.push(...a, ...b, ...c);
        // casco dobrado em V (quilha embaixo, bordas abrindo), proa e popa em bico; vela triangular em tenda (duas faces abertas)
        const kL = [-0.065, 0.0, 0], kR = [0.065, 0.0, 0], rlf = [-0.085, 0.05, 0.034], rrf = [0.085, 0.05, 0.034], rlb = [-0.085, 0.05, -0.034], rrb = [0.085, 0.05, -0.034];
        const bowT = [0.135, 0.068, 0], sternT = [-0.135, 0.068, 0];
        tri(kL, kR, rrf); tri(kL, rrf, rlf); tri(kR, kL, rlb); tri(kR, rlb, rrb);
        tri(kR, rrf, bowT); tri(kR, bowT, rrb); tri(kL, sternT, rlf); tri(kL, rlb, sternT);
        const s0 = [-0.07, 0.05, 0], s1 = [0.07, 0.05, 0], sT = [0, 0.17, 0], sm = [0, 0.05, 0.03], smb = [0, 0.05, -0.03];
        tri(s0, sm, sT); tri(sm, s1, sT); tri(s0, sT, smb); tri(smb, sT, s1);
        const bg = new THREE.BufferGeometry(); bg.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); bg.computeVertexNormals();
        const bm = new THREE.Mesh(bg, new THREE.MeshStandardMaterial({ color: '#e6dcc4', roughness: 0.85, flatShading: true, side: THREE.DoubleSide })); bm.castShadow = bm.receiveShadow = true;
        const edges = new THREE.LineSegments(new THREE.EdgesGeometry(bg, 10), new THREE.LineBasicMaterial({ color: '#5e4e3c' }));
        bm.scale.setScalar(2.3); edges.scale.setScalar(2.3); boat.add(bm, edges); }
      scene.add(boat); boat.visible = false;

      // ---------------------------------------------------------------- luz
      K.env(S, { top: '#e9e1d2', horizon: '#b59a7a', bottom: '#3a2a1c', intensity: 0.55, panels: [{ pos: [-8, 12, -6], size: [6, 6], color: '#ffe3bd', power: 4 }] });
      const SUN_OFF = new THREE.Vector3(-4.2, 9, -3.4);
      const sun = K.sun(S, { pos: [-4, 9, -3], color: '#ffe6c4', power: 3.2, size: 4, soft: 0.5, mapSize: 4096, bias: -0.0002, normalBias: 0.004 });
      const sky = K.skyLight(S, { power: 0.55, size: 4, mapSize: 2048, spread: 0.7, color: '#dfe6f0', normalBias: 0.004, bias: -0.0003 });

      // ---------------------------------------------------------------- câmera
      // [t, [tx, ty, tz, dist, elev(graus), azim(graus)]] — K.path passa pelas chaves sem frear
      const camKeys = K.path([
        [0, [-0.4, 0, 0.6, 15.5, 60, 4]],
        [1.1, [-1.2, 0, 1.4, 10.5, 60, 3]],
        [3.0, [-1.85, 0, 2.2, 3.7, 54, 1]],
        [4.2, [-1.8, 0.05, 2.5, 3.1, 49, -0.5]],
        [5.3, [-1.72, 0.12, 2.92, 2.35, 44, -2]],
        [6.6, [-1.66, 0.16, 2.95, 2.1, 42, 2]],
        [7.6, [-1.42, 0.12, 2.98, 1.75, 40, 8]],
        [8.4, [-1.36, 0.1, 2.97, 1.6, 41, 11]],
        [9.5, [-1.3, 0.06, 3.0, 1.75, 44, 14]],
        [10.5, [-1.3, 0.05, 3.34, 1.6, 34, -8]],
        [11.4, [-1.24, 0.03, 3.3, 1.85, 36, -10]],
        [12.3, [-1.16, 0.02, 3.22, 2.15, 38, -8]],
        [12.75, [-1.08, 0.01, 3.12, 2.38, 39.5, -4]],
        [13.25, [-1.05, 0, 3.08, 2.48, 40, -2.5]],
        [14.2, [0.0, 0, 1.0, 3.1, 41, 36]],
        [15.0, [2.4, 0, -3.3, 3.1, 56, 42]],
        [16.0, [3.72, 0, -4.2, 2.9, 68, 38]],
      ]);
      const bpK = K.path([[T.boat0, 0], [12.0, 0.023], [13.25, 0.07], [14.2, 0.33], [15.0, 0.68], [15.6, 0.95], [16, 1]]); const boatProg = (t) => Math.min(1, bpK(t)) * U_SEA;
      const drawProg = K.path([[T.draw0, 0], [11.6, 0.1], [13, 0.42], [14.4, 0.8], [15.3, 1]]);
      const cpos = new THREE.Vector3(), ctgt = new THREE.Vector3();

      const back = K.ease.outBack, ob = K.ease.outBounce;
      // queda com giro e quique (0,45 s)
      const drop = (t, t0, d = 0.45) => { const u = K.clamp((t - t0) / d); return { on: t >= t0, y: (1 - ob(u)) * 0.35, rot: (1 - K.ease.out(u)) * 0.9, u }; };

      return {
        update(t) {
          // ---------- câmera
          const k = camKeys(t);
          ctgt.set(k[0], k[1], k[2]);
          // segue o barco depois que ele parte
          const bp = K.clamp(boatProg(t)), bpt = curve.getPointAt(bp), look = curve.getPointAt(Math.min(1, bp + 0.06));
          const fw = K.seg(t, 13.25, 14.1, K.ease.inOut) * 0.55 * (1 - K.seg(t, 14.9, 15.7, K.ease.inOut));
          if (t > 13.25) ctgt.lerp(new THREE.Vector3((bpt.x + look.x) / 2, 0, (bpt.z + look.z) / 2), fw);
          const drift = t * 0.012; // deriva lenta somada por baixo
          const el = (k[4] + Math.sin(t * 0.4) * 0.8) * PI / 180, az = (k[5] + t * 0.6) * PI / 180, dist = k[3] * (1 - t * 0.002);
          cpos.set(ctgt.x + Math.sin(az) * Math.cos(el) * dist + drift, ctgt.y + Math.sin(el) * dist, ctgt.z + Math.cos(az) * Math.cos(el) * dist);
          // tremida do carimbo
          const sh = t > T.stampAt ? Math.exp(-(t - T.stampAt) * 14) * K.clamp((T.stampAt + 0.3 - t) / 0.3) : 0;
          if (sh > 0) { cpos.x += Math.sin(t * 190) * 0.012 * sh; cpos.y += Math.sin(t * 230 + 1) * 0.016 * sh; }
          K.look(camera, [cpos.x, cpos.y, cpos.z], [ctgt.x + drift, ctgt.y, ctgt.z]);
          K.focus(camera, [ctgt.x + drift, ctgt.y, ctgt.z], K.lerp(0.01, 0.024, K.clamp((dist - 1.6) / 6)) * (1 - 0.5 * K.seg(t, 12.2, 12.6)));
          // luz acompanha a área em foco (sombras nítidas onde importa)
          const ss = K.clamp(dist * 0.85, 1.6, 6.5);
          sun.position.copy(ctgt).add(SUN_OFF); sun.target.position.copy(ctgt);
          const sc = sun.shadow.camera; sc.left = -ss; sc.right = ss; sc.top = ss; sc.bottom = -ss; sc.updateProjectionMatrix();
          sky.target.position.copy(ctgt); const kc = sky.shadow.camera; kc.left = -ss; kc.right = ss; kc.top = ss; kc.bottom = -ss; kc.updateProjectionMatrix();

          // ---------- B R A S I L
          lettersBR.forEach((m, i) => { const d = drop(t, T.letters + i * 0.035, 0.28); m.visible = d.on; const [hx, hz] = m.userData.home;
            m.position.set(hx, 0.0014 + d.y * 0.8, hz); m.rotation.set(-PI / 2 + d.rot * 0.5 * (i % 2 ? 1 : -1), 0, 0.1 + d.rot * 0.6); });
          // alfinete do Rio
          { const d = drop(t, T.rioPin, 0.32); rioPin.visible = d.on; rioPin.position.set(RIO[0], d.y * 1.2, RIO[1]); }

          // ---------- cartolas caem
          // giro de 180° em 3 fases: até 60° suave, 60->120 em 0,05 s (perfil fino <=2 quadros), 120->180 suave
          const spin = (a) => { const e = t - a; if (e <= 0) return 0; if (e < 0.12) return K.ease.in(e / 0.12) * PI / 3; if (e < 0.17) return PI / 3 + (e - 0.12) / 0.05 * PI / 3; return 2 * PI / 3 + K.ease.out(K.clamp((e - 0.17) / 0.13)) * PI / 3; };
          const TURN = { cbd: 5.55, cob: 5.8 }, WHIP = T.look - 0.12;
          for (const [p, t0] of [[cbd, T.cbd], [cob, T.cob]]) { const u = K.clamp((t - t0) / 0.45); p.visible = t >= t0; const isC = p === cob, sg = isC ? 1 : -1;
            p.position.y = (1 - ob(u)) * 0.6;
            let ang = spin(isC ? TURN.cob : TURN.cbd); if (t >= WHIP) ang = PI - spin(WHIP);
            const backK = ang > PI / 2; const ud = p.userData;
            ud.back.visible = backK; ud.torso.visible = ud.headPivot.visible = !backK; ud.arms.visible = !backK && !(isC && t >= 7.4 && t < T.passOut + 0.3);
            const bk = K.clamp((ang - PI / 2) / (PI / 2)); // de costas: cada um abre para fora (opostos)
            p.rotation.y = sg * ang + sg * 0.4 * bk;
            p.position.x = (isC ? COB_P[0] : CBD_P[0]) + sg * 0.03 * bk;
            ud.lean.rotation.z = -sg * 0.06 * bk;
            ud.lean.rotation.x = (-0.32 + (1 - u) * 0.3) * Math.cos(ang) + Math.sin(t * 2.2 + (isC ? 1 : 0)) * 0.012; }
          // cabeças: frente (away) -> de costas -> se olham (look) -> CBD desvia, COB sério
          const turn = (p, key) => { for (const kk in p.userData.heads) p.userData.heads[kk].visible = kk === key; };
          const flipS = (a) => Math.abs(Math.cos(K.clamp((t - a) / 0.16) * PI));
          let cbdK = 'away', cobK = 'away', sx = 1;
          if (t >= WHIP + 0.15 && t < T.lookBack + 0.08) { cbdK = 'look'; cobK = 'look'; }
          if (Math.abs(t - T.lookBack) < 0.08) sx = flipS(T.lookBack - 0.08);
          if (t >= T.lookBack + 0.08) cobK = 'stern';
          turn(cbd, cbdK); turn(cob, cobK);
          for (const p of [cbd, cob]) { const hp = p.userData.headPivot; hp.scale.x = Math.max(0.05, sx); hp.rotation.z = Math.sin(t * 1.7 + (p === cob ? 2 : 0)) * 0.03;
            const hj = K.clamp((t - T.look) / 0.45); p.userData.hat.position.y = 0.148 + (t > T.look ? Math.sin(hj * PI) * 0.05 : 0); p.userData.hat.rotation.z = t > T.look ? Math.sin(hj * PI) * 0.15 * (p === cob ? -1 : 1) : 0; }
          // balão !!
          { const u = K.seg(t, T.look, T.look + 0.28, back), o = K.seg(t, T.lookBack, T.lookBack + 0.22, K.ease.in);
            balloonPiv.visible = t >= T.look && o < 1; balloonPiv.scale.setScalar(Math.max(0.001, u * (1 - o))); balloonPiv.position.y = 0.5 + o * 0.3; balloonPiv.rotation.z = Math.sin(t * 9) * 0.04; }

          // ---------- carimbo e braço do COB
          const armOn = t >= 7.4 && t < T.passOut + 0.3;
          armR.sh.visible = armL.sh.visible = armOn;
          // trilha do carimbo (altura do pé do carimbo sobre o mapa)
          let sy;
          // o carimbo nasce na mão do COB (lado), sobe, bate e volta para cima na mão
          if (t < 7.95) sy = K.lerp(0.1, 0.14, K.ease.out(K.seg(t, 7.55, 7.95)));
          else if (t < 8.1) sy = K.lerp(0.14, 0.17, K.ease.out(K.seg(t, 7.95, 8.1)));
          else if (t < T.stampAt) sy = K.lerp(0.17, 0.0045, K.ease.in(K.seg(t, 8.1, T.stampAt)));
          else if (t < 8.48) sy = 0.0045 + Math.max(0, Math.sin((t - T.stampAt) * 40) * 0.004 * Math.exp(-(t - T.stampAt) * 20));
          else sy = K.lerp(0.0045, 0.17, K.ease.out(K.seg(t, 8.48, 8.85)));
          const passDown = t >= T.passDown && t < 8.9 ? 1 : 0;
          const sIn = K.seg(t, 7.55, 7.72, back), sOut = K.ease.in(K.seg(t, T.passOut + 0.02, T.passOut + 0.25)); stamp.scale.setScalar(Math.max(0.001, sIn * (1 - sOut)));
          stamp.position.set(PASS[0] + (sy > 0.01 ? sy * 0.75 - (1 - K.seg(t, 7.55, 7.95, K.ease.out)) * 0.04 : 0), sy + 0.004 * (1 - (t >= T.stampAt && t < 8.48 ? 1 : 0)) - (t >= T.stampAt && t < 8.48 ? 0.001 : 0), PASS[1]);
          stamp.rotation.z = sy > 0.01 ? -sy * 0.5 : 0; stamp.visible = t >= 7.55 && t < T.passOut + 0.26;
          { const high = sy > 0.03; for (const m of [sBase, rubber, sNeck, sKnob]) m.castShadow = !high;
            stampBlob.visible = stamp.visible && high; const k = K.clamp(1 - sy / 1.0); stampBlob.material.opacity = 0.55 * k * k;
            stampBlob.position.set(stamp.position.x, 0.0062, PASS[1]); stampBlob.scale.setScalar(1 + sy * 1.2); }
          const PL0 = 7.8, PL1 = 8.12, handL = new THREE.Vector3();
          if (armOn) { // mão direita no pomo do carimbo, mão esquerda ergue o passaporte; o corpo inclina para alcançar
            const kp = sKnob.getWorldPosition(new THREE.Vector3());
            const restR = cob.localToWorld(new THREE.Vector3(0.16, 0.1, 0.05)), restL = cob.localToWorld(new THREE.Vector3(-0.15, 0.1, 0.05));
            const hold = K.seg(t, 7.4, 7.58, K.ease.out) * (1 - K.seg(t, T.passOut + 0.05, T.passOut + 0.3, K.ease.inOut));
            const tgR = restR.clone().lerp(kp, hold);
            cob.userData.lean.rotation.z = -K.clamp((tgR.x - cob.position.x - 0.2) * 1.6, 0, 0.22) - (t > T.stampAt - 0.12 && t < 8.48 ? 0.05 : 0);
            ik(armR, tgR, 1);
            const showL = cob.localToWorld(new THREE.Vector3(-0.17, 0.18, 0.06)), place = new THREE.Vector3(PASS[0] - 0.02, 0.03, PASS[1]);
            const pl = K.seg(t, PL0, PL1, K.ease.inOut), rel = K.seg(t, PL1, PL1 + 0.2, K.ease.inOut);
            const tgL = (t < PL0 ? restL.clone().lerp(showL, K.seg(t, 7.4, 7.6, K.ease.out)) : showL.clone().lerp(place, pl)).lerp(restL, rel);
            ik(armL, tgL, -1); armL.fore.updateMatrixWorld(true); handL.copy(armL.fore.localToWorld(new THREE.Vector3(AL2 + 0.004, 0, 0)));
          }
          // passaporte: entra caindo, levanta para a câmera, deita, é carimbado, mostra NEGADO, sai
          if (!stamped && t >= T.stampAt) { stamped = true; passTex.redraw(drawPass); }
          if (stamped && t < T.stampAt) { stamped = false; passTex.redraw(drawPass); }
          { const pin = K.seg(t, 7.42, 7.6, K.ease.outBack); passG.visible = t >= 7.42 && t < T.passOut + 0.26;
            const out = K.ease.in(K.seg(t, T.passOut, T.passOut + 0.25)), sink = t >= T.stampAt && t < 8.6 ? -0.0012 : 0;
            if (t < PL1) { // preso na mão esquerda: mostra a capa, depois deita no mapa
              const pl = K.seg(t, PL0, PL1, K.ease.inOut);
              passHinge.rotation.x = K.lerp(1.15 + Math.sin(t * 5) * 0.04, 0, pl); passG.rotation.y = K.lerp(0.12, 0, pl);
              passG.scale.setScalar(Math.max(0.001, pin));
              passG.position.set(handL.x, Math.max(0.0, handL.y - 0.012), handL.z + 0.02);
              if (pl > 0) passG.position.lerp(new THREE.Vector3(PASS[0], 0, PASS[1] + PD / 2), pl);
            } else {
              passG.scale.setScalar(1);
              passHinge.rotation.x = K.ease.outBack(K.seg(t, 8.62, 9.05)) * 0.8;
              passG.position.set(PASS[0] + out * 1.2, sink + out * 0.3, PASS[1] + PD / 2 - out * 0.3);
              passG.rotation.y = -out * 0.5; } }
          void passDown;

          // ---------- atletas no cais
          athletes.forEach((a, i) => { const t0 = (Math.round((T.athletes + i * 0.1) * 30) + 0.5) / 30, u = K.clamp((t - t0) / 0.22); a.visible = t >= t0;
            a.position.y = 0.006; a.scale.set(a.userData.s, a.userData.s * (0.75 + 0.25 * K.ease.outBack(u)), a.userData.s); a.children[0].rotation.z = (1 - K.ease.out(u)) * 0.06 * (i % 2 ? 1 : -1);
            a.children[0].rotation.x = -0.18 - Math.max(0, Math.sin((t - t0 - 0.6) * 1.3 + i)) * 0.03; });

          // ---------- rota, lápis e barco
          const dp = K.clamp(drawProg(t));
          rg.setDrawRange(0, Math.floor(dp * NS) * 6);
          pencilTilt.visible = t >= T.draw0 - 0.3 && t < 15.72;
          { const pp = curve.getPointAt(Math.max(0.0005, dp)), lift = K.seg(t, T.draw0 - 0.3, T.draw0, K.ease.out), up = K.ease.out(K.seg(t, 15.3, 15.45)) * 0.045, ex = K.ease.in(K.seg(t, 15.45, 15.7));
            const tg = curve.getTangentAt(Math.max(0.0005, Math.min(0.999, dp))); let px = -tg.z, pz = tg.x; if (pz < 0) { px = -px; pz = -pz; }
            pencilTilt.position.set(pp.x + (1 - lift) * 0.35 + ex * 1.4, 0.0018 + (1 - lift) * 0.06 + up + ex * 0.25, pp.z - ex * 0.6); { const h = pencilTilt.position.y - 0.0018; tipBlob.visible = pencilTilt.visible && h < 0.03; tipBlob.position.set(pencilTilt.position.x, 0.0024, pencilTilt.position.z); tipBlob.material.opacity = 0.8 * (1 - h / 0.03); tipBlob.scale.setScalar(1 + h * 30); } pencilTilt.rotation.y = Math.atan2(-pz, px) + Math.sin(t * 3) * 0.06;
              pShadow.visible = tipBlob.visible; pShadow.position.set(pencilTilt.position.x, 0.0023, pencilTilt.position.z); pShadow.rotation.set(-PI / 2, pencilTilt.rotation.y - 0.35, 0, 'YXZ'); pShadow.material.opacity = tipBlob.material.opacity; }
          boat.visible = t >= T.boat0;
          { const tg = curve.getTangentAt(Math.min(0.999, bp + 0.002)); const appear = K.seg(t, T.boat0, T.boat0 + 0.3, K.ease.outBack) * K.lerp(1.45, 2.3, K.seg(t, 13.25, 14.2, K.ease.inOut)) / 2.3;
            boat.position.set(bpt.x, 0.002 + Math.abs(Math.sin(t * 3.1)) * 0.004, bpt.z);
            boat.rotation.set(Math.sin(t * 3.7) * 0.06, -Math.atan2(tg.z, tg.x), Math.sin(t * 5) * 0.12);
            boat.scale.setScalar(Math.max(0.001, appear)); }
        },

        overlay(c, t, W, H) {
          const s = H / 1080;
          // cartão de data JULHO · 1936
          const card = (x0, y0, w, h, rot, drawIn, tapeOn) => {
            c.save(); c.translate(x0 + w / 2, y0 + h / 2); c.rotate(rot);
            c.shadowColor = 'rgba(30,18,8,0.45)'; c.shadowBlur = 18 * s; c.shadowOffsetX = 8 * s; c.shadowOffsetY = 10 * s;
            c.fillStyle = '#efe5cc'; c.beginPath(); c.roundRect(-w / 2, -h / 2, w, h, 6 * s); c.fill(); c.shadowColor = 'transparent';
            const g = c.createLinearGradient(-w / 2, -h / 2, w / 2, h / 2); g.addColorStop(0, 'rgba(160,120,60,0.10)'); g.addColorStop(1, 'rgba(160,120,60,0.22)'); c.fillStyle = g; c.fill();
            c.strokeStyle = 'rgba(90,60,30,0.35)'; c.lineWidth = 2 * s; c.stroke();
            drawIn(w, h);
            if (tapeOn > 0) { c.globalAlpha = 0.78 * tapeOn; c.fillStyle = '#e7d38f'; for (const sx of [-1, 1]) { c.save(); c.translate(sx * (w / 2 - 20 * s), -h / 2 + 4 * s); c.rotate(sx * 0.55); c.fillRect(-48 * s, -14 * s, 96 * s, 28 * s); c.restore(); } c.globalAlpha = 1; }
            c.restore();
          };
          if (t >= T.card && t < T.cardOut + 0.26) {
            const u = K.clamp((t - T.card) / 0.42), out = K.ease.in(K.seg(t, T.cardOut, T.cardOut + 0.25));
            const dr = Math.max(0, t - T.cardLand); const y = K.lerp(-260 * s, 60 * s, ob(u)) + dr * 9 * s - out * 420 * s, x = 70 * s + dr * 14 * s - out * 500 * s;
            const rot = K.lerp(-0.22, -0.03, K.ease.out(u)) + Math.sin(t * 1.3) * 0.006 - out * 0.3;
            card(x, y, 540 * s, 170 * s, rot, (w, h) => {
              c.fillStyle = '#2c1d12'; c.font = `700 ${78 * s}px "Old Standard TT"`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.letterSpacing = `${4 * s}px`;
              c.fillText('JULHO · 1936', 0, 6 * s); c.letterSpacing = '0px';
            }, K.seg(t, T.cardLand, T.cardLand + 0.12));
          }
          // mini-calendário: 1 JUL vira para 2 JUL
          if (t >= T.cal) {
            const u = K.clamp((t - T.cal) / 0.42);
            const y = K.lerp(-330 * s, 60 * s, ob(u)), rot = K.lerp(0.25, 0.04, K.ease.out(u)) + Math.sin(t * 1.1) * 0.006;
            card(W - 330 * s, y, 250 * s, 290 * s, -rot, (w, h) => {
              c.fillStyle = '#8e2b22'; c.fillRect(-w / 2, -h / 2, w, 62 * s);
              c.fillStyle = '#f3ead6'; c.font = `700 ${34 * s}px "Old Standard TT"`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.letterSpacing = `${3 * s}px`; c.fillText('JULHO 1936', 0, -h / 2 + 32 * s); c.letterSpacing = '0px';
              const page = (n) => { c.fillStyle = '#2c1d12'; c.font = `700 ${150 * s}px "Old Standard TT"`; c.fillText(n, 0, 18 * s); c.font = `400 ${36 * s}px "IM FELL English SC"`; c.fillText('J U L', 0, 108 * s); };
              page('2');
              const f = K.seg(t, T.flip, T.flip + 0.26, K.ease.inOut), th = f * PI;
              if (f < 1) { // folha do dia 1 vira para cima, presa no topo
                const top = -h / 2 + 62 * s, ph = h - 62 * s, sc = Math.cos(th);
                c.save(); c.translate(0, top); c.scale(1, sc); c.fillStyle = sc > 0 ? '#efe5cc' : '#d9cba9'; c.fillRect(-w / 2 + 2 * s, 0, w - 4 * s, ph - 2 * s);
                if (sc > 0) { c.translate(0, -top); page('1'); }
                c.restore();
                if (f > 0) { c.fillStyle = `rgba(40,25,10,${0.25 * Math.sin(th)})`; c.fillRect(-w / 2, -h / 2 + 62 * s, w, h - 62 * s); }
              }
            }, K.seg(t, T.cal + 0.4, T.cal + 0.52));
          }
        },
      };
    },

    sound(k) {
      // fundo contínuo: sala com mesa, música leve de época (pad), mar suave quando o barco navega
      k.bed('room', 0, DUR, { gain: 1.4 });
      k.music('pad', 0, DUR, { bpm: 72, gain: 0.55, chords: [['D3', 'F3', 'A3', 'C4'], ['A2', 'E3', 'G3', 'C4'], ['B2', 'D3', 'F3', 'A3'], ['C3', 'E3', 'G3', 'B3']] });
      k.noise(10.6, { dur: 5.4, color: 'pink', filter: 'lowpass', f: 650, gain: 0.07, a: 0.8, hold: 4.2, bus: 'amb' });
      for (let x = 11; x < 16; x += 1.35) k.noise(x, { dur: 1.2, color: 'pink', filter: 'bandpass', f: 900, q: 0.6, gain: 0.03, a: 0.5, bus: 'amb' });
      for (const e of EV) {
        if (e.snd === 'hmpf') { k.tone(e.t, { f: [[0, 150], [0.18, 105]], type: 'sawtooth', dur: 0.24, gain: 0.07, a: 0.02, hold: 0.12, filter: 'lowpass', f2: 600 }); k.noise(e.t, { dur: 0.2, color: 'pink', filter: 'bandpass', f: 500, q: 1.2, gain: 0.12, a: 0.03 }); continue; }
        k.play(e.snd, e.t, e.o);
      }
    },
  }];
})(typeof window !== 'undefined' ? window : globalThis);
