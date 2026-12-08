---
name: video
description: Skill mestra de um vídeo do canal, do tema à publicação. Diz em que etapa o vídeo está e qual arquivo abrir agora. Use no começo de toda sessão de produção, ao retomar um vídeo ("onde paramos?", "segue o vídeo") e antes de passar para a etapa seguinte.
---
# Vídeo: da ideia à publicação (6 etapas)

Esta skill só orienta. Cada etapa tem referências, lidas **na hora** da etapa e não antes (contexto curto = decisão melhor; teste de 2026-11-22: prompt inteiro do estilo + brief curto venceu o protocolo cheio). Fluxo reduzido de 19 para 6 etapas em 2026-12-06 (usuário, 2026-12-06: complexidade, tempo e tokens demais). O que antes era etapa própria virou passo dentro da etapa; nenhuma técnica com fonte foi apagada, só reagrupada.

## 1. Onde estamos
1. Leia `ESTADO.md` (vídeo ativo) e o `brief.md` do vídeo (`estilo:` e "Direção do vídeo": tom, duração, estrutura, Shorts sim/não).
2. Na pasta do vídeo (`videos/<AAAA-MM-DD-slug>/`), a primeira etapa cujo **sinal de pronto** falta é a etapa atual. O campo `status:` do `brief.md` não serve de guia; só o `status_gate.py` o muda.
3. Leia só as referências da etapa atual e trabalhe até o sinal de pronto. Depois atualize `ESTADO.md` numa linha.

**Princípio entre etapas:** toda etapa lê e honra as decisões anteriores (título, thumb, ângulo, público, roteiro, estilo), garantindo coerência da promessa do clique até a entrega na tela (ref: 5zu8s38ZwtQ 0:47; eRWyf-oDdCI 3:50, 4:32; igk3kvNQRVQ 12:10; usuário, 2026-12-04).

## 2. As 6 etapas
| # | Etapa | Leia (só agora) | Pronto quando |
|---|---|---|---|
| 1 | **Tema + Embalagem** | `videos/_temas.md` e `videos/_modelo/brief.md`; skill `radar` (se o tema não vem do backlog) e skill `package` passos 1–6 | 1 tema dentro da bolha, título e conceito de thumb em texto fechados antes de pesquisar fundo; sem lacuna forte de título + thumb, o tema cai e volta ao backlog (ref: 5wvmDSMH9AM 3:12, 8:44; 0TolBiTrUg4 6:19; omTkOkjWYyQ 2:14); `packaging.md` com `ESCOLHA_USUARIO` (usuário, 2026-12-06) |
| 2 | **Pesquisa + Roteiro** | skill `video-research`, skill `roteiro` e `rubrics/roteiro.md` | `research.md` com `## Recorte já feito` (usuário, 2026-12-02), `sources.md`, `script.md` na duração e estrutura da "Direção do vídeo" do `brief.md` (usuário, 2026-12-06), **Portão A** aprovado e `approval.md` com `APROVADO_ROTEIRO: sim` e citação literal |
| 3 | **1ª parte real (~60 s)** | skill `estilo` + `studio/estilos/<estilo>/prompt.md` **inteiro** + `etapas/mapa-de-cenas.md` + skill `audio` §Voz | mapa de cenas, materiais e voz da 1ª parte prontos, render na GPU com todas as técnicas, abrindo pela thumb; **Portão B** e nota do usuário (ref: 5zu8s38ZwtQ 0:47; igk3kvNQRVQ 12:10; usuário, 2026-12-05, 2026-12-06). Estilo escolhido por vídeo e gravado em `estilo:` no `brief.md`; vídeo sem estilo faz a escolha (`studio/escolha-estilo/README.md`) contra as cenas reais (usuário, 2026-12-04, 2026-12-06, 2026-12-07) |
| 4 | **Resto do vídeo** | skill `estilo`, skill `audio` e skill `legenda` | demais blocos na GPU na régua da 1ª parte aprovada, som e `.srt` feitos, `render_check`, `fx_check` e `movimento_check` PASS no filme inteiro (ref: estilo/SKILL.md:29; usuário, 2026-12-05) |
| 5 | **Revisão final + thumbs finais** | `reviewer` (Portão B final) e skill `package` passos 7–9 | usuário assistiu e marcou ajustes pelo tempo, inclusive onde pegaria o celular (ref: 5zu8s38ZwtQ 13:37); título relido contra o filme; 3 thumbs finais no Google Flow (usuário, 2026-11-25). Shorts só se o `brand.md` disser `Shorts: sim`, via `etapas/shorts.md` (ref: Izmx3UVjNIc 5:32; usuário, 2026-12-06) |
| 6 | **Publicação + fechamento** | skill `publicar` e skill `canal` | vídeo privado no Studio conferido; `approval.md` `APROVADO_PUBLICACAO: sim` com citação literal; publicado ou agendado (segurança); 1 melhoria anotada para o próximo vídeo (ref: oC240AOSSRI 8:34, 10:23); só `final/` em `media/`; checkpoints de métricas marcados (ref: iUNQyMGAx8s 7:30) |

