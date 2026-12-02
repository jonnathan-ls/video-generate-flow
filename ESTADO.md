# Estado para retomar (2026-11-29)
Leia `CLAUDE.md` e use a skill `video`. Histórico em `_arquivo/`: não usar para produzir.


## Diagnóstico "por que não viraliza" (2026-12-01)
4 hipóteses (título sem âncora → Sugeridos fora do nicho; título sóbrio sem estaca; vídeo ~11 min vs mediana 28 dos estouros; abertura abstrata/adiada) em `knowledge/referencias/estouros/diagnostico.md`; técnicas da Aprilynne em `knowledge/referencias/aprilynne/principios.md`; já entraram nas skills roteiro, package e radar. Decidido: longos de 20–30 min (usuário); 2 de 3 temas amplos (Claude, provisório, recalibrar após 6 vídeos).

## Vídeo programado: cemitério embaixo do estacionamento em Salvador
- Pasta: `channels/pt-br-historia/videos/2026-11-24-cemiterio-salvador/`.
- **Status (2026-11-29):** **Programado para 29/11/2026 às 10:00 (horário de Brasília, GMT-0300)** — `video_id`: `fIWCn02Saxo` · Link público: `https://youtu.be/fIWCn02Saxo` · Studio: `https://studio.youtube.com/video/fIWCn02Saxo/edit`.
- **Embalagem e detalhes no Studio:** Título T1 (`"O estacionamento que escondeu um cemitério em Salvador"`), Teste A/B (Somente miniatura) com 3 miniaturas (`A.jpg` T05 "ATÉ 100 MIL?", `B.jpg` T01 "EMBAIXO DO ASFALTO", `C.jpg` T04 "1835 x HOJE" — ativa automaticamente ao publicar), playlist pública `"História do Brasil"`, 13 tags, legenda `legenda.pt-BR.srt`, sem restrições de direitos autorais ou diretrizes, `Não é conteúdo para crianças` e `Não` para conteúdo alterado/sintético e promoção paga (`approval.md` aprovado pelo usuário).
- **Checkpoints de métricas (skill `canal`):** `24h: 30/11 10h` · `72h: 02/12 10h` · `7d: 06/12 10h` · `28d: 27/12 10h`.
- **Roteiro:** v3 aprovada pelo usuário em 2026-11-25 (`research/script-v3.md`). Ele pediu 16–18 min, fim com pergunta, próximo vídeo e inscrição sutil, e imagens de arquivo em molduras simétricas: **v4 em `script.md`, aprovada pelo usuário em 2026-11-25 ("Aprovado, pode prosseguir.")** (marcas NOVO/MUDOU v4; fontes novas F46–F48).
- A v4 tem 70 cenas e ~16,0 min, com no máximo 42 s de fala seguida (alvo 17 min no `brief.md`). O tom é de documentário: capítulos narrados e final fechado (regra na skill `roteiro`).
- Página: `roteiro.html` (link pelo IP: `python3 pipeline/catalogo/link.py roteiro.html`).
- **Voz:** Kokoro pm_santa 0.88 (decisão do usuário, 2026-11-24). A voz clonada do usuário ficou para depois de uma gravação limpa (`knowledge/voz-clonagem.md`).
- **Estilo: Low-Poly** (escolha do usuário, 2026-11-25: "Vamos seguir com o low poly."). 15 s em `lab/cemiterio-15s/lowpoly/` (app: `cemiterio-15s.html`; Shadow Box ao lado, não escolhido). Fracos a corrigir no 60 s: arqueólogos pequenos no plano alto, fundo do buraco escuro demais (camadas não se leem), baía lisa, cordas da lona poluem.
- **Filme v7 (Opção A — "O Raio-X do Estacionamento"):** `media/pt-br-historia/cemiterio/final/filme.mp4` (**10:40,4 / 640,41 s**, symlink `media/catalogo/cemiterio-filme.mp4` e `cemiterio-final/`). Todas as **14/14 peças v7** (`B01–B10` + `CP1–CP4` de 2 s) renderizadas na GPU (Low-Poly 1080p 32 spp + NVENC) e mixadas em camadas com as 6 faixas licenciadas da YouTube Audio Library (`voz−música = 25,0–25,2 dB`). **Gates globais (`logs/v7-filme-gates.log`):** `render_check` **PASS** (`-15,7 LUFS`, `-2,2 dBTP`, `tela_preta: []`, `congelado: []`, `silencio: []`) e `fx_check` **PASS** (`0 erros`: `F7` 2,0% / mediana 23,2 dB, `F9` 33,4 s máx., `F10` 32/32 respiros audíveis, `F12` 32/32, `F13` 159/159 sons de ação).
- **Shorts (2026-12-01):** os 3 Shorts **agendados** e ligados ao longo (fIWCn02Saxo), conferido no Studio: 1º `Go4N2hVkyRU` 01/12 17:00, 2º `4fThVw8w1YM` 02/12 12:00, 3º `D90znlbhgm4` 03/12 10:00 (Brasília); aprovação em `approval.md`. **Falta:** fechamento do vídeo (skill `publicar` passo 5: mover entrega para `media/.../final/` + limpeza com ok do usuário) e checkpoints de métricas dos Shorts.
- **Fechamento (2026-11-29):** entrega final consolidada em `media/pt-br-historia/cemiterio/final/` (`filme.mp4`, `legenda.pt-BR.srt`, `thumbs/{A,B,C}.jpg`); `pipeline/limpeza.py video media/pt-br-historia/cemiterio --apagar` liberou **53,07 GB**; página única de pós-produção gerada (`pos-producao.html`). Próximo: acompanhar checkpoints de métricas e iniciar **Gestapo**. Conflito antigo: `status_gate.py` exige 2 porcentagens nas hipóteses para passar de packaged a structured; não inventadas, `brief.md` segue `packaged`.
- **GPU (2026-11-24):**
  - Whisper e Kokoro agora rodam só na GPU (`pipeline/gpu.py`, onnxruntime-gpu). Antes caíam no processador sem avisar.
  - Se a GPU falhar, o programa para com erro, sem trocar para o processador.

