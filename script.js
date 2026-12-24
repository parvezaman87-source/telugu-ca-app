var BADGE_EN_MAP = {
  "\u0C24\u0C46\u0C32\u0C02\u0C17\u0C3E\u0C23": "Telangana",
  "\u0C06\u0C02\u0C27\u0C4D\u0C30\u0C2A\u0C4D\u0C30\u0C26\u0C47\u0C36\u0C4D": "Andhra Pradesh",
  "\u0C1C\u0C3E\u0C24\u0C40\u0C2F\u0C02": "National",
  "\u0C05\u0C02\u0C24\u0C30\u0C4D\u0C1C\u0C3E\u0C24\u0C40\u0C2F\u0C02": "International",
  "\u0C38\u0C48\u0C28\u0C4D\u0C38\u0C4D & \u0C1F\u0C46\u0C15\u0C4D": "Science & Tech",
  "\u0C06\u0C30\u0C4D\u0C25\u0C3F\u0C15\u0C02": "Economy",
  "\u0C15\u0C4D\u0C30\u0C40\u0C21\u0C32\u0C41": "Sports",
  "\u0C05\u0C35\u0C3E\u0C30\u0C4D\u0C21\u0C41\u0C32\u0C41": "Awards"
};
const EXAM_BLOCK_WORDS = [
  "fertilizer jihad", "jihad", "sparks fears", "vanished", "ailments", "slams", 
  "సీజ్", "కేసు", "ఢీకొట్టిన", "ప్రమాదం", "రోడ్డు ప్రమాదం", "హత్య",
  "ఆత్మహత్య", "దొంగతనం", "అరెస్ట్", "దాడి", "ఘర్షణ", "మృతి",
  "గాయాలు", "పోలీసుల అదుపులో", "సినిమా", "హీరో", "హీరోయిన్", "ట్రైలర్",
  "రాశిఫలాలు", "వాస్తు", "బంగారం ధర", "వెండి ధర",
  "accident", "seized", "murder", "suicide", "theft", "robbery",
  "arrested", "clash", "injured", "killed", "box office", "trailer",
  "horoscope", "gold rate", "silver rate", "viral video", "crime"
];

const EXAM_ALLOW_WORDS = [
  "పథకం", "బిల్లు", "చట్టం", "సవరణ", "రాజ్యాంగం", "సుప్రీంకోర్టు", "హైకోర్టు",
  "కమిటీ", "కమిషన్", "నివేదిక", "సూచీ", "ర్యాంక్", "అవార్డు", "పురస్కారం",
  "నోబెల్", "పద్మ", "భారతరత్న", "నియామకం", "గవర్నర్", "చైర్మన్",
  "సదస్సు", "ఒప్పందం", "ఎంఓయూ", "ఇస్రో", "డీఆర్డీఓ", "ఉపగ్రహం", "క్షిపణి",
  "బడ్జెట్", "ఆర్థిక సర్వే", "ఆర్బీఐ", "జీడీపీ", "ద్రవ్యోల్బణం", "పన్ను",
  "రైల్వే", "మెట్రో", "జాతీయ రహదారి", "ప్రాజెక్టు", "సాగునీటి", "విద్యుత్",
  "జాతీయ ఉద్యానవనం", "అభయారణ్యం", "పులుల", "పర్యావరణం", "వాతావరణ",
  "సైనిక విన్యాసాలు", "క్రీడలు", "ఒలింపిక్స్", "ఆసియా క్రీడలు", "ప్రపంచకప్",
  "జనాభా", "విద్యా విధానం", "డిజిటల్ ఇండియా", "తెలంగాణ ప్రభుత్వం", "ఏపీ ప్రభుత్వం",
  "కేంద్ర కేబినెట్", "మంత్రివర్గం", "పార్లమెంట్", "అసెంబ్లీ",
  "నోటిఫికేషన్", "క్వాంటం", "పోలీస్ డ్యూటీ మీట్", "శాంతి బహుమతి", "సెబీ",
  "వినియోగదారుల", "శక్తి", "బ్రిక్స్", "జీ20",
  "scheme", "yojana", "bill", "act", "amendment", "constitution",
  "supreme court", "high court", "committee", "commission", "report",
  "index", "ranking", "award", "prize", "padma", "nobel", "appointed",
  "governor", "chief justice", "summit", "mou", "treaty", "isro", "drdo",
  "satellite", "missile", "budget", "economic survey", "rbi", "repo rate",
  "gdp", "inflation", "gst", "railway", "vande bharat", "corridor",
  "project", "irrigation", "national park", "wildlife", "ramsar",
  "tiger reserve", "climate", "cop", "military exercise", "olympics",
  "asian games", "world cup", "cabinet", "parliament", "assembly",
  "policy", "mission", "portal", "census", "gi tag", "unesco",
  "sebi", "fpi", "shakti", "quantum", "consumer rights", "g20", "brics", "tgpsc", "appsc",  
  "policy", "mission", "portal", "census", "gi tag", "unesco",
  "sebi", "fpi", "shakti", "quantum", "consumer rights", "g20", "brics", "tgpsc", "appsc",
  "indira gandhi", "peace", "parliament", "immigration", "oci",
  "foreigners", "ministry", "government", "india", "indian", "navy",
  "army", "air force", "defence", "defense", "research", "technology",
  "ai", "digital", "education", "health", "environment", "energy",
  "economy", "bank", "finance", "trade", "export", "import", "infrastructure"
];



function isExamOnlyItem(item) {
  var rawTitle = String((item && item.title) || "");
  var headlineOnly = rawTitle.replace(/^(?:[^:]{2,35}:\s*)+/, "").trim();
  var text = headlineOnly.toLowerCase();
  if (!text) return false;
  if (EXAM_BLOCK_WORDS.some(function (w) { return text.indexOf(w.toLowerCase()) >= 0; })) {
    return false;
  }
  return EXAM_ALLOW_WORDS.some(function (w) { return text.indexOf(w.toLowerCase()) >= 0; });
}

var ALL_PAPERS = [
  ["all", "అన్ని పత్రికలు", "All Papers"],
  ["eenadu", "Eenadu", "Eenadu"],
  ["sakshi", "Sakshi", "Sakshi"],
  ["andhrajyothy", "AndhraJyothy", "AndhraJyothy"],
  ["namasthe", "Namasthe Telangana", "Namasthe Telangana"],
  ["v6", "V6 Velugu", "V6 Velugu"],
  ["hindu", "The Hindu", "The Hindu"],
  ["indian express", "Indian Express", "Indian Express"],
  ["mint", "Mint", "Mint"],
  ["pib", "PIB", "PIB"],
  ["business standard", "Business Standard", "Business Standard"]
];



  

var ALLOWED_PAPER_KEYS = [
  "eenadu", "sakshi", "andhrajyothy", "namasthe", "v6",
  "hindu", "indian express", "mint", "pib", "business standard"
];

