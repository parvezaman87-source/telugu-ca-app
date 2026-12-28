import re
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

TOPIC_RULES = [
    (
        ["finance commission", "\u0c06\u0c30\u0c4d\u0c25\u0c3f\u0c15 \u0c38\u0c02\u0c18\u0c02"],
        "\u0c2d\u0c3e\u0c30\u0c24 \u0c30\u0c3e\u0c1c\u0c4d\u0c2f\u0c3e\u0c02\u0c17\u0c02\u0c32\u0c4b\u0c28\u0c3f \u0c0f \u0c06\u0c30\u0c4d\u0c1f\u0c3f\u0c15\u0c32\u0c4d \u0c15\u0c3f\u0c02\u0c26 \u0c30\u0c3e\u0c37\u0c4d\u0c1f\u0c4d\u0c30\u0c2a\u0c24\u0c3f \u0c06\u0c30\u0c4d\u0c25\u0c3f\u0c15 \u0c38\u0c02\u0c18\u0c3e\u0c28\u0c4d\u0c28\u0c3f \u0c0f\u0c30\u0c4d\u0c2a\u0c3e\u0c1f\u0c41 \u0c1a\u0c47\u0c38\u0c4d\u0c24\u0c3e\u0c30\u0c41?",
        "\u0c06\u0c30\u0c4d\u0c1f\u0c3f\u0c15\u0c32\u0c4d 280",
        "Under which Article of the Indian Constitution does the President constitute the Finance Commission?",
        "Article 280",
    ),
    (
        ["monetary policy committee", "mpc", "\u0c26\u0c4d\u0c30\u0c35\u0c4d\u0c2f \u0c35\u0c3f\u0c27\u0c3e\u0c28 \u0c15\u0c2e\u0c3f\u0c1f\u0c40"],
        "RBI \u0c26\u0c4d\u0c30\u0c35\u0c4d\u0c2f \u0c35\u0c3f\u0c27\u0c3e\u0c28 \u0c15\u0c2e\u0c3f\u0c1f\u0c40 (MPC) \u0c32\u0c4b \u0c2e\u0c4a\u0c24\u0c4d\u0c24\u0c02 \u0c0e\u0c02\u0c24 \u0c2e\u0c02\u0c26\u0c3f \u0c38\u0c2d\u0c4d\u0c2f\u0c41\u0c32\u0c41 \u0c09\u0c02\u0c1f\u0c3e\u0c30\u0c41?",
        "6 \u0c2e\u0c02\u0c26\u0c3f \u0c38\u0c2d\u0c4d\u0c2f\u0c41\u0c32\u0c41 (3 RBI + 3 \u0c15\u0c47\u0c02\u0c26\u0c4d\u0c30 \u0c2a\u0c4d\u0c30\u0c2d\u0c41\u0c24\u0c4d\u0c35 \u0c28\u0c3e\u0c2e\u0c3f\u0c28\u0c40\u0c32\u0c41)",
        "How many total members serve on the RBI Monetary Policy Committee (MPC)?",
        "6 members (3 from RBI and 3 Government nominees)",
    ),
    (
        ["pesa", "\u0c2a\u0c46\u0c38\u0c3e", "\u0c2a\u0c40\u0c38\u0c3e"],
        "\u0c37\u0c46\u0c21\u0c4d\u0c2f\u0c42\u0c32\u0c4d\u0c21\u0c4d \u0c2a\u0c4d\u0c30\u0c3e\u0c02\u0c24\u0c3e\u0c32\u0c15\u0c41 \u0c2a\u0c02\u0c1a\u0c3e\u0c2f\u0c24\u0c40\u0c30\u0c3e\u0c1c\u0c4d \u0c35\u0c3f\u0c38\u0c4d\u0c24\u0c30\u0c23 (PESA) \u0c1a\u0c1f\u0c4d\u0c1f\u0c02 \u0c0f \u0c38\u0c02\u0c35\u0c24\u0c4d\u0c38\u0c30\u0c02\u0c32\u0c4b \u0c1a\u0c47\u0c2f\u0c2c\u0c21\u0c3f\u0c02\u0c26\u0c3f?",
        "1996 (\u0c26\u0c3f\u0c32\u0c40\u0c2a\u0c4d \u0c38\u0c3f\u0c02\u0c17\u0c4d \u0c2d\u0c42\u0c30\u0c3f\u0c2f\u0c3e \u0c15\u0c2e\u0c3f\u0c1f\u0c40 \u0c38\u0c3f\u0c2b\u0c3e\u0c30\u0c4d\u0c38\u0c41\u0c32\u0c24\u0c4b)",
        "In which year was the Panchayats (Extension to Scheduled Areas) Act (PESA) enacted?",
        "1996 (based on the Bhuria Committee recommendations)",
    ),
    (
        ["gst council", "gst", "\u0c1c\u0c40\u0c0e\u0c38\u0c4d\u0c1f\u0c40"],
        "\u0c35\u0c38\u0c4d\u0c24\u0c41 \u0c2e\u0c30\u0c3f\u0c2f\u0c41 \u0c38\u0c47\u0c35\u0c32 \u0c2a\u0c28\u0c4d\u0c28\u0c41 (GST) \u0c15\u0c4c\u0c28\u0c4d\u0c38\u0c3f\u0c32\u0c4d\u200c\u0c28\u0c41 \u0c0f \u0c30\u0c3e\u0c1c\u0c4d\u0c2f\u0c3e\u0c02\u0c17 \u0c06\u0c30\u0c4d\u0c1f\u0c3f\u0c15\u0c32\u0c4d \u0c15\u0c3f\u0c02\u0c26 \u0c0f\u0c30\u0c4d\u0c2a\u0c3e\u0c1f\u0c41 \u0c1a\u0c47\u0c36\u0c3e\u0c30\u0c41?",
        "\u0c06\u0c30\u0c4d\u0c1f\u0c3f\u0c15\u0c32\u0c4d 279A (101\u0c35 \u0c30\u0c3e\u0c1c\u0c4d\u0c2f\u0c3e\u0c02\u0c17 \u0c38\u0c35\u0c30\u0c23)",
        "Under which Constitutional Article is the Goods and Services Tax (GST) Council constituted?",
        "Article 279A (101st Constitutional Amendment Act, 2016)",
    ),
    (
        ["tiger reserve", "project tiger", "\u0c1f\u0c48\u0c17\u0c30\u0c4d \u0c30\u0c3f\u0c1c\u0c30\u0c4d\u0c35\u0c4d"],
        "\u0c2d\u0c3e\u0c30\u0c24\u0c26\u0c47\u0c36\u0c02\u0c32\u0c4b \u0c2a\u0c41\u0c32\u0c41\u0c32 \u0c38\u0c02\u0c30\u0c15\u0c4d\u0c37\u0c23 \u0c15\u0c4b\u0c38\u0c02 '\u0c2a\u0c4d\u0c30\u0c3e\u0c1c\u0c46\u0c15\u0c4d\u0c1f\u0c4d \u0c1f\u0c48\u0c17\u0c30\u0c4d' \u0c0f \u0c38\u0c02\u0c35\u0c24\u0c4d\u0c38\u0c30\u0c02\u0c32\u0c4b \u0c2a\u0c4d\u0c30\u0c3e\u0c30\u0c02\u0c2d\u0c2e\u0c48\u0c02\u0c26\u0c3f?",
        "1973 (\u0c1c\u0c3f\u0c2e\u0c4d \u0c15\u0c3e\u0c30\u0c4d\u0c2c\u0c46\u0c1f\u0c4d \u0c1c\u0c3e\u0c24\u0c40\u0c2f \u0c09\u0c26\u0c4d\u0c2f\u0c3e\u0c28\u0c35\u0c28\u0c02\u0c32\u0c4b)",
        "In which year was Project Tiger launched in India for tiger conservation?",
        "1973 (at Jim Corbett National Park)",
    ),

    (
        ["ఎల్‌నినో", "ఎల్నినో", "el nino", "el-nino"],
        "ఎల్‌నినో (El Nino) ప్రభావం సాధారణంగా భారత నైరుతి రుతుపవనాలపై ఎలాంటి మార్పును కలిగిస్తుంది?",
        "పసిఫిక్ మహాసముద్ర ఉపరితల జలాలు వేడెక్కి భారతదేశంలో వర్షపాతం తగ్గే అవకాశం పెరుగుతుంది",
        "How does El Nino typically affect the Indian southwest monsoon?",
        "Warming of central/eastern Pacific waters tends to weaken monsoon rainfall over India",
    ),
    (
        ["మంజీరా", "సింగూరు", "manjeera", "singur"],
        "సింగూరు ఆనకట్ట ఏ నదిపై నిర్మించబడింది (ఇది హైదరాబాద్ తాగునీటి సరఫరాకు కీలకం)?",
        "మంజీరా నది (గోదావరి ఉపనది)",
        "On which river is the Singur Dam built, serving as a key drinking-water source for Hyderabad?",
        "Manjeera River (a tributary of the Godavari)",
    ),
    (
        ["హైవే", "టోల్", "nh-65", "nhai", "fastag", "highway", "toll"],
        "భారతదేశంలో జాతీయ రహదారుల అభివృద్ధి మరియు టోల్ నిర్వహణను ఏ చట్టబద్ధ సంస్థ పర్యవేక్షిస్తుంది?",
        "భారత జాతీయ రహదారుల ప్రాధికార సంస్థ (NHAI — 1988 చట్టం కింద)",
        "Which statutory authority oversees national highway development and tolling in India?",
        "National Highways Authority of India (NHAI, established under the 1988 Act)",
    ),

    (
        ["tgpsc", "tspsc"],
        "తెలంగాణ పబ్లిక్ సర్వీస్ కమిషన్ (TGPSC) వంటి రాష్ట్ర పబ్లిక్ సర్వీస్ కమిషన్లను భారత రాజ్యాంగంలోని ఏ ఆర్టికల్ ప్రకారం ఏర్పాటు చేస్తారు?",
        "ఆర్టికల్ 315",
        "Under which Article of the Indian Constitution are State Public Service Commissions like TGPSC established?",
        "Article 315",
    ),
    (
        ["appsc"],
        "రాష్ట్ర పబ్లిక్ సర్వీస్ కమిషన్ (APPSC) చైర్మన్ మరియు సభ్యులను ఎవరు నియమిస్తారు?",
        "రాష్ట్ర గవర్నర్",
        "Who appoints the Chairperson and members of a State Public Service Commission like APPSC?",
        "The Governor of the State",
    ),
    (
        ["నోటిఫికేషన్", "పోస్టుల", "భర్తీ", "notification", "recruitment"],
        "రాష్ట్ర పబ్లిక్ సర్వీస్ కమిషన్ సభ్యుల పదవీకాలం లేదా గరిష్ట వయోపరిమితి ఎంత?",
        "6 సంవత్సరాలు లేదా 62 ఏళ్ల వయస్సు (ఏది ముందైతే అది)",
        "What is the tenure or upper age limit of a State Public Service Commission member?",
        "6 years or 62 years of age (whichever is earlier)",
    ),

    (
        ["పాలమూరు", "palamuru", "prlis"],
        "పాలమూరు-రంగారెడ్డి ఎత్తిపోతల పథకం (PRLIS) ఏ నది వరద జలాలను ఎత్తిపోసేందుకు నిర్మించారు?",
        "కృష్ణా నది",
        "From which river does the Palamuru-Rangareddy Lift Irrigation Scheme (PRLIS) lift flood water?",
        "Krishna River",
    ),
    (
        ["కాళేశ్వరం", "kaleshwaram", "మేడిగడ్డ", "medigadda"],
        "కాళేశ్వరం ఎత్తిపోతల ప్రాజెక్టు (KLIP) ఏ నదిపై నిర్మించిన బహుళ-దశల ఎత్తిపోతల పథకం?",
        "గోదావరి నది",
        "On which river is the multi-stage Kaleshwaram Lift Irrigation Project (KLIP) built?",
        "Godavari River",
    ),
    (
        ["పోలవరం", "polavaram"],
        "ఆంధ్రప్రదేశ్ పునర్వ్యవస్థీకరణ చట్టం, 2014 కింద జాతీయ ప్రాజెక్టుగా ప్రకటించిన పోలవరం ప్రాజెక్టు ఏ నదిపై ఉంది?",
        "గోదావరి నది",
        "On which river is the Polavaram Irrigation Project (declared a National Project under the AP Reorganisation Act, 2014) located?",
        "Godavari River",
    ),

    (
        ["కొలీజియం", "collegium"],
        "సుప్రీంకోర్టు న్యాయమూర్తుల నియామకాలకు సిఫార్సు చేసే కొలీజియంలో ఎవరు ఉంటారు?",
        "భారత ప్రధాన న్యాయమూర్తి (CJI) మరియు నలుగురు సీనియర్ సుప్రీంకోర్టు న్యాయమూర్తులు",
        "Who comprises the Supreme Court Collegium that recommends judicial appointments?",
        "The Chief Justice of India (CJI) and the four senior-most Supreme Court judges",
    ),
    (
        ["రాజ్యాంగ ధర్మాసనం", "రాజ్యాంగ బెంచ్", "constitution bench"],
        "రాజ్యాంగ వివరణతో కూడిన కేసులను విచారించే సుప్రీంకోర్టు రాజ్యాంగ ధర్మాసనంలో కనీసం ఎంత మంది న్యాయమూర్తులు ఉండాలి?",
        "కనీసం 5 మంది న్యాయమూర్తులు (ఆర్టికల్ 145(3))",
        "What is the minimum number of judges required on a Supreme Court Constitution Bench?",
        "At least 5 judges (under Article 145(3) of the Constitution)",
    ),
    (
        ["ఎన్నికల కమిషనర్", "cec", "eci"],
        "ప్రధాన ఎన్నికల కమిషనర్ మరియు ఎన్నికల కమిషనర్ల నియామక ప్రక్రియను ఏ చట్టం నియంత్రిస్తుంది?",
        "ప్రధాన ఎన్నికల కమిషనర్ మరియు ఇతర ఎన్నికల కమిషనర్ల నియామక చట్టం, 2023",
        "Which law governs the appointment of the Chief Election Commissioner and Election Commissioners?",
        "Chief Election Commissioner and Other Election Commissioners (Appointment, Conditions of Service and Term of Office) Act, 2023",
    ),
    (
        ["42వ సవరణ", "42nd amendment", "secular", "సెక్యులర్"],
        "భారత రాజ్యాంగ ప్రవేశికలో 'సోషలిస్ట్', 'సెక్యులర్', 'సమగ్రత' పదాలను ఏ రాజ్యాంగ సవరణ ద్వారా చేర్చారు?",
        "42వ రాజ్యాంగ సవరణ చట్టం, 1976",
        "Which constitutional amendment added the words 'Socialist', 'Secular', and 'Integrity' to the Preamble?",
        "42nd Constitutional Amendment Act, 1976",
    ),
    (
        ["రెపో రేటు", "repo rate"],
        "ద్రవ్యోల్బణాన్ని నియంత్రించేందుకు RBI రెపో రేటును పెంచినప్పుడు రుణ వడ్డీ రేట్లపై ఎలాంటి ప్రభావం ఉంటుంది?",
        "బ్యాంకుల రుణ వ్యయం పెరిగి గృహ, వాహన రుణాల వడ్డీ రేట్లు మరియు EMIలు పెరుగుతాయి",
        "How does an RBI repo rate hike to curb inflation affect commercial bank lending rates?",
        "Borrowing costs rise for banks, pushing up loan interest rates and EMIs",
    ),
    (
        ["రామ్సర్", "రామ్‌సర్", "ramsar", "చిత్తడి నేల"],
        "అంతర్జాతీయ ప్రాముఖ్యత గల చిత్తడి నేలల పరిరక్షణకు సంబంధించిన రామ్‌సర్ ఒప్పందం ఏ సంవత్సరంలో కుదిరింది?",
        "1971 (ఇరాన్‌లోని రామ్‌సర్ నగరంలో)",
        "In which year was the Ramsar Convention on Wetlands of International Importance signed?",
        "1971 (in Ramsar, Iran)",
    ),
    (
        ["navic", "nvs-03", "gslv"],
        "భారతదేశ స్వదేశీ ప్రాంతీయ ఉపగ్రహ నావిగేషన్ వ్యవస్థ (NavIC) ను ఏ అంతరిక్ష సంస్థ నిర్వహిస్తోంది?",
        "భారత అంతరిక్ష పరిశోధన సంస్థ (ISRO)",
        "Which agency operates India's regional navigation satellite system NavIC?",
        "Indian Space Research Organisation (ISRO)",
    ),
    (
        ["asat", "మిషన్ శక్తి", "mission shakti"],
        "తక్కువ భూకక్ష్యలోని ఉపగ్రహాన్ని క్షిపణితో కూల్చివేసే భారత యాంటీ-శాటిలైట్ పరీక్ష పేరు ఏమిటి?",
        "మిషన్ శక్తి (DRDO మరియు ISRO సంయుక్త సాంకేతికత)",
        "What is the name of India's anti-satellite (ASAT) missile test capability?",
        "Mission Shakti (developed by DRDO)",
    ),
    (
        ["క్వాంటం", "quantum"],
        "భారతదేశంలో క్వాంటం కంప్యూటింగ్, కమ్యూనికేషన్ పరిశోధనలను ప్రోత్సహించే కేంద్ర కార్యక్రమం ఏది?",
        "నేషనల్ క్వాంటం మిషన్ (NQM)",
        "Which national programme promotes quantum computing and communication R&D in India?",
        "National Quantum Mission (NQM)",
    ),
    (
        ["బ్రిక్స్", "brics"],
        "బ్రిక్స్ (BRICS) కూటమిలోని ఐదు స్థాపక సభ్య దేశాలు ఏవి?",
        "బ్రెజిల్, రష్యా, భారత్, చైనా, దక్షిణాఫ్రికా",
        "Which five countries form the original BRICS grouping?",
        "Brazil, Russia, India, China, and South Africa",
    ),
    (
        ["g20", "జి20", "జీ20"],
        "అంతర్జాతీయ ఆర్థిక సహకారానికి సంబంధించిన G20 కూటమిలో యూరోపియన్ యూనియన్‌తో పాటు ఏ ప్రాంతీయ కూటమి సభ్యత్వం పొందింది?",
        "ఆఫ్రికన్ యూనియన్ (AU)",
        "Alongside the European Union, which regional bloc is a permanent member of the G20?",
        "African Union (AU)",
    ),
    (
        ["బాల్ పురస్కార్", "బాల పురస్కార్", "bal puraskar"],
        "వివిధ రంగాల్లో విశేష ప్రతిభ కనబరిచిన చిన్నారులకు ప్రధానమంత్రి రాష్ట్రీయ బాల్ పురస్కార్‌ను ఎవరు ప్రదానం చేస్తారు?",
        "భారత రాష్ట్రపతి (వీర్ బాల్ దివస్ సందర్భంగా)",
        "Who confers the Pradhan Mantri Rashtriya Bal Puraskar on young achievers?",
        "The President of India (on Veer Bal Diwas)",
    ),
    (
        ["ఆసియా క్రీడలు", "asian games"],
        "ఆసియా క్రీడలను (Asian Games) సాధారణంగా ఎన్ని సంవత్సరాలకు ఒకసారి నిర్వహిస్తారు?",
        "ప్రతి 4 సంవత్సరాలకు ఒకసారి",
        "How often are the Asian Games normally held?",
        "Once every 4 years",
    ),
]

