---
name: audio
description: Voz (Kokoro pm_santa), tempo por palavra, efeitos sonoros, música, mixagem e o gate fx_check. Use em qualquer vídeo ou teste que leve narração e som.
---
# Áudio

## Princípio
**A cena tem que soar viva.** Tudo o que se vê e se mexe tem som, no tempo da imagem: mar e ondas, vento nas árvores, rotor, motor, avião passando, passos, multidão, bandeira subindo (corda e pano), sino, tiro, impacto, explosão, porta, papel. É a camada de ambiente + ação que dá vida (exemplo: `media/catalogo/15s/ps_lowpoly.mp4`). O som vem do kit SOUND do prompt do estilo (`lib/sound.js` da base), não de uma lista genérica.
Duas coisas que não mudam: a **voz sempre se entende** (o som baixa sob a fala) e **nada fora de sincronia** (som sem imagem, ou imagem com som atrasado, o usuário reprova).

## Ritmo: respiros (medido na Ampulheta, `knowledge/referencias/externas/ampulheta-primeira-guerra.md`)
- **Respiro** = 4 a 6 s sem voz logo **depois** de um acontecimento forte (explosão, prisão, tiro, bandeira trocada). Imagem e som contam sozinhos. Um a cada ~30 s; nunca mais de 45 s de fala corrida.
- O respiro **começa com um som de acontecimento** (o impacto, o grito, a porta) e segue com o fundo do lugar e algo se mexendo na tela. Nunca vira silêncio: o nível fica ~10 dB abaixo da fala.
- A velocidade da voz está certa (pm_santa 0,88 ≈ 156 palavras/min falando; Ampulheta 162). O que faltava eram os respiros, não falar mais devagar.
- Roteiro novo: marque no texto `[respiro 5 | o que se vê]`. O `kokoro_tts.py` insere o silêncio e grava em `manifest.json` → `respiros`.
- Voz já gravada: `.venv/bin/python pipeline/audio/respiro.py voz.wav words.json saida/ --at "Hanói.:4.5:usina em chamas"` (insere o silêncio depois da palavra e desloca o `words.json`). Depois, os tempos da cena andam junto (o que vem depois do respiro desloca, a câmera continua andando).

## Voz
- Kokoro (licença Apache-2.0), voz **`pm_santa`**, velocidade **0,88**:
  `.venv/bin/python pipeline/tts/kokoro_tts.py <roteiro.md> <pasta_voz>/ --voice pm_santa --speed 0.88`
- Tempo por palavra (rode `source pipeline/env.sh` antes, para usar a GPU):
  `.venv/bin/python pipeline/captions/align_words.py <roteiro.md> <pasta_voz>/narration.wav <pasta_voz>/words.json`
- Números do roteiro escritos por extenso quando a leitura errar ("dois dias", não "2 dias").
- Medido: 9,4 min de voz em 127 s; alinhamento em 215 s (CPU).
- Proibidos (licença): XTTS, F5-TTS, MusicGen.

## Efeitos
- **Cada evento tem `reason`** (`word:<palavra>` a ±0,3 s da palavra, ou `scene:<ID>@<seg>`): é o que garante sincronia.
- **Ambiente contínuo** em toda tomada (mar, vento, cidade, selva, chuva), mais baixo; **ações** por cima, com a duração do movimento. Cada lugar tem o seu fundo e ele **troca no corte**. Nunca 1 s de silêncio.
- **Efeito na palavra:** "e **explode**" → o som e a fumaça a ±0,25 s da palavra.
- **Cartão de capítulo:** corte seco no som junto com a imagem, título sobre o mapa, 5–6 s sem voz com fundo suave.
- **Pesados** (explosão, impacto) caem numa palavra ou numa imagem forte; tremor/flash visual só junto de um som pesado.
- Régua de volume: a camada de efeitos não fica abaixo da régua de 15 s do estilo (`ps_lowpoly_sfx.wav`: média −35 dB). Os blocos do Vietnã reprovados tinham −41 dB.
- **Densidade (regra no kit, `soundRules` em `cenas/_motor/lib/lowpoly.js`; vale para todo bloco):** só a 1ª placa de cada lugar toca plim (mín. 6 s entre plims); as outras levam um swish baixo sem `ev`. Som contínuo (marcha, multidão, máquina de escrever, bandeira) **corta 0,3 s depois da troca de lugar**: som de coisa que saiu do quadro incomoda. Intervalo mínimo por tipo (paper 0,7 · pop 0,45 · tick 0,5 · tock 0,3 · click 0,35 s). `PR` ignora as regras: use só em assinatura sonora (vinheta). O `--sfx` imprime a contagem (placas com plim, cortes, repetições puladas).
- **Som de biblioteca (arquivo, não sintetizado):** `pipeline/tools/sons.py busca <pasta> "metal door slam"` acha o efeito pela descrição (CLAP, GPU; inglês acerta mais); `sons.py nota <som.wav> "<o que a cena pede>"` confere se o som combina. Só pasta de licença livre registrada em `sources.md`.
- **Separar voz e música** (som de arquivo histórico, estudar a trilha de uma referência): `pipeline/tools/separa_audio.py` (Demucs). Nunca reaproveitar música ou voz de terceiros.
- Os limites de quantidade do `fx_check` (pesados/min, whoosh) vieram da época da colagem: são aviso, não proibição, quando a imagem tem a ação.