var VALID_CATS = ["తెలంగాణ", "ఆంధ్రప్రదేశ్", "జాతీయం", "అంతర్జాతీయం", "సైన్స్ & టెక్", "ఆర్థికం", "క్రీడలు", "అవార్డులు"];
var EXAM_QA_ONLY = [
  {
    id: 2026122486,
    lang: "te",
    category: "\u0C15\u0C4D\u0C30\u0C40\u0C21\u0C32\u0C41",
    date: "24 \u0C21\u0C3F\u0C38\u0C46\u0C02\u0C2C\u0C30\u0C4D 2026",
    title: "RRB / SSC Bit: \u0C15\u0C4D\u0C30\u0C40\u0C21\u0C32\u0C41 - U-19 \u0C2E\u0C39\u0C3F\u0C33\u0C32 T20 \u0C06\u0C38\u0C3F\u0C2F\u0C3E \u0C15\u0C2A\u0C4D \u0C35\u0C3F\u0C1C\u0C47\u0C24 \u0C2D\u0C3E\u0C30\u0C24\u0C4D",
    summary: "\u0C2E\u0C42\u0C32\u0C02: Eenadu",
    examQ: "U-19 \u0C2E\u0C39\u0C3F\u0C33\u0C32 T20 \u0C06\u0C38\u0C3F\u0C2F\u0C3E \u0C15\u0C2A\u0C4D \u0C2B\u0C48\u0C28\u0C32\u0C4D\u200C\u0C32\u0C4B \u0C2D\u0C3E\u0C30\u0C24\u0C4D \u0C0F \u0C1C\u0C1F\u0C4D\u0C1F\u0C41\u0C28\u0C41 \u0C13\u0C21\u0C3F\u0C02\u0C1A\u0C3F \u0C1F\u0C48\u0C1F\u0C3F\u0C32\u0C4D \u0C17\u0C46\u0C32\u0C41\u0C1A\u0C41\u0C15\u0C41\u0C02\u0C26\u0C3F?",
    examA: "\u0C36\u0C4D\u0C30\u0C40\u0C32\u0C02\u0C15"
  },
  {
    id: 2026122484,
    lang: "en",
    category: "\u0C38\u0C48\u0C28\u0C4D\u0C38\u0C4D & \u0C1F\u0C46\u0C15\u0C4D",
    date: "24 December 2026",
    title: "ISRO / RRB Bit: ISRO and DRDO quantum satellite mission technology report",
    summary: "Source: PIB",
    examQ: "Which Indian space agency leads the Gaganyaan human spaceflight mission?",
    examA: "Indian Space Research Organisation (ISRO)"
  },
  {
    id: 2026122485,
    lang: "en",
    category: "\u0C05\u0C02\u0C24\u0C30\u0C4D\u0C1C\u0C3E\u0C24\u0C40\u0C2F\u0C02",
    date: "24 December 2026",
    title: "UPSC / SSC Bit: India BRICS and G20 summit treaty policy index report",
    summary: "Source: The Hindu",
    examQ: "Which country holds the BRICS presidency in 2027 after India?",
    examA: "China"
  },
  {
    id: 2026122481,
    lang: "en",
    category: "\u0C06\u0C30\u0C4D\u0C25\u0C3F\u0C15\u0C02",
    date: "24 December 2026",
    title: "UPSC / SSC Bit: RBI budget policy update on Treasury bills and GST inflation report",
    summary: "Source: Business Standard",
    examQ: "Which institution conducts auctions for 182-day and 364-day Treasury bills in India?",
    examA: "Reserve Bank of India (RBI)"
  },
  {
    id: 2026122482,
    lang: "en",
    category: "\u0C15\u0C4D\u0C30\u0C40\u0C21\u0C32\u0C41",
    date: "24 December 2026",
    title: "RRB / SSC Bit: India wins U-19 Women T20 Asia Cup world cup qualifier report",
    summary: "Source: The Hindu",
    examQ: "Which team did India defeat in the final to win the U-19 Women T20 Asia Cup?",
    examA: "Sri Lanka"
  },
  {
    id: 2026122483,
    lang: "en",
    category: "\u0C05\u0C35\u0C3E\u0C30\u0C4D\u0C21\u0C41\u0C32\u0C41",
    date: "24 December 2026",
    title: "UPSC / SSC Bit: Azim Premji receives Indira Gandhi Peace prize award 2026",
    summary: "Source: The Hindu",
    examQ: "Who received the Indira Gandhi Prize for Peace 2026?",
    examA: "Azim Premji"
  },
  {
    id: 2026122401,
    lang: "te",
    category: "జాతీయం",
    date: "24 డిసెంబర్ 2026",
    title: "UPSC / SSC Bit: జాతీయ వినియోగదారుల హక్కుల దినోత్సవం (డిసెంబర్ 24)",
    summary: "మూలం: PIB",
    examQ: "భారతదేశంలో ప్రతి సంవత్సరం జాతీయ వినియోగదారుల హక్కుల దినోత్సవం ఏ తేదీన జరుపుకుంటారు?",
    examA: "డిసెంబర్ 24 (వినియోగదారుల రక్షణ చట్టం 1986 ఆమోదం పొందిన రోజు)"
  },
  {
    id: 2026122402,
    lang: "en",
    category: "జాతీయం",
    date: "24 December 2026",
    title: "UPSC / SSC Bit: National Consumer Rights Day observed on December 24",
    summary: "Source: PIB",
    examQ: "On which date is National Consumer Rights Day observed in India every year?",
    examA: "December 24 (marking the enactment of the Consumer Protection Act, 1986)"
  },
  {
    id: 2026122391,
    lang: "te",
    category: "అవార్డులు",
    date: "23 డిసెంబర్ 2026",
    title: "UPSC / SSC Bit: అజీమ్ ప్రేమ్‌జీకి 2026 ఇందిరా గాంధీ శాంతి బహుమతి",
    summary: "మూలం: The Hindu",
    examQ: "2026 సంవత్సరానికి ఇందిరా గాంధీ శాంతి బహుమతి అందుకున్న ప్రముఖుడు ఎవరు?",
    examA: "అజీమ్ ప్రేమ్‌జీ (Azim Premji)"
  },
  {
    id: 2026122392,
    lang: "te",
    category: "ఆర్థికం",
    date: "23 డిసెంబర్ 2026",
    title: "UPSC / SSC Bit: అదనపు FPI వెల్లడింపుల రద్దు, SME లిస్టింగ్ సంస్కరణలకు సెబీ ఆమోదం",
    summary: "మూలం: Business Standard",
    examQ: "అదనపు FPI వెల్లడింపులను రద్దు చేయడంతో పాటు SME లిస్టింగ్ సంస్కరణలకు ఆమోదం తెలిపిన సంస్థ ఏది?",
    examA: "సెబీ (SEBI)"
  },
  {
    id: 2026122201,
    lang: "te",
    category: "తెలంగాణ",
    date: "22 డిసెంబర్ 2026",
    title: "TGPSC / SI Bit: TGPSC 235 టెక్నికల్ పోస్టుల భర్తీకి నోటిఫికేషన్",
    summary: "మూలం: V6 Velugu",
    examQ: "ఇటీవల TGPSC విడుదల చేసిన నోటిఫికేషన్ ద్వారా ఎన్ని టెక్నికల్ పోస్టులను భర్తీ చేయనున్నారు?",
    examA: "235 టెక్నికల్ పోస్టులు"
  },
  {
    id: 2026122202,
    lang: "te",
    category: "ఆంధ్రప్రదేశ్",
    date: "22 డిసెంబర్ 2026",
    title: "APPSC Bit: అమరావతిలో క్వాంటం వ్యాలీ అభివృద్ధికి ప్రత్యేక టాస్క్‌ఫోర్స్",
    summary: "మూలం: Eenadu",
    examQ: "అమరావతిని క్వాంటం కంప్యూటింగ్ కేంద్రంగా తీర్చిదిద్దేందుకు ఏర్పాటు చేసిన టాస్క్‌ఫోర్స్ లక్ష్యం ఏమిటి?",
    examA: "అమరావతి క్వాంటం వ్యాలీ అభివృద్ధి"
  }
];

