---
name: video
description: Skill mestra de um vídeo do canal, do tema à publicação. Diz em que etapa o vídeo está e qual arquivo abrir agora. Use no começo de toda sessão de produção, ao retomar um vídeo ("onde paramos?", "segue o vídeo") e antes de passar para a etapa seguinte.
---
# Vídeo: da ideia à publicação

Esta skill só orienta. Cada etapa tem **uma** referência, lida **na hora** da etapa e não antes (contexto curto = decisão melhor; teste de 2026-11-22: prompt inteiro do estilo + brief curto venceu o protocolo cheio).

## 1. Onde estamos
1. Leia `ESTADO.md` (vídeo ativo e pendências).
2. Na pasta do vídeo (`channels/<canal>/videos/<AAAA-MM-DD-slug>/`), a primeira etapa cujo **sinal de pronto** falta é a etapa atual. O campo `status:` do `brief.md` não serve de guia (fica atrás); só o `status_gate.py` o muda.
3. Leia só a referência da etapa atual e trabalhe até o sinal de pronto. Depois, atualize `ESTADO.md` numa linha e siga.

## 2. Etapas
| # | Etapa | Leia (só agora) | Pronto quando |
|---|---|---|---|
| 0 | Tema | skill `radar` | o usuário escolheu na página `pesquisa.html`; pasta do vídeo criada com `brief.md` |
| 1 | Estilo | `studio/escolha-estilo/README.md` (top 7 com imagem: nossos + Opuscar, escolhido pelo Opus pelo tema) | o usuário escolheu pelo número; se for do Opuscar, prompt nosso + 15 s antes |
| 2 | 15 s | skill `estilo` | nota do usuário ≥ 7 (`ESTADO.md`) |
| 3 | Pesquisa | skill `video-research` | `research.md` com `## Recorte já feito` |
| 4 | Embalagem | skill `package` | `packaging.md` com `ESCOLHA_USUARIO` (só o título agora: é o contrato; thumb só depois do vídeo pronto, imagem no Google Flow, nunca quadro do vídeo) |
| 5 | Roteiro | skill `roteiro` | `review.md` APROVADO e `approval.md` `APROVADO_ROTEIRO: sim` com citação |
| 6 | 60 s | skill `estilo` (trecho real do roteiro, lado a lado com a régua) | nota ≥ 7 |
| 7 | Mapa de cenas | `etapas/mapa-de-cenas.md` (nesta pasta) + `studio/estilos/<estilo>/prompt.md` inteiro (quadros parados) | `mapa.md` aprovado pelo usuário na página |
| 8 | Materiais | `etapas/mapa-de-cenas.md` §Materiais | todo material do mapa achado (com licença em `sources.md`) ou pedido ao usuário |
| 9 | Voz | skill `audio` §Voz | `narration.wav` + `words.json` + respiros |
| 10 | Render por blocos | skill `estilo` + `studio/estilos/<estilo>/prompt.md` **inteiro** | todo bloco renderizado na GPU |
| 11 | Som | skill `audio` | `fx_check` e gate do `mix_auto` lidos e reportados |
| 12 | Legenda | skill `legenda` | `.srt` (e queimada só em Short) |
| 13 | Gates | `render_check.py` no filme montado + `fx_check` do filme (skill `audio` §Gate) | tudo PASS no filme inteiro (a etapa 11 confere por bloco) |
| 14 | Revisão do usuário | antes, o `reviewer` faz o passe do tédio no filme (marca todo trecho > 5 s sem evento visual ou > 45 s sem virada) e corrige | ele assistiu e marcou ajustes pelo tempo, inclusive **onde pegaria o celular**; ajustes feitos |
| 15 | Shorts (obrigatório) | `etapas/shorts.md` (nesta pasta) | 3 roteiros aprovados (`APROVADO_SHORTS: sim`), renderizados, gates PASS e enviados privados com vídeo relacionado = o longo |
| 16 | Upload privado | skill `publicar` | vídeo **privado** no Studio, conferido |
| 17 | Aprovação | skill `publicar` | `approval.md` `APROVADO_PUBLICACAO: sim` + citação literal |
| 18 | Publicação | skill `publicar` | público ou agendado (longo e Shorts), conferido no Studio |
| 19 | Fechamento | skill `publicar` §Fechamento + skill `canal` | Shorts da etapa 15 enviados e ligados; só `final/` em `media/`; checkpoints 24 h/72 h/7 d/28 d marcados |

