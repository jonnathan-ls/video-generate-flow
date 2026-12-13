# Embalagem

> Texto recortado literalmente das fontes antigas (repositório e memória), sem reescrita. Cada bloco traz `origem:`. Só os caminhos de código foram trocados pelos novos (`pipeline/…` e `studio/…` → `tools/…`; tabela no `tools.md`). Montado em 2026-12-13.

## O que é / quando entra

### .claude/skills/package/SKILL.md
> origem: .claude/skills/package/SKILL.md

- descrição: Gera títulos e thumbnails (embalagem) para um vídeo selecionado e pede a escolha do usuário.

### Embalagem: títulos e thumbnails
> origem: knowledge/packaging.md §Embalagem: títulos e thumbnails

> Regra-mãe: **a ideia e a embalagem nascem juntas.** Se não há um título + thumbnail irresistíveis e honestos, a ideia está fraca — troque a ideia, não o roteiro (ref: 5wvmDSMH9AM 3:12, 8:44; 0TolBiTrUg4 6:19; BSx1r5kj_OE 20:07).

### Metadados e SEO
> origem: knowledge/seo.md §Metadados e SEO

> **Descrição, tags e hashtags: a regra atual está em `knowledge/descricao.md`** (pesquisa com fontes, 2026-11-23). Este checklist fica para os outros itens.

O SEO é secundário à embalagem e à retenção, mas ajuda na pesquisa e no contexto.

### Descrição, tags, hashtags e o pós-publicação (pesquisa de 2026-11-23)
> origem: knowledge/descricao.md §Descrição, tags, hashtags e o pós-publicação (pesquisa de 2026-11-23)

Substitui a parte de descrição de `seo.md`. O horário está em `postagem.md`; o título e a thumbnail estão em `packaging.md`.

### Baú de Templates de Outliers (Cross-Nicho)
> origem: knowledge/outlier-templates.md §Baú de Templates de Outliers (Cross-Nicho)

> Origem: vídeo de referência `kpCOGP-U6jA` (ref: kpCOGP-U6jA; usuário, 2026-11-28 — em validação no experimento `E3` em `knowledge/experimentos.md`).
> Regra de modelagem (`knowledge/modeling.md`): extrair **apenas a estrutura**, nunca copiar palavras (usuário, 2026-11-19, 2026-12-02). Todo fato ou promessa precisa ser verdadeiro e cumprido no roteiro (ref: SXN9SMLWLzw 49:32; 5wvmDSMH9AM 3:46).

### Outliers Reais Garimpados (Descoberta / Mistério Histórico — 2026-11-28)
> origem: knowledge/outlier-templates.md §Outliers Reais Garimpados (Descoberta / Mistério Histórico — 2026-11-28)

Dados coletados via `yt-dlp` em `tools/midia/insumos/outliers-cemiterio/outliers.json` (múltiplo = views ÷ mediana recente do canal):
| Outlier real | Canal | Views | Múltiplo | Padrão extraído (título / thumb / gancho) |
|---|---|---|---|---|
| *The Discovery of King Richard III* (`zouFjgkE_4Y`) | Primal Space (3D faceless) | 7,21M | **3,14×** | Estacionamento à noite + fenda no asfalto revelando o subsolo + 3 palavras; abertura 48 s sem vinheta (escala → 1 pergunta → pista no estacionamento → promessa 3D) |
| *We Filmed Archeologists Opening A Hidden Burial Chamber* (`tn7ybEP6fSU`) | National Geographic | 4,40M | **15,52×** | Profundidade física na 1ª frase ("100 ft beneath...") + tensão de risco vs. descoberta imediata |
| *Uncovering the Secrets of New York City* (`MzB1WOJUenY`) | National Geographic | 4,96M | **17,49×** | Contraste cidade moderna vs. segredo oculto embaixo + revelação em camadas ("imagine se pudéssemos tirar o chão/água") |
| *The Forgotten City in the Middle of Brazil! (Fordlândia)* (`LCn0gAydBaw`) | Evandro-etc-br | 757k | **38,83×** | Lugar icônico + 2 palavras gigantes no topo (*CIDADE FANTASMA*); abertura de contraste ("sonho virou pesadelo") |
| *Very Sad! The Most Amazing Forgotten Cemetery* (`0kvMHeylGyI`) | Sidestep | 1,63M | **96,19×** | Palavra-ímã emocional ("cemitério esquecido") + descoberta em campo |
| *Cemitério de escravos* (`SwSZfnCH1NE`) | Cesgranrio | 240k | **748,7×** | Demanda comprovada em PT-BR no tema exato (Pretos Novos/RJ), mas sem arco investigativo nem estética 3D |

## Especificações (como fazer)

### Como fazer
> origem: .claude/skills/package/SKILL.md §Como fazer

Siga a referência abaixo para `../ai-youtube-channel-producao/$ARGUMENTS/`. Gate: `python3 tools/travas/status_gate.py ../ai-youtube-channel-producao/$ARGUMENTS --to packaged` após registrar a escolha do usuário.

