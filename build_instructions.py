from bs4 import BeautifulSoup
from pathlib import Path
soup = BeautifulSoup(Path("2.html").read_text(encoding="utf-8"), "html.parser")
root = soup.find('div', id='root')
main = root.find('div', class_='min-h-screen bg-white pt-16')
# Replace images with placeholders
for img in main.find_all('img'):
    placeholder = soup.new_tag('div')
    classes = img.get('class', [])
    classes.append('image-placeholder')
    placeholder['class'] = classes
    placeholder['style'] = 'background-color: #f2f3f5; border-radius: inherit; width: 100%; height: 100%;'
    img.replace_with(placeholder)
Path('src/content').mkdir(parents=True, exist_ok=True)
Path('src/content/instructions.html').write_text(main.prettify(), encoding='utf-8')
