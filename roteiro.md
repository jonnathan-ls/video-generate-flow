# Roteiro

> Texto recortado literalmente das fontes antigas (repositório e memória), sem reescrita. Cada bloco traz `origem:`. Só os caminhos de código foram trocados pelos novos (`pipeline/…` e `studio/…` → `tools/…`; tabela no `tools.md`). Montado em 2026-12-13.
> Fonte e porquê das regras desta etapa: seção `## Roteiro` do `referencias.md` (ler só a sua, com `grep -n "^## "`).

## O que é / quando entra

### Roteiro
> origem: .claude/skills/roteiro/SKILL.md §Roteiro

- descrição: Estrutura, roteiro e revisão de um vídeo (longo e Shorts) - gancho, retenção, fontes, documentário sem voz de repórter, texto sem "AI slop". Use ao planejar a estrutura, escrever ou revisar qualquer roteiro, 1ª parte, título ou descrição.

Processo (seção "Processo" no fim): estrutura (`structure.md`) → roteiro (`script.md` + `sources.md`) → revisão independente (`review.md`) → aprovação do usuário. Rubricas em `rubrics/roteiro.md`.

### .claude/skills/video-research/SKILL.md
> origem: .claude/skills/video-research/SKILL.md

- descrição: Pesquisa de um vídeo selecionado (tendência do tema, referências estruturais com heatmap, lacunas, dossiê de fontes) e gera research.md.

### Quando escalar
> origem: .claude/skills/video-research/SKILL.md §Quando escalar

- Nenhum diferencial verificável: o tema está saturado; propor trocar o ângulo ou o vídeo.
- Fontes primárias inexistentes ou contraditórias a ponto de impedir uma narrativa responsável.

### Retenção e estrutura de roteiro
> origem: knowledge/retention.md §Retenção e estrutura de roteiro


### Ganchos (primeiros 30 segundos)
> origem: knowledge/hooks.md §Ganchos (primeiros 30 segundos)


### Anti "AI slop" em texto (R17)
> origem: knowledge/anti-slop.md §Anti "AI slop" em texto (R17)

Vale para qualquer texto do canal e para mensagens ao usuário (usuário, 2026-11-19).

**Evitar**
- Listas de efeito de três itens só pelo ritmo; pares "não é X, é Y" (usuário, 2026-11-19).
- Explicar o que o canal "é" com palavras grandes; descrever o que o vídeo faz (usuário, 2026-11-19).
- Travessão (ref: N6iqRTF5MZM).

**Fazer**
- Frase curta com sujeito e verbo concretos; um número, nome ou lugar real quando houver fonte (ref: SXN9SMLWLzw 49:32; -G34rwQFWcI 8:37, 11:25).
- Reler antes de entregar e cortar tudo que soa a anúncio (ref: ZWKxukGWF5U 9:35; SXN9SMLWLzw 69:56).

**Exemplo aprovado (descrição do Lacre):** "Documentários sobre a história do mundo e do Brasil. Cada vídeo conta um tema inteiro, do começo ao fim, e deixa as fontes na descrição."
**Reprovado pelo usuário:** "Fatos separados de lenda, com fontes, mapas e reconstruções: os grandes acontecimentos, as tragédias, as fortunas que desapareceram…"

### Modelagem sem cópia
> origem: knowledge/modeling.md §Modelagem sem cópia

**Princípio:** vídeos que já deram certo provam que uma **forma** funciona (estrutura, ritmo, retenção). Nós **seguimos a forma** e criamos **todo o conteúdo**; tema conhecido vale, mas não pode copiar a narrativa (usuário, 2026-11-19, 2026-12-02; ref: cF0wTWOQE1s 1:31; 6YiBI17oICI 4:16). Modelar não é copiar: copiar um título, um roteiro ou uma thumbnail é risco de política (conteúdo inautêntico), de direitos autorais e de reputação, e ainda deixa o canal sem identidade.

### Shorts
> origem: knowledge/shorts.md §Shorts


### Etapa: Shorts (obrigatória em todo longo)
> origem: .claude/skills/video/etapas/shorts.md §Etapa: Shorts (obrigatória em todo longo)

Por quê: o vídeo do cemitério fechou sem Shorts porque o fluxo não tinha esta etapa (2026-11-30). Shorts formam público para o longo (usuário, 2026-11-23; `knowledge/shorts.md`). O vídeo **não fecha** (etapa Fechamento) sem os 3 Shorts enviados e ligados ao longo.

Mesma régua do longo: roteiro com estrutura, fonte em toda frase, revisão independente, aprovação do usuário e gates. Short não é "versão curta"; é um roteiro próprio.

### Quando
> origem: .claude/skills/video/etapas/shorts.md §Quando

- Começa quando o filme longo foi aprovado pelo usuário (etapa Revisão do usuário). Pode começar antes, se o roteiro do longo já estiver aprovado.
- O Short-trailer sai **antes** do longo; os outros 2, depois (usuário, 2026-11-23). Se o longo já saiu, os 3 saem depois, espaçados.

### Pronto quando
> origem: .claude/skills/video/etapas/shorts.md §Pronto quando

`shorts/shorts.md` tem os 3 Shorts com: quando sai, gancho, pagamento, pergunta que puxa o longo, cenas, fontes, nota da rubrica, link do privado e vídeo relacionado ligado.

## Especificações (como fazer)

### Fontes primeiro
> origem: .claude/skills/roteiro/SKILL.md §Fontes primeiro

- Junte os fatos em `sources.md` (URL, data de acesso, trecho que sustenta) **antes** de escrever (ref: SXN9SMLWLzw 49:32).
- Número, data, nome e citação só com fonte. Sem fonte: vira opinião explícita ou sai. "Não verificado" é resposta aceitável; inventar não é (ref: SXN9SMLWLzw 49:32; -G34rwQFWcI 8:37; eRWyf-oDdCI 15:18).

### Narrativa original (antes de escrever; usuário, 2026-12-02)
> origem: .claude/skills/roteiro/SKILL.md §Narrativa original (antes de escrever; usuário, 2026-12-02)

- Ler `## Recorte já feito` do `research.md`. Sem essa seção, parar e fazer a busca (skill `video-research`, passo 5b).
- Gancho, pergunta central, sequência e resposta final **não podem repetir** os de um vídeo existente do mesmo recorte. Os fatos podem ser os mesmos (história é pública); a narrativa não (usuário, 2026-12-02).
- As fontes vêm dos documentos, nunca de outro vídeo. Nenhuma frase de transcrição alheia entra no roteiro (ref: CUft-1LV34Y 8:04).
- O revisor confere: a tabela do recorte e a frase "o que só nós contamos".

### Documentário, não telejornal (documentário de história; usuário, 2026-11-24)
> origem: .claude/skills/roteiro/SKILL.md §Documentário, não telejornal (documentário de história; usuário, 2026-11-24)

No formato de documentário de história, o roteiro soa como documentário, nunca como notícia ou reportagem de TV (usuário, 2026-11-24).
- **História contada, não notícia relatada:** em cena, em ordem, no passado. Pode abrir no meio (o momento mais tenso) e voltar ao começo (usuário, 2026-11-24).
- **Sem voz de repórter:** nada de "não encontramos", "até a produção deste vídeo", "procuramos", "segundo apuramos", nem manchete ("um dos maiores da América Latina" logo depois do clímax) (usuário, 2026-11-24).
- **Instituição é coadjuvante:** órgãos, audiências, comissões e notas oficiais cabem num parágrafo curto, no passado (usuário, 2026-11-24).
- **Capítulos (usuário, 2026-11-28):** cartão só com o nome do capítulo (sem "Parte 1/2/3"), curto (`1,5–2,5 s`), **sem narração do título** — apenas batida/transição sonora curta entrando direto na próxima frase.
- **Final fechado (usuário, 2026-11-25):** toda pergunta do gancho tem resposta dentro do vídeo. Se o fato do presente está em aberto, a pergunta é outra (uma que a história responde). A última frase é uma conclusão concreta, não um "ainda não se sabe".
- **Nota da revisão:** mínimo para entregar ao usuário = 9/10 (usuário, 2026-12-02; detalhes na skill `video` §2b).

### Estrutura
> origem: .claude/skills/roteiro/SKILL.md §Estrutura

- **1º minuto sem quebra de embalo (usuário, 2026-11-28):** eliminar vinheta longa e cartão longo logo após o gancho; entrar direto do gancho (*cold open*: fato concreto ≈12 s + 2–3 perguntas que só fecham depois ≈18 s) para a 1ª cena em **≤ 2 s**, concentrando no 1º minuto a maior densidade de eventos visuais (ref: goywHYyxG-E; ref: 9Fwdr-ZSeJQ). Depois: abertura **em cena**, contada minuto a minuto num lugar e data → cartão de capítulo (corte seco, só o nome do capítulo por `1,5–2,5 s`, sem narração, apenas batida/transição sonora curta) → capítulos (ref: knowledge/referencias/externas/ampulheta-primeira-guerra.md).
- **Gancho (0–30 s):** confirma nos primeiros 5 s a promessa do título e da thumbnail (`packaging.md` é o contrato), mostra o que está em jogo e abre lacunas nos 20 s iniciais por contradição, pergunta verbalizada, interrupção antes da resposta e pistas visuais das próximas viradas (ref: 5zu8s38ZwtQ 0:47, 2:37; eRWyf-oDdCI 3:50, 8:36, 10:25, 10:45; 4wMc7C1vVeo 10:53).
- **Contexto mínimo e primeiro valor:** dar só "o quê" e "porquê" em 1 frase dentro do gancho (sem bloco separado), entregando o primeiro valor imediato; a 1ª cena real começa até 0:30, teto absoluto 0:45 (ref: eRWyf-oDdCI 6:25, 7:51, 8:01; 5zu8s38ZwtQ 6:53).
- **Blocos e rehooks obrigatórios (usuário, 2026-11-28):** cada bloco entra com um mini-gancho, entrega uma virada e **sempre fecha abrindo tensão, pergunta ou consequência para o próximo bloco** antes do cartão curto (`1,5–2,5 s`, sem narração). **Proibido** encerrar bloco com ponto final seco + silêncio (ref: SXN9SMLWLzw 66:10; BqhNa86q8s4).
- **Trava `[ÚNICO]` vs `[COMUM]`:** na estrutura e no roteiro, rotular cada bloco/seção como `[ÚNICO]` (fonte primária, documento raro, ironia documental ou ângulo próprio) ou `[COMUM]` (explicação enciclopédica ou trâmite burocrático). Toda seção `[COMUM]` deve ser comprimida ou enriquecida com fonte/ângulo antes de seguir (ref: BqhNa86q8s4; N6iqRTF5MZM).
- **Payoff, Enquadramento e CTA único:** o payoff entrega 100% da resposta prometida o mais tarde possível sem enrolar (reciprocidade: entregar valor antes de pedir — ref: o4yf_v6vBDA 13:15, 14:37); fechar com **Enquadramento** (elevar o significado ou a consequência concreta, em nota fechada — ref: ZWKxukGWF5U 6:07, 20:07) + **1 CTA único** (ponte narrativa para o próximo vídeo do canal), sem pedir 3 ações nem segurar tela parada longa (ref: 4wMc7C1vVeo 23:55; SXN9SMLWLzw 115:20; BqhNa86q8s4 4:51; N6iqRTF5MZM).
- **Ritmo visual:** evento visual (corte, movimento de câmera, elemento entrando, troca de plano aberto/médio/close) a cada **≤ 5 s** no corpo e **≤ 2 s** no 1º minuto (MrBeast corta a cada 3–5 s e troca o visual a cada 1,4 s na intro; ref: 5zu8s38ZwtQ 7:17; TOHQXdCAo5k 9:35).
- **Respiros (usuário, 2026-11-28):** depois de cada frase ou acontecimento forte, `[respiro 2 | o que se vê e se ouve]` — meio-termo de **`1,5–2,5 s`** sem voz (`3–4 s` apenas em viradas grandes; evitar silêncios longos de 4–6 s). Um a cada ~30 s; a frase antes do respiro termina no acontecimento ("…e a usina explode."), não numa explicação (ref: 9Fwdr-ZSeJQ; knowledge/referencias/externas/ampulheta-primeira-guerra.md).
- Duração: palavras = (minutos − respiros) × 156 (pm_santa a 0,88, medido falando). Com um respiro de ~2 s a cada 30 s, dá ~145 palavras por minuto de vídeo.

