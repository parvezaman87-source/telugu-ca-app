import json
import re
from pathlib import Path

CAT_EN = {
    "తెలంగాణ": "Telangana",
    "ఆంధ్రప్రదేశ్": "Andhra Pradesh",
    "జాతీయం": "National",
    "అంతర్జాతీయం": "International",
    "సైన్స్ & టెక్": "Science & Tech",
    "ఆర్థికం": "Economy",
    "క్రీడలు": "Sports",
    "అవార్డులు": "Awards",
    "విద్య & ఉద్యోగాలు": "Education & Jobs",
    "పర్యావరణం & భౌగోళికం": "Environment & Geography",
    "రాజ్యాంగం & పాలన": "Polity & Governance",
}

def extract_source(item: dict) -> str:
    for field in ("summary_te", "summary", "summary_en"):
        val = str(item.get(field) or "").strip()
        m = re.match(r"^(?:మూలం|Source)\s*:\s*(.+)$", val, flags=re.IGNORECASE)
        if m and m.group(1).strip():
            return m.group(1).strip()
    return str(item.get("source") or "Official Update").strip()

def make_exam_qa(category: str, title_te: str, title_en: str, source: str, date_str: str = ""):
    cat_en = CAT_EN.get(category, "Current Affairs")
    clean_src = re.sub(r"^(?:మూలం|Source)\s*:\s*", "", str(source or ""), flags=re.IGNORECASE).strip() or "Official Update"
    clean_te = re.sub(r"^(TGPSC|APPSC|UPSC|SSC|RRB|DSC|SI)[^:]*:\s*", "", str(title_te or "")).strip()
    clean_en = re.sub(r"^(TGPSC|APPSC|UPSC|SSC|RRB|DSC|SI)[^:]*:\s*", "", str(title_en or "")).strip()

    fact_match = re.search(
        r"(₹\s?[\d,]+(?:\.\d+)?\s?(?:కోట్ల|కోట్లు|లక్షలు)?|"
        r"Rs\.?\s?[\d,]+(?:\.\d+)?\s?crore|"
        r"\b[A-Z]{2,}(?:-\d+)?\b|"
        r"\d+(?:\.\d+)?%|"
        r"\d[\d,]*)",
        clean_te,
    )
    date_tag_te = f" ({date_str})" if date_str else ""
    date_tag_en = f" ({date_str})" if date_str else ""

    if fact_match:
        fact = fact_match.group(1).strip()
        masked_te = clean_te.replace(fact, "______", 1)
        q_te = f"[{category}]{date_tag_te} ఖాళీని పూరించండి: {masked_te}"
        a_te = f"{fact} — {clean_te} (మూలం: {clean_src})"
        q_en = f"[{cat_en}]{date_tag_en} Identify the exact term/figure in: {clean_en}"
        a_en = f"{fact} — {clean_en} (Source: {clean_src})"
        return q_te, a_te, q_en, a_en

    q_te = f"[{category}]{date_tag_te} '{clean_te[:70]}' వార్తలోని ప్రధాన నిర్ణయం ఏది?"
    a_te = f"{clean_te} (మూలం: {clean_src})"
    q_en = f"[{cat_en}]{date_tag_en} What is the key exam point in: {clean_en[:80]}?"
    a_en = f"{clean_en} (Source: {clean_src})"
    return q_te, a_te, q_en, a_en

if __name__ == "__main__":
    feed_path = Path(__file__).resolve().parent / "daily-feed.js"
    raw = feed_path.read_text(encoding="utf-8")
    items, _ = json.JSONDecoder().raw_decode(raw[raw.index("["):])

    seen = set()
    cleaned_items = []
    for it in items:
        if not isinstance(it, dict):
            continue
        title_te = str(it.get("title_te") or it.get("title") or "").strip()
        title_en = str(it.get("title_en") or it.get("title") or "").strip()
        key = re.sub(r"\s+", " ", (title_te or title_en).lower())
        if not key or key in seen:
            continue
        seen.add(key)

        real_source = extract_source(it)
        dt = str(it.get("date") or "").strip()
        it["source"] = real_source
        it["summary"] = f"మూలం: {real_source}"
        it["summary_te"] = f"మూలం: {real_source}"
        it["summary_en"] = f"Source: {real_source}"

        q_te, a_te, q_en, a_en = make_exam_qa(
            it.get("category", "జాతీయం"),
            title_te,
            title_en,
            real_source,
            dt,
        )
        it["examQ"] = q_te
        it["examA"] = a_te
        it["examQEn"] = q_en
        it["examAEn"] = a_en
        cleaned_items.append(it)

    feed_path.write_text(
        "window.LOCAL_DAILY_NEWS = " + json.dumps(cleaned_items, ensure_ascii=False, indent=2) + ";\n",
        encoding="utf-8",
    )
    print(f"Updated {len(cleaned_items)} unique items in daily-feed.js")
