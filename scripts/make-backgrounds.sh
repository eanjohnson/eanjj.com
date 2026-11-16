#!/usr/bin/env bash
# Export background photos for the site: resized, metadata stripped, AVIF + JPEG.
# Usage: scripts/make-backgrounds.sh [source-dir]
set -euo pipefail
SRC="${1:-$HOME/cameras/Casio Backups/7-1-26}"
OUT="$(cd "$(dirname "$0")/.." && pwd)/src/assets/bg"
mkdir -p "$OUT"

# name | source file | crop (ImageMagick geometry, empty for none)
PHOTOS=(
  "pines-morning|CIMG4234.JPG|"
  "oak-mist|CIMG4225.JPG|"
  "meadow-pines|CIMG4246.JPG|3400x2550+248+0"
)

for entry in "${PHOTOS[@]}"; do
  IFS='|' read -r name file crop <<<"$entry"
  for w in 2560 1280; do
    args=("$SRC/$file" -auto-orient)
    [ -n "$crop" ] && args+=(-crop "$crop" +repage)
    args+=(-resize "${w}x" -strip)
    magick "${args[@]}" -quality 82 -interlace Plane "$OUT/$name-$w.jpg"
    magick "${args[@]}" -quality 55 "$OUT/$name-$w.avif"
  done
  echo "exported $name"
done