### Abertura e ciclos
> origem: .claude/skills/roteiro/SKILL.md §Abertura e ciclos

Fontes: análises dos 31 vídeos de Aprilynne Alter (`knowledge/referencias/aprilynne/principios.md`, `mrbeast-de-ponta-a-ponta.md`, `tecnicas-por-area.md`).
- **0–5 s concretos, apelo universal e autoplay sem som:** a primeira frase falada confirma o título, ancora em algo familiar/transformador sem presumir quem já conhece o canal (ref: mOFJLBV0LbM 0:42, 3:50; -G34rwQFWcI 7:48), e a primeira cena mostra visualmente o assunto/protagonista da thumb de modo entendível sem áudio (prévia muda no feed), mantendo esse tema dominante na intro; sem preâmbulo abstrato (ref: 5zu8s38ZwtQ 0:47; eRWyf-oDdCI 3:50, 4:32; TOHQXdCAo5k 2:08; 5wvmDSMH9AM 10:35; 4wMc7C1vVeo 12:36).
- **Promessa sem adiamento e sinal do clímax:** zero "vamos ver no fim"; a 1ª cena da história entra ao fim do cold open (~0:30), nunca depois de 0:45; sinalizar ainda na intro que a parte/revelação final é a mais forte do caso (ref: eRWyf-oDdCI 6:25, 8:01; TOHQXdCAo5k 3:46; 5zu8s38ZwtQ 6:13; fdcJoPZKm9c 0:18).
- **Esforço visível no gancho:** nos primeiros 30 s, uma frase verdadeira e com fonte sobre a escala da pesquisa ou do caso (ex.: quantas páginas tem o processo, quantas cartas sobreviveram), com o documento na tela. Nunca inventar esforço (ref: 5zu8s38ZwtQ 3:56; eRWyf-oDdCI 15:18; TOHQXdCAo5k 6:15).
- **Estaca explícita, prova (Jenga) e superação:** o cold open diz o que está em jogo, mostra um relance de 1–2 s do momento mais épico (sem contar o desfecho), supera a expectativa com algo ainda maior ainda na intro e anuncia mais viradas pela frente (ref: 5zu8s38ZwtQ 2:37; 4wMc7C1vVeo 11:55; eRWyf-oDdCI 10:45, 17:52; 5wvmDSMH9AM 12:20).
- **Miolo em ciclos de 2–4 min com picos e vales:** preparação → tensão → recompensa, cada um com uma virada; cada ciclo abre em alta energia (cortes rápidos) e cede para exploração mais calma (planos mais longos e pausas deliberadas) para o espectador respirar, evitando ritmo no máximo o tempo inteiro; primeiros ciclos mais curtos, últimos mais longos; 1ª metade recebe o maior esforço visual; parte lenta e emocional nos últimos 20%. O clímax é um ciclo próprio, na maior escala visual. Transição ≤ 2 s; o que é chato sai (ref: 5zu8s38ZwtQ 10:03, 10:26; PIjeg7mAF4g 21:13; 5wvmDSMH9AM 17:46; 4wMc7C1vVeo 16:55, 22:45, 23:12; SXN9SMLWLzw 66:10).
- **Linha paralela (contraste):** uma segunda linha (outro personagem, lugar ou tempo) que volta a cada ciclo; alternar tipos de imagem (cena 3D, mapa, documento, foto de arquivo) e a música por seção (ref: 5zu8s38ZwtQ 8:35; 5wvmDSMH9AM 16:22; PIjeg7mAF4g 7:49, 19:07).
- **Fim alto:** o clímax responde a pergunta do gancho e liga o caso a uma consequência maior; nada morno entre o clímax e o fim (ref: 5zu8s38ZwtQ 11:43; 4wMc7C1vVeo 23:55).
- **Inscrição só depois do clímax:** nunca pedir no começo; pedir cedo derruba ~20% do público (ref: iUNQyMGAx8s 8:42, 8:59).
- **Fim aponta o próximo vídeo:** a ponte narrativa do CTA casa com uma tela final padrão para esse vídeo (ref: SXN9SMLWLzw 115:20; EBMhiweVN2E 8:26; PIjeg7mAF4g 26:20).
- **Acréscimos Aprilynne (`tecnicas-por-area.md` §4–5):**
  - **Intro confirma a thumb sem ficar nela:** a 1ª imagem mostra o que a thumb prometeu e em seguida a história anda (ref: igk3kvNQRVQ 12:10).
  - **Fonte e amostra visual 3D até 0:30 (USP):** combinar o documento primário real + amostra variada dos melhores visuais 3D do vídeo ainda no cold open, mostrando a USP do canal (ref: eRWyf-oDdCI 13:34, 14:23, 21:58).
  - **Virada de propósito ("desejo") + fio central:** logo após a intro/caracterização, inserir uma virada que dá sentido humano maior à trama para o público torcer (ref: 4wMc7C1vVeo 14:44); antes de cada revelação interna, uma frase liga a cena ao mistério central (ref: 4wMc7C1vVeo 21:54).
  - **Obstáculos em escalada e realismo:** cada ciclo põe um obstáculo real maior que o anterior, valorizando dificuldades concretas e reações verdadeiras documentadas sem dramatização artificial (ref: 4wMc7C1vVeo 20:10; fdcJoPZKm9c 4:05).
  - **Personificar cedo (coisa/instituição vira pessoa):** quando o assunto é um lugar, lei ou órgão, contar por uma pessoa real com fonte, dedicando breve trecho logo após a intro para caracterizá-la com detalhes concretos e criar vínculo antes da 1ª virada (ref: 4wMc7C1vVeo 13:25).
  - **Mito popular vira ciclo:** se o tema tem versão popular errada, um ciclo mostra o mito e depois o documento; dizer o que se sabe e o que não se sabe (ref: -G34rwQFWcI 4:22, 8:37).
  - **Recompensa → nova preparação em 1–2 s (maior queda após o gancho):** emendar a revelação na próxima tensão reforçando o objetivo central, sempre antes de qualquer cartão ou respiro longo (ref: SXN9SMLWLzw 66:10; usuário, 2026-11-28).
  - **Fecho em círculo:** a última imagem volta à primeira, evidenciando o contraste visual antes × depois (agora entendida e mudada) (ref: fdcJoPZKm9c 1:46).
  - **Pergunta de comentário específica** no fim (uma escolha, opinião sobre o caso ou sugestão do próximo tema, nunca "comenta aí") (ref: SXN9SMLWLzw 102:39; e1wcnodjdzY 18:01; -G34rwQFWcI 12:48).
  - **Palavra-chave falada cedo:** o termo que o público digitaria aparece na fala sem forçar (ref: CUft-1LV34Y 9:56).
- **Duração e estrutura vêm da "Direção do vídeo" do `brief.md` (usuário, 2026-12-06, 2026-12-07).** Ex. (estilo `nimel-hibrido`): 10 a 15 min (1.500 a 2.200 palavras em ritmo calmo); variar a ordem dos blocos e o tipo de abertura entre vídeos para evitar molde repetitivo na revisão do YPP (ref: Ao_wI27-U6s 2:44, 10:46, 11:06; usuário, 2026-12-06). Canal de história: longos de 20–30 min (usuário, 2026-12-01). Mais tempo só com mais conteúdo, nunca esticando o mesmo fato; `duracao_alvo_min` no `brief.md` dentro da faixa do canal.
- **Questionário de assinatura do criador (obrigatório antes de escrever `script.md`; anti-inautêntico):** enviar **7 perguntas curtas só sobre sentimento, cena cotidiana e vivência** (sem termo técnico; o usuário pode pular qualquer uma) e **aguardar as respostas antes de redigir**; tecer essas percepções reais de forma editorial (sem exposição pessoal) mantendo 100% da estrutura de retenção (ref: Ao_wI27-U6s 13:34, 13:41; usuário, 2026-12-06).
- **Acréscimos Kaye Creatives (`knowledge/referencias/kaye/principios.md`):** antes de ensinar ou explicar um ponto, dizer o erro que a maioria comete e por que pular o ponto estraga o resultado (ref: omTkOkjWYyQ 5:37); termo difícil vira analogia da vida real na hora (ref: omTkOkjWYyQ 5:50); nenhuma ideia repetida e fechar cada bloco com 1 frase-ponte que abre a pergunta do próximo (ref: omTkOkjWYyQ 6:03, 6:09); falar com 1 persona de 3 perguntas, a de `audience.md` (ref: omTkOkjWYyQ 3:05, 3:09, 3:12); escolher a trilha antes do roteiro para ditar o ritmo (ref: R2_V8Fe5-_A 0:47, 0:58).
- **Biblioteca de consulta:** `knowledge/referencias/aprilynne/tecnicas-por-area.md` e `knowledge/referencias/kaye/principios.md` são consulta, não leitura obrigatória; contexto curto decide melhor (usuário, 2026-12-06).