var quizData = [
  {
    id: 20261224915,
    category: "\u0C38\u0C48\u0C28\u0C4D\u0C38\u0C4D & \u0C1F\u0C46\u0C15\u0C4D",
    q: "RRB / SSC: \u0C2D\u0C3E\u0C30\u0C24 \u0C28\u0C4C\u0C15\u0C3E\u0C26\u0C33\u0C02 \u0C15\u0C4B\u0C38\u0C02 \u0C30\u0C46\u0C02\u0C21\u0C41 \u0C36\u0C15\u0C4D\u0C24\u0C3F \u0C0E\u0C32\u0C15\u0C4D\u0C1F\u0C4D\u0C30\u0C3E\u0C28\u0C3F\u0C15\u0C4D \u0C35\u0C3E\u0C30\u0C4D\u200C\u0C2B\u0C47\u0C30\u0C4D \u0C35\u0C4D\u0C2F\u0C35\u0C38\u0C4D\u0C25\u0C32 \u0C38\u0C30\u0C2B\u0C30\u0C3E\u0C15\u0C41 \u0C30\u0C15\u0C4D\u0C37\u0C23 \u0C2E\u0C02\u0C24\u0C4D\u0C30\u0C3F\u0C24\u0C4D\u0C35 \u0C36\u0C3E\u0C16 \u0C0F \u0C38\u0C02\u0C38\u0C4D\u0C25\u0C24\u0C4B \u0C12\u0C2A\u0C4D\u0C2A\u0C02\u0C26\u0C02 \u0C1A\u0C47\u0C38\u0C41\u0C15\u0C41\u0C02\u0C26\u0C3F?",
    options: ["HAL", "BEL", "BHEL", "ECIL"],
    answer: 1,
    explanation: "\u0C30\u0C46\u0C02\u0C21\u0C41 \u0C36\u0C15\u0C4D\u0C24\u0C3F \u0C0E\u0C32\u0C15\u0C4D\u0C1F\u0C4D\u0C30\u0C3E\u0C28\u0C3F\u0C15\u0C4D \u0C35\u0C3E\u0C30\u0C4D\u200C\u0C2B\u0C47\u0C30\u0C4D \u0C35\u0C4D\u0C2F\u0C35\u0C38\u0C4D\u0C25\u0C32 \u0C38\u0C30\u0C2B\u0C30\u0C3E\u0C15\u0C41 BEL (\u0C2D\u0C3E\u0C30\u0C24\u0C4D \u0C0E\u0C32\u0C15\u0C4D\u0C1F\u0C4D\u0C30\u0C3E\u0C28\u0C3F\u0C15\u0C4D\u0C38\u0C4D \u0C32\u0C3F\u0C2E\u0C3F\u0C1F\u0C46\u0C21\u0C4D)\u0C24\u0C4B \u0C30\u0C42. 440 \u0C15\u0C4B\u0C1F\u0C4D\u0C32 \u0C12\u0C2A\u0C4D\u0C2A\u0C02\u0C26\u0C02 \u0C1C\u0C30\u0C3F\u0C17\u0C3F\u0C02\u0C26\u0C3F."
  },
  {
    id: 20261224916,
    category: "\u0C24\u0C46\u0C32\u0C02\u0C17\u0C3E\u0C23",
    q: "DSC / TGPSC: 70\u0C35 \u0C06\u0C32\u0C4D \u0C07\u0C02\u0C21\u0C3F\u0C2F\u0C3E \u0C2A\u0C4B\u0C32\u0C40\u0C38\u0C4D \u0C21\u0C4D\u0C2F\u0C42\u0C1F\u0C40 \u0C2E\u0C40\u0C1F\u0C4D\u200C\u0C32\u0C4B \u0C13\u0C35\u0C30\u0C3E\u0C32\u0C4D \u0C1B\u0C3E\u0C02\u0C2A\u0C3F\u0C2F\u0C28\u0C4D\u200C\u0C37\u0C3F\u0C2A\u0C4D \u0C17\u0C46\u0C32\u0C41\u0C1A\u0C41\u0C15\u0C41\u0C28\u0C4D\u0C28 \u0C30\u0C3E\u0C37\u0C4D\u0C1F\u0C4D\u0C30 \u0C2A\u0C4B\u0C32\u0C40\u0C38\u0C41 \u0C35\u0C3F\u0C2D\u0C3E\u0C17\u0C02 \u0C0F\u0C26\u0C3F?",
    options: ["\u0C2E\u0C39\u0C3E\u0C30\u0C3E\u0C37\u0C4D\u0C1F\u0C4D\u0C30 \u0C2A\u0C4B\u0C32\u0C40\u0C38\u0C4D", "\u0C24\u0C46\u0C32\u0C02\u0C17\u0C3E\u0C23 \u0C2A\u0C4B\u0C32\u0C40\u0C38\u0C4D", "\u0C06\u0C02\u0C27\u0C4D\u0C30\u0C2A\u0C4D\u0C30\u0C26\u0C47\u0C36\u0C4D \u0C2A\u0C4B\u0C32\u0C40\u0C38\u0C4D", "\u0C15\u0C30\u0C4D\u0C23\u0C3E\u0C1F\u0C15 \u0C2A\u0C4B\u0C32\u0C40\u0C38\u0C4D"],
    answer: 1,
    explanation: "\u0C2E\u0C41\u0C02\u0C2C\u0C48\u0C32\u0C4B \u0C1C\u0C30\u0C3F\u0C17\u0C3F\u0C28 70\u0C35 \u0C06\u0C32\u0C4D \u0C07\u0C02\u0C21\u0C3F\u0C2F\u0C3E \u0C2A\u0C4B\u0C32\u0C40\u0C38\u0C4D \u0C21\u0C4D\u0C2F\u0C42\u0C1F\u0C40 \u0C2E\u0C40\u0C1F\u0C4D\u200C\u0C32\u0C4B \u0C24\u0C46\u0C32\u0C02\u0C17\u0C3E\u0C23 \u0C2A\u0C4B\u0C32\u0C40\u0C38\u0C4D \u0C13\u0C35\u0C30\u0C3E\u0C32\u0C4D \u0C1B\u0C3E\u0C02\u0C2A\u0C3F\u0C2F\u0C28\u0C4D\u200C\u0C37\u0C3F\u0C2A\u0C4D \u0C38\u0C3E\u0C27\u0C3F\u0C02\u0C1A\u0C3F\u0C02\u0C26\u0C3F."
  },
  {
    id: 20261224917,
    category: "\u0C06\u0C30\u0C4D\u0C25\u0C3F\u0C15\u0C02",
    q: "RRB / DSC: \u0C2D\u0C3E\u0C30\u0C24\u0C26\u0C47\u0C36\u0C02\u0C32\u0C4B 182 \u0C30\u0C4B\u0C1C\u0C41\u0C32\u0C41 \u0C2E\u0C30\u0C3F\u0C2F\u0C41 364 \u0C30\u0C4B\u0C1C\u0C41\u0C32 \u0C1F\u0C4D\u0C30\u0C46\u0C1C\u0C30\u0C40 \u0C2C\u0C3F\u0C32\u0C4D\u0C32\u0C41\u0C32 \u0C35\u0C47\u0C32\u0C3E\u0C28\u0C4D\u0C28\u0C3F \u0C0F \u0C38\u0C02\u0C38\u0C4D\u0C25 \u0C28\u0C3F\u0C30\u0C4D\u0C35\u0C39\u0C3F\u0C38\u0C4D\u0C24\u0C41\u0C02\u0C26\u0C3F?",
    options: ["\u0C38\u0C46\u0C2C\u0C40 (SEBI)", "\u0C06\u0C30\u0C4D\u0C2C\u0C40\u0C10 (RBI)", "\u0C28\u0C2C\u0C3E\u0C30\u0C4D\u0C21\u0C4D (NABARD)", "\u0C28\u0C40\u0C24\u0C3F \u0C06\u0C2F\u0C4B\u0C17\u0C4D"],
    answer: 1,
    explanation: "\u0C2D\u0C3E\u0C30\u0C24 \u0C2A\u0C4D\u0C30\u0C2D\u0C41\u0C24\u0C4D\u0C35\u0C02 \u0C24\u0C30\u0C2B\u0C41\u0C28 \u0C1F\u0C4D\u0C30\u0C46\u0C1C\u0C30\u0C40 \u0C2C\u0C3F\u0C32\u0C4D\u0C32\u0C41\u0C32 \u0C35\u0C47\u0C32\u0C3E\u0C28\u0C4D\u0C28\u0C3F \u0C06\u0C30\u0C4D\u0C2C\u0C40\u0C10 (RBI) \u0C28\u0C3F\u0C30\u0C4D\u0C35\u0C39\u0C3F\u0C38\u0C4D\u0C24\u0C41\u0C02\u0C26\u0C3F."
  },
  {
    id: 20261224918,
    category: "\u0C1C\u0C3E\u0C24\u0C40\u0C2F\u0C02",
    q: "DSC / RRB: \u0C35\u0C3F\u0C28\u0C3F\u0C2F\u0C4B\u0C17\u0C26\u0C3E\u0C30\u0C41\u0C32 \u0C30\u0C15\u0C4D\u0C37\u0C23 \u0C1A\u0C1F\u0C4D\u0C1F\u0C02, 1986 \u0C06\u0C2E\u0C4B\u0C26\u0C02 \u0C2A\u0C4A\u0C02\u0C26\u0C3F\u0C28 \u0C38\u0C02\u0C26\u0C30\u0C4D\u0C2D\u0C02\u0C17\u0C3E \u0C1C\u0C3E\u0C24\u0C40\u0C2F \u0C35\u0C3F\u0C28\u0C3F\u0C2F\u0C4B\u0C17\u0C26\u0C3E\u0C30\u0C41\u0C32 \u0C39\u0C15\u0C4D\u0C15\u0C41\u0C32 \u0C26\u0C3F\u0C28\u0C4B\u0C24\u0C4D\u0C38\u0C35\u0C02 \u0C0E\u0C2A\u0C4D\u0C2A\u0C41\u0C21\u0C41 \u0C1C\u0C30\u0C41\u0C2A\u0C41\u0C15\u0C41\u0C02\u0C1F\u0C3E\u0C30\u0C41?",
    options: ["\u0C28\u0C35\u0C02\u0C2C\u0C30\u0C4D 14", "\u0C21\u0C3F\u0C38\u0C46\u0C02\u0C2C\u0C30\u0C4D 10", "\u0C21\u0C3F\u0C38\u0C46\u0C02\u0C2C\u0C30\u0C4D 24", "\u0C1C\u0C28\u0C35\u0C30\u0C3F 25"],
    answer: 2,
    explanation: "1986 \u0C35\u0C3F\u0C28\u0C3F\u0C2F\u0C4B\u0C17\u0C26\u0C3E\u0C30\u0C41\u0C32 \u0C30\u0C15\u0C4D\u0C37\u0C23 \u0C1A\u0C1F\u0C4D\u0C1F\u0C3E\u0C28\u0C3F\u0C15\u0C3F \u0C21\u0C3F\u0C38\u0C46\u0C02\u0C2C\u0C30\u0C4D 24\u0C28 \u0C30\u0C3E\u0C37\u0C4D\u0C1F\u0C4D\u0C30\u0C2A\u0C24\u0C3F \u0C06\u0C2E\u0C4B\u0C26\u0C02 \u0C32\u0C2D\u0C3F\u0C02\u0C1A\u0C3F\u0C02\u0C26\u0C3F."
  },
  {
    id: 20261224901,
    category: "జాతీయం",
    q: "భారతదేశంలో జాతీయ వినియోగదారుల హక్కుల దినోత్సవం ప్రతి ఏటా ఏ తేదీన జరుపుకుంటారు?",
    options: ["డిసెంబర్ 10", "డిసెంబర్ 22", "డిసెంబర్ 24", "డిసెంబర్ 25"],
    answer: 2,
    explanation: "1986 వినియోగదారుల రక్షణ చట్టానికి ఆమోదం లభించిన డిసెంబర్ 24న జరుపుకుంటారు."
  },
  {
    id: 20261223901,
    category: "అవార్డులు",
    q: "2026 సంవత్సరానికి ఇందిరా గాంధీ శాంతి బహుమతి అందుకున్న ప్రముఖుడు ఎవరు?",
    options: ["రతన్ టాటా", "అజీమ్ ప్రేమ్‌జీ", "నారాయణ మూర్తి", "సుధా మూర్తి"],
    answer: 1,
    explanation: "The Hindu (23 డిసెంబర్ 2026) ప్రకారం 2026 ఇందిరా గాంధీ శాంతి బహుమతి అజీమ్ ప్రేమ్‌జీకి లభించింది."
  }
];

