// VIN: vinheta do canal Lacre, cópia da do Vietnã (desenhada em 7,5 s) tocada em 6,0 s (tempo de desenho u = t / 0,8).
// Cemitério de Salvador: só mudam os anos das cartas (todos com fonte em sources.md: 1742–1856 enterros, 1835 Malês,
// 1836 Cemiterada, 1844 fechamento, 1862 livro do contador, 2009 UNESCO, 2025 escavação) e o céu final (amanhecer sobre a baía).
// Ideia da marca (brand.md): o selo fecha a carta e depois se rompe, abrindo a história.
// 0,0–3,3  acima das nuvens, à noite quente: cartas lacradas de várias épocas passam em redemoinho, cada vez mais rápido
//          (assinatura sonora: papel estalando em aceleração, no lugar do tique-taque da referência)
// 3,0–3,6  as cartas se juntam num envelope; o selo real "L" bate nele (baque grave, onda, migalhas de cera)
// 3,9–4,9  LACRE sobe letra por letra (sino) e a frase "HISTÓRIA DO MUNDO E DO BRASIL"
// 5,4–6,4  o selo racha, a aba abre, a luz sai de dentro e a câmera mergulha nela (clarão = troca de lugar)
// 6,4–7,5  de dia, a câmera desce pelas nuvens em direção ao mar, de onde a âncora começa
const SEAL_IMG = new Image(); SEAL_IMG.src = 'selo.png';
window.PRELOAD = [SEAL_IMG.decode()];

