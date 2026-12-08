// B06 — o muro novo do Campo Santo cai (Cemiterada) e a capela perde o telhado. Gravado uma vez: node fisica.mjs bake.json
// Eixos: o muro corre ao longo de z em x = 34 (6 fiadas x 22 tijolos); a multidão vem de -x e o muro cai para +x (a capela).
// Tempo da gravação: t=0 equivale a T0 da cena (11,8 s).
import { simular } from '../../../../studio/fisica/fisica.mjs';

const WX = 34, NR = 6, NC = 22, BH = 0.55, BL = 1.5, BT = 0.55;
const CX0 = 42, CX1 = 50, CZ = 6, WALLH = 3.4, RIDGE = 46, EAVE_Y = 3.75;
const TH = 0.5, SL = Math.hypot(4, 2.2);
const qz = (a) => ({ x: 0, y: 0, z: Math.sin(a / 2), w: Math.cos(a / 2) });
let apoios = [];

await simular({
  dur: 6.2, seed: 11, saida: process.argv[2] || new URL('./bake.json', import.meta.url).pathname,
  montar(F) {
    // muro: fiadas intercaladas (meio tijolo de deslocamento nas fiadas ímpares)
    for (let r = 0; r < NR; r++) for (let c = 0; c < NC; c++) {
      const z = -((NC - 1) / 2) * BL + c * BL + (r % 2 ? BL / 2 : 0);
      if (r % 2 && c === NC - 1) continue;
      F.peca('brick', [BT, BH - 0.01, BL - 0.02], [WX, BH / 2 + r * BH, z], { row: r, col: c, colour: (r + c) % 3, density: 1.6, friction: 0.8 });
    }
    // capela: paredes fixas (visual feito no style.js); telhado em duas águas feito de tábuas (peças gravadas) sobre apoios que somem
    const { RAPIER, world } = F;
    const fix = (sz, p) => world.createCollider(RAPIER.ColliderDesc.cuboid(sz[0] / 2, sz[1] / 2, sz[2] / 2).setTranslation(p[0], p[1], p[2]).setFriction(0.8));
    fix([TH, WALLH, 2 * CZ], [CX0, WALLH / 2, 0]); fix([TH, WALLH, 2 * CZ], [CX1, WALLH / 2, 0]);
    fix([CX1 - CX0, WALLH, TH], [(CX0 + CX1) / 2, WALLH / 2, -CZ]); fix([CX1 - CX0, WALLH, TH], [(CX0 + CX1) / 2, WALLH / 2, CZ]);
    fix([CX1 - CX0, 0.2, 2 * CZ], [(CX0 + CX1) / 2, 0.1, 0]); // piso
    const ang = Math.atan2(2.2, 4);
    for (const side of [-1, 1]) for (let k = 0; k < 12; k++) {
      const z = -CZ + 0.5 + k * 1.0;
      F.peca('tile', [SL, 0.16, 0.98], [RIDGE + side * 2, EAVE_Y + 1.1 + 0.1, z], { rot: qz(-side * ang), side, density: 0.8, friction: 0.7 });
    }
    apoios = [
      world.createCollider(RAPIER.ColliderDesc.cuboid(0.15, 0.2, CZ).setTranslation(RIDGE, EAVE_Y + 2.25 - 0.28, 0)),
      world.createCollider(RAPIER.ColliderDesc.cuboid(0.35, 0.18, CZ).setTranslation(CX0 + 0.1, WALLH + 0.2, 0)),
      world.createCollider(RAPIER.ColliderDesc.cuboid(0.35, 0.18, CZ).setTranslation(CX1 - 0.1, WALLH + 0.2, 0)),
    ];
    return { wallX: WX, nr: NR, nc: NC, ridge: RIDGE };
  },
  roteiro: [
    // 0,0: golpes rompem o pé do muro em três pontos; as fiadas de cima despencam para +x
    { t: 0.0, fazer(F) {
      F.marca('rachar');
      for (const p of F.pieces) if (p.kind === 'brick' && p.dados.row === 0 && [3, 4, 10, 11, 17].includes(p.dados.col)) F.tira(p);
      for (const p of F.pieces) if (p.kind === 'brick' && p.live) { const q = p.body.translation(); const near = [-6.7, -0.7, 5.0].some((zz) => Math.abs(q.z - zz) < 3.0); if (near) F.empurra(p, [0.9 + F.rnd() * 1.1, 0, (F.rnd() - 0.5) * 0.6], 3); }
      F.acorda();
    } },
    { t: 0.55, fazer(F) {
      for (const p of F.pieces) if (p.kind === 'brick' && p.live && p.dados.row <= 1 && F.rnd() < 0.5) F.tira(p);
      for (const p of F.pieces) if (p.kind === 'brick' && p.live) F.empurra(p, [1.0 + F.rnd() * 1.6, 0.2, (F.rnd() - 0.5) * 0.8], 4);
      F.acorda();
    } },
    { t: 1.15, fazer(F) {
      F.marca('telhado');
      for (const a of apoios) F.world.removeCollider(a, true);
      for (const p of F.pieces) if (p.kind === 'tile') F.empurra(p, [(F.rnd() - 0.5) * 0.8, -0.4, (F.rnd() - 0.5) * 0.8], 2);
      F.acorda();
    } },
  ],
});
