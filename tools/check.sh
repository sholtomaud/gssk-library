#!/bin/sh
# Everything CI checks: the layout, the READMEs, and each block on the pinned kernel
# (its checks pass, it runs reproducibly, its tests reproduce their observations within
# their fitness, and every parameter has a source). Run tools/setup.sh first.
set -eu
cd "$(dirname "$0")/.."
node tools/layout.ts
node tools/readme.ts --check
find . -name '*.gssk-block.json' -not -path './.studio/*' -not -path './node_modules/*' | sort |
  xargs node .studio/scripts/check-block.ts
