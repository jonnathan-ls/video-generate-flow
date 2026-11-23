// probe.mjs: mede distância câmera→objeto por quadro (para sincronizar som com o que passa na tela). node probe.mjs
import fs from 'node:fs'; import http from 'node:http'; import path from 'node:path'; import { createRequire } from 'node:module'; import { fileURLToPath } from 'node:url';
const HERE = path.dirname(fileURLToPath(import.meta.url));
const puppeteer = createRequire('/home/jonnathan/projects/ai-youtube-channel/studio/estilos/package.json')('puppeteer-core');
const CHROME = '/home/jonnathan/projects/ai-youtube-channel/studio/remotion/node_modules/.remotion/chrome-headless-shell/linux64/chrome-headless-shell-linux64/chrome-headless-shell';
const server = http.createServer((q, r) => { const f = path.join(HERE, q.url.split('?')[0] === '/' ? 'index.html' : decodeURIComponent(q.url.split('?')[0])); if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'Content-Type': f.endsWith('.js') ? 'text/javascript' : f.endsWith('.html') ? 'text/html' : 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const b = await puppeteer.launch({ executablePath: CHROME, headless: 'shell', args: ['--no-sandbox', '--use-angle=vulkan', '--use-vulkan', '--enable-features=Vulkan', '--disable-vulkan-surface', '--ignore-gpu-blocklist'] });
const pg = await b.newPage(); await pg.setViewport({ width: 320, height: 180 });
await pg.goto(`http://127.0.0.1:${server.address().port}/index.html?w=320&h=180&samples=1`); await pg.waitForFunction('window.__ready||window.__error', { timeout: 180000 });
const res = await pg.evaluate(async () => {
  const O = window.__obj, out = {}; const list = { planeA0: O.planesA[0], planeA1: O.planesA[1], huey: O.huey, car: O.car, planeB0: O.planesB[0], planeB1: O.planesB[1], hu0: O.hus[0], hu1: O.hus[1] };
  const win = { planeA0: [3, 9.4], planeA1: [3, 9.4], huey: [2.7, 9.4], car: [9.5, 13.6], planeB0: [40.6, 46], planeB1: [40.6, 46], hu0: [40.6, 46], hu1: [40.6, 46] };
  const v = new O.camera.position.constructor(), w = v.clone();
  for (const [k, m] of Object.entries(list)) { const a = []; for (let t = win[k][0]; t <= win[k][1]; t += 0.1) { window.seek(t); m.getWorldPosition(v); O.camera.getWorldPosition(w); const rel = v.clone().sub(w).applyQuaternion(O.camera.quaternion.clone().invert()); a.push([+t.toFixed(1), +v.distanceTo(w).toFixed(1), +rel.x.toFixed(1), m.visible ? 1 : 0]); } out[k] = a; }
  return out; });
for (const [k, a] of Object.entries(res)) { const vis = a.filter((x) => x[3]); const mn = vis.reduce((p, c) => (c[1] < p[1] ? c : p), [0, 1e9]); console.log(k, 'min dist', mn, '| t,dist,x:', a.filter((_, i) => i % 5 === 0).map((x) => `${x[0]}:${x[1]}/${x[2]}${x[3] ? '' : 'h'}`).join(' ')); }
await b.close(); server.close();
