import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent
FEED_JS = ROOT / "daily-feed.js"

# ఏ ఒక్కటి ఉన్నా తక్షణమే తిరస్కరించే సాధారణ/రాజకీయ/స్థానిక పదాలు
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

# ఖచ్చితమైన పోటీ పరీక్ష (UPSC / TGPSC / APPSC / SI / DSC / SSC / RRB) అంశాలు మాత్రమే
STRICT_TOPICS = (
    # తెలంగాణ, ఆంధ్రప్రదేశ్ & కేంద్ర పథకాలు, ప్రాజెక్టులు, మౌలిక వసతులు
    r"పథకం", r"యోజన", r"మిషన్", r"కేబినెట్ ఆమోదం", r"కేంద్రం ఓకే",
    r"ఆరు లేన్", r"హైవే", r"ఎక్స్‌ప్రెస్‌వే", r"మెట్రో", r"వందే భారత్",
    r"పోలవరం", r"కాళేశ్వరం", r"మూసీ", r"రీజినల్ రింగ్ రోడ్", r"\brrr\b",
    r"ఇందిరమ్మ", r"మహాలక్ష్మి", r"గృహజ్యోతి", r"రైతు భరోసా", r"తల్లికి వందనం",
    r"అన్నదాత సుఖీభవ", r"దీపం", r"పీఎం-కిసాన్", r"pm-kisan", r"జీవో", r"\bg\.o\.",
    r"tgpsc", r"appsc", r"dsc", r"నోటిఫికేషన్",

    # రాజ్యాంగం, చట్టాలు, సుప్రీంకోర్టు
    r"\barticle\s+\d+", r"అధికరణం\s*\d+", r"రాజ్యాంగ సవరణ", r"amendment bill",
    r"amendment act", r"supreme court", r"సుప్రీంకోర్టు", r"constitution bench",
    r"రాజ్యాంగ ధర్మాసనం", r"election commission", r"ఎన్నికల సంఘం", r"finance commission",
    r"ఆర్థిక సంఘం", r"lokpal", r"లోక్‌పాల్", r"\bcag\b", r"attorney general",
    # ఆర్థికం, RBI, సూచీలు
    r"repo rate", r"రెపో రేటు", r"monetary policy", r"ద్రవ్య విధానం",
    r"\bgdp\b", r"జీడీపీ", r"inflation", r"ద్రవ్యోల్బణం", r"\brbi\b", r"ఆర్‌బీఐ",
    r"\bsebi\b", r"సెబీ", r"\bnabard\b", r"నాబార్డ్", r"niti aayog", r"నీతి ఆయోగ్",
    r"\bgst\b council", r"జీఎస్టీ మండలి", r"global .* index", r"సూచీ", r"ర్యాంక్",
    # సైన్స్, అంతరిక్షం, రక్షణ
    r"\bisro\b", r"ఇస్రో", r"\bdrdo\b", r"డీఆర్‌డీవో", r"pslv", r"gslv", r"lvm3",
    r"gaganyaan", r"గగన్‌యాన్", r"chandrayaan", r"చంద్రయాన్", r"aditya-l1",
    r"missile", r"క్షిపణి", r"satellite", r"ఉపగ్రహం", r"joint .* exercise",
    r"సైనిక విన్యాస", r"నౌకాదళ విన్యాస",
    # పర్యావరణం, భౌగోళికం, వారసత్వం
    r"ramsar", r"రామ్‌సర్", r"tiger reserve", r"టైగర్ రిజర్వ్", r"national park",
    r"జాతీయ ఉద్యానవనం", r"biosphere reserve", r"gi tag", r"జీఐ ట్యాగ్",
    r"unesco", r"యునెస్కో", r"\bcop\d+", r"red list", r"iucn",
    # అవార్డులు, నియామకాలు, పుస్తకాలు, దినోత్సవాలు
    r"bharat ratna", r"భారతరత్న", r"padma vibhushan", r"padma bhushan", r"padma shri",
    r"పద్మ విభూషణ్", r"పద్మ భూషణ్", r"పద్మశ్రీ", r"nobel prize", r"నోబెల్",
    r"jnanpith", r"జ్ఞానపీఠ్", r"sahitya akademi", r"సాహిత్య అకాడమీ", r"booker prize",
    r"dada saheb phalke", r"దాదాసాహెబ్ ఫాల్కే", r"appointed as", r"నియమితులయ్యారు",
    r"నియామకం", r"sworn in as", r"ప్రమాణ స్వీకారం", r"authored by", r"రచించిన పుస్తకం",
    r"theme for .* day", r"దినోత్సవం",
    # అంతర్జాతీయ సదస్సులు, ఒప్పందాలు, క్రీడా టైటిళ్లు
    r"\bbrics\b", r"బ్రిక్స్", r"\bg20\b", r"జీ20", r"\bg7\b", r"\bquad\b",
    r"\basean\b", r"\bsco\b", r"summit", r"సదస్సు", r"\bmou\b", r"ఒప్పందం",
    r"olympics", r"ఒలింపిక్స్", r"paralympics", r"asian games", r"ఆసియా క్రీడలు",
    r"grand slam", r"గ్రాండ్ స్లామ్", r"world cup", r"ప్రపంచకప్", r"gold medal", r"స్వర్ణ పతకం",
)

