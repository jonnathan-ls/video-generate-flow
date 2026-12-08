// render.mjs — GPU frame-by-frame render (reused from studio/estilos/inktoon/base/render.mjs)
// Chrome headless Vulkan + h264_nvenc. Refuses SwiftShader/software rendering.
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const requireKit = createRequire('/home/jonnathan/projects/ai-youtube-channel/studio/estilos/package.json');
const puppeteer = requireKit('puppeteer-core');
const CHROME = process.env.CHROME_PATH || '/home/jonnathan/projects/ai-youtube-channel/studio/remotion/node_modules/.remotion/chrome-headless-shell/linux64/chrome-headless-shell-linux64/chrome-headless-shell';

const args = process.argv.slice(2);
const opt = (n, d) => { const i = args.indexOf('--' + n); return i >= 0 ? args[i + 1] : d; };
const W = +opt('w', 1920), H = +opt('h', 1080), SAMPLES = +opt('samples', 28), FPS = +opt('fps', 30);
const OUT = opt('out', null), STILLS = opt('stills', null), STILL_OUT = opt('still-out', null);
const SFX = opt('sfx', null), SFX_ACT = opt('sfx-act', null), SFX_BED = opt('sfx-bed', null), EVENTS_OUT = opt('events', null);
const FROM = +opt('from', 0), TO = +opt('to', 8), CRF = +opt('crf', 17);

const MIME = {
  '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript',
  '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.glb': 'model/gltf-binary',
  '.gltf': 'model/gltf+json', '.bin': 'application/octet-stream',
  '.hdr': 'application/octet-stream', '.wasm': 'application/wasm',
};

