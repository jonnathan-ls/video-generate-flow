#!/usr/bin/env python3
"""Servidor estático da página de produção com suporte a Range (pular no vídeo).

uso: python3 tools/app/serve.py [porta=8780] [pasta=tools/midia/catalogo]
O http.server padrão ignora Range, e o navegador não consegue pular para um tempo do vídeo.
Também serve a mesa de prévia (/mesa/..., ver mesa.py).
"""
import os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import mesa
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer


class Handler(SimpleHTTPRequestHandler):
    def translate_path(self, path):
        alvo = getattr(self, "_mesa_path", None)
        if alvo is not None:
            return str(alvo)
        p = super().translate_path(path)
        if not os.path.exists(p):
            r = mesa.arquivo_raiz(self)  # /clips/... e /nimel_kit.js pedidos pela cena aberta na mesa
            if r:
                return str(r)
        return p

    def do_POST(self):
        self._mesa_path = self._mesa_cookie = None
        if not mesa.post(self):
            self.send_error(404)

    def send_head(self):
        self._mesa_path = self._mesa_cookie = None
        m = mesa.get(self)
        if m is True:
            return None
        if m is False:
            self.send_error(404)
            return None
        if m is not None:
            self._mesa_path = m
        rng = self.headers.get("Range")
        path = self.translate_path(self.path)
        if not rng or not os.path.isfile(path):
            return super().send_head()
        m = re.match(r"bytes=(\d*)-(\d*)", rng)
        size = os.path.getsize(path)
        if not m:
            return super().send_head()
        a, b = m.groups()
        if a == "":
            start, end = max(0, size - int(b or 0)), size - 1
        else:
            start, end = int(a), min(int(b) if b else size - 1, size - 1)
        if start >= size:
            self.send_error(416)
            return None
        f = open(path, "rb")
        f.seek(start)
        self.send_response(206)
        self.send_header("Content-Type", self.guess_type(path))
        self.send_header("Accept-Ranges", "bytes")
        self.send_header("Content-Range", f"bytes {start}-{end}/{size}")
        self.send_header("Content-Length", str(end - start + 1))
        self.end_headers()
        self._resta = end - start + 1
        return f

    def copyfile(self, src, dst):
        resta = getattr(self, "_resta", None)
        if resta is None:
            return super().copyfile(src, dst)
        try:
            while resta > 0:
                buf = src.read(min(1 << 16, resta))
                if not buf:
                    break
                dst.write(buf)
                resta -= len(buf)
        except (BrokenPipeError, ConnectionResetError):
            pass
        finally:
            self._resta = None

    def end_headers(self):
        self.send_header("Accept-Ranges", "bytes")
        self.send_header("Cache-Control", "no-cache")
        if getattr(self, "_mesa_cookie", None):
            self.send_header("Set-Cookie", f"mesa_cena={self._mesa_cookie}; Path=/; SameSite=Lax")
            self._mesa_cookie = None
        super().end_headers()

    def log_message(self, *a):
        pass


if __name__ == "__main__":
    porta = int(sys.argv[1]) if len(sys.argv) > 1 else 8780
    pasta = sys.argv[2] if len(sys.argv) > 2 else "tools/midia/catalogo"
    ThreadingHTTPServer(("0.0.0.0", porta), partial(Handler, directory=pasta)).serve_forever()
