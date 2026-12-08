// SH1h: fatia do Short SH1 (shorts/SH1-mapa.md), vertical 1080×1920, de 24.9 a 26.8 s do Short, a partir da cena B07.
// Mapa: [tempo do Short, tempo da cena B07]. Fechar com: bash _motor/short.sh SH1 SH1a SH1b SH1c SH1d SH1e SH1f SH1g SH1h SH1i SH1j SH1k SH1l
(() => {
  const get = (u) => { const x = new XMLHttpRequest(); x.open('GET', u, false); x.send(); if (x.status !== 200) throw new Error('falta ' + u); return x.responseText; };
  (0, eval)(get('./lib/short.js'));
  (0, eval)(get('./base.js'));
  const words = JSON.parse(get('./words.json')).words;
  window.STYLE = window.shortCut(window.STYLE, {
    id: 'SH1h', from: 24.9, dur: 1.9, fovK: 1.1, words, soft: { engine: 0.3, waves: 0.5, wind: 0.5 },
    map: [[24.9,21.5],[26.8,25.5]],
  });
})();
