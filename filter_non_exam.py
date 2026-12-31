import json
import re
from pathlib import Path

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

BAD_TE_STRICT = [
    "\u0c05\u0c02\u0c21\u0c3e\u0c32 \u0c38\u0c47\u0c15\u0c30\u0c23",
    "\u0c2c\u0c3f\u0c17\u0c4d\u200c\u0c2c\u0c3e\u0c38\u0c4d",
    "\u0c2c\u0c3f\u0c17\u0c4d \u0c2c\u0c3e\u0c38\u0c4d",
    "\u0c2c\u0c3e\u0c15\u0c4d\u0c38\u0c3e\u0c2b\u0c40\u0c38\u0c4d",
    "\u0c1f\u0c4d\u0c30\u0c48\u0c32\u0c30\u0c4d",
    "\u0c1f\u0c40\u0c1c\u0c30\u0c4d",
    "\u0c30\u0c3e\u0c36\u0c3f\u0c2b\u0c32\u0c3e\u0c32\u0c41",
    "\u0c1c\u0c3e\u0c24\u0c15\u0c02",
]

BAD_EN_STRICT = [
    r"\begg collection\b",
    r"\bbigg boss\b",
    r"\bbox office\b",
    r"\btrailer\b",
    r"\bteaser\b",
    r"\bhoroscope\b",
    r"\bgossip\b",
]

def is_junk(text):
    low = str(text or "").lower()
    if any(k in low for k in BAD_TE_STRICT):
        return True
    return any(re.search(pat, low) for pat in BAD_EN_STRICT)

kept_items = [
    it for it in items
    if not is_junk(f"{it.get('title', '')} {it.get('title_te', '')} {it.get('title_en', '')}")
]
kept_quiz = [
    q for q in quiz
    if not is_junk(f"{q.get('question', '')} {q.get('questionEn', '')}")
]

p.write_text(
    "window.LOCAL_DAILY_NEWS = "
    + json.dumps(kept_items, ensure_ascii=False, indent=2)
    + ";\nwindow.LOCAL_DAILY_QUIZ = "
    + json.dumps(kept_quiz, ensure_ascii=False, indent=2)
    + ";\n",
    encoding="utf-8",
)

ip = Path("index.html")
h = ip.read_text(encoding="utf-8-sig")
h = re.sub(r"daily-feed\.js(\?v=[^\"']+)?", "daily-feed.js?v=202612311134", h)
ip.write_text(h, encoding="utf-8")
print(f"OK: Restored feed; removed {len(items) - len(kept_items)} junk items; kept {len(kept_items)} news")
