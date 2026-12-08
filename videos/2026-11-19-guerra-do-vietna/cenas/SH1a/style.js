// SH1a: fatia do Short SH1 (shorts/SH1-*.txt), vertical 1080×1920, de 0 a 17.7 s do Short, a partir da cena ANC.
// Mapa: [tempo do Short, tempo da cena ANC]; âncora = a mesma palavra nas duas vozes. Fechar com: _motor/short.sh SH1 SH1a SH1b
(() => {
  const get = (u) => { const x = new XMLHttpRequest(); x.open('GET', u, false); x.send(); if (x.status !== 200) throw new Error('falta ' + u); return x.responseText; };
  (0, eval)(get('./lib/short.js'));
  (0, eval)(get('./base.js'));
  const words = JSON.parse(get('./words.json')).words;
  window.STYLE = window.shortCut(window.STYLE, {
    id: 'SH1a', from: 0, dur: 17.7, fovK: 1.1, words, soft: { engine: 0.3, waves: 0.5, wind: 0.5 },
    map: [
      [0, 2.6],
      [6.9, 8.6],
      [6.9, 0.0],
      [8.2, 1.3],
      [8.2, 9.0],
      [8.46, 9.2],
      [10.48, 10.6],
      [12.7, 12.6],
      [13.0, 12.9],
      [13.0, 17.0],
      [15.7, 20.3],
      [17.44, 22.1],
      [17.7, 22.4],
    ],
  });
})();
