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

SUFFIX_Q = " \u0c15\u0c41 \u0c38\u0c02\u0c2c\u0c02\u0c27\u0c3f\u0c02\u0c1a\u0c3f\u0c28 \u0c2a\u0c4d\u0c30\u0c27\u0c3e\u0c28 \u0c2a\u0c30\u0c40\u0c15\u0c4d\u0c37\u0c3e \u0c05\u0c02\u0c36\u0c02 \u0c0f\u0c2e\u0c3f\u0c1f\u0c3f?"
SOURCE_LBL = "\u0c2e\u0c42\u0c32\u0c02"

fixed = 0
for it in items:
    t_te = re.sub(r"[\s\u2010-\u2015\u2212\-:;,.?]+$", "", str(it.get("title_te") or it.get("title") or "").strip())
    q_te = str(it.get("examQ") or "").strip()
    src = str(it.get("source") or "Official Update").strip()

    if q_te and ("?" not in q_te or re.search(r"[\u2010-\u2015\u2212]\s*$", q_te)):
        base = re.split(r"\s*[\u2010-\u2015\u2212]\s*", q_te)[0].strip() or t_te
        base = re.sub(r"[\s\-:;,.?]+$", "", base)
        if base:
            it["examQ"] = base + SUFFIX_Q
            if not str(it.get("examA") or "").strip():
                it["examA"] = f"{t_te} ({SOURCE_LBL}: {src})"
            fixed += 1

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
h = re.sub(r"daily-feed\.js(\?v=[^\"']+)?", "daily-feed.js?v=202612311116", h)
ip.write_text(h, encoding="utf-8")
print(f"OK: Fixed {fixed} questions and bumped daily-feed.js cache version")
