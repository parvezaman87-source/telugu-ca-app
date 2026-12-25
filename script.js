var BADGE_EN_MAP = {
  "తెలంగాణ": "Telangana",
  "ఆంధ్రప్రదేశ్": "Andhra Pradesh",
  "జాతీయం": "National",
  "అంతర్జాతీయం": "International",
  "సైన్స్ & టెక్": "Science & Tech",
  "ఆర్థికం": "Economy",
  "క్రీడలు": "Sports",
  "అవార్డులు": "Awards"
};

var VALID_CATS = [
  "తెలంగాణ",
  "ఆంధ్రప్రదేశ్",
  "జాతీయం",
  "అంతర్జాతీయం",
  "సైన్స్ & టెక్",
  "ఆర్థికం",
  "క్రీడలు",
  "అవార్డులు"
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
  if (localStorage.getItem("te_ca_quiz_purged_v1") !== "1") {
    localStorage.removeItem("te_ca_custom_quiz");
    localStorage.setItem("te_ca_quiz_purged_v1", "1");
    customQuiz = [];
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
    return Object.assign({}, item, {
      category: cat,
      title: normalizeExamPrefix(item.title, cat),
      examQ: item.examQ || (appLang === "en"
        ? ("Key update: " + body + " — Which category covers this?")
        : ("'" + body + "' ఏ విభాగానికి చెందిన కరెంట్ అఫైర్స్ అంశం?")),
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

var feed = document.createElement("script");
feed.src = "./daily-feed.js?t=" + Date.now();
feed.onload = function () {
  if (Array.isArray(window.LOCAL_DAILY_NEWS)) customNews = window.LOCAL_DAILY_NEWS;
  if (Array.isArray(window.LOCAL_DAILY_QUIZ)) customQuiz = window.LOCAL_DAILY_QUIZ;
  if (typeof updateTabLabels === "function") updateTabLabels();
  if (typeof renderFilters === "function") renderFilters();
  renderNews();
  if (activeTab === "quiz" && typeof renderQuiz === "function") renderQuiz();
};
document.body.appendChild(feed);
function renderFilters() {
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

function updateLangUI() {
  var isEn = appLang === "en";
  var lBtn = document.getElementById("lang-toggle-btn");
  if (lBtn) lBtn.textContent = isEn ? "తెలుగు" : "English";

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
}

(function initLangAndFilters() {
  var controls = document.querySelector(".header-controls");
  if (controls && !document.getElementById("lang-toggle-btn")) {
    var btn = document.createElement("button");
    btn.type = "button";
    btn.id = "lang-toggle-btn";
    btn.className = "ctrl-btn";
    controls.insertBefore(btn, controls.firstChild);
    btn.onclick = function () {
      appLang = appLang === "te" ? "en" : "te";
      try { localStorage.setItem("te_ca_lang", appLang); } catch (e) {}
      updateLangUI();
      renderFilters();
      renderNews();
      if (activeTab === "quiz" && typeof renderQuiz === "function") renderQuiz();
    };
  }
  updateLangUI();
  renderFilters();
  renderNews();
})();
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
    btn.className = "filter-btn" + (activeDateFilter === pair[0] ? " active" : "");
    btn.textContent = pair[1];
    btn.onclick = function () {
      activeDateFilter = pair[0];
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
    opt.value = p[0];
    opt.textContent = isEn ? p[2] : p[1];
    if (activePaper === p[0]) opt.selected = true;
    select.appendChild(opt);
  });
  select.onchange = function () {
    activePaper = select.value;
    renderNews();
  };
  bar.appendChild(select);
}

var _prevRenderFilters = renderFilters;
renderFilters = function () {
  renderExtraFilters();
  _prevRenderFilters();
};

renderFilters();
renderNews();


function buildAutoMcqList() {
  var items = getAllNews().slice(0, 10);
  var allCats = VALID_CATS.slice();
  return items.map(function (item, idx) {
    var isEn = appLang === "en";
    var correctCat = isEn ? (BADGE_EN_MAP[item.category] || item.category) : item.category;
    var pool = allCats
      .filter(function (c) { return c !== item.category; })
      .map(function (c) { return isEn ? (BADGE_EN_MAP[c] || c) : c; });
    var distractors = pool.slice(idx % 3, (idx % 3) + 3);
    var options = [correctCat].concat(distractors);
    var shift = idx % options.length;
    var rotated = options.slice(shift).concat(options.slice(0, shift));
    var answerIndex = rotated.indexOf(correctCat);
    return {
      q: item.examQ || item.title,
      options: rotated,
      answer: answerIndex,
      explanation: item.examA || item.summary || ""
    };
  });
}

function renderAutoQuiz() {
  if (!quizList) return;
  var isEn = appLang === "en";
  var list = buildAutoMcqList();
  answered = {};
  score = 0;
  if (scoreEl) scoreEl.textContent = "0";
  if (totalQEl) totalQEl.textContent = String(list.length);
  quizList.innerHTML = "";

  list.forEach(function (qItem, qi) {
    var card = document.createElement("div");
    card.className = "card";
    var h3 = document.createElement("h3");
    h3.textContent = (qi + 1) + ". " + qItem.q;
    card.appendChild(h3);

    var exp = document.createElement("p");
    exp.style.display = "none";
    exp.style.marginTop = "8px";
    exp.style.fontWeight = "600";
    exp.textContent = (isEn ? "Answer: " : "జవాబు: ") + qItem.explanation;

    qItem.options.forEach(function (optText, oi) {
      var ob = document.createElement("button");
      ob.type = "button";
      ob.className = "option-btn";
      ob.style.cssText = "display:block;width:100%;text-align:left;margin-top:6px;padding:8px 10px;border-radius:8px;border:1px solid #cbd5e1;cursor:pointer;";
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
        }
        if (scoreEl) scoreEl.textContent = String(score);
        exp.style.display = "block";
      };
      card.appendChild(ob);
    });

    card.appendChild(exp);
    quizList.appendChild(card);
  });
}

renderQuiz = renderAutoQuiz;

var resetQuizBtn = document.getElementById("reset-quiz");
if (resetQuizBtn) {
  resetQuizBtn.onclick = function () {
    renderAutoQuiz();
  };
}

if (pdfBtn) {
  pdfBtn.onclick = function () {
    var isEn = appLang === "en";
    var dateLabel = activeDateFilter === "today"
      ? (isEn ? "Today" : "ఈరోజు")
      : (activeDateFilter === "yesterday" ? (isEn ? "Yesterday" : "నిన్న") : (isEn ? "All Dates" : "అన్ని తేదీలు"));
    var paperObj = ALL_PAPERS.find(function (p) { return p[0] === activePaper; });
    var paperLabel = paperObj ? (isEn ? paperObj[2] : paperObj[1]) : (isEn ? "All Papers" : "అన్ని పత్రికలు");

    var banner = document.getElementById("pdf-filter-banner");
    if (!banner && newsList && newsList.parentNode) {
      banner = document.createElement("div");
      banner.id = "pdf-filter-banner";
      banner.style.cssText = "padding:8px 12px;margin-bottom:10px;border-radius:8px;background:#eff6ff;color:#1e3a8a;font-weight:700;border:1px solid #bfdbfe;";
      newsList.parentNode.insertBefore(banner, newsList);
    }
    if (banner) {
      banner.textContent = (isEn ? "Date: " : "తేదీ: ") + dateLabel + " | " + (isEn ? "Paper: " : "పత్రిక: ") + paperLabel;
    }
    window.print();
  };
}

if (activeTab === "quiz") renderAutoQuiz();
buildAutoMcqList = function () {
  var items = getAllNews().slice(0, 10);
  var allAnswers = items.map(function (it) {
    return String(it.examA || it.category || "").trim();
  }).filter(Boolean);

  return items.map(function (item, idx) {
    var correctAns = String(item.examA || item.category || "").trim();
    var uniqueOthers = [];
    allAnswers.forEach(function (ans) {
      if (ans !== correctAns && uniqueOthers.indexOf(ans) === -1) {
        uniqueOthers.push(ans);
      }
    });
    var distractors = [];
    for (var i = 0; i < 3; i++) {
      if (uniqueOthers.length > 0) {
        distractors.push(uniqueOthers[(idx + i) % uniqueOthers.length]);
      }
    }
    var options = [correctAns].concat(distractors);
    var shift = idx % options.length;
    var rotated = options.slice(shift).concat(options.slice(0, shift));
    return {
      q: item.examQ || item.title,
      options: rotated,
      answer: rotated.indexOf(correctAns),
      explanation: correctAns
    };
  });
};

if (activeTab === "quiz") renderAutoQuiz();
var _origRenderAutoQuiz = renderAutoQuiz;
renderAutoQuiz = function () {
  _origRenderAutoQuiz();
  if (!quizList) return;
  var isEn = appLang === "en";
  var total = quizList.querySelectorAll(".card").length;
  if (total === 0) return;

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
  retryBtn.onclick = function () {
    renderAutoQuiz();
  };
  summaryCard.appendChild(retryBtn);
  quizList.appendChild(summaryCard);

  quizList.addEventListener("click", function (ev) {
    if (!ev.target || !ev.target.classList.contains("option-btn")) return;
    if (Object.keys(answered).length >= total) {
      msg.textContent = isEn
        ? ("Final Score: " + score + " / " + total)
        : ("మొత్తం స్కోరు: " + score + " / " + total);
      summaryCard.style.display = "block";
    }
  });
};

if (pdfBtn) {
  pdfBtn.onclick = function () {
    var isEn = appLang === "en";
    var scopeLabel = activeTab === "bookmarks"
      ? (isEn ? "Bookmarked News Only (" + bookmarks.length + ")" : "బుక్‌మార్క్ చేసిన వార్తలు మాత్రమే (" + bookmarks.length + ")")
      : (isEn ? "Filtered News" : "ఎంపిక చేసిన వార్తలు");
    var dateLabel = activeDateFilter === "today"
      ? (isEn ? "Today" : "ఈరోజు")
      : (activeDateFilter === "yesterday" ? (isEn ? "Yesterday" : "నిన్న") : (isEn ? "All Dates" : "అన్ని తేదీలు"));
    var paperObj = ALL_PAPERS.find(function (p) { return p[0] === activePaper; });
    var paperLabel = paperObj ? (isEn ? paperObj[2] : paperObj[1]) : (isEn ? "All Papers" : "అన్ని పత్రికలు");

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

if (activeTab === "quiz") renderAutoQuiz();
BADGE_EN_MAP["విద్య & ఉద్యోగాలు"] = "Education & Jobs";
if (VALID_CATS.indexOf("విద్య & ఉద్యోగాలు") === -1) {
  VALID_CATS.push("విద్య & ఉద్యోగాలు");
}

var _origAutoFixCat = autoFixCategory;
autoFixCategory = function (item) {
  var t = ((item && item.title) || "") + " " + ((item && item.summary) || "");
  if (/నోటిఫికేషన్|డీఎస్సీ|టెట్|ఉద్యోగ|పోస్టుల|భర్తీ|dsc|tet|notification|recruitment|vacancy|exam date|hall ticket/i.test(t)) {
    return "విద్య & ఉద్యోగాలు";
  }
  return _origAutoFixCat(item);
};

renderFilters();
renderNews();
BADGE_EN_MAP["పర్యావరణం & భౌగోళికం"] = "Environment & Geography";
BADGE_EN_MAP["రాజ్యాంగం & పాలన"] = "Polity & Governance";

["పర్యావరణం & భౌగోళికం", "రాజ్యాంగం & పాలన"].forEach(function (c) {
  if (VALID_CATS.indexOf(c) === -1) VALID_CATS.push(c);
});

var _prevAutoFixCat2 = autoFixCategory;
autoFixCategory = function (item) {
  var t = ((item && item.title) || "") + " " + ((item && item.summary) || "");
  if (/పర్యావరణ|వాతావరణ|రామ్‌సర్|పులుల|అభయారణ్య|జాతీయ ఉద్యాన|తుఫాను|భూకంప|environment|climate|ramsar|tiger reserve|wildlife|national park|cyclone|cop\d/i.test(t)) {
    return "పర్యావరణం & భౌగోళికం";
  }
  if (/రాజ్యాంగ|సుప్రీంకోర్టు|హైకోర్టు|పార్లమెంట్|బిల్లు|చట్టం|సవరణ|గవర్నర్|ఎన్నికల కమిషన్|constitution|supreme court|high court|parliament|ordinance|amendment|governor|election commission/i.test(t)) {
    return "రాజ్యాంగం & పాలన";
  }
  return _prevAutoFixCat2(item);
};

renderFilters();
renderNews();
var _prevGetAllNews = getAllNews;
getAllNews = function () {
  return _prevGetAllNews().map(function (item) {
    if (item && item.id && item.id < 2026122490) return item;
    var body = String((item && item.title) || "").replace(/^(?:[^:]{2,35}:\s*)+/, "").trim();
    if (!body) return item;
    var cat = item.category || "జాతీయం";
    var catEn = BADGE_EN_MAP[cat] || cat;
    var src = String(item.summary || "").replace(/^(మూలం|Source):\s*/i, "").trim();
    var isEn = appLang === "en";

    var qText = isEn
      ? ("[" + catEn + "] Which key development was reported regarding: \"" + body + "\"?")
      : ("[" + cat + "] ఇటీవల వార్తల్లో నిలిచిన \"" + body + "\" అంశంలోని ప్రధాన పరీక్షా బిట్ ఏమిటి?");
    var aText = isEn
      ? (body + (src ? " (Source: " + src + ")" : ""))
      : (body + (src ? " (మూలం: " + src + ")" : ""));

    return Object.assign({}, item, {
      examQ: qText,
      examA: aText
    });
  });
};

renderNews();
if (activeTab === "quiz" && typeof renderQuiz === "function") renderQuiz();
function switchAppTab(tabName) {
  activeTab = tabName || "news";
  document.querySelectorAll(".tab-btn").forEach(function (b) {
    b.classList.toggle("active", b.dataset.tab === activeTab);
  });

  if (newsSection) newsSection.style.display = (activeTab === "news" || activeTab === "bookmarks") ? "" : "none";
  if (quizSection) quizSection.style.display = (activeTab === "quiz") ? "" : "none";
  if (addSection) addSection.style.display = (activeTab === "add") ? "" : "none";

  if (activeTab === "news" || activeTab === "bookmarks") {
    renderFilters();
    renderNews();
  } else if (activeTab === "quiz") {
    if (typeof renderQuiz === "function") renderQuiz();
  }
}

document.addEventListener("click", function (ev) {
  var btn = ev.target && ev.target.closest ? ev.target.closest(".tab-btn") : null;
  if (!btn) return;
  var targetTab = btn.getAttribute("data-tab") || "news";
  switchAppTab(targetTab);
});

switchAppTab(activeTab || "news");
function setAppLanguage(lang) {
  appLang = lang === "en" ? "en" : "te";
  try { localStorage.setItem("te_ca_lang", appLang); } catch (e) {}
  updateLangUI();
  renderFilters();
  renderNews();
  if (activeTab === "quiz" && typeof renderQuiz === "function") renderQuiz();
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

var _prevUpdateLangUI = updateLangUI;
updateLangUI = function () {
  _prevUpdateLangUI();
  var singleBtn = document.getElementById("lang-toggle-btn");
  if (singleBtn) singleBtn.style.display = "none";
  updateSplitLangButtons();
};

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
function syncBookmarksWithAvailable() {
  var allIds = EXAM_QA_ONLY.concat(customNews).map(function (it) { return it && it.id; });
  var valid = bookmarks.filter(function (id) { return allIds.indexOf(id) >= 0; });
  if (valid.length !== bookmarks.length) {
    bookmarks = valid;
    saveBookmarks();
    if (typeof updateLangUI === "function") updateLangUI();
  }
}

var _origRenderNewsForBm = renderNews;
renderNews = function () {
  if (activeTab === "bookmarks") {
    syncBookmarksWithAvailable();
    if (!newsList) return;
    var savedItems = EXAM_QA_ONLY.concat(customNews).filter(function (it) {
      return it && bookmarks.indexOf(it.id) >= 0;
    });
    if (savedItems.length > 0) {
      var prevLang = appLang;
      var savedLang = savedItems[0].lang;
      if (savedLang && savedLang !== appLang) {
        appLang = savedLang;
        _origRenderNewsForBm();
        appLang = prevLang;
        return;
      }
    }
  }
  _origRenderNewsForBm();
};

syncBookmarksWithAvailable();
if (activeTab === "bookmarks") renderNews();
if (typeof enWords === "object" && enWords) {
  enWords["విద్య & ఉద్యోగాలు"] = "Education & Jobs";
  enWords["పర్యావరణం & భౌగోళికం"] = "Environment & Geography";
  enWords["రాజ్యాంగం & పాలన"] = "Polity & Governance";
}
var dupToggle = document.getElementById("lang-toggle-btn");
if (dupToggle) dupToggle.style.display = "none";
function applyThemeState() {
  document.body.classList.toggle("dark", isDark);
  document.documentElement.classList.toggle("dark", isDark);
  if (typeof updateLangUI === "function") updateLangUI();
}

(function bindDarkModeButton() {
  var btn = document.getElementById("theme-toggle");
  if (!btn) return;
  themeToggleBtn = btn;
  btn.onclick = function () {
    isDark = !isDark;
    try { localStorage.setItem("te_ca_dark", isDark ? "1" : "0"); } catch (e) {}
    applyThemeState();
    renderNews();
    if (activeTab === "quiz" && typeof renderQuiz === "function") renderQuiz();
  };
  applyThemeState();
})();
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
  if (btn.classList.contains("tab-btn") && btn.getAttribute("data-tab") === "add") {
    setTimeout(function () {
      var addEl = document.getElementById("add-section") || document.querySelector("[data-section='add']");
      if (addEl) {
        addEl.hidden = false;
        addEl.classList.remove("hidden");
        addEl.style.display = "block";
      }
      document.querySelectorAll("main section, .tab-panel").forEach(function (sec) {
        if (sec.querySelector("form") || /JSON|Export|Import/i.test(sec.textContent || "")) {
          sec.hidden = false;
          sec.classList.remove("hidden");
          sec.style.display = "block";
        }
      });
    }, 0);
  }
}, true);

setThemeDirect(isDark);
function getGuaranteedQuizItems() {
  var isEn = appLang === "en";
  var pool = [];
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

  if (items.length === 0 && Array.isArray(window.LOCAL_DAILY_QUIZ)) {
    return window.LOCAL_DAILY_QUIZ.slice(0, 10).map(function (qObj, idx) {
      var cats = ["తెలంగాణ", "ఆంధ్రప్రదేశ్", "జాతీయం", "ఆర్థికం"];
      var ans = String(qObj.answer || qObj.category || "జాతీయం");
      var opts = [ans].concat(cats.filter(function (c) { return c !== ans; }).slice(0, 3));
      var shift = idx % opts.length;
      var rot = opts.slice(shift).concat(opts.slice(0, shift));
      return {
        q: String(qObj.q || ""),
        options: rot,
        answer: rot.indexOf(ans),
        explanation: ans
      };
    });
  }

  var allAnswers = items.map(function (it) {
    return String(it.examA || it.category || "జాతీయం").trim();
  });

  return items.map(function (it, idx) {
    var body = String(it.title || "").replace(/^(?:[^:]{2,35}:\s*)+/, "").trim();
    var correct = String(it.examA || it.category || "జాతీయం").trim();
    var others = [];
    allAnswers.forEach(function (a) {
      if (a && a !== correct && others.indexOf(a) === -1) others.push(a);
    });
    ["తెలంగాణ", "ఆంధ్రప్రదేశ్", "జాతీయం", "ఆర్థికం"].forEach(function (fallback) {
      if (fallback !== correct && others.indexOf(fallback) === -1) others.push(fallback);
    });
    var opts = [correct, others[idx % others.length], others[(idx + 1) % others.length], others[(idx + 2) % others.length]];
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
  var box = document.getElementById("quiz-list") || (typeof quizList !== "undefined" ? quizList : null);
  if (!box) {
    var host = document.getElementById("quiz-section") || document.querySelector("main") || document.body;
    box = document.createElement("div");
    box.id = "quiz-list";
    host.appendChild(box);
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
        }
        if (sEl) sEl.textContent = String(score);
        exp.style.display = "block";
      };
      card.appendChild(ob);
    });

    card.appendChild(exp);
    box.appendChild(card);
  });
}

