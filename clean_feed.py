import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent
FEED_JS = ROOT / "daily-feed.js"

HARD_BLOCK = (
    "వినతి", "విజ్ఞప్తి", "డిమాండ్", "విమర్శ", "ఆరోపణ", "మండిపడ్డ", "ఎద్దేవా",
    "కౌంటర్", "సవాలు", "ధర్నా", "నిరసన", "రాస్తారోకో", "బంద్", "పాదయాత్ర",
    "సమావేశాలు ప్రారంభం", "వాయిదా", "గందరగోళం", "వాగ్వాదం", "రాజీనామా డిమాండ్",
    "ప్రమాదం", "మృతి", "హత్య", "ఆత్మహత్య", "అరెస్ట్", "దొంగతనం", "మోసం", "కేసు",
    "సినిమా", "ట్రైలర్", "టీజర్", "ఓటీటీ", "సీరియల్", "బిగ్ బాస్", "రాశిఫలాలు",
    "బంగారం ధర", "వెండి ధర", "పెట్రోల్", "డీజిల్", "కూరగాయల", "ట్రాఫిక్",
    "ఆరా", "విచారణ", "అండాల", "సరోగసీ", "క్లినిక్", "దర్యాప్తు", "నోటీసులు",
    "protest", "slams", "hits out", "alleges", "accuses", "demands", "urges",
    "row over", "clash", "arrested", "murder", "suicide", "accident", "dies",
    "movie", "trailer", "box office", "ott", "serial", "horoscope", "gossip",
    "opinion:", "editorial:", "watch:", "video:", "live updates",
)

def parse_array(text: str, var_name: str) -> list:
    m = re.search(rf"window\.{re.escape(var_name)}\s*=\s*", text)
    if not m:
        return []
    pos = m.end()
    while pos < len(text) and text[pos].isspace():
        pos += 1
    if pos < len(text) and text[pos] == "[":
        arr, _ = json.JSONDecoder().raw_decode(text[pos:])
        return arr if isinstance(arr, list) else []
    return []

def fix_dash(q_text: str) -> str:
    q = str(q_text or "").strip()
    if q and re.search(r"[\u2014\u2013\-]\s*$", q):
        stem = re.sub(r"\s*[\u2014\u2013\-]+\s*$", "", q).strip()
        if stem:
            return stem + ": పరీక్షా దృష్ట్యా ముఖ్య అంశం ఏది?"
    return q

def main() -> None:
    if not FEED_JS.exists():
        raise SystemExit("daily-feed.js not found")

    raw = FEED_JS.read_text(encoding="utf-8-sig")
    news = parse_array(raw, "LOCAL_DAILY_NEWS")
    quiz = parse_array(raw, "LOCAL_DAILY_QUIZ")
    before = len(news)
    seen = set()
    kept_news = []

    for item in news:
        if not isinstance(item, dict):
            continue
        title = str(item.get("title_te") or item.get("title") or item.get("title_en") or "").strip()
        if not title:
            continue
        if any(b in title.lower() for b in HARD_BLOCK):
            continue
        key = (str(item.get("id") or "") + "|" + title).lower()
        if key in seen:
            continue
        seen.add(key)
        item["examQ"] = fix_dash(item.get("examQ"))
        kept_news.append(item)

    kept_quiz = []
    for q in quiz:
        if not isinstance(q, dict):
            continue
        q["question"] = fix_dash(q.get("question"))
        kept_quiz.append(q)

    out = (
        "window.LOCAL_DAILY_NEWS = "
        + json.dumps(kept_news, ensure_ascii=False, indent=2)
        + ";\nwindow.LOCAL_DAILY_QUIZ = "
        + json.dumps(kept_quiz, ensure_ascii=False, indent=2)
        + ";\n"
    )
    FEED_JS.write_text(out, encoding="utf-8")
    print(f"Cleaned daily-feed.js: {before} -> {len(kept_news)} news, {len(kept_quiz)} quiz")

if __name__ == "__main__":
    main()
