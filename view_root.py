from bs4 import BeautifulSoup
from pathlib import Path

soup = BeautifulSoup(Path('1.html').read_text(encoding='utf-8'), 'html.parser')
root = soup.find('div', id='root')
print(root and root.decode()[:500])
