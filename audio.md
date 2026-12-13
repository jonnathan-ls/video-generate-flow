# Áudio

> Texto recortado literalmente das fontes antigas (repositório e memória), sem reescrita. Cada bloco traz `origem:`. Só os caminhos de código foram trocados pelos novos (`pipeline/…` e `studio/…` → `tools/…`; tabela no `tools.md`). Montado em 2026-12-13.
> Fonte e porquê das regras desta etapa: seção `## Áudio` do `referencias.md` (ler só a sua, com `grep -n "^## "`).

## O que é / quando entra

### Áudio
> origem: .claude/skills/audio/SKILL.md §Áudio

- descrição: Voz (Kokoro pm_santa), tempo por palavra, respiros, efeitos sonoros, música, mixagem e o gate fx_check. Use em qualquer vídeo ou teste que leve narração e som.

### Legenda
> origem: .claude/skills/legenda/SKILL.md §Legenda

- descrição: Gera tempo por palavra e legendas (arquivo .srt para o upload, ou legenda queimada quando pedida). Use depois da voz pronta.

### Legenda queimada (Short, ou filme quando ele pedir)
> origem: .claude/skills/legenda/SKILL.md §Legenda queimada (Short, ou filme quando ele pedir)

```bash
python3 tools/audio/filme_legenda.py <render>/filme.txt <render>/legenda [ID=words.json ...] --evitar=<render>/filme.mp4
python3 tools/audio/sombra_rodape.py sombra_rodape.png   # uma vez por resolução
ffmpeg -i filme.mp4 -i sombra_rodape.png -filter_complex "[0:v][1:v]overlay=0:0,ass=legenda.ass:fontsdir=fonts" -c:v h264_nvenc -preset p5 -cq 19 -c:a copy -movflags +faststart filme_legendado.mp4
```
Gera `legenda.ass` e `legenda.pt-BR.srt` juntos. Medido: 72 s de queima para 11:27 (GPU). `fonts/anton.ttf` ao lado.
- **Estilo aprovado (usuário, 2026-11-23):** Anton 96, caixa alta, frase inteira na tela (até 7 palavras / 34 caracteres), palavra falada em dourado `#f5c542`, as outras creme `#f6f1e6`, **contorno preto suave** (4 px, alfa 40, blur 2), sem sombra, sem mudar tamanho, sem relevo. Centro em y=860 de 1080. Recusados: contorno fino vermelho, sombra, palavra que cresce.
- **Sombra do rodapé (usuário, 2026-11-23):** preto suave nos 38% de baixo, 60% de opacidade na borda indo a 0 no topo da faixa (como o fundo dos controles do player do YouTube). Vai por baixo da legenda e **só existe com legenda queimada** (sem legenda o usuário achou que não fica bom). Nada de vinheta pesada.
- Short no Low-Poly: `LP.makeOverlay(words, labels)`.

### Voz clonada do usuário: o que já foi testado (2026-11-24)
> origem: knowledge/voz-clonagem.md §Voz clonada do usuário: o que já foi testado (2026-11-24)

**Decisão do usuário (2026-11-24):** o vídeo do cemitério usa a voz atual do canal (Kokoro pm_santa). A clonagem fica para outro momento, com uma gravação nova em lugar silencioso, sem erros de leitura.

### project-production-validated
> origem: memória/project-production-validated.md (project)

- descrição: State after the style/sound bake-off (2026-11-19): what the user validated, their audio/FX quality criteria, and the agreed plan to run the whole flow to a scheduled video
User validated the bake-off (styles A flat+Flow, D pure code, B documentary collage; Remotion engine; Kokoro voice; synthesized sound design). Decisions: rotate styles per video as experiment E1 (not pick one), evolve styles over time, test other styles (clay, crochet, whiteboard, paper) later as separate tests, old-kit ideas (collage, prompt styles, Fable approach) reused as styles/protocols. Claude works well for this flow. User wants to SEE the full automated flow up to a scheduled video.

User's audio/FX quality criteria (now R16 + rubrics/sound-fx.md + fx_check.py): every sound/effect motivated by narration or scene, budgeted, never covering the voice; moving things on screen (map routes) need matching sound; voice level steady; silence is a tool. User judges by ear: "excess and mismatch lose retention".

