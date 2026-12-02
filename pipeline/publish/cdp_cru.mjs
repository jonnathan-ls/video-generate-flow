// CDP direto na aba do Studio (sem puppeteer), para destravar quando a aba está presa num diálogo.
//   node pipeline/publish/cdp_cru.mjs Metodo '{"param":1}'
const [metodo, params = '{}'] = process.argv.slice(2);
const lista = await (await fetch('http://127.0.0.1:9333/json/list')).json();
const alvo = lista.find(p => p.type === 'page' && p.url.includes('studio.youtube.com')) || lista.find(p => p.type === 'page');
const ws = new WebSocket(alvo.webSocketDebuggerUrl);
ws.onopen = () => ws.send(JSON.stringify({ id: 1, method: metodo, params: JSON.parse(params) }));
ws.onmessage = (m) => { const r = JSON.parse(m.data); if (r.id === 1) { console.log(JSON.stringify(r.result ?? r.error).slice(0, 3000)); ws.close(); process.exit(0); } };
setTimeout(() => { console.log('sem resposta'); process.exit(3); }, 15000);
