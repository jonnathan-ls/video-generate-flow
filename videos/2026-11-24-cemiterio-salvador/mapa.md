# Mapa de cenas — o cemitério embaixo do estacionamento (roteiro v4)
APROVADO_MAPA: sim
CITACAO_MAPA: "Está aprovado, prossiga. Você é suficiente." (usuário no chat, 2026-11-26)
<!-- Vira "sim" só quando o usuário aprovar na página do mapa (aprovação por trechos, começando pelo gancho). -->

Estilo: Low-Poly (`studio/estilos/lowpoly/prompt.md`, prompt inteiro). Base de código: `studio/estilos/lowpoly/base/` copiada para `cenas/` desta pasta; o 15 s em `lab/cemiterio-15s/lowpoly/` é só referência visual (nunca código de produção).
Tempos: início de cada cena no roteiro v4 (118 palavras/min); valem até a voz pronta, depois o corte segue `words.json`.
Regras de leitura: cada linha = um momento; nada parado mais de ~3 s (câmera sempre viajando, mesmo nos respiros); texto na tela fica 1–1,5 s depois da última palavra; um protagonista por vez; sem corte seco fora dos cartões de capítulo. Material "código" = feito na cena 3D; "arquivo (a licenciar)" = imagem pública que só entra com licença registrada em `sources.md` (Assets) na etapa de materiais; sem licença, a moldura sai e fica a cena 3D.
★ = quadro-chave (still feito antes do vídeo inteiro, para aprovar a direção).

## Correções dos pontos fracos do 15 s (valem para todas as cenas do terreno)
1. **Arqueólogos pequenos na vista alta.** Figuras ~1,6× maiores que no 15 s; grupo de 3 na borda iluminada do buraco, em primeiro plano; capas amarelo/laranja saturadas com luz de recorte fria nas costas; a vista alta começa mais baixa (câmera a ~1/3 da altura do 15 s) e só depois sobe. Meta: as figuras se leem como gente no celular. Altura mínima da figura na tela: **provisória** (~8% da altura do quadro), calibrada pela nota do usuário no quadro da cena 03.
2. **Fundo do buraco escuro, camadas ilegíveis.** Lanterna de obra pendurada (luz quente) + luz de preenchimento baixa; cada camada com cor própria e clara: asfalto cinza-escuro → aterro de entulho ocre → aterro de areia clara → chão original de terra escura no fundo. Régua de profundidade amarela com números legíveis. Diferença mínima de brilho entre camadas vizinhas: **provisória**, medida no quadro da cena 50 e calibrada pela nota do usuário.
3. **Baía chapada.** Água facetada em movimento, faixas de reflexo da lua e das luzes da cidade, 3–4 barcos pequenos ancorados com luz própria balançando.
4. **Cordas da lona poluem o quadro.** Sem cordas cruzando o quadro: a lona fica sobre 4 postes curtos nos cantos, com no máximo 2 amarras curtas do lado de trás (fora da linha de visão principal).

## Gancho, frase por frase
- "Salvador, maio. No meio de um estacionamento, arqueólogos procuram um cemitério." → lona azul na chuva, câmera rente ao asfalto avançando; os 3 arqueólogos entram em "arqueólogos".
- "Chove forte há dias. Uma lona cobre um buraco do tamanho de três vagas de carro." → a câmera passa por baixo da borda da lona e desce; a chuva fica abafada em "lona".
- "Quatro dias de escavação. E nada." → colher na terra, régua descendo; em "nada" o som de trabalho para e fica só a chuva.
- "E se o cemitério não estiver aqui?" → câmera começa a subir de dentro do buraco.
- "Ali, durante gerações, a cidade enterrou africanos escravizados. Podem ser mais de cem mil pessoas. Ninguém sabe ao certo." → a subida revela o lote, os prédios, a baía com barcos; a chuva vira som de cidade.
- "A melhor pista é um mapa de mais de dois séculos. Nele, alguém desenhou uma cruz." → mapa molhado na beira do buraco; a cruz se acende em "cruz".
- "Como uma cidade perde um cemitério inteiro? Quem está lá embaixo? E aquela cruz no mapa estava certa?" → as três perguntas surgem uma por vez, cada uma com uma batida seca.

**Âncora (fim da cena 05, logo antes da vinheta):** as três perguntas são a promessa do vídeo, e cada uma tem onde se fecha: "como a cidade perdeu o cemitério" nas partes 4 e 5 (aterro e escritório dos mapas), "quem está lá embaixo" nas partes 6 e 7 (o achado e os livros), "a cruz estava certa" na parte 8 e no fechamento. A cena 68 fecha as três numa frase só: ficaram esquecidos embaixo da cidade, a cruz trouxe o lugar de volta, o chão voltou a ser um cemitério.