Plan agreed in protocols/production-pipeline.md: slice 1 = a vertical Short through upload→private→scheduling to prove the platform steps; slice 2 = first long video through the full editorial flow; slice 3 = scale. Channel creation (YouTube, "Lacre") needs explicit user permission + login/terms.

**Why:** user's pain was wasted hours without finished videos; they want proof the whole chain works. **How to apply:** build vertical slices; validate by script; never publish without per-video approval (R12). See [[project-visual-quality-bar]], [[feedback-niche-priorities]], [[project-ai-youtube-plan]].

## Especificações (como fazer)

### Voz
> origem: .claude/skills/audio/SKILL.md §Voz

- Kokoro, voz **`pm_santa`**, velocidade **0,88** (decisão do usuário, 2026-11-24; voz clonada só depois de gravação limpa, `knowledge/voz-clonagem.md`):
  `tools/ambientes/principal/bin/python tools/audio/kokoro_tts.py <roteiro.md> <pasta_voz>/ --voice pm_santa --speed 0.88`
- Tempo por palavra (GPU; rode `source tools/env.sh` antes): `tools/ambientes/principal/bin/python tools/audio/align_words.py <roteiro.md> <pasta_voz>/narration.wav <pasta_voz>/words.json`. Se a GPU falhar, o programa para: conserte, nunca rode no processador (usuário, 2026-11-24).
- Número escrito por extenso quando a leitura errar ("dois dias"). Tempos medidos em `knowledge/tempos.md`.
- **Ouvir antes de renderizar e limpar pausas mortas:** ouvir `narration.wav` inteira antes do render, reescrever no `script.md` toda frase em que a voz tropeçar ou soar artificial e cortar microespaços, erros ou silêncios não intencionais (ref: SXN9SMLWLzw 69:56; ZWKxukGWF5U 9:35, 13:18; PIjeg7mAF4g 14:07; DmIvnjYkmn4 2:01).
- **Voz humana gravada + Revisor de Voz (usuário, 2026-12-06):** quando o usuário grava a própria voz, cortar erros e silêncios mortos por tempo de palavra na GPU, aplicar cadeia anti-abafado + `deesser` + `loudnorm`, e rodar revisão frase a frase (pronúncia, picos de sibilância e eco de sala) devolvendo apenas as 1–3 frases que precisam regravação.

### Respiros e capítulos (usuário, 2026-11-28)
> origem: .claude/skills/audio/SKILL.md §Respiros e capítulos (usuário, 2026-11-28)

- **Pausas/respiros:** meio-termo de **`1,5–2,5 s`** sem voz logo **depois** de frases fortes (`3–4 s` apenas em viradas grandes; evitar silêncios longos de 4–6 s; usuário, 2026-11-28); um a cada ~30 s (ref: 9Fwdr-ZSeJQ; knowledge/referencias/externas/ampulheta-primeira-guerra.md). **Nunca pôr respiro longo entre a recompensa de um ciclo e a preparação do próximo:** essa passagem emenda em 1–2 s (ref: SXN9SMLWLzw 66:10). A velocidade da voz está certa (≈ 156 palavras/min falando; Ampulheta 162): o ritmo vem de pausas na medida certa, não de lentidão.
- O respiro **começa com o som do acontecimento** e segue com o fundo do lugar e algo se mexendo; nunca vira silêncio (~10 dB abaixo da fala; ref: 9Fwdr-ZSeJQ; knowledge/referencias/externas/ampulheta-primeira-guerra.md).
- Roteiro marca `[respiro 2 | o que se vê]` (ou `3`–`4` em viradas grandes; usuário, 2026-11-28); o `kokoro_tts.py` insere e grava em `manifest.json`. Voz já gravada: `tools/audio/respiro.py voz.wav words.json saida/ --at "palavra:2.0:nota"`.
- **Capítulos:** cartão só com o nome do capítulo (sem "Parte 1/2/3"), curto (`1,5–2,5 s`), **sem narração do título** — apenas batida/transição sonora curta entrando direto na próxima frase, com corte seco na música (usuário, 2026-11-28; ref: 9Fwdr-ZSeJQ).

