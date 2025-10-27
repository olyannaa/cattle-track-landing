from pathlib import Path
import re
text = Path('1.html').read_text(encoding='utf-8')
match = re.search(r'<div class="min-h-screen bg-white py-20"', text)
print('found' if match else 'not found')
