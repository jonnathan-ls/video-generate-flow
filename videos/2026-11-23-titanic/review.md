# Revisão do roteiro v1: Titanic (2026-11-23)
Revisor independente. Abri todas as URLs do titanicinquiry.org citadas (texto baixado em 2026-11-23), a Wikipedia (Sinking of the Titanic, International Ice Patrol) e a página do Commons da família Kink.

## Veredito: **REFAZER**
Pesquisa sólida e quase tudo confere. Mas há 11 frases que exageram ou não batem com a fonte. O trecho do Californian narra a versão de Stone e a conclusão britânica como fato antes de dar a palavra a Lord. A nota fica abaixo de 80. As correções são pontuais: não é preciso reescrever.

## Gates rodados
| Gate | Resultado |
|---|---|
| `script_check.py` | PASS (0 erros, 8 avisos), 1.268 palavras, 8,1 min de fala, 9,3 palavras por frase |
| `slop_check.py` | **FAIL** (8 marcas, limite 2, exit 1). As 8 são falsos positivos: o detector junta frases curtas separadas por vírgula ("O bote 6, com vinte e oito."). O slop real está em C10 e C11, abaixo. Depois das correções, rodar de novo; se o falso positivo persistir, anotar a exceção aqui. |
| `originality_check.py` | Não rodado: não há transcrições de referência (o brief diz que os outliers não foram pesquisados). |
| Contrato da embalagem | Não verificável: não existe `packaging.md`. O gancho cumpre a promessa do `brief.md`. |

## Fact-check
OK = a fonte sustenta exatamente o texto. AJUSTAR = exagera ou não bate.

