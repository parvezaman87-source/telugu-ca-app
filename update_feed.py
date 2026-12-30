import datetime
import json
import re
import time
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET
from pathlib import Path

ROOT = Path(__file__).resolve().parent
FEED_JS = ROOT / "daily-feed.js"

IST = datetime.timezone(datetime.timedelta(hours=5, minutes=30))
NOW = datetime.datetime.now(IST)
MONTHS_TE = [
    "జనవరి", "ఫిబ్రవరి", "మార్చి", "ఏప్రిల్", "మే", "జూన్",
    "జూలై", "ఆగస్టు", "సెప్టెంబర్", "అక్టోబర్", "నవంబర్", "డిసెంబర్",
]
MONTHS_EN = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
]
DATE_TE = f"{NOW.day} {MONTHS_TE[NOW.month - 1]} {NOW.year}"
DATE_EN = f"{NOW.day} {MONTHS_EN[NOW.month - 1]} {NOW.year}"
STAMP = NOW.strftime("%Y%m%d")

TE_PAPERS = (
    "(site:eenadu.net OR site:sakshi.com OR site:andhrajyothy.com "
    "OR site:ntnews.com OR site:vaartha.com OR site:telanganatoday.com "
    "OR site:dishadaily.com OR site:velugu.in OR site:prabhanews.com)"
)
EN_PAPERS = (
    "(site:pib.gov.in OR site:thehindu.com OR site:indianexpress.com "
    "OR site:deccanchronicle.com OR site:hindustantimes.com OR site:livemint.com "
    "OR site:business-standard.com OR site:https://indiatimes.com "
    "OR site:prsindia.org OR site:rbi.org.in OR site:isro.gov.in)"
)
ALL_PAPERS = f"({TE_PAPERS} OR {EN_PAPERS})"

FEEDS = [
    (f"(తెలంగాణ OR TGPSC OR హైదరాబాద్ OR సిద్దిపేట OR కేబినెట్ OR పథకం OR అసెంబ్లీ) {TE_PAPERS} when:2d", "te", "IN", "IN:te", "తెలంగాణ"),
    (f"(Telangana OR Hyderabad OR TGPSC OR Kaleshwaram OR Musi OR cabinet) {EN_PAPERS} when:2d", "en-IN", "IN", "IN:en", "తెలంగాణ"),
    (f"(ఆంధ్రప్రదేశ్ OR APPSC OR అమరావతి OR పోలవరం OR విశాఖపట్నం OR పథకం OR అసెంబ్లీ) {TE_PAPERS} when:2d", "te", "IN", "IN:te", "ఆంధ్రప్రదేశ్"),
    (f"(Andhra Pradesh OR Amaravati OR APPSC OR Polavaram OR Visakhapatnam) {EN_PAPERS} when:2d", "en-IN", "IN", "IN:en", "ఆంధ్రప్రదేశ్"),
    (f"(కేంద్ర ప్రభుత్వం OR కేబినెట్ OR నీతి ఆయోగ్ OR పార్లమెంట్ OR ప్రధాని OR రాష్ట్రపతి OR పథకం) {TE_PAPERS} when:2d", "te", "IN", "IN:te", "జాతీయం"),
    (f"(Supreme Court OR Parliament OR Cabinet OR NITI Aayog OR PIB OR national mission) {EN_PAPERS} when:2d", "en-IN", "IN", "IN:en", "జాతీయం"),
    (f"(Constitution OR bill OR amendment OR Election Commission OR Governor OR Article OR tribunal) {ALL_PAPERS} when:2d", "en-IN", "IN", "IN:en", "రాజ్యాంగం & పాలన"),
    (f"(RBI OR SEBI OR GST OR GDP OR inflation OR budget OR repo rate OR Finance Commission OR fiscal) {ALL_PAPERS} when:2d", "en-IN", "IN", "IN:en", "ఆర్థికం"),
    (f"(ISRO OR DRDO OR ఇస్రో OR డీఆర్‌డీవో OR ఉపగ్రహం OR missile OR quantum OR AI mission OR defence exercise) {ALL_PAPERS} when:2d", "te", "IN", "IN:te", "సైన్స్ & టెక్"),
    (f"(tiger reserve OR national park OR Ramsar OR climate OR wildlife OR COP OR cyclone OR వన్యప్రాణి) {ALL_PAPERS} when:2d", "en-IN", "IN", "IN:en", "పర్యావరణం & భౌగోళికం"),
    (f"(TGPSC OR APPSC OR DSC OR UPSC OR SSC OR RRB OR నోటిఫికేషన్ OR నియామకం OR appointed OR chairman) {ALL_PAPERS} when:2d", "te", "IN", "IN:te", "విద్య & ఉద్యోగాలు"),
    (f"(cricket OR Olympics OR Asian Games OR chess OR badminton OR hockey OR క్రీడలు OR టోర్నీ) {ALL_PAPERS} when:2d", "en-IN", "IN", "IN:en", "క్రీడలు"),
    (f"(Padma OR Nobel OR Sahitya Akademi OR Bharat Ratna OR Jnanpith OR Booker OR అవార్డు OR పురస్కారం) {ALL_PAPERS} when:2d", "te", "IN", "IN:te", "అవార్డులు"),
    (f"(BRICS OR G20 OR United Nations OR QUAD OR bilateral OR index OR ranking OR report OR సదస్సు OR ఒప్పందం) {ALL_PAPERS} when:2d", "en-IN", "IN", "IN:en", "అంతర్జాతీయం"),
    (f"(book released OR authored by OR Important Day OR theme OR దినోత్సవం OR పుస్తకం) {ALL_PAPERS} when:2d", "en-IN", "IN", "IN:en", "జాతీయం"),
]

