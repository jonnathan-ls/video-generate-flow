// SH2b: fatia do Short SH2 (shorts/SH2-quinto-dia.md), vertical 1080x1920, de 7.08 a 11.34 s do Short, a partir da cena B07: cenas 05-07: pás na borda, régua desce e para em 1,5 m, passa.
// Mapa: [tempo do Short, tempo da cena B07].
(() => {
  const get = (u) => { const x = new XMLHttpRequest(); x.open('GET', u, false); x.send(); if (x.status !== 200) throw new Error('falta ' + u); return x.responseText; };
  (0, eval)(get('./lib/short.js'));
  (0, eval)(get('./base.js'));
  const words = JSON.parse(get('./words.json')).words;
  window.STYLE = window.shortCut(window.STYLE, {
    id: 'SH2b', from: 7.08, dur: 4.26, fovK: 1.1, words, soft: { engine: 0.3, waves: 0.5, wind: 0.5 },
    map: [[7.08,41.0],[9.22,43.09],[10.22,44.0],[11.34,45.2]],
  });
})();
