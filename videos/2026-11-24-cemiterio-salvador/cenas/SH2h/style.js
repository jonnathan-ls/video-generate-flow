// SH2h: Short SH2 cenas 22-25 (34,98-39,70 s), vertical 1080x1920, a partir da cena B01 sem régua: a câmera sobe,
// o pátio fica translúcido com pontos de luz que se adensam; piso cinza escorre por cima; faixas das vagas.
// Mapa: [tempo do Short, tempo da cena B01].
(() => {
  const get = (u) => { const x = new XMLHttpRequest(); x.open('GET', u, false); x.send(); if (x.status !== 200) throw new Error('falta ' + u); return x.responseText; };
  window.__noRuler = true;
  (0, eval)(get('./lib/short.js'));
  (0, eval)(get('./base.js'));
  (0, eval)(get('./dia.js'));
  const words = JSON.parse(get('./words.json')).words;
  const sc = window.sndWrap(window.STYLE, {
    id: 'SH2h', drop: [[30.7, 30.9]],
    add(k, ev) {
      k.play('impact', 30.80, { gain: 1.25, f: 86 });
      ev(30.80, 'impact', 'piso cinza fecha sobre os pontos', { som: 'heavy earth and stone slamming shut with muffled thud', som_ganho: 3.4 });
    },
  });
  window.STYLE = window.shortCut(sc, {
    id: 'SH2h', from: 34.98, dur: 4.72, fovK: 1.1, words, soft: { engine: 0.3, waves: 0.5, wind: 0.5 },
    map: [[34.98, 25.6], [36.26, 27.2], [38.14, 29.4], [39.06, 31.2], [39.70, 33.0]],
  });
})();