## Música
- Só faixa com licença comercial registrada em `sources.md` (Biblioteca de áudio do YouTube serve; veja se pede atribuição na descrição). Sem música gerada por modelo "non-commercial".
- **Baixar da Biblioteca de áudio sem janela de salvar:** no Studio (navegador do app), o botão "Baixar" chama `creator_music/get_tracks`, e a resposta traz `downloadAudioUrl` (link direto, não depende de login). Leia a resposta com `read_network_requests` (requestId da chamada) e baixe com `curl` para `media/<canal>/<video>/musica/`. Em cada nova sessão, prefira pegar o link sem clicar (o clique abre a janela de salvar na tela do usuário). Registre faixa, artista, `trackId` e licença (`CREATOR_MUSIC_LICENSE_TYPE_YOUTUBE`) em `sources.md`.
- Fica sob a voz com ducking (receita em `knowledge/production-recipes.md`), mais alta só nas pausas.
- **Música por capítulo, não uma faixa só:** uma faixa (ou um trecho bem diferente) por capítulo, nunca a mesma faixa em capítulos vizinhos (nota do usuário 2026-11-23: 4 capítulos com a mesma faixa soavam iguais). Escolher trechos por medida: poucos ataques/s e pouca energia entre 300 e 3000 Hz (onde a voz mora); trocar com cruzamento de 2,5 s; silêncio de ~3 s antes da revelação.
- **Nível da música pela voz, não por LUFS igual:** `gap` dB (padrão 25) entre voz e música nas janelas de fala de cada capítulo, medido depois do ducking. LUFS igual por trecho deixou um capítulo mais presente que os outros (2026-11-23).
- **Mixagem do filme em camadas (2026-11-23):** o `mix_auto` salva `blocos/<ID>/camadas/{voz,fundo,acoes}.wav`; o filme sai de `mixagem.json` na pasta do vídeo (música por capítulo, ajustes `{de, ate, camada, db|mudo}`; `de`/`ate` por nome de bloco ("B01", "B01:fim", "B01+2.5") para inserir bloco sem desalinhar; `entrada`/`saida` 0,3–0,4 s = corte seco da música no cartão de capítulo; legenda) com `.venv/bin/python pipeline/audio/mixagem.py <mixagem.json>`: ~1,5 min para 11 min, sem Chrome e sem render de imagem. Pedido de ajuste de som ou música = editar uma linha do `mixagem.json` e rodar. Só refazer o som do bloco (`bloco.sh <ID> --so-som`) quando o efeito em si muda (outro som, outro tempo).
- **Nível:** ~23 dB sob a voz enquanto ela fala (WCAG G56 pede ≥ 20 dB; guias de documentário 18–24 dB): alvo **−31 LUFS** da faixa antes do ducking, ducking `threshold=0.06:ratio=4`. Histórico no Vietnã: −28 (≈20 dB) o usuário achou que às vezes incomoda; −33 com ducking forte some.
- **Densidade de efeitos (filtro global em `lib/sound.js`, `dens: true`):** corta só o que **empilha** em cima da ação principal, nunca a ação. Gesto = sons a < 0,12 s + a **cadeia** (mesmo som repetido até 0,8 s: dominós, rajada, bombardeio fica inteiro). Impacto (bomba, tiro, colapso, gritos…) fica sempre; gesto comum sai se começar a < 1 s de outro ou dentro de uma cadeia tocando; vento/whoosh de transição só onde não há outro gesto a 2,5 s. Histórico: a 1ª versão (2,5 s entre sons, som a som) cortou 2/3 e o usuário sentiu o vídeo sem vida (dominó e bombardeio sumiram). Problema real: efeito fora do contexto da cena, não a quantidade.
- **Nível dos efeitos (2026-11-23):** efeito principal (explosão, helicóptero, tanque, navio, carro) fica ~2–10 dB sob a voz, não 20. Como: `mix_auto.py` tira a faixa da fala dos efeitos (−7 dB em 1 kHz, −8 dB em 2,8 kHz) e sobe o grave (+5 dB abaixo de 160 Hz); janela da ação 1,2 s; rabo a −7 dB; fundo cede 5:1 (era 16:1). Veículo longo que começa num evento marcado vai para a faixa de ação. `mix_auto` imprime `GATE som: N erro(s)`: **ler e reportar sempre**; o F13 já falhava sem ninguém ver. Medir com efeito−voz por evento, não só contar eventos.