| Cena | Afirmação | Fonte | Status |
|---|---|---|---|
| 01 | 2h40, Rostron vê luz verde e pensa que é o Titanic | ROS-BR Q25394 | OK |
| 01/25 | "o Titanic já tinha afundado" às 2h40 | ROS-US1 (12h35 = 22h45 de NY) + US-CAL/BR-ASSIST (CQD 0h15 = 22h25 de NY): os dois relógios estão cerca de 1h50 à frente de NY, então 2h40 do Carpathia ≈ 0h50 de NY e o naufrágio às 2h20 ≈ 0h30 de NY | OK, mas a conta não está no sources.md (ver S1) |
| 02 | "outro navio, bem mais perto, viu os foguetes do Titanic" | BR-CAL, US-CAL | **AJUSTAR (viés, C1)** |
| 02 | três horas e meia de viagem | ROS-US1: "58 miles, and it took us three and a half hours" | OK |
| 03 | Southampton no dia 10; quinto dia | WIKI-SINK (verbatim conferido) | OK |
| 03 | Mesaba 21h40, não chegou ao comandante nem a oficial | BR-MSG | OK |
| 04 | Caronia 9h; Baltic 13h42 com Ismay até 19h15 | BR-MSG | OK |
| 05 | "o Amerika avisou de dois icebergs" | BR-MSG: mensagem privada do Amerika para o Escritório Hidrográfico de Washington, que passou pelo Titanic | **AJUSTAR (C2)** |
| 05 | "o Californian passou um aviso" às 19h30 | BR-MSG/BR-CAL: mensagem para o Antillian, captada pelo Titanic | **AJUSTAR (C2)** |
| 06 | três batidas no sino, telefone, "Iceberg right ahead" | BR-COL | OK |
| 06 | "O gelo está a uns 450 m" | BR-COL: "it may be assumed that 500 yards" (estimativa a partir de testes com o Olympic). 500 jd = 457 m | AJUSTAR leve: é estimativa (C3) |
| 07 | dano de uns 90 m; seis compartimentos | BR-EXT: "about 300 ft" = 91 m; pico, porões 1–3, caldeiras 6 e 5 | OK |
| 08 | 20 botes, 1.178 lugares; 2.201 a bordo | BR-LSA, BR-SAVED | OK |
| 08 | "ninguém tinha treinado… não houve exercício com os botes" | BR-BOATS: "no **proper** boat drill nor a muster" | **AJUSTAR (C4)** |
| 09 | "Os primeiros botes descem quase vazios" (7, 6 e 1) | BR-BOATS: o 7 foi o primeiro (0h45); a fonte não diz que o 6 e o 1 estavam entre os primeiros | **AJUSTAR (C5)** |
| 09 | 7: 27 de 65; 6: 28; 1: 12 de 40 | BR-BOATS | OK |
| 10 | família Kink, 3ª classe, sobreviventes, Milwaukee Journal 24/04 | KINK (Commons, PD-anon-expired) | OK |
| 11 | 0h15 CQD "com a posição do navio"; ouvido por vários navios e Cape Race | BR-ASSIST: CQD às 0h15 ouvido "by several steamships and by Cape Race". A posição correta só foi calculada por Boxhall às 0h25 e mandada em outra mensagem | **AJUSTAR (C6)**. Cape Race: OK |
| 12 | Cottam ouvia Cape Cod; "esperava uma resposta de outro navio"; deitava por volta da meia-noite | COT: "attempting to confirm a previous communication with the Parisian" | AJUSTAR leve (C7) |
| 12 | desamarrando as botas; "em dez minutos, talvez já estivesse dormindo" | ROS-US4: "maybe he would have been in bed" | OK (versão de Rostron, atribuída) |
| 12–14 | 0h35; 58 milhas; foguistas; vigia extra; botes; médicos; café e cobertores; icebergs por todos os lados | ROS-US1, ROS-US3 | OK |
| 13 | saiu de NY no dia 11 rumo ao Mediterrâneo | ROS-US1 ("noon on Thursday"), ROS-US3 (Gibraltar, Gênova, Nápoles, Trieste, Fiume) | OK |
| 15 | Californian cercado de gelo solto | BR-CAL: parou às 22h20 por gelo; "loose ice" | OK |
| 15 | Evans ouve Titanic com Cape Race; vai dormir às 23h30 | BR-CAL: "up to the time he turned in at 11.30 p.m." | OK |
| 16 | Groves diz que "parece" um navio de passageiros | BR-CAL: "she is evidently a passenger steamer"; Groves "never… had any doubt". Lord: "That does not look like a passenger steamer"; para ele, um navio médio, "something like ourselves" | **AJUSTAR (C8, viés)** |
| 16 | "Segundo Groves, às 23h40 as luzes do vapor se apagaram" | BR-CAL: "When she stopped, her lights **seemed** to go out"; "these lights went out at 11.40" (8203, 8217). Groves admitiu que o navio girando podia explicar; Lord diz que Groves não lhe falou disso | AJUSTAR leve (C8) |
| 16 | lâmpada Morse sem resposta | BR-CAL ("ineffectual") | OK |
| 17 | 1h10, Stone, tubo de voz, cinco foguetes brancos | BR-CAL (Stone 7870) | OK como versão de Stone |
| 17 | "Lord pergunta se são sinais de alguma companhia" | BR-CAL: é o relato de Stone ("He states that the Master answered…") | **AJUSTAR (C9, atribuir)** |
| 17 | "O Titanic disparou cerca de oito foguetes. O Californian viu oito." | BR-CAL/BR-ASSIST: conclusão do relatório britânico ("The 'Californian' saw eight") | **AJUSTAR (C9, viés)**: narrado como fato |
| 17 | "Ninguém acorda o operador de rádio até quase de manhã" | US-CAL: "not aroused until 3.30 a.m., New York time"; BR-CAL: depois das 4h30, quando o imediato chama Lord, "He… had the wireless operator called" | **AJUSTAR (C9)**: vago, e "quase de manhã" não é da fonte |
| 17 | ~6h, Lord soube pelo Virginian; partiu a toda velocidade | BR-CAL: "At about 6 a.m. Captain Lord heard from the 'Virginian'…; he at once started through the field ice at full speed" (Lord, 7002) | OK, mas atribuir ao inquérito britânico (é o depoimento de Lord). US-CAL não fala do Virginian: tirar a chave da linha |
| 18 | britânico: no máximo 8 a 10 milhas; podia ter atravessado o gelo; poderia ter salvado muitas, se não todas | BR-CAL | OK (acrescentar "quando viu os primeiros foguetes", que está na fonte) |
| 18 | americano: mais perto que as 19 milhas "**e que isso** punha sobre ele uma responsabilidade grave" | US-CAL: a responsabilidade grave vem de os oficiais terem visto os sinais e não respondido ("such conduct"), não da distância | **AJUSTAR (C10)** |
| 18 | Lord: soube de um foguete branco, não de cinco | BR-CAL (Lord 6790) | OK, mas incompleto (C10) |
| 19 | 2h20 afunda | BR-MSG | OK |
| 20 | Boxhall no bote 2; luzes verdes da casa do leme; acendia de vez em quando para juntar os botes | BOX-BR Q15423-25, Q15448, Q15482 | OK |
| 21 | Rostron responde com foguetes; 4h05 luz verde; 4h10 primeiro bote, o de Boxhall | ROS-BR Q25401, Q25404; BOX-BR Q15482; BOX-US | OK ("de perto" é inferência leve; aceitável) |
| 22 | ~20 icebergs de 45–60 m; todos a bordo às 8h30; três mortos | ROS-US2: "150 to 200 feet" = 46–61 m | OK |
| 23 | 711 de 2.201; 1.490 mortos | BR-SAVED | OK |
| 23 | "O Carpathia desiste do Mediterrâneo e leva os sobreviventes para Nova York" | WIKI-SINK (conferido: "arrived in New York on the evening of 18 April") e, melhor, ROS-US3: "When I turned back to New York… proceeding to New York unless otherwise ordered" | OK; **trocar a chave** para ROS-US3, WIKI-SINK (C11) |
| 24 | britânico: botes para todos; treino semanal; rádio dia e noite | BR-REC 8, 16, 20 | OK |
| 24 | americano: operador de plantão o tempo todo | US-REC | OK |
| 24 | Patrulha do Gelo de 1914, por causa do Titanic, ainda ativa | IIP ("established in 1914 in response…"; "1914–present") | OK |
| 25 | luz das 4h05 era de um bote; a das 2h40 sem certeza | ROS-BR, BOX-BR | OK; payoff pode ficar mais forte (C12) |

