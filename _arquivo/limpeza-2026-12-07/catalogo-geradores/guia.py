#!/usr/bin/env python3
"""Gera media/catalogo/guia.html: página única de leitura para o usuário (canal Nimel, fluxo de 6 etapas, técnicas com origem).

Uso: python3 pipeline/catalogo/guia.py
Texto visível em linguagem simples, sem nome de arquivo nem código interno (usuário, 2026-11-24; 2026-12-06).
As técnicas e a origem de cada uma vêm das análises dos vídeos de referência (Aprilynne Alter, Kaye Creatives) e de decisões do usuário;
o mesmo conteúdo está em knowledge/referencias/aprilynne/principios.md e knowledge/referencias/kaye/principios.md.
"""
from __future__ import annotations

import html
import re
from pathlib import Path

REPO = Path(__file__).resolve().parents[2]
SAIDA = REPO / "media" / "catalogo" / "guia.html"
KAYE_LISTA = REPO / "knowledge" / "referencias" / "kaye" / "lista.tsv"

A = "Aprilynne"
K = "Kaye"
U = "Decisão sua"

# (frase simples, [(autor, id do vídeo, tempo "m:ss" ou "")])
TECNICAS: list[tuple[str, str, list[tuple[str, str, str]]]] = [
    ("1. Bolha e ideia", "Como escolher o assunto sem travar", [
        ("Um mundo só para o canal; os formatos mudam, a bolha não.", [(K, "omTkOkjWYyQ", "2:14")]),
        ("Falar com uma pessoa só: a frustração dela, o sonho dela e a dúvida secreta que o vídeo responde.", [(K, "omTkOkjWYyQ", "3:05")]),
        ("Antes de produzir, a ideia precisa se vender a um desconhecido em 1 a 3 frases.", [(A, "BSx1r5kj_OE", "18:24")]),
        ("Quem gostou do último vídeo gostaria deste? Se não, está fora da bolha.", [(A, "659t-D3e0Z0", "3:09")]),
        ("Não espere ideia 100% nova: junte o formato de um lugar com o estilo de outro e passe pela sua lente.", [(K, "YtQU2Ie9SOQ", "2:14")]),
        ("Faça o primeiro rascunho e solte; perfeccionismo enterra a ideia.", [(K, "YtQU2Ie9SOQ", "3:05")]),
        ("Feche título e capa antes de produzir; sem lacuna forte de clique, o tema cai.", [(A, "5wvmDSMH9AM", "3:12")]),
    ]),
    ("2. Título e capa", "O que faz alguém clicar", [
        ("Título abre curiosidade, medo, desejo ou contraste; não descreve o assunto.", [(A, "cF0wTWOQE1s", "0:35")]),
        ("Até 55 caracteres e a palavra-chave no começo.", [(A, "cF0wTWOQE1s", "4:39")]),
        ("Título com as palavras que a pessoa digitaria na hora da frustração dela.", [(K, "omTkOkjWYyQ", "7:37")]),
        ("Capa com 1 foco e poucos elementos, entendida em 2 segundos.", [(A, "0TolBiTrUg4", "13:02")]),
        ("Capa com um elemento claro e um inesperado ao lado, sem poluição, legível no celular.", [(K, "omTkOkjWYyQ", "8:06")]),
        ("Texto da capa curto (até 5 palavras) e que não repete o título.", [(A, "0TolBiTrUg4", "17:04")]),
        ("Testar 2 ou 3 versões de capa e título e deixar o YouTube escolher.", [(K, "omTkOkjWYyQ", "9:49"), (A, "0TolBiTrUg4", "25:48")]),
    ]),
    ("3. Roteiro e retenção", "Como manter a pessoa até o fim", [
        ("Os 5 primeiros segundos confirmam o título e a capa, e se entendem sem som.", [(A, "5zu8s38ZwtQ", "0:47")]),
        ("Gancho sem \"oi, bem-vindos\": mostrar o resultado antes de se apresentar.", [(K, "omTkOkjWYyQ", "5:01")]),
        ("Gancho curto: promessa, contexto mínimo e 1 a 3 perguntas que só fecham depois.", [(A, "5zu8s38ZwtQ", "2:37")]),
        ("Mostrar de relance o ponto mais forte e o esforço da pesquisa já no começo.", [(A, "4wMc7C1vVeo", "11:55")]),
        ("Dizer o erro que a maioria comete antes de explicar o certo.", [(K, "omTkOkjWYyQ", "5:37")]),
        ("Termo difícil vira comparação com a vida real na hora em que aparece.", [(K, "omTkOkjWYyQ", "5:50")]),
        ("Nada repetido; cada bloco termina com uma frase que abre a pergunta do próximo.", [(K, "omTkOkjWYyQ", "6:03")]),
        ("Ciclos de 2 a 4 minutos: preparação, tensão, recompensa.", [(A, "4wMc7C1vVeo", "16:55")]),
        ("Final forte que aponta o próximo vídeo; pedir inscrição só depois do ponto alto.", [(A, "EBMhiweVN2E", "8:26"), (A, "iUNQyMGAx8s", "8:42")]),
        ("Todo fato tem fonte; \"não verificado\" é resposta aceita, inventar não.", [(A, "SXN9SMLWLzw", "49:32")]),
    ]),
    ("4. Visual e ritmo", "Como o vídeo se mantém vivo na tela", [
        ("No primeiro minuto algo muda na tela a cada 2 segundos; no resto, a cada 5.", [(A, "TOHQXdCAo5k", "9:22"), (A, "5zu8s38ZwtQ", "7:17")]),
        ("Variar os planos: aberto, fechado com fundo desfocado, detalhe de perto, visto de cima.", [(K, "R2_V8Fe5-_A", "1:51")]),
        ("Luz lateral de janela dá profundidade; luz de frente deixa tudo chapado.", [(K, "R2_V8Fe5-_A", "4:36")]),
        ("Sempre algo se mexendo dentro da cena; imagem parada fica rígida.", [(K, "R2_V8Fe5-_A", "6:02")]),
        ("Explicação difícil vira etapas curtas, uma ideia por vez.", [(A, "JrtiBIx59do", "10:39")]),
        ("Estilo visual fixo no canal: o público reconhece e o algoritmo entende.", [(A, "659t-D3e0Z0", "3:09"), (A, "1S0mNJ9Mskc", "5:14")]),
    ]),
    ("5. Som e clima", "A parte que a pessoa sente sem notar", [
        ("Escolher a trilha cedo: ela dita o ritmo e o clima do vídeo.", [(K, "R2_V8Fe5-_A", "0:41")]),
        ("Música pela emoção de cada trecho, efeitos discretos, teste fora do fone.", [(A, "SXN9SMLWLzw", "79:08")]),
        ("Ler o texto em voz alta antes de gerar a voz, sem jargão.", [(A, "-G34rwQFWcI", "11:25")]),
        ("Cortar silêncios mortos; pausa só quando é intencional.", [(A, "ZWKxukGWF5U", "13:18"), (A, "fdcJoPZKm9c", "5:54")]),
        ("Conferir o som num alto-falante de celular.", [(A, "PIjeg7mAF4g", "22:41")]),
    ]),
    ("6. Publicação e métricas", "Depois que o vídeo sai", [
        ("Nada fica público sem o seu \"publica\"; o envio é sempre privado primeiro.", [(U, "", "")]),
        ("Olhar os cliques em 3 horas e a retenção em 48 horas; nunca apagar vídeo fraco.", [(A, "iUNQyMGAx8s", "7:30")]),
        ("Melhorar uma coisa por vídeo, sem travar no perfeccionismo.", [(A, "oC240AOSSRI", "8:34")]),
        ("Um vídeo em cada seis é experimento, com a hipótese escrita antes.", [(A, "6YiBI17oICI", "13:35")]),
        ("Publicar pelo menos 10 vídeos focados antes de julgar o canal.", [(A, "EBMhiweVN2E", "12:11")]),
        ("Sem Shorts no começo, para não confundir quem assiste vídeo longo.", [(A, "Izmx3UVjNIc", "5:32"), (U, "", "")]),
    ]),
]

