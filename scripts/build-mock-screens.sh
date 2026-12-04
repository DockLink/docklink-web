#!/usr/bin/env bash
# Renders the home page's mock product screens to PNG with headless Chrome.
#
#   scripts/mock-screens/erp.html     → public/screens/home-erp.png     (1280x736 @2x)
#   scripts/mock-screens/pos.html     → public/screens/home-pos.png     (1280x736 @2x)
#   scripts/mock-screens/doctor.html  → public/screens/home-doctor.png  (390x845 @3x)
#
# These are designed stand-ins with sample data, not real product screenshots.
# Replace each PNG with a real screenshot (same name, same proportions) when one exists.
#
# Usage: bash scripts/build-mock-screens.sh
set -euo pipefail
cd "$(dirname "$0")/.."

chrome="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
if [[ ! -x "$chrome" ]]; then
  echo "Chrome not found at: $chrome (set CHROME=/path/to/chrome)" >&2
  exit 1
fi

out=public/screens
mkdir -p "$out"

render() { # name width height scale
  local name=$1 w=$2 h=$3 scale=$4
  "$chrome" --headless=new --disable-gpu --hide-scrollbars --no-first-run \
    --force-device-scale-factor="$scale" --window-size="$w,$h" \
    --screenshot="$PWD/$out/home-$name.png" \
    "file://$PWD/scripts/mock-screens/$name.html" >/dev/null 2>&1
  echo "  $out/home-$name.png"
}

echo "Rendering mock screens:"
render erp 1280 736 2
render pos 1280 736 2
render doctor 390 845 3
