// render_nimel.mjs — Motor único GPU (Chrome Vulkan + h264_nvenc) da base oficial nimel-hibrido.
// Carrega automaticamente overrides.json da Mesa de Prévia ao Vivo e valida o portão pré-render antes de gravar vídeo.
// Uso:
//   node cenas/_motor/render_nimel.mjs --cena B01 --stills 1.2,4.5,9.5,... [--w 1920 --h 1080]
//   node cenas/_motor/render_nimel.mjs --cena B01 --video [--w 1920 --h 1080 --fps 30 --cq 19 --dur 84.34 --out saida.mp4]
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { spawn, spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
function findRepoRoot(start) {
  let d = start;
  for (let i = 0; i < 8; i++) {
    if (fs.existsSync(path.join(d, 'ESTADO.md')) && fs.existsSync(path.join(d, 'pipeline'))) return d;
    const parent = path.dirname(d);
    if (parent === d) break;
    d = parent;
  }
  return path.resolve(HERE, '../../../../../..');
}
const REPO = findRepoRoot(HERE);
const puppeteer = createRequire(path.join(REPO, 'studio/estilos/package.json'))('puppeteer-core');
const CHROME = process.env.CHROME_PATH || path.join(REPO, 'studio/remotion/node_modules/.remotion/chrome-headless-shell/linux64/chrome-headless-shell-linux64/chrome-headless-shell');

const args = process.argv.slice(2);
const opt = (k, d) => { const i = args.indexOf('--' + k); return i >= 0 ? args[i + 1] : d; };
const has = (k) => args.includes('--' + k);

const CENA = opt('cena', 'B01');
const SCENE_DIR = fs.existsSync(path.resolve(CENA)) && fs.statSync(path.resolve(CENA)).isDirectory()
  ? path.resolve(CENA)
  : path.resolve(HERE, '..', CENA);
const W = parseInt(opt('w', '1920'), 10);
const H = parseInt(opt('h', '1080'), 10);
const FPS = parseInt(opt('fps', '30'), 10);
const CQ = parseInt(opt('cq', '19'), 10);
const STILLS = opt('stills', null);
const VIDEO = has('video');
const OUT = opt('out', path.join(SCENE_DIR, 'video_raw.mp4'));
const START_S = parseFloat(opt('start', '0'));
const DUR_OPT = opt('dur', null);

// Portão pré-render determinístico antes de gastar GPU num render de vídeo completo
if (VIDEO && !has('skip-pregate')) {
  const gateScript = path.join(REPO, 'pipeline/validate/pre_render_gate.py');
  if (fs.existsSync(gateScript)) {
    const g = spawnSync('python3', [gateScript, SCENE_DIR], { stdio: 'inherit' });
    if (g.status !== 0) {
      console.error('BLOQUEADO pelo pre_render_gate.py: gere/aprove mapa.md, stills e curadoria antes do render final.');
      process.exit(2);
    }
  }
}

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json',
  '.mp4': 'video/mp4',
  '.ttf': 'font/ttf',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
};

const BASE_KIT_DIR = path.join(REPO, 'studio/estilos/nimel-hibrido/base');

// Toda função `function drawAlgo(` da cena vira elemento arrastável na mesa, sem marcar nada à mão.
// Mesma regra de auto_desenhos() em pipeline/catalogo/mesa.py (mesa e render têm de dar as mesmas chaves).
// Entra na mesma linha do `})();` final: os números de linha (parte da chave) não mudam.
// Pedido do usuário (2026-12-08): "tudo que for novo... ser automaticamente mexível sozinho".
function injetaAutoDesenhos(html) {
  const fim = html.lastIndexOf('})();', html.lastIndexOf('</script>'));
  if (fim < 0) return html;
  const nomes = [...new Set([...html.matchAll(/\bfunction\s+(draw[A-Za-z0-9_]+)\s*\(/g)].map((m) => m[1]))].sort();
  if (!nomes.length) return html;
  const humano = (n) => n.slice(4).replace(/(?<=[a-z0-9])(?=[A-Z])/g, ' ').toLowerCase().trim() || n;
  const linhas = nomes.map((n) => `if(typeof ${n}==='function'&&!${n}.__grupo&&!K.${n})try{${n}=K.grupoFn('${humano(n)}',${n})}catch(e){}`).join('');
  return html.slice(0, fim) + `if(typeof K!=='undefined'&&K.grupoFn){${linhas}}` + html.slice(fim);
}

const server = http.createServer((req, res) => {
  const urlPath = decodeURIComponent(req.url.split('?')[0]).replace(/^\/+/, '') || 'scene.html';
  let filePath = path.join(SCENE_DIR, urlPath);
  if (!fs.existsSync(filePath)) filePath = path.join(HERE, path.basename(urlPath));
  if (!fs.existsSync(filePath)) filePath = path.join(BASE_KIT_DIR, path.basename(urlPath));
  if (!fs.existsSync(filePath)) filePath = path.join(REPO, 'media/catalogo/fonts', path.basename(urlPath));
  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    res.writeHead(404); res.end('Not found'); return;
  }
  if (path.basename(filePath) === 'scene.html') {
    const corpo = Buffer.from(injetaAutoDesenhos(fs.readFileSync(filePath, 'utf-8')));
    res.writeHead(200, { 'Content-Length': corpo.length, 'Content-Type': 'text/html; charset=utf-8' });
    res.end(corpo); return;
  }
  const stat = fs.statSync(filePath);
  const ext = path.extname(filePath);
  const mime = MIME[ext] || 'application/octet-stream';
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

await new Promise((r) => server.listen(0, '127.0.0.1', r));
const port = server.address().port;

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: 'shell',
  args: [
    '--no-sandbox',
    '--disable-setuid-sandbox',
    '--disable-dev-shm-usage',
    '--hide-scrollbars',
    '--mute-audio',
    '--ignore-gpu-blocklist',
    '--enable-webgl',
    '--use-angle=vulkan',
    '--use-vulkan',
    '--enable-features=Vulkan',
    '--disable-vulkan-surface',
    '--autoplay-policy=no-user-gesture-required',
    `--window-size=${W},${H}`,
  ],
  defaultViewport: { width: W, height: H, deviceScaleFactor: 1 },
});

