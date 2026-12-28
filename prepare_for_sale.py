import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent
FEED_PATH = ROOT / "daily-feed.js"
INDEX_PATH = ROOT / "index.html"

LAW_OR_PERSON_RE = re.compile(
    r"(Justice\s+[A-Z][A-Za-z.\s]{2,28}|"
    r"Dr\.?\s+[A-Z][A-Za-z.\s]{2,24}|"
    r"[A-Z][A-Za-z\s]{2,30}(?:Act|Bill|Amendment|Commission|Bench|Scheme|Yojana)(?:,?\s*\d{4})?|"
    r"(?:డిసెంబర్|జనవరి|ఫిబ్రవరి|మార్చి)\s+\d{1,2}(?:,?\s*\d{4})?|"
    r"(?:December|January|February|March)\s+\d{1,2}(?:,?\s*\d{4})?|"
    r"(?:₹|రూ\.?)\s?[\d,]+(?:\.\d+)?\s?(?:కోట్ల|కోట్లు|లక్షలు)?|"
    r"\d+(?:\.\d+)?\s?(?:%|శాతం|bps|కి\.మీ\.?))"
)

def build_specific_qa(item: dict):
    cat = str(item.get("category") or "జాతీయం").strip()
    dt = str(item.get("date") or "").strip()
    src = re.sub(
        r"^(?:మూలం|Source)\s*:\s*",
        "",
        str(item.get("summary_te") or item.get("summary") or item.get("source") or "Official Update"),
        flags=re.IGNORECASE,
    ).strip()
    t_te = str(item.get("title_te") or item.get("title") or "").strip()
    t_en = str(item.get("title_en") or item.get("title") or "").strip()
    probe = f"{t_te} | {t_en}"

    m = LAW_OR_PERSON_RE.search(probe)
    if m:
        entity = m.group(1).strip()
        return (
            f"[{cat} | {dt}] '{entity}' ఏ కీలక అంశానికి/నిర్ణయానికి సంబంధించి వార్తల్లో నిలిచింది?",
            f"{entity} — {t_te} (మూలం: {src})",
            f"[{cat} | {dt}] In what context was '{entity}' in the news?",
            f"{entity} — {t_en} (Source: {src})",
        )

    return (
        f"[{cat} | {dt}] '{t_te[:65]}' అంశంలో పరీక్షకు గుర్తుంచుకోవాల్సిన ప్రధాన అంశం ఏది?",
        f"{t_te} (మూలం: {src})",
        f"[{cat} | {dt}] What is the exam-relevant takeaway from '{t_en[:70]}'?",
        f"{t_en} (Source: {src})",
    )

def main():
    raw = FEED_PATH.read_text(encoding="utf-8")
    items, _ = json.JSONDecoder().raw_decode(raw[raw.index("["):])
    out, seen = [], set()

    for it in items:
        if not isinstance(it, dict):
            continue
        title = str(it.get("title_te") or it.get("title") or "").strip()
        key = title.lower()
        if not key or key in seen:
            continue
        seen.add(key)

        src = re.sub(
            r"^(?:మూలం|Source)\s*:\s*",
            "",
            str(it.get("summary_te") or it.get("summary") or it.get("source") or "Official Update"),
            flags=re.IGNORECASE,
        ).strip()
        it["source"] = src
        it["summary"] = f"మూలం: {src}"
        it["summary_te"] = f"మూలం: {src}"
        it["summary_en"] = f"Source: {src}"
        it["examQ"], it["examA"], it["examQEn"], it["examAEn"] = build_specific_qa(it)
        out.append(it)

    FEED_PATH.write_text(
        "window.LOCAL_DAILY_NEWS = " + json.dumps(out, ensure_ascii=False, indent=2) + ";\n",
        encoding="utf-8",
    )

    if INDEX_PATH.exists():
        html = INDEX_PATH.read_text(encoding="utf-8")
        if "pro-lock.js" not in html and "</body>" in html:
            html = html.replace("</body>", '  <script src="./pro-lock.js"></script>\n</body>', 1)
            INDEX_PATH.write_text(html, encoding="utf-8")

    print(f"Ready for sale: {len(out)} items updated and index.html wired.")

if __name__ == "__main__":
    main()
