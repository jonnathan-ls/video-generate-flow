// cena 50a — "um metro e meio": corte lateral do buraco à noite. As 4 camadas (asfalto cinza escuro, entulho ocre,
// areia clara, terra escura) nas paredes cortadas; régua amarela descendo pela parede do fundo, "1,5" legível;
// lanterna quente pendurada na lona + preenchimento baixo; uma arqueóloga de capa amarela no fundo do buraco.
// Câmera desce junto com a régua; still no ápice (t = 5), no 1,5 m.
window.STYLE = window.registerStyle((() => {
  const { PAL, B } = LP;
  const APEX = 5;
  return {
    id: 'cemiterio-q50', name: 'Cena 50 — Um metro e meio', duration: 6, fonts: [LP.FONT],
    render: { samples: 40, shutter: 0.3, tone: 'neutral', exposure: 1.1, bloom: 0.4, bloomThreshold: 1.0, vignette: 0.16, grain: 0.014, fov: 40, near: 0.1, far: 300, background: '#141a2e', shadows: true },
    build(S) {
      const { THREE, scene, camera } = S;
      K.env(S, { top: '#1a2442', horizon: '#2a3150', bottom: '#0c0e16', intensity: 0.35, panels: [{ pos: [0, 4, 14], size: [12, 4], color: '#8fa8e0', power: 0.5 }] });
      K.skyLight(S, { color: '#7d94d0', power: 0.5, size: 20, center: [0, 0, -3], mapSize: 2048, spread: 0.8 });
      scene.fog = new THREE.Fog('#141a2e', 18, 90);
      const sky = LP.sky(S, { top: '#0e1430', mid: '#1c2546', low: '#2c3458', glowDir: [0.2, 0.1, -1], glowC: '#5a6aa0', glow: 0.3 });
      const PX0 = -1.7, PX1 = 1.7, PZB = -2.6, FLOOR = -3.0;
      const b = B(50), rr = K.rng(50);
      const slab = (x0, x1, z0, z1, faceZ, faceX) => {
        for (const L of LP.LAYERS) {
          const h = L.y0 - L.y1, yc = (L.y0 + L.y1) / 2;
          const n = Math.max(1, Math.round((x1 - x0) / 0.9));
          for (let i = 0; i < n; i++) { const w = (x1 - x0) / n; b.box(w * 1.02, h, z1 - z0, [x0 + (i + 0.5) * w, yc, (z0 + z1) / 2], L.col, { amt: 0.55, jit: L.name === 'asfalto' ? 0.01 : 0.04 }); }
          const nb = L.name === 'entulho' ? 26 : L.name === 'areia' ? 12 : L.name === 'terra' ? 10 : 0;
          for (let i = 0; i < nb; i++) {
            const y = L.y1 + 0.08 + rr() * (h - 0.16), s = L.name === 'entulho' ? 0.06 + rr() * 0.12 : 0.04 + rr() * 0.06;
            const c = L.name === 'entulho' ? ['#a8733a', '#d9a35a', '#8e8a84', '#b9603e'][i % 4] : L.name === 'areia' ? '#dcc58e' : '#3e2618';
            if (faceZ !== undefined) b.ico(s, 0, [x0 + 0.1 + rr() * (x1 - x0 - 0.2), y, faceZ], c, { amt: 0.4, scale: [1.3, 0.8, 0.5] });
            if (faceX !== undefined) b.ico(s, 0, [faceX, y, z0 + 0.1 + rr() * (z1 - z0 - 0.2)], c, { amt: 0.4, scale: [0.5, 0.8, 1.3] });
          }
        }
      };
      // blocos laterais (face cortada voltada para a câmera, z = 0) e paredes do buraco (faces x = PX0 / PX1)
      slab(-12, PX0, -14, 0, 0.02, PX0 + 0.02);
      slab(PX1, 12, -14, 0, 0.02, PX1 - 0.02);
      // parede do fundo do buraco (face em z = PZB)
      slab(PX0, PX1, -14, PZB, undefined, undefined);
      for (let i = 0; i < 18; i++) { const L = LP.LAYERS[1 + (i % 3)]; let qx = PX0 + 0.2 + rr() * 3; if (qx > 0.35 && qx < 1.2) qx -= 1.1; b.ico(0.05 + rr() * 0.08, 0, [qx, L.y1 + 0.1 + rr() * (L.y0 - L.y1 - 0.2), PZB + 0.02], L.name === 'entulho' ? '#d9a35a' : L.name === 'areia' ? '#dcc58e' : '#3e2618', { amt: 0.4, scale: [1.2, 0.8, 0.5] }); }
      // fundo do buraco e terra abaixo de tudo (sem bloco flutuando)
      b.box(PX1 - PX0 + 0.1, 0.7, -PZB, [0, FLOOR - 0.35, PZB / 2], '#3e2618', { amt: 0.5 });
      for (let i = 0; i < 12; i++) b.box(2.02, 7, 14, [-12 + (i + 0.5) * 2, -3.6 - 3.5, -7], ['#4a2f22', '#503325'], { amt: 0.5, jit: 0.03 });
      // fundo do buraco irregular: torrões
      for (let i = 0; i < 14; i++) b.ico(0.08 + rr() * 0.12, 0, [PX0 + 0.2 + rr() * 3, FLOOR + 0.04, PZB + 0.2 + rr() * 2.2], ['#4a2f22', '#5a3a28'], { amt: 0.4, scale: [1.4, 0.6, 1.2] });
      // faixa branca e asfalto molhado em cima
      b.box(0.14, 0.012, 3, [-6, 0.006, -3], PAL.stripe, { jit: 0 }); b.box(0.14, 0.012, 3, [6, 0.006, -3], PAL.stripe, { jit: 0 });
      const bm = b.mesh(); bm.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } }); scene.add(bm);
      // ---------------- lona azul em 4 postes curtos sobre o buraco (2 amarras curtas atrás)
      const tb = B(51);
      for (const [x, z] of [[-2.3, -3.4], [2.3, -3.4], [-2.3, 0.4], [2.3, 0.4]]) tb.cyl(0.04, 0.05, 2.1, 6, [x, 1.05, z], PAL.woodLight, { amt: 0.3 });
      tb.box(0.02, 0.02, 0.8, [-2.3, 1.6, -3.75], '#d8d0b8', { rot: [0.9, 0, 0] }); tb.box(0.02, 0.02, 0.8, [2.3, 1.6, -3.75], '#d8d0b8', { rot: [0.9, 0, 0] });
      const tg = new THREE.PlaneGeometry(5.0, 4.2, 6, 6); tg.rotateX(-Math.PI / 2);
      { const p = tg.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i); p.setY(i, 2.1 - (1 - Math.pow(x / 2.5, 2)) * (1 - Math.pow(z / 2.1, 2)) * 0.2 + (K.hash(i, 3) - 0.5) * 0.05); } }
      tg.translate(0, 0, -1.5); tb.raw(tg, [0, 0, 0], [PAL.tarp, '#2a62c4', '#3a7ae0'], { amt: 0.6, shade: 0.25 });
      const tarp = tb.mesh(); tarp.material = new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 0.5, side: THREE.DoubleSide }); tarp.castShadow = true; scene.add(tarp);
      // ---------------- luz de trabalho: lanterna pendurada + preenchimento baixo
      LP.lantern(S, [-0.6, 1.95, -1.2], { power: 22, hang: 0.9 });
      const fill = new THREE.PointLight('#ffcf9a', 7, 0, 2); fill.position.set(0.9, -2.4, -0.4); scene.add(fill);
      const front = new THREE.PointLight('#ffd8b0', 6, 0, 2); front.position.set(0.5, -1.0, 4.5); scene.add(front);
      // ---------------- régua amarela na parede do fundo
      const rul = LP.ruler(3, { width: 0.18 }); rul.position.set(0.75, 0.02, PZB + 0.09); scene.add(rul);
      // ---------------- arqueóloga no fundo do buraco (capa amarela), com colher de pedreiro; contraluz fria
      const f = LP.figure({ coat: PAL.coatY, seed: 55, skin: PAL.skinB });
      f.g.position.set(-0.75, FLOOR, -1.0); f.g.rotation.y = 0.5; f.armR.rotation.x = -0.9; f.armL.rotation.x = -0.4;
      const tw = B(56); tw.cyl(0.02, 0.02, 0.18, 5, [0.0, -0.75, 0.05], PAL.wood); tw.box(0.1, 0.01, 0.16, [0, -0.86, 0.14], PAL.iron); f.armR.add(tw.mesh());
      f.g.traverse((o) => { if (o.isMesh) o.castShadow = true; }); scene.add(f.g);
      K.spot(S, { pos: [-1.0, 5, -6], target: [-0.7, -2, -1], color: '#a9c4ff', power: 120, angle: 0.4, penumbra: 0.7, soft: 0.4, mapSize: 1024, far: 20 });
      // ---------------- cidade à noite ao fundo, janelas acesas
      const bld = B(52), glow = B(53);
      for (let i = 0; i < 12; i++) { const x = -40 + i * 7, z = -45 - K.hash(i, 1) * 4, h = 5 + K.hash(i, 2) * 6; bld.box(4.5, h, 4, [x, h / 2, z], [PAL.facadeA, PAL.facadeB, PAL.facadeC, PAL.facadeD][i % 4], { amt: 0.45 });
        for (let fy = 1.6; fy < h - 0.8; fy += 1.8) for (let fx = -1.2; fx <= 1.2; fx += 1.2) if (K.hash(i * 7 + fx, fy) < 0.45) glow.box(0.5, 0.8, 0.06, [x + fx, fy, z + 2.03], PAL.window, { shade: 0 }); }
      scene.add(bld.mesh());
      const glowMat = new THREE.MeshStandardMaterial({ vertexColors: true, color: '#000', emissive: '#ffffff', emissiveIntensity: 0, flatShading: true });
      glowMat.onBeforeCompile = (sh) => { sh.fragmentShader = sh.fragmentShader.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n totalEmissiveRadiance = vColor.rgb * 2.2;'); };
      scene.add(glow.mesh({ mat: glowMat }));
      scene.add(LP.ground({ x0: -60, x1: 60, z0: -80, z1: -14, n: 30, m: 20, h: () => 0, col: () => PAL.asphalt, seed: 2 }));
      // chuva fina
      const rainN = 500, rain = new THREE.InstancedMesh(new THREE.BoxGeometry(0.006, 0.35, 0.006), new THREE.MeshBasicMaterial({ color: '#cfd8ee', transparent: true, opacity: 0.2, depthWrite: false }), rainN);
      const rp = []; const r2 = K.rng(9); for (let i = 0; i < rainN; i++) rp.push([(r2() - 0.5) * 16, r2() * 8, -6 + r2() * 10, r2()]); scene.add(rain);
      const M4 = new THREE.Matrix4();
      const down = K.track([[0, 0], [APEX, 1, 'out'], [6, 1.03]]);
      return {
        update(t) {
          for (let i = 0; i < rainN; i++) { const r = rp[i]; const y = ((r[1] - t * 8 - r[3] * 8) % 8 + 8) % 8 - 1.5; M4.makeTranslation(r[0], y, r[2]); rain.setMatrixAt(i, M4); }
          rain.instanceMatrix.needsUpdate = true;
          const k = down(t);
          const cy = K.lerp(0.9, -0.55, k);
          K.look(camera, [1.0, cy + 0.6, 6.4], [0.5, cy - 0.85, -2.6], 44); K.focus(camera, [0.75, -1.5, PZB], 0.01);
          sky.position.copy(camera.position);
        },
      };
    },
    sound() {},
  };
})());
