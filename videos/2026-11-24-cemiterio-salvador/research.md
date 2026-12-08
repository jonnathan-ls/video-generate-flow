# Pesquisa: o cemitério de escravizados embaixo de um estacionamento em Salvador
Data: 2026-11-24. Dados brutos: `research/raw/estrutura.json` (referências) e `research/raw/recorte.json` (vídeos do mesmo recorte).

## Panorama
- **Tema (escravidão no Brasil):** o vídeo mais visto em PT tem 3,3 mi de views ([Museu do Escravo, Fazendas Antigas](https://youtu.be/Eilq5SMk-xY)); 2 canais postaram vídeo longo do tema em PT nos últimos 120 dias (`data/historias/2026-11-24_medido.json`).
- **Território (História do Brasil):** o que mais estourou em canal pequeno entre 7 e 90 dias (`data/territorios/2026-11-24.json`, curadoria título a título).

## Referências estruturais
11 vídeos longos em PT, escolhidos por estouro (views ≥ 3× o normal do canal) em canal pequeno no território ou por tema vizinho (escravidão, tragédia brasileira contada em cena, descoberta). Medidos com `pipeline/research/estrutura.py` (legenda automática com tempo por palavra + gráfico "mais repetidos").

| Vídeo | Canal | Views | Min | Palavras/min | Números/min | Anos/min |
|---|---|---|---|---|---|---|
| [Como Funcionava REALMENTE a Escravidão no Brasil Colonial](https://youtu.be/VHpFPEcwyp0) | Reconstrução Histórica | 292.480 | 29,2 | 122 | 1,0 | 0,21 |
| [O que os Escravos Comiam… nos Engenhos](https://youtu.be/upWvHxvBSVA) | Reconstrução Histórica | 109.157 | 26,7 | 124 | 0,3 | 0,04 |
| [Estruturas MISTERIOSAS no Brasil MAIS ANTIGAS que as Pirâmides](https://youtu.be/zxQ30KkeSkU) | O Peregrino | 765.705 | 28,7 | 152 | 3,9 | 1,15 |
| [Caraguatatuba Instantes Antes da Serra Engolir a Cidade](https://youtu.be/wsYvujpyi28) | AntigamenteBR | 2.080.412 | 23,0 | 121 | 1,0 | 0,35 |
| [A TRAGÉDIA DE ORÓS no CEARÁ](https://youtu.be/ZpsxLW7BncY) | Planeta de Antes | 487.102 | 55,3 | 133 | 2,1 | 0,56 |
| [A Emboscada que Matou Carlos Marighella](https://youtu.be/81sVSPBSGQA) | Decifrando Brasil | 139.153 | 10,7 | 140 | 2,7 | 1,31 |
| [Como Era Viver no Brasil Durante a Ditadura Militar](https://youtu.be/540WYF6EKJE) | Era Esquecida do Brasil | 1.268.387 | 15,6 | 123 | 1,9 | 1,35 |
| [Albert Lin digitalizou o Exército de Terracota](https://youtu.be/SYsIldcDB_w) | Além do Véu Cósmico | 358.567 | 24,8 | 135 | 2,0 | 0,16 |
| [Aqui você vai SENTIR a Dor da Escravidão (Museu do Escravo)](https://youtu.be/Eilq5SMk-xY) | Fazendas Antigas | 3.280.888 | 50,7 | 146 | 0,3 | 0,08 |
| [Óbidos Momentos Antes do Maior Naufrágio do Rio Amazonas](https://youtu.be/gaM7kTBzY1g) | Vida Brasileira TV | 311.439 | 37,7 | 130 | 2,3 | 0,27 |
| [A TRAGÉDIA DE SAINT-PIERRE](https://youtu.be/PW88Xpe1LGw) | Camadas do Tempo | 1.259.521 | 49,4 | 107 | 1,9 | 0,20 |
| **Mediana das 11** | | | | **130** | **1,9** | **0,27** |
| **Nosso Vietnã** ([vídeo](https://youtu.be/4pRRuWLEJVQ)) | Lacre | | 11,8 | 118 | **7,6** | **2,89** |

## Modelo identificado
1. **Densidade de dado (o problema do Vietnã, agora medido):** as referências falam ~1,9 número e ~0,27 ano por minuto. O Vietnã falou 7,6 números (4×) e 2,9 anos por minuto (10×). Teto para o nosso roteiro: **≤ 2 números e ≤ 0,3 ano por minuto** (mediana das referências; provisório até termos retenção própria).
2. **Número não é o vilão; a enxurrada é:** em 5 de 6 vídeos com gráfico, a metade mais revista tinha **mais** números por palavra que a menos revista. Número concreto num momento forte prende ("uma bola de ferro de 20 kg"); lista de datas e cargos, não.
3. **Gancho (primeiros 45 s), 3 tipos:** em cena com 1 lugar + 1 hora/data e uma imagem física (5 de 11: Caraguatatuba, Orós, Marighella, Óbidos, Saint-Pierre); "você está…/imagine…" em segunda pessoa (4 de 11); inversão do que se acreditava (2 de 11). Todos abrem um mistério que só fecha depois (Marighella: "a arma nunca foi disparada").
4. **O que o público revê (picos):** o momento físico e concreto (corpos examinados como mercadoria; a parede da barragem cedendo; a nuvem derrubando o teatro) e a ironia documental (o governador leu o laudo, acreditou e se mudou para a cidade; todos que assinaram morreram, o documento sobreviveu).
5. **O que o público pula (vales):** a lição de moral no fim ("ficou a resistência…", "as desigualdades de hoje…"), a reconstrução depois da tragédia, a explicação abstrata e depoimentos paralelos depois do clímax. Fonte do significado do gráfico: anúncio do YouTube, maio de 2022 ([Comunidade YouTube](https://support.google.com/youtube/thread/164099151)): alto = trecho mais revisto, **não** é retenção.
6. **Ritmo da voz:** mediana 130 palavras/min (faixa 107–152). O Vietnã ficou em 118: a sensação de "corrido" vinha da densidade de dado, não da velocidade.
7. **Duração:** estouros entre 11 e 55 min; mediana 28,7 min. Capítulos marcados em só 2 de 11.

## Lacunas e ângulo
- **O que existe em PT sobre este recorte:** só reportagens de TV (entrevista ao vivo com os arqueólogos, ato inter-religioso, especial da Santa Casa), a maior com 6 mil views. O vídeo de 240 mil sobre "cemitério de escravos" é do Rio (Pretos Novos), outro lugar.
- **Ângulo nosso:** uma investigação. Como uma cidade perde um cemitério inteiro, quem está lá embaixo e por que ainda se estaciona em cima.
- **Diferenciais verificáveis:** (1) a caçada pelo mapa (a cruz e a letra Y, três mapas cruzados); (2) as camadas de aterro (quase 3 m de cidade por cima dos mortos); (3) o estado em 2026 (audiência de agosto pedindo para parar o estacionamento, festas e casamentos), que nenhum vídeo contou; (4) os dois lados: a Santa Casa nega apagamento e diz guardar os registros.

## Recorte já feito
| Vídeo | Data | Views | Gancho / pergunta / sequência / resposta |
|---|---|---|---|
| [CNN: Maior cemitério de escravizados da América Latina é descoberto na Bahia](https://youtu.be/GHAxzS2DzTM) | 2025 | 6.268 | Notícia ao vivo; pedido do MP; entrevista com arqueólogos no laboratório. Sem pergunta central nem investigação |
| [Cemitério de escravizados do século 18 é descoberto em Salvador](https://youtu.be/2_wgqTpLhMY) | 2025 | 1.132 | Ao vivo no laboratório; louças e cerâmicas do aterro; entrevista |
| [Cerca de 100 mil corpos podem estar enterrados (TV Aratu)](https://youtu.be/8j7kDqJ6t9c) | 2025 | 714 | Ato inter-religioso no início da escavação |
| [Especial 477 anos de Salvador](https://youtu.be/4BAWuIzdrLs) | 2026 | 26 | História da Santa Casa + entrevista sobre a repercussão |
| [Cemitério de escravos (Pretos Novos, Rio)](https://youtu.be/SwSZfnCH1NE) | 2019 | 240.658 | Outro cemitério (Rio); passeio pela Gamboa |
**Conclusão:** ninguém fez a pergunta "como uma cidade perde um cemitério?", nem contou a caça pelo mapa, nem o estado de 2026. Fatos se repetem (é notícia pública); promessa, pergunta, sequência e resposta são nossas.

## Dossiê de fontes
Ver `sources.md` (22 fatos com trecho literal; 2 fontes oficiais: Iphan e UFBA; divergências na tabela). Faltam a tese de Olivieri (primária), a UNESCO sobre os livros de Banguê e a situação depois de agosto de 2026.

## Hipóteses de embalagem
1. "Salvador estaciona carros em cima de 100 mil mortos" (choque + lugar). Risco: número é estimativa; usar "podem ser".
2. "A cidade que perdeu um cemitério inteiro" (mistério).
3. "Um mapa de 300 anos achou um cemitério embaixo de um estacionamento" (investigação).
4. "O cemitério que Salvador apagou do mapa" (apagamento).
5. "Por que ainda estacionam em cima deste cemitério?" (conflito atual).
Decisão de embalagem fica para a etapa `package`, depois do roteiro.

## Riscos
- Tema sensível (escravidão, restos humanos): tom documental, sem imagem de ossada real em destaque na thumbnail, sem sensacionalismo.
- Instituição real (Santa Casa): dar a resposta dela (F19) e não acusar; atribuir afirmações aos pesquisadores.
- Número contestado (100 mil): sempre "podem ter sido", com a fonte.
- Imagens reais: só acervo público ou licença aberta (mapas antigos de domínio público, fotos oficiais com licença verificada).
