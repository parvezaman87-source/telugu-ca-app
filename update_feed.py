import datetime
import json
import re
from pathlib import Path
from urllib.parse import urlencode, urlunsplit
from urllib.request import Request, urlopen
import feedparser

FEED_FILE = Path(r"C:\Users\Aman\OneDrive\Desktop\telugu-ca-app\daily-feed.js")
TE_RE = re.compile(r"[\u0C00-\u0C7F]")

BLOCK_WORDS = [
    "న్యూ ఇయర్", "పార్టీ", "ఈవెంట్", "జూపార్క్", "సందర్శకుల", "ట్రాఫిక్",
    "సినిమా", "హీరో", "హీరోయిన్", "ట్రైలర్", "రాశిఫలాలు", "వాస్తు",
    "ప్రమాదం", "హత్య", "ఆత్మహత్య", "దొంగతనం", "అరెస్ట్", "కేసు", "సీజ్",
    "new year", "party", "events", "zoo", "tourist", "traffic", "movie",
    "film", "trailer", "box office", "horoscope", "accident", "murder",
    "suicide", "theft", "arrested", "crime", "viral"
]

ALLOW_WORDS = [
    "పథకం", "బిల్లు", "చట్టం", "సవరణ", "రాజ్యాంగం", "సుప్రీంకోర్టు", "హైకోర్టు",
    "కేబినెట్", "మంత్రివర్గం", "ప్రభుత్వం", "కమిటీ", "కమిషన్", "నివేదిక",
    "సూచీ", "ర్యాంక్", "అవార్డు", "పురస్కారం", "నోబెల్", "పద్మ", "నియామకం",
    "గవర్నర్", "సదస్సు", "ఒప్పందం", "ఎంఓయూ", "ఇస్రో", "డీఆర్డీఓ", "ఉపగ్రహం",
    "క్షిపణి", "క్వాంటం", "బడ్జెట్", "ఆర్బీఐ", "సెబీ", "జీడీపీ", "జీఎస్టీ",
    "ద్రవ్యోల్బణం", "రైల్వే", "మెట్రో", "జాతీయ రహదారి", "ప్రాజెక్టు", "సాగునీటి",
    "రామ్సర్", "అభయారణ్యం", "పులుల", "పర్యావరణం", "వాతావరణ", "క్రీడలు",
    "ఒలింపిక్స్", "ఆసియా క్రీడలు", "ప్రపంచకప్", "ఛాంపియన్", "టైటిల్", "పతకం",
    "నోటిఫికేషన్", "ఉద్యోగ", "పోస్టుల", "tgpsc", "appsc", "dsc", "tet",
    "scheme", "yojana", "bill", "act", "amendment", "constitution", "cabinet",
    "supreme court", "high court", "committee", "commission", "report", "index",
    "ranking", "award", "prize", "padma", "nobel", "appointed", "governor",
    "summit", "mou", "treaty", "brics", "g20", "isro", "drdo", "satellite",
    "missile", "quantum", "budget", "rbi", "sebi", "gdp", "gst", "inflation",
    "railway", "highway", "corridor", "irrigation", "ramsar", "tiger reserve",
    "wildlife", "national park", "climate", "olympics", "asian games", "world cup",
    "title", "medal", "notification", "recruitment", "policy", "mission", "pib"
]

def is_exam_relevant(text: str) -> bool:
    tl = (text or "").lower()
    if not tl or any(b in tl for b in BLOCK_WORDS):
        return False
    return any(a in tl for a in ALLOW_WORDS)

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

RSS_FEEDS = [
    {"source": "Eenadu", "category": "తెలంగాణ", "lang": "te", "url": gnews_rss("తెలంగాణ ప్రభుత్వం OR TGPSC OR కేబినెట్ OR పథకం", "te")},
    {"source": "Sakshi", "category": "ఆంధ్రప్రదేశ్", "lang": "te", "url": gnews_rss("ఆంధ్రప్రదేశ్ ప్రభుత్వం OR APPSC OR కేబినెట్ OR పథకం", "te")},
    {"source": "PIB", "category": "జాతీయం", "lang": "en", "url": gnews_rss("PIB India cabinet scheme supreme court", "en")},
    {"source": "The Hindu", "category": "అంతర్జాతీయం", "lang": "en", "url": gnews_rss("India summit treaty BRICS G20 international", "en")},
    {"source": "PIB", "category": "సైన్స్ & టెక్", "lang": "en", "url": gnews_rss("ISRO OR DRDO OR satellite OR quantum India", "en")},
    {"source": "Mint", "category": "ఆర్థికం", "lang": "en", "url": gnews_rss("RBI OR SEBI OR GDP OR GST India economy", "en")},
    {"source": "The Hindu", "category": "క్రీడలు", "lang": "en", "url": gnews_rss("India cricket OR hockey OR chess OR olympics title", "en")},
    {"source": "PIB", "category": "అవార్డులు", "lang": "en", "url": gnews_rss("India award OR prize OR Padma OR Nobel", "en")},
    {"source": "PIB", "category": "పర్యావరణం & భౌగోళికం", "lang": "en", "url": gnews_rss("Ramsar OR tiger reserve OR wildlife India", "en")},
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
        return [
            it for it in data
            if isinstance(it, dict) and is_exam_relevant(
                f"{it.get('title_te', '')} {it.get('title_en', '')}"
            )
        ]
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
        for entry in parsed.entries[:20]:
            if cat_added >= 5:
                break
            link = (entry.get("link") or "").strip()
            raw_title = (entry.get("title") or "").split(" - ")[0].strip()
            if not raw_title or not is_exam_relevant(raw_title):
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

            items.insert(0, {
                "title_te": title_te,
                "title_en": title_en,
                "summary_te": f"మూలం: {feed_info['source']}",
                "summary_en": f"Source: {feed_info['source']}",
                "date": today_iso,
                "category": feed_info["category"],
                "source": feed_info["source"],
                "link": link,
            })
            seen.add(key)
            added += 1
            cat_added += 1

    for it in items:
        t_te = str(it.get("title_te") or "").strip()
        t_en = str(it.get("title_en") or "").strip()
        if t_en and not TE_RE.search(t_te):
            tr = gtrans(t_en, "en", "te")
            if TE_RE.search(tr):
                it["title_te"] = tr
        elif t_te and (not t_en or TE_RE.search(t_en)):
            tr = gtrans(t_te, "te", "en")
            if tr and not TE_RE.search(tr):
                it["title_en"] = tr

    FEED_FILE.write_text(
        "window.LOCAL_DAILY_NEWS = " + json.dumps(items[:250], ensure_ascii=False, indent=2) + ";\n",
        encoding="utf-8",
    )
    print(f"Kept {len(items)} items (added {added} for {today_iso})")

if __name__ == "__main__":
    update_daily_feed()
