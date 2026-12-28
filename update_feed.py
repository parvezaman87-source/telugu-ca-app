from fix_qa_style import make_exam_qa, CAT_EN
import datetime
import json
import re
from pathlib import Path
from urllib.parse import urlencode, urlunsplit
from urllib.request import Request, urlopen
import feedparser

FEED_FILE = Path(r"C:\Users\Aman\OneDrive\Desktop\telugu-ca-app\daily-feed.js")
TE_RE = re.compile(r"[\u0C00-\u0C7F]")

STRICT_BLOCK = [
    "దరఖాస్తు విధానం", "విధానం ఇలా", "ఇలా చేయండి", "తెలుసుకోండి", "అర్హతలు,", "how to apply", "apply online", "step by step", "check eligibility", "direct link", "download admit card",
    "ఎదురుదెబ్బ", "హాజరు కావాలి", "హాజరు", "హెల్త్‌కేర్", "హెల్త్ కేర్", "ఆస్పత్రి", "ఆసుపత్రి", "కంపెనీ", "నోటీసులు", "పిటిషన్", "వ్యాజ్యం", "కోర్టు ధిక్కరణ", "ధిక్కరణ", "setback", "summoned", "personal appearance", "contempt", "private", "hospital", "healthcare", "petitioner", "plea", "hc directs", "hc slams", "hc pulls up", "hc issues notice",
    "short film", "షార్ట్ ఫిలిం", "ఫిలిం",
    "husband", "fiance", "fiancé", "wedding", "భర్త", "పెళ్లి",
    "#", "rtv", "youtube", "shorts", "reels", "viral", "breaking", "exclusive",
    "ముహూర్తం", "విస్తరణ", "ఔట్", "చోటు", "ఎవరు", "ధర్నా", "మహాధర్నా", "నిరసన",
    "ఆందోళన", "సభ", "ర్యాలీ", "వ్యాఖ్యలు", "విమర్శలు", "కౌంటర్", "సవాల్",
    "రాజకీయ", "కాంగ్రెస్", "బీఆర్ఎస్", "బిఆర్ఎస్", "బీజేపీ", "టీడీపీ", "వైసీపీ", "జనసేన",
    "revanth", "kcr", "ktr", "chandrababu", "jagan", "pawan", "రేవంత్", "కేసీఆర్", "కేటీఆర్", "చంద్రబాబు", "జగన్", "పవన్", "భార్య", "కుమారుడు", "కుమార్తె", "రిట్ పిటిషన్", "డిస్మిస్", "బెయిల్", "సమన్లు", "ఈడీ", "ఏసీబీ", "bail", "summons", "writ petition", "wife", "son", "husband", "fiance", "wedding", "భర్త", "పెళ్లి", "modi slams",
    "congress", "bjp", "brs", "tdp", "ysrcp", "politics", "cabinet expansion",
    "reshuffle", "protest", "dharna", "rally", "slams", "hits out", "rumour",
    "న్యూ ఇయర్", "పార్టీ", "ఈవెంట్", "జూపార్క్", "సందర్శకుల", "ట్రాఫిక్",
    "సినిమా", "హీరో", "హీరోయిన్", "ట్రైలర్", "రాశిఫలాలు", "వాస్తు",
    "ప్రమాదం", "హత్య", "ఆత్మహత్య", "దొంగతనం", "అరెస్ట్", "కేసు", "సీజ్",
    "new year", "party", "zoo", "tourist", "traffic", "movie", "film",
    "trailer", "box office", "horoscope", "accident", "murder", "suicide",
    "theft", "arrested", "crime", "..!", "..?", "?!", "!?"
]

STRICT_ALLOW = [
    "పథకం", "బిల్లు", "చట్టం", "రాజ్యాంగ సవరణ", "ఆర్టికల్", "సుప్రీంకోర్టు తీర్పు",
    "రాజ్యాంగ ధర్మాసనం", "ఆర్డినెన్స్", "కమిటీ", "కమిషన్", "నివేదిక", "సూచీ",
    "ర్యాంక్", "నోబెల్", "పద్మ", "భారతరత్న", "జ్ఞానపీఠ", "సాహిత్య అకాడమీ",
    "పురస్కారం", "అవార్డు", "నియామకం", "గవర్నర్", "ప్రధాన న్యాయమూర్తి",
    "సదస్సు", "ఒప్పందం", "ఎంఓయూ", "ఇస్రో", "డీఆర్డీఓ", "ఉపగ్రహం", "క్షిపణి",
    "క్వాంటం", "సెమీకండక్టర్", "బడ్జెట్", "ఆర్థిక సర్వే", "ఆర్బీఐ", "రెపో రేటు",
    "సెబీ", "జీడీపీ", "జీఎస్టీ", "ద్రవ్యోల్బణం", "రామ్సర్", "రామ్‌సర్",
    "పులుల అభయారణ్యం", "జాతీయ ఉద్యానవనం", "జీఐ ట్యాగ్", "యునెస్కో",
    "ఒలింపిక్స్", "ఆసియా క్రీడలు", "ప్రపంచకప్", "ఛాంపియన్", "టైటిల్", "పతకం",
    "నోటిఫికేషన్", "భర్తీ", "పోస్టుల", "ప్రాజెక్టు", "జాతీయ రహదారి", "రైల్వే", "మెట్రో", "సాగునీటి", "tgpsc", "appsc", "dsc", "tet", "upsc", "ssc", "rrb",
    "scheme", "yojana", "bill passed", "act,", "act ", "amendment", "article ",
    "supreme court", "constitution bench", "ordinance", "committee", "commission",
    "index", "ranking", "nobel", "padma", "bharat ratna", "jnanpith", "sahitya akademi",
    "puraskar", "appointed", "chief justice", "summit", "mou", "treaty",
    "isro", "drdo", "satellite", "missile", "pslv", "gslv", "gaganyaan", "quantum",
    "semiconductor", "union budget", "economic survey", "rbi", "repo rate", "sebi",
    "gdp", "gst", "inflation", "ramsar", "tiger reserve", "national park",
    "gi tag", "unesco", "olympics", "asian games", "world cup", "gold medal",
    "notification", "recruitment", "niti aayog", "shanti act", "nh-65", "apredc"
]


