# Baú de Templates de Outliers (Cross-Nicho)

> Origem: insumo `https://youtu.be/kpCOGP-U6jA` (2026-11-28, opinião — em validação no experimento `E3` em `channels/pt-br-historia/experiments.md`).
> Regra de modelagem (`knowledge/modeling.md`): extrair **apenas a estrutura**, nunca copiar palavras (`packaging_check.py` barra ≥ 70% de similaridade). Todo fato ou promessa precisa ser verdadeiro e cumprido no roteiro.

## Como alimentar o baú (sem ferramenta paga)
1. **Critérios de seleção de outlier:** vídeo com `≥ 3×` a mediana dos 5 vídeos anteriores e 5 posteriores do próprio canal (ou `views > inscritos` em canal pequeno), `≥ 100 mil` views e publicado nos últimos `3–6 meses` (máx. 1–2 anos).
2. **Garimpo cross-nicho em inglês:** buscar em nichos vizinhos (documentário, ciência, arqueologia, arquitetura, psicologia, mistérios reais) via `yt-dlp` ou feed de pesquisa.
3. **Formato de 3 linhas (extração):**
   - **Original:** título traduzido + fonte (canal / múltiplo / data).
   - **Template:** substituir elementos específicos por variáveis `[X]`, `[Y]`, `[Z]`.
   - **Aplicação ao canal:** testar no tema do vídeo atual (sem autocrítica inicial; filtrar depois pela rubrica de `rubrics/packaging.md`).

## Templates de Título (base inicial)
| # | Template parametrizado | Mecânica | Exemplo aplicado ao nicho de história |
|---|---|---|---|
| O1 | `O [lugar comum] que escondia [descoberta/segredo] em [local]` | Contraste cotidiano vs. oculto | *O estacionamento que escondia um cemitério em Salvador* |
| O2 | `Como [instituição/cidade] apagou [algo gigantesco] embaixo de [lugar comum]` | Ação ativa + mistério material | *Como Salvador apagou um cemitério embaixo de um estacionamento* |
| O3 | `[Objeto simples] que revelou [segredo histórico] depois de [tempo]` | Objeto-chave + virada | *A cruz num mapa antigo que revelou um cemitério em Salvador* |
| O4 | `[Ação/Hábito] é [superpoder/arma] — e [inimigo em comum] tentou esconder isso` | Tensão + antagonista claro | *Ler era um crime — e o Império tentou apagar quem sabia* |
| O5 | `De [estado inicial improvável] a [resultado histórico]: como [personagem/grupo] mudou [área]` | Arco de transformação | *De mapa esquecido a sítio arqueológico: como acharam o cemitério* |
| O6 | `Por que [grupo/cidade] [fez escolha contraintuitiva] (e o que aconteceu depois)` | Pergunta com lacuna + consequência | *Por que Salvador proibiu enterros nas igrejas (e o que aconteceu depois)* |
| O7 | `A [ciência/lógica] por trás de [evento extremo] — e como [grupo] sobreviveu` | Explicação estrutural + estaca | *A engenharia por trás do maior aterro que escondeu um cemitério* |

## Método "Frankenstein" de Embalagem (2 camadas na Thumbnail)
Ao criar os 3 conceitos de thumbnail em `package`:
1. **Camada Design (layout visual):** escolher a composição/enquadramento de 1 outlier visual validado (sempre respeitando a regra do canal: imagem gerada no **Google Flow**, nunca quadro do vídeo por código; pessoa grande à direita ocupando ⅓+, fundo dramático, canto inferior direito livre).
2. **Camada Copy (texto curto):** escolher o padrão de texto (1 a 4 palavras, uma em amarelo) de **outro** outlier, complementando o título sem repeti-lo.
3. **Combinação no vídeo:** título (template A) + design de thumb (outlier B) + copy de thumb (outlier C) + estrutura narrativa validada (`research.md`).

## Regra de Portfólio (evitar máximo local)
- **70–80%** dos vídeos usando estruturas/templates validados (previsibilidade).
- **20–30%** de risco criativo em ângulos ou embalagens experimentais, marcados em `experiments.md`.

## Outliers Reais Garimpados (Descoberta / Mistério Histórico — 2026-11-28)
Dados coletados via `yt-dlp` em `media/insumos/outliers-cemiterio/outliers.json` (múltiplo = views ÷ mediana recente do canal):
| Outlier real | Canal | Views | Múltiplo | Padrão extraído (título / thumb / gancho) |
|---|---|---|---|---|
| *The Discovery of King Richard III* (`zouFjgkE_4Y`) | Primal Space (3D faceless) | 7,21M | **3,14×** | Estacionamento à noite + fenda no asfalto revelando o subsolo + 3 palavras; abertura 48 s sem vinheta (escala → 1 pergunta → pista no estacionamento → promessa 3D) |
| *We Filmed Archeologists Opening A Hidden Burial Chamber* (`tn7ybEP6fSU`) | National Geographic | 4,40M | **15,52×** | Profundidade física na 1ª frase ("100 ft beneath...") + tensão de risco vs. descoberta imediata |
| *Uncovering the Secrets of New York City* (`MzB1WOJUenY`) | National Geographic | 4,96M | **17,49×** | Contraste cidade moderna vs. segredo oculto embaixo + revelação em camadas ("imagine se pudéssemos tirar o chão/água") |
| *The Forgotten City in the Middle of Brazil! (Fordlândia)* (`LCn0gAydBaw`) | Evandro-etc-br | 757k | **38,83×** | Lugar icônico + 2 palavras gigantes no topo (*CIDADE FANTASMA*); abertura de contraste ("sonho virou pesadelo") |
| *Very Sad! The Most Amazing Forgotten Cemetery* (`0kvMHeylGyI`) | Sidestep | 1,63M | **96,19×** | Palavra-ímã emocional ("cemitério esquecido") + descoberta em campo |
| *Cemitério de escravos* (`SwSZfnCH1NE`) | Cesgranrio | 240k | **748,7×** | Demanda comprovada em PT-BR no tema exato (Pretos Novos/RJ), mas sem arco investigativo nem estética 3D |