## Correções (frase atual → frase nova)
**C1. Gancho, cena 02 (viés).** "E por que outro navio, bem mais perto, viu os foguetes do Titanic e ficou parado?" → "E por que outro navio, que os dois inquéritos puseram bem mais perto, viu foguetes no horizonte e ficou parado?" (BR-CAL, US-CAL)

**C2. Cena 05.** "Pouco depois, o Amerika avisou de dois icebergs grandes. Esse aviso nunca saiu da sala de rádio." → "Pouco depois, passa pelo rádio do Titanic uma mensagem do Amerika para Washington: dois icebergs grandes. Pelo que o inquérito apurou, ela nunca sai da sala de rádio." (BR-MSG)
"Às sete e meia, outro navio, o Californian, passou um aviso: três icebergs grandes, cinco milhas ao sul." → "Às sete e meia, o Titanic capta um aviso que o Californian mandou para outro navio: três icebergs grandes, cinco milhas ao sul dele." (BR-MSG, BR-CAL)

**C3. Cena 06.** "O gelo está a uns quatrocentos e cinquenta metros." → "Pelas contas do inquérito, o iceberg foi visto a uns quatrocentos e cinquenta metros." (BR-COL)

**C4. Cena 08.** "E ninguém tinha treinado para isso. O inquérito escreve que não houve exercício com os botes nem chamada dos passageiros durante a viagem." → "E o inquérito escreve que não houve um exercício de verdade com os botes, nem chamada de quem ia em cada um." (BR-BOATS: "no proper boat drill nor a muster"; a "muster" é da tripulação e dos passageiros, sem especificar)

**C5. Cena 09.** "Os primeiros botes descem quase vazios. O bote 7, com lugar para sessenta e cinco, sai com vinte e sete pessoas." → "Muitos botes descem quase vazios. O primeiro, o bote 7, tem lugar para sessenta e cinco e sai com vinte e sete pessoas." (BR-BOATS)

**C6. Cena 11.** "O Titanic manda o pedido de socorro, CQD, com a posição do navio." → "O Titanic manda o pedido de socorro, CQD. Dez minutos depois, manda a posição certa, calculada pelo oficial Boxhall." (BR-ASSIST). A frase sobre Cape Race está correta. Não acrescentar "no Canadá": em 1912 Terra Nova não fazia parte do Canadá; qualquer localização precisa de fonte.

**C7. Cena 12.** "e esperava uma resposta de outro navio" → "e tentava confirmar uma mensagem de outro navio, o Parisian" (COT)

**C8. Cena 16 (viés).** "O oficial Groves diz ao comandante Lord que parece um navio de passageiros. Segundo Groves, às onze e quarenta, as luzes desse vapor se apagaram." → "O oficial Groves diz ao comandante Lord que é um navio de passageiros. Lord acha que não: para ele, é um navio médio, como o Californian. Segundo Groves, às onze e quarenta o vapor para e as luzes parecem se apagar." (BR-CAL: Groves 8174, 8203, 8217; Lord 6752, 8197)

