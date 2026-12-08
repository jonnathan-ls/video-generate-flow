import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';
import { HDRLoader } from 'three/addons/loaders/HDRLoader.js';
import { LightProbeGenerator } from 'three/addons/lights/LightProbeGenerator.js';

const q = new URLSearchParams(location.search);
const W = +(q.get('w') || 1920), H = +(q.get('h') || 1080), SAMPLES = +(q.get('samples') || 48);

window.THREE = THREE;
window.LOADERS = { GLTFLoader, DRACOLoader, HDRLoader, LightProbeGenerator };

const load = (src) => new Promise((res, rej) => {
  const s = document.createElement('script');
  s.src = src;
  s.onload = res;
  s.onerror = () => rej(new Error('failed to load ' + src));
  document.head.appendChild(s);
});

try {
  await load('./lib/stage.js');
  await load('./lib/sound.js');
  await load('./scene.js');

  const canvas = document.getElementById('c');
  canvas.width = W; canvas.height = H;
  canvas.style.width = W + 'px'; canvas.style.height = H + 'px';

  const style = window.STYLE;
  const S = await K.run(canvas, style, { samples: SAMPLES, width: W, height: H });

  const gl = S.renderer.getContext();
  const dbg = gl.getExtension('WEBGL_debug_renderer_info');
  const gpuVendor = dbg ? gl.getParameter(dbg.UNMASKED_VENDOR_WEBGL) : gl.getParameter(gl.VENDOR);
  const gpuRenderer = dbg ? gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER);
  window.__gpuInfo = { vendor: String(gpuVendor), renderer: String(gpuRenderer), version: String(gl.getParameter(gl.VERSION)) };
  console.log('[GPU]', JSON.stringify(window.__gpuInfo));

  window.S = S;
  window.DURATION = style.duration;
  window.seek = (t) => S.seek(t);

  const encodeWavBase64 = (out) => {
    const n = out.frames, sr = out.sr, buf = new ArrayBuffer(44 + n * 4), dv = new DataView(buf);
    const str = (o, s) => { for (let i = 0; i < s.length; i++) dv.setUint8(o + i, s.charCodeAt(i)); };
    str(0, 'RIFF'); dv.setUint32(4, 36 + n * 4, true); str(8, 'WAVE'); str(12, 'fmt ');
    dv.setUint32(16, 16, true); dv.setUint16(20, 1, true); dv.setUint16(22, 2, true);
    dv.setUint32(24, sr, true); dv.setUint32(28, sr * 4, true); dv.setUint16(32, 4, true); dv.setUint16(34, 16, true);
    str(36, 'data'); dv.setUint32(40, n * 4, true);
    const I = out.inter;
    for (let i = 0; i < n; i++) {
      for (let c = 0; c < 2; c++) {
        const v = Math.max(-1, Math.min(1, I[2 * i + c]));
        dv.setInt16(44 + (2 * i + c) * 2, v < 0 ? v * 0x8000 : v * 0x7fff, true);
      }
    }
    const bytes = new Uint8Array(buf); let s = '';
    for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
    return btoa(s);
  };

  window.renderSound = async (sr = 48000) => {
    if (!style.sound) return { wav: '', wavAct: '', wavBed: '', peak: 0, events: [] };
    const events = [];
    const out = await SOUND.renderOffline((k) => style.sound(k, events, 'all'), style.duration, sr, { voiceover: false });
    const outAct = await SOUND.renderOffline((k) => style.sound(k, null, 'act'), style.duration, sr, { voiceover: false });
    const outBed = await SOUND.renderOffline((k) => style.sound(k, null, 'bed'), style.duration, sr, { voiceover: false });
    return {
      wav: encodeWavBase64(out),
      wavAct: encodeWavBase64(outAct),
      wavBed: encodeWavBase64(outBed),
      peak: out.peak,
      duration: style.duration,
      leito: window.__leito || null,
      leito_env: window.__leitoEnv || null,
      events,
    };
  };

  window.__ready = true;
} catch (e) {
  window.__error = String(e && e.stack || e);
  console.error(e);
}
