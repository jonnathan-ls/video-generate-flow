# Pesquisa do vídeo
Coleta: 2026-11-19. Metadados pela API oficial do YouTube (pipeline/research/ytapi.py); busca leve e legendas por yt-dlp. Bruto em `research/raw/` (panorama.json, buscas, comentários, legendas, scripts de estrutura, `fontes.md`). Learnings: L01 a L03 não afetam a pesquisa. Múltiplo = views ÷ mediana dos últimos 15 vídeos longos do canal (sem o próprio, dentro dos 50 uploads mais recentes). **Breakout** conforme `rubrics/niche-scoring.md` (canal pequeno, múltiplo ≥ 10×, ≥ 100 mil views, 7 a 120 dias). Cada linha tem data e idade em dias.

## Panorama
Vídeos longos (> 15 min) em português sobre a Guerra do Vietnã de 7 a 120 dias, mais 6 "estabelecidos" de 121 a 365 dias (só contexto, não contam como demanda).

| # | Título | Canal | Inscritos | Vídeos | Data (idade) | Duração | Views | Múltiplo | Marca | URL |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Guerra do Vietnã: Como os EUA Entraram — e Por Que Perderam | O Mundo na História | 3.620 | 70 | 2026-09-27 (53 d) | 40 min | 296.653 | 1033.6× | BREAKOUT | https://youtu.be/_mgBkiEKY6E |
| 2 | Por Que os EUA Perderam a Guerra do Vietnã? | Traço Curioso | 7.630 | 69 | 2026-10-21 (29 d) | 22 min | 128.173 | 293.3× | BREAKOUT | https://youtu.be/aE4eMP6leA0 |
| 3 | A HISTÓRIA COMPLETA DA GUERRA DO VIETNÃ | Além da História | Além da História | 4.060 | 38 | 2026-08-16 (95 d) | 89 min | 83.948 | 39.3× | abaixo de 100 mil views | https://youtu.be/UF-gizXnQSQ |
| 4 | GUERRA HISTÓRICA NO VIETNÃ | Gameplay Imersiva Realista com Gráficos ULTRA [4K | AlexInGame | 191.000 | 730 | 2026-10-08 (42 d) | 17 min | 25.551 | 1.0× | janela | https://youtu.be/VVCqRRTaoo0 |
| 5 | Guerra do Vietnã: O Conflito Brutal que os EUA Não Conseguiram Vencer | Docume | Páginas Do Tempo | 24.800 | 393 | 2026-08-18 (93 d) | 83 min | 11.774 | 10.1× | abaixo de 100 mil views | https://youtu.be/Lusjrbt79c4 |
| 6 | Por que os Estados Unidos perderam a Guerra do Vietnã? | Compasso Histórico | 2.630 | 55 | 2026-10-16 (34 d) | 17 min | 7.319 | 3.0× | janela | https://youtu.be/pcaTUoWp1IA |
| 7 | Guerra do Vietnã: Como os EUA Venceram Batalhas e Perderam a Guerra | Longitude 71 | História Militar | 95 | 48 | 2026-09-12 (68 d) | 23 min | 631 | 5.8× | janela | https://youtu.be/sli4I8H7mts |
| 8 | EUA vs Vietnã: por que a maior potência militar falhou? | Ecos da História | 270 | 18 | 2026-10-22 (28 d) | 26 min | 591 | 2.9× | janela | https://youtu.be/CWVQuhEy3XY |
| 9 | Como os EUA Perderam a Guerra do Vietnã | Documentário | Ecos da Nossa História | 284 | 163 | 2026-09-30 (50 d) | 54 min | 299 | 4.6× | janela | https://youtu.be/EQznLCeeeIE |
| 10 | VIETNÃ SELVAGEM | Os Segredos de Sobrevivência na Floresta Tropical | Document | Aventura Selvagem | 37.300 | 36 | 2026-03-22 (242 d) | 87 min | 881.161 | 1.4× | ESTENDIDA (só contexto) | https://youtu.be/1YB-VLwYRrI |
| 11 | O Monstro do Vietnã que Devorava Homens Vivos – A Moedora de Carne | Arquivos Proibidos | 763 | 13 | 2026-01-12 (311 d) | 39 min | 93.294 | 81.7× | ESTENDIDA (só contexto) | https://youtu.be/XlsyNR_Pbkk |
| 12 | A Batalha Mais Sangrenta do Vietnã | 450 Soldados Pousaram no Inferno | Marcas da Guerra | 2.540 | 18 | 2026-01-29 (294 d) | 40 min | 83.257 | 53.4× | ESTENDIDA (só contexto) | https://youtu.be/J9p_dWYPc1I |
| 13 | A GUERRA DO VIETNÃ FOI PERTURBADORA | Almanaque Mundo | 94.700 | 373 | 2026-07-05 (137 d) | 28 min | 70.641 | 1.6× | ESTENDIDA (só contexto) | https://youtu.be/eQf9dGhNkGk |
| 14 | Por que SOLDADOS AMERICANOS começaram a MATAR seus próprios OFICIAIS no VIETNÃ | Fatos Desconhecidos | 23.000.000 | 9279 | 2026-02-16 (276 d) | 30 min | 42.296 | 0.1× | ESTENDIDA (só contexto) | https://youtu.be/zwqaS8kVR78 |
| 15 | A BRUTAL Guerra do Vietnã | O pesadelo que Marcou toda uma Geração | Der Kommandant POR | 54.400 | 360 | 2026-01-24 (299 d) | 77 min | 31.624 | 9.8× | ESTENDIDA (só contexto) | https://youtu.be/QogZ1eqjRj8 |

**Leitura (números do arquivo bruto):**
- **9 vídeos longos de 9 canais na janela; líder 296.653 views; mediana de 9.546 fora do líder; 38% abaixo de 5 mil.** Passa no gate de espaço (S < 10 e mediana > 5 mil), mas por pouco e com amostra pequena.
- **A medição de oferta cresceu de 3 para 9 a 10 vídeos** quando se fez a coleta completa. A primeira (`data/supply/w-vietna.json`, "triagem") subestimou a oferta: tinha achado 3. Esta é a medida a usar.
- **3 canais pequenos com bom desempenho:** O Mundo na História (3.620 inscritos, 296.653 views em 53 dias, **1.033,6×**), Traço Curioso (7.630 inscritos, **128.173 views em 29 dias, 22 min, 293,3×**) e Além da História (4.060 inscritos, 83.948 views em 95 dias, 39,3×; **não é breakout pela rubrica**, abaixo de 100 mil). Há **2 canais distintos com breakout**.
- **A hipótese do brief caiu:** o vídeo de 22 min não seria o único: o Traço Curioso já tem o mesmo formato e duração e é o breakout mais recente (29 dias).
- **A promessa "por que os EUA perderam" está esgotada:** 9 dos 11 títulos na janela usam perder, vencer ou falhar; 5 dessas cópias fizeram entre 132 e 992 views.
- **Idioma:** a API marca o vídeo de maior sucesso como `pt-PT`; pode ser narração de Portugal (n/v). Os breakouts brasileiros (`pt-BR`) são o Traço Curioso e outros.
- Autocomplete (pt-BR): "guerra do vietnã" sugere história, armadilhas, música, toda matéria, descomplica; "guerra do vietnã documentário" e "por que os eua perderam" voltam vazios; "vietnã" sugere só música e viagem.
- Vizinho em inglês, n/v (sem múltiplo): "The Entire War", Vietnã em 17 min, 12 dias, 784.395 views (https://youtu.be/OqKTrSlQXSA).
- Snapshots gravados (tag do vídeo) em `data/snapshots/videos.jsonl`.

## Referências estruturais
Heatmap só existe para UF-gizXnQSQ (as outras 4 não têm). Atos estimados por palavras-chave por bloco de 60 s (script `research/raw/structure.py`), não por leitura.
1. **_mgBkiEKY6E** (https://youtu.be/_mgBkiEKY6E; 40:29; breakout). 126 palavras/min, sem capítulos. Abre com cena e ano (1945, Hanói) aos 0:01; 1ª pergunta aos 72 s. 6 atos: colonial e Dien Bien Phu 0 a 10 min (25%), Diem e Kennedy (12%), Tonkin e escalada (20%), Tet e My Lai (12%), Nixon até Saigon (17%), legado (12%). Dá a divisão dos mortos aos ~35 min.
2. **aE4eMP6leA0** (https://youtu.be/aE4eMP6leA0; 22:02; breakout, formato igual ao nosso). 143 palavras/min, sem capítulos. Abre com cena e data (Saigon, 1975, pelo fim) e perguntas aos 51 a 58 s. 6 a 7 atos: abertura, colonial até Genebra (18%), dominó e Diem (9%), Tonkin e escalada (23%), Tet, My Lai e protestos (18%), Nixon, Paris e queda (14%), consequências (14%). Comentários mais curtidos: "os EUA perderam militarmente ou politicamente?" (28) e Linebacker (14). Há críticas a mapas feitos por IA com erros (aparece o mapa do Brasil sem motivo).
3. **UF-gizXnQSQ** (https://youtu.be/UF-gizXnQSQ; 89:19; 39,3×, não breakout). 127 palavras/min, abertura enciclopédica, 1º ano aos 140 s; só chega a Dien Bien Phu aos 36 min; a guerra americana ocupa 27% (min 63 a 87). Heatmap por décimos: 0,18 / 0,27 / 0,17 / 0,21 / 0,16 / 0,25 / 0,23 / 0,23 / 0,11 / 0,10 (os dois últimos, a fase americana, são os mais baixos); picos aos 32:09 e 45:33 (guerra francesa) e 12:30.
4. **ya4wUOKv5Fc** (https://youtu.be/ya4wUOKv5Fc; 21:44; Mussolini, formato vizinho; 7,3×, não breakout porque a mediana do canal já é alta). 145 palavras/min, 18 capítulos de mediana 75 s; abre com data e cena em 0:00; pergunta aos 90 s.
5. **IdvlTEQ72r8** (https://youtu.be/IdvlTEQ72r8; 17:30; Primeira Guerra em 17 min, History Easy Guide, 3.510 inscritos, 22 dias; 266.067 views, 36,7×, breakout). 141 palavras/min, 15 capítulos na descrição, mediana de 68 s; abre com data e cena; promessa com números aos ~40 s.
- Napoleão (K1HdW3Uwjzo) e Gengis Khan (7Tsy_lZX2FA) ficaram fora: múltiplos de 1,0× e 0,7×.

## Modelo identificado
Padrão das referências 2, 4 e 5 (os três de 17,5 a 22 min) com apoio das outras duas.
| Aspecto | Padrão (com números) |
|---|---|
| Duração | 3 de 5 ficam entre 17,5 e 22 min |
| Abertura | 4 de 5 começam com data ou ano e uma cena concreta já na 1ª frase; pergunta ou promessa entre 40 e 90 s |
| Atos | cronologia em cerca de 6 blocos; a escalada é o maior (20 a 23%); o legado fica com 12 a 14% |
| Ritmo | 141 a 145 palavras/min nos vídeos curtos (126 a 127 nos longos) |
| Capítulos | 2 de 5 têm, com mediana de 68 a 75 s |
| Título | 43 a 59 caracteres (mediana 56); "tema: promessa" com dois-pontos em 3 de 5 (**só a estrutura; palavras nossas, similaridade < 70%**) |
| Narrativa | a abertura mostra o fim ou um paradoxo e depois volta ao início |
| Thumbnail | n/v (não baixadas) |

## Lacunas e ângulo
**Menções nas legendas (contagem por script; limite inferior, porque termos quebrados entre trechos escapam).**
| Termo | O Mundo na História | Traço Curioso | Além da História |
|---|---|---|---|
| Brasil (conteúdo; a única menção é comparação de área) | 1 | 0 | 0 |
| Castelo Branco ou Costa e Silva | 0 | 0 | 0 |
| Acordos de Paris | 0 | 1 | 0 |
| My Lai | 1 | 1 | 0 |
| Pentagon Papers | 2 | 1 | 0 |
| Segundo ataque em Tonkin | 3 | 2 | 0 |
| Khe Sanh | 0 | 0 | 0 |
| Mortos em números | com divisão aos ~35 min | "58 mil" e "milhões" | só "milhões" |

**Diferenciais verificáveis (todos com fonte do dossiê)**
1. **O Brasil na guerra, com documentos.** Em dez/1965 o embaixador dos EUA pediu tropas; Castelo Branco alegou o Congresso e o Brasil **nunca enviou tropas** (FRUS, fonte 7); em ago/1964 ele apoiou os EUA por carta após Tonkin (fonte 8); a imprensa brasileira grande foi favorável à guerra de 1964 a 1971 e o Tet virou palavra de ordem em Contagem e Osasco (fonte 18); a reticência brasileira é explicada pela geopolítica da ESG (fonte 19, hipótese do autor). As **3 referências sobre o Vietnã têm 0 menções com conteúdo**, e é o pilar Brasil do canal.
2. **O que os documentos dizem sobre Tonkin.** Resolução de 7/08/1964 autoriza "all necessary measures" e **não declara guerra** (fonte 1); Câmara 416-0 e Senado 88-2 (fonte 22); o estudo da NSA (Hanyok, liberado em dez/2005) conclui que o segundo ataque de 4/08 não ocorreu (fonte 5). Duas referências citam o "segundo ataque", mas sem o texto da resolução nem o estudo (**diferencial parcial**, não medido em profundidade).
3. **Os números separados por método.** 58.220 registros de mortos dos EUA, dos quais **40.934 em combate** (NARA, fonte 3, "não são estatísticas oficiais"); mortos vietnamitas de 1,1 milhão de combatentes e quase 2 milhões de civis (governo vietnamita, 1995, só via busca) contra 3,8 milhões (BMJ 2008, método de pesquisa por irmãos, criticado): **não somar**. Só uma referência divide os mortos (**diferencial parcial**).
4. **O lado vietnamita com documentos do Partido:** Le Duan, dez/1965, negociar só depois de vitórias (fonte 17). Não medido nas referências.
- **Ângulo recomendado (decisão do usuário na embalagem, R7):** A) *a guerra em 22 minutos com o fio do Brasil*: cronologia completa e, em cada etapa, o que o Brasil de Castelo Branco e Costa e Silva fez, pediu ou recusou. Alternativas: B) *os textos e os números*: Tonkin, os 58.220 e as faixas de mortos, com cada fonte; C) *por que os EUA perderam*: **não recomendado**, o termo está saturado (9 de 11 títulos).
- **Perguntas e relatos nos comentários (relato de leitor, não é fato):** apoio soviético e chinês; filmes (Platoon, Rambo) contra a história real; um comentário diz que Ho Chi Minh passou pelo Rio de Janeiro (**não verificado**; se as fontes confirmarem, vira conexão com o Brasil).

## Recorte já feito
Busca feita **depois** da publicação agendada (2026-11-23), quando a regra ainda não existia. Usou yt-dlp com 4 consultas em PT e EN; as transcrições foram comparadas com o `script_12min.md`.

| Vídeo | Data, views | Narrativa |
|---|---|---|
| [Sala de Guerra, "Como o Brasil QUASE lutou na Guerra do Vietnã"](https://www.youtube.com/watch?v=_ZlProHrVD4) | ago. 2025, 67 mil, 29 min | Só a diplomacia Brasil–EUA, de 1964 a 1973: Mais Bandeiras, Tabajara, Juraci, Walters e Geisel, o empréstimo e o pedido de Gordon (17/12/1965, Castelo cita o Congresso em recesso), os destroyers de Pio Corrêa, Nixon e Médici em 1973 |
| [Top Militar LHB, "As três vezes que os EUA pediram ajuda ao Brasil…"](https://www.youtube.com/watch?v=-UV2yvXWAgs) | 2021, 134 mil | os três pedidos (sem transcrição disponível) |
| [Aventureiros da História, "Brasil na Guerra do Vietnã"](https://www.youtube.com/watch?v=n_rhCUVn56M) | jul. 2026, 84 views | por que os militares brasileiros não quiseram ir |

- **Já contado:** o pedido de tropas como tema, o empréstimo de US$ 150 milhões, a resposta de Castelo Branco (o Congresso) e a carta depois de Tonkin.
- **Só nosso:**
  - a guerra inteira, de 1945 a 1975, com o Brasil como moldura;
  - o memorando de Bundy lido como resposta final;
  - a nota do FRUS (café e remédios, nunca tropas);
  - o estudo da NSA sobre Tonkin, o Gallup de 24% para 53% e Le Duan no mesmo mês;
  - a maquete low-poly.
- **Texto:** não há frase copiada. Em sequências de 6 palavras, coincidem 0 com Sala de Guerra e 0 com Aventureiros; em sequências de 4, coincidem 13 de 1.338 com Sala de Guerra, que são expressões comuns.
- **Conclusão:** o texto e a estrutura são próprios, e os fatos vêm dos documentos. **O gancho e a resposta já tinham sido contados** (Sala de Guerra), e a promessa do título se parece com a deles. Pela regra nova, esse recorte teria de mudar a pergunta.

## Dossiê de fontes
Acesso: 2026-11-19. Nenhum vídeo é fonte de fato. "Lido" no `fontes.md` = página aberta e conferida; "só busca" = não lido (não usar no roteiro antes de abrir). Os documentos do Digital Archive (UMD) e as páginas de bombas, recrutamento e custo deram erro e ficaram n/v. 17 das 26 fontes são primárias ou acadêmicas.
| # | Fonte (URL) | Tipo | O que sustenta | Confiabilidade e controvérsia |
|---|---|---|---|---|
| 1 | https://avalon.law.yale.edu/20th_century/tonkin-g.asp | primária (texto da Resolução) | Resolução conjunta de 7/ago/1964: Congresso apoia o presidente "to take all necessary measures to repel any armed attack"; Sec. 3: expira "when the President shall determine" (lido) | Alta: texto oficial reproduzido pela Yale Law (Avalon) · Interpretação: LBJ usou como base legal da escalada sem declaração de guerra |
| 2 | https://history.state.gov/milestones/1961-1968/gulf-of-tonkin | secundária oficial (Gabinete do Historiador, Dept. de Estado) | Ataques de 2/ago e 4/ago/1964 a Maddox e Turner Joy; "Doubts later emerged" sobre o 2º; Resolução em 7/ago/1964, Senado com 2 votos contra, Câmara unânime (lido). Diem derrubado e morto por generais com aprovação tácita do governo Kennedy (resumo de busca) | Alta (órgão oficial) · Página não traz placar total |
| 3 | https://www.archives.gov/research/military/vietnam-war/casualty-statistics | primária (NARA, base oficial) | 58.220 registros de mortos militares dos EUA (base de 29/abr/2008): 40.934 em combate, 5.299 morreram de ferimentos, 9.107 acidente, 938 doença, 382 autoinfligido, 236 homicídio. Primeiro registro 8/jun/1956, último 28/mai/2006 (lido) | Alta, mas o próprio NARA diz "informational purposes only, not official statistics" · O "58 mil" inclui acidentes e doenças; só ~41 mil são "mortos em combate" |
| 4 | https://avalon.law.yale.edu/20th_century/inch001.asp | primária (Acordo de Cessar-Fogo, Genebra, 20/jul/1954) | Linha "provisional military demarcation line"; zona desmilitarizada de até 5 km; art. 14(a): administração civil de cada zona "pending the general elections which will bring about the unification of Viet-Nam"; cessar-fogo: Norte 27/jul, Centro 1/ago, Sul 11/ago/1954; comissão Canadá-Índia-Polônia (art. 34) (lido) | Alta · Este texto NÃO menciona 17º paralelo nem jul/1956 (isso está na Declaração Final, não lida: n/v) |
| 5 | https://nsarchive2.gwu.edu/NSAEBB/NSAEBB132/press20051201.htm | primária/acadêmica (estudo da NSA por Robert Hanyok, liberado 1/dez/2005, hosped | Conclui que não houve 2º ataque em 4/ago/1964; "the overwhelming body of reports, if used, would have told the story that no attack occurred"; sem "smoking gun" de acobertamento, mas "active effort to make SIGINT fit the claim" (lido) | Alta (documento da própria agência) · Hanyok não prova má-fé de LBJ/McNamara; prova erro e manipulação de sinais de inteligência |
| 6 | https://www.archives.gov/research/pentagon-papers | primária (NARA) | "Report of the Office of the Secretary of Defense Vietnam Task Force", encomendado por McNamara em 1967; vazado em jun/1971; liberado inteiro em 2011; 48 caixas, ~7.000 páginas; ~34% abertos pela 1ª vez (lido). Data exata 13/jun/2011: só busca, n/v na página | Alta · Edições diferem (Gravel x Câmara x NARA) |
| 7 | https://history.state.gov/historicaldocuments/frus1964-68v31/d225 | primária (FRUS, memorando Bundy→LBJ, 31/dez/1965) | Gordon "made a very strong pitch on the troops"; Castelo Branco: aprovação do Congresso exigida antes de enviar tropas; nota 3: "Brazil never sent troops or military supplies to Vietnam" (lido) | Alta · Nota de rodapé é do editor, não do memorando |
| 8 | https://www.presidency.ucsb.edu/documents/exchange-messages-with-the-president-brazil | primária (cartas Castelo Branco 11/ago/1964 e LBJ 25/ago/1964) | Castelo Branco chamou os ataques contrários à Carta da ONU e apoiou o direito de autodefesa dos EUA; LBJ: "We want no wider war" (lido) | Alta (American Presidency Project, UC Santa Barbara) · Mostra apoio verbal do Brasil já 4 dias depois da Resolução |
| 9 | https://millercenter.org/the-presidency/presidential-speeches/november-3-1969-address-nation-war-vietnam | primária (discurso, 3/nov/1969) | Nixon: "great silent majority"; "Vietnamizing the search for peace"; "over 60,000 men" retirados até 15/dez; recusa divulgar cronograma (lido) | Alta · — |
| 10 | https://history.state.gov/milestones/1969-1976/ending-vietnam | secundária oficial | Retirada começa em Midway, 8/jun/1969; Kissinger–Le Duc Tho acordo 11-12/out/1972, Thieu rejeita; Natal: bombardeio ordenado 14/dez/1972; acordo rubricado 23/jan/1973, assinado 27/jan/1973; Camboja 30/abr/1970; Kent State 4/mai/1970; tanques do NVA no palácio 30/abr/1975 (lido). Página retirada/"retired" segundo busca | Alta, mas página não é mais mantida · Sem números de tropas |
| 11 | https://teachingamericanhistory.org/document/the-paris-accords/ | primária (texto do Acordo de Paris, 27/jan/1973) | Art. 2: cessar-fogo em todo o Vietnã do Sul "as of 2400 hours G.M.T., on January 27, 1973"; Art. 5: retirada total em 60 dias; Art. 8(a): devolução de prisioneiros; Art. 1: respeito à independência, soberania e unidade do Vietnã (lido) | Alta no texto (reprodução do Ashbrook Center); versão oficial: UNTS vol. 935 I-13295 (não lida) · Texto não impediu tropas do Norte no Sul (verificar em obra acadêmica, n/v) |
| 12 | https://www.archives.gov/exhibits/remembering-vietnam-online-exhibit-episodes-1-4 | secundária oficial (exposição do NARA) | Dien Bien Phu 13/mar–7/mai/1954; Diem derrubado 1/nov/1963; Tonkin: 2/ago, 4/ago ("alleged"), 7/ago/1964; MACV criado 8/fev/1962 (lido) | Alta; NARA admite discrepância: morte de Diem em 2/nov (datas-chave) x 23/nov (texto) · Data da morte de Diem inconsistente na própria fonte: usar 1-2/nov de FRUS (ver #2 e doc FRUS) |
| 13 | https://www.archives.gov/exhibits/remembering-vietnam-online-exhibit-episodes-5-8 | secundária oficial | Rolling Thunder 2/mar/1965; 3.500 fuzileiros em Da Nang 8/mar/1965; pico de 543.000 em abr/1969; Tet começa 31/jan/1968 (~70.000 soldados, mais de 100 cidades); Cronkite 27/fev/1968 ("mired in a stalemate"); My Lai 16/mar/1968; LBJ 31/mar/1968 não buscará reeleição (lido) | Alta · Tet: 30/jan (noite, I e II Corpos) x 31/jan; Pleiku 7/fev/1965 |
| 14 | https://news.gallup.com/poll/2299/americans-look-back-vietnam-war.aspx | primária (pesquisa Gallup) | "Foi erro enviar tropas?": ago-set/1965 24% sim x 61% não; jan/1971 59% x 31%; mai/1971 61% x 28%; 1990 74%; 1995 71% (lido). Perguntas de 1965 e 1990s usam "Looking back"; as de 1971 usam outra redação | Alta (série oficial), com ressalva de redação · Redação da pergunta muda entre épocas |
| 15 | https://www.nationalacademies.org/read/2141/chapter/4 | acadêmica (Institute of Medicine, 1994) | Operação Ranch Hand 1962-1971: quase 19 milhões de galões de herbicidas (Tabela 3-1: 18,85 milhões); ao menos 11 milhões de Agente Laranja (Tabela 3-4: 11.261.429 gal, 1965-70); ~3,6 milhões de acres do Sul pulverizados ao menos uma vez (lido; leitura só dos primeiros 100 mil caracteres) | Alta · Estimativas variam (17,7-19,4 milhões; PMC cita >20,2 mi, só busca) |
| 16 | https://doi.org/10.1136/bmj.a137 | acadêmica (Obermeyer, Murray, Gakidou, BMJ 2008;336:1482) | Estimativa de 3,8 milhões de mortes violentas de guerra no Vietnã (1955-2002), maior do estudo; total 5,4 milhões (IC95% 3,0-8,7) em 13 países (só busca: BMJ e PMC bloquearam, 403/captcha. n/v: abrir antes de usar) | Alta (revista com revisão por pares), método criticado · Críticos (dados PRIO/Uppsala) contestam o método de survey de irmãos |
| 17 | https://www.wilsoncenter.org/publication/north-vietnams-talk-fight-strategy-and-the-1968-peace-negotiations-the-united-states | acadêmica com fontes vietnamitas traduzidas (Merle Pribbenow, CWIHP e-Dossier 33 | Cita a história oficial do Instituto de História Militar do Vietnã (Victory in Vietnam), "Van Kien Dang Toan Tap" vol. 26 (1965) e discurso de Le Duan de dez/1965: negociar só depois de "greater and more complete victories on the battlefield"; conversas não oficiais começam mai/1968 (lido) | Alta (Wilson Center), mas fontes do Partido são oficiais do regime · Pouca análise do Tet; documentos primários do Digital Archive (digitalarchive.umd.edu) deram 403: n/v |
| 18 | https://revistapesquisa.fapesp.br/o-vietna-foi-aqui/ | acadêmica (reportagem sobre a tese de Orivaldo Leme Biagi, Unicamp, FAPESP 96/09 | Grande imprensa brasileira com cobertura "favorável à ação no Vietnã de 1964 até 1971"; esquerda usou a guerra contra o imperialismo; após o Tet (1968) "Vietnã" virou palavra de ordem nas greves de Contagem e Osasco (lido) | Média-alta (reportagem sobre tese, não a tese) · Não descreve posição oficial do governo |
| 19 | https://www.anpuh.org.br/uploads/anais-simposios/pdf/2019-01/1548772192_ea438c4071210168f9d967c2e4dcc862.pdf | acadêmica (Gustavo da Frota Simões, "Política Externa e Geo-política no governo  | "A reticência brasileira em enviar tropas ao Vietnã pode ser explicada nesses termos" (geopolítica dos "círculos concêntricos" da ESG) (lido via pdftotext) | Média (artigo de simpósio, interpretação do autor) · É hipótese do autor, não documento |
| 20 | https://ojs.ifch.unicamp.br/index.php/rhs/article/download/356/307/20734 | acadêmica (Ananda S. Fernandes, História Social n.18, 2010, DOI 10.53000/hs.n18. | Ditadura "esteve em negociações" para enviar tropas em 1964; Castelo Branco "trocou cartas com Lyndon Johnson" (cita Miyamoto e Gonçalves 2000, p.189) (lido via pdftotext) | Média-alta (periódico acadêmico, citação indireta) · Fonte secundária de segunda mão; cruzar com #7 e #8 |
| 21 | https://engelsbergideas.com/notebook/how-brazil-avoided-disaster-in-vietnam/ | secundária (Ryan A. Musto, 14/jul/2025) | Dez/1965: EUA queriam ~1.000 soldados; empréstimo anual de US$ 150 milhões; Castelo Branco alegou Congresso em recesso e citou tropas na República Dominicana (mais de 1.300 em 1965); dez/1966 proposta de 2 destróieres (lido) | Média (ensaio, sem citar documentos FRUS segundo o fetch; o doc FRUS #7 confirma o núcleo) · "Dois destróieres": só neste artigo, n/v |
| 22 | https://www.cfr.org/article/the-1964-gulf-of-tonkin-resolution | secundária (Council on Foreign Relations) | Câmara 416 x 0 (6/ago/1964), Senado 88 x 2; "it is clear now that it didn't" (2º ataque) (lido) | Média-alta · Britannica (só busca) diz Câmara 414-0: placar da Câmara diverge; Morse e Gruening foram os 2 contra (só busca) |
| 23 | https://www.pbs.org/wgbh/americanexperience/films/mylai | secundária (PBS) | My Lai 16/mar/1968; "between 347 and 504 civilians"; Calley condenado, prisão perpétua, cumpriu cerca de 4 meses em Leavenworth e ficou em casa; Peers: "a tragedy of major proportions" (lido) | Média-alta · Estimativas 347 a 567; Army alegou 123 vietcongues mortos (falso) |
| 24 | https://commons.wikimedia.org/wiki/File:CH-53s_evacuate_people_from_LZ_39_in_Saigon_1975.JPG | imagem (domínio público) | USMC, 29/abr/1975, helicóptero CH-53 em Saigon; domínio público por ser obra do governo dos EUA. Atribuição sugerida: "USMC, U.S. Marines in Vietnam: The War that Would not End 1973-1975, p.189" (lido) | Alta para a licença · — |
| 25 | https://publishersweekly.com/9780670025398 | acadêmica (resenha, Christian Appy, American Reckoning, Viking, ~2015) | Tese: a guerra "shattered the central tenet of American national identity" (lido). Appy: ~80% de pobres e classe operária em "Working-Class War": só busca, n/v | Média (resenha, não o livro) · — |
| 26 | https://www.pulitzer.org/winners/fredrik-logevall | acadêmica (Logevall, Embers of War, Random House 2012; Pulitzer de História 2013 | Só busca, NÃO lido: a tese de que os EUA herdaram a guerra do colapso francês. Penguin Random House (URL 193528) deu 404. n/v até abrir | Alta para o livro, n/v para a página · — |

**Linha do tempo verificada:** 13/03 a 07/05/1954 Dien Bien Phu · 20/07/1954 Acordo de Genebra · 1/11/1963 golpe contra Diem · 2 e 4/08/1964 incidentes de Tonkin (o 2º, contestado) · 7/08/1964 Resolução · 2/03/1965 Rolling Thunder · 8/03/1965 3.500 fuzileiros em Da Nang · dez/1965 pedido de tropas ao Brasil · 30 e 31/01/1968 Tet · 16/03/1968 My Lai · 31/03/1968 Johnson desiste de concorrer · abr/1969 pico de 543.000 soldados · 8/06/1969 início da retirada · 3/11/1969 discurso da "maioria silenciosa" · 27/01/1973 Acordo de Paris · 30/04/1975 tanques no palácio de Saigon.

**Pendências (n/v):** mortos do Vietnã do Sul por categoria; tonelagem de bombas, recrutamento e custo em dólares; a Declaração de Independência de 1945 e a Declaração Final de Genebra; posição de Costa e Silva e editoriais de Folha e Estadão; a obra de Logevall (não lida); número de mortos de Hue no Tet (2.800 a quase 6.000, só busca).

## Hipóteses de embalagem
As palavras dos títulos saem na embalagem (similaridade < 70% com os títulos do panorama). Evitar "por que os EUA perderam".
| # | Promessa | Emoção/desejo | Apoio |
|---|---|---|---|
| 1 | O dia em que os EUA pediram soldados ao Brasil, e a resposta que o Brasil deu | surpresa, "isso eu não sabia" | diferencial 1 (0 menções nas 3 refs); é o pilar Brasil |
| 2 | O ataque que provavelmente nunca aconteceu: a mentira (ou o erro) que levou os EUA à guerra | choque cognitivo | o estudo da NSA; Tonkin aparece em 2 refs sem o documento |
| 3 | Os "58 mil mortos" que não são 58 mil: o que os documentos contam | curiosidade, "a verdade por trás do número" | diferencial 3 |
| 4 | A Guerra do Vietnã em 22 minutos: do domínio francês à queda de Saigon | promessa de síntese | breakout aE4 (293×) e Easy Guide (36,7×); **formato já usado** |
| 5 | Como a imprensa brasileira contou a guerra, e o que mudou depois do Tet | descoberta, ligação com a ditadura | fonte 18 (tese da Unicamp) |

## Riscos
- **Saturação e entrada tardia:** 9 a 10 vídeos na janela; os 2 breakouts têm 29 e 53 dias; as cópias de "por que perderam" fizeram de 132 a 992 views. O sucesso dos primeiros pode não se repetir para quem chega agora; é uma aposta.
- **Amostra pequena de demanda:** 2 canais pequenos com ≥ 100 mil views; o formato de 22 min tem 1 exemplo no tema e 1 no tema vizinho (Primeira Guerra).
- **Idioma:** o maior sucesso é marcado `pt-PT` (pode ser narração de Portugal); o público brasileiro pode preferir `pt-BR`.
- **Qualidade de imagens por IA:** comentários criticam mapas de IA com erros ("tudo feito por IA"); nosso mapa é feito em código, com dados.
- **Tema sensível:** mortes e crimes de guerra (My Lai: 347 a 504 civis, segundo a PBS): tom respeitoso, sem imagens de vítimas; só acervo público (NARA, Library of Congress, Commons, com licença e atribuição). Reconstruções que pareçam foto: marcar conteúdo sintético (R14).
- **Números contestados:** usar faixas e atribuir a fonte; nada de "58 mil em combate" ou soma de métodos.
- **Fontes:** 7 fontes só via busca (não lidas); Brasil tem pouca fonte brasileira primária (editoriais n/v).
- **Dados voláteis:** crescimento real só a partir da próxima coleta de snapshots.