### Referência: packaging
> origem: .claude/skills/package/SKILL.md §Referência: packaging

**Status:** `researched` → `packaged` · **Usuário:** escolhe título e thumbnail

### Leitura obrigatória
> origem: .claude/skills/package/SKILL.md §Leitura obrigatória

`brief.md` (ângulo, emoção principal e `experimento: sim` — ref: BSx1r5kj_OE 1:01; 4wMc7C1vVeo 1:05; 6YiBI17oICI 13:35), `research.md` (`## Panorama`, `## Modelo identificado`, `## Lacunas e ângulo`, `## Recorte já feito`, `## Dossiê de fontes` e `## Hipóteses de embalagem` — ref: 0TolBiTrUg4 22:32; igk3kvNQRVQ 10:24; CUft-1LV34Y 7:10; usuário, 2026-12-02), `channels/<canal>/audience.md` (persona — ref: iUNQyMGAx8s 11:57; SXN9SMLWLzw 51:53), `channels/<canal>/brand.md` (estilo e identidade — ref: 1S0mNJ9Mskc 8:14, 25:51), `rubrics/packaging.md` e `learnings.md`. Consulta sob demanda (não abrir por padrão — contexto curto vence; usuário, 2026-12-06): `knowledge/packaging.md`, `knowledge/outlier-templates.md`, `knowledge/referencias/aprilynne/principios.md` e `knowledge/referencias/kaye/principios.md`.

**Fonte das regras:** só as análises dos vídeos de referência do usuário (Aprilynne, `knowledge/crescimento/insumos/registro.md`) e decisões dele (usuário, 2026-12-04).
**Critério de título:** estrutura e abordagem de título que mais viraliza no YouTube em geral (qualquer tema, nunca padrão do tema do vídeo) + regras das análises de referência; os títulos de gosto pessoal do usuário não são critério (usuário, 2026-12-04).

Texto da thumb: até 5 palavras, complementando o título (ref: 0TolBiTrUg4 17:04, 17:09; igk3kvNQRVQ 3:59; SXN9SMLWLzw 43:45).

### Passos
> origem: .claude/skills/package/SKILL.md §Passos

1. **Antes do roteiro, embalar pela cena/momento mais extremo e concreto do vídeo — nunca pelo assunto genérico** (ex.: Mark Rober troca "Respondi a 7 perguntas de engenharia" por "Testando o que acontece se você pular num trem em movimento"): fechar o título e validar o conceito clicável da thumbnail que define a promessa da intro; se não houver lacuna forte de título+thumb, cancelar e voltar à etapa 1 antes de roteirizar (ref: eRWyf-oDdCI 0:33, 2:47; 5wvmDSMH9AM 3:12, 4:42, 8:44; 0TolBiTrUg4 6:08, 6:19).
2. Escrever o **desejo/emoção** dominante: curiosidade, medo de perder, ganho, surpresa, indignação, admiração (ref: SXN9SMLWLzw 27:27; EBMhiweVN2E 14:31; 4wMc7C1vVeo 1:05).
3. Gerar **20–30 títulos** combinando 4 fontes — ideias próprias, estruturas de 5 canais-modelo, termos exatos de outliers do tema e variantes cross-nicho de `knowledge/outlier-templates.md` — respeitando o portfólio de 70–80% em templates validados e 20–30% em risco criativo marcado em `experiments.md` (alinhado ao 1 em 6 experimental) (ref: EBMhiweVN2E 16:53; SXN9SMLWLzw 32:30; kpCOGP-U6jA; 6YiBI17oICI 13:35; usuário, 2026-11-28, 2026-12-03).
   **Título (regras de referência):**
   - **Cena/momento extremo e premissa incisiva:** nomear a cena, teste ou momento mais concreto e extremo do vídeo (não o assunto) e usar afirmação/premissa extrema original que faça pensar "como assim?", sempre verdadeira e com fonte (ref: eRWyf-oDdCI 2:47; 5wvmDSMH9AM 4:42; SXN9SMLWLzw 49:32).
   - **Falar com "você" e apelo universal:** em temas centrais, variar ângulos (curiosidade/medo/desejo) incluindo endereçamento direto com **"Você"** — ex.: "Você Não Entende [X]" (ref: SXN9SMLWLzw 32:30, 122:16); testar se quem nunca viu o canal nem conhece o tema se importa (anti-"se você sabe, você sabe"), trocando nome cru de nicho por transformação, medo ou desejo (ref: mOFJLBV0LbM 0:42, 3:50).
   - **Loop aberto e curiosidade persistente:** priorizar afirmações fortes com loop aberto ("pera, o quê?") sobre perguntas comuns com "?"; testar se, sem clicar agora, o leitor continua pensando no assunto (ref: cF0wTWOQE1s 0:35; SXN9SMLWLzw 27:27, 28:29; 5wvmDSMH9AM 3:35).
   - **Contraste, escala e legibilidade:** incluir títulos em contraste de opostos (ref: SXN9SMLWLzw 29:47); confirmar se a promessa sustenta 20–30 min (ref: 5wvmDSMH9AM 3:46); manter < 55 caracteres (teto técnico 60) com palavras-chave no início, sem reticências nem tudo em maiúsculas, seguindo o estilo fixo de maiúsculas da marca com **máx. 1 palavra em CAIXA ALTA** e assinatura reconhecível no feed sem sacrificar clareza (ref: cF0wTWOQE1s 4:39, 5:14; 5wvmDSMH9AM 3:31; SXN9SMLWLzw 36:55; 1S0mNJ9Mskc 8:14, 25:51).
   - **Palavras de impacto e prova de confiança:** na revisão, trocar termos vagos por palavras de impacto do nicho nas 4 categorias (emoção, autoridade, urgência, exclusividade) extraídas de outliers em `knowledge/packaging.md`, sem distorcer o fato (ref: cF0wTWOQE1s 3:18); não copiar embalagem genérica de canal famoso — embutir prova verificável (documento, data, número do `sources.md`), esforço ou expertise e sinalizar o objetivo/interesse do espectador (ref: mOFJLBV0LbM 9:54, 10:45; o4yf_v6vBDA 5:06).
