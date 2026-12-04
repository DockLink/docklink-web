#!/usr/bin/env bash
# Builds the homepage scroll-hero video from the Google Flow clips.
#
#   flow-assets/clip-1.mp4   "The paper trail"
#   flow-assets/clip-2.mp4   "Paper becomes the system" (ends on the logo)
#   flow-assets/clip-3.mp4   "Into the product" (ends on an empty window)
#
# With no clips present it builds a placeholder from flow-assets/flow-end-frame-logo.png.
#
# Output (all in public/hero/):
#   hero-scrub.mp4   1280px, every frame a keyframe so scroll-scrubbing seeks instantly
#   hero-poster.jpg  the first frame, shown while the video loads
#
# Usage: bash scripts/build-hero-video.sh
set -euo pipefail
cd "$(dirname "$0")/.."

out=public/hero
mkdir -p "$out"
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT

if [[ -f flow-assets/clip-1.mp4 && -f flow-assets/clip-2.mp4 && -f flow-assets/clip-3.mp4 ]]; then
  echo "Joining the three Flow clips…"
  ffmpeg -y -loglevel error \
    -i flow-assets/clip-1.mp4 -i flow-assets/clip-2.mp4 -i flow-assets/clip-3.mp4 \
    -filter_complex "[0:v]scale=1920:1080,setsar=1,fps=30[a];[1:v]scale=1920:1080,setsar=1,fps=30[b];[2:v]scale=1920:1080,setsar=1,fps=30[c];[a][b][c]concat=n=3:v=1:a=0[v]" \
    -map "[v]" -c:v libx264 -crf 12 -pix_fmt yuv420p "$tmp/source.mp4"
else
  echo "No Flow clips yet: building the placeholder from the logo frame…"
  # 8s: logo fades up from navy and settles, holds, then the camera pushes into the gear.
  ffmpeg -y -loglevel error -loop 1 -framerate 30 -i flow-assets/flow-end-frame-logo.png \
    -vf "zoompan=z='if(lt(on,60),0.8+on/60*0.2,if(lt(on,150),1,1+pow((on-150)/90,2)*1.6))':d=1:s=1920x1080:fps=30:x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)',fade=in:0:60:color=0x0a1a3f" \
    -frames:v 240 -c:v libx264 -crf 12 -pix_fmt yuv420p "$tmp/source.mp4"
fi

echo "Encoding for scroll-scrubbing…"
# -g 1: every frame is a keyframe, so setting currentTime never waits on a decode chain.
ffmpeg -y -loglevel error -i "$tmp/source.mp4" \
  -vf "scale=1280:-2" -c:v libx264 -preset slow -crf 26 -g 1 -pix_fmt yuv420p \
  -movflags +faststart -an "$out/hero-scrub.mp4"

# Poster is the video's first frame, so nothing jumps when the video takes over
ffmpeg -y -loglevel error -i "$tmp/source.mp4" -frames:v 1 -vf "scale=1600:-2" -q:v 4 "$out/hero-poster.jpg"

ls -lh "$out"
