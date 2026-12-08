// B09 — cenas 48–51 do mapa (41,4 s; o cartão 47 é o CP6). A cerimônia e a chuva. Início do bloco = 497,8 s.
// C (0–14,0): manhã, círculo de 12 pessoas de roupas diversas no meio do estacionamento, plano aberto em órbita lenta; tambor suave (3,2–12,4) que PARA em "fuzilados" (12,70);
//   flores no asfalto, a câmera desce até elas por uma abertura entre duas pessoas (10,6–13,8).
// R (14,0–25,5): noite de chuva, mesmo caminho do bloco 1 (rente ao asfalto → lona azul em 4 postes curtos, sem cordas); contorna a lona; batida abafada em Primeiro/Segundo/Terceiro/Quarto
//   (18,30 / 19,57 / 20,52 / 21,15); respiro 21,71–25,71 segue contornando devagar.
// P (25,5–fim): corte lateral do buraco com a lanterna DENTRO do quadro; camadas com cor própria; a régua amarela numerada desce (1,5 m em 28,6; quase 3 m em 34,0); grave em "três metros" (33,32);
//   em "chão original" (37,94) a lanterna chega mais perto e a terra do fundo muda de textura.
// Gatilhos de words.json. Sem Math.random/Date.
window.PRELOAD = [
  new Promise((res) => { const s = document.createElement('script'); s.src = './qkit.js'; s.onload = res; s.onerror = res; document.head.appendChild(s); }),
];

