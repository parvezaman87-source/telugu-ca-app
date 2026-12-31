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

BAD_TE = [
    "\u0c05\u0c02\u0c21\u0c3e\u0c32 \u0c38\u0c47\u0c15\u0c30\u0c23",
    "\u0c39\u0c24\u0c4d\u0c2f",
    "\u0c06\u0c24\u0c4d\u0c2e\u0c39\u0c24\u0c4d\u0c2f",
    "\u0c05\u0c24\u0c4d\u0c2f\u0c3e\u0c1a\u0c3e\u0c30\u0c02",
    "\u0c26\u0c4b\u0c2a\u0c3f\u0c21\u0c40",
    "\u0c26\u0c4a\u0c02\u0c17\u0c24\u0c28\u0c02",
    "\u0c15\u0c3f\u0c21\u0c4d\u0c28\u0c3e\u0c2a\u0c4d",
    "\u0c21\u0c4d\u0c30\u0c17\u0c4d\u0c38\u0c4d",
    "\u0c17\u0c02\u0c1c\u0c3e\u0c2f\u0c3f",
    "\u0c2c\u0c3f\u0c17\u0c4d\u200c\u0c2c\u0c3e\u0c38\u0c4d",
    "\u0c2c\u0c3f\u0c17\u0c4d \u0c2c\u0c3e\u0c38\u0c4d",
    "\u0c2c\u0c3e\u0c15\u0c4d\u0c38\u0c3e\u0c2b\u0c40\u0c38\u0c4d",
    "\u0c1f\u0c4d\u0c30\u0c48\u0c32\u0c30\u0c4d",
    "\u0c1f\u0c40\u0c1c\u0c30\u0c4d",
    "\u0c30\u0c3e\u0c36\u0c3f\u0c2b\u0c32\u0c3e\u0c32\u0c41",
    "\u0c1c\u0c3e\u0c24\u0c15\u0c02",
]

BAD_EN = [
    r"\bmurder\b",
    r"\bsuicide\b",
    r"\brape\b",
    r"\bkidnap\w*\b",
    r"\brobbery\b",
    r"\btheft\b",
    r"\bganja\b",
    r"\begg collection\b",
    r"\bbigg boss\b",
    r"\bbox office\b",
    r"\btrailer\b",
    r"\bteaser\b",
    r"\bhoroscope\b",
    r"\bcelebrity\b",
    r"\bgossip\b",
]

def is_non_exam(text):
    low = str(text or "").lower()
    if any(k in low for k in BAD_TE):
        return True
    return any(re.search(pat, low) for pat in BAD_EN)

kept_items = []
removed_titles = []
for it in items:
    blob = " ".join(
        str(it.get(k) or "")
        for k in ("title", "title_te", "title_en", "summary", "summary_te", "summary_en")
    )
    if is_non_exam(blob):
        removed_titles.append(ascii(it.get("title_te") or it.get("title") or "")[:60])
    else:
        kept_items.append(it)

kept_quiz = [
    q for q in quiz
    if not is_non_exam(
        f"{q.get('question', '')} {q.get('questionEn', '')}"
    )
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
h = re.sub(r"daily-feed\.js(\?v=[^\"']+)?", "daily-feed.js?v=202612311131", h)
ip.write_text(h, encoding="utf-8")

bat = Path("auto_sync.bat")
if bat.exists():
    bt = bat.read_text(encoding="utf-8-sig")
    if "filter_non_exam.py" not in bt:
        bt = bt.rstrip() + "\npython filter_non_exam.py\n"
        bat.write_text(bt, encoding="utf-8")

print(f"OK: Removed {len(removed_titles)} non-exam items; kept {len(kept_items)} news and {len(kept_quiz)} quiz items")
