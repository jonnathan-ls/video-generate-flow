// SH3f: fatia do Short SH3 (shorts/SH3-*.txt), vertical 1080×1920, de 44.4 a 52.6 s do Short, a partir da cena ANC.
// Mapa: [tempo do Short, tempo da cena ANC]; âncora = a mesma palavra nas duas vozes. Fechar com: _motor/short.sh SH3 SH3a SH3b SH3c SH3d SH3f SH3f
(() => {
  const get = (u) => { const x = new XMLHttpRequest(); x.open('GET', u, false); x.send(); if (x.status !== 200) throw new Error('falta ' + u); return x.responseText; };
  (0, eval)(get('./lib/short.js'));
  (0, eval)(get('./base.js'));
  const words = JSON.parse(get('./words.json')).words;
  window.STYLE = window.shortCut(window.STYLE, {
    id: 'SH3f', from: 44.4, dur: 8.2, fovK: 1.1, words, soft: { engine: 0.3, waves: 0.5, wind: 0.5 }, fim: { t: 48.8, img: './thumb.jpg' },
    map: [
      [44.4, 10.9],
      [45.86, 12.9],
      [47.7, 14.3],
      [52.6, 19.0],
    ],
  });
})();
