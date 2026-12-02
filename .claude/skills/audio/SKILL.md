---
name: audio
description: Voz (Kokoro pm_santa), tempo por palavra, respiros, efeitos sonoros, música, mixagem e o gate fx_check. Use em qualquer vídeo ou teste que leve narração e som.
---
# Áudio

## Princípio
**A cena soa viva.** Tudo o que se vê e se mexe tem som no tempo da imagem (mar, vento, rotor, motor, passos, multidão, bandeira, sino, tiro, impacto, porta, papel). O som vem do kit do estilo (`lib/sound.js` da base). Duas coisas não mudam: a **voz sempre se entende** e **nada fora de sincronia** (som sem imagem, ou imagem com som atrasado, o usuário reprova).

## Voz
- Kokoro (Apache-2.0), voz **`pm_santa`**, velocidade **0,88** (decisão do usuário, 2026-11-24; voz clonada só depois de gravação limpa, `knowledge/voz-clonagem.md`):
  `.venv/bin/python pipeline/tts/kokoro_tts.py <roteiro.md> <pasta_voz>/ --voice pm_santa --speed 0.88`
- Tempo por palavra (GPU; rode `source pipeline/env.sh` antes): `.venv/bin/python pipeline/captions/align_words.py <roteiro.md> <pasta_voz>/narration.wav <pasta_voz>/words.json`. Se a GPU falhar, o programa para: conserte, nunca rode no processador.
- Número escrito por extenso quando a leitura errar ("dois dias"). Tempos medidos em `knowledge/tempos.md`.

## Respiros e capítulos (regra aprovada 2026-11-28)
- **Pausas/respiros:** meio-termo de **`1,5–2,5 s`** sem voz logo **depois** de frases fortes (`3–4 s` apenas em viradas grandes; evitar silêncios longos de 4–6 s que quebram retenção); um a cada ~30 s; nunca mais de 45 s de fala corrida (F9). A velocidade da voz está certa (≈ 156 palavras/min falando; Ampulheta 162): o ritmo vem de pausas na medida certa, não de lentidão.
- O respiro **começa com o som do acontecimento** e segue com o fundo do lugar e algo se mexendo; nunca vira silêncio (~10 dB abaixo da fala).
- Roteiro marca `[respiro 2 | o que se vê]` (ou `3`–`4` em viradas grandes); o `kokoro_tts.py` insere e grava em `manifest.json`. Voz já gravada: `pipeline/audio/respiro.py voz.wav words.json saida/ --at "palavra:2.0:nota"`.
- **Capítulos:** cartão só com o nome do capítulo (sem "Parte 1/2/3"), curto (`1,5–2,5 s`), **sem narração do título** — apenas batida/transição sonora curta entrando direto na próxima frase (corte seco na música).

## Efeitos
**Onde e qual**
- Todo evento tem `reason` (`word:<palavra>` a ±0,3 s, ou `scene:<ID>@<seg>`); palavra repetida usa `palavra#N`. Pesados caem numa palavra ou imagem forte; tremor/flash só junto de som pesado.
- **Ambiente contínuo** em toda tomada, mais baixo, que **troca no corte**; **ações** por cima, com a duração do movimento. Nunca 1 s de silêncio.
- O som combina com o tamanho e o material: grande e lento pede som grave e longo; pequeno e rápido, curto e agudo.

**Timbre: Earshot (padrão desde 2026-11-25; validado no cemitério 15 s, preferido ao sintetizado)**
- O kit decide quando e com que força (eventos + faixas sintetizadas); `pipeline/audio/earshot_sfx.py <sfx_act.wav> <sfx_bed.wav> <eventos.json>` troca só o timbre: pico do som no instante do evento, nível igual ao do sintetizado. O `bloco.sh` e o `short.sh` já rodam; `SINT=1` mantém o sintetizado (caminho antigo, só para comparar).
- Descrição em inglês: campo `som` no evento (5º parâmetro de `ev()` no kit; ex.: `ev(t,'thud','caixão','word:caixão','a coffin lid slamming shut')`); sem ele, o padrão por tipo. `"som":"sint"` mantém o sintetizado; `som_ganho` ajusta o nível daquele evento.
- **Leito** (som do lugar): `window.__leito = "steady heavy rain on a tarp"` na cena (vai para o JSON) ou `--leito`. Sem leito, o fundo sintetizado fica e o script avisa.
- Cache em `media/earshot/cache` (refazer o bloco não gera de novo); os originais ficam como `*_sint.wav`. Medido: 20 sons em 43 s na primeira vez, 0,3 s do cache.
- Licença: MIT, fontes CC0 (`knowledge/licenses.md`).

