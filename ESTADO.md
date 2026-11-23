# Estado para retomar (2026-11-22, 23:45)

Leia `CLAUDE.md`. Histórico antigo (protocolos, colagem, orchestra, motor `studio/lowpoly`) está em `_arquivo/`: não usar.

## Como produzimos agora
- Estilos aprovados em `studio/estilos/<estilo>/`: `prompt.md` (prompt inteiro), `base/` (código do 15 s aprovado), `README.md`. Skills de estilo só apontam para lá.
- Régua do Vietnã Low-Poly: gancho 15 s (`media/catalogo/15s/ps_lowpoly.mp4`) + âncora 60 s (`lab/vietna-ancora-v2/`, nota 9 na imagem, som v2 por objeto; vídeo em `media/pt-br-historia/vietna/render_v2/ANC.mp4`, também no catálogo 60 s).
- Sons por objeto: `lab/vietna-ancora-v2/SOM.md`. Mix: `mix.sh voz_lim.wav sfx.wav mix.wav 0.5 0.002 16`.
- Página de produção ao vivo: http://localhost:8780/producao.html (config `catalogo` do navegador do app; `media/catalogo/producao` → `render_v2/`).

## Correção pendente (primeira coisa ao retomar)
A âncora e os blocos foram feitos em `lab/` por erro meu: `lab/` é só teste. Assim que a sessão de B01/B02 terminar, mover
`lab/vietna-ancora-v2/` → `channels/pt-br-historia/videos/2026-11-19-guerra-do-vietna/cenas/ANC/` e `lab/vietna-blocos/<ID>/` → `.../cenas/<ID>/`
(`git mv`, corrigir caminhos em ESTADO, SOM.md, RENDER.md, galeria.py, memória). Pesado (out/, vendor/) continua fora do git. Blocos novos já nascem em `cenas/`.

## Referência nova (2026-11-23): Ampulheta 1ª Guerra, som e ritmo
Análise em `knowledge/referencias/externas/ampulheta-primeira-guerra.md` (linha do tempo em `media/reference/ref-9Fwdr/linha_do_tempo.png`).
O que falta na nossa produção: **respiros de 4–6 s sem voz depois de cada acontecimento** (a âncora não tem nenhum), fundo contínuo por lugar (a velocidade da voz já é igual: 156 contra 162 palavras/min falando), vinheta do canal e cartão de capítulo. 
**Aplicado no fluxo (2026-11-23):** marca `[respiro N | nota]` no roteiro (`kokoro_tts.py`, `align_words.py`), `pipeline/audio/respiro.py` para voz já gravada,
gates F9/F10/F12 no `fx_check` (F2–F5 viraram aviso), skills `audio`, `roteiro`, `video-structure`, `estilo-lowpoly` (relógio `CLK`).
**B01 com respiros:** `lab/vietna-blocos/B01/out/resp/` (72,5 s; R1 13,8–18,3 s usina desaba, R2 51,6–56,6 s bandeira do Viet Minh). Mix com som a 0,4; gates aprovados.
Vídeo de teste `B01_respiros.mp4` para a nota do usuário. Falta: vinheta do canal e cartão de capítulo (itens novos do fluxo); fumaça cinza de Dien Bien Phu parece pedra.

## Vídeo do Vietnã: blocos
- Plano de blocos (parágrafos e tempos de voz `voz12b/`): `lab/vietna-lowpoly/medicao.md` (B01–B08).
- **B01 e B02:** em produção na sessão "blocos B01 e B02" (código + som + quadros, sem render final). Andamento e próximo passo em `lab/vietna-blocos/medicao.md`; pastas `lab/vietna-blocos/<ID>/`.
- **B03–B08:** não começados. Mesmo brief do B01/B02: copiar `lab/vietna-ancora-v2/` para `lab/vietna-blocos/<ID>/`, `direcao.md` → cena → som → quadros em `render_v2/stills/<ID>/` → mix + fx_check, `RENDER.md` pronto. 2 blocos por sessão.
- **Antes de B03:** fazer um script que automatize a parte mecânica por bloco (cortar voz/palavras, copiar base, quadros, sfx, mix, gates, copiar para a página), para gastar menos limite. Edições pequenas e exatas podem ir ao Gemini CLI (Flash) ou OpenCode com ordem exata do Opus.
- **Render final:** só com o ok do usuário (~2,5 min de GPU por minuto de vídeo; o céu azul novo só aparece no render). A âncora também precisa ser re-renderizada (céu).
- Depois: ponte gancho → âncora ("Foi assim que a guerra acabou. Mas esta história começa quase dez anos antes."), montar o filme, legenda `.srt` (queimada só se o usuário pedir).

## Pendências antes de publicar
- Fact-check do `script_12min.md` contra `sources.md` (não feito).
- Thumbnail e título já aprovados (`packaging.md`). Upload privado + `approval.md`.

## Limite de uso
Plano Pro: a janela de 5 h estava em 94% às 23:40; renova às 02:00. A âncora + som gastaram ~14% cada sessão.
