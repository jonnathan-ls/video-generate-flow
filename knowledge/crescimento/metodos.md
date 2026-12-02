# Métodos de crescimento (índice + o que é novo)

Cada método tem fonte. Nível: **oficial** (YouTube) · **dado** (teste com números) · **opinião** (criador, sem dado).
Os detalhes já escritos ficam nos arquivos de origem; aqui só o índice e o que ainda não estava em lugar nenhum.

## Onde está cada assunto
| Assunto | Arquivo |
|---|---|
| Como o YouTube distribui | `knowledge/algorithm.md` |
| Gancho, retenção, leitura da curva | `knowledge/retention.md`, `knowledge/hooks.md` |
| Título e thumbnail, teste A/B | `knowledge/packaging.md` |
| Shorts (funil, som, embalagem) | `knowledge/shorts.md` |
| Horário e frequência | `knowledge/postagem.md` |
| Ideias e outliers | skill `radar` |
| Metas de canal novo | `knowledge/benchmarks.md` |
| Risco de monetização | `knowledge/crescimento/ypp-risco.md` |
| Análise de métricas (retenção, CTR, tráfego, Shorts) | `knowledge/crescimento/analise-metricas.md` |

## Novos (2026-11-23)
1. **Satisfação, não só tempo** (oficial, lido via cobertura). O YouTube usa pesquisas com o espectador para separar tempo bom de tempo "preso"; o peso de cada sinal muda por pessoa e não é publicado (Todd Beaupré, Creator Insider, 2026-09-01; [cobertura](https://ppc.land/subscribers-skip-90-of-uploads-in-their-feed-youtube-director-says/)). A conferir no vídeo original. Implicação: não esticar vídeo com enchimento.
2. **Momentos-chave** (oficial). Intro = % que passa dos 30 s; pico = parte revista ou compartilhada; queda = abandono ou pulo. "Retenção típica" compara com os 10 últimos vídeos de duração parecida ([answer/9314415](https://support.google.com/youtube/answer/9314415)). Uso: `retencao_quedas.py` aponta a frase e o bloco; o post-mortem classifica a causa.
3. **Teste A/B decide por tempo assistido** (oficial). A opção vencedora é a de maior tempo assistido, não a de maior CTR ([answer/16391400](https://support.google.com/youtube/answer/16391400)). Uso: não trocar thumb só porque o CTR caiu se o teste ainda roda.
4. **Lacunas de conteúdo** (oficial). Busca do público sem bom resultado no YouTube = tema com demanda e pouca oferta ([answer/11962757](https://support.google.com/youtube/answer/11962757)). Uso: entra no radar com peso igual a um outlier.
5. **Canal pequeno, dado instável** (oficial, Creator Insider 2021, [cobertura](https://www.tubefilter.com/2021/09/15/youtube-creator-insider-recommendation-algorithm-faqs/amp/)). Com pouco público o sistema sabe pouco do canal; um vídeo isolado não prova nada. Uso: lição só vira regra depois de 2 vídeos (`postmortem`).
6. **Público consistente** (oficial, via cobertura). Manter o canal falando com o mesmo público ajuda o sistema a achar quem assiste. Uso: tema fora do nicho só como experimento marcado em `experiments.md`.

## Validar tema antes de produzir (dado próprio, 2026-11-24)
Medido em 36 vídeos de 17 canais pequenos de história PT-BR (acerto = ≥3× a mediana do canal; fracasso = ≤0,5×). Temas escritos a partir do título de cada vídeo, sem olhar o resultado. Dados: `data/calibracao_tema_2026-11-24.json`.
- **Procura** ("largura": quantas buscas diferentes o YouTube sugere ao digitar o tema + a..z) foi o único sinal que separou acerto de fracasso: AUC 0,68 (0,5 = moeda; 1 = perfeito), p≈0,04. ≥50 buscas: 75% de acerto; 10-49: 57%; <10: 47%; média 58%.
- **Concorrência** (vídeos longos na busca, quantos com 100 mil+/1 mi+, mediana dos maiores) **não previu** (AUC 0,49-0,60). Tema lotado acertou (2ª Guerra, Hitler); tema vazio fracassou.
- Limites: amostra pequena; o próprio sucesso pode inflar as sugestões; autocompletar não é API oficial e pode mudar.
- **Semáforo da pesquisa** (`pipeline/catalogo/pesquisa.py`): cortes tirados daqui (procura ≥ 50 / < 10) e dos tercis da oferta medida (≤ 3 / ≥ 8 canais em 120 d, provisório). Narrativa: só views de vídeos em português contam para a cor (o público disputado é o brasileiro). Recalibrar: cada `pre-producao/*.json` guarda o semáforo na hora da escolha; no `postmortem` de 28 d, comparar cor × resultado e mover o corte só com ≥ 10 vídeos nossos.
- Uso: `valida_tema.py` filtra; `supply.py` e o `radar` decidem. vidIQ `keyword_research` (volume estimado) só quando o usuário ligar o conector.

## Como entra coisa nova
Pela caixa de insumos (`knowledge/crescimento/insumos/README.md`). Opinião sem dado não vira regra; vira experimento.
- **Falha achada na procura (2026-11-24):** o autocompletar do YouTube ignora o filtro de país/língua. "gestapo" deu 201 sugestões, mas só 7 eram em português ou sobre a história; o resto era novela turca (personagem "Gestapo" em *Doktorlar*), música, comédia e outras línguas. Até corrigir `valida_tema.py`, a largura bruta não vale como prova de procura no Brasil: contar só as sugestões em português e no assunto, e confirmar com o Google Trends (pesquisa do YouTube, Brasil) e com a aba Pesquisa/Tendências do YouTube Studio (volume dos últimos 28 dias, https://support.google.com/youtube/answer/9002587).
- **Demanda por quem assistiu (2026-11-24):** `pipeline/research/demanda.py`. Calibrada nos mesmos 37 vídeos: nº de vídeos PT do último ano acima de 3× o canal AUC 0,67; sugestões de busca 0,68; as duas juntas 0,75 (0,5 = moeda). Views somadas e mediana não previram (0,52 e 0,54). Ferramentas de mercado: o YouTube não publica volume de busca; vidIQ estima (relativo, créditos do plano), Ahrefs estima (pago, fora do ar), ViewStats sem API grátis (o grátis só dá o múltiplo do canal, que já calculamos), Google Trends só relativo e com API oficial em teste fechado, TubeLab acha outliers mas não tem volume. Fontes: support.vidiq.com/en/articles/9421214, developers.google.com/search/blog/2025/07/trends-api, outlierkit.com/resources/tubelab-mcp.

## Busca no Brasil pelo Google Trends (2026-11-24)
- Ferramentas abertas pesquisadas (GitHub: youtube-niche-finder, open-vidiq, yt-research): todas medem demanda pelo mesmo método nosso (vídeo ÷ mediana do canal); nenhuma tem volume de busca real (o YouTube não publica). vidIQ e TubeLab: pagos, descartados.
- `pipeline/research/busca_br.py`: Google Trends, só buscas no YouTube, só Brasil, relativo à âncora "guerra fria". Na calibração (33 vídeos): busca ≥ 0,05 + 2+ vídeos PT acima de 3× o canal → 7/7; um só → 10/16; nenhum → 4/10; média 21/33. Provisório.

## Calibração 2: o que prevê acerto de um vídeo (2026-11-24) — SUBSTITUI os números 7/7 e 75% acima
Amostra: 155 vídeos de 62 canais PT pequenos/médios de história (78 acertos ≥ 3× a mediana do canal, 77 fracos < 1×), tema anotado às cegas pelo título, sinais medidos só com o que existia antes de cada vídeo sair (`pipeline/research/sinais.py` com `ate`; dados em `data/calib2/`).
- Nenhum sinal de 365 dias previu (AUC 0,46–0,54, 0,5 = sorteio): vídeos PT que bombaram no ano, Google Trends (73 temas), concorrência, concorrência de canal grande, prova no mundo (EN/ES), engajamento. Comparando dentro do mesmo canal (33 canais), também empate.
- 11 traços do título/vídeo em 1.020 vídeos (duração, tamanho, número, pergunta, maiúsculas, superlativo, mistério, "documentário"): AUC ≤ 0,54.
- Único sinal com alguma força: **onda** = 1+ vídeo PT do tema acima de 3× o canal nos 90 dias antes: 60% vs 41% na amostra meio a meio; IC 95% por canal −0,4 a +35 pontos; 15 janelas testadas → evidência fraca, provisório. No mundo real: com onda ≈ 24% de acerto, sem onda ≈ 15% (base 18,7%).
- Por que a calibração 1 deu 7/7: mediu os sinais HOJE, contando vídeos publicados depois do vídeo testado (cópias que surgem depois de um sucesso). Vazamento do futuro.
- Conclusão: entre temas plausíveis do nicho, os números de tema não separam vencedor. O que decide é o vídeo (título, thumbnail, narrativa, execução), que só se mede publicado. Comando: `python3 pipeline/research/decide.py`.