**Sincronia e camadas** (fluxo de Lucas Leite, `etapa-sfx`, MIT; não substitui as regras de densidade abaixo)
- **Whoosh:** o **pico** cai na chegada (quando o elemento freia ou a troca acontece), não no começo do movimento. O evento marca a chegada; o som começa antes, pelo tempo até o pico.
- Impacto: o ataque no quadro do evento. Pop, clique, sino: começam no evento.
- **Até 3 camadas por evento** (principal + grave nos fortes + um apoio), cada uma numa faixa de frequência diferente; dois sons do mesmo tipo no mesmo instante embolam.
- **Respiro antes do impacto:** nada de outro som nos ~0,5 s antes de um impacto forte.
- **Escalada:** o maior impacto do vídeo fica no ápice do gancho; no corpo, nada maior que ele.
- **Variação:** o mesmo arquivo (ou o mesmo som sintetizado com os mesmos parâmetros) não repete em ~20 s.

**Biblioteca (som de arquivo)**
- Busca por texto (CLAP, GPU; inglês acerta mais): `.venv-ferramentas/bin/python pipeline/tools/sons.py busca <pasta> "metal door slam"`; `sons.py nota <som.wav> "<o que a cena pede>"` confere se combina; `sons.py indexa <pasta>` refaz o índice.
- Para escolher, o índice precisa do **tempo até o pico** (cabe antes do evento?) e da duração útil (cabe até o próximo evento?). Enquanto o `sons.py indexa` não guarda esses dois campos (melhoria pendente), meça o pico do candidato antes de usar.
- **Um tipo novo de efeito por vídeo** (som que o canal ainda não usou, ligado ao tema), anotado no fechamento para virar biblioteca (Aprilynne E9).
- Só pasta de licença livre registrada em `sources.md`. Faltou som bom: deixe sem e anote, não force um ruim.
- Separar voz e música de som de arquivo: `pipeline/tools/separa_audio.py` (Demucs). Nunca reaproveitar música ou voz de terceiros.

**Densidade (medida no Vietnã, regra do kit; vale para todo bloco)**
- Filtro global (`dens: true` em `lib/sound.js`) corta só o que **empilha** sobre a ação principal: gesto = sons a < 0,12 s + a **cadeia** (mesmo som repetido até 0,8 s: dominó, rajada, bombardeio ficam inteiros). Impacto fica sempre; gesto comum sai se começar a < 1 s de outro; whoosh de transição só sem outro gesto a 2,5 s. (A 1ª versão, 2,5 s entre sons, cortou 2/3 e o vídeo ficou sem vida.)
- `soundRules` do kit: só a 1ª placa de cada lugar toca plim (mín. 6 s); som contínuo corta 0,3 s depois da troca de lugar; intervalo mínimo por tipo (paper 0,7 · pop 0,45 · tick 0,5 · tock 0,3 · click 0,35 s). `PR` ignora as regras (só em assinatura sonora).
- Os limites de quantidade do `fx_check` (pesados/min, whoosh) são aviso quando a imagem tem a ação. O problema real é efeito fora do contexto da cena.

## Níveis
- **Efeitos:** principal (explosão, veículo) ~2–10 dB sob a voz; a camada de efeitos não fica abaixo da régua de 15 s do estilo (média −35 dB; blocos reprovados tinham −41). `mix_auto.py` tira a faixa da fala dos efeitos (−7 dB em 1 kHz, −8 dB em 2,8 kHz), sobe o grave (+5 dB < 160 Hz), fundo cede 5:1, EQ `highpass 60 Hz, −4 dB 2,8 kHz, −3 dB > 7 kHz`, fundo 0,2–0,3.
- **Música:** filme inteiro: `gap` 25 dB entre voz e música nas janelas de fala, por capítulo, depois do ducking (LUFS igual deixou um capítulo mais presente). Trecho avulso (`mix.sh`): −31 LUFS antes do ducking (`threshold=0.06:ratio=4`) ≈ 23 dB sob a voz (WCAG G56 ≥ 20 dB).
- **Medir o que ele ouve:** efeito−voz por evento, não contagem de eventos. O `mix_auto` imprime `GATE som: N erro(s)`: ler e reportar sempre.

