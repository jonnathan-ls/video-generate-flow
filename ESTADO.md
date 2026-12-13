# Estado atual

**Estilo do vídeo:** `desktop` (`studio/estilos/desktop/prompt.md` + base em `studio/estilos/desktop/base/`) — escolhido pelo usuário em 2026-12-08 com liberdade de direção de arte; o estilo `nimel-hibrido` abaixo fica como histórico.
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

## Etapa atual (2026-12-09, 22:40) — Low-Poly rodada 9 em andamento (feedback do usuário: mais cortes sem repetir, motion graphics, abertura 0–7 s forte, música, vídeos reais mais longos e dentro da narração)
- Ordens do diretor: `videos/2026-12-06-o-olhar-deles/lowpoly/ordens_r9.md` (por bloco, com tempos e recortes reais); auditoria e banco de recortes livres: `lowpoly/auditoria_r9.md`; créditos: `lowpoly/clipes_usados.md`. Brief dos produtores (Sonnet, 1 por grupo de blocos, só mexem no `style.js` do bloco): ordens + `flock <gpu.lock> bash _motor/bloco.sh LXX > logs/r9_bloco_LXX.log`.
- **Prontos na r9 (GATE som 0 erro, render_check PASS):** L01 (169 s), L02 (324), L04 (543), L05 (228), L08 (526), L09 (171), L10 (406), L11 (298), L03 (138 + 99), L06 (360), L07 (116). **Os 11 blocos da r9 estão prontos** (nenhum montado ainda). `style.js` antigos em `lowpoly/logs/LXX.style.pre_r9`.
- **Conferir:** no L11 conferir plaquinhas dos cortes 0,6–3 s, podem estar cortadas no topo). Conferir `logs/r9_bloco_LXX.log` termina com "pronto em" + "GATE som: 0 erro(s)"; se não, rodar o bloco de novo.
- **Antes de publicar:** `parte1/clips/dog_5.mp4` (L02, 106,5–110,3 s) e `dog_6.mp4` (L05, corgi, Mixkit) sem origem/licença em `sources.md`: achar a fonte ou trocar o recorte.
- **Desvios aceitos dos produtores:** L02 ancorado nas palavras reais (71,05 e 105,6, não 69,1/100,6); L03 lobo real só 3,1 s; L10 real da ressonância 4,5 s (não 6); L08 62,65–67 s plano largo no lugar do close dos tubos; L11 relógio (6,9 s) parcialmente coberto pela TV.
- **2026-12-09 23:56: filme r9 COMPLETO com música** em `lowpoly/out/o_olhar_deles_lowpoly_final.mp4` (mapa `lowpoly/musica_r9.json`; render_check PASS; fx_check F7 ok, F6 sincronia falha em L04/L05/L06/L08 = paper@56,6 'bebe', shutter@31,9 'mae', 2 swish; movimento_check FAIL câmera calma, aceito). Cópia leve enviada ao usuário. Aguarda nota dele. Música: só 7 faixas escuras no arquivo, conferir se ele gosta.
- **Próximos passos (antigos):** (1) folha de contato por bloco: sem assunto repetido em sequência, 0–7 s rico, reais não congelados; (2) montar filme + render_check (--dur 635.09) + fx_check + movimento_check --intro 60; (3) música por capítulo com `pipeline/audio/music_map.py` (clima por capítulo e corte seco em cada cartão, ver seção Música de `ordens_r9.md`); (4) cópia leve 360p ≤30 MB para o chat + `media/catalogo/o-olhar-deles-lowpoly.mp4`; (5) tempos em `knowledge/tempos.md`, créditos Wikimedia em `sources.md` e na descrição (wm_wolf_gaze_range CC BY 2.5 Range/Virányi; wm_dog_fmri_berns CC BY 2.5 Berns; wm_eastern_wolves e wm_wolf_broll_nps conforme `clipes_usados.md`); (6) nota do usuário → thumbs finais → upload privado.
- Rodada 8 (anterior, válida até a r9 fechar): `lowpoly/out/o_olhar_deles_lowpoly.mp4` 635,13 s, render_check PASS.

## Etapa anterior (2026-12-08) — Filme completo no estilo desktop (substituído pelo Low-Poly)
- **Filme:** `videos/2026-12-06-o-olhar-deles/filme/desktop/out/final_desktop.mp4` (623,16 s, 1080p, som Earshot + música por capítulo). Código: `filme/desktop/{cenas.js,motor.js,render.mjs,som_desktop.py}`.
- Gate de som: F7 passa no mix bruto (23,8 dB); restam 6 F9 = pausas da narração aprovada (igual ao filme antigo).
- Próximo: Portão B do revisor → nota do usuário → thumbs finais → upload privado (créditos Wikimedia `FAL-1.3`/`CC BY-SA` na descrição).

## Histórico — etapa anterior (nimel-hibrido)
- **Etapa 3 (1ª Parte Real `B01` v8 — `00:00–01:24`) + Bloco 2 (`B02` — `01:24–02:25`):** AMBOS prontos na central única (`media/catalogo/nimel-o-olhar-deles.html` → `nimel-parte1-v8-motor.mp4` e `nimel-bloco2-v2-motor.mp4`), com todos os refinamentos do usuário (2026-12-07) aplicados, **16/16 clipes únicos literais**, 4/4 gates PASS (`render_check`, `fx_check`, `movimento_check`, `repeticao_check`) e **Portão B APROVADO na Rodada 2 (`B01 v8 = 9,6/10` · `B02 = 9,5/10`)** em `logs/revisao-b01v8-b02-portaoB.md`.
- **Etapas 4–6 (Capítulos 1–4 `02:25–10:23`, revisão final e upload privado):** aguardam o "ok" do usuário após assistir `B01 v8` + `B02`; lembrar de incluir créditos Wikimedia (`FAL-1.3` / `CC BY-SA`) na descrição final. Nada público sem `approval.md` + citação literal.

- **2026-12-10: "O olhar deles" enviado como PRIVADO, ID giQHYclJRPc** (https://youtu.be/giQHYclJRPc), legenda pt-BR e miniatura A aplicadas. Agendamento 11/12 9h NÃO feito: o gate de status recusa pular de `idea` para `publish_approved` e o hook bloqueia sem a janela; precisa percorrer o status_gate ou o usuário liberar. Tela final não ligada (nenhum vídeo público do tema). 8 clipes Mixkit Restricted foram trocados por Free/CC (ver `lowpoly/clipes_usados.md`, `sources.md`, folha `lowpoly/logs/r9_troca_licenca.jpg`).
- 2026-12-10: giQHYclJRPc PRIVADO, NÃO agendado. Trava de status parou em 'produced'/'qa_passed': filme tem FAIL real (fx_check F6 sincronia em L04/L05/L06/L08; movimento_check câmera calma). Não contornado. Usuário agenda no Studio (11/12 09:00) ou pede correção.