var appLang = "te";
var customNews = [];
var customQuiz = [];
var bookmarks = [];
var isDark = false;
var fontScale = 1;
var activeTab = "news";
var activeDateFilter = "all";
var activeCategory = "అన్నీ";
var activePaper = "all";
var answered = {};
var score = 0;

try {
  if (localStorage.getItem("te_ca_lang") === "en") appLang = "en";
  customNews = JSON.parse(localStorage.getItem("te_ca_custom_news") || "[]");
  customQuiz = JSON.parse(localStorage.getItem("te_ca_custom_quiz") || "[]");
try {
  if (localStorage.getItem("te_ca_quiz_purged_v1") !== "1") {
    localStorage.removeItem("te_ca_custom_quiz");
    localStorage.setItem("te_ca_quiz_purged_v1", "1");
    customQuiz = [];
  }
} catch (e) {}
  bookmarks = JSON.parse(localStorage.getItem("te_ca_bookmarks") || "[]");
  isDark = localStorage.getItem("te_ca_dark") === "1";
  var s = parseFloat(localStorage.getItem("te_ca_font_scale"));
  if (!isNaN(s)) fontScale = Math.min(1.4, Math.max(0.85, s));
} catch (e) {}

function getDateByOffset(offset, lang) {
  var monthsTe = ["జనవరి", "ఫిబ్రవరి", "మార్చి", "ఏప్రిల్", "మే", "జూన్", "జూలై", "ఆగస్టు", "సెప్టెంబర్", "అక్టోబర్", "నవంబర్", "డిసెంబర్"];
  var monthsEn = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  var d = new Date();
  d.setDate(d.getDate() + offset);
  var months = lang === "en" ? monthsEn : monthsTe;
  return d.getDate() + " " + months[d.getMonth()] + " " + d.getFullYear();
}

function normalizeDateText(t) {
  return String(t || "").replace(/,/g, "").replace(/\s+/g, " ").trim();
}

function matchesDateOffset(itemDate, offset) {
  var d = normalizeDateText(itemDate);
  return d === getDateByOffset(offset, "te") || d === getDateByOffset(offset, "en");
}

function autoFixCategory(item) {
  var t = ((item.title || "") + " " + (item.summary || "")).toLowerCase();
  if (/tgpsc|తెలంగాణ|హైదరాబాద్|telangana|hyderabad/.test(t)) return "తెలంగాణ";
  if (/appsc|ఆంధ్రప్రదేశ్|అమరావతి|andhra|amaravati/.test(t)) return "ఆంధ్రప్రదేశ్";
  if (item && VALID_CATS.indexOf(item.category) >= 0) return item.category;
  if (/brics|బ్రిక్స్|g20|జీ20|united nations|imf|who/.test(t)) return "అంతర్జాతీయం";
    if (/ఇస్రో|isro|గగన్|క్వాంటం|quantum|drdo|డీఆర్డీఓ|ఉపగ్రహం|satellite|క్షిపణి|missile|\bai\b|technology|research/.test(t)) return "సైన్స్ & టెక్";

  if (/ఆర్బీఐ|rbi|జీఎస్టీ|gst|బ్యాంక్|sebi|సెబీ/.test(t)) return "ఆర్థికం";
  if (/ఆసియా కప్|asia cup|క్రికెట్|పతకం/.test(t)) return "క్రీడలు";
  if (/అవార్డు|పురస్కారం|శాంతి బహుమతి|award|prize|nobel|padma/.test(t)) return "అవార్డులు";
  return "జాతీయం";
}


function normalizeExamPrefix(title, category) {
  var body = String(title || "").replace(/^(?:[^:]{2,35}:\s*)+/, "").trim();
  if (category === "తెలంగాణ") return "TGPSC / SI Bit: " + body;
  if (category === "ఆంధ్రప్రదేశ్") return "APPSC Bit: " + body;
  if (category === "సైన్స్ & టెక్") return "ISRO / RRB Bit: " + body;
  return "UPSC / SSC Bit: " + body;
}

function matchesPaper(item, paperKey) {
  if (paperKey === "all") return true;
  var hay = ((item.summary || "") + " " + (item.link || "") + " " + (item.source || "")).toLowerCase();
  if (paperKey === "andhrajyothy") return hay.indexOf("andhrajyothy") >= 0 || hay.indexOf("andhra jyothy") >= 0;
  if (paperKey === "namasthe") return hay.indexOf("namasthe") >= 0 || hay.indexOf("ntnews") >= 0;
  if (paperKey === "pib") return hay.indexOf("pib") >= 0 || hay.indexOf("press information") >= 0;
  return hay.indexOf(paperKey) >= 0;
}

function getAllNews() {
  var combined = EXAM_QA_ONLY.concat(customNews);
  var seen = {};
  return combined.filter(function (item) {
    if (!item || !item.title) return false;
    if (!isExamOnlyItem(item)) return false;
    var raw = String(item.title);
    var body = raw.replace(/^(?:[^:]{2,35}:\s*)+/, "").trim();
    if (!body) return false;
    var hasTe = /[\u0C00-\u0C7F]/.test(raw);
        var enPapers = ["hindu", "indian express", "mint", "pib", "business standard"];
    var isEnPaperSelected = enPapers.indexOf(activePaper) >= 0;
    var langOk = isEnPaperSelected ? (item.lang === "en" || !hasTe) : (item.lang ? item.lang === appLang : (appLang === "te" ? hasTe : !hasTe));

    if (!langOk) return false;
    var inTen = ALLOWED_PAPER_KEYS.some(function (k) { return matchesPaper(item, k); });
    if (!inTen || !matchesPaper(item, activePaper)) return false;
    var key = normalizeDateText(item.date) + "::" + (item.examQ || body).toLowerCase();
    if (seen[key]) return false;
    seen[key] = true;
    return true;
  }).map(function (item) {
    var cat = autoFixCategory(item);
    var body = String(item.title).replace(/^(?:[^:]{2,35}:\s*)+/, "").trim();
    return Object.assign({}, item, {
      category: cat,
      title: normalizeExamPrefix(item.title, cat),
      examQ: item.examQ || (appLang === "en" ? ("Key update: " + body + " — Which category covers this?") : ("'" + body + "' ఏ విభాగానికి చెందిన కరెంట్ అఫైర్స్ అంశం?")),
      examA: item.examA || (cat + " — " + body)
    });
  });
}
var themeToggleBtn = document.getElementById("theme-toggle");
var fontDecBtn = document.getElementById("font-dec");
var fontIncBtn = document.getElementById("font-inc");
var pdfBtn = document.getElementById("pdf-btn");
var newsSection = document.getElementById("news-section");
var quizSection = document.getElementById("quiz-section");
var addSection = document.getElementById("add-section");
var newsList = document.getElementById("news-list");
var filtersEl = document.getElementById("category-filters");
var searchInput = document.getElementById("search-input");
var bmCount = document.getElementById("bm-count");
var quizList = document.getElementById("quiz-list");
var scoreEl = document.getElementById("score");
var totalQEl = document.getElementById("total-q");

function saveBookmarks() {
  try { localStorage.setItem("te_ca_bookmarks", JSON.stringify(bookmarks)); } catch (e) {}
  if (bmCount) bmCount.textContent = bookmarks.length;
}