const server = http.createServer((req, res) => {
  const url = decodeURIComponent(req.url.split('?')[0]);
  const f = path.join(HERE, url === '/' ? 'index.html' : url);
  if (!f.startsWith(HERE) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, { 'Content-Type': MIME[path.extname(f).toLowerCase()] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const port = server.address().port;

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: true,
  args: [
    '--no-sandbox', '--hide-scrollbars', '--mute-audio',
    '--ignore-gpu-blocklist', '--use-gl=angle', '--use-angle=vulkan',
    '--use-vulkan', '--enable-features=Vulkan', '--disable-vulkan-surface',
    `--window-size=${W},${H}`,
  ],
  defaultViewport: { width: W, height: H, deviceScaleFactor: 1 },
});

const page = await browser.newPage();
await page.setViewport({ width: W, height: H, deviceScaleFactor: 1 });
page.on('console', (m) => {
  const txt = m.text();
  if (m.type() === 'error' || m.type() === 'warning' || txt.startsWith('[GPU]') || txt.startsWith('[SCENE]')) {
    console.log(`[page:${m.type()}]`, txt);
  }
});
page.on('pageerror', (e) => console.log('[pageerror]', e.message));
page.on('response', (r) => { if (r.status() >= 400) console.log('[http]', r.status(), r.url()); });

const tLoad = Date.now();
await page.goto(`http://127.0.0.1:${port}/index.html?w=${W}&h=${H}&samples=${SAMPLES}`, { waitUntil: 'load' });
await page.waitForFunction('window.__ready === true || window.__error', { timeout: 180000 });
const err = await page.evaluate('window.__error');
if (err) { console.error(err); await browser.close(); server.close(); process.exit(1); }

const gpu = await page.evaluate('window.__gpuInfo');
console.log(`GPU confirmed: ${gpu.vendor} | ${gpu.renderer} | ${gpu.version}`);
if (/swiftshader|llvmpipe|software|mesa offscreen/i.test(gpu.renderer)) {
  console.error('FATAL: Software renderer detected (SwiftShader/llvmpipe). Aborting per rule 5.');
  await browser.close();
  server.close();
  process.exit(2);
}
console.log(`ready in ${((Date.now() - tLoad) / 1000).toFixed(2)}s: ${W}x${H}, samples=${SAMPLES}, duration=${await page.evaluate('window.DURATION')}s`);

if (SFX || SFX_ACT || SFX_BED) {
  const t0 = Date.now();
  const res = await page.evaluate(async () => await window.renderSound(48000));
  if (SFX && res.wav) {
    fs.mkdirSync(path.dirname(SFX), { recursive: true });
    fs.writeFileSync(SFX, Buffer.from(res.wav, 'base64'));
    console.log(`sfx -> ${SFX} (peak ${res.peak.toFixed(3)}, ${((Date.now() - t0) / 1000).toFixed(2)}s)`);
  }
  if (SFX_ACT && res.wavAct) {
    fs.mkdirSync(path.dirname(SFX_ACT), { recursive: true });
    fs.writeFileSync(SFX_ACT, Buffer.from(res.wavAct, 'base64'));
    console.log(`sfx_act -> ${SFX_ACT}`);
  }
  if (SFX_BED && res.wavBed) {
    fs.mkdirSync(path.dirname(SFX_BED), { recursive: true });
    fs.writeFileSync(SFX_BED, Buffer.from(res.wavBed, 'base64'));
    console.log(`sfx_bed -> ${SFX_BED}`);
  }
  if (EVENTS_OUT) {
    fs.mkdirSync(path.dirname(EVENTS_OUT), { recursive: true });
    const payload = { duration: res.duration, leito: res.leito, events: res.events };
    if (res.leito_env) payload.leito_env = res.leito_env;
    fs.writeFileSync(EVENTS_OUT, JSON.stringify(payload, null, 2));
    console.log(`events -> ${EVENTS_OUT} (${res.events.length} events)`);
  }
}

if (STILLS) {
  const dir = path.join(HERE, 'stills');
  fs.mkdirSync(dir, { recursive: true });
  for (const s of STILLS.split(',')) {
    const t = +s;
    const t0 = Date.now();
    await page.evaluate((x) => window.seek(x), t);
    const file = STILL_OUT && STILLS.split(',').length === 1 ? STILL_OUT : path.join(dir, `${W}x${H}_t${t.toFixed(2)}.jpg`);
    await page.screenshot({ path: file, type: 'jpeg', quality: 95 });
    console.log(`still ${file} (${((Date.now() - t0) / 1000).toFixed(2)}s)`);
  }
}

if (OUT) {
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  const total = Math.round((TO - FROM) * FPS);
  const ff = spawn('ffmpeg', [
    '-y', '-loglevel', 'error',
    '-f', 'image2pipe', '-framerate', String(FPS), '-vcodec', 'mjpeg', '-i', 'pipe:0',
    '-c:v', 'h264_nvenc', '-preset', 'p5', '-rc', 'vbr', '-cq', String(CRF + 2),
    '-b:v', '0', '-pix_fmt', 'yuv420p', '-t', String(TO - FROM), '-movflags', '+faststart', OUT,
  ], { stdio: ['pipe', 'inherit', 'inherit'] });
  const done = new Promise((r) => ff.on('close', r));
  const start = Date.now();
  for (let i = 0; i < total; i++) {
    const t = FROM + i / FPS;
    await page.evaluate((x) => window.seek(x), t);
    const buf = await page.screenshot({ type: 'jpeg', quality: 95, optimizeForSpeed: true });
    if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r));
    if (i % 15 === 0 || i === total - 1) {
      const sec = (Date.now() - start) / 1000, left = i > 0 ? (sec / i) * (total - i) : 0;
      process.stdout.write(`\rframe ${i + 1}/${total} ${Math.round((i + 1) / total * 100)}%  elapsed ${sec.toFixed(1)}s  left ~${left.toFixed(1)}s   `);
    }
  }
  ff.stdin.end();
  await done;
  const totalSec = (Date.now() - start) / 1000;
  process.stdout.write('\n');
  console.log(`video -> ${OUT} | total ${totalSec.toFixed(2)}s (${(totalSec / total).toFixed(3)} s/frame, ${total} frames)`);
}

await browser.close();
server.close();