## Molduras de arquivo (dentro da cena 3D)
Desenho único para o vídeo inteiro: **três molduras iguais**, madeira escura, lado a lado e simétricas na parede ou no ar da cena; a imagem fica só na do meio; as laterais mostram linho escuro com luz suave (sem imagem repetida). A moldura é feita em código; só a imagem do meio é de arquivo.

| Cena | Imagem candidata | Origem | Licença | Situação |
|---|---|---|---|---|
| 10 | Gravura de Rugendas, enterro de um africano na Bahia (1835, *Voyage pittoresque dans le Brésil*) | https://commons.wikimedia.org/wiki/File:Enterro_de_um_negro.jpg (Biblioteca Nacional; legenda impressa "Enterrement d'un Nègre à Bahia"; domínio público; arquivo `media/pt-br-historia/cemiterio/arquivo/cena-10-rugendas-enterro-de-um-negro.jpg`, recortar a margem de papel) | domínio público | a licenciar; conferir que o arquivo é a prancha da Bahia |
| 22, 56 | Página do Livro 6º do Banguê, nº 1261, p. 71v e 72 (data diverge entre ficha e página: sem ano na tela) | https://commons.wikimedia.org/wiki/File:Livro_6º_do_Banguê,_nº.1261,_p._71v_e_72.jpg (Diana Santos Souza / Santa Casa da Bahia) | CC BY-SA 4.0 (uso comercial com crédito na descrição) | a licenciar |
| 58 | Página de livro de registro de enterros, 1764–1772 | https://commons.wikimedia.org/wiki/File:L1261_0291_V_0292_F_210643.jpg | marcado domínio público | a licenciar; conferir a etiqueta de licença |
| 42, 44 | Planta de Salvador desenhada à mão no século 18 | sem candidato verificado no Commons (as plantas livres de lá são do século 17 e não servem). Buscar na Biblioteca Nacional Digital, no Arquivo Histórico Ultramarino e o "Frontispício da Cidade do Salvador" (Caldas, 1758) | — | a licenciar; sem licença, planta sépia estilizada feita em código |

Fica sem moldura de arquivo (feito em código), por falta de imagem livre:
- **Cena 17 (amuleto):** originais no Arquivo Público da Bahia e no IHGB sem licença declarada. Papel dobrado feito em código, com traços abstratos ilegíveis (sem árabe falso). Se o usuário conseguir uma imagem licenciada, ela entra na moldura.
- **Cena 31 (portão do Campo Santo):** não há foto antiga livre; só fotos de 2025 (CC BY 4.0). Portão feito em código; foto atual só se rotulada "hoje".
- **Cenas 43, 53, 62 (cruz e Y):** a imagem do mapa com a marca (legenda do Iphan, fonte F11) não tem licença. Cruz e Y desenhados em código sobre a planta.
- **Cena 45 (satélite):** imagem de satélite real é proprietária. Vista de cima low-poly do bairro.
- **Selos e brasões (cenas 27, 32, 41, 46, 60, 61):** selos genéricos em código; nenhum logotipo real (Santa Casa, Iphan, UNESCO) é reproduzido.
- Fotos de jornal da escavação: fora.

## Cenas

### Bloco 1 — Abertura (cenas 01–05, 0:00–0:51)
| Cena | Tempo | O que aparece | Gatilho | Câmera | Som | Material |
|---|---|---|---|---|---|---|
| 01 | 0:00 | Noite de chuva: lona azul sobre um buraco no meio do estacionamento, faixas brancas brilhando na água, 3 arqueólogos de capa amarela na borda | "arqueólogos" | rente ao asfalto molhado, avança até a lona | chuva na lona desde 0:00; motor distante passa em "estacionamento"; grave baixo em "cemitério" | código |
| 02a | 0:05 | Dentro do buraco, uma pessoa de capa raspa a terra com colher de pedreiro; lanterna de obra pendurada | "lona" | passa sob a borda da lona e desce para dentro | chuva fica abafada em "lona"; colher na terra em "escavação" | código |
| 02b | 0:12 | A régua amarela desce pela parede; camadas de cores distintas | "nada" | travelling lateral pela parede, régua descendo | em "nada" o trabalho para e fica só a chuva | código |
| 03a ★ | 0:20 | A câmera sobe do buraco e mostra o estacionamento inteiro, os prédios antigos, a cidade à noite e a baía com barcos | "gerações" | grua subindo contínua | a chuva vira som de cidade em "cidade" | código |
| 03b | 0:29 | Respiro: o estacionamento sob a chuva, visto do alto | respiro (4 s) | segue subindo devagar, leve giro | chuva e cidade | código |
| 04 | 0:34 | Mapa antigo desenhado à mão, molhado, na beira do buraco; uma cruz pequena no canto | "cruz" | aproxima do mapa até a cruz | papel molhado em "mapa"; toque leve em "cruz" | código (mapa sépia estilizado) |
| 05 | 0:42 | Três perguntas surgem uma por vez sobre o mapa | "inteiro?", "embaixo?", "certa?" | deriva lenta sobre o mapa | uma batida seca no fim de cada pergunta | código (texto) |

