# ESTADO do Vietnã (histórico, tirado do ESTADO.md em 2026-11-24)

Os caminhos `render_v2/` e `blocos/` não existem mais (limpeza de 2026-11-24). Entrega em `media/pt-br-historia/vietna/final/`.

Leia `CLAUDE.md`. Histórico antigo (protocolos, colagem, orchestra, motor `studio/lowpoly`) está em `_arquivo/`: não usar.

## Vídeo do Vietnã (Low-Poly): produção completa renderizada
- Filme montado: `media/pt-br-historia/vietna/render_v2/filme.mp4` = gancho (`GAN`, 15 s) + ponte `PNT` + **vinheta `VIN` (7,5 s, logo do Lacre)** + âncora `ANC` + `B01`…`B08` + 4 cartões de capítulo (`CP1` antes do B01, `CP2` antes do B04, `CP3` antes do B06, `CP4` antes do B08) = 11:47. Ordem em `render_v2/filme.txt` (a versão sem cartões ficou em `filme.sem_cartoes.txt`). Cada parte também está solta em `render_v2/` e na página http://localhost:8780/producao.html (na rede local: http://192.168.15.10:8780/producao.html, depois de `sudo ufw allow from 192.168.15.0/24 to any port 8780 proto tcp`).
- Nota do usuário: vídeo 9, áudio 9. Áudio corrigido sem refazer imagem (2026-11-23): plims 166 → 54, sons contínuos cortam na troca de lugar, fundo 0,5 → 0,2/0,3 com EQ nos efeitos. F13 ainda acusa ações baixas em vários blocos (já acusava antes; o ouvido do usuário manda).
- **Filme final:** `render_v2/filme_final.mp4` (11:47, com os 4 cartões de capítulo). **Sem legenda queimada e sem sombra** (decisão do usuário 2026-11-23; a legenda vai como `.srt` no upload). Música por capítulo (`mixagem.json`, 25 dB sob a voz). Efeitos: filtro de densidade que mantém cadeias (dominós, bombardeio) e só corta o que empilha: 320 → 241. **Nível dos efeitos corrigido** (2026-11-23): efeitos principais ficam 2–7 dB abaixo da voz (antes 11–29 dB), F13 154/172 audíveis; o que ainda falha são sons pequenos (pop, ding, bandeira) e respirações que já falhavam antes. **Mixagem em camadas** (2026-11-23): o filme agora sai de `mixagem.json` (`pipeline/audio/mixagem.py`, 85 s, sem render): música diferente por capítulo, sem repetir em vizinhos, e nível igual pela voz (25 dB abaixo em cada capítulo). Ajuste de som = editar uma linha do `mixagem.json`. Capítulos na descrição (10, de 0:00 a 10:09) batem com as partes; a legenda `.srt` foi refeita com os cartões (texto igual, tempos deslocados 0/5/10/15/20 s). A música no `mixagem.json` agora é marcada por nome de bloco, e entra e sai seca nos cartões. Título: "Guerra do Vietnã: o que o Brasil respondeu aos EUA?" (aprovado). render_check PASS.
- **Agendado** (2026-11-23): vídeo 4pRRuWLEJVQ programado para **24/11/2026 09:00 Brasília**, conferido no Studio. Falta: tornar pública a playlist "Grandes temas do mundo" (aguarda o ok do usuário), comentário fixado e checkpoints 24 h/72 h/7 d/28 d (skill `canal`).
- Código: `channels/pt-br-historia/videos/2026-11-19-guerra-do-vietna/cenas/<ID>/style.js` sobre o kit `cenas/_motor/lib/lowpoly.js`. Voz, palavras, som e vídeo pesados em `media/pt-br-historia/vietna/blocos/<ID>/` (fora do git).

## Como ajustar sem refazer tudo
- Imagem errada num trecho: editar `style.js` e `bash cenas/_motor/bloco.sh <ID> --redo 30-36` (refaz só os pedaços de 5 s que cobrem 30–36 s; o resto vem do cache). ~5 min por minuto de vídeo (medido: B06 297 s, B08 348 s); um trecho ~1 min.
- Só som: `bash cenas/_motor/bloco.sh <ID> --so-som` (~1,5 min, medido).
- Voz: `cenas/_motor/voz_bloco.py <ID> a b --at "palavra#n:dur:nota"` (corta a voz do bloco e insere respiros).
- Remontar o filme: concat sem recodificar (todos h264 1920×1080 30 fps, AAC 48 kHz estéreo); lista em `render_v2/filme.txt`: `ffmpeg -f concat -safe 0 -i filme.txt -c:v copy -af "aresample=192000,alimiter=limit=0.76:level=disabled:attack=1:release=50,aresample=48000" -c:a aac -b:a 256k -movflags +faststart filme.mp4` (vídeo copiado; o áudio numa passada só com limiter sobreamostrado, senão o AAC sobe o pico para −0,8 dBTP). ~20 s, medido. `GAN.mp4` = gancho com áudio em 48 kHz estéreo.