## Mixagem
- `bash pipeline/audio/mix.sh <voz.wav> <sfx.wav> <mix.wav> [ganho_sfx=0.15]`: voz + som com ducking forte e normalização **linear** em duas passadas (−15,6 LUFS, pico ≤ −1,2 dBTP). O loudnorm dinâmico distorce a voz: não use.
- A voz precisa ter a duração do vídeo (`apad=whole_dur=<s>`) antes do mix.
- **Motor de blocos (`mix_auto.py`):** fundo testado em 0,3 e 0,2 (empate → o mais baixo) e EQ nos efeitos (`highpass 60 Hz, −4 dB em 2,8 kHz, −3 dB acima de 7 kHz`; a voz fica intacta). Pedido do usuário: fundo mais baixo, efeitos menos ásperos.
- Filme inteiro: o áudio passa uma vez só, com limiter sobreamostrado (`aresample=192000,alimiter=limit=0.76,…,aresample=48000`); sem isso o AAC sobe o pico para −0,8 dBTP.
- Montagem: `ffmpeg -i <raw.mp4> -i <mix.wav> -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart <final.mp4>`.

## Gate: `fx_check`
```bash
.venv/bin/python pipeline/validate/fx_check.py <events.json> <scenes.json> <words.json> --voice <voz.wav> --mix <mix.wav>
```
- `events.json` = `{"events": [{"t", "kind", "reason", "note"}]}` (gere junto com o `--sfx` da base).
- `scenes.json` = `{"scenes": [{"id": "<ID>", "start": 0, "end": <dur>, "kind": "scene"}]}`; `words.json` = `{"words": [...]}`. Listas soltas não servem.
- Precisa do `.venv` (soundfile). `--voice/--mix` medem a voz ≥ 10 dB acima do resto em 95% das janelas de fala (mediana ≥ 16 dB).
- Respiros (sempre): **F9** nenhum trecho de fala > 45 s sem respiro ≥ 3,5 s · **F12** todo respiro começa com um evento de som (−1 s a +1,5 s) · com `--mix`, **F10** respiro ≥ fala − 18 dB (alvo −10) e nenhum silêncio no mix. Os respiros vêm do `words.json` (`respiros`) ou de vãos ≥ 3,5 s entre palavras.
- **F13** (motor de blocos, `mix_auto.py`): toda ação visível com `ev` precisa soar até 12 dB abaixo da voz. Falhou: suba o ganho ou mova o evento para um vão da fala; som suave de fundo (tom, vento) não leva `ev`.
- Opcional: `--asr <roteiro.md>` (após `source pipeline/env.sh`) compara a transcrição do mix com a da voz.

## Pergunta ao usuário (a que decide)
Depois de assistir com som: algum efeito atrapalhou a fala? algum repetiu? algum não combinou com a cena? Qualquer "sim" volta para o mix.