## Música
- Só faixa com licença comercial em `sources.md` (Biblioteca de áudio do YouTube serve; crédito na descrição se pedir).
- Baixar sem janela de salvar: no Studio (navegador do app) a chamada `creator_music/get_tracks` traz `downloadAudioUrl`; leia com `read_network_requests` e baixe com `curl` para `media/<canal>/<video>/musica/`. Registre faixa, artista, `trackId` e licença.
- **Uma faixa (ou trecho bem diferente) por capítulo**, nunca a mesma em capítulos vizinhos. Trecho escolhido por medida: poucos ataques/s e pouca energia entre 300 e 3000 Hz; cruzamento de 2,5 s; ~3 s de silêncio antes da revelação; corte seco no cartão de capítulo. O **crescendo** da faixa cai na virada do ciclo, nunca no meio de uma frase (Aprilynne E8).

## Mixagem
- Trecho avulso: `bash pipeline/audio/mix.sh <voz.wav> <sfx.wav> <mix.wav> [ganho_sfx=0.15]` (normalização linear em duas passadas, −15,6 LUFS, pico ≤ −1,2 dBTP; loudnorm dinâmico distorce a voz). A voz precisa ter a duração do vídeo (`apad=whole_dur=<s>`).
- **Filme em camadas:** o `mix_auto` salva `camadas/{voz,fundo,acoes}.wav` por bloco; o filme sai de `mixagem.json` com `.venv/bin/python pipeline/audio/mixagem.py <mixagem.json>` (música por capítulo, ajustes `{de, ate, camada, db|mudo}` por nome de bloco: "B01", "B01:fim", "B01+2.5"). Pedido de ajuste de som = uma linha no `mixagem.json`. Refazer o som do bloco só quando o efeito em si muda.
- Filme inteiro: o áudio passa uma vez só com limiter sobreamostrado (`aresample=192000,alimiter=limit=0.76,…,aresample=48000`), senão o AAC sobe o pico para −0,8 dBTP.
- Montagem: `ffmpeg -i <raw.mp4> -i <mix.wav> -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart <final.mp4>`.

## Gate: `fx_check`
```bash
.venv/bin/python pipeline/validate/fx_check.py <events.json> <scenes.json> <words.json> --voice <voz.wav> --mix <mix.wav>
```
- `events.json` = `{"events": [{"t", "kind", "reason", "note"}]}` (sai do `render.mjs --sfx <saida.wav>` da base do estilo; no motor de blocos, o `bloco.sh` gera e passa ao `mix_auto.py`); `scenes.json` = `{"scenes": [{"id", "start", "end", "kind": "scene"}]}`; `words.json` = `{"words": [...]}`.
- Voz ≥ 10 dB acima do resto em 95% das janelas de fala (mediana ≥ 16 dB). **F9** fala ≤ 45 s sem respiro ≥ 3,5 s · **F12** respiro começa com evento (−1 a +1,5 s) · **F10** respiro ≥ fala − 18 dB, sem silêncio · **F13** (motor de blocos) toda ação com `ev` soa até 12 dB abaixo da voz: se falhar, suba o ganho ou mova o evento para um vão; som de fundo não leva `ev`.
- **Alto-falante de celular (pendente, Aprilynne E11):** ouvir o mix com graves cortados (`highpass=f=300`) e conferir se a voz segue clara; enquanto o gate não mede isso, fazer a escuta e anotar no relatório do som.
- Opcional: `--asr <roteiro.md>` compara a transcrição do mix com a da voz.

## Pergunta ao usuário
Depois de assistir com som: algum efeito atrapalhou a fala, repetiu ou não combinou com a cena? Qualquer "sim" volta para o mix.