### Escrita para ser falada
> origem: .claude/skills/roteiro/SKILL.md §Escrita para ser falada

- Linguagem falada simples, frases curtas, sujeito e verbo concretos, voz ativa; **sem jargão** — explicar termos históricos, jurídicos, médicos ou militares em linguagem de leigo sem conhecimento prévio (ref: -G34rwQFWcI 11:25; SXN9SMLWLzw 69:56).
- **Explicações em etapas + antecipar dúvidas:** dividir mecanismos complexos em passos curtos e responder logo em seguida a dúvida óbvia que o espectador terá naquela frase (ref: JrtiBIx59do 10:39).
- **Mostrar em vez de contar:** na intro e nas marcações visuais, cada frase mostra o fato ou ação acontecendo na tela — não apenas narrado — de forma que prenda mesmo sem áudio (ref: TOHQXdCAo5k 8:05).
- **Granularidade Fala → Micro-ação Visual (planilha 3 colunas adaptada: fala / micro-ação visual / som):** em `script.md` (e no `mapa.md`), decompor cada ideia concreta relevante da frase em um micro-evento visual explícito — nunca 1 descrição genérica para 20 s de fala — equilibrando clareza sem poluição e concentrando o maior esforço no 1º minuto (usuário, 2026-11-28; ref: BqhNa86q8s4; eRWyf-oDdCI 22:13; SXN9SMLWLzw 72:30). Frase abstrata sem imagem possível vira problema na produção.
- Rótulos curtos na tela: lugar + data ("HANÓI – 19 de dezembro de 1946"), nome + idade, citação com a fonte embaixo, carimbo curto (ex.: `"MITO"`) (ref: 9Fwdr-ZSeJQ; ya4wUOKv5Fc; knowledge/referencias/externas/ampulheta-primeira-guerra.md).
- Marque as cenas: `[CENA 03 | 00:45 | visual: "<micro-ações na ordem da fala>" | sfx: <opcional>]`.

### Processo
> origem: .claude/skills/roteiro/SKILL.md §Processo

**Leia:** `brief.md` (duração-alvo, emoção principal e cena de recompensa emocional, meta de melhoria e `experimento: sim` — ref: 4wMc7C1vVeo 1:05, 2:02; oC240AOSSRI 8:34; 6YiBI17oICI 13:35), `research.md` (referências medidas, termo de busca, comentários do público e `## Recorte já feito`), `packaging.md` (título e conceito da thumb escolhida são o contrato — ref: 5zu8s38ZwtQ 0:47; igk3kvNQRVQ 12:10), `channels/<canal>/audience.md` (persona do canal, para calibrar vocabulário, prova e gancho — ref: iUNQyMGAx8s 11:57; SXN9SMLWLzw 51:53), `channels/<canal>/brand.md` e `channels/<canal>/learnings.md` (regras do caderno).

#### 1. Estrutura → `structure.md` (forma antes da primeira linha)
Siga o padrão comum das referências do `research.md` (atos, duração por bloco, abertura, viradas); todo desvio é justificado. Responder antes as perguntas de história: **personagem, objetivo, obstáculo, estaca, consequência do fracasso, virada e transformação** (ref: o4yf_v6vBDA 7:41; eRWyf-oDdCI 11:30). Conteúdo, ângulo e texto são originais (usuário, 2026-12-02; ref: 659t-D3e0Z0 17:27). Seções lidas pelo `status_gate.py`:
`## Promessa e contrato` (o que título + thumb prometem; o gancho confirma em ≤ 5 s; ref: 5zu8s38ZwtQ 0:47) · `## Modelo identificado e desvios` · `## Beat sheet` (atos com minuto-alvo, rótulo `[ÚNICO]`/`[COMUM]` — ref: BqhNa86q8s4; N6iqRTF5MZM — loop que abre e fecha, virada, rehook de fechamento do bloco, visual-chave) · `## Abertura` (0–5, 5–10, 10–30, 30–45 s; cold open sem vinheta longa, entrada na 1ª cena em ≤ 2 s — usuário, 2026-11-28) · `## Plano de retenção` (riscos com mitigação; marcar o **momento mais épico** — ref: 5zu8s38ZwtQ 2:37) · `## Mapa de cenas e estilo` (demandas visuais para o estilo fixo do canal ou escolha na etapa 3: protagonista em cena, 1ª cena = thumb, tipos de cena/materiais e respiros a cada ~30 s — ref: 9Fwdr-ZSeJQ; igk3kvNQRVQ 12:10; usuário, 2026-12-04, 2026-12-06; estilo e mapa detalhado vêm depois, skill `video`) · `## Hipóteses e métricas-alvo` (o que se espera de CTR, retenção 30 s e % assistida, com o porquê) · `## Shorts derivados` (3 momentos com gancho próprio — usuário, 2026-11-23).

#### 2. Roteiro → `script.md`
- Fontes em `sources.md` antes de escrever (ref: SXN9SMLWLzw 49:32). Palavras-alvo pela fórmula da seção Estrutura, perto da duração do `brief.md`.
- Toda cena marcada com micro-ações visuais na ordem das ideias concretas da fala: `[CENA NN | mm:ss | visual: "<micro-ações>" | sfx: <opcional>]` (a página `tools/app/roteiro.py` lê essas marcas).
- Conferência com `python3 tools/travas/script_check.py <pasta>`.
- **Short** (vertical, 30–50 s, ≤ 130 palavras; usuário, 2026-11-23): recorte do longo reescrito para funcionar sozinho. Fluxo completo: skill `video` `etapas/shorts.md`. Plataforma e reuso: `knowledge/shorts.md`.

#### 3. Revisão independente → `review.md` (agente `reviewer`, contexto limpo)
1. Fact-check linha a linha: abrir cada fonte; `OK` / `AJUSTAR` (exagera) / `SEM FONTE`. Zero pendências (ref: SXN9SMLWLzw 49:32; -G34rwQFWcI 8:37).
2. Contrato: o gancho entrega o que título + thumb prometem; o payoff entrega tudo. Com o roteiro pronto, **reler o título**: se a intro revelou enquadramento mais forte, atualizar o título (ref: igk3kvNQRVQ 4:19) e revalidar se a promessa sustenta 20–30 min (ref: 5wvmDSMH9AM 3:46). Checar também §Abertura e ciclos: 0–5 s concretos e entendíveis sem som, nenhum adiamento da promessa, 1ª cena da história até 0:45, esforço visível, estaca, relance épico (Jenga) + superação no cold open (ref: 4wMc7C1vVeo 11:55; eRWyf-oDdCI 17:52; 5wvmDSMH9AM 12:20), entrada na 1ª cena ≤ 2 s, ciclos com virada e picos/vales (curtos antes, emoção nos últimos 20%), linha paralela que volta, inscrição só depois do clímax, CTA ligado a um vídeo existente, e todos os Acréscimos Aprilynne: thumb confirmada, fonte + amostra 3D até 0:30, **M2** (recompensa → próxima preparação em 1–2 s antes de cartão/respiro longo), **M3** (virada de propósito/"desejo" + fio ao mistério central antes de cada revelação), **M4** (personificação precoce com vínculo antes da 1ª virada), **M5** (obstáculos em escalada + realismo), **M8** (mito popular vira ciclo, transparência do sabido/não sabido e zero jargão sem tradução), fecho em círculo, pergunta de comentário específica e palavra-chave cedo.
   **Presente ao espectador e teste na persona:** o que ele leva que não tinha antes? Se a resposta for vaga, o vídeo é para nós, não para ele: reescrever (ref: fdcJoPZKm9c 10:42, 12:18). Testar linha a linha clareza e interesse em perfis reais (quem conhece o assunto × leigo; ref: iUNQyMGAx8s 10:11).
   **Passe do tédio:** ler o roteiro como um espectador que não conhece o tema, **matar as "queridinhas"** (cortar qualquer trecho fora de preparação/tensão/recompensa mesmo que tenha custado pesquisa ou render; ref: PIjeg7mAF4g 5:01) e aparar cada momento sem graça ou fração ociosa sem função (ref: 5zu8s38ZwtQ 13:33; 5wvmDSMH9AM 15:19; 4wMc7C1vVeo 13:33); cada marca vira corte ou reescrita.
3. Rubrica com o trecho que justifica cada nota; mínimo para entregar = 9/10, em até 2 rodadas (usuário, 2026-12-02, 2026-12-06).
4. Originalidade: `python3 tools/travas/originality_check.py script.md <transcrições>` e a tabela do recorte (usuário, 2026-12-02; ref: CUft-1LV34Y 7:34).
5. Veredito `VEREDITO: APROVADO` ou `REFAZER` com correções. Nota mínima ≥ 9: skill `video` §2b (usuário, 2026-12-02).
6. Aprovado: mande ao usuário a página `roteiro.html` (`python3 tools/app/roteiro.py <pasta>`, link pelo IP) e um resumo de até 3 linhas (usuário, 2026-11-24). A aprovação dele vai para `approval.md` com a citação literal.

### Como fazer
> origem: .claude/skills/video-research/SKILL.md §Como fazer

1. Gate: `python3 tools/travas/status_gate.py ../ai-youtube-channel-producao/$ARGUMENTS --to researched --check-only`.
2. Siga a referência abaixo por completo. A coleta pesada vai para subagentes/scripts e grava em `research/raw/` do vídeo; só o resumo volta ao contexto principal.
3. Escreva `../ai-youtube-channel-producao/$ARGUMENTS/research.md` com as 8 seções lidas pelo `status_gate`.
4. `python3 tools/travas/status_gate.py ../ai-youtube-channel-producao/$ARGUMENTS --to researched`.

### Referência: video-research
> origem: .claude/skills/video-research/SKILL.md §Referência: video-research

**Status:** `selected` → `researched` · **Saída:** `research.md` na pasta do vídeo · **Usuário:** só vê o resumo

Objetivo: chegar à embalagem e ao roteiro sabendo **o que o público já assiste sobre o tema, como os melhores vídeos prendem a atenção, o que falta neles e onde estão as fontes confiáveis**. Sem isso, o vídeo repete o que já existe ou erra os fatos.

### Leitura obrigatória
> origem: .claude/skills/video-research/SKILL.md §Leitura obrigatória

o `brief.md` do vídeo (direção e público; ref: iUNQyMGAx8s 11:57; SXN9SMLWLzw 51:53) e `knowledge/regras.md`. Consulta sob demanda (não abrir por padrão; usuário, 2026-12-06): `knowledge/retention.md`, `knowledge/hooks.md`, `knowledge/packaging.md`.

