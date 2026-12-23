console.log("SCRIPT LOADED OK");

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

var VALID_CATS = ["తెలంగాణ", "ఆంధ్రప్రదేశ్", "జాతీయం", "అంతర్జాతీయం", "సైన్స్ & టెక్", "ఆర్థికం", "క్రీడలు"];

var BLOCK_TERMS = /ఒవైసీ|విమర్శ|ఆరోపణ|ఎందుకు విడుదల|డిశ్చార్జి పిటిషన్|marriage|wedding|పెళ్లి|ఆహ్వానం|వార్డు సభ్య|ఆందోళన|ధర్నా|బదిలీ|తొలగింపు|cinema|movie|trailer|box office|gossip|dating|horoscope|astrology|సినిమా|సినీ|నటుడు|నటి|రాశిఫలాలు|టికెట్/;

var EXAM_QA_ONLY = [
  {
    id: 2026122391,
    lang: "te",
    category: "జాతీయం",
    date: "23 డిసెంబర్ 2026",
    title: "UPSC / SSC Bit: అజీమ్ ప్రేమ్‌జీకి 2026 ఇందిరా గాంధీ శాంతి బహుమతి",
    summary: "మూలం: The Hindu",
    examQ: "2026 సంవత్సరానికి ఇందిరా గాంధీ శాంతి బహుమతి (Indira Gandhi Prize for Peace) అందుకున్న ప్రముఖుడు ఎవరు?",
    examA: "అజీమ్ ప్రేమ్‌జీ (Azim Premji)"
  },
  {
    id: 2026122392,
    lang: "te",
    category: "ఆర్థికం",
    date: "23 డిసెంబర్ 2026",
    title: "UPSC / SSC Bit: అదనపు FPI వెల్లడింపుల రద్దు, SME లిస్టింగ్ సంస్కరణలకు సెబీ ఆమోదం",
    summary: "మూలం: Business Standard",
    examQ: "అదనపు FPI వెల్లడింపులను రద్దు చేయడంతో పాటు SME లిస్టింగ్ సంస్కరణలకు ఇటీవల ఆమోదం తెలిపిన నియంత్రణ సంస్థ ఏది?",
    examA: "సెబీ (SEBI)"
  },
  {
    id: 2026122393,
    lang: "te",
    category: "జాతీయం",
    date: "23 డిసెంబర్ 2026",
    title: "UPSC / SSC Bit: భారత నౌకాదళం కోసం రెండు శక్తి ఎలక్ట్రానిక్ వార్‌ఫేర్ వ్యవస్థలకు రూ. 440 కోట్ల ఒప్పందం",
    summary: "మూలం: PIB",
    examQ: "భారత నౌకాదళం కోసం రెండు శక్తి (Shakti) ఎలక్ట్రానిక్ వార్‌ఫేర్ వ్యవస్థల సరఫరాకు రక్షణ మంత్రిత్వ శాఖ ఏ సంస్థతో రూ. 440 కోట్ల ఒప్పందం చేసుకుంది?",
    examA: "BEL (భారత్ ఎలక్ట్రానిక్స్ లిమిటెడ్)"
  },
  {
    id: 2026122394,
    lang: "en",
    category: "జాతీయం",
    date: "23 December 2026",
    title: "UPSC / SSC Bit: Azim Premji receives Indira Gandhi Prize for Peace 2026",
    summary: "Source: The Hindu",
    examQ: "Who received the Indira Gandhi Prize for Peace 2026?",
    examA: "Azim Premji"
  },
  {
    id: 2026122395,
    lang: "en",
    category: "ఆర్థికం",
    date: "23 December 2026",
    title: "UPSC / SSC Bit: SEBI approves scrapping additional FPI disclosures and SME listing reforms",
    summary: "Source: Business Standard",
    examQ: "Which regulator approved scrapping additional FPI disclosures alongside reforms for SME listings?",
    examA: "SEBI"
  },
  {
    id: 2026122396,
    lang: "en",
    category: "జాతీయం",
    date: "23 December 2026",
    title: "UPSC / SSC Bit: MoD signs Rs 440 crore contract with BEL for two Shakti EW systems",
    summary: "Source: PIB",
    examQ: "With which PSU did the Ministry of Defence sign a Rs 440 crore contract for two Shakti Electronic Warfare systems for the Indian Navy?",
    examA: "Bharat Electronics Limited (BEL)"
  },
  {
    id: 2026122201,
    lang: "te",
    category: "తెలంగాణ",
    date: "22 డిసెంబర్ 2026",
    title: "TGPSC / SI Bit: TGPSC 235 టెక్నికల్ పోస్టుల భర్తీకి నోటిఫికేషన్",
    summary: "మూలం: V6 Velugu",
    examQ: "ఇటీవల తెలంగాణ పబ్లిక్ సర్వీస్ కమిషన్ (TGPSC) విడుదల చేసిన మరో నోటిఫికేషన్ ద్వారా ఎన్ని టెక్నికల్ పోస్టులను భర్తీ చేయనున్నారు?",
    examA: "235 టెక్నికల్ పోస్టులు"
  },
  {
    id: 2026122202,
    lang: "te",
    category: "ఆంధ్రప్రదేశ్",
    date: "22 డిసెంబర్ 2026",
    title: "APPSC Bit: అమరావతిలో క్వాంటం వ్యాలీ అభివృద్ధికి ప్రత్యేక టాస్క్‌ఫోర్స్",
    summary: "మూలం: Eenadu",
    examQ: "ఆంధ్రప్రదేశ్ రాజధాని అమరావతిని క్వాంటం కంప్యూటింగ్ కేంద్రంగా తీర్చిదిద్దేందుకు రాష్ట్ర ప్రభుత్వం ఏర్పాటు చేసిన ప్రత్యేక టాస్క్‌ఫోర్స్ లక్ష్యం ఏమిటి?",
    examA: "అమరావతి క్వాంటం వ్యాలీ అభివృద్ధి"
  },
  {
    id: 2026122101,
    lang: "te",
    category: "తెలంగాణ",
    date: "21 డిసెంబర్ 2026",
    title: "TGPSC / SI Bit: 70వ ఆల్ ఇండియా పోలీస్ డ్యూటీ మీట్‌లో తెలంగాణకు ఓవరాల్ ఛాంపియన్‌షిప్",
    summary: "మూలం: Namasthe Telangana",
    examQ: "ముంబైలో జరిగిన 70వ ఆల్ ఇండియా పోలీస్ డ్యూటీ మీట్ (డిసెంబర్ 15–20, 2026)లో ఓవరాల్ ఛాంపియన్‌షిప్ గెలుచుకున్న రాష్ట్ర పోలీసు విభాగం ఏది?",
    examA: "తెలంగాణ పోలీస్"
  },
  {
    id: 2026122105,
    lang: "en",
    category: "తెలంగాణ",
    date: "21 December 2026",
    title: "TGPSC / SI Bit: 70th All India Police Duty Meet overall championship",
    summary: "Source: Namasthe Telangana",
    examQ: "Which state police won the overall championship at the 70th All India Police Duty Meet held in Mumbai (December 15–20, 2026)?",
    examA: "Telangana Police"
  }
];var quizData = [
  {
    id: 20261222901,
    category: "తెలంగాణ",
    q: "ఇటీవల TGPSC విడుదల చేసిన మరో నోటిఫికేషన్ ద్వారా మొత్తం ఎన్ని టెక్నికల్ పోస్టులను భర్తీ చేయనున్నారు?",
    options: ["185 టెక్నికల్ పోస్టులు", "235 టెక్నికల్ పోస్టులు", "275 టెక్నికల్ పోస్టులు", "310 టెక్నికల్ పోస్టులు"],
    answer: 1,
    explanation: "V6 Velugu (22 డిసెంబర్ 2026) కథనం ప్రకారం TGPSC 235 టెక్నికల్ పోస్టులకు మరో నోటిఫికేషన్ విడుదల చేసింది."
  },
  {
    id: 20261222902,
    category: "తెలంగాణ",
    q: "ఆరేళ్లలో డిశ్చార్జి పిటిషన్లనైనా పరిష్కరించలేదని ఇటీవల ఏ రాష్ట్ర హైకోర్టు వ్యాఖ్యానించింది?",
    options: ["ఆంధ్రప్రదేశ్ హైకోర్టు", "కర్ణాటక హైకోర్టు", "తెలంగాణ హైకోర్టు", "మద్రాస్ హైకోర్టు"],
    answer: 2,
    explanation: "Eenadu (22 డిసెంబర్ 2026) కథనం ప్రకారం తెలంగాణ హైకోర్టు ఈ వ్యాఖ్యలు చేసింది."
  },
  {
    id: 20261222903,
    category: "తెలంగాణ",
    q: "తెలంగాణ వివాహ కానుక పథకం కింద ఎంత ఆర్థిక సాయం అందిస్తారు?",
    options: ["రూ. 5,000", "రూ. 10,000", "రూ. 15,000", "రూ. 25,000"],
    answer: 1,
    explanation: "తెలంగాణ వివాహ కానుక పథకం కింద రూ. 10,000 ఆర్థిక సాయం అందిస్తారు."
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
  if (item && VALID_CATS.indexOf(item.category) >= 0) return item.category;
  var t = ((item.title || "") + " " + (item.summary || "") + " " + (item.examQ || "")).toLowerCase();
  if (/tgpsc|తెలంగాణ|హైదరాబాద్|telangana|hyderabad/.test(t)) return "తెలంగాణ";
  if (/appsc|ఆంధ్రప్రదేశ్|అమరావతి|andhra|amaravati/.test(t)) return "ఆంధ్రప్రదేశ్";
  if (/brics|బ్రిక్స్|చైనా|china|united nations|g20|imf|who/.test(t)) return "అంతర్జాతీయం";
  if (/ఇస్రో|isro|గగన్|క్వాంటం|quantum|డేటా సెంటర్|data centre/.test(t)) return "సైన్స్ & టెక్";
  if (/ఆర్బీఐ|rbi|రెపో|repo|జీఎస్టీ|జీఎస్‌టీ|gst|బ్యాంక్|msme|గ్రాంట్ల|expenditure|sebi|సెబీ/.test(t)) return "ఆర్థికం";
  if (/ఆసియా కప్|asia cup|క్రికెట్|పతకం|క్రీడా పాలన|sports governance/.test(t)) return "క్రీడలు";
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
  var combined = [].concat(EXAM_QA_ONLY, customNews);
  var seen = {};
  return combined.filter(function (item) {
    if (!item || !item.title) return false;
    var raw = String(item.title);
    var body = raw.replace(/^(?:[^:]{2,35}:\s*)+/, "").trim();
    if (!body || BLOCK_TERMS.test(body.toLowerCase())) return false;

    var hasTe = /[\u0C00-\u0C7F]/.test(raw);
    var langOk = item.lang ? item.lang === appLang : (appLang === "te" ? hasTe : !hasTe);
    if (!langOk) return false;

    var inTen = ALLOWED_PAPER_KEYS.some(function (k) { return matchesPaper(item, k); });
    if (!inTen || !matchesPaper(item, activePaper)) return false;

    var qKey = (item.examQ || body).toLowerCase();
    var key = normalizeDateText(item.date) + "::" + qKey;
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
}var themeToggleBtn = document.getElementById("theme-toggle");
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
      btn.onclick = function () { activeDateFilter = row[0]; renderFilters(); renderNews(); };
      dbar.appendChild(btn);
    });
  }

  var cats = ["అన్నీ"].concat(VALID_CATS);
  filtersEl.innerHTML = "";
  cats.forEach(function (cat) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "filter-btn" + (activeCategory === cat ? " active" : "");
    b.textContent = cat;
    b.onclick = function () { activeCategory = cat; renderFilters(); renderNews(); };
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
      btn.onclick = function () { activePaper = row[0]; renderFilters(); renderNews(); };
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
    empty.textContent = appLang === "en" ? "No news items right now." : "ఈ విభాగంలో ప్రస్తుతం వార్తలు లేవు.";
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
    badge.textContent = item.category;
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
    newsList.appendChild(card);
  });
}

