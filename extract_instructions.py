from bs4 import BeautifulSoup
from pathlib import Path
soup = BeautifulSoup(Path("2.html").read_text(encoding="utf-8"), "html.parser")
root = soup.find('div', id='root')
main = root.find('div', class_='min-h-screen bg-white pt-16')
print(main.prettify())
