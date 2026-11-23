---
name: estilo-painted
description: Faz cenas no estilo Painted (cena 3D que sai como pintura a óleo sobre tela, pincelada grossa e trama de linho) com three.js. Use para 15 s, amostra de 60 s ou blocos de vídeo neste estilo.
---
# Estilo Painted

## Visão
Não é um cenário, é um filtro: qualquer cena 3D iluminada sai como pintura a óleo sobre tela, com pinceladas grossas que seguem a forma, cor quebrada, relevo de tinta pegando uma luz rasante, trama de linho aparecendo nos escuros finos e uma borda sem pintura, irregular. A história é um livro ilustrado sem virar página: uma tomada contínua em que cada coisa acontece e provoca a próxima (o vento passa no trigo, gira as pás, a pedra mói, a farinha vira pão). Luz quente contra sombra fria é a paleta inteira.

**Referência:** ainda não há vídeo no catálogo (`media/catalogo/`). A fonte do estilo é `lab/bakeoff-saigon/kits/kit-style-video-prompts/painted.md` (cartão do estilo + código da cena do moinho). O primeiro passo deste estilo é o teste de 15 s de Saigon (ver `CLAUDE.md`, fluxo).

## Os 5 princípios visuais
**Formas grandes e simples** (o pincel come tudo que é mais fino que ~9 px: assunto grande, com tom bem diferente do fundo; nada de modelo detalhado). **Pincelada presa à coisa** (os toques andam com a pá, o saco, o trigo; não "fervem" de um quadro para outro; só a trama da tela fica parada). **Causa e efeito em cadeia** (cada parada mostra uma coisa acontecendo que dispara a próxima; algo que viaja, vento, estrada, rio, leva a câmera). **Uma tomada contínua, na altura de quem anda** (sem corte seco; troca de lugar é a câmera indo até lá ou uma mudança de luz; nada parado > ~3 s, salvo o fecho). **Sol baixo dourado + sombra azul-violeta** (lampiões quentes, porta, janela, onde o olho deve ir; sem granulação, sem vinheta).

## Motor (three.js no Chrome headless, GPU)
Não há pasta própria ainda. Monte assim:
1. Copie `lab/bakeoff-saigon/ps-inktoon/` (palco `lib/stage.js` com `S.addFilter`, som `lib/sound.js`, `boot.js`, `index.html`, `render.mjs` já com `--use-angle=vulkan` e `h264_nvenc`) para `lab/<teste>/ps-painted/`.
2. Ponha em `ref-style.js` o bloco de estilo do `painted.md` (o segundo bloco ```js, "content" no topo) e em `style.js` a versão para a nova narração. Só o bloco "content" e o mundo mudam por história.
3. A fonte das legendas é Caveat (Google Fonts, licença OFL, uso comercial ok): deixe-a local e registre em `sources.md`.

**Receita do look (não mude):**
- **Material:** `MeshStandardMaterial` normal (luz, sombra e névoa reais) com um campo de toques (`dabField`: `sweep` para céu, água e campo; `upright` para árvore, parede, capim) que varia a cor entre `a`/`b` com acento `c`, inclina a normal (`tilt`) e põe estrias de cerda. Toques projetados de "estações" (uma por parada da câmera); objeto que se mexe tem os toques fixos na pose de repouso.
- **Paleta (hex do código):** fundo `#f0a878`; céu `#3f72c0` → horizonte `#c9a0b4`, chão `#3a4a2a`; sol `#ffc27c` (força 5,6, sombra macia); rebatida `#ff9a6a`; névoa rosada `#d9a59e` (FogExp2 0,0078); lampião `#ffa23c`; terra `#5f8a36`, `#2f6b3c`, `#a3a83a`, trigo `#dba13a`, palha `#efd07a`, barro `#a5532f`, lavanda `#7a5aa6`, areia `#e6c79c`.
- **Pós:** (1) Kuwahara anisotrópico, raio 9 px (o "pincel"); (2) relevo da tinta + trama de linho com luz do alto à esquerda, borda irregular sem tinta e canto de linho nu onde a legenda é escrita em tinta violeta. Bloom suave no sol e nos lampiões **antes** do filtro.
- **Render:** `samples 24, tone 'neutral', bloom 0.5, bloomThreshold 1.05, vignette 0, grain 0, saturation 1.12, contrast 1.04, fov 34`.
- Tudo função pura de `t`: sem `Math.random`, `Date` nem timers (use `K.rng(seed)`). Nada baixado: sem modelo, imagem, HDRI ou textura de fora.

## Passo a passo
1. **Tabela de câmera** (≤ 15 linhas, em `lab/<teste>/direcao.md`): tempo → onde a câmera está e para onde anda → o que acontece e o que isso dispara → palavra em que cai (±0,3 s). Direção de arte é do Opus.
2. **Escreva a cena** (`style.js`) partindo do kit: chão com uma função de altura, estações, câmera em `K.path`, `update(t)`.
3. **Quadros de teste:** `node render.mjs --w 960 --h 540 --samples 6 --stills 1,4,8,12`. Confira numa folha reduzida: o assunto sobrevive ao pincel? algo tapando? algo flutuando? quadro vazio?
4. **No máximo 2 rodadas** de correção. Depois: `node render.mjs --w 1920 --h 1080 --samples 24 --out <raw.mp4>` (30 fps) e `node render.mjs --sfx <sfx.wav>`.
5. Mix e montagem (skill `audio`): `bash studio/lowpoly/mix.sh <voz.wav> <sfx.wav> <mix.wav> 0.15` e `ffmpeg -i <raw.mp4> -i <mix.wav> -c:v copy -c:a aac -b:a 192k -shortest <final.mp4>`.
6. **Gates:** `python3 pipeline/validate/render_check.py <final.mp4> --dur <s>` e o `fx_check` da skill `audio`. Peça a nota ao usuário (≥ 7).

**Tempos:** ainda não medido (o filtro Kuwahara é pesado; meça os quadros de teste antes de estimar o render e anote em `knowledge/tempos.md`).

## Erros a evitar
- Detalhe fino (fio, grade, texto pequeno no 3D, gente pequena): o pincel apaga. Aumente e simplifique.
- Toques que "fervem" (ruído por quadro) ou estações faltando numa parada: a tela vira chuvisco.
- Legenda queimada sem pedir: o canto de linho escreve uma frase por bloco; para vídeo com voz, deixe só rótulo de lugar/data ou vazio.
- Vinheta, granulação ou corte seco: quebram a ideia de "uma tela só". Render fora da GPU (SwiftShader/libx264) é proibido.
