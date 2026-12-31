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

TOPIC_RULES = [
    (
        ["మెట్రో", "metro"],
        "మెట్రో రైల్వేస్ (నిర్మాణ పనులు) చట్టం, 1978 (Act No. 33 of 1978) భారతదేశంలోని మెట్రోపాలిటన్ నగరాలు, మెట్రోపాలిటన్ ప్రాంతాలు మరియు NCR లో మెట్రో రైల్ నిర్మాణం, భూసేకరణ, నష్టపరిహారం, భద్రత మరియు జరిమానాలను నియంత్రించే కేంద్ర చట్టం.",
        "The Metro Railways (Construction of Works) Act, 1978 (Act No. 33 of 1978) is a Central Act governing metro rail construction, land acquisition, compensation, safety, and penalties in metropolitan cities, metropolitan areas, and the NCR.",
    ),
    (
        ["పోలవరం", "polavaram"],
        "ఆంధ్రప్రదేశ్ పునర్వ్యవస్థీకరణ చట్టం, 2014 (సెక్షన్ 90) కింద జాతీయ ప్రాజెక్టుగా ప్రకటించబడిన పోలవరం బహుళార్థసాధక ప్రాజెక్టు గోదావరి నదిపై నిర్మించబడుతోంది.",
        "Declared a National Project under Section 90 of the Andhra Pradesh Reorganisation Act, 2014, the Polavaram multi-purpose irrigation project is built on the Godavari River.",
    ),
    (
        ["పాలమూరు", "palamuru", "prlis"],
        "పాలమూరు-రంగారెడ్డి ఎత్తిపోతల పథకం (PRLIS) కృష్ణా నది వరద జలాలను ఎత్తిపోసి దక్షిణ తెలంగాణ జిల్లాలకు సాగు, తాగునీరు అందించే కీలక ప్రాజెక్టు.",
        "The Palamuru-Rangareddy Lift Irrigation Scheme (PRLIS) lifts flood waters from the Krishna River to supply irrigation and drinking water to southern Telangana districts.",
    ),
    (
        ["కాళేశ్వరం", "kaleshwaram", "మేడిగడ్డ", "medigadda"],
        "కాళేశ్వరం ఎత్తిపోతల ప్రాజెక్టు (KLIP) గోదావరి నదిపై నిర్మించిన బహుళ-దశల ఎత్తిపోతల పథకం.",
        "The Kaleshwaram Lift Irrigation Project (KLIP) is a multi-stage lift irrigation scheme constructed on the Godavari River in Telangana.",
    ),
    (
        ["హైవే", "టోల్", "nh-65", "nhai", "fastag", "highway", "toll"],
        "భారత జాతీయ రహదారుల ప్రాధికార సంస్థ (NHAI) 1988 చట్టం కింద ఏర్పాటై జాతీయ రహదారుల అభివృద్ధి, నిర్వహణ మరియు టోల్ వసూలును పర్యవేక్షిస్తుంది.",
        "Established under the NHAI Act, 1988, the National Highways Authority of India (NHAI) oversees national highway development, maintenance, and toll collection.",
    ),
]


def make_qa(cat, t1, t2, src):
    low = f"{t1} {t2}".lower()
    for ks, ate, aen in TOPIC_RULES:
        if any(k in low for k in ks):
            return f"{ate} (మూలం: {src})", f"{aen} (Source: {src})"
    return (
        f"{cat} పరీక్షా అంశం (మూలం: {src})",
        f"{CAT_EN.get(cat, 'Current Affairs')} exam note (Source: {src})",
    )


def main() -> None:
    p = Path(__file__).resolve().parent / "daily-feed.js"
    raw = p.read_text(encoding="utf-8-sig")
    items, _ = json.JSONDecoder().raw_decode(raw[raw.index("["):])
    quiz = []
    qm = re.search(r"window\.LOCAL_DAILY_QUIZ\s*=\s*", raw)
    if qm:
        pos = qm.end()
        while pos < len(raw) and raw[pos].isspace():
            pos += 1
        if pos < len(raw) and raw[pos] == "[":
            quiz, _ = json.JSONDecoder().raw_decode(raw[pos:])

    for it in items:
        cat = str(it.get("category", "జాతీయం")).strip()
        t_te = str(it.get("title_te") or it.get("title") or "").strip()
        t_en = str(it.get("title_en") or it.get("title") or "").strip()
        ate, aen = make_qa(cat, t_te, t_en, it.get("source", "PIB"))
        if not str(it.get("examQ", "")).strip() or str(it.get("examQ", "")).rstrip().endswith("—"):
            it["examQ"] = f"{t_te}: పరీక్షా దృష్ట్యా ముఖ్య అంశం ఏది?"
        if not str(it.get("examQEn", "")).strip():
            it["examQEn"] = f"What is the key exam takeaway from: {t_en}?"
        it["examA"] = ate
        it["examAEn"] = aen

    p.write_text(
        "window.LOCAL_DAILY_NEWS = "
        + json.dumps(items, ensure_ascii=False, indent=2)
        + ";\nwindow.LOCAL_DAILY_QUIZ = "
        + json.dumps(quiz, ensure_ascii=False, indent=2)
        + ";\n",
        encoding="utf-8",
    )
    print("OK:", len(items), "items updated")


if __name__ == "__main__":
    main()
