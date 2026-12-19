#!/usr/bin/env bash
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
node --input-type=module --check < "$ROOT/index.js"
python -m json.tool "$ROOT/manifest.json" >/dev/null
python -m json.tool "$ROOT/Presets/Reverie-1.1.1.json" >/dev/null
python - <<'PY' "$ROOT"
from pathlib import Path
import re,sys
root=Path(sys.argv[1])
html=(root/'panel.html').read_text()
index=(root/'index.js').read_text()
script=re.search(r'<script>([\s\S]*)</script>',html)
if not script: raise SystemExit('panel script missing')
check=root/'tests/panel-check.js'
check.write_text(script.group(1))
for label,text in [('panel',html),('index',index)]:
    if re.search(r'[\u0600-\u06ff]',text): raise SystemExit(f'Arabic UI/source text found in {label}')
    if re.search(r'\bsample\b',text,re.I): raise SystemExit(f'demonstration label found in {label}')
    if re.search(r'\bprompt\s*\(',text,re.I): raise SystemExit(f'browser prompt() call found in {label}')
for tag in ['RV_Cast','RV_World','RV_Continuity','RV_Notebook']:
    if f"tag:'{tag}'" not in html: raise SystemExit(f'missing {tag}')
for family in ['Gemini Pro','Gemini Flash','Claude','Big Open Models','Fast Models','Overthinkers','Local','Universal']:
    if family not in html: raise SystemExit(f'missing model family {family}')
for feature in ['function openBlockEditor','function reviewDuplicateNames','function modelPicker','Use this loadout','worldSameCharacter']:
    if feature not in html+index: raise SystemExit(f'missing feature {feature}')
print('Reverie 1.1.1 source checks passed')
PY
node --check "$ROOT/tests/panel-check.js"
rm -f "$ROOT/tests/panel-check.js"
echo "All portable checks passed."
