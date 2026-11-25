# CLAUDE.md

Claude faz o canal inteiro: pesquisa, roteiro, vídeo, upload e análise. O usuário aprova, dá nota e decide. Português do Brasil.
Versão enxuta desde 2026-11-22. Os protocolos antigos estão em `_arquivo/`, só como histórico.

## Regras invioláveis
1. **Fato tem fonte.** Toda afirmação de roteiro, descrição ou thumbnail tem URL, data e trecho em `sources.md`. Sem fonte: vira opinião ou sai. Nunca inventar número, data, citação ou métrica do canal.
2. **Nada público sem o usuário.** Upload sempre **privado**. Visibilidade ou agendamento só com `approval.md` (`APROVADO_PUBLICACAO: sim` + citação literal do chat). O hook `.claude/hooks/guard.py` bloqueia o contrário.
3. **Licença comercial** em toda ferramenta, modelo e asset, registrada em `sources.md` (`knowledge/licenses.md`). Proibidos: XTTS, F5-TTS, MusicGen e pesos "non-commercial".
4. **Sem API paga.** Só ferramentas grátis ou do plano do usuário.
5. **Render só na GPU:** three.js no Chrome com `--use-angle=vulkan` + `h264_nvenc`; Remotion com `--gl=vulkan`. Nunca SwiftShader nem libx264.
6. **`.env` bloqueado.** Login, senha, 2FA, CAPTCHA e aceite de termos ficam com o usuário.
7. **Conteúdo realista de IA** (pessoa ou evento real alterado) → marcar *altered or synthetic content* no upload.
8. **Direção de arte com modelo bom (Opus).** Modelo menor ou local só faz trabalho mecânico com brief exato.

## Fluxo de um vídeo
0. **Tema (pré-produção):** só de dado atual, nunca de backlog antigo: `trend_radar.py` (ondas de agora) → `valida_tema.py` (procura; o único sinal que previu acerto) → `supply.py` (oferta, NÍVEL DECISÃO). O usuário escolhe pela página `pesquisa.html` do app (semáforo de 4 perguntas, `pipeline/catalogo/pesquisa.py`; skill `radar`).
1. **Estilo:** escolher um estilo **aprovado** no catálogo (`knowledge/referencias/estilos.md`, página `python3 pipeline/catalogo/galeria.py` → app local).
2. **15 s:** o trecho de Saigon (`lab/bakeoff-saigon/BRIEF.md`) ou 15 s do vídeo, feito com a skill do estilo. Nota do usuário **≥ 7** para seguir.
3. **60 s:** amostra-âncora num trecho real do vídeo, lado a lado com a referência. Nota **≥ 7**.
4. **Vídeo inteiro:** pesquisa (com busca do **recorte exato** no YouTube: narrativa e título não podem repetir um vídeo existente; `video-research` passo 5b) → roteiro → voz → render por blocos → gates → o usuário assiste e marca ajustes pelo tempo → upload privado → aprovação → publicação → fechamento (`limpeza.py video`: fica só `final/`).
Nota abaixo de 7 duas vezes no mesmo estilo: trocar de estilo, não insistir.

## Skills (`.claude/skills/`)
| Skill | Para quê |
|---|---|
| `estilo-lowpoly`, `estilo-popup`, `estilo-inktoon`, `estilo-softclay`, `estilo-diorama` | apontam para `studio/estilos/<estilo>/` (prompt inteiro + base aprovada + régua) |
| `audio` | voz Kokoro, efeitos, música, mixagem, `fx_check` |
| `legenda` | tempo por palavra, legenda queimada ou arquivo `.srt` |
| `roteiro` (+ `script`, `review`, `video-structure`) | gancho, retenção, texto sem "AI slop", fontes |
| `publicar` | upload privado, `approval.md`, agendamento |
| `crescimento` | risco de monetização, onde o vídeo perdeu público, ferramentas, dicas de outros criadores |
| `radar`, `video-research`, `package`, `select`, `postmortem` | ideias, pesquisa, embalagem, seleção, métricas |
Gates: `pipeline/validate/render_check.py` (vídeo) e `fx_check.py` (som). Métrica do canal só de fonte real (Analytics, `data/metrics.sqlite`).

## Comunicação
- Respostas curtas: no máximo 3 pontos, uma linha cada, só o que ele decide ou precisa saber. Nome de arquivo, programa, modelo e bastidor técnico ficam fora (técnico é meu); trabalho paralelo que ele não pediu só entra se mudar algo para ele.
- Pergunta de fato ou de decisão (horário, estratégia, "faz diferença?"): pesquisa na web primeiro, fonte verificável (oficial do YouTube antes de blog), dado + fonte + método. O usuário decide; Claude informa e analisa. Sem palpite de LLM como afirmação.
- Pedido novo com custo: plano curto antes (entendi / vou fazer / não vou fazer / custo) e esperar o "ok". Depois do "ok", ir até o fim sem pedir licença a cada passo.
- Antes de execução longa (render, download, lote): dizer a estimativa em minutos e se é medida (`knowledge/tempos.md`) ou chute. No fim, o tempo real.
- **Link do app sempre pelo IP da rede, nunca `localhost`** (o usuário abre no celular): `python3 pipeline/catalogo/link.py <pagina>` dá o link certo.
- **Exemplo do usuário não é régua.** Número, exemplo ou limite que ele cita é contexto e direção. Todo limiar, corte ou critério (semáforo, gate, nota, filtro) sai de dado e método de especialista (medição própria, calibração, fonte), com a origem escrita ao lado; sem base, marcar "provisório" e dizer como será calibrado.
- Toda ação do usuário vem em passos numerados; comando de terminal num bloco. Dizer o que foi verificado, nunca "acho que deu certo".

## Pastas
`.claude/skills` e `.claude/agents` (como fazer) · `channels/<canal>/` (marca, backlog, vídeos, learnings) · `knowledge/` (mercado, licenças, tempos, `referencias/`) · `pipeline/` (código: research, tts, captions, validate, catalogo; `pipeline/tools/` = visão e áudio na GPU para foto e filme de arquivo: rosto/corpo, recorte, profundidade 2.5D, objeto, busca de som, separar voz, cortes, tempo por palavra; ambiente `.venv-ferramentas`, ver o README) · `studio/estilos/<estilo>/` (prompt inteiro + código aprovado de cada estilo; toda produção parte daqui) · `lab/` (testes; nunca alimenta a produção; `python3 pipeline/limpeza.py lab` lista o que está parado para apagar com o ok do usuário) · `media/` (pesado, fora do git) · `ESTADO.md` (onde paramos) · `_arquivo/` (histórico).