4. Rodar `python3 tools/travas/packaging_check.py <pasta>`, que confere o teto técnico de 60 caracteres, máx. 1 palavra em CAIXA ALTA (ref: SXN9SMLWLzw 36:55) e proximidade com títulos de referência e de `## Recorte já feito` do `research.md` (a promessa não pode repetir vídeo desse recorte — usuário, 2026-12-02). Confirmar que o título segue navegação (98% Sugeridos) usando o termo de busca do `research.md` no início quando natural (ref: SXN9SMLWLzw 40:11; cF0wTWOQE1s 5:14; CUft-1LV34Y 7:10). Do título de referência só se aproveita o **padrão** (estrutura e tamanho), nunca as palavras (ref: cF0wTWOQE1s 1:31; CUft-1LV34Y 7:34).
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
7. **Só depois do vídeo pronto** (antes do roteiro, o título e os conceitos em texto são validados; a imagem final sai depois). Ler o `script.md` final, o estilo escolhido (`tools/estilos/<estilo>/prompt.md`) e o 1º quadro renderizado para garantir coerência visual com a intro e reler o título contra o vídeo pronto e sua duração (ref: igk3kvNQRVQ 4:19, 12:10, 12:49; 5wvmDSMH9AM 3:46). Gerar a imagem base **sempre no Google Flow**, nunca a partir de quadro renderizado do vídeo (usuário, 2026-11-25); código só compõe o texto. Formato em 1280x720. Pessoa de foto de arquivo: `tools/visao/recorte.py` (BEN2) tira o fundo e `rostos.py` dá a posição do rosto para o enquadramento (`tools/visao/README.md`). Validar a legibilidade reduzindo para 160x90 (`packaging_check.py --thumbs`; ref: 0TolBiTrUg4 23:29).
8. Montar o **par título + thumbnail**: thumbnail e título devem contar a história juntos; testar a frase "vejo a thumb + leio o título → entendo o que ganho e fico curioso?" (ref: oGjHGcmHin4 1:03; 5wvmDSMH9AM 3:46; eRWyf-oDdCI 3:50).
9. Apresentar ao usuário: 3 títulos finalistas + 3 thumbnails (imagens), com a recomendação de par. Registrar a escolha em `packaging.md` (`ESCOLHA_USUARIO:`). Os 2 outros conceitos ficam como variantes para o *Test & Compare* (ref: 0TolBiTrUg4 27:41; oGjHGcmHin4 4:04).

### Títulos
> origem: knowledge/packaging.md §Títulos

- **Embalar pela cena/momento mais extremo e concreto do vídeo, nunca pelo assunto genérico:** transformar o tema numa cena/ação específica e clicável (Mark Rober: vídeo de física vira "Testando o que acontece se você pular num trem em movimento", não "Respondi a 7 perguntas de engenharia") e usar premissa/afirmação extrema original que gere "como assim?" (ref: eRWyf-oDdCI 2:47; 5wvmDSMH9AM 4:42).
- **Falar com "você":** em temas centrais, variar ângulos (curiosidade, medo, desejo) incluindo endereçamento direto com "Você" — ex.: "Você Não Entende [X]" (ref: SXN9SMLWLzw 32:30, 122:16).
- **Priorizar afirmações fortes com loop aberto sobre perguntas comuns com "?":** despertar curiosidade persistente (se o leitor não clicar agora, continua pensando no assunto?), medo ou desejo; incluir contraste de opostos (ref: cF0wTWOQE1s 0:35; SXN9SMLWLzw 27:27, 28:29, 29:47; 5wvmDSMH9AM 3:35).
- Modelar a estrutura de títulos outliers reais (inclusive de canais vizinhos), sem copiar palavras (ref: cF0wTWOQE1s 1:31; SXN9SMLWLzw 31:04).
- Gerar muitos títulos rapidamente (20–30) e filtrar antes da escolha final (ref: EBMhiweVN2E 16:53; SXN9SMLWLzw 34:45).
- Palavra-chave do tema no início do título (ref: cF0wTWOQE1s 5:14; CUft-1LV34Y 7:10).
- ≤ 60 caracteres (teto técnico de tela); ideal < 55 (ref: cF0wTWOQE1s 4:39; 5wvmDSMH9AM 3:31; SXN9SMLWLzw 36:55).
- Máximo 1 palavra em CAIXA ALTA; nunca tudo em maiúsculas; manter estilo fixo de maiúsculas da marca (ref: SXN9SMLWLzw 36:55; 1S0mNJ9Mskc 8:14).
- **Palavras de impacto do nicho:** na revisão, trocar termos vagos por palavras fortes em 4 categorias — emoção, autoridade, urgência e exclusividade — sem distorcer o sentido nem exagerar o fato (ref: cF0wTWOQE1s 3:18).
  - *Banco inicial (alimentar com outliers do canal/nicho):* emoção (`proibido`, `esquecido`, `brutal`); autoridade (`documento`, `arquivo`, `oficial`); urgência (`último`, `antes que`, `em horas`); exclusividade (`secreto`, `nunca mostrado`, `escondido`) (ref: cF0wTWOQE1s 3:18).