### Vinheta (cena 06, 0:51–0:57)
| Cena | Tempo | O que aparece | Gatilho | Câmera | Som | Material |
|---|---|---|---|---|---|---|
| 06 | 0:51 | Vinheta do canal | — (respiro 6 s) | a da vinheta | assinatura sonora do canal | código (vinheta do canal, mesma peça de sempre) |

### Bloco 2 — O campo antigo (cartão 07, cenas 08–14, 0:57–2:47)
| Cena | Tempo | O que aparece | Gatilho | Câmera | Som | Material |
|---|---|---|---|---|---|---|
| 07 | 0:57 | Cartão de capítulo: "O depósito" | "O depósito" | corte seco; cartão | 4 s de silêncio depois da leitura | código (cartão de capítulo) |
| 08a | 1:03 | O mesmo terreno séculos atrás: o asfalto se desfaz e fica terra aberta na beira da cidade, céu baixo | "asfalto" | travelling baixo sobre o terreno enquanto o asfalto some | som de cidade some em "asfalto"; entram vento e pássaros | código |
| 08b | 1:10 | Ao longe, silhuetas levam volumes até o terreno | "mortos" | travelling lateral pela beira do terreno | vento | código |
| 09a | 1:18 | Largo vizinho: barris de pólvora empilhados, soldados de guarda, a cidade antiga ao fundo | "pólvora" | avança pelo largo entre os barris | madeira rangendo em "pólvora" | código |
| 09b | 1:28 | O largo aberto, vazio no centro | "execuções" | recua devagar | toque grave em "execuções" | código |
| 09c | 1:34 | Respiro: o largo vazio; os barris ao longe | respiro (4 s) | segue recuando | vento | código |
| 10 ★ | 1:38 | Silhuetas sem rosto chegam em fila, carregadas em redes e tábuas; ao lado, as três molduras com a gravura de enterro na Bahia no meio | "Africanos" | travelling paralelo à fila até as molduras | passos na terra começam em "Africanos" | código + arquivo (a licenciar): gravura de Rugendas |
| 11 | 1:43 | Livro da Câmara da cidade aberto; a pena anota (escrita ilegível) | "Câmara" | desce pela página | pena no papel em "Câmara" | código |
| 12a | 1:54 | Vista de cima ao entardecer: contornos de covas rasas lado a lado na terra escura, sem corpos | "covas" | vista de cima deslizando | pá na terra, longe, em "chão" | código |
| 12b | 2:04 | Respiro: as covas vistas de cima | respiro (4 s) | desliza e desce devagar | vento | código |
| 13a | 2:08 | A terra das covas de perto, irregular e revolvida | "historiador" | rente ao chão, avançando | vento baixo | código |
| 13b | 2:15 | Poeira leve levanta da terra revolvida | "doenças" | segue rente, sobe um pouco | vento ganha corpo em "doenças" | código |
| 13c | 2:22 | A terra mais de perto; nenhum corpo à vista | "expostas" | aproximação lenta | o vento cai a quase nada em "expostas" | código |
| 14a | 2:30 | A frase de Jeane Dias em tipografia grande, sozinha, sobre fundo de terra | "Chamamos" | a terra embaixo desliza devagar; a frase fica fixa | silêncio total | código (texto) |
| 14b | 2:42 | Respiro: a frase fica; a terra escura embaixo | respiro (5 s) | só a luz varia devagar na terra (o roteiro pede terra imóvel) | silêncio | código |