const page = await browser.newPage();
page.on('console', (m) => { if (m.type() === 'error') console.error('[page]', m.text()); });
page.on('pageerror', (e) => console.error('[pageerror]', e.message));

// Injetar ajustes visuais salvos na Mesa de Prévia ao Vivo (overrides.json), se existirem
const overridesPath = path.join(SCENE_DIR, 'overrides.json');
if (fs.existsSync(overridesPath)) {
  try {
    const ovData = JSON.parse(fs.readFileSync(overridesPath, 'utf-8'));
    await page.evaluateOnNewDocument((ov) => { window.__MESA_OVERRIDES = ov; }, ovData);
    console.log('Mesa overrides aplicados de', path.relative(REPO, overridesPath));
  } catch (e) {
    console.warn('Aviso: falha ao ler overrides.json:', e.message);
  }
}

await page.goto(`http://127.0.0.1:${port}/scene.html?w=${W}&h=${H}`, { waitUntil: 'load' });
await page.waitForFunction('window.__ready === true || window.__error', { timeout: 120000 });
const initErr = await page.evaluate('window.__error');
if (initErr) {
  console.error('Scene init error:', initErr);
  await browser.close();
  server.close();
  process.exit(1);
}

const DUR = DUR_OPT ? parseFloat(DUR_OPT) : await page.evaluate('window.DURATION');
console.log(`${CENA} pronto na GPU Vulkan: ${W}x${H} @ ${FPS}fps, dur=${DUR.toFixed(2)}s`);

if (STILLS) {
  const sdir = path.join(SCENE_DIR, 'stills');
  fs.mkdirSync(sdir, { recursive: true });
  const times = STILLS.split(',').map((x) => parseFloat(x.trim())).filter((x) => !Number.isNaN(x));
  for (const ts of times) {
    await page.evaluate(async (t) => await window.seek(t), ts);
    const outPng = path.join(sdir, `t${ts.toFixed(2).padStart(6, '0')}.png`);
    await page.screenshot({ path: outPng, type: 'png' });
    console.log('still ->', path.relative(REPO, outPng));
  }
}

// Trava da mesa: todo desenho tem de ser mexível. Amostra 1 quadro a cada 2 s e falha se sobrar
// desenho cru fora de grupo (regra 10 do prompt do estilo; usuário, 2026-12-08).
if (VIDEO && !has('skip-soltos')) {
  const soltos = {};
  for (let ts = 0; ts < DUR; ts += 2) {
    await page.evaluate(async (t) => await window.seek(t), ts);
    const so = await page.evaluate(() => Object.keys(window.__MESA_SOLTOS || {}));
    for (const k of so) (soltos[k] = soltos[k] || []).push(ts);
  }
  const ks = Object.keys(soltos);
  if (ks.length) {
    console.error('BLOQUEADO: desenho solto fora de grupo (não dá para mexer na mesa). Embrulhe em function drawX ou K.forma(\'nome\', () => {...}):');
    for (const k of ks) console.error(`  linha ${k.slice(1)} do scene.html (em ${soltos[k].slice(0, 4).map((x) => x + ' s').join(', ')})`);
    await browser.close();
    server.close();
    process.exit(3);
  }
  console.log('Trava da mesa: nenhum desenho solto, tudo mexível.');
}

if (VIDEO) {
  const nFrames = Math.round(DUR * FPS);
  const ff = spawn('ffmpeg', [
    '-y', '-loglevel', 'error',
    '-f', 'image2pipe', '-vcodec', 'mjpeg', '-framerate', String(FPS), '-i', 'pipe:0',
    '-c:v', 'h264_nvenc', '-preset', 'p5', '-rc', 'vbr', '-cq', String(CQ), '-b:v', '0',
    '-pix_fmt', 'yuv420p', '-g', String(FPS * 2),
    OUT,
  ], { stdio: ['pipe', 'inherit', 'inherit'] });

  const done = new Promise((res, rej) => {
    ff.on('close', (code) => (code === 0 ? res() : rej(new Error(`ffmpeg exit ${code}`))));
  });

  const cdp = await page.createCDPSession();
  const t0 = Date.now();
  for (let i = 0; i < nFrames; i++) {
    const t = START_S + i / FPS;
    await page.evaluate(async (tm) => await window.seek(tm), t);
    const { data } = await cdp.send('Page.captureScreenshot', { format: 'jpeg', quality: 93 });
    const buf = Buffer.from(data, 'base64');
    if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r));
    if (i % 90 === 0 || i === nFrames - 1) {
      const el = (Date.now() - t0) / 1000;
      const eta = i > 0 ? (el / i) * (nFrames - i) : 0;
      process.stdout.write(`\rquadro ${i + 1}/${nFrames}  passados ${el.toFixed(0)}s  restam ~${eta.toFixed(0)}s   `);
    }
  }
  process.stdout.write('\n');
  ff.stdin.end();
  await done;
  console.log(`VIDEO OK -> ${path.relative(REPO, OUT)} em ${((Date.now() - t0) / 60000).toFixed(2)} min`);
}

await browser.close();
server.close();
