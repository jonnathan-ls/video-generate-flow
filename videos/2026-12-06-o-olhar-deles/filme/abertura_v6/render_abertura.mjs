import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';

const requireKit = createRequire('/home/jonnathan/projects/ai-youtube-channel/studio/estilos/package.json');
const puppeteer = requireKit('puppeteer-core');

const CHROME = process.env.CHROME_PATH || '/home/jonnathan/projects/ai-youtube-channel/studio/remotion/node_modules/.remotion/chrome-headless-shell/linux64/chrome-headless-shell-linux64/chrome-headless-shell';
const DIR = path.resolve('videos/2026-12-06-o-olhar-deles/filme/abertura_v6');
const CLIPS_INTRO = path.resolve('videos/2026-12-06-o-olhar-deles/filme/clips_intra');
const CLIPS_B02 = path.resolve('videos/2026-12-06-o-olhar-deles/filme/b02_pencil/clips_intra');

const args = process.argv.slice(2);
const opt = (k, def) => { const i = args.indexOf('--' + k); return i >= 0 ? args[i + 1] : def; };
const STILLS = opt('stills', null);
const OUT = opt('out', null);
const DUR = parseFloat(opt('dur', '225.36'));
const FPS = parseInt(opt('fps', '30'), 10);

const server = http.createServer((req, res) => {
  const urlPath = decodeURIComponent(req.url.split('?')[0]);
  let filePath;
  if (urlPath === '/' || urlPath === '/scene_abertura.html') filePath = path.join(DIR, 'scene_abertura.html');
  else if (urlPath.startsWith('/clips_intro/')) filePath = path.join(CLIPS_INTRO, urlPath.slice('/clips_intro/'.length));
  else if (urlPath.startsWith('/clips_b02/')) filePath = path.join(CLIPS_B02, urlPath.slice('/clips_b02/'.length));
  else filePath = path.join(DIR, urlPath);

  if (!fs.existsSync(filePath)) { res.writeHead(404); res.end('Not found'); return; }
  const stat = fs.statSync(filePath);
  const ext = path.extname(filePath);
  const mime = ext === '.html' ? 'text/html' : ext === '.mp4' ? 'video/mp4' : ext === '.jpg' ? 'image/jpeg' : 'application/octet-stream';

  if (req.headers.range && ext === '.mp4') {
    const [s, e] = req.headers.range.replace(/bytes=/, '').split('-');
    const start = parseInt(s, 10);
    const end = e ? parseInt(e, 10) : stat.size - 1;
    res.writeHead(206, {
      'Content-Range': `bytes ${start}-${end}/${stat.size}`,
      'Accept-Ranges': 'bytes',
      'Content-Length': end - start + 1,
      'Content-Type': mime,
    });
    fs.createReadStream(filePath, { start, end }).pipe(res);
  } else {
    res.writeHead(200, { 'Content-Length': stat.size, 'Content-Type': mime, 'Accept-Ranges': 'bytes' });
    fs.createReadStream(filePath).pipe(res);
  }
});

await new Promise(r => server.listen(0, '127.0.0.1', r));
const port = server.address().port;

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: true,
  args: [
    '--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage',
    '--use-angle=vulkan', '--use-vulkan', '--enable-features=Vulkan',
    '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required',
    '--window-size=1920,1080',
  ],
});

const page = await browser.newPage();
await page.setViewport({ width: 1920, height: 1080, deviceScaleFactor: 1 });
await page.goto(`http://127.0.0.1:${port}/scene_abertura.html`, { waitUntil: 'load' });
await page.waitForFunction('window.__ready === true', { timeout: 90000 });
console.log('ready: scene_abertura v6 loaded on GPU');

if (STILLS) {
  const sdir = path.join(DIR, 'stills');
  fs.mkdirSync(sdir, { recursive: true });
  for (const ts of STILLS.split(',').map(Number)) {
    await page.evaluate(t => window.seek(t), ts);
    const outPng = path.join(sdir, `t${ts.toFixed(2)}.png`);
    await page.screenshot({ path: outPng, type: 'png' });
    console.log('still ->', outPng);
  }
}

if (OUT) {
  const total = Math.round(DUR * FPS);
  const ff = spawn('ffmpeg', [
    '-y', '-f', 'image2pipe', '-vcodec', 'mjpeg', '-r', String(FPS), '-i', '-',
    '-c:v', 'h264_nvenc', '-preset', 'p5', '-cq', '19', '-pix_fmt', 'yuv420p',
    OUT,
  ], { stdio: ['pipe', 'inherit', 'inherit'] });

  const cdp = await page.createCDPSession();
  const tStart = Date.now();
  for (let i = 0; i < total; i++) {
    const t = i / FPS;
    await page.evaluate(tm => window.seek(tm), t);
    const { data } = await cdp.send('Page.captureScreenshot', { format: 'jpeg', quality: 92 });
    const buf = Buffer.from(data, 'base64');
    if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
    if (i % 90 === 0 || i === total - 1) {
      const el = (Date.now() - tStart) / 1000;
      const left = i > 0 ? (el / i) * (total - i) : 0;
      process.stdout.write(`\rframe ${i + 1}/${total}  elapsed ${Math.round(el)}s  left ~${Math.round(left)}s   `);
    }
  }
  process.stdout.write('\n');
  ff.stdin.end();
  await new Promise(r => ff.on('close', r));
  console.log(`DONE video -> ${OUT} in ${((Date.now() - tStart) / 60000).toFixed(2)} min`);
}

await browser.close();
server.close();