**C9. Cena 17 (viés e precisão).**
- "Lord pergunta se são sinais de alguma companhia." → "Segundo Stone, Lord pergunta se são sinais de alguma companhia de navegação." (BR-CAL, Stone 7879)
- "O Titanic disparou cerca de oito foguetes. O Californian viu oito. Ninguém acorda o operador de rádio até quase de manhã." → "Na ponte, Stone conta oito foguetes. O operador de rádio continua dormindo. Só é acordado depois das quatro e meia." (BR-CAL: Stone, 8 foguetes; Stewart chama Lord às 4h30 e Lord manda chamar o operador). A comparação "o Titanic disparou cerca de oito" vai para a cena 18, como conclusão do inquérito britânico.
- "Por volta das seis, Lord fica sabendo pelo rádio de outro navio, o Virginian." → manter, trocando a chave para só BR-CAL.

**C10. Cena 18 (viés: as duas conclusões e a contestação, sem tomar lado).** Bloco novo:
"Os dois inquéritos de 1912 olharam para essa noite. O britânico concluiu que o navio visto do Californian era o Titanic, e que os foguetes eram os dele: o Titanic disparou uns oito, o Californian viu oito. Calculou a distância em, no máximo, oito a dez milhas.
E escreveu que, quando viu os primeiros foguetes, o Californian podia ter atravessado o gelo sem risco sério. Se tivesse ido, poderia ter salvado muitas, se não todas, as vidas perdidas.
O Senado americano concluiu que o Californian estava mais perto do que as dezenove milhas informadas pelo comandante, que os oficiais viram os sinais e não responderam, e que isso punha sobre o comandante uma responsabilidade grave.
Lord contestou. Pelas contas dele, o Titanic estava a dezenove milhas, longe demais para ser o navio que ele via. E disse que soube de um foguete branco, não de cinco." (BR-CAL; US-CAL)
Observação: o relatório britânico registra a posição de Lord no diário de bordo (19 milhas) e diz que nenhum outro navio que se encaixasse foi encontrado. Se quiser mencionar a campanha posterior de Lord ou a reavaliação de 1992, precisa de fonte nova; sem fonte, não entra.

**C11. Cena 23.** "O Carpathia desiste do Mediterrâneo e leva os sobreviventes para Nova York." → "Rostron desiste do Mediterrâneo e volta com os sobreviventes para Nova York. Chegam na noite de 18 de abril." (ROS-US3; WIKI-SINK, agora conferido verbatim: tirar o CONFERIR do sources.md)

**C12. Slop e payoff.**
- Cena 07: "A pergunta deixa de ser se o Titanic vai afundar. Passa a ser quando." é o par "não é X, é Y" (anti-slop) e não tem fonte. → cortar, ou: "O navio não foi feito para boiar com seis compartimentos abertos." (só se houver fonte; senão, cortar).
- Cena 05: "Guarde esse nome. Californian. Ele volta nesta história." descreve o que o vídeo faz (anti-slop). → "Guarde esse nome: Californian." (ou cortar a última frase).
- Payoff (cena 25): a resposta está honesta, mas fraca para a promessa do brief. A fonte tem mais: Boxhall diz que começou a acender as luzes verdes logo depois que o navio afundou (BOX-BR Q15469) e que Rostron "saw our green lights and steamed down for them" (Q15483). Rostron, às 2h40, se achava a pelo menos 20 milhas (ROS-BR Q25394). Sugestão: "A das duas e quarenta ninguém prova de onde veio. Boxhall acendia as luzes verdes desde que o Titanic afundou, e achava que o Carpathia veio atrás delas. Rostron, a umas vinte milhas, achou que era o próprio navio. Os inquéritos não fecham essa conta." (BOX-BR, ROS-BR)
- Fechamento: falta indicar um vídeo específico do canal (hoje é só uma nota de direção).

## Correções no sources.md
- S1. Acrescentar a conta dos relógios: Carpathia 0h35 = 22h45 de NY (ROS-US1); CQD do Titanic 0h15 = 22h25 de NY (US-CAL/AmInqRep06). Os dois estão cerca de 1h50 à frente de NY; 2h40 do Carpathia vem depois das 2h20 do Titanic. Sem isso, a frase "o Titanic já tinha afundado" depende de relógios que o próprio sources.md diz serem diferentes.
- S2. ROS-BR: acrescentar Q25394 "knowing I must be at least 20 miles away". BOX-BR: acrescentar Q15469 (luzes verdes logo depois do naufrágio).
- S3. WIKI-SINK: trecho verbatim "When Carpathia arrived in New York on the evening of 18 April"; remover CONFERIR. ROS-US3: acrescentar "When I turned back to New York…".
- S4. BR-CAL: acrescentar Lord 6752 ("something like ourselves"), 8197 ("That does not look like a passenger steamer"), Groves 8203 ("seemed to go out"), Stewart 8615 (4h30) e "He, however, had the wireless operator called".

