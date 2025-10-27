from pathlib import Path
text = Path('1.html').read_text(encoding='utf-8')
for match in ['О продукте', 'Наши принципы', 'Почему выбирают', 'Интеграция', 'Разработано']:
    if match in text:
        print(match)