### Economia de contexto (usuário, 2026-12-03)
> origem: .claude/skills/video-research/SKILL.md §Economia de contexto (usuário, 2026-12-03)

Coleta pesada (buscas, metadados, legendas, comentários) roda em **subagente ou script**, grava em `research/raw/` do vídeo e devolve **só o resumo** (usuário, 2026-12-03). Extraia por script a estrutura (blocos de tempo, palavras-chave, cortes de tópico) e leia só trechos.

### Passos
> origem: .claude/skills/video-research/SKILL.md §Passos

1. **Panorama de demanda do tema exato.** Toda linha traz **data e idade em dias**; só a janela de recência (7–120 dias) prova demanda (usuário, 2026-11-19), os mais antigos entram como "concorrente estabelecido". Rode `tools/tema/snapshot.py snap <ids> --tag <vídeo>` para começar a medir o crescimento. Busca no YouTube em PT (e EN para o tema, se houver líder estrangeiro) no último ano ordenado por views (ref: BSx1r5kj_OE 1:49; 659t-D3e0Z0 15:54), mais o autocomplete em aba anônima registrando o **termo/pergunta exata que o público digita** para orientar `package`, `roteiro` e `publicar` (ref: CUft-1LV34Y 1:36, 9:25, 9:56, 10:18). Tabela com: título, canal, inscritos, nº de vídeos, data, duração, views, múltiplo da mediana do canal. Marcar **outlier/breakout** (vídeo ≥ 3× a mediana do canal, ≥ 100 mil views, canal < 500 mil inscritos, vídeo > 14 dias; ref: BSx1r5kj_OE 6:35; 659t-D3e0Z0 15:38; usuário, 2026-11-19).
2. **Escolher referências estruturais** (incluindo breakouts de canal pequeno — usuário, 2026-11-19; ref: BSx1r5kj_OE 2:48, 3:44). Para cada uma, via `yt-dlp`:
   - metadados (`--dump-json`): `chapters`, **`heatmap`** ("mais repetidos": picos = interesse, vales = queda) quando disponível, duração, views, likes;
   - legendas automáticas (`--write-auto-subs`) **só para análise de estrutura**;
   - os comentários mais curtidos como fonte de dúvidas e lacunas (ref: -G34rwQFWcI 6:52; SXN9SMLWLzw 17:42).
3. **Modelar a estrutura de cada referência** (por script + leitura de trechos): tempo do gancho, número de atos, viradas, loops abertos e fechados, onde o payoff aparece, duração por bloco, momentos de pico e de vale do heatmap. Para medir ritmo visual e cortes de vídeos de referência externa, usar `tools/tema/ref_analyze.py` (ref: knowledge/referencias/README.md; usuário, 2026-11-22) e `tools/visao/cenas.py` (PySceneDetect; ref: 5w1MaQHh-xc). **Proibido reaproveitar frases, sequência de pontos ou títulos** (usuário, 2026-11-19; usuário, 2026-12-02; ref: 659t-D3e0Z0 17:27; CUft-1LV34Y 7:34). O objetivo é aprender o padrão, não copiar.
4. **Modelo identificado.** O padrão comum das referências, **com números**, para duração, atos, abertura, ritmo, padrão de título, composição/cores das thumbnails reais do nicho (para `package` contrastar no feed e `estilo` honrar o foco visual esperado pelo público — ref: 0TolBiTrUg4 22:32; igk3kvNQRVQ 12:10) e tipo de narrativa (usuário, 2026-11-19).
5. **Lacunas e ângulo.** O que as referências omitem, simplificam ou erram — incluindo **mitos populares do nicho** a desmentir com fonte (ref: -G34rwQFWcI 4:22, 8:37) —, perguntas, dores e reclamações visuais dos comentários mais curtidos (ref: -G34rwQFWcI 6:52; SXN9SMLWLzw 17:42); ângulo original verificável (usuário, 2026-12-02; ref: goywHYyxG-E); no canal `pt-br-historia`, a conexão com o Brasil (pilar Mundo + Brasil; usuário, 2026-11-19), se aplicável.
5b. **Recorte já feito (obrigatório, depois de escolher o ângulo; usuário, 2026-12-02).** Buscar no YouTube **o recorte exato**, não só o tema: PT e EN, em várias formas de dizer (ex.: "Brasil Guerra do Vietnã", "EUA pediram tropas ao Brasil", "Brazil Vietnam War troops"), sem filtro de data, incluindo canais pequenos. Para os concorrentes mais próximos, ler a transcrição (`yt-dlp --write-auto-subs`) e anotar numa tabela: título, data, views, **gancho, pergunta, sequência de fatos e resposta final**.
   - **Narrativa igual não passa (usuário, 2026-12-02):** se um vídeo já faz o mesmo gancho, a mesma pergunta e a mesma resposta, trocar o recorte ou a pergunta. Fato histórico pode coincidir; promessa, pergunta central, sequência e payoff não podem.
   - **Título:** a promessa do título não pode repetir a de um vídeo desse recorte (`packaging_check` recebe esses títulos também; usuário, 2026-12-02).
   - Registrar em `## Recorte já feito`, com a conclusão: o que só nós contamos (fatos, fontes, estrutura) e o que já foi contado.
6. **Dossiê de fontes em 2 etapas (coleta → conexão):** (1) coletar primeiro **fontes primárias ou acadêmicas** e só depois secundárias e referências de setores vizinhos, cada uma com URL, tipo, trecho/timestamp, o que sustenta e confiabilidade; (2) agrupar os pontos por bloco/tema até cada bloco ter múltiplas fontes independentes (ref: SXN9SMLWLzw 49:32; -G34rwQFWcI 8:37). Anotar controvérsias historiográficas e números contestados (para o roteiro usar "cerca de" ou dar a faixa).
7. **Hipóteses de embalagem.** Promessas candidatas, com o desejo ou emoção de cada uma (ref: SXN9SMLWLzw 27:27; 4wMc7C1vVeo 1:05), conferidas contra os outliers do passo 1.
8. **Riscos.** Saturação, controvérsias factuais e risco de erro de fonte (ref: -G34rwQFWcI 8:37).

### Técnicas
> origem: knowledge/retention.md §Técnicas

1. **Loops abertos em camadas**: sempre haver pelo menos 1 pergunta não respondida. Feche uma, abra outra (ref: eRWyf-oDdCI 8:36; 4wMc7C1vVeo 16:55; PIjeg7mAF4g 2:56).
2. **Variedade visual**: corte ou evento visual a cada 3–5 s, variando planos e tipos de material (ref: 5zu8s38ZwtQ 7:28; PIjeg7mAF4g 6:57, 7:49).
3. **Mini-ganchos entre atos**: conectar a recompensa de um bloco à preparação do próximo em 1–2 s (ref: SXN9SMLWLzw 66:10; N6iqRTF5MZM; usuário, 2026-11-28).
4. **Especificidade**: nomes, números com fonte, lugares, cenas (ref: SXN9SMLWLzw 49:32; -G34rwQFWcI 8:37).
5. **Ciclos de energia e escalada**: blocos de 2–4 min em preparação → tensão → recompensa, com obstáculos crescentes; ciclos mais curtos no início e parte mais emocional nos últimos 20% (ref: 5zu8s38ZwtQ 10:26; PIjeg7mAF4g 2:56; 4wMc7C1vVeo 20:10).
6. **Contraste constante**: em vídeos > 10 min, intercalar história paralela/reviravolta para evitar monotonia (ref: 5zu8s38ZwtQ 8:56; 5wvmDSMH9AM 16:22).
7. **Cortar o morto**: toda frase precisa fazer avançar a história ou a compreensão (ref: PIjeg7mAF4g 5:01; 5zu8s38ZwtQ 13:33; 5wvmDSMH9AM 15:19).
8. **Respiros medidos**: velocidade fixa da voz (0.88) com respiros `[respiro 2]` de 1,5–2,5 s após frases fortes e 3–4 s só em viradas grandes (usuário, 2026-11-28; ref: ampulheta-primeira-guerra.md).
9. **Visual sincronizado ao texto**: o que é dito aparece; gráfico quando há número, mapa quando há lugar (usuário, 2026-11-19, 2026-11-28; ref: TOHQXdCAo5k 8:05).
10. **Final sem despedida**: grande recompensa (payoff) → conclusão em alta → direcionar para um vídeo específico na tela final (ref: 5zu8s38ZwtQ 11:57; SXN9SMLWLzw 115:20).

### Leitura da curva de retenção (no post-mortem) (ref: iUNQyMGAx8s 8:16; SXN9SMLWLzw 88:10, 93:24)
> origem: knowledge/retention.md §Leitura da curva de retenção (no post-mortem) (ref: iUNQyMGAx8s 8:16; SXN9SMLWLzw 88:10, 93:24)

| Forma | Significado | Ação |
|---|---|---|
| Queda forte nos primeiros 30 s | Gancho ou embalagem desalinhados (ref: TOHQXdCAo5k 9:22; SXN9SMLWLzw 93:31) | Rever o gancho; o título prometeu outra coisa? |
| Declive constante e suave | Normal | Buscar achatar com mais loops |
| Degrau abrupto no meio | Tangente, enchimento ou visual monótono | Localizar a cena no script (voltar 5–10 s antes — ref: 2g6hbhclpKo) e registrar o learning |
| Picos (aumento) | Replays: momento de alto interesse | Fazer mais disso; candidato a short |
| Queda forte no final antes do fim | Despedida longa / payoff fraco | Encurtar o fechamento; não cortar por padrão se uma queda pequena mantiver 30 s–1 min de valor ao público fiel (ref: SXN9SMLWLzw 96:54) |
| Saltos/quedas junto aos capítulos | Ponto entregue 10–15 s antes da transição | Ler a curva pelas marcas de capítulos e ajustar o corte/rehook do bloco (ref: SXN9SMLWLzw 93:24, 96:06) |

### Ajustes de retenção
> origem: knowledge/retention.md §Ajustes de retenção