## Rubrica (script-long, mínimo 80)
| # | Critério | Peso | Nota | Justificativa (trecho) |
|---|---|---|---|---|
| 1 ⛔ | Gancho confirma a promessa | 2 | 4 | "Duas e quarenta da madrugada… o capitão Arthur Rostron vê uma luz verde no mar." Sem `packaging.md` para conferir título e thumb |
| 2 ⛔ | Loop aberto ≤ 30 s | 1 | 5 | "Então quem acendeu aquela luz?" só fecha na cena 25 |
| 3 | Contexto enxuto | 1 | 4 | Avisos de gelo (cenas 03–05, ~75 s) são contexto com tensão; um pouco longos |
| 4 ⛔ | Mudança de padrão ≤ 45 s | 2 | 5 | 25 cenas, cartões de capítulo e respiros; nenhum trecho passa de ~35 s sem troca |
| 5 | Pontes entre atos | 1 | 3 | Boas: "Guarde esse nome". Fracas: Kink → CQD e "O que mudou" → luz verde terminam sem abrir o próximo; o cap. 3 volta de 0h45 para 0h15 sem avisar |
| 6 ⛔ | Payoff entrega a promessa | 2 | 3 | "A das duas e quarenta… ninguém diz com certeza de onde veio": honesto, mas o brief promete "a resposta"; ver C12 |
| 7 | Densidade | 1 | 4 | Quase sem enchimento; "A pergunta deixa de ser se…" sobra |
| 8 | Linguagem falada | 1 | 4 | 9,3 palavras por frase; "pico de proa" e "lâmpada Morse" sem explicação |
| 9 | Especificidade | 1 | 5 | Horários, números de botes, nomes, citações das atas |
| 10 | Fechamento + outro vídeo | 0,5 | 2 | Só uma nota de direção; nenhum vídeo indicado |
| 11 | Originalidade | 1 | 3 | Ângulo próprio (rádios e resgate pelas atas), mas sem outliers nem `originality_check` |
| 12 | Learnings obrigatórios | 0,5 | 4 | L01/L02 (som com motivo, som de movimento): sfx marcados por cena e com motivo; mapa da cena 13 sem som de traçado |

Nota = 55/70 × 100 = **78,6** (mínimo 80). Nenhum ⛔ abaixo de 3.

## Política (`knowledge/policies-ai.md`)
- Pessoas reais, todas mortas há décadas; o risco é de reputação (Lord). Resolvido com C1, C8, C9 e C10.
- Sem conteúdo YMYL.
- Marcação de conteúdo sintético: as cenas 3D estilizadas não são realistas; não exigem a marcação, salvo se o estilo final ficar fotorrealista. Fotos de arquivo: só as com licença conferida (Kink OK; Southampton e as outras 12 ainda estão com CONFERIR).

## Para passar
Aplicar C1–C12 e S1–S4, rodar `script_check.py` e `slop_check.py` de novo e devolver para a 2ª (última) revisão.

## 2ª revisão (2026-11-23)
Revisor independente, sobre o `script.md` v2 e o `sources.md` atualizado. Abri de novo no titanicinquiry.org as páginas das quais o texto novo depende: botRepMessages, BOTRepBoats, botRepAssist, botRepCalifornian, botRepExtent, botRepGradEff, botRepFinEff, AmInqRep06, Cottam (US, dia 1), Boxhall (BR, partes 1 e 2) e Rostron (BR).

### Veredito: **REFAZER** (só trocas pontuais)
As 12 correções e as S1–S4 foram aplicadas, e quase todas batem com a fonte. A nota passou do mínimo (83,6). Mas o fact-check ainda não está 100% OK: sobram 1 frase sem fonte, 4 frases que exageram ou não batem com a fonte, e um fechamento que promete o que o vídeo indicado não entrega. São 10 trocas literais (R1–R10), sem reescrita. Como esta era a última revisão: se o roteirista aplicar R1–R10 e S5–S8 **ao pé da letra**, basta conferir por diff, sem 3ª revisão.

