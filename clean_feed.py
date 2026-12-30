import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent
FEED_JS = ROOT / "daily-feed.js"

# పరీక్షలకు సంబంధం లేని సాధారణ వార్తలను పూర్తిగా బ్లాక్ చేసే పదాలు
BLOCK_KEYWORDS = (
    # సినిమా / వినోదం / గాసిప్ / రాశిఫలాలు
    "movie", "cinema", "trailer", "teaser", "box office", "ott", "serial",
    "bigg boss", "celebrity", "gossip", "horoscope", "astrology", "zodiac",
    "సినిమా", "ట్రైలర్", "టీజర్", "బిగ్ బాస్", "సీరియల్", "రాశిఫలాలు", "జ్యోతిష్యం",
    "హీరో", "హీరోయిన్", "దర్శకుడు", "విడుదల", "రివ్యూ",
    # సాధారణ నేరాలు / ప్రమాదాలు / స్థానిక గొడవలు
    "murder", "robbery", "theft", "accident", "suicide", "arrested", "rape",
    "cheating", "fraud case", "viral video", "traffic jam", "fire mishap",
    "హత్య", "దొంగతనం", "ప్రమాదం", "ఆత్మహత్య", "అరెస్ట్", "మోసం", "వైరల్",
    "రోడ్డు ప్రమాదం", "అగ్నిప్రమాదం", "దాడి", "ఘర్షణ", "కేసు నమోదు",
    # రోజువారీ ధరలు / వాతావరణ సాధారణ వార్తలు / వ్యక్తిగత రాజకీయ విమర్శలు
    "gold rate", "silver rate", "petrol price", "diesel price", "vegetable price",
    "బంగారం ధర", "వెండి ధర", "పెట్రోల్", "డీజిల్", "కూరగాయల ధర",
    "విమర్శ", "ఆరోపణ", "సవాల్", "పాదయాత్ర", "ధర్నా", "రాస్తారోకో", "బంద్",
    "slams", "hits out", "mocks", "row over", "war of words", "protest",
)

