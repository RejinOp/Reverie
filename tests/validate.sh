#!/usr/bin/env bash
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
node --input-type=module --check < "$ROOT/index.js"
node - "$ROOT/panel.html" <<'JS' | node --input-type=module --check
const path=process.argv[2],s=require('fs').readFileSync(path,'utf8');
process.stdout.write(s.match(/<script>([\s\S]*)<\/script>/)[1])
JS
node "$ROOT/tests/regression.cjs"
