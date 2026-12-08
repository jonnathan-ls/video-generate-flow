// SH2c: fatia do Short SH2 (shorts/SH2-quinto-dia.md), vertical 1080x1920, de 11.34 a 18.30 s do Short, a partir da cena B04: cenas 08-12: camadas de aterro caem, entulho.
// Paleta da zona W do B04 trocada para a noite de chuva das fatias vizinhas (céu azul-escuro, luz âmbar na terra) + chuva fina por cima.
// Mapa: [tempo do Short, tempo da cena B04].
(() => {
  const get = (u) => { const x = new XMLHttpRequest(); x.open('GET', u, false); x.send(); if (x.status !== 200) throw new Error('falta ' + u); return x.responseText; };
  (0, eval)(get('./lib/short.js'));
  (0, eval)(get('./base.js'));
  const words = JSON.parse(get('./words.json')).words;
  const MAP = [[11.34,46.8],[12.90,47.3],[14.5,48.6],[15.44,48.85],[17.30,50.3],[18.30,50.4]];
  const shortT = (tb) => { for (let i = 0; i < MAP.length - 1; i++) { const [s0, b0] = MAP[i], [s1, b1] = MAP[i + 1]; if (tb <= b1 || i === MAP.length - 2) return s0 + (s1 - s0) * K.clamp((tb - b0) / (b1 - b0)); } return MAP[0][0]; };
  const R = K.rng(808), DROPS = Array.from({ length: 140 }, () => ({ x: R(), y: R(), v: 0.9 + 0.6 * R(), l: 0.035 + 0.035 * R(), a: 0.10 + 0.14 * R() }));
  const rain = (ctx, t, W, H) => {
    const ts = shortT(t); ctx.save(); ctx.lineWidth = 1.6 * (W / 1080); ctx.lineCap = 'round';
    for (const d of DROPS) {
      const y = ((d.y + ts * d.v * 1.25) % 1.1) - 0.05, x = ((d.x + y * 0.12) % 1) * W, yy = y * H, len = d.l * H;
      ctx.strokeStyle = `rgba(190,205,235,${d.a})`; ctx.beginPath(); ctx.moveTo(x, yy); ctx.lineTo(x - len * 0.12, yy - len); ctx.stroke();
    }
    ctx.restore();
  };
  const base = window.STYLE;
  const sc = Object.assign({}, base, {
    build(S) {
      const api = base.build(S), cam = S.camera, X0 = 2200;
      // câmera própria em tempo do Short: push-in contínuo do corte inteiro até a faixa de terra encher o quadro
      // olhar um pouco de cima (22°) seguindo o topo do aterro que sobe: a terra ocupa ~70% do quadro o tempo todo
      const CP = [[11.34, [X0 + 10.35, 1.74, 4.17]], [12.4, [X0 + 9.65, 1.71, 3.99]], [15.06, [X0 + 8.05, 2.10, 3.71]], [17.3, [X0 + 6.65, 2.55, 3.48]], [18.3, [X0 + 6.05, 2.60, 3.34]]];
      const CA = [[11.34, [X0 + 10.0, 0.05, 0]], [12.4, [X0 + 9.3, 0.1, 0]], [15.06, [X0 + 7.7, 0.6, 0]], [17.3, [X0 + 6.3, 1.15, 0]], [18.3, [X0 + 5.7, 1.25, 0]]];
      { const THREE = S.THREE, bx = new THREE.Mesh(new THREE.BoxGeometry(60, 8, 1.0), new THREE.MeshStandardMaterial({ color: '#4f3122', roughness: 0.95, flatShading: true })); bx.position.set(X0 + 5, -5.3, -0.49); bx.receiveShadow = true; S.scene.add(bx); const fl = new THREE.PointLight('#ffae66', 26, 0, 2); fl.position.set(X0 + 7.5, -1.2, 4.5); S.scene.add(fl); }
      const pp = K.mpath(CP), pa = K.mpath(CA);
      return { update: (t) => { api.update(t); const ts = shortT(t); K.look(cam, pp(ts), pa(ts), 38);}, overlay: (ctx, t, W, H) => { if (api.overlay) api.overlay(ctx, t, W, H); rain(ctx, t, W, H); } }; },
  });
  window.STYLE = window.shortCut(sc, {
    id: 'SH2c', from: 11.34, dur: 6.96, fovK: 1.1, words, soft: { engine: 0.3, waves: 0.5, wind: 0.5 },
    map: MAP,
  });
})();
