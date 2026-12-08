// Poço de cima (Short SH2, cenas novas 01-04 e 26-27): reaproveita o mundo do B08 (zona W, vala de ~3 m aberta no
// pátio, noite) sem lona, lanterna, mapa nem macro; chuva caindo dentro do poço, carros parados nas vagas,
// esqueletos pontilhados em âmbar "imaginados" sob o poço e o contador de dias no canto.
// Uso: window.STYLE = window.shortCut(window.poco({...}), {..., semTexto: false}) — tempo local (0..dur).
(() => {
  // esqueleto deitado, visto de cima: comprimento ao longo de x (vertical na tela), largura em z
  const skelPts = (seed) => {
    const r = K.rng(seed), P = [], step = 0.034;
    const line = (a, b) => { const n = Math.max(2, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / step)); for (let i = 0; i <= n; i++) P.push([K.lerp(a[0], b[0], i / n), K.lerp(a[1], b[1], i / n)]); };
    const ell = (c, a, b, a0 = 0, a1 = Math.PI * 2) => { const n = Math.round((a1 - a0) * Math.max(a, b) / step); for (let i = 0; i <= n; i++) { const t = a0 + (a1 - a0) * i / n; P.push([c[0] + a * Math.cos(t), c[1] + b * Math.sin(t)]); } };
    ell([0.11, 0], 0.11, 0.095);                          // crânio
    ell([0.2, 0], 0.045, 0.06, -1.2, 1.2);                // mandíbula
    line([0.26, 0], [0.98, 0]);                           // coluna
    for (let k = 0; k < 6; k++) {                         // costelas
      const uc = 0.33 + k * 0.065, w = 0.17 - k * 0.006;
      for (const s of [-1, 1]) { const n = 9; for (let i = 0; i <= n; i++) { const v = s * w * i / n; P.push([uc + 0.06 * (i / n) ** 2, v]); } }
    }
    line([0.29, -0.2], [0.29, 0.2]);                      // clavículas
    ell([1.02, 0], 0.07, 0.16);                           // bacia
    for (const s of [-1, 1]) {
      line([0.3, s * 0.21], [0.62, s * 0.25]); line([0.62, s * 0.25], [0.9, s * 0.2]);      // braços
      line([1.08, s * 0.09], [1.44, s * 0.12]); line([1.44, s * 0.12], [1.78, s * 0.11]);   // pernas
      line([1.78, s * 0.11], [1.84, s * 0.16]);                                             // pés
    }
    return P.map(([u, v]) => [u + (r() - 0.5) * 0.012, v + (r() - 0.5) * 0.012, r()]);
  };

  // grupo de pontos âmbar (aditivo, por cima de tudo); 4 lotes por esqueleto para sumir aos poucos
  window.skelDots = (THREE, parent, list) => {
    const lots = [];
    list.forEach(([x, y, z, rot, seed]) => {
      const pts = skelPts(seed), c = Math.cos(rot), s = Math.sin(rot);
      for (let L = 0; L < 4; L++) {
        const arr = [];
        pts.filter((p) => Math.floor(p[2] * 4) === L).forEach(([u, v]) => { const lu = (u - 0.92) * 1.3, lv = v * 1.3; arr.push(x + lu * c - lv * s, y, z + lu * s + lv * c); });
        const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(arr, 3));
        const m = new THREE.PointsMaterial({ color: '#ffb547', size: 0.09, sizeAttenuation: true, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthTest: false, depthWrite: false, fog: false, toneMapped: false });
        const p = new THREE.Points(g, m); p.renderOrder = 20; p.frustumCulled = false; parent.add(p); lots.push({ p, m, L, seed });
      }
    });
    return (k, kOut, t) => lots.forEach(({ p, m, L, seed }, i) => {
      const inn = K.clamp(k * 1.6 - (Math.floor(i / 4) * 0.18)), out = K.clamp(kOut * 1.5 - L * 0.17);
      const a = 0.9 * K.ease.out(inn) * (1 - out) * (0.85 + 0.15 * Math.sin(t * 9 + seed + L));
      m.opacity = a; p.visible = a > 0.01;
    });
  };

  // contador de dias no canto de cima: caixa escura, filete âmbar, número que vira de baixo para cima
  window.diaBox = (ctx, W, H, txt, since, t, a = 1, dx = 0) => {
    if (a <= 0.01) return;
    const s = W / 1080, x = 64 * s + dx, y = 150 * s, h = 118 * s, pop = K.clamp((t - since) / 0.28), e = 1 - Math.pow(1 - pop, 3);
    ctx.save(); ctx.globalAlpha = a;
    ctx.font = `400 ${Math.round(84 * s)}px "Anton"`; ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
    const w = ctx.measureText(txt).width + 70 * s;
    ctx.fillStyle = 'rgba(10,13,26,0.78)'; ctx.beginPath(); ctx.roundRect(x, y, w, h, 14 * s); ctx.fill();
    ctx.fillStyle = '#f2a93b'; ctx.fillRect(x, y, 10 * s, h);
    ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
    const sc = 1 + 0.18 * (1 - e) * (pop < 1 ? 1 : 0);
    ctx.translate(x + 40 * s, y + h / 2 + (1 - e) * h * 0.7); ctx.scale(sc, sc);
    ctx.fillStyle = pop < 1 ? '#ffd27a' : '#f6efe0'; ctx.fillText(txt, 0, 2 * s);
    ctx.restore();
    if (pop < 1) { ctx.strokeStyle = `rgba(255,190,90,${0.9 * (1 - e)})`; ctx.lineWidth = 5 * s; ctx.beginPath(); ctx.roundRect(x - 8 * s * e, y - 8 * s * e, w + 16 * s * e, h + 16 * s * e, 18 * s); ctx.stroke(); }
    ctx.restore();
  };

  // carros parados nas vagas pintadas (low-poly simples)
  const addCars = (THREE, gW, B, list) => {
    const b = B(777), cols = ['#8a3b34', '#3e5a7a', '#c9c2b0', '#2f3a40', '#7a6a3a', '#5b6b5a', '#a7a9ad'];
    list.forEach(([x, z, ci, rot], i) => {
      const c = Math.cos(rot || 0), sn = Math.sin(rot || 0), P = (lx, y, lz) => [x + lx * c + lz * sn, y, z - lx * sn + lz * c];
      const col = cols[ci % cols.length];
      b.box(1.8, 0.62, 4.1, P(0, 0.52, 0), col, { amt: 0.25, rot: [0, rot || 0, 0] });
      b.box(1.56, 0.5, 2.1, P(0, 1.06, -0.25), [col, '#2a3140'], { amt: 0.35, rot: [0, rot || 0, 0] });
      b.box(1.5, 0.42, 0.06, P(0, 1.05, 0.83), '#1c2433', { amt: 0.1, rot: [0, rot || 0, 0] });
      for (const [wx, wz] of [[-0.86, 1.3], [0.86, 1.3], [-0.86, -1.3], [0.86, -1.3]]) b.cyl(0.34, 0.34, 0.26, 8, P(wx, 0.34, wz), '#15171c', { amt: 0.1, rot: [0, rot || 0, Math.PI / 2] });
    });
    const m = b.mesh(); m.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } }); gW.add(m);
  };

  window.poco = (o) => {
    const base = window.STYLE, TB = 44.6;
    return Object.assign({}, base, {
      id: o.id, name: o.id + ' poço de cima', duration: o.dur,
      build(S) {
        const { THREE, camera } = S;
        const api = base.build(S), X = window.__B08;
        addCars(THREE, X.gW, X.B, [[8.75, -6.5, 0], [-6.25, -6.5, 1], [13.75, 6.5, 2], [-11.25, 6.5, 3], [6.25, 6.5, 4], [-13.75, -6.5, 5], [11.25, -6.5, 6], [-8.75, 6.5, 2]]);
        const skel = o.skel ? window.skelDots(THREE, X.gW, [[-0.9, -3.3, -1.15, 0.08, 11], [1.3, -3.3, 1.05, -0.12, 12], [3.5, -3.3, -1.6, 0.2, 13], [-3.6, -3.3, 1.5, -0.15, 14]]) : null;
        const pos = K.mpath(o.cam.map(([t, p]) => [t, p])), aim = K.mpath(o.cam.map(([t, , a]) => [t, a]));
        const fovs = o.cam.map(([t, , , f]) => [t, f || 50]);
        const fovAt = (t) => { let i = 0; while (i < fovs.length - 1 && fovs[i + 1][0] < t) i++; const [t0, f0] = fovs[i], [t1, f1] = fovs[Math.min(i + 1, fovs.length - 1)]; return t1 > t0 ? K.lerp(f0, f1, K.ease.inOut(K.clamp((t - t0) / (t1 - t0)))) : f0; };
        return {
          update(t) {
            window.__rainT = 40 + t; window.__rainOp = o.rainOp ?? 0.36; window.__rainInPit = true;
            api.update(TB);
            for (const k of ['patch', 'tarpMesh', 'tarpRigG', 'rope', 'pivot', 'c29Cone', 'plan', 'lockBeamsG']) if (X[k]) X[k].visible = false;
            if (X.lan && X.lan.light) X.lan.light.intensity = 0;
            X.c29Spot.intensity = 0; X.rimGlow.material.opacity = 0;
            X.pitGlowUp.intensity = o.glow ?? 9;
            X.fillLow.intensity = 3.2;
            const p = pos(t), a = aim(t);
            K.look(camera, p, a, fovAt(t), o.roll ? o.roll(t) : 0); K.focus(camera, a, 0.003);
            X.sky.position.copy(camera.position);
            if (skel) skel(o.skel.in(t), o.skel.out(t), t);
          },
          overlay(ctx, t, W, H) { if (o.counter) { const c = o.counter(t); if (c) window.diaBox(ctx, W, H, c.txt, c.since, t, c.a ?? 1, c.dx || 0); } },
        };
      },
    });
  };

  // embrulha um bloco reaproveitado trocando o overlay dele por um próprio (tempo do bloco-base)
  window.ovWrap = (base, fn) => Object.assign({}, base, {
    build(S) { const api = base.build(S); return { update: (t) => api.update(t), overlay: (ctx, t, W, H) => fn(ctx, t, W, H) }; },
  });
  // embrulha o som de um bloco reaproveitado: tira trechos (tempo do bloco-base) e acrescenta efeitos próprios
  window.sndWrap = (base, o) => Object.assign({}, base, {
    sound(k) {
      const cut = (t) => (o.drop || []).some(([a, b]) => t >= a && t <= b);
      const kk = Object.assign({}, k, { play: (n, t, p) => { if (!cut(t)) k.play(n, t, p); }, tone: (t, p) => { if (!cut(t)) k.tone(t, p); }, noise: (t, p) => { if (!cut(t)) k.noise(t, p); } });
      base.sound(kk);
      const EV = (window.__events || []).filter((e) => !cut(e.t)); window.__events = EV;
      if (o.add) o.add(k, (t, kind, note, x = {}) => EV.push(Object.assign({ t: +t.toFixed(2), kind, reason: `scene:${o.id}@${t.toFixed(2)}`, note }, x)));
    },
  });
})();
