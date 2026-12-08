// SH2d: fatia do Short SH2 (shorts/SH2-quinto-dia.md), vertical 1080x1920, de 18.3 a 20.58 s do Short, a partir da cena B07: cena 13: chuva forte acelerada na lona.
// Mapa: [tempo do Short, tempo da cena B07].
(() => {
  const get = (u) => { const x = new XMLHttpRequest(); x.open('GET', u, false); x.send(); if (x.status !== 200) throw new Error('falta ' + u); return x.responseText; };
  (0, eval)(get('./lib/short.js'));
  (0, eval)(get('./base.js'));
  const words = JSON.parse(get('./words.json')).words;
  window.STYLE = window.shortCut(window.STYLE, {
    id: 'SH2d', from: 18.3, dur: 2.28, fovK: 1.1, words, soft: { engine: 0.3, waves: 0.5, wind: 0.5 },
    map: [[18.30,24.0],[20.58,30.0]],
  });
})();
