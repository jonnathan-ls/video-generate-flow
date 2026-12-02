#!/usr/bin/env python3
"""Servidor estático da página de produção com suporte a Range (pular no vídeo).

uso: python3 pipeline/catalogo/serve.py [porta=8780] [pasta=media/catalogo]
O http.server padrão ignora Range, e o navegador não consegue pular para um tempo do vídeo.
"""
import os, re, sys
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer


class Handler(SimpleHTTPRequestHandler):
    def send_head(self):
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
        super().end_headers()

    def log_message(self, *a):
        pass


if __name__ == "__main__":
    porta = int(sys.argv[1]) if len(sys.argv) > 1 else 8780
    pasta = sys.argv[2] if len(sys.argv) > 2 else "media/catalogo"
    ThreadingHTTPServer(("0.0.0.0", porta), partial(Handler, directory=pasta)).serve_forever()
