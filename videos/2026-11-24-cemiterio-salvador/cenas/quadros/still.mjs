// still.mjs: quadro parado de uma cena, three.js no Chrome headless na GPU (Vulkan).
//   node still.mjs --cena 03 --t 6 --samples 48 --jpg /caminho/cena-03.jpg [--w 1920 --h 1080]
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
const HERE = path.dirname(fileURLToPath(import.meta.url));
const puppeteer = createRequire('/home/jonnathan/projects/ai-youtube-channel/studio/estilos/package.json')('puppeteer-core');
const CHROME = process.env.CHROME_PATH || '/home/jonnathan/projects/ai-youtube-channel/studio/remotion/node_modules/.remotion/chrome-headless-shell/linux64/chrome-headless-shell-linux64/chrome-headless-shell';
const args = process.argv.slice(2);
const opt = (n, d) => { const i = args.indexOf('--' + n); return i >= 0 ? args[i + 1] : d; };
const W = +opt('w', 1920), H = +opt('h', 1080), SAMPLES = +opt('samples', 48), CENA = opt('cena', '03'), JPG = opt('jpg');
const TS = String(opt('t', '0')).split(',').map(Number);
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.ttf': 'font/ttf', '.json': 'application/json' };
const server = http.createServer((req, res) => {
  const url = decodeURIComponent(req.url.split('?')[0]);
  const f = path.join(HERE, url === '/' ? 'index.html' : url);
  if (!f.startsWith(HERE) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(res);
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const t00 = Date.now();
const browser = await puppeteer.launch({ executablePath: CHROME, headless: 'shell',
  args: ['--no-sandbox', '--hide-scrollbars', '--mute-audio', '--ignore-gpu-blocklist', '--enable-webgl', '--use-angle=vulkan', '--use-vulkan', '--enable-features=Vulkan', '--disable-vulkan-surface', `--window-size=${W},${H}`],
  defaultViewport: { width: W, height: H, deviceScaleFactor: 1 } });
const page = await browser.newPage();
page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') console.log('[page]', m.text()); });
page.on('pageerror', (e) => console.log('[pageerror]', e.message));
await page.goto(`http://127.0.0.1:${server.address().port}/index.html?cena=${CENA}&w=${W}&h=${H}&samples=${SAMPLES}`, { waitUntil: 'load' });
await page.waitForFunction('window.__ready === true || window.__error', { timeout: 180000 });
const err = await page.evaluate('window.__error');
if (err) { console.error(err); await browser.close(); server.close(); process.exit(1); }
const gl = await page.evaluate(() => { const c = document.createElement('canvas').getContext('webgl2'); const e = c.getExtension('WEBGL_debug_renderer_info'); return e ? c.getParameter(e.UNMASKED_RENDERER_WEBGL) : 'n/a'; });
console.log(`cena ${CENA} ${W}x${H} samples ${SAMPLES} GL: ${gl} (build ${((Date.now() - t00) / 1000).toFixed(1)}s)`);
if (/swiftshader/i.test(gl)) { console.error('SwiftShader: abortado'); process.exit(2); }
for (const t of TS) {
  const t0 = Date.now();
  await page.evaluate((x) => window.seek(x), t);
  const out = TS.length > 1 ? JPG.replace(/\.jpg$/, `_t${t.toFixed(2)}.jpg`) : JPG;
  fs.mkdirSync(path.dirname(out), { recursive: true });
  await page.screenshot({ path: out, type: 'jpeg', quality: 93 });
  console.log(`still ${out} t=${t} (${((Date.now() - t0) / 1000).toFixed(1)}s)`);
}
await browser.close(); server.close();
console.log(`total ${((Date.now() - t00) / 1000).toFixed(1)}s`);