- **1º minuto sem quebra + pico visual:** entrar do *cold open* direto na 1ª cena em ≤ 2 s (sem vinheta/cartão longo) e concentrar o maior esforço de micro-ações visuais nos primeiros 60 s (usuário, 2026-11-28; ref: goywHYyxG-E; ZWjO2eRC6vQ).
- **Rehooks obrigatórios entre blocos:** nunca encerrar capítulo com ponto final seco + silêncio; abrir tensão, pergunta ou consequência antes do cartão curto (`1,5–2,5 s`, sem narração) (usuário, 2026-11-28; ref: SXN9SMLWLzw 66:10; N6iqRTF5MZM).
- **Trava `[ÚNICO]` vs `[COMUM]`:** rotular cada bloco na estrutura; trechos `[COMUM]` (enciclopédicos ou burocráticos) precisam ser comprimidos ou enriquecidos com fonte primária/ironia documental (ref: N6iqRTF5MZM).
- **Enquadramento + CTA único:** fechar elevando o significado histórico e entregar **1 CTA único** apontando para o próximo vídeo específico, sem pedir várias ações (ref: 4wMc7C1vVeo 23:55; SXN9SMLWLzw 115:20; N6iqRTF5MZM).

### Função do gancho
> origem: knowledge/hooks.md §Função do gancho

1. **Confirmar o clique nos primeiros 5 s**: 1ª frase = promessa do título, 1ª cena = thumbnail, entendível sem som (ref: 5zu8s38ZwtQ 0:47; eRWyf-oDdCI 3:50, 4:32; TOHQXdCAo5k 2:08).
2. **Elevar a estaca**: em até 20 s, contexto mínimo e por que isso importa para o espectador agora (ref: 5zu8s38ZwtQ 2:37; eRWyf-oDdCI 7:51).
3. **Abrir um loop**: pergunta concreta ou lacuna que só será respondida mais adiante (ref: 5zu8s38ZwtQ 2:37; eRWyf-oDdCI 8:36).

### Estrutura e técnicas de abertura
> origem: knowledge/hooks.md §Estrutura e técnicas de abertura

- **Tempos da intro:** confirmar promessa em ≤ 5 s; contexto mínimo em 1 frase ("o quê" e "porquê") + estaca + lacuna em até 20 s; entrar no corpo antes dos 20–30 s; teto da introdução ≤ 45 s (ref: 5zu8s38ZwtQ 0:47, 2:37, 6:53; eRWyf-oDdCI 6:25, 7:51, 8:01).
- **Como abrir lacunas:** contradição, pergunta dita em voz alta, interrupção antes da resposta e promessa de viradas com pistas visuais (ref: eRWyf-oDdCI 10:25, 10:45).
- **Sinal do clímax sem adiamento:** sinalizar ainda na intro que a parte/revelação final é a mais forte do caso — mantendo entrada imediata na 1ª cena, sem usar "vamos ver no fim" (ref: fdcJoPZKm9c 0:18).
- **Esforço visível, prova inicial e superação:** mostrar a escala real da pesquisa com fonte (viés de investimento), dar um relance de 1–2 s do resultado sem entregar o desfecho ("narrativa Jenga") e superar a expectativa com algo ainda maior ainda na intro (ref: eRWyf-oDdCI 15:18, 17:52; 5zu8s38ZwtQ 4:14; 4wMc7C1vVeo 11:55; 5wvmDSMH9AM 12:20).

### Cold open e 1º minuto
> origem: knowledge/hooks.md §Cold open e 1º minuto

- **Sem quebra de embalo:** eliminar vinheta longa e cartão longo logo após o gancho; entrar direto do *cold open* para a 1ª cena situada em **≤ 2 s** — substitui a vinheta de ~8 s observada no Ampulheta (usuário, 2026-11-28; ref: goywHYyxG-E; ZWjO2eRC6vQ).
- **Maior esforço visual no 1º minuto:** concentrar nos primeiros 60 s a maior densidade de micro-ações visuais frase-a-frase, cada imagem com um acontecimento concreto (usuário, 2026-11-28; ref: goywHYyxG-E; TOHQXdCAo5k 9:22; mTVdsVL8Y0U).

### Como é verificado
> origem: knowledge/modeling.md §Como é verificado

1. **`research.md` → "Modelo identificado"**: padrão extraído das referências, com dados medidos (usuário, 2026-11-19).
2. **`structure.md` → "Modelo identificado e desvios"**: a estrutura acompanha o modelo; cada desvio é justificado (usuário, 2026-11-19).
3. **Revisão**: o revisor confirma que fatos e exemplos vêm do dossiê (`sources.md`), nunca das referências (ref: SXN9SMLWLzw 49:32; CUft-1LV34Y 8:04).

### Fatos de plataforma (verificar periodicamente)
> origem: knowledge/shorts.md §Fatos de plataforma (verificar periodicamente)

- Vertical (9:16), 1080x1920. Shorts podem ter até 3 minutos, a faixa usada aqui é 30–50 s (item 4).
- Métrica-chave no Studio: **"viewed vs swiped away"** (% que assistiu em vez de deslizar). Também: duração média e % assistido (pode passar de 100% com replays).
- Shorts trazem descoberta e inscritos, mas convertem pouco em horas de exibição. Use-os para alimentar o canal longo (recurso de vincular vídeo relacionado).

### Estratégia funil (usuário, 2026-11-23)
> origem: knowledge/shorts.md §Estratégia funil (usuário, 2026-11-23)

