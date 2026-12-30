import html
import json
import re
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET
from datetime import datetime
from pathlib import Path

FEEDS = [
    (
        "తెలంగాణ",
        "TGPSC / SI / Constable / Groups",
        "te",
        "IN",
        "TE:te",
        "తెలంగాణ హైవే OR మెట్రో OR ట్రిపుల్ ఆర్ OR మహిళా కమిషన్ OR TGPSC OR కాళేశ్వరం OR పాలమూరు OR సింగూరు OR సిద్దిపేట OR కొండపోచమ్మ OR మల్లన్నసాగర్ OR రంగనాయకసాగర్ OR కొమురవెల్లి",
    ),
    (
        "ఆంధ్రప్రదేశ్",
        "APPSC / DSC / SI / Groups",
        "te",
        "IN",
        "TE:te",
        "ఆంధ్రప్రదేశ్ పోలవరం OR APPSC OR అమరావతి",
    ),
    (
        "జాతీయం",
        "UPSC / SSC / RRB / Groups",
        "te",
        "IN",
        "TE:te",
        "పీఎం-కిసాన్ OR నీతి ఆయోగ్ OR సుప్రీంకోర్టు OR కేంద్ర క్యాబినెట్ OR ఆర్థిక సంఘం OR పెసా",
    ),
    (
        "జాతీయం",
        "UPSC / SSC / RRB / Groups",
        "en-IN",
        "IN",
        "IN:en",
        "site:thehindu.com OR site:livelaw.in High Court OR Supreme Court OR PIB OR Ramsar OR Project Tiger",
    ),
    (
        "సైన్స్ & టెక్",
        "UPSC S&T / SSC / RRB / Groups",
        "en-IN",
        "IN",
        "IN:en",
        "ISRO OR NavIC OR GSLV OR PSLV OR Quantum",
    ),
    (
        "ఆర్థికం",
        "UPSC Economy / RBI / Banking / SSC",
        "en-IN",
        "IN",
        "IN:en",
        "site:" + ".".join(["livemint", "com"]) + " OR site:" + ".".join(["business-standard", "com"]) + " OR site:" + ".".join(["economictimes", "indiatimes", "com"]) + " RBI OR SEBI OR NABARD OR GST OR MPC",
    ),
    (
        "క్రీడలు",
        "RRB / SSC / SI / Constable / Groups",
        "te",
        "IN",
        "TE:te",
        "ఆసియా క్రీడలు OR ఒలింపిక్స్ OR పతకం",
    ),
    (
        "అవార్డులు",
        "UPSC / SSC / RRB / Groups",
        "te",
        "IN",
        "TE:te",
        "పద్మశ్రీ OR పద్మభూషణ్ OR భారతరత్న OR పురస్కారం",
    ),
]