## Gestapo (escolhido em 2026-11-24, antes do cemitério; segue na fila)
- Pré-produção fechada: página `pesquisa.html` do app (link pelo IP: `python3 pipeline/catalogo/link.py pesquisa.html`), dados em `channels/pt-br-historia/pre-producao/2026-11-24.json` e `.md`. Gestapo: procura 200 buscas, 1 concorrente em PT nos últimos 120 dias, prova só fora do Brasil (ES 289 mil).
- Ângulo candidato (ainda não verificado): "a Gestapo era pequena e funcionava com a denúncia dos próprios vizinhos". Só existe um vídeo sobre Gestapo e Brasil (Olga Benário, Desarquivado, 1 mil views), que serve só como capítulo.
- Próximo: criar `channels/pt-br-historia/videos/2026-11-24-gestapo/` (brief) e fazer a skill `video-research`, com o **passo 5b (recorte exato, PT e EN, transcrições)** antes de fixar narrativa e título. Riscos: nazismo (thumb sem símbolo em destaque, sem imagem de vítima).

## Limpeza e próximo vídeo (2026-11-24)
- Vietnã publicado (24/11 09:00): entrega em `media/pt-br-historia/vietna/final/` (filme, SH1–3, `.srt`, thumbs, capas). Cache de blocos, `render/`, `render_v2/`, vozes de teste e `lab/vietna-*` apagados (10 GB). **O Vietnã não pode mais ser refeito por trecho.** Fonte Anton em `media/pt-br-historia/brand/fonts/`.
- Backlog e radar de 19/11 foram para `_arquivo/radar-2026-11-19/` (fluxo antigo). Próximo tema sai só da pré-produção atual (skill `radar`).
- Regra contra acúmulo: `pipeline/limpeza.py` (skill `publicar`, passo de fechamento).

## Vietnã: acompanhamento
- Publicado em 24/11 09:00 (4pRRuWLEJVQ); Shorts agendados 24/11, 25/11 e 26/11 com o longo como vídeo relacionado.
- Falta: checkpoints 24 h, 72 h, 7 d e 28 d (skill `canal` §2 e §4); tornar pública a playlist "Grandes temas do mundo" (aguarda o ok do usuário); comentário fixado.
- Histórico da produção (motor de blocos, ajustes, decisões): `_arquivo/refatoracao-2026-11-24/ESTADO-vietna-ate-2026-11-24.md`. O motor está em `channels/pt-br-historia/videos/2026-11-19-guerra-do-vietna/cenas/_motor/` (como usar: skill `estilo` §Motor de blocos).

## Estrutura das instruções (2026-11-24)
- Entrada: `CLAUDE.md` (regras) → skill **`video`** (diz a etapa e a referência). Uma referência por etapa, lida só na hora: `radar`, `estilo` (+ prompt inteiro do estilo), `video-research`, `package`, `roteiro` (+ `rubrics/roteiro.md`), `video/etapas/mapa-de-cenas.md`, `audio`, `legenda`, `publicar`, `canal`, `crescimento`.
- Agentes: `producer` (render em contexto limpo) e `reviewer` (revisão independente).
- Aprendizados num lugar só: `channels/<canal>/learnings.md` (Caderno + Regras + Métricas).
- Hooks do projeto (`.claude/settings.json`): `guard.py` (publicação e licença) + verificação da resposta final e de render fora da GPU.
- O que saiu e por quê: `_arquivo/refatoracao-2026-11-24/README.md`.
