"""Ricostruisce soul-art-hotel-guide.html: tutto il sito in un unico file.

Uso (Windows, Mac, Linux, sessioni cloud):  python build.py   oppure   python3 build.py
"""
import base64
import json
import pathlib
import re

ROOT = pathlib.Path(__file__).resolve().parent
OUTPUT = ROOT / "soul-art-hotel-guide.html"
# Stesso ordine di index.html: app.js usa le costanti dei file dati
JS_FILES = ["js/data-translations.js", "js/data-poi.js", "js/data-transit.js", "js/app.js"]


def read(path):
    return (ROOT / path).read_text(encoding="utf-8")


html = read("index.html")
html = html.replace('<link rel="stylesheet" href="css/style.css" />', "<style>" + read("css/style.css") + "</style>")
logo = base64.b64encode((ROOT / "img/logo-hotel.png").read_bytes()).decode()
html = html.replace('src="img/logo-hotel.png"', 'src="data:image/png;base64,' + logo + '"')
for path in JS_FILES[:-1]:
    html = html.replace('<script src="' + path + '"></script>', "")
# Il file singolo non ha la cartella img/: le miniature dei segnaposto vanno incorporate (app.js usa THUMBS_INLINE)
thumbs = {p.stem: "data:image/jpeg;base64," + base64.b64encode(p.read_bytes()).decode()
          for p in sorted((ROOT / "img/thumbs").glob("*.jpg"))}
thumbs_js = "const THUMBS_INLINE = " + json.dumps(thumbs) + ";"
combined = "\n\n".join([read(path) for path in JS_FILES[:-1]] + [thumbs_js, read(JS_FILES[-1])])
html = html.replace('<script src="js/app.js"></script>', "<script>" + combined + "</script>")
# Il file singolo si apre anche senza server: il Service Worker non avrebbe senso
html = re.sub(r"<script>\s*// Registra il Service Worker.*?</script>", "", html, flags=re.DOTALL)

if 'src="js/' in html or 'href="css/' in html:
    raise SystemExit("ERRORE: uno script o il CSS non è stato incorporato (index.html è cambiato?)")

OUTPUT.write_text(html, encoding="utf-8")
print("Done.", len(html), "bytes ->", OUTPUT.name)
