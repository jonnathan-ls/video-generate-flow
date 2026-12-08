# Recorte já feito: Gestapo (busca de 2026-11-24, yt-dlp, PT/EN/ES, sem filtro de data)
Buscas: 16 formas de dizer (`raw/recorte_busca.json`) + 12 de ângulos alternativos (`raw/angulos2_busca.json`). Transcrições em `raw/subs/`.

## Ângulo A: "a Gestapo era pequena e funcionava com a denúncia dos vizinhos". REPROVADO
| Vídeo | Data | Views | Gancho | Pergunta | Sequência | Resposta |
|---|---|---|---|---|---|---|
| [Der Kommandant POR](https://youtu.be/ZLO90tio84w), 94 min | ~set/2026 | 20 mil | foto de rua de Berlim, 1936; "só 32 mil agentes para 80 milhões" | como tão poucos controlaram tantos? | Himmler/Heydrich/Müller → denúncias (Würzburg, Gellately; Sarre, Mallmann e Paul; 80% dos denunciantes homens; denúncias conjugais) → pós-guerra | "processadora de denúncias", o mito da polícia onisciente |
| Mesmo vídeo em ES ([Sv6pY_3biuM](https://youtu.be/Sv6pY_3biuM)) e EN ([NUKI6idZMpk](https://youtu.be/NUKI6idZMpk)) | | 107 mil e 28 mil | igual | igual | igual | igual |
| [História na Linha de Frente](https://youtu.be/aWH0Cm0WBjo), 52 min | | 2 mil | "seu vizinho que…" | o que aconteceu com os informantes? | julgamentos pós-guerra | |
| ~15 vídeos curtos em EN (ex.: "The Gestapo Didn't Spy on Germany, Your Neighbor Did") | | < 2 mil cada | | mesma pergunta | | mesma resposta |
Conclusão: mesmo gancho, mesma pergunta e mesma resposta já existem em PT. Narrativa igual não passa.

## Outros ângulos olhados
- **Klaus Barbie** (chefe da Gestapo em Lyon, fugiu para a Bolívia): saturado, vários documentários com 400 mil a 2,2 mi.
- **Olga Benário entregue à Gestapo**: contado muitas vezes em PT (TV Brasil 58 mil, Damas do Ocaso 35 mil, Anita Prestes e os arquivos da Gestapo 28 mil). Só serve como capítulo.
- **A polícia de Vargas e a Gestapo** (Filinto Müller encontrou Himmler na Alemanha em 1937; diálogo para copiar métodos; troca de informações sobre comunistas): nenhum vídeo dedicado encontrado (o mais perto é um episódio de 8 min sobre Filinto Müller, 2,7 mil). Fontes: [Senado](https://www12.senado.leg.br/noticias/materias/2012/06/12/filinto-muller-colaborou-com-duas-ditaduras), [livro UnB](https://livros.unb.br/index.php/portal/catalog/download/654/891/8287?inline=1), [dissertação Simantob, UNIRIO](https://www.unirio.br/cchs/ppgh/producao-academica/dissertacoes-de-mestrado-e-egressos-pasta/arquivos/Dissertacao_Gabriella_Simantob_PPGH_UNIRIO.pdf), [ANPUH 2019](https://anpuh.org.br/uploads/anais-simposios/pdf/2019-01/1548874925_bc24cd6e133057e6a88061c6dbd9f0e7.pdf). Acordo formal assinado: não confirmado.

## Comparação de narrativas (2026-11-24, tarde)
Método: procura = `valida_tema.py` (autocomplete); concorrência = busca yt-dlp em PT/EN/ES (`raw/angulos3_busca.json`), vídeos ≥ 8 min.
Ressalva: a procura de nomes próprios (Heydrich 151, Sophie Scholl 118, Klaus Barbie 95) é quase toda de filme, edit e jogo, em várias línguas, então não é procura por documentário. A procura confiável é o termo "Gestapo" (200). Por isso o título leva "Gestapo" e a narrativa é o que diferencia.

| Narrativa | Procura | Provou fora | Em PT | Veredito |
|---|---|---|---|---|
| Heinrich Müller, o chefe da Gestapo que sumiu em 1945 | Gestapo 200 + "heinrich muller" 14 (com "disappearance") | EN: History Inside 603 mil · Anomalías 442 mil · War Stories 346 mil · World History 273 mil; ES 65 mil | nenhum vídeo dedicado (o mais perto: História na Linha de Frente, "O que aconteceu com a Gestapo após a guerra", 98 mil) | **recomendada** |
| Vizinhos denunciando (modelada) | Gestapo 200 | ES 107 mil (dublagem) | Der Kommandant 20 mil, mesmo gancho | 2ª opção |
| Heydrich | ruído | vários 1 mi+ | Cultura e Opinião 777 mil · Viagem na História 415 mil | saturada em PT |
| Olga Benário | 16 | — | vários, até 35-45 mil | contada várias vezes, teto baixo |
| Polícia de Vargas e a Gestapo | filinto muller 2 · gestapo brasil 3 · nazismo no brasil 0 | — | 1 vídeo, 9 views | sem procura: vira capítulo |
| Klaus Barbie | ruído (ES/FR) | 2,2 mi EN | julgamento 430 mil | forte fora, já tem em PT |

Fatos-base da recomendada (a confirmar no dossiê):
- CIA/IWG 2001 (Nazi War Crimes Disclosure Act): a CIA não conseguiu determinar se Müller sobreviveu, há forte evidência de que não, e a tese de que trabalhou para os EUA "não sobrevive" ao arquivo. https://www.archives.gov/iwg/declassified-records/rg-263-cia-records/rg-263-mueller.html
- 2013: Johannes Tuchel (Memorial da Resistência Alemã) achou documentos de que o corpo foi achado em agosto de 1945 e enterrado numa vala comum do cemitério judaico de Berlim-Mitte. https://www.timesofisrael.com/gestapo-chief-buried-in-berlin-jewish-cemetery/

## Engajamento medido (2026-11-24, `raw/engajamento.json`)
Método: dados públicos via yt-dlp. Múltiplo = views ÷ mediana dos ~25 vídeos recentes do canal (mostra se o TEMA puxou acima do normal do canal, não o tamanho do canal). Likes e comentários por view. O heatmap ("mais repetidos") NÃO é retenção: só compara trechos dentro do vídeo; não usado. Retenção e CTR não são públicos.
| Vídeo | Canal (inscritos) | Idade | Views | Múltiplo | Likes % |
|---|---|---|---|---|---|
| Müller sumiu (EN) | History Inside (101 mil) | 354 d | 603 mil | 11,6× | 0,78 |
| Müller (ES/EN) | Anomalías (183 mil) | 1.844 d | 442 mil | 1,6× | 3,04 |
| Caça a Müller (EN, 64 min) | War Stories (1,37 mi) | 494 d | 346 mil | 5,2× | 0,61 |
| Caça a Müller (EN) | World History (559 mil) | 79 d | 273 mil | 1,2× | 0,73 |
| Caça a Müller (ES) | World History ES (251 mil) | 9 d | 65 mil | 1,0× | 0,57 |
| O que aconteceu com a Gestapo após a guerra (PT) | História na Linha de Frente (10 mil) | 459 d | 98 mil | 207× | 3,76 |
| Gestapo vizinhos (PT) | Der Kommandant POR (54 mil) | 80 d | 20 mil | 3,6× | 1,94 |
| Gestapo vizinhos (ES) | Der Kommandant ES (260 mil) | 71 d | 107 mil | 5,1× | 0,67 |
| Gestapo completa 12 min (EN) | Archive in Minutes (26 mil) | 29 d | 478 mil | 7,7× | 0,45 |
| Gestapo completa 18 min (ES) | Archivo en Minutos (1,6 mil) | 24 d | 290 mil | 66,6× | 0,67 |
Leitura: Müller passou do normal do canal em 2 de 5 (11,6× e 5,2×, ambos com mais de 1 ano); nos 3 restantes foi igual ao normal. O sinal mais forte e atual é o formato "Gestapo completa em minutos" (fora do Brasil, último mês). Em PT, "o destino da Gestapo depois da guerra" fez 207× num canal de 10 mil.
Sobreposição: o vídeo PT de 98 mil cita o sumiço de Müller como episódio e termina dizendo que não há registro de sepultura; não conta a descoberta de 2013. A nossa espinha (Müller + resolução de 2013) não repete esse vídeo.