### Gates
| Gate | Resultado |
|---|---|
| `script_check.py` (pasta, `--wpm 156`) | PASS (0 erros, 10 avisos). 1.419 palavras, 9,1 min de fala, 9,9 palavras por frase, nenhuma frase com mais de 30 palavras |
| `slop_check.py` | FAIL pelo exit (10 marcas, limite 2). As 10 são R17 "lista de três", conferidas uma a uma: são frases curtas com vírgula ("O bote 6, com vinte e oito."), sem efeito retórico. Falsos positivos, exceção já anotada no `sources.md` |
| `originality_check.py` | Não rodado: continua sem transcrições de referência |
| Contrato da embalagem | Continua sem `packaging.md`; o gancho cumpre o `brief.md` |

Obs.: o `brief.md` ainda diz 1.268 palavras e 8,3 min; o texto agora tem 1.419 palavras e 9,1 min de fala.

### Conferência das correções da 1ª revisão
| Correção | Aplicada? | Bate com a fonte? |
|---|---|---|
| C1 gancho | Sim | OK (BR-CAL "not more than eight to ten miles"; US-CAL "nearer… than the 19 miles") |
| C2 Amerika | Sim | OK no conteúdo ("private message for the Hydrographer at Washington"; "so far as can be ascertained, it was never heard of… outside the Marconi room"). **Novo problema de ordem: R1** |
| C2 Californian | Sim | OK ("from the s.s. Californian to the s.s. Antillian, but was picked up by the Titanic") |
| C3 450 m | Sim | OK |
| C4 exercício | Sim | OK ("no proper boat drill nor a muster") |
| C5 bote 7 | Sim | "O primeiro, o bote 7": OK ("at about 12.45 Mr. Murdoch gave the order to lower No. 7"). "quase vazios": **AJUSTAR (R3)**, a fonte diz "comparatively few persons" e "partly filled"; 27 de 65 não é quase vazio |
| C6 CQD | Sim | OK ("By 12.25, Mr. Boxhall… had worked out the correct position… and then another message was sent"); falta o trecho no sources.md (S5) |
| C7 Cottam | Sim | OK ("attempting to confirm a previous communication with the Parisian"; "Receiving the news from Cape Cod") |
| C8 Groves/Lord | Sim | OK (Groves 8174, 8203, 8217; Lord 6752 "a medium-sized steamer, something like ourselves"; 8197) |
| C9 Stone | Sim | OK (Stone 7879; Stewart 8615 + "He, however, had the wireless operator called"; Lord 7002) |
| C10 cena 18 | Sim | Três frases ainda AJUSTAR: "Calculou" (R5), "não responderam" (R6), "Lord contestou… longe demais" (R7) |
| C11 Nova York | Sim | OK (ROS-US3 "When I turned back to New York"; WIKI-SINK 18 de abril) |
| C12 slop | Sim | "A pergunta deixa de ser…" saiu, mas a frase nova da cena 07 **não tem fonte (R2)**. "Guarde esse nome: Californian." OK |
| C12 payoff | Sim | Estrutura OK. Dois ajustes de precisão (R8, R9) |
| C12 fechamento | Sim | **AJUSTAR (R10)**: o vídeo do Vietnã não é "outra noite contada pelo relógio" |
| S1–S4 | Sim | OK (a conta dos relógios fecha: Titanic e Carpathia ~1h50 à frente de NY) |

