import json, re
from collections import Counter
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

INTL_TE = "\u0c05\u0c02\u0c24\u0c30\u0c4d\u0c1c\u0c3e\u0c24\u0c40\u0c2f\u0c02"
print("BEFORE:", Counter(ascii(str(it.get("category", ""))) for it in items))

intl_words = (
    "world", "global", "un ", "united nations", "usa", "us ", "china", "russia",
    "ukraine", "iran", "israel", "gaza", "trump", "biden", "europe", "eu ",
    "uk ", "japan", "pakistan", "bangladesh", "sri lanka", "nepal", "bilateral",
    "summit", "foreign", "international", "nato", "g20", "g7", "brics", "who ", "imf",
    "\u0c05\u0c2e\u0c46\u0c30\u0c3f\u0c15\u0c3e", "\u0c1a\u0c48\u0c28\u0c3e",
    "\u0c30\u0c37\u0c4d\u0c2f\u0c3e", "\u0c09\u0c15\u0c4d\u0c30\u0c46\u0c2f\u0c3f\u0c28\u0c4d",
    "\u0c2a\u0c3e\u0c15\u0c3f\u0c38\u0c4d\u0c24\u0c3e\u0c28\u0c4d",
    "\u0c10\u0c30\u0c3e\u0c38", "\u0c2a\u0c4d\u0c30\u0c2a\u0c02\u0c1a",
)

moved = 0
for it in items:
    cat = str(it.get("category", "")).strip()
    if cat.lower() in ("international", "world", "global") or "\u0c05\u0c02\u0c24\u0c30\u0c4d\u0c1c\u0c3e\u0c24\u0c40\u0c2f" in cat:
        if cat != INTL_TE:
            it["category"] = INTL_TE
            moved += 1
        continue
    blob = " ".join(str(it.get(k) or "") for k in ("title", "title_te", "title_en", "summary", "summary_en")).lower()
    if any(w in blob for w in intl_words):
        it["category"] = INTL_TE
        moved += 1

p.write_text(
    "window.LOCAL_DAILY_NEWS = " + json.dumps(items, ensure_ascii=False, indent=2)
    + ";\nwindow.LOCAL_DAILY_QUIZ = " + json.dumps(quiz, ensure_ascii=False, indent=2) + ";\n",
    encoding="utf-8",
)
ip = Path("index.html")
ip.write_text(
    re.sub(r"daily-feed\.js(\?v=[^\"']+)?", "daily-feed.js?v=202612311141", ip.read_text(encoding="utf-8-sig")),
    encoding="utf-8",
)
print("MOVED_TO_INTL:", moved)
print("AFTER:", Counter(ascii(str(it.get("category", ""))) for it in items))
