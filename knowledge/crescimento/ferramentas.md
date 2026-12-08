# Ferramentas de análise e pesquisa (2026-11-23)

Regra: grátis ou do plano do usuário (usuário, 2026-11-20). Dado de ferramenta externa é estimativa; métrica do canal só do Analytics (ref: -G34rwQFWcI 8:37).

| Ferramenta | Custo | O que entrega aqui | Como usamos |
|---|---|---|---|
| **YouTube Analytics API** (`pipeline/research/analytics.py`) | grátis | views, duração média, inscritos, curva de retenção por 1% | checkpoints 3h/24h/72h/7d/28d (ref: iUNQyMGAx8s 7:30); `retencao_quedas.py` |
| **YouTube Data API** (`ytapi.py`, `trend_radar.py`, `snapshot.py`) | grátis (cota diária) | vídeos e canais públicos, views | radar de outliers (skill `radar`) |
| **Studio > Análises > Pesquisa / Tendências** | grátis | buscas do seu público, **lacunas de conteúdo** (busca sem bom resultado) | ideias; ler pelo navegador. [Ajuda](https://support.google.com/youtube/answer/11962757) |
| **Studio > Inspiração** | grátis | ideias geradas por IA + vídeos que vão bem em canais parecidos | só como pista; validar com o radar |
| **Studio > Momentos-chave de retenção** | grátis | intro (30 s), picos, quedas; "retenção típica" vs. os últimos 10 vídeos de duração parecida. Dados levam 1-2 dias | conferir o script de quedas. [Ajuda](https://support.google.com/youtube/answer/9314415) |
| **Testar e comparar** (título e thumb) | grátis | até 3 opções; vence a de **maior tempo assistido**, não a de mais clique | todo vídeo longo. Não existe para Shorts. [Ajuda](https://support.google.com/youtube/answer/16391400) |
| **vidIQ MCP** (conector no Claude, só leitura) | plano Free: 150 créditos/mês, ~5 por consulta (~30 consultas). Páginas do vidIQ se contradizem sobre o Free incluir o MCP | outliers e palavras-chave | só em decisão importante (escolha de tema, título). [vidiq.com/mcp](https://vidiq.com/mcp/) |
| **ViewStats** (MrBeast) | Free limitado; Pro ~US$ 50/mês (preço de terceiros); API só no Business | outliers, busca de thumbnails | manual no navegador quando precisar; sem integração |
| **Autocompletar do YouTube** (`valida_tema.py`) | grátis, não oficial | quantas buscas ligadas ao tema existem (procura) + o que perguntam | filtro de tema; único sinal que previu acerto na calibração (`metodos.md`) |
| **Google Trends** | grátis no site; pytrends arquivado (abr/2025); API oficial em alfa, por convite | interesse relativo no tempo | manual no navegador, só como apoio |
| **yt-dlp** (`~/.local/bin/yt-dlp`) | grátis | legenda/transcrição de um vídeo público | caixa de insumos; fichas de referência |

## vidIQ: ligar (o usuário faz)
1. Criar conta grátis em vidiq.com e ligar o canal Lacre.
2. Em claude.ai → Configurações → Conectores → Adicionar conector personalizado → URL `https://mcp.vidiq.com/mcp` → Conectar → entrar no vidIQ.
3. Avisar o Claude. Ele confere se as ferramentas aparecem e quantos créditos sobraram.
Se o Free não liberar o conector: seguir sem ele (registrar aqui).
