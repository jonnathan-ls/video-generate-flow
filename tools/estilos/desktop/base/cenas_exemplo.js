// Cenas do filme "Seu Cachorro Mudou o Próprio Rosto Para Te Olhar" no estilo Área de Trabalho.
// Cada cena = trecho da narração. Toda entrada é presa a uma palavra falada (words.json), nunca a um tempo chutado.
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const ease = (t) => (t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
export const easeOut = (t) => 1 - Math.pow(1 - t, 3);
export const back = (t) => { const c = 1.9; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); };
export const prog = (t, a, d) => clamp((t - a) / d);
export const C = { CY: '#12b8d8', MG: '#e0337e', BL: '#2f6bff', TX: '#1d2230', GR: '#28c840', RD: '#e5484d', YE: '#ffd43b', OR: '#ff8a3d' };
export const NFR = { bed: 180, begging: 120, bond: 113, bowl: 105, brow: 78, cells: 180, collie: 180, dachs: 105, door: 102, gaze: 113, keys: 180, kiss: 180, lab: 180, outro: 210, park: 180, party: 120, pug: 77, puppy: 90, quiet: 180, royal: 158, sniff: 143, sofa: 180, sunset: 180, sweet: 135, tail: 54, window: 120, wineyes: 180, wolf: 105, wolfsniff: 105, wolfstare: 105 };
const GY = '#7a8199';
const { CY, MG, BL, TX, GR, RD, YE, OR } = C;

const TT = { brow: 'sobrancelha.mp4', wineyes: 'olhar_pidao.mp4', wolf: 'lobo.mp4', bowl: 'pote.mp4', begging: 'pedindo.mp4', gaze: 'olhar.mp4', keys: 'chave.mp4', window: 'janela.mp4', tail: 'rabo.mp4', door: 'porta.mp4', party: 'festa.mp4', quiet: 'casa_quieta.mp4', sweet: 'derretido.mp4', royal: 'realeza.mp4', collie: 'olhar_fixo.mp4', wolfstare: 'lobo_encara.mp4', puppy: 'filhote.mp4', pug: 'abrigo.mp4', bond: 'convivio.mp4', park: 'rua.mp4', wolfsniff: 'lobo_caixa.mp4', cells: 'ocitocina.mp4', kiss: 'tutora.mp4', sofa: 'sofa.mp4', bed: 'quieto.mp4', sniff: 'cheiro.mp4', sunset: 'juntos.mp4', outro: 'voce.mp4', lab: 'lab.mp4', dachs: 'dachs.mp4', dachs2: 'dachs.mp4' };

const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]/g, '');
// caminho dos olhos/sobrancelha dentro do clipe (pixels do clipe 960x540, por índice de quadro)
const path = (pts) => (f) => { let i = 0; while (i < pts.length - 2 && f > pts[i + 1][0]) i++; const [fa, xa, ya] = pts[i], [fb, xb, yb] = pts[i + 1]; const u = clamp((f - fa) / Math.max(1, fb - fa)); return [lerp(xa, xb, u) / 960, lerp(ya, yb, u) / 540]; };
const BROW = path([[0, 300, 190], [39, 290, 175], [77, 370, 165]]);
const WINE = path([[0, 220, 185], [89, 270, 160]]);

