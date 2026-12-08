// B08: o documento prometido (memorando de Bundy, 31/12/1965), Gordon pede tropas, Castelo Branco e a Constituição,
// o precedente da República Dominicana, café e remédios no lugar de soldados, e o fecho com a pergunta.
// Dois respiros: "o Congresso só volta em março" e "nunca enviou tropas" (o navio de café parte).
window.STYLE = window.registerStyle((() => {
  const L = window.LP();
  const { THREE, K, PAL, B, SWAY, glowMat, treeGeo, palmGeo, personGeo, crowdGeo, lstGeo, shipGeo, carGeo, house,
    paperSheet, walkers, flag, clothFlag, drawBrazil, drawUS50, smoke, SMOKE_LIGHT, SMOKE_MID, birds, terrain, forest, wave } = L;
  const TS = [14.0, 22.9, 28.6, 40.1, 54.7, 71.9];
  const RESP = [{ s0: 37.56, s1: 41.16, d: 2.5, at: 38.16 }, { s0: 69.38, s1: 72.98, d: 3.0, at: 69.98 }];
  const OPEN = 2.8, MEMO = 6.4, PUSH = 17.2, LOAN = 20.4, LENS = 25.6, LAND = 41.4, PASS = 52.5, LOAD = 62.6, SAIL = 69.4, CAR = 72.4;
  const smooth = K.smooth;
  const sheet = (w, h, fn, o) => paperSheet(w, h, (ctx, W, H) => { ctx.fillStyle = '#f7f1e2'; ctx.fillRect(0, 0, W, H); fn(ctx, W, H); }, o);
  const lines = (ctx, W, H, y0, n, gap) => { ctx.fillStyle = '#9aa0a6'; for (let i = 0; i < n; i++) ctx.fillRect(W * 0.1, y0 + i * gap, W * (0.55 + 0.25 * K.hash(i, 9)), gap * 0.28); };
  const person = (shirt, pants, seed, s) => { const m = new THREE.Mesh(personGeo(shirt, pants, seed, false), L.MAT); m.castShadow = true; m.scale.setScalar(s); return m; };
  const room = (b, wall, floor) => { b.box(16, 0.1, 12, [0, -0.05, 0], floor, { amt: 0.3 }); b.box(16, 6, 0.2, [0, 3, -4.5], wall, { amt: 0.2 }); for (const x of [-4, 4]) { b.box(1.6, 2.6, 0.06, [x, 2.8, -4.38], '#9fb6c8'); b.box(1.8, 2.8, 0.04, [x, 2.8, -4.4], '#f4f1ea'); } };
  const lamp = (G, p, i = 6) => { const l = new THREE.PointLight('#ffd9a0', i, 9, 1.6); l.position.set(...p); G.add(l); };

  return L.style({
    id: 'vietna-b08-lowpoly', name: 'Low-Poly: Vietnã B08 (o memorando e o café)', base: 87.1, RESP, TS,
    lights: ['office', 'office', 'office', 'br', 'day', 'day', 'dusk'], sea: [4, 5, 6], night: [], amp: [0.2, 0.2, 0.2, 1, 1, 0.8, 0.7],
    build({ GR, upd, N }) {
      // ============================================================ 0 · O DOCUMENTO: a pasta de 1965 abre e o memorando sai
      {
        const G = GR[0], b = B(8001);
        room(b, '#6f6a5f', '#4a3a2c');
        b.box(4.4, 0.8, 2.4, [0, 0.4, -1.2], '#5b3b28', { amt: 0.4 }); b.box(4.6, 0.06, 2.6, [0, 0.83, -1.2], '#4a3426');
        for (let k = 0; k < 5; k++) b.box(1.6, 2.6, 0.6, [-6 + k * 3, 1.3, -3.9], '#7a7366', { amt: 0.3 });
        for (let k = 0; k < 5; k++) for (let j = 0; j < 4; j++) b.box(1.4, 0.04, 0.5, [-6 + k * 3, 0.4 + j * 0.62, -3.6], '#9a8f7c');
        for (let k = 0; k < 5; k++) for (let j = 0; j < 3; j++) for (let q = 0; q < 6; q++) b.box(0.18, 0.46, 0.4, [-6.6 + k * 3 + q * 0.22, 0.66 + j * 0.62, -3.6], ['#c9b58a', '#a98f62', '#d6c9a6'][(q + j + k) % 3]);
        b.cyl(0.08, 0.12, 0.04, 8, [1.7, 0.86, -1.9], '#2f343b'); b.cyl(0.02, 0.02, 0.5, 5, [1.7, 1.1, -1.9], '#2f343b'); b.cone(0.2, 0.2, 8, [1.7, 1.38, -1.8], '#3f6a4a');
        G.add(b.mesh({ cast: true }));
        lamp(G, [1.6, 1.3, -1.4], 8);
        // pasta: capa que abre girando pela lombada
        const base = sheet(1.0, 0.75, (ctx, W, H) => { ctx.fillStyle = '#c7a978'; ctx.fillRect(0, 0, W, H); }); base.rotation.x = -Math.PI / 2; base.position.set(-0.2, 0.865, -1.0); G.add(base);
        const lidG = new THREE.Group(); lidG.position.set(-0.7, 0.875, -1.0); G.add(lidG);
        const lid = paperSheet(1.0, 0.75, (ctx, W, H) => { ctx.fillStyle = '#c7a978'; ctx.fillRect(0, 0, W, H); ctx.strokeStyle = '#7a5a34'; ctx.lineWidth = 8; ctx.strokeRect(20, 20, W - 40, H - 40); ctx.fillStyle = '#5a3f22'; ctx.font = '700 88px "Bebas Neue", sans-serif'; ctx.textAlign = 'center'; ctx.fillText('1965', W / 2, H * 0.48); ctx.font = '700 44px "Bebas Neue", sans-serif'; ctx.fillText('BRASIL · VIETNÃ', W / 2, H * 0.7); });
        lid.material.side = THREE.FrontSide; lid.rotation.x = -Math.PI / 2; lid.position.set(0.5, 0, 0); lidG.add(lid);
        const lidB = sheet(1.0, 0.75, (ctx, W, H) => { ctx.fillStyle = '#b89a6a'; ctx.fillRect(0, 0, W, H); }); lidB.material.side = THREE.FrontSide; lidB.rotation.x = Math.PI / 2; lidB.position.set(0.5, -0.002, 0); lidG.add(lidB);
        upd[0].push((t) => { lidG.rotation.z = Math.PI * 0.96 * K.seg(t, OPEN, OPEN + 1.0, K.ease.inOut); });
        // o memorando desliza para fora e sobe para a câmera
        const memo = sheet(0.62, 0.84, (ctx, W, H) => { ctx.fillStyle = '#22303c'; ctx.textAlign = 'center'; ctx.font = '700 40px serif'; ctx.fillText('MEMORANDO', W / 2, 70); ctx.font = '700 30px serif'; ctx.fillText('WASHINGTON · 31/12/1965', W / 2, 118); ctx.fillText('BUNDY → JOHNSON', W / 2, 160); lines(ctx, W, H, 210, 14, 30); }, { glow: 0.35 });
        G.add(memo);
        upd[0].push((t) => { const u = K.seg(t, MEMO, MEMO + 1.2, K.ease.out), up = K.seg(t, 8.4, 10.2, K.ease.inOut); memo.visible = t > MEMO - 0.1; memo.position.set(-0.2 + 0.9 * u, 0.88 + 0.004 + 0.25 * up, -1.0 + 0.2 * u); memo.rotation.set(-Math.PI / 2 + 0.5 * up, 0, -0.15 * u + 0.15 * up); });
        // traço vermelho que sublinha o trecho de Gordon
        const hl = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.02), new THREE.MeshBasicMaterial({ color: '#c8352f', side: THREE.DoubleSide })); memo.add(hl);
        upd[0].push((t) => { const u = K.seg(t, 12.0, 13.2); hl.visible = u > 0; hl.scale.x = Math.max(0.001, u * 0.42); hl.position.set(-0.19 + 0.21 * u, -0.06, 0.002); });
        const sDOC = flag('', 'O DOCUMENTO', { height: 1.5, side: -1, BH: 0.45 }); sDOC.group.position.set(-2.0, 0, 0.0); G.add(sDOC.group);
        const s31 = flag('31', 'DE DEZEMBRO DE 1965', { height: 1.9, side: 1, BH: 0.5 }); s31.group.position.set(1.6, 0, 0.2); G.add(s31.group);
        const sBU = flag('', 'McGEORGE BUNDY → JOHNSON', { height: 1.6, side: -1, BH: 0.45 }); sBU.group.position.set(-1.6, 0, 0.6); G.add(sBU.group);
        upd[0].push((t) => { sDOC.pop(t, 0.9, 6.2); s31.pop(t, 7.1, 13.6); sBU.pop(t, 11.1, 13.7); });
      }

      // ============================================================ 1 · A REUNIÃO: Gordon pressiona por tropas e fala do empréstimo
      {
        const G = GR[1], b = B(8101);
        room(b, '#e6dcc4', '#6b3a2c');
        b.box(5.2, 0.76, 1.8, [0, 0.38, -1.2], '#4a3426', { amt: 0.4 }); b.box(5.4, 0.06, 2.0, [0, 0.78, -1.2], '#3a281c');
        b.cyl(1.4, 1.4, 0.02, 24, [0, 0.01, 1.2], '#8a5a3a');
        G.add(b.mesh({ cast: true }));
        lamp(G, [0, 2.4, 0], 5);
        const fUS = clothFlag(drawUS50, 0.9, 0.6, 2.4, 'g8us'); fUS.group.position.set(-3.6, 0, -3.4); G.add(fUS.group); fUS.hoist(99, 0, 1);
        const fBR = clothFlag(drawBrazil, 0.9, 0.63, 2.4, 'g8br'); fBR.group.position.set(3.6, 0, -3.4); G.add(fBR.group); fBR.hoist(99, 0, 1);
        const gor = person('#4a5361', '#2f3540', 8110, 4.6), cb = person('#2f3a2e', '#262b24', 8111, 4.6); G.add(gor, cb);
        upd[1].push((t) => {
          const push = smooth(PUSH - 0.4, PUSH + 0.4, t) * (1 - smooth(21.8, 22.6, t));
          gor.position.set(-1.9, 0.0, -2.5); gor.rotation.set(0, 0, -0.18 * push + 0.03 * Math.sin(t * 3.1));
          cb.position.set(1.9, 0.0, -2.5); cb.rotation.set(0, Math.PI, 0.02 * Math.sin(t * 1.7));
        });
        // soldadinhos empurrados pela mesa, do lado de Gordon para o de Castelo Branco
        const sg = personGeo(PAL.olive, PAL.oliveDark, 8120, true);
        upd[1].push(walkers(G, sg, 12, (t, i) => { const t0 = PUSH + (i % 4) * 0.12, u = K.seg(t, t0, t0 + 1.4, K.ease.out), row = Math.floor(i / 4); if (t < 15.6 + i * 0.08) return null; const s = K.spring(t - 15.6 - i * 0.08, 3, 0.5); return [[-1.6 + 2.4 * u + row * 0.32, 0.81, -1.6 + (i % 4) * 0.26], [0, Math.PI / 2, 0], 1.3 * Math.min(1, s)]; }));
        // maço de dólares: o empréstimo
        const cash = new THREE.Group(); G.add(cash);
        { const cb2 = B(8130); for (let k = 0; k < 6; k++) cb2.box(0.42, 0.06, 0.2, [0, 0.03 + k * 0.065, 0], k % 2 ? '#6f9a5a' : '#83ac6a', { amt: 0.2 }); cb2.box(0.44, 0.38, 0.03, [0, 0.19, 0], '#e9e2c6'); cash.add(cb2.mesh({ cast: true })); }
        upd[1].push((t) => { const s = K.spring(t - LOAN, 3, 0.5), u = K.seg(t, LOAN + 0.6, LOAN + 1.6, K.ease.out); cash.visible = s > 0.01; cash.scale.setScalar(Math.max(0.001, s) * 1.4); cash.position.set(-1.6 + 1.0 * u, 0.81, -0.7); });
        const sLG = flag('', 'LINCOLN GORDON · EMBAIXADOR DOS EUA', { height: 2.2, side: -1, BH: 0.42 }); sLG.group.position.set(-3.4, 0, 1.4); G.add(sLG.group);
        const sPT = flag('', 'PRESSÃO MUITO FORTE POR TROPAS', { height: 2.0, side: 1, BH: 0.45 }); sPT.group.position.set(0.2, 0, 1.6); G.add(sPT.group);
        const sEM = flag('US$ 150', 'MILHÕES DE EMPRÉSTIMO', { height: 1.6, side: -1, BH: 0.45 }); sEM.group.position.set(-1.0, 0, 1.2); G.add(sEM.group);
        upd[1].push((t) => { sLG.pop(t, 15.2, 22.4); sPT.pop(t, PUSH, 22.4); sEM.pop(t, LOAN, 22.5); });
      }

      // ============================================================ 2 · CASTELO BRANCO: o pedido sob a lupa, "com muito cuidado"
      {
        const G = GR[2], b = B(8201);
        room(b, '#d9d2bf', '#3e4a3a');
        b.box(3.2, 0.8, 1.6, [0, 0.4, -1.8], '#5b3b28', { amt: 0.4 }); b.box(3.3, 0.06, 1.7, [0, 0.83, -1.8], '#4a3426');
        b.box(0.5, 0.28, 0.36, [-1.1, 1.0, -2.2], '#2f343b'); b.box(0.06, 0.2, 0.36, [1.1, 0.96, -2.2], '#22252b');
        G.add(b.mesh({ cast: true }));
        lamp(G, [0.6, 1.6, -1.2], 7);
        const fBR = clothFlag(drawBrazil, 1.0, 0.7, 2.6, 'cb8'); fBR.group.position.set(2.4, 0, -3.6); G.add(fBR.group); fBR.hoist(99, 0, 1);
        const cb = person('#2f3a2e', '#262b24', 8210, 4.0); G.add(cb);
        upd[2].push((t) => { cb.position.set(0, 0.05, -3.0); cb.rotation.set(0, -Math.PI / 2, 0.025 * Math.sin(t * 2.2) + 0.12 * smooth(LENS - 0.5, LENS + 0.5, t)); });
        const ped = sheet(0.6, 0.8, (ctx, W, H) => { ctx.fillStyle = '#22303c'; ctx.textAlign = 'center'; ctx.font = '700 44px serif'; ctx.fillText('PEDIDO:', W / 2, 80); ctx.fillText('TROPAS', W / 2, 132); lines(ctx, W, H, 190, 16, 30); }, { glow: 0.35 });
        G.add(ped);
        upd[2].push((t) => { const u = K.seg(t, 23.2, 24.2, K.ease.out); ped.visible = t > 23.1; ped.position.set(-1.6 + 1.6 * u, 0.87, -1.4); ped.rotation.set(-Math.PI / 2, 0, -0.3 * (1 - u)); });
        // lupa: aro + vidro + cabo, passeando sobre o pedido
        const lens = new THREE.Group(); G.add(lens);
        { const r = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.025, 6, 20), new THREE.MeshStandardMaterial({ color: '#c9a23a', roughness: 0.4, metalness: 0.6 })); r.rotation.x = Math.PI / 2; lens.add(r);
          const g = new THREE.Mesh(new THREE.CircleGeometry(0.19, 20), new THREE.MeshStandardMaterial({ color: '#cfe6f2', transparent: true, opacity: 0.35, roughness: 0.1 })); g.rotation.x = -Math.PI / 2; lens.add(g);
          const h = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.025, 0.3, 6), new THREE.MeshStandardMaterial({ color: '#3a281c' })); h.rotation.z = Math.PI / 2; h.position.set(0.34, 0, 0); lens.add(h); }
        upd[2].push((t) => { const s = smooth(LENS - 0.3, LENS + 0.3, t), a = (t - LENS) * 1.1; lens.visible = s > 0.01; lens.position.set(0.1 * Math.sin(a * 1.3), 1.1 - 0.12 * s, -1.4 + 0.18 * Math.cos(a)); lens.scale.setScalar(Math.max(0.001, s)); });
        const sCB = flag('', 'CASTELO BRANCO', { height: 1.7, side: -1, BH: 0.5 }); sCB.group.position.set(-1.8, 0, 0.2); G.add(sCB.group);
        const sCU = flag('', 'PROMETE CONSIDERAR COM MUITO CUIDADO', { height: 2.1, side: 1, BH: 0.42 }); sCU.group.position.set(1.0, 0, 0.6); G.add(sCU.group);
        upd[2].push((t) => { sCB.pop(t, 23.3, 28.2); sCU.pop(t, LENS, 28.3); });
      }

      // ============================================================ 3 · BRASÍLIA: a Constituição pede o Congresso, que só volta em março (respiro)
      {
        const G = GR[3];
        const gh = (x, z) => smooth(40, 80, Math.hypot(x, z)) * (1 + 3 * (0.5 + 0.5 * N.fbm(x * 0.04, z * 0.04, 3, 83)));
        G.add(terrain(260, 260, 100, 100, 0, 0, gh, (c, n, i) => L.tone(Math.abs(c.x) < 2.5 && c.z > 2 ? PAL.road : (K.hash(Math.floor(c.x * 0.2), Math.floor(c.z * 0.2)) > 0.5 ? '#b8b26c' : '#a9b366'), i * 1.3, 1.1), 8301));
        const b = B(8302), r = K.rng(8303);
        b.box(26, 0.6, 9, [0, 0.3, -12], '#efece4', { amt: 0.2 }); b.box(30, 0.08, 2, [0, 0.62, -7.5], '#d8d2c4');
        for (const x of [-0.9, 0.9]) b.box(1.4, 16, 3.4, [x, 8.6, -14], '#e8e4da', { amt: 0.2 }); b.box(3.2, 0.5, 3.4, [0, 12.2, -14], '#e8e4da');
        for (let k = 0; k < 27; k++) for (const x of [-0.9, 0.9]) b.box(1.42, 0.06, 3.42, [x, 1.4 + k * 0.58, -14], '#7a8a96');
        const dome = new THREE.SphereGeometry(3.2, 14, 6, 0, Math.PI * 2, 0, Math.PI / 2); dome.scale(1, 0.55, 1); b.raw(dome, [7, 0.6, -11], '#f4f1ea', { amt: 0.2 });
        const bowl = new THREE.SphereGeometry(4.2, 14, 6, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2); bowl.scale(1, 0.5, 1); b.raw(bowl, [-7, 2.7, -11], '#f4f1ea', { amt: 0.2 }); b.cyl(0.8, 1.2, 0.6, 10, [-7, 0.9, -11], '#d8d2c4');
        b.box(0.04, 0.02, 40, [0, 0.03, 20], PAL.roadLine);
        G.add(b.mesh({ cast: true }));
        const tr = []; for (let i = 0; i < 150; i++) { const a = r() * 6.28, d = 22 + r() * 60, x = Math.cos(a) * d, z = Math.sin(a) * d; if (Math.abs(x) < 16 && z < 4) continue; tr.push({ x, z, y: gh(x, z), s: 1.0 + r() * 0.8, k: r() < 0.6 ? 0 : 1, rot: r() * 6 }); }
        forest(G, tr, [treeGeo(8310, '#8aa25a'), treeGeo(8311, PAL.forest)]);
        const fBR = clothFlag(drawBrazil, 2.0, 1.4, 7.0, 'cn8'); fBR.group.position.set(-3.6, 0.6, -6.6); G.add(fBR.group); fBR.hoist(99, 0, 1);
        const cars = [0, 1, 2, 3].map(() => { const c = carGeo(); G.add(c); return c; });
        upd[3].push((t) => cars.forEach((c, i) => { const x = ((t - 28.6) * (2.2 + i * 0.4) + i * 13) % 52 - 26; c.position.set(i % 2 ? -x : x, 0, i % 2 ? 2.6 : 1.4); c.rotation.y = i % 2 ? Math.PI : 0; }));
        // a Constituição: livro grande que abre na esplanada
        const book = new THREE.Group(); book.position.set(3.2, 0.62, -6.2); G.add(book);
        { const bb = B(8320); bb.box(1.6, 0.16, 2.1, [0, 0.08, 0], '#1f4b3a', { amt: 0.2 }); bb.box(1.5, 0.12, 2.0, [0, 0.2, 0], '#f4efe2'); book.add(bb.mesh({ cast: true })); }
        const page = sheet(1.4, 1.9, (ctx, W, H) => { ctx.fillStyle = '#22303c'; ctx.textAlign = 'center'; ctx.font = '700 64px serif'; ctx.fillText('CONSTITUIÇÃO', W / 2, 100); lines(ctx, W, H, 170, 12, 40); ctx.fillStyle = '#c8352f'; ctx.fillRect(W * 0.1, 330, W * 0.8, 10); }, { glow: 0.3 });
        page.rotation.x = -Math.PI / 2; page.position.set(0, 0.27, 0); book.add(page);
        upd[3].push((t) => { const s = K.spring(t - 29.4, 3, 0.5); book.visible = s > 0.01; book.scale.setScalar(Math.max(0.001, s) * 1.3); book.rotation.y = -0.4; });
        // calendário: dezembro, janeiro, fevereiro caem e fica MARÇO
        const MON = ['DEZEMBRO', 'JANEIRO', 'FEVEREIRO', 'MARÇO'];
        const cal = new THREE.Group(); cal.position.set(-3.0, 0.6, -5.4); G.add(cal);
        { const cb = B(8330); cb.cyl(0.05, 0.06, 2.6, 5, [-0.9, 1.3, 0], PAL.iron); cb.cyl(0.05, 0.06, 2.6, 5, [0.9, 1.3, 0], PAL.iron); cb.box(2.0, 0.12, 0.12, [0, 2.6, 0], '#c8352f'); cal.add(cb.mesh({ cast: true })); }
        const pages = MON.map((m, i) => { const pg = new THREE.Group(); pg.position.set(0, 2.55, 0.02 + (3 - i) * 0.01); cal.add(pg);
          const p = paperSheet(1.7, 1.5, (ctx, W, H) => { ctx.fillStyle = '#f7f1e2'; ctx.fillRect(0, 0, W, H); ctx.fillStyle = '#c8352f'; ctx.fillRect(0, 0, W, H * 0.24); ctx.fillStyle = '#fff'; ctx.font = '700 64px "Bebas Neue", sans-serif'; ctx.textAlign = 'center'; ctx.fillText(m + (i ? ' 1966' : ' 1965'), W / 2, H * 0.17); ctx.fillStyle = '#9aa0a6'; for (let k = 0; k < 30; k++) ctx.fillRect(30 + (k % 7) * (W - 60) / 7, H * 0.32 + Math.floor(k / 7) * H * 0.13, (W - 60) / 7 - 10, H * 0.1); }, { glow: 0.3 });
          p.position.set(0, -0.75, 0); pg.add(p); return pg; });
        upd[3].push((t) => { const s = K.spring(t - 34.6, 3, 0.5); cal.visible = s > 0.01; cal.scale.setScalar(Math.max(0.001, s) * 1.2); pages.forEach((pg, i) => { if (i === 3) return; const u = K.seg(t, 35.9 + i * 0.6, 36.5 + i * 0.6, K.ease.in); pg.rotation.x = -u * 2.6; pg.visible = u < 0.98; }); });
        const sCO = flag('', 'TROPAS NO EXTERIOR: SÓ COM O CONGRESSO', { height: 2.6, side: 1, BH: 0.5 }); sCO.group.position.set(1.4, 0.6, -4.2); G.add(sCO.group);
        const sMA = flag('', 'E O CONGRESSO SÓ VOLTA EM MARÇO', { height: 2.2, side: -1, BH: 0.5 }); sMA.group.position.set(-4.4, 0.6, -5.0); G.add(sMA.group);
        upd[3].push((t) => { sCO.pop(t, 29.7, 35.4); sMA.pop(t, 36.1, 39.6); });
        const bA = birds(12, [0, 0, -12], 14, 9, 8340); G.add(bA.im); upd[3].push(bA.update);
      }

      // ============================================================ 4 · O PRECEDENTE: 1965, cerca de 1.250 militares na República Dominicana (força da OEA)
      {
        const G = GR[4];
        const gh = (x, z) => (z < 2 ? -1 : 0.15 + smooth(2, 9, z) * 0.6 + smooth(18, 40, z) * (2 + 7 * (0.5 + 0.5 * N.fbm(x * 0.04, z * 0.04, 3, 84))));
        G.add(terrain(260, 160, 120, 80, 0, 50, gh, (c, n, i) => L.tone(c.z < 10 ? PAL.sand : (gh(c.x, c.z) > 2 ? PAL.jungle : PAL.meadow), i * 1.3, 1.1), 8401));
        const r = K.rng(8402), sp = []; for (let i = 0; i < 300; i++) { const x = -110 + r() * 220, z = 12 + r() * 70; if (Math.abs(x) < 6 && z < 20) continue; sp.push({ x, z, y: gh(x, z) - 0.05, s: 1.3 + r() * 1.2, k: r() < 0.6 ? 2 : (r() < 0.5 ? 0 : 1), rot: r() * 6 }); }
        forest(G, sp, [treeGeo(8403, PAL.jungle), treeGeo(8404, PAL.forest), palmGeo(8405)], SWAY, false);
        const bb = B(8406); for (let k = 0; k < 8; k++) { const x = -14 + k * 4 + (k > 3 ? 4 : 0), z = 18 + (k % 3) * 2; house(bb, 2, 1.6, 1.2 + (k % 2) * 0.8, ['#f2d7a0', '#e9b8a0', '#cfe0d8'][k % 3], '#b0573a', [x, gh(x, z), z]); } G.add(bb.mesh());
        const lg = lstGeo(8420), LX = [-3.2, 3.2];
        upd[4].push(walkers(G, lg, 2, (t, i) => { const u = K.seg(t, LAND + i * 0.6 - 3.6, LAND + i * 0.6, K.ease.out); return [[LX[i], 0.02 * Math.sin(t * 1.4 + i), K.lerp(-24, 0.6, u)], [0, 0, 0.02 * Math.sin(t * 1.1 + i)], 1.8]; }));
        const sw = smoke(200, SMOKE_LIGHT, LX.map((x, i) => ({ p: (tb) => [x, 0.05, K.lerp(-24, 0.6, K.seg(tb, LAND + i * 0.6 - 3.6, LAND + i * 0.6, K.ease.out)) - 2.6], t0: LAND + i * 0.6 - 3.6, t1: LAND + i * 0.6 + 0.3, every: 0.05, life: 2.4, size: 0.18, grow: 2.2, rise: 0.02, drift: [0.2, 0.05], spread: 0.3, seed: 8430 + i })));
        G.add(sw.im); upd[4].push(sw.update);
        // soldados brasileiros (capacete azul-claro da força interamericana não é afirmado: verde-oliva simples)
        const mar = personGeo(PAL.olive, PAL.oliveDark, 8440, true);
        upd[4].push(walkers(G, mar, 120, (t, i) => { const l = i % 2, j = Math.floor(i / 2), t0 = LAND + l * 0.6 + 0.3 + j * 0.12; if (t < t0) return null; const d = Math.min((t - t0) * 0.8, 11 - (j % 6) * 0.9), z = 2.4 + d, x = LX[l] + ((j % 3) - 1) * 0.35; return [[x, gh(x, z) + 0.02 * Math.abs(Math.sin(t * 9 + i)), z], [0, -Math.PI / 2, 0], 1.1]; }));
        const fBR = clothFlag(drawBrazil, 1.2, 0.84, 3.6, 'dr8br'); fBR.group.position.set(-1.2, gh(-1.2, 7), 7); G.add(fBR.group);
        const fOEA = clothFlag((ctx, W, H) => { ctx.fillStyle = '#f4f1ea'; ctx.fillRect(0, 0, W, H); ctx.fillStyle = '#1f5fae'; ctx.font = `700 ${H * 0.42}px "Bebas Neue", sans-serif`; ctx.textAlign = 'center'; ctx.fillText('OEA', W / 2, H * 0.64); }, 1.2, 0.84, 3.6, 'dr8oea'); fOEA.group.position.set(1.4, gh(1.4, 7.4), 7.4); G.add(fOEA.group);
        upd[4].push((t) => { fBR.hoist(t, 44.0, 45.4); fOEA.hoist(t, 47.5, 48.9); });
        // carimbo: PASSOU PELO CONGRESSO, num papel que desce sobre a praia
        const ok = sheet(1.6, 1.0, (ctx, W, H) => { lines(ctx, W, H, 40, 8, 40); ctx.save(); ctx.translate(W / 2, H / 2); ctx.rotate(-0.15); ctx.strokeStyle = '#2f8a4a'; ctx.lineWidth = 14; ctx.strokeRect(-W * 0.4, -H * 0.24, W * 0.8, H * 0.48); ctx.fillStyle = '#2f8a4a'; ctx.font = '700 96px "Bebas Neue", sans-serif'; ctx.textAlign = 'center'; ctx.fillText('APROVADO', 0, 34); ctx.restore(); }, { glow: 0.4 });
        G.add(ok);
        upd[4].push((t) => { const u = K.seg(t, PASS - 0.5, PASS, K.ease.in); ok.visible = t > PASS - 0.5; ok.position.set(0.2, gh(0.2, 10) + 0.02 + 3 * (1 - u), 10); ok.rotation.set(-Math.PI / 2 + 0.6 * (1 - u), 0, 0.2); });
        const sDR = flag('1965', 'REPÚBLICA DOMINICANA', { height: 2.4, side: -1, BH: 0.6 }); sDR.group.position.set(-4.4, gh(-4.4, 8), 8); G.add(sDR.group);
        const s12 = flag('~1.250', 'MILITARES BRASILEIROS', { height: 2.8, side: 1, BH: 0.6 }); s12.group.position.set(4.6, gh(4.6, 9), 9); G.add(s12.group);
        const sOEA = flag('', 'FORÇA DA OEA', { height: 2.2, side: 1, BH: 0.55 }); sOEA.group.position.set(3.2, gh(3.2, 11.5), 11.5); G.add(sOEA.group);
        const sPC = flag('', 'PASSOU PELO CONGRESSO', { height: 2.0, side: -1, BH: 0.55 }); sPC.group.position.set(-2.4, gh(-2.4, 11.4), 11.4); G.add(sPC.group);
        upd[4].push((t) => { sDR.pop(t, 41.0, 54.2); s12.pop(t, 44.3, 54.2); sOEA.pop(t, 48.3, 54.3); sPC.pop(t, PASS, 54.3); });
        const bA = birds(10, [0, 0, 16], 12, 6, 8450); G.add(bA.im); upd[4].push(bA.update);
      }

      // ============================================================ 5 · OUTRO CAMINHO: café e remédios embarcam; as tropas ficam no cais (respiro: o navio parte)
      const SHIP = { x: 2.0, z: -3.4, L: 8 };
      {
        const G = GR[5];
        const gh = (x, z) => (z < -1 ? -1 : 0.35 + smooth(10, 40, z) * (1 + 6 * (0.5 + 0.5 * N.fbm(x * 0.04, z * 0.04, 3, 85))));
        G.add(terrain(260, 160, 120, 80, 0, 50, gh, (c, n, i) => L.tone(c.z < 6 ? PAL.stone : PAL.meadow, i * 1.3, 1.1), 8501));
        const b = B(8502), r = K.rng(8503);
        b.box(40, 0.7, 16, [0, 0.0, 6.9], '#a7a193', { amt: 0.3 });
        for (let k = 0; k < 4; k++) b.box(5, 2.6, 3.6, [-14 + k * 7, 1.6, 12.6], ['#b0573a', '#c9b58a', '#7a8a96', '#d9c39a'][k], { amt: 0.3 });
        for (let k = 0; k < 4; k++) b.box(5.2, 0.2, 3.8, [-14 + k * 7, 2.95, 12.6], '#6b6157');
        G.add(b.mesh({ cast: true }));
        const tr = []; for (let i = 0; i < 160; i++) { const x = -90 + r() * 180, z = 14 + r() * 60; tr.push({ x, z, y: gh(x, z), s: 1.3 + r(), k: r() < 0.5 ? 2 : 0, rot: r() * 6 }); }
        forest(G, tr, [treeGeo(8510, PAL.jungle), palmGeo(8511)], SWAY, false);
        // navio: sobe e desce nas ondas; no respiro solta as amarras e parte para o mar aberto
        const sg = new THREE.Group(), sm = new THREE.Mesh(shipGeo(8520, SHIP.L), L.MAT); sm.castShadow = true; sg.add(sm); G.add(sg);
        const fb = clothFlag(drawBrazil, 0.8, 0.56, 1.4, 'sh8'); fb.group.position.set(SHIP.L / 2 - 0.3, 0.4, 0); sg.add(fb.group); fb.hoist(99, 0, 1);
        const sail = (t) => { const u = Math.max(0, t - SAIL); return [SHIP.x - 0.4 * u * u - 0.6 * u, SHIP.z - 0.15 * u * u]; };
        upd[5].push((t) => { const [x, z] = sail(t); sg.position.set(x, L.wave(x, z, t) * 0.35, z); sg.rotation.set((L.wave(x, z + 0.5, t) - L.wave(x, z - 0.5, t)) * 0.12, 0.08 * K.seg(t, SAIL, SAIL + 4), 0); });
        const wk = smoke(200, SMOKE_LIGHT, [{ p: (tb) => { const [x, z] = sail(tb); return [x + SHIP.L / 2, 0.05, z]; }, t0: SAIL, t1: 80, every: 0.05, life: 2.6, size: 0.18, grow: 2.4, rise: 0.02, drift: [0.3, 0.02], spread: 0.3, seed: 8521 }]);
        G.add(wk.im); upd[5].push(wk.update);
        const st = smoke(160, SMOKE_MID, [{ p: (tb) => { const [x, z] = sail(tb); return [x + SHIP.L / 2 - 1.9, 1.2, z]; }, t0: 55.0, t1: 80, every: 0.12, life: 2.4, size: 0.12, grow: 2.0, rise: 0.6, drift: [0.4, 0.05], spread: 0.1, seed: 8522 }]);
        G.add(st.im); upd[5].push(st.update);
        // carga: sacas de café e caixas de remédio saltam do cais para o convés, uma a uma
        const sack = (() => { const bb = B(8530); bb.box(0.5, 0.3, 0.34, [0, 0, 0], '#8a6a44', { amt: 0.6 }); bb.box(0.52, 0.04, 0.36, [0, 0.12, 0], '#6b4f30'); return bb.geo(); })();
        const med = (() => { const bb = B(8531); bb.box(0.46, 0.34, 0.36, [0, 0, 0], '#f4f1ea', { amt: 0.3 }); bb.box(0.3, 0.08, 0.37, [0, 0, 0], '#c8352f'); bb.box(0.08, 0.26, 0.37, [0, 0, 0], '#c8352f'); return bb.geo(); })();
        const NC = 14, CARGO = (i) => ({ t0: LOAD + i * 0.32, src: [-1.2 + (i % 4) * 0.6, 0.55, 1.6 + Math.floor(i / 4) * 0.4], dst: [SHIP.x - 2.4 + (i % 7) * 0.55, 0.85 + Math.floor(i / 7) * 0.32, SHIP.z + ((i % 2) - 0.5) * 0.4] });
        [[sack, (i) => i % 3 !== 2, 8540], [med, (i) => i % 3 === 2, 8541]].forEach(([geo, pick, seed]) => upd[5].push(walkers(G, geo, NC, (t, i) => { if (!pick(i)) return null; const c = CARGO(i), u = K.seg(t, c.t0, c.t0 + 0.6, K.ease.inOut); const [sx, sz] = sail(t), dx = sx - SHIP.x, dz = sz - SHIP.z; const p = u < 1 ? [K.lerp(c.src[0], c.dst[0], u), K.lerp(c.src[1], c.dst[1], u) + 1.6 * Math.sin(Math.PI * u), K.lerp(c.src[2], c.dst[2], u)] : [c.dst[0] + dx, c.dst[1] + L.wave(sx, sz, t) * 0.35, c.dst[2] + dz]; const s = K.spring(t - 60.6 - i * 0.05, 3, 0.5); if (s <= 0.01) return null; return [p, [0, 0.3 * K.hash(i, 4), 0], Math.min(1, s) * 1.0]; })));
        // pelotão no cais: fica em forma enquanto o navio sai
        const sol = personGeo(PAL.olive, PAL.oliveDark, 8550, true);
        upd[5].push(walkers(G, sol, 18, (t, i) => { const s = K.spring(t - 65.8 - (i % 6) * 0.06, 3, 0.5); if (s <= 0.01) return null; const x = 4.0 + (i % 6) * 0.5, z = 1.6 + Math.floor(i / 6) * 0.5; return [[x, 0.35 + 0.01 * Math.sin(t * 2 + i), z], [0, Math.PI / 2 + 0.1 * K.seg(t, 67.0, 68.0), 0], 1.2 * Math.min(1, s)]; }));
        // a nota dos editores: folha que paira sobre o cais
        const nota = sheet(1.2, 0.9, (ctx, W, H) => { ctx.fillStyle = '#22303c'; ctx.textAlign = 'center'; ctx.font = '700 46px serif'; ctx.fillText('NOTA DOS EDITORES', W / 2, 70); ctx.font = '700 32px serif'; ctx.fillText('DEPARTAMENTO DE ESTADO', W / 2, 116); lines(ctx, W, H, 160, 9, 34); ctx.fillStyle = '#c8352f'; ctx.fillRect(W * 0.1, 160 + 6 * 34, W * 0.6, 8); }, { glow: 0.4 });
        G.add(nota);
        upd[5].push((t) => { const s = K.spring(t - 57.4, 3, 0.5) * (1 - smooth(62.0, 62.6, t)); nota.visible = s > 0.01; nota.scale.setScalar(Math.max(0.001, s)); nota.position.set(0.2, 1.9 + 0.05 * Math.sin(t * 2), 1.8); nota.rotation.set(-0.25, 0, 0.04 * Math.sin(t * 1.3)); });
        const sOC = flag('', 'PARA O VIETNÃ, OUTRO CAMINHO', { height: 2.0, side: -1, BH: 0.5 }); sOC.group.position.set(-2.6, 0.35, 3.4); G.add(sOC.group);
        const sCF = flag('', 'CAFÉ E SUPRIMENTOS MÉDICOS', { height: 2.4, side: -1, BH: 0.5 }); sCF.group.position.set(-2.8, 0.35, 2.8); G.add(sCF.group);
        const sNT = flag('', 'NUNCA ENVIOU TROPAS', { height: 2.6, side: 1, BH: 0.6 }); sNT.group.position.set(5.2, 0.35, 3.4); G.add(sNT.group);
        upd[5].push((t) => { sOC.pop(t, 55.3, 62.2); sCF.pop(t, 63.7, 72.6); sNT.pop(t, 66.3, 72.6); });
        const bA = birds(10, [0, 0, 0], 14, 6, 8560); G.add(bA.im); upd[5].push(bA.update);
      }

      // ============================================================ 6 · O FECHO: o embaixador sai sem soldados; a guerra segue longe; a pergunta
      {
        const G = GR[6];
        const gh = (x, z) => (z < -6 ? -1 : 0.3 + smooth(6, 40, z) * (1 + 9 * (0.5 + 0.5 * N.fbm(x * 0.035, z * 0.035, 3, 86))));
        G.add(terrain(320, 240, 120, 90, 0, 60, gh, (c, n, i) => L.tone(c.z < -3 ? PAL.sand : (gh(c.x, c.z) > 3 ? PAL.jungle : PAL.meadow), i * 1.3, 1.1), 8601));
        const b = B(8602), r = K.rng(8603);
        b.box(12, 3.4, 4, [0, 2.0, 6], '#f4f1ea', { amt: 0.2 }); b.box(12.4, 0.3, 4.4, [0, 3.8, 6], '#d8d2c4');
        for (let k = 0; k < 8; k++) { b.box(0.3, 2.8, 0.3, [-5.2 + k * 1.5, 1.7, 3.8], '#efece4'); b.box(0.8, 1.2, 0.06, [-5.2 + k * 1.5 + 0.75, 2.2, 3.97], '#3d4f60'); }
        b.box(16, 0.06, 2.2, [0, 0.32, 1.6], PAL.road);
        for (let k = 0; k < 14; k++) { const x = -40 + k * 6 + r() * 2, z = 14 + r() * 8; house(b, 2.4, 2.0, 2 + r() * 6, ['#f2d7a0', PAL.cream, '#d9c39a', '#cfe0d8'][k % 4], '#8e5a46', [x, gh(x, z), z]); }
        G.add(b.mesh({ cast: true }));
        const tr = []; for (let i = 0; i < 240; i++) { const x = -120 + r() * 240, z = 20 + r() * 90; tr.push({ x, z, y: gh(x, z), s: 1.4 + r() * 1.4, k: r() < 0.5 ? 2 : 0, rot: r() * 6 }); }
        forest(G, tr, [treeGeo(8610, PAL.jungle), palmGeo(8611)], SWAY, false);
        const fBR = clothFlag(drawBrazil, 1.2, 0.84, 4.2, 'fc8'); fBR.group.position.set(-6.8, 0.3, 3.0); G.add(fBR.group); fBR.hoist(99, 0, 1);
        const car = carGeo(); G.add(car);
        upd[6].push((t) => { const u = Math.max(0, t - CAR); car.position.set(-1.0 + 0.9 * u * u + 1.4 * u, 0.32, 1.4); car.rotation.y = 0; });
        const ex = smoke(80, SMOKE_LIGHT, [{ p: (tb) => { const u = Math.max(0, tb - CAR); return [-1.6 + 0.9 * u * u + 1.4 * u, 0.4, 1.4]; }, t0: CAR, t1: CAR + 4, every: 0.1, life: 0.9, size: 0.03, grow: 1.6, rise: 0.3, drift: [0.1, 0.1], spread: 0.05, seed: 8620 }]);
        G.add(ex.im); upd[6].push(ex.update);
        // ao longe, no horizonte do mar, a fumaça da guerra que continua
        const war = smoke(200, SMOKE_MID, [0, 1, 2].map((i) => ({ p: () => [-60 + i * 50, 0, -140 - i * 10], t0: 76.0 + i * 0.6, t1: 90, every: 0.15, life: 4, size: 2.2, grow: 2.4, rise: 3, drift: [0.6, 0], spread: 1.5, seed: 8630 + i })));
        G.add(war.im); upd[6].push(war.update);
        const sSS = flag('', 'SEM SOLDADOS', { height: 1.8, side: -1, BH: 0.5 }); sSS.group.position.set(-2.6, 0.3, -0.2); sSS.group.rotation.y = Math.PI; G.add(sSS.group);
        const sPE = flag('', 'SÓ UMA PROMESSA DE ESTUDO', { height: 2.2, side: 1, BH: 0.5 }); sPE.group.position.set(1.8, 0.3, -0.4); sPE.group.rotation.y = Math.PI; G.add(sPE.group);
        const sAT = flag('', 'A GUERRA SEGUE ATÉ 1975', { height: 7.0, side: -1, BH: 1.6 }); sAT.group.position.set(-2, gh(-2, 12), 12); G.add(sAT.group);
        const sLO = flag('', 'O BRASIL ACOMPANHA DE LONGE', { height: 9.0, side: 1, BH: 1.6 }); sLO.group.position.set(1.5, gh(1.5, 14), 14); G.add(sLO.group);
        const sQ = flag('?', 'OUTRO CAPÍTULO BRASILEIRO', { height: 12.0, side: -1, BH: 2.0, numAfter: true }); sQ.group.position.set(2.5, gh(2.5, 19), 19); G.add(sQ.group);
        const sCM = flag('', 'CONTE NOS COMENTÁRIOS', { height: 5.0, side: 1, BH: 1.8 }); sCM.group.position.set(2.0, gh(2.0, 21), 21); G.add(sCM.group);
        upd[6].push((t) => { sSS.pop(t, 73.2, 76.2); sPE.pop(t, 74.6, 76.3); sAT.pop(t, 77.5, 87.1); sLO.pop(t, 79.4, 87.1); sQ.pop(t, 81.7, 87.1); sCM.pop(t, 85.4, 87.1); });
        const bA = birds(14, [0, 0, 0], 20, 10, 8640); G.add(bA.im); upd[6].push(bA.update);
      }
    },

    keys: [
      [0.0, [-3.4, 3.4, 3.6], [-0.2, 0.9, -1.0]], [2.8, [-1.4, 2.4, 1.2], [-0.2, 0.9, -1.0]], [6.3, [0.6, 2.2, 0.6], [0.4, 0.9, -1.0]], [9.0, [0.7, 1.9, 0.4], [0.7, 1.0, -0.9]], [12.4, [0.6, 1.6, 0.1], [0.7, 1.1, -0.85]], [13.5, [0.6, 3.0, 0.6], [0.6, 2.0, -0.6]], [14.0, [0.0, 27.0, 4.0], [0.0, 24.0, -2.0]],
      [14.5, [0.0, 4.2, 7.6], [0.0, 1.2, -1.2]], [17.0, [-0.6, 3.0, 4.6], [-1.0, 1.1, -1.2]], [19.6, [1.0, 3.0, 4.6], [0.2, 1.0, -1.2]], [22.0, [0.0, 3.4, 5.0], [0.0, 1.2, -1.2]], [22.4, [0.0, 6.0, 3.0], [0.0, 4.0, -1.0]], [22.9, [0.0, 27.0, 3.0], [0.0, 24.0, -2.0]],
      [23.4, [-1.6, 2.6, 3.2], [0.0, 1.1, -1.8]], [25.6, [0.6, 2.4, 0.6], [0.0, 0.9, -1.5]], [27.4, [0.2, 2.0, 0.2], [0.0, 0.9, -1.5]], [28.1, [0.0, 3.4, 1.0], [0.0, 2.0, -1.0]], [28.6, [0.0, 27.0, 4.0], [0.0, 24.0, -2.0]],
      [29.2, [6.0, 3.0, 8.0], [2.0, 1.4, -6.0]], [32.0, [3.0, 3.6, 2.0], [1.6, 1.8, -8.0]], [34.6, [-1.0, 3.0, 1.0], [-2.6, 1.8, -6.0]], [37.4, [-2.4, 3.0, 1.2], [-3.4, 2.0, -5.4]], [39.2, [0.0, 6.0, 6.0], [0.0, 8.0, -14.0]], [39.6, [0.0, 10.0, 6.0], [0.0, 10.0, -6.0]], [40.1, [0.0, 27.0, 6.0], [0.0, 24.0, 0.0]],
      [40.6, [0.0, 8.0, 26.0], [0.0, 0.0, 0.0]], [43.6, [-4.0, 4.0, 15.0], [0.0, 0.6, 4.0]], [47.0, [5.0, 3.4, 15.0], [0.0, 1.0, 6.0]], [50.6, [0.0, 4.0, 17.0], [0.0, 0.6, 9.0]], [53.6, [0.0, 3.6, 14.0], [0.0, 0.2, 10.0]], [54.2, [0.0, 10.0, 14.0], [0.0, 8.0, 10.0]], [54.7, [0.0, 27.0, 12.0], [0.0, 24.0, 6.0]],
      [55.2, [-6.0, 3.6, 9.0], [0.0, 1.4, 0.0]], [57.6, [-1.0, 2.8, 6.0], [0.2, 1.8, 1.8]], [61.0, [-3.0, 3.0, 6.0], [0.0, 1.2, 0.0]], [64.0, [1.0, 4.0, 7.5], [1.0, 1.0, -2.0]], [66.6, [6.0, 3.0, 7.0], [4.0, 0.8, 0.0]], [70.0, [8.0, 3.6, 6.0], [0.0, 0.8, -6.0]], [71.4, [8.0, 8.0, 6.0], [0.0, 6.0, -6.0]], [71.9, [4.0, 27.0, 6.0], [0.0, 24.0, -2.0]],
      [72.4, [-4.0, 2.2, -3.0], [0.0, 1.2, 2.0]], [74.6, [3.0, 2.0, -3.0], [3.0, 0.8, 1.4]], [76.2, [4.0, 4.0, -6.0], [2.0, 2.0, 4.0]], [77.6, [3.0, 9.0, 4.0], [0.0, 2.0, -8.0]], [79.4, [0.0, 12.0, 26.0], [0.0, 2.0, -6.0]], [83.0, [3.0, 15.0, 36.0], [0.0, 3.0, -14.0]], [87.1, [5.0, 17.0, 44.0], [0.0, 4.0, -24.0]],
    ],
    fov: [[0, 40], [14.0, 40], [22.9, 40], [28.6, 40], [29.2, 42], [40.1, 40], [40.6, 40], [54.7, 40], [71.9, 40], [72.4, 40], [87.1, 44]],
    ap: [[0, 0.03], [14.0, 0.0], [14.5, 0.03], [28.6, 0.0], [29.2, 0.01], [71.9, 0.0], [72.4, 0.02], [76.2, 0.0], [87.1, 0.0]],

    sound({ P, PR, N, T, ev, sign, whoosh, boom, W, K }) {
      // 0 · o documento
      N(0.0, { dur: 13.8, color: 'pink', filter: 'lowpass', f: 400, a: 0.4, hold: 12, gain: 0.03 }); P('tick', 0.4, { gain: 0.3, f: 900 }); ev(0.4, 'ambient', 'sala do arquivo');
      sign(0.9, 'C6', -0.3, 'placa O DOCUMENTO', 'word:documento');
      P('paper', OPEN, { gain: 0.8 }); P('thud', OPEN + 0.95, { gain: 0.5, f: 160 }); ev(OPEN, 'paper', 'a pasta de 1965 abre', 'word:Voltemos');
      P('slap', MEMO, { gain: 0.5 }); P('paper', MEMO + 0.1, { gain: 0.7 }); ev(MEMO, 'paper', 'o memorando desliza para fora', 'word:memorando');
      sign(7.1, 'E6', 0.3, 'placa 31 DE DEZEMBRO DE 1965', 'word:31');
      P('typewriter', 8.6, { dur: 2.2, gain: 0.35 }); ev(8.6, 'typewriter', 'o memorando sobe à câmera', 'word:escrito');
      sign(11.1, 'G6', -0.3, 'placa BUNDY PARA JOHNSON', 'word:McGeorge');
      P('stroke', 12.0, { dur: 1.2, gain: 0.8 }); ev(12.0, 'stroke', 'traço vermelho sublinha o trecho', 'word:Bundy,');
      whoosh(13.5);
      // 1 · reunião
      N(14.0, { dur: 8.9, color: 'pink', filter: 'lowpass', f: 500, a: 0.3, hold: 8, gain: 0.03 }); P('door', 14.4, { gain: 0.5 }); ev(14.4, 'door', 'a porta da sala de reunião');
      sign(15.2, 'D6', -0.3, 'placa LINCOLN GORDON', 'word:embaixador');
      for (let i = 0; i < 12; i++) P('pop', 15.6 + i * 0.08, { gain: 0.8, f: 500 + i * 30 }); ev(15.6, 'pop', 'soldadinhos aparecem na mesa');
      P('slap', PUSH, { gain: 0.9 }); P('swish', PUSH + 0.1, { gain: 0.7, dur: 1.2 }); for (let i = 0; i < 4; i++) P('tock', PUSH + 1.2 + i * 0.1, { gain: 0.4 }); ev(PUSH, 'slap', 'Gordon empurra as tropas pela mesa', 'word:pressão');
      sign(PUSH, 'F6', 0.3, 'placa PRESSÃO POR TROPAS', 'word:pressão');
      P('cash', LOAN, { gain: 0.8 }); P('swish', LOAN + 0.6, { gain: 0.5 }); ev(LOAN, 'cash', 'o maço de dólares do empréstimo', 'word:empréstimo');
      sign(LOAN, 'A5', -0.3, 'placa US$ 150 MILHÕES', 'word:empréstimo');
      whoosh(22.4);
      // 2 · Castelo Branco
      N(22.9, { dur: 5.7, color: 'pink', filter: 'lowpass', f: 450, a: 0.3, hold: 5, gain: 0.03 }); P('paper', 23.2, { gain: 0.8 }); P('slap', 24.1, { gain: 0.5 }); ev(23.2, 'paper', 'o pedido chega à mesa de Castelo Branco', 'word:Castelo');
      sign(23.3, 'C6', -0.3, 'placa CASTELO BRANCO', 'word:Castelo');
      P('shimmer', LENS, { gain: 1.8 }); P('swish', LENS + 0.1, { gain: 0.8 }); P('tock', LENS + 0.8, { gain: 0.3 }); P('tock', LENS + 1.6, { gain: 0.3 }); ev(LENS, 'shimmer', 'a lupa passa sobre o pedido', 'word:prometeu');
      sign(LENS, 'E6', 0.3, 'placa COM MUITO CUIDADO', 'word:considerar');
      whoosh(28.1);
      // 3 · Brasília
      P('wind', 28.6, { dur: 11.4, gain: 0.35 }); P('car', 29.0, { dur: 8, gain: 0.9 }); ev(29.0, 'car', 'carros no Eixo diante do Congresso');
      P('pop', 29.4, { gain: 1.5, f: 300 }); P('paper', 29.6, { gain: 1.2 }); ev(29.4, 'pop', 'a Constituição abre na esplanada', 'word:Constituição,');
      sign(29.7, 'D6', 0.3, 'placa SÓ COM O CONGRESSO', 'word:Constituição,');
      P('pop', 34.6, { gain: 1.3, f: 360 }); ev(34.6, 'pop', 'o calendário surge');
      for (let i = 0; i < 3; i++) P('paper', 35.9 + i * 0.6, { gain: 0.8, pan: -0.3 }); ev(35.9, 'paper', 'dezembro, janeiro e fevereiro caem', 'word:voltaria');
      sign(36.1, 'G5', -0.3, 'placa SÓ EM MARÇO', 'word:março.'); P('bell', 37.6, { gain: 0.9, f: 520 }); P('wind', 37.4, { dur: 3.6, gain: 1.0 }); P('paper', 38.6, { gain: 0.6 }); P('paper', 39.4, { gain: 0.5 }); ev(37.6, 'bell', 'fica março; respiro com vento e pássaros');
      P('birds', 37.8, { dur: 2.6, n: 6, gain: 1.0 });
      whoosh(39.6);
      // 4 · República Dominicana
      P('waves', 40.1, { dur: 14.6, gain: 0.5 }); P('wind', 40.1, { dur: 14.6, gain: 0.3 }); P('engine', 40.6, { dur: 4, f: 50, gain: 0.6 }); ev(40.6, 'engine', 'barcaças chegam à praia');
      sign(41.0, 'C6', -0.3, 'placa 1965 REPÚBLICA DOMINICANA', 'word:Sete');
      P('splash', LAND, { gain: 1.6 }); P('hull', LAND + 0.1, { gain: 1.2 }); P('splash', LAND + 0.6, { gain: 1.3 }); ev(LAND, 'splash', 'as rampas descem na areia');
      P('march', LAND + 0.4, { dur: 12, every: 0.14, n: 80, gain: 0.35 }); ev(LAND + 0.4, 'march', 'os soldados desembarcam');
      P('flagRaise', 44.0, { dur: 1.4, gain: 1.8 }); ev(44.0, 'flag', 'bandeira do Brasil sobe na praia', 'word:1.250');
      sign(44.3, 'E6', 0.3, 'placa 1.250 MILITARES', 'word:1.250');
      P('flagRaise', 47.5, { dur: 1.4, gain: 2.0, pan: 0.3 }); P('flap', 47.5, { gain: 2.4 }); P('swish', 47.55, { gain: 1.2, pan: 0.3 }); ev(47.5, 'flag', 'bandeira da OEA sobe', 'word:força');
      sign(48.3, 'G6', 0.3, 'placa FORÇA DA OEA', 'word:força');
      P('whoosh', PASS - 0.5, { gain: 0.5 }); P('stamp', PASS, { gain: 2.2 }); P('impact', PASS + 0.02, { gain: 0.8 }); ev(PASS, 'stamp', 'carimbo APROVADO cai na areia', 'word:passou');
      sign(PASS, 'A5', -0.3, 'placa PASSOU PELO CONGRESSO', 'word:passou');
      whoosh(54.2);
      // 5 · o porto
      P('waves', 54.7, { dur: 17.2, gain: 0.45 }); P('horn', 55.2, { gain: 0.5, dur: 1.4 }); ev(55.2, 'horn', 'apito do navio no porto');
      sign(55.3, 'D6', -0.3, 'placa OUTRO CAMINHO', 'word:caminho');
      P('pop', 57.4, { gain: 0.6, f: 420 }); P('paper', 57.5, { gain: 0.7 }); ev(57.4, 'paper', 'a nota dos editores paira sobre o cais', 'word:nota');
      for (let i = 0; i < 14; i++) { P('swish', LOAD + i * 0.32, { gain: 0.3, pan: -0.2 + (i % 5) * 0.1 }); P('thud', LOAD + i * 0.32 + 0.6, { gain: 0.45, f: 140 + (i % 3) * 30 }); } ev(LOAD, 'thud', 'sacas de café e caixas de remédio embarcam', 'word:café');
      sign(63.7, 'F6', -0.3, 'placa CAFÉ E SUPRIMENTOS MÉDICOS', 'word:café');
      P('march', 65.8, { dur: 1.2, every: 0.1, n: 12, gain: 0.4 }); P('stamp', 66.3, { gain: 0.6 }); ev(65.8, 'march', 'o pelotão entra em forma no cais e fica', 'word:nunca');
      sign(66.3, 'C5', 0.3, 'placa NUNCA ENVIOU TROPAS', 'word:nunca');
      P('horn', SAIL, { gain: 0.9, dur: 2.2 }); P('engine', SAIL + 0.3, { dur: 5, f: 45, gain: 0.5 }); P('splash', SAIL + 0.6, { gain: 0.4 }); ev(SAIL, 'horn', 'respiro: o navio de café parte');
      whoosh(71.4);
      // 6 · fecho
      P('wind', 71.9, { dur: 15.2, gain: 0.3 }); P('door', 72.2, { gain: 0.6 }); P('car', CAR, { dur: 3.6, gain: 2.4 }); P('engine', CAR, { dur: 2, f: 70, gain: 0.8 }); P('door', CAR - 0.05, { gain: 1.8 }); P('thud', CAR, { gain: 1.0, f: 110 }); ev(CAR, 'car', 'o carro do embaixador vai embora', 'word:saiu');
      sign(73.2, 'D6', -0.3, 'placa SEM SOLDADOS', 'word:soldados');
      sign(74.6, 'F6', 0.3, 'placa PROMESSA DE ESTUDO', 'word:promessa');
      P('riser', 76.0, { dur: 3.0, gain: 0.35 }); P('bomb', 77.0, { dist: 1, gain: 0.35 }); P('bomb', 78.2, { dist: 1, gain: 0.3 }); ev(77.0, 'bomb', 'a guerra ressoa longe no horizonte', 'word:guerra');
      sign(77.5, 'C6', -0.3, 'placa ATÉ 1975', 'word:dez');
      sign(79.4, 'E6', 0.3, 'placa DE LONGE', 'word:acompanhou');
      sign(81.7, 'G6', -0.3, 'placa OUTRO CAPÍTULO', 'word:capítulo');
      P('ding', 85.4, { gain: 0.6 }); sign(85.4, 'C6', 0.3, 'placa CONTE NOS COMENTÁRIOS', 'word:diga');
      T(85.8, { f: 110, type: 'sine', dur: 1.3, a: 1, hold: 0.6, gain: 0.05 });
    },
  });
})());
