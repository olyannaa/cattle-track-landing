from pathlib import Path
raw = Path('1.html').read_bytes()
decoded = raw.decode('cp1251', errors='ignore')
print(decoded[500:1500])
