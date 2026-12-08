// Forca vazia (Short SH3): reaproveita o mundo do B03 (Campo da Pólvora de dia, zona F; ou o fim de tarde cinza FN)
// sem postes, corvo nem carroça. Põe por cima: largo de terra em volta da forca, uma corda balançando ao vento,
// guardas de anil procurando, 4 silhuetas escuras em fila, papel com escrita árabe estilizada passando de mão em mão,
// fila de fuzis em silhueta com clarão abafado e fumaça (sem corpo, sem sangue), multidão sépia transparente que
// desce e se desfaz na terra escura. Nomes e datas no overlay.
// Uso: window.STYLE = window.shortCut(window.forca({...}), { from: FROM, map: [[FROM,0],[FROM+DUR,DUR]], semTexto: false })
// Todas as funções de o.* recebem o TEMPO DO SHORT (s = tempo local + o.from); câmera em tempo do Short.
(() => {
  const GX = 891.5, GZ = -6.5, NPX = 908.2, NPZ = -0.4;

  // etiqueta de data: faixa branca com texto escuro (régua Low-Poly), entra com um pulo; pulse > 0 pulsa
  window.tagBox = (ctx, W, H, txt, since, t, a = 1, yK = 0.15, pulse = 0) => {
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
  };

  // papel com escrita árabe estilizada (traços curvos e pontos; não é texto real)
  const paperTex = () => K.canvasTex(320, 420, (c, w, h) => {
    c.fillStyle = '#efe2c2'; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 300; i++) { c.fillStyle = `rgba(140,100,50,${0.04 + K.hash(i, 7) * 0.06})`; c.fillRect(K.hash(i, 8) * w, K.hash(i, 9) * h, 3 + K.hash(i, 3) * 6, 2 + K.hash(i, 4) * 4); }
    c.strokeStyle = '#2a1d14'; c.fillStyle = '#2a1d14'; c.lineCap = 'round';
    const r = K.rng(4242);
    for (let row = 0; row < 9; row++) {
      const y = 50 + row * 38; let x = w - 34;
      while (x > 40) {
        const sw = 22 + r() * 38; c.lineWidth = 3 + r() * 2.5; c.beginPath(); c.moveTo(x, y);
        c.bezierCurveTo(x - sw * 0.3, y + 10 * r(), x - sw * 0.6, y - 14 * r(), x - sw, y + 2);
        if (r() < 0.5) { c.moveTo(x - sw * 0.5, y); c.lineTo(x - sw * 0.5, y - 14 - 10 * r()); }
        c.stroke();
        if (r() < 0.6) { c.beginPath(); c.arc(x - sw * r(), y + (r() < 0.5 ? -12 : 12), 2.8, 0, 7); c.fill(); }
        x -= sw + 8 + r() * 12;
      }
    }
  });

  window.forca = (o) => {
    const base = window.STYLE, TB = o.tBase || 37.0, F0 = o.from || 0;
    const shots = o.shots || [{ t0: -1e9, cam: o.cam }];
    return Object.assign({}, base, {
      id: o.id, name: o.id + ' forca vazia', duration: o.dur,
      build(S) {
        const { THREE, scene, camera } = S;
        const api = base.build(S), X = window.__B03, B = X.B, LP = X.LP;
        const sil = (col, op = 1) => new THREE.MeshBasicMaterial({ color: col, transparent: op < 1, opacity: op, depthWrite: op >= 1 });
        const paint = (g, m) => g.traverse((x) => { if (x.isMesh) { x.material = m; x.castShadow = false; } });

        // largo de terra em volta da forca: tira o capim dali e põe chão batido
        let grass = null; scene.traverse((x) => { if (x.isInstancedMesh && x.count > 5000) grass = x; });
        if (grass) {
          const M4 = new THREE.Matrix4(), p = new THREE.Vector3(), q = new THREE.Quaternion(), sc = new THREE.Vector3();
          for (let i = 0; i < grass.count; i++) {
            grass.getMatrixAt(i, M4); M4.decompose(p, q, sc);
            const dx = (p.x - GX) / 7.2, dz = (p.z - (GZ + 2.5)) / 7.6;
            if (dx * dx + dz * dz < 1 || (o.corr && Math.abs(p.x - GX) < o.corr[0] && p.z > GZ && p.z < GZ + o.corr[1])) { sc.setScalar(0); M4.compose(p, q, sc); grass.setMatrixAt(i, M4); }
          }
          grass.instanceMatrix.needsUpdate = true;
        }
        const dirt = (() => {
          const b = B(3301); const r = K.rng(3302);
          b.cyl(7.4, 7.6, 0.05, 18, [GX, 0.02, GZ + 2.5], '#957552', { amt: 0.5, scale: [1, 1, 1.05] });
          for (let i = 0; i < 26; i++) b.ico(0.08 + r() * 0.12, 0, [GX + (r() - 0.5) * 11, 0.04, GZ + 2.5 + (r() - 0.5) * 11], '#7d6448', { amt: 0.4, scale: [1, 0.45, 1] });
          const m = b.mesh(); m.traverse((x) => { if (x.isMesh) x.receiveShadow = true; }); scene.add(m); return m;
        })();

        // corda única com laço, pendurada no meio da trave
        const pivot = new THREE.Group(); pivot.position.set(GX, 4.23, GZ); scene.add(pivot);
        { const b = B(3310);
          b.cyl(0.03, 0.03, 1.45, 6, [0, -0.72, 0], '#c4a77a', { amt: 0.3 });
          const m = b.mesh(); pivot.add(m);
          const noose = new THREE.Mesh(new THREE.TorusGeometry(0.19, 0.035, 5, 10), new THREE.MeshStandardMaterial({ color: '#c4a77a', flatShading: true, roughness: 0.9 }));
          noose.position.y = -1.62; noose.castShadow = true; pivot.add(noose);
          X.castAll(pivot);
        }

        // guardas de anil com fuzil no ombro
        const guards = [0, 1, 2].map((i) => {
          const f = LP.figure({ seed: 3320 + i, shirt: X.PAL.indigo, pants: X.PAL.cotton, skin: X.skins[(i + 1) % 4], hat: 'brim', hatC: '#2a2a30' });
          const mb = B(3325 + i); mb.cyl(0.025, 0.03, 1.4, 5, [0.04, -0.25, 0.08], X.PAL.wood, { amt: 0.3 }); f.armR.add(mb.mesh()); f.armR.rotation.x = -0.15;
          X.castAll(f.g); scene.add(f.g); return f;
        });
        const guardDefault = (s) => [0, 1, 2].map((i) => {
          const a0 = [-2.3, -0.6, 1.0][i], a = a0 + 0.09 * s * (i === 1 ? -1 : 1), R = [5.2, 6.0, 5.6][i];
          const x = GX + Math.cos(a) * R, z = GZ - 0.4 + Math.sin(a) * R * 0.62;
          const look = 0.9 * Math.sin(s * 0.8 + i * 2.1);
          return [x, z, -a + (i === 1 ? Math.PI : 0) + look, 1, 1];
        });

        // 4 silhuetas escuras em fila diante da forca (de frente para a câmera)
        const SX = [GX - 1.95, GX - 0.65, GX + 0.65, GX + 1.95], SZ = GZ + 3.1;
        const silMat = [0, 1, 2, 3].map(() => sil('#1c1a20', 0.999));
        const condemned = SX.map((x, i) => {
          const f = LP.figure({ seed: 3340 + i, hat: i % 2 ? 'wrap' : null });
          paint(f.g, silMat[i]); f.g.position.set(x, 0, SZ); scene.add(f.g); return f;
        });
        // papel passado de mão em mão
        const paper = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.45), new THREE.MeshBasicMaterial({ map: paperTex(), side: THREE.DoubleSide, toneMapped: false }));
        paper.renderOrder = 5; scene.add(paper);

        // fila de fuzis em silhueta (de costas para a câmera, mirando para longe da forca, sem alvo à vista)
        const rowMat = sil('#141218');
        const tips = [];
        const firing = [0, 1, 2, 3, 4, 5].map((i) => {
          const f = LP.figure({ seed: 3350 + i, hat: 'brim' });
          const rb = B(3360 + i); rb.cyl(0.03, 0.03, 1.35, 5, [0.0, -0.75, 0.02], '#000', { amt: 0 }); f.armR.add(rb.mesh());
          const tip = new THREE.Object3D(); tip.position.set(0, -1.42, 0.02); f.armR.add(tip); tips.push(tip);
          f.armR.rotation.set(-1.5, 0, 0.05); f.armL.rotation.set(-1.25, 0, 0.42);
          paint(f.g, rowMat); f.g.position.set(GX - 3.6 + i * 1.45, 0, GZ + 9.5); f.g.rotation.y = Math.PI; scene.add(f.g); return f;
        });
        const flashL = new THREE.PointLight('#ffe7b8', 0, 30, 1.6); scene.add(flashL);
        const smokeMat = new THREE.MeshBasicMaterial({ color: '#eeeae2', transparent: true, opacity: 0, depthWrite: false });
        const puffs = Array.from({ length: 24 }, (_, i) => { const m = new THREE.Mesh(new THREE.IcosahedronGeometry(1, 0), smokeMat); m.userData = { i, r: K.hash(i, 11), r2: K.hash(i, 12) }; scene.add(m); return m; });
        const _v = new THREE.Vector3(), _w = new THREE.Vector3();

        // multidão sépia transparente (anônima, sem rosto, sem nome), sobre a terra escura do FN
        const crowdMat = sil('#c49a62', 0.4); crowdMat.depthWrite = false; crowdMat.fog = false;
        const cr = K.rng(3380);
        const crowd = Array.from({ length: 22 }, (_, i) => {
          const f = LP.figure({ seed: 3381 + i, hat: i % 4 === 0 ? 'wrap' : null, skirt: i % 5 === 2 ? '#000' : null });
          paint(f.g, crowdMat); const x = NPX + (cr() - 0.5) * 7.4, z = NPZ + (cr() - 0.5) * 4.6;
          f.g.position.set(x, 0, z); f.g.rotation.y = (cr() - 0.5) * 0.8; f.g.userData = { x, z, d: cr() }; scene.add(f.g); return f;
        });

        const shotsB = shots.map((sh) => ({ t0: sh.t0, pos: K.mpath(sh.cam.map(([t, p]) => [t, p])), aim: K.mpath(sh.cam.map(([t, , a]) => [t, a])), fov: K.mpath(sh.cam.map(([t, , , f]) => [t, f || 50])), roll: sh.roll }));
        const proj = (x, y, z, W, H) => { camera.updateMatrixWorld(); camera.updateProjectionMatrix(); _v.set(x, y, z).project(camera); return [(_v.x + 1) / 2 * W, (1 - _v.y) / 2 * H, _v.z]; };
        let curS = 0;

        return {
          update(t) {
            const s = t + F0; curS = s;
            api.update(TB);
            X.wind.uTime.value = 40 + s; X.wind.uWind.value = o.wind ?? 1;
            for (const k of ['poles', 'crow', 'cart', 'tdust']) X[k].visible = false;
            X.driver.g.visible = false; X.soldiers.forEach((f) => { f.g.visible = false; });
            X.patch.visible = !!o.patch;
            X.gallows.visible = o.gallows !== false;
            dirt.visible = o.dirt !== false;
            pivot.visible = X.gallows.visible && o.rope !== false;
            const sw = o.swing ?? 1;
            pivot.rotation.z = sw * (0.13 * Math.sin(s * 1.55) + 0.035 * Math.sin(s * 3.3 + 1));
            pivot.rotation.x = sw * 0.06 * Math.sin(s * 1.1 + 0.5);

            const gp = o.guards ? (o.guards === true ? guardDefault(s) : o.guards(s)) : null;
            guards.forEach((f, i) => {
              const g = gp && gp[i]; f.g.visible = !!g && g[3] > 0;
              if (!f.g.visible) return;
              f.g.position.set(g[0], 0.025 * Math.abs(Math.sin(s * 5.5 + i)) * (g[4] ?? 1), g[1]); f.g.rotation.y = g[2];
              f.armL.rotation.x = 0.25 * Math.sin(s * 5.5 + i) * (g[4] ?? 1);
            });

            // silhuetas: entram subindo do chão escurecido (k 0..1 por figura)
            condemned.forEach((f, i) => {
              const k = o.sil ? o.sil(s, i) : 0; f.g.visible = k > 0.01;
              if (!f.g.visible) return;
              const e = K.ease.out(K.clamp(k));
              f.g.scale.set(1, 0.6 + 0.4 * e, 1); silMat[i].opacity = Math.min(0.999, e);
              f.g.position.y = 0; f.armR.rotation.x = 0; f.armL.rotation.x = 0;
              f.g.rotation.y = 0.05 * Math.sin(s * 0.9 + i * 1.7);
            });
            // papel: índice contínuo 0..3 de quem segura
            const pu = o.paper ? o.paper(s) : -1;
            paper.visible = pu >= 0;
            if (paper.visible) {
              const i0 = Math.min(3, Math.floor(pu)), fr = pu - i0, e = K.ease.inOut(K.clamp((fr - 0.45) / 0.55)), i1 = Math.min(3, i0 + 1);
              const xa = SX[i0] + 0.3, xb = SX[i1] - 0.3;
              paper.position.set(K.lerp(xa, xb, e), 1.18 + 0.12 * Math.sin(e * Math.PI), SZ + 0.42);
              paper.rotation.set(-0.25, 0.15 * Math.sin(s * 2), 0.08 * Math.sin(e * Math.PI));
              condemned[i0].armR.rotation.x = -0.95 * (1 - e * 0.6); condemned[i1].armL.rotation.x = -0.95 * e;
            }

            // fila de fuzis + clarão + fumaça
            const fv = o.firing ? o.firing(s) : 0;
            firing.forEach((f, i) => { f.g.visible = fv > 0; f.g.position.y = 0; f.armR.rotation.x = -1.5 + 0.02 * Math.sin(s * 3 + i); });
            const tf = o.flashT ?? 1e9, dt = s - tf;
            flashL.intensity = dt >= 0 ? 900 * Math.exp(-dt / 0.07) : 0;
            if (fv > 0) { tips[2].getWorldPosition(_v); flashL.position.copy(_v); flashL.position.y += 0.3; }
            smokeMat.opacity = dt >= 0 ? 0.72 * Math.exp(-dt / 1.9) * K.clamp(dt / 0.08) : 0;
            puffs.forEach((m) => {
              const { i, r, r2 } = m.userData; m.visible = dt >= 0 && smokeMat.opacity > 0.01;
              if (!m.visible) return;
              const x0 = GX - 3.6 + (i % 6) * 1.45, z0 = GZ + 9.5 - 1.5;
              m.position.set(x0 + dt * (0.25 + 0.4 * r) + (r2 - 0.5) * 0.6, 1.45 + dt * (0.18 + 0.12 * r2), z0 - dt * (0.5 + 0.6 * r) - (i / 6 | 0) * 0.3);
              m.scale.setScalar(0.18 + 0.55 * (1 - Math.exp(-dt * (1.5 + r))) + 0.1 * r);
              m.rotation.set(r * 3 + dt * 0.3, r2 * 3, 0);
            });

            // multidão: a = presença, d = descida (0..1)
            const cw = o.crowd ? o.crowd(s) : null;
            crowd.forEach((f) => {
              f.g.visible = !!cw && cw.a > 0.01;
              if (!f.g.visible) return;
              const u = f.g.userData, dd = K.clamp(cw.d * 1.5 - u.d * 0.5);
              f.g.position.set(u.x, -1.9 * K.ease.in(dd), u.z + 0.15 * Math.sin(s * 0.4 + u.d * 6));
            });
            if (cw) crowdMat.opacity = 0.42 * cw.a * (1 - 0.6 * K.clamp(cw.d));

            const sh = shotsB.filter((x) => s >= x.t0).pop() || shotsB[0];
            const p = sh.pos(s), a = sh.aim(s);
            K.look(camera, p, a, sh.fov(s), sh.roll ? sh.roll(s) : 0); K.focus(camera, a, o.aper ?? 0.006);
            X.sky.position.copy(camera.position);
            if (o.after) o.after(s, { THREE, scene, camera, X });
          },
          overlay(ctx, t, W, H) {
            const s = curS, sc = W / 1080;
            // nomes sobre as silhuetas, Playfair simples, sem legenda de condição
            // cada nome preso à cabeça projetada do seu boneco, centrado nele; largura limitada ao meio do caminho até o vizinho
            // (nunca alcança a corda, que fica entre Pedro e Gonçalo) e à borda do quadro; tamanho cai até 34 px antes de deslocar
            if (o.names) {
              const HX = SX.map((x) => proj(x, 1.84, SZ, W, H));
              // laço da corda como obstáculo: x na tela, raio na tela e a altura de baixo do laço
              const nz = pivot.visible ? pivot.children[pivot.children.length - 1] : null; let NO = null;
              if (nz) { nz.getWorldPosition(_w); const c = proj(_w.x, _w.y, _w.z, W, H), r = proj(_w.x + 0.26, _w.y, _w.z, W, H); const b = proj(_w.x, _w.y - 0.26, _w.z, W, H);
                NO = { x: c[0], r: Math.abs(r[0] - c[0]) + 14 * sc, yb: b[1] + 16 * sc }; }
              o.names.forEach(([t0, i, txt]) => {
                if (s < t0) return;
                const [x, y, z] = HX[i]; if (z > 1) return;
                const k = K.clamp((s - t0) / 0.35), e = 1 - Math.pow(1 - k, 3);
                const lines = txt.split('|'), pad = 10 * sc, mg = 28 * sc;
                const left = i > 0 ? (x - HX[i - 1][0]) / 2 - pad : x - mg, right = i < 3 ? (HX[i + 1][0] - x) / 2 - pad : W - mg - x;
                let half = Math.max(1, Math.min(left, right));
                ctx.save(); ctx.globalAlpha = k; ctx.textAlign = 'center'; ctx.textBaseline = 'bottom';
                ctx.font = `700 ${Math.round(50 * sc)}px "Playfair"`;
                const w50 = Math.max(...lines.map((l) => ctx.measureText(l).width)) + 14 * sc;
                const fit = (h) => Math.min(50 * sc, 50 * sc * (2 * h) / w50);
                let fs = Math.max(40 * sc, fit(half)), lh = fs * 1.08, yTop = null;
                // laço acima da cabeça: se o rótulo o alcançaria, encolhe para o lado livre; se não houver lado livre, desce para baixo do laço
                if (NO && y - 10 * sc - lh * lines.length < NO.yb && Math.abs(x - NO.x) - fs * w50 / (100 * sc) < NO.r + pad) {
                  const hs = Math.abs(x - NO.x) - NO.r - pad;
                  if (hs > 0 && fit(hs) >= 40 * sc) { fs = fit(hs); lh = fs * 1.08; }
                  else { fs = Math.max(34 * sc, Math.min(fs, (y + 2 * sc - NO.yb) / (1.08 * lines.length))); lh = fs * 1.08; yTop = NO.yb; }
                }
                ctx.font = `700 ${Math.round(fs)}px "Playfair"`;
                const hw = Math.max(...lines.map((l) => ctx.measureText(l).width)) / 2 + 7 * sc;
                const xc = Math.min(W - mg - hw, Math.max(mg + hw, x));
                const yb = (yTop != null ? Math.min(y + 2 * sc, yTop + lh * lines.length) : Math.max(y - 10 * sc, mg + lh * lines.length)) + (1 - e) * 14 * sc;
                ctx.shadowColor = 'rgba(0,0,0,0.55)'; ctx.shadowBlur = 12 * sc;
                ctx.fillStyle = '#fff6e0'; ctx.strokeStyle = 'rgba(20,16,18,0.85)'; ctx.lineWidth = 7 * sc * fs / (50 * sc); ctx.lineJoin = 'round';
                lines.forEach((ln, j) => ctx.strokeText(ln, xc, yb - (lines.length - 1 - j) * lh)); ctx.shadowBlur = 0;
                lines.forEach((ln, j) => ctx.fillText(ln, xc, yb - (lines.length - 1 - j) * lh));
                ctx.restore();
              });
            }
            if (o.tags) o.tags(s).forEach((g) => window.tagBox(ctx, W, H, g.txt, g.since, s, g.a ?? 1, g.y ?? 0.15, g.pulse || 0));
            const tf = o.flashT ?? 1e9, dt = s - tf;
            if (dt >= 0 && dt < 0.5) { ctx.save(); ctx.fillStyle = `rgba(255,236,200,${0.6 * Math.exp(-dt / 0.08)})`; ctx.fillRect(0, 0, W, H); ctx.restore(); }
            if (o.ov) o.ov(ctx, s, W, H);
          },
        };
      },
      sound: o.sound,
    });
  };
})();
