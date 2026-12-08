---
name: package
description: Gera títulos e thumbnails (embalagem) para um vídeo selecionado e pede a escolha do usuário.
argument-hint: "<id-do-video>"
---

## Como fazer
Siga a referência abaixo para `videos/$ARGUMENTS/`. Gate: `python3 pipeline/validate/status_gate.py videos/$ARGUMENTS --to packaged` após registrar a escolha do usuário.

## Referência: packaging
**Status:** `researched` → `packaged` · **Usuário:** escolhe título e thumbnail

## Leitura obrigatória
`brief.md` (ângulo, emoção principal e `experimento: sim` — ref: BSx1r5kj_OE 1:01; 4wMc7C1vVeo 1:05; 6YiBI17oICI 13:35), `research.md` (`## Panorama`, `## Modelo identificado`, `## Lacunas e ângulo`, `## Recorte já feito`, `## Dossiê de fontes` e `## Hipóteses de embalagem` — ref: 0TolBiTrUg4 22:32; igk3kvNQRVQ 10:24; CUft-1LV34Y 7:10; usuário, 2026-12-02), `channels/<canal>/audience.md` (persona — ref: iUNQyMGAx8s 11:57; SXN9SMLWLzw 51:53), `channels/<canal>/brand.md` (estilo e identidade — ref: 1S0mNJ9Mskc 8:14, 25:51), `rubrics/packaging.md` e `learnings.md`. Consulta sob demanda (não abrir por padrão — contexto curto vence; usuário, 2026-12-06): `knowledge/packaging.md`, `knowledge/outlier-templates.md`, `knowledge/referencias/aprilynne/principios.md` e `knowledge/referencias/kaye/principios.md`.

**Fonte das regras:** só as análises dos vídeos de referência do usuário (Aprilynne, `knowledge/crescimento/insumos/registro.md`) e decisões dele (usuário, 2026-12-04).
**Critério de título:** estrutura e abordagem de título que mais viraliza no YouTube em geral (qualquer tema, nunca padrão do tema do vídeo) + regras das análises de referência; os títulos de gosto pessoal do usuário não são critério (usuário, 2026-12-04).

Texto da thumb: até 5 palavras, complementando o título (ref: 0TolBiTrUg4 17:04, 17:09; igk3kvNQRVQ 3:59; SXN9SMLWLzw 43:45).

