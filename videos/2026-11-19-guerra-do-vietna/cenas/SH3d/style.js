// SH3d: fatia do Short SH3 (shorts/SH3-*.txt), vertical 1080×1920, de 29.0 a 40.7 s do Short, a partir da cena B06.
// Mapa: [tempo do Short, tempo da cena B06]; âncora = a mesma palavra nas duas vozes. Fechar com: _motor/short.sh SH3 SH3a SH3b SH3c SH3d SH3e SH3f
(() => {
  const get = (u) => { const x = new XMLHttpRequest(); x.open('GET', u, false); x.send(); if (x.status !== 200) throw new Error('falta ' + u); return x.responseText; };
  (0, eval)(get('./lib/short.js'));
  (0, eval)(get('./base.js'));
  const words = JSON.parse(get('./words.json')).words;
  window.STYLE = window.shortCut(window.STYLE, {
    id: 'SH3d', from: 29.0, dur: 11.7, fovK: 1.1, words, soft: { engine: 0.3, waves: 0.5, wind: 0.5 },
    map: [
      [29.0, 0.0],
      [29.66, 0.9],
      [31.24, 2.4],
      [32.34, 3.5],
      [34.34, 5.7],
      [35.3, 6.5],
      [35.3, 33.3],
      [36.56, 34.6],
      [36.96, 35.0],
      [38.46, 36.4],
      [39.58, 37.5],
      [40.7, 38.6],
    ],
  });
})();
