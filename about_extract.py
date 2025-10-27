from pathlib import Path
lines = Path('about_text_raw.txt').read_text(encoding='utf-8').splitlines()
converted = []
for line in lines:
    if ': ' not in line:
        continue
    prefix, text = line.split(': ', 1)
    try:
        fixed = text.encode('cp1251').decode('utf-8')
    except Exception:
        fixed = text
    converted.append(f"{prefix}: {fixed}")
Path('about_text_converted.txt').write_text('\n'.join(converted), encoding='utf-8')
