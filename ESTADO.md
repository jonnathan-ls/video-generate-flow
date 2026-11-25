# Estado para retomar (2026-11-24)
Leia `CLAUDE.md` e use a skill `video`. Histórico em `_arquivo/`: não usar para produzir.


## Vídeo em produção: cemitério embaixo do estacionamento em Salvador
- Pasta: `channels/pt-br-historia/videos/2026-11-24-cemiterio-salvador/`.
- **Roteiro v3.2 aprovado pelo revisor: 96/100.** Depois disso entraram as correções de repetição que ele pediu, e o máximo possível hoje é 98. O 100 depende de um vídeo do canal com tema parecido, que ainda não existe, para indicar no fim.
- O roteiro tem 41 cenas, ~8,6 min e alvo de 9 min (provisório). O tom é de documentário: capítulos narrados e final fechado (regra na skill `roteiro`).
- Página: `roteiro.html` (link pelo IP: `python3 pipeline/catalogo/link.py roteiro.html`).
- **Voz:** Kokoro pm_santa 0.88 (decisão do usuário, 2026-11-24). A voz clonada do usuário ficou para depois de uma gravação limpa (`knowledge/voz-clonagem.md`).
- **Próximo, pela skill `video`:**
  1. Escolher o estilo visual (catálogo aprovado).
  2. Fazer 15 s e depois 60 s, com nota ≥ 7.
  3. Fazer o vídeo inteiro.
- Pendências do vídeo: título e thumb confirmam "estacionamento + cemitério" e nunca no presente ("estacionam"); o F9 (no máximo 45 s de fala sem pausa) precisa ser conferido no áudio real.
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
