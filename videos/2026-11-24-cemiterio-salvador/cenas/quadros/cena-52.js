// cena 52a — "ossos": macro do fundo do buraco. Um pincel de cabo de madeira limpa a terra escura; aparecem um dente
// cor de marfim e um pequeno fragmento de osso, à luz quente da lanterna. Nada gráfico. Aproximação muito lenta; still t = 6.
window.STYLE = window.registerStyle((() => {
  const { PAL, B } = LP;
  return {
    id: 'cemiterio-q52', name: 'Cena 52 — Ossos', duration: 8, fonts: [LP.FONT],
    render: { samples: 40, shutter: 0.3, tone: 'neutral', exposure: 1.05, bloom: 0.35, bloomThreshold: 1.0, vignette: 0.2, grain: 0.014, fov: 30, near: 0.02, far: 40, background: '#0d0b0a', shadows: true },
    build(S) {
      const { THREE, scene, camera } = S;
      K.env(S, { top: '#1a1a24', horizon: '#201812', bottom: '#0a0806', intensity: 0.25 });
      // terra escura facetada em escala macro (1 unidade = 10 cm)
      const N = K.noise(52);
      scene.add(LP.ground({ x0: -6, x1: 6, z0: -6, z1: 4, n: 70, m: 60, h: (x, z) => { const r = Math.hypot(x - 0.2, z + 0.1); return N.fbm(x * 0.9, z * 0.9) * 0.22 + (r < 1.3 ? -0.06 * (1 - r / 1.3) : 0); }, col: (x, z) => { const r = Math.hypot(x - 0.2, z + 0.1); const h = K.hash(x * 3, z * 3); return r < 1.2 ? (h < 0.5 ? '#5a3a28' : '#634330') : (h < 0.33 ? PAL.soilDark : h < 0.66 ? '#3e2618' : '#4a2f22'); }, seed: 5 }));
      const b = B(52), rr = K.rng(52);
      // torrões e pedriscos
      for (let i = 0; i < 70; i++) { const a = rr() * 6.28, r = 0.9 + rr() * 4; b.ico(0.04 + rr() * 0.12, 0, [0.2 + Math.cos(a) * r, 0.05 + N.fbm(Math.cos(a) * r * 0.9, Math.sin(a) * r * 0.9) * 0.22, -0.1 + Math.sin(a) * r], ['#3e2618', '#5a3a28', '#6b5a48', '#2e1d14'], { amt: 0.5, scale: [1.3, 0.7, 1.1] }); }
      // o dente (marfim): coroa facetada + duas raízes curtas, meio enterrado
      const tooth = B(53);
      // molar: coroa em bloco facetado com 4 cúspides, colo mais estreito e duas raízes afinando, deitado de lado
      tooth.box(0.36, 0.22, 0.3, [0, 0.2, 0], [PAL.tooth, '#f3e9d0', '#e8dcbc'], { amt: 0.25, jit: 0.015 });
      for (const [cx, cz] of [[-0.09, -0.07], [0.09, -0.07], [-0.09, 0.08], [0.09, 0.08]]) tooth.ico(0.085, 0, [cx, 0.32, cz], ['#f6eed8', PAL.tooth], { amt: 0.25, scale: [1, 0.7, 1] });
      tooth.box(0.3, 0.08, 0.25, [0, 0.06, 0], '#e4d5b0', { amt: 0.2 });
      tooth.cone(0.075, 0.36, 5, [-0.08, -0.15, 0], '#dccaa0', { rot: [0, 0, Math.PI + 0.18], amt: 0.25 });
      tooth.cone(0.075, 0.34, 5, [0.09, -0.15, 0.01], '#dccaa0', { rot: [0, 0, Math.PI - 0.2], amt: 0.25 });
      const tm = tooth.mesh(); tm.scale.setScalar(1.25); tm.position.set(0.0, 0.18, 0.05); tm.rotation.set(0.15, 0.5, -1.15); tm.castShadow = true; scene.add(tm);
      // fragmento de osso (pequeno, gasto, sem nada à mostra além disso)
      const bone = B(54); bone.box(0.62, 0.1, 0.14, [0, 0, 0], [PAL.bone, '#cdbb92'], { amt: 0.5, jit: 0.02 }); bone.ico(0.09, 0, [0.31, 0, 0], PAL.bone, { amt: 0.4 });
      const bm2 = bone.mesh(); bm2.position.set(0.75, 0.02, -0.45); bm2.rotation.set(0.1, -0.7, 0.06); bm2.castShadow = true; scene.add(bm2);
      // poeira de terra solta sendo varrida
      for (let i = 0; i < 40; i++) b.ico(0.015 + rr() * 0.02, 0, [-0.5 + rr() * 0.9, 0.06 + rr() * 0.05, 0.25 + rr() * 0.4], '#6b4a34', { amt: 0.3 });
      const m = b.mesh(); m.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } }); scene.add(m);
      // pincel: cabo de madeira, virola de metal, cerdas claras; entra pela esquerda, varrendo
      const br = B(55);
      br.cyl(0.07, 0.085, 2.8, 7, [0, 1.85, 0], [PAL.wood, '#a8743e'], { amt: 0.3 });
      br.box(0.5, 0.26, 0.12, [0, 0.38, 0], [PAL.iron, '#a39b8e'], { amt: 0.2, jit: 0.005 });
      for (let i = 0; i < 26; i++) { const x = -0.23 + (i / 25) * 0.46; br.box(0.014, 0.42 + K.hash(i, 1) * 0.06, 0.09, [x, 0.04, (K.hash(i, 2) - 0.5) * 0.03], ['#e8dcbc', '#d6c49a', '#bfa878'], { amt: 0.2, jit: 0, rot: [0, 0, (K.hash(i, 3) - 0.5) * 0.12] }); }
      const brush = br.mesh(); brush.traverse((o) => { if (o.isMesh) o.castShadow = true; });
      const bg = new THREE.Group(); bg.add(brush); scene.add(bg);
      // luz: lanterna quente acima e à direita (balança levemente), contraluz fria fraca, fill baixíssimo
      const L = new THREE.PointLight('#ffd6a0', 24, 0, 2); L.castShadow = true; L.shadow.mapSize.set(2048, 2048); L.shadow.radius = 4; scene.add(L);
      K.spot(S, { pos: [-2, 3, -5], target: [0, 0, 0], color: '#9fb4e8', power: 8, angle: 0.5, penumbra: 0.8, soft: 0.3, mapSize: 1024, far: 20 });
      const camZ = K.track([[0, 0], [8, 1]]);
      return {
        update(t) {
          L.position.set(1.6 + Math.sin(t * 1.3) * 0.12, 2.4, 1.2);
          const sw = Math.sin(t * 2.6);
          bg.position.set(-0.95 + sw * 0.15, 0.08, 0.35); bg.rotation.set(-0.25, 0.25, 0.55 + sw * 0.08);
          const k = camZ(t);
          K.look(camera, [K.lerp(-0.6, -0.35, k), K.lerp(1.9, 1.45, k), K.lerp(3.6, 2.9, k)], [0.15, 0.05, -0.1], 30); K.focus(camera, [0.02, 0.12, 0.05], 0.06);
        },
      };
    },
    sound() {},
  };
})());
