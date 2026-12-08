// SH2f: Short SH2 cenas 16-18 (23,66-27,44 s), vertical 1080x1920, a partir da cena B08 (C29): o feixe desce até o
// encontro do aterro claro com a terra escura; o contador volta ("DIA 4") e vira "DIA 5" em "quinto".
// Mapa: [tempo do Short, tempo da cena B08]. Overlay e som do bloco-base trocados por próprios (tempo do B08).
(() => {
  const get = (u) => { const x = new XMLHttpRequest(); x.open('GET', u, false); x.send(); if (x.status !== 200) throw new Error('falta ' + u); return x.responseText; };
  (0, eval)(get('./lib/short.js'));
  window.__semOssos = true;
  (0, eval)(get('./base.js'));
  (0, eval)(get('./dia.js'));
  const words = JSON.parse(get('./words.json')).words;
  const QUINTO = 8.06; // vira no vão antes de "No quinto dia" (fala livre 25,74-26,24 s do Short)
  let sc = window.ovWrap(window.STYLE, (ctx, t, W, H) => {
    const a = K.ease.out(K.smooth(6.0, 6.7, t)), dx = -(1 - a) * 420 * (W / 1080);
    if (t < QUINTO) window.diaBox(ctx, W, H, 'DIA 4', -9, t, a, dx);
    else window.diaBox(ctx, W, H, 'DIA 5', QUINTO, t, 1, 0);
  });
  sc = window.sndWrap(sc, {
    id: 'SH2f', drop: [[9.6, 9.76]],
    add(k, ev) {
      k.play('whoosh', 6.1, { dur: 0.5, gain: 0.35 });
      ev(6.15, 'whoosh', 'contador entra pela esquerda', { som: 'a short soft whoosh sliding in', som_dur: 0.5 });
      k.play('tick', QUINTO, { gain: 1.6, f: 3800 }); k.play('thud', QUINTO, { gain: 1.0, f: 78 });
      ev(QUINTO, 'tick', 'contador vira dia 5', { som: 'a mechanical flip counter clicking once', som_dur: 0.2, som_ganho: 4.5 });
    },
  });
  window.STYLE = window.shortCut(sc, {
    id: 'SH2f', from: 23.66, dur: 3.78, fovK: 1.1, words, soft: { engine: 0.3, waves: 0.5, wind: 0.5 }, semTexto: false,
    map: [[23.66, 2.4], [24.80, 4.5], [26.40, 9.68], [27.44, 10.6]],
  });
})();