function renderFilters() {
  if (!filtersEl) return;
  var dbar = document.getElementById("date-filters");
  if (!dbar && filtersEl.parentNode) {
    dbar = document.createElement("div");
    dbar.id = "date-filters";
    dbar.className = "filters";
    dbar.style.marginBottom = "10px";
    filtersEl.parentNode.insertBefore(dbar, filtersEl);
  }
  if (dbar) {
    dbar.style.display = "flex";
    dbar.innerHTML = "";
    var dateRows = [
      ["all", "అన్ని తేదీలు", "All Dates"],
      ["today", "ఈరోజు (" + getDateByOffset(0, "te") + ")", "Today (" + getDateByOffset(0, "en") + ")"],
      ["yesterday", "నిన్న (" + getDateByOffset(-1, "te") + ")", "Yesterday (" + getDateByOffset(-1, "en") + ")"]
    ];
    dateRows.forEach(function (row) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "filter-btn" + (activeDateFilter === row[0] ? " active" : "");
      btn.textContent = appLang === "en" ? row[2] : row[1];
      btn.onclick = function () { activeDateFilter = row[0]; updateTabLabels(); renderFilters(); renderNews(); if (activeTab === "quiz") renderQuiz(); };
      dbar.appendChild(btn);
    });
  }

   
  var CAT_EN_LABELS = {
    "అన్నీ": "All",
    "తెలంగాణ": "Telangana",
    "ఆంధ్రప్రదేశ్": "Andhra Pradesh",
    "జాతీయం": "National",
    "అంతర్జాతీయం": "International",
    "సైన్స్ & టెక్": "Science & Tech",
    "ఆర్థికం": "Economy",
    "క్రీడలు": "Sports",
    "అవార్డులు": "Awards"
  };
  var cats = ["అన్నీ"].concat(VALID_CATS);
  filtersEl.innerHTML = "";
  cats.forEach(function (cat) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "filter-btn" + (activeCategory === cat ? " active" : "");
    b.textContent = appLang === "en" ? (CAT_EN_LABELS[cat] || cat) : cat;
    b.onclick = function () { activeCategory = cat; updateTabLabels(); renderFilters(); renderNews(); if (activeTab === "quiz") renderQuiz(); };
    filtersEl.appendChild(b);
  });


  var pbar = document.getElementById("paper-filters");
  if (!pbar && filtersEl.parentNode) {
    pbar = document.createElement("div");
    pbar.id = "paper-filters";
    pbar.className = "filters";
    pbar.style.marginBottom = "10px";
    filtersEl.parentNode.insertBefore(pbar, filtersEl.nextSibling);
  }
  if (pbar) {
    pbar.style.display = "flex";
    pbar.innerHTML = "";
    ALL_PAPERS.forEach(function (row) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "filter-btn" + (activePaper === row[0] ? " active" : "");
      btn.textContent = appLang === "en" ? row[2] : row[1];
      btn.onclick = function () {
        activePaper = row[0];
        if (activePaper !== "all") {
          activeCategory = "అన్నీ";
          var enList = ["hindu", "indian express", "mint", "pib", "business standard"];
          if (enList.indexOf(activePaper) >= 0) appLang = "en";
          else appLang = "te";
        }
        updateTabLabels(); renderFilters();
        renderNews();
        if (activeTab === "quiz") renderQuiz();
        if (activeTab === "quiz") renderQuiz();
      };

      pbar.appendChild(btn);
    });
  }
}

function renderNews() {
  if (!newsList) return;
  var q = searchInput ? searchInput.value.trim().toLowerCase() : "";
  var items = getAllNews().filter(function (item) {
    var okTab = activeTab === "bookmarks" ? bookmarks.indexOf(item.id) >= 0 : true;
    var okDate = activeDateFilter === "all" ||
      (activeDateFilter === "today" && matchesDateOffset(item.date, 0)) ||
      (activeDateFilter === "yesterday" && matchesDateOffset(item.date, -1));
    var okCat = activeCategory === "అన్నీ" || item.category === activeCategory;
    var okQ = !q ||
      item.title.toLowerCase().indexOf(q) >= 0 ||
      (item.summary || "").toLowerCase().indexOf(q) >= 0 ||
      item.examQ.toLowerCase().indexOf(q) >= 0 ||
      item.examA.toLowerCase().indexOf(q) >= 0;
    return okTab && okDate && okCat && okQ;
  });

  newsList.innerHTML = "";
  if (items.length === 0) {
    var empty = document.createElement("p");
    empty.className = "empty";
    empty.textContent = appLang === "en" ? "No exam news items right now." : "ఈ విభాగంలో ప్రస్తుతం పరీక్షల వార్తలు లేవు.";
    newsList.appendChild(empty);
    return;
  }

  items.forEach(function (item) {
    var saved = bookmarks.indexOf(item.id) >= 0;
    var card = document.createElement("article");
    card.className = "card";
    var top = document.createElement("div");
    top.className = "card-top";
    var badge = document.createElement("span");
    badge.className = "badge";
    badge.textContent = appLang === "en" ? (BADGE_EN_MAP[item.category] || item.category) : item.category;
    top.appendChild(badge);

    var bm = document.createElement("button");
    bm.type = "button";
    bm.className = "bookmark-btn" + (saved ? " saved" : "");
    bm.textContent = saved ? (appLang === "en" ? "Saved" : "సేవ్ అయింది") : (appLang === "en" ? "Bookmark" : "బుక్‌మార్క్");
    bm.onclick = function () {
      bookmarks = saved ? bookmarks.filter(function (x) { return x !== item.id; }) : bookmarks.concat([item.id]);
      saveBookmarks();
      renderNews();
    };
    top.appendChild(bm);

    var h3 = document.createElement("h3");
    h3.textContent = item.title;
    var p = document.createElement("p");
    p.textContent = item.summary || "";

    var qaBox = document.createElement("div");
    qaBox.className = "card-qa-box";
    qaBox.style.cssText = "margin-top:8px;padding:8px 10px;border-radius:8px;background:" + (isDark ? "#0f172a" : "#eff6ff");
    var qLine = document.createElement("div");
    var qLabel = document.createElement("strong");
    qLabel.textContent = appLang === "en" ? "Question: " : "ప్రశ్న: ";
    qLine.appendChild(qLabel);
    qLine.appendChild(document.createTextNode(item.examQ));

    var aLine = document.createElement("div");
    aLine.style.marginTop = "4px";
    var aLabel = document.createElement("strong");
    aLabel.textContent = appLang === "en" ? "Answer: " : "జవాబు: ";
    aLine.appendChild(aLabel);
    aLine.appendChild(document.createTextNode(item.examA));
    qaBox.appendChild(qLine);
    qaBox.appendChild(aLine);

    var dt = document.createElement("div");
    dt.className = "date";
    dt.textContent = item.date || "";

    card.appendChild(top);
    card.appendChild(h3);
    card.appendChild(p);
    card.appendChild(qaBox);
    card.appendChild(dt);

    if (item.link) {
      var a = document.createElement("a");
      a.className = "read-more-link";
      a.href = item.link;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.textContent = appLang === "en" ? "Read full article ↗" : "పూర్తి కథనం చదవండి ↗";
      a.style.cssText = "display:inline-block;margin-top:8px;font-size:0.84rem;font-weight:600;color:" + (isDark ? "#60a5fa" : "#1d4ed8") + ";text-decoration:none;";
      card.appendChild(a);
    }
    newsList.appendChild(card);
  });
}

function renderQuiz() {
  if (!quizList) return;
  updateQuizHeaderUI();
  var allQ = buildDailyQuizFromFeed().concat(customQuiz, quizData);
  if (totalQEl) totalQEl.textContent = allQ.length;
  if (scoreEl) scoreEl.textContent = score;
  quizList.innerHTML = "";
  allQ.forEach(function (rawItem, qi) {
    var item = translateQuizItem(rawItem);
    var card = document.createElement("div");
    card.className = "card";
    var h3 = document.createElement("h3");
    h3.textContent = (qi + 1) + ". " + item.q;
    card.appendChild(h3);
    (item.options || []).forEach(function (opt, oi) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "option-btn";
      b.textContent = opt;
      if (answered[qi] !== undefined) {
        b.disabled = true;
        if (oi === rawItem.answer) b.classList.add("correct");
        else if (oi === answered[qi]) b.classList.add("wrong");
      }
      b.onclick = function () {
        if (answered[qi] !== undefined) return;
        answered[qi] = oi;
        if (oi === rawItem.answer) score++;
        renderQuiz();
      };
      card.appendChild(b);
    });
    if (answered[qi] !== undefined && item.explanation) {
      var ep = document.createElement("p");
      ep.style.cssText = "margin-top:8px;padding:6px 10px;border-radius:8px;font-size:0.86rem;background:" + (isDark ? "#0f172a" : "#f0fdf4");
      ep.textContent = (appLang === "en" ? "Explanation: " : "\u0C35\u0C3F\u0C35\u0C30\u0C23: ") + item.explanation;
      card.appendChild(ep);
    }
    quizList.appendChild(card);
  });
}

document.querySelectorAll(".tab-btn").forEach(function (btn) {
  btn.onclick = function () {
    activeTab = btn.dataset.tab;
    document.querySelectorAll(".tab-btn").forEach(function (b) { b.classList.toggle("active", b === btn); });
    if (newsSection) newsSection.classList.toggle("hidden", activeTab === "quiz" || activeTab === "add");
    if (quizSection) quizSection.classList.toggle("hidden", activeTab !== "quiz");
    if (addSection) addSection.classList.toggle("hidden", activeTab !== "add");
    if (activeTab === "quiz") renderQuiz();
    else renderNews();
  };
});

if (themeToggleBtn && themeToggleBtn.parentNode && !document.getElementById("btn-lang-te")) {
  var bTe = document.createElement("button");
  bTe.type = "button";
  bTe.id = "btn-lang-te";
  bTe.className = "ctrl-btn";
  bTe.textContent = "తెలుగు";
  bTe.onclick = function () { appLang = "te"; try { localStorage.setItem("te_ca_lang", "te"); } catch (e) {} updateTabLabels(); renderFilters(); renderNews(); if (activeTab === "quiz") renderQuiz(); };
  var bEn = document.createElement("button");
  bEn.type = "button";
  bEn.id = "btn-lang-en";
  bEn.className = "ctrl-btn";
  bEn.textContent = "English";
  bEn.onclick = function () { appLang = "en"; try { localStorage.setItem("te_ca_lang", "en"); } catch (e) {} updateTabLabels(); renderFilters(); renderNews(); if (activeTab === "quiz") renderQuiz(); };
  themeToggleBtn.parentNode.insertBefore(bTe, themeToggleBtn);
  themeToggleBtn.parentNode.insertBefore(bEn, themeToggleBtn);
}

