import json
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

def make_exam_qa(category: str, title_te: str, title_en: str, source: str):
    low = f"{title_te} {title_en}".lower()
    cat_en = CAT_EN.get(category, "Current Affairs")

    if any(k in low for k in ["పతకం", "టైటిల్", "ప్రపంచకప్", "ఛాంపియన్", "ఖేలో", "medal", "title", "world cup", "trophy", "khelo"]):
        q_te = f"[{category}] ఇటీవల క్రీడా రంగంలో నమోదైన ముఖ్య విజయం ఏది?"
        q_en = f"[{cat_en}] Which notable sports victory or title was recently achieved?"
    elif any(k in low for k in ["అవార్డు", "పురస్కారం", "నోబెల్", "పద్మ", "award", "prize", "puraskar", "nobel"]):
        q_te = f"[{category}] ఇటీవల వార్తల్లో నిలిచిన పురస్కార ప్రకటన దేనికి సంబంధించినది?"
        q_en = f"[{cat_en}] Which achievement or institution is associated with the award recently in the news?"
    elif any(k in low for k in ["ప్రాజెక్టు", "సాగునీటి", "రహదారి", "మెట్రో", "రైల్వే", "project", "highway", "railway", "metro"]):
        q_te = f"[{category}] ఇటీవల కేంద్ర/రాష్ట్ర స్థాయిలో వార్తల్లో నిలిచిన కీలక మౌలిక ప్రాజెక్టు ఏది?"
        q_en = f"[{cat_en}] Which key infrastructure or irrigation project was recently in the news?"
    elif any(k in low for k in ["హైకోర్టు", "సుప్రీంకోర్టు", "తీర్పు", "ధర్మాసనం", "high court", "supreme court", "bench"]):
        q_te = f"[{category}] ఇటీవల పాలనాపరమైన కీలక ఆదేశాలు జారీ చేసిన న్యాయస్థాన అంశం ఏది?"
        q_en = f"[{cat_en}] Which major judicial directive or ruling was recently issued?"
    elif any(k in low for k in ["పథకం", "బిల్లు", "చట్టం", "ఆర్డినెన్స్", "scheme", "yojana", "bill", "act", "ordinance"]):
        q_te = f"[{category}] ఇటీవల వార్తల్లోకి వచ్చిన ప్రభుత్వ పథకం లేదా చట్టపరమైన నిర్ణయం ఏది?"
        q_en = f"[{cat_en}] Which government scheme or legislative measure was recently in the news?"
    elif any(k in low for k in ["ఇస్రో", "డీఆర్డీఓ", "ఉపగ్రహం", "క్షిపణి", "క్వాంటం", "isro", "drdo", "satellite", "missile", "quantum"]):
        q_te = f"[{category}] ఇటీవల శాస్త్ర, సాంకేతిక రంగంలో నమోదైన ముఖ్య పురోగతి ఏది?"
        q_en = f"[{cat_en}] Which major science and technology milestone was recently reported?"
    elif any(k in low for k in ["ఆర్బీఐ", "సెబీ", "జీడీపీ", "జీఎస్టీ", "రెపో", "rbi", "sebi", "gdp", "gst", "repo"]):
        q_te = f"[{category}] ఇటీవల ఆర్థిక, నియంత్రణ రంగంలో ప్రకటించిన ముఖ్య నిర్ణయం ఏది?"
        q_en = f"[{cat_en}] Which key economic or regulatory update was recently announced?"
    elif any(k in low for k in ["రామ్సర్", "రామ్‌సర్", "చీతా", "అభయారణ్యం", "జీఐ ట్యాగ్", "ramsar", "cheetah", "sanctuary", "gi tag"]):
        q_te = f"[{category}] ఇటీవల పర్యావరణ, జీవవైవిధ్య రంగంలో వార్తల్లో నిలిచిన అంశం ఏది?"
        q_en = f"[{cat_en}] Which environment or biodiversity milestone was recently in the news?"
    else:
        q_te = f"[{category}] ఇటీవల అధికారిక వార్తల్లో నిలిచిన ముఖ్య కరెంట్ అఫైర్స్ అంశం ఏది?"
        q_en = f"[{cat_en}] Which key official current affairs development was recently reported?"

    a_te = f"{title_te} (మూలం: {source})"
    a_en = f"{title_en} (Source: {source})"
    return q_te, a_te, q_en, a_en

if __name__ == "__main__":
    feed_path = Path("daily-feed.js")
    raw = feed_path.read_text(encoding="utf-8")
    items, _ = json.JSONDecoder().raw_decode(raw[raw.index("["):])
    for it in items:
        q_te, a_te, q_en, a_en = make_exam_qa(
            it.get("category", "జాతీయం"),
            it.get("title_te", it.get("title", "")),
            it.get("title_en", it.get("title", "")),
            it.get("source", "PIB"),
        )
        it["examQ"] = q_te
        it["examA"] = a_te
        it["examQEn"] = q_en
        it["examAEn"] = a_en

    feed_path.write_text(
        "window.LOCAL_DAILY_NEWS = " + json.dumps(items, ensure_ascii=False, indent=2) + ";\n",
        encoding="utf-8",
    )
    print(f"Updated {len(items)} items in daily-feed.js")
