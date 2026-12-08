# Estado atual

**Estilo do vídeo:** `nimel-hibrido` (`studio/estilos/nimel-hibrido/prompt.md` + kit compartilhado `cenas/_motor/nimel_kit.js`) — desenho animado progressivo ao vivo em código (sem ícone de caneta/pincel), escrita progressiva, papel calmo e partículas lentas, recortes de vídeo real 16:9 maiores com 3 molduras sketch dentro das margens de 84 px, rodando **obrigatoriamente sobre o motor único do repositório** (`.agents/skills/video/SKILL.md`, `.agents/skills/audio/SKILL.md`, `pipeline/audio/`, `pipeline/validate/` e `.claude/agents/reviewer.md`).
**Vídeo atual:** `videos/2026-12-06-o-olhar-deles/` — *"Seu Cachorro Mudou o Próprio Rosto Para Te Olhar"*.
**Central única do vídeo:** `media/catalogo/nimel-o-olhar-deles.html` (link via `python3 pipeline/catalogo/link.py nimel-o-olhar-deles.html`).

## O que já está pronto e APROVADO (NÃO refazer)
1. **Tema + Embalagem:** CONCLUÍDA (título e capas A/B/C em `packaging.md`).
2. **Pesquisa + Roteiro:** CONCLUÍDA (`approval.md` `APROVADO_ROTEIRO: sim`, 4 estudos primários em `sources.md`, roteiro em `script.md`).
3. **Narração, Alinhamento, Legenda e Metadados:** PRONTOS (`filme/voz/narration.wav` 622,6 s Kokoro `pm_santa` 0,88; `filme/voz/words.json`; `filme/legenda.srt`; `filme/timeline.json`; `metadata.md`).

## Blindagem contra o loop de revisão (2026-12-07, pronta)
- **Mesa de prévia:** `python3 pipeline/catalogo/link.py mesa-edicao.html` — bloco animado com voz antes do render (~10 quadros/s), botão "render pronto" fluido, "Mexer no quadro": arrastar, aumentar e girar qualquer clipe, texto ou desenho com o dedo (salva `overrides.json`, o render usa), "Selecionar vários" (ou Shift+clique) move, gira e aumenta vários juntos; o motor registra sozinho todo desenho novo de qualquer cena/vídeo (sem marcar à mão) e o render `--video` bloqueia se sobrar desenho solto (regra 10 do `prompt.md`, 2026-12-08), feedback por cena e segundo, "Aprovar esta cena" e "Liberar render". Servidor: `pipeline/catalogo/serve.py` (8780) com `mesa.py`.
- **Portão antes do render** (`pre_render_gate.py`, automático no `render_nimel.mjs --video`): B01 e B02 hoje só falham em "prévia não liberada na mesa" (esperado).
- **Trava de cenas** (`trava_cenas_check.py`): nenhuma cena travada ainda; o usuário aprova na mesa.
- **Biblioteca fixa de sons:** `media/biblioteca-sons/nimel-hibrido/` com 52 sons dos blocos B01 e B02 (`biblioteca_sons.py`).
- **Marcar no quadro (mesa):** circular/tocar um elemento → comentário preso a ele em `<bloco>/marcas.json`; aplicar só quando o usuário pedir.
- **Análise do loop + proposta de páginas e limpeza:** `python3 pipeline/catalogo/link.py analise-loop.html` — páginas, versões e testes velhos arquivados (movidos, nada apagado) fora do projeto, em `../ai-youtube-channel-arquivo/` (2026-12-07; só o kit é versionado).
- Decidido: sem FilmCraft (só abre MP4 pronto; nossas cenas são código e só a mesa mostra antes do render).

## Etapa atual — Aguardando validação do usuário na 1ª Parte (v8) e no Bloco 2 (Ponte + Cap. 1)
- **Etapa 3 (1ª Parte Real `B01` v8 — `00:00–01:24`) + Bloco 2 (`B02` — `01:24–02:25`):** AMBOS prontos na central única (`media/catalogo/nimel-o-olhar-deles.html` → `nimel-parte1-v8-motor.mp4` e `nimel-bloco2-v2-motor.mp4`), com todos os refinamentos do usuário (2026-12-07) aplicados, **16/16 clipes únicos literais**, 4/4 gates PASS (`render_check`, `fx_check`, `movimento_check`, `repeticao_check`) e **Portão B APROVADO na Rodada 2 (`B01 v8 = 9,6/10` · `B02 = 9,5/10`)** em `logs/revisao-b01v8-b02-portaoB.md`.
- **Etapas 4–6 (Capítulos 1–4 `02:25–10:23`, revisão final e upload privado):** aguardam o "ok" do usuário após assistir `B01 v8` + `B02`; lembrar de incluir créditos Wikimedia (`FAL-1.3` / `CC BY-SA`) na descrição final. Nada público sem `approval.md` + citação literal.