### Bloco 3 — A revolta à noite (cartão 15, cenas 16–18, 2:47–3:44)
| Cena | Tempo | O que aparece | Gatilho | Câmera | Som | Material |
|---|---|---|---|---|---|---|
| 15 | 2:47 | Cartão de capítulo: "Os malês" | "Os malês" | corte seco; cartão | 4 s de silêncio depois da leitura | código (cartão de capítulo) |
| 16a | 2:53 | Salvador à noite, ruas estreitas e escuras | "história" | travelling por uma rua estreita | sinos distantes | código |
| 16b | 3:00 | A câmera sobe e a cidade vira mapa; pontos de luz acendem pelo mapa | "se levantaram" | grua da rua até a vista de cima | passos apressados em "se levantaram"; um acende-luz por ponto | código |
| 17a | 3:10 | Pequeno papel dobrado com traços, numa moldura escura, iluminado por vela | "amuleto" | aproxima devagar | papel em "amuleto"; vela crepitando | código (sem imagem livre; traços abstratos, sem árabe falso) |
| 17b | 3:21 | Respiro: o papel, a vela tremendo | respiro (4 s) | órbita mínima em volta da moldura | vela | código |
| 18a | 3:25 | Amanhece; soldados fecham as ruas; as luzes do mapa se apagam uma a uma | "derrotada" | grua desce do mapa para a rua | tiros distantes em "três horas", depois silêncio em "derrotada" | código |
| 18b | 3:31 | Papéis de processo se empilham numa mesa | "depoimentos" | sobe junto com a pilha | papel empilhando em "depoimentos" | código |
| 18c | 3:40 | Respiro: amanhece sobre a cidade; ruas vazias | respiro (4 s) | recua alto sobre os telhados | vento da manhã | código |

### Bloco 4 — Execução e registros (cenas 19–23, 3:44–4:53)
| Cena | Tempo | O que aparece | Gatilho | Câmera | Som | Material |
|---|---|---|---|---|---|---|
| 19a | 3:44 | O terreno aberto de dia; quatro postes de madeira no chão; ninguém em volta | "catorze de maio" | travelling baixo em direção aos postes | vento; um corvo em "Campo da Pólvora" | código |
| 19b | 3:52 | Os quatro postes de perto | "carrasco" | órbita lenta em volta dos postes | vento cai em "fuzilados" | código |
| 20a | 4:01 | Os quatro nomes aparecem em tipografia simples, um por vez, sobre a terra | "Jorge", "Pedro", "Gonçalo", "Joaquim" | desliza de lado devagar | um toque grave por nome | código (texto) |
| 20b | 4:10 | Respiro: os quatro nomes na tela, em silêncio | respiro (7 s) | recua devagar, os nomes ficam | silêncio | código |
| 21 | 4:17 | Carroça leva quatro volumes cobertos por pano até o terreno das covas | "enterrados" | acompanha a carroça de lado | rodas na terra | código |
| 22a | 4:22 | Livro de registros aberto na moldura do meio; uma coluna de marcas se enche linha por linha | "contar" | aproxima da moldura | pena no papel em "contar" | código + arquivo (a licenciar): página do Livro 6º do Banguê |
| 22b | 4:31 | O número 645 aparece, depois 639 embaixo | "seiscentos e quarenta e cinco" | segue aproximando | toque em cada número | código (texto) |
| 23a | 4:40 | Volta ao terreno aberto | "Malês" | grua desce em direção ao chão | vento | código |
| 23b | 4:47 | A câmera chega rente à terra | "aqui" | termina de descer até o chão | vento cai em "aqui" | código |

### Bloco 5 — A igreja e a lei (cartão 24, cenas 25–28, 4:53–5:56)
| Cena | Tempo | O que aparece | Gatilho | Câmera | Som | Material |
|---|---|---|---|---|---|---|
| 24 | 4:53 | Cartão de capítulo: "Os machados" | "Os machados" | corte seco; cartão | 4 s de silêncio depois da leitura | código (cartão de capítulo) |
| 25a | 4:59 | Interior de igreja à luz de velas; lápides numeradas no piso | "igreja" | avança pela nave, da porta para o altar | eco de igreja; sino em "igreja" | código |
| 25b | 5:10 | Lápides mais ornadas perto do altar | "altar" | chega ao altar e sobe | eco | código |
| 26 | 5:19 | A câmera sai pela porta da igreja e desce a ladeira até o terreno das covas; respiro com o terreno ao longe | "Campo da Pólvora" | travelling contínuo porta → ladeira | o eco some em "sobrava"; entra o vento | código |
| 27a | 5:30 | Papel oficial com selo genérico da província | "lei" | vista de cima do papel | carimbo em "proibia" | código |
| 27b | 5:37 | A planta de um cemitério murado, com capela, se desenha sobre o papel; respiro com a planta pronta | "Campo Santo" | recua devagar | pena desenhando | código |
| 28 | 5:47 | Moedas caem numa bandeja de igreja; um livro de contas aberto | "negócio" | close de lado, deslizando | moedas em "negócio" | código |

