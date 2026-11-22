---
name: audio
description: Voz (Kokoro pm_santa), tempo por palavra, efeitos sonoros, música, mixagem e o gate fx_check. Use em qualquer vídeo ou teste que leve narração e som.
---
# Áudio

## Princípio
**Som e efeito são pontuação, não decoração.** Cada som tem um motivo que dá para apontar: uma palavra da narração ou algo que se move na tela. A voz sempre se entende. Na dúvida, menos; o silêncio também conta. (O usuário reprovou excesso, repetição e som descasado da cena: derrubam a atenção.)

## Voz
- Kokoro (licença Apache-2.0), voz **`pm_santa`**, velocidade **0,88**:
  `.venv/bin/python pipeline/tts/kokoro_tts.py <roteiro.md> <pasta_voz>/ --voice pm_santa --speed 0.88`
- Tempo por palavra (rode `source pipeline/env.sh` antes, para usar a GPU):
  `.venv/bin/python pipeline/captions/align_words.py <roteiro.md> <pasta_voz>/narration.wav <pasta_voz>/words.json`
- Números do roteiro escritos por extenso quando a leitura errar ("dois dias", não "2 dias").
- Medido: 9,4 min de voz em 127 s; alinhamento em 215 s (CPU).
- Proibidos (licença): XTTS, F5-TTS, MusicGen.

## Efeitos (regras que o `fx_check` confere)
1. **Todo evento tem `reason`**: `word:<palavra>` (cai a ±0,3 s do início da palavra; `word:dias#2` para a 2ª ocorrência) ou `scene:<ID>@<seg>` (±0,3 s daquele ponto da cena).
2. **Pesados** (`impact`, `boom`): até 3 por minuto (2 num clipe curto).
3. **Whoosh** só em salto de lugar ou de tempo; no máximo 1 a cada 15 s. Dissolve comum não leva whoosh.
4. **Espaçamento:** dois eventos principais a ≥ 1,0 s um do outro (ambientes e detalhes não contam).
5. **Sem repetição:** o mesmo tipo no máximo 4 vezes em 10 s.
6. **Movimento tem som:** rotor, motor, passos, rota de mapa (`sweep`), etiqueta (`label`), baixo e com a duração do movimento.
7. **Silêncio:** pelo menos 1 queda de trilha ou silêncio por minuto, numa frase de peso. Fim de clipe: o som cai junto com a imagem.
8. **Efeito visual** (flash, tremor, zoom) só junto de um som pesado; contido (zoom ≤ 5%, tremor ≤ 8 px, flash ≤ 0,35).

Orçamento por minuto: pesados ≤ 3 · whooshes ≤ 4 · acentos ≤ 4 · sinos/notas ≤ 3 · trilha contínua e baixa.

## Música
- Só faixa com licença comercial registrada em `sources.md` (Biblioteca de áudio do YouTube serve; veja se pede atribuição na descrição). Sem música gerada por modelo "non-commercial".
- Fica sob a voz com ducking (receita em `knowledge/production-recipes.md`), mais alta só nas pausas.

## Mixagem
- `bash studio/lowpoly/mix.sh <voz.wav> <sfx.wav> <mix.wav> [ganho_sfx=0.15]`: voz + som com ducking forte e normalização **linear** em duas passadas (−15,6 LUFS, pico ≤ −1,2 dBTP). O loudnorm dinâmico distorce a voz: não use.
- A voz precisa ter a duração do vídeo (`apad=whole_dur=<s>`) antes do mix.
- Montagem: `ffmpeg -i <raw.mp4> -i <mix.wav> -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart <final.mp4>`.

## Gate: `fx_check`
```bash
.venv/bin/python pipeline/validate/fx_check.py <events.json> <scenes.json> <words.json> --voice <voz.wav> --mix <mix.wav>
```
- `events.json` = `{"events": [{"t", "kind", "reason", "note"}]}` (o motor Low-Poly já grava `<ID>_events.json` assim).
- `scenes.json` = `{"scenes": [{"id": "<ID>", "start": 0, "end": <dur>, "kind": "scene"}]}`; `words.json` = `{"words": [...]}`. Listas soltas não servem.
- Precisa do `.venv` (soundfile). `--voice/--mix` medem a voz ≥ 10 dB acima do resto em 95% das janelas de fala (mediana ≥ 16 dB).
- Opcional: `--asr <roteiro.md>` (após `source pipeline/env.sh`) compara a transcrição do mix com a da voz.

## Pergunta ao usuário (a que decide)
Depois de assistir com som: algum efeito atrapalhou a fala? algum repetiu? algum não combinou com a cena? Qualquer "sim" volta para o mix.
