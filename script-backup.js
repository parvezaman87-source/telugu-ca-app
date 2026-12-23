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

var BLOCK_TERMS = /marriage|wedding|పెళ్లి|ఆహ్వానం|వార్డు సభ్య|ఆందోళన|ధర్నా|బదిలీ|తొలగింపు|cinema|movie|trailer|box office|gossip|dating|horoscope|astrology|సినిమా|సినీ|నటుడు|నటి|రాశిఫలాలు|టికెట్/;
var EXAM_TERMS = /isro|gaganyaan|drdo|rbi|gst|sebi|gdp|inflation|msme|niti aayog|supreme court|high court|parliament|cabinet|amendment|bill|g20|brics|united nations|who|imf|quantum|satellite|scheme|policy|mou|agreement|summit|index|report|award|padma|sahitya|nobel|bharat ratna|asia cup|world cup|medal|champion|title|pratham ai|qraf|police duty meet|notification|budget|ఇస్రో|గగన్|డీఆర్డీఓ|ఆర్బీఐ|జీఎస్టీ|జీఎస్‌టీ|సెబీ|జీడీపీ|నీతి ఆయోగ్|సుప్రీంకోర్టు|హైకోర్టు|పార్లమెంట్|కేబినెట్|చట్ట|సవరణ|జీ20|బ్రిక్స్|ఐక్యరాజ్య|క్వాంటం|ఉపగ్రహ|పథకం|ఒప్పంద|సదస్సు|సూచీ|నివేదిక|అవార్డు|పురస్కార|పతకం|ఛాంపియన్|విజేత|ఆసియా కప్|ప్రపంచ కప్|నోటిఫికేషన్|బడ్జెట్|సెన్సార్|వివాహ కానుక/;

var defaultNews = [
  {
    id: 2026122101,
    lang: "te",
    category: "తెలంగాణ",
    date: "21 డిసెంబర్ 2026",
    title: "TGPSC / SI Bit: 70వ ఆల్ ఇండియా పోలీస్ డ్యూటీ మీట్‌లో తెలంగాణ పోలీసులకు ఓవరాల్ ఛాంపియన్‌షిప్",
    summary: "మూలం: Namasthe Telangana | ముంబైలో డిసెంబర్ 15 నుండి 20 వరకు జరిగిన పోటీల్లో తెలంగాణ పోలీస్ అగ్రస్థానం సాధించింది."
  },
  {
    id: 2026122102,
    lang: "te",
    category: "జాతీయం",
    date: "21 డిసెంబర్ 2026",
    title: "UPSC / SSC Bit: క్వాంటం సైబర్ ముప్పుల అంచనాకు నీతి ఆయోగ్ QRAF విడుదల",
    summary: "మూలం: The Hindu | క్వాంటం కంప్యూటింగ్ వల్ల వచ్చే సైబర్ భద్రతా ముప్పులను అంచనా వేసేందుకు QRAF విడుదల చేసింది."
  },
  {
    id: 2026122103,
    lang: "te",
    category: "సైన్స్ & టెక్",
    date: "21 డిసెంబర్ 2026",
    title: "ISRO / RRB Bit: భారత సైన్యం తొలి స్వదేశీ మిలిటరీ AI మోడల్ ప్రథమ్ AI ప్రారంభం",
    summary: "మూలం: Indian Express | రక్షణ విభాగం కోసం తొలి స్వదేశీ మిలిటరీ లార్జ్ లాంగ్వేజ్ మోడల్ ప్రథమ్ AI ప్రారంభమైంది."
  },
  {
    id: 2026122104,
    lang: "te",
    category: "ఆర్థికం",
    date: "21 డిసెంబర్ 2026",
    title: "UPSC / SSC Bit: కోటక్ మహీంద్రా బ్యాంక్‌కు 9.99% వాటా కొనుగోలుపై ఆర్బీఐ అనుమతి",
    summary: "మూలం: Mint | ఇండస్‌ఇండ్ బ్యాంక్, ఉజ్జీవన్ స్మాల్ ఫైనాన్స్ బ్యాంక్‌లలో 9.99% వరకు వాటా కొనుగోలుకు ఆర్బీఐ ఆమోదం తెలిపింది."
  },
  {
    id: 2026122105,
    lang: "en",
    category: "తెలంగాణ",
    date: "21 December 2026",
    title: "TGPSC / SI Bit: Telangana Police wins overall championship at 70th All India Police Duty Meet",
    summary: "Source: Namasthe Telangana | Held in Mumbai from December 15 to 20, 2026."
  },
  {
    id: 2026122106,
    lang: "en",
    category: "జాతీయం",
    date: "21 December 2026",
    title: "UPSC / SSC Bit: NITI Aayog releases QRAF to assess quantum cyber risks",
    summary: "Source: The Hindu | Quantum Risk Assessment Framework evaluates cybersecurity risks from quantum computing."
  }
];

