// render.mjs: motor único dos blocos do vídeo do cemitério (Low-Poly). Chrome headless na GPU (Vulkan) + h264_nvenc.
// A cena de cada bloco fica em cenas/<ID>/style.js; o pesado sai em media/pt-br-historia/cemiterio/blocos/<ID>/.
//   node render.mjs --cena B01 --stills 2,6,13 [--w 960 --h 540 --samples 6]   quadros de conferência
//   node render.mjs --cena B01 --sfx                                          som: sfx.wav + sfx_bed.wav + sfx_act.wav + eventos
//   node render.mjs --cena B01 --video                                        vídeo por trechos de 5 s com cache
//        --redo 30-36   força refazer os trechos desse intervalo · --full refaz tudo
// Cache: antes de renderizar, tira 2 quadros pequenos por segundo e compara com os do último render; só os trechos que
// mudaram (ou faltam) são renderizados de novo. Os trechos são colados sem recodificar. Som nunca exige render de vídeo.
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { spawn, spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HERE, '../../../..');
const puppeteer = createRequire(path.join(REPO, 'studio/estilos/package.json'))('puppeteer-core');
const CHROME = process.env.CHROME_PATH || path.join(REPO, 'studio/remotion/node_modules/.remotion/chrome-headless-shell/linux64/chrome-headless-shell-linux64/chrome-headless-shell');

const args = process.argv.slice(2);
const opt = (n, d) => { const i = args.indexOf('--' + n); return i >= 0 ? args[i + 1] : d; };
const has = (n) => args.includes('--' + n);
const CENA = opt('cena'); if (!CENA) { console.error('--cena <ID>'); process.exit(2); }
const SCENE = path.resolve(HERE, '..', CENA);
const OUTD = path.join(REPO, 'media/pt-br-historia/cemiterio/blocos', CENA); fs.mkdirSync(OUTD, { recursive: true });
const VIDEO = has('video');
const W = +opt('w', 1920), H = +opt('h', VIDEO ? 1080 : (opt('w') ? Math.round(+opt('w') * 9 / 16) : 1080)), SAMPLES = +opt('samples', VIDEO ? 32 : 6), FPS = 30, CQ = +opt('cq', 19);
const STILLS = opt('stills', null), SFX = has('sfx'), CHUNK = 5;