### Efeitos
> origem: .claude/skills/audio/SKILL.md §Efeitos

**Onde e qual**
- Todo evento tem `reason` (`word:<palavra>` a ±0,25 s, ou `scene:<ID>@<seg>`); palavra repetida usa `palavra#N`. Pesados caem numa palavra ou imagem forte; tremor/flash só junto de som pesado (ref: 9Fwdr-ZSeJQ; knowledge/referencias/externas/ampulheta-primeira-guerra.md; usuário, 2026-11-19).
- **Ambiente contínuo** em toda tomada, mais baixo, que **troca no corte**; **ações** por cima, com a duração do movimento. Nunca 1 s de silêncio (ref: 9Fwdr-ZSeJQ; usuário, 2026-11-19).

**Timbre: Earshot (padrão desde 2026-11-25; validado no cemitério 15 s, preferido ao sintetizado)**
- O kit decide quando e com que força (eventos + faixas sintetizadas); `tools/audio/earshot_sfx.py <sfx_act.wav> <sfx_bed.wav> <eventos.json>` troca só o timbre: pico do som no instante do evento, nível igual ao do sintetizado. O `bloco.sh` e o `short.sh` já rodam; `SINT=1` mantém o sintetizado (caminho antigo, só para comparar).
- Descrição em inglês: campo `som` no evento (5º parâmetro de `ev()` no kit; ex.: `ev(t,'thud','caixão','word:caixão','a coffin lid slamming shut')`); sem ele, o padrão por tipo. `"som":"sint"` mantém o sintetizado; `som_ganho` ajusta o nível daquele evento.
- **Leito** (som do lugar): `window.__leito = "steady heavy rain on a tarp"` na cena (vai para o JSON) ou `--leito`. Sem leito, o fundo sintetizado fica e o script avisa.
- Cache em `tools/midia/earshot/cache` (refazer o bloco não gera de novo); os originais ficam como `*_sint.wav`. Medido: 20 sons em 43 s na primeira vez, 0,3 s do cache.

**Sincronia e camadas** (ref: W7E7Ln0z6aY; github.com/LeiteZ/fluxo-de-edicao, `etapa-sfx`, MIT)
- **Whoosh:** o **pico** cai na chegada (quando o elemento freia ou a troca acontece), não no começo do movimento. O evento marca a chegada; o som começa antes, pelo tempo até o pico (ref: W7E7Ln0z6aY).
- Impacto: o ataque no quadro do evento. Pop, clique, sino: começam no evento (ref: W7E7Ln0z6aY).
- **Até 3 camadas por evento** (principal + grave nos fortes + um apoio), cada uma numa faixa de frequência diferente; dois sons do mesmo tipo no mesmo instante embolam (ref: W7E7Ln0z6aY).
- **Respiro antes do impacto:** nada de outro som nos ~0,5 s antes de um impacto forte (ref: W7E7Ln0z6aY).
- **Escalada:** o maior impacto do vídeo fica no ápice do gancho; no corpo, nada maior que ele (ref: W7E7Ln0z6aY).
- **Variação:** o mesmo arquivo (ou o mesmo som sintetizado com os mesmos parâmetros) não repete em ~20 s (ref: W7E7Ln0z6aY).
- **Cortes J/L e transições com riser:** usar ambiente ou ação sonora entrando ~0,5 s antes ou continuando após o corte para suavizar saltos de lugar/tempo (ref: PIjeg7mAF4g 12:04); em viradas ou tela dividida, abafar o fundo e usar *riser* (som que sobe) levando ao próximo ponto (ref: knowledge/referencias/externas/ampulheta-primeira-guerra.md).