### Fact-check do texto novo (só o que mudou ou faltava)
| Cena | Afirmação | Fonte | Status |
|---|---|---|---|
| 05 | "Pouco depois", logo após "Ismay ficou com ele até as sete e quinze" | BR-MSG: Amerika "about 1.45 p.m." | **AJUSTAR (R1)**: quem ouve entende "pouco depois das 19h15" |
| 07 | "Com a frente cada vez mais pesada, o navio começa a afundar de proa." | nenhuma chave; BR-EXT não fala disso | **SEM FONTE (R2)**. Há fonte para trocar: botRepGradEff ("the water rose steadily in all these six compartments"; "the vessel's bow was submerged") |
| 09 | "Muitos botes descem quase vazios." | BR-BOATS: "comparatively few persons in them"; "partly filled" | **AJUSTAR (R3)** |
| 11 | volta de 0h45 (botes) para 0h15 (CQD) sem aviso | — | ponte fraca, já apontada na rubrica da 1ª revisão; R4 resolve |
| 18 | "Calculou a distância em, no máximo, oito a dez milhas." | BR-CAL: "I am advised that the distance was probably greater, though not more than eight to ten miles" | AJUSTAR leve (R5): é estimativa, não cálculo |
| 18 | "Que os oficiais viram os sinais e não responderam." | US-CAL: "failed to respond to them in accordance with the dictates of humanity, international usage, and the requirements of law"; o próprio relatório diz que houve resposta por lâmpada ("The only reply… was a counter signal from a large white light") | **AJUSTAR (R6)** |
| 18 | "Lord contestou. Pelas contas dele, o Titanic estava a dezenove milhas, longe demais para ser o navio que ele via." | BR-CAL: os 19 milhas saem da posição do diário de bordo (6704); a página não traz Lord dizendo "longe demais para ser o navio que via". "Contestou", depois das conclusões, sugere a campanha posterior, que o sources.md excluiu por falta de fonte | **AJUSTAR (R7)** |
| 25 | "Boxhall acendia as luzes verdes desde que o Titanic afundou." | BOX-BR Q15469: "I was showing green lights in the boat then" (quando ouviu os gritos, depois do naufrágio) | AJUSTAR leve (R8): a fonte diz que ele já mostrava as luzes naquela hora, não que começou ali |
| 25 | "E achava que o Carpathia tinha vindo atrás delas." | BOX-BR Q15483: "he saw our green lights and steamed down for them" | OK |
| 25 | "Rostron, a umas vinte milhas, achou que era o próprio navio." | ROS-BR Q25394: "knowing I must be at least 20 miles away, I thought it was the ship herself still"; "the green flare, which is the White Star Company's night signal" | **AJUSTAR (R9)**: "pelo menos", não "umas". O detalhe do sinal da White Star explica por que ele achou isso e fortalece o payoff |
| 25 | "Àquela hora, o Titanic já estava no fundo." | BR-MSG 2h20 + conta dos relógios (S1) | OK |
| 25 | "Nenhuma testemunha liga as duas pontas com certeza." | BOX-BR (crença de Boxhall), ROS-BR | OK |
| fim | "se você quer outra noite contada pelo relógio, o vídeo do Vietnã" | `2026-11-19-guerra-do-vietna/script.md`: é a guerra de 1945 a 1975 com o fio do Brasil (título T01), não uma noite pelo relógio; e ainda não está público (`approval.md`: APROVADO_PUBLICACAO: nao) | **AJUSTAR (R10)** |

### Correções pendentes (frase atual → frase nova)
**R1. Cena 05.** "Pouco depois, passa pelo rádio do Titanic uma mensagem do Amerika para Washington: dois icebergs grandes." → "Ainda à tarde, quase na mesma hora do Baltic, passa pelo rádio do Titanic uma mensagem do Amerika para Washington: dois icebergs grandes." (BR-MSG: Baltic 1.42 p.m., Amerika about 1.45 p.m.)

**R2. Cena 07.** "Com a frente cada vez mais pesada, o navio começa a afundar de proa." → "A água sobe sem parar nos seis, e a proa vai afundando." + `<!-- fonte: BR-GRADEFF -->` (nova chave, S6)

**R3. Cena 09.** "Muitos botes descem quase vazios." → "Muitos botes descem com pouca gente." (BR-BOATS)

**R4. Cena 11 (ponte de tempo).** "Meia-noite e quinze. O Titanic manda o pedido de socorro, CQD." → "Meia-noite e quinze, meia hora antes de o primeiro bote descer. O Titanic manda o pedido de socorro, CQD." (BR-ASSIST; BR-BOATS 12.45) + fonte da linha: `BR-ASSIST, BR-BOATS`

**R5. Cena 18.** "Calculou a distância em, no máximo, oito a dez milhas." → "Estimou a distância em, no máximo, oito a dez milhas." (BR-CAL)

**R6. Cena 18.** "Que os oficiais viram os sinais e não responderam." → "Que os oficiais viram os sinais de socorro e não responderam como mandavam a humanidade e a lei." (US-CAL)

**R7. Cena 18.** "Lord contestou. Pelas contas dele, o Titanic estava a dezenove milhas, longe demais para ser o navio que ele via. E disse que soube de um foguete branco, não de cinco." → "No inquérito, Lord deu outra versão. Pela posição que ele anotou no diário de bordo, o Titanic estava a dezenove milhas. E ele disse que soube de um foguete branco, não de cinco." (BR-CAL: 6704, 6790)

**R8. Cena 25.** "Boxhall acendia as luzes verdes desde que o Titanic afundou." → "Quando o Titanic afundou, Boxhall já acendia as luzes verdes no bote." (BOX-BR Q15469)

**R9. Cena 25.** "Rostron, a umas vinte milhas, achou que era o próprio navio." → "Rostron sabia que estava a pelo menos vinte milhas. E a luz verde era o sinal noturno da White Star, a companhia do Titanic. Por isso achou que era o próprio navio." (ROS-BR Q25394)

