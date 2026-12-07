#!/usr/bin/env bash
# Builds the downloadable CV PDFs (EN + ES) from src/cv/index.html, with headless Chromium in Docker.
# Run it again whenever the CV changes:   bash scripts/build-cv-pdf.sh
# Output: src/assets/pdf/cv/natalia-martin-macias-cv-en.pdf and ...-es.pdf
set -euo pipefail

cd "$(dirname "$0")/.."
ROOT="$(pwd -W 2>/dev/null || pwd)"          # Windows path under Git Bash, POSIX path elsewhere
OUT_DIR="src/assets/pdf/cv"
NET="cv-pdf-$$"
WEB="cv-pdf-web-$$"
CHROME_IMAGE="zenika/alpine-chrome:latest"

mkdir -p "$OUT_DIR"
cleanup() { docker rm -f "$WEB" >/dev/null 2>&1 || true; docker network rm "$NET" >/dev/null 2>&1 || true; }
trap cleanup EXIT

# The site, served by the same nginx as production (fonts and paths behave exactly as online)
docker network create "$NET" >/dev/null
MSYS_NO_PATHCONV=1 docker run -d --rm --name "$WEB" --network "$NET" \
  -v "$ROOT/src:/usr/share/nginx/html:ro" \
  -v "$ROOT/nginx/default.conf:/etc/nginx/conf.d/default.conf:ro" \
  nginxinc/nginx-unprivileged:1.29-alpine-slim >/dev/null
sleep 2

for lang in en es; do
  MSYS_NO_PATHCONV=1 docker run --rm --network "$NET" \
    -v "$ROOT/$OUT_DIR:/out" \
    "$CHROME_IMAGE" \
    --no-sandbox --disable-gpu --hide-scrollbars \
    --no-pdf-header-footer --virtual-time-budget=10000 \
    --print-to-pdf="/out/natalia-martin-macias-cv-$lang.pdf" \
    "http://$WEB:8080/cv/index.html?lang=$lang" 2>/dev/null
  echo "OK  $OUT_DIR/natalia-martin-macias-cv-$lang.pdf"
done
