from pathlib import Path
text = Path('1.html').read_bytes()
decoded = text.decode('cp1251', errors='ignore')
print(decoded[:500])
