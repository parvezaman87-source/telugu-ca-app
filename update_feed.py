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
    "దరఖాస్తు విధానం", "విధానం ఇలా", "ఇలా చేయండి", "తెలుసుకోండి", "అర్హతలు,",
    "how to apply", "apply online", "step by step", "check eligibility",
    "direct link", "download admit card", "ఎదురుదెబ్బ", "హాజరు కావాలి", "హాజరు",
    "హెల్త్‌కేర్", "హెల్త్ కేర్", "ఆస్పత్రి", "ఆసుపత్రి", "కంపెనీ", "నోటీసులు",
    "పిటిషన్", "వ్యాజ్యం", "కోర్టు ధిక్కరణ", "ధిక్కరణ", "setback", "summoned",
    "personal appearance", "contempt", "private", "hospital", "healthcare",
    "petitioner", "plea", "hc directs", "hc slams", "hc pulls up", "hc issues notice",
    "short film", "షార్ట్ ఫిలిం", "ఫిలిం", "husband", "fiance", "fiancé",
    "wedding", "భర్త", "పెళ్లి", "#", "rtv", "youtube", "shorts", "reels",
    "viral", "breaking", "exclusive", "ముహూర్తం", "విస్తరణ", "ఔట్", "చోటు",
    "ఎవరు", "ధర్నా", "మహాధర్నా", "నిరసన", "ఆందోళన", "సభ", "ర్యాలీ",
    "వ్యాఖ్యలు", "విమర్శలు", "కౌంటర్", "సవాల్", "రాజకీయ", "కాంగ్రెస్",
    "బీఆర్ఎస్", "బిఆర్ఎస్", "బీజేపీ", "టీడీపీ", "వైసీపీ", "జనసేన",
    "revanth", "kcr", "ktr", "chandrababu", "jagan", "pawan",
    "రేవంత్", "కేసీఆర్", "కేటీఆర్", "చంద్రబాబు", "జగన్", "పవన్",
    "భార్య", "కుమారుడు", "కుమార్తె", "రిట్ పిటిషన్", "డిస్మిస్", "బెయిల్",
    "సమన్లు", "ఈడీ", "ఏసీబీ", "bail", "summons", "writ petition", "wife", "son",
    "modi slams", "congress", "bjp", "brs", "tdp", "ysrcp", "politics",
    "cabinet expansion", "reshuffle", "protest", "dharna", "rally", "slams",
    "hits out", "rumour", "న్యూ ఇయర్", "పార్టీ", "ఈవెంట్", "జూపార్క్",
    "సందర్శకుల", "ట్రాఫిక్", "సినిమా", "హీరో", "హీరోయిన్", "ట్రైలర్",
    "రాశిఫలాలు", "వాస్తు", "ప్రమాదం", "హత్య", "ఆత్మహత్య", "దొంగతనం",
    "అరెస్ట్", "కేసు", "సీజ్", "new year", "party", "zoo", "tourist",
    "traffic", "movie", "film", "trailer", "box office", "horoscope",
    "accident", "murder", "suicide", "theft", "arrested", "crime",
    "..!", "..?", "?!", "!?"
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
    "నోటిఫికేషన్", "భర్తీ", "పోస్టుల", "ప్రాజెక్టు", "జాతీయ రహదారి", "రైల్వే",
    "మెట్రో", "సాగునీటి", "tgpsc", "appsc", "dsc", "tet", "upsc", "ssc", "rrb",
    "scheme", "yojana", "bill passed", "bill", "act,", "act ", "amendment",
    "article ", "supreme court", "high court", "constitution bench", "ordinance",
    "committee", "commission", "index", "ranking", "nobel", "padma", "bharat ratna",
    "jnanpith", "sahitya akademi", "puraskar", "appointed", "chief justice",
    "summit", "mou", "treaty", "isro", "drdo", "satellite", "missile", "pslv",
    "gslv", "gaganyaan", "quantum", "semiconductor", "union budget", "budget",
    "economic survey", "rbi", "repo rate", "sebi", "gdp", "gst", "inflation",
    "ramsar", "tiger reserve", "national park", "gi tag", "unesco", "olympics",
    "asian games", "world cup", "gold medal", "notification", "recruitment",
    "niti aayog", "shanti act", "nh-65", "apredc", "polavaram", "kaleshwaram",
    "palamuru", "cabinet", "project"
]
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
        text_out = "".join(part[0] for part in data[0] if part and part[0]).strip()
        return text_out.replace("ఎదురుగా సభ్యులు", "ప్రతిపక్ష సభ్యులు")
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
    {"source": "Eenadu", "category": "తెలంగాణ", "lang": "te", "url": gnews_rss(f"{TE_PAPERS} తెలంగాణ (పథకం OR పాలమూరు OR కాళేశ్వరం OR నోటిఫికేషన్ OR TGPSC OR బడ్జెట్ OR జీఐ ట్యాగ్ OR క్యాబినెట్ OR ప్రాజెక్టు) when:7d", "te")},
    {"source": "The Hindu", "category": "తెలంగాణ", "lang": "en", "url": gnews_rss('(site:pib.gov.in OR site:thehindu.com OR site:indianexpress.com) AND ("Telangana" OR "Hyderabad") AND (Cabinet OR Bill OR scheme OR irrigation OR TGPSC OR budget OR project) when:7d', "en")},
    {"source": "Sakshi", "category": "ఆంధ్రప్రదేశ్", "lang": "te", "url": gnews_rss(f"{TE_PAPERS} ఆంధ్రప్రదేశ్ (పథకం OR పోలవరం OR అమరావతి OR నోటిఫికేషన్ OR APPSC OR బడ్జెట్ OR జీఐ ట్యాగ్ OR క్యాబినెట్ OR ప్రాజెక్టు) when:7d", "te")},
    {"source": "The Hindu", "category": "ఆంధ్రప్రదేశ్", "lang": "en", "url": gnews_rss('(site:pib.gov.in OR site:thehindu.com OR site:indianexpress.com) AND ("Andhra Pradesh" OR "Amaravati" OR "Visakhapatnam") AND (Cabinet OR Bill OR scheme OR Polavaram OR APPSC OR budget OR project) when:7d', "en")},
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