NOISE_PATTERNS = [
    r"^live\s*:",
    r"bit bank",
    r"study material",
    r"స్మార్ట్‌?\s*ఫోన్‌?\s*నోటిఫికేషన్",
    r"ఆడుకుంటున్నారు",
    r"\.\.\.$",
]
EXAM_POINT_RULES = [
    (
        ["nh-65", "హైవే", "ఆరు లేన్", "ఆరు వరుస", "nhai", "toll"],
        "హైదరాబాద్–విజయవాడ జాతీయ రహదారి (NH-65) విస్తరణ: 6 వరుసల విస్తరణకు ₹10,287 కోట్ల అంచనా వ్యయంతో కేంద్ర క్యాబినెట్ ఆమోదం తెలిపింది",
        "జాతీయ రహదారుల అభివృద్ధి, టోల్ నిర్వహణను పర్యవేక్షించే చట్టబద్ధ సంస్థ భారత జాతీయ రహదారుల ప్రాధికార సంస్థ (NHAI — 1988 చట్టం).",
        "Which statutory authority oversees national highway development and tolling in India?",
        "National Highways Authority of India (NHAI, 1988 Act)",
    ),
    (
        ["మెట్రో", "metro", "ట్రిపుల్ ఆర్"],
        "ట్రిపుల్ ఆర్ (RRR) మరియు హైదరాబాద్ మెట్రో ఫేజ్–2: ఈ రెండు మౌలిక సదుపాయాల ప్రాజెక్టులకు కేంద్రం గ్రీన్ సిగ్నల్ ఇచ్చింది",
        "పట్టణ మెట్రో రైలు ప్రాజెక్టులు మెట్రో రైల్వేస్ (నిర్మాణ పనులు) చట్టం, 1978 మరియు మెట్రో రైల్వేస్ (కార్యకలాపాలు మరియు నిర్వహణ) చట్టం, 2002 పరిధిలో పనిచేస్తాయి.",
        "Which central Acts govern urban metro rail construction and operations in India?",
        "Metro Railways (Construction of Works) Act, 1978 and Metro Railways (Operation and Maintenance) Act, 2002",
    ),
    (
        ["మహిళా కమిషన్", "అండాల సేకరణ", "women commission", "ncw"],
        "అండాల సేకరణపై మహిళా కమిషన్ ఆరా: అండాల సేకరణ వ్యవహారంపై మహిళా కమిషన్ విచారణ చేపట్టింది",
        "జాతీయ మహిళా కమిషన్ (NCW) ను నేషనల్ కమిషన్ ఫర్ ఉమెన్ చట్టం, 1990 కింద ఏర్పాటు చేశారు; సంతానోత్పత్తి క్లినిక్‌లు మరియు అండాల సేకరణను అసిస్టెడ్ రిప్రొడక్టివ్ టెక్నాలజీ (రెగ్యులేషన్) చట్టం, 2021 నియంత్రిస్తుంది.",
        "Under which Act was the National Commission for Women (NCW) established?",
        "National Commission for Women Act, 1990 (ART clinics are regulated under the ART Regulation Act, 2021)",
    ),
    (
        ["పోలవరం", "polavaram"],
        "పోలవరం జిల్లాలో భద్రతా చర్య: మావోయిస్టులకు ఎదురుదెబ్బ తగిలి భారీగా ఆయుధాల స్వాధీనం జరిగింది",
        "ఆంధ్రప్రదేశ్ పునర్వ్యవస్థీకరణ చట్టం, 2014 కింద జాతీయ ప్రాజెక్టుగా ప్రకటించిన పోలవరం ప్రాజెక్టు గోదావరి నదిపై ఉంది.",
        "On which river is the Polavaram Project (declared a National Project under the AP Reorganisation Act, 2014) located?",
        "Godavari River",
    ),
    (
        ["నీతి ఆయోగ్", "niti aayog", "పీఎం-కిసాన్", "pm-kisan"],
        "పీఎం-కిసాన్‌పై నీతి ఆయోగ్ అధ్యయనం: రైతుల ఆదాయం మరియు ఆర్థిక స్థిరత్వం పెరిగినట్లు అధ్యయనం పేర్కొంది",
        "భారత ప్రభుత్వ విధాన రూపకల్పన సంస్థ అయిన నీతి ఆయోగ్‌కు ఎక్స్-అఫీషియో చైర్‌పర్సన్‌గా భారత ప్రధానమంత్రి వ్యవహరిస్తారు.",
        "Who serves as the ex-officio Chairperson of NITI Aayog?",
        "The Prime Minister of India",
    ),
    (
        ["హైకోర్టు", "high court"],
        "హైకోర్టు ప్యానెల్ ఆదేశాలు: జవాబుదారీతనం నిర్ణయించకపోతే అక్రమ బొగ్గు తవ్వకాలు కొనసాగుతాయని స్పష్టం చేసింది",
        "రాజ్యాంగంలోని ఆర్టికల్ 226 కింద రాష్ట్ర హైకోర్టులకు రిట్‌లు జారీ చేసే అధికారం ఉంటుంది.",
        "Under which Article of the Constitution do High Courts issue writs?",
        "Article 226",
    ),
    (
        ["గ్యాంగ్‌స్టర్స్", "gangsters", "న్యాయ సమీక్ష", "judicial review"],
        "చట్టాల అమలు మరియు న్యాయ సమీక్ష: సుప్రీంకోర్టు తీర్పు నేపథ్యంలో శాసనాల చెల్లుబాటుపై న్యాయస్థానం పరిశీలన జరిపింది",
        "భారత రాజ్యాంగంలో శాసనాల న్యాయ సమీక్ష (Judicial Review) అధికారాన్ని ఆర్టికల్ 13, ఆర్టికల్ 32 మరియు ఆర్టికల్ 226 కల్పిస్తాయి.",
        "Which Articles of the Indian Constitution empower courts to exercise judicial review over legislation?",
        "Articles 13, 32, and 226",
    ),
    (
        ["upi", "fastag", "qr", "డిజిటల్ చెల్లింపు", "digital payment"],
        "డిజిటల్ చెల్లింపులపై RBI ఏకీకృత ఫ్రేమ్‌వర్క్: FASTag, UPI, QR కోడ్‌లను కవర్ చేస్తూ 10 సర్క్యులర్లను ఒకే ఫ్రేమ్‌వర్క్ కిందకు తెచ్చింది",
        "భారతదేశంలో చెల్లింపు మరియు సెటిల్‌మెంట్ వ్యవస్థలను పేమెంట్ అండ్ సెటిల్‌మెంట్ సిస్టమ్స్ చట్టం, 2007 కింద RBI నియంత్రిస్తుంది.",
        "Under which statute does the RBI regulate payment and settlement systems in India?",
        "Payment and Settlement Systems Act, 2007",
    ),
    (
        ["sebi", "సెబీ"],
        "SEBI నియామకాలు: 7 స్ట్రీమ్‌లలో 184 అసిస్టెంట్ మేనేజర్ పోస్టులకు దరఖాస్తులు ఆహ్వానించింది",
        "సెక్యూరిటీస్ అండ్ ఎక్స్ఛేంజ్ బోర్డ్ ఆఫ్ ఇండియా (SEBI) కు SEBI చట్టం, 1992 ద్వారా చట్టబద్ధ హోదా లభించింది.",
        "Which Act granted statutory status to SEBI?",
        "SEBI Act, 1992",
    ),
    (
        ["nabard", "నాబార్డ్"],
        "NABARD నియామకాలు: 2026-27 కు గాను 158 అసిస్టెంట్ మేనేజర్ పోస్టుల భర్తీ ప్రకటన వెలువడింది",
        "జాతీయ వ్యవసాయ మరియు గ్రామీణాభివృద్ధి బ్యాంకు (NABARD) ను బి. శివరామన్ కమిటీ సిఫార్సులతో NABARD చట్టం, 1981 కింద ఏర్పాటు చేశారు.",
        "Under which Act was NABARD established on the recommendation of the B. Sivaraman Committee?",
        "NABARD Act, 1981",
    ),
    (
        ["ఆసియా క్రీడలు", "asian games"],
        "ఆసియా క్రీడల్లో భారత పతక ప్రదర్శన: ఖండాంతర క్రీడా పోటీల్లో భారత్ పతక విజయాన్ని నమోదు చేసింది",
        "ఆసియా క్రీడలను (Asian Games) సాధారణంగా ప్రతి 4 సంవత్సరాలకు ఒకసారి నిర్వహిస్తారు.",
        "How often are the Asian Games normally held?",
        "Once every 4 years",
    ),
    (
        ["పద్మశ్రీ", "padma shri"],
        "పద్మశ్రీ పురస్కార వార్త: వివిధ రంగాల్లో విశిష్ట సేవలు అందించిన ప్రముఖులకు పద్మ పురస్కార గౌరవం లభించింది",
        "భారతదేశ నాలుగో అత్యున్నత పౌర పురస్కారమైన పద్మశ్రీ అవార్డులను 1954 లో ప్రారంభించారు.",
        "In which year were the Padma Shri awards instituted?",
        "1954",
    ),
]
EXAM_POINT_RULES.extend([
    (
        ["కాళేశ్వరం", "kaleshwaram", "మేడిగడ్డ", "medigadda"],
        "కాళేశ్వరం ఎత్తిపోతల ప్రాజెక్టు: గోదావరి బేసిన్‌లోని బహుళ-దశల ఎత్తిపోతల పథకం నిర్వహణపై తాజా సమీక్ష జరిగింది",
        "కాళేశ్వరం ఎత్తిపోతల ప్రాజెక్టు (KLIP) గోదావరి నదిపై నిర్మించిన బహుళ-దశల ఎత్తిపోతల పథకం.",
        "On which river is the multi-stage Kaleshwaram Lift Irrigation Project (KLIP) built?",
        "Godavari River",
    ),
    (
        ["పాలమూరు", "palamuru", "prlis"],
        "పాలమూరు-రంగారెడ్డి ఎత్తిపోతల పథకం: దక్షిణ తెలంగాణ సాగునీటి, తాగునీటి ప్రాజెక్టు పనులపై తాజా పరిణామం నమోదైంది",
        "పాలమూరు-రంగారెడ్డి ఎత్తిపోతల పథకం (PRLIS) కృష్ణా నది వరద జలాలను ఎత్తిపోసేందుకు నిర్మించారు.",
        "From which river does the Palamuru-Rangareddy Lift Irrigation Scheme (PRLIS) lift flood water?",
        "Krishna River",
    ),
    (
        ["సింగూరు", "మంజీరా", "singur", "manjeera"],
        "సింగూరు జలాశయం మరియు మంజీరా నది: నీటి నిల్వ మరియు తాగునీటి సరఫరాపై అధికారులు సమీక్షించారు",
        "సింగూరు ఆనకట్ట గోదావరి ఉపనది అయిన మంజీరా నదిపై నిర్మించబడింది.",
        "On which river is the Singur Dam built?",
        "Manjeera River (a tributary of the Godavari)",
    ),
    (
        ["కొండపోచమ్మ", "kondapochamma", "గజ్వేల్", "gajwel"],
        "కొండపోచమ్మ సాగర్ జలాశయం: సిద్దిపేట జిల్లాలోని ఈ జలాశయం నీటి నిల్వ మరియు పంపింగ్ కార్యకలాపాలపై తాజా సమీక్ష జరిగింది",
        "కొండపోచమ్మ సాగర్ జలాశయం సిద్దిపేట జిల్లా మర్కూక్ మండలంలో కాళేశ్వరం ఎత్తిపోతల పథకంలో భాగంగా నిర్మించారు.",
        "In which district and project is the Kondapochamma Sagar Reservoir located?",
        "Siddipet district (part of the Kaleshwaram Lift Irrigation Project)",
    ),
    (
        ["మల్లన్నసాగర్", "mallannasagar", "తొగుట", "thoguta"],
        "మల్లన్నసాగర్ జలాశయం: సిద్దిపేట జిల్లాలోని ప్రధాన రిజర్వాయర్ నీటి విడుదల మరియు నిర్వహణ వివరాలు వెలువడ్డాయి",
        "మల్లన్నసాగర్ జలాశయం సిద్దిపేట జిల్లా తొగుట మండలంలో 50 టీఎంసీల నిల్వ సామర్థ్యంతో నిర్మించారు.",
        "What is the storage capacity of the Mallannasagar Reservoir in Siddipet district?",
        "50 TMC (located in Thoguta mandal, Siddipet district)",
    ),
    (
        ["రంగనాయకసాగర్", "ranganayakasagar", "సిద్దిపేట", "siddipet"],
        "సిద్దిపేట జిల్లా అభివృద్ధి సమీక్ష: రంగనాయకసాగర్ మరియు జిల్లా మౌలిక సదుపాయాల పనులపై అధికారులు వివరాలు వెల్లడించారు",
        "రంగనాయకసాగర్ జలాశయం సిద్దిపేట జిల్లా చిన్నకోడూరు మండలంలో కాళేశ్వరం పథకం కింద నిర్మించారు.",
        "In which mandal of Siddipet district is the Ranganayakasagar Reservoir built?",
        "Chinnakodur mandal, Siddipet district",
    ),
    (
        ["కొమురవెల్లి", "komuravelli", "మల్లికార్జున"],
        "కొమురవెల్లి శ్రీ మల్లికార్జున స్వామి ఆలయం: ఉత్సవాలు మరియు భక్తుల సౌకర్యాల ఏర్పాట్లపై తాజా ప్రకటన వెలువడింది",
        "ప్రసిద్ధ కొమురవెల్లి శ్రీ మల్లికార్జున స్వామి ఆలయం సిద్దిపేట జిల్లా కొమురవెల్లి మండలంలో ఉంది.",
        "In which district of Telangana is the Komuravelli Mallikarjuna Swamy temple located?",
        "Siddipet district",
    ),
    (
        ["tgpsc", "appsc", "పబ్లిక్ సర్వీస్"],
        "రాష్ట్ర పబ్లిక్ సర్వీస్ కమిషన్ ప్రకటన: గ్రూప్స్ మరియు ప్రభుత్వ ఉద్యోగ నియామక ప్రక్రియపై తాజా అప్‌డేట్ వెలువడింది",
        "రాష్ట్ర పబ్లిక్ సర్వీస్ కమిషన్లను రాజ్యాంగంలోని ఆర్టికల్ 315 కింద ఏర్పాటు చేస్తారు; సభ్యుల పదవీకాలం 6 సంవత్సరాలు లేదా 62 ఏళ్ల వయస్సు (ఏది ముందైతే అది).",
        "Under which Article are State Public Service Commissions established, and what is a member's tenure?",
        "Article 315; 6 years or 62 years of age (whichever is earlier)",
    ),
    (
        ["ఆర్థిక సంఘం", "finance commission"],
        "ఆర్థిక సంఘం సిఫార్సులు: కేంద్ర-రాష్ట్ర పన్నుల పంపిణీ మరియు గ్రాంట్లపై ఆర్థిక సంఘం అంశాలు వార్తల్లో నిలిచాయి",
        "భారత రాజ్యాంగంలోని ఆర్టికల్ 280 కింద రాష్ట్రపతి ఆర్థిక సంఘాన్ని ఏర్పాటు చేస్తారు.",
        "Under which Article does the President constitute the Finance Commission?",
        "Article 280",
    ),
    (
        ["ద్రవ్య విధాన", "monetary policy", "mpc", "రెపో రేటు", "repo rate"],
        "RBI ద్రవ్య విధాన సమీక్ష: ద్రవ్యోల్బణం మరియు వడ్డీ రేట్ల నియంత్రణపై MPC నిర్ణయాలు ప్రాధాన్యత సంతరించుకున్నాయి",
        "RBI ద్రవ్య విధాన కమిటీ (MPC) లో మొత్తం 6 మంది సభ్యులు (3 RBI + 3 కేంద్ర ప్రభుత్వ నామినీలు) ఉంటారు; రెపో రేటు పెరిగితే రుణ వడ్డీ రేట్లు పెరుగుతాయి.",
        "How many members serve on the RBI Monetary Policy Committee (MPC)?",
        "6 members (3 from RBI and 3 Government nominees)",
    ),
    (
        ["gst", "జీఎస్టీ"],
        "GST కౌన్సిల్ నిర్ణయాలు: పన్ను రేట్ల హేతుబద్ధీకరణ మరియు వసూళ్లపై తాజా వివరాలు వెలువడ్డాయి",
        "101వ రాజ్యాంగ సవరణ చట్టం, 2016 ద్వారా చేర్చిన ఆర్టికల్ 279A కింద GST కౌన్సిల్ ఏర్పాటు చేశారు.",
        "Under which Constitutional Article is the GST Council constituted?",
        "Article 279A (101st Constitutional Amendment Act, 2016)",
    ),
    (
        ["పెసా", "pesa"],
        "పెసా (PESA) చట్టం అమలు: షెడ్యూల్డ్ ప్రాంతాల్లో గ్రామసభల అధికారాలు మరియు గిరిజన స్వయం పాలనపై చర్చ జరిగింది",
        "షెడ్యూల్డ్ ప్రాంతాలకు పంచాయతీరాజ్ విస్తరణ (PESA) చట్టం 1996లో దిలీప్ సింగ్ భూరియా కమిటీ సిఫార్సులతో చేశారు.",
        "In which year was the PESA Act enacted?",
        "1996 (Bhuria Committee recommendations)",
    ),
    (
        ["రామ్‌సర్", "రామ్సర్", "ramsar", "చిత్తడి నేల"],
        "రామ్‌సర్ చిత్తడి నేలల సంరక్షణ: పర్యావరణ ప్రాధాన్యత గల చిత్తడి నేలల పరిరక్షణపై తాజా నివేదిక విడుదలైంది",
        "చిత్తడి నేలల పరిరక్షణకు సంబంధించిన రామ్‌సర్ ఒప్పందం 1971లో ఇరాన్‌లోని రామ్‌సర్ నగరంలో కుదిరింది.",
        "In which year was the Ramsar Convention on Wetlands signed?",
        "1971 (in Ramsar, Iran)",
    ),
    (
        ["ప్రాజెక్ట్ టైగర్", "project tiger", "టైగర్ రిజర్వ్", "tiger reserve"],
        "టైగర్ రిజర్వ్ సంరక్షణ చర్యలు: పులుల ఆవాసాల పరిరక్షణ మరియు పర్యవేక్షణపై అటవీ శాఖ తాజా వివరాలు వెల్లడించింది",
        "పులుల సంరక్షణ కోసం ప్రాజెక్ట్ టైగర్ 1973లో జిమ్ కార్బెట్ జాతీయ ఉద్యానవనంలో ప్రారంభమైంది.",
        "In which year and park was Project Tiger launched in India?",
        "1973 at Jim Corbett National Park",
    ),
    (
        ["isro", "navic", "gslv", "pslv"],
        "ISRO అంతరిక్ష ప్రయోగాలు: స్వదేశీ రాకెట్లు మరియు NavIC నావిగేషన్ ఉపగ్రహ కార్యక్రమాలపై తాజా అప్‌డేట్ వచ్చింది",
        "భారతదేశ స్వదేశీ ప్రాంతీయ ఉపగ్రహ నావిగేషన్ వ్యవస్థ NavIC ను భారత అంతరిక్ష పరిశోధన సంస్థ (ISRO) నిర్వహిస్తోంది.",
        "Which agency operates India's regional navigation satellite system NavIC?",
        "Indian Space Research Organisation (ISRO)",
    ),
    (
        ["క్వాంటం", "quantum"],
        "క్వాంటం సాంకేతికత అభివృద్ధి: క్వాంటం కంప్యూటింగ్ మరియు సురక్షిత కమ్యూనికేషన్ పరిశోధనలపై కొత్త పురోగతి నమోదైంది",
        "క్వాంటం కంప్యూటింగ్, కమ్యూనికేషన్ పరిశోధనలను ప్రోత్సహించే కేంద్ర కార్యక్రమం నేషనల్ క్వాంటం మిషన్ (NQM).",
        "Which national programme promotes quantum computing and communication R&D in India?",
        "National Quantum Mission (NQM)",
    ),
])
def split_title_and_source(raw_title: str):
    cleaned = html.unescape(raw_title or "").strip()
    if " - " in cleaned:
        headline, src = cleaned.rsplit(" - ", 1)
        return headline.strip(), src.strip()
    return cleaned, "PIB"