if (themeToggleBtn) {
  themeToggleBtn.onclick = function () {
    isDark = !isDark;
    document.body.classList.toggle("dark", isDark);
    try { localStorage.setItem("te_ca_dark", isDark ? "1" : "0"); } catch (e) {} if (typeof updateHeaderButtons === "function") updateHeaderButtons(); if (typeof updateHeaderTitle === "function") updateHeaderTitle();
    renderNews();
  };
}

if (fontDecBtn) {
  fontDecBtn.onclick = function () {
    fontScale = Math.max(0.85, +(fontScale - 0.1).toFixed(2));
    document.documentElement.style.setProperty("--app-font-scale", fontScale.toFixed(2));
  };
}
if (fontIncBtn) {
  fontIncBtn.onclick = function () {
    fontScale = Math.min(1.4, +(fontScale + 0.1).toFixed(2));
    document.documentElement.style.setProperty("--app-font-scale", fontScale.toFixed(2));
  };
}
if (pdfBtn) pdfBtn.onclick = function () { window.print(); };
if (searchInput) searchInput.oninput = renderNews;

var resetBtn = document.getElementById("reset-quiz");
if (resetBtn) {
  resetBtn.onclick = function () {
    answered = {};
    score = 0;
    renderQuiz();
  };
}

document.body.classList.toggle("dark", isDark);
document.documentElement.style.setProperty("--app-font-scale", fontScale.toFixed(2));
saveBookmarks();
updateTabLabels(); renderFilters();
renderNews();

var feed = document.createElement("script");
feed.src = "./daily-feed.js?t=" + Date.now();
feed.onload = function () {
  if (Array.isArray(window.LOCAL_DAILY_NEWS)) {
    customNews = window.LOCAL_DAILY_NEWS; if (activeTab === "quiz") renderQuiz();
    updateTabLabels(); renderFilters();
    renderNews();
  }
};
document.body.appendChild(feed);


function updateTabLabels() {
  var isEn = appLang === "en";
  document.querySelectorAll(".tab-btn").forEach(function (b) {
    var k = b.dataset.tab;
    if (k === "news") {
      b.textContent = isEn ? "News" : "\u0C35\u0C3E\u0C30\u0C4D\u0C24\u0C32\u0C41";
    } else if (k === "bookmarks") {
      b.innerHTML = (isEn ? "Bookmarks" : "\u0C2C\u0C41\u0C15\u0C4D\u200C\u0C2E\u0C3E\u0C30\u0C4D\u0C15\u0C4D\u0C38\u0C4D") + ' (<span id="bm-count">' + bookmarks.length + '</span>)';
      bmCount = document.getElementById("bm-count");
    } else if (k === "quiz") {
      b.textContent = isEn ? "MCQ Quiz" : "MCQ \u0C15\u0C4D\u0C35\u0C3F\u0C1C\u0C4D";
    } else if (k === "add") {
      b.textContent = isEn ? "+ Add News" : "+ \u0C35\u0C3E\u0C30\u0C4D\u0C24 \u0C1A\u0C47\u0C30\u0C4D\u0C1A\u0C41";
    }
  });
  if (searchInput) {
    searchInput.placeholder = isEn ? "Search by topic or keyword..." : "\u0C05\u0C02\u0C36\u0C02 \u0C32\u0C47\u0C26\u0C3E \u0C15\u0C40\u0C35\u0C30\u0C4D\u0C21\u0C4D\u200C\u0C24\u0C4B \u0C35\u0C46\u0C24\u0C15\u0C02\u0C21\u0C3F...";
  }
}
updateTabLabels();

function updateHeaderButtons() {
  var isEn = appLang === "en";
  if (themeToggleBtn) {
    themeToggleBtn.textContent = isEn
      ? (isDark ? "Light Mode" : "Dark Mode")
      : (isDark ? "\u0C32\u0C48\u0C1F\u0C4D \u0C2E\u0C4B\u0C21\u0C4D" : "\u0C21\u0C3E\u0C30\u0C4D\u0C15\u0C4D \u0C2E\u0C4B\u0C21\u0C4D");
  }
  if (pdfBtn) {
    pdfBtn.textContent = isEn ? "Save PDF" : "PDF \u0C38\u0C47\u0C35\u0C4D";
  }
}
updateHeaderButtons(); if (typeof updateHeaderTitle === "function") updateHeaderTitle();

var QUIZ_EN_BY_ID = {
  20261224915: {
    q: "RRB / SSC: With which PSU did the Ministry of Defence sign a Rs 440 crore contract for two Shakti electronic warfare systems for the Indian Navy?",
    options: ["HAL", "BEL", "BHEL", "ECIL"],
    explanation: "The Ministry of Defence signed a Rs 440 crore contract with Bharat Electronics Limited (BEL) for two Shakti EW systems."
  },
  20261224916: {
    q: "DSC / TGPSC: Which state police won the overall championship at the 70th All India Police Duty Meet?",
    options: ["Maharashtra Police", "Telangana Police", "Andhra Pradesh Police", "Karnataka Police"],
    explanation: "Telangana Police won the overall championship at the 70th All India Police Duty Meet in Mumbai."
  },
  20261224917: {
    q: "RRB / DSC: Which institution conducts auctions for 182-day and 364-day Treasury bills in India?",
    options: ["SEBI", "RBI", "NABARD", "NITI Aayog"],
    explanation: "The Reserve Bank of India (RBI) conducts Treasury bill auctions on behalf of the Government of India."
  },
  20261224918: {
    q: "DSC / RRB: On which date is National Consumer Rights Day observed in India to mark the Consumer Protection Act, 1986?",
    options: ["November 14", "December 10", "December 24", "January 25"],
    explanation: "The Consumer Protection Act, 1986 received presidential assent on December 24."
  },
  20261224911: {
    q: "RRB / SSC: Which system did ISRO test to keep the Gaganyaan crew module upright after splashdown at sea?",
    options: ["CMUS (Crew Module Uprighting System)", "CES (Crew Escape System)", "RLV-TD", "PSLV-CA"],
    explanation: "ISRO tested CMUS to keep the Gaganyaan capsule stable and upright after sea splashdown."
  },
  20261224912: {
    q: "APPSC / DSC: Which institutions jointly developed the 10-qubit superconducting quantum processor unveiled in Amaravati?",
    options: ["C-DAC & L&T", "Srishti Quantum & SRM-IST", "IIT Madras & Wipro", "DRDO & BEL"],
    explanation: "Srishti Quantum and SRM-IST jointly developed the 10-qubit superconducting quantum processor."
  },
  20261224913: {
    q: "RRB / DSC: Which team did India defeat in the final to win the U-19 Women's T20 Asia Cup title?",
    options: ["Bangladesh", "Pakistan", "Sri Lanka", "Nepal"],
    explanation: "India defeated Sri Lanka by 65 runs in the Dubai final."
  },
  20261224914: {
    q: "DSC / SSC: To which country did India hand over the BRICS presidency for 2027?",
    options: ["Brazil", "Russia", "China", "South Africa"],
    explanation: "After concluding its 2026 presidency, India handed over the 2027 BRICS presidency to China."
  },
  20261224901: {
    q: "On which date is National Consumer Rights Day observed every year in India?",
    options: ["December 10", "December 22", "December 24", "December 25"],
    explanation: "Observed on December 24, marking the enactment of the Consumer Protection Act, 1986."
  },
  20261223901: {
    q: "Who received the Indira Gandhi Prize for Peace for 2026?",
    options: ["Ratan Tata", "Azim Premji", "Narayana Murthy", "Sudha Murty"],
    explanation: "Azim Premji received the Indira Gandhi Prize for Peace 2026."
  }
};

function translateQuizItem(item) {
  if (item && item.qTe) { return appLang === "en" ? { q: item.qEn, options: item.optionsEn, explanation: item.explanationEn } : { q: item.qTe, options: item.optionsTe, explanation: item.explanationTe }; } if (appLang !== "en") return item;
  if (item && QUIZ_EN_BY_ID[item.id]) return QUIZ_EN_BY_ID[item.id];
  var qt = String((item && item.q) || "");
  if (qt.indexOf("235") >= 0 || qt.indexOf("TGPSC") >= 0) {
    return {
      q: "How many technical posts are covered in the recent TGPSC recruitment notification?",
      options: ["185 Technical Posts", "235 Technical Posts", "275 Technical Posts", "310 Technical Posts"],
      explanation: "TGPSC issued a notification to fill 235 technical posts."
    };
  }
  if (qt.indexOf("\u0C21\u0C3F\u0C36\u0C4D\u0C1A\u0C3E\u0C30\u0C4D\u0C1C\u0C3F") >= 0) {
    return {
      q: "Which state High Court recently remarked that discharge petitions were not resolved even after six years?",
      options: ["Andhra Pradesh High Court", "Karnataka High Court", "Telangana High Court", "Madras High Court"],
      explanation: "The High Court flagged delays in disposing of long-pending discharge petitions."
    };
  }
  if (qt.indexOf("\u0C35\u0C3F\u0C35\u0C3E\u0C39") >= 0) {
    return {
      q: "What financial assistance is provided under the Telangana marriage assistance scheme referenced in the news?",
      options: (item.options || []).map(function (o) { return String(o).replace(/\u0C30\u0C42\.?/g, "Rs."); }),
      explanation: String(item.explanation || "")
    };
  }
  return item;
}