const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.ttf': 'font/ttf', '.json': 'application/json', '.png': 'image/png' };
const server = http.createServer((req, res) => {
  const url = decodeURIComponent(req.url.split('?')[0]).replace(/^\/+/, '') || 'index.html';
  const f = [path.join(SCENE, url), path.join(HERE, url)].find((x) => (x.startsWith(SCENE) || x.startsWith(HERE)) && fs.existsSync(x) && !fs.statSync(x).isDirectory());
  if (!f) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const browser = await puppeteer.launch({
  executablePath: CHROME, headless: 'shell',
  args: ['--no-sandbox', '--hide-scrollbars', '--mute-audio', '--ignore-gpu-blocklist', '--enable-webgl', '--use-angle=vulkan', '--use-vulkan', '--enable-features=Vulkan', '--disable-vulkan-surface', `--window-size=${W},${H}`],
  defaultViewport: { width: W, height: H, deviceScaleFactor: 1 },
});
const page = await browser.newPage();
page.on('console', (m) => { if (m.type() === 'error') console.log('[page]', m.text()); });
page.on('pageerror', (e) => console.log('[pageerror]', e.message));
await page.goto(`http://127.0.0.1:${server.address().port}/index.html?w=${W}&h=${H}&samples=${SAMPLES}`, { waitUntil: 'load' });
await page.waitForFunction('window.__ready === true || window.__error', { timeout: 180000 });
const err = await page.evaluate('window.__error');
if (err) { console.error(err); await browser.close(); server.close(); process.exit(1); }
const DUR = await page.evaluate('window.DURATION');
console.log(`${CENA}: ${W}x${H}, samples ${SAMPLES}, ${DUR}s`);

const QUIET = new Set(['ambient', 'silence', 'label', 'pin', 'paper', 'sweep', 'whoosh', 'stroke']);   // igual ao fx_check.QUIET
let ACT = null;
const wav = async (stem, file) => {
  const res = await page.evaluate(async (s, a) => await window.renderSound(48000, s, a), stem, ACT);
  fs.writeFileSync(file, Buffer.from(res.wav, 'base64')); return res.peak;
};
if (SFX) {
  const t0 = Date.now();
  await wav(null, path.join(OUTD, 'sfx.wav'));
  const ev = await page.evaluate('window.__events || []');
  ACT = ev.filter((e) => !QUIET.has(e.kind)).map((e) => e.t);   // faixa de ação = sons que começam num evento marcado
  await wav('bed', path.join(OUTD, 'sfx_bed.wav')); await wav('act', path.join(OUTD, 'sfx_act.wav'));
  fs.writeFileSync(path.join(OUTD, 'sfx.events.json'), JSON.stringify(Object.assign({ duration: DUR, events: ev }, (await page.evaluate('window.__leito || null')) ? { leito: await page.evaluate('window.__leito') } : {}, (await page.evaluate('window.__leitoEnv || null')) ? { leito_env: await page.evaluate('window.__leitoEnv') } : {}), null, 1));
  const st = await page.evaluate('window.__soundStats || null'); const ds = await page.evaluate('window.__densStats || null'); if (ds) console.log(`filtro de densidade: ${ds.ficaram} de ${ds.gestos} efeitos curtos ficaram`); if (st) console.log(`densidade: ${st.plim} placas com plim, ${st.quiet} placas em silêncio, ${st.cut} sons cortados na troca de lugar, ${st.skip} repetições puladas`);
  console.log(`som: ${ev.length} eventos -> ${OUTD} (${((Date.now() - t0) / 1000).toFixed(1)}s)`);
}

if (STILLS) {
  const dir = path.join(OUTD, 'stills'); fs.mkdirSync(dir, { recursive: true });
  for (const s of STILLS.split(',')) {
    await page.evaluate((x) => window.seek(x), +s);
    await page.screenshot({ path: path.join(dir, `t${(+s).toFixed(2).padStart(6, '0')}.png`), type: 'png' });
  }
  console.log(`quadros -> ${dir}`);
}

if (VIDEO) {
  const cdir = path.join(OUTD, 'chunks'); fs.mkdirSync(cdir, { recursive: true });
  const nCh = Math.ceil(DUR / CHUNK - 1e-6), fpFile = path.join(cdir, 'fingerprint.json');
  const old = fs.existsSync(fpFile) ? JSON.parse(fs.readFileSync(fpFile)) : {};
  const fp = { W, H, SAMPLES, DUR, ch: [] };
  const tiny = (buf) => spawnSync('ffmpeg', ['-v', 'error', '-i', 'pipe:0', '-vf', 'scale=48:27,format=gray', '-f', 'rawvideo', 'pipe:1'], { input: buf }).stdout;
  const redo = opt('redo', null)?.split('-').map(Number);
  const dirty = [];
  const tp = Date.now();
  for (let c = 0; c < nCh; c++) {
    const prints = [];
    for (let t = c * CHUNK + 0.25; t < Math.min(DUR, (c + 1) * CHUNK); t += 0.5) {
      await page.evaluate((x) => window.seek(x), t);
      prints.push([...tiny(await page.screenshot({ type: 'jpeg', quality: 80 }))]);
    }
    fp.ch.push(prints);
    const o = old.ch?.[c], file = path.join(cdir, `c${String(c).padStart(3, '0')}.mp4`);
    let diff = 1e9;
    if (o && o.length === prints.length && old.W === W && old.SAMPLES === SAMPLES && old.DUR === DUR) diff = Math.max(...prints.map((p, i) => p.reduce((s, v, j) => s + Math.abs(v - o[i][j]), 0) / p.length));
    const forced = has('full') || (redo && c * CHUNK < redo[1] && (c + 1) * CHUNK > redo[0]);
    if (forced || diff > 1.5 || !fs.existsSync(file)) dirty.push(c);
  }
  console.log(`cache: ${nCh - dirty.length} de ${nCh} trechos iguais; refazer ${dirty.map((c) => `${c * CHUNK}-${Math.min(DUR, (c + 1) * CHUNK)}s`).join(', ') || 'nada'} (checagem ${((Date.now() - tp) / 1000).toFixed(0)}s)`);
  const start = Date.now();
  for (const c of dirty) {
    const f0 = Math.round(c * CHUNK * FPS), f1 = Math.min(Math.round(DUR * FPS), Math.round((c + 1) * CHUNK * FPS));
    const file = path.join(cdir, `c${String(c).padStart(3, '0')}.mp4`);
    const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-vcodec', 'mjpeg', '-i', 'pipe:0',
      '-c:v', 'h264_nvenc', '-preset', 'p5', '-rc', 'vbr', '-cq', String(CQ), '-b:v', '0', '-pix_fmt', 'yuv420p', '-g', '60', file], { stdio: ['pipe', 'inherit', 'inherit'] });
    const done = new Promise((r) => ff.on('close', r));
    for (let i = f0; i < f1; i++) {
      await page.evaluate((x) => window.seek(x), i / FPS);
      const buf = await page.screenshot({ type: 'jpeg', quality: 95, optimizeForSpeed: true });
      if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r));
    }
    ff.stdin.end(); await done;
    process.stdout.write(`\rtrecho ${c * CHUNK}s pronto (${Math.round((Date.now() - start) / 1000)}s)   `);
  }
  fs.writeFileSync(fpFile, JSON.stringify(fp));
  fs.writeFileSync(path.join(cdir, 'list.txt'), Array.from({ length: nCh }, (_, c) => `file 'c${String(c).padStart(3, '0')}.mp4'`).join('\n') + '\n');
  spawnSync('ffmpeg', ['-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', path.join(cdir, 'list.txt'), '-c', 'copy', '-movflags', '+faststart', path.join(OUTD, 'video.mp4')], { stdio: 'inherit' });
  console.log(`\nvídeo -> ${path.join(OUTD, 'video.mp4')} (${dirty.length} trecho(s) em ${((Date.now() - start) / 60000).toFixed(1)} min)`);
}

await browser.close();
server.close();
