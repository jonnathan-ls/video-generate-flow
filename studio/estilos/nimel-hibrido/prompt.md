# Estilo Fixo — Nimel Híbrido (`studio/estilos/nimel-hibrido/prompt.md`)

Especificação oficial do estilo visual do canal **Nimel**, partindo sempre da base aprovada em `studio/estilos/nimel-hibrido/base/` (`nimel_kit.js` + `render_nimel.mjs`) e executada sobre o **motor único do repositório** (`.agents/skills/video/SKILL.md`, `.agents/skills/audio/SKILL.md`, `pipeline/audio/`, `pipeline/validate/` e revisão independente em contexto limpo via `.claude/agents/reviewer.md`).

## 1. Identidade Visual Travada (usuário, 2026-12-06, 2026-12-07)
- **Conceito:** caderno de campo naturalista vivo — **desenho animado em código** (caneta nanquim escura + pincel/aquarela) como fio condutor da narrativa, integrado com **recortes de vídeo real sem direitos autorais** e **camadas com recorte/profundidade 2.5D** nos momentos em que o vídeo casa 100% literalmente com a frase narrada.
- **Assinatura por micro-referências:** guardar em `knowledge/referencias/curtas/` (recortes de 2–5 s e pranchas anotadas com o que o usuário gostou e não gostou; ref: 81Wyc063P3w 3:23).
- **Paleta fixa do canal:**
  - Fundo: papel algodão creme quente `#F2ECE0` com textura orgânica sutil, grade milimetrada discreta (~5–6% opacidade em velocidade serena) e moldura dupla fina nas bordas (nunca fundo cru/liso).
  - Traço e texto principal: nanquim escuro `#18191E` (nunca esbranquiçado ou apagado).
  - Acento principal: terracota `#C8563C` (destaques, setas, círculos, riscos, músculos/elementos-chave).
  - Lavagens de pincel/aquarela de apoio: ocre `#C88A4B`, ardósia `#3A5468` e sálvia `#4B6B5D` em baixa saturação.

## 2. Regras Invioláveis de Composição, Camadas e Dinamismo (usuário, 2026-12-07; ref: 81Wyc063P3w)
1. **ZERO imagem estática / congelada esperando a fala acabar:** todo elemento desenhado nasce progressivamente em código (`inkPoly`, `inkSmooth`, `writeText`, sem ícone de caneta/pincel) e mantém micro-movimento contínuo (`K.aliveDrift`) enquanto estiver visível — nunca entrar, parar 100% estático e sair seco (usuário, 2026-12-07; ref: 81Wyc063P3w 6:40).
2. **Transições que se transformam (`K.morphRect`):** quando um cartão, selo ou quadro lateral der lugar ao destaque seguinte, transformar posição/escala suavemente na próxima composição em vez de sumir em corte seco (ref: 81Wyc063P3w 7:26).
3. **Camadas reais com ferramentas locais na GPU (`pipeline/tools/`):**
   - Rodar `.venv-ferramentas/bin/python pipeline/tools/prepara_hibrido.py <clipe_ou_foto> <pasta>` (que encadeia `cenas.py` PySceneDetect, `rostos.py` YuNet+ViTPose++, `recorte.py` BEN2 e `profundidade.py` Depth Anything V2; ou `objeto.py` SAM 2.1 para animal/objeto específico) nos materiais de destaque (ref: 5w1MaQHh-xc; 81Wyc063P3w 9:47).
   - Nos planos-herói, usar `K.drawSubjectCutout` (passando palavra-chave, seta ou lavagem de aquarela **por trás** do sujeito recortado) ou `K.drawDepthParallax` (relevo 2.5D) e usar o foco medido para nunca cortar rosto ou cabeça.
4. **Qualidade do traço:** desenhos em código com traço firme, claro e bem acabado (anatomia e silhuetas expressivas, nunca blocos/cubos genéricos esbranquiçados nem carinha infantil simples).
5. **ZERO repetição de qualquer ativo:** nenhum clipe de vídeo, desenho ou cena pode se repetir ao longo do vídeo inteiro (`pipeline/validate/repeticao_check.py` + `inventario_clipes.json`).
6. **Grid limpo e margens uniformes (`84 px` em `1920×1080`):** margem segura fixa nos 4 lados; alinhamento uniforme entre título, desenho, vídeo e legenda; nada encostando nas quinas.
7. **ZERO elemento não pedido na tela:** nunca colocar cabeçalho fixo com nome do canal, "caderno de ciência", nome de bloco ou minutagem no topo do vídeo.
8. **Vídeos reais integrados sem zoom/corte excessivo:**
   - Distribuídos de forma uniforme ao longo de todo o bloco (nunca buracos de 40–50 s sem vídeo real).
   - Sempre exibidos em **molduras 16:9 ou 4:3 inteiras** (`sketch-double`, `corner-mounts`, `polaroid-tape`), variando posição, tamanho e ângulo, respeitando `overrides.json` salvo pelo usuário na Mesa de Prévia ao Vivo.
   - **Conferência visual obrigatória** (folha de contato) de 100% dos clipes contra a frase literal antes do render (ex.: nunca clipe de parque externo quando a frase descreve interior de sala).