## Passos
1. **Antes do roteiro, embalar pela cena/momento mais extremo e concreto do vídeo — nunca pelo assunto genérico** (ex.: Mark Rober troca "Respondi a 7 perguntas de engenharia" por "Testando o que acontece se você pular num trem em movimento"): fechar o título e validar o conceito clicável da thumbnail que define a promessa da intro; se não houver lacuna forte de título+thumb, cancelar e voltar à etapa 1 antes de roteirizar (ref: eRWyf-oDdCI 0:33, 2:47; 5wvmDSMH9AM 3:12, 4:42, 8:44; 0TolBiTrUg4 6:08, 6:19).
2. Escrever o **desejo/emoção** dominante: curiosidade, medo de perder, ganho, surpresa, indignação, admiração (ref: SXN9SMLWLzw 27:27; EBMhiweVN2E 14:31; 4wMc7C1vVeo 1:05).
3. Gerar **20–30 títulos** combinando 4 fontes — ideias próprias, estruturas de 5 canais-modelo, termos exatos de outliers do tema e variantes cross-nicho de `knowledge/outlier-templates.md` — respeitando o portfólio de 70–80% em templates validados e 20–30% em risco criativo marcado em `experiments.md` (alinhado ao 1 em 6 experimental) (ref: EBMhiweVN2E 16:53; SXN9SMLWLzw 32:30; kpCOGP-U6jA; 6YiBI17oICI 13:35; usuário, 2026-11-28, 2026-12-03).
   **Título (regras de referência):**
   - **Cena/momento extremo e premissa incisiva:** nomear a cena, teste ou momento mais concreto e extremo do vídeo (não o assunto) e usar afirmação/premissa extrema original que faça pensar "como assim?", sempre verdadeira e com fonte (ref: eRWyf-oDdCI 2:47; 5wvmDSMH9AM 4:42; SXN9SMLWLzw 49:32).
   - **Falar com "você" e apelo universal:** em temas centrais, variar ângulos (curiosidade/medo/desejo) incluindo endereçamento direto com **"Você"** — ex.: "Você Não Entende [X]" (ref: SXN9SMLWLzw 32:30, 122:16); testar se quem nunca viu o canal nem conhece o tema se importa (anti-"se você sabe, você sabe"), trocando nome cru de nicho por transformação, medo ou desejo (ref: mOFJLBV0LbM 0:42, 3:50).
   - **Loop aberto e curiosidade persistente:** priorizar afirmações fortes com loop aberto ("pera, o quê?") sobre perguntas comuns com "?"; testar se, sem clicar agora, o leitor continua pensando no assunto (ref: cF0wTWOQE1s 0:35; SXN9SMLWLzw 27:27, 28:29; 5wvmDSMH9AM 3:35).
   - **Contraste, escala e legibilidade:** incluir títulos em contraste de opostos (ref: SXN9SMLWLzw 29:47); confirmar se a promessa sustenta 20–30 min (ref: 5wvmDSMH9AM 3:46); manter < 55 caracteres (teto técnico 60) com palavras-chave no início, sem reticências nem tudo em maiúsculas, seguindo o estilo fixo de maiúsculas da marca com **máx. 1 palavra em CAIXA ALTA** e assinatura reconhecível no feed sem sacrificar clareza (ref: cF0wTWOQE1s 4:39, 5:14; 5wvmDSMH9AM 3:31; SXN9SMLWLzw 36:55; 1S0mNJ9Mskc 8:14, 25:51).
   - **Palavras de impacto e prova de confiança:** na revisão, trocar termos vagos por palavras de impacto do nicho nas 4 categorias (emoção, autoridade, urgência, exclusividade) extraídas de outliers em `knowledge/packaging.md`, sem distorcer o fato (ref: cF0wTWOQE1s 3:18); não copiar embalagem genérica de canal famoso — embutir prova verificável (documento, data, número do `sources.md`), esforço ou expertise e sinalizar o objetivo/interesse do espectador (ref: mOFJLBV0LbM 9:54, 10:45; o4yf_v6vBDA 5:06).
4. Rodar `python3 pipeline/validate/packaging_check.py <pasta>`, que confere o teto técnico de 60 caracteres, máx. 1 palavra em CAIXA ALTA (ref: SXN9SMLWLzw 36:55) e proximidade com títulos de referência e de `## Recorte já feito` do `research.md` (a promessa não pode repetir vídeo desse recorte — usuário, 2026-12-02). Confirmar que o título segue navegação (98% Sugeridos) usando o termo de busca do `research.md` no início quando natural (ref: SXN9SMLWLzw 40:11; cF0wTWOQE1s 5:14; CUft-1LV34Y 7:10). Do título de referência só se aproveita o **padrão** (estrutura e tamanho), nunca as palavras (ref: cF0wTWOQE1s 1:31; CUft-1LV34Y 7:34).
5. Selecionar os 3 melhores finalistas cruzando com o histórico de cliques do canal e dos concorrentes; reservar títulos de alto risco / alta recompensa (estrutura inédita) para vídeos experimentais ou fase estável (ref: SXN9SMLWLzw 34:45, 35:48).
   **Acréscimos Kaye Creatives (`knowledge/referencias/kaye/principios.md`):** título buscável pelas palavras que a persona digitaria na frustração dela (ref: omTkOkjWYyQ 7:37, 7:46); thumb com 1 elemento principal claro e 1 inesperado ao lado, sem poluição e legível em 1 s no celular (ref: omTkOkjWYyQ 8:01, 8:09, 8:14); fundo claro limpo que salta no feed (ref: omTkOkjWYyQ 8:52); teste A/B de 2 ou 3 variações (ref: omTkOkjWYyQ 9:49, 9:57).
   **Revisão independente antes de mostrar (obrigatória, Portão A, até 2 rodadas; usuário, 2026-12-02, 2026-12-06):** a nota do autor não vale para mostrar ao usuário. O `reviewer` (contexto limpo, sem ver as notas do autor) confere todos os títulos contra as regras desta skill e as fontes em `sources.md` (ref: SXN9SMLWLzw 49:32; -G34rwQFWcI 8:37); só vão ao usuário finalistas com ≥ 9/10 (usuário, 2026-12-02) e sem problema de fato. Qualquer troca depois disso pede nova revisão. Parecer em `logs/revisao-titulos.md`.