TEMAS = [
    ("O Olhar Deles", "Anatomia da expressão, ocitocina e leitura emocional entre espécies.", True),
    ("Como Eles Medem o Tempo", "O relógio do cheiro e a percepção da ausência.", False),
    ("O Que Acontece Quando Eles Sonham", "Sono REM canino e memória durante o sono.", False),
    ("Eles Sentem Quando Você Não Está Bem?", "Cortisol, contágio emocional e empatia biológica.", False),
    ("A Memória dos Cães", "O que eles realmente guardam ao longo dos anos.", False),
    ("O Silêncio da Casa", "A neurociência do luto e a ausência no espaço e na rotina.", False),
    ("O Contrato Invisível", "A coevolução entre humanos e cães e a necessidade de companhia.", False),
    ("A Psicologia da Rotina", "Pequenos rituais e a sensação de segurança, deles e a nossa.", False),
]

ETAPAS = [
    ("1", "Tema e capa", "Escolho 1 tema dentro da bolha e proponho título e ideia de capa. Se não gerar clique, o tema volta para a fila.", "Você aprova.", True),
    ("2", "Pesquisa e roteiro", "Pesquiso fontes confiáveis, escrevo o roteiro e um revisor independente confere (no máximo 2 rodadas).", "Você lê e aprova o roteiro.", True),
    ("3", "Primeiro minuto", "Monto voz e cenas e renderizo cerca de 60 segundos reais do vídeo, abrindo pela capa.", "Você assiste e dá a sua nota.", True),
    ("4", "Resto do vídeo", "Renderizo o restante no mesmo padrão, com som, legenda e checagens automáticas.", "Nada. Eu cuido.", False),
    ("5", "Revisão final", "Reviso o filme inteiro e preparo as capas finais.", "Você assiste ao filme e marca ajustes pelo tempo.", True),
    ("6", "Publicação", "Subo como privado, só publico com o seu \"publica\" e anoto 1 melhoria para o próximo.", "Você diz \"publica\".", True),
]