- Honestidade e escala: o roteiro precisa cumprir 100% da promessa e o título precisa justificar a duração de 20–30 min (ref: SXN9SMLWLzw 49:32; 5wvmDSMH9AM 3:46).

### Thumbnails
> origem: knowledge/packaging.md §Thumbnails

- **1 foco principal e limpeza:** 1 elemento domina; remover toda poluição de fundo mesmo que exista na cena real; cada elemento com silhueta e cor bem separadas do fundo; preferir cenas mais claras do que escuras (ref: 0TolBiTrUg4 13:02, 15:40; igk3kvNQRVQ 1:18; KE4zqD0ONDI 7:50; 5wvmDSMH9AM 6:15, 7:27).
- **Composição (3 Cs — conteúdo, composição, contraste):** simetria central ou terços, linhas-guia naturais/setas, foco destacado por escala, desfoque de fundo e profundidade; em mapa/diagrama, ≤ 3 elementos em camadas (não 50/50) (ref: 0TolBiTrUg4 14:32–15:40; igk3kvNQRVQ 14:25, 15:43; SXN9SMLWLzw 42:45).
- **Texto até 5 palavras em no máximo 2 linhas**, **fonte sem serifa** grossa com contorno ou sombra, subordinado ao foco principal, complementando o título sem repeti-lo (ref: 0TolBiTrUg4 17:04, 17:09; igk3kvNQRVQ 3:59; SXN9SMLWLzw 43:45).
- **Contraste** de luminosidade, saturação e matiz entre foco e fundo; destacar-se ao lado das concorrentes (ref: 0TolBiTrUg4 18:37, 19:22, 20:30, 22:32).
- **Canto inferior direito livre** (timestamp do player; ref: 0TolBiTrUg4 14:32; igk3kvNQRVQ 14:25).
- **Legível em 160x90, relance de 2 s e Teste dos 50% para TV:** cobrir a metade inferior da thumb — a metade superior sozinha precisa dar ideia do vídeo e motivo para descer no controle remoto (se não, subir o foco ou colocar o texto no terço superior; obrigatório quando ≥ 10% da audiência vier da TV) (ref: 0TolBiTrUg4 23:29, 25:07; SXN9SMLWLzw 45:11; KE4zqD0ONDI 0:42, 1:25).
- **Arquétipos de curiosidade visual (escolher 3 distintos):** *momento* (antes da reação), *história* (tensão do 1º ato), *resultado* (desfecho marcante), *transformação* (antes × depois), *novidade* (inédito/impossível) ou *comparação* (ref: 0TolBiTrUg4 4:14–5:25; 4wMc7C1vVeo 5:11, 5:34; SXN9SMLWLzw 41:32; mOFJLBV0LbM 14:19).
- Consistência de marca (paleta e estilo de título + thumb) ajuda o reconhecimento, mas nunca às custas da clareza (ref: 1S0mNJ9Mskc 25:51; 0TolBiTrUg4 11:49).

**Regra do canal:** imagem da thumb gerada no **Google Flow** (nunca quadro do vídeo feito por código — usuário, 2026-11-25), planejada antes e feita **depois do vídeo pronto** (ref: igk3kvNQRVQ 12:49). Sempre fiel ao vídeo: a pergunta pode provocar, mas não pode prometer o que o vídeo não mostra (ref: 5wvmDSMH9AM 3:46; eRWyf-oDdCI 3:50).

### Teste A/B (Test & Compare no YouTube Studio)
> origem: knowledge/packaging.md §Teste A/B (Test & Compare no YouTube Studio)

