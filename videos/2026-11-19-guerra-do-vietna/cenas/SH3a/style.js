// SH3a: fatia do Short SH3 (shorts/SH3-*.txt), vertical 1080×1920, de 0 a 7.7 s do Short, a partir da cena B05.
// Mapa: [tempo do Short, tempo da cena B05]; âncora = a mesma palavra nas duas vozes. Fechar com: _motor/short.sh SH3 SH3a SH3b SH3c SH3d SH3e SH3f
(() => {
  const get = (u) => { const x = new XMLHttpRequest(); x.open('GET', u, false); x.send(); if (x.status !== 200) throw new Error('falta ' + u); return x.responseText; };
  (0, eval)(get('./lib/short.js'));
  (0, eval)(get('./base.js'));
  const words = JSON.parse(get('./words.json')).words;
  window.STYLE = window.shortCut(window.STYLE, {
    id: 'SH3a', from: 0, dur: 7.7, fovK: 1.1, words, soft: { engine: 0.3, waves: 0.5, wind: 0.5 },
    map: [
      [0, 20.85],
      [2.32, 23.2],
      [4.56, 24.6],
      [5.6, 25.8],
      [7.2, 27.5],
      [7.7, 28.0],
    ],
  });
})();