def make_exam_qa(category: str, title_te: str, title_en: str, source: str):
    import re as _re
    clean_te = _re.sub(r"^(?:TGPSC|APPSC|UPSC|SI|DSC|SSC|RRB)(?:\s*/\s*(?:TGPSC|APPSC|UPSC|SI|DSC|SSC|RRB))*\s*Bit\s*:\s*", "", title_te or "", flags=_re.I)
    clean_en = _re.sub(r"^(?:TGPSC|APPSC|UPSC|SI|DSC|SSC|RRB)(?:\s*/\s*(?:TGPSC|APPSC|UPSC|SI|DSC|SSC|RRB))*\s*Bit\s*:\s*", "", title_en or "", flags=_re.I)
    low = f"{clean_te} {clean_en}".lower()
    cat_en = CAT_EN.get(category, "Current Affairs")

    for keys, q_te, a_te, q_en, a_en in TOPIC_RULES:
        if any(k in low for k in keys):
            return (
                f"[{category}] {q_te}",
                f"{a_te} (మూలం: {source})",
                f"[{cat_en}] {q_en}",
                f"{a_en} (Source: {source})",
            )

    if any(k in low for k in ["హైకోర్టు", "high court"]):
        q_te = f"[{category}] రాజ్యాంగంలోని ఏ ఆర్టికల్ కింద రాష్ట్ర హైకోర్టులకు రిట్‌లు జారీ చేసే అధికారం ఉంటుంది?"
        a_te = f"ఆర్టికల్ 226 (మూలం: {source})"
        q_en = f"[{cat_en}] Under which Article of the Constitution do High Courts issue writs?"
        a_en = f"Article 226 (Source: {source})"
        return q_te, a_te, q_en, a_en

    if any(k in low for k in ["niti aayog", "నీతి ఆయోగ్"]):
        q_te = f"[{category}] భారత ప్రభుత్వ విధాన రూపకల్పన సంస్థ అయిన నీతి ఆయోగ్‌కు ఎక్స్-అఫీషియో చైర్‌పర్సన్ ఎవరు?"
        a_te = f"భారత ప్రధానమంత్రి (మూలం: {source})"
        q_en = f"[{cat_en}] Who serves as the ex-officio Chairperson of NITI Aayog?"
        a_en = f"The Prime Minister of India (Source: {source})"
        return q_te, a_te, q_en, a_en

    q_te = f"[{category}] {source} కథనం ప్రకారం ఇటీవల నమోదైన ప్రధాన పరిణామం ఏమిటి?"
    a_te = f"{category} పరీక్షా అంశం (మూలం: {source})"
    q_en = f"[{cat_en}] What key development was reported by {source}?"
    a_en = f"{cat_en} exam note (Source: {source})"
    return q_te, a_te, q_en, a_en

