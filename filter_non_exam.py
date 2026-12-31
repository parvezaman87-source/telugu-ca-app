import hashlib
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent
FEED_JS = ROOT / "daily-feed.js"

HARD_BLOCK = (
    "వినతి", "విజ్ఞప్తి", "డిమాండ్", "విమర్శ", "ఆరోపణ", "మండిపడ్డ", "ఎద్దేవా",
    "కౌంటర్", "సవాలు", "ధర్నా", "నిరసన", "రాస్తారోకో", "బంద్", "పాదయాత్ర",
    "సమావేశాలు ప్రారంభం", "వాయిదా", "గందరగోళం", "వాగ్వాదం", "రాజీనామా డిమాండ్",
    "ప్రమాదం", "మృతి", "హత్య", "ఆత్మహత్య", "అరెస్ట్", "దొంగతనం", "మోసం",
    "సినిమా", "ట్రైలర్", "టీజర్", "ఓటీటీ", "సీరియల్", "బిగ్ బాస్", "రాశిఫలాలు",
    "బంగారం ధర", "వెండి ధర", "పెట్రోల్", "డీజిల్", "కూరగాయల", "ట్రాఫిక్",
    "ఆరా", "అండాల", "సరోగసీ", "క్లినిక్",
    "protest", "slams", "hits out", "alleges", "accuses", "demands", "urges",
    "row over", "clash", "arrested", "murder", "suicide", "accident", "dies",
    "movie", "trailer", "box office", "ott", "serial", "horoscope", "gossip",
    "netflix", "opinion:", "editorial:", "watch:", "video:", "live updates",
)

STRICT_TOPICS = (
    r"పథకం", r"యోజన", r"మిషన్", r"కేబినెట్ ఆమోదం", r"కేంద్రం ఓకే",
    r"ఆరు లేన్", r"ఆరు వరుసల", r"హైవే", r"ఎక్స్‌ప్రెస్‌వే", r"మెట్రో", r"వందే భారత్",
    r"పోలవరం", r"కాళేశ్వరం", r"మూసీ", r"రీజినల్ రింగ్ రోడ్", r"\brrr\b",
    r"ఇందిరమ్మ", r"మహాలక్ష్మి", r"గృహజ్యోతి", r"రైతు భరోసా", r"తల్లికి వందనం",
    r"అన్నదాత సుఖీభవ", r"దీపం", r"పీఎం-కిసాన్", r"pm-kisan", r"జీవో", r"\bg\.o\.",
    r"tgpsc", r"appsc", r"dsc", r"నోటిఫికేషన్",
    r"\barticle\s+\d+", r"అధికరణం\s*\d+", r"ఆర్టికల్\s*\d+", r"రాజ్యాంగ సవరణ",
    r"amendment bill", r"amendment act", r"supreme court", r"సుప్రీంకోర్టు",
    r"constitution bench", r"రాజ్యాంగ ధర్మాసనం", r"election commission",
    r"ఎన్నికల సంఘం", r"finance commission", r"ఆర్థిక సంఘం", r"lokpal",
    r"లోక్‌పాల్", r"\bcag\b", r"attorney general",
    r"repo rate", r"రెపో రేటు", r"monetary policy", r"ద్రవ్య విధానం",
    r"\bgdp\b", r"జీడీపీ", r"inflation", r"ద్రవ్యోల్బణం", r"\brbi\b", r"ఆర్‌బీఐ",
    r"\bsebi\b", r"సెబీ", r"\bnabard\b", r"నాబార్డ్", r"niti aayog", r"నీతి ఆయోగ్",
    r"\bgst\b", r"జీఎస్టీ", r"global .* index", r"సూచీ", r"ర్యాంక్",
    r"\bisro\b", r"ఇస్రో", r"\bdrdo\b", r"డీఆర్‌డీవో", r"pslv", r"gslv", r"lvm3",
    r"gaganyaan", r"గగన్‌యాన్", r"chandrayaan", r"చంద్రయాన్", r"aditya-l1",
    r"missile", r"క్షిపణి", r"satellite", r"ఉపగ్రహం", r"quantum", r"క్వాంటం",
    r"ramsar", r"రామ్‌సర్", r"tiger reserve", r"టైగర్ రిజర్వ్", r"national park",
    r"జాతీయ ఉద్యానవనం", r"biosphere reserve", r"gi tag", r"జీఐ ట్యాగ్",
    r"unesco", r"యునెస్కో", r"\bcop\d+", r"red list", r"iucn",
    r"bharat ratna", r"భారతరత్న", r"padma vibhushan", r"padma bhushan", r"padma shri",
    r"పద్మ విభూషణ్", r"పద్మ భూషణ్", r"పద్మశ్రీ", r"nobel prize", r"నోబెల్",
    r"asian games", r"ఆసియా క్రీడలు", r"olympics", r"ఒలింపిక్స్",
)

