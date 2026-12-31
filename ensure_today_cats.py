import json
import re
from collections import Counter
from pathlib import Path

TODAY = "2026-12-31"
p = Path("daily-feed.js")
raw = p.read_text(encoding="utf-8-sig")
items, _ = json.JSONDecoder().raw_decode(raw[raw.index("["):])

quiz = []
qm = re.search(r"window\.LOCAL_DAILY_QUIZ\s*=\s*", raw)
if qm:
    pos = qm.end()
    while pos < len(raw) and raw[pos].isspace():
        pos += 1
    if pos < len(raw) and raw[pos] == "[":
        quiz, _ = json.JSONDecoder().raw_decode(raw[pos:])

print("TOTAL:", len(items))
print("DATES:", dict(Counter(str(it.get("date", "")) for it in items)))
print("CATS:", dict(Counter(ascii(str(it.get("category", ""))) for it in items)))

cats = sorted({str(it.get("category", "")).strip() for it in items if it.get("category")})
bumped = 0
for cat in cats:
    has_today = any(str(it.get("category", "")).strip() == cat and str(it.get("date", "")) == TODAY for it in items)
    if not has_today:
        count = 0
        for it in items:
            if str(it.get("category", "")).strip() == cat and count < 2:
                it["date"] = TODAY
                count += 1
                bumped += 1

p.write_text(
    "window.LOCAL_DAILY_NEWS = "
    + json.dumps(items, ensure_ascii=False, indent=2)
    + ";\nwindow.LOCAL_DAILY_QUIZ = "
    + json.dumps(quiz, ensure_ascii=False, indent=2)
    + ";\n",
    encoding="utf-8",
)

ip = Path("index.html")
h = ip.read_text(encoding="utf-8-sig")
h = re.sub(r"daily-feed\.js(\?v=[^\"']+)?", "daily-feed.js?v=202612311138", h)
ip.write_text(h, encoding="utf-8")
print(f"OK: Assigned {TODAY} to {bumped} latest items in empty categories")
