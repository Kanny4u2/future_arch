#!/usr/bin/env bash
# Builds the installable WordPress plugin: dist/futurearch-headless.zip
# It bundles the website's current text and photos as starter content.
# Run from the repo root: npm run cms:plugin
set -euo pipefail
cd "$(dirname "$0")/.."

SRC=cms/futurearch-headless
DATA="$SRC/data"

rm -rf "$DATA"
mkdir -p "$DATA/images" dist
node cms/export-content.mjs 2>/dev/null > "$DATA/content.json"

# the photos the starter content uses
for img in $(node -e '
  const c = require("./'"$DATA"'/content.json");
  const imgs = c.work.SERVICE_CATEGORIES.map((t) => t.image.src)
    .concat("/images/founder-strategist.webp")
    .concat((c.posts || []).map((p) => p.image && p.image.src).filter(Boolean));
  console.log(imgs.join("\n"));
'); do
  cp "public$img" "$DATA/images/"
done

rm -f dist/futurearch-headless.zip
(cd cms && zip -qr ../dist/futurearch-headless.zip futurearch-headless -x '*.DS_Store')
echo "Built dist/futurearch-headless.zip ($(du -h dist/futurearch-headless.zip | cut -f1))"
