// short.js: Short vertical feito a partir das cenas do longo (estratégia funil, knowledge/shorts.md).
// A cena do longo continua sendo a fonte; o Short só remapeia o tempo, abre o enquadramento para 9:16 e desenha a legenda.
//
//   window.STYLE = window.shortCut(baseStyle, {
//     id, dur,                         // duração do Short (s)
//     map: [[s, b], ...],              // âncoras: tempo do Short s -> tempo real da cena-base b (interpolação linear).
//                                      // Corte seco = duas âncoras com o mesmo s (a 2ª vale dali em diante).
//                                      // Âncora boa = a mesma palavra nas duas vozes (as placas e ações caem nela).
//     fovK: 1.6,                       // abre o campo vertical (9:16 com o fov do 16:9 vira um recorte estreito)
//     words,                           // words.json do Short: legenda queimada palavra a palavra
//     from: 0,                         // fatia: este arquivo renderiza o Short de `from` a `from + dur` (Short com várias cenas-base = uma fatia por base, juntadas por short.sh)
//     fim: { t: 45.5, img: './thumb.jpg' },  // cartão final: a thumb do longo entra na chamada falada (pesquisa: knowledge/shorts.md)
//     soft: { engine: 0.5 },           // ganho por tipo de som (o Short fala sem respiro: som contínuo pode cobrir a voz)
//   })
// Som: cada som da cena-base toca no tempo do Short em que aquele instante aparece (uma vez por trecho que o mostra);
// fundo longo (dur >= 2 s) que começou antes do trecho entra no início dele e corta no fim do trecho (corte seco).
// Eventos (window.__events) seguem o mesmo mapa; 'word:X' que não existe no Short vira 'scene:<id>@t'.
(() => {
  const EPS = 1e-6;
  window.shortCut = (base, o) => {
    const M = o.map, SEG = [], F = o.from || 0;
    for (let i = 0; i < M.length - 1; i++) {
      const [s0, b0] = M[i], [s1, b1] = M[i + 1];
      if (s1 - s0 > EPS) SEG.push({ s0, s1, b0, b1, r: (b1 - b0) / (s1 - s0) });
    }
    // trechos contínuos (sem corte seco entre segmentos vizinhos)
    const RUN = [];
    SEG.forEach((g, i) => { const p = SEG[i - 1]; if (p && Math.abs(p.s1 - g.s0) < EPS && Math.abs(p.b1 - g.b0) < 1e-3) RUN[RUN.length - 1].push(g); else RUN.push([g]); });
    const fwd = (s) => { let g = SEG[0]; for (const x of SEG) if (s >= x.s0 - EPS) g = x; return g.b0 + (s - g.s0) * g.r; };
    const inRun = (run, b) => { for (const g of run) if (b >= g.b0 - EPS && b <= g.b1 + EPS) return g.s0 + (b - g.b0) / g.r; return b < run[0].b0 ? run[0].s0 : run[run.length - 1].s1; };
    // instante b da base (com duração d) -> lista de { s, d } no Short
    const inv = (b, d = 0) => {
      const out = [];
      for (const run of RUN) {
        const b0 = run[0].b0, b1 = run[run.length - 1].b1, s1 = run[run.length - 1].s1;
        if (b >= b0 - EPS && b < b1) {
          const s = inRun(run, b);
          out.push({ s, d: d >= 2 ? Math.min(inRun(run, b + d), s1 + 0.3) - s : d });
        } else if (d >= 2 && b < b0 && b + d > b0 + 0.3) {
          const s = run[0].s0; out.push({ s, d: Math.min(inRun(run, b + d), s1 + 0.3) - s });
        }
      }
      // tempo da fatia: som longo que começou antes dela entra no início (corte seco)
      return out.map((x) => { let s = x.s - F, d = x.d; if (s < 0 && d >= 2) { d += s; s = 0; } return { s, d }; })
        .filter((x) => x.s >= 0 && x.s < o.dur && (x.d === 0 || x.d > 0.25));
    };
    const fit = (p, d0, d1) => { const q = Object.assign({}, p); if (q.dur != null) q.dur = d1; if (q.hold != null && d0 > 0) q.hold = Math.max(0, q.hold * d1 / d0); return q; };

    // ---- legenda queimada (padrão do canal: Anton, caixa alta, palavra falada em dourado, contorno preto suave)
    const W8 = (o.words || []).map((w) => ({ t: w.start, e: w.end, w: w.word.toUpperCase(), d: w.word.toUpperCase().replace(/[.,:;!]+$/, '') }));
    const PH = [];
    { let cur = [];
      const fim = () => { if (cur.length) PH.push(cur); cur = []; };
      W8.forEach((w, i) => {
        const prev = W8[i - 1];
        if (cur.length && (cur.length >= 3 || (cur.map((x) => x.w).join(' ') + ' ' + w.w).length > 16 || (prev && w.t - prev.e > 0.35))) fim();
        cur.push(w);
        if (/[.,:;?!]$/.test(w.w)) fim();
      });
      fim();
    }
    PH.forEach((p, i) => { p.t0 = p[0].t; p.t1 = PH[i + 1] ? Math.min(PH[i + 1][0].t, p[p.length - 1].e + 0.6) : p[p.length - 1].e + 0.6; });
    const caption = (ctx, s, W, H) => {
      const p = PH.find((x) => s >= x.t0 && s < x.t1); if (!p) return;
      const size = Math.round(104 * W / 1080), y = Math.round(H * 0.7), gap = size * 0.28;
      ctx.font = `400 ${size}px "Anton"`; ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
      const ws = p.map((x) => ctx.measureText(x.d).width), tot = ws.reduce((a, b) => a + b, 0) + gap * (p.length - 1);
      let x = (W - tot) / 2;
      const cur = p.filter((w) => w.t <= s).pop();
      p.forEach((w, i) => {
        ctx.save(); ctx.filter = 'blur(2px)'; ctx.lineJoin = 'round'; ctx.lineWidth = 8 * W / 1080 * 2; ctx.strokeStyle = 'rgba(0,0,0,0.55)'; ctx.strokeText(w.d, x, y); ctx.restore();
        ctx.fillStyle = w === cur ? '#f5c542' : '#f6f1e6'; ctx.fillText(w.d, x, y);
        x += ws[i] + gap;
      });
    };

    // ---- cartão final: thumb do vídeo longo sobre a cena escurecida, enquanto a voz diz "está no vídeo completo"
    let thumb = null;
    if (o.fim) {
      thumb = new Image(); thumb.src = o.fim.img;
      (window.PRELOAD = window.PRELOAD || []).push(thumb.decode().catch(() => { throw new Error('falta ' + o.fim.img); }));
    }
    const card = (ctx, s, W, H) => {
      if (!thumb || s < o.fim.t) return;
      const a = Math.min(1, (s - o.fim.t) / 0.35), e = 1 - Math.pow(1 - a, 3);
      ctx.save(); ctx.fillStyle = `rgba(8,10,14,${0.5 * e})`; ctx.fillRect(0, 0, W, H);
      const w = W * 0.88 * (0.9 + 0.1 * e + 0.012 * (s - o.fim.t)), h = w * thumb.height / thumb.width, x = (W - w) / 2, y = H * 0.42 - h / 2 + (1 - e) * H * 0.04, r = 22 * W / 1080;
      ctx.globalAlpha = e; ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 40 * W / 1080; ctx.shadowOffsetY = 12 * W / 1080;
      ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fillStyle = '#000'; ctx.fill(); ctx.shadowColor = 'transparent';
      ctx.clip(); ctx.drawImage(thumb, x, y, w, h); ctx.restore();
    };

    return Object.assign({}, base, {
      id: o.id, name: `Short: ${o.id} (${base.name})`, duration: o.dur,
      build(S) {
        const api = base.build(S), cam = S.camera, k = o.fovK || 1;
        return {
          update(t) {
            api.update(fwd(t + F));
            if (k !== 1) { cam.fov = 2 * Math.atan(Math.tan(cam.fov * Math.PI / 360) * k) * 360 / Math.PI; cam.updateProjectionMatrix(); }
          },
          overlay(ctx, t, W, H) { if (api.overlay && !o.semBase) { if (o.semTexto === false) api.overlay(ctx, fwd(t + F), W, H); else { const ft = ctx.fillText, st = ctx.strokeText, fr = ctx.fillRect, sr = ctx.strokeRect, rr = ctx.roundRect, dr = ctx.drawImage; ctx.fillText = ctx.strokeText = ctx.strokeRect = ctx.drawImage = () => {}; ctx.roundRect = function () {}; ctx.fillRect = function (x, y, w, h) { if (w >= W * 0.95 && h >= H * 0.95) fr.call(this, x, y, w, h); }; try { api.overlay(ctx, fwd(t + F), W, H); } finally { ctx.fillText = ft; ctx.strokeText = st; ctx.fillRect = fr; ctx.strokeRect = sr; ctx.roundRect = rr; ctx.drawImage = dr; } } } card(ctx, t + F, W, H); caption(ctx, t + F, W, H); },
        };
      },
      sound(k) {
        const map = (n, t, p, f) => { const d = (p && p.dur) || 0; inv(t, d).forEach((x) => f(x.s, fit(p || {}, d, x.d))); };
        const kp = Object.assign({}, k, {
          play: (n, t, p) => map(n, t, p, (s, q) => { if (o.soft && o.soft[n] != null) q.gain = (q.gain == null ? 1 : q.gain) * o.soft[n]; k.play(n, s, q); }),
          tone: (t, p) => map(null, t, p, (s, q) => k.tone(s, q)),
          noise: (t, p) => map(null, t, p, (s, q) => k.noise(s, q)),
        });
        base.sound(kp);
        const has = (w, s) => W8.some((x) => Math.abs(x.t - s) < 0.6 && x.w.replace(/[^\p{L}\d-]/gu, '') === w.toUpperCase().replace(/[^\p{L}\d-]/gu, ''));
        const EV = [];
        (window.__events || []).forEach((e) => inv(e.t).forEach((x) => {
          const m = /^word:(.+)$/.exec(e.reason || '');
          EV.push(Object.assign({}, e, { t: +x.s.toFixed(2), reason: m && has(m[1], x.s + F) ? e.reason : `scene:${o.id}@${x.s.toFixed(2)}` }));
        }));
        EV.sort((a, b) => a.t - b.t);
        window.__events = EV;
      },
    });
  };
})();
