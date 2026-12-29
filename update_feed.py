import json
import re
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent
FEED_PATH = BASE_DIR / "daily-feed.js"

BIT_PREFIX_RE = re.compile(
    r"^(?:TGPSC|APPSC|UPSC|SI|DSC|SSC|RRB|ISRO)"
    r"(?:\s*\/\s*(?:TGPSC|APPSC|UPSC|SI|DSC|SSC|RRB|ISRO))*\s*Bit\s*:\s*",
    flags=re.IGNORECASE,
)

BLOCKED_RE = re.compile(
    r"\bjumanji\b|జుమాంజీ|\bbox office\b|బాక్సాఫీస్|ఫోన్\s*పడిపోయిందా|"
    r"\bmedicover\b|మెడికవర్|స్టార్ ప్లేయర్స్ దూరం|ప్లేయింగ్\s*xi|\bplaying\s*xi\b|"
    r"సిలిండర్ల చోరీ|\bzepto\b|జెప్టో|\bgambling racket\b|జూదం|"
    r"\bbrahmin conference\b|బ్రాహ్మణ సదస్సు|డేవిడ్ వార్నర్|పీఎస్ఎల్|"
    r"\bweather forecast\b|చలి తీవ్రత|పాదముద్రలు చిరుతవేనా|"
    r"బియ్యం ఎలా తినేసిందో|మరణమృదంగం|పోస్టాఫీస్‌?\s*స్కీమ్|వడ్డీ ఇచ్చే పథకం",
    flags=re.IGNORECASE,
)

GENERIC_QA_RE = re.compile(
    r"what is the key exam takeaway|"
    r"కథనం ప్రకారం ఇటీవల నమోదైన ప్రధాన పరిణామం|"
    r"what key development was reported by|"
    r"పరీక్షా అంశం \(మూలం:|"
    r"exam note \(source:|"
    r"—\s*సందర్భం:|—\s*context:",
    flags=re.IGNORECASE,
)

