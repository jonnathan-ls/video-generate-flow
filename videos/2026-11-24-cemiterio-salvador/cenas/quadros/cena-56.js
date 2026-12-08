// cena 56 — "onze volumes": sala de arquivo na penumbra quente; onze livros grossos, contáveis, numa estante (sem número
// na lombada); travelling lateral pela estante até as três molduras na parede (a do meio: "imagem de arquivo a licenciar").
// Still no ápice (t = 6), com estante e molduras no mesmo quadro.
window.STYLE = window.registerStyle((() => {
  const { PAL, B } = LP;
  const APEX = 6;
  return {
    id: 'cemiterio-q56', name: 'Cena 56 — Onze volumes', duration: 7, fonts: [LP.FONT],
    render: { samples: 40, shutter: 0.3, tone: 'neutral', exposure: 1.05, bloom: 0.35, bloomThreshold: 1.0, vignette: 0.18, grain: 0.014, fov: 38, near: 0.05, far: 80, background: '#1a120c', shadows: true },
    build(S) {
      const { THREE, scene, camera } = S;
      K.env(S, { top: '#2a2018', horizon: '#3a2a1c', bottom: '#140e0a', intensity: 0.3 });
      const b = B(56), rr = K.rng(56);
      // sala: piso de tábuas, parede caiada envelhecida, rodapé, janela alta à esquerda com luz fria do dia
      for (let i = 0; i < 16; i++) b.box(0.32, 0.05, 8, [-4 + i * 0.33, -0.025, 1], [PAL.wood, '#6e4a2c', '#5e3f26'], { amt: 0.4, jit: 0.005 });
      for (let i = 0; i < 6; i++) b.box(1.6, 3.6, 0.2, [-4 + i * 1.6 + 0.8, 1.8, -1.1], ['#d8ccb2', '#cfc2a6', '#d2c5aa'], { amt: 0.35, jit: 0.01 });
      b.box(9.6, 0.16, 0.06, [0.8, 0.08, -0.99], PAL.wood, { amt: 0.3 });
      b.box(1.1, 1.4, 0.06, [-3.4, 2.5, -0.98], '#9fb4d8', { shade: 0 });
      // estante de madeira escura: 3 prateleiras; os 11 volumes na do meio, espaçados (contáveis)
      const SX = -1.6, SW = 2.6;
      b.box(SW + 0.12, 0.06, 0.42, [SX, 0.1, -0.78], PAL.trunk, { amt: 0.3 });
      for (const y of [0.55, 1.25, 1.95]) b.box(SW, 0.05, 0.4, [SX, y, -0.78], [PAL.trunk, '#4a2e1c'], { amt: 0.3, jit: 0.005 });
      b.box(SW + 0.12, 0.06, 0.42, [SX, 2.62, -0.78], PAL.trunk, { amt: 0.3 });
      for (const x of [SX - SW / 2 - 0.03, SX + SW / 2 + 0.03]) b.box(0.06, 2.6, 0.42, [x, 1.33, -0.78], PAL.trunk, { amt: 0.3 });
      b.box(SW, 2.5, 0.03, [SX, 1.35, -0.98], '#3a2416', { amt: 0.3 });
      const spine = ['#6a2a1e', '#5a3a22', '#4e2a1a', '#6b4426', '#3f2a1c', '#5e2c20', '#704a2a', '#4a3020', '#62341f', '#553826', '#6a3e24'];
      const bw = 0.17, gap = 0.04;
      for (let i = 0; i < 11; i++) {
        const x = SX - (11 * (bw + gap)) / 2 + i * (bw + gap) + bw / 2, h = 0.52 + K.hash(i, 1) * 0.06;
        b.box(bw, h, 0.33, [x, 1.275 + h / 2, -0.76], [spine[i], spine[(i + 3) % 11]], { amt: 0.35, jit: 0.005, rot: [0, 0, (K.hash(i, 2) - 0.5) * 0.02] });
        // nervuras na lombada e bordas das páginas (sem número)
        for (const yy of [0.12, 0.25, h - 0.14]) b.box(bw + 0.01, 0.025, 0.02, [x, 1.275 + yy, -0.585], '#2a1a10', { jit: 0 });
        b.box(bw * 0.8, h - 0.04, 0.02, [x, 1.275 + h / 2, -0.935], '#d9c9a0', { jit: 0 });
      }
      // prateleiras de cima e de baixo: caixas de arquivo e maços de papel (não são volumes)
      for (let i = 0; i < 4; i++) b.box(0.5, 0.36, 0.34, [SX - 0.95 + i * 0.63, 0.6 + 0.18, -0.78], ['#8a7558', '#7d684c'], { amt: 0.4 });
      for (let i = 0; i < 3; i++) b.box(0.6, 0.12 + i * 0.03, 0.32, [SX - 0.8 + i * 0.75, 2.0 + 0.07, -0.78], ['#d9c9a0', '#c9b88e'], { amt: 0.5 });
      // mesa de consulta em primeiro plano à direita com uma luminária de mesa
      b.box(1.6, 0.06, 0.8, [2.4, 0.78, 0.9], PAL.wood, { amt: 0.4 });
      for (const [x, z] of [[1.7, 0.6], [3.1, 0.6], [1.7, 1.2], [3.1, 1.2]]) b.box(0.06, 0.78, 0.06, [x, 0.39, z], PAL.trunk, { amt: 0.3 });
      b.box(0.42, 0.05, 0.3, [2.1, 0.835, 0.95], '#e8dcbc', { amt: 0.3 });
      b.cyl(0.08, 0.1, 0.04, 8, [2.95, 0.83, 0.7], PAL.iron); b.cyl(0.012, 0.012, 0.45, 5, [2.95, 1.05, 0.7], PAL.iron); b.cone(0.11, 0.14, 8, [2.9, 1.28, 0.75], '#2f4a3a', { rot: [0.4, 0, 0.3] });
      // poeira no ar
      const m = b.mesh(); m.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } }); scene.add(m);
      // as três molduras na parede, à direita da estante
      const fr = LP.frames({ w: 0.62, h: 0.8, gap: 0.2, depth: 0.06, border: 0.08 });
      fr.g.position.set(1.65, 1.75, -0.97); scene.add(fr.g); fr.g.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
      // luz: lâmpada quente do teto sobre a estante, luminária de mesa, faixa fria da janela, fill âmbar
      const L1 = new THREE.PointLight('#ffc884', 9, 0, 2); L1.position.set(-0.4, 3.1, 0.6); L1.castShadow = true; L1.shadow.mapSize.set(2048, 2048); L1.shadow.radius = 4; scene.add(L1);
      const L2 = new THREE.PointLight('#ffd09a', 3.5, 0, 2); L2.position.set(2.8, 1.2, 0.85); scene.add(L2);
      K.spot(S, { pos: [-3.4, 2.6, 2], target: [-1.2, 1.4, -0.9], color: '#a9c0ef', power: 14, angle: 0.35, penumbra: 0.8, soft: 0.4, mapSize: 1024, far: 12 });
      K.spot(S, { pos: [1.65, 3.2, 1.2], target: [1.65, 1.75, -0.97], color: '#ffd8a8', power: 16, angle: 0.42, penumbra: 0.7, soft: 0.3, mapSize: 1024, far: 10 });
      const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 6), new THREE.MeshBasicMaterial({ color: '#ffe2b0' })); lamp.position.copy(L1.position); scene.add(lamp);
      const dustN = 160, dust = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.004, 0), new THREE.MeshBasicMaterial({ color: '#ffe8c0', transparent: true, opacity: 0.3 }), dustN); scene.add(dust);
      const dp = []; for (let i = 0; i < dustN; i++) dp.push([-3 + rr() * 6, 0.4 + rr() * 2.6, -0.6 + rr() * 2.4, rr() * 6]);
      const M4 = new THREE.Matrix4();
      const camX = K.track([[0, -2.9], [APEX, -0.25, 'out'], [7, -0.15]]);
      return {
        update(t) {
          for (let i = 0; i < dustN; i++) { const d = dp[i]; M4.makeTranslation(d[0] + Math.sin(t * 0.3 + d[3]) * 0.1, d[1] + Math.sin(t * 0.2 + d[3] * 2) * 0.08, d[2]); dust.setMatrixAt(i, M4); }
          dust.instanceMatrix.needsUpdate = true;
          const x = camX(t);
          K.look(camera, [x, 1.55, 4.6], [x + 0.05, 1.45, -0.9], 40); K.focus(camera, [x - 0.9, 1.5, -0.8], 0.008);
        },
      };
    },
    sound() {},
  };
})());