def link(autor: str, vid: str, t: str) -> str:
    if not vid:
        return f'<span class="b b-u">{html.escape(autor)}</span>'
    seg = ""
    if t:
        m, s = t.split(":")
        seg = f"?t={int(m) * 60 + int(s)}"
    rot = f"{autor} · {t}" if t else autor
    cls = "b-k" if autor == K else "b-a"
    return f'<a class="b {cls}" href="https://youtu.be/{vid}{seg}" target="_blank" rel="noopener">{html.escape(rot)}</a>'


def kaye_resumo() -> tuple[list[tuple[str, str]], list[str], int, list[str]]:
    analisados, pendentes, desc = [], [], 0
    cats: list[str] = []
    if KAYE_LISTA.exists():
        for ln in KAYE_LISTA.read_text(encoding="utf-8").splitlines()[1:]:
            c = ln.split("\t")
            if len(c) < 6:
                continue
            if c[4] == "analisado":
                analisados.append((c[0], c[3]))
            elif c[4] == "pendente":
                pendentes.append(c[3])
            else:
                desc += 1
    return analisados, pendentes, desc, cats


def pagina() -> str:
    analisados, pendentes, desc, _ = kaye_resumo()
    css = """
:root{--bg:#F5F3EF;--tx:#1C1C1E;--mel:#C88A4B;--lin:#e2ddd3;--card:#fbfaf7;--mut:#6b675f}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--tx);font:17px/1.6 Georgia,'Iowan Old Style',serif;background-image:linear-gradient(var(--lin) 1px,transparent 1px),linear-gradient(90deg,var(--lin) 1px,transparent 1px);background-size:36px 36px;background-position:-1px -1px}
.w{max-width:860px;margin:0 auto;padding:28px 18px 80px}
h1{font-size:44px;line-height:1.1;margin:30px 0 6px;letter-spacing:-.5px}
h2{font-size:26px;margin:54px 0 14px;padding-top:14px;border-top:2px solid var(--tx)}
h3{font-size:19px;margin:0 0 4px}
p,li{margin:0 0 10px}
.sub{color:var(--mut);font-style:italic;font-size:18px;margin-bottom:22px}
.s{font-family:-apple-system,'Segoe UI',Helvetica,Arial,sans-serif}
.card{background:var(--card);border:1px solid var(--lin);border-radius:10px;padding:16px 18px;margin:12px 0}
.sw{display:flex;gap:10px;flex-wrap:wrap;margin:12px 0}
.sw div{flex:1 1 150px;border-radius:10px;padding:34px 12px 10px;border:1px solid var(--lin);font:13px -apple-system,Helvetica,Arial,sans-serif}
.dois{display:grid;grid-template-columns:1fr 1fr;gap:12px}
@media(max-width:640px){.dois{grid-template-columns:1fr}h1{font-size:36px}}
.etapa{display:grid;grid-template-columns:44px 1fr;gap:12px;align-items:start;padding:14px 0;border-bottom:1px solid var(--lin)}
.n{width:40px;height:40px;border-radius:50%;border:2px solid var(--tx);display:flex;align-items:center;justify-content:center;font:700 18px -apple-system,Helvetica,Arial,sans-serif}
.etapa.eu .n{background:var(--mel);border-color:var(--mel);color:#fff}
.voce{font:600 14px -apple-system,Helvetica,Arial,sans-serif;color:var(--mel)}
.etapa:not(.eu) .voce{color:var(--mut)}
.tema{display:flex;gap:10px;padding:10px 0;border-bottom:1px solid var(--lin)}
.tema b{min-width:26px;color:var(--mel);font-family:-apple-system,Helvetica,Arial,sans-serif}
.piloto{background:#fff6e9;border:1px solid var(--mel);border-radius:10px;padding:10px 12px}
details{background:var(--card);border:1px solid var(--lin);border-radius:10px;margin:10px 0;padding:4px 16px}
summary{cursor:pointer;font:600 17px -apple-system,Helvetica,Arial,sans-serif;padding:12px 0}
summary small{font-weight:400;color:var(--mut);margin-left:8px}
.t{padding:9px 0;border-top:1px solid var(--lin)}
.b{display:inline-block;font:12px -apple-system,Helvetica,Arial,sans-serif;border-radius:999px;padding:2px 10px;margin:4px 6px 0 0;text-decoration:none;border:1px solid var(--lin);color:var(--tx);background:#fff}
a.b:hover{border-color:var(--mel);color:var(--mel)}
.b-k{border-color:var(--mel)}
.b-u{background:var(--tx);color:var(--bg);border-color:var(--tx)}
.nao{color:var(--mut)}
"""
    h = ['<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
         "<title>Nimel · Guia</title>", f"<style>{css}</style></head><body><div class='w'>"]
    h.append("<p class='s nao'>Guia de leitura · só para ler, nada para decidir aqui</p>")
    h.append("<h1>Nimel</h1><p class='sub'>Histórias, ciência e silêncios sobre a mente, o vínculo e o que fica quando alguém parte.</p>")

    # Bloco 1
    h.append("<h2>1. O canal</h2>")
    h.append("<div class='card'><p><b>O que é.</b> Um canal sobre <b>mente, vínculos, comportamento e ciência acessível</b>, em mini-documentários longos, sem aparecer e sem sua história pessoal. A porta de entrada são os cães; o fio condutor é <i>entender o que a gente vê, sente ou vive todo dia, mas nunca parou para explicar com base na ciência</i>. Por isso o canal pode crescer para psicologia, rotina, memória e curiosidades sem quebrar a bolha.</p>"
             "<p><b>O que não é.</b> Canal de pets: nada de adestramento, ração, \"top 10 raças\" ou vídeos curtos fofos. Também não é coach nem tom de aula.</p>"
             "<p><b>Para quem.</b> Adultos de 25 a 45+ que gostam de mini-documentários, ensaios em vídeo, ciência e psicologia, e assistem à noite, na TV ou no fone, para relaxar, descobrir e refletir.</p>"
             "<p><b>Toda vez, duas sensações:</b> \"que interessante, eu não sabia\" e \"isso mexeu comigo\".</p></div>")
    h.append("<h3 class='s'>Visual: Editorial Claro</h3><p>Estética de revista científica e documentário editorial, longe do preto com neon. As cenas alternam entre dois mundos sob as mesmas cores: <b>cenas naturalistas</b> em luz de janela, como filme 35 mm, e <b>blocos gráficos</b> em traço fino (anatomia, cérebro, linhas do tempo) sobre o fundo claro.</p>")
    h.append("<div class='sw'><div style='background:#F5F3EF'>Fundo off-white<br><b>#F5F3EF</b></div><div style='background:#1C1C1E;color:#F5F3EF'>Grafite<br><b>#1C1C1E</b></div><div style='background:#C88A4B;color:#fff'>Mel / caramelo<br><b>#C88A4B</b></div></div>")
    h.append("<div class='dois'><div class='card'><h3 class='s'>Duração e ritmo</h3><p>10 a 15 minutos, voz calma, trilha discreta e silêncio de verdade nas viradas. Qualidade vale mais que frequência; os vídeos são atemporais.</p></div>"
             "<div class='card'><h3 class='s'>Um vídeo de 12 minutos</h3><p>0–1 min gancho · 1–4 o lado visível · 4–8 a ciência · 8–11 o peso emocional · 11–12 fechamento sereno.</p></div></div>")
    h.append("<h3 class='s'>Os primeiros temas</h3>")
    for i, (nome, desc_t, piloto) in enumerate(TEMAS, 1):
        cls = "tema piloto" if piloto else "tema"
        sel = " <span class='voce'>← primeiro vídeo</span>" if piloto else ""
        h.append(f"<div class='{cls}'><b>{i}</b><div><b class='s' style='color:inherit'>{html.escape(nome)}</b>{sel}<br><span class='nao'>{html.escape(desc_t)}</span></div></div>")

    # Bloco 2
    h.append("<h2>2. Como o fluxo funciona</h2><p>Eram 19 etapas; agora são <b>6</b>, e você só entra em <b>4 momentos</b> (marcados em mel). O resto eu faço sozinho.</p>")
    for n, tit, ia, voce, eu in ETAPAS:
        cls = "etapa eu" if eu else "etapa"
        h.append(f"<div class='{cls}'><div class='n'>{n}</div><div><h3 class='s'>{html.escape(tit)}</h3><p>{html.escape(ia)}</p><span class='voce'>{html.escape(voce)}</span></div></div>")
    h.append("<p class='nao'>O revisor só entra em 2 portões (roteiro e primeiro minuto/filme final), com até 2 rodadas cada. O estilo visual é o mesmo em todos os vídeos do canal.</p>")

    # Bloco 3
    h.append("<h2>3. Técnicas que o canal usa</h2><p>Cada técnica vem de um vídeo de referência, com o minuto exato (toque para abrir). Nada foi inventado por mim: se uma ideia não tem origem, ela não entra.</p>")
    h.append("<p><span class='b b-a'>Aprilynne</span> análise de 31 vídeos da Aprilynne Alter · <span class='b b-k'>Kaye</span> Kaye Creatives · <span class='b b-u'>Decisão sua</span> o que você definiu</p>")
    for i, (grupo, sub, itens) in enumerate(TECNICAS):
        op = " open" if i == 0 else ""
        h.append(f"<details{op}><summary>{html.escape(grupo)}<small>{html.escape(sub)}</small></summary>")
        for texto, fontes in itens:
            bs = "".join(link(a, v, t) for a, v, t in fontes)
            h.append(f"<div class='t'>{html.escape(texto)}<br>{bs}</div>")
        h.append("</details>")

    # Bloco 4
    h.append("<h2>4. O que entrou da Kaye Creatives</h2>")
    h.append("<div class='card'><p>Analisei o vídeo que você mandou e escolhi os que servem a este canal (sem ferramenta paga e sem aparecer).</p><ul>")
    for vid, tit in analisados:
        h.append(f"<li><a href='https://youtu.be/{vid}' target='_blank' rel='noopener'>{html.escape(tit)}</a></li>")
    h.append("</ul>")
    h.append(f"<p><b>Ficou de fora ({desc} vídeos):</b> workflows de IA com crédito pago, vídeo de Instagram e tutoriais que pedem aparecer em cena.<br>")
    if pendentes:
        h.append(f"<b>Pendentes ({len(pendentes)}):</b> sem legenda no YouTube; entram quando a transcrição local funcionar.</p>")
    h.append("<p><b>Descartado nos vídeos que analisei:</b> pedir inscrição no meio do vídeo (a Aprilynne mostra queda), capa com selfie e as promessas de números dela (sem prova).</p></div>")
    h.append("</div></body></html>")
    return "".join(h)


def main() -> int:
    SAIDA.parent.mkdir(parents=True, exist_ok=True)
    SAIDA.write_text(pagina(), encoding="utf-8")
    print(f"{SAIDA.relative_to(REPO)}: {SAIDA.stat().st_size} bytes")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