TELUGU_FIXES = [
    ("డీపీఆర్ను", "డీపీఆర్\u200cను"),
    ("జలశక్తిశాఖు", "జలశక్తి శాఖ"),
    ("జలశక్తిశాఖ", "జలశక్తి శాఖ"),
]
SLUG_TO_TE = {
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

CAT_EN = {v: k.replace("_", " ").title() for k, v in SLUG_TO_TE.items()}

CATEGORY_FIXES = [
    (r"బాల్ పురస్కార్|బాల పురస్కార్|bal puraskar", "అవార్డులు"),
    (r"ఎన్నికల కమిషనర్|election commissioner|పబ్లిక్ సర్వీస్ కమిషన్|public service commission", "రాజ్యాంగం & పాలన"),
    (r"అక్రమ బొగ్గు|illegal coal mining|టైగర్ రిజర్వ్|tiger reserve|చిత్తడి నేల|wetland|రామ్‌?సర్|ramsar|వన్యప్రాణి|wildlife|gulf of mannar", "పర్యావరణం & భౌగోళికం"),
    (r"\bsebi\b|సెబీ|అసిస్టెంట్ మేనేజర్|assistant manager|అప్రెంటిస్|apprentice|డీఎస్సీ", "విద్య & ఉద్యోగాలు"),
    (r"\bs-400\b|turkiye|తుర్కియే|కెన్యా|kenya|ఎబోలా|ebola|బ్రస్సెల్స్|ట్రంప్", "అంతర్జాతీయం"),
    (r"క్వాంటం|quantum|\bdrdo\b|\bisro\b|స్పేస్ సిటీ|space ecosystem", "సైన్స్ & టెక్"),
    (r"\brbi\b|ఆర్బీఐ|\bgst\b|జీఎస్టీ|బ్యాంక్|bank|pay commission|రెపో|repo", "ఆర్థికం"),
    (r"\bnh-65\b|జాతీయ రహదారుల|national highway", "జాతీయం"),
]

DATE_MAP = {
    "25 డిసెంబర్ 2026": "2026-12-25",
    "25 December 2026": "2026-12-25",
    "26 డిసెంబర్ 2026": "2026-12-26",
    "26 December 2026": "2026-12-26",
    "29 December 2026": "2026-12-29",
}
TOPIC_RULES = [
        (
        [r"s-400", r"తుర్కియే", r"turkiye", r"caatsa"],
        "అమెరికా ఆంక్షల చట్టం CAATSA (2017) ఏ దేశాల రక్షణ ఒప్పందాలను లక్ష్యంగా చేసుకుని రూపొందించబడింది?",
        "రష్యా, ఇరాన్ మరియు ఉత్తర కొరియా",
        "Which countries' defence transactions are targeted by the US CAATSA (2017) sanctions law?",
        "Russia, Iran, and North Korea",
    ),
    (
        [r"ఎబోలా", r"ebola", r"కెన్యా", r"kenya"],
        "ప్రపంచ ఆరోగ్య సంస్థ (WHO) ప్రధాన కార్యాలయం ఎక్కడ ఉంది?",
        "జెనీవా, స్విట్జర్లాండ్",
        "Where is the headquarters of the World Health Organization (WHO) located?",
        "Geneva, Switzerland",
    ),
    (
        [r"హైదరాబాద్ మెట్రో", r"hyderabad metro", r"మూసీ", r"musi river"],
        "హైదరాబాద్ నగరం గుండా ప్రవహించే మూసీ నది ఏ ప్రధాన నదికి ఉపనది?",
        "కృష్ణా నది",
        "Of which major river is the Musi River (flowing through Hyderabad) a tributary?",
        "Krishna River",
    ),
    (
        [r"రామప్ప", r"ramappa", r"కాకతీయ", r"kakatiya"],
        "యునెస్కో (UNESCO) ప్రపంచ వారసత్వ హోదా పొందిన తెలంగాణలోని రామప్ప (రుద్రేశ్వర) ఆలయం ఏ జిల్లాలో ఉంది?",
        "ములుగు జిల్లా (పాలంపేట)",
        "In which district of Telangana is the UNESCO-listed Ramappa (Rudreshwara) Temple located?",
        "Mulugu district (Palampet)",
    ),
    (
        [r"ఆర్టికల్ 370", r"article 370", r"ఒక దేశం ఒక ఎన్నిక", r"one nation one election"],
        "భారతదేశంలో 'ఒక దేశం, ఒక ఎన్నిక' (జమిలి ఎన్నికలు) అంశంపై నివేదిక సమర్పించిన ఉన్నత స్థాయి కమిటీకి ఎవరు అధ్యక్షత వహించారు?",
        "మాజీ రాష్ట్రపతి రామ్ నాథ్ కోవింద్",
        "Who chaired the High-Level Committee on 'One Nation, One Election' (simultaneous elections) in India?",
        "Former President Ram Nath Kovind",
    ),
    (
        [r"ఇస్రో", r"\bisro\b", r"గగన్‌?యాన్", r"gaganyaan"],
        "భారతదేశ మొదటి మానవ సహిత అంతరిక్ష యాత్ర 'గగన్‌యాన్' కోసం ఏ రాకెట్‌ను మానవ-అర్హత (Human-Rated) తో సిద్ధం చేశారు?",
        "HLVM3 (LVM3 యొక్క హ్యూమన్-రేటెడ్ వెర్షన్)",
        "Which launch vehicle has been human-rated for India's maiden crewed spaceflight mission Gaganyaan?",
        "HLVM3 (Human-Rated LVM3)",
    ),

(
        [r"illegal coal mining", r"అక్రమ బొగ్గు"],
        "పర్యావరణ వివాదాలను వేగంగా పరిష్కరించేందుకు నేషనల్ గ్రీన్ ట్రిబ్యునల్ (NGT) ఏ చట్టం కింద ఏర్పాటు చేయబడింది?",
        "నేషనల్ గ్రీన్ ట్రిబ్యునల్ చట్టం, 2010",
        "Under which Act was the National Green Tribunal (NGT) established to handle environmental disputes?",
        "National Green Tribunal Act, 2010",
    ),
    (
        [r"\bcisf\b", r"\bcapf\b", r"పారామిలటరీ"],
        "సెంట్రల్ ఇండస్ట్రియల్ సెక్యూరిటీ ఫోర్స్ (CISF) ఏ కేంద్ర మంత్రిత్వ శాఖ పరిధిలో పనిచేస్తుంది?",
        "కేంద్ర హోం వ్యవహారాల మంత్రిత్వ శాఖ (MHA)",
        "Under which Union Ministry does the Central Industrial Security Force (CISF) operate?",
        "Ministry of Home Affairs (MHA)",
    ),
    (
        [r"ఢిల్లీ హైకోర్టు", r"delhi high court"],
        "భారతదేశంలో కేంద్రపాలిత ప్రాంతాల్లో స్వంత హైకోర్టు ఉన్న మొదటి కేంద్రపాలిత ప్రాంతం ఏది?",
        "ఢిల్లీ (1966లో ఏర్పాటు)",
        "Which was the first Union Territory in India to have its own High Court?",
        "Delhi (established in 1966)",
    ),
    (
        [r"బెయిల్", r"\bbail\b", r"క్రిమినల్", r"\bbnss\b"],
        "భారతదేశంలో పాత CrPC స్థానంలో అమల్లోకి వచ్చిన కొత్త క్రిమినల్ ప్రక్రియ చట్టం ఏది?",
        "భారతీయ నాగరిక్ సురక్షా సంహిత (BNSS), 2023",
        "Which new statute replaced the Code of Criminal Procedure (CrPC) in India?",
        "Bharatiya Nagarik Suraksha Sanhita (BNSS), 2023",
    ),
    (
        [r"up gangsters act", r"గ్యాంగ్‌?స్టర్స్ చట్టం"],
        "భారత రాజ్యాంగంలో శాసనాల న్యాయ సమీక్ష (Judicial Review) అధికారాన్ని ఏ ఆర్టికల్స్ కల్పిస్తాయి?",
        "ఆర్టికల్ 13, ఆర్టికల్ 32 మరియు ఆర్టికల్ 226",
        "Which Articles of the Indian Constitution empower courts to exercise judicial review over legislation?",
        "Articles 13, 32, and 226",
    ),
    (
        [r"digital payment circulars", r"\bfastag\b", r"\bupi\b"],
        "భారతదేశంలో చెల్లింపు మరియు సెటిల్‌మెంట్ వ్యవస్థలను ఏ చట్టం కింద RBI నియంత్రిస్తుంది?",
        "పేమెంట్ అండ్ సెటిల్‌మెంట్ సిస్టమ్స్ చట్టం, 2007",
        "Under which statute does the RBI regulate payment and settlement systems in India?",
        "Payment and Settlement Systems Act, 2007",
    ),
    (
        [r"\bsebi\b", r"సెబీ"],
        "సెక్యూరిటీస్ అండ్ ఎక్స్ఛేంజ్ బోర్డ్ ఆఫ్ ఇండియా (SEBI)కు చట్టబద్ధ హోదా ఏ చట్టం ద్వారా లభించింది?",
        "SEBI చట్టం, 1992",
        "Which Act granted statutory status to the Securities and Exchange Board of India (SEBI)?",
        "SEBI Act, 1992",
    ),
    (
        [r"finance commission", r"ఆర్థిక సంఘం"],
        "భారత రాజ్యాంగంలోని ఏ ఆర్టికల్ కింద రాష్ట్రపతి ఆర్థిక సంఘాన్ని ఏర్పాటు చేస్తారు?",
        "ఆర్టికల్ 280",
        "Under which Article of the Indian Constitution does the President constitute the Finance Commission?",
        "Article 280",
    ),
    (
        [r"monetary policy committee", r"\bmpc\b", r"ద్రవ్య విధాన కమిటీ"],
        "RBI ద్రవ్య విధాన కమిటీ (MPC) లో మొత్తం ఎంత మంది సభ్యులు ఉంటారు?",
        "6 మంది సభ్యులు (3 RBI + 3 కేంద్ర ప్రభుత్వ నామినీలు)",
        "How many total members serve on the RBI Monetary Policy Committee (MPC)?",
        "6 members (3 from RBI and 3 Government nominees)",
    ),
    (
        [r"\bpesa\b", r"పెసా", r"పీసా"],
        "షెడ్యూల్డ్ ప్రాంతాలకు పంచాయతీరాజ్ విస్తరణ (PESA) చట్టం ఏ సంవత్సరంలో చేయబడింది?",
        "1996 (దిలీప్ సింగ్ భూరియా కమిటీ సిఫార్సులతో)",
        "In which year was the Panchayats (Extension to Scheduled Areas) Act (PESA) enacted?",
        "1996 (based on the Bhuria Committee recommendations)",
    ),
    (
        [r"gst council", r"\bgst\b", r"జీఎస్టీ"],
        "వస్తు మరియు సేవల పన్ను (GST) కౌన్సిల్‌ను ఏ రాజ్యాంగ ఆర్టికల్ కింద ఏర్పాటు చేశారు?",
        "ఆర్టికల్ 279A (101వ రాజ్యాంగ సవరణ)",
        "Under which Constitutional Article is the Goods and Services Tax (GST) Council constituted?",
        "Article 279A (101st Constitutional Amendment Act, 2016)",
    ),
    (
        [r"tiger reserve", r"project tiger", r"టైగర్ రిజర్వ్"],
        "భారతదేశంలో పులుల సంరక్షణ కోసం 'ప్రాజెక్ట్ టైగర్' ఏ సంవత్సరంలో ప్రారంభమైంది?",
        "1973 (జిమ్ కార్బెట్ జాతీయ ఉద్యానవనంలో)",
        "In which year was Project Tiger launched in India for tiger conservation?",
        "1973 (at Jim Corbett National Park)",
    ),
    (
        [r"ఎల్‌?నినో", r"\bel[\s-]nino\b"],
        "ఎల్‌నినో (El Nino) ప్రభావం సాధారణంగా భారత నైరుతి రుతుపవనాలపై ఎలాంటి మార్పును కలిగిస్తుంది?",
        "పసిఫిక్ మహాసముద్ర ఉపరితల జలాలు వేడెక్కి భారతదేశంలో వర్షపాతం తగ్గే అవకాశం పెరుగుతుంది",
        "How does El Nino typically affect the Indian southwest monsoon?",
        "Warming of central/eastern Pacific waters tends to weaken monsoon rainfall over India",
    ),
    (
        [r"మంజీరా", r"సింగూరు", r"\bmanjeera\b", r"\bsingur\b"],
        "సింగూరు ఆనకట్ట ఏ నదిపై నిర్మించబడింది (ఇది హైదరాబాద్ తాగునీటి సరఫరాకు కీలకం)?",
        "మంజీరా నది (గోదావరి ఉపనది)",
        "On which river is the Singur Dam built, serving as a key drinking-water source for Hyderabad?",
        "Manjeera River (a tributary of the Godavari)",
    ),
    (
        [r"హైవే", r"టోల్", r"\bnh-65\b", r"\bnhai\b", r"\bhighway\b", r"\btoll\b"],
        "భారతదేశంలో జాతీయ రహదారుల అభివృద్ధి మరియు టోల్ నిర్వహణను ఏ చట్టబద్ధ సంస్థ పర్యవేక్షిస్తుంది?",
        "భారత జాతీయ రహదారుల ప్రాధికార సంస్థ (NHAI — 1988 చట్టం కింద)",
        "Which statutory authority oversees national highway development and tolling in India?",
        "National Highways Authority of India (NHAI, established under the 1988 Act)",
    ),
    (
        [r"\btgpsc\b", r"\btspsc\b"],
        "తెలంగాణ పబ్లిక్ సర్వీస్ కమిషన్ (TGPSC) వంటి రాష్ట్ర పబ్లిక్ సర్వీస్ కమిషన్లను భారత రాజ్యాంగంలోని ఏ ఆర్టికల్ ప్రకారం ఏర్పాటు చేస్తారు?",
        "ఆర్టికల్ 315",
        "Under which Article of the Indian Constitution are State Public Service Commissions like TGPSC established?",
        "Article 315",
    ),
    (
        [r"\bappsc\b"],
        "రాష్ట్ర పబ్లిక్ సర్వీస్ కమిషన్ (APPSC) చైర్మన్ మరియు సభ్యులను ఎవరు నియమిస్తారు?",
        "రాష్ట్ర గవర్నర్",
        "Who appoints the Chairperson and members of a State Public Service Commission like APPSC?",
        "The Governor of the State",
    ),
    (
        [r"రాష్ట్ర పబ్లిక్ సర్వీస్", r"\bstate psc\b", r"గ్రూప్-1", r"గ్రూప్-2", r"\bgroup-1\b", r"\bgroup-2\b"],
        "రాష్ట్ర పబ్లిక్ సర్వీస్ కమిషన్ సభ్యుల పదవీకాలం లేదా గరిష్ట వయోపరిమితి ఎంత?",
        "6 సంవత్సరాలు లేదా 62 ఏళ్ల వయస్సు (ఏది ముందైతే అది)",
        "What is the tenure or upper age limit of a State Public Service Commission member?",
        "6 years or 62 years of age (whichever is earlier)",
    ),
    (
        [r"పాలమూరు", r"palamuru", r"\bprlis\b"],
        "పాలమూరు-రంగారెడ్డి ఎత్తిపోతల పథకం (PRLIS) ఏ నది వరద జలాలను ఎత్తిపోసేందుకు నిర్మించారు?",
        "కృష్ణా నది",
        "From which river does the Palamuru-Rangareddy Lift Irrigation Scheme (PRLIS) lift flood water?",
        "Krishna River",
    ),
    (
        [r"కాళేశ్వరం", r"kaleshwaram", r"మేడిగడ్డ", r"medigadda"],
        "కాళేశ్వరం ఎత్తిపోతల ప్రాజెక్టు (KLIP) ఏ నదిపై నిర్మించిన బహుళ-దశల ఎత్తిపోతల పథకం?",
        "గోదావరి నది",
        "On which river is the multi-stage Kaleshwaram Lift Irrigation Project (KLIP) built?",
        "Godavari River",
    ),
    (
        [r"పోలవరం", r"polavaram"],
        "ఆంధ్రప్రదేశ్ పునర్వ్యవస్థీకరణ చట్టం, 2014 కింద జాతీయ ప్రాజెక్టుగా ప్రకటించిన పోలవరం ప్రాజెక్టు ఏ నదిపై ఉంది?",
        "గోదావరి నది",
        "On which river is the Polavaram Irrigation Project (declared a National Project under the AP Reorganisation Act, 2014) located?",
        "Godavari River",
    ),
    (
        [r"కొలీజియం", r"collegium"],
        "సుప్రీంకోర్టు న్యాయమూర్తుల నియామకాలకు సిఫార్సు చేసే కొలీజియంలో ఎవరు ఉంటారు?",
        "భారత ప్రధాన న్యాయమూర్తి (CJI) మరియు నలుగురు సీనియర్ సుప్రీంకోర్టు న్యాయమూర్తులు",
        "Who comprises the Supreme Court Collegium that recommends judicial appointments?",
        "The Chief Justice of India (CJI) and the four senior-most Supreme Court judges",
    ),
    (
        [r"రాజ్యాంగ ధర్మాసనం", r"రాజ్యాంగ బెంచ్", r"constitution bench"],
        "రాజ్యాంగ వివరణతో కూడిన కేసులను విచారించే సుప్రీంకోర్టు రాజ్యాంగ ధర్మాసనంలో కనీసం ఎంత మంది న్యాయమూర్తులు ఉండాలి?",
        "కనీసం 5 మంది న్యాయమూర్తులు (ఆర్టికల్ 145(3))",
        "What is the minimum number of judges required on a Supreme Court Constitution Bench?",
        "At least 5 judges (under Article 145(3) of the Constitution)",
    ),
    (
        [r"ఎన్నికల కమిషనర్", r"election commissioner", r"election commission of india"],
        "ప్రధాన ఎన్నికల కమిషనర్ మరియు ఎన్నికల కమిషనర్ల నియామక ప్రక్రియను ఏ చట్టం నియంత్రిస్తుంది?",
        "ప్రధాన ఎన్నికల కమిషనర్ మరియు ఇతర ఎన్నికల కమిషనర్ల నియామక చట్టం, 2023",
        "Which law governs the appointment of the Chief Election Commissioner and Election Commissioners?",
        "Chief Election Commissioner and Other Election Commissioners (Appointment, Conditions of Service and Term of Office) Act, 2023",
    ),
    (
        [r"42వ సవరణ", r"42nd amendment", r"\bsecular\b", r"సెక్యులర్"],
        "భారత రాజ్యాంగ ప్రవేశికలో 'సోషలిస్ట్', 'సెక్యులర్', 'సమగ్రత' పదాలను ఏ రాజ్యాంగ సవరణ ద్వారా చేర్చారు?",
        "42వ రాజ్యాంగ సవరణ చట్టం, 1976",
        "Which constitutional amendment added the words 'Socialist', 'Secular', and 'Integrity' to the Preamble?",
        "42nd Constitutional Amendment Act, 1976",
    ),
    (
        [r"రెపో రేటు", r"repo rate"],
        "ద్రవ్యోల్బణాన్ని నియంత్రించేందుకు RBI రెపో రేటును పెంచినప్పుడు రుణ వడ్డీ రేట్లపై ఎలాంటి ప్రభావం ఉంటుంది?",
        "బ్యాంకుల రుణ వ్యయం పెరిగి గృహ, వాహన రుణాల వడ్డీ రేట్లు మరియు EMIలు పెరుగుతాయి",
        "How does an RBI repo rate hike to curb inflation affect commercial bank lending rates?",
        "Borrowing costs rise for banks, pushing up loan interest rates and EMIs",
    ),
    (
        [r"రామ్‌?సర్", r"\bramsar\b", r"చిత్తడి నేల"],
        "అంతర్జాతీయ ప్రాముఖ్యత గల చిత్తడి నేలల పరిరక్షణకు సంబంధించిన రామ్‌సర్ ఒప్పందం ఏ సంవత్సరంలో కుదిరింది?",
        "1971 (ఇరాన్‌లోని రామ్‌సర్ నగరంలో)",
        "In which year was the Ramsar Convention on Wetlands of International Importance signed?",
        "1971 (in Ramsar, Iran)",
    ),
    (
        [r"\bnavic\b", r"\bnvs-03\b", r"\bgslv\b"],
        "భారతదేశ స్వదేశీ ప్రాంతీయ ఉపగ్రహ నావిగేషన్ వ్యవస్థ (NavIC) ను ఏ అంతరిక్ష సంస్థ నిర్వహిస్తోంది?",
        "భారత అంతరిక్ష పరిశోధన సంస్థ (ISRO)",
        "Which agency operates India's regional navigation satellite system NavIC?",
        "Indian Space Research Organisation (ISRO)",
    ),
    (
        [r"\basat\b", r"మిషన్ శక్తి", r"mission shakti"],
        "తక్కువ భూకక్ష్యలోని ఉపగ్రహాన్ని క్షిపణితో కూల్చివేసే భారత యాంటీ-శాటిలైట్ పరీక్ష పేరు ఏమిటి?",
        "మిషన్ శక్తి (DRDO మరియు ISRO సంయుక్త సాంకేతికత)",
        "What is the name of India's anti-satellite (ASAT) missile test capability?",
        "Mission Shakti (developed by DRDO)",
    ),
    (
        [r"క్వాంటం", r"\bquantum\b"],
        "భారతదేశంలో క్వాంటం కంప్యూటింగ్, కమ్యూనికేషన్ పరిశోధనలను ప్రోత్సహించే కేంద్ర కార్యక్రమం ఏది?",
        "నేషనల్ క్వాంటం మిషన్ (NQM)",
        "Which national programme promotes quantum computing and communication R&D in India?",
        "National Quantum Mission (NQM)",
    ),
    (
        [r"బ్రిక్స్", r"\bbrics\b"],
        "బ్రిక్స్ (BRICS) కూటమిలోని ఐదు స్థాపక సభ్య దేశాలు ఏవి?",
        "బ్రెజిల్, రష్యా, భారత్, చైనా, దక్షిణాఫ్రికా",
        "Which five countries form the original BRICS grouping?",
        "Brazil, Russia, India, China, and South Africa",
    ),
    (
        [r"\bg20\b", r"జి20", r"జీ20"],
        "అంతర్జాతీయ ఆర్థిక సహకారానికి సంబంధించిన G20 కూటమిలో యూరోపియన్ యూనియన్‌తో పాటు ఏ ప్రాంతీయ కూటమి సభ్యత్వం పొందింది?",
        "ఆఫ్రికన్ యూనియన్ (AU)",
        "Alongside the European Union, which regional bloc is a permanent member of the G20?",
        "African Union (AU)",
    ),
    (
        [r"బాల్ పురస్కార్", r"బాల పురస్కార్", r"bal puraskar"],
        "వివిధ రంగాల్లో విశేష ప్రతిభ కనబరిచిన చిన్నారులకు ప్రధానమంత్రి రాష్ట్రీయ బాల్ పురస్కార్‌ను ఎవరు ప్రదానం చేస్తారు?",
        "భారత రాష్ట్రపతి (వీర్ బాల్ దివస్ సందర్భంగా)",
        "Who confers the Pradhan Mantri Rashtriya Bal Puraskar on young achievers?",
        "The President of India (on Veer Bal Diwas)",
    ),
    (
        [r"ఆసియా క్రీడలు", r"asian games"],
        "ఆసియా క్రీడలను (Asian Games) సాధారణంగా ఎన్ని సంవత్సరాలకు ఒకసారి నిర్వహిస్తారు?",
        "ప్రతి 4 సంవత్సరాలకు ఒకసారి",
        "How often are the Asian Games normally held?",
        "Once every 4 years",
    ),
]
import unicodedata
TELUGU_FIXES = [
    ("డీపీఆర్ను", "డీపీఆర్\u200cను"),
    ("జలశక్తిశాఖు", "జలశక్తి శాఖ"),
    ("జలశక్తిశాఖ", "జలశక్తి శాఖ"),
    ("గ్యాంగ్స్టర్స్", "గ్యాంగ్\u200cస్టర్స్"),
    ("ఫ్రేమ్వర్క్", "ఫ్రేమ్\u200cవర్క్"),
    ("స్ట్రీమ్లలో", "స్ట్రీమ్\u200cలలో"),
    ("కోడ్లు", "కోడ్\u200cలు"),
    ("రామ్సర్", "రామ్\u200cసర్"),
    ("గగన్యాన్", "గగన్\u200cయాన్"),
    ("ఎల్నినో", "ఎల్\u200cనినో"),
    ("బాల పురస్కార్", "బాల్ పురస్కార్"),
    ("ఖరగ్పూర్", "ఖరగ్\u200cపూర్"),
]
def normalize_telugu(text: str) -> str:
    t = unicodedata.normalize("NFC", str(text or ""))
    t = re.sub(r"[ \t]+", " ", t).strip()
    t = re.sub(r"([\u0c15-\u0c39\u0c4d])\s+([\u0c01-\u0c03\u0c3e-\u0c4d\u0c55-\u0c56])", r"\1\2", t)
    t = t.replace("\u200c\u200c", "\u200c")
    for w, r in TELUGU_FIXES:
        t = t.replace(w, r)
    return t

def clean_title(text: str) -> str:
    t = BIT_PREFIX_RE.sub("", str(text or "").strip())
    t = re.sub(r"^[A-Za-z][A-Za-z0-9\s:&'-]{1,28}\s*\|\s*", "", t).strip()
    return normalize_telugu(t)


def is_handwritten_qa(q_text: str, a_text: str) -> bool:
    q = str(q_text or "").strip()
    a = str(a_text or "").strip()
    if not q or not a:
        return False
    return not GENERIC_QA_RE.search(f"{q} {a}")


def extract_source(item: dict) -> str:
    if item.get("source"):
        return str(item["source"]).strip()
    for key in ("summary_en", "summary_te", "summary"):
        val = str(item.get(key) or "").strip()
        val = re.sub(r"^(?:మూలం|Source)\s*:\s*", "", val, flags=re.IGNORECASE).strip()
        if val:
            return val
    return "PIB"


def make_exam_qa(category: str, probe: str, source: str) -> tuple[str, str, str, str]:
    low = probe.lower()
    cat_en = CAT_EN.get(category, "Current Affairs")

    for patterns, q_te, a_te, q_en, a_en in TOPIC_RULES:
        if any(re.search(pat, low, flags=re.IGNORECASE) for pat in patterns):
            return q_te, f"{a_te} (మూలం: {source})", q_en, f"{a_en} (Source: {source})"

    if re.search(r"హైకోర్టు|\bhigh court\b", low, flags=re.IGNORECASE):
        return (
            "రాజ్యాంగంలోని ఏ ఆర్టికల్ కింద రాష్ట్ర హైకోర్టులకు రిట్‌లు జారీ చేసే అధికారం ఉంటుంది?",
            f"ఆర్టికల్ 226 (మూలం: {source})",
            "Under which Article of the Constitution do High Courts issue writs?",
            f"Article 226 (Source: {source})",
        )

    if re.search(r"niti aayog|నీతి ఆయోగ్", low, flags=re.IGNORECASE):
        return (
            "భారత ప్రభుత్వ విధాన రూపకల్పన సంస్థ అయిన నీతి ఆయోగ్‌కు ఎక్స్-అఫీషియో చైర్‌పర్సన్ ఎవరు?",
            f"భారత ప్రధానమంత్రి (మూలం: {source})",
            "Who serves as the ex-officio Chairperson of NITI Aayog?",
            f"The Prime Minister of India (Source: {source})",
        )

    return (
        f"{source} కథనం ప్రకారం ఇటీవల నమోదైన ప్రధాన పరిణామం ఏమిటి?",
        f"{category} పరీక్షా అంశం (మూలం: {source})",
        f"What key development was reported by {source}?",
        f"{cat_en} exam note (Source: {source})",
    )


def load_items() -> list[dict]:
    raw = FEED_PATH.read_text(encoding="utf-8-sig")
    items, _ = json.JSONDecoder().raw_decode(raw[raw.index("["):])
    for jf in sorted(BASE_DIR.glob("*.json")):
        try:
            data = json.loads(jf.read_text(encoding="utf-8-sig"))
            if isinstance(data, dict) and isinstance(data.get("customNews"), list):
                items.extend(data["customNews"])
        except (OSError, json.JSONDecodeError):
            continue
    return items


def topic_key(date_iso: str, probe: str) -> str:
    low = probe.lower()
    for tag in ("nh-65", "apredc", "irts", "ebola", "bal puraskar", "ramsar", "shanti"):
        if tag in low:
            return f"{date_iso}_{tag}"
    if "drdo" in low and ("deep dive" in low or "deep-dive" in low):
        return f"{date_iso}_drdo_auv_deep_dive"
    return " ".join(re.sub(r"[^a-z0-9\u0c00-\u0c7f\s]", " ", low).split()[:7])
def main() -> None:
    items = load_items()
    merged: dict[str, dict] = {}

    for it in items:
        if not isinstance(it, dict):
            continue
        lang = str(it.get("lang") or "").lower()
        raw_te = str(it.get("title_te") or (it.get("title") if lang == "te" else "") or "").strip()
        raw_en = str(it.get("title_en") or (it.get("title") if lang == "en" else "") or "").strip()
        fallback = str(it.get("title") or "").strip()
        probe = f"{raw_te} {raw_en} {fallback}"
        if BLOCKED_RE.search(probe):
            continue

        t_te = clean_title(raw_te)
        t_en = clean_title(raw_en)
        date_raw = str(it.get("date") or "").strip()
        date_iso = DATE_MAP.get(date_raw, date_raw)
        key = topic_key(date_iso, probe)
        if not key:
            continue

        in_q = str(it.get("examQ") or "").strip()
        in_a = str(it.get("examA") or "").strip()
        in_q_en = str(it.get("examQEn") or "").strip()
        in_a_en = str(it.get("examAEn") or "").strip()

        if lang == "en" and in_q and not in_q_en and re.search(r"[A-Za-z]", in_q):
            in_q_en, in_a_en = in_q, in_a
            in_q, in_a = "", ""

        if key in merged:
            rec = merged[key]
            if t_te and not rec.get("title_te"):
                rec["title_te"] = t_te
            if t_en and not rec.get("title_en"):
                rec["title_en"] = t_en
            if is_handwritten_qa(in_q, in_a):
                rec["examQ"], rec["examA"] = in_q, in_a
            if is_handwritten_qa(in_q_en, in_a_en):
                rec["examQEn"], rec["examAEn"] = in_q_en, in_a_en
            continue

        raw_cat = str(it.get("category") or "జాతీయం").strip()
        cat_te = SLUG_TO_TE.get(raw_cat.lower(), raw_cat)
        for pat, target in CATEGORY_FIXES:
            if re.search(pat, probe, flags=re.IGNORECASE):
                cat_te = target
                break

        src = extract_source(it)
        gen_q_te, gen_a_te, gen_q_en, gen_a_en = make_exam_qa(cat_te, probe, src)

        rec = dict(it)
        rec["date"] = date_iso
        rec["category"] = cat_te
        rec["source"] = src
        if t_te:
            rec["title_te"] = t_te
        if t_en:
            rec["title_en"] = t_en
        if "title" in rec:
            rec["title"] = t_te or t_en or clean_title(fallback)

        if is_handwritten_qa(in_q, in_a):
            rec["examQ"], rec["examA"] = in_q, in_a
        else:
            rec["examQ"], rec["examA"] = gen_q_te, gen_a_te

        if is_handwritten_qa(in_q_en, in_a_en):
            rec["examQEn"], rec["examAEn"] = in_q_en, in_a_en
        else:
            rec["examQEn"], rec["examAEn"] = gen_q_en, gen_a_en

        for te_field in ("title", "title_te", "summary", "summary_te", "examQ", "examA"):
            if rec.get(te_field):
                rec[te_field] = normalize_telugu(rec[te_field])
        merged[key] = rec

    out = sorted(merged.values(), key=lambda x: str(x.get("date") or ""), reverse=True)
    FEED_PATH.write_text(
        "window.LOCAL_DAILY_NEWS = " + json.dumps(out, ensure_ascii=False, indent=2) + ";\n",
        encoding="utf-8",
    )
    print(f"Synced & cleaned daily-feed.js: {len(items)} -> {len(out)} items")


if __name__ == "__main__":
    main()


