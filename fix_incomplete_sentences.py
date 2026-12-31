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
FC_KEY = "\u0c06\u0c30\u0c4d\u0c25\u0c3f\u0c15 \u0c38\u0c02\u0c18\u0c02"
FC_FULL = (
    "16\u0c35 \u0c06\u0c30\u0c4d\u0c25\u0c3f\u0c15 \u0c38\u0c02\u0c18\u0c02 \u0c38\u0c3f\u0c2b\u0c3e\u0c30\u0c4d\u0c38\u0c41\u0c32\u0c41: "
    "\u0c15\u0c47\u0c02\u0c26\u0c4d\u0c30-\u0c30\u0c3e\u0c37\u0c4d\u0c1f\u0c4d\u0c30 \u0c2a\u0c28\u0c4d\u0c28\u0c41\u0c32 \u0c2a\u0c02\u0c2a\u0c3f\u0c23\u0c40 "
    "\u0c2e\u0c30\u0c3f\u0c2f\u0c41 \u0c38\u0c4d\u0c25\u0c3e\u0c28\u0c3f\u0c15 \u0c38\u0c02\u0c38\u0c4d\u0c25\u0c32 \u0c17\u0c4d\u0c30\u0c3e\u0c02\u0c1f\u0c4d\u0c32\u0c2a\u0c48 "
    "\u0c15\u0c40\u0c32\u0c15 \u0c2a\u0c4d\u0c30\u0c24\u0c3f\u0c2a\u0c3e\u0c26\u0c28\u0c32\u0c41"
)

def clean_end(s):
    return re.sub(r"[\s\u2014\u2013\u2012\u2212\-:;,.?]+$", "", str(s or "").strip()).strip()

fixed = 0
for it in items:
    t_te = clean_end(it.get("title_te") or it.get("title") or "")
    src = str(it.get("source") or "Official Update").strip()

    if FC_KEY in t_te and len(t_te) < 45:
        t_te = FC_FULL
        it["title_te"] = t_te
        it["title"] = t_te
        fixed += 1

    q_te = str(it.get("examQ") or "").strip()
    if q_te and ("??" in q_te or re.search(r"[\u2014\u2013\u2012\u2212\-:]$", q_te)):
        base = clean_end(re.split(r"\?\?", q_te)[0]) or t_te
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
print(f"OK: Fixed {fixed} Telugu items")
