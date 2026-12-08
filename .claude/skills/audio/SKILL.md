---
name: audio
description: Voz (Kokoro pm_santa), tempo por palavra, respiros, efeitos sonoros, música, mixagem e o gate fx_check. Use em qualquer vídeo ou teste que leve narração e som.
---
# Áudio

## Princípio
**Antes de começar:** na etapa de voz, ler `script.md` aprovado e `mapa.md` (respiros e palavras-gatilho); na etapa de som, ler `mapa.md`, `script.md`, `words.json`, `sources.md`, a emoção dominante de `packaging.md` e ouvir a `1ª parte` aprovada como régua sonora nos demais blocos (usuário, 2026-11-22, 2026-12-04, 2026-12-05). Dar o maior capricho ao som e mixagem da 1ª parte primeiro (ref: SXN9SMLWLzw 77:42; TOHQXdCAo5k 9:41).
**A cena soa viva.** Tudo o que se vê e se mexe tem som no tempo da imagem (mar, vento, rotor, motor, passos, multidão, bandeira, sino, tiro, impacto, porta, papel). O som vem do kit do estilo (`lib/sound.js` da base). Duas coisas não mudam: a **voz sempre se entende** e **nada fora de sincronia** (som sem imagem, ou imagem com som atrasado, o usuário reprova) (usuário, 2026-11-19).

## Voz
- Kokoro, voz **`pm_santa`**, velocidade **0,88** (decisão do usuário, 2026-11-24; voz clonada só depois de gravação limpa, `knowledge/voz-clonagem.md`):
  `.venv/bin/python pipeline/tts/kokoro_tts.py <roteiro.md> <pasta_voz>/ --voice pm_santa --speed 0.88`
- Tempo por palavra (GPU; rode `source pipeline/env.sh` antes): `.venv/bin/python pipeline/captions/align_words.py <roteiro.md> <pasta_voz>/narration.wav <pasta_voz>/words.json`. Se a GPU falhar, o programa para: conserte, nunca rode no processador (usuário, 2026-11-24).
- Número escrito por extenso quando a leitura errar ("dois dias"). Tempos medidos em `knowledge/tempos.md`.
- **Ouvir antes de renderizar e limpar pausas mortas:** ouvir `narration.wav` inteira antes do render, reescrever no `script.md` toda frase em que a voz tropeçar ou soar artificial e cortar microespaços, erros ou silêncios não intencionais (ref: SXN9SMLWLzw 69:56; ZWKxukGWF5U 9:35, 13:18; PIjeg7mAF4g 14:07; DmIvnjYkmn4 2:01).
- **Voz humana gravada + Revisor de Voz (usuário, 2026-12-06):** quando o usuário grava a própria voz, cortar erros e silêncios mortos por tempo de palavra na GPU, aplicar cadeia anti-abafado + `deesser` + `loudnorm`, e rodar revisão frase a frase (pronúncia, picos de sibilância e eco de sala) devolvendo apenas as 1–3 frases que precisam regravação.

## Respiros e capítulos (usuário, 2026-11-28)
- **Pausas/respiros:** meio-termo de **`1,5–2,5 s`** sem voz logo **depois** de frases fortes (`3–4 s` apenas em viradas grandes; evitar silêncios longos de 4–6 s; usuário, 2026-11-28); um a cada ~30 s (ref: 9Fwdr-ZSeJQ; knowledge/referencias/externas/ampulheta-primeira-guerra.md). **Nunca pôr respiro longo entre a recompensa de um ciclo e a preparação do próximo:** essa passagem emenda em 1–2 s (ref: SXN9SMLWLzw 66:10). A velocidade da voz está certa (≈ 156 palavras/min falando; Ampulheta 162): o ritmo vem de pausas na medida certa, não de lentidão.
- O respiro **começa com o som do acontecimento** e segue com o fundo do lugar e algo se mexendo; nunca vira silêncio (~10 dB abaixo da fala; ref: 9Fwdr-ZSeJQ; knowledge/referencias/externas/ampulheta-primeira-guerra.md).
- Roteiro marca `[respiro 2 | o que se vê]` (ou `3`–`4` em viradas grandes; usuário, 2026-11-28); o `kokoro_tts.py` insere e grava em `manifest.json`. Voz já gravada: `pipeline/audio/respiro.py voz.wav words.json saida/ --at "palavra:2.0:nota"`.
- **Capítulos:** cartão só com o nome do capítulo (sem "Parte 1/2/3"), curto (`1,5–2,5 s`), **sem narração do título** — apenas batida/transição sonora curta entrando direto na próxima frase, com corte seco na música (usuário, 2026-11-28; ref: 9Fwdr-ZSeJQ).

