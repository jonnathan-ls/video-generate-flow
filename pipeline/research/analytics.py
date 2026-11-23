#!/usr/bin/env python3
"""Coleta as métricas do próprio canal (YouTube Analytics API v2, grátis) para data/metrics.sqlite.

Uso:
  python3 pipeline/research/analytics.py login            # uma vez: abre o consentimento; o usuário clica "Permitir"
  python3 pipeline/research/analytics.py coleta [VIDEO_ID ...]   # métricas por vídeo + curva de retenção
  python3 pipeline/research/analytics.py mostra VIDEO_ID  # imprime o último registro de cada métrica

Credenciais (fora do git): secrets/oauth_client.json (cliente OAuth "App para computador" do projeto lacre-pesquisa)
e secrets/oauth_token.json (gerado pelo login). Escopo só de leitura.
Só stdlib: o login usa o fluxo de loopback (http://127.0.0.1:<porta>) do OAuth para apps instalados.
"""
from __future__ import annotations

import datetime as dt
import http.server
import json
import secrets as rnd
import sqlite3
import sys
import time
import urllib.parse
import urllib.error
import urllib.request
import webbrowser
from pathlib import Path

REPO = Path(__file__).resolve().parents[2]
SEC = REPO / "secrets"
CLIENT, TOKEN = SEC / "oauth_client.json", SEC / "oauth_token.json"
DB = REPO / "data" / "metrics.sqlite"
SCOPES = "https://www.googleapis.com/auth/yt-analytics.readonly https://www.googleapis.com/auth/youtube.readonly"
# Métricas por vídeo (todas da API v2). As de impressão podem não existir para o canal: o script tenta e segue sem elas.
BASE = "views,estimatedMinutesWatched,averageViewDuration,averageViewPercentage,subscribersGained,subscribersLost,likes,comments,shares"
IMPR = "videoThumbnailImpressions,videoThumbnailImpressionsClickRate"


def client():
    d = json.loads(CLIENT.read_text())
    return d.get("installed") or d.get("web")


def post(url, data):
    req = urllib.request.Request(url, urllib.parse.urlencode(data).encode())
    with urllib.request.urlopen(req, timeout=30) as r:
        return json.load(r)


def login():
    c = client(); state = rnd.token_urlsafe(16); got = {}

    class H(http.server.BaseHTTPRequestHandler):
        def do_GET(self):
            q = dict(urllib.parse.parse_qsl(urllib.parse.urlparse(self.path).query))
            got.update(q)
            self.send_response(200); self.end_headers()
            self.wfile.write("Pronto. Pode fechar esta aba.".encode())

        def log_message(self, *a):
            pass

    srv = http.server.HTTPServer(("127.0.0.1", 0), H)
    redir = f"http://127.0.0.1:{srv.server_port}"
    url = c["auth_uri"] + "?" + urllib.parse.urlencode({
        "client_id": c["client_id"], "redirect_uri": redir, "response_type": "code", "scope": SCOPES,
        "access_type": "offline", "prompt": "consent", "state": state})
    print("Abra e clique em Permitir:\n" + url)
    webbrowser.open(url)
    while "code" not in got and "error" not in got:
        srv.handle_request()
    if got.get("state") != state or "code" not in got:
        raise SystemExit(f"login falhou: {got.get('error', 'state diferente')}")
    t = post(c["token_uri"], {"code": got["code"], "client_id": c["client_id"], "client_secret": c["client_secret"],
                               "redirect_uri": redir, "grant_type": "authorization_code"})
    t["obtido"] = time.time(); SEC.mkdir(exist_ok=True); TOKEN.write_text(json.dumps(t)); TOKEN.chmod(0o600)
    print("token salvo em", TOKEN)


def access():
    t = json.loads(TOKEN.read_text())
    if time.time() - t.get("obtido", 0) > t.get("expires_in", 3600) - 120:
        c = client()
        n = post(c["token_uri"], {"refresh_token": t["refresh_token"], "client_id": c["client_id"],
                                   "client_secret": c["client_secret"], "grant_type": "refresh_token"})
        t.update(n); t["obtido"] = time.time(); TOKEN.write_text(json.dumps(t))
    return t["access_token"]


def get(base, params):
    req = urllib.request.Request(base + "?" + urllib.parse.urlencode(params),
                                 headers={"Authorization": "Bearer " + access()})
    with urllib.request.urlopen(req, timeout=30) as r:
        return json.load(r)


def report(**p):
    return get("https://youtubeanalytics.googleapis.com/v2/reports", {"ids": "channel==MINE", **p})


def db():
    DB.parent.mkdir(exist_ok=True)
    con = sqlite3.connect(DB)
    con.executescript("""
    create table if not exists video_metric(coletado text, video text, inicio text, fim text, metrica text, valor real,
        primary key(coletado, video, metrica));
    create table if not exists retencao(coletado text, video text, ratio real, audience_watch_ratio real, relative_perf real,
        primary key(coletado, video, ratio));
    create table if not exists video(video text primary key, titulo text, publicado text);""")
    return con


def meus_videos():
    ch = get("https://www.googleapis.com/youtube/v3/channels", {"part": "contentDetails", "mine": "true"})
    up = ch["items"][0]["contentDetails"]["relatedPlaylists"]["uploads"]
    it = get("https://www.googleapis.com/youtube/v3/playlistItems", {"part": "snippet", "playlistId": up, "maxResults": 50})
    return [(i["snippet"]["resourceId"]["videoId"], i["snippet"]["title"], i["snippet"]["publishedAt"]) for i in it.get("items", [])]


def coleta(ids):
    con = db(); agora = dt.datetime.now(dt.timezone.utc).isoformat(timespec="seconds")
    vids = meus_videos()
    con.executemany("insert or replace into video values(?,?,?)", vids)
    alvo = ids or [v[0] for v in vids]
    fim = dt.date.today().isoformat()
    for v in alvo:
        pub = next((p for i, _, p in vids if i == v), None)
        ini = (pub or "2026-11-01")[:10]
        for mets in (BASE, IMPR):
            try:
                r = report(startDate=ini, endDate=fim, metrics=mets, filters=f"video=={v}")
            except urllib.error.HTTPError as e:
                print(f"{v}: {mets.split(',')[0]}… indisponível ({e.code})"); continue
            cols = [h["name"] for h in r["columnHeaders"]]
            for row in r.get("rows", []):
                con.executemany("insert or replace into video_metric values(?,?,?,?,?,?)",
                                [(agora, v, ini, fim, c, x) for c, x in zip(cols, row)])
        try:
            r = report(startDate=ini, endDate=fim, dimensions="elapsedVideoTimeRatio",
                       metrics="audienceWatchRatio,relativeRetentionPerformance", filters=f"video=={v};audienceType==ORGANIC")
            con.executemany("insert or replace into retencao values(?,?,?,?,?)", [(agora, v, *row) for row in r.get("rows", [])])
        except urllib.error.HTTPError as e:
            print(f"{v}: retenção indisponível ({e.code})")
        print(f"{v}: coletado")
    con.commit()


def mostra(v):
    con = db()
    for m, x, c in con.execute("select metrica, valor, max(coletado) from video_metric where video=? group by metrica", (v,)):
        print(f"{m:40s} {x:>12.2f}  ({c})")


if __name__ == "__main__":
    a = sys.argv[1:] or ["coleta"]
    {"login": lambda: login(), "coleta": lambda: coleta(a[1:]), "mostra": lambda: mostra(a[1])}[a[0]]()
