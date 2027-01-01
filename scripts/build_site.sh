#!/bin/sh
# Stelt de website samen in de map site/: voorpagina, privacy, support en het spel in spelen/.
set -eu
cd "$(dirname "$0")/.."
rm -rf site
mkdir -p site/spelen site/screenshots/en site/screenshots/nl
cp website/*.html site/
cp -R www/. site/spelen/
cp ios/App/App/Assets.xcassets/AppIcon.appiconset/AppIcon-512@2x.png site/icon.png
cp AppStore/screenshots/en-US/iphone-*.png site/screenshots/en/
cp AppStore/screenshots/nl-NL/iphone-*.png site/screenshots/nl/
# Een kenmerk van de inhoud achter elk script en de stijl, zodat browsers na een update nooit een oud bestand gebruiken.
python3 - <<'PY'
import hashlib, pathlib, re
folder = pathlib.Path("site/spelen")
page = folder / "index.html"
def mark(match):
    digest = hashlib.sha256((folder / match[2]).read_bytes()).hexdigest()[:10]
    return f'{match[1]}{match[2]}?v={digest}"'
html, count = re.subn(r'((?:src|href)=")([\w./-]+\.(?:js|css))"', mark, page.read_text(encoding="utf-8"))
assert count >= 10, f"only {count} files marked"
# Safari toont hiermee bovenaan een balk naar de app. Alleen op de website, niet in de app zelf.
assert html.count("</title>") == 1
html = html.replace("</title>", '</title><meta name="apple-itunes-app" content="app-id=6854047146">')
page.write_text(html, encoding="utf-8")
PY