EXAM_ONLY_PAT = re.compile(
    r"(upsc|tgpsc|tspsc|appsc|ssc|rrb|dsc|tet|isro|drdo|rbi|mpc|sebi|gst|pesa|nhai|niti aayog|ramsar|brics|g20|collegium|constitution bench|finance commission|project tiger|bal puraskar|asian games|el nino|singur|manjeera|palamuru|kaleshwaram|polavaram|42nd amendment|navic|asat|quantum|election commissioner|high court|\u0c2a\u0c30\u0c40\u0c15\u0c4d\u0c37\u0c3e \u0c28\u0c4b\u0c1f\u0c4d)",
    re.I,
)

def is_strict_exam(text: str) -> bool:
    raw = (text or "").strip()
    if not raw:
        return False
    tl = raw.lower()
    if any(b in tl for b in STRICT_BLOCK):
        return False
    return any(a in tl for a in STRICT_ALLOW)

def gtrans(text: str, sl: str, tl: str) -> str:
    clean = re.sub(r"<[^>]+>", "", text or "").strip()
    if not clean:
        return ""
    params = urlencode({"client": "gtx", "sl": sl, "tl": tl, "dt": "t", "q": clean})
    url = urlunsplit(("https", "translate." + "googleapis.com", "/translate_a/single", params, ""))
    req = Request(url, headers={"User-Agent": "Mozilla/5.0"})
    try:
        with urlopen(req, timeout=8) as resp:
            data = json.loads(resp.read().decode("utf-8"))
        return "".join(part[0] for part in data[0] if part and part[0]).strip()
    except Exception:
        return clean

def gnews_rss(query: str, lang: str = "te") -> str:
    params = (
        {"q": query, "hl": "te", "gl": "IN", "ceid": "IN:te"}
        if lang == "te"
        else {"q": query, "hl": "en-IN", "gl": "IN", "ceid": "IN:en"}
    )
    return urlunsplit(("https", "news." + "google.com", "/rss/search", urlencode(params), ""))

TE_PAPERS = "(site:eenadu.net OR site:sakshi.com OR site:andhrajyothy.com OR site:ntnews.com OR site:v6velugu.com OR site:dishadaily.com)"
EN_PAPERS = "(site:pib.gov.in OR site:thehindu.com OR site:indianexpress.com OR site:livemint.com OR site:business-standard.com OR site:livelaw.in)"