- **Meta de melhoria:** o `brief.md` abre com 1 coisa a melhorar em relação ao vídeo anterior; publicar sem travar no perfeccionismo (ref: n5upxXteYuY 13:13, 13:38, 14:03; oC240AOSSRI 8:34, 10:23).
- **Experimento:** 1 vídeo em cada 6 leva `experimento: sim` no `brief.md`, com a hipótese escrita antes (ref: 6YiBI17oICI 13:35, 13:41, 14:31).
- **Antes de todo render completo de bloco** (etapas 3 e 4): mapa de cenas, quadros parados e clipes conferidos, e o usuário vê o bloco animado com a voz na **mesa de prévia** (`python3 pipeline/catalogo/link.py mesa-edicao.html`), ajusta clipes, marca feedback e clica "Liberar render". `render_nimel.mjs --video` roda `pipeline/validate/pre_render_gate.py` sozinho e para se faltar algo (ref: 81Wyc063P3w, dicas 2 e 7; diagnóstico do loop 2026-12-07).
- **Cena aprovada fica travada:** "Aprovar esta cena" na mesa grava a cena; depois de cada render, `pipeline/validate/trava_cenas_check.py verificar <bloco>` falha se uma cena travada mudou. Só destravar (`liberar … --motivo`) com pedido do usuário citado (ref: 81Wyc063P3w, dica 7).
- **Marcas no quadro:** na mesa o usuário circula ou toca um elemento e escreve o ajuste; fica em `<bloco>/marcas.json` (cena, segundo, elemento, quadro marcado, status "aberta"). Ler e aplicar **só quando ele pedir**; ao aplicar, marcar `status: "aplicada"` e mostrar de novo na mesa (ref: zB0_5-e5V1Y 7:34–9:37, marcadores com comentário no ponto do vídeo; usuário, 2026-12-07).
- **Primeiro render é a 1ª parte real do vídeo:** não existe etapa isolada de 15 s nem de 60 s (usuário, 2026-12-05: "tira essa porra dessa etapa de 15 segundos. O ponto é o primeiro render de visualização já é tipo a primeira parte do vídeo em si").

## 2b. Revisão em 2 portões (usuário, 2026-12-02, 2026-12-06)
O `reviewer` (contexto limpo, cético) só entra em dois momentos, com até 2 rodadas cada (usuário, 2026-12-06: muitas rodadas por etapa gastaram tempo e tokens antes do primeiro render):
1. **Portão A, embalagem + roteiro** (fim da etapa 2): critérios da skill `package`, da skill `roteiro` e de `rubrics/roteiro.md`; relatório em `review.md`.
2. **Portão B, 1ª parte e filme final** (etapas 3 e 5): gates de render, som e movimento, passe do tédio (≤ 2 s na intro e ≤ 5 s no corpo; ref: TOHQXdCAo5k 9:22; 5zu8s38ZwtQ 7:17, 7:28), 0–5 s confirmando título e thumb sem som (ref: 5zu8s38ZwtQ 0:47).
- Nota 0–10 com critérios escritos antes e cada ponto perdido com motivo e correção; alvo 9 (usuário, 2026-12-02). Passou de 2 rodadas sem chegar a 9: entregar ao usuário com a nota e o que faltou, em vez de repetir (usuário, 2026-12-06).
- Ao usuário: nota final, 2 ou 3 motivos principais e o que mudou. A aprovação continua dele (usuário, 2026-12-02).
- Calibração: anotar no `knowledge/regras.md` (Caderno) quando a decisão do usuário divergir da nota (usuário, 2026-12-02).

