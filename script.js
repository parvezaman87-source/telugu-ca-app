var BADGE_EN_MAP = {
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
  "రాజ్యాంగం & పాలన": "Polity & Governance"
};

var VALID_CATS = [
  "తెలంగాణ",
  "ఆంధ్రప్రదేశ్",
  "జాతీయం",
  "అంతర్జాతీయం",
  "సైన్స్ & టెక్",
  "ఆర్థికం",
  "క్రీడలు",
  "అవార్డులు",
  "విద్య & ఉద్యోగాలు",
  "పర్యావరణం & భౌగోళికం",
  "రాజ్యాంగం & పాలన"
];

var EXAM_BLOCK_WORDS = [
  "fertilizer jihad", "jihad", "sparks fears", "vanished", "ailments", "slams",
  "సీజ్", "కేసు", "ఢీకొట్టిన", "ప్రమాదం", "రోడ్డు ప్రమాదం", "హత్య",
  "ఆత్మహత్య", "దొంగతనం", "అరెస్ట్", "దాడి", "ఘర్షణ", "మృతి",
  "గాయాలు", "పోలీసుల అదుపులో", "సినిమా", "హీరో", "హీరోయిన్", "ట్రైలర్",
  "రాశిఫలాలు", "వాస్తు", "బంగారం ధర", "వెండి ధర",
  "accident", "seized", "murder", "suicide", "theft", "robbery",
  "arrested", "clash", "injured", "killed", "box office", "trailer",
  "horoscope", "gold rate", "silver rate", "viral video", "crime",
  "movie review", "action film", "film", "review:", "tourist",
  "scuba diving", "missing", "bodyguard", "racist", "dating rumours",
  "parties with", "lost 13 kg", "siblings", "cartoon", "celebrations",
  "sitemap", ".xml", "e paper"
];

var EXAM_ALLOW_WORDS = [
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
  "sebi", "fpi", "shakti", "quantum", "consumer rights", "g20", "brics",
  "tgpsc", "appsc", "indira gandhi", "peace", "immigration", "oci",
  "foreigners", "ministry", "government", "india", "indian", "navy",
  "army", "air force", "defence", "defense", "research", "technology",
  "ai", "digital", "education", "health", "environment", "energy",
  "economy", "bank", "finance", "trade", "export", "import", "infrastructure"
];

var ALL_PAPERS = [
  ["all", "అన్ని పత్రికలు", "All Papers"],
  ["eenadu", "Eenadu", "Eenadu"],
  ["sakshi", "Sakshi", "Sakshi"],
  ["andhrajyothy", "AndhraJyothy", "AndhraJyothy"],
  ["namasthe", "Namasthe Telangana", "Namasthe Telangana"],
  ["v6", "V6 Velugu", "V6 Velugu"],
  ["tv9", "TV9 Telugu", "TV9 Telugu"],
  ["goodreturns", "Goodreturns", "Goodreturns"],
  ["newsbytes", "NewsBytes Telugu", "NewsBytes Telugu"],
  ["hindu", "The Hindu", "The Hindu"],
  ["indian express", "Indian Express", "Indian Express"],
  ["mint", "Mint", "Mint"],
  ["pib", "PIB", "PIB"],
  ["business standard", "Business Standard", "Business Standard"]
];

var ALLOWED_PAPER_KEYS = [
  "eenadu", "sakshi", "andhrajyothy", "namasthe", "v6",
  "tv9", "goodreturns", "newsbytes",
  "hindu", "indian express", "mint", "pib", "business standard"
];