TOPIC_RX = re.compile("|".join(STRICT_TOPICS), re.IGNORECASE)


def decode_var(text: str, var_name: str) -> list[dict]:
    m = re.search(rf"window\.{var_name}\s*=\s*", text)
    if not m:
        return []
    pos = m.end()
    while pos < len(text) and text[pos].isspace():
        pos += 1
    if pos < len(text) and text[pos] == "[":
        data, _ = json.JSONDecoder().raw_decode(text[pos:])
        return data
    return []


def norm(text: str) -> str:
    return re.sub(r"[\s\u00a0]+", " ", (text or "")).strip()


def is_pure_exam_fact(text: str) -> bool:
    if len(text) < 16:
        return False
    low = text.lower()
    if any(b.lower() in low for b in HARD_BLOCK):
        return False
    return bool(TOPIC_RX.search(text))


def fix_polavaram_template(item: dict) -> None:
    t_en = norm(item.get("title_en") or "")
    t_te = norm(item.get("title_te") or "")
    if t_te == "పోలవరం జిల్లాలో భద్రతా చర్య" and "మావోయిస్ట్" not in t_en and "maoist" not in t_en.lower():
        src = norm(item.get("source") or "PIB")
        item["title_te"] = "పోలవరం జాతీయ ప్రాజెక్టు పనులు"
        item["summary_te"] = (
            f"• పోలవరం జాతీయ ప్రాజెక్టు పనులపై తాజా సమీక్ష నమోదైంది (మూలం: {src}).\n"
            "\t• పరీక్షా పాయింట్: ఆంధ్రప్రదేశ్ పునర్వ్యవస్థీకరణ చట్టం, 2014 కింద జాతీయ ప్రాజెక్టుగా "
            "ప్రకటించిన పోలవరం ప్రాజెక్టు గోదావరి నదిపై ఉంది."
        )


def main() -> None:
    if not FEED_JS.exists():
        raise SystemExit("daily-feed.js not found")
    raw = FEED_JS.read_text(encoding="utf-8-sig")
    news = decode_var(raw, "LOCAL_DAILY_NEWS")
    quiz = decode_var(raw, "LOCAL_DAILY_QUIZ")

    seen = set()
    kept = []
    kept_ids = set()

    for item in news:
        fix_polavaram_template(item)
        t_te = norm(item.get("title_te") or item.get("title") or "")
        t_en = norm(item.get("title_en") or "")
        combined = f"{t_te} {t_en}".strip()
        if not is_pure_exam_fact(combined):
            continue

        dedup_basis = re.sub(
            r"[^a-z0-9\u0C00-\u0C7F]+",
            "",
            f"{t_te}|{norm(item.get('examA', ''))}".lower(),
        )
        if not dedup_basis:
            continue
        key = hashlib.md5(dedup_basis.encode("utf-8")).hexdigest()
        if key in seen:
            continue
        seen.add(key)

        if str(item.get("examQ", "")).rstrip().endswith("—"):
            item["examQ"] = f"{t_te}: పరీక్షా దృష్ట్యా ముఖ్య అంశం ఏది?"

        kept.append(item)
        if "id" in item:
            kept_ids.add(item["id"])

    kept_quiz = [q for q in quiz if q.get("id") in kept_ids]
    for q in kept_quiz:
        if str(q.get("question", "")).rstrip().endswith("—"):
            q["question"] = f"{norm(q['question'].rstrip(' —'))}: పరీక్షా దృష్ట్యా ముఖ్య అంశం ఏది?"

    out = (
        "window.LOCAL_DAILY_NEWS = "
        + json.dumps(kept, ensure_ascii=False, indent=2)
        + ";\nwindow.LOCAL_DAILY_QUIZ = "
        + json.dumps(kept_quiz, ensure_ascii=False, indent=2)
        + ";\n"
    )
    FEED_JS.write_text(out, encoding="utf-8")
    print(f"Pure exam filter: {len(news)} -> {len(kept)} items, quiz: {len(quiz)} -> {len(kept_quiz)}")


if __name__ == "__main__":
    main()