### Bloco 6 — A Cemiterada (cenas 29–32, 5:56–6:58) — momento épico
| Cena | Tempo | O que aparece | Gatilho | Câmera | Som | Material |
|---|---|---|---|---|---|---|
| 29a ★ | 5:56 | Multidão de silhuetas com machados e estandartes avança sobre o muro novo | "quatro mil" | baixa, recuando à frente da multidão | multidão cresce em "quatro mil" | código |
| 29b | 6:06 | Machados no muro; o muro racha e cai; a capela perde o telhado | "machados", "abaixo" | sobe e gira sobre o muro caindo (física) | machados na pedra em "machados"; desabamento em "abaixo" | código |
| 29c | 6:13 | Respiro: a poeira assenta sobre o muro caído | respiro (7 s) | atravessa a poeira devagar | poeira caindo, quase silêncio | código |
| 30 | 6:20 | A palavra "Cemiterada" em tipografia grande sobre a poeira | "Cemiterada" | aproxima devagar | silêncio | código (texto) |
| 31a | 6:23 | O muro sobe de novo, pedra por pedra | "reconstruiu" | sobe junto com o muro | martelo e pedreiros em "reconstruiu" | código |
| 31b | 6:30 | O portão do Campo Santo pronto | "1844" | atravessa o portão | martelo para em "1844" | código (sem foto antiga livre) |
| 32a | 6:37 | Papel oficial com selo genérico da Santa Casa; o portão de ferro do terreno das covas se fecha | "fechou" | do papel para o portão | portão de ferro batendo em "fechou" | código |
| 32b | 6:43 | Silhuetas de pobres levadas pelo portão do Campo Santo | "pobres e negros" | acompanha de lado | passos | código |
| 32c | 6:51 | Respiro: o portão fechado; o terreno vazio atrás | "abandonado" | recua do portão | vento | código |

### Bloco 7 — O aterro (cartão 33, cenas 34–38, 6:58–8:17)
| Cena | Tempo | O que aparece | Gatilho | Câmera | Som | Material |
|---|---|---|---|---|---|---|
| 33 | 6:58 | Cartão de capítulo: "Terra por cima" | "Terra por cima" | corte seco; cartão | 4 s de silêncio depois da leitura | código (cartão de capítulo) |
| 34 | 7:05 | Corte lateral do terreno; carroças despejam entulho num canto | "entulho" | travelling lateral pelo corte | entulho caindo em "entulho" | código |
| 35a | 7:17 | Time-lapse do corte: camadas de cores diferentes sobem uma sobre a outra | "aterrado" | sobe junto com o chão | uma batida por camada em "terra por cima de terra"; grave crescendo | código |
| 35b | 7:29 | Respiro: as camadas param de subir | respiro (4 s) | desliza de lado | grave some | código |
| 36 | 7:33 | Ruas e casas surgem em cima das camadas; a cidade cresce em volta | "cresceu" | grua recua revelando a cidade | carroças, depois motores em "sumiu" | código |
| 37a ★ | 7:42 | Em cima, o retângulo cinza do estacionamento; faixas brancas pintadas uma a uma; carros chegando; embaixo, as camadas em corte | "estacionamento" | corte lateral deslizando | rolo de tinta em "estacionamento"; portas de carro | código |
| 37b | 7:52 | O prédio antigo do internato ao lado | "Pupileira" | desliza até o prédio | cidade baixa | código |
| 37c | 8:00 | Respiro: as faixas brancas; os carros parados sobre as camadas | respiro (5 s) | recua no corte | motor desligando | código |
| 38 | 8:05 | Estante de livros antigos de registro | "papéis" | travelling lateral pelas lombadas | página virando em "papéis" | código |