function updateQuizHeaderUI() {
  var isEn = appLang === "en";
  var rb = document.getElementById("reset-quiz");
  if (rb) rb.textContent = isEn ? "Reset Quiz" : "\u0C2E\u0C33\u0C4D\u0C32\u0C40 \u0C30\u0C3E\u0C2F\u0C02\u0C21\u0C3F";
  if (scoreEl && scoreEl.parentNode) {
    var first = scoreEl.parentNode.firstChild;
    if (first && first.nodeType === 3) {
      first.nodeValue = isEn ? "Score: " : "\u0C38\u0C4D\u0C15\u0C4B\u0C30\u0C4D: ";
    }
  }
}

var QUIZ_CAT_OPTIONS = [
  "\u0C24\u0C46\u0C32\u0C02\u0C17\u0C3E\u0C23",
  "\u0C06\u0C02\u0C27\u0C4D\u0C30\u0C2A\u0C4D\u0C30\u0C26\u0C47\u0C36\u0C4D",
  "\u0C1C\u0C3E\u0C24\u0C40\u0C2F\u0C02",
  "\u0C05\u0C02\u0C24\u0C30\u0C4D\u0C1C\u0C3E\u0C24\u0C40\u0C2F\u0C02",
  "\u0C38\u0C48\u0C28\u0C4D\u0C38\u0C4D & \u0C1F\u0C46\u0C15\u0C4D",
  "\u0C06\u0C30\u0C4D\u0C25\u0C3F\u0C15\u0C02",
  "\u0C15\u0C4D\u0C30\u0C40\u0C21\u0C32\u0C41",
  "\u0C05\u0C35\u0C3E\u0C30\u0C4D\u0C21\u0C41\u0C32\u0C41"
];

function buildDailyQuizFromFeed() {
  return [
    {
      id: "exam_20261224_1",
      category: "\u0C1C\u0C3E\u0C24\u0C40\u0C2F\u0C02",
      answer: 1,
      qTe: "UPSC / SSC: PLI-Auto \u0C2A\u0C25\u0C15\u0C02 \u0C15\u0C3F\u0C02\u0C26 Advanced Automotive Technology (AAT) \u0C09\u0C24\u0C4D\u0C2A\u0C24\u0C4D\u0C24\u0C41\u0C32\u0C15\u0C41 \u0C15\u0C47\u0C02\u0C26\u0C4D\u0C30 \u0C2A\u0C4D\u0C30\u0C2D\u0C41\u0C24\u0C4D\u0C35\u0C02 \u0C06\u0C2E\u0C4B\u0C26\u0C3F\u0C02\u0C1A\u0C3F\u0C28 \u0C2E\u0C4A\u0C24\u0C4D\u0C24\u0C02 \u0C2C\u0C21\u0C4D\u0C1C\u0C46\u0C1F\u0C4D \u0C15\u0C47\u0C1F\u0C3E\u0C2F\u0C3F\u0C02\u0C2A\u0C41 \u0C0E\u0C02\u0C24?",
      optionsTe: ["\u0C30\u0C42. 18,100 \u0C15\u0C4B\u0C1F\u0C4D\u0C32\u0C41", "\u0C30\u0C42. 25,938 \u0C15\u0C4B\u0C1F\u0C4D\u0C32\u0C41", "\u0C30\u0C42. 32,500 \u0C15\u0C4B\u0C1F\u0C4D\u0C32\u0C41", "\u0C30\u0C42. 40,000 \u0C15\u0C4B\u0C1F\u0C4D\u0C32\u0C41"],
      explanationTe: "PIB \u0C2A\u0C4D\u0C30\u0C15\u0C3E\u0C30\u0C02 PLI-Auto \u0C2A\u0C25\u0C15\u0C3E\u0C28\u0C3F\u0C15\u0C3F \u0C30\u0C42. 25,938 \u0C15\u0C4B\u0C1F\u0C4D\u0C32 \u0C2C\u0C21\u0C4D\u0C1C\u0C46\u0C1F\u0C4D \u0C15\u0C47\u0C1F\u0C3E\u0C2F\u0C3F\u0C02\u0C1A\u0C2C\u0C21\u0C3F\u0C02\u0C26\u0C3F.",
      qEn: "UPSC / SSC: What is the approved budgetary outlay under the PLI-Auto scheme for Advanced Automotive Technology (AAT) products?",
      optionsEn: ["Rs. 18,100 crore", "Rs. 25,938 crore", "Rs. 32,500 crore", "Rs. 40,000 crore"],
      explanationEn: "Source: PIB — PLI-Auto has an approved budgetary outlay of Rs. 25,938 crore."
    },
    {
      id: "exam_20261224_2",
      category: "\u0C24\u0C46\u0C32\u0C02\u0C17\u0C3E\u0C23",
      answer: 2,
      qTe: "TGPSC / SI: \u0C07\u0C1F\u0C40\u0C35\u0C32 \u0C0F\u0C21\u0C3E\u0C26\u0C3F \u0C24\u0C30\u0C4D\u0C35\u0C3E\u0C24 \u0C2A\u0C41\u0C32\u0C3F \u0C38\u0C02\u0C1A\u0C3E\u0C30\u0C02 \u0C28\u0C2E\u0C4B\u0C26\u0C48\u0C28 \u0C15\u0C35\u0C4D\u0C35\u0C3E\u0C32\u0C4D \u0C1F\u0C48\u0C17\u0C30\u0C4D \u0C30\u0C3F\u0C1C\u0C30\u0C4D\u0C35\u0C4D \u0C24\u0C46\u0C32\u0C02\u0C17\u0C3E\u0C23\u0C32\u0C4B\u0C28\u0C3F \u0C0F \u0C1C\u0C3F\u0C32\u0C4D\u0C32\u0C3E\u0C32\u0C4B \u0C35\u0C3F\u0C38\u0C4D\u0C24\u0C30\u0C3F\u0C02\u0C1A\u0C3F \u0C09\u0C02\u0C26\u0C3F?",
      optionsTe: ["\u0C28\u0C3E\u0C17\u0C30\u0C4D\u200C\u0C15\u0C30\u0C4D\u0C28\u0C42\u0C32\u0C4D", "\u0C2E\u0C41\u0C32\u0C41\u0C17\u0C41", "\u0C2E\u0C02\u0C1A\u0C3F\u0C30\u0C4D\u0C2F\u0C3E\u0C32 (\u0C1C\u0C28\u0C4D\u0C28\u0C3E\u0C30\u0C02)", "\u0C2D\u0C26\u0C4D\u0C30\u0C3E\u0C26\u0C4D\u0C30\u0C3F \u0C15\u0C4A\u0C24\u0C4D\u0C24\u0C17\u0C42\u0C21\u0C46\u0C02"],
      explanationTe: "\u0C15\u0C35\u0C4D\u0C35\u0C3E\u0C32\u0C4D \u0C1F\u0C48\u0C17\u0C30\u0C4D \u0C30\u0C3F\u0C1C\u0C30\u0C4D\u0C35\u0C4D \u0C2E\u0C02\u0C1A\u0C3F\u0C30\u0C4D\u0C2F\u0C3E\u0C32 \u0C1C\u0C3F\u0C32\u0C4D\u0C32\u0C3E\u0C32\u0C4B\u0C28\u0C3F \u0C1C\u0C28\u0C4D\u0C28\u0C3E\u0C30\u0C02 \u0C2A\u0C4D\u0C30\u0C3E\u0C02\u0C24\u0C02\u0C32\u0C4B \u0C09\u0C02\u0C26\u0C3F.",
      qEn: "TGPSC / SI: Kawal Tiger Reserve, where tiger movement was recently recorded after a year, is located in which district of Telangana?",
      optionsEn: ["Nagarkurnool", "Mulugu", "Mancherial (Jannaram)", "Bhadradri Kothagudem"],
      explanationEn: "Kawal Tiger Reserve is centered in Jannaram, Mancherial district, Telangana."
    },
    {
      id: "exam_20261224_3",
      category: "\u0C06\u0C30\u0C4D\u0C25\u0C3F\u0C15\u0C02",
      answer: 0,
      qTe: "APPSC / SSC: \u0C38\u0C46\u0C2C\u0C40 (SEBI) \u0C15\u0C4A\u0C24\u0C4D\u0C24 \u0C38\u0C02\u0C38\u0C4D\u0C15\u0C30\u0C23\u0C32 \u0C2A\u0C4D\u0C30\u0C15\u0C3E\u0C30\u0C02 SME \u0C10\u0C2A\u0C40\u0C13\u0C32\u0C4D\u0C32\u0C4B \u0C15\u0C28\u0C40\u0C38 \u0C2A\u0C46\u0C1F\u0C4D\u0C1F\u0C41\u0C2C\u0C21\u0C3F \u0C2A\u0C30\u0C3F\u0C2E\u0C3F\u0C24\u0C3F \u0C0E\u0C02\u0C24\u0C17\u0C3E \u0C28\u0C3F\u0C30\u0C4D\u0C23\u0C2F\u0C3F\u0C02\u0C1A\u0C2C\u0C21\u0C3F\u0C02\u0C26\u0C3F?",
      optionsTe: ["\u0C30\u0C42. 1 \u0C32\u0C15\u0C4D\u0C37", "\u0C30\u0C42. 2 \u0C32\u0C15\u0C4D\u0C37\u0C32\u0C41", "\u0C30\u0C42. 5 \u0C32\u0C15\u0C4D\u0C37\u0C32\u0C41", "\u0C30\u0C42. 50,000"],
      explanationTe: "SEBI \u0C38\u0C02\u0C38\u0C4D\u0C15\u0C30\u0C23\u0C32 \u0C2A\u0C4D\u0C30\u0C15\u0C3E\u0C30\u0C02 SME \u0C10\u0C2A\u0C40\u0C13\u0C32\u0C4D\u0C32\u0C4B \u0C30\u0C42. 1 \u0C32\u0C15\u0C4D\u0C37\u0C24\u0C4B \u0C2A\u0C46\u0C1F\u0C4D\u0C1F\u0C41\u0C2C\u0C21\u0C3F \u0C2A\u0C46\u0C1F\u0C4D\u0C1F\u0C35\u0C1A\u0C4D\u0C1A\u0C41.",
      qEn: "APPSC / SSC: Under SEBI's updated SME IPO rules, what is the revised investment threshold?",
      optionsEn: ["Rs. 1 lakh", "Rs. 2 lakh", "Rs. 5 lakh", "Rs. 50,000"],
      explanationEn: "SEBI set the SME IPO investment threshold at Rs. 1 lakh."
    },
    {
      id: "exam_20261224_4",
      category: "\u0C15\u0C4D\u0C30\u0C40\u0C21\u0C32\u0C41",
      answer: 3,
      qTe: "RRB / DSC: Total Chess World Championship \u0C2A\u0C4D\u0C30\u0C24\u0C3F\u0C37\u0C4D\u0C20\u0C3E\u0C24\u0C4D\u0C2E\u0C15 \u0C1F\u0C4B\u0C30\u0C4D\u0C28\u0C2E\u0C46\u0C02\u0C1F\u0C4D\u200C\u0C15\u0C41 \u0C06\u0C24\u0C3F\u0C25\u0C4D\u0C2F\u0C02 \u0C07\u0C35\u0C4D\u0C35\u0C21\u0C3E\u0C28\u0C3F\u0C15\u0C3F \u0C12\u0C2A\u0C4D\u0C2A\u0C02\u0C26\u0C02 \u0C15\u0C41\u0C26\u0C41\u0C30\u0C4D\u0C1A\u0C41\u0C15\u0C41\u0C28\u0C4D\u0C28 \u0C2D\u0C3E\u0C30\u0C24\u0C40\u0C2F \u0C28\u0C17\u0C30\u0C02 \u0C0F\u0C26\u0C3F?",
      optionsTe: ["\u0C39\u0C48\u0C26\u0C30\u0C3E\u0C2C\u0C3E\u0C26\u0C4D", "\u0C2C\u0C46\u0C02\u0C17\u0C33\u0C42\u0C30\u0C41", "\u0C15\u0C4B\u0C32\u0C4D\u200C\u0C15\u0C24\u0C3E", "\u0C1A\u0C46\u0C28\u0C4D\u0C28\u0C48"],
      explanationTe: "Total Chess World Championship \u0C06\u0C24\u0C3F\u0C25\u0C4D\u0C2F\u0C3E\u0C28\u0C3F\u0C15\u0C3F \u0C1A\u0C46\u0C28\u0C4D\u0C28\u0C48 \u0C12\u0C2A\u0C4D\u0C2A\u0C02\u0C26\u0C02 \u0C15\u0C41\u0C26\u0C41\u0C30\u0C4D\u0C1A\u0C41\u0C15\u0C41\u0C02\u0C26\u0C3F.",
      qEn: "RRB / DSC: Which Indian city signed an agreement to host the Total Chess World Championship?",
      optionsEn: ["Hyderabad", "Bengaluru", "Kolkata", "Chennai"],
      explanationEn: "Chennai signed the host agreement for the Total Chess World Championship."
    },
    {
      id: "exam_20261224_5",
      category: "\u0C1C\u0C3E\u0C24\u0C40\u0C2F\u0C02",
      answer: 1,
      qTe: "UPSC / SI: \u0C2D\u0C3E\u0C30\u0C24 \u0C2A\u0C3E\u0C30\u0C4D\u0C32\u0C2E\u0C46\u0C02\u0C1F\u0C4D\u200C\u0C32\u0C4B \u0C07\u0C1F\u0C40\u0C35\u0C32 \u0C05\u0C2E\u0C32\u0C41పై \u0C2A\u0C4D\u0C30\u0C36\u0C4D\u0C28 \u0C35\u0C1A\u0C4D\u0C1A\u0C3F\u0C28 SHANTI Act \u0C0F \u0C38\u0C02\u0C35\u0C24\u0C4D\u0C38\u0C30\u0C3E\u0C28\u0C3F\u0C15\u0C3F \u0C1A\u0C46\u0C02\u0C26\u0C3F\u0C28\u0C26\u0C3F?",
      optionsTe: ["2023", "2025", "2020", "2019"],
      explanationTe: "PIB \u0C2A\u0C3E\u0C30\u0C4D\u0C32\u0C2E\u0C46\u0C02\u0C1F\u0C4D \u0C38\u0C2E\u0C3E\u0C27\u0C3E\u0C28\u0C02 \u0C2A\u0C4D\u0C30\u0C15\u0C3E\u0C30\u0C02 \u0C07\u0C26\u0C3F SHANTI Act, 2025.",
      qEn: "UPSC / SI: To which year does the SHANTI Act, whose implementation was recently addressed in Parliament, belong?",
      optionsEn: ["2023", "2025", "2020", "2019"],
      explanationEn: "Source: PIB Parliamentary reply on the implementation of the SHANTI Act, 2025."
    }
  ];
}


