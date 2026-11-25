# Referências: o alvo antes da produção

Regra (decisão do usuário, 2026-11-22): **nenhum vídeo longo entra em produção sem uma referência e uma amostra-âncora aprovada.**
Sem alvo visível, cada lote vira tentativa e erro (o Vietnã gastou 3 dias assim).

## O que fica aqui
| Arquivo | O que é |
|---|---|
| `estilos.md` | Catálogo de estilos testados (lab e produção): amostra, veredito do usuário, custo, o que falhou |
| `externas/<slug>.md` | Ficha de um vídeo de outro canal: números medidos + o que ele faz na tela + o que dá para copiar como técnica |

Onde fica cada coisa:
- **Catálogo (vídeos nossos por estilo):** `media/catalogo/15s/` e `60s/`, página gerada por `pipeline/catalogo/galeria.py`.
- **Referências externas (vídeos de outros canais):** mídia em `media/reference/<slug>/`, ficha em `externas/`.
- **Lab (experimentos):** `lab/`. Só vira catálogo quando o usuário der o veredito.
- **Produção:** `channels/<canal>/videos/` e `media/<canal>/`.

## Como analisar um vídeo novo
1. `python3 pipeline/research/ref_analyze.py <url> <slug> --dense <ini-fim>` (o trecho denso é o que mais interessa; 4 quadros/s).
   Mede cortes, duração das tomadas, quanto é imagem parada × câmera lenta × movimento forte, palavras/min. Sem LLM.
2. O diretor de arte (Opus) olha só as folhas reduzidas: gancho (2 qps), trecho denso (4 qps), tomadas. São de 4 a 5 imagens por vídeo.
3. Escreve `externas/<slug>.md` no modelo abaixo (≤ 40 linhas). As técnicas viram princípio, nunca cópia de cena.

## Limite da régua (medido em 2026-11-22)
A % de "movimento forte" **não separa** cena viva de câmera passeando sobre foto parada: a nossa colagem v2 (reprovada) mediu 91%, igual ao Coliseu em 3D (91%) e acima do Ampulheta (80%).
O que separa, no olho: (1) a cena inteira se mexe (personagem atuando, mundo 3D, panorama maior que a tela), (2) cada tomada é uma imagem nova, sem fundo repetido. Os números servem para ritmo (duração das tomadas, cortes/min); a qualidade do movimento é julgada nas folhas e no vídeo.

## Medir a câmera (proposta, ainda não implementada)
Ideia do fluxo de Lucas Leite (github.com/LeiteZ/fluxo-de-edicao, MIT, `ref-analyze`): a régua acima diz *quanto* se mexe, não *como*. Para copiar a técnica de câmera de uma referência:
1. Em cada tomada (cortes do `ref_analyze.py`), fluxo óptico entre quadros seguidos (Farnebäck ou pontos rastreados) e uma transformação afim robusta (RANSAC) por par: dá zoom (escala), pan (deslocamento) e giro por quadro, descartando o que se move dentro da cena.
2. Saída por tomada: tipo (zoom in/out, pan, parado), amplitude total, duração e a **curva** (entra devagar? freia na chegada?). Comparar com a curva do nosso `K.path`/`K.track` no mesmo trecho.
3. Onde entra: um modo novo do `ref_analyze.py` (`--camera`), gravando em `analysis.json`.
Por que ainda não: OpenCV do pip roda no processador e a regra do canal é GPU para análise pesada; a versão certa usa fluxo óptico na GPU (RAFT do torchvision, já no `.venv-ferramentas`). Fazer quando a próxima referência pedir, com teste num vídeo já medido (Ampulheta).

## Modelo da ficha
- **Vídeo:** título, canal, link, duração, views (de `analysis.json`)
- **Números:** tomada mediana, cortes/min (geral e no gancho), % parada/lenta/forte, palavras/min
- **O que acontece na tela:** tipos de imagem (vídeo IA, foto animada, 3D, código, arquivo), câmera, transições, texto na tela, som
- **Gancho:** o que aparece nos primeiros 15 s e por que prende
- **Técnicas reaproveitáveis:** o que dá para fazer com as nossas ferramentas, com custo (tempo, crédito)
- **O que não dá:** o que exige ferramenta ou crédito que não temos

## Portão da amostra-âncora (antes do 1º lote)
1. Escolha um estilo de `estilos.md` e 1 ou 2 referências de `externas/`.
2. Produza de 30 a 60 s do próprio vídeo (de preferência o gancho) e mostre ao usuário lado a lado com a referência.
3. O portão passa com nota do usuário ≥ 7, ou com "chegou perto da referência". São no máximo 2 tentativas; depois disso, troque o estilo, não o lote.
4. A amostra aprovada vira a régua: a revisão de cada cena compara com ela.