- **Meta de melhoria (Aprilynne C11):** o `brief.md` abre com 1 coisa a melhorar em relação ao vídeo anterior; a reflexão de 48 h (skill `canal`) diz se foi cumprida.
- **Experimento (Aprilynne C9):** 1 vídeo em cada 6 leva `experimento: sim` no `brief.md`, com a hipótese escrita antes (estilo, formato ou estrutura nova) e lida no 28 d.
- Duas notas < 7 no mesmo estilo (passos 2 ou 6): trocar de estilo, não insistir.
- Estilo e 15 s podem vir antes ou depois da pesquisa; o 60 s precisa do roteiro (trecho real).
- Shorts: etapa 15, nunca pular; o vídeo não fecha sem eles. Mesma régua do longo (fonte, revisão, aprovação, cena nova, gates).

## 3. Quem faz: conversa enxuta, ajudantes isolados
Por quê: cada ação relê a conversa inteira. Quadro 1 do cemitério: 216 ações numa conversa de ~143 mil tokens = ~31 milhões lidos (22% da cota). Trabalho pesado fora da conversa principal custa só o contexto do ajudante.
- **Conversa principal guarda só:** plano, decisões do usuário, direção de arte e resultados curtos. Direção de arte, roteiro e mapa de cenas: o Opus. Modelo menor só executa brief exato.
- **Vai para ajudante** toda etapa pesada: render de bloco, trecho de 15/60 s, quadros do mapa de cenas, QA de frames, leitura de arquivo grande, pesquisa longa. `producer` faz; `reviewer` revisa (roteiro e QA do vídeo).
- **Brief do ajudante** (só isto, nada da conversa): caminho de `studio/estilos/<estilo>/prompt.md` (ele lê inteiro), o brief daquela etapa (o que aparece, palavra-gatilho, câmera, som, material, duração), caminhos de entrada e de saída, e a estimativa de tempo se houver render (`knowledge/tempos.md`).
- **Volta do ajudante:** no máximo ~10 linhas: resultado, caminhos, gates PASS/FAIL, tempo medido, o que ficou fraco. Log, frames e saída longa vão para arquivo na pasta do vídeo (`logs/`), nunca colados na conversa.
- **Um ajudante por vez** em render (a GPU é uma só; dois renders juntos disputam a placa). Pesquisa ou revisão sem GPU podem ir em paralelo.
- Para ver um resultado, abra o arquivo que o ajudante apontou, não peça a ele para colar.

### Divisão por modelo (obrigatória: o Opus não faz trabalho mecânico)
Ordem de preferência: **script** (0 token) → **Gemini leve** → **Sonnet** → **Gemini forte** → **Opus**. Desça na lista só quando a de cima não dá conta.
| Trabalho | Quem | Como |
|---|---|---|
| Baixar, transcrever (GPU), cortar, medir, rodar gate, métricas | script | `pipeline/…` direto; nunca um modelo lendo o resultado bruto |
| Resumir/extrair muito texto (transcrições, fontes, comentários), listar, checar formato | Gemini leve (Hydrogen) | `pipeline/agy.sh leve <brief.md> <saida>` |
| Operar etapa mecânica que exige vários comandos (organizar, subir privado, coletar, conferir) | Sonnet | ajudante `operador` |
| Síntese longa, segunda opinião de roteiro/fato, análise de concorrente | Gemini forte (Neon) | `pipeline/agy.sh forte <brief.md> <saida>` |
| Direção de arte, roteiro, mapa de cenas, código do estilo (render), decisão, revisão final | Opus | conversa principal, `producer`, `reviewer` |
- Antes de cada etapa, diga a si mesmo qual linha da tabela vale; se o Opus vai fazer algo das três primeiras linhas, pare e delegue.
- Do que vier de Gemini/Sonnet, o Opus lê só a saída curta e confere uma amostra (fonte, número) antes de usar.

## 4. O que é do usuário
Escolher tema, estilo, título/thumb; dar nota no 15 s e no 60 s; aprovar mapa de cenas e roteiro; assistir; dizer "publica" ou "agenda". Login, 2FA, CAPTCHA e termos também. Todo o resto (cliques, downloads, decisões técnicas) é do Claude.
Mostre sempre uma **página do app** (link por `python3 pipeline/catalogo/link.py <pagina>`), nunca tabela longa no chat, nunca códigos internos (B03, mo01): descreva a cena.

## 5. Caderno de aprendizados
Toda correção do usuário que vale para **outros** vídeos vira uma linha na seção "Caderno" de `channels/<canal>/learnings.md`: `- [ ] <etapa> · <o que ele pediu> · <data>`. Ajuste só deste vídeo não entra (na dúvida, entra com "(talvez só deste vídeo)").
Anotar não é mudar a regra. Quando ele pedir "aplica os aprendizados", proponha onde cada linha entra (qual skill ou referência); ele escolhe; grave e marque `[x] → onde entrou` ou `[-]`. Ideia de método: fluxo de edição de Lucas Leite (github.com/LeiteZ/fluxo-de-edicao, MIT).