6. Criar **3 conceitos de thumbnail** dramaticamente diferentes entre si (nunca só troca de cor/fonte), incluindo 1 conceito "curinga"/original contra os inspirados em outliers e pelo menos 1 variante no **método Frankenstein em 2 camadas** (`knowledge/outlier-templates.md`: design/composição de um outlier + copy curta de outro; ref: kpCOGP-U6jA; usuário, 2026-11-28). Definir a **psicologia** (pergunta + emoção, 80–90% do resultado) antes do design; quando os conceitos forem muito diferentes, criar um título pareado distinto para cada conceito (ref: 0TolBiTrUg4 2:31; mOFJLBV0LbM 13:07; oGjHGcmHin4 1:03, 1:34, 4:04; igk3kvNQRVQ 7:33; 4wMc7C1vVeo 6:00; 6YiBI17oICI 12:18).
   - **Arquétipos (escolher 3 distintos):** *momento* (antes da reação), *história* (tensão do 1º ato), *resultado* (desfecho marcante), *transformação* (antes × depois), *novidade* (inédito/impossível) ou *comparação* (ref: 0TolBiTrUg4 4:14–5:25; 4wMc7C1vVeo 5:11, 5:34; SXN9SMLWLzw 41:32; mOFJLBV0LbM 14:19).
   - **Referências e esboços:** antes dos 10–15 esboços em texto, reunir **10–15 referências de 5 fontes** (destaques próprios, outliers externos, canais-modelo, arquivo salvo e fora do YouTube — cartazes, capas, anúncios), extrair o **mecanismo** de cada uma (pergunta + emoção) e só então fechar os 3 conceitos (ref: 0TolBiTrUg4 25:48; KE4zqD0ONDI 4:21, 5:42).
   - **Para-rolagem e familiaridade:** declarar 1–2 para-rolagens alinhadas à marca (perigo, número grande, movimento, escala/dinheiro, cor viva, novidade visual ou figura estilizada com emoção), dentro de ≤ 3 elementos (ref: 0TolBiTrUg4 8:09, 11:49; o4yf_v6vBDA 2:19; goywHYyxG-E), e **um apoio familiar** reconhecível (bandeira, uniforme, lugar/objeto conhecido) (ref: 0TolBiTrUg4 5:45, 9:12; igk3kvNQRVQ 10:02).
   - **Prova real com fonte** como elemento quando couber: manchete, telegrama, frase do processo (ref: igk3kvNQRVQ 10:24).
   - **Composição (3 Cs — conteúdo, composição, contraste):** 1 foco principal com silhueta/cor bem separadas do fundo; remover toda poluição de fundo mesmo que exista na cena real; preferir cenas mais claras do que escuras; usar simetria central ou terços (canto inferior direito livre do timestamp), linhas-guia naturais/setas, hierarquia por escala, desfoque e profundidade; em mapa/diagrama, ≤ 3 elementos em camadas (não 50/50); escrever o **caminho do olhar** (1º foco → 2º → texto; se não fecha em 3 passos, simplificar) (ref: 0TolBiTrUg4 13:02, 14:32–15:40; igk3kvNQRVQ 14:25, 14:43, 15:43; SXN9SMLWLzw 42:45; KE4zqD0ONDI 7:50; 5wvmDSMH9AM 6:15, 7:27).
   - **Texto da thumb:** até 5 palavras em **no máximo 2 linhas**, **fonte sem serifa** grossa com contorno/sombra, subordinado ao foco principal, complementando o título sem repeti-lo; quando houver copy, testar A/B variações de palavras (ref: 0TolBiTrUg4 17:04, 17:09; igk3kvNQRVQ 3:59; SXN9SMLWLzw 43:45; KE4zqD0ONDI 8:35).
   - **Contraste e quebra do nicho:** contraste entre foco e fundo por luminosidade, saturação ou matiz; planejar cor e densidade para quebrar o padrão dominante da busca (ex.: limpa entre poluídas, cor fria entre vermelhas) e conferir montando ao lado das thumbs reais do nicho (ref: 0TolBiTrUg4 18:37, 19:22, 20:30, 22:32, 24:21; SXN9SMLWLzw 42:45, 45:11).
   - **4 testes obrigatórios:** clareza em tamanho pequeno (160×90), contraste no nicho, relance de 2 s e **Teste dos 50% para TV** — cobrir a metade inferior da thumb; a metade superior sozinha precisa dar ideia do vídeo e motivo para descer no controle remoto (se não, subir o foco ou pôr o texto no terço superior; obrigatório quando ≥ 10% da audiência vier da TV) (ref: 0TolBiTrUg4 23:29, 25:07; SXN9SMLWLzw 45:11; KE4zqD0ONDI 0:42, 1:25).
   - **Relação com o 1º quadro e o estilo:** registrar explicitamente no conceito escolhido o **foco/protagonista, a composição, o clima/cores e a relação com o 1º quadro** (se a thumb feita no Flow após o vídeo espelha o 1º quadro ou usa cena própria mantendo a promessa da intro), para que `roteiro`, `estilo`, `mapa` e `1ª parte` honrem essa promessa (ref: 5zu8s38ZwtQ 0:47; eRWyf-oDdCI 3:50, 4:32; igk3kvNQRVQ 12:10; usuário, 2026-12-05).