renderQuiz = renderGuaranteedQuiz;
renderAutoQuiz = renderGuaranteedQuiz;
if (activeTab === "quiz") renderGuaranteedQuiz();
var _prevAutoFixFour = autoFixCategory;
autoFixCategory = function (item) {
  var t = ((item && item.title) || "") + " " + ((item && item.summary) || "");
  if (/\u0C05\u0C35\u0C3E\u0C30\u0C4D\u0C21\u0C41|\u0C2A\u0C41\u0C30\u0C38\u0C4D\u0C15\u0C3E\u0C30|\u0C28\u0C4B\u0C2C\u0C46\u0C32\u0C4D|\u0C2A\u0C26\u0C4D\u0C2E|\u0C1C\u0C4D\u0C1E\u0C3E\u0C28\u0C2A\u0C40\u0C20|award|prize|nobel|padma|bharat ratna|jnanpith|sahitya akademi|booker|oscar|grammy|honour|honor/i.test(t)) {
    return "\u0C05\u0C35\u0C3E\u0C30\u0C4D\u0C21\u0C41\u0C32\u0C41";
  }
  if (/\u0C15\u0C4D\u0C30\u0C40\u0C21|\u0C15\u0C4D\u0C30\u0C3F\u0C15\u0C46\u0C1F\u0C4D|\u0C39\u0C3E\u0C15\u0C40|\u0C1F\u0C46\u0C28\u0C4D\u0C28\u0C3F\u0C38\u0C4D|\u0C2C\u0C4D\u0C2F\u0C3E\u0C21\u0C4D\u0C2E\u0C3F\u0C02\u0C1F\u0C28\u0C4D|\u0C1A\u0C46\u0C38\u0C4D|\u0C12\u0C32\u0C3F\u0C02\u0C2A\u0C3F\u0C15\u0C4D|\u0C2A\u0C24\u0C15|\u0C1F\u0C48\u0C1F\u0C3F\u0C32\u0C4D|\u0C1B\u0C3E\u0C02\u0C2A\u0C3F\u0C2F\u0C28\u0C4D|sport|cricket|hockey|tennis|badminton|chess|olympic|medal|title|champion|world cup|asia cup|fifa|grand slam/i.test(t)) {
    return "\u0C15\u0C4D\u0C30\u0C40\u0C21\u0C32\u0C41";
  }
  if (/\u0C06\u0C30\u0C4D\u0C25\u0C3F\u0C15|\u0C06\u0C30\u0C4D\u0C2C\u0C40\u0C10|\u0C38\u0C46\u0C2C\u0C40|\u0C1C\u0C40\u0C21\u0C40\u0C2A\u0C40|\u0C1C\u0C40\u0C0E\u0C38\u0C4D\u0C1F\u0C40|\u0C2C\u0C21\u0C4D\u0C1C\u0C46\u0C1F\u0C4D|\u0C26\u0C4D\u0C30\u0C35\u0C4D\u0C2F\u0C4B\u0C32\u0C4D\u0C2C\u0C23|\u0C2C\u0C4D\u0C2F\u0C3E\u0C02\u0C15\u0C4D|economy|economic|rbi|sebi|gdp|gst|budget|inflation|repo rate|bank|fiscal|export|import|rupee|imf|world bank/i.test(t)) {
    return "\u0C06\u0C30\u0C4D\u0C25\u0C3F\u0C15\u0C02";
  }
  if (/\u0C2A\u0C30\u0C4D\u0C2F\u0C3E\u0C35\u0C30\u0C23|\u0C35\u0C3E\u0C24\u0C3E\u0C35\u0C30\u0C23|\u0C30\u0C3E\u0C2E\u0C4D|\u0C2A\u0C41\u0C32\u0C41\u0C32|\u0C05\u0C2D\u0C2F\u0C3E\u0C30\u0C23\u0C4D\u0C2F|\u0C09\u0C26\u0C4D\u0C2F\u0C3E\u0C28|\u0C1C\u0C40\u0C35\u0C35\u0C48\u0C35\u0C3F\u0C27\u0C4D\u0C2F|\u0C24\u0C41\u0C2B\u0C3E\u0C28\u0C41|\u0C2D\u0C42\u0C15\u0C02\u0C2A|environment|climate|ramsar|tiger reserve|wildlife|national park|biodiversity|pollution|forest|cyclone|earthquake|river|glacier|cop\d/i.test(t)) {
    return "\u0C2A\u0C30\u0C4D\u0C2F\u0C3E\u0C35\u0C30\u0C23\u0C02 & \u0C2D\u0C4C\u0C17\u0C4B\u0C33\u0C3F\u0C15\u0C02";
  }
  return _prevAutoFixFour(item);
};

