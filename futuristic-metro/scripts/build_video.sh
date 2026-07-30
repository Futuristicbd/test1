#!/usr/bin/env bash
# Usage: build_video.sh <source.mp4> <out.mp4>
set -e
SRC="$1"; OUT="${2:-futuristic_bd_metro.mp4}"
DIR="$(cd "$(dirname "$0")/.." && pwd)"; A="$DIR/assets"
ffmpeg -y -i "$SRC" -i "$A/overlay_frame.png" -loop 1 -framerate 30 -t 6 -i "$A/nose_badge.png" \
 -filter_complex "[0:v][1:v]overlay=0:0[b];\
[2:v]format=rgba,colorchannelmixer=aa=0.90,fade=t=in:st=2.45:d=0.28:alpha=1,fade=t=out:st=3.68:d=0.22:alpha=1[dec];\
[b][dec]overlay=112:452:enable='between(t,2.45,3.9)',format=yuv420p[v]" \
 -map "[v]" -map 0:a -c:v libx264 -crf 18 -preset medium -c:a aac -b:a 160k -movflags +faststart "$OUT"
