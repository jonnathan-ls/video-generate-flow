---
name: estilo-lowpoly
description: Faz cenas no estilo Low-Poly (maquete 3D facetada, câmera viajando) com o motor three.js em studio/lowpoly. Use para 15 s, amostra de 60 s ou blocos do vídeo inteiro neste estilo.
---
# Estilo Low-Poly

## Visão
Um mundo só, de maquete facetada (papel dobrado, cores chapadas e quentes, luz de sol baixa, sombra macia), atravessado por uma câmera que nunca para. Cada coisa que a narração cita está **no mundo** e se mexe: o helicóptero decola, o tanque avança, a bandeira bate. O texto na tela é pouco: rótulo de lugar/data no alto à esquerda e, no máximo, um número grande quando a narração cita um número.

**Referências (assista antes de começar):** `media/catalogo/15s/ps_lowpoly.mp4` (15 s, aprovado) e `media/catalogo/60s/lowpoly_vietna_gancho.mp4` (60 s, nota 7–8; faltou textura no mar e acabamento). O fluxo é "referência + esta skill": compare o seu quadro com o da referência, não com uma lista de regras.

## Os 5 princípios visuais que se provaram
**Câmera sempre andando** (viagem contínua; a troca de lugar é a câmera indo até lá, ou um corte seco seguindo o mesmo sentido; nada parado por mais de ~3 s). **Duas coisas vivas por tomada** (rotor e fila de gente, fumaça e bandeira, tropa e poeira). **Nariz na direção do movimento** (avião, helicóptero, barco e veículo olham para onde vão; use `LPA.face`). **Nada sem chão** (tudo pousa em chão, telhado ou água; y = 0 é o chão ou a linha d'água). **Época certa** (veículo, uniforme, bandeira e prédio do ano narrado; sem fonte, deixe neutro em vez de inventar).

## Base visual aprovada
A régua é o vídeo de 15 s `media/catalogo/15s/ps_lowpoly.mp4`, feito com `lab/bakeoff-saigon/ps-lowpoly/` a partir de `lab/bakeoff-saigon/kits/kit-style-video-prompts/low-poly.md` inteiro. O motor `studio/lowpoly/` abaixo ficou abaixo dessa régua (entorno vazio, mar pobre, som não casado): não produza nele sem antes igualar a régua lado a lado.

## Motor: `studio/lowpoly/`
- `style.js` (`window.LP`): paleta `LP.PAL`, render `LP.RENDER`, luz `LP.rig(S)` com modos `day|grey|night|dark`, `LP.ground`, `LP.smoke`, `LP.flag(kind)`, `LP.makeOverlay(words, labels)`, construtor de facetas `LP.B(seed).box/cyl/cone/ico(...).mesh()`.
- `actors.js` (`window.LPA`): `soldier`, `column`, `crowd`, `water`, `ship/steamer/freighter`, `wake`, `crane`, `c47`, `c119`, `heli`, `jeep`, `tank`, `desk`, `house`, `powerplant`, `fire`, `blast`, `pillar`, `face`. Convenção: o ator olha para +x; veículo tem `update(distância)`, helicóptero `update(t)`.
- `common.js` (`window.LPC`): `timer(WORDS)` (tempo da palavra), `pathOf`, `walker`, `handFlag`, `dateOverlay`, `statOverlay` (número grande), `pinLabel` (rótulo preso a um ponto 3D), `sfx(k)` (som com `ev(t, kind, reason, note)`), `steps`.
- Câmera: `K.look(camera, posição, alvo, fov)` e `K.focus(camera, ponto, abertura)`; easing `K.ease.*`, `K.seg(t, t0, t1)`, `K.lerp`, `K.rng(seed)`.
- **Nova peça de época** (veículo, prédio) vai para `actors.js` só se servir para outros vídeos; peça de um vídeo fica na cena.

### Contrato de uma cena `scenes/<ID>.js`
```js
window.LPScene = (props) => ({ id, name, duration: props.durationSec, render: LP.RENDER,
  build(S) { /* monta o mundo em S.scene */ return { overlay(ctx, t, w, h) {}, update(t) { /* tudo função pura de t */ } }; },
  sound(k) { /* k.play / k.noise + ev(t, kind, reason, note) para cada evento */ } });
```
Tudo é função pura de `t` (sem `Math.random`, sem timers): o render busca quadros fora de ordem. `LP.makeOverlay(words, labels)` desenha legenda por palavra; para vídeo sem legenda queimada, passe `[]` em `words`.

### Entradas e saídas
- `media/pt-br-historia/vietna/render/props/<ID>.json` → `{"durationSec": 15.0, "words": [{word,start,end}, ...]}`.
- `media/pt-br-historia/vietna/render/voz/<ID>.wav` → a narração.
- Saída em `media/pt-br-historia/vietna/render_lowpoly/`: `<ID>.mp4` (final mixado), `<ID>_events.json`, `<ID>_sfx.wav`, `<ID>_voice.wav`, `<ID>_mix.wav`.

## Passo a passo
1. **Tabela de câmera** (≤ 15 linhas, em `lab/<teste>/direcao.md` ou na pasta do vídeo): tempo → onde a câmera está e para onde anda → o que se move → palavra em que a ação cai (±0,3 s). É a direção de arte: faça você (Opus), olhando a referência.
2. **Escreva a cena** a partir do contrato acima. Para 60 s ou mais, use `scenes/ANC.js` como modelo de estrutura (mundo contínuo + tomadas por tempo).
3. **Quadros de teste** (segundos): `cd studio/lowpoly && node render.mjs <ID> --stills 1,3.5,6,8,10,12.5,14.5`. Saem em `render_lowpoly/stills/<ID>/`. Monte uma folha reduzida e confira: algo tapando o assunto? câmera atravessando objeto? algo flutuando? quadro vazio?
4. **No máximo 2 rodadas** de correção pelos quadros. Depois renderize: `node render.mjs <ID>` (1920×1080, 30 fps, 32 amostras).
5. **Gates:** `python3 pipeline/validate/render_check.py <mp4> --dur <s>` e o `fx_check` da skill `audio`.
6. Ponha o vídeo onde o usuário vê (catálogo ou pasta do vídeo) e peça a nota (≥ 7 para seguir).

## Tempos medidos
- 15 s, 1080p, 32 amostras: render + mix ~37 s. 60 s: 3 min 18 s – 3 min 27 s.
- Quadros de teste (960×540, 6 amostras): ~3 s para 9 quadros.
- 60 s do zero (direção + código + 2 renders + conferência): ~17 min, ~10 pontos do limite de 5 h.

## Erros que já custaram tempo
- Árvore ou parapeito em primeiro plano tapando o assunto; câmera atravessando grade ou parede.
- Poeira/fumaça que cobre a câmera inteira; escurecimento final em 100% vira "tela preta" no `render_check` (pare em ~80%).
- Legenda queimada sem pedir (o `makeOverlay` desenha por padrão).