# UPSC, TGPSC, APPSC, SI, DSC, SSC, RRB & ప్రవేశ పరీక్షల అంశాలు (కనీసం 1 ఉండాలి)
EXAM_WHITELIST = (
    # ప్రభుత్వ పథకాలు, విధానాలు, కేబినెట్, బడ్జెట్
    "scheme", "yojana", "mission", "policy", "cabinet", "budget", "subsidy",
    "పథకం", "యోజన", "మిషన్", "విధానం", "కేబినెట్", "బడ్జెట్", "నిధులు", "ప్రాజెక్టు",
    "హైవే", "ఎక్స్‌ప్రెస్‌వే", "రైల్వే", "మెట్రో", "పోలవరం", "కాళేశ్వరం",
    # రాజ్యాంగం, చట్టాలు, బిల్లులు, కోర్టులు, ఎన్నికల సంఘం
    "bill", "act", "amendment", "constitution", "article", "supreme court",
    "high court", "verdict", "bench", "election commission", "governor", "tribunal",
    "బిల్లు", "చట్టం", "సవరణ", "రాజ్యాంగం", "అధికరణం", "సుప్రీంకోర్టు", "హైకోర్టు",
    "తీర్పు", "ఎన్నికల సంఘం", "గవర్నర్", "ట్రిబ్యునల్", "అసెంబ్లీ", "పార్లమెంట్", "సమావేశాలు",
    # ఆర్థికం, బ్యాంకింగ్, సూచీలు, నివేదికలు
    "rbi", "sebi", "nabard", "niti aayog", "gst", "gdp", "inflation", "repo rate",
    "fiscal", "finance commission", "index", "ranking", "report", "survey", "mou",
    "ఆర్‌బీఐ", "రిజర్వ్ బ్యాంక్", "సెబీ", "నాబార్డ్", "నీతి ఆయోగ్", "జీఎస్టీ", "జీడీపీ",
    "ద్రవ్యోల్బణం", "రెపో", "ఆర్థిక సంఘం", "సూచీ", "ర్యాంక్", "నివేదిక", "అధ్యయనం", "ఒప్పందం",
    # సైన్స్, అంతరిక్షం, రక్షణ, సాంకేతికత
    "isro", "drdo", "satellite", "launch", "rocket", "missile", "quantum",
    "artificial intelligence", "exercise", "navy", "air force", "army",
    "ఇస్రో", "డీఆర్‌డీవో", "ఉపగ్రహం", "ప్రయోగం", "క్షిపణి", "క్వాంటం", "విన్యాసాలు", "రక్షణ",
    # పర్యావరణం, భౌగోళికం, విపత్తు నిర్వహణ
    "ramsar", "wetland", "tiger reserve", "national park", "sanctuary", "wildlife",
    "climate", "cop", "cyclone", "gi tag", "unesco", "heritage",
    "రామ్‌సర్", "చిత్తడి", "టైగర్ రిజర్వ్", "జాతీయ పార్క్", "అభయారణ్యం", "వన్యప్రాణి",
    "వాతావరణ", "తుఫాను", "జీఐ ట్యాగ్", "యునెస్కో", "వారసత్వ",
    # నియామకాలు, అవార్డులు, పుస్తకాలు, దినోత్సవాలు
    "appointed", "appointment", "chairman", "chief justice", "director general",
    "award", "prize", "padma", "nobel", "bharat ratna", "jnanpith", "sahitya akademi",
    "book", "author", "theme", "important day",
    "నియామకం", "చైర్మన్", "ప్రధాన న్యాయమూర్తి", "అవార్డు", "పురస్కారం", "పద్మ",
    "నోబెల్", "భారతరత్న", "జ్ఞానపీఠ్", "సాహిత్య అకాడమీ", "పుస్తకం", "రచయిత", "దినోత్సవం", "థీమ్",
    # క్రీడలు & అంతర్జాతీయ సదస్సులు
    "olympics", "paralympics", "asian games", "commonwealth", "world cup",
    "grand slam", "chess", "badminton", "hockey", "champion", "medal", "trophy",
    "summit", "brics", "g20", "g7", "quad", "asean", "united nations", "who", "imf", "world bank",
    "ఒలింపిక్స్", "ఆసియా క్రీడలు", "ప్రపంచకప్", "చెస్", "బ్యాడ్మింటన్", "హాకీ",
    "పతకం", "ట్రోఫీ", "సదస్సు", "బ్రిక్స్", "జీ20", "ఐక్యరాజ్యసమితి", "ప్రపంచ బ్యాంక్",
    # పోటీ & ప్రవేశ పరీక్షలు
    "upsc", "tgpsc", "tspsc", "appsc", "dsc", "tet", "ssc", "rrb", "neet", "jee",
    "gate", "cat", "clat", "cuet", "eapcet", "eamcet", "icet", "notification", "syllabus",
    "నోటిఫికేషన్", "సిలబస్", "పరీక్ష", "ఉద్యోగాలు", "నియామకాలు", "ప్రవేశ",
)


def parse_array(text: str, var_name: str) -> list[dict]:
    m = re.search(rf"window\.{var_name}\s*=\s*(\[[\s\S]*?\]);", text)
    if not m:
        return []
    return json.loads(m.group(1))


def norm_title(title: str) -> str:
    return re.sub(r"[\s\u00a0]+", " ", (title or "")).strip()


def is_strictly_exam_item(item: dict) -> bool:
    title = norm_title(item.get("title", ""))
    if len(title) < 18:
        return False
    low = title.lower()
    if any(b in low for b in BLOCK_KEYWORDS):
        return False
    return any(w in low for w in EXAM_WHITELIST)


def main() -> None:
    if not FEED_JS.exists():
        raise SystemExit("daily-feed.js not found")
    raw = FEED_JS.read_text(encoding="utf-8")
    news = parse_array(raw, "LOCAL_DAILY_NEWS")
    quiz = parse_array(raw, "LOCAL_DAILY_QUIZ")

    before = len(news)
    seen = set()
    kept = []
    for item in news:
        title = norm_title(item.get("title", ""))
        item["title"] = title
        key = re.sub(r"[^a-z0-9\u0C00-\u0C7F]+", "", title.lower())[:48]
        if not key or key in seen:
            continue
        if not is_strictly_exam_item(item):
            continue
        seen.add(key)
        kept.append(item)

    out = (
        "window.LOCAL_DAILY_NEWS = "
        + json.dumps(kept, ensure_ascii=False, indent=2)
        + ";\nwindow.LOCAL_DAILY_QUIZ = "
        + json.dumps(quiz, ensure_ascii=False, indent=2)
        + ";\n"
    )
    FEED_JS.write_text(out, encoding="utf-8")
    print(f"Exam-only filter applied: {before} -> {len(kept)} items (blocked {before - len(kept)} non-exam items)")


if __name__ == "__main__":
    main()