renderFilters();
renderNews();
var _prevAutoFixSciTech = autoFixCategory;
autoFixCategory = function (item) {
  var t = ((item && item.title) || "") + " " + ((item && item.summary) || "");
  if (/\u0C07\u0C38\u0C4D\u0C30\u0C4B|\u0C21\u0C40\u0C06\u0C30\u0C4D\u0C21\u0C40\u0C13|\u0C09\u0C2A\u0C17\u0C4D\u0C30\u0C39|\u0C15\u0C4D\u0C35\u0C3E\u0C02\u0C1F\u0C2E\u0C4D|\u0C15\u0C4D\u0C35\u0C3E\u0C02\u0C1F\u0C02|\u0C15\u0C4D\u0C37\u0C3F\u0C2A\u0C23|\u0C05\u0C02\u0C24\u0C30\u0C3F\u0C15\u0C4D\u0C37|\u0C38\u0C3E\u0C02\u0C15\u0C47\u0C24\u0C3F\u0C15|\u0C15\u0C43\u0C24\u0C4D\u0C30\u0C3F\u0C2E \u0C2E\u0C47\u0C27|isro|drdo|nasa|satellite|missile|rocket|pslv|gslv|gaganyaan|chandrayaan|quantum|semiconductor|artificial intelligence|\bai\b|space|supercomputer|biotech|vaccine|cyber/i.test(t)) {
    return "\u0C38\u0C48\u0C28\u0C4D\u0C38\u0C4D & \u0C1F\u0C46\u0C15\u0C4D";
  }
  return _prevAutoFixSciTech(item);
};

renderFilters();
renderNews();