9. **Ritmo e passe do tédio:** dinamismo visual contínuo a cada **2–3 s** (máximo `≤ 2 s` sem mudança na introdução e `≤ 5 s` no corpo; validar com `pipeline/validate/movimento_check.py`).
10. **Todo elemento mexível na Mesa, sem marcar à mão:** todo desenho fica numa `function drawAlgo(...)`, num bloco `K.forma('nome', () => { ... })` ou usa as primitivas do kit; nada de `ctx` cru solto no `renderFrame`. O motor registra sozinho cada elemento (o render e a mesa injetam `K.grupoFn` em toda `function draw*`) e o render com `--video` **falha** se sobrar desenho solto (`__MESA_SOLTOS`) (usuário, 2026-12-08: "tem que cobrir tudo que for novo que for entrar, ser automaticamente mexível sozinho... sem ter que gastar tokens para isso").
11. **Câmera de motion graphics, não fluxo contínuo:** a câmera fica de frente para a composição e, em cada ideia, faz um movimento com intenção (zoom in, zoom out, deslize lateral e volta, destaque de um objeto), com chegada suave e uma pausa curta de leitura. A troca de cena é uma transição curta (chicote, empurrão ou cartão que se transforma). O travelling contínuo por um mundo é do Low-Poly e não entra aqui. Sem tontura: um movimento por vez e roll ≤ 1,5°. Fundo = papel de parede vivo com efeito suave e partículas; tons de apoio (ocre, ardósia, sálvia) mais fortes para dar vida (usuário, 2026-12-08: "o fluxo contínuo de movimento que é do low poly, não aqui ... motion graphics tem animação de câmeras ... zoom in, zoom out, movimentação lateral ... dá um destaque a algum objeto").

## 3. Motor Único e Portões Anti-Loop (Obrigatório — NÃO pular etapas)
1. **Copiar `studio/estilos/nimel-hibrido/base/` para `cenas/_motor/`** no início do vídeo.
2. **Portão Pré-Render Obrigatório (`pipeline/validate/pre_render_gate.py`):** antes de qualquer `--video` completo na GPU, ter `mapa.md`, folha de `stills/` (quadros parados por cena), `inventario_clipes.json` conferido e prévia liberada na **Mesa de Prévia ao Vivo (`mesa-edicao.html`)** (ref: 81Wyc063P3w 1:03, 11:59; zB0_5-e5V1Y 11:17).
3. **Trava de Cenas Aprovadas (`pipeline/validate/trava_cenas_check.py`):** toda cena marcada como `✓ Aprovada` pelo usuário em `locks.json` fica blindada — revisões de outras cenas **jamais** podem alterar os quadros das cenas travadas.
4. **Render só na GPU:** Chrome headless com `--use-angle=vulkan` + `h264_nvenc` (nunca SwiftShader nem `libx264`).
5. **Áudio pela Biblioteca Sonora Fixa da Marca + Motor de Mixagem (`.agents/skills/audio/SKILL.md`):**
   - Voz aprovada (`filme/voz/narration.wav`, Kokoro `pm_santa` 0,88 ou voz própria).
   - **Priorizar a Biblioteca Sonora Fixa da Marca** (`media/biblioteca-sons/nimel-hibrido/`, indexada com `pico_s` e CLAP `sons.py`; ref: 81Wyc063P3w 12:28) para escrita, papel, transições suaves e selos, gerando som novo só quando não houver equivalente aprovado.
   - **Música real distinta por bloco/emoção** (`pipeline/audio/mixagem.py`), nunca 1 loop único contínuo; corte seco no cartão de capítulo.
6. **Gates automáticos + Revisor independente (Portão B) + Entrega na Central e na Mesa de Prévia ao Vivo:**
   - Rodar `pre_render_gate.py`, `render_check.py`, `movimento_check.py`, `fx_check.py`, `repeticao_check.py` e `trava_cenas_check.py verificar <bloco>`.
   - Atualizar a Central do Vídeo e a Mesa de Prévia ao Vivo (`python3 pipeline/catalogo/mesa.py`) com link pelo IP da rede (`python3 pipeline/catalogo/link.py`).