## Efeitos
**Onde e qual**
- Todo evento tem `reason` (`word:<palavra>` a ±0,25 s, ou `scene:<ID>@<seg>`); palavra repetida usa `palavra#N`. Pesados caem numa palavra ou imagem forte; tremor/flash só junto de som pesado (ref: 9Fwdr-ZSeJQ; knowledge/referencias/externas/ampulheta-primeira-guerra.md; usuário, 2026-11-19).
- **Ambiente contínuo** em toda tomada, mais baixo, que **troca no corte**; **ações** por cima, com a duração do movimento. Nunca 1 s de silêncio (ref: 9Fwdr-ZSeJQ; usuário, 2026-11-19).

**Timbre: Earshot (padrão desde 2026-11-25; validado no cemitério 15 s, preferido ao sintetizado)**
- O kit decide quando e com que força (eventos + faixas sintetizadas); `pipeline/audio/earshot_sfx.py <sfx_act.wav> <sfx_bed.wav> <eventos.json>` troca só o timbre: pico do som no instante do evento, nível igual ao do sintetizado. O `bloco.sh` e o `short.sh` já rodam; `SINT=1` mantém o sintetizado (caminho antigo, só para comparar).
- Descrição em inglês: campo `som` no evento (5º parâmetro de `ev()` no kit; ex.: `ev(t,'thud','caixão','word:caixão','a coffin lid slamming shut')`); sem ele, o padrão por tipo. `"som":"sint"` mantém o sintetizado; `som_ganho` ajusta o nível daquele evento.
- **Leito** (som do lugar): `window.__leito = "steady heavy rain on a tarp"` na cena (vai para o JSON) ou `--leito`. Sem leito, o fundo sintetizado fica e o script avisa.
- Cache em `media/earshot/cache` (refazer o bloco não gera de novo); os originais ficam como `*_sint.wav`. Medido: 20 sons em 43 s na primeira vez, 0,3 s do cache.

**Sincronia e camadas** (ref: W7E7Ln0z6aY; github.com/LeiteZ/fluxo-de-edicao, `etapa-sfx`, MIT)
- **Whoosh:** o **pico** cai na chegada (quando o elemento freia ou a troca acontece), não no começo do movimento. O evento marca a chegada; o som começa antes, pelo tempo até o pico (ref: W7E7Ln0z6aY).
- Impacto: o ataque no quadro do evento. Pop, clique, sino: começam no evento (ref: W7E7Ln0z6aY).
- **Até 3 camadas por evento** (principal + grave nos fortes + um apoio), cada uma numa faixa de frequência diferente; dois sons do mesmo tipo no mesmo instante embolam (ref: W7E7Ln0z6aY).
- **Respiro antes do impacto:** nada de outro som nos ~0,5 s antes de um impacto forte (ref: W7E7Ln0z6aY).
- **Escalada:** o maior impacto do vídeo fica no ápice do gancho; no corpo, nada maior que ele (ref: W7E7Ln0z6aY).
- **Variação:** o mesmo arquivo (ou o mesmo som sintetizado com os mesmos parâmetros) não repete em ~20 s (ref: W7E7Ln0z6aY).
- **Cortes J/L e transições com riser:** usar ambiente ou ação sonora entrando ~0,5 s antes ou continuando após o corte para suavizar saltos de lugar/tempo (ref: PIjeg7mAF4g 12:04); em viradas ou tela dividida, abafar o fundo e usar *riser* (som que sobe) levando ao próximo ponto (ref: knowledge/referencias/externas/ampulheta-primeira-guerra.md).

**Biblioteca (som de arquivo)**
- **Biblioteca fixa do estilo primeiro:** sons que já passaram em bloco aprovado ficam em `media/biblioteca-sons/<estilo>/` por tipo (stroke, paper, stamp, bell...). Listar: `python3 pipeline/audio/biblioteca_sons.py busca <estilo> <tipo>`; depois de cada bloco aprovado: `biblioteca_sons.py monta <estilo> <pasta do bloco>`. Som novo só quando não houver equivalente (ref: 81Wyc063P3w, biblioteca de sons).
- Busca por texto (CLAP, GPU; inglês acerta mais): `.venv-ferramentas/bin/python pipeline/tools/sons.py busca <pasta> "metal door slam"`; `sons.py nota <som.wav> "<o que a cena pede>"` confere se combina; `sons.py indexa <pasta>` refaz o índice (ref: 5w1MaQHh-xc).
- **Índice por sentimento:** manter índice por sentimento/uso (tensão, virada, reflexão) das músicas e efeitos aprovados (ref: iUNQyMGAx8s 0:57).
- Para escolher, o índice precisa do **tempo até o pico** (cabe antes do evento?) e da duração útil (cabe até o próximo evento?). Enquanto o `sons.py indexa` não guarda esses dois campos (melhoria pendente), meça o pico do candidato antes de usar.
- **Um tipo novo de efeito por vídeo** (som que o canal ainda não usou, ligado ao tema), anotado no fechamento para virar biblioteca (ref: 1S0mNJ9Mskc 16:24, 16:28).
- Separar voz e música de som de arquivo: `pipeline/tools/separa_audio.py` (Demucs; ref: 5w1MaQHh-xc).