var quizData = [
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
  isDark = localStorage.getItem("te_ca_dark") === "1";function getTeluguDateByOffset(offset) {
  var months = ["జనవరి", "ఫిబ్రవరి", "మార్చి", "ఏప్రిల్", "మే", "జూన్", "జూలై", "ఆగస్టు", "సెప్టెంబర్", "అక్టోబర్", "నవంబర్", "డిసెంబర్"];
  var d = new Date();
  d.setDate(d.getDate() + offset);
  return d.getDate() + " " + months[d.getMonth()] + " " + d.getFullYear();
}

function normalizeDateText(t) {
  return String(t || "").replace(/,/g, "").replace(/\s+/g, " ").trim();
}

function autoFixCategory(item) {
  var t = ((item.title || "") + " " + (item.summary || "")).toLowerCase();
  if (/తెలంగాణ|హైదరాబాద్|telangana|hyderabad/.test(t)) return "తెలంగాణ";
  if (/ఆంధ్రప్రదేశ్|అమరావతి|andhra|amaravati/.test(t)) return "ఆంధ్రప్రదేశ్";
  if (/ఇస్రో|isro|గగన్|క్వాంటం|quantum|\bai\b|ఏఐ/.test(t)) return "సైన్స్ & టెక్";
  if (/ఆర్బీఐ|rbi|జీఎస్టీ|జీఎస్‌టీ|gst|బ్యాంక్|msme/.test(t)) return "ఆర్థికం";
  if (/ఆసియా కప్|asia cup|క్రికెట్|పతకం/.test(t)) return "క్రీడలు";
  return item.category || "జాతీయం";
}

function normalizeExamPrefix(title, category) {
  var body = String(title || "").replace(/^[^:]{2,35}:\s*/, "").trim();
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

function buildCardQa(item) {
  var title = String(item.title || "");
  if (title.indexOf("235 టెక్నికల్ పోస్టులు") >= 0) {
    return { q: "ఇటీవల TGPSC విడుదల చేసిన మరో నోటిఫికేషన్ ద్వారా ఎన్ని టెక్నికల్ పోస్టులను భర్తీ చేయనున్నారు?", a: "235 టెక్నికల్ పోస్టులు" };
  }
  if (title.indexOf("డిశ్చార్జి పిటిషన్లయినా") >= 0) {
    return { q: "ఆరేళ్లలో డిశ్చార్జి పిటిషన్లనైనా పరిష్కరించలేదని ఇటీవల ఏ రాష్ట్ర హైకోర్టు వ్యాఖ్యానించింది?", a: "తెలంగాణ హైకోర్టు" };
  }
  if (title.indexOf("వివాహ కానుక పథకం") >= 0) {
    return { q: "తెలంగాణ వివాహ కానుక పథకం కింద ఎంత ఆర్థిక సాయం అందిస్తారు?", a: "రూ. 10,000" };
  }
  var clean = title.replace(/^[^:]{2,35}:\s*/, "").trim();
  var ans = String(item.summary || "").replace(/^(మూలం|Source)\s*:\s*[^|\n]+\|?\s*/i, "").trim();
  return {
    q: appLang === "en" ? (clean + " — What is the key takeaway?") : (clean + " — ముఖ్య సమాచారం ఏమిటి?"),
    a: ans || clean
  };
}

function getAllNews() {
  var combined = [].concat(customNews, defaultNews);
  var seen = {};
  return combined.filter(function (item) {
    if (!item || !item.title) return false;
    var raw = String(item.title);
    var body = raw.replace(/^[^:]{2,35}:\s*/, "").toLowerCase();
    if (BLOCK_TERMS.test(body) || !EXAM_TERMS.test(body)) return false;

    var hasTe = /[\u0C00-\u0C7F]/.test(raw);
    var langOk = item.lang ? item.lang === appLang : (appLang === "te" ? hasTe : !hasTe);
    if (!langOk) return false;

    var inTen = ALLOWED_PAPER_KEYS.some(function (k) { return matchesPaper(item, k); });
    if (!inTen || !matchesPaper(item, activePaper)) return false;

    var key = normalizeDateText(item.date) + "::" + body;
    if (seen[key]) return false;
    seen[key] = true;
    return true;
  }).map(function (item) {
    var cat = item.category || autoFixCategory(item);
    return Object.assign({}, item, {var themeToggleBtn = document.getElementById("theme-toggle");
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
  var cats = ["అన్నీ", "తెలంగాణ", "ఆంధ్రప్రదేశ్", "జాతీయం", "అంతర్జాతీయం", "సైన్స్ & టెక్", "ఆర్థికం", "క్రీడలు"];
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
  var today = getTeluguDateByOffset(0);
  var yesterday = getTeluguDateByOffset(-1);

  var items = getAllNews().filter(function (item) {
    var d = normalizeDateText(item.date);
    var okTab = activeTab === "bookmarks" ? bookmarks.indexOf(item.id) >= 0 : true;
    var okDate = activeDateFilter === "all" || (activeDateFilter === "today" && d === today) || (activeDateFilter === "yesterday" && d === yesterday);
    var okCat = activeCategory === "అన్నీ" || item.category === activeCategory;
    var okQ = !q || item.title.toLowerCase().indexOf(q) >= 0 || (item.summary || "").toLowerCase().indexOf(q) >= 0;
    return okTab && okDate && okCat && okQ;
  });

  newsList.innerHTML = "";
  if (items.length === 0) {
    newsList.innerHTML = "<p class='empty'>" + (appLang === "en" ? "No news items right now." : "ఈ విభాగంలో ప్రస్తుతం వార్తలు లేవు.") + "</p>";
    return;
  }

  items.forEach(function (item) {
    var saved = bookmarks.indexOf(item.id) >= 0;
    var card = document.createElement("article");
    card.className = "card";

    var top = document.createElement("div");
    top.className = "card-top";
    top.innerHTML = "<span class='badge'>" + item.category + "</span>";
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

    var qa = buildCardQa(item);
    var qaBox = document.createElement("div");
    qaBox.className = "card-qa-box";
    qaBox.style.cssText = "margin-top:8px;padding:8px 10px;border-radius:8px;background:" + (isDark ? "#0f172a" : "#eff6ff");
    qaBox.innerHTML = "<div><strong>" + (appLang === "en" ? "Question:" : "ప్రశ్న:") + "</strong> " + qa.q + "</div><div style='margin-top:4px'><strong>" + (appLang === "en" ? "Answer:" : "జవాబు:") + "</strong> " + qa.a + "</div>";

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

      category: cat,
      title: normalizeExamPrefix(item.title, cat)
    });
  });
}

  var s = parseFloat(localStorage.getItem("te_ca_font_scale"));
  if (!isNaN(s)) fontScale = Math.min(1.4, Math.max(0.85, s));
} catch (e) {}
