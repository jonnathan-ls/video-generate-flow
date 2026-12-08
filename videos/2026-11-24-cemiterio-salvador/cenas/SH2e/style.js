// SH2e: fatia do Short SH2 (shorts/SH2-quinto-dia.md), vertical 1080x1920, de 20.58 a 23.66 s do Short, a partir da cena B07: cenas 14-15: câmera desce, régua crava em ~3 m.
// Mapa: [tempo do Short, tempo da cena B07].
(() => {
  const get = (u) => { const x = new XMLHttpRequest(); x.open('GET', u, false); x.send(); if (x.status !== 200) throw new Error('falta ' + u); return x.responseText; };
  (0, eval)(get('./lib/short.js'));
  (0, eval)(get('./base.js'));
  const words = JSON.parse(get('./words.json')).words;
  window.STYLE = window.shortCut(window.STYLE, {
    id: 'SH2e', from: 20.58, dur: 3.08, fovK: 1.1, words, soft: { engine: 0.3, waves: 0.5, wind: 0.5 },
    map: [[20.58,49.0],[22.02,56.61],[23.66,58.5]],
  });
})();