updateHeaderTitle();

function updateHeaderTitle() {
  var isEn = appLang === "en";
  var teTitle = "\u0C21\u0C48\u0C32\u0C40 \u0C15\u0C30\u0C46\u0C02\u0C1F\u0C4D \u0C05\u0C2B\u0C48\u0C30\u0C4D\u0C38\u0C4D (\u0C24\u0C46\u0C32\u0C41\u0C17\u0C41 / English)";
  var enTitle = "Daily Current Affairs (Telugu / English)";
  var teSub = "UPSC, TGPSC, APPSC, SI, DSC, SSC & RRB \u0C2A\u0C4D\u0C30\u0C3E\u0C15\u0C4D\u0C1F\u0C40\u0C38\u0C4D \u0C2F\u0C3E\u0C2A\u0C4D / Practice App";
  var enSub = "UPSC, TGPSC, APPSC, SI, DSC, SSC & RRB Practice App";

  document.title = isEn ? enTitle : teTitle;

  var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
  var node;
  while ((node = walker.nextNode())) {
    var v = (node.nodeValue || "").trim();
    if (v === teTitle || v === enTitle) {
      node.nodeValue = isEn ? enTitle : teTitle;
    } else if (v === teSub || v === enSub) {
      node.nodeValue = isEn ? enSub : teSub;
    }
  }
}
document.addEventListener("click", function () {
  setTimeout(updateHeaderTitle, 0);
});
setTimeout(updateHeaderTitle, 50);

function forceHeaderLang() {
  var isEn = appLang === "en";
  var teTitle = "\u0C21\u0C48\u0C32\u0C40 \u0C15\u0C30\u0C46\u0C02\u0C1F\u0C4D \u0C05\u0C2B\u0C48\u0C30\u0C4D\u0C38\u0C4D (\u0C24\u0C46\u0C32\u0C41\u0C17\u0C41 / English)";
  var enTitle = "Daily Current Affairs (Telugu / English)";
  var teSub = "UPSC, TGPSC, APPSC, SI, DSC, SSC & RRB \u0C2A\u0C4D\u0C30\u0C3E\u0C15\u0C4D\u0C1F\u0C40\u0C38\u0C4D \u0C2F\u0C3E\u0C2A\u0C4D / Practice App";
  var enSub = "UPSC, TGPSC, APPSC, SI, DSC, SSC & RRB Practice App";

  document.title = isEn ? enTitle : teTitle;

  var els = document.querySelectorAll("header *, h1, h2, h3, p, div, span");
  for (var i = 0; i < els.length; i++) {
    var el = els[i];
    if (el.children.length > 0) continue;
    var txt = (el.textContent || "").replace(/\s+/g, " ").trim();
    if (!txt) continue;
    if (txt.indexOf("Daily Current Affairs") === 0 || (txt.indexOf("/ English)") >= 0 && txt.length < 60)) {
      el.textContent = isEn ? enTitle : teTitle;
    } else if (txt.indexOf("UPSC, TGPSC, APPSC") === 0) {
      el.textContent = isEn ? enSub : teSub;
    }
  }
}
document.addEventListener("click", function () {
  setTimeout(forceHeaderLang, 20);
});
setTimeout(forceHeaderLang, 100);
