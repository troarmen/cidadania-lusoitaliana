#!/usr/bin/env python3
"""
Servidor de desenvolvimento para o site Cidadania Lusoitaliana.

Serve os arquivos estáticos da pasta do projeto, sem dependências externas
(usa apenas a biblioteca padrão do Python). Bom o suficiente para
desenvolver e revisar a proposta localmente.

Uso:
    python3 serve.py            # porta padrão 8000
    python3 serve.py 3000       # porta personalizada
"""

import http.server
import socketserver
import sys
import webbrowser
from pathlib import Path

# Sempre serve a pasta onde este arquivo está, não o diretório atual.
ROOT = Path(__file__).resolve().parent


class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def end_headers(self):
        # Evita cache durante o desenvolvimento para sempre ver a versão atual.
        self.send_header("Cache-Control", "no-store, max-age=0")
        super().end_headers()

    def log_message(self, fmt, *args):
        # Log enxuto e legível.
        print(f"  {self.address_string()} — {fmt % args}")


def main():
    port = 8000
    if len(sys.argv) > 1:
        try:
            port = int(sys.argv[1])
        except ValueError:
            print(f"Porta inválida: {sys.argv[1]!r}. Usando 8000.")

    url = f"http://localhost:{port}/"

    with socketserver.TCPServer(("", port), Handler) as httpd:
        print("=" * 52)
        print("  Cidadania Lusoitaliana — servidor de desenvolvimento")
        print("=" * 52)
        print(f"  Servindo: {ROOT}")
        print(f"  Endereço: {url}")
        print("  Pressione Ctrl+C para encerrar.")
        print("=" * 52)
        try:
            webbrowser.open(url)
        except Exception:
            pass
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\nServidor encerrado. Até logo!")


if __name__ == "__main__":
    main()
