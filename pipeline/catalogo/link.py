#!/usr/bin/env python3
"""Link do app local pelo IP da máquina na rede (o usuário abre no celular; nunca mandar localhost).

Uso:  python3 pipeline/catalogo/link.py [pagina]      ex.: link.py pesquisa.html → http://192.168.15.10:8780/pesquisa.html
O IP é lido na hora (o roteador pode trocar o IP); se o celular não abrir, liberar a porta:
  sudo ufw allow from 192.168.15.0/24 to any port 8780 proto tcp
"""
import socket
import sys

PORTA = 8780


def ip_rede() -> str:
    s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
    try:
        s.connect(("1.1.1.1", 80))  # não envia nada: só escolhe a interface da rota padrão
        return s.getsockname()[0]
    except OSError:
        return "127.0.0.1"
    finally:
        s.close()


def link(pagina: str = "") -> str:
    return f"http://{ip_rede()}:{PORTA}/{pagina.lstrip('/')}"


if __name__ == "__main__":
    print(link(sys.argv[1] if len(sys.argv) > 1 else ""))
