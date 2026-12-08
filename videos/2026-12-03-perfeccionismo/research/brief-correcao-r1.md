# Correção da pesquisa (revisão r1 = 6,9; relatório logs/revisao-etapa-3-r1.md — leia inteiro)
Pasta: videos/2026-12-03-perfeccionismo/. Edite research.md e research/raw/. Sem commit.

## A. Coleta que faltou (scripts, yt-dlp; se der 429, espere e tente de novo, sem cookies)
1. Legendas de 6nNRP8naexo, WZ7opojo3h4, HwxEydtjsAk → research/raw/legendas/. Extração pelo Gemini leve (pipeline/agy.sh leve) no mesmo formato de research/raw/recorte-gemini.md (anexe ao fim do arquivo).
2. Buscas «um dia na vida de um perfeccionista», «um dia de um perfeccionista», «rotina de um perfeccionista», «a day in the life of a perfectionist», «perfectionist daily life», «perfeccionismo tarefas simples», «perfeccionista não consegue fazer coisas simples»: liste os 10 primeiros de cada (título, canal, views, data, URL) em research/raw/busca-um-dia.md; para os 3 mais próximos de «documentário de um dia comum em que tarefas básicas não saem», extraia o mesmo formato pelo Gemini leve.
3. Snapshot: refaça `python3 pipeline/research/snapshot.py snap <20 ids do top> --tag 2026-12-03-perfeccionismo` e anote o resultado (n gravados, data).
4. Autocomplete: rode o autocomplete do YouTube (suggestqueries.google.com/complete/search?client=firefox&ds=yt&hl=pt&q=...) para «perfeccionismo», «perfeccionista», «armadilha do perfeccionismo» → research/raw/autocomplete.md. Filtro "este ano": ordenar por views os vídeos do panorama com data em 2026 e anotar.
5. Fonte nova (abrir a página, trecho literal, como em fontes.md, numerar 23+): pensamento tudo-ou-nada / dicotômico no perfeccionismo (ex.: Egan, Piek, Dyck & Rees 2007, "The role of dichotomous thinking and rigidity in perfectionism", Behav Res Ther; procure no PubMed). Também, se houver, estudo que mostre perfeccionismo ligado a evitar/adiar tarefas pequenas ou cotidianas. Anexe a fontes.md.

## B. Correções no research.md (texto exato do diretor)
1. Remova toda menção a «33%» e à APA como número. Onde aparece «32%» ou «subiu 32%», troque pela formulação: «em 2017, cerca de 2 em cada 3 universitários estavam acima da média de 1989 no perfeccionismo cobrado pelos outros (percentil 66; fonte 5)». Copie de fontes.md/artigo a frase literal que sustenta.
2. O achado de 2007 (sem relação quando o perfeccionismo é tratado como traço único) passa a ser atribuído à fonte 3 (que relata isso), não à fonte 2.
3. Linha ~131 (ou onde houver): retire linguagem causal; use «se associa», «anda junto», e diga que são correlações.
4. Novo ÂNGULO (substitui o anterior em Lacunas e ângulo e em Recorte já feito):
   - Pergunta central: «por que, para quem quer fazer tudo direito, nem as coisas pequenas ficam prontas?»
   - Resposta (o que é nosso): a régua anda. Quando a pessoa cumpre o padrão, ele é reavaliado como fácil demais e sobe (fonte 12); e o pensamento tudo-ou-nada (fonte nova, se confirmada) transforma tarefa pequena em prova: ou fica perfeita ou não conta, então nem começa. O medo do erro/julgamento (fonte 3) entra como contexto já conhecido, NÃO como a revelação final.
   - Formato: documentário de um dia comum só com tarefas mínimas (mensagem, louça, e-mail, academia, presente de aniversário), nunca projeto grande nem entrega final.
   - Dado de contexto: 2 em cada 3 (item 1).
   - Fechamento: ela faz uma coisa pequena malfeita e a régua para por um instante (o mundo ganha cor). Sem dica, sem regra dos 70%.
5. Recorte já feito: inclua os 3 vídeos novos e os resultados da busca «um dia» na tabela; reescreva a conclusão com honestidade: diga EXPLICITAMENTE o que já foi contado em PT (medo do julgamento; «querer fazer bem não trava, o medo trava» aparece em rpn0aCADNEs, K9PRzDk6SeU, 2nj9as_1P7I e outros que você achar) e que o nosso vídeo NÃO usa isso como resposta. Liste o que só nós contamos (régua que anda, tudo-ou-nada em tarefas mínimas, dia comum, 2 em 3) e, para cada item, se algum vídeo lido já fala dele (seja honesto: se algum já falar, diga qual).
6. Panorama/passo 1: acrescente 2 linhas com snapshot (n, data), autocomplete (sugestões) e filtro 2026.
7. Hipóteses de embalagem: ajuste as 5 promessas ao novo ângulo (sem 32%/33%).
Não invente número; o que não conseguir marque n/v e diga por quê.

## Volta (≤ 8 linhas)
O que foi feito em A e B, se algum vídeo já conta régua que anda ou tudo-ou-nada em tarefas pequenas ou formato «um dia» (título, views, URL), fonte nova confirmada ou não, falhas.
