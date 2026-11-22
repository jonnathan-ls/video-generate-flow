# Estado para retomar (atualizado 2026-11-21)

Arquivo de passagem. Ao retomar, leia este arquivo, `CLAUDE.md`, `orchestra/production.json` e `AGENTS.md`.

## Onde estamos
- **Vídeo:** "Guerra do Vietnã" (54 cenas, ~21 min), em `channels/pt-br-historia/videos/2026-11-19-guerra-do-vietna/`. Roteiro aprovado; S01 aprovado. O usuário autorizou seguir todos os lotes e trocar de modelo sem pedir nova autorização; publicação continua separada.
- **L1 (S02–S06), c5:** fechado e aprovado após antecipar 0,4 s o rótulo “em 1950” de S06. `shot_check`, `scene_gates`, `render_check` e física PASS; revisão do lote V1–V10 média 4,30. S01 já estava aprovada. Ver `orchestra/results/l1-c5-qa.json` e `orchestra/results/c5-s06-label-cue.json`.
- **L1 transcrição:** S01/S02 PASS; S05 WARN (19/dezenove); S06 PASS no small; S03 “há/a” adjudicado como homófono; S04 “Ba Dinh” ouvido como “Badin” no recorte Gemini, com divergência só de grafia entre ASR. Conteúdo sem omissão ou substituição lexical; decisão registrada em `qa-lote-01.md`.
- **L1 física:** PASS formal em S02–S06: 24 perguntas, uma resposta válida por pergunta, zero falhas, Gemini 3.5 Flash-Lite via CLI autenticado sem ler `.env`.
- **Low-poly S05:** vídeo e `S05_sheet.jpg` entregues; `render_check` e transcrição PASS. `fx_check` F7 ainda falha após duas correções (7,1% das janelas abaixo de 10 dB; mediana 15,7 dB). Física sem modelo. Ver `orchestra/results/lp-base.json`; não reaplicar mais redução de FX nesta tarefa.
- **Revisão visual:** a nota válida de lote foi feita no conjunto (V1/V4/V6 são critérios agregados); média 4,30, todas ≥4. Gemini c5 aprovou S06 com 5,00 após o ajuste. As notas c3 de 4,00 por cena permanecem como diagnóstico, não como média agregada do lote.
- **Flow:** lote de seis imagens no projeto `lacre-vietna` consumiu 0 créditos. `periodo.sh` não devolveu JSON; as seis imagens não foram cortadas nem referenciadas no spec. Não usar até `periodo.sh` PASS.
- **L2–L10:** L1 cumpriu o DoD; iniciar L2 (S07–S11) e seguir em ordem. O usuário autorizou todos os lotes sem nova autorização ao atingir limites; manter gates e custo de Flow em zero. A colagem segue como estilo escolhido; o piloto low-poly é separado.

## L2 (2026-11-22): escalado depois do ciclo 2
- S07–S11 renderizadas pelo fluxo rápido. Todos os gates determinísticos PASS. A física por visão e a revisão com nota estão em `channels/pt-br-historia/videos/2026-11-19-guerra-do-vietna/qa-lote-02.md`: médias de 2,8 a 3,2, abaixo da meta.
- O defeito central é a animação de caminhada da colagem. Aguarda decisão do usuário e a comparação com o low-poly (sessão `lowpoly-l1`, resultado em `orchestra/results/lowpoly-l1.json`).
- Ferramentas novas: `orchestra/tools/visao.py` (agy isolado em pasta temporária, depois Ollama `qwen3-vl:4b`), `orchestra/tools/flow_call.py` (Flow sem LLM: `flow_agent_images` + espera no mesmo processo), `orchestra/tools/flow_open_project.cjs` (abre o projeto `lacre-vietna`), `orchestra/tools/faixas.py` e `studio/remotion/public/vietna/faixas.json` (física por faixa), `orchestra/tempos.md` (R20).
- Ollama: `OLLAMA_MODELS=~/.local/ollama/models ~/.local/ollama/bin/ollama serve` (subir se o 127.0.0.1:11434 não responder).
- R19 (iterar até o DoD), R20 (estimativa antes de executar), R21 (uma sessão por lote): ver `CLAUDE.md`.

