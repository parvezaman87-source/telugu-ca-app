import json
import re
from pathlib import Path

p = Path(r"C:\Users\Aman\OneDrive\Desktop\telugu-ca-app\daily-feed.js")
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

removed = 0
for it in items:
    q_en = str(it.get("examQEn") or "")
    q_te = str(it.get("examQ") or "")
    a_te = str(it.get("examA") or "")
    if (
        "High Courts issue writs" in q_en
        or "రిట్‌లు జారీ చేసే అధికారం" in a_te
        or "హైకోర్టు ప్యానెల్ ఆదేశాలు" in q_te
    ):
        it["examQ"] = ""
        it["examA"] = ""
        it["examQEn"] = ""
        it["examAEn"] = ""
        removed += 1

quiz = [
    q for q in quiz
    if "High Courts issue writs" not in str(q.get("questionEn") or "")
    and "హైకోర్టు ప్యానెల్ ఆదేశాలు" not in str(q.get("question") or "")
]

p.write_text(
    "window.LOCAL_DAILY_NEWS = "
    + json.dumps(items, ensure_ascii=False, indent=2)
    + ";\nwindow.LOCAL_DAILY_QUIZ = "
    + json.dumps(quiz, ensure_ascii=False, indent=2)
    + ";\n",
    encoding="utf-8",
)
print(f"Removed writ Q&A from {removed} news cards; quiz count: {len(quiz)}")