RSS_FEEDS = [
    {"source": "Eenadu", "category": "తెలంగాణ", "lang": "te", "url": gnews_rss(f"{TE_PAPERS} తెలంగాణ (పథకం OR పాలమూరు OR కాళేశ్వరం OR నోటిఫికేషన్ OR TGPSC OR బడ్జెట్ OR జీఐ ట్యాగ్)", "te")},
    {"source": "Sakshi", "category": "ఆంధ్రప్రదేశ్", "lang": "te", "url": gnews_rss(f"{TE_PAPERS} ఆంధ్రప్రదేశ్ (పథకం OR పోలవరం OR నోటిఫికేషన్ OR APPSC OR బడ్జెట్ OR జీఐ ట్యాగ్)", "te")},
    {"source": "PIB", "category": "జాతీయం", "lang": "en", "url": gnews_rss(f"{EN_PAPERS} (scheme OR bill OR amendment OR NITI Aayog OR commission OR index) India", "en")},
    {"source": "The Hindu", "category": "అంతర్జాతీయం", "lang": "en", "url": gnews_rss(f"{EN_PAPERS} India (MoU OR treaty OR BRICS OR G20 OR summit OR UNESCO)", "en")},
    {"source": "PIB", "category": "సైన్స్ & టెక్", "lang": "en", "url": gnews_rss(f"{EN_PAPERS} (ISRO OR DRDO OR NavIC OR ASAT OR satellite OR missile OR quantum) India", "en")},
    {"source": "Mint", "category": "ఆర్థికం", "lang": "en", "url": gnews_rss(f"{EN_PAPERS} (RBI OR repo rate OR SEBI OR GDP OR GST OR inflation OR Union Budget) India", "en")},
    {"source": "The Hindu", "category": "క్రీడలు", "lang": "en", "url": gnews_rss(f"{EN_PAPERS} India (Asian Games OR Olympics OR World Cup OR gold medal OR title)", "en")},
    {"source": "PIB", "category": "అవార్డులు", "lang": "en", "url": gnews_rss(f"{EN_PAPERS} (Padma OR Nobel OR Bharat Ratna OR Jnanpith OR Sahitya Akademi OR Bal Puraskar)", "en")},
    {"source": "PIB", "category": "పర్యావరణం & భౌగోళికం", "lang": "en", "url": gnews_rss(f"{EN_PAPERS} (Ramsar OR tiger reserve OR national park OR GI tag OR UNESCO) India", "en")},
    {"source": "PIB", "category": "విద్య & ఉద్యోగాలు", "lang": "en", "url": gnews_rss(f"{EN_PAPERS} (UPSC OR SSC OR RRB OR TGPSC OR APPSC OR DSC OR TET) notification OR recruitment", "en")},
    {"source": "The Hindu", "category": "రాజ్యాంగం & పాలన", "lang": "en", "url": gnews_rss(f"{EN_PAPERS} (Supreme Court OR Constitution Bench OR Collegium OR Article OR ordinance OR Election Commissioner) India", "en")},
]

def load_existing() -> list:
    if not FEED_FILE.exists():
        return []
    raw = FEED_FILE.read_text(encoding="utf-8")
    start = raw.find("[")
    if start < 0:
        return []
    try:
        data, _ = json.JSONDecoder().raw_decode(raw[start:])
        if not isinstance(data, list):
            return []
        cleaned = []
        for it in data:
            if not isinstance(it, dict):
                continue
            combined = f"{it.get('title_te', '')} {it.get('title_en', '')} {it.get('title', '')}"
            if is_strict_exam(combined):
                cleaned.append(it)
        return cleaned
    except Exception:
        return []

def update_daily_feed():
    items = load_existing()
    seen = {
        (it.get("link") or it.get("title_en") or it.get("title_te") or "").strip().lower()
        for it in items
    }
    today_iso = datetime.date.today().isoformat()
    added = 0

    for feed_info in RSS_FEEDS:
        parsed = feedparser.parse(feed_info["url"])
        cat_added = 0
        for entry in parsed.entries[:40]:
            if cat_added >= 12:
                break
            link = (entry.get("link") or "").strip()
            raw_title = (entry.get("title") or "").split(" - ")[0].strip()
            if not is_strict_exam(raw_title):
                continue
            key = (link or raw_title).lower()
            if key in seen:
                continue

            is_te = feed_info["lang"] == "te" or bool(TE_RE.search(raw_title))
            if is_te:
                title_te = raw_title
                title_en = gtrans(raw_title, "te", "en")
            else:
                title_en = raw_title
                title_te = gtrans(raw_title, "en", "te")
            src_obj = entry.get("source")
            actual_source = (
                src_obj.get("title", "").strip()
                if isinstance(src_obj, dict)
                else ""
            ) or feed_info["source"]

            q_te, a_te, q_en, a_en = make_exam_qa(feed_info["category"], title_te, title_en, actual_source)
            if "కథనం ప్రకారం ఇటీవల నమోదైన" in q_te or "key development was reported by" in q_en:
                continue
            if not q_te:
                continue
            _cat = feed_info["category"]
            _head_te = re.sub(r"^\[[^\]]+\]\s*", "", q_te).split("?")[0].strip()
            _head_en = re.sub(r"^\[[^\]]+\]\s*", "", q_en).split("?")[0].strip()
            title_te = f"{_cat} పరీక్షా నోట్: {_head_te}"
            title_en = f"{CAT_EN.get(_cat, 'Current Affairs')} Exam Note: {_head_en}"
            items.insert(0, {
                "title_te": title_te,
                "title_en": title_en,
                "summary_te": f"మూలం: {actual_source}",
                "summary_en": f"Source: {actual_source}",
                "examQ": q_te,
                "examA": a_te,
                "examQEn": q_en,
                "examAEn": a_en,
                "date": today_iso,
                "category": feed_info["category"],
                "source": actual_source,
                "link": link,
            })


          
            seen.add(key)
            added += 1
            cat_added += 1

    FEED_FILE.write_text(
        "window.LOCAL_DAILY_NEWS = " + json.dumps(items[:200], ensure_ascii=False, indent=2) + ";\n",
        encoding="utf-8",
    )
    print(f"STRICT EXAM ONLY: kept {len(items)} items (added {added} for {today_iso})")

if __name__ == "__main__":
    update_daily_feed()



