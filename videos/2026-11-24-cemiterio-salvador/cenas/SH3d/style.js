// SH3d: Short SH3, 17,90-22,10 s, a partir da cena B03 zona T: a carroça com 4 volumes sob pano cinza segue pela estrada
// de terra ("os corpos foram enterrados"); em "cemitério de indigentes" a poeira da estrada sobe e cobre o fim do caminho
// (não mostra onde fica o cemitério). Mapa: [tempo do Short, tempo da cena B03].
(() => {
  const get = (u) => { const x = new XMLHttpRequest(); x.open('GET', u, false); x.send(); if (x.status !== 200) throw new Error('falta ' + u); return x.responseText; };
  (0, eval)(get('./lib/short.js'));
  (0, eval)(get('./base.js'));
  const words = JSON.parse(get('./words.json')).words;
  const FROM = 17.90, DUR = 4.20;
  const MAP = [[17.90, 42.55], [22.10, 45.70]];
  const shortT = (tb) => MAP[0][0] + (MAP[1][0] - MAP[0][0]) * K.clamp((tb - MAP[0][1]) / (MAP[1][1] - MAP[0][1]));
  const haze = (ctx, t, W, H) => {
    const s = shortT(t), k = K.ease.inOut(K.clamp((s - 20.5) / 1.3));
    if (k <= 0.001) return;
    ctx.save();
    const g = ctx.createLinearGradient(0, H * 0.15, 0, H * 0.75);
    g.addColorStop(0, `rgba(226,206,172,${0.0})`); g.addColorStop(0.45, `rgba(226,206,172,${0.55 * k})`); g.addColorStop(1, `rgba(214,190,150,${0.35 * k})`);
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    for (let i = 0; i < 9; i++) {
      const r = K.hash(i, 71), x = ((r + s * 0.03 * (1 + r)) % 1) * W, y = H * (0.42 + 0.12 * K.hash(i, 72)), rr = W * (0.25 + 0.2 * K.hash(i, 73));
      const rg = ctx.createRadialGradient(x, y, 0, x, y, rr); rg.addColorStop(0, `rgba(236,218,186,${0.28 * k})`); rg.addColorStop(1, 'rgba(236,218,186,0)');
      ctx.fillStyle = rg; ctx.fillRect(0, 0, W, H);
    }
    ctx.restore();
  };
  const base = window.STYLE;
  const sc = Object.assign({}, base, {
    build(S) {
      const api = base.build(S), cam = S.camera;
      const upd = (t) => {
        api.update(t);
        const c = window.__B03.cart.position, u = K.clamp((shortT(t) - FROM) / DUR), e = K.ease.inOut(u);
        const p = [c.x + 7.6 - 1.4 * e, 1.5 + 1.1 * e, 8.6 + 1.2 * e], a = [c.x + 1.7 + 0.6 * e, 0.95, -0.2];
        K.look(cam, p, a, 58 - 3 * e, 0); K.focus(cam, a, 0.006);
      };
      return { update: upd, overlay: (ctx, t, W, H) => { if (api.overlay) api.overlay(ctx, t, W, H); haze(ctx, t, W, H); } }; },
  });
  window.STYLE = window.shortCut(sc, { id: 'SH3d', from: FROM, dur: DUR, fovK: 1, words, soft: { engine: 0.3, waves: 0.5, wind: 0.5 }, map: MAP });
})();
