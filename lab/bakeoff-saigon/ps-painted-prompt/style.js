{
  // ---------------------------------------------------------------- content: a queda de Saigon, 15 s, um único plano
  // Um livro ilustrado em quatro paradas ligadas pela mesma avenida: o telhado com o helicóptero (29 de abril), a
  // avenida e o portão do palácio que o tanque derruba (30 de abril), a porta do palácio com a silhueta do presidente,
  // e os soldados que deixam os fuzis no chão. Legenda curta pintada no canto de linho sem tinta.
  const DURATION = 15;
  const BEATS = [
    { at: 0.0, text: '29 de abril · Saigon' },
    { at: 4.93, text: '30 de abril' },
    { at: 9.35, text: 'Duong Van Minh, presidente' },
    { at: 12.07, text: '2 dias no cargo' },
    { at: 13.45, text: 'As tropas depõem as armas' },
  ];
  const WRITE = 0.45;
  // uma agenda só para imagem e som (tempos das palavras da narração)
  const LIFT = 3.49;                 // "evacuam": o helicóptero decola
  const BOARD_END = 3.4;             // quem chegou à porta até aqui embarcou
  const TANK_IN = 5.4, GATE_HIT = 7.97, TANK_STOP = 8.9;   // "palácio": o tanque derruba o portão
  const DOOR_LAMP = 9.0;             // a luz da porta sobe quando o presidente entra na história
  const ORDER = 12.95;               // "manda": ele ergue o braço
  const LAY = [13.75, 13.9, 14.05, 14.2];   // cada soldado começa a baixar o fuzil; o fuzil toca o chão 0,3 s depois
  const LAY_HIT = 0.3;
  const CLOSE = [14.55, 15.0];       // o quadro fecha: a tinta recua um pouco para a borda de linho
  const ROTOR_W = 24;                // rad/s, pás do rotor

  function lettering() {
    const out = [];
    BEATS.forEach((b, beat) => { let t = b.at; b.text.split(' ').forEach((word, k) => { const dur = WRITE * (word.length + 1) / (b.text.length + 1); out.push({ beat, word, k, t0: beat ? t : -1, dur: dur * 0.85 }); t += dur; }); });
    return out;
  }

  // ---------------------------------------------------------------- the paint (do kit de referência, sem mudar o visual)
  const BRUSH = `
    uniform float radius;
    vec3 px(vec2 o){ return texture2D(tex, vUv + o / res).rgb; }
    void main(){
      vec3 T = vec3(0.0), mean = vec3(0.0); float wsum = 0.0;
      for (int j = -2; j <= 2; j++) for (int i = -2; i <= 2; i++) {
        vec2 o = vec2(float(i), float(j)) * 3.0; float w = exp(-dot(o, o) / 44.0);
        vec3 a = px(o + vec2(1.5, 0.0)), b = px(o - vec2(1.5, 0.0)), c = px(o + vec2(0.0, 1.5)), d = px(o - vec2(0.0, 1.5));
        vec3 gx = a - b, gy = c - d;
        T += w * vec3(dot(gx, gx), dot(gy, gy), dot(gx, gy)); mean += w * (a + b + c + d) * 0.25; wsum += w;
      }
      T /= wsum; mean /= wsum;
      float root = sqrt((T.x - T.y) * (T.x - T.y) + 4.0 * T.z * T.z), l1 = 0.5 * (T.x + T.y + root), l2 = 0.5 * (T.x + T.y - root);
      vec2 dir = vec2(l1 - T.x, -T.z); dir = length(dir) > 1e-6 ? normalize(dir) : vec2(1.0, 0.0);
      float aniso = l1 + l2 > 1e-7 ? (l1 - l2) / (l1 + l2) : 0.0;
      float ra = radius * clamp(1.0 + aniso, 0.1, 2.0), rb = radius * clamp(1.0 / (1.0 + aniso), 0.1, 2.0);
      int mx = int(sqrt(ra * ra * dir.x * dir.x + rb * rb * dir.y * dir.y)), my = int(sqrt(ra * ra * dir.y * dir.y + rb * rb * dir.x * dir.x));
      float zeta = 2.0 / radius, eta = (zeta + cos(0.58)) / (sin(0.58) * sin(0.58));
      vec4 m[8]; vec3 s[8];
      for (int k = 0; k < 8; k++) { m[k] = vec4(0.0); s[k] = vec3(0.0); }
      for (int y = -my; y <= my; y++) for (int x = -mx; x <= mx; x++) {
        vec2 o = vec2(float(x), float(y));
        vec2 v = 0.5 * vec2(dot(o, dir) / ra, dot(o, vec2(-dir.y, dir.x)) / rb);
        if (dot(v, v) > 0.25) continue;
        vec3 c = px(o);
        float w[8]; float z, vxx = zeta - eta * v.x * v.x, vyy = zeta - eta * v.y * v.y, sum = 0.0;
        z = max(0.0, v.y + vxx); w[0] = z * z; z = max(0.0, -v.x + vyy); w[2] = z * z; z = max(0.0, -v.y + vxx); w[4] = z * z; z = max(0.0, v.x + vyy); w[6] = z * z;
        vec2 q = 0.70710678 * vec2(v.x - v.y, v.x + v.y); vxx = zeta - eta * q.x * q.x; vyy = zeta - eta * q.y * q.y;
        z = max(0.0, q.y + vxx); w[1] = z * z; z = max(0.0, -q.x + vyy); w[3] = z * z; z = max(0.0, -q.y + vxx); w[5] = z * z; z = max(0.0, q.x + vyy); w[7] = z * z;
        for (int k = 0; k < 8; k++) sum += w[k];
        float g = exp(-3.125 * dot(v, v)) / sum;
        for (int k = 0; k < 8; k++) { float wk = w[k] * g; m[k] += vec4(c * wk, wk); s[k] += c * c * wk; }
      }
      vec4 acc = vec4(0.0);
      for (int k = 0; k < 8; k++) {
        vec3 mk = m[k].rgb / m[k].w, sd = abs(s[k] / m[k].w - mk * mk);
        float w = 1.0 / (1.0 + pow(8000.0 * (sd.r + sd.g + sd.b), 4.0));
        acc += vec4(mk * w, w);
      }
      float lm = dot(mean, vec3(0.3, 0.55, 0.15)), detail = (dot(px(vec2(0.0)), vec3(0.3, 0.55, 0.15)) - lm) / (lm + 0.08);
      gl_FragColor = vec4(acc.rgb / acc.w, 0.5 + clamp(detail, -0.16, 0.16) * 2.5);
    }`;
  const SURFACE = `
    uniform sampler2D uCap; uniform vec4 uCapBox; uniform vec2 uCapLine; uniform vec2 uCapPatch; uniform float uCapShow, uCapAlpha, uClose;
    float lum(vec3 c){ return dot(c, vec3(0.3, 0.55, 0.15)); }
    float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
    float vnoise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y); }
    float weave(vec2 p){
      vec2 q = p / 4.0, id = floor(q), f = fract(q) - 0.5; float over = mod(id.x + id.y, 2.0);
      float warp = cos(f.x * 3.14159) * (0.55 + 0.45 * cos(f.y * 6.28318)), weft = cos(f.y * 3.14159) * (0.55 + 0.45 * cos(f.x * 6.28318));
      return mix(warp, weft, over) * (0.8 + 0.4 * h21(id * (over > 0.5 ? vec2(0.0, 1.0) : vec2(1.0, 0.0))));
    }
    float ink(vec2 p){
      vec2 q = (p - uCapBox.xy) / uCapBox.zw;
      if (q.x < 0.0 || q.x > 1.0 || q.y < 0.0 || q.y > 1.0) return 0.0;
      float wipe = smoothstep(0.0, 5.0, uCapShow - (p.x - uCapBox.x) - 14.0 * h21(vec2(floor(p.y / 3.0), 7.0)));
      return texture2D(uCap, vec2(q.x, 1.0 - (uCapLine.x + 1.0 - q.y) / uCapLine.y)).r * wipe * uCapAlpha;
    }
    float thickness(vec2 o){ vec4 s = texture2D(tex, vUv + o / res); return 0.25 * lum(s.rgb) + 0.8 * (s.a - 0.5); }
    void main(){
      vec2 p = vUv * res; vec3 c = texture2D(tex, vUv).rgb;
      float edge = min(min(p.x, res.x - p.x), min(p.y, res.y - p.y));
      float painted = smoothstep(0.0, 3.0, edge - 13.0 - uClose - 17.0 * vnoise(p * vec2(0.012, 0.11)) - (7.0 + 0.25 * uClose) * vnoise(p * 0.07));
      float corner = length(max(p - (uCapPatch - 30.0), 0.0)) - 30.0 + 9.0 * vnoise(p * vec2(0.05, 0.012)) + 6.0 * vnoise(p * 0.09);
      painted *= smoothstep(0.0, 3.0, corner);
      float k = ink(p), body = max(painted * smoothstep(0.04, 0.8, lum(c)), k);
      vec2 g = vec2(thickness(vec2(1.5, 0.0)) - thickness(vec2(-1.5, 0.0)), thickness(vec2(0.0, 1.5)) - thickness(vec2(0.0, -1.5))) * painted;
      g += vec2(ink(p + vec2(1.5, 0.0)) - ink(p - vec2(1.5, 0.0)), ink(p + vec2(0.0, 1.5)) - ink(p - vec2(0.0, 1.5))) * 0.22;
      vec2 gw = vec2(weave(p + vec2(0.8, 0.0)) - weave(p - vec2(0.8, 0.0)), weave(p + vec2(0.0, 0.8)) - weave(p - vec2(0.0, 0.8)));
      vec3 n = normalize(vec3(-(g * 1.6 + gw * mix(0.3, 0.07, body)), 1.0));
      vec3 L = normalize(vec3(-0.5, 0.62, 0.6));
      float diff = dot(n, L) / L.z, spec = pow(max(dot(n, normalize(L + vec3(0.0, 0.0, 1.0))), 0.0), 48.0);
      c = mix(vec3(0.90, 0.86, 0.77) * (0.97 + 0.05 * vnoise(p * 0.02)), c, painted);
      c = mix(c, vec3(0.17, 0.11, 0.24) * (0.9 + 0.3 * vnoise(p * vec2(0.5, 0.08))), k);
      c = c * mix(1.0, diff, 0.5) + spec * 0.12 * body;
      c *= 1.0 - 0.07 * (1.0 - body) * (1.0 - weave(p));
      gl_FragColor = vec4(c, 1.0);
    }`;
  const CAP = { font: '700 76px "Caveat"', x: 52, y: 34, row: 108, width: 1200 };

  registerStyle({
    id: 'painted-saigon',
    name: 'Painted',
    family: 'Filters over 3D',
    topic: 'A queda de Saigon: helicóptero no telhado, tanque no portão do palácio, o presidente do Sul, armas no chão',
    duration: DURATION,
    fonts: [CAP.font],
    render: { samples: 24, shutter: 0.5, tone: 'neutral', exposure: 1.0, bloom: 0.5, bloomThreshold: 1.05, vignette: 0, grain: 0, saturation: 1.12, contrast: 1.04, fov: 34, far: 500, background: '#f0a878' },

    build(S) {
      const { THREE, K, scene, camera } = S;
      const V = (x, y, z) => new THREE.Vector3(x, y, z), lin = (hex) => new THREE.Color(hex);
      const rnd = K.rng(21), nz = K.noise(3);
      S.addFilter(BRUSH, { radius: { value: 9 } });

      // ---- legenda no canto de linho
      const words = lettering(), meas = document.createElement('canvas').getContext('2d'); meas.font = CAP.font;
      let capWidth = 0;
      BEATS.forEach((b, i) => {
        capWidth = Math.max(capWidth, meas.measureText(b.text).width);
        words.filter((w) => w.beat === i).forEach((w) => { const before = b.text.split(' ').slice(0, w.k).join(' ') + (w.k ? ' ' : ''); w.x0 = meas.measureText(before).width; w.x1 = w.x0 + meas.measureText(w.word).width; });
      });
      const capTex = K.canvasTex(CAP.width, CAP.row * BEATS.length, (ctx, w, h) => {
        ctx.fillStyle = '#000'; ctx.fillRect(0, 0, w, h); ctx.font = CAP.font; ctx.textBaseline = 'middle'; ctx.fillStyle = ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.5; ctx.lineJoin = 'round';
        BEATS.forEach((b, i) => { ctx.fillText(b.text, 8, CAP.row * (i + 0.52)); ctx.strokeText(b.text, 8, CAP.row * (i + 0.52)); });
      }, { data: true });
      const capU = { uCap: { value: capTex }, uCapBox: { value: new THREE.Vector4(CAP.x - 8, CAP.y, CAP.width, CAP.row) }, uCapLine: { value: new THREE.Vector2(0, BEATS.length) },
        uCapPatch: { value: new THREE.Vector2(CAP.x + capWidth + 44, CAP.y + CAP.row + 8) }, uCapShow: { value: 0 }, uCapAlpha: { value: 1 }, uClose: { value: 0 } };
      S.addFilter(SURFACE, capU);
      const caption = (t) => {
        let i = 0; while (i < BEATS.length - 1 && t >= BEATS[i + 1].at - 0.02) i++;
        let show = 0;
        for (const w of words) if (w.beat === i && t >= w.t0) show = Math.max(show, K.lerp(w.x0, w.x1 + 30, K.seg(t, w.t0, w.t0 + w.dur, K.ease.inOut)));
        capU.uCapLine.value.x = i; capU.uCapShow.value = show + 8;
        capU.uCapAlpha.value = i < BEATS.length - 1 ? 1 - K.seg(t, BEATS[i + 1].at - 0.2, BEATS[i + 1].at - 0.04) : 1;
        capU.uClose.value = 150 * K.seg(t, CLOSE[0], CLOSE[1], K.ease.inOut);
      };

      // ---- o mundo: a avenida corre em -z, do telhado (z ~ 12) até o portão (z = -14.3) e o palácio (fachada z = -24)
      const ROOF = { x0: -15, x1: -7, z0: 8, z1: 17, h: 7.5 };
      const PLAT = { x: -11, z: 12, w: 6.0, d: 3.6, top: 9.7 };
      const GATE_Z = -14.3, PAL_Z = -24, POD_H = 0.9;
      const MINH = [0, POD_H, -24.55];
      const SOLD_Z = -20.0, SOLD_X = [-1.65, -0.55, 0.55, 1.65];

      // ---- câmera: um plano contínuo. Telhado -> grua até a avenida ao lado do tanque -> portão -> porta do palácio -> soldados
      const leg1 = {
        pos: K.path([[0, [-1.4, 12.6, 24.5]], [3.4, [-1.0, 12.8, 23.8]], [4.9, [0.6, 13.4, 22.4]]]),
        aim: K.path([[0, [-10.6, 9.4, 12.6]], [3.4, [-10.4, 9.9, 12.4]], [4.9, [-5.0, 13.0, 9.6]]]),
      };
      const leg2 = {
        pos: K.path([[4.9, [0.6, 13.4, 22.4]], [6.3, [5.8, 4.6, 6.5]], [7.97, [5.0, 3.0, -3.5]], [9.6, [2.0, 3.4, -6.5]], [11.6, [1.2, 2.8, -10.5]], [12.9, [0.8, 2.4, -13.0]], [15, [0.7, 2.2, -14.0]]]),
        aim: K.path([[4.9, [-5.0, 13.0, 9.6]], [6.3, [0, 1.2, -8]], [7.97, [-0.5, 0.9, -14]], [9.6, [0, 3.2, -24]], [11.6, [0, 2.0, -24]], [12.9, [0, 1.35, -21.5]], [15, [0, 1.2, -21.5]]]),
      };
      const cam = { pos: (t) => (t < 4.9 ? leg1 : leg2).pos(t), aim: (t) => (t < 4.9 ? leg1 : leg2).aim(t) };

      // ---- estações das pinceladas (uma por parada)
      const STATIONS = {
        roof: { eye: [-2, 13, 30], aim: [-10.5, 9, 12.5], seen: 10 },
        avenue: { eye: [8, 5, 14], aim: [0, 1, -8], seen: 9 },
        gate: { eye: [5, 3, -2], aim: [0, 1, -14], seen: 7 },
        palace: { eye: [1, 4, -6], aim: [0, 3, -25], seen: 10 },
        steps: { eye: [0.6, 2, -12], aim: [0, 1.2, -22.5], seen: 4.5 },
      };
      const REF = {};
      for (const [name, s] of Object.entries(STATIONS)) {
        const d = Math.hypot(s.eye[0] - s.aim[0], s.eye[1] - s.aim[1], s.eye[2] - s.aim[2]);
        const c = new THREE.PerspectiveCamera(2 * Math.atan(Math.tan(17 * Math.PI / 180) * s.seen / d) * 180 / Math.PI, S.W / S.H, 0.1, 900);
        K.look(c, s.eye, s.aim); c.updateMatrixWorld();
        REF[name] = new THREE.Matrix4().multiplyMatrices(c.projectionMatrix, c.matrixWorldInverse);
      }
      const GROUND_REFS = [REF.avenue, REF.gate, REF.palace, REF.steps];

      function dabField(seed, flow) {
        const N = 1024, r = K.rng(seed), data = new Uint8Array(N * N * 4).fill(128), LEN = 84, WID = 22;
        for (let n = Math.round(N * N / (LEN * WID) * 3.4); n > 0; n--) {
          const cx = Math.floor(r() * N), cy = Math.floor(r() * N), len = LEN * r.range(0.55, 1.35), wid = WID * r.range(0.6, 1.25);
          const a = flow(cx / N, cy / N) + r.gauss() * 0.16, ca = Math.cos(a), sa = Math.sin(a), bend = r.range(-0.35, 0.35) / len;
          const tx = r() * 255, ty = r() * 255, tone = r() * 255, hairs = Math.max(3, Math.round(wid / 3.2)), ext = Math.ceil(len / 2 + wid);
          const from = [], to = [], ridge = [];
          for (let h = 0; h < hairs; h++) { from.push(-len / 2 + r() * len * 0.14); to.push(len / 2 - r() * len * 0.32); ridge.push(r.range(-0.3, 0.3)); }
          for (let dy = -ext; dy <= ext; dy++) for (let dx = -ext; dx <= ext; dx++) {
            const u = dx * ca + dy * sa, across = (-dx * sa + dy * ca - bend * u * u) / wid + 0.5;
            if (across < 0 || across >= 1) continue;
            const h = Math.floor(across * hairs);
            if (u < from[h] || u > to[h]) continue;
            const i = ((((cy + dy) % N) + N) % N * N + (((cx + dx) % N) + N) % N) * 4;
            data[i] = tx; data[i + 1] = ty; data[i + 2] = tone;
            data[i + 3] = 255 * K.clamp(0.5 + ridge[h] + 0.25 * Math.pow(Math.abs(across - 0.5) * 2, 3) - 0.15 * (u / len + 0.5));
          }
        }
        const tex = new THREE.DataTexture(data, N, N);
        tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.magFilter = THREE.LinearFilter; tex.minFilter = THREE.LinearMipmapLinearFilter; tex.generateMipmaps = true; tex.anisotropy = 8; tex.needsUpdate = true;
        return tex;
      }
      const DABS = {
        sweep: dabField(1, (u, v) => 0.3 * Math.sin(6.283 * (u + 2 * v))),
        upright: dabField(2, (u, v) => 1.45 + 0.35 * Math.sin(6.283 * (2 * u + v))),
      };
      const dabScale = (size) => new THREE.Vector2(S.W, S.H).multiplyScalar(0.5 / (1024 * size));
      const uTime = { value: 0 };

      // material de tinta (o mesmo do kit de referência, sem vento)
      const paint = (o = {}) => {
        const { a = '#ffffff', b = a, c = b, dabs = 'sweep', size = 1, tilt = 0.5, at = 'avenue', moving = false, blend = false, ...std } = o;
        const m = new THREE.MeshStandardMaterial(Object.assign({ roughness: 1, metalness: 0 }, std));
        const u = { uDabs: { value: DABS[dabs] }, uRef: { value: REF[at] }, uRefs: { value: GROUND_REFS }, uA: { value: lin(a) }, uB: { value: lin(b) }, uC: { value: lin(c) }, uTilt: { value: tilt },
          uScale: { value: dabScale(size) }, uOff: { value: new THREE.Vector2(rnd(), rnd()) }, uTime };
        m.defines = {};
        if (moving) m.defines.DAB_BAKED = '';
        if (blend) m.defines.DAB_BLEND = '';
        m.onBeforeCompile = (sh) => {
          Object.assign(sh.uniforms, u);
          sh.vertexShader = sh.vertexShader.replace('#include <common>', `#include <common>
            uniform mat4 uRef, uRefs[4]; attribute vec3 dabClip; attribute vec4 dabMix; varying vec3 vDab, vDab1, vDab2, vDab3; varying vec4 vDabMix;`)
            .replace('#include <project_vertex>', `
              vec4 mvPosition = vec4(transformed, 1.0);
              #ifdef USE_INSTANCING
                mvPosition = instanceMatrix * mvPosition;
              #endif
              #if defined(DAB_BAKED)
                vDab = dabClip;
              #elif defined(DAB_BLEND)
                vec4 dW = modelMatrix * mvPosition;
                vDab = (uRefs[0] * dW).xyw; vDab1 = (uRefs[1] * dW).xyw; vDab2 = (uRefs[2] * dW).xyw; vDab3 = (uRefs[3] * dW).xyw; vDabMix = dabMix;
              #else
                vDab = (uRef * modelMatrix * mvPosition).xyw;
              #endif
              mvPosition = modelViewMatrix * mvPosition;
              gl_Position = projectionMatrix * mvPosition;`);
          sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform sampler2D uDabs; uniform vec2 uScale, uOff; uniform vec3 uA, uB, uC; uniform float uTilt; varying vec3 vDab, vDab1, vDab2, vDab3; varying vec4 vDabMix;')
            .replace('#include <map_fragment>', `
              #ifdef DAB_BLEND
                vec4 dab = vDabMix.x * texture2D(uDabs, vDab.xy / vDab.z * uScale + uOff) + vDabMix.y * texture2D(uDabs, vDab1.xy / vDab1.z * uScale + uOff + 0.31)
                  + vDabMix.z * texture2D(uDabs, vDab2.xy / vDab2.z * uScale + uOff + 0.57) + vDabMix.w * texture2D(uDabs, vDab3.xy / vDab3.z * uScale + uOff + 0.83);
              #else
                vec4 dab = texture2D(uDabs, vDab.xy / vDab.z * uScale + uOff);
              #endif
              vec3 dabCol = mix(uA, uB, smoothstep(0.1, 0.9, dab.b));
              dabCol = mix(dabCol, uC, step(0.86, fract(dab.b * 5.3 + dab.r * 3.1)));
              diffuseColor.rgb *= dabCol * (1.0 + (dab.a - 0.5) * 0.4);`)
            .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\nnormal = normalize(normal + vec3(dab.rg - 0.5, 0.0) * uTilt);')
            .replace('#include <fog_fragment>', '#include <fog_fragment>\ngl_FragColor.rgb *= 1.0 + (dab.b - 0.5) * 0.3 + (dab.a - 0.5) * 0.14;');
        };
        return m;
      };
      const bake = (obj, at) => {
        obj.updateWorldMatrix(true, true);
        obj.traverse((m) => {
          if (!m.isMesh) return;
          const g = (m.geometry = m.geometry.clone()), p = g.attributes.position, out = new Float32Array(p.count * 3), v = new THREE.Vector4();
          for (let i = 0; i < p.count; i++) { v.set(p.getX(i), p.getY(i), p.getZ(i), 1).applyMatrix4(m.matrixWorld).applyMatrix4(REF[at]); out.set([v.x, v.y, v.w], i * 3); }
          g.setAttribute('dabClip', new THREE.BufferAttribute(out, 3));
        });
        return obj;
      };
      const add = (geo, mat, pos = [0, 0, 0], o = {}) => {
        const m = new THREE.Mesh(geo, mat); m.position.set(pos[0], pos[1], pos[2]);
        if (o.rot) m.rotation.set(o.rot[0], o.rot[1], o.rot[2]);
        if (o.scale) m.scale.set(o.scale[0], o.scale[1], o.scale[2]);
        m.castShadow = o.cast !== false; m.receiveShadow = true; (o.parent || scene).add(m); return m;
      };
      const group = (pos, parent = scene, yaw = 0) => { const g = new THREE.Group(); g.position.set(pos[0], pos[1], pos[2]); g.rotation.y = yaw; parent.add(g); return g; };
      const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
      const boxAt = (x0, x1, y0, y1, z0, z1, mat, o = {}) => add(box(x1 - x0, y1 - y0, z1 - z0), mat, [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2], o);

      // ---- luz: sol baixo atrás e à esquerda do palácio, céu azul nas sombras, lâmpadas quentes onde o olho deve ir
      const sunDir = (el, az) => V(-Math.sin(az) * Math.cos(el), Math.sin(el), -Math.cos(az) * Math.cos(el));
      const lightElev = K.track([[0, 0.34], [DURATION, 0.3, 'linear']]);
      K.env(S, { top: '#3f72c0', horizon: '#c9a0b4', bottom: '#3a4a2a', intensity: 0.95 });
      const sun = K.sun(S, { color: '#ffc27c', power: 5.4, size: 32, soft: 1.0, mapSize: 4096, far: 160, normalBias: 0.06 });
      const bounce = new THREE.DirectionalLight('#ff9a6a', 0.7); bounce.position.set(-6, -10, -8); scene.add(bounce);
      const fill = new THREE.DirectionalLight('#9fb4ff', 0.3); fill.position.set(4, 6, 10); scene.add(fill);   // céu frio vindo do lado da câmera: as fachadas na sombra ficam azul-violeta, não pretas
      scene.fog = new THREE.FogExp2('#d9a59e', 0.0085);
      const lampLight = (parent, pos, power, reach) => { const l = new THREE.PointLight('#ffa23c', power, reach, 2); l.position.set(pos[0], pos[1], pos[2]); parent.add(l); return l; };

      // ---- céu pintado (do kit de referência)
      const SKY = `
        uniform vec3 uSun; uniform float uDusk, uTime;
        float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
        float vnoise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y); }
        float fbm(vec2 p){ float s = 0.0, a = 0.5; for (int i = 0; i < 4; i++) { s += a * vnoise(p); p = p * 2.03 + 17.0; a *= 0.5; } return s; }
        vec3 skyColor(vec3 d){
          float y = clamp(d.y, 0.0, 1.0), s = max(dot(d, uSun), 0.0);
          vec3 c = mix(vec3(1.0, 0.52, 0.20), vec3(0.93, 0.58, 0.42), smoothstep(0.0, 0.07, y));
          c = mix(c, vec3(0.17, 0.28, 0.44), smoothstep(0.04, 0.14, y));
          c = mix(c, vec3(0.035, 0.09, 0.25), smoothstep(0.11, 0.30, y));
          c *= 1.0 - 0.18 * uDusk;
          vec3 off = d - uSun;
          c += vec3(1.0, 0.46, 0.14) * exp(-dot(off.xz, off.xz) * 3.5 - off.y * off.y * 60.0) * 0.8 + vec3(1.0, 0.8, 0.45) * pow(s, 150.0);
          vec2 q = d.xz / (y + 0.1) * vec2(0.5, 1.7) + vec2(uTime * 0.035, 0.0);
          float body = fbm(q), toSun = fbm(q + normalize(uSun.xz) * vec2(0.14, 0.45));
          float cover = smoothstep(0.47, 0.62, body) * smoothstep(0.015, 0.05, y) * mix(0.12, 1.0, smoothstep(0.16, 0.09, y));
          vec3 cloud = mix(vec3(0.30, 0.24, 0.42), vec3(1.25, 0.60, 0.36), clamp(0.45 + (body - toSun) * 7.0, 0.0, 1.0)) + vec3(0.7, 0.35, 0.1) * pow(s, 5.0);
          c = mix(c, cloud, cover * 0.92);
          return c + vec3(9.0, 6.4, 3.0) * smoothstep(0.99962, 0.99975, s);
        }`;
      const SKY_VS = 'uniform mat4 uRef; varying vec3 vDab, vWorld; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vWorld = w.xyz; vec4 c = uRef * w; vDab = c.xyw; gl_Position = projectionMatrix * viewMatrix * w; }';
      const skyU = { uSun: { value: V(0, 0, -1) }, uDusk: { value: 0 }, uTime, uRef: { value: REF.palace }, uDabs: { value: DABS.sweep }, uScale: { value: dabScale(1) } };
      add(new THREE.SphereGeometry(400, 48, 24), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, uniforms: skyU, vertexShader: SKY_VS,
        fragmentShader: `uniform sampler2D uDabs; uniform vec2 uScale; varying vec3 vDab, vWorld; ${SKY}
          void main(){
            vec4 dab = texture2D(uDabs, vDab.xy / vDab.z * uScale / 2.1);
            vec3 c = skyColor(normalize(vWorld - cameraPosition));
            c *= 1.0 + (dab.b - 0.5) * 0.34 + (dab.a - 0.5) * 0.2; c += (dab.r - 0.5) * vec3(0.12, 0.0, -0.1) * (0.2 + c.g);
            gl_FragColor = vec4(c, 1.0);
          }` }), [0, 0, 0], { cast: false });

      // ---- o chão: avenida de asfalto, calçadas, gramado e pátio do palácio
      const C = { asphalt: lin('#5f5a66'), asphalt2: lin('#7a6f70'), walk: lin('#c4a986'), block: lin('#9a8268'), lawn: lin('#4c7a30'), lawn2: lin('#7a9a3a'), pave: lin('#d3c2a2'), roofTop: lin('#a98f78') };
      const groundColor = (x, z, out) => {
        const n = nz.fbm(x * 0.25, z * 0.25, 2, 3), ax = Math.abs(x);
        out.copy(C.block);
        if (z > GATE_Z) {
          if (ax < 7.4) out.copy(C.walk);
          if (ax < 5) out.copy(C.asphalt).lerp(C.asphalt2, K.smooth(-0.2, 0.4, n));
        } else if (z > -46 && ax < 26) {
          out.copy(C.lawn).lerp(C.lawn2, K.smooth(-0.25, 0.35, n));
          if (ax < 3.4 && z > -21.8) out.copy(C.pave);                                 // allée do portão até a escada
          if (z < -19.6 && z > -21.9 && ax < 9) out.copy(C.pave);                     // pátio diante do pódio
        }
        return out;
      };
      {
        const NX = 300, NZ = 300, g = new THREE.PlaneGeometry(1, 1, NX, NZ), p = g.attributes.position, uv = g.attributes.uv, col = new Float32Array(p.count * 3), mix = new Float32Array(p.count * 4), c = new THREE.Color();
        for (let i = 0; i < p.count; i++) {
          const x = -40 + 80 * uv.getX(i), z = 30 - 85 * (1 - uv.getY(i));
          p.setXYZ(i, x, 0, z); groundColor(x, z, c); col.set([c.r, c.g, c.b], i * 3);
          const av = K.smooth(-11, -5, z), gt = (1 - av) * (1 - K.smooth(-15, -18, z)), rest = 1 - av - gt, st = rest * K.smooth(9, 4, Math.abs(x)) * K.smooth(-28, -21, z);
          mix.set([av, gt, rest - st, st], i * 4);
        }
        g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.setAttribute('dabMix', new THREE.BufferAttribute(mix, 4)); g.computeVertexNormals();
        add(g, paint({ a: '#aeb9d6', b: '#fff2c4', vertexColors: true, size: 1.1, tilt: 0.22, blend: true }), [0, 0, 0], { cast: false });
        add(new THREE.PlaneGeometry(900, 900), paint({ a: '#8a7a6a', b: '#b39a7e', size: 1.4, tilt: 0.2, at: 'palace' }), [0, -0.03, 0], { rot: [-Math.PI / 2, 0, 0], cast: false });
      }

      // ---- a cidade: casas coloniais dos dois lados da avenida, venezianas grandes, tamarindeiros
      const WALLS = [['#c98f4a', '#efc07a'], ['#d8c49e', '#f6ead0'], ['#d4b45c', '#f2dc8a'], ['#c87a5a', '#eaa47c'], ['#cfc6b4', '#f1ece0']];
      const shutterSpots = [];
      const house = (x0, x1, z0, z1, h, k, at, faceX) => {
        const [a, b] = WALLS[k % WALLS.length];
        boxAt(x0, x1, 0, h, z0, z1, paint({ a, b, dabs: 'upright', size: 0.8, tilt: 0.35, at }));
        boxAt(x0 - 0.15, x1 + 0.15, h, h + 0.3, z0 - 0.15, z1 + 0.15, paint({ a: '#8a5a44', b: '#b88a64', size: 0.6, at }));   // cornija
        for (let y = 1.4; y < h - 0.8; y += 2.0) for (let z = z0 + 0.9; z < z1 - 0.6; z += 1.5) shutterSpots.push([faceX, y, z]);
      };
      {
        const r = K.rng(9);
        for (const side of [-1, 1]) {
          let z = 22;
          let k = side > 0 ? 1 : 0;
          while (z > -12.5) {
            const w = r.range(3.6, 5.4), h = r.range(4.5, 8.5), z1 = z, z0 = Math.max(-13, z - w);
            const skip = side < 0 && z0 < ROOF.z1 + 0.4 && z1 > ROOF.z0 - 0.4;
            if (!skip && !(side < 0 && z0 > 17)) {
              const xi = 7.6 * side, xo = (7.6 + r.range(6, 9)) * side;
              house(Math.min(xi, xo), Math.max(xi, xo), z0, z1 - 0.15, h, k, 'avenue', xi + 0.04 * side * -1);
            }
            z = z0 - 0.15; k++;
          }
        }
        // o prédio do telhado
        const rb = paint({ a: '#d0c6b2', b: '#f4ecdc', dabs: 'upright', size: 0.8, tilt: 0.35, at: 'roof' });
        boxAt(ROOF.x0, ROOF.x1, 0, ROOF.h, ROOF.z0, ROOF.z1, rb);
        const parapet = paint({ a: '#a8988a', b: '#d6cab8', size: 0.6, at: 'roof' });
        boxAt(ROOF.x0, ROOF.x1, ROOF.h, ROOF.h + 0.35, ROOF.z1 - 0.2, ROOF.z1, parapet);
        boxAt(ROOF.x1 - 0.2, ROOF.x1, ROOF.h, ROOF.h + 0.35, ROOF.z0, ROOF.z1, parapet);
        boxAt(ROOF.x0, ROOF.x0 + 0.2, ROOF.h, ROOF.h + 0.35, ROOF.z0, ROOF.z1, parapet);
        boxAt(ROOF.x0 + 0.05, ROOF.x1 - 0.05, ROOF.h - 0.02, ROOF.h + 0.02, ROOF.z0 + 0.05, ROOF.z1 - 0.05, paint({ a: '#9a8270', b: '#c4ae94', size: 0.7, at: 'roof' }), { cast: false });
        for (let y = 1.4; y < ROOF.h - 0.8; y += 2.0) { for (let z = ROOF.z0 + 0.9; z < ROOF.z1 - 0.6; z += 1.5) shutterSpots.push([ROOF.x1 + 0.04, y, z]); }
        // a plataforma no telhado (casa de máquinas) com a escada
        const plat = paint({ a: '#b8ab9a', b: '#e6dccb', dabs: 'upright', size: 0.6, tilt: 0.4, at: 'roof' });
        boxAt(PLAT.x - PLAT.w / 2, PLAT.x + PLAT.w / 2, ROOF.h, PLAT.top, PLAT.z - PLAT.d / 2, PLAT.z + PLAT.d / 2, plat);
        const steel = paint({ a: '#2e2a2c', b: '#5a4a44', size: 0.4, at: 'roof' });
        for (const dx of [-0.32, 0.32]) boxAt(-9.6 + dx - 0.05, -9.6 + dx + 0.05, ROOF.h, PLAT.top + 0.9, 13.86, 13.98, steel);   // trilhos da escada, passando da borda
        for (let y = ROOF.h + 0.3; y < PLAT.top + 0.1; y += 0.34) boxAt(-9.95, -9.25, y - 0.045, y + 0.045, 13.84, 13.96, steel, { cast: false });
      }
      {
        const sh = new THREE.InstancedMesh(box(0.08, 1.1, 0.7), paint({ a: '#284a44', b: '#4f7a5e', c: '#1e2e30', dabs: 'upright', size: 0.5, at: 'avenue' }), shutterSpots.length);
        shutterSpots.forEach(([x, y, z], i) => K.place(sh, i, [x, y, z]));
        sh.castShadow = sh.receiveShadow = true; scene.add(sh);
      }
      // árvores: bolhas, o pincel faz as folhas
      const leaf = paint({ a: '#1d4a3c', b: '#5d8f2e', c: '#c9862e', dabs: 'upright', size: 0.6, tilt: 0.7, flatShading: true });
      const bark = paint({ a: '#4a2f2a', b: '#7a4a32', dabs: 'upright', size: 0.5 });
      const blob = new THREE.IcosahedronGeometry(1, 1);
      const tree = (x, z, s) => {
        add(new THREE.CylinderGeometry(0.1 * s, 0.16 * s, 2.4 * s, 6), bark, [x, 1.2 * s, z]);
        for (const [ox, oy, oz, rr] of [[0, 2.9, 0, 1.25], [-0.8, 2.5, 0.3, 0.9], [0.8, 2.6, -0.2, 0.95], [0.1, 3.5, 0.1, 0.8]]) add(blob, leaf, [x + ox * s, oy * s, z + oz * s], { scale: [rr * s, rr * s * 0.8, rr * s], rot: [ox, oy * 3, oz] });
      };
      for (let z = 4; z > -12; z -= 5.2) tree(-6.3, z, 0.9);
      for (const [x, z, s] of [[-12, -18, 1.3], [-17, -24, 1.4], [12, -17.5, 1.3], [17, -23, 1.5], [-21, -16, 1.2], [21, -16, 1.2]]) tree(x, z, s);
      // horizonte da cidade, longe, na névoa
      {
        const r = K.rng(12), far = new THREE.InstancedMesh(box(1, 1, 1), paint({ a: '#8a7e8e', b: '#c8b0a6', dabs: 'upright', size: 1.0, at: 'palace' }), 160);
        for (let i = 0; i < far.count; i++) {
          let x, z; do { x = r.range(-90, 90); z = r.range(-110, 70); } while ((Math.abs(x) < 30 && z > -55) || (z > -55 && Math.hypot(x + 11, z - 12) < 22 && x < 0));
          const w = r.range(4, 12), h = r.range(4, 16);
          K.place(far, i, [x, h / 2, z], [0, r.range(-0.3, 0.3), 0], [w, h, r.range(4, 10)]);
        }
        far.castShadow = far.receiveShadow = true; scene.add(far);
      }

      // ---- PARADA 1: o helicóptero (CH-46, dois rotores em tandem, verde-oliva) no topo da plataforma
      const olive = (o = {}) => paint(Object.assign({ a: '#4a5428', b: '#636a38', c: '#555d32', dabs: 'sweep', size: 0.55, tilt: 0.4, at: 'roof', moving: true }, o));
      const heli = group([PLAT.x, PLAT.top, PLAT.z]);
      const hull = olive();
      add(K.roundedBox(5.4, 1.4, 1.35, 0.5), hull, [0, 1.05, 0], { parent: heli });
      add(new THREE.SphereGeometry(1, 16, 10), hull, [2.6, 1.0, 0], { parent: heli, scale: [0.75, 0.66, 0.66] });
      add(K.roundedBox(1.0, 0.5, 1.15, 0.18), paint({ a: '#20283a', b: '#4a5a70', size: 0.4, at: 'roof', moving: true, emissive: '#ffb070', emissiveIntensity: 0.12 }), [2.45, 1.48, 0], { parent: heli });   // vidros da cabine
      add(K.roundedBox(1.5, 1.0, 0.8, 0.3), hull, [-2.05, 2.0, 0], { parent: heli });            // pilone traseiro alto
      add(K.roundedBox(0.9, 0.35, 0.6, 0.15), hull, [2.0, 1.85, 0], { parent: heli });
      for (const s of [-1, 1]) add(K.roundedBox(1.7, 0.42, 0.36, 0.15), hull, [-0.4, 0.5, 0.82 * s], { parent: heli });   // patrocinadores (sponsons) das rodas
      const tyre = paint({ a: '#1c1a1c', b: '#3a3434', size: 0.4, at: 'roof', moving: true });
      for (const [x, z] of [[-0.4, 0.82], [-0.4, -0.82], [2.1, 0.4], [2.1, -0.4]]) add(new THREE.CylinderGeometry(0.2, 0.2, 0.16, 12), tyre, [x, 0.2, z], { parent: heli, rot: [Math.PI / 2, 0, 0] });
      add(box(0.9, 0.95, 0.06), paint({ a: '#151418', b: '#2a2422', size: 0.4, at: 'roof', moving: true, emissive: '#ff9a40', emissiveIntensity: 0.05 }), [1.15, 0.95, 0.69], { parent: heli, cast: false });   // porta aberta, voltada para a fila
      const hubMat = paint({ a: '#2a2a22', b: '#4a4a3a', size: 0.4, at: 'roof', moving: true });
      const rotors = [[2.05, 2.2, 1], [-2.15, 2.65, -1]].map(([x, y, dir]) => {
        add(new THREE.CylinderGeometry(0.12, 0.16, 0.35, 8), hubMat, [x, y - 0.12, 0], { parent: heli });
        const r = group([x, y, 0], heli);
        for (let k = 0; k < 3; k++) add(box(2.6, 0.05, 0.24), hubMat, [1.3 * Math.cos(k * 2.094), 0, -1.3 * Math.sin(k * 2.094)], { parent: r, rot: [0, k * 2.094, 0] });
        return { r, dir };
      });
      bake(heli, 'roof');

      // a fila de pessoas: andam pelo telhado, sobem a escada e entram pela porta; quem não chega antes da decolagem fica
      const PATH = [[-14.4, ROOF.h, 16.5], [-8.4, ROOF.h, 16.5], [-9.6, ROOF.h, 14.12], [-9.6, PLAT.top, 14.12], [-9.6, PLAT.top, 13.3], [-10.0, PLAT.top, 12.85]];
      const segLen = PATH.slice(1).map((p, i) => Math.hypot(p[0] - PATH[i][0], p[1] - PATH[i][1], p[2] - PATH[i][2]));
      const pathLen = segLen.reduce((a, b) => a + b, 0);
      const along = (s) => {
        s = K.clamp(s, 0, pathLen);
        for (let i = 0; i < segLen.length; i++) { if (s <= segLen[i] || i === segLen.length - 1) { const u = K.clamp(s / segLen[i]); return [K.lerp(PATH[i][0], PATH[i + 1][0], u), K.lerp(PATH[i][1], PATH[i + 1][1], u), K.lerp(PATH[i][2], PATH[i + 1][2], u), i]; } s -= segLen[i]; }
      };
      const SPEED = 1.6, CLIMB_TOP = segLen[0] + segLen[1] + segLen[2];
      const CLOTHES = [['#e8e0d0', '#fff8ea'], ['#3a4a6a', '#5a6a8a'], ['#b04a3a', '#d06a4a'], ['#e0d6c0', '#f8f0e0'], ['#4a3a32', '#6a5a4a'], ['#7a8aa0', '#a0b0c8'], ['#d8c8a0', '#f0e4c0']];
      const people = CLOTHES.map(([a, b], i) => {
        const g = group([0, 0, 0]);
        add(new THREE.CapsuleGeometry(0.15, 0.32, 4, 8), paint({ a, b, dabs: 'upright', size: 0.4, at: 'roof', moving: true }), [0, 0.32, 0], { parent: g });
        add(new THREE.SphereGeometry(0.11, 10, 8), paint({ a: '#3a2a22', b: '#6a4a3a', size: 0.35, at: 'roof', moving: true }), [0, 0.7, 0], { parent: g });
        bake(g, 'roof');
        const s0 = 10.2 - i * 0.8, board = (pathLen - s0) / SPEED;
        return { g, s0, boards: board < BOARD_END, stopAt: CLIMB_TOP + 0.55 - Math.max(0, i - 4) * 0.0, idx: i };
      });

      // ---- PARADA 2: o tanque (T-54, verde) e o portão do palácio
      const tankGreen = (o = {}) => paint(Object.assign({ a: '#4e6030', b: '#7a8a46', c: '#40502a', dabs: 'sweep', size: 0.5, tilt: 0.45, at: 'avenue', moving: true }, o));
      const tank = group([0, 0, 0]);
      const tg = tankGreen(), dark = paint({ a: '#2e3026', b: '#4a4a3c', size: 0.4, at: 'avenue', moving: true });
      add(box(2.7, 0.42, 1.25), tg, [0, 0.55, 0], { parent: tank });
      add(box(0.7, 0.36, 1.2), tg, [1.38, 0.5, 0], { parent: tank, rot: [0, 0, -0.55] });     // glacis inclinado
      for (const s of [-1, 1]) {
        add(K.roundedBox(2.95, 0.55, 0.36, 0.2), dark, [0, 0.3, 0.68 * s], { parent: tank });   // esteiras
        add(box(2.8, 0.05, 0.42), tg, [0, 0.6, 0.68 * s], { parent: tank });                    // para-lamas
      }
      const wheels = [];
      for (const s of [-1, 1]) for (let i = 0; i < 5; i++) { const w = add(new THREE.CylinderGeometry(0.22, 0.22, 0.08, 12), tankGreen({ a: '#2e3a20', b: '#566a30' }), [-1.05 + i * 0.52, 0.27, 0.88 * s], { parent: tank, rot: [Math.PI / 2, 0, 0] }); wheels.push(w); }
      const turret = group([-0.15, 0.76, 0], tank);
      add(new THREE.SphereGeometry(1, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), tg, [0, 0, 0], { parent: turret, scale: [0.72, 0.42, 0.66] });
      add(new THREE.CylinderGeometry(0.16, 0.18, 0.12, 10), tg, [-0.1, 0.42, 0.18], { parent: turret });           // cúpula
      add(new THREE.CylinderGeometry(0.065, 0.075, 2.1, 10), tg, [1.65, 0.2, 0], { parent: turret, rot: [0, 0, -Math.PI / 2] });   // canhão
      add(new THREE.CylinderGeometry(0.1, 0.1, 0.22, 10), tg, [1.75, 0.2, 0], { parent: turret, rot: [0, 0, -Math.PI / 2] });       // evacuador de fumaça
      add(new THREE.CylinderGeometry(0.12, 0.12, 0.9, 10), dark, [-1.15, 0.72, 0.45], { parent: tank, rot: [0, 0, Math.PI / 2] });  // tambor de combustível atrás
      bake(tank, 'avenue');
      // trajeto: entra na avenida, derruba o portão em "palácio" e para no gramado, ao lado da alameda
      const tankZ = K.track([[TANK_IN, 1.5], [GATE_HIT, -12.95, 'linear'], [TANK_STOP, -17.2, K.ease.out]]);
      const tankX = K.track([[GATE_HIT, 0], [TANK_STOP, -3.4, 'inOut']]);
      const tankPose = (t) => {
        const z = tankZ(t), x = tankX(t), z2 = tankZ(t + 0.05), x2 = tankX(t + 0.05);
        const yaw = Math.abs(z2 - z) + Math.abs(x2 - x) > 1e-5 ? Math.atan2(-(z2 - z), x2 - x) : Math.atan2(-(tankZ(TANK_STOP) - tankZ(TANK_STOP - 0.05)), tankX(TANK_STOP) - tankX(TANK_STOP - 0.05));
        return { x, z, yaw };
      };
      // muro, pilares e as duas folhas do portão de ferro
      const iron = paint({ a: '#1c201e', b: '#3a3e36', size: 0.4, at: 'gate', moving: true });
      const pillar = paint({ a: '#c8bca8', b: '#f0e6d2', dabs: 'upright', size: 0.5, at: 'gate' });
      for (const s of [-1, 1]) {
        boxAt(3.05 * s - 0.35, 3.05 * s + 0.35, 0, 2.6, GATE_Z - 0.35, GATE_Z + 0.35, pillar);
        const xa = 3.4 * s, xb = 26 * s;
        boxAt(Math.min(xa, xb), Math.max(xa, xb), 0, 0.7, GATE_Z - 0.18, GATE_Z + 0.18, pillar);
        const fence = new THREE.InstancedMesh(box(0.1, 1.2, 0.1), paint({ a: '#1c201e', b: '#3a3e36', size: 0.4, at: 'gate' }), 52);
        for (let i = 0; i < fence.count; i++) K.place(fence, i, [(3.8 + i * 0.43) * s, 1.3, GATE_Z]);
        fence.castShadow = fence.receiveShadow = true; scene.add(fence);
        boxAt(Math.min(xa, xb), Math.max(xa, xb), 1.85, 1.95, GATE_Z - 0.06, GATE_Z + 0.06, paint({ a: '#1c201e', b: '#3a3e36', size: 0.4, at: 'gate' }));
      }
      const leafGate = (s) => {           // dobradiça no pilar; a folha vai até o centro
        const hinge = group([2.72 * s, 0.05, GATE_Z]);
        const L = 2.72, dir = -s;
        for (const y of [0.12, 1.0, 1.95]) add(box(L, 0.1, 0.1), iron, [dir * L / 2, y, 0], { parent: hinge });
        for (let x = 0.12; x < L; x += 0.34) add(box(0.09, 2.0, 0.09), iron, [dir * x, 1.02, 0], { parent: hinge });
        bake(hinge, 'gate');
        return hinge;
      };
      const gateL = leafGate(-1), gateR = leafGate(1);
      // poeira do impacto
      const puffTex = K.canvasTex(128, 128, (ctx) => { const g = ctx.createRadialGradient(64, 64, 2, 64, 64, 62); g.addColorStop(0, 'rgba(255,255,255,0.9)'); g.addColorStop(0.35, 'rgba(255,255,255,0.5)'); g.addColorStop(0.7, 'rgba(255,255,255,0.15)'); g.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, 128, 128); });
      const dust = Array.from({ length: 22 }, (_, i) => {
        const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: puffTex, color: '#e8d2b4', transparent: true, depthWrite: false })); scene.add(s);
        const a = K.hash(i, 5) * Math.PI;
        return { s, born: GATE_HIT + 0.08 * K.hash(i, 7), dir: V(Math.cos(a) * 1.6, 0.3 + 0.8 * K.hash(i, 6), 0.4 - 0.9 * K.hash(i, 8)), size: 0.5 + 0.6 * K.hash(i, 9) };
      });

      // ---- PARADA 3: o palácio (modernista, 1966): pódio, pilotis, fachada de aletas verticais, laje de cobertura
      const conc = (at, o = {}) => paint(Object.assign({ a: '#c4b8a8', b: '#f4ecdc', c: '#e6c8a0', dabs: 'upright', size: 0.7, tilt: 0.35, at }, o));
      boxAt(-14, 14, 0, POD_H, PAL_Z - 9, -21.9, conc('palace', { size: 0.8 }));                                          // pódio
      for (let i = 0; i < 4; i++) boxAt(-3.2, 3.2, 0, POD_H * (1 - i / 4), -21.9, -21.9 + 0.32 * (4 - i), conc('steps', { a: '#b8ac9a', b: '#e8dece' }));   // escadaria
      boxAt(-11.5, 11.5, POD_H, 3.3, -32, PAL_Z - 0.9, conc('palace', { a: '#8a7e84', b: '#b8aaa4' }));                   // térreo recuado, na sombra
      boxAt(-12.2, 12.2, 3.3, 7.4, -32, PAL_Z, conc('palace'));                                                            // andares de cima
      boxAt(-12.9, 12.9, 7.4, 7.85, -32.6, PAL_Z + 0.6, conc('palace', { a: '#d6cab8', b: '#fff6e6' }));                  // laje da cobertura
      boxAt(-12.9, 12.9, 3.1, 3.4, -32.6, PAL_Z + 0.6, conc('palace', { a: '#d6cab8', b: '#fff6e6' }));                   // laje do térreo
      boxAt(-4, 4, 7.85, 9.0, -30, -26, conc('palace'));                                                                    // pavilhão no teto
      {
        const fins = new THREE.InstancedMesh(box(0.3, 3.7, 0.5), conc('palace', { a: '#d0c4b2', b: '#fffaf0' }), 31);
        for (let i = 0; i < fins.count; i++) K.place(fins, i, [-11.25 + i * 0.75, 5.25, PAL_Z + 0.3]);
        fins.castShadow = fins.receiveShadow = true; scene.add(fins);
        for (const x of [-9, -6, 6, 9]) add(new THREE.CylinderGeometry(0.32, 0.32, 2.2, 14), conc('palace'), [x, POD_H + 1.1, PAL_Z - 0.3]);
        for (const x of [-1.6, 1.6]) add(new THREE.CylinderGeometry(0.3, 0.3, 2.2, 14), conc('steps'), [x, POD_H + 1.1, PAL_Z - 0.3]);
      }
      // a porta acesa e a lâmpada que puxa o olho
      const doorGlow = new THREE.MeshStandardMaterial({ color: '#2a1a12', emissive: '#ffa53c', emissiveIntensity: 0.6, roughness: 1 });
      add(new THREE.PlaneGeometry(2.4, 2.0), doorGlow, [0, POD_H + 1.0, PAL_Z - 0.88], { cast: false });
      const doorLamp = lampLight(scene, [0, POD_H + 1.4, PAL_Z - 0.8], 1.5, 5);
      // o presidente: só uma silhueta escura contra a porta acesa
      const minh = group(MINH);
      const suit = paint({ a: '#141018', b: '#2a2230', size: 0.35, at: 'steps', moving: true });
      add(new THREE.CapsuleGeometry(0.17, 0.4, 4, 10), suit, [0, 0.4, 0], { parent: minh, scale: [1.15, 1, 0.8] });
      add(new THREE.SphereGeometry(0.115, 12, 10), suit, [0, 0.86, 0], { parent: minh });
      const arm = group([0.2, 0.68, 0], minh);
      add(new THREE.CapsuleGeometry(0.055, 0.36, 4, 8), suit, [0, -0.2, 0], { parent: arm });
      bake(minh, 'steps');

      // ---- PARADA 4: os soldados do Sul com os fuzis, diante da escadaria
      const soldiers = SOLD_X.map((x, i) => {
        const g = group([x, 0, SOLD_Z]);
        const body = group([0, 0, 0], g);
        add(new THREE.CapsuleGeometry(0.15, 0.32, 4, 10), paint({ a: '#3e4a2a', b: '#66704a', dabs: 'upright', size: 0.35, at: 'steps', moving: true }), [0, 0.33, 0], { parent: body });
        add(new THREE.SphereGeometry(0.1, 10, 8), paint({ a: '#5a3e2e', b: '#8a6448', size: 0.3, at: 'steps', moving: true }), [0, 0.7, 0], { parent: body });
        add(new THREE.SphereGeometry(0.15, 12, 6, 0, Math.PI * 2, 0, Math.PI / 2), paint({ a: '#2e3820', b: '#4e5a32', size: 0.3, at: 'steps', moving: true }), [0, 0.74, 0], { parent: body, scale: [1, 0.75, 1] });   // capacete
        const rifle = group([0.2, 0.42, 0.1], g);
        const rm = paint({ a: '#2a1e16', b: '#5a3a24', size: 0.3, at: 'steps', moving: true });
        add(box(0.06, 0.82, 0.06), rm, [0, 0, 0], { parent: rifle });
        add(box(0.07, 0.24, 0.1), rm, [0, -0.32, -0.03], { parent: rifle });
        bake(g, 'steps');
        return { g, body, rifle, x, i };
      });

      // ---- luzes de cada ato
      return {
        update(t) {
          uTime.value = t;
          sun.target.position.set(0, 0, -4); sun.position.copy(sun.target.position).addScaledVector(sunDir(lightElev(t), 2.1), 70);
          skyU.uSun.value.copy(sunDir(0.06, 1.2)); skyU.uDusk.value = t / DURATION * 0.5;

          // 1: rotores girando o tempo todo; decola em "evacuam", sobe, inclina o nariz e vai embora para a direita
          const up = K.seg(t, LIFT, LIFT + 2.2, K.ease.inOut), away = K.seg(t, LIFT + 0.5, LIFT + 3.2, K.ease.in);
          heli.position.set(PLAT.x + 9 * away, PLAT.top + 0.02 + 3.2 * up + 2.5 * away, PLAT.z - 3 * away);
          heli.rotation.set(0.04 * Math.sin(t * 2.3) * up, 0.25 * away, -0.22 * K.seg(t, LIFT + 0.3, LIFT + 1.6, K.ease.inOut) + 0.05 * K.spring(t - LIFT, 1.2, 0.5) * (1 - away));
          heli.visible = t < 7.5;
          for (const r of rotors) r.r.rotation.y = r.dir * ROTOR_W * t;
          for (const p of people) {
            const end = p.boards ? pathLen : p.stopAt;
            const s = Math.min(end, p.s0 + SPEED * t);
            const [x, y, z, seg] = along(s);
            const bob = seg === 2 ? 0 : 0.03 * Math.abs(Math.sin((p.s0 + SPEED * t) * 4.5)) * (s < end ? 1 : 0);
            p.g.position.set(x, y + bob, z);
            p.g.visible = !(p.boards && s >= pathLen - 0.05);
            p.g.rotation.y = seg === 0 ? Math.PI / 2 : seg === 1 ? 0.45 : 0;
          }

          // 2: o tanque avança e derruba o portão
          const tp = tankPose(t);
          tank.position.set(tp.x, 0, tp.z); tank.rotation.y = tp.yaw;
          const hit = t - GATE_HIT;
          tank.rotation.z = hit > 0 ? 0.05 * Math.exp(-hit * 5) * Math.sin(hit * 22) : 0;      // o tranco do impacto
          tank.visible = t > TANK_IN - 0.4;
          const roll = (TANK_IN < t ? Math.abs(tankZ(Math.max(TANK_IN, t)) - tankZ(TANK_IN)) + Math.abs(tankX(t)) : 0) / 0.22;
          for (const w of wheels) w.rotation.y = -roll;
          turret.rotation.y = -0.25 * K.seg(t, TANK_STOP - 0.3, TANK_STOP + 0.8, K.ease.inOut);   // vira a torre para o palácio
          const swing = hit > 0 ? K.spring(hit, 1.6, 0.55) : 0;
          gateR.rotation.y = 1.45 * swing;                                                       // a direita abre para dentro
          const fall = K.seg(t, GATE_HIT, GATE_HIT + 0.45, K.ease.in);
          gateL.rotation.set(-Math.PI / 2 * fall * 0.98, -0.25 * fall, 0);                       // a esquerda cai deitada no gramado
          gateL.position.y = 0.05 + 0.04 * fall;
          for (const q of dust) {
            const age = t - q.born; q.s.visible = age > 0 && age < 2.4;
            if (!q.s.visible) continue;
            const o = 1 - Math.exp(-3 * age);
            q.s.position.set(q.dir.x * o * 1.4, 0.3 + q.dir.y * o * 1.2 + 0.15 * age, GATE_Z - 0.3 + q.dir.z * o * 1.4);
            q.s.scale.setScalar(q.size * (0.6 + 1.4 * Math.pow(age, 0.6))); q.s.material.opacity = 0.45 * K.smooth(0, 0.08, age) * (1 - K.smooth(0.8, 2.4, age));
          }

          // 3: a luz da porta sobe; o presidente ergue o braço em "manda"
          const lamp = 0.6 + 1.0 * K.smooth(DOOR_LAMP, DOOR_LAMP + 1.0, t);
          doorGlow.emissiveIntensity = 1.2 * lamp; doorLamp.intensity = 2.6 * lamp;
          arm.rotation.x = -1.25 * K.spring(t - ORDER, 1.8, 0.7) * (1 - K.seg(t, 14.4, 14.9, K.ease.inOut) * 0.6);

          // 4: cada soldado se curva, deixa o fuzil no chão e se levanta de mãos vazias
          for (const s of soldiers) {
            const t0 = LAY[s.i], bend = K.seg(t, t0, t0 + LAY_HIT, K.ease.inOut) * (1 - K.seg(t, t0 + LAY_HIT + 0.1, t0 + LAY_HIT + 0.55, K.ease.inOut));
            s.body.rotation.x = 0.55 * bend;
            const d = K.seg(t, t0, t0 + LAY_HIT, K.ease.in);
            s.rifle.position.set(0.2 - 0.05 * d, K.lerp(0.42, 0.04, d), K.lerp(0.1, 0.42, d));
            s.rifle.rotation.set(K.lerp(0.12, Math.PI / 2, d), 0, K.lerp(0.15, 0.35 * (s.i % 2 ? 1 : -1), d));
            const tap = t - (t0 + LAY_HIT); if (tap > 0) s.rifle.position.y += 0.02 * Math.exp(-tap * 14) * Math.abs(Math.sin(tap * 40));
          }

          K.look(camera, cam.pos(t), cam.aim(t));
          caption(t);
        },
      };
    },

    sound(k) {
      // som da cidade num fim de tarde, os rotores, o motor e a lagarta do tanque, o portão, o pincel da legenda e o
      // metal dos fuzis no chão. A narração entra por cima na mixagem final.
      k.bed('room', 0, DURATION, { gain: 0.8 });
      k.music('pad', 0, DURATION, { bpm: 60, gain: 0.45, chords: [['D3', 'A3', 'C4', 'F4'], ['Bb2', 'F3', 'A3', 'D4'], ['C3', 'G3', 'Bb3', 'E4'], ['D3', 'A3', 'D4', 'F4']] });
      k.noise(0, { dur: DURATION, color: 'pink', filter: 'bandpass', f: 520, q: 0.7, gain: 0.025, a: 1.0, hold: DURATION - 2, bus: 'amb' });
      // rotores: batidas graves das pás (tandem: dois ritmos), mais fortes na decolagem, somem quando ele vai embora
      const bladeRate = 3 * ROTOR_W / (2 * Math.PI) / 2.4;
      for (const [off, pan] of [[0, -0.35], [0.037, -0.2]]) for (let t = off; t < 7.2; t += 1 / bladeRate) {
        const lvl = (0.55 + 0.6 * K.smooth(LIFT - 0.3, LIFT + 0.4, t)) * (1 - K.smooth(LIFT + 1.2, 6.8, t));
        if (lvl > 0.02) k.noise(t, { dur: 0.09, color: 'brown', filter: 'lowpass', f: 260, gain: 0.32 * lvl, a: 0.008, pan: pan + 0.5 * K.smooth(LIFT, 6.5, t) });
      }
      k.tone(0, { f: [[0, 2100], [LIFT, 2200], [LIFT + 1, 2600], [6.5, 2400]], type: 'sawtooth', dur: 6.8, gain: 0.01, a: 0.4, hold: 5.0, filter: 'bandpass', f2: 2400, q: 4, pan: -0.3 });   // turbina
      k.play('whoosh', LIFT - 0.05, { dur: 1.3, gain: 0.9, top: 1400, pan: -0.2 });
      // tanque: motor que cresce, lagarta batendo, o portão em "palácio"
      k.noise(TANK_IN - 0.6, { dur: 9.6, color: 'brown', filter: 'lowpass', f: [[0, 90], [1.5, 220], [3.4, 180], [9.6, 110]], gain: 0.42, a: 1.0, hold: 5.5, pan: 0.2 });
      k.tone(TANK_IN - 0.6, { f: [[0, 42], [2.0, 58], [3.5, 50], [9.6, 38]], type: 'sawtooth', dur: 9.6, gain: 0.03, a: 1.0, hold: 5.5, filter: 'lowpass', f2: 300, pan: 0.2 });
      for (let t = TANK_IN; t < TANK_STOP + 0.3; t += t < GATE_HIT ? 0.085 : 0.12) k.play('tock', t, { f: 360 + 40 * (Math.round(t * 50) % 3), gain: 0.16 * K.smooth(TANK_IN, TANK_IN + 0.7, t) * (1 - K.smooth(TANK_STOP - 0.4, TANK_STOP + 0.3, t)), pan: 0.25 });
      k.play('impact', GATE_HIT, { gain: 1.1, f: 90 });
      k.noise(GATE_HIT, { dur: 1.1, filter: 'bandpass', f: [[0, 3200], [1.1, 1400]], q: 6, gain: 0.22, a: 0.002, verb: 0.4 });       // ferro raspando
      for (const [dt, f] of [[0, 410], [0.03, 587], [0.09, 830]]) k.tone(GATE_HIT + dt, { f, type: 'triangle', dur: 1.2, gain: 0.05, a: 0.002, verb: 0.5 });
      k.play('thud', GATE_HIT + 0.45, { gain: 0.6, f: 110, pan: -0.2 });                                              // a folha cai no chão
      // legenda: cada palavra é uma puxada de pincel
      k.withMinor(() => { for (const w of lettering()) if (w.beat) k.play('stroke', w.t0, { dur: w.dur, material: 'brush', gain: 1.1, pan: -0.6 }); });
      k.play('count', 12.07, { gain: 0.8 }); k.play('count', 12.2, { gain: 0.8 });
      k.tone(12.1, { f: 'A4', dur: 1.2, gain: 0.04, verb: 0.5 });
      // os fuzis tocam o chão
      LAY.forEach((t0, i) => { const t = t0 + LAY_HIT; k.play('tock', t, { f: 520 + 60 * i, gain: 0.45, pan: -0.3 + 0.2 * i }); k.noise(t + 0.01, { dur: 0.12, filter: 'bandpass', f: 2600 + 300 * i, q: 3, gain: 0.08, pan: -0.3 + 0.2 * i }); });
      // fecho: um acorde grave que fica
      k.tone(14.55, { f: 'D3', dur: 1.6, gain: 0.07, a: 0.3, verb: 0.6 }); k.tone(14.55, { f: 'A3', dur: 1.6, gain: 0.04, a: 0.3, verb: 0.6 });
    },
  });
}