window.STYLE = window.registerStyle((() => {
  const L = window.LP();
  const { THREE, K, MAT } = L;
  const smooth = K.smooth, lerp = K.lerp, seg = (t, a, b) => Math.min(1, Math.max(0, (t - a) / (b - a)));
  const C = [0, 46.2, 0];                 // centro do envelope
  const SLAM = 3.58, LET0 = 3.92, TAG = 4.45, CRACK = 5.42, OPEN = 5.55, DIVE = 6.38;
  const LETTERS = 64, YEARS = ['1742', '1772', '1835', '1836', '1844', '1856', '1862', '2009', '2025'];
  const SP = 0.8, U = (t) => t / SP;          // 7,5 s de desenho em 6,0 s reais
  // noite quente da marca (cera #6B2524, papel #E9DFC8, latão #B08D57)
  const NIGHT = { top: '#0b0706', pale: '#26160f', haze: '#3a2219', glow: '#6a3018', dir: L.V(0.0, 0.1, -1), sun: '#ffd2a0', sunP: 2.0, sky: '#a8887a', skyP: 0.55, env: 0.3, near: 70, far: 260 };
  // tempos das cartas: atraso de saída e o instante em que cada uma passa pela câmera (para o som)
  const delay = (i) => 0.05 + 2.35 * Math.pow(i / LETTERS, 0.8);
  const FLY = 1.3;

  return L.style({
    id: 'lacre-vinheta-lowpoly', name: 'Low-Poly: vinheta do Lacre', base: 6.0, RESP: [], TS: [DIVE * SP],
    lights: [NIGHT, 'dawn'], sea: [1], night: [0], amp: [1, 1],
    build({ GR, upd }) {
      const G0 = GR[0];
      const HERO = new THREE.Group(); G0.add(HERO);          // envelope + selo + nome (treme junto no impacto)
      const paperMat = (tex, glow = 0.32) => new THREE.MeshStandardMaterial({ map: tex, emissiveMap: tex, emissive: '#ffffff', emissiveIntensity: glow, roughness: 0.95, side: THREE.DoubleSide });

      // ---- cartas do redemoinho: envelope creme com selo vermelho e um ano escrito à mão
      const letterTex = YEARS.map((y, k) => K.canvasTex(256, 176, (ctx, W, H) => {
        ctx.fillStyle = ['#e9dfc8', '#efe4cc', '#e3d6b8', '#f1e8d4'][k % 4]; ctx.fillRect(0, 0, W, H);
        ctx.strokeStyle = 'rgba(80,60,40,0.35)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(W / 2, H * 0.58); ctx.lineTo(W, 0); ctx.stroke();
        ctx.fillStyle = '#6b2524'; ctx.beginPath(); ctx.arc(W / 2, H * 0.58, 20, 0, 6.3); ctx.fill();
        ctx.fillStyle = '#2a2018'; ctx.font = 'italic 600 34px "Playfair"'; ctx.textAlign = 'left'; ctx.fillText(y, 18, H - 18);
      }));
      const geoL = new THREE.PlaneGeometry(2.1, 1.44);
      const rr = K.rng(4401);
      const letters = Array.from({ length: LETTERS }, (_, i) => {
        const m = new THREE.Mesh(geoL, paperMat(letterTex[i % YEARS.length], 0.4)); m.castShadow = false; G0.add(m);
        return { m, d: delay(i), r: 3.0 + rr() * 6.5, th: rr() * 6.283, spin: (rr() - 0.5) * 7, tilt: rr() * 6.283, s: 0.8 + rr() * 0.5 };
      });
      const camZ = (t) => lerp(48, 15.0, smooth(0, 3.3, t));
      upd[0].push((t0) => { const t = U(t0);
        const gather = smooth(2.95, 3.4, t);
        letters.forEach((L1) => {
          const u = (t - L1.d) / FLY;
          if (u <= 0 || t > 3.45) { L1.m.visible = false; return; }
          const e = u * u * (1.2 - 0.2 * u);             // acelera chegando perto
          let z = lerp(-70, camZ(t) + 6, e);
          const th = L1.th + 2.6 * u + 0.9 * t, r = L1.r * (1 + 0.5 * u);
          let x = r * Math.cos(th), y = C[1] + r * Math.sin(th) * 0.75;
          if (gather > 0) { x = lerp(x, C[0], gather); y = lerp(y, C[1], gather); z = lerp(z, C[2], gather); }
          L1.m.visible = z < camZ(t) - 1.0;
          L1.m.position.set(x, y, z);
          L1.m.rotation.set(Math.sin(L1.tilt + t * 1.7) * 0.9, th + L1.spin * u, L1.tilt + L1.spin * u * 0.6);
          L1.m.scale.setScalar(L1.s * (1 - 0.9 * gather));
        });
      });

      // ---- envelope grande com aba que abre
      const EW = 5.0, EH = 3.4;
      const envTex = K.canvasTex(1024, 696, (ctx, W, H) => {
        const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#efe5cf'); g.addColorStop(1, '#e2d4b4'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
        ctx.strokeStyle = 'rgba(90,66,44,0.28)'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(0, H); ctx.lineTo(W * 0.5, H * 0.46); ctx.lineTo(W, H); ctx.stroke();
        for (let k = 0; k < 900; k++) { ctx.fillStyle = `rgba(120,90,60,${0.03 + Math.random() * 0.04})`; ctx.fillRect(Math.random() * W, Math.random() * H, 2, 2); }
      });
      const ENV = new THREE.Group(); HERO.add(ENV);
      const env = new THREE.Mesh(new THREE.PlaneGeometry(EW, EH), paperMat(envTex, 0.34)); ENV.add(env);
      // luz de dentro (aparece quando a aba abre)
      const inner = new THREE.Mesh(new THREE.PlaneGeometry(EW * 0.96, EH * 0.9), new THREE.MeshBasicMaterial({ color: '#ffe2b0', transparent: true, opacity: 0, depthWrite: false }));
      inner.position.z = 0.01; ENV.add(inner);
      const flapShape = new THREE.Shape(); flapShape.moveTo(-EW / 2, 0); flapShape.lineTo(EW / 2, 0); flapShape.lineTo(0, -EH * 0.6); flapShape.closePath();
      const flapTex = K.canvasTex(512, 256, (ctx, W, H) => { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#e8dcc2'); g.addColorStop(1, '#d8c7a4'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); });
      const flapGeo = new THREE.ShapeGeometry(flapShape); { const uv = flapGeo.attributes.uv, p = flapGeo.attributes.position; for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / EW + 0.5, 1 + p.getY(i) / (EH * 0.6)); }
      const flap = new THREE.Mesh(flapGeo, paperMat(flapTex, 0.3)); const flapG = new THREE.Group(); flapG.position.set(0, EH / 2, 0.03); flapG.add(flap); ENV.add(flapG);
      const glowL = new THREE.PointLight('#ffc98a', 0, 0, 1.4); glowL.position.set(0, 0.3, 1.6); HERO.add(glowL);

      // ---- selo real (imagem da marca), em duas metades com rachadura irregular
      const SW = 2.0, SH = SW * SEAL_IMG.height / SEAL_IMG.width;
      const crackPts = [[0.5, 0], [0.46, 0.14], [0.55, 0.3], [0.47, 0.47], [0.56, 0.62], [0.49, 0.8], [0.53, 1]];
      const halfTex = (left) => K.canvasTex(512, Math.round(512 * SEAL_IMG.height / SEAL_IMG.width), (ctx, W, H) => {
        ctx.beginPath();
        if (left) { ctx.moveTo(0, 0); crackPts.forEach(([x, y]) => ctx.lineTo(x * W, y * H)); ctx.lineTo(0, H); }
        else { ctx.moveTo(W, 0); crackPts.forEach(([x, y]) => ctx.lineTo(x * W, y * H)); ctx.lineTo(W, H); }
        ctx.closePath(); ctx.clip(); ctx.drawImage(SEAL_IMG, 0, 0, W, H);
      });
      const sealMat = (tex) => new THREE.MeshStandardMaterial({ map: tex, emissiveMap: tex, emissive: '#ffffff', emissiveIntensity: 0.55, roughness: 0.55, transparent: true, alphaTest: 0.4, side: THREE.DoubleSide });
      const halves = [true, false].map((left) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(SW, SH), sealMat(halfTex(left))); const g = new THREE.Group(); g.add(m); HERO.add(g); return g; });
      const SEAL_Y = EH / 2 - EH * 0.6 + 0.05;     // na ponta da aba

      // ---- onda do impacto e migalhas de cera
      const ring = new THREE.Mesh(new THREE.RingGeometry(1.0, 1.06, 96), new THREE.MeshBasicMaterial({ color: '#f3e6cc', transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide }));
      ring.position.set(0, SEAL_Y, 0.06); HERO.add(ring);
      const crumbGeo = new THREE.IcosahedronGeometry(0.06, 0), crumbMat = MAT.clone(); crumbMat.color = new THREE.Color('#6b2524'); crumbMat.vertexColors = false; crumbMat.roughness = 0.5;
      const NC = 60, crumbs = new THREE.InstancedMesh(crumbGeo, crumbMat, NC); crumbs.frustumCulled = false; HERO.add(crumbs);
      const rc = K.rng(4420), CR = Array.from({ length: NC }, (_, i) => { const a = rc() * 6.283, sp = 1.2 + rc() * 2.6; return { t0: i < 24 ? SLAM : CRACK + 0.02, a, sp, vz: 0.6 + rc() * 2.2, s: 0.6 + rc() * 1.2, side: Math.cos(a) }; });

      // ---- nome e frase
      const NAME = 'LACRE', FS = 220, mctx = document.createElement('canvas').getContext('2d'); mctx.font = `600 ${FS}px "Playfair"`;
      const UNIT = 1.25 / FS * 1.0;                       // px -> unidades (altura da caixa de letra ~1,25)
      const track = 0.26, widths = [...NAME].map((c) => mctx.measureText(c).width * UNIT), total = widths.reduce((a, b) => a + b, 0) + track * (NAME.length - 1);
      let xo = -total / 2;
      const NAME_Y = -EH / 2 - 0.9;
      const glyphs = [...NAME].map((c, i) => {
        const w = widths[i], tex = K.canvasTex(256, 256, (ctx, W, H) => { ctx.fillStyle = '#efe4cc'; ctx.font = `600 ${FS}px "Playfair"`; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.fillText(c, W / 2, H * 0.84); });
        const m = new THREE.Mesh(new THREE.PlaneGeometry(256 * UNIT, 256 * UNIT), new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: 0, depthWrite: false, toneMapped: false, color: new THREE.Color(1.05, 1.02, 0.96) }));
        const x = xo + w / 2; xo += w + track; m.position.set(x, NAME_Y, 0.05); HERO.add(m); return { m, x, i };
      });
      const tagTex = K.canvasTex(1536, 160, (ctx, W, H) => {
        ctx.strokeStyle = '#b08d57'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(W * 0.08, 22); ctx.lineTo(W * 0.92, 22); ctx.stroke();
        ctx.fillStyle = '#b08d57'; ctx.save(); ctx.translate(W / 2, 22); ctx.rotate(Math.PI / 4); ctx.fillRect(-7, -7, 14, 14); ctx.restore();
        ctx.font = '600 58px "Inter"'; ctx.textAlign = 'center'; if ('letterSpacing' in ctx) ctx.letterSpacing = '9px'; ctx.fillText('HISTÓRIA DO MUNDO E DO BRASIL', W / 2, 118);
      });
      const tag = new THREE.Mesh(new THREE.PlaneGeometry(total * 1.12, total * 1.12 * 160 / 1536), new THREE.MeshBasicMaterial({ map: tagTex, transparent: true, opacity: 0, depthWrite: false, toneMapped: false }));
      tag.position.set(0, NAME_Y - 0.82, 0.05); HERO.add(tag);

      HERO.position.set(...C);
      const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _p = new THREE.Vector3(), _s = new THREE.Vector3();
      upd[0].push((t0) => { const t = U(t0);
        // envelope nasce das cartas
        const eg = K.spring(t - 3.12, 2.4, 0.55);
        HERO.visible = t > 3.1;
        ENV.scale.setScalar(Math.max(0.001, eg));
        // tremor do impacto
        const sh = Math.exp(-(t - SLAM) * 9) * (t > SLAM ? 1 : 0);
        HERO.position.set(C[0] + 0.09 * sh * Math.sin(t * 91), C[1] + 0.07 * sh * Math.sin(t * 77 + 1), C[2] - 0.12 * sh);
        HERO.rotation.set(0.04 * Math.sin(t * 0.7), 0.06 * Math.sin(t * 0.5), 0.01 * sh * Math.sin(t * 60));
        // selo: bate, fica, racha e as metades voam
        const sl = seg(t, SLAM - 0.24, SLAM), fall = sl * sl;
        const br = Math.max(0, t - CRACK);
        halves.forEach((h, k) => {
          const sgn = k ? 1 : -1;
          h.visible = t > SLAM - 0.26;
          h.position.set(sgn * (0.25 * br + 1.6 * br * br) , SEAL_Y - 2.2 * br * br, lerp(4.2, 0.07, fall) + 1.4 * br);
          h.rotation.set(-0.8 * br, 0, sgn * -1.6 * br);
          h.scale.setScalar(lerp(2.3, 1.0, fall) * (1 + 0.04 * Math.exp(-(t - SLAM) * 7) * (t > SLAM ? 1 : 0)));
        });
        const ra = Math.max(0, t - SLAM); ring.visible = ra > 0 && ra < 0.7; ring.scale.setScalar(1 + ra * 9); ring.material.opacity = 0.75 * (1 - ra / 0.7);
        CR.forEach((c, i) => {
          const a = t - c.t0; if (a <= 0 || a > 1.6) { K.place(crumbs, i, [0, -99, 0], [0, 0, 0], 0.001); return; }
          const cx = Math.cos(c.a) * c.sp * a, cy = SEAL_Y + Math.sin(c.a) * c.sp * a * 0.7 - 2.6 * a * a, cz = 0.1 + c.vz * a;
          K.place(crumbs, i, [cx, cy, cz], [a * 9, a * 7, 0], c.s * (1 - a / 1.6));
        });
        crumbs.instanceMatrix.needsUpdate = true;
        // aba abre e a luz sai
        const op = smooth(OPEN, OPEN + 0.55, t);
        flapG.rotation.x = -Math.PI * 0.93 * op;
        inner.material.opacity = 0.95 * smooth(OPEN + 0.1, OPEN + 0.6, t);
        glowL.intensity = 260 * smooth(OPEN + 0.05, DIVE, t);
        // nome letra por letra, depois a frase; somem quando o selo racha
        const out = 1 - smooth(CRACK - 0.05, CRACK + 0.35, t);
        glyphs.forEach((gph) => {
          const a = smooth(LET0 + gph.i * 0.085, LET0 + gph.i * 0.085 + 0.28, t);
          gph.m.material.opacity = a * out; gph.m.position.y = NAME_Y - 0.35 * (1 - a) + 0.02 * Math.sin(t * 1.3 + gph.i);
          gph.m.scale.setScalar(1 + 0.25 * (1 - a));
        });
        const ta = smooth(TAG, TAG + 0.45, t); tag.material.opacity = ta * out; tag.scale.set(0.94 + 0.06 * ta, 1, 1);
      });
    },

    // câmera: entra pelo redemoinho, para de frente para o envelope, mergulha na luz; depois desce pelas nuvens
    keys: [
      [0.0, [0.0, 47.5, 48.0], [0.0, 46.8, 0.0]], [1.28, [0.48, 46.6, 30.0], [0.0, 46.9, 0.0]], [2.64, [0.0, 45.0, 15.0], [0.0, 45.0, 0.0]],
      [2.96, [0.0, 44.9, 12.9], [0.0, 44.95, 0.0]], [4.32, [0.0, 44.85, 11.3], [0.0, 44.9, 0.0]], [4.8, [0.0, 45.7, 8.0], [0.0, 45.9, 0.0]],
      [5.104, [0.0, 46.0, 4.2], [0.0, 46.1, -2.0]], [5.52, [0.0, 35.0, -8.0], [0.0, 28.0, -40.0]], [6.0, [0.0, 25.0, -22.0], [0.0, 14.0, -70.0]],
    ],
    fov: [[0.0, 40], [2.64, 34], [5.104, 38], [6.0, 44]],
    ap: [[0.0, 0.0], [2.88, 0.015], [4.8, 0.0], [6.0, 0.0]],
    overlay(ctx, t0, W, H) { const t = U(t0);
      const f = 1 - smooth(0.1, 0.45, Math.abs(t - DIVE)); if (f > 0) { ctx.fillStyle = `rgba(255,240,214,${f})`; ctx.fillRect(0, 0, W, H); }
      // fim: as nuvens brancas cobrem a tela, de onde a âncora corta
      const a = smooth(7.2, 7.5, t); if (a > 0) { ctx.fillStyle = `rgba(246,242,236,${a})`; ctx.fillRect(0, 0, W, H); }
    },

    sound({ P: P0, PR: PR0, N, T: T0, ev: ev0, whoosh: wh0 }) {
      // mesmos sons da vinheta original, no tempo comprimido
      const o8 = (o) => (o && o.dur ? { ...o, dur: o.dur * SP } : o);
      const P = (n, t, o) => P0(n, t * SP, o8(o)), PR = (n, t, o) => PR0(n, t * SP, o8(o));
      const T = (t, o) => T0(t * SP, o), ev = (t, ...r) => ev0(t * SP, ...r), whoosh = (t, ...r) => wh0(t * SP, ...r);
      // fundo: vento alto
      P('wind', 0.0, { dur: 6.4, gain: 0.45 }); P('riser', 0.3, { dur: 2.9, gain: 0.6 });
      // assinatura: papel estalando em aceleração, um estalo por carta que passa (0,45 s → 0,07 s)
      let tt = 0.35, gap = 0.46, k = 0;
      while (tt < 3.2) { PR('paper', tt, { dur: 0.11, gain: 0.6, pan: k % 2 ? 0.45 : -0.45 }); PR('swish', tt + 0.02, { gain: 0.3, pan: k % 2 ? 0.5 : -0.5 }); tt += gap; gap = Math.max(0.07, gap * 0.84); k++; }
      ev(0.35, 'paper', 'cartas lacradas passam em redemoinho');
      // as cartas se juntam (sopro que puxa) e o selo bate
      PR('whoosh', 3.15, { dur: 0.45, gain: 0.7, top: 900 });
      PR('impact', SLAM, { gain: 2.4 }); PR('thud', SLAM, { gain: 2.2, f: 52 }); PR('stamp', SLAM + 0.01, { gain: 1.6 });
      T(SLAM, { f: [[0, 74], [0.9, 36]], dur: 1.4, gain: 0.55 }); ev(SLAM, 'impact', 'o selo do Lacre bate no envelope');
      PR('shimmer', SLAM + 0.05, { gain: 0.35 });
      // o nome: sino
      PR('bell', LET0 - 0.02, { gain: 2.0 }); PR('sparkle', TAG, { gain: 0.35 }); ev(LET0, 'bell', 'LACRE aparece');
      // o selo racha e a carta abre
      PR('tock', CRACK, { gain: 2.0, f: 2300 }); PR('slap', CRACK + 0.015, { gain: 0.8 }); PR('click', CRACK + 0.04, { gain: 0.7 }); ev(CRACK, 'tock', 'o selo racha');
      PR('paper', OPEN, { dur: 0.5, gain: 0.8 }); PR('riser', OPEN + 0.05, { dur: 0.8, gain: 0.7 }); PR('shimmer', DIVE - 0.15, { gain: 0.5 });
      // mergulho na luz e descida pelas nuvens
      whoosh(DIVE); P('wind', DIVE, { dur: 1.1, gain: 0.6 });
    },
  });
})());