def is_noise(title: str) -> bool:
    low = title.lower().strip()
    return any(re.search(pat, low) for pat in NOISE_PATTERNS)


def topic_fingerprint(title: str) -> str:
    low = title.lower()
    if any(k in low for k in ["nh-65", "హైదరాబాద్", "విజయవాడ", "ఆరు లేన్", "ఆరు వరుస"]):
        return "nh65-hyd-vja"
    tokens = re.findall(r"[\w\u0c00-\u0c7f]+", low)
    return " ".join(tokens[:4])


def match_exam_point(title: str):
    low = title.lower()
    for keys, summary_te, point_te, q_en, a_en in EXAM_POINT_RULES:
        if any(k in low for k in keys):
            return summary_te, point_te, q_en, a_en
    return None


def format_record(item_id, today_iso, category, exam_tag, source, headline, link, matched):
    summary_te, point_te, q_en, a_en = matched
    formatted_summary = (
        f"• {summary_te} (మూలం: {source}).\n"
        f"\t• పరీక్షా పాయింట్: {point_te}"
    )
    short_title = summary_te.split(":", 1)[0].strip()
    return {
        "id": item_id,
        "date": today_iso,
        "category": category,
        "examTag": exam_tag,
        "source": source,
        "title_te": short_title,
        "title_en": headline,
        "summary_te": formatted_summary,
        "summary_en": f"• {headline} (Source: {source}).\n\t• Exam Point: {a_en}",
        "examQ": f"{short_title} — ",
        "examA": point_te,
        "examQEn": q_en,
        "examAEn": a_en,
        "link": link,
    }