### Bloco 8 — O escritório dos mapas (cartão 39, cenas 40–46, 8:17–10:01)
| Cena | Tempo | O que aparece | Gatilho | Câmera | Som | Material |
|---|---|---|---|---|---|---|
| 39 | 8:17 | Cartão de capítulo: "A cruz e o Y" | "A cruz e o Y" | corte seco; cartão | 4 s de silêncio depois da leitura | código (cartão de capítulo) |
| 40 | 8:24 | Mesa de trabalho à noite; mapa estilizado de Salvador de hoje; lupa; anotações | "decidiu" | desce sobre a mesa | luminária acende em "decidiu" | código |
| 41a | 8:31 | Livro antigo aberto ao lado do mapa; páginas amareladas; brasão genérico no alto | "contador" | aproxima do livro | página virando em "livro" | código |
| 41b | 8:42 | Respiro: o livro aberto; a câmera passa do livro para o mapa | "ponto no mapa" | desliza do livro ao mapa | papel | código |
| 42 | 8:51 | Na parede, as três molduras iguais; no meio, uma planta antiga de Salvador em tinta sépia | "mapas e plantas" | avança até a moldura do meio | papel grosso se abrindo | arquivo (a licenciar): planta do século 18; sem licença, código |
| 43a ★ | 9:00 | Zoom lento num canto do mapa até a marca: uma cruz e, ao lado, a letra Y | "cruz", "Y" | zoom contínuo | silêncio; toque leve em "Y" | código (cruz e Y desenhados) |
| 43b | 9:13 | Respiro: a cruz e o Y, em silêncio | respiro (4 s) | órbita mínima sobre a marca | silêncio | código |
| 44 | 9:17 | As três molduras com um mapa cada; os três deslizam para a do meio, em transparência; a cruz se alinha | "três" | recua para ver as três molduras | três camadas de papel assentando, uma por mapa | código |
| 45a | 9:25 | O mapa antigo se funde na vista de cima do bairro hoje | "satélite" | vista de cima descendo | zumbido digital curto em "satélite" | código (vista low-poly, não satélite real) |
| 45b | 9:33 | O ponto cai sobre um retângulo cinza cheio de carros | "Caiu" | segue descendo até o retângulo | baque curto em "Caiu" | código |
| 45c | 9:39 | Respiro: o retângulo visto do alto; o ponto pisca | respiro (5 s) | giro lento no alto | pulso baixo a cada piscada | código |
| 46a | 9:44 | Documento de autorização assinado | "autorizou" | desliza sobre o papel | caneta em "autorizou" | código |
| 46b | 9:53 | Selo genérico do órgão do patrimônio | "liberou" | aproxima do selo | carimbo em "liberou" | código (sem logotipo real) |

### Bloco 9 — A cerimônia e a chuva (cartão 47, cenas 48–51, 10:01–10:59)
| Cena | Tempo | O que aparece | Gatilho | Câmera | Som | Material |
|---|---|---|---|---|---|---|
| 47 | 10:01 | Cartão de capítulo: "Quinto dia" | "Quinto dia" | corte seco; cartão | 4 s de silêncio depois da leitura | código (cartão de capítulo) |
| 48a | 10:07 | Manhã; pessoas de religiões diferentes em círculo no meio do estacionamento | "cerimônia" | órbita lenta em volta do círculo | tambor suave e vozes baixas em "cerimônia" | código |
| 48b | 10:16 | Flores no chão, de perto | "fuzilados" | desce até as flores | o tambor para em "fuzilados" | código |
| 49a | 10:24 | Volta à cena da abertura: a lona azul, a chuva, as lanternas | "chuva" | mesmo caminho da cena 01 | chuva pesada em "chuva" | código |
| 49b | 10:31 | A lona na chuva; o buraco escuro | "Primeiro", "Segundo", "Terceiro", "Quarto" | contorna a lona devagar | uma batida abafada por dia | código |
| 50a ★ | 10:38 | Corte lateral do buraco: o asfalto sai, depois as camadas de aterro; a régua de profundidade descendo | "um metro e meio" | desce junto com a régua | pá; chuva abafada | código |
| 50b | 10:46 | A régua passa de 1,5 m e segue até quase 3 m | "três metros" | continua descendo | pá mais funda; grave em "três metros" | código |
| 51 | 10:52 | A lanterna ilumina o fundo; a terra muda de textura | "chão original" | aproxima do fundo | só a chuva fina | código |

### Bloco 10 — O achado (cenas 52–54, 10:59–11:52) — momento épico
| Cena | Tempo | O que aparece | Gatilho | Câmera | Som | Material |
|---|---|---|---|---|---|---|
| 52a ★ | 10:59 | Um pincel limpa a terra; aparecem um dente e um fragmento de osso, à luz da lanterna | "ossos" | macro, aproximação muito lenta | silêncio, só o pincel | código |
| 52b | 11:09 | O dente de perto; a lanterna balança | "dezessete" | órbita curta em volta do dente | pincel | código |
| 52c | 11:20 | Respiro: o pincel para; a chuva pinga na lona | respiro (8 s) | sobe devagar até a lona | gota na lona | código |
| 53 | 11:28 | O mapa antigo com a cruz e o Y se sobrepõe ao buraco aberto | "certa" | vista de cima, a planta descendo sobre o buraco | toque grave longo em "certa" | código |
| 54a | 11:35 | O fundo do buraco; a pergunta "quem está lá embaixo?" aparece e some | "lá embaixo" | desce para o fundo | grave | código (texto) |
| 54b | 11:43 | A terra escura do fundo | "livros" | aproxima da terra | grave baixo | código |
| 54c | 11:48 | Respiro: a terra escura no fundo do buraco | respiro (4 s) | segue aproximando | silêncio | código |

