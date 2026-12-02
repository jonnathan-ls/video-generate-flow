#!/usr/bin/env node
// Chrome do projeto para o YouTube Studio, controlado por CDP (sem diálogo de arquivo na tela do usuário).
//   node pipeline/publish/studio.mjs abrir              -> abre o Chrome do projeto (perfil próprio); login uma vez só
//   node pipeline/publish/studio.mjs foto <saida.png>   -> captura da aba do Studio
//   node pipeline/publish/studio.mjs js <arquivo.js>    -> roda um trecho na aba do Studio e imprime o resultado
//   node pipeline/publish/studio.mjs anexar <seletor> <arquivo>  -> põe o arquivo no <input type=file> (sem janela)
// O perfil fica em ~/.config/lacre-studio-chrome (fora do git). Senha, 2FA e CAPTCHA: o usuário.
import { createRequire } from 'node:module';
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const puppeteer = createRequire(path.join(REPO, 'studio/estilos/package.json'))('puppeteer-core');
const PORTA = 9333, PERFIL = path.join(os.homedir(), '.config/lacre-studio-chrome');
const [cmd, a1, a2] = process.argv.slice(2);

if (cmd === 'abrir') {
  spawn('google-chrome', [`--remote-debugging-port=${PORTA}`, `--user-data-dir=${PERFIL}`, '--no-first-run',
    '--no-default-browser-check', '--disable-backgrounding-occluded-windows', '--disable-renderer-backgrounding',
    '--disable-background-timer-throttling', 'https://studio.youtube.com'], { detached: true, stdio: 'ignore' }).unref();
  console.log('Chrome do projeto aberto (porta', PORTA + ')');
  process.exit(0);
}
const browser = await puppeteer.connect({ browserURL: `http://127.0.0.1:${PORTA}`, defaultViewport: null });
const pages = await browser.pages();
const page = pages.find(p => p.url().includes('studio.youtube.com')) || pages[0];
if (cmd === 'foto') {
  await page.bringToFront();
  await page.screenshot({ path: a1, captureBeyondViewport: false });
  console.log(page.url());
} else if (cmd === 'js') {
  const r = await page.evaluate(`(async()=>{${fs.readFileSync(a1, 'utf8')}})()`);
  console.log(typeof r === 'string' ? r : JSON.stringify(r, null, 1));
} else if (cmd === 'anexar') {
  const el = await page.$(a1);
  if (!el) { console.error('seletor não achado:', a1); process.exit(2); }
  await el.uploadFile(path.resolve(a2));
  console.log('anexado', a2);
} else if (cmd === 'digitar') {
  // substitui o texto de um campo (contenteditable ou input) pelo conteúdo do arquivo a2, como se fosse digitado
  const el = await page.$(a1);
  if (!el) { console.error('seletor não achado:', a1); process.exit(2); }
  await el.evaluate(e => { e.scrollIntoView({ block: 'center' }); e.focus(); });
  await page.keyboard.down('Control'); await page.keyboard.press('KeyA'); await page.keyboard.up('Control');
  await page.keyboard.press('Backspace');
  await page.keyboard.sendCharacter(fs.readFileSync(a2, 'utf8').replace(/\s+$/, ''));
  console.log('digitado em', a1, (await el.evaluate(e => (e.innerText ?? e.value).length)), 'caracteres');
} else if (cmd === 'teclar') {
  // digita tecla por tecla (campos que reagem a vírgula/Enter, como Tags)
  const el = await page.$(a1);
  if (!el) { console.error('seletor não achado:', a1); process.exit(2); }
  await el.evaluate(e => { e.scrollIntoView({ block: 'center' }); e.focus(); });
  await page.keyboard.type(fs.readFileSync(a2, 'utf8').replace(/\s+$/, ''), { delay: 15 });
  console.log('teclado em', a1);
} else if (cmd === 'tecla') {
  await page.keyboard.press(a1);
  console.log('tecla', a1);
} else if (cmd === 'dialogo') {
  // fecha um alerta/confirm/"sair do site?" que trava a aba (aceita, ou recusa com a1=nao)
  const cdp = await page.createCDPSession();
  try { await cdp.send('Page.handleJavaScriptDialog', { accept: a1 !== 'nao' }); console.log('diálogo', a1 !== 'nao' ? 'aceito' : 'recusado'); }
  catch (e) { console.log('sem diálogo aberto:', e.message); }
} else if (cmd === 'ir') {
  await page.goto(a1, { waitUntil: 'domcontentloaded' });
  console.log(page.url());
} else {
  console.error('uso: abrir | js <arquivo> | anexar <seletor> <arquivo> | digitar|teclar <seletor> <arquivo-texto> | tecla <key> | dialogo [nao] | ir <url>');
}
await browser.disconnect();
