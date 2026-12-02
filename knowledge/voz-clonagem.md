# Voz clonada do usuário: o que já foi testado (2026-11-24)

**Decisão do usuário (2026-11-24):** o vídeo do cemitério usa a voz atual do canal (Kokoro pm_santa). A clonagem fica para outro momento, com uma gravação nova em lugar silencioso, sem erros de leitura.

## Consentimento
- **Dono da voz:** o próprio usuário, dono do canal.
- **Gravação:** `media/voz-usuario/gravacao-2026-11-24b.mp3`. Tem 6 min com erros de leitura e som de fundo. O arquivo `gravacao-2026-11-24.mp3` está mudo, porque foi gravado da tela.
- **Palavras do usuário no chat:** "eu até gravei meu áudio para ser utilizado como uma clonagem de voz" e "clonagem pelo roteiro V3. Pode fazer os dois".
- **Uso permitido:** narração dos vídeos do canal. Nunca clonar a voz de outra pessoa (`knowledge/licenses.md`).

## Ferramenta
- **Chatterbox Multilingual (Resemble AI), licença MIT.** Toda saída leva a marca d'água inaudível Perth.
- O README de https://github.com/resemble-ai/chatterbox diz que o projeto foi aposentado em agosto de 2026 e não recebe mais manutenção.
- **Versão melhor para nós:** o ajuste V3 para português do Brasil, `ResembleAI/Chatterbox-Multilingual-pt-br` (MIT no cartão do modelo). O pacote do PyPI (0.1.7) não carrega o V3; é preciso instalar do GitHub.
- **Pasta do modelo:**
  - `t3_pt_br.safetensors`
  - `s3gen_v3.pt`, renomeado para `s3gen.pt`
  - `grapheme_mtl_merged_expanded_v1.json`
  - `ve.pt` e `conds.pt`, que vêm de `ResembleAI/chatterbox`
- **Carregamento:** `ChatterboxMultilingualTTS.from_local(pasta, "cuda", t3_model="t3_pt_br.safetensors")`, com `S3Gen.load_state_dict(strict=False)`. O `s3gen_v3` não traz dois buffers (`_mel_filters`, `window`), e o próprio código marca os dois como ignoráveis.
- **Correções do ambiente:**
  - Usar Python 3.11 num ambiente separado.
  - Instalar `setuptools<81`. Sem ele, a marca d'água não carrega e aparece o erro `'NoneType' object is not callable`.

## Medições (amostra de ~1 min, GPU RTX 3060)
| Voz | Palavras/min de fala | Pausa no ponto | Variação de tom | Erros de palavra |
|---|---|---|---|---|
| Usuário real | 163 | 0,68 s | 25 Hz | (leu versão anterior) |
| Kokoro pm_santa 0.88 | 167 | 0,40 s | 32 Hz | 0 |
| Clone original, padrão (ex 0,5 / cfg 0,5) | 200 | 0,61 s | 21 Hz | 0 |
| Clone original, cfg 0,3, outra referência | 173 | 0,60 s | 16 Hz | 0 |
| Clone V3 pt-br, padrão | 136 | 0,95 s | 27 Hz | 1 ("cento e" → "sempre") |

**Como foi medido:**
- Transcrição Whisper medium na GPU, com tempo de cada palavra.
- O tom foi medido com pyin (librosa).
- Pausa no meio da frase (≥0,25 s): nenhuma, em todas as vozes.

**Lições:**
- **O que o usuário ouviu como "parar no meio do caminho":** a voz corria nas palavras e depois parava muito nos pontos. Encurtar os silêncios para 0,42 s ajuda.
- **O que o usuário sentiu que faltava:** a leitura no tempo e no tom certos que o pm_santa tem.
- **Geração e memória:** 42 a 76 s por minuto de áudio, usando 3,6 a 3,7 GB dos 6 GB da placa.

## Para a próxima tentativa
1. O usuário grava de 20 a 30 s de fala fluente, num lugar silencioso, num tom de documentário. Não precisa ler o roteiro inteiro.
2. Usar o V3 pt-br, comparar com o pm_santa no mesmo texto e medir com a tabela acima.
