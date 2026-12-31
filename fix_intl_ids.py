import json
import re
from pathlib import Path

INTL = "\u0c05\u0c02\u0c24\u0c30\u0c4d\u0c1c\u0c3e\u0c24\u0c40\u0c2f\u0c02"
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

EXACT_INTL_IDS = {
    202612310074,  # NSA USG Follow-Up Joint Statement on Post-Quantum Cryptography
    202612310094,  # Japan proposes grading only quantum computer makers
    202612310101,  # Fujitsu plans $1.8bn quantum computing build-up in Japan
    202612310114,  # Israel Launches Regulatory Sandbox for Quantum Technologies
    202612310119,  # European Commission awards $26.7 million contract
    202612310138,  # UK NCSC statement on post-quantum cryptography
    202612310142,  # Fujitsu Bets 300 Billion Yen Amid U.S.-China Race
    202612310151,  # NASA Takes Quantum Communications to Skies
}

moved_ids = set()
for it in items:
    if it.get("id") in EXACT_INTL_IDS:
        it["category"] = INTL
        it["date"] = TODAY
        moved_ids.add(it.get("id"))

kenya_id = 2026122407
if not any(it.get("id") == kenya_id for it in items):
    items.insert(0, {
        "id": kenya_id,
        "date": TODAY,
        "category": INTL,
        "examTag": "UPSC / SSC / RRB / Groups",
        "source": "The Hindu",
        "title_te": "42 \u0c30\u0c4b\u0c1c\u0c41\u0c32 \u0c24\u0c30\u0c4d\u0c35\u0c3e\u0c24 \u0c15\u0c46\u0c28\u0c4d\u0c2f\u0c3e\u0c32\u0c4b \u0c0e\u0c2c\u0c4b\u0c32\u0c3e \u0c2c\u0c41\u0c02\u0c21\u0c3f\u0c2c\u0c41\u0c17\u0c4d\u0c2f\u0c4b \u0c35\u0c4d\u0c2f\u0c3e\u0c2a\u0c4d\u0c24\u0c3f \u0c2e\u0c41\u0c17\u0c3f\u0c02\u0c2a\u0c41 \u0c2a\u0c4d\u0c30\u0c15\u0c1f\u0c28",
        "title_en": "Kenya declares end of Ebola Bundibugyo outbreak after 42 days",
        "summary_te": "\u0c2e\u0c42\u0c32\u0c02: The Hindu",
        "summary_en": "Source: The Hindu",
        "examQ": "\u0c21\u0c3f\u0c38\u0c46\u0c02\u0c2c\u0c30\u0c4d 2026\u0c32\u0c4b 42 \u0c30\u0c4b\u0c1c\u0c41\u0c32 \u0c2a\u0c3e\u0c1f\u0c41 \u0c15\u0c4a\u0c24\u0c4d\u0c24 \u0c15\u0c47\u0c38\u0c41\u0c32\u0c41 \u0c32\u0c47\u0c15\u0c2a\u0c4b\u0c35\u0c21\u0c02\u0c24\u0c4b \u0c0e\u0c2c\u0c4b\u0c32\u0c3e \u0c2c\u0c41\u0c02\u0c21\u0c3f\u0c2c\u0c41\u0c17\u0c4d\u0c2f\u0c4b \u0c35\u0c4d\u0c2f\u0c3e\u0c2a\u0c4d\u0c24\u0c3f \u0c2e\u0c41\u0c17\u0c3f\u0c38\u0c3f\u0c28\u0c1f\u0c4d\u0c32\u0c41 \u0c2a\u0c4d\u0c30\u0c15\u0c1f\u0c3f\u0c02\u0c1a\u0c3f\u0c28 \u0c26\u0c47\u0c36\u0c02 \u0c0f\u0c26\u0c3f?",
        "examA": "\u0c15\u0c46\u0c28\u0c4d\u0c2f\u0c3e (Kenya)",
        "examQEn": "Which country declared the end of its Ebola Bundibugyo outbreak after 42 case-free days in December 2026?",
        "examAEn": "Kenya",
        "link": "https://thehindu.com"
    })

for q in quiz:
    if q.get("id") in moved_ids:
        q["category"] = INTL
        q["date"] = TODAY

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
h = re.sub(r"daily-feed\.js(\?v=[^\"']+)?", "daily-feed.js?v=202612311152", h)
ip.write_text(h, encoding="utf-8")

bat = Path("auto_sync.bat")
if bat.exists():
    bt = bat.read_text(encoding="utf-8-sig")
    if "exit /b 0\npython filter_non_exam.py" in bt.replace("\r\n", "\n"):
        bt = bt.replace("\r\n", "\n").replace(
            "exit /b 0\npython filter_non_exam.py",
            "python filter_non_exam.py\nexit /b 0",
        )
        bat.write_text(bt, encoding="utf-8")

print("INTL_TOTAL:", sum(1 for it in items if it.get("category") == INTL))
