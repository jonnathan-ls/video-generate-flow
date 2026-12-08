// cena 10 — "Africanos": fila de carregadores sem rosto levando mortos em redes e tábuas, rumo ao muro da igreja;
// travelling paralelo até as três molduras (a do meio: marcador "imagem de arquivo a licenciar"). Still no ápice (t = 7).
window.STYLE = window.registerStyle((() => {
  const { PAL, B } = LP;
  const APEX = 7;
  return {
    id: 'cemiterio-q10', name: 'Cena 10 — Africanos', duration: 8, fonts: [LP.FONT],
    render: { samples: 40, shutter: 0.4, tone: 'neutral', exposure: 1.0, bloom: 0.3, bloomThreshold: 1.25, vignette: 0.16, grain: 0.012, fov: 34, near: 0.3, far: 400, background: '#f3c9a0', shadows: true },

    build(S) {
      const { THREE, scene, camera } = S;
      // ------------------------------------------------ fim de tarde quente, sol baixo à direita
      const SUN = new THREE.Vector3(0.85, 0.2, -0.15).normalize();
      K.env(S, { top: '#8fb0d0', horizon: '#ffd2a8', bottom: '#a08a6a', intensity: 0.6, panels: [{ pos: [SUN.x * 30, SUN.y * 30, SUN.z * 30], size: [10, 10], color: '#ffc890', power: 12, round: true }] });
      K.sun(S, { pos: [SUN.x * 50, SUN.y * 50, SUN.z * 50], target: [0, 0, 0], color: '#ffcf9e', power: 4.2, size: 30, soft: 1.6, mapSize: 4096, far: 120, normalBias: 0.03 });
      K.skyLight(S, { color: '#a9bfe8', power: 0.8, size: 22, center: [0, 1, 0], mapSize: 2048, spread: 0.9 });
      scene.fog = new THREE.Fog('#f0c8a0', 30, 140);
      const sky = LP.sky(S, { top: '#7ea6cc', mid: '#f2cfae', low: '#f7d9b8', glowDir: [SUN.x, SUN.y, SUN.z], glowC: '#ffd8a0', glow: 0.5 });

      // ------------------------------------------------ chão de terra batida, caminho, mato
      const N = K.noise(4);
      scene.add(LP.ground({ x0: -70, x1: 70, z0: -60, z1: 20, n: 90, m: 50, h: (x, z) => (Math.abs(z) < 1.6 ? -0.02 : 0.05 + Math.max(0, -z - 12) * 0.08) + N.fbm(x * 0.08, z * 0.08) * 0.35, col: (x, z) => Math.abs(z) < 1.8 ? (K.hash(x, z) < 0.5 ? '#c9a27a' : '#bf9670') : (z < -4 ? (K.hash(x * 2, z) < 0.5 ? PAL.grass : PAL.meadow) : '#b89a6a'), seed: 3 }));
      // muro caiado da igreja ao fundo, com a porta e a torre
      const w = B(10);
      w.box(40, 2.7, 0.6, [6, 1.35, -6.2], PAL.whitewash, { amt: 0.4, seg: 4 });
      w.box(40.4, 0.25, 0.8, [6, 2.8, -6.2], '#e2d6bf', { amt: 0.3 });
      w.box(9, 7, 7, [17, 3.5, -16], PAL.whitewash, { amt: 0.4 });
      w.cone(6.5, 2.6, 4, [17, 8.3, -16], PAL.roof, { rot: [0, Math.PI / 4, 0], scale: [1, 1, 1.1] });
      w.box(2.8, 11, 2.8, [12, 5.5, -14], PAL.whitewash, { amt: 0.4 }); w.cone(2.1, 3, 4, [12, 12.5, -14], '#7f9aa3', { rot: [0, Math.PI / 4, 0] });
      w.box(1.6, 2.4, 0.1, [-2, 1.2, -5.88], PAL.wood, { amt: 0.4 });
      // casario baixo à esquerda ao fundo
      for (let i = 0; i < 7; i++) { const x = -40 + i * 7.5, h = 3.5 + K.hash(i, 3) * 3; w.box(6.8, h, 5, [x, h / 2, -14 - K.hash(i, 4) * 4], [PAL.facadeA, PAL.facadeB, PAL.facadeD, '#e6b9b0'], { amt: 0.5 }); w.cone(4.8, 1.4, 4, [x, h + 0.7, -14 - K.hash(i, 4) * 4], PAL.roof, { rot: [0, Math.PI / 4, 0], scale: [1, 1, 0.75] }); }
      scene.add(w.mesh());
      // palmeiras e árvores
      for (const [x, z, h, s] of [[-18, -7, 7, 1], [-9, -9, 8, 2], [-26, -11, 6.5, 3], [24, -6, 7.5, 4], [-3, -16, 9, 5]]) { const m = new THREE.Mesh(LP.palmGeo(s, h), LP.MAT); m.position.set(x, 0, z); m.castShadow = true; scene.add(m); }
      for (const [x, z, s] of [[-32, -8, 1.3], [30, -12, 1.5], [-14, -20, 1.6]]) { const m = new THREE.Mesh(LP.treeGeo(x, PAL.forest, s), LP.MAT); m.position.set(x, 0, z); m.castShadow = true; scene.add(m); }

      const fg = B(77); const rr = K.rng(9);
      for (let i = 0; i < 70; i++) { const x = -30 + rr() * 60, z = 2.6 + rr() * 6; if (rr() < 0.6) for (let k = 0; k < 3; k++) fg.cone(0.06 + rr() * 0.05, 0.25 + rr() * 0.3, 3, [x + (k - 1) * 0.12, 0.12, z + rr() * 0.1], [PAL.grass, PAL.meadow, '#a8a45a'], { amt: 0.5 }); else fg.ico(0.12 + rr() * 0.25, 0, [x, 0.05, z], [PAL.rock, '#b59a78'], { scale: [1, 0.6, 1], amt: 0.5 }); }
      for (let i = 0; i < 40; i++) { const x = -30 + rr() * 60, z = -2.6 - rr() * 3; fg.cone(0.08 + rr() * 0.06, 0.3 + rr() * 0.4, 3, [x, 0.15, z], [PAL.grass, PAL.meadow], { amt: 0.5 }); }
      { const m = fg.mesh(); m.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } }); scene.add(m); }
      // ------------------------------------------------ a fila: pares de carregadores com rede (vara no ombro) ou tábua
      const skins = [PAL.skinA, PAL.skinB, PAL.skinA, PAL.skinC];
      const groups = [];
      const kinds = ['rede', 'tabua', 'rede', 'rede', 'tabua', 'rede'];
      kinds.forEach((kind, gi) => {
        const g = new THREE.Group();
        const sp = 2.6; // distância entre os dois carregadores
        for (const side of [-1, 1]) {
          const f = LP.figure({ seed: gi * 10 + side + 3, shirt: K.hash(gi, side) < 0.6 ? PAL.cotton : PAL.cottonDark, pants: K.hash(gi, side + 4) < 0.5 ? PAL.cotton : '#c8b89a', skin: skins[(gi + side + 4) % 4], hat: K.hash(gi, side + 7) < 0.35 ? 'wrap' : null });
          f.g.position.set(side * sp / 2, 0, 0); f.g.rotation.y = Math.PI / 2; // andam para +x
          if (kind === 'rede') { f.armL.rotation.x = -0.5; f.armR.rotation.x = -0.12; } else { f.armL.rotation.x = -0.55; f.armR.rotation.x = -0.55; }
          // passo: inclinação leve
          f.g.rotation.z = (K.hash(gi, side + 9) - 0.5) * 0.06;
          g.add(f.g);
        }
        const b = B(100 + gi);
        if (kind === 'rede') {
          b.cyl(0.04, 0.04, sp + 1.0, 6, [0, 1.5, 0], PAL.woodLight, { rot: [0, 0, Math.PI / 2], amt: 0.3 });
          // rede listrada caindo em curva, com o corpo coberto por pano claro (sem nada à mostra)
          const segs = 8, cols = [PAL.indigo, '#d9cdb0', PAL.redCloth, '#d9cdb0'];
          for (let i = 0; i < segs; i++) {
            const u = (i + 0.5) / segs, x = (u - 0.5) * (sp - 0.7), y = 1.2 - Math.sin(u * Math.PI) * 0.45;
            b.box((sp - 0.7) / segs * 1.05, 0.08, 0.62, [x, y, 0], cols[i % 4], { amt: 0.5, rot: [0, 0, Math.cos(u * Math.PI) * 0.5] });
          }
          b.box(0.06, 0.5, 0.06, [-(sp - 0.6) / 2, 1.4, 0], '#d9cdb0', { rot: [0, 0, 0.5], amt: 0.3 }); b.box(0.06, 0.5, 0.06, [(sp - 0.6) / 2, 1.4, 0], '#d9cdb0', { rot: [0, 0, -0.5], amt: 0.3 });
          b.ico(0.42, 1, [0, 1.0, 0], [PAL.cotton, '#f4ecdc'], { scale: [2.0, 0.55, 0.62], jit: 0.03, amt: 0.6 });
        } else {
          b.box(sp - 0.2, 0.06, 0.6, [0, 0.92, 0], PAL.woodLight, { amt: 0.6 });
          b.ico(0.42, 1, [0, 1.1, 0], [PAL.cotton, '#f4ecdc'], { scale: [2.1, 0.4, 0.6], jit: 0.03, amt: 0.6 });
        }
        g.add(b.mesh());
        g.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
        const x0 = -16 + gi * 4.1, z = (gi % 2 ? 0.25 : -0.25);
        g.position.set(x0, 0, z); scene.add(g); groups.push({ g, x0, z, ph: K.hash(gi, 2) * 6 });
      });
      // acompanhantes a pé (mulheres de saia, sem rosto)
      for (let i = 0; i < 5; i++) {
        const f = LP.figure({ seed: 200 + i, shirt: PAL.cotton, skirt: [PAL.cotton, '#e8dcc0', PAL.indigo][i % 3], skin: skins[i % 4], hat: 'wrap', hatC: i % 2 ? PAL.cotton : PAL.redCloth });
        f.g.position.set(-14.5 + i * 4.6, 0, 1.25 + K.hash(i, 1) * 0.3); f.g.rotation.y = Math.PI / 2; f.armL.rotation.x = 0.2; f.armR.rotation.x = -0.2;
        f.g.traverse((o) => { if (o.isMesh) o.castShadow = true; }); scene.add(f.g); groups.push({ g: f.g, x0: f.g.position.x, z: f.g.position.z, ph: i });
      }

      // ------------------------------------------------ as três molduras, presas ao muro caiado, à direita
      const fr = LP.frames({ w: 1.2, h: 1.5, gap: 0.32, depth: 0.09, border: 0.12 });
      fr.g.position.set(9.6, 1.5, -5.86); scene.add(fr.g);
      fr.g.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });

      // câmera: travelling paralelo à fila (para +x), chega às molduras no ápice
      const camX = K.track([[0, -8], [APEX, 4.2, 'out'], [8, 4.4]]);
      return {
        update(t) {
          for (const gr of groups) { gr.g.position.x = gr.x0 + t * 0.9; gr.g.position.y = Math.abs(Math.sin((t + gr.ph) * 5.2)) * 0.03; }
          const x = camX(t);
          K.look(camera, [x, 2.9, 12.5], [x + 1.6, 1.25, -4], 36); K.focus(camera, [x + 0.8, 1.4, 0], 0.035);
          sky.position.copy(camera.position);
        },
      };
    },
    sound() {},
  };
})());
