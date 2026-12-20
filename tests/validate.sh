#!/usr/bin/env bash
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
for path in "$ROOT/index.js" "$ROOT/reverie-engine.js"; do
    node --input-type=module --check < "$path"
done
find "$ROOT/src" "$ROOT/data" -name '*.js' -print0 | while IFS= read -r -d '' path; do
    node --input-type=module --check < "$path"
done
node - "$ROOT/panel.html" <<'JS' | node --input-type=module --check
const s=require('fs').readFileSync(process.argv[2],'utf8');
process.stdout.write(s.match(/<script>([\s\S]*)<\/script>/)[1])
JS
python3 - "$ROOT" <<'PY'
from pathlib import Path
import re,json,sys
root=Path(sys.argv[1]);m=json.loads((root/'manifest.json').read_text())
assert (root/m['js']).is_file() and (root/m['css']).is_file()
targets=[]
for p in [root/'index.js', root/'reverie-engine.js', *root.glob('src/**/*.js'), *root.glob('data/**/*.js')]:
    s='\n'.join(line for line in p.read_text().splitlines() if not line.lstrip().startswith('//'))
    for spec in re.findall(r'(?:from\s+|import\s*\(\s*|import\s+)["\'](\.{1,2}/[^"\']+)["\']',s):
        q=(p.parent/spec.split("?")[0]).resolve()
        if q.is_relative_to(root.resolve()):
            assert q.is_file(), (p,spec)
            targets.append(q)
print(f"PASS {len(targets)} internal import references")
# Validate that all native controls have an access route, and that the direct bridge is not registered separately.
j=(root/'src/engine/injection.js').read_text()
assert j.index('ReverieSuiteBridge?.prepare') < j.index('ReverieSuiteBridge?.apply') < j.index('// --- INJECT NPC PORTRAITS')
assert 'if (!isBackgroundGenerationActive()) window.ReverieSuiteBridge?.apply' in j
e=(root/'reverie-engine.js').read_text()
assert 'bus.on(event,apply)' not in e
assert 'window.ReverieSuiteBridge={prepare:prepareFrames,apply:applyNative}' in e
assert not any(re.search('[\u0600-\u06ff]',p.read_text()) for p in [root/'panel.html',root/'reverie-engine.js',*root.glob('src/**/*.js'),*root.glob('data/**/*.js')])
print("PASS single native bridge, English source and runtime file references")
PY
node "$ROOT/tests/regression.cjs"