**Biblioteca (som de arquivo)**
- **Biblioteca fixa do estilo primeiro:** sons que já passaram em bloco aprovado ficam em `tools/midia/biblioteca-sons/<estilo>/` por tipo (stroke, paper, stamp, bell...). Listar: `python3 tools/audio/biblioteca_sons.py busca <estilo> <tipo>`; depois de cada bloco aprovado: `biblioteca_sons.py monta <estilo> <pasta do bloco>`. Som novo só quando não houver equivalente (ref: 81Wyc063P3w, biblioteca de sons).
- Busca por texto (CLAP, GPU; inglês acerta mais): `tools/ambientes/ferramentas/bin/python tools/visao/sons.py busca <pasta> "metal door slam"`; `sons.py nota <som.wav> "<o que a cena pede>"` confere se combina; `sons.py indexa <pasta>` refaz o índice (ref: 5w1MaQHh-xc).
- **Índice por sentimento:** manter índice por sentimento/uso (tensão, virada, reflexão) das músicas e efeitos aprovados (ref: iUNQyMGAx8s 0:57).
- Para escolher, o índice precisa do **tempo até o pico** (cabe antes do evento?) e da duração útil (cabe até o próximo evento?). Enquanto o `sons.py indexa` não guarda esses dois campos (melhoria pendente), meça o pico do candidato antes de usar.
- **Um tipo novo de efeito por vídeo** (som que o canal ainda não usou, ligado ao tema), anotado no fechamento para virar biblioteca (ref: 1S0mNJ9Mskc 16:24, 16:28).
- Separar voz e música de som de arquivo: `tools/visao/separa_audio.py` (Demucs; ref: 5w1MaQHh-xc).

**Densidade**
- Sem excesso nem repetição; o problema real é efeito fora do contexto da cena (usuário, 2026-11-19).

### Níveis
> origem: .claude/skills/audio/SKILL.md §Níveis

- **Fundo no respiro:** ~10 dB abaixo da fala, sem silêncio total (ref: 9Fwdr-ZSeJQ; knowledge/referencias/externas/ampulheta-primeira-guerra.md).
- **Música sob fala:** manter a voz claramente inteligível (usuário, 2026-11-19).
- **Medir o que ele ouve:** efeito−voz por evento, não contagem de eventos. O `mix_auto` imprime `GATE som: N erro(s)`: ler e reportar (usuário, 2026-11-28).

### Música
> origem: .claude/skills/audio/SKILL.md §Música

- Baixar da Biblioteca de áudio do YouTube sem janela de salvar: no Studio (navegador do app) a chamada `creator_music/get_tracks` traz `downloadAudioUrl`; leia com `read_network_requests` e baixe com `curl` para `media/<video>/<video>/musica/`. Registre faixa, artista e `trackId`.
- **Música por emoção e transições:** escolher cada faixa primeiro pela emoção da seção, uma faixa (ou trecho bem diferente) por capítulo, nunca a mesma em capítulos vizinhos, e trocar de faixa para quebrar trechos repetitivos; alinhar crescendos e viradas de batida/stings às transições e viradas de ciclo, nunca no meio de uma frase; corte seco no cartão de capítulo; no desfecho, escolher faixa dedicada ao peso emocional final (ref: PIjeg7mAF4g 19:07; iUNQyMGAx8s 0:42, 1:20; o4yf_v6vBDA 9:51; 1S0mNJ9Mskc 12:26, 12:39; 4wMc7C1vVeo 23:37; 9Fwdr-ZSeJQ).

### Mixagem
> origem: .claude/skills/audio/SKILL.md §Mixagem

- Trecho avulso: `bash tools/audio/mix.sh <voz.wav> <sfx.wav> <mix.wav> [ganho_sfx=0.15]` (normalização linear em duas passadas, −15,6 LUFS, teto −1,2 dBTP; loudnorm dinâmico distorce a voz). A voz precisa ter a duração do vídeo (`apad=whole_dur=<s>`).
- **Filme em camadas:** o `mix_auto` salva `camadas/{voz,fundo,acoes}.wav` por bloco; o filme sai de `mixagem.json` com `tools/ambientes/principal/bin/python tools/audio/mixagem.py <mixagem.json>` (música por capítulo, ajustes `{de, ate, camada, db|mudo}` por nome de bloco: "B01", "B01:fim", "B01+2.5"). Pedido de ajuste de som = uma linha no `mixagem.json`. Refazer o som do bloco só quando o efeito em si muda.
- Filme inteiro: o áudio passa uma vez só com limiter sobreamostrado (`aresample=192000,alimiter=limit=0.76,…,aresample=48000`), senão o AAC sobe o pico para −0,8 dBTP.
- Montagem: `ffmpeg -i <raw.mp4> -i <mix.wav> -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart <final.mp4>`.

