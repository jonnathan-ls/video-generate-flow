// Pátio de cima (Short SH1, cenas novas 01-03 e 22): reaproveita o mundo do B01 (zona P, noite com chuva, carros
// parados) e põe por cima uma cruz sépia a tinta, o contorno do cemitério e a planta de Bellin (1764) alinhada à cruz.
// Uso: window.STYLE = window.shortCut(window.patio({...}), {...}) — o tempo da cena é local (0..dur).
window.patio = (o) => {
  const base = window.STYLE, TB = o.tBase || 33.8;
  // cruz da planta: haste 52 px e braço 36 px a 8 px acima do centro, numa textura de 1266 px de altura
  const XC = 0, ZC = -4.2, L = 7.0, HP = L * 1266 / 52, WP = HP * 2048 / 1266;
  const ARM = 36 / 1266 * HP, ARMZ = ZC - 8 / 1266 * HP, YC = 1.72;
  return Object.assign({}, base, {
    id: o.id, name: o.id + ' pátio de cima', duration: o.dur,
    build(S) {
      const { THREE, scene, camera } = S;
      const api = base.build(S), X = window.__B01;
      const ink = new THREE.MeshBasicMaterial({ color: '#a8692c', transparent: true, opacity: 0, toneMapped: false, depthWrite: false, depthTest: false, fog: false });
      const inkDark = new THREE.MeshBasicMaterial({ color: '#3a200c', transparent: true, opacity: 0, depthWrite: false, depthTest: false, fog: false, toneMapped: false });
      // cruz a tinta: traços sobrepostos e levemente tortos (feita à mão), um contorno escuro por baixo
      const cross = new THREE.Group(); cross.position.set(XC, YC, 0); scene.add(cross);
      const rnd = K.rng('SH1cruz');
      const stroke = (x0, z0, x1, z1, w) => {
        for (let k = 0; k < 3; k++) {
          const dx = x1 - x0, dz = z1 - z0, len = Math.hypot(dx, dz);
          const jit = (rnd() - 0.5) * 0.12;
          for (const [mat, ww, yy] of [[inkDark, w * 1.35, -0.01], [ink, w, 0]]) {
            const m = new THREE.Mesh(new THREE.BoxGeometry(ww * (0.8 + rnd() * 0.3), 0.01, len * (0.96 + rnd() * 0.06)), mat);
            m.position.set((x0 + x1) / 2 + jit, yy, (z0 + z1) / 2 + jit);
            m.rotation.y = Math.atan2(dx, dz) + (rnd() - 0.5) * 0.03;
            cross.add(m);
          }
        }
      };
      stroke(XC, ZC - L / 2, XC, ZC + L / 2, 0.26);
      stroke(XC - ARM, ARMZ, XC + ARM, ARMZ, 0.23);
      cross.traverse((m) => { if (m.isMesh) m.renderOrder = 12; });
      // papel transparente sépia por cima do pátio
      const veilMat = new THREE.MeshBasicMaterial({ color: '#d9b47a', transparent: true, opacity: 0, depthWrite: false, depthTest: false, fog: false, toneMapped: false });
      const veil = new THREE.Mesh(new THREE.PlaneGeometry(34, 30), veilMat); veil.rotation.x = -Math.PI / 2; veil.position.set(0, YC - 0.04, -4); veil.renderOrder = 10; scene.add(veil);
      // planta de Bellin com a cruz dela em cima da nossa
      const mapMat = new THREE.MeshBasicMaterial({ map: X.bellinTex, transparent: true, opacity: 0, depthWrite: false, depthTest: false, fog: false, toneMapped: false });
      const mapP = new THREE.Mesh(new THREE.PlaneGeometry(WP, HP), mapMat); mapP.rotation.x = -Math.PI / 2;
      mapP.position.set(XC - 0.045 * WP, YC + 0.02, ZC + 0.055 * HP); mapP.renderOrder = 11; scene.add(mapP);
      // contorno do cemitério (linhas do B01) em sépia, desenhado lado a lado
      // contorno do cemitério: muro duplo a tinta em volta da cruz, traçado lado a lado
      const outMat = new THREE.MeshBasicMaterial({ color: '#d0893c', transparent: true, opacity: 0, depthWrite: false, depthTest: false, fog: false, toneMapped: false });
      const outG = new THREE.Group(); outG.position.y = YC + 0.01; scene.add(outG);
      const RX = 4.5, Z0 = ZC - 5.4, Z1 = ZC + 4.3, lines = [];
      for (const [g, w] of [[0, 0.17], [0.42, 0.08]]) {
        const x0 = -RX + g, x1 = RX - g, z0 = Z0 + g, z1 = Z1 - g;
        for (const [ax, az, bx, bz] of [[x0, z0, x1, z0], [x1, z0, x1, z1], [x1, z1, x0, z1], [x0, z1, x0, z0]]) {
          const len = Math.hypot(bx - ax, bz - az), piv = new THREE.Group(); piv.position.set(ax, 0, az); piv.rotation.y = Math.atan2(bx - ax, bz - az);
          const m = new THREE.Mesh(new THREE.BoxGeometry(w, 0.01, len + w), outMat); m.position.z = len / 2; m.renderOrder = 11; piv.add(m); outG.add(piv); lines.push(piv);
        }
      }
      const pos = K.mpath(o.cam.map(([t, p]) => [t, p])), aim = K.mpath(o.cam.map(([t, , a]) => [t, a]));
      return {
        update(t) {
          window.__rainT = t;
          api.update(TB);
          const p = pos(t), a = aim(t), fov = o.fov || 50;
          K.look(camera, p, a, fov); K.focus(camera, a, 0.004);
          X.sky.position.copy(camera.position);
          // cruz, véu, planta, contorno
          const cK = o.crossK(t), mK = o.mapK ? o.mapK(t) : 0, oK = o.outK ? o.outK(t) : 0;
          ink.opacity = cK * (1 - mK) * 0.95; inkDark.opacity = cK * (1 - mK) * 0.55;
          cross.visible = ink.opacity > 0.01;
          cross.scale.set(1, 1, 0.94 + 0.06 * cK);
          veilMat.opacity = (0.16 * (o.veilK ? o.veilK(t) : cK) + 0.5 * mK) * (1 - mK * mK);
          veil.visible = veilMat.opacity > 0.01;
          mapMat.opacity = mK; mapP.visible = mK > 0.01;
          X.mapOutGroup.visible = false;
          outG.visible = oK > 0.01; outMat.opacity = Math.min(1, oK * 1.5) * (1 - mK) * 0.9;
          lines.forEach((m, i) => { const u = K.ease.out(K.clamp(oK * 1.5 - (i % 4) * 0.12 - (i >= 4 ? 0.15 : 0))); m.scale.set(1, 1, Math.max(0.001, u)); });
          X.rain.visible = X.rain.visible && mK < 0.6;
          // carro passando ao fundo
          if (o.moverT) {
            const [t0, t1, z] = o.moverT, u = (t - t0) / (t1 - t0);
            X.mover.visible = u > 0 && u < 1;
            X.mover.position.set(K.lerp(-16, 16, u), 0, z);
          } else X.mover.visible = false;
        },
      };
    },
    sound: o.sound,
  });
};
