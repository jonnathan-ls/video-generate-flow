// render.mjs — GPU Vulkan + h264_nvenc renderer for Nimel v2 (Real Video + Bold Vox Motion Graphics)
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..');
const requireKit = createRequire('/home/jonnathan/projects/ai-youtube-channel/studio/estilos/package.json');
const puppeteer = requireKit('puppeteer-core');
const CHROME = process.env.CHROME_PATH || '/home/jonnathan/projects/ai-youtube-channel/studio/remotion/node_modules/.remotion/chrome-headless-shell/linux64/chrome-headless-shell-linux64/chrome-headless-shell';

const args = process.argv.slice(2);
const opt = (n, d) => { const i = args.indexOf('--' + n); return i >= 0 ? args[i + 1] : d; };
const W = +opt('w', 1920), H = +opt('h', 1080), FPS = +opt('fps', 30);
const OUT = opt('out', null), STILLS = opt('stills', null);
const FROM = +opt('from', 0), TO = +opt('to', 79.22), CRF = +opt('crf', 17);

const MIME = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript',
  '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.mp4': 'video/mp4',
};
const server = http.createServer((req, res) => {
  const url = decodeURIComponent(req.url.split('?')[0]);
  const f = path.join(ROOT, url === '/' ? 'cena_v2/index.html' : url);
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) {
    res.writeHead(404); res.end(); return;
  }
  const stat = fs.statSync(f);
  const mime = MIME[path.extname(f).toLowerCase()] || 'application/octet-stream';
  const range = req.headers.range;
  if (range) {
    const [s0, s1] = range.replace(/bytes=/, '').split('-');
    const start = parseInt(s0, 10);
    const end = s1 ? parseInt(s1, 10) : stat.size - 1;
    res.writeHead(206, {
      'Content-Range': `bytes ${start}-${end}/${stat.size}`,
      'Accept-Ranges': 'bytes',
      'Content-Length': end - start + 1,
      'Content-Type': mime,
    });
    fs.createReadStream(f, { start, end }).pipe(res);
  } else {
    res.writeHead(200, { 'Content-Length': stat.size, 'Content-Type': mime, 'Accept-Ranges': 'bytes' });
    fs.createReadStream(f).pipe(res);
  }
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const port = server.address().port;

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: 'shell',
  args: [
    '--no-sandbox', '--hide-scrollbars', '--mute-audio',
    '--ignore-gpu-blocklist', '--enable-webgl',
    '--use-angle=vulkan', '--use-vulkan', '--enable-features=Vulkan', '--disable-vulkan-surface',
    '--autoplay-policy=no-user-gesture-required',
    `--window-size=${W},${H}`,
  ],
  defaultViewport: { width: W, height: H, deviceScaleFactor: 1 },
});
const page = await browser.newPage();
await page.setViewport({ width: W, height: H, deviceScaleFactor: 1 });
page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') console.log('[page]', m.text()); });
page.on('pageerror', (e) => console.log('[pageerror]', e.message));

await page.goto(`http://127.0.0.1:${port}/cena_v2/index.html?w=${W}&h=${H}`, { waitUntil: 'load' });
await page.waitForFunction('window.__ready === true || window.__error', { timeout: 60000 });
const err = await page.evaluate('window.__error');
if (err) { console.error(err); await browser.close(); server.close(); process.exit(1); }
console.log(`ready v2: ${W}x${H}, duration: ${await page.evaluate('window.DURATION')}s`);

if (STILLS) {
  const dir = path.join(HERE, 'stills');
  fs.mkdirSync(dir, { recursive: true });
  for (const s of STILLS.split(',')) {
    const t = +s;
    const t0 = Date.now();
    await page.evaluate(async (x) => await window.seek(x), t);
    const file = path.join(dir, `t${t.toFixed(2).padStart(5, '0')}.png`);
    await page.screenshot({ path: file, type: 'png' });
    console.log(`still ${path.basename(file)} (${((Date.now() - t0) / 1000).toFixed(2)}s)`);
  }
}

if (OUT) {
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  const total = Math.round((TO - FROM) * FPS);
  const ff = spawn('ffmpeg', [
    '-y', '-loglevel', 'error',
    '-f', 'image2pipe', '-framerate', String(FPS), '-vcodec', 'mjpeg', '-i', 'pipe:0',
    '-c:v', 'h264_nvenc', '-preset', 'p5', '-rc', 'vbr', '-cq', String(CRF), '-b:v', '0',
    '-pix_fmt', 'yuv420p', '-t', String(TO - FROM), '-movflags', '+faststart', OUT,
  ], { stdio: ['pipe', 'inherit', 'inherit'] });
  const done = new Promise((r) => ff.on('close', r));
  const start = Date.now();
  for (let i = 0; i < total; i++) {
    const t = FROM + i / FPS;
    await page.evaluate(async (x) => await window.seek(x), t);
    const buf = await page.screenshot({ type: 'jpeg', quality: 94, optimizeForSpeed: true });
    if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r));
    if (i % 30 === 0 || i === total - 1) {
      const sec = (Date.now() - start) / 1000;
      const left = i > 0 ? (sec / i) * (total - i) : 0;
      process.stdout.write(`\rframe ${i + 1}/${total} (${Math.round((i + 1) / total * 100)}%)  elapsed ${Math.round(sec)}s  left ~${Math.round(left)}s   `);
    }
  }
  ff.stdin.end();
  await done;
  process.stdout.write('\n');
  console.log(`video v2 -> ${OUT} in ${((Date.now() - start) / 1000).toFixed(1)}s (${((Date.now() - start) / 1000 / 60).toFixed(2)} min)`);
}

await browser.close();
server.close();