### Pergunta ao usuário
> origem: .claude/skills/audio/SKILL.md §Pergunta ao usuário

Depois de assistir com som: algum efeito atrapalhou a fala, repetiu ou não combinou com a cena? Qualquer "sim" volta para o mix.

### Padrão
> origem: .claude/skills/legenda/SKILL.md §Padrão

- **Vídeo longo:** só o arquivo `.srt` no upload, **sem legenda queimada e sem sombra** (usuário, 2026-11-23, filme final do Vietnã). Queimar só se ele pedir.
- **Short vertical:** legenda queimada, curta e no tempo da palavra (usuário, 2026-11-23).

### Tempo por palavra
> origem: .claude/skills/legenda/SKILL.md §Tempo por palavra

```bash
source tools/env.sh
tools/ambientes/principal/bin/python tools/audio/align_words.py <roteiro.md> <narration.wav> <words.json>
```
O alinhamento parte do **texto do roteiro**, não da transcrição: nome próprio e número saem certos. Roda na GPU; tempo em `knowledge/tempos.md`.
Confira: `tools/ambientes/principal/bin/python tools/travas/transcript_check.py` (narração = roteiro) quando houver dúvida.
Alternativa com alinhamento forçado (WhisperX, GPU), mesmo `words.json`: `tools/ambientes/ferramentas/bin/python tools/visao/palavras_wx.py <roteiro.md> <narration.wav> <words.json>`. Difere do padrão em mediana 0,04 s (Short 2 do Vietnã, 2026-11-24); ainda sem prova de que acerta mais: só troca o padrão com um teste de sincronia aprovado pelo usuário (`tools/visao/README.md`).

### Arquivo `.srt` a partir de `words.json`
> origem: .claude/skills/legenda/SKILL.md §Arquivo `.srt` a partir de `words.json`

- Texto igual ao roteiro (com acento e pontuação). Número como o roteiro escreveu.
- Grave como `<pasta-do-vídeo>/legenda.pt-BR.srt` (UTF-8).

### Consentimento
> origem: knowledge/voz-clonagem.md §Consentimento

- **Dono da voz:** o próprio usuário, dono do canal.
- **Gravação:** `tools/midia/voz-usuario/gravacao-2026-11-24b.mp3`. Tem 6 min com erros de leitura e som de fundo. O arquivo `gravacao-2026-11-24.mp3` está mudo, porque foi gravado da tela.
- **Palavras do usuário no chat:** "eu até gravei meu áudio para ser utilizado como uma clonagem de voz" e "clonagem pelo roteiro V3. Pode fazer os dois".
- **Uso permitido:** narração dos vídeos do canal (usuário, 2026-11-24).

### Medições (amostra de ~1 min, GPU RTX 3060)
> origem: knowledge/voz-clonagem.md §Medições (amostra de ~1 min, GPU RTX 3060)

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

### Para a próxima tentativa
> origem: knowledge/voz-clonagem.md §Para a próxima tentativa

1. O usuário grava de 20 a 30 s de fala fluente, num lugar silencioso, num tom de documentário. Não precisa ler o roteiro inteiro.
2. Usar o V3 pt-br, comparar com o pm_santa no mesmo texto e medir com a tabela acima.

## Regras

### Som
> origem: knowledge/regras.md §Regras › Som

10. Som com motivo na tela, no tempo da imagem; voz sempre clara. Excesso, repetição e som fora da cena derrubam a atenção (usuário, 2026-11-19).
11. Movimento relevante (linha de mapa, navio cruzando) tem som baixo com a duração do movimento; cena sem esse som soa vazia (usuário, 2026-11-19).
12. **Capítulos:** cartão só com o nome do capítulo (sem "Parte 1/2/3"), curto (`1,5–2,5 s`), **sem narração do título** — apenas batida/transição sonora curta entrando direto na próxima frase (usuário, 2026-11-28).
13. **Pausas/respiros:** meio-termo de `1,5–2,5 s` após frases fortes (`3–4 s` apenas em viradas grandes; evitar silêncios longos de 4–6 s que quebram retenção) (usuário, 2026-11-28).

