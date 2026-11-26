# Física real nas cenas (Rapier)

Aprovada pelo usuário em 2026-11-25 (prédio desabando, `lab/predio-fisica`, vídeo `out/predio_desabando.mp4`).
Licença: Rapier Apache-2.0 (`knowledge/licenses.md`). Roda na CPU uma vez por cena (o prédio: 1,3–1,5 s); o render continua na GPU.

**Quando usar:** desabamento, explosão que espalha coisas, pilha que cai, objetos atirados, dominó. Movimento que a física
faria melhor que uma curva desenhada à mão. Não usar para câmera, texto ou movimento de personagem.

## Como funciona
1. **Gravar** (`fisica.mjs`, Node): a cena descreve as peças (caixas) e o roteiro (o que quebra e quando). A simulação grava
   posição e giro de cada peça a 60 quadros/s e as **pancadas** (quando uma queda para de repente). Resultado: um JSON.
2. **Tocar** (`replay.js`, no navegador): o estilo desenha cada peça do seu jeito e só lê a gravação. Quadro t é sempre
   igual: render por trechos e cache continuam valendo.
3. **Som:** `FISICA.sons(bake)` agrupa as pancadas em eventos (grave para peça grande, entulho para caco), com `som` para o
   Earshot. A cena chama `k.P(...)` e `k.ev(t, kind, nota, undefined, som)`.

## Na cena de um bloco (motor `_motor`)
1. `cenas/<ID>/fisica.mjs` importa `simular` de `studio/fisica/fisica.mjs` (caminho relativo) e grava `cenas/<ID>/bake.json`.
   Modelo: `exemplos/predio.mjs`. Rodar: `node cenas/<ID>/fisica.mjs cenas/<ID>/bake.json`.
2. No `style.js` da cena: `window.PRELOAD = [fetch('./bake.json').then(r => r.json()).then(b => (window.BAKE = b))]`.
   O `boot.js` já carrega o `replay.js` (`window.FISICA`).
3. `build`: um mesh por peça (`bake.pieces[i]`: `kind`, `size`, dados livres como `floor`, `colour`); `update(t)`: `FISICA.posar(BAKE, t, meshes)`;
   tremida: `FISICA.tremida(BAKE, t)`; poeira nas `marcas` e nas pancadas fortes (ver `lab/predio-fisica/style.js`).
4. Som: `for (const s of FISICA.sons(BAKE, { somGrande: '...', somPequeno: '...' })) { k.P(s.kind, T0 + s.t, { gain: s.gain, pan: s.pan }); k.ev(T0 + s.t, s.kind, s.nota, undefined, s.som); }`.

## API da gravação (`F` dentro de `montar` e do `roteiro`)
- `F.peca(kind, [l, a, p], [x, y, z], { density, friction, restitution, acordada, ...dados })`: caixa dinâmica; começa parada.
- `F.fixa([l, a, p], [x, y, z])`: obstáculo fixo (não gravado). Chão em y = 0 já existe (`chao: false` tira).
- `F.tira(p)`, `F.empurra(p, [vx, vy, vz], giro)`, `F.quebrar(p, { n, tam, alt, vel, sobe, giro })`, `F.acorda()`, `F.marca(nome, dados)`, `F.rnd()` (determinístico).
- `simular({ dur, fps = 60, sub = 4, seed, montar, roteiro: [{ t, fazer(F, t) }], saida, impacto: { queda, freio } })`.

## Medidas (prédio, 2026-11-25)
- 389 peças, 475 pancadas, gravação 5,2 MB; o exemplo reproduz a gravação aprovada idêntica (diferença 0 m no último quadro).
- Pancada = velocidade de queda > 1,6 m/s que freia > 1,4 m/s num quadro (calibrado a olho e ouvido no prédio; provisório para outros materiais).
- Som: no máximo 40 eventos por cena, os mais fortes (a mixagem embola acima disso; provisório, medir no primeiro bloco real).