## 3. Quem faz: conversa enxuta, ajudantes isolados
Por quê: cada ação relê a conversa inteira; trabalho pesado fora da conversa principal custa só o contexto do ajudante (medido em 2026-11-22: 216 ações numa conversa de ~143 mil tokens = ~31 milhões lidos).
- **Conversa principal guarda só:** plano, decisões do usuário, direção de arte e resultados curtos. Direção de arte, roteiro e mapa de cenas ficam com o modelo forte; modelo menor só executa brief exato (usuário, 2026-11-20, 2026-12-03).
- **Vai para ajudante** toda etapa pesada: render da 1ª parte e demais blocos, quadros do mapa, QA de frames, leitura de arquivo grande, pesquisa longa. `producer` faz; `reviewer` revisa.
- **Brief do ajudante** (só isto, nada da conversa): `studio/estilos/<estilo>/prompt.md` (ele lê inteiro), o brief daquela etapa (o que aparece, palavra-gatilho, câmera, som, material, duração), `packaging.md` (título e thumb escolhidos; ref: 5zu8s38ZwtQ 0:47; igk3kvNQRVQ 12:10), a 1ª parte aprovada nos demais blocos (usuário, 2026-11-22, 2026-12-05), caminhos de entrada e saída, e a estimativa de tempo se houver render (`knowledge/tempos.md`).
- **Volta do ajudante:** resultado, caminhos, gates PASS/FAIL, tempo medido, o que ficou fraco; log e frames vão para `logs/` da pasta do vídeo.
- **Um ajudante por vez** em render (a GPU é uma só). Pesquisa ou revisão sem GPU podem ir em paralelo.

### Divisão por modelo (usuário, 2026-12-03: trabalho mecânico não vai para o modelo mais caro)
Ordem de preferência: **script** (0 token) → **Gemini leve** → **Sonnet** → **Gemini forte** → **Opus**. Desça na lista só quando a de cima não dá conta.
| Trabalho | Quem | Como |
|---|---|---|
| Baixar, transcrever (GPU), cortar, medir, rodar gate, métricas | script | `pipeline/…` direto (usuário, 2026-12-03) |
| Resumir/extrair muito texto (transcrições, fontes, comentários), listar, checar formato | Gemini leve | `pipeline/agy.sh leve <brief.md> <saida>` |
| Operar etapa mecânica com vários comandos (organizar, subir privado, coletar, conferir) | Sonnet | ajudante `operador` |
| Síntese longa, segunda opinião de roteiro/fato, análise de concorrente | Gemini forte | `pipeline/agy.sh forte <brief.md> <saida>` |
| Direção de arte, roteiro, mapa de cenas, código do estilo (render), decisão, revisão final | Opus | conversa principal, `producer`, `reviewer` |
- Do que vier de Gemini ou Sonnet, ler só a saída curta e conferir uma amostra (fonte, número) antes de usar (usuário, 2026-12-03).

## 4. O que é do usuário (4 decisões por vídeo; usuário, 2026-12-06)
1. Aprovar tema + título/thumb (fim da etapa 1).
2. Aprovar o roteiro (fim da etapa 2).
3. Dar nota na 1ª parte (etapa 3; usuário, 2026-12-05).
4. Assistir ao filme pronto e dizer "publica" ou "agenda" (etapas 5 e 6; segurança).
Login, 2FA, CAPTCHA e termos também ficam com ele (segurança). Todo o resto (cliques, downloads, decisões técnicas) é do Claude.
Mostrar sempre uma **página do app** (link por `python3 pipeline/catalogo/link.py <pagina>`), nunca tabela longa no chat nem códigos internos: descrever a cena (usuário, 2026-11-24). Página de leitura geral: `guia.html`.

## 5. Caderno de aprendizados
Toda correção do usuário que vale para **outros** vídeos vira uma linha na seção "Caderno" de `knowledge/regras.md`: `- [ ] <etapa> · <o que ele pediu> · <AAAA-MM-DD>`. Ajuste só deste vídeo não entra (na dúvida, entra com "(talvez só deste vídeo)").
Anotar não é mudar a regra. Quando ele pedir "aplica os aprendizados", proponha onde cada linha entra; ele escolhe; grave e marque `[x] → onde entrou` ou `[-]`. Ideia de método: fluxo de edição de Lucas Leite (ref: W7E7Ln0z6aY; github.com/LeiteZ/fluxo-de-edicao, MIT).