### Princípio
> origem: .claude/skills/audio/SKILL.md §Princípio

**Antes de começar:** na etapa de voz, ler `script.md` aprovado e `mapa.md` (respiros e palavras-gatilho); na etapa de som, ler `mapa.md`, `script.md`, `words.json`, `sources.md`, a emoção dominante de `packaging.md` e ouvir a `1ª parte` aprovada como régua sonora nos demais blocos (usuário, 2026-11-22, 2026-12-04, 2026-12-05). Dar o maior capricho ao som e mixagem da 1ª parte primeiro (ref: SXN9SMLWLzw 77:42; TOHQXdCAo5k 9:41).
**A cena soa viva.** Tudo o que se vê e se mexe tem som no tempo da imagem (mar, vento, rotor, motor, passos, multidão, bandeira, sino, tiro, impacto, porta, papel). O som vem do kit do estilo (`lib/sound.js` da base). Duas coisas não mudam: a **voz sempre se entende** e **nada fora de sincronia** (som sem imagem, ou imagem com som atrasado, o usuário reprova) (usuário, 2026-11-19).

### feedback-measure-what-he-hears
> origem: memória/feedback-measure-what-he-hears.md (feedback)

- descrição: After any audio change, measure the perceptual result (effect vs voice dB per event, gates) before presenting; counting events is not a review
After a sound change, check what the viewer hears, not just the proxy I changed. On 2026-11-23 I cut effects with a density filter and reported "320 → 122 effects". The user then found key effects missing (dominoes, bombing) and, later, explosions, helicopters, tanks, ships and cars barely audible. His words: "não parece que foi feita uma revisão".

The measurements showed two things. The effects were already 11–21 dB under the voice. The mix's own audibility gate (F13) was failing silently, because bloco.sh did not surface it.

**Why:** a proxy metric (event count) hid the real regression, and gate output that nobody reads is not a review.

**How to apply:**
- After any audio change, measure effect−voice dB at each key event (explosion, vehicle, ship) and read the `GATE som` line from every block.
- Report gate failures plainly, and spot-check the moments the user cares about before sending.
- Thin effects by event and chain, never sound by sound.

Related: [[feedback-collage-fx-quality]], [[project-production-validated]], [[feedback-iterate-until-done]].

## Travas

### Gate: `fx_check`
> origem: .claude/skills/audio/SKILL.md §Gate: `fx_check`

```bash
tools/ambientes/principal/bin/python tools/travas/fx_check.py <events.json> <scenes.json> <words.json> --voice <voz.wav> --mix <mix.wav>
```
- `events.json` = `{"events": [{"t", "kind", "reason", "note"}]}` (sai do `render.mjs --sfx <saida.wav>` da base do estilo; no motor de blocos, o `bloco.sh` gera e passa ao `mix_auto.py`); `scenes.json` = `{"scenes": [{"id", "start", "end", "kind": "scene"}]}`; `words.json` = `{"words": [...]}`.
- O `fx_check.py` confere voz inteligível, respiro audível com evento na entrada e ações audíveis; reportar PASS/FAIL por item.
- **Alto-falante de celular:** ouvir o mix com graves cortados (`highpass=f=300`) fora dos fones e conferir se a voz segue clara, anotando no relatório do som (ref: PIjeg7mAF4g 22:41).
- Opcional: `--asr <roteiro.md>` compara a transcrição do mix com a da voz.

## Ferramentas desta etapa

### Ferramenta
> origem: knowledge/voz-clonagem.md §Ferramenta

- **Chatterbox Multilingual (Resemble AI).** Toda saída leva a marca d'água inaudível Perth.
- O README de https://github.com/resemble-ai/chatterbox diz que o projeto foi aposentado em agosto de 2026 e não recebe mais manutenção.
- **Versão melhor para nós:** o ajuste V3 para português do Brasil, `ResembleAI/Chatterbox-Multilingual-pt-br`. O pacote do PyPI (0.1.7) não carrega o V3; é preciso instalar do GitHub.
- **Pasta do modelo:**
  - `t3_pt_br.safetensors`
  - `s3gen_v3.pt`, renomeado para `s3gen.pt`
  - `grapheme_mtl_merged_expanded_v1.json`
  - `ve.pt` e `conds.pt`, que vêm de `ResembleAI/chatterbox`