### Bloco 11 — O arquivo (cartão 55, cenas 56–62, 11:52–13:53)
| Cena | Tempo | O que aparece | Gatilho | Câmera | Som | Material |
|---|---|---|---|---|---|---|
| 55 | 11:52 | Cartão de capítulo: "Os livros" | "Os livros" | corte seco; cartão | 4 s de silêncio depois da leitura | código (cartão de capítulo) |
| 56 ★ | 11:58 | Sala de arquivo; onze volumes grossos numa estante; na parede, as três molduras com uma página de registro antiga no meio | "onze volumes" | travelling lateral pela estante até as molduras | porta pesada no começo; silêncio de arquivo | código + arquivo (a licenciar): página do Livro 6º do Banguê |
| 57a | 12:10 | Esquife simples de madeira, aberto, carregado por duas silhuetas | "esquife" | acompanha de lado | passos e madeira rangendo em "esquife" | código |
| 57b | 12:18 | O esquife segue em direção ao terreno e some | "Campo da Pólvora" | para e deixa o esquife se afastar | passos somem | código |
| 58a | 12:27 | Página de registro em close; a câmera corre pelas colunas | "nome" | travelling sobre a página | pena em "nome", "etnia", "viagem", "dono", "custou" | arquivo (a licenciar): página de registro 1764–1772 |
| 58b | 12:39 | A câmera segue até um canto da página | "marcas de propriedade" | desliza até o canto | pena para | arquivo (mesma página) |
| 58c | 12:45 | Respiro: a página quase parada | respiro (6 s) | aproximação mínima | silêncio | arquivo (mesma página) |
| 59a | 12:51 | As páginas viram sozinhas, cada vez mais rápido; o número cresce no canto até 80 mil | "oitenta mil" | recua devagar | páginas em sequência acelerando; o número para em "oitenta mil" | código |
| 59b | 13:04 | O número vira "80 a 100 mil" | "cem mil" | segue recuando | toque em "cem mil" | código (texto) |
| 59c | 13:14 | Respiro: as páginas param; o número fica | respiro (4 s) | deriva lenta | silêncio | código |
| 60 | 13:18 | Certificado genérico com os dizeres "Memória do Mundo", numa moldura simples | "Memória do Mundo" | aproxima devagar | toque leve em "Memória do Mundo" | código (sem logotipo real) |
| 61 | 13:25 | Selo genérico da Santa Casa sobre uma pilha de livros fechados | "guardados" | órbita curta | livro fechando em "guardados" | código |
| 62a | 13:34 | A mesa de Olivieri; o mapa com a cruz ao lado do Campo Santo desenhado | "outro jeito" | desce sobre a mesa | papel | código |
| 62b | 13:42 | A cruz esmaece enquanto o traço do Campo Santo fica forte | "apagando" | aproxima da cruz | grave baixo em "apagando" | código |
| 62c | 13:49 | Respiro: o mapa com a cruz, sozinho na mesa | respiro (4 s) | recua devagar | silêncio | código |

### Bloco 12 — O sítio (cartão 63, cenas 64–67, 13:53–15:05)
| Cena | Tempo | O que aparece | Gatilho | Câmera | Som | Material |
|---|---|---|---|---|---|---|
| 63 | 13:53 | Cartão de capítulo: "O chão devolvido" | "O chão devolvido" | corte seco; cartão | 4 s de silêncio depois da leitura | código (cartão de capítulo) |
| 64 | 13:59 | Diagrama em corte: um carro em cima do terreno; setas de peso descem pelas camadas; um osso racha lá embaixo | "quebrando" | desce pelo corte seguindo as setas | estalo seco em "quebrando" | código |
| 65a | 14:10 | Cavaletes fecham a entrada do estacionamento | "fechado" | travelling até a entrada | cavalete arrastando em "fechado" | código |
| 65b | 14:19 | Uma placa oficial genérica é presa na frente do terreno; respiro com a placa de perto | "placa" | aproxima da placa | parafusadeira em "placa" | código |
| 66a | 14:28 | O terreno visto do alto com um contorno de luz; o resto da cidade escurece | "Rio de Janeiro" | grua alta subindo | vento alto | código |
| 66b | 14:40 | Respiro: o contorno de luz sobre o terreno | respiro (4 s) | giro lento no alto | vento | código |
| 67a | 14:44 | Auditório; no telão, o desenho de um memorial sobre o terreno | "audiência pública" | avança pela plateia até o telão | murmúrio de plateia | código |
| 67b | 14:54 | O memorial no telão, de perto | "comissão" | entra no telão | murmúrio baixa | código |
| 67c | 15:01 | Respiro: o terreno vazio, de dia, com a placa | respiro (4 s) | sai do telão para o terreno real | cidade baixa | código |