export function build(words) {
  const Wd = words.map((o) => ({ ...o, n: norm(o.word) }));
  const items = [], cams = [], cur = [], miss = [], log = [];
  let T0 = 0, NEXT = 0, END = 0;
  // palavra (ou sequência) dentro da cena atual; k = qual ocorrência
  const w = (str, k = 0, after = T0 - .3) => {
    const parts = str.split(' ').map(norm); const hits = [];
    for (let i = 0; i + parts.length <= Wd.length; i++) {
      if (Wd[i].start < after || Wd[i].start > NEXT + .3) continue;
      if (parts.every((p, j) => Wd[i + j].n.startsWith(p))) hits.push(Wd[i].start);
    }
    if (hits.length <= k) { miss.push([str, k, T0]); return after + 1; }
    log.push([str, hits[k]]); return hits[k];
  };
  const S = (t0, next) => { T0 = t0; NEXT = next; END = next - .15; };
  const add = (it) => { it.t1 = it.t1 ?? END; items.push(it); return it; };
  const W = (kind, t0, x, y, ww, h, o = {}) => add({ kind, t0, x, y, w: ww, h, ...o });
  const V = (clip, t0, x, y, ww, o = {}) => add({ kind: 'video', clip, t0, x, y, w: ww, h: 40 + ww * 9 / 16 + 48, title: TT[clip] || clip + '.mp4', ...o });
  const CAM = (t, rects, d = .9, push) => {
    let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    for (const r of rects) { x0 = Math.min(x0, r.x); y0 = Math.min(y0, r.y); x1 = Math.max(x1, r.x + r.w); y1 = Math.max(y1, r.y + r.h); }
    x0 -= 50; y0 -= 50; x1 += 50; y1 += 50; const z = clamp(Math.min(1536 / (x1 - x0), 864 / (y1 - y0)), 1, 1.9);
    cams.push({ t, d, z, cx: (x0 + x1) / 2, cy: (y0 + y1) / 2, push });
  };
  const HOME = (t, d = .9) => cams.push({ t, d, z: 1, cx: 960, cy: 540, push: 0 });
  const HOV = (t, it, fx = .62, fy = .55) => cur.push({ t, x: it.x + it.w * fx, y: it.y + it.h * fy });
  const CLK = (t, it, fx = .5, fy = .5) => cur.push({ t, x: it.x + it.w * fx, y: it.y + it.h * fy, click: true });
  const chip = (t0, x, y, text, color = MG, o = {}) => add({ kind: 'chip', t0, x, y, w: 0, h: 0, text, color, ...o });
  const dlg = (t0, o) => add({ kind: 'dialog', ui: true, t0, ...o });
  const toast = (t0, title, sub, color = MG, o = {}) => add({ kind: 'toast', ui: true, t0, y: 70, title, sub, color, t1: t0 + 2.8, ...o });
  const spot = (t0, t1, text) => items.push({ kind: 'spotlight', ui: true, t0, t1, text });
  const lupa = (t0, src, uv, x, y, ww, h, o = {}) => W('lupa', t0, x, y, ww, h, { src, uv, title: 'lupa  3×', ...o });
  const art = (key, t0, x, y, ww, h, o = {}) => W('article', t0, x, y, ww, h, { ...ARTS[key], title: ARTS[key].file, ...o });
  const ARTS = {
    pnas: { file: 'kaminski_2019.pdf', journal: 'PNAS', year: '2019', title: 'Evolution of facial muscle anatomy in dogs', authors: 'Kaminski, Waller, Diogo, Hartstone-Rose & Burrows', color: BL },
    cb: { file: 'miklosi_2003.pdf', journal: 'Current Biology', year: '2003', title: 'A simple reason for a big difference: wolves do not look back at humans, but dogs do', authors: 'Miklósi, Kubinyi, Topál, Gácsi, Virányi & Csányi', color: OR },
    sci: { file: 'nagasawa_2015.pdf', journal: 'Science', year: '2015', title: 'Oxytocin-gaze positive loop and the coevolution of human-dog bonds', authors: 'Nagasawa, Mitsui, En, Ohtani, Ohta, Sakuma, Onaka, Mogi & Kikusui', color: MG },
    bp: { file: 'berns_2015.pdf', journal: 'Behavioural Processes', year: '2015', title: 'Scent of the familiar: an fMRI study of canine brain responses to familiar and unfamiliar human and dog odors', authors: 'Berns, Brooks & Spivak', color: CY },
  };
  const grid4 = (t0, t1, click = []) => {
    const P = [[140, 120], [1000, 120], [140, 520], [1000, 520]], K = ['pnas', 'cb', 'sci', 'bp'];
    return K.map((k, i) => art(k, t0 + i * .35, P[i][0], P[i][1], 780, 330, { t1 }));
  };

  // ===================== GANCHO =====================
  // C01 0–7.1: o músculo que lobos não têm
  S(0, 7.1);
  const v1 = V('brow', -.3, 160, 120, 1000); CAM(-1, [v1], .1);
  const tLob = w('lobos');
  const L1 = lupa(w('musculo'), v1, BROW, 1220, 140, 560, 380, { t1: tLob + .2, label: 'músculo da sobrancelha', labelC: MG });
  CAM(L1.t0 - .2, [v1, L1]);
  const vw = V('wolf', tLob, 1180, 420, 640); CAM(tLob, [v1, vw]); HOV(tLob + .5, vw);
  chip(w('tem', 0, tLob), 1500, 830, 'sem esse músculo', RD);

  // C02 7.1–24.58: carinha + engenharia
  S(7.1, 24.58);
  const tExp = w('expressao');
  const v2 = V('wineyes', 7.0, 120, 110, 1060, { a: 0, b: 89, t1: tExp });
  const L2 = lupa(w('puxar'), v2, WINE, 1240, 120, 600, 400, { up: w('cima'), label: 'sobrancelha interna', labelT: w('sobrancelha'), t1: tExp });
  CAM(7.1, [v2]); CAM(L2.t0 - .2, [v2, L2]);
  const n2 = W('notes', w('montar'), 1240, 560, 620, 360, { title: 'o que eu vejo.txt', fs: 40, t1: tExp, lines: [['montar aquela carinha', w('montar')], ['ternura + pedido mudo', w('ternura')]], marks: [[1, 'pedido mudo', w('pedido'), YE]] });
  CAM(n2.t0, [v2, L2, n2]);
  dlg(w('impossivel'), { title: 'Aviso', icon: 'warn', text: 'Impossível de ignorar.', click: w('ignorar') + .6, t1: tExp - .1 });
  const vb = V('bowl', tExp, 300, 150, 1100); CAM(tExp, [vb]); HOV(tExp + .6, vb);
  chip(w('eu nao como'), 640, 300, '“não como há três semanas”', MG, { px: 34 });
  chip(w('pote'), 1080, 680, 'pote vazio há 5 minutos', OR, { px: 34 });
  toast(w('engenharia'), 'Tem engenharia.', 'por trás da carinha', CY, { sym: '⚙' });

  // C03 24.58–31: o erro comum
  S(24.58, 32.3);
  const tQua = w('quatro');
  const v3 = V('begging', 24.4, 220, 120, 1000, { t1: tQua + .1 }); CAM(24.58, [v3]); HOV(25.2, v3);
  chip(w('erro'), 720, 170, 'o erro comum', RD);
  dlg(w('chantagem'), { title: 'Pergunta', icon: 'ask', text: 'Só chantagem por petisco?', btns: ['Não', 'Sim'], click: w('petisco') + .5, t1: tQua + .1 });

  // C04 31–61.88: o que os 4 estudos mostram
  S(tQua, 61.88);
  const tConseg = w('conseguir');
  const g4 = grid4(tQua, tConseg);
  HOME(tQua - .1);
  CLK(w('pe ene'), g4[0], .55, .5); CLK(w('saiens'), g4[2], .55, .5);
  const v4 = V('gaze', tConseg, 160, 130, 980, { t1: w('ultimo') }); CAM(tConseg, [v4]);
  const m4 = W('muscle', w('mudaram'), 1200, 140, 620, 440, { title: 'rosto.svg', pulls: [[w('rosto'), w('rosto') + 1.4]], labels: [['rosto novo', w('rosto') + .2, .5, .14, MG]], t1: w('ultimo') });
  CAM(m4.t0, [v4, m4]);
  const gr4 = W('graph', w('circuito'), 1200, 610, 620, 350, { title: 'circuito.map', r: .2, t1: w('ultimo'), nodes: [{ id: 'd', x: .25, y: .42, icon: 'dog', color: OR, t: w('circuito') }, { id: 'h', x: .75, y: .42, icon: 'human', color: BL, t: w('circuito') + .2 }], edges: [{ a: 'd', b: 'h', t: w('quimico'), color: MG, bend: .18 }, { a: 'h', b: 'd', t: w('quimico') + .4, color: MG, bend: .18 }] });
  CAM(gr4.t0, [v4, m4, gr4]);
  const tUlt = w('ultimo');
  const sc4 = W('scanner', tUlt, 420, 140, 1080, 620, { title: 'ressonancia.app', dogIn: w('treinaram'), noise: [w('ressonancia')], t1: w('acende') + .3 });
  CAM(tUlt, [sc4]); HOV(tUlt + .6, sc4, .3, .6);
  const b4 = W('brain', w('acende'), 1240, 420, 600, 420, { title: 'cérebro.fmri', levels: [[w('acende') + .3, .9]], hud: 'fMRI · cão acordado' });
  CAM(b4.t0, [sc4, b4]);
  chip(w('nos', 0, w('pensam')), 1540, 380, 'em nós', MG);
  HOME(w('antes', 0, 58) - .2);

  // ===================== DUAS CENAS =====================
  // C05 61.88–83.1: a chegada
  S(61.88, 83.9);
  const tSeg = w('segunda');
  const n5 = W('notes', 61.9, 140, 120, 640, 300, { title: 'duas cenas.txt', fs: 46, t1: w('chave') + .3, lines: [['duas cenas:', w('duas')], ['1. a chegada', w('primeira')]], marks: [[1, 'a chegada', w('primeira') + .4, YE]] });
  CAM(61.9, [n5]);
  const v5a = V('keys', w('chave'), 860, 130, 960, { t1: w('janela') + .4 }); CAM(v5a.t0, [n5, v5a]);
  const v5b = V('window', w('janela'), 160, 420, 760, { t1: w('porta') }); CAM(v5b.t0, [v5a, v5b]);
  const v5c = V('tail', w('rabo'), 980, 380, 820, { t1: w('porta'), sp: 1.2 }); CAM(v5c.t0, [v5b, v5c]); HOV(v5c.t0 + .5, v5c);
  chip(w('limpador'), 1390, 820, 'limpador de para-brisa', OR);
  const v5d = V('door', w('porta'), 300, 150, 1000, { t1: w('festa') + .4 }); CAM(v5d.t0, [v5d]);
  const v5e = V('party', w('festa'), 900, 190, 900); CAM(v5e.t0, [v5d, v5e]);
  const tm5 = W('timer', w('dez'), 140, 600, 380, 340, { title: 'cronômetro', to: 600, dur: 1.4, label: 'saiu só 10 min', color: GR });
  CAM(tm5.t0, [v5e, tm5]);
  chip(w('pao'), 1350, 240, 'comprar pão', GY);

  // C06 83.1–118.44: a casa quieta
  S(tSeg, 118.44);
  const n6 = W('notes', tSeg, 140, 120, 640, 300, { title: 'duas cenas.txt', fs: 46, t1: w('olha', 0, 90), lines: [['duas cenas:', tSeg - 1], ['1. a chegada', tSeg - 1, GY], ['2. a casa quieta', w('segunda')]], marks: [[2, 'a casa quieta', w('quieta'), CY]] });
  CAM(tSeg, [n6]);
  const v6 = V('quiet', w('quieta'), 860, 130, 960, { t1: w('derretido') }); CAM(v6.t0, [n6, v6]);
  const ck6 = W('checklist', w('parado'), 140, 470, 640, 420, { title: 'o que você fez', fs: 36, t1: w('derretido'), items: [['sem fazer nada', w('sem fazer'), 'no'], ['sem petisco na mão', w('sem petisco'), 'no'], ['sem chamar pelo nome', w('sem chamar'), 'no']] });
  CAM(ck6.t0, [v6, ck6]);
  chip(w('encarando'), 1340, 640, 'te encarando', MG, { t1: w('derretido') });
  CAM(w('encarando') - .1, [v6], .8);
  chip(w('cada um'), 1340, 210, 'cada um tem um jeito', BL, { t1: w('derretido') });
  const v6b = V('sweet', w('derretido'), 120, 150, 840); CAM(v6b.t0, [v6b]); HOV(v6b.t0 + .5, v6b);
  chip(w('derretido') + .3, 540, 140, 'derretido', CY, { px: 36 });
  chip(w('coracao'), 540, 680, 'coração inteiro no olhar', CY);
  const v6c = V('royal', w('realeza'), 1000, 330, 800); CAM(v6c.t0, [v6b, v6c]);
  chip(w('realeza') + .3, 1400, 330, 'pequena realeza', MG, { px: 36 });
  chip(w('horario'), 1400, 880, 'carinho só no horário dele', GY);
  chip(w('cobrar'), 1400, 450, 'cobra com o olhar', OR, { raise: [] });
  HOME(116.5);

  // C07 118.44–141.18: o olhar passa batido / natureza
  S(118.44, 141.18);
  const v7 = V('collie', 118.4, 260, 120, 1100, { t1: w('natureza') + .2 }); CAM(118.44, [v7]);
  toast(w('batido'), 'Passou batido.', 'dezenas de vezes por dia', GY, { sym: '…' });
  dlg(w('diabos'), { title: 'Pergunta', icon: 'ask', text: 'O que passa na cabeça dele?', btns: ['Hmm'], click: w('hora', 0, 124) + .4, t1: w('natureza') });
  const v7b = V('wolfstare', w('natureza'), 1000, 300, 820); CAM(v7b.t0, [v7b]); HOV(v7b.t0 + .5, v7b);
  chip(w('desafio'), 1410, 360, 'olhar fixo = desafio', RD, { px: 34 });
  const g7 = W('graph', w('parente'), 120, 180, 820, 460, { title: 'família.map', r: .16, nodes: [{ id: 'w', x: .25, y: .42, icon: 'wolf', color: GY, label: 'lobo', t: w('parente') }, { id: 'd', x: .75, y: .42, icon: 'dog', color: OR, label: 'cão', t: w('parente') + .3 }], edges: [{ a: 'w', b: 'd', t: w('direto'), color: GY, label: 'parente direto' }] });
  CAM(g7.t0, [g7, v7b]);
  const m7 = W('muscle', w('peca'), 1080, 160, 700, 480, { title: 'rosto.svg', pulls: [[w('melhor') - .6, w('melhor') + 1.2]], labels: [['peça nova', w('peca') + .2, .5, .12, GR]] });
  CAM(m7.t0, [g7, m7]);
  spot(141.3, 143.85, 'O MÚSCULO QUE LOBOS NÃO TÊM');

  // ===================== CAP 1 · O MÚSCULO =====================
  // C09 143.98–160.32: Kaminski 2019
  S(143.98, 160.3);
  const a9 = art('pnas', 144, 200, 90, 900, 880, { hl: [['anatomia comparada', w('anatomia')], ['6 cães · 4 lobos', w('seis')]], tags: [['2019', w('2019'), BL]] });
  CAM(144, [a9], .8); HOV(w('juliane'), a9, .5, .3);
  const c9 = W('count', w('seis'), 1180, 170, 640, 560, { title: 'amostra', groups: [{ t: w('seis'), n: 6, icon: 'dog', color: OR, label: '6 cães domésticos', r: 30 }, { t: w('quatro'), n: 4, icon: 'wolf', color: GY, label: '4 lobos cinzentos', r: 30 }] });
  CAM(c9.t0, [a9, c9]);

  // C10 160.3–189.98: o músculo existe nos cães, não nos lobos
  S(160.3, 189.98);
  const m10 = W('muscle', 160.3, 160, 110, 900, 640, { title: 'cão · rosto.svg', pulls: [[w('cabinho'), w('cabinho') + 1.6], [w('ponta'), w('ponta') + 1.4]], labels: [['todos os 6 cães', w('todos'), .5, .1, OR], ['cabinho puxador', w('cabinho') + .2, .3, .88, MG]] });
  CAM(160.3, [m10]); HOV(w('canto interno'), m10, .38, .4);
  toast(w('diferenca'), 'Diferença enorme.', 'fibra por fibra', RD, { sym: '!' });
  const n10 = W('notes', w('levator'), 1120, 110, 680, 300, { title: 'nome oficial.txt', fam: 'Fraunces', fs: 46, t1: w('lobos', 0, 180), lines: [['levator anguli', w('levator')], ['oculi medialis', w('oculi')], ['= cabinho puxador', w('cabinho'), MG]] });
  CAM(n10.t0, [m10, n10]);
  const m10b = W('muscle', w('lobos', 0, 180), 1080, 420, 760, 500, { title: 'lobo · rosto.svg', wolf: true, labels: [['não existia', w('existia'), .5, .12, RD], ['fibras soltas', w('fibras'), .5, .9, GY]] });
  CAM(m10b.t0, [m10, m10b]);

  // C11 189.98–207.26: sobe em arco → bebê + tristeza
  S(189.98, 207.26);
  const v11 = V('brow', 189.9, 140, 120, 1000, { off: 0 }); CAM(189.98, [v11]);
  const L11 = lupa(w('puxa'), v11, BROW, 1200, 110, 600, 400, { up: w('sobe'), label: 'arco suave', labelT: w('arco'), t1: w('olhos') });
  CAM(L11.t0, [v11, L11]);
  const v11b = V('puppy', w('olhos'), 1160, 500, 680); CAM(v11b.t0, [v11, v11b]);
  chip(w('maiores'), 1500, 540, '1. olhos maiores', BL);
  chip(w('bebe'), 1500, 930, 'como bebê humano', BL, { px: 26 });
  chip(w('triste'), 660, 760, '2. cara de triste', MG);
  toast(w('derrete'), 'Derreteu.', 'cérebro humano', MG, { sym: '♥' });

  // C12 207.26–225.36: 27 cães × 9 lobos
  S(207.26, 225.36);
  const v12 = V('pug', 207.2, 140, 130, 920, { t1: w('levantaram') }); CAM(207.26, [v12]);
  const c12 = W('count', w('vinte'), 1100, 110, 720, 560, { title: 'teste filmado', t1: w('levantaram'), groups: [{ t: w('vinte'), n: 27, icon: 'dog', color: OR, label: '27 cães de abrigo', r: 20 }, { t: w('nove'), n: 9, icon: 'wolf', color: GY, label: '9 lobos', r: 20 }] });
  CAM(c12.t0, [v12, c12]);
  const tm12 = W('timer', w('dois minutos'), 1100, 700, 360, 280, { title: 'cronômetro', to: 120, dur: 1.2, label: 'na frente de 1 pessoa', color: BL, t1: w('levantaram') });
  CAM(tm12.t0, [v12, c12, tm12]);
  const b12 = W('bars', w('levantaram'), 300, 200, 1320, 600, { title: 'sobrancelha interna · resultado', rows: [{ t: w('levantaram'), icon: 'dog', color: OR, label: 'cães', v: .9, note: 'muito mais vezes', noteT: w('muito'), up: true }, { t: w('levantaram') + .3, icon: 'wolf', color: GY, label: 'lobos', v: .18, note: 'pouco', noteT: w('lobos', 0, 220) }] });
  CAM(b12.t0, [b12]); HOV(w('muito') + .3, b12, .7, .35);
  chip(w('forca'), 1300, 170, 'e com mais força', MG);
  HOME(223.4);

  // C13 225.36–243.68: a gente moldou o rosto deles
  S(225.36, 243.68);
  const v13 = V('bond', 225.3, 120, 140, 900); CAM(225.36, [v13]);
  const g13 = W('graph', w('cara'), 1060, 130, 780, 720, { title: 'seleção.map', r: .12, nodes: [{ id: 'f', x: .25, y: .2, icon: 'face', color: OR, label: 'essa cara', t: w('cara') }, { id: 'h', x: .75, y: .2, icon: 'human', color: BL, label: 'cuidado', t: w('cuidado') }, { id: 'p', x: .75, y: .7, icon: 'heart', color: MG, label: 'proteção', t: w('protegeu'), pulse: w('protegeu') + .2 }, { id: 'g', x: .25, y: .7, icon: 'face', color: OR, label: 'geração após geração', t: w('geracao'), pulse: w('moldando') }], edges: [{ a: 'f', b: 'h', t: w('reflexo'), color: BL }, { a: 'h', b: 'p', t: w('protegeu'), color: MG }, { a: 'p', b: 'g', t: w('geracao'), color: OR }, { a: 'g', b: 'f', t: w('moldando'), color: OR, label: 'molda o rosto' }] });
  CAM(g13.t0, [v13, g13]); HOV(w('cuidado'), g13, .75, .2);
  chip(w('milhares'), 570, 210, 'milhares de anos', GY);
  chip(w('ninguem'), 570, 690, 'sem ninguém combinar', GY);

  // C14 243.68–269.6: a palavra rua
  S(243.68, 267.1);
  const v14 = V('park', w('rua') - .6, 160, 120, 1000); CAM(243.7, [v14]);
  const n14 = W('notes', 243.68, 1220, 120, 600, 240, { title: 'teste.txt', fs: 46, lines: [['...vamos na rua?', w('rua')]], marks: [[0, 'rua', w('rua') + .2, YE]] });
  CAM(n14.t0, [v14, n14]);
  chip(w('orelha'), 700, 200, 'orelha: alerta máximo', OR, { t1: w('mas', 0, 254) });
  chip(w('automatico'), 700, 330, 'rabo: automático', OR, { t1: w('mas', 0, 254) });
  chip(w('olhar ficar'), 700, 460, 'olhar: porta ↔ seu rosto', MG, { t1: w('mas', 0, 254) });
  const ck14 = W('checklist', w('explica'), 1180, 420, 680, 380, { title: 'falta entender', fs: 34, items: [['como fazem a cara', w('como'), 'ok'], ['por que pedem ajuda', w('falta'), 'todo']] });
  CAM(ck14.t0, [v14, ck14]); HOV(w('pedir'), ck14, .4, .7);
  spot(267.2, 269.5, 'A TAREFA IMPOSSÍVEL');

  // ===================== CAP 2 · A TAREFA IMPOSSÍVEL =====================
  // C16 269.6–286.72
  S(269.6, 286.7);
  const a16 = art('cb', 269.6, 200, 90, 960, 880, { hl: [['apelido: “a tarefa impossível”', w('tarefa')]], tags: [['2003', w('2003'), OR]] });
  CAM(269.6, [a16], .8); HOV(w('apelido'), a16, .45, .55);
  const g16 = W('graph', w('juntaram'), 1220, 150, 620, 720, { title: 'grupos.map', r: .15, nodes: [{ id: 'h', x: .5, y: .2, icon: 'human', color: BL, label: 'perto de pessoas', t: w('pessoas') }, { id: 'd', x: .25, y: .72, icon: 'dog', color: OR, label: 'cães', t: w('caes') }, { id: 'w', x: .75, y: .72, icon: 'wolf', color: GY, label: 'lobos à mão', t: w('lobos') }], edges: [{ a: 'h', b: 'd', t: w('caes') + .2, color: OR }, { a: 'h', b: 'w', t: w('lobos') + .2, color: GY }] });
  CAM(g16.t0, [a16, g16]);

  // C17 286.7–302.94: o pote travado
  S(286.7, 302.9);
  const bx17 = W('box', 286.7, 360, 110, 1200, 760, { title: 'tarefa.sim', open: w('abrir'), ok: w('letra'), lock: w('travaram'), shake: [w('forca'), w('milimetro') + .6] });
  CAM(286.7, [bx17]); HOV(w('abrir') + .2, bx17, .5, .4); HOV(w('travaram') + .3, bx17, .52, .3);
  dlg(w('pote de vez'), { title: 'Sistema', icon: 'lock', text: 'Pote travado.', sub: 'não abre com nenhuma força', x: 1080, y: 700, w: 740, h: 240, btns: ['OK'] });
  chip(w('pegadinha'), 1300, 220, 'a pegadinha', MG);

  // C18 302.9–328.76: lobo × cão
  S(302.9, 328.76);
  const v18 = V('wolf', 302.9, 200, 130, 1000, { t1: w('lobos', 0, 311) + .2 }); CAM(302.9, [v18]);
  chip(w('colo'), 700, 170, 'criado no colo', GY);
  dlg(w('reagiria'), { title: 'Pergunta', icon: 'ask', text: 'Lobo reagiria igual a um cachorro?', btns: ['Não', 'Sim'], click: w('nada') + .1, t1: w('lobos', 0, 311) });
  const v18b = V('wolfsniff', w('lobos', 0, 311), 960, 250, 860, { t1: w('caes', 0, 318) + .3 }); CAM(v18b.t0, [v18b]); HOV(v18b.t0 + .5, v18b);
  chip(w('bruta'), 1390, 300, 'força bruta', RD, { t1: w('caes', 0, 318) + .3 });
  chip(w('humano'), 1390, 780, 'humano? ignorado', GY, { t1: w('caes', 0, 318) + .3 });
  const v18c = V('gaze', w('caes', 0, 318), 200, 140, 1000); CAM(v18c.t0, [v18c]);
  chip(w('encarar'), 700, 180, 'vira o rosto para você', BL);
  toast(w('essa aqui'), 'Essa é com você.', 'o cão pede ajuda', BL, { sym: '☺' });
  HOME(326.6);

  // C19 328.76–353.04: outra cabeça + química
  S(328.76, 350.3);
  const tOut = 328.8;
  const g19 = W('graph', tOut, 200, 140, 1500, 700, { title: 'quem resolve.map', r: .085, nodes: [{ id: 'w', x: .12, y: .28, icon: 'wolf', color: GY, label: 'lobo', t: w('lobo') }, { id: 'b1', x: .45, y: .28, icon: 'box', color: GY, label: 'a caixa', t: w('caixa') }, { id: 'd', x: .12, y: .72, icon: 'dog', color: OR, label: 'cão', t: w('cao') }, { id: 'h', x: .45, y: .72, icon: 'human', color: BL, label: 'seu rosto', t: w('rosto') }, { id: 'b2', x: .82, y: .72, icon: 'box', color: GR, label: 'ferramenta', t: w('ferramenta') }], edges: [{ a: 'w', b: 'b1', t: w('caixa') + .2, color: GY }, { a: 'd', b: 'h', t: w('rosto') + .2, color: OR }, { a: 'h', b: 'b2', t: w('ferramenta'), color: GR }], t1: w('como', 0, 336) });
  CAM(tOut, [g19], .7); HOV(w('ferramenta') + .2, g19, .82, .72);
  chip(w('outra cabeca'), 950, 110, 'outra cabeça', MG, { t1: w('como', 0, 336) });
  const v19 = V('begging', w('como', 0, 336), 140, 130, 940, { t1: w('doze') }); CAM(v19.t0, [v19]);
  chip(w('fome'), 1260, 300, 'fome', OR, { t1: w('doze') }); chip(w('sede'), 1260, 420, 'sede', CY, { t1: w('doze') }); chip(w('sair'), 1260, 540, 'sair', GR, { t1: w('doze') });
  const n19 = W('notes', w('doze'), 260, 180, 760, 300, { title: 'linha do tempo.txt', fs: 52, lines: [['2003 → 2015', w('doze')], ['12 anos depois', w('depois')]], marks: [[0, '2015', w('outro') + .2, YE]] });
  CAM(n19.t0, [n19]);
  const v19b = V('gaze', w('devolve'), 1060, 260, 760); CAM(v19b.t0, [n19, v19b]);
  toast(w('quimica'), 'Reação química', 'dentro do seu corpo', MG, { sym: '⚗' });
  spot(350.4, 352.95, 'O ESPELHO QUÍMICO');

  // ===================== CAP 3 · O ESPELHO QUÍMICO =====================
  // C21 353.04–376.7
  S(353.04, 376.7);
  const a21 = art('sci', 353.04, 160, 90, 900, 880, { hl: [['30 duplas · 30 min', w('trinta minutos')], ['11 lobos criados por humanos', w('onze')]], tags: [['2015', w('2015'), MG]] });
  CAM(353.04, [a21], .8); HOV(w('nagassaua'), a21, .45, .3);
  const c21 = W('count', w('trinta duplas'), 1120, 100, 720, 520, { title: 'participantes', groups: [{ t: w('trinta duplas'), n: 30, icon: 'pair', color: OR, label: '30 duplas cão + tutor', r: 18 }, { t: w('onze'), n: 11, icon: 'wolf', color: GY, label: '11 lobos', r: 18 }] });
  CAM(c21.t0, [a21, c21]);
  const tm21 = W('timer', w('trinta minutos'), 1120, 650, 340, 300, { title: 'sessão', to: 1800, dur: 1.6, label: 'juntos', color: MG });
  const n21 = W('notes', w('antes e depois'), 1480, 650, 380, 300, { title: 'medida', fs: 34, lines: [['antes → depois', w('antes e depois')], ['ocitocina', w('ocitocina')], ['na urina', w('urina')]], marks: [[1, 'ocitocina', w('ocitocina') + .3, YE]] });
  CAM(tm21.t0, [a21, c21, tm21]); CAM(n21.t0, [c21, tm21, n21]);

  // C22 376.7–396.16: o que é ocitocina
  S(376.7, 396.3);
  const dq = dlg(376.6, { title: 'Pergunta', icon: 'ask', text: 'O que raios é ocitocina?', btns: ['Explica'], click: w('pensa') - .1, t1: w('pensa') + .5 });
  const v22 = V('cells', w('pensa'), 140, 140, 940); CAM(v22.t0, [v22]); HOV(v22.t0 + .6, v22);
  chip(w('cola'), 610, 200, 'cola social do corpo', MG, { px: 34 });
  const g22 = W('graph', w('mae'), 1140, 140, 720, 720, { title: 'espelho.map', r: .14, nodes: [{ id: 'm', x: .3, y: .38, icon: 'human', color: MG, label: 'mãe', t: w('mae'), pulse: w('sobe') }, { id: 'b', x: .72, y: .38, icon: 'baby', color: BL, label: 'bebê', t: w('bebe'), pulse: w('sobe') }], edges: [{ a: 'm', b: 'b', t: w('olhos'), color: MG, label: 'olhar', bend: .25 }, { a: 'b', b: 'm', t: w('devolve'), color: BL, label: 'olhar de volta', bend: .25 }] });
  CAM(g22.t0, [v22, g22]);
  chip(w('espelho'), 1500, 820, 'espelho químico', MG, { px: 34 });
  chip(w('sozinho'), 1500, 920, 'se alimenta sozinho', GY, { px: 24 });

  // C23 396.3–418.06: o resultado
  S(396.3, 418.06);
  const v23 = V('gaze', 396.3, 140, 160, 940); CAM(396.3, [v23]);
  chip(w('mais tempo'), 610, 230, 'olhar longo', BL);
  const b23 = W('bars', w('subiu'), 1120, 180, 760, 640, { title: 'ocitocina · antes → depois', rows: [{ t: w('subiu'), icon: 'human', color: BL, label: 'tutores', v: .75, note: 'subiu', up: true, noteT: w('clara') }, { t: w('caes'), icon: 'dog', color: OR, label: 'cães', v: .7, note: 'subiu também', up: true, noteT: w('tambem') }, { t: w('lobos'), icon: 'wolf', color: GY, label: 'lobos', v: 0, note: 'parado no zero', noteC: RD, noteT: w('zero') }] });
  CAM(b23.t0, [v23, b23]); HOV(w('caes') + .3, b23, .6, .5);
  chip(w('atencao'), 610, 830, 'mais atenção e carinho', MG);
  chip(w('nao rolou'), 1500, 140, 'lobos: olhar longo não rolou', GY, { px: 26 });

  // C24 418.06–443.44: spray
  S(418.06, 443.44);
  const n24 = W('notes', 418.06, 200, 160, 760, 300, { title: 'teste 2.txt', fs: 48, t1: w('femeas'), lines: [['não é coincidência?', w('coincidencia')], ['→ rodada 2', w('segunda')]], marks: [[1, 'rodada 2', w('rodada') + .2, YE]] });
  CAM(418.06, [n24]);
  dlg(w('spray'), { title: 'Teste', icon: 'spray', text: 'Spray de ocitocina', sub: 'só nos cães, nunca nos humanos', btns: ['Aplicar'], click: w('caes', 0, 425) + .3, t1: w('femeas') });
  const v24 = V('kiss', w('femeas'), 1000, 280, 840); CAM(v24.t0, [v24]); HOV(v24.t0 + .5, v24);
  chip(w('mais tempo'), 1420, 330, 'fêmeas: olhar mais longo', MG, { px: 28 });
  const g24 = W('graph', w('receberem'), 140, 420, 820, 520, { title: 'efeito.map', r: .16, nodes: [{ id: 's', x: .18, y: .4, icon: 'spray', color: CY, label: 'spray', t: w('receberem') }, { id: 'd', x: .5, y: .4, icon: 'dog', color: OR, label: 'fêmea', t: w('receberem') + .2 }, { id: 'h', x: .82, y: .4, icon: 'human', color: BL, label: 'tutor', t: w('humanos', 0, 433), pulse: w('subida') }], edges: [{ a: 's', b: 'd', t: w('receberem') + .3, color: CY }, { a: 'd', b: 'h', t: w('demorado'), color: MG, label: 'olhar' }] });
  CAM(g24.t0, [g24, v24]);
  chip(w('sem nunca'), 1420, 920, 'humano nunca tocou no spray', GY, { px: 26 });
  HOME(441.4);

  // C25 443.44–473.1: leveza + a pergunta
  S(443.44, 473.1);
  const v25 = V('sofa', 443.4, 160, 130, 1000, { t1: w('pergunta') }); CAM(443.44, [v25]);
  chip(w('leve'), 660, 180, 'mais leve', CY, { px: 36 });
  toast(w('pesado'), 'Dia pesado.', 'chegou quieto demais', GY, { sym: '☁' });
  const ck25 = W('checklist', w('cobranca'), 1200, 330, 620, 320, { title: 'aqui não tem', fs: 38, t1: w('pergunta'), items: [['cobrança', w('cobranca'), 'no'], ['discurso', w('discurso'), 'no']] });
  CAM(ck25.t0, [v25, ck25]);
  const v25b = V('bed', w('pergunta'), 300, 130, 1100); CAM(v25b.t0, [v25b]);
  dlg(w('acontece'), { title: 'Pergunta', icon: 'ask', text: 'O que acontece dentro da cabeça dele?', btns: ['?'], t1: w('sera') });
  dlg(w('sera'), { title: 'Pergunta', icon: 'ask', text: 'Ele valoriza você… ou a ração?', btns: ['Você', 'Ração'], y: 640 });
  HOV(w('racao') + .3, { x: 570, y: 640, w: 780, h: 270 }, .76, .83);
  spot(473.1, 475.35, 'DENTRO DO CÉREBRO ACORDADO');

  // ===================== CAP 4 · DENTRO DO CÉREBRO =====================
  // C27 475.44–499.2
  S(475.44, 499.2);
  const sc27 = W('scanner', 475.4, 260, 110, 1400, 800, { title: 'ressonancia.app', noise: [w('barulhao'), w('assusta') + .6], dogIn: w('treinou') });
  CAM(475.44, [sc27], .8); HOV(w('cerebro') + .2, sc27, .58, .48);
  toast(w('berns'), 'Gregory Berns', 'neurocientista · EUA', CY, { sym: '✦', app: 'CONTATO' });
  chip(w('quietinhos'), 960, 160, 'quietinho, por conta própria', GR);

  // C28 499.2–520.02: 5 cheiros
  S(499.2, 520.02);
  const a28 = art('bp', 499.2, 160, 90, 900, 880, { hl: [['5 cheiros diferentes', w('cinco')]], tags: [['2015', w('2015'), CY]], t1: w('proprio') });
  CAM(499.2, [a28], .8);
  const v28 = V('sniff', w('gazes'), 1100, 120, 760); CAM(v28.t0, [a28, v28]);
  const f28 = W('files', w('proprio'), 160, 150, 900, 760, { title: 'cheiros/', rows: [{ t: w('proprio'), icon: 'dog', color: OR, name: 'próprio cão' }, { t: w('outro cachorro'), icon: 'dog', color: OR, name: 'cão da mesma casa' }, { t: w('estranho'), icon: 'dog', color: GY, name: 'cão estranho' }, { t: w('desconhecido'), icon: 'human', color: GY, name: 'humano desconhecido' }, { t: w('familia'), icon: 'human', color: BL, name: 'pessoa da família' }] });
  CAM(f28.t0, [f28, v28]); HOV(w('familia') + .2, f28, .4, .9);
  chip(w('nem estava'), 1480, 700, 'nem estava na sala', BL);

  // C29–C30 520.02–565.2: núcleo caudado
  S(520.02, 565.2);
  const tHum = w('humano');
  const br = W('brain', 520.0, 160, 110, 960, 780, { title: 'cérebro.fmri', lab: w('caudado'), levels: [[w('painel'), .5], [w('acende'), .9], [tHum, 1], [w('bastou'), 1.2]] });
  CAM(520.02, [br], .8); HOV(w('caudado') + .2, br, .5, .4);
  toast(w('coisa boa'), 'Coisa boa chegando', 'painel do cérebro', OR, { sym: '✦', t1: w('coisa boa') + 3.2 });
  chip(w('alguem'), 640, 920, 'como encontrar quem você ama', MG, { px: 26 });
  const f30 = W('files', w('entre todos'), 1180, 130, 700, 640, { title: 'cheiros/', hl: [4, tHum], dim: [1, w('ganhando')], rows: [{ t: w('entre todos'), icon: 'dog', color: OR, name: 'próprio cão' }, { t: w('entre todos') + .1, icon: 'dog', color: OR, name: 'cão da casa' }, { t: w('entre todos') + .2, icon: 'dog', color: GY, name: 'cão estranho' }, { t: w('entre todos') + .3, icon: 'human', color: GY, name: 'humano estranho' }, { t: w('entre todos') + .4, icon: 'human', color: BL, name: 'pessoa da família' }] });
  CAM(f30.t0, [br, f30]); HOV(tHum + .2, f30, .5, .85);
  chip(w('segurando'), 1530, 840, 'sem petisco', GY, { t1: w('bastou') }); chip(w('carinho'), 1530, 950, 'sem carinho', GY, { t1: w('bastou') });
  CAM(w('bastou') - .1, [br], 1);
  chip(w('importa'), 640, 180, 'o que realmente importa', MG, { px: 34 });

  // ===================== FECHAMENTO =====================
  // C31 565.2–580.88
  S(565.2, 580.85);
  HOME(565.0, .6);
  const g31 = grid4(565.2, w('silencioso') + .4);
  const v31 = V('sunset', w('silencioso'), 260, 110, 1400); CAM(v31.t0, [v31]);
  toast(w('correria'), 'A correria engole os dias.', 'sinais passam sem notar', GY, { sym: '◷' });
  chip(w('curto'), 960, 160, 'curto e precioso', MG, { px: 38 });

  // C32 580.85–611.72
  S(580.85, 611.72);
  const v32a = V('window', w('janela'), 160, 140, 800, { t1: w('vale') + .2 });
  const v32b = V('brow', w('levantar'), 1000, 200, 800, { t1: w('vale') + .2 });
  const v32c = V('quiet', w('ficar quieto'), 560, 380, 820, { t1: w('vale') + .2 });
  CAM(v32a.t0, [v32a], .8); CAM(v32b.t0, [v32a, v32b]); CAM(v32c.t0, [v32a, v32b, v32c]);
  dlg(w('vale'), { title: 'Lembrete', icon: 'heart', text: 'Pare 2 segundos. Olhe de volta.', btns: ['Olhar'], click: w('mostrar') + .2, t1: w('musculo') });
  HOME(w('vale') - .1);
  const ck32 = W('checklist', w('musculo'), 560, 180, 800, 520, { title: 'o que você aprendeu', fs: 40, t1: w('poucas'), items: [['um músculo que lobo não tem', w('musculo'), 'ok'], ['um hormônio que sobe nos dois', w('hormonio'), 'ok'], ['um cérebro que guarda seu cheiro', w('cerebro'), 'ok']] });
  CAM(ck32.t0, [ck32]);
  const v32d = V('collie', w('poucas'), 300, 140, 1100); CAM(v32d.t0, [v32d]);
  chip(w('unica'), 850, 170, 'sem uma única palavra', MG, { px: 36 });
  HOME(609.2);

  // C33 611.72–623.16: pergunta final
  S(611.72, 623.4);
  const v33 = V('outro', 611.7, 160, 110, 1000, { t1: 623.4 }); CAM(611.72, [v33]);
  const cm = W('comment', w('carinhoso'), 1060, 600, 800, 320, { title: 'comentários', text: 'O meu é…', tt: w('conta'), chips: [['derrete no olhar', w('derrete'), CY], ['personalidade própria', w('personalidade'), MG]], click: 622.4, t1: 623.4 });
  CAM(cm.t0, [v33, cm]); HOV(w('derrete') + .2, cm, .3, .62); HOV(w('personalidade') + .2, cm, .67, .62);

  return { items, cams, cur, miss, log, dur: 623.16 };
}
