#!/usr/bin/env bash
# Renders the mock product screens to PNG with headless Chrome.
#
# Home page:
#   scripts/mock-screens/erp.html     → public/screens/home-erp.png     (1280x736 @2x)
#   scripts/mock-screens/pos.html     → public/screens/home-pos.png     (1280x736 @2x)
#   scripts/mock-screens/doctor.html  → public/screens/home-doctor.png  (390x845 @3x)
#
# Product pages (one per CMS visual key, plus each product's hero):
#   scripts/mock-screens/products/<name>.html → public/screens/<name>.png
#   doctor-* are phone screens (390x845 @3x); the rest are desktop (1280x736 @2x).
#
# Service pages (one per CMS visual key, plus each service's hero):
#   scripts/mock-screens/services/<name>.html → public/screens/<name>.png
#   These show EXAMPLE client work for fictional businesses; the site tags them "Example".
#   mobile-hero(-android), mobile-ui and mobile-offline are phone screens; the rest are desktop.
#
# These are designed stand-ins with sample data, not real product screenshots.
# Replace each PNG with a real screenshot (same name, same proportions) when one exists.
#
# Usage: bash scripts/build-mock-screens.sh [name ...]   (no names: render everything)
set -euo pipefail
cd "$(dirname "$0")/.."

chrome="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
if [[ ! -x "$chrome" ]]; then
  echo "Chrome not found at: $chrome (set CHROME=/path/to/chrome)" >&2
  exit 1
fi

out=public/screens
mkdir -p "$out"

render() { # source.html output.png width height scale
  local src=$1 png=$2 w=$3 h=$4 scale=$5
  "$chrome" --headless=new --disable-gpu --hide-scrollbars --no-first-run \
    --allow-file-access-from-files --force-device-scale-factor="$scale" --window-size="$w,$h" \
    --screenshot="$PWD/$png" "file://$PWD/$src" >/dev/null 2>&1
  echo "  $png"
}

wanted() { # no names given, or this name is one of them
  [[ ${#names[@]} -eq 0 ]] && return 0
  local n
  for n in "${names[@]}"; do [[ $n == "$1" ]] && return 0; done
  return 1
}

names=("$@")
echo "Rendering mock screens:"

for name in erp pos doctor; do
  wanted "home-$name" || continue
  if [[ $name == doctor ]]; then size=(390 845 3); else size=(1280 736 2); fi
  render "scripts/mock-screens/$name.html" "$out/home-$name.png" "${size[@]}"
done

for src in scripts/mock-screens/products/*.html scripts/mock-screens/services/*.html; do
  name=$(basename "$src" .html)
  wanted "$name" || continue
  case $name in
    doctor-* | mobile-hero | mobile-hero-android | mobile-ui | mobile-offline) size=(390 845 3) ;;
    *) size=(1280 736 2) ;;
  esac
  render "$src" "$out/$name.png" "${size[@]}"
done
