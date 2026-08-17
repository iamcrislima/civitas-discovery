# Servidor local de desenvolvimento.
#
# Igual ao `python -m http.server`, mas manda Cache-Control: no-store — sem isso o
# navegador guarda o index.html e você vê o texto novo (o content.json é buscado com
# ?v= de timestamp, sempre fresco) dentro do HTML antigo: nav velha, CSS velho.
#
#   python serve.py            → http://localhost:8000
#   python serve.py 8080       → outra porta
import sys
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer


class SemCache(SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header('Cache-Control', 'no-store, must-revalidate')
        self.send_header('Pragma', 'no-cache')
        self.send_header('Expires', '0')
        super().end_headers()


porta = int(sys.argv[1]) if len(sys.argv) > 1 else 8000
print(f'Civitas em http://localhost:{porta}  (Ctrl+C para parar)')
ThreadingHTTPServer(('', porta), SemCache).serve_forever()
