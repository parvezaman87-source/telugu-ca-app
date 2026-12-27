import datetime
import json
from pathlib import Path
import feedparser
from deep_translator import GoogleTranslator

DATA_FILE = Path("news_data.json")
TE_TO_EN = GoogleTranslator(source="te", target="en")
EN_TO_TE = GoogleTranslator(source="en", target="te")

CATEGORY_TO_TE = {
    "telangana": "తెలంగాణ",
    "andhra_pradesh": "ఆంధ్రప్రదేశ్",
    "national": "జాతీయం",
    "international": "అంతర్జాతీయం",
    "science_tech": "సైన్స్ & టెక్",
    "economy": "ఆర్థికం",
    "sports": "క్రీడలు",
    "awards": "అవార్డులు",
    "education_jobs": "విద్య & ఉద్యోగాలు",
    "environment_geography": "పర్యావరణం & భౌగోళికం",
    "polity_governance": "రాజ్యాంగం & పాలన",
}

RSS_FEEDS = [
    {"source": "PIB", "category": "national", "lang": "en", "url": "YOUR_NATIONAL_RSS_URL"},
    {"source": "World Feed", "category": "international", "lang": "en", "url": "YOUR_INTERNATIONAL_RSS_URL"},
    {"source": "Eenadu", "category": "telangana", "lang": "te", "url": "YOUR_EENADU_TS_RSS_URL"},
    {"source": "Sakshi", "category": "telangana", "lang": "te", "url": "YOUR_SAKSHI_TS_RSS_URL"},
    {"source": "AndhraJyothy", "category": "telangana", "lang": "te", "url": "YOUR_AJ_TS_RSS_URL"},
    {"source": "Namasthe Telangana", "category": "telangana", "lang": "te", "url": "YOUR_NT_TS_RSS_URL"},
    {"source": "V6 Velugu", "category": "telangana", "lang": "te", "url": "YOUR_V6_TS_RSS_URL"},
    {"source": "AP Feed", "category": "andhra_pradesh", "lang": "te", "url": "YOUR_AP_RSS_URL"},
    {"source": "SciTech Feed", "category": "science_tech", "lang": "en", "url": "YOUR_SCITECH_RSS_URL"},
    {"source": "Economy Feed", "category": "economy", "lang": "en", "url": "YOUR_ECONOMY_RSS_URL"},
    {"source": "Sports Feed", "category": "sports", "lang": "en", "url": "YOUR_SPORTS_RSS_URL"},
]

def safe_translate(translator, text: str) -> str:
    clean = (text or "").strip()
    if not clean:
        return ""
    try:
        return translator.translate(clean)
    except Exception:
        return clean

def load_existing():
    if not DATA_FILE.exists():
        return []
    raw = DATA_FILE.read_text(encoding="utf-8").strip()
    if not raw:
        return []
    decoder = json.JSONDecoder()
    first, _ = decoder.raw_decode(raw)
    return first if isinstance(first, list) else []

def update_news():
    items = load_existing()
    seen_links = {item.get("link") for item in items if item.get("link")}
    today_str = datetime.date.today().isoformat()

    for feed_info in RSS_FEEDS:
        parsed = feedparser.parse(feed_info["url"])
        for entry in parsed.entries[:15]:
            link = (entry.get("link") or "").strip()
            if not link or link in seen_links:
                continue

            title = (entry.get("title") or "").strip()
            summary = (entry.get("summary") or "").strip()
            is_te = feed_info["lang"] == "te"

            if is_te:
                title_te, summary_te = title, summary
                title_en = safe_translate(TE_TO_EN, title)
                summary_en = safe_translate(TE_TO_EN, summary)
            else:
                title_en, summary_en = title, summary
                title_te = safe_translate(EN_TO_TE, title)
                summary_te = safe_translate(EN_TO_TE, summary)

            cat_key = feed_info["category"]
            items.insert(0, {
                "id": link,
                "title_te": title_te,
                "title_en": title_en,
                "summary_te": summary_te,
                "summary_en": summary_en,
                "date": today_str,
                "category": CATEGORY_TO_TE.get(cat_key, "జాతీయం"),
                "source": feed_info["source"],
                "link": link,
            })
            seen_links.add(link)

    DATA_FILE.write_text(
        json.dumps(items, ensure_ascii=False, indent=2),
        encoding="utf-8",
    )

if __name__ == "__main__":
    update_news()
