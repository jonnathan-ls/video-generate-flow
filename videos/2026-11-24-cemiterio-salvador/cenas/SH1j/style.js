// SH1j: fatia do Short SH1 (shorts/SH1-mapa.md), vertical 1080×1920, de 28.3 a 32.6 s do Short, a partir da cena B08.
// Mapa: [tempo do Short, tempo da cena B08]. Fechar com: bash _motor/short.sh SH1 SH1a SH1b SH1c SH1d SH1e SH1f SH1g SH1h SH1i SH1j SH1k SH1l
(() => {
  const get = (u) => { const x = new XMLHttpRequest(); x.open('GET', u, false); x.send(); if (x.status !== 200) throw new Error('falta ' + u); return x.responseText; };
  (0, eval)(get('./lib/short.js'));
  (0, eval)(get('./base.js'));
  const words = JSON.parse(get('./words.json')).words;
  window.STYLE = window.shortCut(window.STYLE, {
    id: 'SH1j', from: 28.3, dur: 4.3, fovK: 1.1, words, soft: { engine: 0.3, waves: 0.5, wind: 0.5 },
    map: [[28.3,11.0],[30.3,15.5],[30.3,34.1],[32.6,37.2]],
  });
})();