Objetivo até a monetização: Shorts formam público **para os longos**. Retenção do início ao fim e inscrição valem mais que views.
1. **Mesmo canal.** Todo Short nasce de um longo, com o mesmo tema e a mesma promessa. Nada de trivia solta: o YouTube separa o histórico de Shorts e longos, e inscrito vindo de tema aleatório não clica no longo (usuário, 2026-11-23; ref: Izmx3UVjNIc 5:32; [YouTube](https://support.google.com/youtube/answer/16559651)).
2. **Reescrito e re-renderizado na vertical por código**, não um corte do 16:9. As cenas do longo são código: o motor renderiza 1080×1920 (`render.mjs --w 1080 --h 1920`) com a câmera reenquadrada. Roteiro próprio de 30–50 s (rubrica `script-short`) (usuário, 2026-11-23).
3. **Fim que puxa o longo:** o Short responde uma coisa e deixa aberta a pergunta que o longo responde. Upload com "vídeo relacionado" = o longo (usuário, 2026-11-23).
4. **Duração 30–50 s.** Não há duração mínima para receita de Shorts; Short com mais de 1 min que tenha reivindicação de direitos é bloqueado (usuário, 2026-11-23; [YouTube](https://support.google.com/youtube/answer/15424877?hl=en), [política](https://support.google.com/youtube/answer/12504220?hl=en)).
5. **Cadência inicial:** 3 Shorts por longo (1 antes como trailer, 2 depois) (usuário, 2026-11-23).
6. **Medir aos 7 dias:** viewed vs swiped, inscritos por Short (origem das inscrições), cliques no vídeo relacionado (usuário, 2026-11-23).
7. **Reativar longo parado:** um Short derivado com o longo antigo como vídeo relacionado pode reativar distribuição (ref: SXN9SMLWLzw 120:53).

### Som do Short (medido no teste de Tonkin, 2026-11-23)
> origem: knowledge/shorts.md §Som do Short (medido no teste de Tonkin, 2026-11-23)

- O Short fala sem respiro: rabo de efeito que no longo passa (7 dB sob a voz por 1,2 s) encobre o fim das palavras (F7 8 %).
- Mix do Short: `MIX_FAR=-11 MIX_WIN=0.6 MIX_NEAR=-4 MIX_BED=0.2` → F7 0 %. Depois, +2,4 dB com limitador → −15,1 LUFS.
- Fundo contínuo (mar, vento, motor) baixado só no Short: `shortCut(..., soft: { engine: 0.3, waves: 0.5, wind: 0.5 })`.

### Retenção e inscrito certo (pesquisa 2026-11-23)
> origem: knowledge/shorts.md §Retenção e inscrito certo (pesquisa 2026-11-23)

Fonte de plataforma: [YouTube Blog, jul/2026](https://blog.youtube/creator-and-artist-stories/youtube-related-videos-traffic-guide/).
1. **Vídeo relacionado em todo Short** (Studio > Conteúdo > Short > Vídeo relacionado), apontando para o longo do mesmo tema. [YouTube]
2. **Fim = pagamento + pergunta aberta + chamada curta falada nos últimos 5 s, com sinal na tela** (thumb do longo). Só o link não basta. A chamada vem **depois** do pagamento (usuário, 2026-11-23; YouTube Blog).
3. **O Short funciona sozinho** (entende-se sem o longo) e **não sacia tudo**: deixa a pergunta que o longo responde (usuário, 2026-11-23; YouTube Blog).
4. **O longo entrega a promessa do Short nos primeiros 5–10 s** (sem intro, sem logo) → o gancho do longo e a pergunta final do Short têm que ser a mesma (usuário, 2026-11-23; YouTube Blog).

### Reusar o próprio longo no Short (conferido em 2026-11-23)
> origem: knowledge/shorts.md §Reusar o próprio longo no Short (conferido em 2026-11-23)

- **Permitido.** A ajuda oficial do YouTube tem uma ferramenta para "recortar trechos dos seus vídeos longos" e publicá-los como Shorts, e diz: "Você não será penalizado por usar seu conteúdo em um clipe ou Short" ([YouTube, Video clips & Shorts](https://support.google.com/youtube/answer/15824265)). O nosso Short vai além do recorte: roteiro próprio, voz nova e quadro vertical refeito.
- A política de **conteúdo reutilizado** fala de material de **outros** copiado sem mudança substancial ([YouTube, monetização](https://support.google.com/youtube/answer/1311392)).
- O risco real é o **conteúdo inautêntico**: "conteúdo que parece feito com um modelo", "produzido em massa, genérico, repetitivo" (mesma página). Regras do canal:
  1. No máximo 3 Shorts por longo no lançamento (exceção: +1 Short novo de reativação se o longo ficar parado no checkpoint de 28 dias, com ângulo e cena próprios — ref: SXN9SMLWLzw 120:53). Cada um conta uma história diferente, com roteiro próprio (usuário, 2026-11-23).
  2. Nunca dois Shorts com o mesmo gancho, as mesmas cenas na mesma ordem ou a mesma frase além da chamada final (usuário, 2026-11-23).

### Embalagem do Short (conferido em 2026-11-23)
> origem: knowledge/shorts.md §Embalagem do Short (conferido em 2026-11-23)

- **Não há teste A/B para Short:** "O teste A/B não está disponível para Shorts" ([YouTube](https://support.google.com/youtube/answer/16391400)). A capa e o título são escolhidos uma vez só.
- **Capa:** o certo é escolher um quadro do vídeo. Fontes de terceiros dizem que dá para subir imagem própria no Studio desde 2025–2026 ([vidIQ](https://vidiq.com/blog/post/youtube-shorts-custom-thumbnails/), [PPC Land](https://ppc.land/youtube-ends-2-year-wait-for-shorts-thumbnails-but-blocks-a-b-testing/)). Na hora do upload, ver o que a conta mostra. A capa aparece na aba Shorts do canal, na busca e nas sugestões, não no feed.
- **Vídeo relacionado:** a ferramenta do YouTube só liga o longo sozinha quando o Short é público. No nosso upload, preencher o campo à mão.

### Passos (pasta `shorts/` dentro da pasta do vídeo)
> origem: .claude/skills/video/etapas/shorts.md §Passos (pasta `shorts/` dentro da pasta do vídeo)

**Leia antes:** `packaging.md` (título e thumb do longo, para que o Short honre a mesma promessa/público e exiba a thumb final na chamada — ref: Izmx3UVjNIc 5:32; 5zu8s38ZwtQ 0:47), seção "Público" do `brief.md` (persona — ref: iUNQyMGAx8s 11:57), `research.md` (lacunas e comentários), `structure.md`, `script.md`, `sources.md` e o estilo/`1ª parte` aprovada do longo (mesma identidade visual — ref: 1S0mNJ9Mskc 5:14; PIjeg7mAF4g 23:53; usuário, 2026-12-05).
1. **Escolher 3 momentos** a partir de `structure.md` §Shorts derivados e do `script.md`. Cada um é uma história diferente, com gancho próprio (regra anti-inautêntico: nunca mesmo gancho, mesmas cenas na mesma ordem ou mesma frase, fora a chamada final; usuário, 2026-11-23).
2. **Originalidade:** buscar cada ângulo no YouTube (Shorts, `type=video`, `videoDuration=short`, via `tools/tema/ytapi.py call("search", ...)`). Ângulo que já tem Short com a mesma narrativa: trocar o ângulo ou a entrada (usuário, 2026-12-02). Registrar o que achou em `shorts.md` (coluna "Já existe").
3. **Roteiro** `SH<n>-<slug>.md`, 30–50 s, ≤ 130 palavras narradas (usuário, 2026-11-23):
   - Mini beat sheet: gancho imediato no quadro 0 (cena concreta entendível sem som nos 0–5 s, ritmo visual intenso ≤ 2 s — ref: eRWyf-oDdCI 4:32; TOHQXdCAo5k 9:22; 5zu8s38ZwtQ 0:47) → pagamento → pergunta que o longo responde (usuário, 2026-11-23) → chamada curta falada ("… está no vídeo completo") com a thumb final do longo na tela (ref: knowledge/shorts.md; o4yf_v6vBDA 13:15). Aparar toda fração ociosa ou momento sem graça (ref: PIjeg7mAF4g 5:01; 5wvmDSMH9AM 15:19).
   - Marcações `[CENA NN | mm:ss | visual: ... | fontes: Fn]` curtas, com a frase que dispara cada ação visual (mesmo formato do longo).
   - Todo fato com `Fn` de `../sources.md`. Fato novo: entra primeiro em `sources.md` com URL, data e trecho.
   - Tom de documentário (passado, sem voz de repórter — usuário, 2026-11-24); estimativa sempre com "podem ser"/"cerca de".
4. **Gate de texto:** `python3 tools/travas/script_check.py shorts/SH<n>-<slug>.md` (palavras, slop, frases proibidas, fontes — usuário, 2026-11-23, 2026-11-24).
5. **Revisão independente:** `reviewer` faz fact-check de cada frase contra `sources.md` e dá a rubrica `script-short` (`rubrics/roteiro.md`) em `shorts/review.md` (usuário, 2026-12-02). Pendência aberta = não segue.
6. **Aprovação do usuário:** página do app com os 3 roteiros (gancho, quadro 0 descrito, texto, de onde vem cada fato); `approval.md` do vídeo ganha `APROVADO_SHORTS: sim` + citação literal.
7. **Produção** (`producer`, um Short por vez na GPU): cenas do longo reenquadradas na vertical (`cenas/_motor/lib/short.js` `shortCut`, `render.mjs --w 1080 --h 1920`); voz (skill `audio` §Voz); mix do Short (`knowledge/shorts.md` §Som); legenda queimada (skill `legenda`); montagem `cenas/_motor/short.sh <ID> <fatias>`.
8. **Gates:** `render_check.py` e `fx_check` em cada Short; quadros de conferência `shorts/quadros_SH<n>.jpg`.
9. **Embalagem:** título curto e curioso pela cena concreta (ref: cF0wTWOQE1s 0:35, 4:39; eRWyf-oDdCI 2:47) + capa 1080×1920 cujo texto complementa o título sem repeti-lo (`shorts/embalagem.md`; ref: 0TolBiTrUg4 17:04).
10. **Upload privado** (skill `publicar` §Short): capa própria, sem `.srt`, **vídeo relacionado = o longo**. Agendamento só com aprovação (segurança).

### Aprilynne (`tecnicas-por-area.md` §8)
> origem: .claude/skills/video/etapas/shorts.md §Aprilynne (`tecnicas-por-area.md` §8)

- **Shorts × longos:** a revisão mensal (skill `canal` §5) compara a CTR dos longos com e sem Shorts recentes; se os Shorts derrubarem a CTR, o ritmo de 3 por longo é revisto com o usuário (ref: Izmx3UVjNIc 2:40, 4:04, 5:32). Hoje 7 dos 9 inscritos vieram de Shorts, então seguem.
- **Short de reativação:** longo parado no checkpoint de 28 dias ganha 1 Short novo, com o longo como vídeo relacionado (mesma régua desta etapa) (ref: SXN9SMLWLzw 120:53).

## Regras

### Texto
> origem: knowledge/regras.md §Regras › Texto

14. Texto público passa por `slop_check.py` e fala do assunto, nunca do processo (usuário, 2026-11-19).
15. Roteiro só chega ao usuário depois do fact-check linha a linha. Nome que soa parecido com outro ganha rótulo na 1ª menção (ref: SXN9SMLWLzw 49:32; usuário, 2026-11-20).

### feedback-documentary-not-news
> origem: memória/feedback-documentary-not-news.md (feedback)

- descrição: Scripts must sound like documentary, not TV news; chapter titles narrated; closed ending
Lacre scripts must read as documentary, not telejornal (user rejected cemetery script v2 on 2026-11-24).

**Why:** v2 used present-tense institutional chains (Iphan/audiência/comissão), "não encontramos", "até a produção deste vídeo", and ended open, so it felt like TV News and off-brand.

**How to apply:** open in scene, tell the story in order in past tense, keep institutions to one short paragraph near the end, no first-person reporter lines, narrate chapter titles ("Parte um. Título."), make every opening question answerable inside the video so the ending closes. See [[feedback-no-ai-slop-text]], [[feedback-narrative-originality]].

### feedback-no-ai-slop-text
> origem: memória/feedback-no-ai-slop-text.md (feedback)

- descrição: User rule: all text must avoid AI-slop style; AI disclosure is the YouTube upload flag, not a sentence in descriptions
Avoid "AI slop" in ANY text (channel description, titles, scripts, my messages): no empty adjectives, triplets, manifesto lines. Write simple and concrete. Do NOT put an "AI-narrated" sentence in the channel description; disclosure is only the altered/synthetic flag at upload.
**Why:** user rejected the Lacre description as sounding AI-made (2026-11-19). **How to apply:** CLAUDE.md R17, knowledge/anti-slop.md; see [[project-lacre-channel-creation]].

### feedback-15s-is-real-hook
> origem: memória/feedback-15s-is-real-hook.md (feedback)

- descrição: No standalone 15 s stage: the first preview render is the video's real part 1 (first block of the approved script) with every technique applied
On 2026-12-05 the user removed the 15 s stage: "tira essa porra dessa etapa de 15 segundos. O ponto é o primeiro render de visualização já é tipo a primeira parte do vídeo em si".

**Why:** the 15 s of the cachorro video was rendered only "em cima da narrativa", slow camera (1,69 %/s vs 9,04 %/s Ampulheta), without the reference techniques; he said it did not attract.

**How to apply:** after script + style, make the scene map of part 1 (mapa-de-cenas.md) applying every technique of the references (continuous camera travel at movimento_check level, whole scene alive, material variety, on-screen text, open loop, proof, visual event <=2 s in the intro, 0-5 s = thumb), then render part 1 as the first preview for his grade. Related: [[feedback-motion-and-turnaround]], [[feedback-lab-one-format]].

## Bloqueios (o que nunca fazer)

### Sem "AI slop" (`knowledge/anti-slop.md`)
> origem: .claude/skills/roteiro/SKILL.md §Sem "AI slop" (`knowledge/anti-slop.md`)

- Fora: adjetivo vazio ("incrível", "fascinante"), lista de três só pelo ritmo, "não é X, é Y", frase de manifesto, tom de anúncio.
- Dentro: um nome, número ou lugar real. Escreva como alguém que conhece o assunto falando com um amigo.
- Todo texto público passa em `python3 tools/travas/slop_check.py <arquivo>` (usuário, 2026-11-19).

### Proibido
> origem: .claude/skills/roteiro/SKILL.md §Proibido

- **Sem melodrama nem transformação forçada:** nunca fabricar arco emocional ou lição ausente dos fatos; a emoção nasce da precisão documental (ref: fdcJoPZKm9c 1:29).

### Erros comuns → ação
> origem: .claude/skills/video-research/SKILL.md §Erros comuns → ação

| Erro | Ação |
|---|---|
| Pesquisar só os líderes | Incluir breakouts pequenos: são o sinal de que o tema está aberto a canal novo (ref: BSx1r5kj_OE 2:48, 3:44; usuário, 2026-11-19) |
| Fontes só de blogs e vídeos | Exigir primárias ou acadêmicas; sem elas, o roteiro fica como opinião (ref: SXN9SMLWLzw 49:32) |
| Copiar a estrutura de uma referência | Combinar o padrão das referências e acrescentar o ângulo próprio (ref: 659t-D3e0Z0 17:27; usuário, 2026-12-02) |
| Ler transcrições inteiras | Usar script de estrutura e amostras (economia de contexto) |

### Proibido no gancho
> origem: knowledge/hooks.md §Proibido no gancho

- Saudação, apresentação do canal, "neste vídeo vamos ver..." (ref: eRWyf-oDdCI 6:25; goywHYyxG-E) e pedido de inscrição (ref: iUNQyMGAx8s 8:42, 8:53).
- Contexto histórico antes de dizer por que importa (ref: eRWyf-oDdCI 7:51; 5zu8s38ZwtQ 2:37).
- Resumo que entrega a resposta — mata o loop (ref: eRWyf-oDdCI 10:25; 5zu8s38ZwtQ 2:37).
- Visual parado: os primeiros 30 s devem ter as trocas de cena mais rápidas do vídeo (ref: TOHQXdCAo5k 9:22, 9:35; 5wvmDSMH9AM 9:12, 14:05; DmIvnjYkmn4 7:15).

### O que modelamos e o que nunca copiamos (usuário, 2026-11-19)
> origem: knowledge/modeling.md §O que modelamos e o que nunca copiamos (usuário, 2026-11-19)

| Aspecto | Modelamos (seguir o padrão) | Nunca copiamos (é nosso) |
|---|---|---|
| Duração | A faixa dos breakouts recentes | — |
| Estrutura macro | Nº de atos, proporção entre eles, onde ficam as viradas e o pico | A ordem exata dos pontos e dos exemplos |
| Abertura | O tipo de gancho e o tempo em que ele acontece | Frases, cena e sequência idênticas |
| Ritmo | Frequência de mudança de padrão, uso de mapas e antes/depois | A sequência de cenas |
| Narrativa | O tipo de arco (ex.: mito → "não foi só isso" → história real) | Texto, frases, piadas, transições |
| Título | A estrutura gramatical e o tamanho (ao modelar título/thumb de um vídeo, **não assistir ao conteúdo dele** para não contaminar o roteiro — ref: CUft-1LV34Y 8:04) | As palavras e frases do título de referência |
| Thumbnail | A composição (foco único, texto curto, contraste) | A imagem, o layout idêntico e o texto igual |
| Descrição e capítulos | O formato | O texto |
| Visual | O tipo de recurso (mapa, antes/depois, linha do tempo) | Imagens, vídeos e assets de terceiros |
| Conteúdo | — | Os fatos vêm do **nosso dossiê de fontes** (primárias e acadêmicas), nunca do texto de outro vídeo (ref: SXN9SMLWLzw 49:32; CUft-1LV34Y 8:04) |

## Travas

### Gates do texto
> origem: .claude/skills/roteiro/SKILL.md §Gates do texto

- `python3 tools/travas/script_check.py <pasta-do-vídeo>` (marcação, duração, frases proibidas em `banned_phrases_pt.txt`; usuário, 2026-11-24).
- Revisão independente: seção Processo, passo 3.
- O usuário aprova o roteiro: `approval.md` com `APROVADO_ROTEIRO: sim` e `CITACAO_ROTEIRO: "<mensagem literal>"`.

### Saída `research.md` (seções lidas pelo `status_gate`)
> origem: .claude/skills/video-research/SKILL.md §Saída `research.md` (seções lidas pelo `status_gate`)

`## Panorama` · `## Referências estruturais` · `## Modelo identificado` · `## Lacunas e ângulo` · `## Recorte já feito` · `## Dossiê de fontes` · `## Hipóteses de embalagem` · `## Riscos`

### Definition of Done
> origem: .claude/skills/video-research/SKILL.md §Definition of Done

- [ ] As 8 seções lidas pelo `status_gate` existem; a tabela do panorama traz os vídeos encontrados com URL e múltiplo.
- [ ] Referências estruturais analisadas, com heatmap ou, na falta dele, justificativa.
- [ ] Fontes com URL, priorizando primárias ou acadêmicas (ref: SXN9SMLWLzw 49:32).
- [ ] Ângulo original verificável contra as referências (usuário, 2026-12-02).
- [ ] Nenhum número sem fonte (ref: SXN9SMLWLzw 49:32; -G34rwQFWcI 8:37); o que não foi verificado está marcado "n/v".

## Modelos e checklists

### Critérios de revisão do roteiro
> origem: rubrics/roteiro.md §Critérios de revisão do roteiro

Lidos pelo autor na autoavaliação e pelo agente `reviewer` (aprovação do revisor: nota geral ≥ 9 — usuário, 2026-12-02). Processo na skill `roteiro`.

### structure-retention
> origem: rubrics/roteiro.md §structure-retention

| # | Critério | O que verificar |
|---|---|---|
| S1 | **Contrato**: promessa do título e da thumbnail confirmada no gancho em ≤ 5 s (ref: 5zu8s38ZwtQ 0:47; eRWyf-oDdCI 3:50) | 1ª frase = título e 1ª cena = thumb descritas |
| S2 | **Abertura especificada**: ≤ 5 s promessa, ≤ 20 s contexto mínimo + estaca + lacuna, intro ≤ 45 s (ref: 5zu8s38ZwtQ 0:47, 2:37, 6:53; eRWyf-oDdCI 8:01); cold open sem vinheta longa, 1ª cena em ≤ 2 s e micro-ações visuais densas no 1º min (usuário, 2026-11-28; ref: goywHYyxG-E) | Abertura detalhada com falas e micro-ações visuais |
| S3 | **Loops**: sempre ≥ 1 loop aberto em qualquer minuto (ref: eRWyf-oDdCI 8:36; 4wMc7C1vVeo 16:55; PIjeg7mAF4g 2:56) | Abertura e fechamento de cada loop mapeados, sem buracos |
| S4 | **Viradas**: todo ato tem uma virada (ref: 5wvmDSMH9AM 16:22; 4wMc7C1vVeo 16:55; PIjeg7mAF4g 2:56) | Todos os atos indicam o que muda |
| S6 | **Re-hooks** obrigatórios entre todos os atos (usuário, 2026-11-28; ref: SXN9SMLWLzw 66:10; N6iqRTF5MZM) | Todo fechamento de bloco descrito com o re-hook |
| S8 | **Variedade visual**: corte/evento visual a cada 3–5 s e alternância de planos e materiais (ref: 5zu8s38ZwtQ 7:28; PIjeg7mAF4g 6:57, 7:49) | Mapa de cenas por ato mostra a variação |
| S10 | **Originalidade e trava `[ÚNICO]`**: narrativa própria frente às referências e blocos rotulados `[ÚNICO]`/`[COMUM]` (usuário, 2026-12-02; ref: BSx1r5kj_OE 10:32; N6iqRTF5MZM) | Nenhum bloco `[COMUM]` sem compressão ou fonte/ângulo próprio |
| S11 | **Fidelidade ao modelo**: estrutura macro acompanha o padrão identificado nas referências; desvios listados e justificados (usuário, 2026-11-19) | Modelo descrito com dados das referências e desvios justificados |

### script-long
> origem: rubrics/roteiro.md §script-long

  - _(linha repetida omitida; está em rubrics/roteiro.md §structure-retention)_
|---|---|---|
| 1 | Gancho confirma a promessa do título/thumb em ≤ 5 s (ref: 5zu8s38ZwtQ 0:47; eRWyf-oDdCI 3:50) | 1ª frase e 1ª cena entregam exatamente o que foi clicado |
| 2 | Loop aberto em ≤ 30 s que só fecha no payoff, por contradição, pergunta verbalizada, interrupção ou pistas visuais (ref: 4wMc7C1vVeo 10:53; eRWyf-oDdCI 8:36, 10:25, 10:45; fdcJoPZKm9c 0:18) | Pergunta/lacuna concreta que gera vontade de ficar |
| 3 | Contexto mínimo ("o quê" e "porquê") em 1 frase nos primeiros 20 s; primeiro valor imediato; 1ª cena até 0:30, introdução ≤ 45 s (ref: eRWyf-oDdCI 6:25, 7:51, 8:01; 5zu8s38ZwtQ 2:37, 6:53) | Nada que o espectador não precise |
| 4 | Ritmo e densidade visual: corte/evento visual a cada 3–5 s (ref: 5zu8s38ZwtQ 7:28; PIjeg7mAF4g 6:57), micro-ações frase-a-frase (pico no 1º min) e pausas de 1,5–2,5 s (usuário, 2026-11-28) | Marcações de cena comprovam micro-eventos por ideia concreta e zero pausas longas (4–6 s) |
| 5 | Rehooks obrigatórios entre todos os atos antes do cartão curto (1,5–2,5 s) (usuário, 2026-11-28; ref: SXN9SMLWLzw 66:10; N6iqRTF5MZM) | Todo fim de ato abre tensão/pergunta para o próximo; zero ponto final seco |
| 6 | Payoff entrega 100% da promessa (ref: 4wMc7C1vVeo 11:55, 22:45; 5zu8s38ZwtQ 11:57) | Satisfação clara |
| 7 | Densidade: zero enchimento/repetição (ref: PIjeg7mAF4g 5:01; 5zu8s38ZwtQ 13:33) e zero seção `[COMUM]` burocrática (ref: N6iqRTF5MZM) | Todo bloco entrega fonte/ângulo `[ÚNICO]`; cortar qualquer frase piora o texto |
| 8 | Linguagem falada, frases curtas, sem jargão (explicar termos técnicos/históricos para leigo) (ref: ZWKxukGWF5U 9:35; SXN9SMLWLzw 69:56; -G34rwQFWcI 11:25; N6iqRTF5MZM) | Soa natural lido em voz alta e claro para leigo |
| 9 | Especificidade: exemplos, números com fonte, histórias (ref: SXN9SMLWLzw 49:32; -G34rwQFWcI 8:37) | Concreto, não genérico |
| 10 | Enquadramento + CTA único (ref: 4wMc7C1vVeo 23:55; SXN9SMLWLzw 115:20; N6iqRTF5MZM) | Eleva o significado e faz 1 ponte narrativa para próximo vídeo específico, sem pedir várias ações |
| 11 | Originalidade vs outliers (usuário, 2026-11-19, 2026-12-02; ref: BSx1r5kj_OE 10:32) | Ângulo e narrativa próprios evidentes |
| 12 | Learnings obrigatórios aplicados | Todos cumpridos (usuário, 2026-11-19 a 2026-12-04; `knowledge/regras.md`) |

### script-short
> origem: rubrics/roteiro.md §script-short

Passa/não passa (qualquer "não" reprova):
- **Payoff no final:** recompensa quem ficou antes da chamada (usuário, 2026-11-23; YouTube Blog).
- **Fatos com fonte:** toda frase com fato tem `Fn` em `sources.md` e o fact-check do revisor não deixou pendência (ref: SXN9SMLWLzw 49:32; -G34rwQFWcI 8:37).
- **Ponte para o longo:** a pergunta final é a que o gancho do longo responde nos primeiros 5–10 s; a chamada vem depois do pagamento (usuário, 2026-11-23; YouTube Blog).
- **Autonomia e unicidade:** funciona sozinho (entende-se sem o longo) e conta uma história diferente dos outros Shorts do mesmo longo (usuário, 2026-11-23; YouTube Blog).
- **Tom documental:** passado, sem voz de repórter; estimativa com "podem ser"/"cerca de" (usuário, 2026-11-24; ref: -G34rwQFWcI 8:37).

### Brief
> origem: videos/_modelo/brief.md §Brief

- **Promessa (o que o espectador ganha):**
- **Público-alvo deste vídeo:**
- **Outlier(s) de referência (URL — views — múltiplo da mediana do canal de origem):**
- **Ângulo original (o que fazemos diferente):**
- **Hipótese/experimento associado:**
- **Learnings aplicados (IDs):**

### Direção do vídeo
> origem: videos/_modelo/brief.md §Direção do vídeo

- **Tom de voz:**
- **Duração-alvo e estrutura:**
- **Thumbnail:**
- **Shorts:** não

### Histórico
> origem: videos/_modelo/brief.md §Histórico

- AAAA-MM-DD: criado

### Estrutura do vídeo
> origem: videos/_modelo/structure.md §Estrutura do vídeo

(protocols/video-structure.md; seções obrigatórias)

### Promessa e contrato
> origem: videos/_modelo/structure.md §Promessa e contrato

- Promessa do título/thumbnail:
- Ao final o espectador sabe/sente:
- Confirmação no gancho (0–10 s):

### Modelo identificado e desvios
> origem: videos/_modelo/structure.md §Modelo identificado e desvios

- Padrão comum das referências (atos, duração por bloco, abertura, viradas):
- Desvios da estrutura macro e a evidência de cada um (máx. 2 sem evidência):
- O que é original (conteúdo, ângulo, roteiro, narração):

### Beat sheet
> origem: videos/_modelo/structure.md §Beat sheet

| Ato | Minuto-alvo | Objetivo | Loop que abre | Loop que fecha | Virada | Visual-chave | Tipo de cena |
|---|---|---|---|---|---|---|---|

### Abertura
> origem: videos/_modelo/structure.md §Abertura

- 0–5 s:
- 5–10 s:
- 10–30 s:
- 30–45 s:

### Plano de retenção
> origem: videos/_modelo/structure.md §Plano de retenção

| Ponto de risco (min) | Por que cai | Mitigação |
|---|---|---|
- Melhor momento (último quarto):
- Segundo melhor (10%–25%):
- Re-hook (40%–60%):

### Mapa de cenas e estilo
> origem: videos/_modelo/structure.md §Mapa de cenas e estilo

- Estilo visual (A/D/B, experimento E1):
- Mapas e rótulos necessários:
- "Provas" documentais:
- Som/FX (orçamento, silêncios, impactos):

### Hipóteses e métricas-alvo
> origem: videos/_modelo/structure.md §Hipóteses e métricas-alvo

| Métrica | Previsão | Por quê |
|---|---|---|
| CTR | | |
| Retenção aos 30 s | | |
| % média assistida | | |

### Shorts derivados
> origem: videos/_modelo/structure.md §Shorts derivados

| # | Momento | Gancho próprio |
|---|---|---|

### Pesquisa do vídeo
> origem: videos/_modelo/research.md §Pesquisa do vídeo

(protocols/video-research.md; seções obrigatórias)

### Panorama
> origem: videos/_modelo/research.md §Panorama

| # | Título | Canal | Inscritos | Vídeos | Data | Duração | Views | Múltiplo | Breakout? | URL |
|---|---|---|---|---|---|---|---|---|---|---|

### Referências estruturais
> origem: videos/_modelo/research.md §Referências estruturais

(3 a 5 vídeos; por referência: gancho (s), atos, viradas, loops, payoff, picos e vales do heatmap, comentários relevantes)

### Modelo identificado
> origem: videos/_modelo/research.md §Modelo identificado

(padrão comum de ≥ 3 referências, com números; ver `knowledge/modeling.md`)
| Aspecto | Padrão observado |
|---|---|
| Duração | |
| Estrutura macro (atos, proporções, viradas) | |
| Abertura (tipo e tempo do gancho) | |
| Ritmo (mudança de padrão, mapas, antes/depois) | |
| Padrão de título (estrutura gramatical e tamanho) | |
| Composição de thumbnail | |
| Tipo de narrativa | |

### Lacunas e ângulo
> origem: videos/_modelo/research.md §Lacunas e ângulo

- Omissões/erros das referências:
- Perguntas dos comentários sem resposta:
- Diferenciais verificáveis (≥ 2):
- Conexão com o Brasil:

### Dossiê de fontes
> origem: videos/_modelo/research.md §Dossiê de fontes

| # | Fonte (URL) | Tipo (primária/acadêmica/secundária) | O que sustenta | Confiabilidade | Controvérsia |
|---|---|---|---|---|---|

### Hipóteses de embalagem
> origem: videos/_modelo/research.md §Hipóteses de embalagem

| # | Promessa | Emoção/desejo | Apoio (outlier) |
|---|---|---|---|

### Riscos
> origem: videos/_modelo/research.md §Riscos

- Política/sensível:
- Pessoas vivas:
- Direitos de imagem:
- Saturação:

### Fontes
> origem: videos/_modelo/sources.md §Fontes


### Fatos
> origem: videos/_modelo/sources.md §Fatos

| # | Afirmação no roteiro | Fonte (URL) | Acessado em | Trecho que sustenta |
|---|---|---|---|---|

### Assets
> origem: videos/_modelo/sources.md §Assets

| Asset | Origem (Flow/Pexels/código/...) | URL/ID |
|---|---|---|

## Fontes do texto

- .claude/skills/roteiro/SKILL.md §Roteiro
- .claude/skills/video-research/SKILL.md
- .claude/skills/video-research/SKILL.md §Quando escalar
- knowledge/retention.md §Retenção e estrutura de roteiro
- knowledge/hooks.md §Ganchos (primeiros 30 segundos)
- knowledge/anti-slop.md §Anti "AI slop" em texto (R17)
- knowledge/modeling.md §Modelagem sem cópia
- knowledge/shorts.md §Shorts
- .claude/skills/video/etapas/shorts.md §Etapa: Shorts (obrigatória em todo longo)
- .claude/skills/video/etapas/shorts.md §Quando
- .claude/skills/video/etapas/shorts.md §Pronto quando
- .claude/skills/roteiro/SKILL.md §Fontes primeiro
- .claude/skills/roteiro/SKILL.md §Narrativa original (antes de escrever; usuário, 2026-12-02)
- .claude/skills/roteiro/SKILL.md §Documentário, não telejornal (documentário de história; usuário, 2026-11-24)
- .claude/skills/roteiro/SKILL.md §Estrutura
- .claude/skills/roteiro/SKILL.md §Abertura e ciclos
- .claude/skills/roteiro/SKILL.md §Escrita para ser falada
- .claude/skills/roteiro/SKILL.md §Processo
- .claude/skills/video-research/SKILL.md §Como fazer
- .claude/skills/video-research/SKILL.md §Referência: video-research
- .claude/skills/video-research/SKILL.md §Leitura obrigatória
- .claude/skills/video-research/SKILL.md §Economia de contexto (usuário, 2026-12-03)
- .claude/skills/video-research/SKILL.md §Passos
- knowledge/retention.md §Técnicas
- knowledge/retention.md §Leitura da curva de retenção (no post-mortem) (ref: iUNQyMGAx8s 8:16; SXN9SMLWLzw 88:10, 93:24)
- knowledge/retention.md §Ajustes de retenção
- knowledge/hooks.md §Função do gancho
- knowledge/hooks.md §Estrutura e técnicas de abertura
- knowledge/hooks.md §Cold open e 1º minuto
- knowledge/modeling.md §Como é verificado
- knowledge/shorts.md §Fatos de plataforma (verificar periodicamente)
- knowledge/shorts.md §Estratégia funil (usuário, 2026-11-23)
- knowledge/shorts.md §Som do Short (medido no teste de Tonkin, 2026-11-23)
- knowledge/shorts.md §Retenção e inscrito certo (pesquisa 2026-11-23)
- knowledge/shorts.md §Reusar o próprio longo no Short (conferido em 2026-11-23)
- knowledge/shorts.md §Embalagem do Short (conferido em 2026-11-23)
- .claude/skills/video/etapas/shorts.md §Passos (pasta `shorts/` dentro da pasta do vídeo)
- .claude/skills/video/etapas/shorts.md §Aprilynne (`tecnicas-por-area.md` §8)
- knowledge/regras.md §Regras › Texto
- memória/feedback-documentary-not-news.md (feedback)
- memória/feedback-no-ai-slop-text.md (feedback)
- memória/feedback-15s-is-real-hook.md (feedback)
- .claude/skills/roteiro/SKILL.md §Sem "AI slop" (`knowledge/anti-slop.md`)
- .claude/skills/roteiro/SKILL.md §Proibido
- .claude/skills/video-research/SKILL.md §Erros comuns → ação
- knowledge/hooks.md §Proibido no gancho
- knowledge/modeling.md §O que modelamos e o que nunca copiamos (usuário, 2026-11-19)
- .claude/skills/roteiro/SKILL.md §Gates do texto
- .claude/skills/video-research/SKILL.md §Saída `research.md` (seções lidas pelo `status_gate`)
- .claude/skills/video-research/SKILL.md §Definition of Done
- rubrics/roteiro.md §Critérios de revisão do roteiro
- rubrics/roteiro.md §structure-retention
- rubrics/roteiro.md §script-long
- rubrics/roteiro.md §script-short
- videos/_modelo/brief.md §Brief
- videos/_modelo/brief.md §Direção do vídeo
- videos/_modelo/brief.md §Histórico
- videos/_modelo/structure.md §Estrutura do vídeo
- videos/_modelo/structure.md §Promessa e contrato
- videos/_modelo/structure.md §Modelo identificado e desvios
- videos/_modelo/structure.md §Beat sheet
- videos/_modelo/structure.md §Abertura
- videos/_modelo/structure.md §Plano de retenção
- videos/_modelo/structure.md §Mapa de cenas e estilo
- videos/_modelo/structure.md §Hipóteses e métricas-alvo
- videos/_modelo/structure.md §Shorts derivados
- videos/_modelo/research.md §Pesquisa do vídeo
- videos/_modelo/research.md §Panorama
- videos/_modelo/research.md §Referências estruturais
- videos/_modelo/research.md §Modelo identificado
- videos/_modelo/research.md §Lacunas e ângulo
- videos/_modelo/research.md §Dossiê de fontes
- videos/_modelo/research.md §Hipóteses de embalagem
- videos/_modelo/research.md §Riscos
- videos/_modelo/sources.md §Fontes
- videos/_modelo/sources.md §Fatos
- videos/_modelo/sources.md §Assets
