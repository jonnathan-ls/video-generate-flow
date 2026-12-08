// cena 43a — "cruz", "Y": zoom lento num canto de uma planta antiga da cidade, desenhada à mão em sépia (desenho
// próprio, estilizado; não reproduz a imagem do acervo), até a marca pequena: uma cruz e, ao lado, a letra Y.
// Still no ápice (t = 6): a marca no terço direito, o mapa ao redor ainda legível.
window.STYLE = window.registerStyle((() => {
  const { PAL, B } = LP;
  const APEX = 6;
  const MW = 4.0, MH = 3.0, MARK = [1.25, -0.82]; // marca no canto inferior direito (coords do papel, centro = 0)
  return {
    id: 'cemiterio-q43', name: 'Cena 43 — A cruz e o Y', duration: 7, fonts: [LP.FONT],
    render: { samples: 40, shutter: 0.2, tone: 'neutral', exposure: 1.0, bloom: 0.15, bloomThreshold: 1.5, vignette: 0.22, grain: 0.014, fov: 30, near: 0.01, far: 60, background: '#1a120c', shadows: true },
    build(S) {
      const { THREE, scene, camera } = S;
      K.env(S, { top: '#2a2018', horizon: '#3a2a1c', bottom: '#120c08', intensity: 0.35, panels: [] });
      K.spot(S, { pos: [-1.6, 3.4, 1.6], target: [0.6, 0, -0.3], color: '#ffd3a0', power: 60, angle: 0.75, penumbra: 0.8, soft: 1.5, mapSize: 2048, far: 20 });
      // mesa de madeira escura
      const t = B(43);
      for (let i = 0; i < 9; i++) t.box(1.2, 0.12, 8, [-5 + i * 1.22, -0.07, 0], [PAL.wood, '#4a2e1e', '#5a3a26'][i % 3], { amt: 0.4, jit: 0.01 });
      const tm = t.mesh(); tm.receiveShadow = true; scene.add(tm);
      // ---------------- a planta: textura desenhada em canvas
      const tex = K.canvasTex(2048, 1536, (c, w, h) => {
        const R = K.rng(1786);
        const g = c.createRadialGradient(w / 2, h / 2, h * 0.2, w / 2, h / 2, w * 0.7); g.addColorStop(0, '#ecd9ae'); g.addColorStop(1, '#c9a76e');
        c.fillStyle = g; c.fillRect(0, 0, w, h);
        for (let i = 0; i < 1800; i++) { c.fillStyle = `rgba(120,80,40,${R() * 0.06})`; c.beginPath(); c.arc(R() * w, R() * h, 2 + R() * 18, 0, 7); c.fill(); }
        const ink = 'rgba(70,42,20,0.85)'; c.strokeStyle = ink; c.fillStyle = ink; c.lineCap = 'round';
        // moldura dupla
        c.lineWidth = 6; c.strokeRect(40, 40, w - 80, h - 80); c.lineWidth = 2; c.strokeRect(58, 58, w - 116, h - 116);
        // mar à esquerda com hachuras
        c.lineWidth = 3; c.beginPath(); c.moveTo(560, 58); for (let y = 58; y <= h - 58; y += 40) c.lineTo(520 + Math.sin(y * 0.01) * 70 + R() * 14, y); c.stroke();
        c.lineWidth = 1.2; for (let y = 80; y < h - 70; y += 14) { c.beginPath(); c.moveTo(70, y); c.lineTo(470 + Math.sin(y * 0.01) * 70, y); c.globalAlpha = 0.35; c.stroke(); } c.globalAlpha = 1;
        // escarpa (hachuras curtas) entre cidade baixa e alta
        for (let y = 70; y < h - 70; y += 10) { const x = 700 + Math.sin(y * 0.008) * 60; c.lineWidth = 1.5; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 26, y + 6); c.stroke(); }
        // quadras da cidade (retângulos com hachura leve)
        for (let gy = 0; gy < 8; gy++) for (let gx = 0; gx < 7; gx++) {
          const x = 820 + gx * 150 + R() * 10, y = 110 + gy * 135 + R() * 10, ww = 100 + R() * 30, hh = 85 + R() * 25;
          if (gx > 4 && gy > 4) continue; // canto inferior direito: campo aberto (onde fica a marca)
          c.lineWidth = 2.4; c.strokeRect(x, y, ww, hh); c.lineWidth = 0.8; c.globalAlpha = 0.5;
          for (let k = 8; k < ww + hh; k += 9) { c.beginPath(); c.moveTo(x + Math.min(k, ww), y + Math.max(0, k - ww)); c.lineTo(x + Math.max(0, k - hh), y + Math.min(k, hh)); c.stroke(); }
          c.globalAlpha = 1;
        }
        // igrejas (cruzinha sobre quadrado) espalhadas
        for (const [x, y] of [[900, 250], [1210, 520], [1500, 300], [1050, 900]]) { c.lineWidth = 2; c.strokeRect(x, y, 34, 50); c.beginPath(); c.moveTo(x + 17, y - 4); c.lineTo(x + 17, y - 28); c.moveTo(x + 7, y - 18); c.lineTo(x + 27, y - 18); c.stroke(); }
        // campo aberto no canto: arvorezinhas, caminho tracejado
        for (let i = 0; i < 26; i++) { const x = 1560 + R() * 380, y = 860 + R() * 560; if (Math.hypot(x - 1772, y - 1186) < 110) continue; c.lineWidth = 1.6; c.beginPath(); c.arc(x, y, 9 + R() * 5, 0, 7); c.stroke(); c.beginPath(); c.moveTo(x, y + 10); c.lineTo(x, y + 20); c.stroke(); }
        c.setLineDash([14, 10]); c.lineWidth = 2; c.beginPath(); c.moveTo(1500, 820); c.bezierCurveTo(1650, 1000, 1600, 1200, 1900, 1440); c.stroke(); c.setLineDash([]);
        // a marca: cruz pequena e, ao lado, a letra Y (tinta mais forte)
        const mx = 1772, my = 1186; c.strokeStyle = 'rgba(55,30,12,0.95)'; c.fillStyle = 'rgba(55,30,12,0.95)'; c.lineWidth = 5;
        c.beginPath(); c.moveTo(mx, my - 34); c.lineTo(mx, my + 34); c.moveTo(mx - 22, my - 12); c.lineTo(mx + 22, my - 12); c.stroke();
        c.font = 'italic 62px Georgia, serif'; c.fillText('Y', mx + 32, my + 22);
        // rosa dos ventos simples no canto superior esquerdo do campo urbano
        c.lineWidth = 2; c.strokeStyle = ink; const rx = 1840, ry = 220; c.beginPath(); c.arc(rx, ry, 60, 0, 7); c.stroke(); c.beginPath(); c.moveTo(rx, ry - 90); c.lineTo(rx + 14, ry); c.lineTo(rx, ry + 90); c.lineTo(rx - 14, ry); c.closePath(); c.stroke();
        // manchas de idade nas bordas
        for (let i = 0; i < 60; i++) { const e = R() < 0.5; c.fillStyle = `rgba(110,70,30,${0.05 + R() * 0.08})`; c.beginPath(); c.arc(e ? (R() < 0.5 ? R() * 90 : w - R() * 90) : R() * w, e ? R() * h : (R() < 0.5 ? R() * 90 : h - R() * 90), 20 + R() * 50, 0, 7); c.fill(); }
      });
      tex.anisotropy = 8;
      // papel facetado (dobras leves)
      const geo = new THREE.PlaneGeometry(MW, MH, 16, 12); geo.rotateX(-Math.PI / 2);
      const pa = geo.attributes.position, rr = K.rng(4);
      for (let i = 0; i < pa.count; i++) { const x = pa.getX(i), z = pa.getZ(i); pa.setY(i, 0.012 + Math.abs(Math.sin(x * 1.6)) * 0.02 + rr() * 0.006 + (Math.abs(z) > 1.4 ? 0.03 : 0)); }
      const paper = new THREE.Mesh(geo.toNonIndexed(), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.85, flatShading: true }));
      paper.geometry.computeVertexNormals(); paper.castShadow = true; paper.receiveShadow = true; scene.add(paper);
      // pena e tinteiro na borda (época)
      const d = B(44);
      d.cyl(0.12, 0.14, 0.18, 8, [-2.4, 0.09, -1.2], '#1e1a18', { amt: 0.3 }); d.cyl(0.006, 0.01, 0.7, 4, [-2.25, 0.3, -1.1], '#e8e0d0', { rot: [0.3, 0, -0.5] });
      const dm = d.mesh(); dm.castShadow = true; scene.add(dm);
      // zoom contínuo até a marca
      const mx = MARK[0], mz = -MARK[1];
      const zoom = K.track([[0, 0], [APEX, 1, 'out'], [7, 1.03]]);
      return {
        update(tt) {
          const k = zoom(tt);
          const tgt = [K.lerp(0.3, mx + 0.08, k), 0.02, K.lerp(0.1, mz + 0.05, k)];
          const pos = [K.lerp(0.6, mx - 0.35, k), K.lerp(4.2, 1.25, k), K.lerp(2.6, mz + 0.9, k)];
          K.look(camera, pos, tgt, 30); K.focus(camera, [mx, 0.03, mz], K.lerp(0.002, 0.018, k));
        },
      };
    },
    sound() {},
  };
})());