if __name__ == "__main__":
    feed_path = Path("daily-feed.js")
    raw = feed_path.read_text(encoding="utf-8-sig")
    items, _ = json.JSONDecoder().raw_decode(raw[raw.index("["):])
    for it in items:
        q_te, a_te, q_en, a_en = make_exam_qa(
            it.get("category", "జాతీయం"),
            it.get("title_te", it.get("title", "")),
            it.get("title_en", it.get("title", "")),
            it.get("source", "PIB"),
        )
        clean_head_te = re.sub(r"^\[[^\]]+\]\s*", "", q_te).split("?")[0].strip()
        clean_head_en = re.sub(r"^\[[^\]]+\]\s*", "", q_en).split("?")[0].strip()
        it["title_te"] = f"{it.get('category', 'జాతీయం')} పరీక్షా నోట్: {clean_head_te}"
        it["title_en"] = f"{CAT_EN.get(it.get('category', 'జాతీయం'), 'Current Affairs')} Exam Note: {clean_head_en}"
        if "title" in it:
            it["title"] = it["title_te"]
        it["examQ"] = q_te
        it["examA"] = a_te
        it["examQEn"] = q_en
        it["examAEn"] = a_en

    feed_path.write_text(
        "window.LOCAL_DAILY_NEWS = " + json.dumps(items, ensure_ascii=False, indent=2) + ";\n",
        encoding="utf-8",
    )
    print(f"Updated {len(items)} items with exam-grade questions")
