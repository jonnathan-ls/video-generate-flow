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

const W = 1920, H = 1080, FPS = 30;
const OUT = path.join(HERE, 'video_raw.mp4');

const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.ttf': 'font/ttf', '.mp4': 'video/mp4' };
const server = http.createServer((req, res) => {
  const url = decodeURIComponent(req.url.split('?')[0]);
  const f = path.join(HERE, url === '/' ? 'compose.html' : url);
  if (!f.startsWith(HERE) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); res.end(); return; }
  const stat = fs.statSync(f);
  const range = req.headers.range;
  const ct = MIME[path.extname(f)] || 'application/octet-stream';
  if (range) {
    const [s, e] = range.replace(/bytes=/, '').split('-');
    const start = parseInt(s, 10), end = e ? parseInt(e, 10) : stat.size - 1;
    res.writeHead(206, { 'Content-Range': `bytes ${start}-${end}/${stat.size}`, 'Accept-Ranges': 'bytes', 'Content-Length': end - start + 1, 'Content-Type': ct });
    fs.createReadStream(f, { start, end }).pipe(res);
  } else {
    res.writeHead(200, { 'Content-Length': stat.size, 'Content-Type': ct, 'Accept-Ranges': 'bytes' });
    fs.createReadStream(f).pipe(res);
  }
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const port = server.address().port;

const browser = await puppeteer.launch({
  executablePath: CHROME, headless: 'shell',
  args: ['--no-sandbox', '--hide-scrollbars', '--mute-audio', '--ignore-gpu-blocklist', '--enable-webgl', '--use-angle=vulkan', '--use-vulkan', '--enable-features=Vulkan', '--disable-vulkan-surface', `--window-size=${W},${H}`],
  defaultViewport: { width: W, height: H, deviceScaleFactor: 1 },
});
const page = await browser.newPage();
page.on('pageerror', (e) => console.log('[pageerror]', e.message));
await page.goto(`http://127.0.0.1:${port}/compose.html`, { waitUntil: 'load' });
await page.waitForFunction('window.__ready === true || window.__error', { timeout: 120000 });
const err = await page.evaluate('window.__error');
if (err) { console.error(err); await browser.close(); server.close(); process.exit(1); }

const dur = await page.evaluate('window.DURATION');
const total = Math.round(dur * FPS);
console.log(`Compositing ${dur}s (${total} frames @ ${FPS}fps) on GPU -> ${OUT}`);

const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-vcodec', 'mjpeg', '-i', 'pipe:0',
  '-c:v', 'h264_nvenc', '-preset', 'p5', '-rc', 'vbr', '-cq', '19', '-b:v', '0', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', OUT],
{ stdio: ['pipe', 'inherit', 'inherit'] });
const done = new Promise((r) => ff.on('close', r));

const start = Date.now();
for (let i = 0; i < total; i++) {
  await page.evaluate((t) => window.renderFrame(t), i / FPS);
  const buf = await page.screenshot({ type: 'jpeg', quality: 94, optimizeForSpeed: true });
  if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r));
  if (i % 60 === 0 || i === total - 1) {
    const sec = (Date.now() - start) / 1000, left = i > 0 ? (sec / i) * (total - i) : 0;
    process.stdout.write(`\rframe ${i + 1}/${total}  elapsed ${Math.round(sec)}s  left ~${Math.round(left)}s   `);
  }
}
ff.stdin.end();
await done;
process.stdout.write('\n');
console.log(`DONE ${OUT} in ${((Date.now() - start) / 1000 / 60).toFixed(2)} min`);

await browser.close();
server.close();
