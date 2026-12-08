// SH3b: fatia do Short SH3 (shorts/SH3-*.txt), vertical 1080×1920, de 7.7 a 11.2 s do Short, a partir da cena B06.
// Mapa: [tempo do Short, tempo da cena B06]; âncora = a mesma palavra nas duas vozes. Fechar com: _motor/short.sh SH3 SH3a SH3b SH3c SH3d SH3e SH3f
(() => {
  const get = (u) => { const x = new XMLHttpRequest(); x.open('GET', u, false); x.send(); if (x.status !== 200) throw new Error('falta ' + u); return x.responseText; };
  (0, eval)(get('./lib/short.js'));
  (0, eval)(get('./base.js'));
  const words = JSON.parse(get('./words.json')).words;
  window.STYLE = window.shortCut(window.STYLE, {
    id: 'SH3b', from: 7.7, dur: 3.5, fovK: 1.1, words, soft: { engine: 0.3, waves: 0.5, wind: 0.5 },
    map: [
      [7.7, 6.4],
      [9.34, 7.9],
      [11.2, 9.6],
    ],
  });
})();