**Densidade**
- Sem excesso nem repetição; o problema real é efeito fora do contexto da cena (usuário, 2026-11-19).

## Níveis
- **Fundo no respiro:** ~10 dB abaixo da fala, sem silêncio total (ref: 9Fwdr-ZSeJQ; knowledge/referencias/externas/ampulheta-primeira-guerra.md).
- **Música sob fala:** manter a voz claramente inteligível (usuário, 2026-11-19).
- **Medir o que ele ouve:** efeito−voz por evento, não contagem de eventos. O `mix_auto` imprime `GATE som: N erro(s)`: ler e reportar (usuário, 2026-11-28).

## Música
- Baixar da Biblioteca de áudio do YouTube sem janela de salvar: no Studio (navegador do app) a chamada `creator_music/get_tracks` traz `downloadAudioUrl`; leia com `read_network_requests` e baixe com `curl` para `media/<video>/<video>/musica/`. Registre faixa, artista e `trackId`.
- **Música por emoção e transições:** escolher cada faixa primeiro pela emoção da seção, uma faixa (ou trecho bem diferente) por capítulo, nunca a mesma em capítulos vizinhos, e trocar de faixa para quebrar trechos repetitivos; alinhar crescendos e viradas de batida/stings às transições e viradas de ciclo, nunca no meio de uma frase; corte seco no cartão de capítulo; no desfecho, escolher faixa dedicada ao peso emocional final (ref: PIjeg7mAF4g 19:07; iUNQyMGAx8s 0:42, 1:20; o4yf_v6vBDA 9:51; 1S0mNJ9Mskc 12:26, 12:39; 4wMc7C1vVeo 23:37; 9Fwdr-ZSeJQ).

## Mixagem
- Trecho avulso: `bash pipeline/audio/mix.sh <voz.wav> <sfx.wav> <mix.wav> [ganho_sfx=0.15]` (normalização linear em duas passadas, −15,6 LUFS, teto −1,2 dBTP; loudnorm dinâmico distorce a voz). A voz precisa ter a duração do vídeo (`apad=whole_dur=<s>`).
- **Filme em camadas:** o `mix_auto` salva `camadas/{voz,fundo,acoes}.wav` por bloco; o filme sai de `mixagem.json` com `.venv/bin/python pipeline/audio/mixagem.py <mixagem.json>` (música por capítulo, ajustes `{de, ate, camada, db|mudo}` por nome de bloco: "B01", "B01:fim", "B01+2.5"). Pedido de ajuste de som = uma linha no `mixagem.json`. Refazer o som do bloco só quando o efeito em si muda.
- Filme inteiro: o áudio passa uma vez só com limiter sobreamostrado (`aresample=192000,alimiter=limit=0.76,…,aresample=48000`), senão o AAC sobe o pico para −0,8 dBTP.
- Montagem: `ffmpeg -i <raw.mp4> -i <mix.wav> -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart <final.mp4>`.

## Gate: `fx_check`
```bash
.venv/bin/python pipeline/validate/fx_check.py <events.json> <scenes.json> <words.json> --voice <voz.wav> --mix <mix.wav>
```
- `events.json` = `{"events": [{"t", "kind", "reason", "note"}]}` (sai do `render.mjs --sfx <saida.wav>` da base do estilo; no motor de blocos, o `bloco.sh` gera e passa ao `mix_auto.py`); `scenes.json` = `{"scenes": [{"id", "start", "end", "kind": "scene"}]}`; `words.json` = `{"words": [...]}`.
- O `fx_check.py` confere voz inteligível, respiro audível com evento na entrada e ações audíveis; reportar PASS/FAIL por item.
- **Alto-falante de celular:** ouvir o mix com graves cortados (`highpass=f=300`) fora dos fones e conferir se a voz segue clara, anotando no relatório do som (ref: PIjeg7mAF4g 22:41).
- Opcional: `--asr <roteiro.md>` compara a transcrição do mix com a da voz.

## Pergunta ao usuário
Depois de assistir com som: algum efeito atrapalhou a fala, repetiu ou não combinou com a cena? Qualquer "sim" volta para o mix.
