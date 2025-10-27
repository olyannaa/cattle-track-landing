from bs4 import BeautifulSoup
from pathlib import Path
raw = Path('1.html').read_bytes()
decoded = raw.decode('cp1251', errors='ignore')
soup = BeautifulSoup(decoded, 'html.parser')
root = soup.find('div', id='root')
if root is None:
    raise SystemExit('root not found')
section = root.find('div', class_=lambda classes: classes and 'min-h-screen' in classes)
if section is None:
    raise SystemExit('section not found')
Path('src/content').mkdir(parents=True, exist_ok=True)
Path('src/content/about.html').write_text(section.decode(), encoding='utf-8')
