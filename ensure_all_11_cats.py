import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent
FEED_JS = ROOT / "daily-feed.js"

EXTRA_ITEMS = [
    {
        "id": 2026122407,
        "date": "2026-12-31",
        "category": "అంతర్జాతీయం",
        "examTag": "UPSC / SSC / RRB",
        "source": "The Hindu",
        "title_te": "42 రోజుల తర్వాత కెన్యాలో ఎబోలా బుండిబుగ్యో వ్యాప్తి ముగింపు ప్రకటన",
        "title_en": "Kenya declares end of Ebola Bundibugyo outbreak after 42 days",
        "summary_te": "• 42 రోజుల పాటు కొత్త కేసులు లేకపోవడంతో కెన్యా ఎబోలా బుండిబుగ్యో వ్యాప్తి ముగిసినట్లు ప్రకటించింది (మూలం: The Hindu).",
        "summary_en": "• Kenya declared the end of its Ebola Bundibugyo outbreak after 42 case-free days in December 2026 (Source: The Hindu).",
        "examQ": "డిసెంబర్ 2026లో 42 రోజుల పాటు కొత్త కేసులు లేకపోవడంతో ఎబోలా బుండిబుగ్యో వ్యాప్తి ముగిసినట్లు ప్రకటించిన దేశం ఏది?",
        "examA": "కెన్యా (Kenya)",
        "examQEn": "Which country declared the end of its Ebola Bundibugyo outbreak after 42 case-free days in December 2026?",
        "examAEn": "Kenya",
    },
    {
        "id": 2026122413,
        "date": "2026-12-31",
        "category": "విద్య & ఉద్యోగాలు",
        "examTag": "UPSC / SSC / RRB",
        "source": "PIB",
        "title_te": "రైల్వేలో మాజీ అగ్నివీరులకు Level-1లో 10%, Level-2+లో 5% రిజర్వేషన్",
        "title_en": "Indian Railways reserves 10% in Level-1 and 5% in Level-2+ posts for former Agniveers",
        "summary_te": "• 2026 భారతీయ రైల్వే విధానం ప్రకారం మాజీ అగ్నివీరులకు Level-1లో 10%, Level-2 ఆపై పోస్టుల్లో 5% రిజర్వేషన్ (మూలం: PIB).",
        "summary_en": "• Under the 2026 Indian Railways policy, former Agniveers get 10% reservation in Level-1 and 5% in Level-2+ posts (Source: PIB).",
        "examQ": "2026 భారతీయ రైల్వే విధానం ప్రకారం మాజీ అగ్నివీరులకు Level-1 మరియు Level-2+ పోస్టుల్లో రిజర్వేషన్ శాతం ఎంత?",
        "examA": "Level-1లో 10%, Level-2 ఆపై పోస్టుల్లో 5%",
        "examQEn": "What reservation percentage do former Agniveers receive in Indian Railways Level-1 and Level-2+ posts under the 2026 policy?",
        "examAEn": "10% in Level-1 and 5% in Level-2+ posts",
    },
    {
        "id": 2026122902,
        "date": "2026-12-31",
        "category": "విద్య & ఉద్యోగాలు",
        "examTag": "SEBI / Banking / SSC",
        "source": "Business Standard",
        "title_te": "సెబీ 7 స్ట్రీమ్‌లలో 184 అసిస్టెంట్ మేనేజర్ పోస్టులకు దరఖాస్తుల ఆహ్వానం",
        "title_en": "Sebi invites applications for 184 Assistant Manager posts across 7 streams",
        "summary_te": "• సెక్యూరిటీస్ అండ్ ఎక్స్ఛేంజ్ బోర్డ్ ఆఫ్ ఇండియా (SEBI) 7 స్ట్రీమ్‌లలో 184 అసిస్టెంట్ మేనేజర్ పోస్టులను ప్రకటించింది (మూలం: Business Standard).",
        "summary_en": "• SEBI invited applications for 184 Assistant Manager posts across 7 streams (Source: Business Standard).",
        "examQ": "సెక్యూరిటీస్ అండ్ ఎక్స్ఛేంజ్ బోర్డ్ ఆఫ్ ఇండియా (SEBI)కు చట్టబద్ధ హోదా ఏ చట్టం ద్వారా లభించింది?",
        "examA": "SEBI చట్టం, 1992.",
        "examQEn": "Which Act granted statutory status to the Securities and Exchange Board of India (SEBI)?",
        "examAEn": "SEBI Act, 1992.",
    },
    {
        "id": 2026122414,
        "date": "2026-12-31",
        "category": "పర్యావరణం & భౌగోళికం",
        "examTag": "UPSC / TGPSC / APPSC",
        "source": "PIB",
        "title_te": "భారత్‌లో 103కి చేరిన రామ్సర్ చిత్తడి నేలల సంఖ్య (2026లో 7 కొత్త సైట్లు)",
        "title_en": "India's Ramsar wetlands tally reaches 103 with 7 new sites in 2026",
        "summary_te": "• MoEFCC 2026 వార్షిక సమీక్ష ప్రకారం 7 కొత్త సైట్ల చేరికతో భారత్‌లో మొత్తం రామ్సర్ చిత్తడి నేలల సంఖ్య 103కి చేరింది (మూలం: PIB).",
        "summary_en": "• Per MoEFCC's 2026 annual review, 7 new sites took India's Ramsar wetlands count to 103 (~1.39 million hectares) (Source: PIB).",
        "examQ": "MoEFCC 2026 వార్షిక సమీక్ష ప్రకారం 7 కొత్త సైట్ల చేరికతో భారత్‌లో మొత్తం రామ్సర్ చిత్తడి నేలల సంఖ్య ఎంత?",
        "examA": "103 రామ్సర్ సైట్లు (సుమారు 1.39 మిలియన్ హెక్టార్లు)",
        "examQEn": "How many Ramsar wetland sites does India have after adding 7 sites in the MoEFCC 2026 annual review?",
        "examAEn": "103 Ramsar sites (about 1.39 million hectares)",
    },
    {
        "id": 2026122415,
        "date": "2026-12-31",
        "category": "రాజ్యాంగం & పాలన",
        "examTag": "UPSC / TGPSC / APPSC",
        "source": "PIB",
        "title_te": "18 రాష్ట్రాలు/UTలలో 87 కొత్త MY Bharat జిల్లా కార్యాలయాలు ప్రారంభం",
        "title_en": "87 new MY Bharat district offices launched across 18 States and UTs",
        "summary_te": "• 163 కొత్త కార్యాలయాల ప్రణాళికలో తొలి దశగా 18 రాష్ట్రాలు/UTలలో 87 MY Bharat జిల్లా కార్యాలయాలు ప్రారంభమయ్యాయి (మూలం: PIB).",
        "summary_en": "• In the first phase of a 163-office plan, 87 MY Bharat district offices opened across 18 States/UTs (Source: PIB).",
        "examQ": "డిసెంబర్ 2026లో 163 కొత్త కార్యాలయాల ప్రణాళికలో తొలి దశగా ఎన్ని MY Bharat జిల్లా కార్యాలయాలు ప్రారంభమయ్యాయి?",
        "examA": "87 జిల్లా కార్యాలయాలు (18 రాష్ట్రాలు/UTలలో)",
        "examQEn": "How many MY Bharat district offices opened in the first phase of the 163-office plan in December 2026?",
        "examAEn": "87 district offices (across 18 States/UTs)",
    },
    {
        "id": 2026122903,
        "date": "2026-12-31",
        "category": "రాజ్యాంగం & పాలన",
        "examTag": "UPSC / Polity / Judiciary",
        "source": "Live Law",
        "title_te": "SC యొక్క 'చిన్న జన్మ' తీర్పు తర్వాత UP గ్యాంగ్స్టర్స్ చట్టం అమలులో కొనసాగుతుందా: హైకోర్టు సూచన",
        "title_en": "Whether UP Gangsters Act Continues To Remain In Force After SC's 'Stillborn' Ruling: High Court Refers",
        "summary_te": "• శాసనాల న్యాయ సమీక్ష (Judicial Review) అధికారంపై హైకోర్టు విస్తృత ధర్మాసనానికి నివేదించింది (మూలం: Live Law).",
        "summary_en": "• High Court referred the validity question under judicial review principles (Source: Live Law).",
        "examQ": "భారత రాజ్యాంగంలో శాసనాల న్యాయ సమీక్ష (Judicial Review) అధికారాన్ని ఏ ఆర్టికల్స్ కల్పిస్తాయి?",
        "examA": "ఆర్టికల్ 13, ఆర్టికల్ 32 మరియు ఆర్టికల్ 226.",
        "examQEn": "Which Articles of the Indian Constitution empower courts to exercise judicial review over legislation?",
        "examAEn": "Articles 13, 32, and 226.",
    },
]

def main() -> None:
    raw = FEED_JS.read_text(encoding="utf-8-sig")
    dec = json.JSONDecoder()
    news, _ = dec.raw_decode(raw[raw.index("["):])
    qm = re.search(r"window\.LOCAL_DAILY_QUIZ\s*=\s*", raw)
    quiz, _ = dec.raw_decode(raw[raw.index("[", qm.end()):]) if qm else ([], 0)

    extra_ids = {x["id"] for x in EXTRA_ITEMS}
    kept = [x for x in news if x.get("id") not in extra_ids]
    final_news = EXTRA_ITEMS + kept

    FEED_JS.write_text(
        "window.LOCAL_DAILY_NEWS = "
        + json.dumps(final_news, ensure_ascii=False, indent=2)
        + ";\nwindow.LOCAL_DAILY_QUIZ = "
        + json.dumps(quiz, ensure_ascii=False, indent=2)
        + ";\n",
        encoding="utf-8",
    )
    print("OK: total =", len(final_news))

if __name__ == "__main__":
    main()