- **Carregamento:** `ChatterboxMultilingualTTS.from_local(pasta, "cuda", t3_model="t3_pt_br.safetensors")`, com `S3Gen.load_state_dict(strict=False)`. O `s3gen_v3` não traz dois buffers (`_mel_filters`, `window`), e o próprio código marca os dois como ignoráveis.
- **Correções do ambiente:**
  - Usar Python 3.11 num ambiente separado.
  - Instalar `setuptools<81`. Sem ele, a marca d'água não carrega e aparece o erro `'NoneType' object is not callable`.

### Scripts desta etapa (descrição tirada do cabeçalho de cada um; detalhe no `tools.md`)

- `tools/audio/biblioteca_sons.py` — Biblioteca fixa de sons da marca, montada só com sons de blocos JÁ APROVADOS pelo revisor.
- `tools/audio/earshot_sfx.py` — Troca os efeitos sintetizados do kit pelos do Earshot (padrão do canal desde 2026-11-25; validado no cemitério 15 s).
- `tools/audio/mix.sh` — mix.sh <voz.wav> <sfx.wav> <saida.wav> [ganho_sfx] [limiar] [razão] [lufs] [tpk] [prof_ducking]
- `tools/audio/mix_auto.py` — Mix automático voz + fundo + ações (faixas do kit: sfx_bed.wav e sfx_act.wav, de `render.mjs --sfx`).
- `tools/audio/mixagem.py` — Mixagem do filme em camadas: muda música e volume de efeitos sem refazer imagem nem som dos blocos.
- `tools/audio/music_map.py` — Põe música por parte do vídeo, seguindo um mapa JSON (ver skill audio).
- `tools/audio/respiro.py` — Insere respiros (silêncio de voz) numa narração já gravada e desloca o words.json.
- `tools/audio/kokoro_tts.py` — Narração PT-BR com Kokoro (kokoro-onnx, pesos Apache-2.0).
- `tools/audio/align_words.py` — Tempos por palavra da narração (faster-whisper, MIT) → words.json.
- `tools/audio/filme_legenda.py` — Legenda do filme inteiro a partir do words.json de cada parte.
- `tools/audio/sombra_rodape.py` — Gera a sombra suave do rodapé (PNG com transparência) que vai por baixo da legenda.
- `tools/audio/thumb_texto.py` — Põe o título da thumbnail sobre a imagem (Anton, terço esquerdo, contorno preto suave como a legenda aprovada).

## Fontes do texto

- .claude/skills/audio/SKILL.md §Áudio
- .claude/skills/legenda/SKILL.md §Legenda
- .claude/skills/legenda/SKILL.md §Legenda queimada (Short, ou filme quando ele pedir)
- knowledge/voz-clonagem.md §Voz clonada do usuário: o que já foi testado (2026-11-24)
- memória/project-production-validated.md (project)
- .claude/skills/audio/SKILL.md §Voz
- .claude/skills/audio/SKILL.md §Respiros e capítulos (usuário, 2026-11-28)
- .claude/skills/audio/SKILL.md §Efeitos
- .claude/skills/audio/SKILL.md §Níveis
- .claude/skills/audio/SKILL.md §Música
- .claude/skills/audio/SKILL.md §Mixagem
- .claude/skills/audio/SKILL.md §Pergunta ao usuário
- .claude/skills/legenda/SKILL.md §Padrão
- .claude/skills/legenda/SKILL.md §Tempo por palavra
- .claude/skills/legenda/SKILL.md §Arquivo `.srt` a partir de `words.json`
- knowledge/voz-clonagem.md §Consentimento
- knowledge/voz-clonagem.md §Medições (amostra de ~1 min, GPU RTX 3060)
- knowledge/voz-clonagem.md §Para a próxima tentativa
- knowledge/regras.md §Regras › Som
- .claude/skills/audio/SKILL.md §Princípio
- memória/feedback-measure-what-he-hears.md (feedback)
- .claude/skills/audio/SKILL.md §Gate: `fx_check`
- knowledge/voz-clonagem.md §Ferramenta
