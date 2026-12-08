// SH2g: Short SH2 cenas 19-21 (27,44-34,98 s), vertical 1080x1920, a partir da cena B08 (C30): pincel limpa a terra,
// ossos e o primeiro dente; o contador sai; "17 DENTES" em "dezessete"; duas silhuetas fracas, sem rosto, se separam.
// Mapa: [tempo do Short, tempo da cena B08]. Overlay e som do bloco-base trocados por próprios (tempo do B08);
// os cartões do B08 (corpos, idade) não aparecem.
(() => {
  const get = (u) => { const x = new XMLHttpRequest(); x.open('GET', u, false); x.send(); if (x.status !== 200) throw new Error('falta ' + u); return x.responseText; };
  (0, eval)(get('./lib/short.js'));
  (0, eval)(get('./base.js'));
  (0, eval)(get('./dia.js'));
  const words = JSON.parse(get('./words.json')).words;
  const SAI = 16.2, D17 = 21.02, SEP = 23.0;
  // silhueta pontilhada (cabeça + tronco + pernas), sem rosto
  const figura = (ctx, cx, cy, s, a) => {
    ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = '#fff1d0'; ctx.shadowColor = 'rgba(255,190,90,1)'; ctx.shadowBlur = 14 * s;
    const dot = (x, y) => { ctx.beginPath(); ctx.arc(cx + x * s, cy + y * s, 4.2 * s, 0, Math.PI * 2); ctx.fill(); };
    const ell = (x0, y0, rx, ry, n) => { for (let i = 0; i < n; i++) { const q = i / n * Math.PI * 2; dot(x0 + rx * Math.cos(q), y0 + ry * Math.sin(q)); } };
    ell(0, -150, 34, 40, 22);
    const path = [[-22, -104], [-70, -86], [-84, -10], [-78, 60], [-56, 64], [-50, 0], [-46, 80], [-40, 230], [-12, 230], [0, 110], [12, 230], [40, 230], [46, 80], [50, 0], [56, 64], [78, 60], [84, -10], [70, -86], [22, -104]];
    for (let i = 0; i < path.length - 1; i++) { const [x0, y0] = path[i], [x1, y1] = path[i + 1], n = Math.max(2, Math.round(Math.hypot(x1 - x0, y1 - y0) / 13)); for (let j = 0; j < n; j++) dot(K.lerp(x0, x1, j / n), K.lerp(y0, y1, j / n)); }
    ctx.restore();
  };
  let sc = window.ovWrap(window.STYLE, (ctx, t, W, H) => {
    const s = W / 1080;
    const out = K.ease.inOut(K.smooth(SAI, SAI + 0.9, t));
    if (out < 1) window.diaBox(ctx, W, H, 'DIA 5', -9, t, 1 - out * 0.6, -out * 520 * s);
    const k17 = K.smooth(D17, D17 + 0.25, t) * (1 - K.smooth(22.6, 23.1, t));
    if (k17 > 0.01) {
      const pop = K.clamp((t - D17) / 0.3), e = 1 - Math.pow(1 - pop, 3), sc = 1.25 - 0.25 * e;
      ctx.save(); ctx.globalAlpha = k17; ctx.translate(W / 2, H * 0.2); ctx.scale(sc, sc);
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.font = `400 ${Math.round(190 * s)}px "Anton"`;
      const w = Math.max(ctx.measureText('17').width, 420 * s) + 120 * s;
      ctx.fillStyle = 'rgba(10,13,26,0.72)'; ctx.beginPath(); ctx.roundRect(-w / 2, -150 * s, w, 300 * s, 18 * s); ctx.fill();
      ctx.fillStyle = '#ffd27a'; ctx.fillText('17', 0, -40 * s);
      ctx.font = `400 ${Math.round(70 * s)}px "Anton"`; ctx.fillStyle = '#f6efe0'; ctx.fillText('DENTES', 0, 92 * s);
      ctx.restore();
    }
    const ks = K.smooth(SEP - 0.2, SEP + 0.5, t);
    if (ks > 0.01) {
      const sep = K.ease.inOut(K.smooth(SEP, SEP + 2.4, t)) * 200 * s;
      const fl = 0.8 + 0.08 * Math.sin(t * 7);
      const g = ctx.createRadialGradient(W / 2, H * 0.38, 40 * s, W / 2, H * 0.38, 560 * s);
      g.addColorStop(0, `rgba(8,10,20,${0.62 * ks})`); g.addColorStop(1, 'rgba(8,10,20,0)');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      figura(ctx, W / 2 - sep, H * 0.36, 1.5 * s, ks * fl);
      figura(ctx, W / 2 + sep, H * 0.36 + 8 * s, 1.42 * s, ks * fl * 0.85);
    }
  });
  sc = window.sndWrap(sc, {
    id: 'SH2g', drop: [[19.8, 20.6]],
    add(k, ev) {
      k.play('whoosh', SAI, { dur: 0.6, gain: 0.35 });
      ev(SAI + 0.05, 'whoosh', 'contador sai pela esquerda', { reason: 'word:Ao', som: 'a short soft whoosh sliding out', som_dur: 0.6 });
      k.play('impact', D17, { gain: 0.8, f: 90 });
      ev(D17, 'impact', '17 dentes aparece', { reason: 'word:dezessete', som: 'a short muted low hit with a soft click', som_ganho: 2.4 });
      k.play('shimmer', SEP, { dur: 1.4, gain: 0.6 });
      ev(SEP + 0.05, 'shimmer', 'duas silhuetas se separam', { reason: 'word:De', som: 'a soft eerie glassy shimmer slowly splitting in two', som_dur: 1.4, som_ganho: 2.0 });
    },
  });
  window.STYLE = window.shortCut(sc, {
    id: 'SH2g', from: 27.44, dur: 7.54, fovK: 1.1, words, soft: { engine: 0.3, waves: 0.5, wind: 0.5 }, semTexto: false,
    map: [[27.44, 12.4], [27.76, 12.66], [28.48, 14.9], [29.52, 16.2], [30.64, 21.02], [32.44, 23.0], [34.98, 26.0]],
  });
})();