def short_key(text: str) -> str:
    return " ".join(re.sub(r"[^a-z0-9\u0c00-\u0c7f\s]", " ", str(text or "").lower()).split()[:7])

def trim_words(text: str, limit: int) -> str:
    clean = re.sub(r"\s+", " ", str(text or "")).strip()
    if len(clean) <= limit:
        return clean
    cut = clean[:limit].rsplit(" ", 1)[0].rstrip(" ,.;:-–—")
    return cut or clean[:limit]


def update_daily_feed():
    items = load_existing()
    seen = set()
    for it in items:
        for val in (it.get("link"), it.get("title_en"), it.get("title_te"), it.get("examQ")):
            if val:
                seen.add(str(val).strip().lower())
                sk = short_key(val)
                if sk:
                    seen.add(sk)

    today_iso = datetime.date.today().isoformat()
    added = 0

    for feed_info in RSS_FEEDS:
        try:
            print(f"Fetching: {feed_info['category']} ({feed_info['lang']})...", flush=True)
            req = Request(feed_info["url"], headers={"User-Agent": "Mozilla/5.0"})
            with urlopen(req, timeout=8) as resp:
                parsed = feedparser.parse(resp.read())
        except Exception as exc:
            print(f"  Skipped: {exc}", flush=True)
            continue

        cat_added = 0
        for entry in parsed.entries[:40]:
            if cat_added >= 12:
                break
            link = (entry.get("link") or "").strip()
            raw_title = (entry.get("title") or "").split(" - ")[0].strip()
            if not is_strict_exam(raw_title):
                continue

            key = (link or raw_title).lower()
            t_short = short_key(raw_title)
            if key in seen or (t_short and t_short in seen):
                continue

            q_pre_te, _, q_pre_en, _ = make_exam_qa(feed_info["category"], raw_title, raw_title, feed_info["source"])
            if short_key(q_pre_te) in seen or short_key(q_pre_en) in seen:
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
            is_generic = "కథనం ప్రకారం ఇటీవల నమోదైన" in q_te or "key development was reported by" in q_en
            if is_generic:
                if feed_info["category"] not in ("తెలంగాణ", "ఆంధ్రప్రదేశ్"):
                    continue
                q_te = f"'{title_te[:70]}' అంశంలో పరీక్షకు గుర్తుంచుకోవాల్సిన ప్రధాన అంశం ఏది?"
                a_te = f"{title_te} (మూలం: {actual_source})"
                q_en = f"What is the key exam takeaway from '{title_en[:75]}'?"
                a_en = f"{title_en} (Source: {actual_source})"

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

            for val in (key, t_short, short_key(title_te), short_key(title_en), short_key(q_te)):
                if val:
                    seen.add(val)
            added += 1
            cat_added += 1

    FEED_FILE.write_text(
        "window.LOCAL_DAILY_NEWS = " + json.dumps(items[:200], ensure_ascii=False, indent=2) + ";\n",
        encoding="utf-8",
    )
    print(f"STRICT EXAM ONLY: kept {len(items)} items (added {added} for {today_iso})", flush=True)

if __name__ == "__main__":
    update_daily_feed()