7. **Só depois do vídeo pronto** (antes do roteiro, o título e os conceitos em texto são validados; a imagem final sai depois). Ler o `script.md` final, o estilo escolhido (`studio/estilos/<estilo>/prompt.md`) e o 1º quadro renderizado para garantir coerência visual com a intro e reler o título contra o vídeo pronto e sua duração (ref: igk3kvNQRVQ 4:19, 12:10, 12:49; 5wvmDSMH9AM 3:46). Gerar a imagem base **sempre no Google Flow**, nunca a partir de quadro renderizado do vídeo (usuário, 2026-11-25); código só compõe o texto. Formato em 1280x720. Pessoa de foto de arquivo: `pipeline/tools/recorte.py` (BEN2) tira o fundo e `rostos.py` dá a posição do rosto para o enquadramento (`pipeline/tools/README.md`). Validar a legibilidade reduzindo para 160x90 (`packaging_check.py --thumbs`; ref: 0TolBiTrUg4 23:29).
8. Montar o **par título + thumbnail**: thumbnail e título devem contar a história juntos; testar a frase "vejo a thumb + leio o título → entendo o que ganho e fico curioso?" (ref: oGjHGcmHin4 1:03; 5wvmDSMH9AM 3:46; eRWyf-oDdCI 3:50).
9. Apresentar ao usuário: 3 títulos finalistas + 3 thumbnails (imagens), com a recomendação de par. Registrar a escolha em `packaging.md` (`ESCOLHA_USUARIO:`). Os 2 outros conceitos ficam como variantes para o *Test & Compare* (ref: 0TolBiTrUg4 27:41; oGjHGcmHin4 4:04).

## Saída `packaging.md`
Promessa, emoção, 20–30 títulos com nota, 3 finalistas, 3 conceitos (descrição + caminho das imagens), escolha do usuário, variantes A/B.

Formato lido pelo validador:
```
## Títulos
- T01: <título>        ← um por linha, numerado T01, T02…
...
ESCOLHA_USUARIO: "<título escolhido> + <thumb escolhida>"
```
Thumbnails ficam em `<pasta-do-vídeo>/thumbs/` (A.jpg, B.jpg, C.jpg). Valide com `packaging_check.py <pasta> --thumbs`.

## Definition of Done
- [ ] 20–30 títulos (ref: EBMhiweVN2E 16:53; SXN9SMLWLzw 32:30), todos aprovados no `packaging_check.py`.
- [ ] `logs/revisao-titulos.md` do `reviewer` APROVADO (finalistas ≥ 9/10, usuário 2026-12-02, sem problema de fato) antes de mostrar ao usuário.
- [ ] 3 thumbnails em 1280x720, < 2 MB, legíveis em 160x90 (ref: 0TolBiTrUg4 23:29).
- [ ] `ESCOLHA_USUARIO:` preenchida a partir do chat.

## Erros comuns → ação
| Erro | Ação |
|---|---|
| Título clickbait que o vídeo não cumpre | Reescrever: a promessa precisa ser entregue no roteiro (ref: 5wvmDSMH9AM 3:46; eRWyf-oDdCI 3:50) |
| Texto da thumb repete o título | Trocar por um complemento (número, reação, pergunta) (ref: 0TolBiTrUg4 17:04) |
| Thumb poluída | Reduzir a 1 foco + no máximo 2 apoios (ref: 0TolBiTrUg4 13:02; goywHYyxG-E) |