window.STYLE = window.registerStyle((() => {
  const DUR = 41.4;
  const J = [14.0, 25.5];
  const RX = 300, PX = 600;
  const zoneOf = (t) => (t < J[0] ? 'C' : t < J[1] ? 'R' : 'P');
  const BEATS = []; for (let t = 3.2; t < 12.5; t += 0.8) BEATS.push(+t.toFixed(2));
  const DAYS = [18.3, 19.57, 20.52, 21.15];
  // profundidade escavada (m): 0 em 25,7 → 1,5 em 28,6 → pausa → quase 3 m em 34,0
  const depth = K.track([[25.7, 0], [28.6, 1.5, 'inOut'], [29.9, 1.52, 'linear'], [34.0, 2.95, 'inOut']]);
  const LAY = [{ n: 'asfalto', y0: 0, y1: -0.4, col: ['#3d4048', '#454a53'] }, { n: 'entulho', y0: -0.4, y1: -1.5, col: ['#c98d3a', '#c4853a', '#cf9444'] }, { n: 'areia', y0: -1.5, y1: -2.85, col: ['#f0dca6', '#ead49a', '#f4e2b0'] }, { n: 'terra', y0: -2.85, y1: -7, col: ['#4a2e20', '#563624', '#3f281c'] }];
  const HOLE = { x: 1.8, z0: -3.5 };

  const LT = {
    C: { top: '#7fb0dc', mid: '#cfe0ec', low: '#f6e4cc', fog: '#f2e2cc', sun: '#ffe6c0', pow: 3.3, dir: [0.7, 0.42, 0.45], env: 0.75, sky: 0.85, glow: 0.3 },
    R: { top: '#0f1530', mid: '#263259', low: '#3e4672', fog: '#232b4c', sun: '#9fb6ff', pow: 0.9, dir: [0.4, 0.9, -0.9], env: 0.55, sky: 0.5, glow: 0 },
    P: { top: '#0b0f20', mid: '#10162a', low: '#161d36', fog: '#10162a', sun: '#000000', pow: 0, dir: [0.2, 0.9, 0.4], env: 0.3, sky: 0, glow: 0 },
  };
  const FOGR = { C: [70, 320], R: [60, 330], P: [18, 70] };
  const FOV = { C: 36, R: 44, P: 38 }, DIPC = '#27304e';
  const BEG = { C: { a0: 100, a1: 195 } };
  const orb = (c, r, a, h) => [c[0] + r * Math.sin(a), h, c[2] + r * Math.cos(a)];
  const TX0 = -5.2, TX1 = -1.4, TZ0 = -2.9, TZ1 = 0.9, HF = 2.35, HB = 2.0;
  // câmera da noite: começa como no bloco 1 (rente ao asfalto) e contorna a lona
  const TC = [-3.3, 1.2, -1.0];
  const CAMR = [[J[0], [RX + 0.8, 0.35, 16]], [15.0, [RX - 0.6, 0.6, 12.0]], [16.4, [RX - 3.2, 1.3, 6.2]], [18.0, orb([RX + TC[0], 0, TC[2]], 6.6, 0.3, 1.5)], [20.0, orb([RX + TC[0], 0, TC[2]], 6.8, 1.0, 1.8)], [22.5, orb([RX + TC[0], 0, TC[2]], 7.0, 1.9, 2.1)], [J[1], orb([RX + TC[0], 0, TC[2]], 7.2, 2.5, 2.3)]];
  const AIMR = [[J[0], [RX - 3.0, 1.0, -1.0]], [16.4, [RX - 2.6, 0.9, -1.0]], [18.0, [RX + TC[0], 1.0, TC[2]]], [J[1], [RX + TC[0], 1.0, TC[2]]]];
  const CAMP = [[J[0], [PX + 0.8, 0.5, 9.5]], [28.6, [PX, -1.0, 8.2]], [30, [PX, -1.4, 7.9]], [33.7, [PX, -2.2, 7.0]], [36.5, [PX + 0.3, -2.7, 5.6]], [37.94, [PX + 0.5, -2.95, 3.9]], [DUR, [PX + 0.9, -3.05, 2.7]]];
  const AIMP = [[J[0], [PX, -0.4, 0]], [28.6, [PX, -1.3, 0]], [30, [PX, -1.5, 0]], [33.7, [PX, -2.4, 0]], [36.5, [PX, -2.8, 0]], [37.94, [PX - 0.2, -3.0, -0.8]], [DUR, [PX - 0.3, -3.05, -1.0]]];
  // órbita da manhã: ângulo, raio, altura (termina num vão entre duas pessoas, olhando as flores)
  const camC = (t) => { const u = K.seg(t, 0, 10.4), e = 0.75 * u + 0.25 * K.smooth(0, 1, u), a = (BEG.C.a0 + (BEG.C.a1 - BEG.C.a0) * e) * Math.PI / 180;
    const d = K.ease.inOut(K.seg(t, 10.4, 13.6)), r = K.lerp(K.lerp(10.5, 8.6, K.seg(t, 0, 10.4)), 7.2, d), h = K.lerp(K.lerp(3.6, 2.8, K.seg(t, 0, 10.4)), 1.25, d);
    return { p: [r * Math.sin(a), h, r * Math.cos(a)], a: [0, K.lerp(0.95, 0.12, d), 0] }; };

  return {
    id: 'cemiterio-B09', name: 'B09 a cerimônia e a chuva', duration: DUR, fonts: ['400 150px "Anton"'],
    render: { samples: 40, shutter: 0.3, tone: 'neutral', exposure: 1.1, bloom: 0.4, bloomThreshold: 1.1, vignette: 0.13, grain: 0.012, fov: 36, near: 0.05, far: 900, background: '#cfe2f2', shadows: true },

    build(S) {
      const { THREE, scene, camera } = S;
      const LP = window.QK, { PAL, B, MAT } = LP;
      S.renderer.localClippingEnabled = true;
      const C = (h) => new THREE.Color(h);
      const castAll = (o) => o.traverse((m) => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });
      const M4 = new THREE.Matrix4(), _fog = new THREE.Color(), _c = new THREE.Vector3();
      const inst = (par, geo, n, mat) => { const m = new THREE.InstancedMesh(geo, mat || MAT, n); m.castShadow = true; m.receiveShadow = true; m.frustumCulled = false; par.add(m); return m; };

      K.env(S, { top: '#8cb6e0', horizon: '#e6eef4', bottom: '#8c8070', intensity: 0.7, panels: [{ pos: [0, 6, 30], size: [30, 10], color: '#ffffff', power: 1.6 }] });
      const sun = K.sun(S, { pos: [30, 50, 30], target: [0, 0, 0], color: '#ffe6c0', power: 3.3, size: 60, soft: 1.2, mapSize: 4096, far: 260, normalBias: 0.03 });
      const skyL = K.skyLight(S, { color: '#b8d0ee', power: 0.85, size: 60, center: [0, 0, 0], mapSize: 2048, spread: 0.9 });
      scene.fog = new THREE.Fog('#f2e2cc', 70, 320);
      const sky = LP.sky(S, { top: '#7fb0dc', mid: '#cfe0ec', low: '#f6e4cc', glowDir: [0.7, 0.42, 0.45], glowC: '#ffe6c0', glow: 0.3 });
      const LTc = {}; for (const z in LT) { const o = LT[z]; LTc[z] = Object.assign({}, o, { top: C(o.top), mid: C(o.mid), low: C(o.low), fog: C(o.fog), sun: C(o.sun), d: new THREE.Vector3(...o.dir).normalize() }); }
      const dipAt = (t) => { let d = 0; for (const j of J) d = Math.max(d, 1 - K.smooth(0, 0.55, Math.abs(t - j))); return d; };
      const carGeo = (c, seed) => { const cb = B(seed); cb.box(1.8, 0.7, 4.1, [0, 0.55, 0], c, { amt: 0.4 }); cb.box(1.6, 0.6, 2.2, [0, 1.15, -0.2], c, { amt: 0.4 }); cb.box(1.62, 0.45, 2.0, [0, 1.17, -0.2], '#2a3446', { amt: 0.2 });
        for (const [wx, wz] of [[-0.9, 1.3], [0.9, 1.3], [-0.9, -1.3], [0.9, -1.3]]) cb.cyl(0.34, 0.34, 0.25, 7, [wx, 0.34, wz], '#1a1a1e', { rot: [0, 0, Math.PI / 2], amt: 0.2 }); return cb.geo(); };

      // ================================================= C: manhã no estacionamento
      const gC = new THREE.Group(); scene.add(gC);
      { gC.add(LP.ground({ x0: -90, x1: 90, z0: -70, z1: 70, n: 70, m: 50, h: () => -0.02, col: (x, z) => (Math.abs(x) < 20 && Math.abs(z) < 12.5 ? '#4b505b' : '#a9a79c'), seed: 5 }));
        const b = B(10); b.box(35, 0.1, 21, [0, 0.03, 0], '#cfcac0', { amt: 0.2, shade: 0.05 }); b.box(34, 0.14, 20, [0, 0.07, 0], '#4b505b', { amt: 0.25, shade: 0.05 });
        for (const rz of [-8.4, 8.4]) for (let i = 0; i <= 12; i++) b.box(0.16, 0.02, 4.9, [-15.6 + i * 2.6, 0.15, rz], PAL.stripe, { amt: 0.05, shade: 0 });
        const m = b.mesh(); m.receiveShadow = true; gC.add(m); }
      { const cols = ['#b83a3a', '#d8dce4', '#3a5ab8', '#cfcfd6', '#4a4f5c', '#e0b040', '#2f8a5a'], r = K.rng(9);
        [[-14.3, -8.4], [-11.7, -8.4], [-6.5, -8.4], [3.9, -8.4], [11.7, -8.4], [14.3, -8.4], [-14.3, 8.4], [-9.1, 8.4], [1.3, 8.4], [6.5, 8.4], [14.3, 8.4]].forEach(([x, z], i) => { const m = new THREE.Mesh(carGeo(cols[Math.floor(r() * cols.length)], 20 + i), MAT); m.position.set(x, 0.1, z); m.rotation.y = z < 0 ? 0 : Math.PI; m.scale.setScalar(1.12); castAll(m); gC.add(m); }); }
      // casario em volta e árvores
      { const hv = [PAL.facadeA, PAL.facadeB, PAL.facadeC, PAL.facadeD, '#e6b9b0', PAL.whitewash].map((c, i) => { const b = B(60 + i); b.box(1, 1, 1, [0, 0.5, 0], c, { amt: 0.5 });
          for (let fy = 0.28; fy < 0.9; fy += 0.3) for (const fx of [-0.25, 0.25]) b.box(0.14, 0.14, 0.02, [fx, fy, 0.51], '#4a3a30', { amt: 0.2 }); b.cone(0.78, 0.35, 4, [0, 1.17, 0], PAL.roof, { rot: [0, Math.PI / 4, 0], scale: [1, 1, 0.9] }); return b.geo(); });
        const r = K.rng(31), list = [];
        for (let i = 0; i < 80; i++) { const ang = i / 80 * 6.283 + r() * 0.05, rad = 30 + r() * 38, x = Math.sin(ang) * rad * 1.35, z = Math.cos(ang) * rad * 0.95; if (Math.abs(x) < 21 && Math.abs(z) < 13.5) continue; list.push({ x, z, w: 6 + r() * 3, h: 5 + r() * 6, d: 6 + r() * 3, v: i % 6, ry: ang }); }
        const cnt = new Array(6).fill(0); list.forEach((h) => cnt[h.v]++); const mI = hv.map((g, v) => inst(gC, g, Math.max(1, cnt[v]))), c2 = new Array(6).fill(0);
        for (const h of list) K.place(mI[h.v], c2[h.v]++, [h.x, 0, h.z], [0, h.ry, 0], [h.w, h.h, h.d]); mI.forEach((m) => { m.instanceMatrix.needsUpdate = true; });
        const tg = (() => { const b = B(41); b.cyl(0.14, 0.2, 1.8, 5, [0, 0.9, 0], PAL.trunk); b.ico(1.5, 1, [0, 2.9, 0], ['#5d9160', '#74a857', '#86ad5c'], { amt: 0.6, jit: 0.16 }); return b.geo(); })(), tl = [];
        for (const [x, z] of [[-19.5, -11], [19.5, -11], [-19.5, 11], [19.5, 11], [-19.5, 0], [19.5, 0]]) tl.push([x, z]); const tm = inst(gC, tg, tl.length); tl.forEach(([x, z], i) => K.place(tm, i, [x, 0, z], null, 1.2 + 0.2 * (i % 3))); tm.instanceMatrix.needsUpdate = true; }
      // 12 pessoas em círculo (roupas diversas: branco, cores, saia, lenço, chapéu), viradas para o centro
      const RING = 3.7, SKIN = [PAL.skinA, PAL.skinB, PAL.skinC];
      const DRESS = [{ shirt: '#f3ecdc', pants: '#4a5a86' }, { shirt: '#f3ecdc', pants: '#f3ecdc', skirt: '#f3ecdc', hat: 'wrap', hatC: '#f3ecdc' }, { shirt: '#b8493a', pants: '#7a5a40' }, { shirt: '#e8892a', pants: '#3a3a46' }, { shirt: '#f3ecdc', pants: '#efe6d2', hat: 'brim', hatC: '#d6c9ae' }, { shirt: '#2f8a5a', pants: '#7a5a40' },
        { shirt: '#e0b040', pants: '#e0b040', skirt: '#e0b040', hat: 'wrap', hatC: '#b8493a' }, { shirt: '#4a5a86', pants: '#2f3a4a' }, { shirt: '#f3ecdc', pants: '#f3ecdc' }, { shirt: '#7a4a86', pants: '#3a3a46' }, { shirt: '#e9684a', pants: '#f3ecdc', hat: 'wrap', hatC: '#efe6d2' }, { shirt: '#2e8f9c', pants: '#7a5a40', hat: 'brim', hatC: '#e8dcc0' }];
      const people = DRESS.map((d, i) => { const f = LP.figure({ shirt: d.shirt, pants: d.pants, skirt: d.skirt, hat: d.hat, hatC: d.hatC, skin: SKIN[i % 3], seed: 200 + i });
        const phi = i * Math.PI / 6; f.g.position.set(RING * Math.sin(phi), 0, RING * Math.cos(phi)); f.g.rotation.y = phi + Math.PI; f.g.scale.setScalar(0.94 + 0.12 * K.hash(i, 4)); castAll(f.g); gC.add(f.g); return { f, phi, i }; });
      { const b = B(250); b.cyl(0.26, 0.24, 0.42, 9, [0, 0.95, 0.5], '#8a5a34', { amt: 0.4 }); b.cyl(0.265, 0.265, 0.03, 9, [0, 1.16, 0.5], '#efe6d2', { amt: 0.3 }); const m = b.mesh(); castAll(m); people[0].f.g.add(m); }
      // flores e velas no asfalto (entram em levas)
      const flowers = [0, 1, 2, 3].map((leva) => { const b = B(300 + leva), r = K.rng(300 + leva), cols = ['#f6f0e0', '#f0c030', '#d9423a', '#f08aa0', '#ffffff', '#ff8a30'];
        for (let i = 0; i < 12; i++) { const a = r() * 6.283, rr = Math.sqrt(r()) * 0.62, x = Math.cos(a) * rr, z = Math.sin(a) * rr, ry = r() * 6.283;
          b.box(0.5, 0.02, 0.02, [x, 0.12, z], '#4a8a3a', { rot: [0, ry, 0.15], amt: 0.3 }); b.ico(0.08 + r() * 0.04, 0, [x + Math.cos(ry) * 0.25, 0.17, z - Math.sin(ry) * 0.25], cols[Math.floor(r() * cols.length)], { amt: 0.6, scale: [1, 0.55, 1] }); }
        const m = b.mesh(); castAll(m); gC.add(m); return m; });
      { const b = B(310), fl = B(311); for (const [x, z] of [[0.75, 0.2], [-0.7, 0.4], [0.2, -0.78], [-0.3, 0.8]]) { b.cyl(0.05, 0.05, 0.22, 7, [x, 0.11, z], '#f3ecdc', { amt: 0.2 }); } const cm = b.mesh(); castAll(cm); gC.add(cm); }
      const flameMat = new THREE.MeshStandardMaterial({ color: '#000', emissive: '#ffb050', emissiveIntensity: 4, flatShading: true });
      const flames = [[0.75, 0.2], [-0.7, 0.4], [0.2, -0.78], [-0.3, 0.8]].map(([x, z]) => { const m = new THREE.Mesh(new THREE.IcosahedronGeometry(0.035, 0), flameMat); m.position.set(x, 0.26, z); m.scale.set(1, 1.6, 1); gC.add(m); return m; });

      // ================================================= R: noite de chuva (o mesmo lugar do bloco 1)
      const gR = new THREE.Group(); gR.position.x = RX; scene.add(gR);
      { gR.add(LP.pitBlock({ box: [-16, 16, -20, 14], hole: [-3.75, 3.75, -2.5, 2.5], floor: 3.0 }));
        gR.add(LP.ground({ x0: -60, x1: 60, z0: 14, z1: 40, n: 30, m: 8, h: () => -0.02, col: () => '#3d4048', seed: 3 })); gR.add(LP.ground({ x0: -60, x1: -16, z0: -40, z1: 14, n: 20, m: 20, h: () => -0.02, col: () => '#3d4048', seed: 4 })); gR.add(LP.ground({ x0: 16, x1: 60, z0: -40, z1: 14, n: 20, m: 20, h: () => -0.02, col: () => '#3d4048', seed: 6 })); gR.add(LP.ground({ x0: -16, x1: 16, z0: -50, z1: -20, n: 20, m: 10, h: () => -0.02, col: () => '#3d4048', seed: 7 }));
        const deco = B(11); for (let i = -6; i <= 6; i++) { if (Math.abs(i * 2.5) < 5.5) continue; deco.box(0.12, 0.02, 4.6, [i * 2.5, 0.012, -6.5], PAL.stripe, { amt: 0.2 }); deco.box(0.12, 0.02, 4.6, [i * 2.5, 0.012, 7.5], PAL.stripe, { amt: 0.2 }); } deco.box(30, 0.02, 0.12, [0, 0.012, -9], PAL.stripe, { amt: 0.2 }); gR.add(deco.mesh());
        const pud = B(12); [[-7, 3, 2.2, 1.2], [6.5, -3.5, 1.6, 1.0], [9, 4, 2.4, 0.9], [-10, -2, 1.8, 1.1], [-1.5, 10.5, 2.6, 1.3], [1.8, 13.2, 1.8, 0.9]].forEach(([x, z, w, d]) => pud.box(w, 0.01, d, [x, 0.006, z], '#20283a', { amt: 0.3, jit: 0 }));
        gR.add(pud.mesh({ mat: new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 0.05, metalness: 0.2 }) }));
        [[-12.5, -6.6, '#b83a3a'], [-7.5, -6.6, '#d8dce4'], [7.5, -6.6, '#3a5ab8'], [12.5, -6.6, '#cfcfd6'], [-12.5, 7.6, '#4a4f5c'], [12.5, 7.6, '#b8b8c0']].forEach(([x, z, c], i) => { const m = new THREE.Mesh(carGeo(c, 30 + i), MAT); m.position.set(x, 0, z); castAll(m); gR.add(m); }); }
      // prédios em volta com janelas acesas
      { const glowMat = new THREE.MeshStandardMaterial({ vertexColors: true, color: '#000', emissive: '#ffffff', emissiveIntensity: 0, flatShading: true });
        glowMat.onBeforeCompile = (sh) => { sh.fragmentShader = sh.fragmentShader.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n totalEmissiveRadiance = vColor.rgb * 2.2;'); };
        const bld = B(70), glow = B(71);
        const building = (x, z, w, d, h, face, seed) => { const cols = [PAL.facadeA, PAL.facadeB, PAL.facadeC, PAL.facadeD, '#e6b9b0', '#d8cf9a']; bld.box(w, h, d, [x, h / 2, z], cols[Math.floor(K.hash(seed, 3) * cols.length)], { amt: 0.5 }); bld.box(w + 0.3, 0.25, d + 0.3, [x, h + 0.1, z], PAL.whitewash, { amt: 0.3 });
          bld.cone(Math.max(w, d) * 0.72, 1.6, 4, [x, h + 0.95, z], [PAL.roof, PAL.roofDark], { amt: 0.7, rot: [0, Math.PI / 4, 0], scale: [w / Math.max(w, d), 1, d / Math.max(w, d)] });
          const floors = Math.max(1, Math.floor((h - 1) / 3)), per = Math.max(2, Math.floor((face === 'z' ? w : d) / 1.7));
          for (let f = 0; f < floors; f++) for (let i = 0; i < per; i++) { const u = (i + 0.5) / per - 0.5, y = 1.9 + f * 3, lit = K.hash(seed + f * 7, i * 3.1) < 0.55; let p, sz;
            if (face === 'z') { p = [x + u * w, y, z + d / 2 + 0.03]; sz = [0.7, 1.3, 0.08]; } else if (face === 'x') { p = [x + w / 2 + 0.03, y, z + u * d]; sz = [0.08, 1.3, 0.7]; } else { p = [x - w / 2 - 0.03, y, z + u * d]; sz = [0.08, 1.3, 0.7]; }
            if (lit) glow.box(sz[0], sz[1], sz[2], p, [PAL.window, '#ffc070', '#ffe2a8'], { amt: 0.6, shade: 0 }); else bld.box(sz[0], sz[1], sz[2], p, '#3a3550', { amt: 0.4 }); } };
        let zz = -19; for (let i = 0; zz < 13; i++) { const d = 5 + K.hash(i, 1) * 3, h = 7 + Math.floor(K.hash(i, 2) * 3) * 3; building(-20.5, zz + d / 2, 8, d, h, 'x', 100 + i); zz += d + 0.2; }
        zz = -19; for (let i = 0; zz < 13; i++) { const d = 5 + K.hash(i, 5) * 3, h = 7 + Math.floor(K.hash(i, 6) * 3) * 3; building(20.5, zz + d / 2, 8, d, h, '-x', 200 + i); zz += d + 0.2; }
        for (let i = -4; i <= 4; i++) building(i * 7.4, 22, 7, 6, 7 + Math.floor(K.hash(i, 12) * 3) * 3, '-x', 400 + i);
        for (let i = -4; i <= 4; i++) building(i * 7.8, -26, 7, 6, 6 + Math.floor(K.hash(i, 14) * 3) * 3, 'z', 450 + i);
        gR.add(bld.mesh()); gR.add(new THREE.Mesh(glow.geo(), glowMat));
        for (const [x, z] of [[-12, 0], [12, -1], [0, -14]]) { const pb = B(80 + x); pb.cyl(0.07, 0.09, 5.5, 6, [x, 2.75, z], PAL.iron, { amt: 0.2 }); pb.box(0.7, 0.12, 0.3, [x + 0.3, 5.5, z], PAL.iron, { amt: 0.2 }); gR.add(pb.mesh());
          const bulb = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.06, 0.22), LP.glowMat('#ffc070', 5)); bulb.position.set(x + 0.4, 5.43, z); gR.add(bulb); const l = new THREE.PointLight('#ffb460', 28, 0, 2); l.position.set(x + 0.4, 5.2, z); gR.add(l); } }
      // lona azul em 4 postes curtos (sem cordas cruzando o quadro)
      const tarpG0 = new THREE.Group(); gR.add(tarpG0);
      { const tb = B(21); for (const [x, z, h] of [[TX0, TZ0, HB], [TX1, TZ0, HB], [TX0, TZ1, HF], [TX1, TZ1, HF]]) tb.cyl(0.05, 0.06, h, 6, [x, h / 2, z], '#9aa0a8', { amt: 0.2 });
        for (const [x, z] of [[TX0, TZ0], [TX1, TZ0], [TX0, TZ1], [TX1, TZ1]]) tb.box(0.1, 0.16, 0.1, [x, 0.08, z], '#7a6a50', { amt: 0.3 });
        const tg = new THREE.PlaneGeometry(TX1 - TX0 + 0.5, TZ1 - TZ0 + 0.5, 6, 6); tg.rotateX(-Math.PI / 2); const p = tg.attributes.position;
        for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), u = (z + (TZ1 - TZ0 + 0.5) / 2) / (TZ1 - TZ0 + 0.5); const sag = (1 - Math.pow(2 * x / (TX1 - TX0 + 0.5), 2)) * (1 - Math.pow(2 * u - 1, 2)) * 0.22; p.setY(i, K.lerp(HB, HF, u) + 0.04 - sag + (K.hash(i, 4) - 0.5) * 0.05); }
        tg.translate((TX0 + TX1) / 2, 0, (TZ0 + TZ1) / 2); tb.raw(tg, [0, 0, 0], [PAL.tarp, '#2a62c4', '#3a7ae0'], { amt: 0.6, shade: 0.25 });
        const m = tb.mesh(); m.material = new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 0.5, side: THREE.DoubleSide }); tarpG0.add(m); castAll(tarpG0); }
      const LPOS = [-2.6, 1.55, -0.7], HANG = 0.55;
      const lanR = LP.lantern({ scene: gR }, LPOS, { power: 13, hang: HANG }); const lanPivot = new THREE.Group(); lanPivot.position.set(LPOS[0], LPOS[1] + HANG + 0.16, LPOS[2]); gR.add(lanPivot); lanPivot.add(lanR.g); lanR.g.position.set(0, -HANG - 0.16, 0);
      const fillA = new THREE.PointLight('#ffcf9a', 1.2, 0, 2); fillA.position.set(1.2, -2.2, 0.8); gR.add(fillA);
      const rimR = new THREE.PointLight('#ffc890', 26, 0, 2); rimR.position.set(0.5, 2.6, 6.5); gR.add(rimR);
      const moonSpot = new THREE.SpotLight('#a9c4ff', 380, 0, 0.5, 0.7, 2); moonSpot.position.set(1, 8, -9); moonSpot.target.position.set(-1, 0.5, 0); gR.add(moonSpot, moonSpot.target);
      const rainN = 1100, rainM = new THREE.MeshBasicMaterial({ color: '#cfd8ee', transparent: true, opacity: 0, depthWrite: false });
      const rain = new THREE.InstancedMesh(new THREE.BoxGeometry(0.008, 0.45, 0.008), rainM, rainN); { const rr = K.rng(9); rain.frustumCulled = false; gR.add(rain); var rpos = []; for (let i = 0; i < rainN; i++) rpos.push([(rr() - 0.5) * 40, rr() * 19, -12 + rr() * 38, rr()]); }
      const Z4 = new THREE.Matrix4().makeScale(0, 0, 0);

      // ================================================= P: corte lateral do buraco (vista de aquário), lanterna dentro do quadro
      const gP = new THREE.Group(); gP.position.x = PX; scene.add(gP);
      { const b = B(400), r = K.rng(401);
        for (const L of LAY) { const h = L.y0 - L.y1, y = (L.y0 + L.y1) / 2, o = { amt: L.n === 'asfalto' ? 0.35 : 0.9, jit: L.n === 'asfalto' ? 0.01 : 0.035, seg: 8, segY: Math.max(1, Math.round(-h * 1.2)) };
          b.box(7.2, h, 6, [-5.4, y, -3], L.col, o); b.box(7.2, h, 6, [5.4, y, -3], L.col, o); b.box(3.6, h, 2.5, [0, y, -4.75], L.col, o); }
        for (let i = 0; i < 120; i++) { const side = r() < 0.5 ? -1 : 1, x = side * (HOLE.x + 0.15 + r() * 7), y = -0.45 - r() * 1.0, s = 0.06 + r() * 0.12; b.ico(s, 0, [x, y, 0.02], ['#b8763a', '#d9a35c', '#9a8a7c', '#c76a4a'], { amt: 1 }); }
        for (let i = 0; i < 50; i++) { const side = r() < 0.5 ? -1 : 1, x = side * (HOLE.x + 0.15 + r() * 7), y = -1.55 - r() * 1.25; b.ico(0.03 + r() * 0.04, 0, [x, y, 0.02], ['#dcc58e', '#fff0c0'], { amt: 0.5 }); }
        for (let i = 0; i < 70; i++) { const side = r() < 0.5 ? -1 : 1, x = side * (HOLE.x + 0.15 + r() * 7), y = -2.95 - r() * 2.5; b.ico(0.04 + r() * 0.08, 0, [x, y, 0.02], ['#2e1d14', '#6a4630', '#3a2418'], { amt: 1 }); }
        for (let i = 0; i < 40; i++) { const x = -HOLE.x + r() * 3.6, y = -0.45 - r() * 1.05, s = 0.05 + r() * 0.1; b.ico(s, 0, [x, y, -3.46], ['#b8763a', '#d9a35c', '#c76a4a'], { amt: 1 }); }
        const m = b.mesh(); castAll(m); gP.add(m); }
      const cenBlocks = LAY.map((L, i) => { const b = B(410 + i); b.box(1, 1, 1, [0, 0.5, 0], L.col, { seg: 6, segY: 2, amt: L.n === 'terra' ? 1.2 : 0.9, jit: 0.035 });
        if (L.n === 'terra') { const r = K.rng(77); for (let k = 0; k < 40; k++) b.ico(0.05, 0, [(r() - 0.5) * 0.9, 0.95 - r() * 0.02, (r() - 0.5) * 0.9], ['#2e1d14', '#6a4630', '#8a8078', '#241610'], { amt: 1, scale: [1, 0.5, 1] }); }
        const m = b.mesh(); castAll(m); gP.add(m); return m; });
      // pedrinhas e raízes do chão original (aparecem quando o fundo chega à terra)
      const pebbles = new THREE.Group(); { const b = B(430), r = K.rng(431); for (let i = 0; i < 70; i++) b.ico(0.03 + r() * 0.07, 0, [(r() - 0.5) * 3.3, 0.02, -0.2 - r() * 3.0], ['#8a8078', '#a39a8c', '#2e1d14', '#6a4630'], { amt: 1, scale: [1, 0.6, 1] });
        for (let i = 0; i < 9; i++) b.box(0.5 + r() * 0.5, 0.025, 0.025, [(r() - 0.5) * 3.0, 0.03, -0.3 - r() * 2.8], '#c9b48a', { rot: [0, r() * 6.28, 0.04], amt: 0.4 }); pebbles.add(b.mesh()); gP.add(pebbles); }
      // postes e lona sobre o buraco; viga com a lanterna pendurada; monte de terra ao lado
      { const b = B(440); for (const x of [-3.9, 3.9]) b.cyl(0.07, 0.08, 2.5, 6, [x, 1.25, -1.2], '#9aa0a8', { amt: 0.2 }); b.box(8.4, 0.1, 0.1, [0, 2.5, -1.2], '#9aa0a8', { amt: 0.2 }); b.box(0.1, 0.1, 3.6, [-3.9, 2.5, -1.2], '#9aa0a8', { amt: 0.2 }); b.box(0.1, 0.1, 3.6, [3.9, 2.5, -1.2], '#9aa0a8', { amt: 0.2 });
        const tg = new THREE.PlaneGeometry(8.6, 4.6, 6, 4); tg.rotateX(-Math.PI / 2); const p = tg.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, 2.62 - (p.getZ(i) + 2.3) * 0.06 - (1 - Math.pow(p.getX(i) / 4.3, 2)) * 0.08 * (K.hash(i, 8) + 0.5)); tg.translate(0, 0, -1.2);
        b.raw(tg, [0, 0, 0], [PAL.tarp, '#2a62c4', '#3a7ae0'], { amt: 0.6, shade: 0.25 }); const m = b.mesh(); m.material = new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 0.5, side: THREE.DoubleSide }); castAll(m); gP.add(m); }
      const spoil = (() => { const b = B(450); b.ico(1.6, 1, [0, 0, 0], ['#5a3a28', '#6a4630', '#4a3022'], { amt: 1, jit: 0.1, scale: [1.5, 0.8, 1.1] }); const m = b.mesh(); m.position.set(4.3, 0, -1.3); gP.add(m); return m; })();
      const rope = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 1, 4), new THREE.MeshStandardMaterial({ color: '#a89a78', roughness: 0.9 })); gP.add(rope);
      const lanP = LP.lantern({ scene: gP }, [-0.9, -1, -0.6], { power: 20, hang: 0.4 });
      const topFill = new THREE.PointLight('#8aa2e0', 14, 0, 2); topFill.position.set(0.5, 4.5, 4.0); gP.add(topFill);
      const holeFill = new THREE.PointLight('#ffcf9a', 2.5, 0, 2); holeFill.position.set(1.0, 0.2, 2.5); gP.add(holeFill);
      // régua amarela numerada fixa na parede do buraco, revelada de cima para baixo à medida que cava (desce com o fundo)
      const rulPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
      const rul = LP.ruler(3.2, { width: 0.18 }); rul.material.clippingPlanes = [rulPlane]; rul.material.clipShadows = true; rul.position.set(-1.62, 0, -0.06); gP.add(rul);
      const tape = (() => { const b = B(460); b.box(0.3, 0.1, 0.08, [0, 0, 0], '#e8b020', { amt: 0.2 }); b.box(0.06, 0.2, 0.1, [0.3, 0, 0], '#d9423a', { amt: 0.2 }); const m = b.mesh(); m.position.x = -1.5; gP.add(m); return m; })();
      // escavadora em pé no buraco, pá, torrões voando
      const dig = LP.figure({ coat: PAL.coatY, seed: 470, skin: PAL.skinB }); dig.g.position.set(0.5, -1, -1.3); dig.g.rotation.set(0.0, -0.5, 0); dig.g.scale.setScalar(1.0); castAll(dig.g); gP.add(dig.g);
      { const sb = B(471); sb.cyl(0.025, 0.025, 1.5, 5, [0, -0.2, 0.15], '#8a6a4a', { rot: [0.35, 0, 0], amt: 0.3 }); sb.box(0.26, 0.3, 0.03, [0, -0.95, 0.5], '#6a7078', { amt: 0.3, rot: [0.35, 0, 0] }); dig.armR.add(sb.mesh()); }
      const clodG = (() => { const b = B(472); b.ico(0.08, 0, [0, 0, 0], ['#5a3a28', '#6a4630', '#4a3022'], { amt: 1 }); return b.geo(); })();
      const clods = inst(gP, clodG, 20); const NCL = 20;
      const rainP = new THREE.InstancedMesh(new THREE.BoxGeometry(0.008, 0.4, 0.008), new THREE.MeshBasicMaterial({ color: '#cfd8ee', transparent: true, opacity: 0.25, depthWrite: false }), 260); rainP.frustumCulled = false; gP.add(rainP);
      { const b = B(480), r = K.rng(481); for (let i = -5; i <= 5; i++) { const h = 6 + Math.floor(r() * 4) * 2.5; b.box(6.4, h, 4, [i * 7.2, h / 2, -16], [PAL.facadeA, PAL.facadeC, '#b8a898', PAL.facadeD], { amt: 0.5 });
          for (let f = 0; f < Math.floor(h / 3); f++) for (let k = -1; k <= 1; k++) if (r() < 0.55) b.box(0.7, 1.1, 0.05, [i * 7.2 + k * 1.8, 1.8 + f * 3, -13.95], ['#ffd48a', '#ffc070'], { shade: 0 }); }
        gP.add(b.mesh()); }

      const P = { C: camC, R: K.mpath(CAMR), RA: K.mpath(AIMR), P: K.mpath(CAMP), PA: K.mpath(AIMP) };
      const S2 = { fogHex: '#f2e2cc', dip: 0 };
      return {
        update(t) {
          const z = zoneOf(t), dip = dipAt(t), l = LTc[z], inC = z === 'C', inR = z === 'R', inP = z === 'P';
          gC.visible = inC; gR.visible = inR; gP.visible = inP;
          let p, a; if (inC) { const c = camC(t); p = c.p; a = c.a; } else { p = P[z](t); a = P[z + 'A'](t); }
          K.look(camera, p, a, FOV[z]); K.focus(camera, a, inC ? 0.01 : inR ? 0.02 : 0.008); sky.position.copy(camera.position);
          const c0 = inC ? [0, 0, 0] : inR ? [RX, 0, -8] : [PX, 0, 0];
          sun.target.position.set(c0[0], c0[1], c0[2]); sun.position.set(c0[0] + l.d.x * 70, c0[1] + l.d.y * 70, c0[2] + l.d.z * 70); sun.color.copy(l.sun); sun.intensity = l.pow; sun.visible = l.pow > 0;
          skyL.target.position.set(c0[0], c0[1], c0[2]); skyL.intensity = l.sky; skyL.visible = l.sky > 0; scene.environmentIntensity = l.env;
          const u = sky.material.uniforms; u.top.value.copy(l.top); u.mid.value.copy(l.mid); u.low.value.copy(l.low); u.gd.value.copy(l.d); u.gc.value.copy(l.sun); u.gk.value = l.glow;
          _fog.copy(l.fog); scene.fog.color.copy(_fog); const fr = FOGR[z]; scene.fog.near = fr[0] * (1 - 0.9 * dip); scene.fog.far = fr[1] * (1 - 0.8 * dip);
          S2.fogHex = '#' + _fog.getHexString(); S2.dip = dip;
          // ---- C: pessoas (respiração, braços), tambor, flores em levas, velas
          if (inC) {
            people.forEach(({ f, i }) => { const sw = Math.sin(t * 0.9 + i * 1.7); f.g.position.y = Math.abs(sw) * 0.012; f.g.rotation.z = sw * 0.02;
              if (i === 0) { let v = -0.35; for (const b of BEATS) { const a2 = t - (b - 0.08); if (a2 >= 0 && a2 < 0.3) v = -0.35 - 0.4 * Math.sin(Math.PI * Math.min(1, a2 / 0.3)); } f.armR.rotation.x = v; f.armL.rotation.x = -0.55 + Math.sin(t * 1.2) * 0.03; }
              else { f.armL.rotation.x = -0.15 - 0.28 * (0.5 + 0.5 * Math.sin(t * 0.7 + i)); f.armR.rotation.x = -0.15 - 0.28 * (0.5 + 0.5 * Math.sin(t * 0.7 + i + 1.9)); }
              if (t > 12.7) { f.armL.rotation.x *= 0.5; f.armR.rotation.x = i === 0 ? -0.2 : f.armR.rotation.x * 0.5; } });
            flowers.forEach((m, k) => { const s = K.ease.outBack(K.clamp((t - (3.6 + k * 1.4)) / 0.5), 2.2); m.scale.setScalar(Math.max(0.001, s)); m.visible = s > 0.002; });
            flames.forEach((m, i) => { m.scale.set(1, 1.5 + 0.35 * Math.sin(t * 13 + i * 2), 1); m.visible = t > 4.4; });
          }
          // ---- R: chuva, lona (a batida faz a lona inchar e a lanterna balançar), lanterna
          if (inR) {
            let bump = 0; for (const d of DAYS) bump += Math.exp(-Math.max(0, t - d) * 5) * (t >= d ? 1 : 0) * Math.sin((t - d) * 24);
            tarpG0.position.y = bump * 0.05; lanPivot.rotation.z = Math.sin(t * 1.4) * 0.06 + bump * 0.1; lanPivot.rotation.x = Math.sin(t * 1.05 + 1) * 0.04;
            rainM.opacity = 0.22 * K.smooth(14.7, 15.9, t); _c.copy(camera.position); _c.x -= RX;
            for (let i = 0; i < rainN; i++) { const r = rpos[i], y = ((r[1] - t * 9 - r[3] * 19) % 19 + 19) % 19 - 3;
              const under = r[0] > TX0 - 0.1 && r[0] < TX1 + 0.1 && r[2] > TZ0 - 0.1 && r[2] < TZ1 + 0.1 && y < HF + 0.1, near = (r[0] - _c.x) ** 2 + (y - _c.y) ** 2 + (r[2] - _c.z) ** 2 < 1.4, inPit = y < -0.05 && !(r[0] > -3.75 && r[0] < 3.75 && r[2] > -2.5 && r[2] < 2.5);
              if (under || near || inPit) rain.setMatrixAt(i, Z4); else { M4.makeTranslation(r[0], y, r[2]); rain.setMatrixAt(i, M4); } }
            rain.instanceMatrix.needsUpdate = true;
          }
          // ---- P: fundo do buraco desce, régua desce, lanterna dentro, torrões, pedrinhas do chão original
          if (inP) {
            const d = depth(t), floorY = -d;
            cenBlocks.forEach((m, i) => { const L = LAY[i], top = Math.min(L.y0, floorY), hv = top - L.y1; m.scale.set(2 * HOLE.x, Math.max(0.0001, hv), -HOLE.z0); m.position.set(0, L.y1, HOLE.z0 / 2); m.visible = hv > 0.002; });
            rulPlane.constant = d + 0.02; tape.position.set(-1.5, -d, -0.04); tape.visible = d > 0.02;
            const reach = K.smooth(33.2, 37.6, t); pebbles.visible = d > 2.9; pebbles.position.y = floorY; pebbles.scale.setScalar(Math.max(0.001, reach));
            const near = K.smooth(36.8, 38.6, t), gap = K.lerp(1.65, 0.8, near);
            lanP.g.position.set(-0.85 + Math.sin(t * 1.3) * 0.05, floorY + gap, -0.55); lanP.g.rotation.z = Math.sin(t * 1.4) * 0.07; lanP.light.intensity = 12 + 8 * near + 1.5 * Math.sin(t * 9);
            rope.scale.set(1, 2.5 - (floorY + gap), 1); rope.position.set(-0.85, (2.5 + floorY + gap) / 2 + 0.1, -0.55);
            dig.g.position.y = floorY; dig.g.rotation.x = 0.3 * K.seg(t, 25.7, 26.5); const digging = t > 26.0 && t < 34.4; const cyc = (t * 1.15) % 1;
            dig.armR.rotation.x = digging ? -0.6 - 0.9 * Math.sin(Math.PI * Math.min(1, cyc / 0.5)) * (cyc < 0.5 ? 1 : 0) : -0.4; dig.armL.rotation.x = digging ? -0.5 - 0.5 * Math.sin(Math.PI * Math.min(1, cyc / 0.5)) * (cyc < 0.5 ? 1 : 0) : -0.3;
            spoil.scale.setScalar(Math.max(0.05, 0.2 + 0.4 * d));
            for (let i = 0; i < NCL; i++) { const t0 = 26.2 + i * 0.4, k = (t - t0) / 1.0; if (k < 0 || k > 1 || t > 34.4) { K.place(clods, i, [0, -50, 0], null, 0.001); continue; }
              const sd = i % 2 ? 1 : -1, x = K.lerp(0.5, sd * (2.6 + 0.4 * K.hash(i, 3)), k), y = floorY + 0.7 + 4 * k * (1 - k) * (1.6 + d * 0.5) * 1.0 - k * (floorY + 0.7) * k * 0 ; K.place(clods, i, [x, Math.max(-d + 0.4, K.lerp(floorY + 0.7, 0.1, k * k) + 3.2 * k * (1 - k)), -1.3 + 0.4 * K.hash(i, 5)], [t * 4, i, 0], 1); }
            clods.instanceMatrix.needsUpdate = true;
            for (let i = 0; i < 260; i++) { const x = (K.hash(i, 1) - 0.5) * 18, zz = -0.2 + K.hash(i, 2) * 6, y = ((K.hash(i, 3) * 6 - t * 9) % 6 + 6) % 6 + 0.1; const underTarp = Math.abs(x) < 4.4 && zz < 1.2; if (underTarp) rainP.setMatrixAt(i, Z4); else { M4.makeTranslation(x, y + 0.1, zz); rainP.setMatrixAt(i, M4); } }
            rainP.instanceMatrix.needsUpdate = true;
          }
        },
        overlay(ctx, t, W, H) {
          if (S2.dip > 0.002) { ctx.globalAlpha = 0.96 * S2.dip; ctx.fillStyle = DIPC; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }
          const fs = Math.round(H * 0.056); ctx.font = `400 ${fs}px "Anton"`; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
          const items = [];
          [['1º DIA', 18.3], ['2º DIA', 19.57], ['3º DIA', 20.52], ['4º DIA', 21.15]].forEach(([s, t0], i, arr) => items.push([t0, i < 3 ? arr[i + 1][1] : 22.7, s]));
          items.push([27.9, 30.1, '1,5 METRO'], [33.1, 35.7, 'QUASE 3 METROS'], [37.94, 40.4, 'O CHÃO ORIGINAL']);
          for (const [t0, t1, txt] of items) { if (t < t0 || t > t1 + 0.4) continue; const k = K.clamp((t - t0) / 0.45) * (1 - K.clamp((t - t1) / 0.4)), e = 1 - (1 - k) * (1 - k);
            ctx.globalAlpha = e; ctx.shadowColor = 'rgba(0,0,0,0.8)'; ctx.shadowBlur = fs * 0.35; ctx.shadowOffsetY = fs * 0.05; ctx.fillStyle = '#fff4dc'; ctx.fillText(txt, W / 2, H * 0.9 + (1 - e) * fs * 0.35); }
          ctx.globalAlpha = 1; ctx.shadowBlur = 0;
        },
      };
    },

    sound(k) {
      const EV = []; window.__events = EV;
      const ev = (t, kind, note, o = {}) => EV.push(Object.assign({ t: +t.toFixed(2), kind, reason: `scene:B09@${t.toFixed(2)}`, note }, o));
      window.__leito = 'steady heavy rain at night on asphalt and a plastic tarp';
      window.__leitoEnv = [[0, 0.02, 0], [13.6, 0.02, 0], [14.7, 0.8, 0], [21.7, 0.6, 0], [25.2, 0.5, 0], [25.8, 0.42, 1], [33.2, 0.38, 1], [34.2, 0.32, 1], [DUR, 0.28, 1]];
      // ambiente baixo no bloco inteiro (nunca silêncio digital)
      k.noise(0, { dur: DUR, color: 'brown', filter: 'lowpass', f: 260, a: 0.8, hold: DUR - 1.6, gain: 0.14, bus: 'amb' });
      k.noise(14.4, { dur: DUR - 14.4, color: 'pink', filter: 'highpass', f: 1800, a: 0.7, hold: DUR - 16.2, gain: 0.05, bus: 'amb' });
      ev(0.1, 'ambient', 'manhã num estacionamento, pássaros ao longe e murmúrio de gente', { som: 'a calm morning in a parking lot with a few distant birds and a low murmur of people gathering', som_dur: 13, som_inicio: true });
      // tambor suave e vozes baixas (cerimônia); o tambor para em "fuzilados"
      k.noise(3.0, { dur: 9.6, color: 'pink', filter: 'lowpass', f: 700, a: 1.4, hold: 6.5, gain: 0.05, bus: 'amb' });
      BEATS.forEach((t, i) => { k.play('thud', t, { gain: i % 4 === 0 ? 0.42 : 0.3, f: i % 4 === 0 ? 110 : 140 }); k.play('tock', t, { gain: 0.1, f: 240 }); if (i < 4 || i === BEATS.length - 1) ev(t, 'thud', 'tambor suave da cerimônia', { som: 'sint' }); });
      ev(3.4, 'ambient', 'vozes baixas e canto de gente em círculo', { som: 'soft low murmur of several people humming together outdoors', som_dur: 9, som_inicio: true });
      k.play('thud', 12.72, { gain: 0.28, f: 52 });                                       // a batida final some; fica o ambiente
      // flores pousando
      [3.6, 5.0, 6.4, 7.8].forEach((t) => k.play('pop', t, { gain: 0.15, f: 500 }));
      // vira para a noite
      k.play('whoosh', 13.5, { gain: 0.45, dur: 0.9 }); ev(13.5, 'whoosh', 'a manhã apaga e a noite de chuva chega', { som: 'sint' });
      k.play('thud', 15.0, { gain: 0.4, f: 62 }); k.play('wind', 14.0, { dur: 11, gain: 0.12 });
      ev(15.0, 'ambient', 'chuva pesada sobre asfalto e lona de plástico', { som: 'heavy rain pouring on wet asphalt and a plastic tarp at night', som_dur: 10, som_inicio: true });
      // uma batida abafada por dia
      DAYS.forEach((t, i) => { k.play('thud', t, { gain: 0.5, f: 66 }); k.play('impact', t, { gain: 0.2 }); ev(t, 'thud', `batida abafada do ${i + 1}º dia`, { som: 'sint' }); });
      // respiro: gotas pesadas na lona
      [22.2, 22.9, 23.5, 24.4, 24.9].forEach((t, i) => k.play('tick', t, { gain: 0.1, f: 900 + i * 80, pan: -0.2 + i * 0.1 }));
      // corte para o buraco
      k.play('whoosh', 25.1, { gain: 0.4, dur: 0.8 }); ev(25.1, 'whoosh', 'a câmera entra no corte do buraco', { som: 'sint' });
      ev(25.8, 'ambient', 'chuva abafada caindo sobre uma lona acima de um buraco fundo', { som: 'muffled rain on a tarp above a deep pit, with faint dripping and earth', som_dur: 8, som_inicio: true });
      // pá na terra durante a escavação
      for (let i = 0; i < 20; i++) { const t = +(26.0 + i * 0.4).toFixed(2); if (t > 34.2) break; k.play('impact', t + 0.18, { gain: 0.5, pan: 0.1 }); k.play('slap', t + 0.2, { gain: 0.3, f: 160 }); if (i % 3 === 0) ev(t + 0.18, 'impact', 'pá na terra molhada', { som: 'sint' }); }
      k.play('thud', 28.1, { gain: 0.3, f: 85 });
      // "três metros": grave
      k.play('thud', 33.3, { gain: 1.0, f: 46 }); k.play('riser', 32.2, { gain: 0.12, dur: 1.2 }); ev(33.3, 'thud', 'grave profundo em "três metros"', { som: 'sint' });
      // chão original: a lanterna chega perto
      k.play('thud', 37.95, { gain: 0.45, f: 54 }); k.play('ding', 38.0, { gain: 0.12, f: 'A4' });
      ev(38.5, 'ambient', 'chuva fina e o silêncio de um buraco fundo', { som: 'light thin rain heard from the bottom of a deep pit, quiet and hollow', som_dur: 3, som_inicio: true });
    },
  };
})());
