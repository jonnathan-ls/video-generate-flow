// Exemplo aprovado (2026-11-25, ../ai-youtube-channel-arquivo/lab/predio-fisica, Low-Poly): prédio de 5 andares cede pelos pilares do térreo.
//   node exemplos/predio.mjs [saida.json]
import { simular } from '../fisica.mjs';

const T_LEFT = 0.9, T_RIGHT = 1.1, CRUSH = [1.45, 1.85, 2.2, 2.5];
const BX = 4, BZ = 3, BAY = 1.0, FH = 0.95, SLAB = 0.14, WALL = 0.18, FLOORS = 5, PIL = 1.0;
const W = BX * BAY, D = BZ * BAY;
let altura = 0;

// carga: os pilares de um lado somem e viram 5 cacos que voam para o lado
function carga(F, side) {
  for (const p of F.pieces) {
    if (p.kind !== 'pillar' || p.dados.side !== side || !p.live) continue;
    const q = p.body.translation();
    F.marca('carga', { x: +q.x.toFixed(2), y: 0.5, z: +q.z.toFixed(2) });
    F.tira(p);
    for (let c = 0; c < 5; c++) {
      const s = 0.1 + F.rnd() * 0.08;
      const ch = F.peca('chunk', [s, s * (0.7 + F.rnd() * 0.6), s], [q.x + (F.rnd() - 0.5) * 0.15, 0.15 + c * 0.17, q.z + (F.rnd() - 0.5) * 0.15], { density: 2 });
      const a = F.rnd() * Math.PI * 2;
      F.empurra(ch, [Math.cos(a) * (1.5 + F.rnd() * 2.5) + side * 1.2, 1 + F.rnd() * 2.5, Math.sin(a) * (1.5 + F.rnd() * 2.5)], 20);
    }
  }
  F.acorda();
}
// andar cede: as paredes dele viram cacos sob o peso
function cede(F, floor) {
  F.marca('andar', { floor });
  for (const p of [...F.pieces]) if (p.live && p.dados.floor === floor && (p.kind === 'wallX' || p.kind === 'wallZ')) F.quebrar(p, { n: 3 });
  F.acorda();
}

await simular({
  dur: 6.5, seed: 7, saida: process.argv[2] || new URL('./predio.json', import.meta.url).pathname,
  montar(F) {
    for (let i = 0; i <= BX; i++) for (const k of [0, BZ]) F.peca('pillar', [0.26, PIL, 0.26], [-W / 2 + i * BAY, PIL / 2, -D / 2 + k * BAY], { side: Math.sign(-W / 2 + i * BAY + 0.01), density: 2 });
    for (let i = 0; i <= BX; i += 2) F.peca('pillar', [0.26, PIL, 0.26], [-W / 2 + i * BAY, PIL / 2, 0], { side: Math.sign(-W / 2 + i * BAY + 0.01), density: 2 });
    let y = PIL;
    for (let f = 0; f < FLOORS; f++) {
      for (let i = 0; i < BX; i++) for (let k = 0; k < BZ; k++) F.peca('slab', [BAY - 0.01, SLAB, BAY - 0.01], [-W / 2 + (i + 0.5) * BAY, y + SLAB / 2, -D / 2 + (k + 0.5) * BAY], { floor: f, density: 1.4 });
      y += SLAB;
      const wy = y + (FH - SLAB) / 2, wh = FH - SLAB;
      for (let i = 0; i < BX; i++) for (const s of [-1, 1]) F.peca('wallX', [BAY - 0.02, wh - 0.01, WALL], [-W / 2 + (i + 0.5) * BAY, wy, s * (D / 2 - WALL / 2)], { floor: f, colour: (i + f) % 2 });
      for (let k = 0; k < BZ; k++) for (const s of [-1, 1]) F.peca('wallZ', [WALL, wh - 0.01, BAY - WALL * 2 / BZ - 0.02], [s * (W / 2 - WALL / 2), wy, -D / 2 + WALL + (k + 0.5) * (D - 2 * WALL) / BZ], { floor: f, colour: (k + f) % 2 });
      y += wh;
    }
    for (let i = 0; i < BX; i++) for (let k = 0; k < BZ; k++) F.peca('roof', [BAY - 0.01, SLAB, BAY - 0.01], [-W / 2 + (i + 0.5) * BAY, y + SLAB / 2, -D / 2 + (k + 0.5) * BAY], { floor: FLOORS, density: 1.4 });
    y += SLAB;
    F.peca('tank', [0.8, 0.5, 0.6], [0.9, y + 0.25, -0.3], { floor: FLOORS + 1 });
    altura = y;
    return { height: y, tLeft: T_LEFT, tRight: T_RIGHT };
  },
  roteiro: [
    { t: T_LEFT, fazer: (F) => carga(F, -1) },
    { t: T_RIGHT, fazer: (F) => carga(F, 1) },
    ...CRUSH.map((t, f) => ({ t, fazer: (F) => cede(F, f) })),
  ],
});