var EXAM_QA_ONLY = [
  {
    id: 2026122486,
    lang: "te",
    category: "క్రీడలు",
    date: "24 డిసెంబర్ 2026",
    title: "RRB / SSC Bit: క్రీడలు - U-19 మహిళల T20 ఆసియా కప్ విజేత భారత్",
    summary: "మూలం: Eenadu",
    examQ: "U-19 మహిళల T20 ఆసియా కప్ ఫైనల్‌లో భారత్ ఏ జట్టును ఓడించి టైటిల్ గెలుచుకుంది?",
    examA: "శ్రీలంక"
  },
  {
    id: 2026122484,
    lang: "en",
    category: "సైన్స్ & టెక్",
    date: "24 December 2026",
    title: "ISRO / RRB Bit: ISRO and DRDO quantum satellite mission technology report",
    summary: "Source: PIB",
    examQ: "Which Indian space agency leads the Gaganyaan human spaceflight mission?",
    examA: "Indian Space Research Organisation (ISRO)"
  },
  {
    id: 2026122485,
    lang: "en",
    category: "అంతర్జాతీయం",
    date: "24 December 2026",
    title: "UPSC / SSC Bit: India BRICS and G20 summit treaty policy index report",
    summary: "Source: The Hindu",
    examQ: "Which country holds the BRICS presidency in 2027 after India?",
    examA: "China"
  },
  {
    id: 2026122481,
    lang: "en",
    category: "ఆర్థికం",
    date: "24 December 2026",
    title: "UPSC / SSC Bit: RBI budget policy update on Treasury bills and GST inflation report",
    summary: "Source: Business Standard",
    examQ: "Which institution conducts auctions for 182-day and 364-day Treasury bills in India?",
    examA: "Reserve Bank of India (RBI)"
  },
  {
    id: 2026122482,
    lang: "en",
    category: "క్రీడలు",
    date: "24 December 2026",
    title: "RRB / SSC Bit: India wins U-19 Women T20 Asia Cup world cup qualifier report",
    summary: "Source: The Hindu",
    examQ: "Which team did India defeat in the final to win the U-19 Women T20 Asia Cup?",
    examA: "Sri Lanka"
  },
  {
    id: 2026122483,
    lang: "en",
    category: "అవార్డులు",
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

var appLang = "te";
var customNews = new Array();
var customQuiz = new Array();
var bookmarks = new Array();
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
  if (localStorage.getItem("te_ca_quiz_purged_v1") !== "1") {
    localStorage.removeItem("te_ca_custom_quiz");
    localStorage.setItem("te_ca_quiz_purged_v1", "1");
    customQuiz = new Array();
  } else {
    customQuiz = JSON.parse(localStorage.getItem("te_ca_custom_quiz") || "[]");
  }
  bookmarks = JSON.parse(localStorage.getItem("te_ca_bookmarks") || "[]");
  isDark = localStorage.getItem("te_ca_dark") === "1";
  var savedScale = parseFloat(localStorage.getItem("te_ca_font_scale"));
  if (!isNaN(savedScale)) fontScale = Math.min(1.4, Math.max(0.85, savedScale));
} catch (e) {}

function isExamOnlyItem(item) {
  if (item && item.examQ) return true;
  var rawTitle = String((item && item.title) || "");
  var headlineOnly = rawTitle.replace(/^(?:[^:]{2,35}:\s*)+/, "").trim();
  var text = headlineOnly.toLowerCase();
  if (!text) return false;
  if (EXAM_BLOCK_WORDS.some(function (w) { return text.indexOf(w.toLowerCase()) >= 0; })) {
    return false;
  }
  return EXAM_ALLOW_WORDS.some(function (w) { return text.indexOf(w.toLowerCase()) >= 0; });
}

function getDateByOffset(offset, lang) {
  var monthsTe = ["జనవరి", "ఫిబ్రవరి", "మార్చి", "ఏప్రిల్", "మే", "జూన్", "జూలై", "ఆగస్టు", "సెప్టెంబర్", "అక్టోబర్", "నవంబర్", "డిసెంబర్"];
  var monthsEn = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  var d = new Date();
  d.setDate(d.getDate() + offset);
  var months = lang === "en" ? monthsEn : monthsTe;
  return d.getDate() + " " + months.at(d.getMonth()) + " " + d.getFullYear();
}

function normalizeDateText(t) {
  return String(t || "").replace(/,/g, "").replace(/\s+/g, " ").trim();
}

function matchesDateOffset(itemDate, offset) {
  var d = normalizeDateText(itemDate);
  return d === getDateByOffset(offset, "te") || d === getDateByOffset(offset, "en");
}

function autoFixCategory(item) {
  var t = ((item && item.title) || "") + " " + ((item && item.summary) || "");
  var tl = t.toLowerCase();
  if (/ఇస్రో|డీఆర్డీఓ|ఉపగ్రహ|క్వాంటమ్|క్వాంటం|క్షిపణ|అంతరిక్ష|సాంకేతిక|కృత్రిమ మేధ|isro|drdo|nasa|satellite|missile|rocket|pslv|gslv|gaganyaan|chandrayaan|quantum|semiconductor|artificial intelligence|\bai\b|space|supercomputer|biotech|vaccine|cyber/i.test(t)) {
    return "సైన్స్ & టెక్";
  }
  if (/అవార్డు|పురస్కార|నోబెల్|పద్మ|జ్ఞానపీఠ|award|prize|nobel|padma|bharat ratna|jnanpith|sahitya akademi|booker|oscar|grammy|honour|honor/i.test(t)) {
    return "అవార్డులు";
  }
  if (/క్రీడ|క్రికెట్|హాకీ|టెన్నిస్|బ్యాడ్మింటన్|చెస్|ఒలింపిక్|పతక|టైటిల్|ఛాంపియన్|sport|cricket|hockey|tennis|badminton|chess|olympic|medal|title|champion|world cup|asia cup|fifa|grand slam/i.test(t)) {
    return "క్రీడలు";
  }
  if (/ఆర్థిక|ఆర్బీఐ|సెబీ|జీడీపీ|జీఎస్టీ|బడ్జెట్|ద్రవ్యోల్బణ|బ్యాంక్|economy|economic|rbi|sebi|gdp|gst|budget|inflation|repo rate|bank|fiscal|export|import|rupee|imf|world bank/i.test(t)) {
    return "ఆర్థికం";
  }
  if (/పర్యావరణ|వాతావరణ|రామ్‌సర్|రామ్|పులుల|అభయారణ్య|జాతీయ ఉద్యాన|ఉద్యాన|జీవవైవిధ్య|తుఫాను|భూకంప|environment|climate|ramsar|tiger reserve|wildlife|national park|biodiversity|pollution|forest|cyclone|earthquake|river|glacier|cop\d/i.test(t)) {
    return "పర్యావరణం & భౌగోళికం";
  }
  if (/రాజ్యాంగ|సుప్రీంకోర్టు|హైకోర్టు|పార్లమెంట్|బిల్లు|చట్టం|సవరణ|గవర్నర్|ఎన్నికల కమిషన్|constitution|supreme court|high court|parliament|ordinance|amendment|governor|election commission/i.test(t)) {
    return "రాజ్యాంగం & పాలన";
  }
  if (/నోటిఫికేషన్|డీఎస్సీ|టెట్|ఉద్యోగ|పోస్టుల|భర్తీ|dsc|tet|notification|recruitment|vacancy|exam date|hall ticket/i.test(t)) {
    return "విద్య & ఉద్యోగాలు";
  }
  if (/tgpsc|తెలంగాణ|హైదరాబాద్|telangana|hyderabad/.test(tl)) return "తెలంగాణ";
  if (/appsc|ఆంధ్రప్రదేశ్|అమరావతి|andhra|amaravati/.test(tl)) return "ఆంధ్రప్రదేశ్";
  if (item && VALID_CATS.indexOf(item.category) >= 0) return item.category;
  if (/brics|బ్రిక్స్|g20|జీ20|united nations|imf|who/.test(tl)) return "అంతర్జాతీయం";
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
  var enPapers = ["hindu", "indian express", "mint", "pib", "business standard"];
  var isEnPaperSelected = enPapers.indexOf(activePaper) >= 0;

  return combined.filter(function (item) {
    if (!item || !item.title || !isExamOnlyItem(item)) return false;
    var raw = String(item.title);
    var body = raw.replace(/^(?:[^:]{2,35}:\s*)+/, "").trim();
    if (!body) return false;
    var hasTe = /[\u0C00-\u0C7F]/.test(raw);
    var langOk = isEnPaperSelected
      ? (item.lang === "en" || !hasTe)
      : (item.lang ? item.lang === appLang : (appLang === "te" ? hasTe : !hasTe));
    if (!langOk) return false;
    var inAllowed = ALLOWED_PAPER_KEYS.some(function (k) { return matchesPaper(item, k); });
    if (!inAllowed || !matchesPaper(item, activePaper)) return false;
    var key = normalizeDateText(item.date) + "::" + (item.examQ || body).toLowerCase();
    if (seen[key]) return false;
    seen[key] = true;
    return true;
  }).map(function (item) {
    var cat = autoFixCategory(item);
    var body = String(item.title).replace(/^(?:[^:]{2,35}:\s*)+/, "").trim();
    var catEn = BADGE_EN_MAP[cat] || cat;
    var src = String(item.summary || "").replace(/^(మూలం|Source):\s*/i, "").trim();
    var isEn = appLang === "en";

    var numOrDate = body.match(/(\d+(?:[.,\u2013-]\d+)*\s*(?:\u0C15\u0C4B\u0C1F\u0C4D\u0C32|\u0C32\u0C15\u0C4D\u0C37\u0C32|\u0C36\u0C3E\u0C24\u0C02|%|\u0C21\u0C3F\u0C38\u0C46\u0C02\u0C2C\u0C30\u0C4D|\u0C1C\u0C28\u0C35\u0C30\u0C3F|\u0C2B\u0C3F\u0C2C\u0C4D\u0C30\u0C35\u0C30\u0C3F|\u0C2E\u0C3E\u0C30\u0C4D\u0C1A\u0C3F|\u0C0F\u0C2A\u0C4D\u0C30\u0C3F\u0C32\u0C4D|\u0C2E\u0C47|\u0C1C\u0C42\u0C28\u0C4D|\u0C1C\u0C42\u0C32\u0C48|\u0C06\u0C17\u0C38\u0C4D\u0C1F\u0C41|\u0C38\u0C46\u0C2A\u0C4D\u0C1F\u0C46\u0C02\u0C2C\u0C30\u0C4D|\u0C05\u0C15\u0C4D\u0C1F\u0C4B\u0C2C\u0C30\u0C4D|\u0C28\u0C35\u0C02\u0C2C\u0C30\u0C4D|crore|lakh|percent|December|January|February|March|April|May|June|July|August|September|October|November)?)/i);
    var maskedBody = numOrDate ? body.replace(numOrDate[0], "____") : body;
    var defaultQ = numOrDate
      ? (isEn
          ? ("[" + catEn + "] Fill in the blank from current affairs: \"" + maskedBody + "\"")
          : ("[" + cat + "] \u0C15\u0C30\u0C46\u0C02\u0C1F\u0C4D \u0C05\u0C2B\u0C48\u0C30\u0C4D\u0C38\u0C4D \u0C2C\u0C3F\u0C1F\u0C4D \u2014 \u0C16\u0C3E\u0C33\u0C40\u0C28\u0C3F \u0C2A\u0C42\u0C30\u0C3F\u0C02\u0C1A\u0C02\u0C21\u0C3F: \"" + maskedBody + "\""))
      : (isEn
          ? ("[" + catEn + "] Identify the key exam fact related to: \"" + body + "\"")
          : ("[" + cat + "] \u0C15\u0C3F\u0C02\u0C26\u0C3F \u0C05\u0C02\u0C36\u0C3E\u0C28\u0C3F\u0C15\u0C3F \u0C38\u0C02\u0C2C\u0C02\u0C27\u0C3F\u0C02\u0C1A\u0C3F\u0C28 \u0C2E\u0C41\u0C16\u0C4D\u0C2F \u0C2A\u0C30\u0C40\u0C15\u0C4D\u0C37\u0C3E \u0C35\u0C3E\u0C38\u0C4D\u0C24\u0C35\u0C3E\u0C28\u0C4D\u0C28\u0C3F \u0C17\u0C41\u0C30\u0C4D\u0C24\u0C3F\u0C02\u0C1A\u0C02\u0C21\u0C3F: \"" + body + "\""));
    var defaultA = numOrDate
      ? (numOrDate[0].trim() + (src ? " (" + (isEn ? "Source: " : "\u0C2E\u0C42\u0C32\u0C02: ") + src + ")" : ""))
      : (body + (src ? " (" + (isEn ? "Source: " : "\u0C2E\u0C42\u0C32\u0C02: ") + src + ")" : ""));

    var hasExplicitQA = Boolean(item && item.examQ && item.examA);
    return Object.assign({}, item, {
      category: cat,
      title: normalizeExamPrefix(item.title, cat),
      examQ: hasExplicitQA ? item.examQ : defaultQ,
      examA: hasExplicitQA ? item.examA : defaultA
    });
  });
}

var themeToggleBtn = document.getElementById("theme-toggle");
var pdfBtn = document.getElementById("pdf-btn");
var newsList = document.getElementById("news-list");
var filtersEl = document.getElementById("category-filters");
var searchInput = document.getElementById("search-input");
var bmCount = document.getElementById("bm-count");
var quizList = document.getElementById("quiz-list");

function saveBookmarks() {
  try { localStorage.setItem("te_ca_bookmarks", JSON.stringify(bookmarks)); } catch (e) {}
  if (bmCount) bmCount.textContent = bookmarks.length;
}

function syncBookmarksWithAvailable() {
  var allIds = EXAM_QA_ONLY.concat(customNews).map(function (it) { return it && it.id; });
  var valid = bookmarks.filter(function (id) { return allIds.indexOf(id) >= 0; });
  if (valid.length !== bookmarks.length) {
    bookmarks = valid;
    saveBookmarks();
    updateLangUI();
  }
}

function renderNewsCards() {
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
    qLine.appendChild(document.createTextNode(appLang === "en" ? (item.examQEn || item.examQ) : item.examQ));

    var aLine = document.createElement("div");
    aLine.style.marginTop = "4px";
    var aLabel = document.createElement("strong");
    aLabel.textContent = appLang === "en" ? "Answer: " : "జవాబు: ";
    aLine.appendChild(aLabel);
    aLine.appendChild(document.createTextNode(appLang === "en" ? (item.examAEn || item.examA) : item.examA));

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

function renderNews() {
  if (activeTab === "bookmarks") {
    syncBookmarksWithAvailable();
    if (!newsList) return;
    var savedItems = EXAM_QA_ONLY.concat(customNews).filter(function (it) {
      return it && bookmarks.indexOf(it.id) >= 0;
    });
    if (savedItems.length > 0) {
      var prevLang = appLang;
      var savedLang = savedItems.at(0).lang;
      if (savedLang && savedLang !== appLang) {
        appLang = savedLang;
        renderNewsCards();
        appLang = prevLang;
        return;
      }
    }
  }
  renderNewsCards();
}

function renderExtraFilters() {
  if (!filtersEl || !filtersEl.parentNode) return;
  var bar = document.getElementById("extra-filters-bar");
  if (!bar) {
    bar = document.createElement("div");
    bar.id = "extra-filters-bar";
    bar.style.cssText = "display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:12px;";
    filtersEl.parentNode.insertBefore(bar, filtersEl);
  }
  bar.innerHTML = "";

  var isEn = appLang === "en";
  var dateOptions = [
    ["all", isEn ? "All Dates" : "అన్ని తేదీలు"],
    ["today", isEn ? "Today" : "ఈరోజు"],
    ["yesterday", isEn ? "Yesterday" : "నిన్న"]
  ];

  dateOptions.forEach(function (pair) {
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "filter-btn" + (activeDateFilter === pair.at(0) ? " active" : "");
    btn.textContent = pair.at(1);
    btn.onclick = function () {
      activeDateFilter = pair.at(0);
      renderExtraFilters();
      renderNews();
    };
    bar.appendChild(btn);
  });

  var select = document.createElement("select");
  select.id = "paper-filter-select";
  select.className = "filter-btn";
  select.style.cssText = "margin-left:auto;min-width:165px;";
  ALL_PAPERS.forEach(function (p) {
    var opt = document.createElement("option");
    opt.value = p.at(0);
    opt.textContent = isEn ? p.at(2) : p.at(1);
    if (activePaper === p.at(0)) opt.selected = true;
    select.appendChild(opt);
  });
  select.onchange = function () {
    activePaper = select.value;
    renderNews();
  };
  bar.appendChild(select);
}

function renderFilters() {
  renderExtraFilters();
  if (!filtersEl) return;
  var cats = ["అన్నీ"].concat(VALID_CATS);
  filtersEl.innerHTML = "";
  cats.forEach(function (cat) {
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "filter-btn" + (activeCategory === cat ? " active" : "");
    var label = cat === "అన్నీ"
      ? (appLang === "en" ? "All" : "అన్నీ")
      : (appLang === "en" ? (BADGE_EN_MAP[cat] || cat) : cat);
    btn.textContent = label;
    btn.onclick = function () {
      activeCategory = cat;
      renderFilters();
      renderNews();
    };
    filtersEl.appendChild(btn);
  });
}

function updateSplitLangButtons() {
  var teBtn = document.getElementById("btn-lang-te");
  var enBtn = document.getElementById("btn-lang-en");
  if (!teBtn || !enBtn) return;

  var activeStyle = "background:#ffffff;color:#1d4ed8;font-weight:700;border:2px solid #ffffff;";
  var idleStyle = "background:rgba(255,255,255,0.16);color:#ffffff;font-weight:600;border:1px solid rgba(255,255,255,0.55);";

  teBtn.style.cssText = appLang === "te" ? activeStyle : idleStyle;
  enBtn.style.cssText = appLang === "en" ? activeStyle : idleStyle;
}

function updateLangUI() {
  var isEn = appLang === "en";
  var lBtn = document.getElementById("lang-toggle-btn");
  if (lBtn) lBtn.style.display = "none";

  if (themeToggleBtn) {
    themeToggleBtn.textContent = isEn
      ? (isDark ? "Light Mode" : "Dark Mode")
      : (isDark ? "లైట్ మోడ్" : "డార్క్ మోడ్");
  }
  if (pdfBtn) pdfBtn.textContent = isEn ? "Save PDF" : "PDF సేవ్";
  if (searchInput) {
    searchInput.placeholder = isEn
      ? "Search by topic or keyword..."
      : "అంశం లేదా కీవర్డ్‌తో వెతకండి...";
  }

  document.querySelectorAll(".tab-btn").forEach(function (b) {
    var k = b.dataset.tab;
    if (k === "news") b.textContent = isEn ? "News" : "వార్తలు";
    else if (k === "bookmarks") {
      b.innerHTML = isEn
        ? 'Bookmarks (<span id="bm-count">' + bookmarks.length + "</span>)"
        : 'బుక్‌మార్క్స్ (<span id="bm-count">' + bookmarks.length + "</span>)";
      bmCount = document.getElementById("bm-count");
    } else if (k === "quiz") b.textContent = isEn ? "MCQ Quiz" : "MCQ క్విజ్";
    else if (k === "add") b.textContent = isEn ? "+ Add News" : "+ వార్త చేర్చు";
  });

  updateSplitLangButtons();
}

function setAppLanguage(lang) {
  appLang = lang === "en" ? "en" : "te";
  try { localStorage.setItem("te_ca_lang", appLang); } catch (e) {}
  updateLangUI();
  renderFilters();
  renderNews();
  if (activeTab === "quiz") openQuizPanel();
}

function setThemeDirect(dark) {
  isDark = !!dark;
  document.documentElement.classList.toggle("dark", isDark);
  document.body.classList.toggle("dark", isDark);
  document.documentElement.style.background = isDark ? "#0f172a" : "";
  document.body.style.background = isDark ? "#0f172a" : "";
  document.body.style.color = isDark ? "#f1f5f9" : "";
  try { localStorage.setItem("te_ca_dark", isDark ? "1" : "0"); } catch (e) {}

  document.querySelectorAll("header button, .ctrl-btn").forEach(function (b) {
    var txt = (b.textContent || "").trim();
    if (/^(Dark Mode|Light Mode|డార్క్ మోడ్|లైట్ మోడ్)$/i.test(txt)) {
      b.textContent = appLang === "en"
        ? (isDark ? "Light Mode" : "Dark Mode")
        : (isDark ? "లైట్ మోడ్" : "డార్క్ మోడ్");
    }
  });
}

if (pdfBtn) {
  pdfBtn.onclick = function () {
    var isEn = appLang === "en";
    var scopeLabel = activeTab === "bookmarks"
      ? (isEn ? "Bookmarked News Only (" + bookmarks.length + ")" : "బుక్‌మార్క్ చేసిన వార్తలు మాత్రమే (" + bookmarks.length + ")")
      : (isEn ? "Filtered News" : "ఎంపిక చేసిన వార్తలు");
    var dateLabel = activeDateFilter === "today"
      ? (isEn ? "Today" : "ఈరోజు")
      : (activeDateFilter === "yesterday" ? (isEn ? "Yesterday" : "నిన్న") : (isEn ? "All Dates" : "అన్ని తేదీలు"));
    var paperObj = ALL_PAPERS.find(function (p) { return p.at(0) === activePaper; });
    var paperLabel = paperObj ? (isEn ? paperObj.at(2) : paperObj.at(1)) : (isEn ? "All Papers" : "అన్ని పత్రికలు");

    var banner = document.getElementById("pdf-filter-banner");
    if (!banner && newsList && newsList.parentNode) {
      banner = document.createElement("div");
      banner.id = "pdf-filter-banner";
      banner.style.cssText = "padding:8px 12px;margin-bottom:10px;border-radius:8px;background:#eff6ff;color:#1e3a8a;font-weight:700;border:1px solid #bfdbfe;";
      newsList.parentNode.insertBefore(banner, newsList);
    }
    if (banner) {
      banner.textContent = scopeLabel + " | " + (isEn ? "Date: " : "తేదీ: ") + dateLabel + " | " + (isEn ? "Paper: " : "పత్రిక: ") + paperLabel;
    }
    window.print();
  };
}

function getGuaranteedQuizItems() {
  var isEn = appLang === "en";
  var pool = new Array();
  if (Array.isArray(window.LOCAL_DAILY_NEWS)) pool = pool.concat(window.LOCAL_DAILY_NEWS);
  if (typeof customNews !== "undefined" && Array.isArray(customNews)) pool = pool.concat(customNews);
  if (typeof EXAM_QA_ONLY !== "undefined" && Array.isArray(EXAM_QA_ONLY)) pool = pool.concat(EXAM_QA_ONLY);

  var seen = {};
  var items = pool.filter(function (it) {
    if (!it || !it.title) return false;
    var k = String(it.title).trim();
    if (seen[k]) return false;
    seen[k] = true;
    return true;
  }).slice(0, 10);

  var allAnswers = items.map(function (it) {
    return String(it.examA || it.category || "జాతీయం").trim();
  });

  return items.map(function (it, idx) {
    var body = String(it.title || "").replace(/^(?:[^:]{2,35}:\s*)+/, "").trim();
    var correct = String(it.examA || it.category || "జాతీయం").trim();
    var others = new Array();
    allAnswers.forEach(function (a) {
      if (a && a !== correct && others.indexOf(a) === -1) others.push(a);
    });
    ["తెలంగాణ", "ఆంధ్రప్రదేశ్", "జాతీయం", "ఆర్థికం"].forEach(function (fb) {
      if (fb !== correct && others.indexOf(fb) === -1) others.push(fb);
    });
    var opts = [
      correct,
      others.at(idx % others.length),
      others.at((idx + 1) % others.length),
      others.at((idx + 2) % others.length)
    ];
    var shift = idx % opts.length;
    var rot = opts.slice(shift).concat(opts.slice(0, shift));
    return {
      q: it.examQ || (isEn ? ("Key exam point from: " + body) : ("పరీక్షా బిట్: " + body)),
      options: rot,
      answer: rot.indexOf(correct),
      explanation: correct
    };
  });
}

function renderGuaranteedQuiz() {
  var quizSec = document.getElementById("quiz-section");
  if (!quizSec) {
    quizSec = document.createElement("section");
    quizSec.id = "quiz-section";
    (document.querySelector("main") || document.body).appendChild(quizSec);
  }
  var box = document.getElementById("quiz-list");
  if (!box) {
    box = document.createElement("div");
    box.id = "quiz-list";
    quizSec.appendChild(box);
  }
  quizList = box;
  box.hidden = false;
  box.classList.remove("hidden");
  box.style.setProperty("display", "block", "important");

  var isEn = appLang === "en";
  var list = getGuaranteedQuizItems();
  answered = {};
  score = 0;
  var sEl = document.getElementById("score");
  var tEl = document.getElementById("total-q");
  if (sEl) sEl.textContent = "0";
  if (tEl) tEl.textContent = String(list.length);

  box.innerHTML = "";

  var summaryCard = document.createElement("div");
  summaryCard.id = "quiz-summary-card";
  summaryCard.className = "card";
  summaryCard.style.cssText = "display:none;margin-top:12px;text-align:center;background:#eff6ff;color:#0f172a;border:1px solid #bfdbfe;";
  var msg = document.createElement("h3");
  msg.id = "quiz-summary-text";
  summaryCard.appendChild(msg);
  var retryBtn = document.createElement("button");
  retryBtn.type = "button";
  retryBtn.className = "filter-btn active";
  retryBtn.style.marginTop = "8px";
  retryBtn.textContent = isEn ? "Try Again" : "మళ్లీ ప్రయత్నించండి";
  retryBtn.onclick = renderGuaranteedQuiz;
  summaryCard.appendChild(retryBtn);

  list.forEach(function (qItem, qi) {
    var card = document.createElement("div");
    card.className = "card";
    card.style.marginBottom = "12px";

    var h3 = document.createElement("h3");
    h3.textContent = (qi + 1) + ". " + qItem.q;
    card.appendChild(h3);

    var exp = document.createElement("p");
    exp.style.cssText = "display:none;margin-top:8px;font-weight:700;";
    exp.textContent = (isEn ? "Answer: " : "జవాబు: ") + qItem.explanation;

    qItem.options.forEach(function (optText, oi) {
      var ob = document.createElement("button");
      ob.type = "button";
      ob.className = "option-btn";
      ob.style.cssText = "display:block;width:100%;text-align:left;margin-top:6px;padding:9px 12px;border-radius:8px;border:1px solid #cbd5e1;cursor:pointer;";
      ob.textContent = optText;
      ob.onclick = function () {
        if (answered[qi]) return;
        answered[qi] = true;
        if (oi === qItem.answer) {
          score++;
          ob.style.background = "#dcfce7";
          ob.style.borderColor = "#16a34a";
        } else {
          ob.style.background = "#fee2e2";
          ob.style.borderColor = "#dc2626";
          var allBtns = card.querySelectorAll(".option-btn");
          if (allBtns[qItem.answer]) {
            allBtns[qItem.answer].style.background = "#dcfce7";
            allBtns[qItem.answer].style.borderColor = "#16a34a";
          }
        }
        if (sEl) sEl.textContent = String(score);
        exp.style.display = "block";
        if (Object.keys(answered).length >= list.length) {
          msg.textContent = isEn
            ? ("Final Score: " + score + " / " + list.length)
            : ("మొత్తం స్కోరు: " + score + " / " + list.length);
          summaryCard.style.display = "block";
        }
      };
      card.appendChild(ob);
    });

    card.appendChild(exp);
    box.appendChild(card);
  });

  box.appendChild(summaryCard);
}

var renderQuiz = renderGuaranteedQuiz;
var renderAutoQuiz = renderGuaranteedQuiz;

var resetQuizBtn = document.getElementById("reset-quiz");
if (resetQuizBtn) resetQuizBtn.onclick = renderGuaranteedQuiz;

function openQuizPanel() {
  activeTab = "quiz";
  var newsSec = document.getElementById("news-section");
  var addSec = document.getElementById("add-section");
  var quizSec = document.getElementById("quiz-section");
  if (newsSec) newsSec.style.setProperty("display", "none", "important");
  if (addSec) addSec.style.setProperty("display", "none", "important");
  if (!quizSec) {
    quizSec = document.createElement("section");
    quizSec.id = "quiz-section";
    (document.querySelector("main") || document.body).appendChild(quizSec);
  }
  quizSec.hidden = false;
  quizSec.classList.remove("hidden");
  quizSec.style.setProperty("display", "block", "important");
  quizSec.style.setProperty("visibility", "visible", "important");
  renderGuaranteedQuiz();
}

function openNonQuizPanel(tabName) {
  activeTab = tabName || "news";
  var newsSec = document.getElementById("news-section");
  var addSec = document.getElementById("add-section");
  var quizSec = document.getElementById("quiz-section");
  if (quizSec) quizSec.style.setProperty("display", "none", "important");
  if (activeTab === "add") {
    if (newsSec) newsSec.style.setProperty("display", "none", "important");
    if (addSec) {
      addSec.hidden = false;
      addSec.classList.remove("hidden");
      addSec.style.setProperty("display", "block", "important");
    }
  } else {
    if (addSec) addSec.style.setProperty("display", "none", "important");
    if (newsSec) {
      newsSec.hidden = false;
      newsSec.classList.remove("hidden");
      newsSec.style.setProperty("display", "block", "important");
    }
    renderFilters();
    renderNews();
  }
}

document.addEventListener("click", function (ev) {
  var btn = ev.target && ev.target.closest ? ev.target.closest("button") : null;
  if (!btn) return;
  var txt = (btn.textContent || "").trim();
  if (/^(Dark Mode|Light Mode|డార్క్ మోడ్|లైట్ మోడ్)$/i.test(txt)) {
    ev.preventDefault();
    ev.stopImmediatePropagation();
    setThemeDirect(!isDark);
    return;
  }
  if (btn.classList.contains("tab-btn")) {
    var tab = btn.getAttribute("data-tab") || "news";
    ev.preventDefault();
    ev.stopImmediatePropagation();
    document.querySelectorAll(".tab-btn").forEach(function (b) {
      b.classList.toggle("active", b === btn);
    });
    if (tab === "quiz") openQuizPanel();
    else openNonQuizPanel(tab);
  }
}, true);

(function mountSplitLangButtons() {
  var controls = document.querySelector(".header-controls");
  if (!controls) return;
  var singleBtn = document.getElementById("lang-toggle-btn");
  if (singleBtn) singleBtn.style.display = "none";
  if (!document.getElementById("btn-lang-te")) {
    var teBtn = document.createElement("button");
    teBtn.type = "button";
    teBtn.id = "btn-lang-te";
    teBtn.className = "ctrl-btn";
    teBtn.textContent = "తెలుగు";
    teBtn.onclick = function () { setAppLanguage("te"); };
    controls.insertBefore(teBtn, controls.firstChild);
  }
  if (!document.getElementById("btn-lang-en")) {
    var enBtn = document.createElement("button");
    enBtn.type = "button";
    enBtn.id = "btn-lang-en";
    enBtn.className = "ctrl-btn";
    enBtn.textContent = "English";
    enBtn.onclick = function () { setAppLanguage("en"); };
    var teRef = document.getElementById("btn-lang-te");
    controls.insertBefore(enBtn, teRef ? teRef.nextSibling : controls.firstChild);
  }
  updateSplitLangButtons();
})();

var feed = document.createElement("script");
feed.src = "./daily-feed.js?t=" + Date.now();
feed.onload = function () {
  if (Array.isArray(window.LOCAL_DAILY_NEWS)) customNews = window.LOCAL_DAILY_NEWS;
  if (Array.isArray(window.LOCAL_DAILY_QUIZ)) customQuiz = window.LOCAL_DAILY_QUIZ;
  renderFilters();
  renderNews();
  if (activeTab === "quiz") openQuizPanel();
};
document.body.appendChild(feed);

setThemeDirect(isDark);
syncBookmarksWithAvailable();
updateLangUI();
renderFilters();
renderNews();
if (activeTab === "quiz") openQuizPanel();


function fixFeedLanguages(list) {
  if (!Array.isArray(list)) return [];
  return list.map(function (item) {
    if (!item || !item.title) return item;
    var body = String(item.title).replace(/^(?:[^:]{2,35}:\s*)+/, "").trim();
    var hasTelugu = /[\u0C00-\u0C7F]/.test(body);
    return Object.assign({}, item, {
      lang: hasTelugu ? "te" : "en"
    });
  });
}

var _baseGetAllNews = getAllNews;
getAllNews = function () {
  customNews = fixFeedLanguages(customNews);
  return _baseGetAllNews();
};
(function wireAddAndBackup() {
  var addSec = document.getElementById("add-section");
  if (!addSec) return;

  var buttons = Array.prototype.slice.call(addSec.querySelectorAll("button"));
  buttons.forEach(function (btn) {
    var label = (btn.textContent || "").trim();

    if (/Export|డౌన్‌లోడ్|డౌన్లోడ్/i.test(label)) {
      btn.onclick = function () {
        var payload = {
          version: 1,
          exportedAt: new Date().toISOString(),
          customNews: customNews,
          customQuiz: customQuiz,
          bookmarks: bookmarks
        };
        var blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
        var url = URL.createObjectURL(blob);
        var a = document.createElement("a");
        a.href = url;
        a.download = "current-affairs-backup.json";
        a.click();
        URL.revokeObjectURL(url);
      };
    }

    if (/Import|అప్‌లోడ్|అప్లోడ్/i.test(label)) {
      btn.onclick = function () {
        var picker = document.createElement("input");
        picker.type = "file";
        picker.accept = ".json,application/json";
        picker.onchange = function () {
          var file = picker.files && picker.files[0];
          if (!file) return;
          var reader = new FileReader();
          reader.onload = function () {
            try {
              var data = JSON.parse(String(reader.result || "{}"));
              if (Array.isArray(data.customNews)) customNews = fixFeedLanguages(data.customNews);
              if (Array.isArray(data.customQuiz)) customQuiz = data.customQuiz;
              if (Array.isArray(data.bookmarks)) bookmarks = data.bookmarks;
              localStorage.setItem("te_ca_custom_news", JSON.stringify(customNews));
              localStorage.setItem("te_ca_custom_quiz", JSON.stringify(customQuiz));
              localStorage.setItem("te_ca_bookmarks", JSON.stringify(bookmarks));
              saveBookmarks();
              renderFilters();
              renderNews();
            } catch (err) {}
          };
          reader.readAsText(file);
        };
        picker.click();
      };
    }
  });

  var forms = Array.prototype.slice.call(addSec.querySelectorAll("form"));
  if (forms[0]) {
    forms[0].onsubmit = function (ev) {
      ev.preventDefault();
      var inputs = forms[0].querySelectorAll("input, textarea");
      var sel = forms[0].querySelector("select");
      var title = inputs[0] ? inputs[0].value.trim() : "";
      var dateVal = inputs[1] ? inputs[1].value.trim() : getDateByOffset(0, appLang);
      var summary = inputs[2] ? inputs[2].value.trim() : "";
      if (!title) return;
      var newItem = {
        id: Date.now(),
        category: sel ? sel.value : "జాతీయం",
        lang: /[\u0C00-\u0C7F]/.test(title) ? "te" : "en",
        date: dateVal || getDateByOffset(0, appLang),
        title: title,
        summary: summary || (appLang === "en" ? "Source: PIB" : "మూలం: PIB"),
        isCustom: true
      };
      customNews.unshift(newItem);
      try { localStorage.setItem("te_ca_custom_news", JSON.stringify(customNews)); } catch (e) {}
      forms[0].reset();
      renderFilters();
      renderNews();
    };
  }
})();

customNews = fixFeedLanguages(customNews);
renderFilters();
renderNews();

(function addExtraPapersAndFontControls() {
  var extraPapers = [
    ["news18", "News18 Telugu", "News18 Telugu"],
    ["etv bharat", "ETV Bharat", "ETV Bharat"],
    ["bbc", "BBC", "BBC"],
    ["india today", "India Today", "India Today"],
    ["vajiram", "Vajiram & Ravi", "Vajiram & Ravi"],
    ["mongabay", "Mongabay India", "Mongabay India"],
    ["ndtv", "NDTV", "NDTV"],
    ["dd news", "DD News", "DD News"],
    ["impri", "IMPRI", "IMPRI"],
    ["frontline", "Frontline Magazine", "Frontline Magazine"],
    ["suryaa", "Suryaa News", "Suryaa News"],
    ["disha", "Disha Daily", "Disha Daily"],
    ["asianet", "Asianet News Telugu", "Asianet News Telugu"],
    ["teluguone", "TeluguOne", "TeluguOne"]
  ];

  extraPapers.forEach(function (entry) {
    var exists = ALL_PAPERS.some(function (p) { return p.at(0) === entry.at(0); });
    if (!exists) ALL_PAPERS.push(entry);
    if (ALLOWED_PAPER_KEYS.indexOf(entry.at(0)) === -1) {
      ALLOWED_PAPER_KEYS.push(entry.at(0));
    }
  });

  function applyFontScale() {
    document.documentElement.style.fontSize = Math.round(fontScale * 100) + "%";
    try { localStorage.setItem("te_ca_font_scale", String(fontScale)); } catch (e) {}
  }

  var decBtn = document.getElementById("font-dec");
  var incBtn = document.getElementById("font-inc");

  if (!decBtn || !incBtn) {
    document.querySelectorAll("header button, .ctrl-btn").forEach(function (b) {
      var label = (b.textContent || "").trim();
      if (label === "A-") decBtn = b;
      if (label === "A+") incBtn = b;
    });
  }

  if (decBtn) {
    decBtn.onclick = function () {
      fontScale = Math.max(0.85, Math.round((fontScale - 0.1) * 100) / 100);
      applyFontScale();
    };
  }

  if (incBtn) {
    incBtn.onclick = function () {
      fontScale = Math.min(1.4, Math.round((fontScale + 0.1) * 100) / 100);
      applyFontScale();
    };
  }

  applyFontScale();
  renderFilters();
  renderNews();
})();

(function bindLiveSearch() {
  var box = document.getElementById("search-input") || document.querySelector("input[type='search'], input[placeholder*='వెతకండి'], input[placeholder*='Search']");
  if (!box) return;
  searchInput = box;

  var timer = null;
  box.addEventListener("input", function () {
    clearTimeout(timer);
    timer = setTimeout(function () {
      if (activeTab !== "news" && activeTab !== "bookmarks") {
        openNonQuizPanel("news");
        return;
      }
      renderNews();
    }, 120);
  });

  box.addEventListener("keydown", function (ev) {
    if (ev.key === "Escape") {
      box.value = "";
      renderNews();
    }
  });
})();
EXAM_QA_ONLY.push(
  {
    id: 2026122591,
    lang: "te",
    category: "రాజ్యాంగం & పాలన",
    date: getDateByOffset(0, "te"),
    title: "UPSC / SSC Bit: రాజ్యాంగంలోని ఆర్టికల్ 32 ద్వారా సుప్రీంకోర్టు రిట్ అధికారాలు",
    summary: "మూలం: PIB",
    examQ: "ప్రాథమిక హక్కుల అమలు కోసం నేరుగా సుప్రీంకోర్టును ఆశ్రయించే హక్కు ఏ ఆర్టికల్ కింద ఉంది?",
    examA: "ఆర్టికల్ 32 (రాజ్యాంగ పరిహారపు హక్కు)"
  },
  {
    id: 2026122592,
    lang: "en",
    category: "రాజ్యాంగం & పాలన",
    date: getDateByOffset(0, "en"),
    title: "UPSC / SSC Bit: Supreme Court writ jurisdiction under Article 32 of the Constitution",
    summary: "Source: PIB",
    examQ: "Which Article of the Indian Constitution guarantees the right to move the Supreme Court for enforcement of Fundamental Rights?",
    examA: "Article 32 (Right to Constitutional Remedies)"
  }
);

renderFilters();
renderNews();

var COMPETITIVE_MCQS_EN = [{"q":"Which river originates at Mahabaleshwar and flows through Telangana and Andhra Pradesh?","options":["Godavari","Krishna","Mahanadi","Kaveri"],"answer":1,"explanation":"Krishna rises at Mahabaleshwar and meets the Bay of Bengal at Hamsaladeevi."},{"q":"Which Constitutional Amendment lowered India's voting age from 21 to 18 years?","options":["42nd Amendment","44th Amendment","61st Amendment","73rd Amendment"],"answer":2,"explanation":"The 61st Amendment Act, 1988 amended Article 326."},{"q":"Ramappa Temple (UNESCO site) is located in which district of Telangana?","options":["Mulugu","Warangal","Karimnagar","Siddipet"],"answer":0,"explanation":"Located at Palampet in Mulugu district; UNESCO status in 2021."},{"q":"Which UN organ is headquartered at The Hague in the Netherlands?","options":["Security Council","General Assembly","Trusteeship Council","International Court of Justice"],"answer":3,"explanation":"The ICJ sits at the Peace Palace in The Hague."},{"q":"Which gas primarily depletes the stratospheric ozone layer?","options":["Methane","Chlorofluorocarbons","Argon","Nitrous oxide"],"answer":1,"explanation":"CFCs release chlorine atoms under UV light that destroy ozone."},{"q":"Who serves as the ex-officio Chairperson of NITI Aayog?","options":["President of India","Union Finance Minister","Prime Minister of India","Cabinet Secretary"],"answer":2,"explanation":"Formed on 1 January 2015, NITI Aayog is chaired by the Prime Minister."},{"q":"Papikonda National Park lies along which river in Andhra Pradesh?","options":["Godavari","Pennar","Tungabhadra","Nagavali"],"answer":0,"explanation":"Papikonda National Park spans the Eastern Ghats along the Godavari basin."},{"q":"What is the SI unit of electrical resistance?","options":["Volt","Ampere","Watt","Ohm"],"answer":3,"explanation":"Electrical resistance is measured in Ohms."},{"q":"Which Five-Year Plan adopted the Mahalanobis heavy-industry model?","options":["First Plan","Second Plan","Third Plan","Fifth Plan"],"answer":1,"explanation":"The Second Plan (1956-1961) focused on heavy industries."},{"q":"Under which Article is a Money Bill defined in Parliament?","options":["Article 108","Article 112","Article 110","Article 123"],"answer":2,"explanation":"Article 110 defines a Money Bill certified by the Lok Sabha Speaker."}];
var COMPETITIVE_MCQS_TE = [{"q":"మహాబలేశ్వరం వద్ద జన్మించి తెలంగాణ, ఏపీ గుండా ప్రవహించే నది ఏది?","options":["గోదావరి","కృష్ణా","మహానది","కావేరి"],"answer":1,"explanation":"కృష్ణా నది మహాబలేశ్వరంలో పుట్టి హంసలదీవి వద్ద సముద్రంలో కలుస్తుంది."},{"q":"ఓటు వయస్సును 21 నుంచి 18 ఏళ్లకు తగ్గించిన రాజ్యాంగ సవరణ ఏది?","options":["42వ సవరణ","44వ సవరణ","61వ సవరణ","73వ సవరణ"],"answer":2,"explanation":"1988 నాటి 61వ సవరణ ఆర్టికల్ 326ను సవరించింది."},{"q":"యునెస్కో గుర్తింపు పొందిన రామప్ప ఆలయం ఏ జిల్లాలో ఉంది?","options":["ములుగు","వరంగల్","కరీంనగర్","సిద్దిపేట"],"answer":0,"explanation":"ములుగు జిల్లా పాలంపేటలో ఉంది (2021 యునెస్కో గుర్తింపు)."},{"q":"ది హేగ్‌లో ప్రధాన కార్యాలయం కలిగిన ఐరాస అంగం ఏది?","options":["భద్రతా మండలి","సాధారణ సభ","ధర్మకర్తృత్వ మండలి","అంతర్జాతీయ న్యాయస్థానం"],"answer":3,"explanation":"అంతర్జాతీయ న్యాయస్థానం (ICJ) ది హేగ్‌లోని పీస్ ప్యాలెస్‌లో ఉంది."},{"q":"ఓజోన్ పొర క్షీణతకు ప్రధాన కారణమయ్యే వాయువు ఏది?","options":["మీథేన్","క్లోరోఫ్లోరో కార్బన్లు","ఆర్గాన్","నైట్రస్ ఆక్సైడ్"],"answer":1,"explanation":"CFCs అతినీలలోహిత కిరణాల వల్ల ఓజోన్ అణువులను విచ్ఛిన్నం చేస్తాయి."},{"q":"నీతి ఆయోగ్ ఎక్స్-అఫీషియో చైర్‌పర్సన్‌గా ఎవరు వ్యవహరిస్తారు?","options":["రాష్ట్రపతి","కేంద్ర ఆర్థిక మంత్రి","ప్రధానమంత్రి","కేబినెట్ కార్యదర్శి"],"answer":2,"explanation":"2015 జనవరి 1న ఏర్పాటైన నీతి ఆయోగ్‌కు ప్రధానమంత్రి అధ్యక్షుడు."},{"q":"పాపికొండలు జాతీయ ఉద్యానవనం ఏ నది వెంట విస్తరించి ఉంది?","options":["గోదావరి","పెన్నా","తుంగభద్ర","నాగావళి"],"answer":0,"explanation":"పాపికొండలు గోదావరి పరివాహక ప్రాంతంలో ఉంది."},{"q":"విద్యుత్ నిరోధం (Electrical Resistance) యొక్క SI ప్రమాణం ఏమిటి?","options":["వోల్ట్","ఆంపియర్","వాట్","ఓమ్"],"answer":3,"explanation":"విద్యుత్ నిరోధాన్ని ఓమ్‌లో కొలుస్తారు."},{"q":"మహలనోబిస్ నమూనా ఆధారంగా రూపొందించిన పంచవర్ష ప్రణాళిక ఏది?","options":["మొదటి ప్రణాళిక","రెండో ప్రణాళిక","మూడో ప్రణాళిక","ఐదో ప్రణాళిక"],"answer":1,"explanation":"రెండో పంచవర్ష ప్రణాళిక (1956-1961) భారీ పరిశ్రమలపై దృష్టి పెట్టింది."},{"q":"పార్లమెంట్‌లో ద్రవ్య బిల్లును నిర్వచించే రాజ్యాంగ ఆర్టికల్ ఏది?","options":["ఆర్టికల్ 108","ఆర్టికల్ 112","ఆర్టికల్ 110","ఆర్టికల్ 123"],"answer":2,"explanation":"ఆర్టికల్ 110 ద్రవ్య బిల్లును నిర్వచిస్తుంది."}];
function shuffleExamItem(item) {
  var order = [0, 1, 2, 3];
  for (var i = order.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var tmp = order[i]; order[i] = order[j]; order[j] = tmp;
  }
  var opts = order.map(function (k) { return item.options[k]; });
  var a = order.indexOf(item.answer);
  return { q: item.q, options: opts, answer: a, explanation: opts[a] + ' - ' + item.explanation };
}
getGuaranteedQuizItems = function () {
  var bank = (appLang === 'en' ? COMPETITIVE_MCQS_EN : COMPETITIVE_MCQS_TE).slice();
  for (var i = bank.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var t = bank[i]; bank[i] = bank[j]; bank[j] = t;
  }
  return bank.map(shuffleExamItem);
};
var _origUpdateLangQuizBar = updateLangUI;
updateLangUI = function () {
  _origUpdateLangQuizBar();
  var isEn = appLang === 'en';
  var resetBtn = document.getElementById('reset-quiz');
  if (resetBtn) resetBtn.textContent = isEn ? 'Retry Quiz' : 'మళ్లీ రాయండి';
  var sEl = document.getElementById('score');
  if (sEl && sEl.parentElement) {
    var html = sEl.parentElement.innerHTML;
    sEl.parentElement.innerHTML = isEn ? html.replace(/స్కోర్\s*:/g, 'Score:') : html.replace(/Score\s*:/g, 'స్కోర్:');
  }
};
updateLangUI();
if (activeTab === 'quiz') openQuizPanel();

COMPETITIVE_MCQS_EN = COMPETITIVE_MCQS_EN.concat([{"q":"Kaleshwaram Lift Irrigation Project is constructed across which river in Telangana?","options":["Krishna","Godavari","Musi","Manjira"],"answer":1,"explanation":"Kaleshwaram (Medigadda, Annaram, Sundilla barrages) is built on the Godavari River."},{"q":"Which Article of the Indian Constitution provides for the abolition of Untouchability?","options":["Article 14","Article 15","Article 17","Article 19"],"answer":2,"explanation":"Article 17 abolishes untouchability and forbids its practice in any form."},{"q":"Pulicat Lake, India's second-largest brackish water lagoon, lies on the border of which two states?","options":["Andhra Pradesh and Tamil Nadu","Andhra Pradesh and Odisha","Telangana and Andhra Pradesh","Tamil Nadu and Kerala"],"answer":0,"explanation":"Pulicat Lake borders Tirupati district (Andhra Pradesh) and Tiruvallur district (Tamil Nadu)."},{"q":"Which vitamin is synthesized in human skin upon exposure to sunlight (UV-B rays)?","options":["Vitamin A","Vitamin B12","Vitamin C","Vitamin D"],"answer":3,"explanation":"UV-B rays convert 7-dehydrocholesterol in the skin into Vitamin D3."},{"q":"Who founded the Satavahana dynasty with early centres in the Deccan including Kotilingala?","options":["Gautamiputra Satakarni","Simuka","Hala","Yajna Sri Satakarni"],"answer":1,"explanation":"Simuka founded the Satavahana dynasty in the Deccan region."},{"q":"Which Constitutional Amendment granted constitutional status to Panchayati Raj Institutions?","options":["42nd Amendment","61st Amendment","73rd Amendment","74th Amendment"],"answer":2,"explanation":"The 73rd Amendment Act, 1992 added Part IX and the Eleventh Schedule."},{"q":"Amrabad Tiger Reserve is located in which region of Telangana?","options":["Nallamala Hills","Ananthagiri Hills","Adilabad Plains","Khammam Agency"],"answer":0,"explanation":"Amrabad Tiger Reserve lies in the Nallamala Hills (Nagarkurnool and Nalgonda districts)."},{"q":"Which instrument is used to measure atmospheric pressure?","options":["Hygrometer","Anemometer","Lactometer","Barometer"],"answer":3,"explanation":"A barometer measures atmospheric pressure."},{"q":"The headquarters of the Asian Development Bank (ADB) is located in which city?","options":["Singapore","Mandaluyong (Metro Manila)","Jakarta","Bangkok"],"answer":1,"explanation":"ADB is headquartered in Mandaluyong, Metro Manila, Philippines."},{"q":"Which Article empowers the President of India to promulgate Ordinances when Parliament is in recess?","options":["Article 72","Article 110","Article 123","Article 213"],"answer":2,"explanation":"Article 123 applies to the President (Article 213 applies to State Governors)."},{"q":"Kondapochamma Sagar reservoir is located in which district of Telangana?","options":["Siddipet","Nizamabad","Nalgonda","Mahabubnagar"],"answer":0,"explanation":"Kondapochamma Sagar is situated in Markook mandal of Siddipet district."},{"q":"Which metal remains liquid at standard room temperature?","options":["Gallium","Sodium","Lead","Mercury"],"answer":3,"explanation":"Mercury (Hg) is a liquid metal at standard room temperature."},{"q":"Araku Valley is situated in which mountain range of Andhra Pradesh?","options":["Aravalli Range","Eastern Ghats","Vindhya Range","Satpura Range"],"answer":1,"explanation":"Araku Valley lies in the Eastern Ghats in Alluri Sitharama Raju district."},{"q":"Who authored the classical Prakrit anthology 'Gaha Sattasai' (Gatha Saptashati)?","options":["Nagarjuna","Gunadhya","Hala","Kalidasa"],"answer":2,"explanation":"Satavahana king Hala compiled the 700-verse Prakrit anthology Gaha Sattasai."},{"q":"Which tax in India is a direct tax collected by the Central Government?","options":["Income Tax","GST","Customs Duty","Excise Duty on petrol"],"answer":0,"explanation":"Income Tax is levied directly on income and cannot be shifted to another payer."}]);
COMPETITIVE_MCQS_TE = COMPETITIVE_MCQS_TE.concat([{"q":"తెలంగాణలో కాళేశ్వరం ఎత్తిపోతల పథకం ఏ నదిపై నిర్మించారు?","options":["కృష్ణా","గోదావరి","మూసీ","మంజీరా"],"answer":1,"explanation":"కాళేశ్వరం ప్రాజెక్టు (మేడిగడ్డ, అన్నారం, సుందిళ్ల బ్యారేజీలు) గోదావరి నదిపై ఉంది."},{"q":"అంటరానితనాన్ని నిషేధించే భారత రాజ్యాంగ ఆర్టికల్ ఏది?","options":["ఆర్టికల్ 14","ఆర్టికల్ 15","ఆర్టికల్ 17","ఆర్టికల్ 19"],"answer":2,"explanation":"ఆర్టికల్ 17 అంటరానితనాన్ని ఏ రూపంలోనైనా నిషేధిస్తుంది."},{"q":"భారతదేశంలో రెండో అతిపెద్ద ఉప్పునీటి సరస్సు 'పులికాట్' ఏ రెండు రాష్ట్రాల సరిహద్దులో ఉంది?","options":["ఆంధ్రప్రదేశ్ - తమిళనాడు","ఆంధ్రప్రదేశ్ - ఒడిశా","తెలంగాణ - ఆంధ్రప్రదేశ్","తమిళనాడు - కేరళ"],"answer":0,"explanation":"పులికాట్ సరస్సు తిరుపతి (ఏపీ) మరియు తిరువళ్లూరు (తమిళనాడు) జిల్లాల సరిహద్దులో ఉంది."},{"q":"సూర్యరశ్మి (UV-B కిరణాలు) తగిలినప్పుడు మానవ చర్మంలో తయారయ్యే విటమిన్ ఏది?","options":["విటమిన్ A","విటమిన్ B12","విటమిన్ C","విటమిన్ D"],"answer":3,"explanation":"సూర్యరశ్మిలోని UV-B కిరణాల వల్ల చర్మంలో విటమిన్ D3 ఉత్పత్తి అవుతుంది."},{"q":"కోటిలింగాల సహా దక్కన్‌లో తొలి కేంద్రాలుగా శాతవాహన రాజవంశాన్ని స్థాపించినవారు ఎవరు?","options":["గౌతమీపుత్ర శాతకర్ణి","సిముఖుడు","హాలుడు","యజ్ఞశ్రీ శాతకర్ణి"],"answer":1,"explanation":"శాతవాహన వంశ స్థాపకుడు సిముఖుడు."},{"q":"పంచాయతీరాజ్ సంస్థలకు రాజ్యాంగ హోదా కల్పించిన సవరణ ఏది?","options":["42వ సవరణ","61వ సవరణ","73వ సవరణ","74వ సవరణ"],"answer":2,"explanation":"1992 నాటి 73వ రాజ్యాంగ సవరణ IXవ భాగాన్ని, 11వ షెడ్యూల్‌ను చేర్చింది."},{"q":"అమ్రాబాద్ పులుల అభయారణ్యం తెలంగాణలోని ఏ కొండ ప్రాంతంలో ఉంది?","options":["నల్లమల కొండలు","అనంతగిరి కొండలు","ఆదిలాబాద్ మైదానం","ఖమ్మం ఏజెన్సీ"],"answer":0,"explanation":"అమ్రాబాద్ పులుల అభయారణ్యం నాగర్‌కర్నూల్, నల్గొండ జిల్లాల నల్లమల కొండల్లో ఉంది."},{"q":"వాతావరణ పీడనాన్ని కొలవడానికి ఉపయోగించే పరికరం ఏది?","options":["హైగ్రోమీటర్","అనిమోమీటర్","లాక్టోమీటర్","బారోమీటర్"],"answer":3,"explanation":"వాతావరణ పీడనాన్ని బారోమీటర్‌తో కొలుస్తారు."},{"q":"ఆసియా అభివృద్ధి బ్యాంకు (ADB) ప్రధాన కార్యాలయం ఏ నగరంలో ఉంది?","options":["సింగపూర్","మండలుయోంగ్ (మెట్రో మనీలా)","జకార్తా","బ్యాంకాక్"],"answer":1,"explanation":"ADB ప్రధాన కార్యాలయం ఫిలిప్పీన్స్‌లోని మెట్రో మనీలాలో ఉంది."},{"q":"పార్లమెంట్ సమావేశాల్లో లేని సమయంలో రాష్ట్రపతికి ఆర్డినెన్స్ జారీ చేసే అధికారం ఇచ్చే ఆర్టికల్ ఏది?","options":["ఆర్టికల్ 72","ఆర్టికల్ 110","ఆర్టికల్ 123","ఆర్టికల్ 213"],"answer":2,"explanation":"రాష్ట్రపతి ఆర్డినెన్స్ అధికారం ఆర్టికల్ 123 (గవర్నర్‌కు ఆర్టికల్ 213)."},{"q":"కొండపోచమ్మ సాగర్ జలాశయం తెలంగాణలోని ఏ జిల్లాలో ఉంది?","options":["సిద్దిపేట","నిజామాబాద్","నల్గొండ","మహబూబ్‌నగర్"],"answer":0,"explanation":"కొండపోచమ్మ సాగర్ సిద్దిపేట జిల్లా మర్కూక్ మండలంలో ఉంది."},{"q":"సాధారణ గది ఉష్ణోగ్రత వద్ద ద్రవ స్థితిలో ఉండే లోహం ఏది?","options":["గాలియం","సోడియం","సీసం","పాదరసం"],"answer":3,"explanation":"పాదరసం (Mercury) సాధారణ ఉష్ణోగ్రత వద్ద ద్రవ రూపంలో ఉంటుంది."},{"q":"ఆంధ్రప్రదేశ్‌లోని అరకు లోయ ఏ పర్వత శ్రేణిలో ఉంది?","options":["ఆరావళి పర్వతాలు","తూర్పు కనుమలు","వింధ్య పర్వతాలు","సాత్పురా పర్వతాలు"],"answer":1,"explanation":"అరకు లోయ అల్లూరి సీతారామరాజు జిల్లాలోని తూర్పు కనుమల్లో ఉంది."},{"q":"ప్రాకృత భాషలోని ప్రసిద్ధ 'గాథా సప్తశతి' గ్రంథాన్ని సంకలనం చేసినవారు ఎవరు?","options":["నాగార్జునుడు","గుణాఢ్యుడు","హాలుడు","కాళిదాసు"],"answer":2,"explanation":"శాతవాహన రాజు హాలుడు 700 గాథలతో గాథా సప్తశతిని సంకలనం చేశాడు."},{"q":"భారతదేశంలో కేంద్ర ప్రభుత్వం వసూలు చేసే ప్రత్యక్ష పన్ను ఏది?","options":["ఆదాయపు పన్ను","జీఎస్టీ (GST)","కస్టమ్స్ సుంకం","పెట్రోల్‌పై ఎక్సైజ్ సుంకం"],"answer":0,"explanation":"ఆదాయపు పన్ను నేరుగా ఆదాయంపై విధించే ప్రత్యక్ష పన్ను."}]);
if (activeTab === 'quiz') openQuizPanel();

(function syncAddFormCategories() {
  var addSec = document.getElementById("add-section");
  if (!addSec) return;
  var catSel = addSec.querySelector("select");
  if (!catSel || typeof VALID_CATS === "undefined") return;
  VALID_CATS.forEach(function (cat) {
    var exists = Array.prototype.some.call(catSel.options, function (o) {
      return o.value === cat || o.textContent.trim() === cat;
    });
    if (!exists) {
      var opt = document.createElement("option");
      opt.value = cat;
      opt.textContent = cat;
      catSel.appendChild(opt);
    }
  });
})();

var __headerLang = (function () {
  try { return localStorage.getItem("__caHeaderLang") || "te"; } catch (e) { return "te"; }
})();

function detectPageIsEnglish() {
  var bodyTxt = (document.body && document.body.innerText) || "";
  if (bodyTxt.indexOf("Filtered News |") >= 0 || bodyTxt.indexOf("Date: All Dates") >= 0) {
    return true;
  }
  return __headerLang === "en";
}

function syncHeaderLanguage(forcedLang) {
  if (forcedLang === "en" || forcedLang === "te") {
    __headerLang = forcedLang;
    try { localStorage.setItem("__caHeaderLang", forcedLang); } catch (e) {}
  } else {
    __headerLang = detectPageIsEnglish() ? "en" : "te";
  }
  var isEn = __headerLang === "en"; replaceAllPrintHeaders(isEn);
  var h1 = document.querySelector("header h1, h1");
  var sub = document.querySelector("header p, h1 + p");
  if (h1) {
    h1.textContent = isEn
      ? "Daily Current Affairs (English)"
      : "\u0C21\u0C48\u0C32\u0C40 \u0C15\u0C30\u0C46\u0C02\u0C1F\u0C4D \u0C05\u0C2B\u0C48\u0C30\u0C4D\u0C38\u0C4D (\u0C24\u0C46\u0C32\u0C41\u0C17\u0C41)";
  }
  if (sub) {
    sub.textContent = isEn
      ? "UPSC, TGPSC, APPSC, SI, DSC, SSC & RRB Practice App"
      : "UPSC, TGPSC, APPSC, SI, DSC, SSC & RRB \u0C2A\u0C4D\u0C30\u0C3E\u0C15\u0C4D\u0C1F\u0C40\u0C38\u0C4D \u0C2F\u0C3E\u0C2A\u0C4D";
  }
}

document.addEventListener("click", function (e) {
  var btn = e.target && e.target.closest ? e.target.closest("button") : null;
  var label = btn ? (btn.textContent || "").trim() : "";
  if (/^english$/i.test(label)) {
    syncHeaderLanguage("en");
  } else if (label === "\u0C24\u0C46\u0C32\u0C41\u0C17\u0C41") {
    syncHeaderLanguage("te");
  }
}, true);

window.addEventListener("beforeprint", function () { syncHeaderLanguage(); });
document.addEventListener("DOMContentLoaded", function () {
  setTimeout(function () { syncHeaderLanguage(); }, 50);
});
function replaceAllPrintHeaders(isEn) {
  var all = document.querySelectorAll("h1, h2, h3, div, p, span");
  var targetTe = "\u0C21\u0C48\u0C32\u0C40 \u0C15\u0C30\u0C46\u0C02\u0C1F\u0C4D \u0C05\u0C2B\u0C48\u0C30\u0C4D\u0C38\u0C4D";
  var srcPrefixTe = "\u0C2E\u0C42\u0C32\u0C02: ";
  document.title = isEn
    ? "Daily Current Affairs (English)"
    : targetTe + " (\u0C24\u0C46\u0C32\u0C41\u0C17\u0C41)";
  for (var i = 0; i < all.length; i++) {
    var el = all[i];
    if (el.children.length > 0) continue;
    var t = (el.textContent || "").trim();
    if (t.indexOf(targetTe) === 0 || t.indexOf("Daily Current Affairs") === 0) {
      el.textContent = isEn
        ? "Daily Current Affairs (English)"
        : targetTe + " (\u0C24\u0C46\u0C32\u0C41\u0C17\u0C41)";
    } else if (isEn && t.indexOf(srcPrefixTe) === 0) {
      el.textContent = "Source: " + t.slice(srcPrefixTe.length);
    } else if (!isEn && t.indexOf("Source: ") === 0) {
      el.textContent = srcPrefixTe + t.slice(8);
    }
  }
}

var SLUG_TO_CAT_TE = {
  telangana: "తెలంగాణ",
  andhra_pradesh: "ఆంధ్రప్రదేశ్",
  national: "జాతీయం",
  international: "అంతర్జాతీయం",
  science_tech: "సైన్స్ & టెక్",
  economy: "ఆర్థికం",
  sports: "క్రీడలు",
  awards: "అవార్డులు",
  education_jobs: "విద్య & ఉద్యోగాలు",
  environment_geography: "పర్యావరణం & భౌగోళికం",
  polity_governance: "రాజ్యాంగం & పాలన"
};

function normalizeCategoryKey(cat) {
  var raw = String(cat || "").trim();
  if (VALID_CATS.indexOf(raw) >= 0) return raw;
  var slug = raw.toLowerCase().replace(/[\s-]+/g, "_");
  return SLUG_TO_CAT_TE[slug] || raw;
}

matchesDateOffset = function (itemDate, offset) {
  var d = normalizeDateText(itemDate);
  var target = new Date();
  target.setDate(target.getDate() + offset);
  var iso = target.getFullYear() + "-" +
    String(target.getMonth() + 1).padStart(2, "0") + "-" +
    String(target.getDate()).padStart(2, "0");
  return d === iso || d === getDateByOffset(offset, "te") || d === getDateByOffset(offset, "en");
};

fixFeedLanguages = function (list) {
  if (!Array.isArray(list)) return [];
  return list.map(function (item) {
    if (!item) return item;
    var activeTitle = appLang === "en"
      ? (item.title_en || item.title || item.title_te || "")
      : (item.title_te || item.title || item.title_en || "");
    var activeSummary = appLang === "en"
      ? (item.summary_en || item.summary || item.summary_te || "")
      : (item.summary_te || item.summary || item.summary_en || "");
    return Object.assign({}, item, {
      category: normalizeCategoryKey(item.category),
      title: activeTitle,
      summary: activeSummary || ((appLang === "en" ? "Source: " : "మూలం: ") + (item.source || "PIB")),
      lang: (item.title_en && item.title_te) ? appLang : (/[\u0C00-\u0C7F]/.test(activeTitle) ? "te" : "en")
    });
  });
};

renderFilters();
renderNews();

SLUG_TO_CAT_TE = {
  telangana: "\u0C24\u0C46\u0C32\u0C02\u0C17\u0C3E\u0C23",
  andhra_pradesh: "\u0C06\u0C02\u0C27\u0C4D\u0C30\u0C2A\u0C4D\u0C30\u0C26\u0C47\u0C36\u0C4D",
  national: "\u0C1C\u0C3E\u0C24\u0C40\u0C2F\u0C02",
  international: "\u0C05\u0C02\u0C24\u0C30\u0C4D\u0C1C\u0C3E\u0C24\u0C40\u0C2F\u0C02",
  science_tech: "\u0C38\u0C48\u0C28\u0C4D\u0C38\u0C4D & \u0C1F\u0C46\u0C15\u0C4D",
  economy: "\u0C06\u0C30\u0C4D\u0C25\u0C3F\u0C15\u0C02",
  sports: "\u0C15\u0C4D\u0C30\u0C40\u0C21\u0C32\u0C41",
  awards: "\u0C05\u0C35\u0C3E\u0C30\u0C4D\u0C21\u0C41\u0C32\u0C41",
  education_jobs: "\u0C35\u0C3F\u0C26\u0C4D\u0C2F & \u0C09\u0C26\u0C4D\u0C2F\u0C4B\u0C17\u0C3E\u0C32\u0C41",
  environment_geography: "\u0C2A\u0C30\u0C4D\u0C2F\u0C3E\u0C35\u0C30\u0C23\u0C02 & \u0C2D\u0C4C\u0C17\u0C4B\u0C33\u0C3F\u0C15\u0C02",
  polity_governance: "\u0C30\u0C3E\u0C1C\u0C4D\u0C2F\u0C3E\u0C02\u0C17\u0C02 & \u0C2A\u0C3E\u0C32\u0C28"
};
renderFilters();
renderNews();

SLUG_TO_CAT_TE = {
  telangana: "\u0C24\u0C46\u0C32\u0C02\u0C17\u0C3E\u0C23",
  andhra_pradesh: "\u0C06\u0C02\u0C27\u0C4D\u0C30\u0C2A\u0C4D\u0C30\u0C26\u0C47\u0C36\u0C4D",
  national: "\u0C1C\u0C3E\u0C24\u0C40\u0C2F\u0C02",
  international: "\u0C05\u0C02\u0C24\u0C30\u0C4D\u0C1C\u0C3E\u0C24\u0C40\u0C2F\u0C02",
  science_tech: "\u0C38\u0C48\u0C28\u0C4D\u0C38\u0C4D & \u0C1F\u0C46\u0C15\u0C4D",
  economy: "\u0C06\u0C30\u0C4D\u0C25\u0C3F\u0C15\u0C02",
  sports: "\u0C15\u0C4D\u0C30\u0C40\u0C21\u0C32\u0C41",
  awards: "\u0C05\u0C35\u0C3E\u0C30\u0C4D\u0C21\u0C41\u0C32\u0C41",
  education_jobs: "\u0C35\u0C3F\u0C26\u0C4D\u0C2F & \u0C09\u0C26\u0C4D\u0C2F\u0C4B\u0C17\u0C3E\u0C32\u0C41",
  environment_geography: "\u0C2A\u0C30\u0C4D\u0C2F\u0C3E\u0C35\u0C30\u0C23\u0C02 & \u0C2D\u0C4C\u0C17\u0C4B\u0C33\u0C3F\u0C15\u0C02",
  polity_governance: "\u0C30\u0C3E\u0C1C\u0C4D\u0C2F\u0C3E\u0C02\u0C17\u0C02 & \u0C2A\u0C3E\u0C32\u0C28"
};
renderFilters();
renderNews();

isExamOnlyItem = function (item) {
  return Boolean(item && (item.title || item.title_en || item.title_te));
};
if (Array.isArray(window.LOCAL_DAILY_NEWS) && window.LOCAL_DAILY_NEWS.length > 0) {
  customNews = window.LOCAL_DAILY_NEWS;
}
renderFilters();
renderNews();

var _prevAutoFix = autoFixCategory;
autoFixCategory = function (item) {
  var norm = normalizeCategoryKey(item && item.category);
  if (VALID_CATS.indexOf(norm) >= 0) return norm;
  return _prevAutoFix(item);
};

var _prevMatchesPaper = matchesPaper;
matchesPaper = function (item, paperKey) {
  if (paperKey === "all") return true;
  return _prevMatchesPaper(item, paperKey);
};

ALLOWED_PAPER_KEYS.push("state release", "niti aayog", "mea", "who", "the hindu");

if (Array.isArray(window.LOCAL_DAILY_NEWS) && window.LOCAL_DAILY_NEWS.length > 0) {
  customNews = fixFeedLanguages(window.LOCAL_DAILY_NEWS);
}
renderFilters();
renderNews();

var _prevRenderNewsCards = renderNewsCards;
renderNewsCards = function () {
  _prevRenderNewsCards();
  if (appLang !== "en" || !newsList) return;
  newsList.querySelectorAll("p").forEach(function (p) {
    if (p.textContent.indexOf("\u0C2E\u0C42\u0C32\u0C02:") === 0) {
      p.textContent = p.textContent.replace("\u0C2E\u0C42\u0C32\u0C02:", "Source:");
    }
  });
  newsList.querySelectorAll(".date").forEach(function (d) {
    if (d.textContent.indexOf("\u0C21\u0C3F\u0C38\u0C46\u0C02\u0C2C\u0C30\u0C4D") >= 0) {
      d.textContent = d.textContent.replace("\u0C21\u0C3F\u0C38\u0C46\u0C02\u0C2C\u0C30\u0C4D", "December");
    }
  });
};
renderNews();

getAllNews = function () {
  var TS_CAT = "\u0C24\u0C46\u0C32\u0C02\u0C17\u0C3E\u0C23";
  var pool = [];
  if (Array.isArray(window.LOCAL_DAILY_NEWS)) pool = pool.concat(window.LOCAL_DAILY_NEWS);
  if (Array.isArray(customNews)) pool = pool.concat(customNews);
  if (Array.isArray(EXAM_QA_ONLY)) pool = pool.concat(EXAM_QA_ONLY);

  var seen = {};
  var out = [];

  pool.forEach(function (it, idx) {
    if (!it) return;
    var titleEn = String(it.title_en || "").trim();
    var titleTe = String(it.title_te || "").trim();
    var rawTitle = String(it.title || "").trim();
    var displayTitle = appLang === "en"
      ? (titleEn || rawTitle || titleTe)
      : (titleTe || rawTitle || titleEn);
    if (!displayTitle) return;

    var sumEn = String(it.summary_en || "").trim();
    var sumTe = String(it.summary_te || "").trim();
    var rawSum = String(it.summary || "").trim();
    var src = String(it.source || "").trim() ||
      rawSum.replace(/^(\u0C2E\u0C42\u0C32\u0C02|Source):\s*/i, "").trim() ||
      "PIB";
    var displaySum = appLang === "en"
      ? (sumEn || rawSum || ("Source: " + src))
      : (sumTe || rawSum || ("\u0C2E\u0C42\u0C32\u0C02: " + src));

    var cat = normalizeCategoryKey(it.category);
    var hay = (String(it.category || "") + " " + titleEn + " " + titleTe + " " + rawTitle + " " + sumEn + " " + sumTe).toLowerCase();
    if (VALID_CATS.indexOf(cat) < 0 && /telangana|hyderabad|nh-65|tgpsc|kaleshwaram|warangal|siddipet|karimnagar|nizamabad|khammam|nalgonda|mahabubnagar|adilabad|\u0C24\u0C46\u0C32\u0C02\u0C17\u0C3E\u0C23|\u0C39\u0C48\u0C26\u0C30\u0C3E\u0C2C\u0C3E\u0C26\u0C4D/.test(hay)) {
      cat = TS_CAT;
    } else if (VALID_CATS.indexOf(cat) < 0) {
      cat = autoFixCategory(Object.assign({}, it, { title: displayTitle, summary: displaySum }));
    }

    if (activePaper !== "all" && !matchesPaper({ summary: displaySum, link: it.link, source: src }, activePaper)) {
      return;
    }

    var dedupKey = (titleEn || rawTitle || titleTe).toLowerCase();
    if (seen[dedupKey]) return;
    seen[dedupKey] = true;

    var cleanBody = displayTitle.replace(/^(?:[^:]{2,35}:\s*)+/, "").trim();
    var catLabel = appLang === "en" ? (BADGE_EN_MAP[cat] || cat) : cat;

    out.push(Object.assign({}, it, {
      id: it.id || ("ca-" + idx + "-" + dedupKey.slice(0, 24)),
      category: cat,
      source: src,
      title: normalizeExamPrefix(cleanBody, cat),
      summary: displaySum,
      examQ: (appLang === "en" ? (it.examQEn || it.examQ) : it.examQ) ||
        (appLang === "en"
          ? ("[" + catLabel + "] Key exam fact: \"" + cleanBody + "\"")
          : ("[" + catLabel + "] \u0C2E\u0C41\u0C16\u0C4D\u0C2F \u0C2A\u0C30\u0C40\u0C15\u0C4D\u0C37\u0C3E \u0C05\u0C02\u0C36\u0C02: \"" + cleanBody + "\"")),
      examA: (appLang === "en" ? (it.examAEn || it.examA) : it.examA) ||
        (cleanBody + " (" + (appLang === "en" ? "Source: " : "\u0C2E\u0C42\u0C32\u0C02: ") + src + ")")
    }));
  });

  return out;
};

renderFilters();
renderNews();
try { localStorage.removeItem("te_ca_custom_news"); } catch (e) {}

var _origGetAll = getAllNews;
getAllNews = function () {
  var rows = _origGetAll();
  if (appLang !== "en") return rows;
  return rows.filter(function (row) {
    return !/[\u0C00-\u0C7F]/.test(String(row.title || ""));
  });
};

renderFilters();
renderNews();

