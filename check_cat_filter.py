import re
from pathlib import Path

s = Path("script.js").read_text(encoding="utf-8-sig")
for idx, line in enumerate(s.splitlines(), 1):
    if "category" in line or "activeCat" in line or "data-cat" in line or "u0c05" in line.lower():
        print(f"script.js:{idx}: {ascii(line[:140])}")

h = Path("index.html").read_text(encoding="utf-8-sig")
for idx, line in enumerate(h.splitlines(), 1):
    if "data-cat" in line or "u0c05" in line.lower() or "international" in line.lower():
        print(f"index.html:{idx}: {ascii(line[:140])}")

sw = Path("sw.js")
if sw.exists():
    swt = sw.read_text(encoding="utf-8-sig")
    swt = re.sub(r'(["\'])[a-zA-Z0-9._-]+-v?\d{4,}\1', '"telugu-ca-v202612311147"', swt)
    sw.write_text(swt, encoding="utf-8")
    print("OK: sw.js cache updated")

h = re.sub(r"daily-feed\.js(\?v=[^\"']+)?", "daily-feed.js?v=202612311147", h)
h = re.sub(r"script\.js(\?v=[^\"']+)?", "script.js?v=202612311147", h)
Path("index.html").write_text(h, encoding="utf-8")
print("OK: index.html cache versions updated")
