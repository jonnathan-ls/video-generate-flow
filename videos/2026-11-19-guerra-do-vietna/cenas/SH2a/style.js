// SH2a: fatia do Short SH2 (shorts/SH2-*.txt), vertical 1080×1920, de 0 a 42.6 s do Short, a partir da cena B03.
// Mapa: [tempo do Short, tempo da cena B03]; âncora = a mesma palavra nas duas vozes. Fechar com: _motor/short.sh SH2 SH2a SH2b
(() => {
  const get = (u) => { const x = new XMLHttpRequest(); x.open('GET', u, false); x.send(); if (x.status !== 200) throw new Error('falta ' + u); return x.responseText; };
  (0, eval)(get('./lib/short.js'));
  (0, eval)(get('./base.js'));
  const words = JSON.parse(get('./words.json')).words;
  window.STYLE = window.shortCut(window.STYLE, {
    id: 'SH2a', from: 0, dur: 42.6, fovK: 1.1, words, soft: { engine: 0.3, waves: 0.5, wind: 0.5 },
    map: [
      [0, 13.4],
      [4.5, 16.6],
      [4.5, 51.0],
      [8.9, 55.3],
      [8.9, 0.3],
      [9.4, 0.74],
      [12.26, 3.8],
      [13.6, 7.06],
      [16.24, 9.8],
      [17.7, 11.34],
      [18.68, 12.34],
      [19.44, 13.18],
      [22.1, 15.96],
      [23.5, 17.88],
      [25.1, 19.7],
      [27.75, 23.0],
      [27.75, 27.2],
      [28.2, 28.9],
      [29.8, 30.2],
      [30.5, 30.8],
      [31.1, 31.7],
      [32.1, 32.5],
      [33.1, 33.1],
      [33.1, 40.3],
      [33.5, 40.7],
      [34.8, 42.0],
      [37.1, 44.2],
      [38.1, 45.1],
      [39.3, 46.0],
      [40.0, 47.6],
      [40.7, 48.2],
      [40.95, 48.6],
      [40.95, 50.5],
      [41.6, 51.0],
      [42.6, 52.0],
    ],
  });
})();
