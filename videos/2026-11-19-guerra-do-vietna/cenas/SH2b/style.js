// SH2b: fatia do Short SH2 (shorts/SH2-*.txt), vertical 1080×1920, de 42.6 a 59.4 s do Short, a partir da cena B04.
// Mapa: [tempo do Short, tempo da cena B04]; âncora = a mesma palavra nas duas vozes. Fechar com: _motor/short.sh SH2 SH2a SH2b
(() => {
  const get = (u) => { const x = new XMLHttpRequest(); x.open('GET', u, false); x.send(); if (x.status !== 200) throw new Error('falta ' + u); return x.responseText; };
  (0, eval)(get('./lib/short.js'));
  (0, eval)(get('./base.js'));
  const words = JSON.parse(get('./words.json')).words;
  window.STYLE = window.shortCut(window.STYLE, {
    id: 'SH2b', from: 42.6, dur: 16.8, fovK: 1.1, words, soft: { engine: 0.3, waves: 0.5, wind: 0.5 }, fim: { t: 55.6, img: './thumb.jpg' },
    map: [
      [42.6, 11.9],
      [44.0, 13.3],
      [46.0, 14.4],
      [46.8, 15.4],
      [49.3, 18.4],
      [59.4, 29.0],
    ],
  });
})();
