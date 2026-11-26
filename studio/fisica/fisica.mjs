// studio/fisica/fisica.mjs: física real (Rapier, Apache-2.0) gravada UMA vez para qualquer estilo three.js.
// A cena descreve as peças e o roteiro (o que quebra e quando); a simulação grava posição e giro de cada peça
// por quadro e as pancadas (quando uma queda para de repente). O estilo só toca a gravação (replay.js):
// render determinístico, quadro t sempre igual, simulação na CPU uma vez (o prédio: 1,3 s).
//   import { simular } from '../fisica.mjs';
//   await simular({ dur: 6.5, montar(F) { ... }, roteiro: [{ t: 0.9, fazer(F, t) { ... } }], saida: 'bake.json' });
import fs from 'node:fs';
import RAPIER from '@dimforge/rapier3d-compat';

export async function simular({ dur, fps = 60, sub = 4, seed = 7, iter = 8, gravidade = -9.81, chao = true,
  montar, roteiro = [], saida, impacto = { queda: 1.6, freio: 1.4 } }) {
  await RAPIER.init();
  const world = new RAPIER.World({ x: 0, y: gravidade, z: 0 });
  world.timestep = 1 / (fps * sub);
  world.integrationParameters.numSolverIterations = iter;
  let s = seed; const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  if (chao) world.createCollider(RAPIER.ColliderDesc.cuboid(60, 0.5, 60).setTranslation(0, -0.5, 0).setFriction(0.9));

  const frames = Math.round(dur * fps) + 1;
  const pieces = [], marcas = [];
  let agora = 0;
  // peça: caixa dinâmica (size = [largura, altura, fundo] em metros). o: { density, friction, restitution, acordada, ...dados livres }
  function peca(kind, size, pos, o = {}) {
    const bd = RAPIER.RigidBodyDesc.dynamic().setTranslation(pos[0], pos[1], pos[2]).setCanSleep(true).setLinearDamping(0.05).setAngularDamping(0.15);
    if (o.rot) bd.setRotation(o.rot);
    const body = world.createRigidBody(bd);
    world.createCollider(RAPIER.ColliderDesc.cuboid(size[0] / 2, size[1] / 2, size[2] / 2).setFriction(o.friction ?? 0.75).setRestitution(o.restitution ?? 0.08).setDensity(o.density || 1), body);
    if (o.acordada) body.wakeUp(); else body.sleep();   // parada até algo mexer nela: a estrutura fica em pé
    const { density, friction, restitution, acordada, rot, ...dados } = o;
    const p = { kind, size, body, live: true, t0: agora, prevVy: 0, dados, xf: new Float32Array(frames * 7) };
    pieces.push(p);
    return p;
  }
  // estática: colisor fixo (parede, rampa, mesa). Não é gravada; o estilo desenha.
  function fixa(size, pos) { world.createCollider(RAPIER.ColliderDesc.cuboid(size[0] / 2, size[1] / 2, size[2] / 2).setTranslation(pos[0], pos[1], pos[2]).setFriction(0.8)); }
  const tira = (p) => { if (p.live) { world.removeRigidBody(p.body); p.live = false; } };
  const acorda = () => { for (const p of pieces) if (p.live) p.body.wakeUp(); };
  const empurra = (p, v, giro = 0) => {
    p.body.wakeUp(); p.body.setLinvel({ x: v[0], y: v[1], z: v[2] }, true);
    if (giro) p.body.setAngvel({ x: (rnd() - 0.5) * giro, y: (rnd() - 0.5) * giro, z: (rnd() - 0.5) * giro }, true);
  };
  // quebrar: a peça some e vira n cacos que saem para fora do centro (x=0, z=0). Medido no prédio: paredes sob peso.
  function quebrar(p, o = {}) {
    const n = o.n ?? 3, [tb, tv] = o.tam ?? [0.12, 0.1], [ab, av] = o.alt ?? [0.6, 0.6], [vb, vv] = o.vel ?? [1, 2.2];
    const q = p.body.translation(); const [w, h, d] = p.size;
    tira(p);
    const out = [];
    for (let c = 0; c < n; c++) {
      const sz = tb + rnd() * tv;
      const ch = peca(o.kind ?? 'chunk', [sz, sz * (ab + rnd() * av), sz], [q.x + (rnd() - 0.5) * w * 0.7, q.y + (c - (n - 1) / 2) * h * 0.84 / n, q.z + (rnd() - 0.5) * d * 0.7], { density: o.density ?? 1.6, de: p.kind, ...p.dados });
      const a = Math.atan2(q.z, q.x) + (rnd() - 0.5) * 0.8, sp = vb + rnd() * vv;
      empurra(ch, [Math.cos(a) * sp, rnd() * (o.sobe ?? 1.2), Math.sin(a) * sp], o.giro ?? 14);
      out.push(ch);
    }
    return out;
  }
  const marca = (nome, dados = {}) => marcas.push({ t: +agora.toFixed(3), nome, ...dados });
  const F = { RAPIER, world, rnd, peca, fixa, tira, acorda, empurra, quebrar, marca, pieces, get t() { return agora; } };

  const extra = (await montar(F)) || {};
  const fila = roteiro.map((r) => ({ ...r, feito: false }));
  const impacts = [];
  const t0 = Date.now();
  for (let fr = 0; fr < frames; fr++) {
    agora = fr / fps;
    for (const r of fila) if (!r.feito && agora >= r.t) { r.feito = true; r.fazer(F, agora); }
    for (const p of pieces) {
      const o = fr * 7;
      if (!p.live) { p.xf.set([0, -50, 0, 0, 0, 0, 1], o); continue; }
      const q = p.body.translation(), r = p.body.rotation(), v = p.body.linvel();
      p.xf.set([q.x, q.y, q.z, r.x, r.y, r.z, r.w], o);
      if (p.prevVy < -impacto.queda && v.y - p.prevVy > impacto.freio) impacts.push({ t: +agora.toFixed(3), x: +q.x.toFixed(2), y: +q.y.toFixed(2), z: +q.z.toFixed(2), v: +(-p.prevVy).toFixed(2), kind: p.kind });
      p.prevVy = v.y;
    }
    for (let k = 0; k < sub; k++) world.step();
  }
  // peça criada depois do início: quadros anteriores ficam "fora" (y = −50), o replay esconde
  for (const p of pieces) { const f0 = Math.round(p.t0 * fps); for (let fr = 0; fr < f0; fr++) p.xf.set([0, -50, 0, 0, 0, 0, 1], fr * 7); }
  const sec = (Date.now() - t0) / 1000;
  const round = (a) => Array.from(a, (x) => Math.round(x * 1000) / 1000);
  const out = { fps, frames, dur, ...extra, pieces: pieces.map((p) => ({ kind: p.kind, size: p.size, t0: p.t0, ...p.dados, xf: round(p.xf) })), impacts, marcas };
  if (saida) fs.writeFileSync(saida, JSON.stringify(out));
  console.log(`física: ${sec.toFixed(1)} s · ${pieces.length} peças · ${impacts.length} pancadas · ${marcas.length} marcas${saida ? ` -> ${saida} (${(fs.statSync(saida).size / 1e6).toFixed(1)} MB)` : ''}`);
  return out;
}