def append_source_if_new(rec, new_source: str):
    existing = [s.strip() for s in rec["source"].split(",") if s.strip()]
    if new_source in existing:
        return
    existing.append(new_source)
    merged = ", ".join(existing)
    rec["source"] = merged
    rec["summary_te"] = re.sub(
        r"\(మూలం: [^)]+\)\.",
        f"(మూలం: {merged}).",
        rec["summary_te"],
        count=1,
    )
    rec["summary_en"] = re.sub(
        r"\(Source: [^)]+\)\.",
        f"(Source: {merged}).",
        rec["summary_en"],
        count=1,
    )


def fetch_items():
    today_iso = datetime.now().strftime("%Y-%m-%d")
    topic_map = {}
    records = []
    seq = 1

    for category, exam_tag, hl, gl, ceid, query in FEEDS:
        params = urllib.parse.urlencode(
            {"q": query, "hl": hl, "gl": gl, "ceid": ceid}
        )
        rss_host = ".".join(["news", "google", "com"])
        url = urllib.parse.urlunsplit(
            ("https", rss_host, "/rss/search", params, "")
        )

        req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
        try:
            with urllib.request.urlopen(req, timeout=15) as resp:
                xml_data = resp.read()
            root = ET.fromstring(xml_data)
        except Exception as exc:
            print(f"Skipped feed ({category}): {exc}")
            continue

        for node in root.findall("./channel/item"):
            raw_title = node.findtext("title", default="")
            link = node.findtext("link", default="").strip()
            headline, source = split_title_and_source(raw_title)

            if not headline or is_noise(headline):
                continue

            matched = match_exam_point(headline)
            if not matched:
                continue

            fp = topic_fingerprint(headline)
            if fp in topic_map:
                append_source_if_new(topic_map[fp], source)
                continue

            item_id = int(today_iso.replace("-", "") + f"{seq:04d}")
            seq += 1
            rec = format_record(
                item_id, today_iso, category, exam_tag, source, headline, link, matched
            )
            topic_map[fp] = rec
            records.append(rec)
    return records


