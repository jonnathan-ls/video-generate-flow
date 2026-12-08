// SH1b: fatia do Short SH1 (shorts/SH1-*.txt), vertical 1080×1920, de 17.7 a 48.4 s do Short, a partir da cena B08.
// Mapa: [tempo do Short, tempo da cena B08]; âncora = a mesma palavra nas duas vozes. Fechar com: _motor/short.sh SH1 SH1a SH1b
(() => {
  const get = (u) => { const x = new XMLHttpRequest(); x.open('GET', u, false); x.send(); if (x.status !== 200) throw new Error('falta ' + u); return x.responseText; };
  (0, eval)(get('./lib/short.js'));
  (0, eval)(get('./base.js'));
  const words = JSON.parse(get('./words.json')).words;
  window.STYLE = window.shortCut(window.STYLE, {
    id: 'SH1b', from: 17.7, dur: 30.7, fovK: 1.1, words, soft: { engine: 0.3, waves: 0.5, wind: 0.5 }, fim: { t: 45.4, img: './thumb.jpg' },
    map: [
      [17.7, 16.6],
      [18.2, 17.2],
      [19.32, 18.6],
      [20.2, 19.3],
      [20.2, 42.9],
      [20.58, 43.3],
      [24.1, 46.8],
      [26.52, 49.1],
      [27.9, 50.4],
      [27.9, 6.2],
      [28.44, 6.5],
      [31.3, 9.6],
      [31.3, 23.1],
      [31.9, 23.8],
      [31.9, 25.3],
      [32.2, 25.6],
      [33.3, 26.7],
      [34.6, 27.9],
      [34.74, 28.7],
      [36.22, 31.7],
      [38.7, 33.9],
      [39.58, 35.0],
      [41.16, 37.5],
      [42.0, 38.4],
      [42.0, 56.8],
      [48.4, 63.0],
    ],
  });
})();
