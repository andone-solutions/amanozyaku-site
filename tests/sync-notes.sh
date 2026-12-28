#!/bin/sh
# Runs sync-notes.sh in a temporary copy of the site.
set -eu
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT
fail() { echo "FAIL: $1" >&2; exit 1; }

mkdir -p "$TMP/site/notes" "$TMP/src"
cp "$ROOT/sync-notes.sh" "$TMP/site/"
echo old > "$TMP/site/notes/removed.html"
echo chapter > "$TMP/src/chapter.html"
echo memo > "$TMP/src/README.md"

# A broken source must fail and leave the published notes alone.
printf '<title>T</title>\n' > "$TMP/src/index.html"
if "$TMP/site/sync-notes.sh" "$TMP/src" 2> /dev/null; then fail "accepted an index.html without the shell"; fi
[ "$(ls "$TMP/site/notes")" = removed.html ] || fail "a failed sync changed notes/"

printf '<title>T</title>\n<div class="shell">\nbody\n</div>\n' > "$TMP/src/index.html"
"$TMP/site/sync-notes.sh" "$TMP/src" > /dev/null
[ "$(ls "$TMP/site/notes" | tr '\n' ' ')" = "chapter.html index.html " ] || fail "notes/ does not mirror the source"
[ "$(tr -d '\n' < "$TMP/site/notes/index.html" | sed 's/.*<title>/<title>/')" = \
  '<title>T</title></head><body><div class="shell">body</div></body></html>' ] || fail "index.html is not wrapped"
echo ok
