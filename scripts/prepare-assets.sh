#!/usr/bin/env bash
# Builds app/src/main/assets/www from web/ (index.html, style.css, app.js): copies the page and the fonts,
# and swaps the online font link for the bundled fonts, so the app works offline.
set -euo pipefail
cd "$(dirname "$0")/.."

www=app/src/main/assets/www
mkdir -p "$www/fonts"
cp fonts/*.ttf "$www/fonts/"
cp web/style.css web/app.js "$www/"

{
  printf '<!doctype html>\n<html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover,user-scalable=no">\n'
  cat <<'CSS'
<style>
@font-face { font-family: "Chewy"; src: url("fonts/Chewy-Regular.ttf") format("truetype"); font-weight: 400; font-display: block; }
@font-face { font-family: "Lalezar"; src: url("fonts/Lalezar-Regular.ttf") format("truetype"); font-weight: 400; font-display: block; }
@font-face { font-family: "Vazirmatn"; src: url("fonts/Vazirmatn.ttf") format("truetype"); font-weight: 100 900; font-display: block; }
@font-face { font-family: "Baloo 2"; src: url("fonts/Baloo2.ttf") format("truetype"); font-weight: 400 800; font-display: block; }
</style>
CSS
  printf '</head><body>\n'
  grep -v -E 'fonts\.googleapis\.com|fonts\.gstatic\.com' web/index.html
  printf '\n</body></html>\n'
} > "$www/index.html"

echo "assets ready: $www/index.html"