function renderQuiz() {
  if (!quizList) return;
  var allQ = [].concat(customQuiz, quizData);
  if (totalQEl) totalQEl.textContent = allQ.length;
  if (scoreEl) scoreEl.textContent = score;
  quizList.innerHTML = "";
  allQ.forEach(function (item, qi) {
    var card = document.createElement("div");
    card.className = "card";
    var h3 = document.createElement("h3");
    h3.textContent = (qi + 1) + ". " + item.q;
    card.appendChild(h3);
    item.options.forEach(function (opt, oi) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "option-btn";
      b.textContent = opt;
      if (answered[qi] !== undefined) {
        b.disabled = true;
        if (oi === item.answer) b.classList.add("correct");
        else if (oi === answered[qi]) b.classList.add("wrong");
      }
      b.onclick = function () {
        if (answered[qi] !== undefined) return;
        answered[qi] = oi;
        if (oi === item.answer) score++;
        renderQuiz();
      };
      card.appendChild(b);
    });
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
  bTe.onclick = function () { appLang = "te"; try { localStorage.setItem("te_ca_lang", "te"); } catch (e) {} renderFilters(); renderNews(); };

  var bEn = document.createElement("button");
  bEn.type = "button";
  bEn.id = "btn-lang-en";
  bEn.className = "ctrl-btn";
  bEn.textContent = "English";
  bEn.onclick = function () { appLang = "en"; try { localStorage.setItem("te_ca_lang", "en"); } catch (e) {} renderFilters(); renderNews(); };

  themeToggleBtn.parentNode.insertBefore(bTe, themeToggleBtn);
  themeToggleBtn.parentNode.insertBefore(bEn, themeToggleBtn);
}

if (themeToggleBtn) {
  themeToggleBtn.onclick = function () {
    isDark = !isDark;
    document.body.classList.toggle("dark", isDark);
    try { localStorage.setItem("te_ca_dark", isDark ? "1" : "0"); } catch (e) {}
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

document.body.classList.toggle("dark", isDark);
document.documentElement.style.setProperty("--app-font-scale", fontScale.toFixed(2));
saveBookmarks();
renderFilters();
renderNews();

var feed = document.createElement("script");
feed.src = "./daily-feed.js?t=" + Date.now();
feed.onload = function () {
  if (Array.isArray(window.LOCAL_DAILY_NEWS)) {
    customNews = window.LOCAL_DAILY_NEWS;
    renderFilters();
    renderNews();
  }
};
document.body.appendChild(feed);

EXAM_QA_ONLY = EXAM_QA_ONLY.concat([
  {
    id: 2026122397,
    lang: "te",
    category: "అంతర్జాతీయం",
    date: "23 డిసెంబర్ 2026",
    title: "UPSC / SSC Bit: అమెరికా వేదికగా జీ20 సదస్సు ప్రారంభం",
    summary: "మూలం: Sakshi",
    examQ: "డిసెంబర్ 2026లో జీ20 (G20) సదస్సు ఏ దేశ వేదికగా ప్రారంభమైంది?",
    examA: "అమెరికా (USA)"
  },
  {
    id: 2026122398,
    lang: "te",
    category: "సైన్స్ & టెక్",
    date: "23 డిసెంబర్ 2026",
    title: "ISRO / RRB Bit: అమరావతిని ప్రపంచ క్వాంటం హబ్‌గా అభివృద్ధి చేసే ప్రణాళిక",
    summary: "మూలం: Eenadu",
    examQ: "ఆంధ్రప్రదేశ్‌లో ప్రపంచ క్వాంటం హబ్‌గా అభివృద్ధి చేస్తున్న నగరం ఏది?",
    examA: "అమరావతి"
  },
  {
    id: 2026122399,
    lang: "te",
    category: "క్రీడలు",
    date: "23 డిసెంబర్ 2026",
    title: "UPSC / SSC Bit: అండర్-19 ఆసియా కప్ విజేతగా భారత్",
    summary: "మూలం: Eenadu",
    examQ: "డిసెంబర్ 2026లో జరిగిన అండర్-19 ఆసియా కప్ ఫైనల్‌లో శ్రీలంకను ఓడించి విజేతగా నిలిచిన జట్టు ఏది?",
    examA: "భారత్"
  },
  {
    id: 2026122381,
    lang: "en",
    category: "అంతర్జాతీయం",
    date: "23 December 2026",
    title: "UPSC / SSC Bit: G20 Summit begins in the United States",
    summary: "Source: Sakshi",
    examQ: "Which country hosted the G20 Summit reported in December 2026?",
    examA: "United States"
  }
]);
renderFilters();
renderNews();
quizData = quizData.concat([
  {
    id: 20261223901,
    category: "జాతీయం",
    q: "2026 సంవత్సరానికి ఇందిరా గాంధీ శాంతి బహుమతి (Indira Gandhi Prize for Peace) అందుకున్న ప్రముఖుడు ఎవరు?",
    options: ["రతన్ టాటా", "అజీమ్ ప్రేమ్‌జీ", "నారాయణ మూర్తి", "సుధా మూర్తి"],
    answer: 1,
    explanation: "The Hindu (23 డిసెంబర్ 2026) ప్రకారం 2026 ఇందిరా గాంధీ శాంతి బహుమతి అజీమ్ ప్రేమ్‌జీకి లభించింది."
  },
  {
    id: 20261223902,
    category: "ఆర్థికం",
    q: "అదనపు FPI వెల్లడింపులను రద్దు చేస్తూ SME లిస్టింగ్ సంస్కరణలకు ఆమోదం తెలిపిన సంస్థ ఏది?",
    options: ["ఆర్బీఐ (RBI)", "సెబీ (SEBI)", "ఐఆర్డీఏఐ (IRDAI)", "నీతి ఆయోగ్"],
    answer: 1,
    explanation: "Business Standard (23 డిసెంబర్ 2026) ప్రకారం సెబీ (SEBI) ఈ సంస్కరణలకు ఆమోదం తెలిపింది."
  },
  {
    id: 20261223903,
    category: "జాతీయం",
    q: "భారత నౌకాదళం కోసం రెండు శక్తి (Shakti) ఎలక్ట్రానిక్ వార్‌ఫేర్ వ్యవస్థల సరఫరాకు రక్షణ మంత్రిత్వ శాఖ ఏ సంస్థతో రూ. 440 కోట్ల ఒప్పందం చేసుకుంది?",
    options: ["HAL", "BEL (భారత్ ఎలక్ట్రానిక్స్ లిమిటెడ్)", "DRDO", "BHEL"],
    answer: 1,
    explanation: "PIB (23 డిసెంబర్ 2026) ప్రకారం BEL సంస్థతో రూ. 440 కోట్ల ఒప్పందం జరిగింది."
  }
]);

if (addSection) {
  var forms = addSection.querySelectorAll("form");
  var newsForm = forms[0];
  var quizForm = forms[1];

  if (newsForm) {
    newsForm.onsubmit = function (e) {
      e.preventDefault();
      var titleEl = newsForm.querySelector("input[type='text'], input:not([type])");
      var catEl = newsForm.querySelector("select");
      var dateEl = newsForm.querySelector("input[type='date']");
      var sumEl = newsForm.querySelector("textarea");
      var titleVal = titleEl ? titleEl.value.trim() : "";
      if (!titleVal) return;

      var rawDate = dateEl && dateEl.value ? dateEl.value : "";
      var dateText = getDateByOffset(0, appLang);
      if (rawDate && /^\d{4}-\d{2}-\d{2}$/.test(rawDate)) {
        var parts = rawDate.split("-");
        var mTe = ["జనవరి", "ఫిబ్రవరి", "మార్చి", "ఏప్రిల్", "మే", "జూన్", "జూలై", "ఆగస్టు", "సెప్టెంబర్", "అక్టోబర్", "నవంబర్", "డిసెంబర్"];
        var mEn = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
        var mIdx = parseInt(parts[1], 10) - 1;
        var dayNum = parseInt(parts[2], 10);
        dateText = dayNum + " " + (appLang === "en" ? mEn[mIdx] : mTe[mIdx]) + " " + parts[0];
      }

      var newItem = {
        id: Date.now(),
        lang: appLang,
        category: catEl ? catEl.value : "జాతీయం",
        date: dateText,
        title: titleVal,
        summary: "మూలం: PIB | " + (sumEl && sumEl.value.trim() ? sumEl.value.trim() : titleVal),
        examQ: appLang === "en" ? ("Key update: " + titleVal) : (titleVal + " — ముఖ్య సమాచారం ఏమిటి?"),
        examA: sumEl && sumEl.value.trim() ? sumEl.value.trim() : titleVal
      };

      customNews = [newItem].concat(customNews);
      try { localStorage.setItem("te_ca_custom_news", JSON.stringify(customNews)); } catch (err) {}
      newsForm.reset();
      renderFilters();
      renderNews();
    };
  }

  if (quizForm) {
    quizForm.onsubmit = function (e) {
      e.preventDefault();
      var inputs = quizForm.querySelectorAll("input[type='text'], input:not([type]), textarea");
      var sel = quizForm.querySelector("select");
      if (inputs.length < 5) return;
      var qText = inputs[0].value.trim();
      var opts = [inputs[1].value.trim(), inputs[2].value.trim(), inputs[3].value.trim(), inputs[4].value.trim()];
      if (!qText || opts.some(function (x) { return !x; })) return;
      var ansIdx = sel && sel.selectedIndex >= 0 ? sel.selectedIndex : 0;

      customQuiz = [{
        id: Date.now(),
        category: "జాతీయం",
        q: qText,
        options: opts,
        answer: ansIdx,
        explanation: opts[ansIdx]
      }].concat(customQuiz);
      try { localStorage.setItem("te_ca_custom_quiz", JSON.stringify(customQuiz)); } catch (err) {}
      quizForm.reset();
      renderQuiz();
    };
  }
}

renderFilters();
renderNews();
if (activeTab === "quiz") renderQuiz();

if (VALID_CATS.indexOf("అవార్డులు") < 0) {
  VALID_CATS.push("అవార్డులు");
}

(function wireBackupButtons() {
  var allBtns = Array.prototype.slice.call(document.querySelectorAll("button, label"));
  var expBtn = allBtns.find(function (el) { return /Export|డౌన్.*లోడ్/i.test(el.textContent || ""); });
  var impEl = allBtns.find(function (el) { return /Import|అప్.*లోడ్/i.test(el.textContent || ""); });

  if (expBtn) {
    expBtn.onclick = function (e) {
      e.preventDefault();
      var payload = {
        version: 1,
        exportedAt: new Date().toISOString(),
        customNews: customNews,
        customQuiz: customQuiz,
        bookmarks: bookmarks
      };
      var blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
      var a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "telugu-ca-backup-" + new Date().toISOString().slice(0, 10) + ".json";
      document.body.appendChild(a);
      a.click();
      setTimeout(function () {
        URL.revokeObjectURL(a.href);
        a.remove();
      }, 200);
    };
  }

  var fileInput = document.querySelector("input[type='file']");
  if (!fileInput && impEl && impEl.parentNode) {
    fileInput = document.createElement("input");
    fileInput.type = "file";
    fileInput.accept = "application/json,.json";
    fileInput.style.display = "none";
    impEl.parentNode.appendChild(fileInput);
    impEl.onclick = function (e) {
      e.preventDefault();
      fileInput.click();
    };
  }
  if (fileInput) {
    fileInput.onchange = function () {
      var f = fileInput.files && fileInput.files[0];
      if (!f) return;
      var reader = new FileReader();
      reader.onload = function () {
        try {
          var data = JSON.parse(String(reader.result || "{}"));
          if (Array.isArray(data.customNews)) customNews = data.customNews;
          if (Array.isArray(data.customQuiz)) customQuiz = data.customQuiz;
          if (Array.isArray(data.bookmarks)) bookmarks = data.bookmarks;
          localStorage.setItem("te_ca_custom_news", JSON.stringify(customNews));
          localStorage.setItem("te_ca_custom_quiz", JSON.stringify(customQuiz));
          saveBookmarks();
          renderFilters();
          renderNews();
          if (activeTab === "quiz") renderQuiz();
        } catch (err) {}
      };
      reader.readAsText(f, "utf-8");
    };
  }
})();

renderFilters();
renderNews();

(function addWeeklyPdfAndPrintHeader() {
  if (pdfBtn && pdfBtn.parentNode && !document.getElementById("weekly-bm-pdf-btn")) {
    var wBtn = document.createElement("button");
    wBtn.type = "button";
    wBtn.id = "weekly-bm-pdf-btn";
    wBtn.className = "ctrl-btn";
    wBtn.textContent = appLang === "en" ? "Weekly Bookmark PDF" : "వారపు బుక్‌మార్క్ PDF";
    wBtn.onclick = function () {
      var prevTab = activeTab;
      var prevDate = activeDateFilter;
      var prevCat = activeCategory;
      var prevPaper = activePaper;

      var weekDates = {};
      for (var i = 0; i < 7; i++) {
        weekDates[getDateByOffset(-i, "te")] = true;
        weekDates[getDateByOffset(-i, "en")] = true;
      }

      activeTab = "bookmarks";
      activeDateFilter = "all";
      activeCategory = "అన్నీ";
      activePaper = "all";
      renderNews();

      if (newsList) {
        newsList.querySelectorAll("article.card").forEach(function (c) {
          var dtEl = c.querySelector(".date");
          var dtTxt = dtEl ? normalizeDateText(dtEl.textContent) : "";
          if (dtTxt && !weekDates[dtTxt]) c.style.display = "none";
        });
      }

      setTimeout(function () {
        window.print();
        activeTab = prevTab;
        activeDateFilter = prevDate;
        activeCategory = prevCat;
        activePaper = prevPaper;
        renderFilters();
        renderNews();
      }, 150);
    };
    pdfBtn.parentNode.insertBefore(wBtn, pdfBtn.nextSibling);
  }

  var printHdr = document.getElementById("print-header");
  if (!printHdr && newsSection && newsSection.parentNode) {
    printHdr = document.createElement("div");
    printHdr.id = "print-header";
    printHdr.className = "print-only";
    newsSection.parentNode.insertBefore(printHdr, newsSection);
  }

  function updatePrintHeader() {
    if (!printHdr) return;
    var titleTxt = appLang === "en" ? "Daily Current Affairs (English)" : "డైలీ కరెంట్ అఫైర్స్ (తెలుగు)";
    var dateTxt = getDateByOffset(0, appLang);
    var catTxt = activeCategory === "అన్నీ" ? (appLang === "en" ? "All Categories" : "అన్ని విభాగాలు") : activeCategory;
    printHdr.innerHTML = "";
    var h2 = document.createElement("h2");
    h2.textContent = titleTxt;
    var sub = document.createElement("p");
    sub.textContent = dateTxt + " | " + catTxt;
    printHdr.appendChild(h2);
    printHdr.appendChild(sub);
  }

  window.addEventListener("beforeprint", updatePrintHeader);

  var enQuizMap = {
    20261223901: {
      q: "Who received the Indira Gandhi Prize for Peace 2026?",
      options: ["Ratan Tata", "Azim Premji", "Narayana Murthy", "Sudha Murty"]
    },
    20261223902: {
      q: "Which regulator approved scrapping additional FPI disclosures alongside SME listing reforms?",
      options: ["RBI", "SEBI", "IRDAI", "NITI Aayog"]
    },
    20261223903: {
      q: "With which PSU did the Ministry of Defence sign a Rs 440 crore contract for two Shakti EW systems?",
      options: ["HAL", "BEL (Bharat Electronics Limited)", "DRDO", "BHEL"]
    },
    20261222901: {
      q: "How many technical posts were notified by TGPSC in its recent recruitment notification?",
      options: ["185 technical posts", "235 technical posts", "275 technical posts", "310 technical posts"]
    },
    20261222902: {
      q: "Which High Court recently remarked on pending discharge petitions over six years?",
      options: ["Andhra Pradesh High Court", "Karnataka High Court", "Telangana High Court", "Madras High Court"]
    },
    20261222903: {
      q: "How much financial assistance is provided under Telangana Vivaha Kanuka scheme?",
      options: ["Rs. 5,000", "Rs. 10,000", "Rs. 15,000", "Rs. 25,000"]
    }
  };

  var origRenderQuiz = renderQuiz;
  renderQuiz = function () {
    origRenderQuiz();
    if (appLang !== "en" || !quizList) return;
    var allQ = [].concat(customQuiz, quizData);
    quizList.querySelectorAll(".card").forEach(function (card, qi) {
      var item = allQ[qi];
      var tr = item && enQuizMap[item.id];
      if (!tr) return;
      var h3 = card.querySelector("h3");
      if (h3) h3.textContent = (qi + 1) + ". " + tr.q;
      card.querySelectorAll(".option-btn").forEach(function (ob, oi) {
        if (tr.options[oi]) ob.textContent = tr.options[oi];
      });
    });
  };

  function syncLangUI() {
    var wBtnEl = document.getElementById("weekly-bm-pdf-btn");
    if (wBtnEl) {
      wBtnEl.textContent = appLang === "en" ? "Weekly Bookmark PDF" : "వారపు బుక్‌మార్క్ PDF";
    }
    updatePrintHeader();
    if (activeTab === "quiz") renderQuiz();
  }

  var teBtn = document.getElementById("btn-lang-te");
  var enBtn = document.getElementById("btn-lang-en");
  if (teBtn) teBtn.addEventListener("click", syncLangUI);
  if (enBtn) enBtn.addEventListener("click", syncLangUI);
  syncLangUI();
})();

(function addResetQuizAndReadMoreLinks() {
  var resetBtn = document.getElementById("reset-quiz");
  if (resetBtn) {
    resetBtn.onclick = function () {
      answered = {};
      score = 0;
      renderQuiz();
    };
  }

  var prevRenderNews = renderNews;
  renderNews = function () {
    prevRenderNews();
    if (!newsList) return;
    var q = searchInput ? searchInput.value.trim().toLowerCase() : "";
    var visible = getAllNews().filter(function (item) {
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

    newsList.querySelectorAll("article.card").forEach(function (card, idx) {
      var item = visible[idx];
      if (!item || !item.link || card.querySelector(".read-more-link")) return;
      var a = document.createElement("a");
      a.className = "read-more-link";
      a.href = item.link;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.textContent = appLang === "en" ? "Read full article ↗" : "పూర్తి కథనం చదవండి ↗";
      a.style.cssText = "display:inline-block;margin-top:8px;font-size:0.84rem;font-weight:600;color:" + (isDark ? "#60a5fa" : "#1d4ed8") + ";text-decoration:none;";
      card.appendChild(a);
    });
  };

  renderNews();
})();

(function addQuizCategoryFilters() {
  if (!quizSection || !quizList) return;
  var activeQuizCat = "అన్నీ";

  var qbar = document.getElementById("quiz-category-filters");
  if (!qbar) {
    qbar = document.createElement("div");
    qbar.id = "quiz-category-filters";
    qbar.className = "filters";
    qbar.style.marginBottom = "10px";
    quizList.parentNode.insertBefore(qbar, quizList);
  }

  function renderQuizFilterBar() {
    var cats = ["అన్నీ"].concat(VALID_CATS);
    qbar.innerHTML = "";
    cats.forEach(function (cat) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "filter-btn" + (activeQuizCat === cat ? " active" : "");
      b.textContent = cat;
      b.onclick = function () {
        activeQuizCat = cat;
        renderQuizFilterBar();
        renderQuiz();
      };
      qbar.appendChild(b);
    });
  }

  var prevRenderQuiz = renderQuiz;
  renderQuiz = function () {
    renderQuizFilterBar();
    prevRenderQuiz();
    if (activeQuizCat === "అన్నీ") return;
    var allQ = [].concat(customQuiz, quizData);
    var cards = quizList.querySelectorAll(".card");
    var visibleCount = 0;
    cards.forEach(function (card, qi) {
      var item = allQ[qi];
      var match = item && item.category === activeQuizCat;
      card.style.display = match ? "" : "none";
      if (match) visibleCount++;
    });
    if (totalQEl) totalQEl.textContent = visibleCount;
  };

  renderQuizFilterBar();
})();

EXAM_QA_ONLY = EXAM_QA_ONLY.concat([
  {
    id: 2026122401,
    lang: "te",
    category: "\u0C1C\u0C3E\u0C24\u0C40\u0C2F\u0C02",
    date: "24 \u0C21\u0C3F\u0C38\u0C46\u0C02\u0C2C\u0C30\u0C4D 2026",
    title: "UPSC / SSC Bit: \u0C1C\u0C3E\u0C24\u0C40\u0C2F \u0C35\u0C3F\u0C28\u0C3F\u0C2F\u0C4B\u0C17\u0C26\u0C3E\u0C30\u0C41\u0C32 \u0C39\u0C15\u0C4D\u0C15\u0C41\u0C32 \u0C26\u0C3F\u0C28\u0C4B\u0C24\u0C4D\u0C38\u0C35\u0C02 (\u0C21\u0C3F\u0C38\u0C46\u0C02\u0C2C\u0C30\u0C4D 24)",
    summary: "\u0C2E\u0C42\u0C32\u0C02: PIB",
    examQ: "\u0C2D\u0C3E\u0C30\u0C24\u0C26\u0C47\u0C36\u0C02\u0C32\u0C4B \u0C2A\u0C4D\u0C30\u0C24\u0C3F \u0C38\u0C02\u0C35\u0C24\u0C4D\u0C38\u0C30\u0C02 \u0C1C\u0C3E\u0C24\u0C40\u0C2F \u0C35\u0C3F\u0C28\u0C3F\u0C2F\u0C4B\u0C17\u0C26\u0C3E\u0C30\u0C41\u0C32 \u0C39\u0C15\u0C4D\u0C15\u0C41\u0C32 \u0C26\u0C3F\u0C28\u0C4B\u0C24\u0C4D\u0C38\u0C35\u0C02 (National Consumer Rights Day) \u0C0F \u0C24\u0C47\u0C26\u0C40\u0C28 \u0C1C\u0C30\u0C41\u0C2A\u0C41\u0C15\u0C41\u0C02\u0C1F\u0C3E\u0C30\u0C41?",
    examA: "\u0C21\u0C3F\u0C38\u0C46\u0C02\u0C2C\u0C30\u0C4D 24 (\u0C35\u0C3F\u0C28\u0C3F\u0C2F\u0C4B\u0C17\u0C26\u0C3E\u0C30\u0C41\u0C32 \u0C30\u0C15\u0C4D\u0C37\u0C23 \u0C1A\u0C1F\u0C4D\u0C1F\u0C02 1986 \u0C06\u0C2E\u0C4B\u0C26\u0C02 \u0C2A\u0C4A\u0C02\u0C26\u0C3F\u0C28 \u0C30\u0C4B\u0C1C\u0C41)"
  },
  {
    id: 2026122402,
    lang: "en",
    category: "\u0C1C\u0C3E\u0C24\u0C40\u0C2F\u0C02",
    date: "24 December 2026",
    title: "UPSC / SSC Bit: National Consumer Rights Day observed on December 24",
    summary: "Source: PIB",
    examQ: "On which date is National Consumer Rights Day observed in India every year?",
    examA: "December 24 (marking the enactment of the Consumer Protection Act, 1986)"
  }
]);

quizData = quizData.concat([
  {
    id: 20261224901,
    category: "\u0C1C\u0C3E\u0C24\u0C40\u0C2F\u0C02",
    q: "\u0C2D\u0C3E\u0C30\u0C24\u0C26\u0C47\u0C36\u0C02\u0C32\u0C4B \u0C1C\u0C3E\u0C24\u0C40\u0C2F \u0C35\u0C3F\u0C28\u0C3F\u0C2F\u0C4B\u0C17\u0C26\u0C3E\u0C30\u0C41\u0C32 \u0C39\u0C15\u0C4D\u0C15\u0C41\u0C32 \u0C26\u0C3F\u0C28\u0C4B\u0C24\u0C4D\u0C38\u0C35\u0C02 \u0C2A\u0C4D\u0C30\u0C24\u0C3F \u0C0F\u0C1F\u0C3E \u0C0F \u0C24\u0C47\u0C26\u0C40\u0C28 \u0C1C\u0C30\u0C41\u0C2A\u0C41\u0C15\u0C41\u0C02\u0C1F\u0C3E\u0C30\u0C41?",
    options: [
      "\u0C21\u0C3F\u0C38\u0C46\u0C02\u0C2C\u0C30\u0C4D 10",
      "\u0C21\u0C3F\u0C38\u0C46\u0C02\u0C2C\u0C30\u0C4D 22",
      "\u0C21\u0C3F\u0C38\u0C46\u0C02\u0C2C\u0C30\u0C4D 24",
      "\u0C21\u0C3F\u0C38\u0C46\u0C02\u0C2C\u0C30\u0C4D 25"
    ],
    answer: 2,
    explanation: "1986 \u0C35\u0C3F\u0C28\u0C3F\u0C2F\u0C4B\u0C17\u0C26\u0C3E\u0C30\u0C41\u0C32 \u0C30\u0C15\u0C4D\u0C37\u0C23 \u0C1A\u0C1F\u0C4D\u0C1F\u0C3E\u0C28\u0C3F\u0C15\u0C3F \u0C06\u0C2E\u0C4B\u0C26\u0C02 \u0C32\u0C2D\u0C3F\u0C02\u0C1A\u0C3F\u0C28 \u0C21\u0C3F\u0C38\u0C46\u0C02\u0C2C\u0C30\u0C4D 24\u0C28 \u0C1C\u0C30\u0C41\u0C2A\u0C41\u0C15\u0C41\u0C02\u0C1F\u0C3E\u0C30\u0C41."
  }
]);

(function addFinalQuizExplanations() {
  var prevRenderQuiz = renderQuiz;
  renderQuiz = function () {
    prevRenderQuiz();
    if (!quizList) return;
    var allQ = [].concat(customQuiz, quizData);
    var cards = quizList.querySelectorAll(".card");
    cards.forEach(function (card, qi) {
      if (answered[qi] === undefined || card.querySelector(".quiz-exp-box")) return;
      var item = allQ[qi];
      if (!item || !item.explanation) return;
      var ep = document.createElement("p");
      ep.className = "quiz-exp-box";
      ep.style.cssText = "margin-top:8px;padding:6px 10px;border-radius:8px;font-size:0.86rem;background:" + (isDark ? "#0f172a" : "#f0fdf4");
      ep.textContent = (appLang === "en" ? "Explanation: " : "\u0C35\u0C3F\u0C35\u0C30\u0C23: ") + item.explanation;
      card.appendChild(ep);
    });
  };
})();

renderFilters();
renderNews();
if (activeTab === "quiz") renderQuiz();
