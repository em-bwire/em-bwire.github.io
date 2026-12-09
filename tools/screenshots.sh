#!/usr/bin/env bash
# ---------------------------------------------------------------
# framwork.me — turn raw captures into web-ready covers
#
#   1. drop screenshots in  tools/captures/<slug>.png
#      (slug = the app's slug in data/apps.js, e.g. movieland.png)
#   2. run                  ./tools/screenshots.sh
#   3. commit               assets/img/<slug>.jpg
#
# Any app without a capture keeps its drawn CSS preview.
# ---------------------------------------------------------------
set -euo pipefail
cd "$(dirname "$0")/.."

SRC="tools/captures"
OUT="assets/img"
WIDTH="${WIDTH:-1440}"
QUALITY="${QUALITY:-82}"

if command -v magick >/dev/null 2>&1; then CONVERT="magick"; 
elif command -v convert >/dev/null 2>&1; then CONVERT="convert";
else echo "✗ ImageMagick is required (brew install imagemagick / apt install imagemagick)"; exit 1; fi

mkdir -p "$OUT"
shopt -s nullglob
files=("$SRC"/*.png "$SRC"/*.jpg "$SRC"/*.jpeg "$SRC"/*.webp)
if [ ${#files[@]} -eq 0 ]; then
  echo "· nothing in $SRC — add <slug>.png files first"
  exit 0
fi

for f in "${files[@]}"; do
  base="$(basename "$f")"; slug="${base%.*}"
  "$CONVERT" "$f" -auto-orient -resize "${WIDTH}x>" -strip -interlace Plane -quality "$QUALITY" "$OUT/$slug.jpg"
  printf "  ✓ %-22s → %s (%s)\n" "$base" "$OUT/$slug.jpg" "$(du -h "$OUT/$slug.jpg" | cut -f1)"
done

# which apps still have no screenshot?
echo
echo "· still using drawn previews:"
grep -o 'slug: "[^"]*"' data/apps.js | cut -d'"' -f2 | while read -r s; do
  [ -f "$OUT/$s.jpg" ] || echo "    - $s"
done