TOPIC_RX = re.compile("|".join(STRICT_TOPICS), re.IGNORECASE)

def parse_array(text: str, var_name: str) -> list[dict]:
    m = re.search(rf"window\.{var_name}\s*=\s*(\[[\s\S]*?\]);", text)
    return json.loads(m.group(1)) if m else []

def norm(text: str) -> str:
    return re.sub(r"[\s\u00a0]+", " ", (text or "")).strip()

def is_pure_exam_fact(title: str) -> bool:
    if len(title) < 22:
        return False
    low = title.lower()
    if any(b in low for b in HARD_BLOCK):
        return False
    return bool(TOPIC_RX.search(title))

def main() -> None:
    if not FEED_JS.exists():
        raise SystemExit("daily-feed.js not found")
    raw = FEED_JS.read_text(encoding="utf-8")
    news = parse_array(raw, "LOCAL_DAILY_NEWS")
    before = len(news)
    seen = set()
    kept = []

    for item in news:
        title = norm(item.get("title", ""))
        if not is_pure_exam_fact(title):
            continue
        key = re.sub(r"[^a-z0-9\u0C00-\u0C7F]+", "", title.lower())[:48]
        if not key or key in seen:
            continue
        seen.add(key)
        item["title"] = title
        kept.append(item)

    out = (
        "window.LOCAL_DAILY_NEWS = "
        + json.dumps(kept, ensure_ascii=False, indent=2)
        + ";\nwindow.LOCAL_DAILY_QUIZ = [];\n"
    )
    FEED_JS.write_text(out, encoding="utf-8")
    print(f"Pure exam filter: {before} -> {len(kept)} items (dropped {before - len(kept)} general items)")

if __name__ == "__main__":
  main()

    feed_path = Path(__file__).resolve().parent / "daily-feed.js"
    raw = feed_path.read_text(encoding="utf-8-sig")
    items, _ = json.JSONDecoder().raw_decode(raw[raw.index("["):])

    quiz = []
    q_match = re.search(r"window\.LOCAL_DAILY_QUIZ\s*=\s*", raw)
    if q_match:
        q_pos = q_match.end()
        while q_pos < len(raw) and raw[q_pos].isspace():
            q_pos += 1
        if q_pos < len(raw) and raw[q_pos] == "[":
            quiz, _ = json.JSONDecoder().raw_decode(raw[q_pos:])

    for it in items:
        raw_cat = str(it.get("category", "జాతీయం")).strip()
        cat_te = SLUG_TO_TE.get(raw_cat.lower(), raw_cat)
        it["category"] = cat_te
        q_te, a_te, q_en, a_en = make_exam_qa(
            cat_te,
            it.get("title_te", it.get("title", "")),
            it.get("title_en", it.get("title", "")),
            it.get("source", "PIB"),
        )
        it["examQ"] = q_te
        it["examA"] = a_te
        it["examQEn"] = q_en
        it["examAEn"] = a_en

    out = (
        "window.LOCAL_DAILY_NEWS = "
        + json.dumps(items, ensure_ascii=False, indent=2)
        + ";\nwindow.LOCAL_DAILY_QUIZ = "
        + json.dumps(quiz, ensure_ascii=False, indent=2)
        + ";\n"
    )
    feed_path.write_text(out, encoding="utf-8")
    print(f"Updated {len(items)} items with exam-grade questions")