- O Studio permite testar até 3 thumbnails (e, conforme a disponibilidade na conta, títulos) por vídeo. O vencedor é escolhido por tempo de exibição, não só por CTR (ref: oGjHGcmHin4 4:04, 5:45; 0TolBiTrUg4 25:48, 27:41; SXN9SMLWLzw 46:15).
- Subir sempre 3 variantes dramaticamente diferentes em conceito (nunca só troca de cor/fonte), incluindo 1 conceito "curinga"/original contra os inspirados em outliers e variações do texto quando houver copy (ref: oGjHGcmHin4 4:04; igk3kvNQRVQ 7:33; 4wMc7C1vVeo 6:00; 6YiBI17oICI 12:18; KE4zqD0ONDI 8:35).
- Registre o vencedor e o padrão em `experiments.md`.

### O que o YouTube diz (fonte oficial)
> origem: knowledge/descricao.md §O que o YouTube diz (fonte oficial)

- **Primeiras linhas:** são o que o espectador vê antes de "mais". O YouTube recomenda que elas descrevam o vídeo.
- **Palavras-chave:** escolher **1 ou 2 termos principais** e usá-los no título e na descrição. Cada vídeo precisa ter uma descrição única. O limite é de 5.000 caracteres.
  Fonte: [Ajuda do YouTube, dicas de descrição](https://support.google.com/youtube/answer/12948449?hl=pt-BR).
- **Tags pesam pouco:** o YouTube diz que título, thumbnail e descrição pesam mais na descoberta do que as tags. As tags ajudam quando o termo costuma ser escrito errado. Encher a descrição de palavras-chave viola a política de spam.
  Fonte: [Ajuda do YouTube, tags](https://support.google.com/youtube/answer/146402?hl=pt-BR).
- **Capítulos:**
  - o primeiro começa em `00:00`;
  - no mínimo 3, em ordem;
  - cada um com pelo menos 10 s.

  Fonte: [Ajuda do YouTube, capítulos](https://support.google.com/youtube/answer/9884579?hl=pt-BR).
- **Hashtags:**
  - até 3 aparecem junto do título;
  - acima de 60, o YouTube ignora todas;
  - quanto mais hashtags, menos relevante cada uma fica;
  - hashtag sem relação com o vídeo é proibida.

  Fonte: [Ajuda do YouTube, hashtags](https://support.google.com/youtube/answer/6390658?hl=pt-BR).
- **O que não tem prova:** os números de mercado sobre a descrição ("200 palavras ranqueiam melhor", "a palavra-chave nos primeiros 15 termos sobe 3 posições") vêm de blogs sem método publicado. A descrição ajuda a busca e o contexto, mas quem distribui o vídeo é o clique e a retenção.
  Fontes: [Search Engine Land](https://searchengineland.com/guide/youtube-video-descriptions), [Backlinko](https://backlinko.com/hub/youtube/video-description).
- **Tráfego de fora** (Google, redes) não atrapalha a recomendação. É o que diz o Creator Liaison do YouTube, em reportagem.
  Fonte: [Search Engine Journal](https://www.searchenginejournal.com/does-google-traffic-affect-youtube-recommendations-what-to-know/540280/).

### O que os canais que explodiram fazem
> origem: knowledge/descricao.md §O que os canais que explodiram fazem

Amostra: os 2 vídeos mais vistos de 11 canais de história em PT-BR que cresceram rápido, 19 vídeos ao todo (`../ai-youtube-channel-arquivo/repo-arquivo/canais-2026-12-07/pt-br-historia/competitors.md`). Dados coletados com yt-dlp em 2026-11-23.

| Item | O que se vê |
|---|---|
| **1ª frase** | 18 de 19 abrem com um fato concreto (data, lugar, número) ou com a pergunta do vídeo; o outro abre direto nos capítulos. Nenhum começa com "Neste vídeo". Ex.: "Em 8 de setembro de 1900, a cidade mais rica do Texas desapareceu em poucas horas." (Minutos Finais) |
| **Tamanho** | 120 a 660 palavras; mediana de 259 |
| **Corpo** | Um parágrafo que lista os assuntos do vídeo em ordem, com nomes próprios. É isso que dá as palavras de busca sem empilhar termos. |
| **Hashtags** | 13 de 19 usam. O canal-modelo (Ampulheta) usa 3; os outros, de 5 a 14. |
| **Capítulos** | Só 5 de 19, e entre eles estão os vídeos-tema longos (Ampulheta, Era Humana, Pablo Soncini). |
| **Fontes** | Cerca de metade lista. Os mais caprichados agrupam por tipo (livros, documentos, instituições). |
| **Créditos** | O Ampulheta tem um bloco CRÉDITOS (mapas, sons). |
| **Aviso de IA na descrição** | Só um vídeo tem (Brasil de Outrora), porque usa imagens realistas de pessoas recriadas com IA e cenas dramatizadas. Nenhum canal estilizado faz isso. |
| **Pedido de inscrição** | 5 de 19, uma linha só. |

Modelo mais próximo do nosso: Ampulheta, "SEGUNDA GUERRA MUNDIAL: do primeiro tiro ao último dia" (1,6 mi). A ordem dele é:
1. pergunta;
2. parágrafo com todos os assuntos;
3. redes;
4. CAPÍTULOS;
5. FONTES em grupos;
6. CRÉDITOS;
7. 3 hashtags.

### Depois de publicar
> origem: knowledge/descricao.md §Depois de publicar

1. **Comentários:** pedir um comentário específico (pergunta aberta ou sugestão de próximo tema) no fim do vídeo e responder nas primeiras 3 h — respostas ficam com o usuário (ref: SXN9SMLWLzw 102:39; 6YiBI17oICI 16:40).
2. **Tela final (últimos 5–20 s):** 1 vídeo ou a playlist, mais o botão de inscrição, quando o canal tiver outro vídeo (ref: SXN9SMLWLzw 115:20; EBMhiweVN2E 8:26).
3. **Aba Comunidade e Shorts derivados:** 1 post na Comunidade por vídeo (quando liberada, aprovado pelo usuário) e Shorts derivados conforme a cadência aprovada em `knowledge/shorts.md` (ref: oGjHGcmHin4 8:20; n5upxXteYuY 14:57; usuário, 2026-11-23).
4. **3 h e 24 h depois:** às 3 h, só observar CTR e impressões contra o típico da série (ref: iUNQyMGAx8s 7:30); a partir de 24 h, ler CTR e retenção (skill `canal` §2) e mexer na embalagem só com dado, uma variável por vez (ref: cF0wTWOQE1s 5:43, 6:16, 7:19; 2g6hbhclpKo).

### Método "Frankenstein" de Embalagem (variante de teste E3)
> origem: knowledge/outlier-templates.md §Método "Frankenstein" de Embalagem (variante de teste E3)

Ao criar os 3 conceitos de thumbnail em `package` (ref: kpCOGP-U6jA; usuário, 2026-11-28, experimento E3):
1. **Camada Design (layout visual):** escolher a composição/enquadramento de 1 outlier visual validado (respeitando a regra do canal: imagem gerada no **Google Flow**, nunca quadro do vídeo por código — usuário, 2026-11-25; canto inferior direito livre para o tempo do vídeo).
2. **Camada Copy (texto curto):** escolher o padrão de texto (até 5 palavras — ref: 0TolBiTrUg4 17:04, 17:09; SXN9SMLWLzw 43:45) de **outro** outlier, complementando o título sem repeti-lo.
3. **Combinação no vídeo:** título (template A) + design de thumb (outlier B) + copy de thumb (outlier C) + estrutura narrativa validada (`research.md`).

## Regras

### Regra do Lacre: descrição do vídeo longo
> origem: knowledge/descricao.md §Regra do Lacre: descrição do vídeo longo

1. **1ª linha:** começar com o termo exato que o público digita na busca (ref: CUft-1LV34Y 9:25; YouTube Help answer/12948449).
2. **CAPÍTULOS:** os tempos reais do filme, nomeando os capítulos com termos pesquisáveis do tema (ref: CUft-1LV34Y 10:18; YouTube Help answer/9884579).
3. **FONTES:** as principais, com link, agrupadas (documentos, arquivos, pesquisa), tiradas de `sources.md` (ref: SXN9SMLWLzw 49:32).
4. Passar em `python3 tools/travas/slop_check.py` antes do upload (usuário, 2026-11-19).

## Bloqueios (o que nunca fazer)

### Erros comuns → ação
> origem: .claude/skills/package/SKILL.md §Erros comuns → ação

| Erro | Ação |
|---|---|
| Título clickbait que o vídeo não cumpre | Reescrever: a promessa precisa ser entregue no roteiro (ref: 5wvmDSMH9AM 3:46; eRWyf-oDdCI 3:50) |
| Texto da thumb repete o título | Trocar por um complemento (número, reação, pergunta) (ref: 0TolBiTrUg4 17:04) |
| Thumb poluída | Reduzir a 1 foco + no máximo 2 apoios (ref: 0TolBiTrUg4 13:02; goywHYyxG-E) |

### Regra de Portfólio (evitar máximo local)
> origem: knowledge/outlier-templates.md §Regra de Portfólio (evitar máximo local)

- **Variante E3:** 70–80% dos vídeos usando estruturas/templates validados e 20–30% de risco criativo marcados em `experiments.md` (ref: kpCOGP-U6jA; usuário, 2026-11-28).
- **Referência Aprilynne:** 1 vídeo experimental a cada 5–6 vídeos comprovados (ref: 6YiBI17oICI 13:35).

## Travas

### Definition of Done
> origem: .claude/skills/package/SKILL.md §Definition of Done

- [ ] 20–30 títulos (ref: EBMhiweVN2E 16:53; SXN9SMLWLzw 32:30), todos aprovados no `packaging_check.py`.
- [ ] `logs/revisao-titulos.md` do `reviewer` APROVADO (finalistas ≥ 9/10, usuário 2026-12-02, sem problema de fato) antes de mostrar ao usuário.
- [ ] 3 thumbnails em 1280x720, < 2 MB, legíveis em 160x90 (ref: 0TolBiTrUg4 23:29).
- [ ] `ESCOLHA_USUARIO:` preenchida a partir do chat.

### Checklist de metadados (`metadata.json`)
> origem: knowledge/seo.md §Checklist de metadados (`metadata.json`)

- **Título**: o escolhido no `packaging.md`. Se houver termo de busca relevante, ele deve estar nas primeiras palavras sem sacrificar a curiosidade (ref: cF0wTWOQE1s 5:14; CUft-1LV34Y 7:10).
- **Descrição**:
  - **1ª linha:** começa com o termo exato que o público digita na busca, seguido da promessa antes do "mais" (ref: CUft-1LV34Y 9:25; YouTube Help answer/12948449).
  - **Capítulos:** começam em `00:00`, no mínimo 3, cada um com ≥ 10 s, nomeados com termos pesquisáveis do tema (ref: CUft-1LV34Y 10:18; YouTube Help answer/9884579).
  - Fontes principais (links), que reforçam a credibilidade (ref: SXN9SMLWLzw 49:32).
- **Tags**: pouco peso; úteis para variações e erros de grafia comuns (YouTube Help answer/146402).
- **Legendas**: subir o SRT gerado (faster-whisper revisado). Melhora a acessibilidade e a indexação.
- **Idioma do vídeo e da narração** definidos corretamente.
- **Categoria** coerente com o nicho.
- **Tela final** (últimos 5–20 s): 1 vídeo recomendado + inscrição (ref: SXN9SMLWLzw 115:20).
- **Playlist**: adicionar a playlist da série.

## Modelos e checklists

### Saída `packaging.md`
> origem: .claude/skills/package/SKILL.md §Saída `packaging.md`

Promessa, emoção, 20–30 títulos com nota, 3 finalistas, 3 conceitos (descrição + caminho das imagens), escolha do usuário, variantes A/B.

Formato lido pelo validador:
```
## Títulos
- T01: <título>        ← um por linha, numerado T01, T02…
...
ESCOLHA_USUARIO: "<título escolhido> + <thumb escolhida>"
```
Thumbnails ficam em `<pasta-do-vídeo>/thumbs/` (A.jpg, B.jpg, C.jpg). Valide com `packaging_check.py <pasta> --thumbs`.

### Rubrica: Embalagem (título + thumbnail)
> origem: rubrics/packaging.md §Rubrica: Embalagem (título + thumbnail)


### Validação técnica (`packaging_check.py`)
> origem: rubrics/packaging.md §Validação técnica (`packaging_check.py`)

- Título ≤ 60 caracteres (teto técnico de truncamento; ideal ≤ 55 — ref: cF0wTWOQE1s 4:39; SXN9SMLWLzw 36:55).
- Máximo 1 palavra em CAIXA ALTA; nunca tudo em maiúsculas (ref: SXN9SMLWLzw 36:55; 1S0mNJ9Mskc 8:14).
- Thumbnail 1280x720, JPG/PNG, até 2 MB (limite do YouTube Studio; ref: 0TolBiTrUg4 23:29).

### Título (critérios)
> origem: rubrics/packaging.md §Título (critérios)

- **Cena/momento extremo e concreto (não o assunto):** o título nasce da cena ou momento mais extremo e clicável do vídeo (ex.: Mark Rober troca "7 perguntas de engenharia" por "pular num trem em movimento") e usa premissa/afirmação extrema que gera "como assim?" (ref: eRWyf-oDdCI 2:47; 5wvmDSMH9AM 4:42).
- **Falar com "você":** quando couber no tema central, falar diretamente com o espectador ("Você Não Entende [X]") (ref: SXN9SMLWLzw 32:30, 122:16).
- **Clareza:** assunto entendível de imediato, palavra-chave no início (ref: cF0wTWOQE1s 4:39, 5:14).
- **Curiosidade, medo ou desejo:** priorizar afirmação forte com loop aberto sobre pergunta comum com "?"; curiosidade persistente e contraste de opostos quando couber (ref: cF0wTWOQE1s 0:35; SXN9SMLWLzw 27:27, 28:29, 29:47; 5wvmDSMH9AM 3:35).
- **Benefício/estaca:** fica claro o que está em jogo, com palavras concretas de impacto (ref: cF0wTWOQE1s 3:18; 5wvmDSMH9AM 3:35).
- **Verdade e escala:** o vídeo cumpre 100% da promessa e a promessa sustenta 20–30 min (ref: SXN9SMLWLzw 49:32; 5wvmDSMH9AM 3:46).

### Thumbnail (critérios)
> origem: rubrics/packaging.md §Thumbnail (critérios)

- **Foco único:** 1 elemento domina; remover poluição visual mesmo que exista na cena real (ref: 0TolBiTrUg4 13:02; igk3kvNQRVQ 1:18; KE4zqD0ONDI 7:50).
- **Legibilidade e Teste dos 50% para TV:** reconhecível a 160 px, no relance de 2 s e, quando ≥ 10% da audiência vier da TV, cobrindo a metade inferior da thumb a metade superior sozinha precisa dar ideia do vídeo e motivo para descer no controle remoto — se não, subir o foco ou pôr texto no terço superior (ref: 0TolBiTrUg4 23:29, 25:07; SXN9SMLWLzw 45:11; KE4zqD0ONDI 0:42, 1:25).
- **Contraste/cor:** contraste de luminosidade, saturação e matiz; destaca-se ao lado das concorrentes (ref: 0TolBiTrUg4 18:37, 19:22, 20:30, 22:32).
- **Complementa o título:** até 5 palavras em no máximo 2 linhas, fonte sem serifa grossa, que acrescentam informação/emoção sem repetir o título (ref: 0TolBiTrUg4 17:04, 17:09; igk3kvNQRVQ 3:59; SXN9SMLWLzw 43:45).

### Par (eliminatório)
> origem: rubrics/packaging.md §Par (eliminatório)

- A thumb + o título contam uma história coerente em 1 olhar (ref: 0TolBiTrUg4 2:31, 25:07; oGjHGcmHin4 1:03). Se não → refazer.

### Templates de Título
> origem: knowledge/outlier-templates.md §Templates de Título

Extrair templates diretamente de outliers reais garimpados pelo formato de 3 linhas acima (ref: kpCOGP-U6jA; cF0wTWOQE1s 1:31; SXN9SMLWLzw 31:04).

## Ferramentas desta etapa

### Como alimentar o baú (sem ferramenta paga)
> origem: knowledge/outlier-templates.md §Como alimentar o baú (sem ferramenta paga)

1. **Critérios de seleção de outlier (variante E3):** vídeo com `≥ 3×` a mediana dos 5 vídeos anteriores e 5 posteriores do próprio canal (ou `views > inscritos` em canal pequeno), `≥ 100 mil` views e publicado nos últimos `3–6 meses` (máx. 1–2 anos) (ref: kpCOGP-U6jA; BSx1r5kj_OE 6:35, 6:43). *(Nota: para recência no radar do canal vale a janela do usuário `7–120 d` em `rubrics/idea-scoring.md` e `> 14 d` em `BSx1r5kj_OE 5:06`.)*
2. **Garimpo cross-nicho em inglês e lista "Model Ten":** manter uma lista fixa de ~10 canais de outros nichos com formato parecido ("Model Ten") para extrair estruturas de vídeos outliers (ref: SXN9SMLWLzw 31:04), além do garimpo em nichos vizinhos (documentário, ciência, arqueologia, arquitetura, psicologia, mistérios reais) via `yt-dlp` ou feed de pesquisa (ref: kpCOGP-U6jA; usuário, 2026-11-28, E3).
3. **Formato de 3 linhas (extração):** (ref: kpCOGP-U6jA; cF0wTWOQE1s 1:31)
   - **Original:** título traduzido + fonte (canal / múltiplo / data).
   - **Template:** substituir elementos específicos por variáveis `[X]`, `[Y]`, `[Z]`.
   - **Aplicação ao canal:** testar no tema do vídeo atual e filtrar por `rubrics/packaging.md`.

## Fontes do texto

- .claude/skills/package/SKILL.md
- knowledge/packaging.md §Embalagem: títulos e thumbnails
- knowledge/seo.md §Metadados e SEO
- knowledge/descricao.md §Descrição, tags, hashtags e o pós-publicação (pesquisa de 2026-11-23)
- knowledge/outlier-templates.md §Baú de Templates de Outliers (Cross-Nicho)
- knowledge/outlier-templates.md §Outliers Reais Garimpados (Descoberta / Mistério Histórico — 2026-11-28)
- .claude/skills/package/SKILL.md §Como fazer
- .claude/skills/package/SKILL.md §Referência: packaging
- .claude/skills/package/SKILL.md §Leitura obrigatória
- .claude/skills/package/SKILL.md §Passos
- knowledge/packaging.md §Títulos
- knowledge/packaging.md §Thumbnails
- knowledge/packaging.md §Teste A/B (Test & Compare no YouTube Studio)
- knowledge/descricao.md §O que o YouTube diz (fonte oficial)
- knowledge/descricao.md §O que os canais que explodiram fazem
- knowledge/descricao.md §Depois de publicar
- knowledge/outlier-templates.md §Método "Frankenstein" de Embalagem (variante de teste E3)
- knowledge/descricao.md §Regra do Lacre: descrição do vídeo longo
- .claude/skills/package/SKILL.md §Erros comuns → ação
- knowledge/outlier-templates.md §Regra de Portfólio (evitar máximo local)
- .claude/skills/package/SKILL.md §Definition of Done
- knowledge/seo.md §Checklist de metadados (`metadata.json`)
- .claude/skills/package/SKILL.md §Saída `packaging.md`
- rubrics/packaging.md §Rubrica: Embalagem (título + thumbnail)
- rubrics/packaging.md §Validação técnica (`packaging_check.py`)
- rubrics/packaging.md §Título (critérios)
- rubrics/packaging.md §Thumbnail (critérios)
- rubrics/packaging.md §Par (eliminatório)
- knowledge/outlier-templates.md §Templates de Título
- knowledge/outlier-templates.md §Como alimentar o baú (sem ferramenta paga)