### Bloco 13 — Fechamento (cenas 68–70, 15:05–15:55)
| Cena | Tempo | O que aparece | Gatilho | Câmera | Som | Material |
|---|---|---|---|---|---|---|
| 68a | 15:05 | A câmera desce de novo pelo asfalto e atravessa as camadas | "embaixo da cidade" | descida vertical contínua | a cidade some aos poucos | código |
| 68b | 15:13 | A cruz desenhada brilha de leve na terra escura | "cruz" | segue descendo | toque leve em "cruz" | código |
| 68c | 15:20 | A câmera para na terra escura; a imagem some devagar | "cemitério" | desacelera até quase parar; fade | silêncio depois de "cemitério" | código |
| 69 | 15:26 | O terreno de dia, com a placa | "na sua cidade" | aproximação bem lenta | cidade baixa, ao longe | código |
| 70 | 15:35 | Tela final: o terreno de dia ao fundo, desfocado; espaço do próximo vídeo à esquerda e do botão de inscrição à direita | "próxima história" | deriva mínima do fundo | tema do canal, baixo | código (pendente: nomear o próximo vídeo quando existir) |

## Cartões e respiros
- Cartões de capítulo (corte seco, 4 s de silêncio depois da leitura; modelo único do canal): O depósito (0:57), Os malês (2:47), Os machados (4:53), Terra por cima (6:58), A cruz e o Y (8:17), Quinto dia (10:01), Os livros (11:52), O chão devolvido (13:53).
- Vinheta do canal: 0:51.
- Momentos épicos: a Cemiterada (5:56) e o pincel com o dente (10:59).
- Respiros (início aproximado e duração do roteiro, em s): 0:29 (4), 0:51 (6), 1:34 (4), 2:04 (4), 2:42 (5), 3:21 (4), 3:40 (4), 4:10 (7), 5:26 (4), 5:44 (3), 6:13 (7), 6:51 (4), 7:29 (4), 8:00 (5), 8:42 (4), 9:13 (4), 9:39 (5), 10:31 (4), 11:20 (8), 11:48 (4), 12:23 (3), 12:45 (6), 13:14 (4), 13:49 (4), 14:24 (3), 14:40 (4), 15:01 (4), 15:20 (4), 15:41 (14). Em todo respiro a câmera segue viajando.

## Releitura (energia, repetição, protagonista)
- Repetição do terreno aberto (cenas 08, 12, 19, 23, 26): muda a hora do dia a cada volta (tarde → entardecer → dia claro → poente → vista da porta da igreja) para não parecer o mesmo plano.
- Três vistas de mapa em sequência (42–45): cada uma com movimento próprio (avanço, zoom, recuo, descida) e som próprio.
- Livros e páginas aparecem em 11, 22, 38, 41, 56, 58, 59, 61: alternar mesa, moldura, estante e close para não repetir enquadramento.
- Um protagonista por momento: a multidão (29), o dente (52), a cruz (43) ocupam a maior parte do quadro.

## Quadros-chave (still antes do vídeo inteiro)
Briefs em `quadros/briefs/` desta pasta; stills em `media/catalogo/mapa/2026-11-24-cemiterio-salvador/cena-NN.jpg`.
- cena 03 — vista alta do estacionamento (correções 1, 3 e 4)
- cena 10 — fila de silhuetas com as três molduras
- cena 29 — a Cemiterada
- cena 37 — corte lateral com o estacionamento em cima
- cena 43 — a cruz e o Y no mapa
- cena 50 — corte do buraco com camadas legíveis (correção 2)
- cena 52 — o dente sob a lanterna
- cena 56 — a sala de arquivo dos Livros do Banguê

### Correções da direção de arte nos quadros-chave (valem no render dos blocos)
- Cena 52 (o achado, momento épico): o dente parece cogumelo; refazer como molar pequeno e claro, meio enterrado, pincel ao lado.
- Cena 37 (camadas): os contornos das covas parecem gavetas; trocar por manchas escuras irregulares na terra, sem caixas, e asfalto mais grosso.
- Cena 10: molduras maiores e com luz; a fila de carregadores fica, com as redes mais curvas (lê como rede, não como viga).
- Cena 03: barcos maiores na baía. Cena 50: a lanterna entra no quadro. Cena 56: a janela ganha luz de dia. Cena 29: parte da multidão vira de frente.
