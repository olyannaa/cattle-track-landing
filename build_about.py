from bs4 import BeautifulSoup
from pathlib import Path
soup = BeautifulSoup(Path("1.html").read_text(encoding="utf-8"), "html.parser")
root = soup.find('div', id='root')
# Determine main content: maybe first div with class min-h-screen? inspect
main = root.find('div', class_='min-h-screen bg-white py-20')
if main is None:
    candidates = root.find_all('div')
    main = None
    for div in candidates:
        classes = div.get('class', []) or []
        if 'min-h-screen' in classes:
            main = div
            break
if main is None:
    raise SystemExit('Main content not found')
for img in main.find_all('img'):
    placeholder = soup.new_tag('div')
    classes = img.get('class', [])
    classes.append('image-placeholder')
    placeholder['class'] = classes
    placeholder['style'] = 'background-color: #f2f3f5; border-radius: inherit; width: 100%; height: 100%; min-height: 240px;'
    img.replace_with(placeholder)
Path('src/content').mkdir(parents=True, exist_ok=True)
Path('src/content/about.html').write_text(main.prettify(), encoding='utf-8')
