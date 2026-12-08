// B13 — cenas 68–70 do mapa (42,8 s). Fechamento. Início do bloco = 737,7 s.
// V (0–14,6): descida vertical contínua pelo corte do chão (asfalto → entulho → areia → terra; cores do B07); a cruz desenhada brilha de leve na terra escura em "cruz" (4,43);
//   desacelera e esmaece em "cemitério" (11,22; fade 11,3–13,6); silêncio e terra escura (respiro 11,95–15,95).
// Z (14,6–fim): o terreno de dia com a placa (fade-in 14,8–16,4), aproximação lenta até 22,9; depois a câmera abre e o fundo desfoca (22,6–26,5) para a tela final:
//   espaço do próximo vídeo à esquerda e do botão de inscrição à direita (só um tom suave, sem texto); deriva mínima até o fim.
// Gatilhos de words.json. Sem Math.random/Date.
window.PRELOAD = [new Promise((res) => { const l = (src) => new Promise((r) => { const s = document.createElement('script'); s.src = src; s.onload = r; s.onerror = r; document.head.appendChild(s); }); l('./qkit.js').then(() => l('./terreno.js')).then(res); })];

window.STYLE = window.registerStyle((() => {
  const DUR = 42.8;
  const J = 14.6, ZX = 300;
  const T_CROSS = 4.43;
  // camadas do B07 (esticadas para a descida): asfalto, entulho, areia, terra com covas
  const LAYV = [{ n: 'asfalto', y0: 0, y1: -1.4, col: ['#4a4f58', '#454a53', '#4e535c'] }, { n: 'entulho', y0: -1.4, y1: -3.5, col: ['#c98d3a', '#c4853a', '#cf9444'] },
    { n: 'areia', y0: -3.5, y1: -5.6, col: ['#f0dca6', '#ead49a', '#f4e2b0'] }, { n: 'terra', y0: -5.6, y1: -24, col: ['#5a3a28', '#5f3d2a', '#563624'] }];
  const CROSS = [0.05, -7.0];
  const CAMY = K.mpath([[0, 3.3], [1.5, 2.0], [3.0, -1.8], [4.4, -5.0], [6.5, -6.6], [9, -7.6], [11.2, -8.2], [14.6, -8.6]]);
  const CAMZ = [[J, [-12, 3.2, 26]], [18.5, [-8, 2.8, 20]], [22.9, [-6.2, 2.5, 15.6]], [27, [-1.5, 3.6, 23]], [DUR, [-0.6, 3.8, 24]]];
  const AIMZ = [[J, [-4, 1.6, 9]], [22.9, [-6.4, 2.0, 9.5]], [27, [0, 1.8, 6]], [DUR, [0.2, 1.8, 5.8]]];
  const DAY = { top: '#6fa3d6', mid: '#bcd7ee', low: '#e4eef5', fog: '#dbe7f0', sun: '#fff2dc', pow: 3.4, dir: [0.45, 0.8, 0.5], env: 0.8, sky: 0.9, glow: 0.2 };

  return {
    id: 'cemiterio-B13', name: 'B13 fechamento', duration: DUR, fonts: ['400 150px "Anton"'],
    render: { samples: 40, shutter: 0.3, tone: 'neutral', exposure: 1.05, bloom: 0.4, bloomThreshold: 1.1, vignette: 0.1, grain: 0.01, fov: 36, near: 0.1, far: 900, background: '#cfe2f2', shadows: true },

    build(S) {
      const { THREE, scene, camera } = S;
      const LP = window.QK, QT = window.QT, { PAL, B, MAT } = LP;
      const C = (h) => new THREE.Color(h);
      const castAll = QT.castAll;

      K.env(S, { top: '#8cb6e0', horizon: '#e6eef4', bottom: '#8c8070', intensity: 0.8, panels: [{ pos: [0, 6, 30], size: [30, 10], color: '#ffffff', power: 1.6 }] });
      const sun = K.sun(S, { pos: [30, 50, 30], target: [0, 0, 0], color: '#fff2dc', power: 3.4, size: 70, soft: 1.2, mapSize: 4096, far: 260, normalBias: 0.03 });
      const skyL = K.skyLight(S, { color: '#b8d0ee', power: 0.9, size: 70, center: [0, 0, 0], mapSize: 2048, spread: 0.9 });
      scene.fog = new THREE.Fog('#dbe7f0', 90, 320);
      const sky = LP.sky(S, { top: '#6fa3d6', mid: '#bcd7ee', low: '#e4eef5', glowDir: [0.45, 0.8, 0.5], glowC: '#ffffff', glow: 0.2 });
      const dayC = { top: C(DAY.top), mid: C(DAY.mid), low: C(DAY.low), fog: C(DAY.fog), sun: C(DAY.sun), d: new THREE.Vector3(...DAY.dir).normalize() };
      const dark = { top: C('#0c0907'), mid: C('#120d0a'), low: C('#17100c'), fog: C('#120d0a') };
      const cT = C('#000'), cM = C('#000'), cL = C('#000'), cF = C('#000');

      // ================================================= V: corte do chão, descida
      const gV = new THREE.Group(); scene.add(gV);
      { const b = B(1300), r = K.rng(1301), W = 52, n = 26, w = W / n;
        for (const L of LAYV) { const h = L.y0 - L.y1, y = (L.y0 + L.y1) / 2; for (let i = 0; i < n; i++) b.box(w * 1.02, h, 8, [-W / 2 + (i + 0.5) * w, y, -4], L.col, { amt: L.n === 'asfalto' ? 0.4 : 0.9, jit: L.n === 'asfalto' ? 0.01 : 0.04, seg: 2, segY: Math.max(1, Math.round(-h * 0.7)) }); }
        for (let i = 0; i < 300; i++) b.ico(0.08 + r() * 0.18, 0, [(r() - 0.5) * 50, -1.55 - r() * 1.8, 0.03], ['#a8733a', '#d9a35a', '#8e8a84', '#b9603e'], { amt: 1, scale: [1.3, 0.8, 0.5] });
        for (let i = 0; i < 160; i++) b.ico(0.04 + r() * 0.07, 0, [(r() - 0.5) * 50, -3.6 - r() * 1.9, 0.03], ['#dcc58e', '#e8d29c'], { amt: 0.5, scale: [1.3, 0.8, 0.5] });
        for (let i = 0; i < 200; i++) b.ico(0.06 + r() * 0.12, 0, [(r() - 0.5) * 50, -5.8 - r() * 17.5, 0.03], ['#4a2e20', '#6a4630', '#3a2418'], { amt: 0.9, scale: [1.3, 0.8, 0.5] });
        // covas: manchas escuras irregulares (nunca caixas)
        const COV = []; for (let i = 0; i < 26; i++) COV.push([(i % 13 - 6) * 3.6 + (r() - 0.5) * 1.6, -6.4 - Math.floor(i / 13) * 3.2 - r() * 1.8, 1.3 + r() * 0.9]);
        COV.forEach(([x, y, w2], i) => { if (Math.abs(x) < 1.8 && y > -9.3) return; b.ico(w2 * 0.72, 1, [x, y, 0.035], ['#7a5236', '#85583a'], { scale: [1.0, 0.42, 0.02], jit: 0.06, amt: 0.6 });
          const r2 = K.rng(100 + i); for (let q = 0; q < 4; q++) b.ico(w2 * (0.34 + r2() * 0.16), 1, [x + (r2() - 0.5) * w2 * 0.8, y + (r2() - 0.5) * 0.22, 0.05 + q * 0.004], ['#1d100a', '#25150d', '#2b1a10'], { scale: [1.0, 0.36 + r2() * 0.14, 0.02], jit: 0.07, amt: 0.5, rot: [0, 0, (r2() - 0.5) * 0.35] }); });
        const m = b.mesh(); castAll(m); gV.add(m); }
      gV.add(LP.ground({ x0: -140, x1: 140, z0: -110, z1: -8, n: 40, m: 20, h: () => -0.02, col: () => '#b4b49a', seed: 9 }));
      { const hv = QT.houseGeos(), list = [], rr = K.rng(177);
        for (let i = 0; i < 40; i++) list.push({ x: -90 + i * 4.6 + rr() * 2, z: -13 - rr() * 14, w: 6 + rr() * 3, h: 4 + rr() * 7, d: 6 + rr() * 2, v: i % 6 });
        const cnt = new Array(6).fill(0); list.forEach((h) => cnt[h.v]++);
        const mI = hv.map((geo, v) => { const m = new THREE.InstancedMesh(geo, MAT, Math.max(1, cnt[v])); m.count = cnt[v]; m.castShadow = true; m.receiveShadow = true; m.frustumCulled = false; gV.add(m); return m; }), c2 = new Array(6).fill(0);
        for (const h of list) K.place(mI[h.v], c2[h.v]++, [h.x, 0, h.z], null, [h.w, h.h, h.d]); mI.forEach((m) => { m.instanceMatrix.needsUpdate = true; });
        [['#b83a3a', -5.5], ['#d8dce4', 3.8], ['#3a5ab8', 9.6], ['#cfcfd6', -11.5]].forEach(([c, x], i) => { const m = new THREE.Mesh(QT.carGeo(c, 70 + i), MAT); m.rotation.y = Math.PI / 2; m.scale.setScalar(1.25); m.position.set(x, 0.05, -2.9); castAll(m); gV.add(m); });
        const pb = B(1310); for (const x of [-8.5, 0.5, 8.0]) { pb.cyl(0.08, 0.1, 6.2, 6, [x, 3.1, -1.4], PAL.iron, { amt: 0.2 }); pb.box(1.2, 0.12, 0.3, [x + 0.5, 6.2, -1.4], PAL.iron, { amt: 0.2 }); } const pm = pb.mesh(); castAll(pm); gV.add(pm);
        const tm = new THREE.Mesh(LP.treeGeo(1320, '#74a857', 1.5), MAT); tm.position.set(-13, 0, -5); castAll(tm); gV.add(tm); }
      // a cruz desenhada à mão, na terra escura
      const crossMat = new THREE.MeshStandardMaterial({ color: '#e8d9b4', emissive: '#ffcf80', emissiveIntensity: 0, flatShading: true, roughness: 0.8 });
      const cross = new THREE.Group(); cross.position.set(CROSS[0], CROSS[1], 0.07); gV.add(cross);
      { const parts = [[0.15, 2.3, [0, 0, 0], 0.025], [1.45, 0.14, [0, 0.5, 0], -0.02], [0.15, 0.6, [0.02, -1.0, 0], 0.04]];
        parts.forEach(([w, h, p, rz]) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.07), crossMat); m.position.set(...p); m.rotation.z = rz; m.castShadow = true; cross.add(m); }); }
      const haloTex = K.canvasTex(128, 128, (c, w, h) => { const g = c.createRadialGradient(w / 2, h / 2, 2, w / 2, h / 2, w / 2); g.addColorStop(0, 'rgba(255,214,140,0.9)'); g.addColorStop(1, 'rgba(255,214,140,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h); });
      const halo = new THREE.Mesh(new THREE.PlaneGeometry(6, 6), new THREE.MeshBasicMaterial({ map: haloTex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0, fog: false })); halo.position.set(CROSS[0], CROSS[1], 0.12); gV.add(halo);
      const crossLight = new THREE.PointLight('#ffc880', 0, 0, 2); crossLight.position.set(CROSS[0], CROSS[1], 1.6); gV.add(crossLight);
      const head = new THREE.PointLight('#ffcf9a', 0, 0, 2); scene.add(head);
      // poeira que sobe na descida
      const dustM = new THREE.MeshBasicMaterial({ color: '#f0d9a8', transparent: true, opacity: 0.5, depthWrite: false });
      const dust = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.035, 0), dustM, 110); dust.frustumCulled = false; gV.add(dust);

      // ================================================= Z: o terreno de dia, com a placa (estado final)
      const gZ = new THREE.Group(); gZ.position.x = ZX; scene.add(gZ);
      const lotI = QT.lot(S, gZ, { tSign: 17.2 }); lotI.update(99);

      const PZ = K.mpath(CAMZ), AZ = K.mpath(AIMZ);
      const S2 = { a: 0 };
      return {
        update(t) {
          const inV = t < J; gV.visible = inV; gZ.visible = !inV;
          let p, a, c0;
          if (inV) { const y = CAMY(t), x = 1.2 * Math.sin(t * 0.18) - 0.2; const zc = K.lerp(13.5, 8.8, K.smooth(4.0, 13.0, t)); p = [x, y, zc]; a = [x * 0.4, y - 0.15, 0]; c0 = [0, y, 0]; }
          else { const q = PZ(t), r = AZ(t); p = [q[0] + ZX, q[1], q[2]]; a = [r[0] + ZX, r[1], r[2]]; c0 = [ZX, 0, 2]; }
          K.look(camera, p, a, 36);
          const blur = K.smooth(22.6, 26.5, t);
          if (inV) K.focus(camera, a, 0.006); else K.focus(camera, K.lerp(Math.hypot(p[0] - a[0], p[1] - a[1], p[2] - a[2]), 3.0, blur), K.lerp(0.012, 0.05, blur));
          sky.position.copy(camera.position);
          const dk = inV ? K.smooth(1.0, -6.0, p[1]) : 0;
          const l = dayC;
          sun.target.position.set(c0[0], c0[1], c0[2]); sun.position.set(c0[0] + l.d.x * 70, c0[1] + l.d.y * 70, c0[2] + l.d.z * 70); sun.color.copy(l.sun); sun.intensity = DAY.pow * (1 - 0.9 * dk); sun.visible = true;
          skyL.target.position.set(c0[0], c0[1], c0[2]); skyL.intensity = DAY.sky * (1 - 0.92 * dk); scene.environmentIntensity = DAY.env * (1 - 0.82 * dk);
          cT.copy(dayC.top).lerp(dark.top, dk); cM.copy(dayC.mid).lerp(dark.mid, dk); cL.copy(dayC.low).lerp(dark.low, dk); cF.copy(dayC.fog).lerp(dark.fog, dk);
          const u = sky.material.uniforms; u.top.value.copy(cT); u.mid.value.copy(cM); u.low.value.copy(cL); u.gd.value.copy(l.d); u.gc.value.copy(l.sun); u.gk.value = DAY.glow * (1 - dk);
          scene.fog.color.copy(cF); scene.fog.near = 90; scene.fog.far = inV ? 200 : 320;
          head.visible = inV; head.position.set(p[0] - 1.5, p[1] + 0.5, 6); head.intensity = 85 * dk;
          if (inV) {
            const k = K.smooth(T_CROSS - 0.25, T_CROSS + 0.55, t), pulse = 1 + 0.25 * Math.sin(t * 2.3) * k, fade = 1 - K.smooth(12.6, 14.2, t);
            crossMat.emissiveIntensity = 1.5 * k * pulse; halo.material.opacity = 0.3 * k * pulse * (0.4 + 0.6 * fade); crossLight.intensity = 16 * k * pulse;
            dust.visible = true; for (let i = 0; i < 110; i++) { const x = (K.hash(i, 1) - 0.5) * 22 + p[0], y = ((((K.hash(i, 2) * 26 + t * 0.6) % 26) + 26) % 26) - 18, zz = 1.5 + K.hash(i, 3) * 8; K.place(dust, i, [x, y, zz], null, 1 + K.hash(i, 4)); } dust.instanceMatrix.needsUpdate = true;
          }
          S2.a = t < J ? K.smooth(14.15, 14.58, t) : 1 - K.smooth(14.62, 15.10, t);
        },
        overlay(ctx, t, W, H) {
          if (S2.a > 0.002) { ctx.globalAlpha = 0.95 * S2.a; ctx.fillStyle = '#0d0907'; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }
          const k = K.smooth(24.2, 27.0, t); if (k > 0.002) { ctx.globalAlpha = 0.14 * k; ctx.fillStyle = '#10141c';
            ctx.beginPath(); ctx.roundRect(W * 0.07, H * 0.29, W * 0.41, H * 0.42, H * 0.02); ctx.fill();
            ctx.beginPath(); ctx.arc(W * 0.77, H * 0.5, W * 0.085, 0, 6.2832); ctx.fill(); ctx.globalAlpha = 1; }
        },
      };
    },

    sound(k) {
      const EV = []; window.__events = EV;
      const ev = (t, kind, note, o = {}) => EV.push(Object.assign({ t: +t.toFixed(2), kind, reason: `scene:B13@${t.toFixed(2)}`, note }, o));
      window.__leito = 'a quiet low-rise city by day very far away, then a still hollow underground air';
      window.__leitoEnv = [[0, 0.3, 0], [2.0, 0.3, 0], [3.4, 0.32, 1], [11.9, 0.34, 1], [14.6, 0.34, 1], [15.9, 0.36, 0], [28.8, 0.4, 0], [DUR, 0.4, 0]];
      k.noise(0, { dur: DUR, color: 'brown', filter: 'lowpass', f: 400, a: 1.2, hold: 1, gain: 0.14, bus: 'amb' });
      ev(0, 'ambient', 'a cidade some aos poucos enquanto a câmera desce', { som: 'a quiet city street fading away as we sink slowly underground, soft low earth rumble', som_dur: DUR, som_inicio: true });
      // descida: uma batida leve por camada
      for (const [t, f, nm] of [[0.9, 120, 'asfalto'], [2.0, 90, 'entulho'], [3.4, 70, 'areia']]) { k.play('thud', t, { gain: 0.4, f }); ev(t, 'thud', `a câmera atravessa a camada de ${nm}`, { som: 'sint' }); }
      k.noise(0.4, { dur: 7.5, color: 'brown', filter: 'lowpass', f: [[0, 260], [7, 70]], a: 2.5, hold: 3.5, gain: 0.2, bus: 'amb' });
      // "cruz": toque leve com ressonância grave (E2 < 200 Hz: audível sem mascarar a voz)
      k.play('ding', T_CROSS, { gain: 0.35, f: 'E5' }); k.tone(T_CROSS, { f: 'E2', dur: 0.9, a: 0.01, hold: 0.25, gain: 0.45, act: true }); k.play('shimmer', T_CROSS + 0.05, { gain: 0.12 }); ev(T_CROSS, 'ding', 'toque leve: a cruz brilha na terra', { som: 'sint' });
      // dia: cidade baixa ao longe depois do silêncio
      ev(15.4, 'ambient', 'cidade baixa de dia, ao longe, com um pássaro', { som: 'a quiet low-rise city by day, far away, with a bird and a light breeze', som_dur: 13, som_inicio: true });
      k.play('birds', 17.0, { gain: 0.1 });
      // tela final: tema do canal, baixo (pad suave)
      for (const [f, g] of [['A2', 0.05], ['E3', 0.035], ['A3', 0.03], ['C#4', 0.02]]) k.tone(28.6, { f, type: 'sine', dur: DUR - 28.6, gain: g, a: 4, hold: DUR - 36, bus: 'amb' });
      ev(28.9, 'ambient', 'tema do canal, bem baixo: pad calmo e piano suave', { som: 'a very quiet calm ambient theme, soft slow piano notes over a warm pad', som_dur: 13.5, som_inicio: true });
    },
  };
})());
