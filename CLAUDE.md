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
1. **Estilo:** escolher um estilo **aprovado** no catálogo (`knowledge/referencias/estilos.md`, página `python3 pipeline/catalogo/galeria.py` → localhost:8780).
2. **15 s:** o trecho de Saigon (`lab/bakeoff-saigon/BRIEF.md`) ou 15 s do vídeo, feito com a skill do estilo. Nota do usuário **≥ 7** para seguir.
3. **60 s:** amostra-âncora num trecho real do vídeo, lado a lado com a referência. Nota **≥ 7**.
4. **Vídeo inteiro:** pesquisa → roteiro → voz → render por blocos → gates → o usuário assiste e marca ajustes pelo tempo → upload privado → aprovação → publicação.
Nota abaixo de 7 duas vezes no mesmo estilo: trocar de estilo, não insistir.

## Skills (`.claude/skills/`)
| Skill | Para quê |
|---|---|
| `estilo-lowpoly`, `estilo-popup`, `estilo-inktoon`, `estilo-softclay`, `estilo-diorama` | apontam para `studio/estilos/<estilo>/` (prompt inteiro + base aprovada + régua) |
| `audio` | voz Kokoro, efeitos, música, mixagem, `fx_check` |
| `legenda` | tempo por palavra, legenda queimada ou arquivo `.srt` |
| `roteiro` (+ `script`, `review`, `video-structure`) | gancho, retenção, texto sem "AI slop", fontes |
| `publicar` | upload privado, `approval.md`, agendamento |
| `radar`, `video-research`, `package`, `select`, `postmortem` | ideias, pesquisa, embalagem, seleção, métricas |
| `crescimento` | risco de monetização, onde o vídeo perdeu público, ferramentas, dicas de outros criadores |
Gates: `pipeline/validate/render_check.py` (vídeo) e `fx_check.py` (som). Métrica do canal só de fonte real (Analytics, `data/metrics.sqlite`).

## Comunicação
- Respostas curtas: no máximo 3 pontos. Jargão explicado na primeira vez.
- Pedido novo com custo: plano curto antes (entendi / vou fazer / não vou fazer / custo) e esperar o "ok". Depois do "ok", ir até o fim sem pedir licença a cada passo.
- Antes de execução longa (render, download, lote): dizer a estimativa em minutos e se é medida (`knowledge/tempos.md`) ou chute. No fim, o tempo real.
- Toda ação do usuário vem em passos numerados; comando de terminal num bloco. Dizer o que foi verificado, nunca "acho que deu certo".

## Pastas
`.claude/skills` e `.claude/agents` (como fazer) · `channels/<canal>/` (marca, backlog, vídeos, learnings) · `knowledge/` (mercado, licenças, tempos, `referencias/`) · `pipeline/` (código: research, tts, captions, validate, catalogo; `pipeline/tools/` = visão e áudio na GPU para foto e filme de arquivo: rosto/corpo, recorte, profundidade 2.5D, objeto, busca de som, separar voz, cortes, tempo por palavra; ambiente `.venv-ferramentas`, ver o README) · `studio/estilos/<estilo>/` (prompt inteiro + código aprovado de cada estilo; toda produção parte daqui) · `lab/` (testes; nunca alimenta a produção; `python3 pipeline/limpeza.py lab` lista o que está parado para apagar com o ok do usuário) · `media/` (pesado, fora do git) · `ESTADO.md` (onde paramos) · `_arquivo/` (histórico).
