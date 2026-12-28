#!/bin/sh
# Copy the orbital mechanics notes from the app repo (the source of truth) into notes/.
# The app repo's index.html is written for Claude artifacts and omits the document skeleton,
# so it is wrapped here to stand alone on GitHub Pages.
set -eu
SRC="${1:-../../kk0000-kk/amanozyaku/docs/orbit-mechanics}"
DST="$(dirname "$0")/notes"
grep -q '^<div class="shell">' "$SRC/index.html" || { echo "no usable index.html in $SRC" >&2; exit 1; }
# Start empty so that chapters removed from the source disappear here too.
rm -rf "$DST"
mkdir -p "$DST"
for f in "$SRC"/*; do
  case "$(basename "$f")" in
    index.html|README.md) ;;
    *) cp "$f" "$DST/" ;;
  esac
done
{
  printf '<!doctype html>\n<html lang="ja">\n<head>\n<meta charset="utf-8">\n'
  printf '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n'
  # head-level tags (title, meta, link, script) stay in <head>; the rest becomes <body>
  awk '/^<div class="shell">/{exit} {print}' "$SRC/index.html"
  printf '</head>\n<body>\n'
  awk 'f||/^<div class="shell">/{f=1; print}' "$SRC/index.html"
  printf '</body>\n</html>\n'
} > "$DST/index.html"
echo "synced notes from $SRC"
