// Pátio de hoje, de dia (Short SH3 cenas 16-19 e 25-26): troca a noite chuvosa do B01 por um dia nublado cinza,
// marca de giz que vira retângulo escuro, portão do pátio visto da rua e a etiqueta de data (régua Low-Poly).
(() => {
  // dia nublado: céu, névoa, sol e luz do céu trocados a cada quadro (o B01 repõe a noite no update dele)
  window.diaCinza = (S, X) => {
    const { THREE, scene } = S, C = (c) => new THREE.Color(c);
    const lamps = []; scene.traverse((o) => { if (o.isPointLight && o.distance === 24 && o.intensity === 34) lamps.push(o); });
    const hemi = new THREE.HemisphereLight('#e4eaf0', '#77726a', 1.6); scene.add(hemi);
    return () => {
      const u = X.sky.material.uniforms;
      u.top.value.set('#8d9aa8'); u.mid.value.set('#bcc3ca'); u.low.value.set('#d6d8d8');
      scene.fog.color.copy(C('#c3c8cc')); scene.fog.near = 40; scene.fog.far = 230;
      X.sun.color.set('#f3efe6'); X.sun.intensity = 3.4; X.sun.target.position.set(0, 0, -4); X.sun.position.set(-22, 34, -8);
      X.skyL.color.set('#d3dbe4'); X.skyL.intensity = 1.5;
      if (X.moon) X.moon.visible = false;
      X.rain.visible = false; window.__rainOp = 0;
      lamps.forEach((l) => { l.intensity = 0; });
      if (X.mover) X.mover.visible = false;
    };
  };

  // marca de giz (contorno de ~1,1 x 2,2 m) que vira um retângulo aberto, escuro
  window.gizMark = (THREE, scene, x, z) => {
    const g = new THREE.Group(); g.position.set(x, 0.03, z); scene.add(g);
    const chalk = new THREE.MeshBasicMaterial({ color: '#eeebe2', transparent: true, opacity: 0, depthWrite: false, toneMapped: false });
    const W = 1.15, D = 2.25, w = 0.07, rnd = K.rng('SH3giz'), segs = [];
    for (const [ax, az, bx, bz] of [[-W / 2, -D / 2, W / 2, -D / 2], [W / 2, -D / 2, W / 2, D / 2], [W / 2, D / 2, -W / 2, D / 2], [-W / 2, D / 2, -W / 2, -D / 2]]) {
      for (let k = 0; k < 2; k++) {
        const len = Math.hypot(bx - ax, bz - az), piv = new THREE.Group(), j = (rnd() - 0.5) * 0.03;
        piv.position.set(ax + j, 0.002 * k, az + j); piv.rotation.y = Math.atan2(bx - ax, bz - az) + (rnd() - 0.5) * 0.02;
        const m = new THREE.Mesh(new THREE.BoxGeometry(w * (0.7 + 0.4 * rnd()), 0.004, len + w), chalk); m.position.z = len / 2; m.renderOrder = 14;
        piv.add(m); g.add(piv); segs.push(piv);
      }
    }
    // cova: textura com bordas de terra e fundo quase preto (vista de cima lê como buraco)
    const tex = K.canvasTex(128, 256, (c, cw, ch) => {
      c.fillStyle = '#5b3c25'; c.fillRect(0, 0, cw, ch);
      const gr = c.createLinearGradient(0, 0, 0, ch); gr.addColorStop(0, '#3a2416'); gr.addColorStop(1, '#2a190f');
      c.fillStyle = gr; c.fillRect(10, 14, cw - 20, ch - 28);
      c.fillStyle = '#120b07'; c.fillRect(22, 34, cw - 44, ch - 68);
      for (let i = 0; i < 60; i++) { c.fillStyle = `rgba(${90 + i % 40},${60 + i % 25},38,0.5)`; c.fillRect(K.hash(i, 1) * cw, K.hash(i, 2) * ch, 3, 3); }
    });
    const pitMat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: 0, depthWrite: false, toneMapped: false });
    const pit = new THREE.Mesh(new THREE.PlaneGeometry(W - 0.06, D - 0.06), pitMat); pit.rotation.x = -Math.PI / 2; pit.position.y = 0.001; pit.renderOrder = 13; g.add(pit);
    return (kGiz, kCova, kVis) => {
      g.visible = kVis > 0.01 && kGiz > 0.001;
      chalk.opacity = 0.95 * kVis * (1 - 0.35 * kCova);
      segs.forEach((s, i) => { const u = K.clamp(kGiz * 4.6 - Math.floor(i / 2) * 1.05); s.scale.set(1, 1, Math.max(0.001, u)); });
      pitMat.opacity = kVis * kCova; pit.visible = kCova > 0.01; pit.scale.set(1, Math.max(0.001, kCova), 1);
    };
  };

  // portão do pátio na beira da rua (z = 17,8): muro baixo, dois pilares, cancela levantada; carros entrando e passando
  window.portao = (THREE, scene, X) => {
    const g = new THREE.Group(); g.visible = false; scene.add(g);
    const M = (c) => new THREE.MeshStandardMaterial({ color: c, flatShading: true, roughness: 0.9 });
    const box = (w, h, d, x, y, z, c) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), M(c)); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; g.add(m); return m; };
    const ZW = 17.8;
    box(21.6, 1.25, 0.3, -7.2, 0.62, ZW, '#b7b1a6'); box(21.6, 0.1, 0.42, -7.2, 1.28, ZW, '#8e8981');
    box(9.6, 1.25, 0.3, 13.2, 0.62, ZW, '#b7b1a6'); box(9.6, 0.1, 0.42, 13.2, 1.28, ZW, '#8e8981');
    for (const px of [3.6, 8.4]) { box(0.55, 2.3, 0.55, px, 1.15, ZW, '#a7a198'); box(0.7, 0.14, 0.7, px, 2.35, ZW, '#7f7a73'); }
    const arm = new THREE.Group(); arm.position.set(8.0, 1.05, ZW + 0.3); g.add(arm);
    for (let i = 0; i < 6; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.1, 0.1), M(i % 2 ? '#e8e4da' : '#b8402e')); m.position.x = -0.31 - i * 0.62; arm.add(m); }
    arm.rotation.z = -1.25;
    box(0.5, 1.0, 0.4, 8.0, 0.5, ZW + 0.3, '#d9a43a');
    // placa genérica sem texto, faixa da calçada e meio-fio
    box(36, 0.12, 2.2, 0, 0.06, ZW + 1.4, '#9a958c'); box(36, 0.16, 0.18, 0, 0.08, ZW + 2.5, '#d8d4cb');
    const car = (src) => { const m = src.clone(); m.traverse((o) => { if (o.isLight) o.intensity = 0; }); m.visible = true; g.add(m); return m; };
    const c1 = car(X.mover), c2 = car(X.tlCars[6] ? X.tlCars[6].m : X.mover);
    return {
      update(tl) {
        g.visible = tl >= 0; if (tl < 0) return;
        // carro 1 entra pelo portão (do meio-fio para dentro do pátio)
        const u1 = K.ease.inOut(K.clamp(tl / 1.6));
        c1.rotation.y = Math.PI; c1.position.set(6.0, 0, K.lerp(20.8, 11.0, u1));
        // carro 2 passa pela rua, da esquerda para a direita
        c2.rotation.y = Math.PI / 2; c2.position.set(K.lerp(-6, 22, K.clamp((tl - 0.1) / 1.6)), 0, 21.2);
      },
    };
  };

  // etiqueta de data: faixa branca com texto escuro (igual à do forca.js), entra com um pulo; pulse > 0 pulsa
  window.tagBox = window.tagBox || ((ctx, W, H, txt, since, t, a = 1, yK = 0.15, pulse = 0) => {
    if (a <= 0.01 || t < since) return;
    const s = W / 1080, pop = K.clamp((t - since) / 0.3), e = 1 - Math.pow(1 - pop, 3);
    const pz = 1 + pulse * 0.035 * Math.sin((t - since) * 6.5);
    ctx.save(); ctx.globalAlpha = a * K.clamp(pop * 2.5);
    ctx.font = `400 ${Math.round(74 * s)}px "Anton"`; ctx.textBaseline = 'middle'; ctx.textAlign = 'center';
    const w = ctx.measureText(txt).width + 76 * s, h = 112 * s, cx = W / 2, cy = H * yK + (1 - e) * 26 * s;
    ctx.translate(cx, cy); ctx.scale((0.86 + 0.14 * e) * pz, (0.86 + 0.14 * e) * pz); ctx.rotate(-0.012);
    ctx.shadowColor = 'rgba(20,16,12,0.35)'; ctx.shadowBlur = 18 * s; ctx.shadowOffsetY = 6 * s;
    ctx.fillStyle = '#fbf6ec'; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 10 * s); ctx.fill();
    ctx.shadowColor = 'transparent';
    ctx.fillStyle = '#b5432c'; ctx.fillRect(-w / 2, -h / 2, 12 * s, h);
    ctx.fillStyle = '#1f1a17'; ctx.fillText(txt, 6 * s, 3 * s);
    ctx.restore();
  });
})();
