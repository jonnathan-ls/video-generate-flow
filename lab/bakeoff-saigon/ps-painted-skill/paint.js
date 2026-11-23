// paint.js (window.PAINT): o look da skill estilo-painted sobre o motor studio/lowpoly.
//  - PAINT.material(mat): toques de tinta presos ao objeto (cor quebrada + normal inclinada), em coordenadas do objeto: não fervem.
//  - PAINT.filters(S): (1) Kuwahara anisotrópico, raio 9 px a 1080p (o pincel); (2) relevo da tinta, trama de linho, borda crua irregular
//    e canto de linho nu no alto à esquerda, onde o rótulo é escrito em tinta violeta (PAINT.ink, no overlay 2D).
// Tudo determinístico: só hash e ruído de posição, nada de Math.random.
(function () {
  const THREE = window.THREE;
  const NOISE = `
    float pH3(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
    float paintN(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
      return mix(mix(mix(pH3(i), pH3(i + vec3(1,0,0)), f.x), mix(pH3(i + vec3(0,1,0)), pH3(i + vec3(1,1,0)), f.x), f.y),
                 mix(mix(pH3(i + vec3(0,0,1)), pH3(i + vec3(1,0,1)), f.x), mix(pH3(i + vec3(0,1,1)), pH3(i + vec3(1,1,1)), f.x), f.y), f.z); }
    float paintDab(vec3 p){ return 0.6 * paintN(vec3(p.x * 0.8, p.y * 2.4, p.z * 0.8)) + 0.4 * paintN(p * 2.1 + 7.0); }`;

  const PAINT = {};
  PAINT.material = (mat) => {
    if (mat.userData.painted) return; mat.userData.painted = true;
    mat.onBeforeCompile = (sh) => {
      sh.vertexShader = 'varying vec3 vObjP;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n  vObjP = position;');
      sh.fragmentShader = 'varying vec3 vObjP;\n' + NOISE + '\n' + sh.fragmentShader
        .replace('#include <color_fragment>', `#include <color_fragment>
          float pb = paintDab(vObjP);
          diffuseColor.rgb *= 0.7 + 0.55 * pb;
          float hue = paintN(vObjP * 0.35 + 3.0);
          diffuseColor.rgb *= mix(vec3(0.92, 0.96, 1.1), vec3(1.1, 1.0, 0.86), hue);
          diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.07, 0.95, 1.10), smoothstep(0.62, 0.8, pb) * 0.6);`)
        .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
          normal = normalize(normal + 0.24 * vec3(paintN(vObjP * 1.7) - 0.5, paintN(vObjP * 1.7 + 11.0) - 0.5, 0.0));`);
    };
    mat.customProgramCacheKey = () => 'painted-dabs';
    mat.needsUpdate = true;
  };

  // canto de linho nu (em unidades de altura da tela, origem no alto à esquerda)
  const CORNER = { w: 0.66, h: 0.2 };

  PAINT.filters = (S) => {
    S.addFilter(`
      uniform float radius;
      float lum(vec3 c){ return dot(c, vec3(0.299, 0.587, 0.114)); }
      void main(){
        vec2 px = 1.0 / res; float r = radius * res.y / 1080.0;
        vec2 d = px * 3.0;
        float a = lum(texture2D(tex, vUv + vec2(-d.x,  d.y)).rgb), b = lum(texture2D(tex, vUv + vec2(0.0,  d.y)).rgb), c = lum(texture2D(tex, vUv + vec2(d.x,  d.y)).rgb);
        float e = lum(texture2D(tex, vUv + vec2(-d.x, 0.0)).rgb),                                                       f = lum(texture2D(tex, vUv + vec2(d.x, 0.0)).rgb);
        float g = lum(texture2D(tex, vUv + vec2(-d.x, -d.y)).rgb), h = lum(texture2D(tex, vUv + vec2(0.0, -d.y)).rgb), i = lum(texture2D(tex, vUv + vec2(d.x, -d.y)).rgb);
        float gx = (c + 2.0 * f + i) - (a + 2.0 * e + g), gy = (a + 2.0 * b + c) - (g + 2.0 * h + i);
        float mag = length(vec2(gx, gy));
        vec2 gn = mag > 1e-4 ? vec2(gx, gy) / mag : vec2(0.0, 1.0);
        vec2 tn = vec2(-gn.y, gn.x);                         // o toque corre ao longo da borda
        float an = clamp(mag * 8.0, 0.0, 1.1);
        vec2 sc = vec2(r * (1.0 + an), r / (1.0 + an));
        vec3 acc = vec3(0.0); float wsum = 0.0;
        vec3 c0 = texture2D(tex, vUv).rgb;
        for (int k = 0; k < 8; k++) {
          vec3 m = c0, s2 = c0 * c0; float n = 1.0;
          for (int j = 1; j <= 4; j++) for (int q = 0; q < 3; q++) {
            float ang = (float(k) + (float(q) + 0.5) / 3.0) * 0.7853982;
            vec2 o = vec2(cos(ang), sin(ang)) * (float(j) / 4.0) * sc;
            vec3 s = texture2D(tex, vUv + (tn * o.x + gn * o.y) * px).rgb;
            m += s; s2 += s * s; n += 1.0;
          }
          m /= n; vec3 v = abs(s2 / n - m * m);
          float sig = (v.r + v.g + v.b) * 40.0;
          float w = 1.0 / (1.0 + sig * sig * sig * sig);
          acc += m * w; wsum += w;
        }
        gl_FragColor = vec4(acc / wsum, 1.0);
      }`, { radius: { value: 9.0 } });

    S.addFilter(`
      uniform vec2 corner;
      float lum(vec3 c){ return dot(c, vec3(0.299, 0.587, 0.114)); }
      float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
      float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
        return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y); }
      void main(){
        vec2 px = 1.0 / res; float k = res.y / 1080.0;
        vec2 p = gl_FragCoord.xy / k;                          // pixels de 1080p
        vec3 c = texture2D(tex, vUv).rgb; float l = lum(c);
        // relevo da tinta: luz rasante do alto à esquerda
        vec2 d = px * 1.5 * k;
        float lx = lum(texture2D(tex, vUv + vec2(d.x, 0.0)).rgb) - lum(texture2D(tex, vUv - vec2(d.x, 0.0)).rgb);
        float ly = lum(texture2D(tex, vUv + vec2(0.0, d.y)).rgb) - lum(texture2D(tex, vUv - vec2(0.0, d.y)).rgb);
        c *= 1.0 + clamp((-lx + ly) * 1.4, -0.16, 0.16);
        // trama de linho
        float wx = sin(p.x * 1.6) * 0.5 + 0.5, wy = sin(p.y * 1.6) * 0.5 + 0.5;
        float cell = mod(floor(p.x / 3.9) + floor(p.y / 3.9), 2.0);
        float weave = mix(wx, wy, cell);
        float thread = 0.5 * vn(p * vec2(0.06, 1.1)) + 0.5 * vn(p * vec2(1.1, 0.06));
        float cloth = (weave - 0.5) * 0.06 + (thread - 0.5) * 0.05;
        c *= 1.0 + cloth * (1.3 - 0.7 * l);
        // borda crua irregular
        vec2 uvH = vec2(vUv.x * res.x / res.y, vUv.y);           // em alturas de tela
        float W = res.x / res.y;
        float edge = min(min(uvH.x, W - uvH.x), min(uvH.y, 1.0 - uvH.y));
        float wob = vn(p * 0.011) * 0.014 + vn(p * 0.05) * 0.005 + vn(p * 0.4) * 0.002;
        float paint = smoothstep(0.010, 0.016, edge - wob);
        // canto de linho nu no alto à esquerda (para o rótulo)
        vec2 q = vec2(uvH.x / corner.x, (1.0 - uvH.y) / corner.y);
        float blob = length(max(q, 0.0)) + wob * 9.0 + vn(p * 0.03) * 0.08;
        paint *= smoothstep(0.98, 1.06, blob);
        vec3 linen = vec3(0.90, 0.85, 0.76) * (1.0 + cloth * 1.6);
        c = mix(linen, c, paint);
        gl_FragColor = vec4(c, 1.0);
      }`, { corner: { value: new THREE.Vector2(CORNER.w, CORNER.h) } });
  };

  // rótulo em tinta violeta no canto de linho: aparece da esquerda para a direita como pincelada
  PAINT.ink = (ctx, t, w, h, text, sub, t0, t1, big = false) => {
    if (t < t0 || t > t1) return;
    const k = h / 1080, rev = Math.min(1, (t - t0) / 0.45), fade = Math.min(1, (t1 - t) / 0.3);
    const x = 64 * k, y = (big ? 118 : 96) * k;
    ctx.save();
    ctx.globalAlpha = fade;
    ctx.beginPath(); ctx.rect(0, 0, x + rev * 1100 * k, h); ctx.clip();
    ctx.fillStyle = '#4a2a78'; ctx.textBaseline = 'alphabetic';
    ctx.font = `400 ${(big ? 112 : 78) * k}px "Anton"`; ctx.fillText(text, x, y);
    if (sub) { ctx.font = `800 ${30 * k}px "Inter"`; ctx.fillStyle = '#6a4a96'; ctx.fillText(sub.toUpperCase(), x + 4 * k, y + 44 * k); }
    ctx.restore();
  };
  window.PAINT = PAINT;
})();