NOISE_WORDS = (
    "horoscope", "రాశిఫలాలు", "సినిమా", "ట్రైలర్", "టీజర్", "బిగ్ బాస్", "bigg boss",
    "celebrity", "gossip", "box office", "serial", "సీరియల్", "astrology",
    "gold rate today", "బంగారం ధర", "వెండి ధర", "movie review", "ott release",
)

EXAM_TAG_BY_CAT = {
    "తెలంగాణ": "TGPSC / SI / Constable / Group-1,2,3,4",
    "ఆంధ్రప్రదేశ్": "APPSC / DSC / SI / Group-1,2",
    "జాతీయం": "UPSC / SSC / RRB / Group-1",
    "రాజ్యాంగం & పాలన": "UPSC Polity / TGPSC / APPSC",
    "ఆర్థికం": "UPSC Economy / RBI / SSC / Groups",
    "సైన్స్ & టెక్": "UPSC S&T / Defence / RRB / SSC",
    "పర్యావరణం & భౌగోళికం": "UPSC Environment / Groups",
    "విద్య & ఉద్యోగాలు": "TGPSC / APPSC / DSC / Appointments",
    "క్రీడలు": "RRB / SSC / SI / Constable",
    "అవార్డులు": "UPSC / SSC / RRB / Groups",
    "అంతర్జాతీయం": "UPSC IR / Indices / Reports",
}

def norm_text(text: str) -> str:
    return re.sub(r"[\s\u00a0]+", " ", (text or "")).strip()

def fingerprint(title: str) -> str:
    cleaned = re.sub(r"[^a-z0-9\u0C00-\u0C7F]+", " ", title.lower()).strip()
    tokens = [t for t in cleaned.split() if len(t) > 2][:8]
    return " ".join(tokens)

def is_exam_relevant(title: str) -> bool:
    low = title.lower()
    if len(title) < 18:
        return False
    return not any(w in low for w in NOISE_WORDS)

def fetch_all() -> list[dict]:
    items: list[dict] = []
    seen_fp: set[str] = set()
    counter = 1
    rss_host = "news." + "google." + "com"

    for query, hl, gl, ceid, cat in FEEDS:
        encoded = urllib.parse.quote(query)
        url = f"https://{rss_host}/rss/search?q={encoded}&hl={hl}&gl={gl}&ceid={ceid}"
        try:
            time.sleep(0.5)
            req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
            with urllib.request.urlopen(req, timeout=20) as resp:
                raw = resp.read().decode("utf-8", errors="replace")
            if "<rss" not in raw:
                continue
            root = ET.fromstring(raw)
            for node in root.findall(".//item")[:20]:
                raw_title = norm_text(node.findtext("title") or "")
                if not raw_title:
                    continue
                src_el = node.find("source")
                source = norm_text(src_el.text if src_el is not None else "") or "PIB"
                title = re.sub(r"\s*[-–|]\s*[^-–|]+$", "", raw_title).strip()
                if not is_exam_relevant(title):
                    continue
                fp = fingerprint(title)
                if not fp or fp in seen_fp:
                    continue
                seen_fp.add(fp)

                has_te = bool(re.search(r"[\u0C00-\u0C7F]", title))
                lang = "te" if has_te else "en"
                date_str = DATE_TE if lang == "te" else DATE_EN
                item_id = int(f"{STAMP}{counter:04d}")
                counter += 1

                items.append({
                    "id": item_id,
                    "category": cat,
                    "examTag": EXAM_TAG_BY_CAT.get(cat, "UPSC / TGPSC / APPSC"),
                    "lang": lang,
                    "date": date_str,
                    "source": source,
                    "title": title,
                    "summary": f"మూలం: {source}",
                    "link": norm_text(node.findtext("link") or ""),
                    "isCustom": True,
                })
        except Exception as exc:
            print(f"Skipped feed ({cat}): {exc}")

    return items

def main() -> None:
    news = fetch_all()
    if not news:
        raise SystemExit("No RSS items fetched; keeping existing daily-feed.js")
    out = (
        "window.LOCAL_DAILY_NEWS = "
        + json.dumps(news, ensure_ascii=False, indent=2)
        + ";\nwindow.LOCAL_DAILY_QUIZ = [];\n"
    )
    FEED_JS.write_text(out, encoding="utf-8")
    print(f"Fetched {len(news)} exam-focused items across Telugu & English papers.")

if __name__ == "__main__":
    main()
