import json
import re
from pathlib import Path
raw = Path('1.html').read_bytes()
decoded = raw.decode('cp1251', errors='ignore')
match = re.search(r'patchList\s*:\s*(\[.*?\])\s*,\s*\n\s*};', decoded, re.S)
if not match:
    raise SystemExit('patchList not found')
patch_list = json.loads(match.group(1))
for entry in patch_list:
    text = entry.get('innerText')
    if text:
        print(text.strip())