def build_quiz(records):
    all_answers_te = [point_te for _, _, point_te, _, _ in EXAM_POINT_RULES]
    all_answers_en = [a_en for _, _, _, _, a_en in EXAM_POINT_RULES]
    quiz = []

    for idx, rec in enumerate(records):
        correct_te = rec["examA"].strip()
        correct_en = rec["examAEn"].strip()
        wrong_te = [a for a in all_answers_te if a != correct_te]
        wrong_en = [a for a in all_answers_en if a != correct_en]
        offset = idx % max(1, len(wrong_te) - 3)
        options_te = [correct_te] + wrong_te[offset : offset + 3]
        options_en = [correct_en] + wrong_en[offset : offset + 3]
        shift = idx % 4
        options_te = options_te[shift:] + options_te[:shift]
        options_en = options_en[shift:] + options_en[:shift]

        quiz.append(
            {
                "id": rec["id"],
                "date": rec["date"],
                "category": rec["category"],
                "question": rec["examQ"],
                "options": options_te,
                "answer": options_te.index(correct_te),
                "questionEn": rec["examQEn"],
                "optionsEn": options_en,
                "source": rec["source"],
            }
        )
    return quiz


def write_outputs(records):
    quiz_items = build_quiz(records)
    js_payload = (
        "window.LOCAL_DAILY_NEWS = "
        + json.dumps(records, ensure_ascii=False, indent=2)
        + ";\nwindow.LOCAL_DAILY_QUIZ = "
        + json.dumps(quiz_items, ensure_ascii=False, indent=2)
        + ";\n"
    )
    Path("daily-feed.js").write_text(js_payload, encoding="utf-8")

    grouped = {}
    for rec in records:
        header = f"{rec['category']} ({rec['examTag']})"
        grouped.setdefault(header, []).append(rec)

    lines = []
    for header, group_items in grouped.items():
        lines.append(header)
        lines.append("")
        for rec in group_items:
            lines.append(rec["summary_te"])
        lines.append("")

    Path("daily-points-te.txt").write_text(
        "\n".join(lines).strip() + "\n", encoding="utf-8"
    )


if __name__ == "__main__":
    news_items = fetch_items()
    write_outputs(news_items)
    print(
        f"Saved {len(news_items)} exam items and {len(news_items)} quiz items "
        "to daily-feed.js and daily-points-te.txt"
    )