## Regras aprendidas no motor (estão nas skills `estilo-lowpoly` e `audio`)
- Respiro em `RESP` `{s0: at−0,6, s1: at+3,0, d, at}`; troca de lugar ~1,9 s depois de `at`. Respiros mantêm a fala ≤ 45 s (F9). Toda ação visível soa (F13).
- Variáveis de `sound()` no topo do módulo; `personGeo` escala 4–4,6 em close; `carGeo()` é Object3D; placas leem de +z.

## Publicação (próximo lote)
Claude prepara, sem clicar em nada público:
1. Fact-check do `script_12min.md` contra `sources.md` (skill `review`); placas novas (B05–B08, PNT) seguem o roteiro.
2. Legenda `.srt` do filme inteiro (skill `legenda`, das palavras de cada bloco com o deslocamento de cada parte).
3. `metadata.json`: título T01 + thumbnail A (`packaging.md`), descrição com fontes, capítulos (00:00 + um por bloco), tags, idioma PT-BR, categoria Educação, "não é para crianças". Conteúdo sintético: maquete low-poly não é realista → **não marcar**; registrar em `decisions.md`.
4. Padrões do canal no Studio (uma vez): marca d'água `marca-dagua-150.png`, playlists de `brand.md`, padrões de upload (categoria, idioma, licença).
O usuário: login/2FA no Studio; depois Claude sobe **privado** (skill `publicar`), manda o link; o usuário diz "publica" ou "agenda <dia/hora>" → `approval.md` → agenda.
Acompanhamento: checkpoints 24 h, 72 h, 7 d, 28 d (skill `postmortem`, agente `analyst`, `data/metrics.sqlite`); Test & Compare com thumbs B e C.

## Outras pendências
- ~~Cartão de capítulo~~ feito em 2026-11-23: 4 cartões de 5 s (`CP1`–`CP4`, cenas em `cenas/CP*/style.js`, helper `L.chapterCard` no kit) nas viradas de ato: Parte 1 · 1945–1964 (1:31), Parte 2 · 1964–1968 (5:01), Parte 3 · 1968–1975 (7:26), Parte 4 · dezembro de 1965 (10:09). Base: referências medidas (Ampulheta põe cartão a cada 3–5 min).
- Limpeza: `lab/vietna-ancora-v2`, `lab/vietna-blocos`, `lab/vietna-lowpoly` são histórico de teste (a produção está em `cenas/`).

## Shorts do Vietnã (2026-11-23)
- Teste vertical de 15 s de Tonkin: nota ≥ 7. Os 3 Shorts prontos em `media/pt-br-historia/vietna/render_v2/SH1-3.mp4` (pedido ao Brasil 48 s, Tonkin 59 s, opinião americana 53 s), com fim = thumb do longo + "está no vídeo completo".
- Gates: render_check PASS nos 3; som F7 0 %; aviso F13 = pops/sinos pequenos baixos sob a fala contínua (efeitos grandes audíveis).
- Falta: usuário assistir; upload **privado** com vídeo relacionado = o longo; datas (1 antes do longo, 2 depois) escolhidas pelo usuário; medir aos 7 dias.
- Como refazer: `cenas/_motor/short.sh <ID> <fatias>`; roteiros e mapa em `channels/.../shorts/`.
- Embalagem dos Shorts pronta (2026-11-23): `channels/.../shorts/embalagem.md` (título, capa, descrição de cada um) e capas em `media/pt-br-historia/vietna/shorts/capas/`. Short não tem A/B. Reuso do próprio longo conferido como permitido (`knowledge/shorts.md`).
- Shorts **agendados** (2026-11-23): nUnAJYJedUY 24/11 14:00 · IeAr6AANCL8 25/11 10:00 · _TcEsogOTWs 26/11 17:00, com capa própria. Vídeo relacionado ligado ao longo 4pRRuWLEJVQ em 24/11: nUnAJYJedUY sim · IeAr6AANCL8 sim · _TcEsogOTWs sim (conferido após recarregar; seguem "Programado").
