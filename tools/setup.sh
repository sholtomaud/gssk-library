#!/bin/sh
# Check out GSSK Studio at the commit in STUDIO_PIN into .studio/: its block reader, the pinned
# GSSK kernel (vendor/gssk/) and scripts/check-block.ts are what every block is checked with.
set -eu
cd "$(dirname "$0")/.."
pin=$(cat STUDIO_PIN)
if [ ! -d .studio/.git ]; then
  git clone --quiet --filter=blob:none https://github.com/sholtomaud/gssk-studio .studio
fi
git -C .studio fetch --quiet origin "$pin"
git -C .studio checkout --quiet --detach "$pin"
(cd .studio && npm ci --ignore-scripts --no-audit --no-fund --silent)
(cd .studio && node scripts/gssk-verify.ts)