## Decisões do usuário em 2026-11-22 (fim desta sessão)
- **Low-poly pausado.** O usuário viu os primeiros 15 s do piloto do Sonnet e encerrou: ficaria bom só depois de muitas iterações. Retomar depois, numa sessão isolada, com a direção de arte escrita pelo Opus.
- **A direção de arte visual é sempre do Opus (maestro).** Modelos menores só executam a partir de um brief de arte preciso.
- **Antigravity sem cota:** o reinício é em ~160 h, mesmo no plano Plus. O Ollama local vira a rota de visão padrão; escolher o melhor modelo para a RTX 3060 6 GB / 16 GB de RAM (testar contra `lab/visao-teste/gabarito.json`; o `qwen3-vl:4b` fez 7/8).
- **Relatórios:** mostrar com imagem ou vídeo e pouco texto; o usuário não entendeu o relatório em tabela do L2.
- **Pedido para a próxima sessão:** revisar o fluxo inteiro (gargalos, lacunas, tempo) com foco em manter ou melhorar a arte visual, as animações e os efeitos que prendem a atenção; depois retomar o L2 (defeito: caminhada da colagem).

## Próximo passo
- L1 está fechado; planejar e produzir L2 (S07–S11) em fluxo A/B/C, com imagens do Flow apenas a 0 crédito.
- Continuar para L3–L10 conforme cada DoD passar; se o executor/modelo atingir limite, alternar pelo fluxo registrado sem pedir nova autorização.
- Não publicar. Antes de publicar ainda faltam R13 (termos comerciais do Flow) e fontes iconográficas em `sources.md`.

## Infra que funciona
- Render na GPU: Remotion `--gl=vulkan`; three.js/HyperFrames no Chrome headless com Vulkan; ffmpeg `h264_nvenc`. Nunca SwiftShader, Swangle ou libx264.
- Fila com Flow: `orchestra/fila.sh`; sem Flow: `orchestra/paralelo.sh <N> <lista>`; executores: `orchestra/run.sh claude|opencode|gemini|dsh <id> [modelo]`.
- Flow: um projeto por produção (`lacre-vietna`); imagens em lote via Flow Agent, Grid S, 16:9, 0 crédito. Erro do Agent é falha; sem fallback imagem por imagem.
- Quadros: `bash orchestra/tools/quadros.sh <SXX> <tempos|auto> [props]`. O render final cria `SXX_sheet.jpg`; a revisão visual final é do orquestrador.

## Histórico útil
- Comparativo Saigon: `lab/bakeoff-saigon/out/comparativo_saigon_r3.mp4`; preferência do usuário foi colagem. Ink and Toon e Low-Poly ficam para outros temas salvo decisão posterior.
- Cotas atuais: OpenCode grátis retornou `Free usage limit reached` também em `nemotron-3.5-super-vl-free`; Gemini visual respondeu no c5; Sonnet CLI não autenticado; DeepSeek continua sob o freio de US$ 0,10. Trocar modelo/caminho sem repetir tentativa idêntica; não gastar créditos.

## Lab Saigon rodada 4 — PAUSADO pelo usuário (2026-11-22 ~15h, consumo alto)
- Briefs prontos, nada concluído: `orchestra/tasks/bk-ps-{spotlight,inflated,painted,voxel,pencil,shadowbox}.md` (listas `orchestra/lista-lab-r4.txt`) e estilos só em imagens `est-{croche,cartoon,3d-cine}.md` (`orchestra/lista-lab-estilos.txt`). Pode haver código parcial em `lab/bakeoff-saigon/ps-*/` e `est-*/`.
- Galeria: `python3 lab/bakeoff-saigon/galeria.py` gera `lab/bakeoff-saigon/out/galeria.html`; abrir com `python3 -m http.server 8780 -d lab/bakeoff-saigon/out`.
- Para economizar ao retomar: 1 tarefa por vez (`paralelo.sh 1`), começando pelos 2 estilos que o usuário mais quer ver.