**R10. Fechamento.** "E se você quer outra noite contada pelo relógio, o vídeo do Vietnã está aqui na tela." → "E se você quer saber o dia em que os Estados Unidos pediram soldados ao Brasil, o vídeo está aqui na tela." Na direção: o card só entra se o vídeo do Vietnã já estiver público quando este subir; senão, cortar a frase e deixar só a das atas.

### Correções pendentes no sources.md
- **S5.** BR-ASSIST: acrescentar "By 12.25, Mr. Boxhall, the fourth officer, had worked out the correct position of the 'Titanic,' and then another message was sent".
- **S6.** Nova chave BR-GRADEFF: https://www.titanicinquiry.org/BOTInq/BOTReport/botRepGradEff.php, "all the six compartments forward of No. 4 boiler room were open to the sea"; "After the first ten minutes, the water rose steadily in all these six compartments"; "the vessel's bow was submerged to above C deck" (uma hora depois da batida).
- **S7.** BR-BOATS: acrescentar "at about 12.45 Mr. Murdoch gave the order to lower No. 7 boat" e "so many of them leaving the ship with comparatively few persons in them".
- **S8.** US-CAL: acrescentar "failed to respond to them in accordance with the dictates of humanity, international usage, and the requirements of law". BR-CAL: acrescentar Lord 6704 (posição no diário, "about 19 miles") e "I am advised that the distance was probably greater, though not more than eight to ten miles".

### Rubrica (script-long, mínimo 80)
| # | Critério | Peso | Nota | Justificativa (trecho) |
|---|---|---|---|---|
| 1 ⛔ | Gancho confirma a promessa | 2 | 4 | "Na ponte do navio Carpathia, o capitão Arthur Rostron vê uma luz verde no mar… Mas o Titanic já tinha afundado." Forte e agora com a conta dos relógios; sem `packaging.md` não chega a 5 |
| 2 ⛔ | Loop aberto ≤ 30 s | 1 | 5 | "Então quem acendeu aquela luz?" aos ~15 s, fechado na cena 25 |
| 3 | Contexto enxuto | 1 | 4 | Cenas 03–05 seguem com ~75 s de avisos de gelo |
| 4 ⛔ | Mudança de padrão ≤ 45 s | 2 | 5 | 25 cenas, cartões e respiros; nenhum trecho longo sem troca |
| 5 | Pontes entre atos | 1 | 3 | Kink → CQD e o salto de 0h45 para 0h15 continuam sem aviso (R4 resolve) |
| 6 ⛔ | Payoff entrega a promessa | 2 | 4 | "A que Rostron viu às quatro e cinco vinha de um bote… Boxhall acendia as luzes verdes… achava que o Carpathia tinha vindo atrás delas." Agora responde com o que as testemunhas disseram; R9 dá o porquê |
| 7 | Densidade | 1 | 4 | A cena 18 ficou longa (4 parágrafos de conclusões), mas necessária para o equilíbrio |
| 8 | Linguagem falada | 1 | 5 | "pela lâmpada de sinais, piscando em código Morse"; "na ponta da proa"; 9,9 palavras por frase |
| 9 | Especificidade | 1 | 5 | "O bote 1, com lugar para quarenta, sai com doze."; horários e números de pergunta das atas |
| 10 | Fechamento + outro vídeo | 0,5 | 3 | Indica um vídeo, mas com promessa que ele não cumpre (R10) |
| 11 | Originalidade | 1 | 3 | Ângulo próprio (rádios e resgate pelas atas), ainda sem outliers nem `originality_check` |
| 12 | Learnings obrigatórios | 0,5 | 4 | sfx com motivo por cena; mapa da cena 13 sem som de traçado |

Nota = 58,5/70 × 100 = **83,6** (mínimo 80). Nenhum ⛔ abaixo de 3.

### Política
- Lord: agora o texto dá as duas conclusões e a versão dele. Com R6 e R7, fica sem afirmação além do que os relatórios dizem.
- Fotos de arquivo: Southampton e as outras 12 continuam CONFERIR; não usar antes de conferir a licença de cada uma.
- Sem YMYL; sem necessidade de marcação de conteúdo sintético enquanto o estilo não for fotorrealista.

### Para passar
Aplicar R1–R10 e S5–S8 ao pé da letra e atualizar a duração no `brief.md`. Conferência por diff, sem nova revisão completa.
