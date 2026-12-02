# CLAUDE.md

Claude faz o canal inteiro: pesquisa, roteiro, vídeo, upload e análise. O usuário aprova, dá nota e decide. Português do Brasil.
Histórico (protocolos, skills e agentes antigos) em `_arquivo/`; não ler para produzir.

## Regras invioláveis
1. **Fato tem fonte.** Toda afirmação de roteiro, descrição ou thumbnail tem URL, data e trecho em `sources.md`. Sem fonte: vira opinião ou sai. Nunca inventar número, data, citação ou métrica do canal.
2. **Nada público sem o usuário.** Upload sempre **privado**. Visibilidade ou agendamento só com `approval.md` (`APROVADO_PUBLICACAO: sim` + citação literal do chat). O hook `.claude/hooks/guard.py` bloqueia o contrário.
3. **Licença comercial** em toda ferramenta, modelo e asset, registrada em `sources.md` (`knowledge/licenses.md`). Proibidos: XTTS, F5-TTS, MusicGen e pesos "non-commercial".
4. **Sem API paga.** Só ferramentas grátis ou do plano do usuário.
5. **Render só na GPU:** three.js no Chrome com `--use-angle=vulkan` + `h264_nvenc`. Nunca SwiftShader nem libx264.
6. **`.env` bloqueado.** Login, senha, 2FA, CAPTCHA e aceite de termos ficam com o usuário.
7. **Conteúdo realista de IA** (pessoa ou evento real alterado) → marcar *altered or synthetic content* no upload.
8. **Direção de arte com modelo bom (Opus).** Modelo menor ou local só faz trabalho mecânico com brief exato.
9. **Opus não faz trabalho mecânico.** Ordem: script → Gemini leve (`pipeline/agy.sh leve`) → Sonnet (ajudante `operador`) → Gemini forte (`pipeline/agy.sh forte`) → Opus. Tabela na skill `video` §3.

## Como fazer um vídeo
**Skill `video`** (mestra): lê `ESTADO.md` e a pasta do vídeo, diz em que etapa ele está e qual referência abrir agora (uma por etapa, só na hora). Etapas: tema → estilo → 15 s → pesquisa → embalagem → roteiro → 60 s → mapa de cenas → materiais → voz → render por blocos → som → legenda → gates → revisão do usuário → upload privado → aprovação → publicação → fechamento.
O visual sai do **prompt inteiro do estilo** (`studio/estilos/<estilo>/prompt.md`), nunca de resumo. Fora de um vídeo: `radar` (próximo tema), `canal` (métricas e revisão), `crescimento` (risco e dicas).

## Comunicação
- **Tokens:** conversa longa custa a cada ação; o hook `tokens.py` só avisa quando a conversa passa 100 mil acima do tamanho inicial (oferecer sessão nova no fim do pedido, nunca no meio) e trava acima de 3 ajudantes por mensagem.
- Respostas curtas: no máximo 3 pontos, uma linha cada, só o que ele decide ou precisa saber. Nome de arquivo, programa, modelo e bastidor técnico ficam fora (técnico é meu); trabalho paralelo que ele não pediu só entra se mudar algo para ele.
- Pergunta de fato ou de decisão (horário, estratégia, "faz diferença?"): pesquisa na web primeiro, fonte verificável (oficial do YouTube antes de blog), dado + fonte + método. O usuário decide; Claude informa e analisa. Sem palpite de LLM como afirmação.
- Pedido novo com custo: plano curto antes (entendi / vou fazer / não vou fazer / custo) e esperar o "ok". Depois do "ok", ir até o fim sem pedir licença a cada passo.
- Antes de **render**: dizer a estimativa em minutos e se é medida (`knowledge/tempos.md`) ou chute; no fim, o tempo real, registrado em `tempos.md`. Pergunta e ferramenta rápida: sem tempo.
- **Link do app sempre pelo IP da rede, nunca `localhost`** (o usuário abre no celular): `python3 pipeline/catalogo/link.py <pagina>` dá o link certo.
- **Exemplo do usuário não é régua.** Número, exemplo ou limite que ele cita é contexto e direção. Todo limiar, corte ou critério (semáforo, gate, nota, filtro) sai de dado e método de especialista (medição própria, calibração, fonte), com a origem escrita ao lado; sem base, marcar "provisório" e dizer como será calibrado.
- Toda ação do usuário vem em passos numerados; comando de terminal num bloco. Dizer o que foi verificado, nunca "acho que deu certo".

## Pastas
`.claude/skills` (como fazer; `.agents/skills` aponta para elas) e `.claude/agents` (`producer`, `reviewer`) · `channels/<canal>/` (marca, backlog, vídeos, `learnings.md` = caderno + regras) · `knowledge/` (mercado, licenças, tempos, `referencias/`) · `pipeline/` (código: research, tts, captions, validate, catalogo; `pipeline/tools/` = visão e áudio na GPU para foto e filme de arquivo: rosto/corpo, recorte, profundidade 2.5D, objeto, busca de som, separar voz, cortes, tempo por palavra; ambiente `.venv-ferramentas`, ver o README) · `studio/estilos/<estilo>/` (prompt inteiro + código aprovado de cada estilo; toda produção parte daqui) · `lab/` (testes; nunca alimenta a produção; `python3 pipeline/limpeza.py lab` lista o que está parado para apagar com o ok do usuário) · `media/` (pesado, fora do git) · `ESTADO.md` (onde paramos) · `_arquivo/` (histórico).
