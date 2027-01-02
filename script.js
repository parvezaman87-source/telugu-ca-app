/* === AUTO_ROUTE_ALL_CATEGORIES === */
function normalizeFeedCategories() {
  if (!Array.isArray(window.LOCAL_DAILY_NEWS)) return;
  window.LOCAL_DAILY_NEWS.forEach(function (it) {
    if (!it) return;
    var c = String(it.category || "").trim().toLowerCase();
    var text = (String(it.title_te || "") + " " + String(it.title_en || "")).toLowerCase();

    if (c === "international" || c === "world" || c === "global" || c.indexOf("అంతర్జాత") !== -1) {
      it.category = "అంతర్జాతీయం";
    } else if (/european commission|\bjapan\b|\bisrael\b|\bnasa\b|\bu\.s\. agencies\b|\bus urges\b|\bus warns\b|gambia v\. myanmar/.test(text)) {
      it.category = "అంతర్జాతీయం";
    } else if (/tgpsc|appsc|\bdsc\b|group-?1|group1|notification|నోటిఫికేషన్|recruitment|assistant manager/.test(text)) {
      it.category = "విద్య & ఉద్యోగాలు";
    } else if (/tiger reserve|national park|project tiger|ramsar|రామ్‌సర్|రామ్సర్|wildlife|biosphere|cheetah|చీతా/.test(text)) {
      it.category = "పర్యావరణం & భౌగోళికం";
    } else if (/finance commission|ఆర్థిక సంఘం|high court|హైకోర్టు|supreme court|సుప్రీంకోర్టు|writ petition|article\s+\d+|ఆర్టికల్/.test(text)) {
      it.category = "రాజ్యాంగం & పాలన";
    }
  });
}

normalizeFeedCategories();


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

var ALL_PAPERS = [
  ["all", "అన్ని పత్రికలు", "All Papers"],
  ["eenadu", "Eenadu", "Eenadu"],
  ["sakshi", "Sakshi", "Sakshi"],
  ["andhrajyothy", "AndhraJyothy", "AndhraJyothy"],
  ["namasthe", "Namasthe Telangana", "Namasthe Telangana"],
  ["v6", "V6 Velugu", "V6 Velugu"],
  ["pib", "PIB", "PIB"],
  ["state release", "State Release", "State Release"],
  ["niti aayog", "NITI Aayog", "NITI Aayog"],
  ["mea", "MEA", "MEA"],
  ["who", "WHO", "WHO"],
  ["hindu", "The Hindu", "The Hindu"],
  ["indian express", "Indian Express", "Indian Express"],
  ["mint", "Mint", "Mint"],
  ["business standard", "Business Standard", "Business Standard"]
];
var ADMIN_PIN = "202699";
var isAdminUnlocked = false;
var appLang = "en";
var customNews = [];
var customQuiz = [];
var bookmarks = [];
var isDark = false;
var fontScale = 1;
var activeTab = "news";
var activeDateFilter = "all";
var activeCategory = "అన్నీ";
var activeQuizCategory = "అన్నీ";
var activePaper = "all";


try {
  var savedLang = localStorage.getItem("te_ca_lang");
  if (savedLang === "te" || savedLang === "en") appLang = savedLang;
  customNews = JSON.parse(localStorage.getItem("te_ca_custom_news") || "[]");
  customQuiz = JSON.parse(localStorage.getItem("te_ca_custom_quiz") || "[]");
  bookmarks = JSON.parse(localStorage.getItem("te_ca_bookmarks") || "[]");
  isDark = localStorage.getItem("te_ca_dark") === "1";
  var savedScale = parseFloat(localStorage.getItem("te_ca_font_scale"));
  if (!isNaN(savedScale)) fontScale = Math.min(1.4, Math.max(0.85, savedScale));
} catch (e) {}


function pickVoice(langPrefix) {
  if (!window.speechSynthesis) return null;
  var voices = window.speechSynthesis.getVoices() || [];
  var target = langPrefix.toLowerCase();
  var shortCode = target.slice(0, 2);
  for (var i = 0; i < voices.length; i++) {
    if (String(voices[i].lang || "").toLowerCase() === target) return voices[i];
  }
  for (var j = 0; j < voices.length; j++) {
    if (String(voices[j].lang || "").toLowerCase().indexOf(shortCode) === 0) return voices[j];
  }
  return null;
}

function formatEnglishNumbersForSpeech(chunk) {
  return String(chunk || "")
    .replace(/\bArticle\s+226\b/gi, "Article two twenty-six")
    .replace(/\bArticle\s+(\d+)\b/gi, "Article $1")
    .replace(/\bNH-65\b/gi, "N H sixty-five");
}

function splitTeluguAndEnglish(text) {
  var regex = /([\u0C00-\u0C7F]+(?:\s+[\u0C00-\u0C7F]+)*)/g;
  var parts = [];
  var lastIndex = 0;
  var match;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      var enChunk = text.slice(lastIndex, match.index).trim();
      if (enChunk) parts.push({ lang: "en-IN", text: enChunk });
    }
    var teChunk = match[1].trim();
    if (teChunk) parts.push({ lang: "te-IN", text: teChunk });
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < text.length) {
    var tail = text.slice(lastIndex).trim();
    if (tail) parts.push({ lang: "en-IN", text: tail });
  }
  return parts;
}
function speakSmart(text, defaultLang) {
  if (!window.speechSynthesis || !text) return;
  var fallbackLang = defaultLang || (appLang === "en" ? "en-IN" : "te-IN");
  window.speechSynthesis.cancel();
  var hasTelugu = /[\u0C00-\u0C7F]/.test(text);
  var chunks = hasTelugu
    ? splitTeluguAndEnglish(text)
    : [{ lang: fallbackLang, text: String(text).trim() }];

  var i = 0;


  function speakNext() {
    if (i >= chunks.length) return;
    var item = chunks[i++];
    var spoken = item.lang.indexOf("en") === 0
      ? formatEnglishNumbersForSpeech(item.text)
      : item.text;
    var u = new SpeechSynthesisUtterance(spoken);
    u.lang = item.lang;
    var v = pickVoice(item.lang);
    if (v) u.voice = v;
    u.onend = speakNext;
    window.speechSynthesis.speak(u);
  }
  speakNext();
}

function checkAdminAccess() {
  var isAdminUrl = new URLSearchParams(window.location.search).get("admin") === "1";
  if (isAdminUrl) {
    var pin = window.prompt("Admin PIN నమోదు చేయండి:");
    isAdminUnlocked = pin === ADMIN_PIN;
  }
  var addBtn = document.querySelector('.tab-btn[data-tab="add"]');
  var addSec = document.getElementById("add-section");
  if (addBtn) addBtn.style.display = isAdminUnlocked ? "" : "none";
  if (addSec && !isAdminUnlocked) addSec.classList.add("hidden");
}

function normalizeCategory(cat) {
  var raw = String(cat || "").trim();
  if (VALID_CATS.indexOf(raw) >= 0) return raw;
  var slug = raw.toLowerCase().replace(/[\s-]+/g, "_");
  return SLUG_TO_CAT_TE[slug] || "జాతీయం";
}

function extractRealSource(it) {
  var rawSum = String(it.summary_te || it.summary || it.summary_en || "").trim();
  var m = rawSum.match(/^(?:మూలం|Source)\s*:\s*(.+)$/i);
  if (m && m[1].trim()) return m[1].trim();
  return String(it.source || "Official Update").trim();
}

function getDateStrings(offset) {
  var monthsTe = ["జనవరి", "ఫిబ్రవరి", "మార్చి", "ఏప్రిల్", "మే", "జూన్", "జూలై", "ఆగస్టు", "సెప్టెంబర్", "అక్టోబర్", "నవంబర్", "డిసెంబర్"];
  var monthsEn = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  var d = new Date();
  d.setDate(d.getDate() + offset);
  var iso = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  return [
    iso,
    d.getDate() + " " + monthsTe[d.getMonth()] + " " + d.getFullYear(),
    d.getDate() + " " + monthsEn[d.getMonth()] + " " + d.getFullYear()
  ];
}

function matchesDateOffset(itemDate, offset) {
  var norm = String(itemDate || "").replace(/,/g, "").replace(/\s+/g, " ").trim();
  return getDateStrings(offset).indexOf(norm) >= 0;
}

function matchesPaper(sourceText, paperKey) {
  if (paperKey === "all") return true;
  var hay = String(sourceText || "").toLowerCase();
  if (paperKey === "andhrajyothy") return hay.indexOf("andhrajyothy") >= 0 || hay.indexOf("andhra jyothy") >= 0;
  if (paperKey === "namasthe") return hay.indexOf("namasthe") >= 0 || hay.indexOf("ntnews") >= 0;
  return hay.indexOf(paperKey) >= 0;
}
var BIT_PREFIX_RE = /^(?:TGPSC|APPSC|UPSC|SI|DSC|SSC|RRB|ISRO)(?:\s*\/\s*(?:TGPSC|APPSC|UPSC|SI|DSC|SSC|RRB|ISRO))*\s*Bit\s*:\s*/i;

var BLOCKED_GENERAL_RE = new RegExp(
  [
    "\\bjumanji\\b", "జుమాంజీ", "\\bbox office\\b", "బాక్సాఫీస్",
    "\\bmovie\\b", "\\bcinema\\b", "సినిమా", "\\btrailer\\b", "ట్రైలర్",
    "\\bteaser\\b", "టీజర్", "\\bott\\b", "ఓటీటీ", "\\bcelebrity\\b",
    "\\bheroine\\b", "\\bactor\\b", "సిలిండర్", "చోరీ", "దొంగతనం",
    "\\btheft\\b", "\\brobbery\\b", "\\bmurder\\b", "హత్య",
    "\\baccident\\b", "ప్రమాదం", "ఫోన్ పడిపోయిందా",
    "కరెంట్ బిల్లు కనిపించడం లేదా", "\\bzepto\\b", "జెప్టో",
    "పెట్రోల్ కోసమూ", "బియ్యం ఎలా తినేసిందో", "పాదముద్రలు చిరుతవేనా",
    "\\bmedicover\\b", "మెడికవర్", "బ్రాహ్మణ సదస్సు",
    "\\bbrahmin conference\\b", "\\bgambling racket\\b", "జూదం",
    "ప్లేయింగ్ xi", "\\bplaying xi\\b", "పిచ్", "స్టార్ ప్లేయర్స్ దూరం",
    "పోస్టాఫీస్ స్కీమ్", "వడ్డీ ఇచ్చే పథకం"
  ].join("|"),
  "i"
);

function cleanBitTitle(raw) {
  return String(raw || "")
    .replace(BIT_PREFIX_RE, "")
    .replace(/^[A-Za-z][A-Za-z0-9\s:&'-]{1,28}\s*\|\s*/, "")
    .trim();
}

var HAS_TELUGU_RE = /[\u0C00-\u0C7F]/;

function getAllNews() {
  normalizeFeedCategories();
  var feedRows = Array.isArray(window.LOCAL_DAILY_NEWS) ? window.LOCAL_DAILY_NEWS : [];
  var pool = customNews.concat(feedRows);
  var seen = {};
  var strictOut = [];
  var fallbackOut = [];

  pool.forEach(function (it, idx) {
    if (!it) return;
    var rawTe = cleanBitTitle(it.title_te || (HAS_TELUGU_RE.test(it.title || "") ? it.title : ""));
    var rawEn = cleanBitTitle(it.title_en || (!HAS_TELUGU_RE.test(it.title || "") ? it.title : ""));
    var checkText = (rawTe + " " + rawEn + " " + String(it.summary || "")).toLowerCase();

    if (BLOCKED_GENERAL_RE.test(checkText)) return;

    var src = extractRealSource(it);
    var summary = appLang === "en" ? ("Source: " + src) : ("మూలం: " + src);

    if (!matchesPaper(src + " " + summary + " " + (it.link || ""), activePaper)) return;

    var cat = normalizeCategory(it.category);
    var matchesLang = appLang === "te"
      ? HAS_TELUGU_RE.test(rawTe)
      : (!!rawEn && !HAS_TELUGU_RE.test(rawEn));
    var chosenTitle = appLang === "te" ? (rawTe || rawEn) : (rawEn && !HAS_TELUGU_RE.test(rawEn) ? rawEn : "");
    if (!chosenTitle) return;

    var key = (cat + "|" + chosenTitle).replace(/\s+/g, " ").toLowerCase();
    if (seen[key]) return;
    seen[key] = true;

    var row = {
      id: it.id || ("ca-" + idx + "-" + key.slice(0, 24)),
      category: cat,
      title: chosenTitle,
      summary: summary,
      source: src,
      date: it.date || getDateStrings(0)[0],
      link: it.link || "",
      examQ: it.examQ || "",
      examA: it.examA || "",
      examQEn: it.examQEn || "",
      examAEn: it.examAEn || ""
    };

    if (matchesLang) strictOut.push(row);
    else fallbackOut.push(row);
  });

  if (appLang === "en") return strictOut;

  var catHasStrict = {};
  strictOut.forEach(function (r) { catHasStrict[r.category] = true; });

  return strictOut.concat(fallbackOut.filter(function (r) {
    return !catHasStrict[r.category];
  }));
}
function saveBookmarks() {
  try { localStorage.setItem("te_ca_bookmarks", JSON.stringify(bookmarks)); } catch (e) {}
  var bmCount = document.getElementById("bm-count");
  if (bmCount) bmCount.textContent = String(bookmarks.length);
}

function renderFilters() {
  var filtersEl = document.getElementById("category-filters");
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
  [["all", isEn ? "All Dates" : "అన్ని తేదీలు"], ["today", isEn ? "Today" : "ఈరోజు"], ["yesterday", isEn ? "Yesterday" : "నిన్న"]].forEach(function (pair) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "filter-btn" + (activeDateFilter === pair[0] ? " active" : "");
    b.textContent = pair[1];
    b.onclick = function () {
      activeDateFilter = pair[0];
      renderFilters();
      renderNews();
    };
    bar.appendChild(b);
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

  filtersEl.innerHTML = "";
  ["అన్నీ"].concat(VALID_CATS).forEach(function (cat) {
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "filter-btn" + (activeCategory === cat ? " active" : "");
    btn.textContent = cat === "అన్నీ" ? (isEn ? "All" : "అన్నీ") : (isEn ? (BADGE_EN_MAP[cat] || cat) : cat);
    btn.onclick = function () {
      activeCategory = cat;
      renderFilters();
      renderNews();
    };
    filtersEl.appendChild(btn);
  });
}
function renderNews() {
  var newsList = document.getElementById("news-list");
  if (!newsList) return;
  var searchInput = document.getElementById("search-input");
  var q = searchInput ? searchInput.value.trim().toLowerCase() : "";

  var normCat = function (v) {
    return String(v || "")
      .replace(/[\u200B-\u200D\uFEFF]/g, "")
      .replace(/అంతర్థాతీయం/g, "అంతర్జాతీయం")
      .trim();
  };

  var items = getAllNews().filter(function (item) {
    var okTab = activeTab === "bookmarks" ? bookmarks.indexOf(item.id) >= 0 : true;
    var okDate = activeDateFilter === "all" ||
      (activeDateFilter === "today" && matchesDateOffset(item.date, 0)) ||
      (activeDateFilter === "yesterday" && matchesDateOffset(item.date, -1));
    var okCat = (!activeCategory || normCat(activeCategory) === "అన్నీ" || activeCategory === "All")
      ? true
      : (normCat(item.category) === normCat(activeCategory));
    var okQ = !q || item.title.toLowerCase().indexOf(q) >= 0 || item.summary.toLowerCase().indexOf(q) >= 0;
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
    badge.textContent = appLang === "en" ? (BADGE_EN_MAP[item.category] || item.category) : item.category;
    top.appendChild(badge);

    var qaQ = (appLang === "en" ? (item.examQEn || item.examQ) : (item.examQ || item.examQEn) || "").replace(/^\s*\[[^\]]+\]\s*/, "").trim();
    var qaA = appLang === "en" ? (item.examAEn || item.examA) : (item.examA || item.examAEn);

    var listenBtn = document.createElement("button");
    listenBtn.type = "button";
    listenBtn.className = "bookmark-btn";
    listenBtn.style.marginLeft = "auto";
    listenBtn.style.marginRight = "6px";
    listenBtn.textContent = appLang === "en" ? "Listen" : "వినండి";
    listenBtn.onclick = function () {
      var speechParts = [item.title];
      if (qaQ) speechParts.push(qaQ);
      if (qaA) speechParts.push(qaA);
      speakSmart(speechParts.join(". "), appLang === "en" ? "en-IN" : "te-IN");
    };
    top.appendChild(listenBtn);

    var bm = document.createElement("button");
    bm.type = "button";
    bm.className = "bookmark-btn" + (saved ? " saved" : "");
    bm.textContent = saved
      ? (appLang === "en" ? "Saved" : "సేవ్ అయింది")
      : (appLang === "en" ? "Bookmark" : "బుక్‌మార్క్");
    bm.onclick = function () {
      bookmarks = saved
        ? bookmarks.filter(function (x) { return x !== item.id; })
        : bookmarks.concat([item.id]);
      saveBookmarks();
      renderNews();
    };
    top.appendChild(bm);

    var h3 = document.createElement("h3");
    h3.textContent = item.title;
    var p = document.createElement("p");
    p.textContent = item.summary;
    var dt = document.createElement("div");
    dt.className = "date";
    dt.textContent = item.date + " | " + item.source;

    card.appendChild(top);
    card.appendChild(h3);
    card.appendChild(p);
    card.appendChild(dt);

    if (qaQ) {
      var qa = document.createElement("div");
      qa.className = "card-qa-box";
      var qEl = document.createElement("div");
      var qLbl = document.createElement("strong");
      qLbl.textContent = appLang === "en" ? "Q: " : "ప్రశ్న: ";
      qEl.appendChild(qLbl);
      qEl.appendChild(document.createTextNode(qaQ));
      qa.appendChild(qEl);
      if (qaA) {
        var aEl = document.createElement("div");
        aEl.style.display = "none";
        aEl.style.marginTop = "6px";
        var aLbl = document.createElement("strong");
        aLbl.textContent = appLang === "en" ? "A: " : "జవాబు: ";
        aEl.appendChild(aLbl);
        aEl.appendChild(document.createTextNode(qaA));

        var toggleBtn = document.createElement("button");
        toggleBtn.type = "button";
        toggleBtn.className = "filter-btn";
        toggleBtn.style.marginTop = "6px";
        toggleBtn.textContent = appLang === "en" ? "Show Answer" : "జవాబు చూపు";
        toggleBtn.onclick = function () {
          var hidden = aEl.style.display === "none";
          aEl.style.display = hidden ? "block" : "none";
          toggleBtn.textContent = hidden
            ? (appLang === "en" ? "Hide Answer" : "జవాబు దాచు")
            : (appLang === "en" ? "Show Answer" : "జవాబు చూపు");
        };

        qa.appendChild(toggleBtn);
        qa.appendChild(aEl);
      }
      card.appendChild(qa);
    }

    if (item.link) {
      var a = document.createElement("a");
      a.className = "read-more-link";
      a.href = item.link;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.textContent = appLang === "en" ? "Read full article" : "పూర్తి కథనం చదవండి ↗";
      card.appendChild(a);
    }
    newsList.appendChild(card);
  });
}
function cleanAnswerText(raw) {
  return String(raw || "")
    .replace(/\s*[—-]\s*(సందర్భం|Context):.*$/i, "")
    .replace(/\s*\((మూలం|Source):.*?\)\s*$/i, "")
    .trim();
}

function getRelatedDistractors(qText, correct, isEn) {
  var q = String(qText || "").toLowerCase();
  var banks = [
    {
      match: /nh-65|హైదరాబాద్–విజయవాడ|hyderabad–vijayawada/,
      te: ["₹6,450 కోట్లు", "₹8,120 కోట్లు", "₹12,900 కోట్లు"],
      en: ["₹6,450 crore", "₹8,120 crore", "₹12,900 crore"]
    },
    {
      match: /ఖేలో ఇండియా|khelo india/,
      te: ["హర్యానా", "రాజస్థాన్", "కర్ణాటక"],
      en: ["Haryana", "Rajasthan", "Karnataka"]
    },
    {
      match: /apredc|మోనజైట్|monazite/,
      te: ["సింగరేణి కాలరీస్ (SCCL)", "నేషనల్ మినరల్ డెవలప్‌మెంట్ కార్పొరేషన్ (NMDC)", "కోల్ ఇండియా లిమిటెడ్ (CIL)"],
      en: ["Singareni Collieries (SCCL)", "NMDC Limited", "Coal India Limited (CIL)"]
    },
    {
      match: /irts|institutional research translation/,
      te: ["IIT-మద్రాస్ మరియు IIT-ఢిల్లీ", "IIT-ఖరగ్‌పూర్ మరియు IIT-కాన్పూర్", "NIT-వరంగల్ మరియు IIIT-హైదరాబాద్"],
      en: ["IIT-Madras and IIT-Delhi", "IIT-Kharagpur and IIT-Kanpur", "NIT-Warangal and IIIT-Hyderabad"]
    },
    {
      match: /etca|శ్రీలంక|sri lanka/,
      te: ["బంగ్లాదేశ్", "నేపాల్", "మాల్దీవులు"],
      en: ["Bangladesh", "Nepal", "Maldives"]
    },
    {
      match: /shanti|అణు విద్యుత్|nuclear/,
      te: ["అణుశక్తి చట్టం, 1948", "పర్యావరణ పరిరక్షణ చట్టం, 1986", "విద్యుత్ చట్టం, 2003"],
      en: ["Atomic Energy Act, 1948", "Environment Protection Act, 1986", "Electricity Act, 2003"]
    },
    {
      match: /చీతా|cheetah|నౌరాదేహి|nauradehi/,
      te: ["కునో నేషనల్ పార్క్ మాత్రమే", "జిమ్ కార్బెట్ నేషనల్ పార్క్", "గిర్ నేషనల్ పార్క్"],
      en: ["Kuno National Park only", "Jim Corbett National Park", "Gir National Park"]
    },
    {
      match: /అగ్నివీర్|agniveer/,
      te: ["Level-1లో 15%, Level-2+లో 10%", "Level-1లో 5%, Level-2+లో 3%", "Level-1లో 20%, Level-2+లో 10%"],
      en: ["15% in Level-1 and 10% in Level-2+", "5% in Level-1 and 3% in Level-2+", "20% in Level-1 and 10% in Level-2+"]
    },
    {
      match: /mpc|monetary policy committee|ద్రవ్య విధాన కమిటీ/,
      te: [
        "4 మంది సభ్యులు (2 RBI + 2 కేంద్ర ప్రభుత్వ నామినీలు)",
        "8 మంది సభ్యులు (4 RBI + 4 కేంద్ర ప్రభుత్వ నామినీలు)",
        "10 మంది సభ్యులు (5 RBI + 5 కేంద్ర ప్రభుత్వ నామినీలు)"
      ],
      en: [
        "4 members (2 from RBI and 2 Government nominees)",
        "8 members (4 from RBI and 4 Government nominees)",
        "10 members (5 from RBI and 5 Government nominees)"
      ]
    },
    {
      match: /pesa|పెసా|project tiger|ప్రాజెక్ట్ టైగర్/,
      te: [
        "1972 (వన్యప్రాణి సంరక్షణ చట్టం)",
        "1986 (పర్యావరణ సంరక్షణ చట్టం)",
        "1992 (73వ రాజ్యాంగ సవరణ)"
      ],
      en: [
        "1972 (Wildlife Protection Act)",
        "1986 (Environment Protection Act)",
        "1992 (73rd Constitutional Amendment Act)"
      ]
    },
    {
      match: /tgpsc|tspsc|ఆర్టికల్ ప్రకారం ఏర్పాటు|which article.*public service commission/,
      te: ["ఆర్టికల్ 280", "ఆర్టికల్ 324", "ఆర్టికల్ 338"],
      en: ["Article 280", "Article 324", "Article 338"]
    },
    {
      match: /appsc|సభ్యులను ఎవరు నియమిస్తారు|who appoints.*public service commission/,
      te: ["భారత రాష్ట్రపతి", "రాష్ట్ర ముఖ్యమంత్రి", "హైకోర్టు ప్రధాన న్యాయమూర్తి"],
      en: ["The President of India", "The Chief Minister of the State", "The Chief Justice of the High Court"]
    },
    {
      match: /పదవీకాలం|వయోపరిమితి|tenure or upper age limit/,
      te: [
        "6 సంవత్సరాలు లేదా 65 ఏళ్ల వయస్సు (ఏది ముందైతే అది)",
        "5 సంవత్సరాలు లేదా 60 ఏళ్ల వయస్సు (ఏది ముందైతే అది)",
        "5 సంవత్సరాలు లేదా 62 ఏళ్ల వయస్సు (ఏది ముందైతే అది)"
      ],
      en: [
        "6 years or 65 years of age (whichever is earlier)",
        "5 years or 60 years of age (whichever is earlier)",
        "5 years or 62 years of age (whichever is earlier)"
      ]
    },
    {
      match: /పాలమూరు|palamuru|prlis/,
      te: ["గోదావరి నది", "తుంగభద్ర నది", "పెన్నా నది"],
      en: ["Godavari River", "Tungabhadra River", "Penna River"]
    },
    {
      match: /కాళేశ్వరం|kaleshwaram|పోలవరం|polavaram/,
      te: ["కృష్ణా నది", "తుంగభద్ర నది", "పెన్నా నది"],
      en: ["Krishna River", "Tungabhadra River", "Penna River"]
    }
  ];
  var moreBanks = [
    {
      match: /ఎంత మంది న్యాయమూర్తులు|minimum number of judges|రాజ్యాంగ ధర్మాసనం|constitution bench/,
      te: [
        "కనీసం 3 మంది న్యాయమూర్తులు (ఆర్టికల్ 143)",
        "కనీసం 7 మంది న్యాయమూర్తులు (ఆర్టికల్ 136)",
        "కనీసం 9 మంది న్యాయమూర్తులు (ఆర్టికల్ 141)"
      ],
      en: [
        "At least 3 judges (under Article 143)",
        "At least 7 judges (under Article 136)",
        "At least 9 judges (under Article 141)"
      ]
    },
    {
      match: /కొలీజియం|collegium/,
      te: [
        "భారత ప్రధాన న్యాయమూర్తి (CJI) మరియు ఇద్దరు సీనియర్ న్యాయమూర్తులు",
        "కేంద్ర న్యాయశాఖ మంత్రి మరియు అటార్నీ జనరల్ ఆఫ్ ఇండియా",
        "భారత రాష్ట్రపతి మరియు లోక్‌సభ స్పీకర్"
      ],
      en: [
        "The Chief Justice of India (CJI) and two senior-most judges",
        "Union Law Minister and Attorney General of India",
        "President of India and Speaker of the Lok Sabha"
      ]
    },
    {
      match: /ఎన్నికల కమిషనర్|election commissioner/,
      te: [
        "ప్రజా ప్రాతినిధ్య చట్టం, 1951",
        "ఎన్నికల కమిషన్ (సేవా నిబంధనలు) చట్టం, 1991",
        "కేంద్ర విజిలెన్స్ కమిషన్ చట్టం, 2003"
      ],
      en: [
        "Representation of the People Act, 1951",
        "Election Commission (Conditions of Service) Act, 1991",
        "Central Vigilance Commission Act, 2003"
      ]
    },
    {
      match: /రాజ్యాంగ సవరణ|సోషలిస్ట్|సెక్యులర్|amendment|preamble/,
      te: [
        "44వ రాజ్యాంగ సవరణ చట్టం, 1978",
        "24వ రాజ్యాంగ సవరణ చట్టం, 1971",
        "61వ రాజ్యాంగ సవరణ చట్టం, 1988"
      ],
      en: [
        "44th Constitutional Amendment Act, 1978",
        "24th Constitutional Amendment Act, 1971",
        "61st Constitutional Amendment Act, 1988"
      ]
    },
    {
      match: /ఆర్టికల్|article|రిట్|writ/,
      te: ["ఆర్టికల్ 32", "ఆర్టికల్ 136", "ఆర్టికల్ 227"],
      en: ["Article 32 of the Constitution", "Article 136 of the Constitution", "Article 227 of the Constitution"]
    },
    {
      match: /రెపో రేటు|వడ్డీ రేట్ల|repo rate|lending rates/,
      te: [
        "బ్యాంకుల నిధుల వ్యయం తగ్గి రుణ వడ్డీ రేట్లు మరియు EMIలు తగ్గుతాయి",
        "బ్యాంకుల నగదు నిల్వల నిష్పత్తి (CRR) ఆటోమేటిక్‌గా సున్నాకు చేరుతుంది",
        "వాణిజ్య బ్యాంకుల రుణ వడ్డీ రేట్లపై ఎలాంటి మార్పు ఉండదు"
      ],
      en: [
        "Borrowing costs fall for banks, lowering loan interest rates and EMIs",
        "Cash Reserve Ratio (CRR) automatically drops to zero",
        "Commercial bank lending rates remain completely unchanged"
      ]
    },
    {
      match: /రామ్‌సర్|రామ్సర్|ramsar|సంవత్సరంలో|which year/,
      te: ["1972 (స్టాక్‌హోమ్ సదస్సు)", "1987 (మాంట్రియల్ ప్రోటోకాల్)", "1992 (రియో భూసదస్సు)"],
      en: ["1972 (Stockholm Conference)", "1987 (Montreal Protocol)", "1992 (Rio Earth Summit)"]
    },
    {
      match: /navic|asat|మిషన్ శక్తి|mission shakti|అంతరిక్ష సంస్థ|which agency/,
      te: [
        "రక్షణ పరిశోధన మరియు అభివృద్ధి సంస్థ (DRDO)",
        "భారత అణుశక్తి విభాగం (DAE)",
        "శాస్త్రీయ మరియు పారిశ్రామిక పరిశోధనా మండలి (CSIR)"
      ],
      en: [
        "Defence Research and Development Organisation (DRDO)",
        "Department of Atomic Energy (DAE)",
        "Council of Scientific and Industrial Research (CSIR)"
      ]
    },
    {
      match: /క్వాంటం|quantum/,
      te: ["నేషనల్ సూపర్ కంప్యూటింగ్ మిషన్ (NSM)", "ఇండియా ఏఐ మిషన్ (IndiaAI)", "నేషనల్ డీప్ ఓషన్ మిషన్"],
      en: ["National Supercomputing Mission (NSM)", "IndiaAI Mission", "Deep Ocean Mission"]
    },
    {
      match: /బ్రిక్స్|brics/,
      te: [
        "భారత్, అమెరికా, జపాన్, ఆస్ట్రేలియా, దక్షిణ కొరియా",
        "బ్రెజిల్, అర్జెంటీనా, మెక్సికో, భారత్, దక్షిణాఫ్రికా",
        "రష్యా, భారత్, ఇరాన్, తుర్కియే, ఈజిప్ట్"
      ],
      en: [
        "India, United States, Japan, Australia, and South Korea",
        "Brazil, Argentina, Mexico, India, and South Africa",
        "Russia, India, Iran, Turkiye, and Egypt"
      ]
    },
    {
      match: /g20|జి20|జీ20|ప్రాంతీయ కూటమి|regional bloc/,
      te: [
        "ఆగ్నేయాసియా దేశాల కూటమి (ASEAN)",
        "దక్షిణాసియా ప్రాంతీయ సహకార సంఘం (SAARC)",
        "గల్ఫ్ సహకార మండలి (GCC)"
      ],
      en: [
        "Association of Southeast Asian Nations (ASEAN)",
        "South Asian Association for Regional Cooperation (SAARC)",
        "Gulf Cooperation Council (GCC)"
      ]
    },
    {
      match: /బాల్ పురస్కార్|బాల పురస్కార్|bal puraskar|నీతి ఆయోగ్|niti aayog|ఎవరు|who /,
      te: ["భారత ఉపరాష్ట్రపతి", "కేంద్ర ఆర్థిక శాఖ మంత్రి", "లోక్‌సభ స్పీకర్"],
      en: ["The Vice President of India", "The Union Finance Minister", "The Speaker of the Lok Sabha"]
    },
    {
      match: /ఆసియా క్రీడలు|asian games|సంవత్సరాలకు ఒకసారి|how often/,
      te: ["ప్రతి 2 సంవత్సరాలకు ఒకసారి", "ప్రతి 3 సంవత్సరాలకు ఒకసారి", "ప్రతి 5 సంవత్సరాలకు ఒకసారి"],
      en: ["Once every 2 years", "Once every 3 years", "Once every 5 years"]
    }
  ];
  var allBanks = banks.concat(moreBanks);
  for (var i = 0; i < allBanks.length; i++) {
    if (allBanks[i].match.test(q)) {
      return (isEn ? allBanks[i].en : allBanks[i].te).filter(function (x) {
        return x !== correct;
      });
    }
  }
  return [];
}
function getQuizItems() {
  var isEn = appLang === "en";
  var all = getAllNews().filter(function (it) {
    return activeQuizCategory === "అన్నీ" || it.category === activeQuizCategory;
  });
  var usedQ = {};
  var picked = [];
  all.forEach(function (it) {
    if (picked.length >= 10) return;
    var qRaw = isEn ? (it.examQEn || it.examQ) : (it.examQ || it.examQEn);
    if (!qRaw || /ఏ పరీక్షా విభాగానికి చెందినది|Which exam category|కథనం ప్రకారం ఇటీవల నమోదైన|key development was reported by/i.test(qRaw)) return;
    var qClean = qRaw.replace(/^\[[^\]]+\]\s*/, "").trim();
    if (!qClean || usedQ[qClean]) return;
    var aRaw = isEn ? (it.examAEn || it.examA) : (it.examA || it.examAEn);
    var correct = cleanAnswerText(aRaw || it.title);
    var related = getRelatedDistractors(qClean, correct, isEn);
    if (!correct || related.length < 3) return;
    usedQ[qClean] = true;
    picked.push({
      item: it,
      q: qClean,
      correct: correct,
      related: related.slice(0, 3),
      explanation: String(aRaw || it.summary || it.title || "").trim()
    });
  });
  var generated = picked.map(function (entry, idx) {
    var opts = [entry.correct].concat(entry.related);
    var shift = idx % opts.length;
    var rotated = opts.slice(shift).concat(opts.slice(0, shift));
    return {
      category: isEn ? (BADGE_EN_MAP[entry.item.category] || entry.item.category) : entry.item.category,
      q: entry.q,
      options: rotated,
      answer: rotated.indexOf(entry.correct),
      explanation: entry.explanation
    };
  });
  return customQuiz.concat(generated);
}

function ensureQuizCategoryFilter() {
  var box = document.getElementById("quiz-list");
  if (!box || !box.parentNode) return;
  var isEn = appLang === "en";
  var sel = document.getElementById("quiz-category-select");
  if (!sel) {
    var wrap = document.createElement("div");
    wrap.style.cssText = "display:flex;align-items:center;gap:8px;margin-bottom:12px;flex-wrap:wrap;";
    sel = document.createElement("select");
    sel.id = "quiz-category-select";
    sel.className = "filter-btn";
    sel.style.cssText = "min-width:190px;";
    sel.onchange = function () {
      activeQuizCategory = sel.value;
      renderQuiz();
    };
    wrap.appendChild(sel);
    box.parentNode.insertBefore(wrap, box);
  }
  sel.innerHTML = "";
  ["అన్నీ"].concat(VALID_CATS).forEach(function (cat) {
    var opt = document.createElement("option");
    opt.value = cat;
    opt.textContent = cat === "అన్నీ"
      ? (isEn ? "All Categories" : "అన్ని విభాగాలు")
      : (isEn ? (BADGE_EN_MAP[cat] || cat) : cat);
    if (activeQuizCategory === cat) opt.selected = true;
    sel.appendChild(opt);
  });
}

function renderQuiz() {
  var box = document.getElementById("quiz-list");
  if (!box) return;
  ensureQuizCategoryFilter();
  var list = getQuizItems();
  var answered = {};
  var score = 0;
  var labels = ["A", "B", "C", "D"];
  var scoreEl = document.getElementById("score");
  var totalEl = document.getElementById("total-q");
  if (scoreEl) scoreEl.textContent = "0";
  if (totalEl) totalEl.textContent = String(list.length);
  box.innerHTML = "";
  list.forEach(function (item, qi) {
    var card = document.createElement("div");
    card.className = "card";
    if (item.category) {
      var top = document.createElement("div");
      top.className = "card-top";
      var badge = document.createElement("span");
      badge.className = "badge";
      badge.textContent = item.category;
      top.appendChild(badge);
      card.appendChild(top);
    }
    var h3 = document.createElement("h3");
    h3.textContent = "Q" + (qi + 1) + ". " + item.q;
    h3.style.marginBottom = "12px";
    h3.style.lineHeight = "1.5";
    card.appendChild(h3);
    item.options.forEach(function (optText, oi) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn";
      btn.style.textAlign = "left";
      btn.textContent = (labels[oi] || (oi + 1)) + ")  " + optText;
      btn.onclick = function () {
        if (answered[qi]) return;
        answered[qi] = true;
        var allBtns = card.querySelectorAll(".option-btn");
        if (oi === item.answer) {
          score++;
          btn.classList.add("correct");
        } else {
          btn.classList.add("wrong");
          if (allBtns[item.answer]) allBtns[item.answer].classList.add("correct");
        }
        if (scoreEl) scoreEl.textContent = String(score);
      };
      card.appendChild(btn);
    });
    box.appendChild(card);
  });
}
function wireFormsAndBackup() {
  var newsForm = document.getElementById("add-news-form");
  if (newsForm) {
    newsForm.onsubmit = function (ev) {
      ev.preventDefault();
      if (!isAdminUnlocked) return;
      var title = document.getElementById("news-title").value.trim();
      var cat = document.getElementById("news-category").value;
      var dt = document.getElementById("news-date").value.trim();
      var summary = document.getElementById("news-summary").value.trim();
      if (!title) return;
      var isTe = /[\u0C00-\u0C7F]/.test(title);
      customNews.unshift({
        id: "custom-" + Date.now(),
        category: cat,
        title_te: isTe ? title : "",
        title_en: isTe ? "" : title,
        summary_te: isTe ? summary : "",
        summary_en: isTe ? "" : summary,
        date: dt || getDateStrings(0)[0],
        source: "Custom",
        link: ""
      });
      try {
        localStorage.setItem("te_ca_custom_news", JSON.stringify(customNews));
      } catch (e) {}
      newsForm.reset();
      var msg = document.getElementById("form-msg");
      if (msg) msg.textContent = appLang === "en" ? "News saved." : "వార్త సేవ్ అయింది.";
      renderFilters();
      renderNews();
    };
  }
  var quizForm = document.getElementById("add-quiz-form");
  if (quizForm) {
    quizForm.onsubmit = function (ev) {
      ev.preventDefault();
      if (!isAdminUnlocked) return;
      var q = document.getElementById("quiz-q").value.trim();
      var opts = [
        document.getElementById("opt-0").value.trim(),
        document.getElementById("opt-1").value.trim(),
        document.getElementById("opt-2").value.trim(),
        document.getElementById("opt-3").value.trim()
      ];
      var ans = parseInt(document.getElementById("quiz-answer").value, 10) || 0;
      if (!q) return;
      customQuiz.unshift({ q: q, options: opts, answer: ans });
      try {
        localStorage.setItem("te_ca_custom_quiz", JSON.stringify(customQuiz));
      } catch (e) {}
      quizForm.reset();
      var qMsg = document.getElementById("quiz-msg");
      if (qMsg) qMsg.textContent = appLang === "en" ? "MCQ saved." : "ప్రశ్న సేవ్ అయింది.";
    };
  }
  var exportBtn = document.getElementById("export-btn");
  if (exportBtn) {
    exportBtn.onclick = function () {
      var payload = {
        version: 1,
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
  var importInput = document.getElementById("import-file");
  if (importInput) {
    importInput.onchange = function () {
      if (!isAdminUnlocked) return;
      var file = importInput.files && importInput.files[0];
      if (!file) return;
      var reader = new FileReader();
      reader.onload = function () {
        try {
          var data = JSON.parse(String(reader.result || "{}"));
          if (Array.isArray(data.customNews)) customNews = data.customNews;
          if (Array.isArray(data.customQuiz)) customQuiz = data.customQuiz;
          if (Array.isArray(data.bookmarks)) bookmarks = data.bookmarks;
          localStorage.setItem("te_ca_custom_news", JSON.stringify(customNews));
          localStorage.setItem("te_ca_custom_quiz", JSON.stringify(customQuiz));
          localStorage.setItem("te_ca_bookmarks", JSON.stringify(bookmarks));
          saveBookmarks();
          renderFilters();
          renderNews();
          var bMsg = document.getElementById("backup-msg");
          if (bMsg) bMsg.textContent = appLang === "en" ? "Backup imported." : "బ్యాకప్ అప్‌లోడ్ అయింది.";
        } catch (err) {}
      };
      reader.readAsText(file);
    };
  }
}
function applyTheme(dark) {
  isDark = !!dark;
  document.body.classList.toggle("dark", isDark);
  try {
    localStorage.setItem("te_ca_dark", isDark ? "1" : "0");
  } catch (e) {}
  var themeBtn = document.getElementById("theme-toggle");
  if (themeBtn) {
    themeBtn.textContent = appLang === "en"
      ? (isDark ? "Light Mode" : "Dark Mode")
      : (isDark ? "లైట్ మోడ్" : "డార్క్ మోడ్");
  }
}

function applyFontScale() {
  document.documentElement.style.setProperty("--app-font-scale", String(fontScale));
  try {
    localStorage.setItem("te_ca_font_scale", String(fontScale));
  } catch (e) {}
}

function updateLangUI() {
  var isEn = appLang === "en";
  var h1 = document.querySelector("header h1");
  var sub = document.querySelector("header p");
  if (h1) {
    h1.textContent = isEn
      ? "Daily Current Affairs (English)"
      : "డైలీ కరెంట్ అఫైర్స్ (తెలుగు)";
  }
  if (sub) {
    sub.textContent = isEn
      ? "UPSC, TGPSC, APPSC, SI, DSC, SSC & RRB Practice App"
      : "UPSC, TGPSC, APPSC, SI, DSC, SSC & RRB ప్రాక్టీస్ యాప్";
  }
  document.title = h1 ? h1.textContent : document.title;
  var pdfBtn = document.getElementById("pdf-btn");
  if (pdfBtn) pdfBtn.textContent = isEn ? "Save PDF" : "PDF సేవ్";
  var searchInput = document.getElementById("search-input");
  if (searchInput) {
    searchInput.placeholder = isEn
      ? "Search by topic or keyword..."
      : "అంశం లేదా కీవర్డ్‌తో వెతకండి...";
  }
  var resetBtn = document.getElementById("reset-quiz");
  if (resetBtn) resetBtn.textContent = isEn ? "Retry Quiz" : "మళ్లీ రాయండి";
  document.querySelectorAll(".tab-btn").forEach(function (btn) {
    var tab = btn.getAttribute("data-tab");
    if (tab === "news") btn.textContent = isEn ? "News" : "వార్తలు";
    else if (tab === "bookmarks") {
      btn.innerHTML = (isEn ? "Bookmarks (" : "బుక్‌మార్క్స్ (") +
        '<span id="bm-count">' + bookmarks.length + "</span>)";
    } else if (tab === "quiz") btn.textContent = isEn ? "MCQ Quiz" : "MCQ క్విజ్";
    else if (tab === "add") btn.textContent = isEn ? "+ Add News" : "+ వార్త చేర్చు";
  });
  var teBtn = document.getElementById("btn-lang-te");
  var enBtn = document.getElementById("btn-lang-en");
  var activeStyle = "background:#ffffff;color:#1d4ed8;font-weight:700;border:2px solid #ffffff;";
  var idleStyle = "background:rgba(255,255,255,0.16);color:#ffffff;font-weight:600;border:1px solid rgba(255,255,255,0.55);";
  if (teBtn) teBtn.style.cssText = isEn ? idleStyle : activeStyle;
  if (enBtn) enBtn.style.cssText = isEn ? activeStyle : idleStyle;
  applyTheme(isDark);
}

function switchTab(tabName) {
  if (tabName === "add" && !isAdminUnlocked) tabName = "news";
  activeTab = tabName || "news";
  document.querySelectorAll(".tab-btn").forEach(function (b) {
    b.classList.toggle("active", b.getAttribute("data-tab") === activeTab);
  });
  var newsSec = document.getElementById("news-section");
  var quizSec = document.getElementById("quiz-section");
  var addSec = document.getElementById("add-section");
  if (newsSec) newsSec.classList.toggle("hidden", activeTab !== "news" && activeTab !== "bookmarks");
  if (quizSec) quizSec.classList.toggle("hidden", activeTab !== "quiz");
  if (addSec) addSec.classList.toggle("hidden", activeTab !== "add" || !isAdminUnlocked);
  if (activeTab === "quiz") {
    renderQuiz();
  } else if (activeTab === "news" || activeTab === "bookmarks") {
    renderFilters();
    renderNews();
  }
}

function mountLanguageButtons() {
  var controls = document.querySelector(".header-controls");
  if (!controls) return;
  if (!document.getElementById("btn-lang-te")) {
    var teBtn = document.createElement("button");
    teBtn.type = "button";
    teBtn.id = "btn-lang-te";
    teBtn.className = "ctrl-btn";
    teBtn.textContent = "తెలుగు";
    teBtn.onclick = function () {
      appLang = "te";
      try { localStorage.setItem("te_ca_lang", "te"); } catch (e) {}
      updateLangUI();
      switchTab(activeTab);
    };
    controls.insertBefore(teBtn, controls.firstChild);
  }
  if (!document.getElementById("btn-lang-en")) {
    var enBtn = document.createElement("button");
    enBtn.type = "button";
    enBtn.id = "btn-lang-en";
    enBtn.className = "ctrl-btn";
    enBtn.textContent = "English";
    enBtn.onclick = function () {
      appLang = "en";
      try { localStorage.setItem("te_ca_lang", "en"); } catch (e) {}
      updateLangUI();
      switchTab(activeTab);
    };
    var teRef = document.getElementById("btn-lang-te");
    controls.insertBefore(enBtn, teRef ? teRef.nextSibling : controls.firstChild);
  }
}


function bindControls() {
  document.querySelectorAll(".tab-btn").forEach(function (btn) {
    btn.onclick = function () {
      switchTab(btn.getAttribute("data-tab") || "news");
    };
  });
  var themeBtn = document.getElementById("theme-toggle");
  if (themeBtn) {
    themeBtn.onclick = function () {
      applyTheme(!isDark);
    };
  }
  var decBtn = document.getElementById("font-dec");
  if (decBtn) {
    decBtn.onclick = function () {
      fontScale = Math.max(0.85, Math.round((fontScale - 0.1) * 100) / 100);
      applyFontScale();
    };
  }
  var incBtn = document.getElementById("font-inc");
  if (incBtn) {
    incBtn.onclick = function () {
      fontScale = Math.min(1.4, Math.round((fontScale + 0.1) * 100) / 100);
      applyFontScale();
    };
  }
  var pdfBtn = document.getElementById("pdf-btn");
  if (pdfBtn) {
    pdfBtn.onclick = function () {
      var printMeta = document.getElementById("print-meta");
      if (printMeta) {
        printMeta.textContent = (appLang === "en" ? "Date: " : "తేదీ: ") + getDateStrings(0)[0];
      }
      window.print();
    };
  }
  var resetQuizBtn = document.getElementById("reset-quiz");
  if (resetQuizBtn) resetQuizBtn.onclick = renderQuiz;
  var searchInput = document.getElementById("search-input");
  if (searchInput) {
    var timer = null;
    searchInput.addEventListener("input", function () {
      clearTimeout(timer);
      timer = setTimeout(renderNews, 120);
    });
  }
}

function loadDailyFeed() {
  var feed = document.createElement("script");
  feed.src = "./daily-feed.js?t=" + Date.now();
  feed.onload = function () {
    normalizeFeedCategories();
    renderFilters();
    renderNews();
    if (activeTab === "quiz") renderQuiz();
  };
  document.body.appendChild(feed);
}

checkAdminAccess();
mountLanguageButtons();
bindControls();
wireFormsAndBackup();
applyFontScale();
saveBookmarks();
updateLangUI();
switchTab("news");
loadDailyFeed();
var activeSpeakKey = null;

function formatEnglishNumbersForSpeech(chunk) {
  return String(chunk || "")
    .replace(/\bArticle\s+226\b/gi, "Article two twenty-six")
    .replace(/\bArticle\s+(\d+)\b/gi, "Article $1")
    .replace(/\bNH-65\b/gi, "N H sixty-five")
    .replace(/\bISRO\b/g, "I S R O")
    .replace(/\bRBI\b/g, "R B I")
    .replace(/\bSEBI\b/g, "S E B I")
    .replace(/\bUPSC\b/g, "U P S C")
    .replace(/\bTGPSC\b/g, "T G P S C")
    .replace(/\bAPPSC\b/g, "A P P S C");
}

function resetListenButtons() {
  var idleLabel = appLang === "en" ? "Listen" : "వినండి";
  document.querySelectorAll("button[data-listen-btn='1']").forEach(function (b) {
    b.textContent = idleLabel;
  });
}

document.addEventListener("click", function (ev) {
  var btn = ev.target && ev.target.closest ? ev.target.closest("button.bookmark-btn") : null;
  if (!btn) return;
  var label = String(btn.textContent || "").trim();
  if (label === "Listen" || label === "వినండి" || label === "Stop" || label === "ఆపు") {
    btn.setAttribute("data-listen-btn", "1");
    if (label === "Listen" || label === "వినండి") {
      btn.textContent = appLang === "en" ? "Stop" : "ఆపు";
    }
  }
});

(function () {
  var origRenderQuiz = window.renderQuiz;
  if (typeof origRenderQuiz !== "function") return;

  window.renderQuiz = function () {
    origRenderQuiz();
    var box = document.getElementById("quiz-list");
    if (!box) return;

    var cards = box.querySelectorAll(".card");
    cards.forEach(function (card) {
      var top = card.querySelector(".card-top");
      if (!top) {
        top = document.createElement("div");
        top.className = "card-top";
        card.insertBefore(top, card.firstChild);
      }
      if (top.querySelector("button[data-quiz-listen='1']")) return;

      var qBtn = document.createElement("button");
      qBtn.type = "button";
      qBtn.className = "bookmark-btn";
      qBtn.setAttribute("data-listen-btn", "1");
      qBtn.setAttribute("data-quiz-listen", "1");
      qBtn.style.marginLeft = "auto";
      qBtn.textContent = appLang === "en" ? "Listen" : "వినండి";

      qBtn.onclick = function () {
        var qTitle = card.querySelector("h3");
        var optBtns = card.querySelectorAll(".option-btn");
        var parts = [];
        if (qTitle && qTitle.textContent) parts.push(qTitle.textContent.trim());
        optBtns.forEach(function (b) {
          if (b.textContent) parts.push(b.textContent.trim());
        });
        speakSmart(parts.join(". "), appLang === "en" ? "en-IN" : "te-IN", qBtn);
      };

      top.appendChild(qBtn);
    });
  };
})();
var SPEECH_RATE_TE = 0.95;
var SPEECH_RATE_EN = 1.0;
var cachedVoices = [];
var speechKeepAliveTimer = null;

function refreshCachedVoices() {
  if (!window.speechSynthesis) return;
  var list = window.speechSynthesis.getVoices() || [];
  if (list.length > 0) cachedVoices = list;
}

if (window.speechSynthesis) {
  refreshCachedVoices();
  if (typeof window.speechSynthesis.addEventListener === "function") {
    window.speechSynthesis.addEventListener("voiceschanged", refreshCachedVoices);
  } else {
    window.speechSynthesis.onvoiceschanged = refreshCachedVoices;
  }
}

function clearSpeechKeepAlive() {
  if (speechKeepAliveTimer) {
    clearInterval(speechKeepAliveTimer);
    speechKeepAliveTimer = null;
  }
}

function startSpeechKeepAlive() {
  clearSpeechKeepAlive();
  speechKeepAliveTimer = setInterval(function () {
    if (!window.speechSynthesis || !window.speechSynthesis.speaking) {
      clearSpeechKeepAlive();
      return;
    }
    if (!window.speechSynthesis.paused) {
      window.speechSynthesis.pause();
      window.speechSynthesis.resume();
    }
  }, 10000);
}

function stopAllSpeech() {
  clearSpeechKeepAlive();
  if (window.speechSynthesis) window.speechSynthesis.cancel();
  activeSpeakKey = null;
  resetListenButtons();
}

function breakLongChunks(chunks, maxLen) {
  var limit = maxLen || 160;
  var out = [];
  chunks.forEach(function (c) {
    var txt = String(c.text || "").trim();
    if (!txt) return;
    while (txt.length > limit) {
      var cut = txt.lastIndexOf(" ", limit);
      if (cut < 40) cut = limit;
      out.push({ lang: c.lang, text: txt.slice(0, cut).trim() });
      txt = txt.slice(cut).trim();
    }
    if (txt) out.push({ lang: c.lang, text: txt });
  });
  return out;
}

document.addEventListener("click", function (ev) {
  var t = ev.target;
  if (!t || !t.closest) return;
  if (t.closest(".tab-btn") || t.closest("#btn-lang-te") || t.closest("#btn-lang-en")) {
    stopAllSpeech();
  }
});

document.addEventListener("visibilitychange", function () {
  if (document.hidden) stopAllSpeech();
});

window.addEventListener("beforeunload", stopAllSpeech);var origFormatEnglishSpeech = formatEnglishNumbersForSpeech;

function formatEnglishNumberWords(numStr) {
  var n = parseInt(String(numStr || "").replace(/,/g, ""), 10);
  if (isNaN(n)) return numStr;
  if (n === 226) return "two twenty-six";
  if (n === 280) return "two eighty";
  if (n === 315) return "three fifteen";
  if (n === 32) return "thirty-two";
  if (n === 13) return "thirteen";
  return String(n);
}

formatEnglishNumbersForSpeech = function (chunk) {
  var text = origFormatEnglishSpeech(chunk);
  return text
    .replace(/\bArticle\s+(\d+)\b/gi, function (_, digits) {
      return "Article " + formatEnglishNumberWords(digits);
    })
    .replace(/\bArticles\s+(\d+)\s*,\s*(\d+)\s*,?\s*and\s*(\d+)\b/gi, function (_, a, b, c) {
      return "Articles " + formatEnglishNumberWords(a) + ", " + formatEnglishNumberWords(b) + ", and " + formatEnglishNumberWords(c);
    })
    .replace(/₹\s*([\d,]+)/g, "Rupees $1")
    .replace(/\bNH-(\d+)\b/gi, "N H $1")
    .replace(/\bGSLV-F(\d+)\b/gi, "G S L V F $1")
    .replace(/\bNVS-(\d+)\b/gi, "N V S $1")
    .replace(/\bPSLV\b/g, "P S L V")
    .replace(/\bPRLIS\b/g, "P R L I S")
    .replace(/\bKLIP\b/g, "K L I P")
    .replace(/\bNHAI\b/g, "N H A I")
    .replace(/\bNITI\s+Aayog\b/gi, "Neeti Aayog")
    .replace(/\bPESA\b/g, "Pesa")
    .replace(/\bNavIC\b/gi, "Naavik")
    .replace(/\bNQM\b/g, "N Q M")
    .replace(/\bAPREDC\b/g, "A P R E D C")
    .replace(/\bIRTS\b/g, "I R T S")
    .replace(/\bDRDO\b/g, "D R D O")
    .replace(/\bMPC\b/g, "M P C")
    .replace(/\bCRR\b/g, "C R R")
    .replace(/\bGST\b/g, "G S T")
    .replace(/\bG20\b/gi, "G twenty")
    .replace(/\bBRICS\b/g, "Bricks");
};

function pickPureIndianWomanVoice(wantLang) {
  refreshCachedVoices();
  var voices = cachedVoices.length
    ? cachedVoices
    : (window.speechSynthesis ? (window.speechSynthesis.getVoices() || []) : []);
  if (!voices.length) return null;

  var isMale = function (v) {
    var n = String(v.name || "").toLowerCase();
    return /mohan|prabhat|ravi|madhur|vallabh|arjun|hemant|david|mark|george|daniel/.test(n) ||
      (/\bmale\b/.test(n) && !/female/.test(n));
  };

  var isTe = String(wantLang || "").toLowerCase().indexOf("te") === 0;
  if (isTe) {
    var teFemale = voices.filter(function (v) {
      var l = String(v.lang || "").toLowerCase().replace("_", "-");
      var n = String(v.name || "").toLowerCase();
      return (l === "te-in" || l.indexOf("te-") === 0 || /telugu|తెలుగు|shruti|chitra/.test(n)) && !isMale(v);
    });
    if (!teFemale.length) return null;
    return (
      teFemale.find(function (v) { return /shruti/i.test(v.name); }) ||
      teFemale.find(function (v) { return /chitra|padma|kalpana/i.test(v.name); }) ||
      teFemale.find(function (v) { return /google/i.test(v.name); }) ||
      teFemale.find(function (v) { return /natural|neural|online/i.test(v.name); }) ||
      teFemale[0]
    );
  }

  var enFemale = voices.filter(function (v) {
    var l = String(v.lang || "").toLowerCase().replace("_", "-");
    var n = String(v.name || "").toLowerCase();
    return (l === "en-in" || /\bindia\b|neerja|heera|veena|kavya|aditi|raveena/.test(n)) && !isMale(v);
  });
  if (!enFemale.length) return null;
  return (
    enFemale.find(function (v) { return /neerja/i.test(v.name); }) ||
    enFemale.find(function (v) { return /heera|veena|kavya|aditi|raveena/i.test(v.name); }) ||
    enFemale[0]
  );
}

var yunAudioEl = null;

function stopYunMp3() {
  if (yunAudioEl) {
    try {
      yunAudioEl.pause();
      yunAudioEl.currentTime = 0;
    } catch (e) {}
    yunAudioEl = null;
  }
}

speakSmart = function (text, defaultLang, btnEl) {
  var key = String(text || "").replace(/\s+/g, " ").trim();
  if (!key) return;
  if (btnEl) btnEl.setAttribute("data-listen-btn", "1");

  if (activeSpeakKey === key && yunAudioEl && !yunAudioEl.paused) {
    stopYunMp3();
    stopAllSpeech();
    return;
  }

  stopYunMp3();
  stopAllSpeech();

  var news = window.LOCAL_DAILY_NEWS || [];
  var hit = news.find(function (it) {
    if (!it || !it.audioTe) return false;
    var t = String(it.title_te || it.title || "").trim();
    return t && key.indexOf(t.slice(0, 22)) !== -1;
  });

  function playWebSpeech() {
    if (!window.speechSynthesis) return;
    activeSpeakKey = key;
    if (btnEl) btnEl.textContent = appLang === "en" ? "Stop" : "ఆపు";
    var hasTe = /[\u0C00-\u0C7F]/.test(key);
    var wantLang = hasTe ? "te-IN" : (defaultLang || "en-IN");
    var chunks = breakLongChunks([{ lang: wantLang, text: formatEnglishNumbersForSpeech(key) }], 180);
    var v = pickPureIndianWomanVoice(wantLang);
    startSpeechKeepAlive();
    var i = 0;
    function next() {
      if (activeSpeakKey !== key) return;
      if (i >= chunks.length) {
        stopAllSpeech();
        return;
      }
      var u = new SpeechSynthesisUtterance(chunks[i++].text);
      if (v) {
        u.voice = v;
        u.lang = v.lang || wantLang;
      } else {
        u.lang = wantLang;
      }
      u.rate = 0.94;
      u.pitch = 1.0;
      u.onend = next;
      u.onerror = stopAllSpeech;
      window.speechSynthesis.speak(u);
    }
    next();
  }

  if (hit && hit.audioTe && /[\u0C00-\u0C7F]/.test(key)) {
    activeSpeakKey = key;
    if (btnEl) btnEl.textContent = "ఆపు";
    yunAudioEl = new Audio(hit.audioTe);
    yunAudioEl.onended = function () { stopYunMp3(); stopAllSpeech(); };
    yunAudioEl.onerror = function () { stopYunMp3(); playWebSpeech(); };
    yunAudioEl.play().catch(function () { stopYunMp3(); playWebSpeech(); });
    return;
  }

  playWebSpeech();
};
/* === PART 16: AP & AWARDS AUTO-ROUTING === */
var origNormalizeFeedCats16 = normalizeFeedCategories;
normalizeFeedCategories = function () {
  origNormalizeFeedCats16();
  if (!Array.isArray(window.LOCAL_DAILY_NEWS)) return;
  window.LOCAL_DAILY_NEWS.forEach(function (it) {
    if (!it) return;
    var text = (String(it.title_te || "") + " " + String(it.title_en || "")).toLowerCase();
    if (/పోలవరం|polavaram|అమరావతి|amaravati|విశాఖ|visakhapatnam|విజయవాడ|vijayawada|\bappsc\b|apredc|చంద్రబాబు|andhra pradesh|ఆంధ్రప్రదేశ్/.test(text)) {
      if (it.category !== "విద్య & ఉద్యోగాలు") {
        it.category = "ఆంధ్రప్రదేశ్";
      }
    } else if (/bharat ratna|భారతరత్న|padma vibhushan|padma bhushan|padma shri|పద్మ|nobel|నోబెల్|bal puraskar|బాల పురస్కార్|award|పురస్కార్|అవార్డు/.test(text)) {
      it.category = "అవార్డులు";
    }
  });
};
/* === PART 17: COMPLETE TRAILING DASH QUESTIONS === */
function completeTruncatedExamQuestions() {
  if (Array.isArray(window.LOCAL_DAILY_NEWS)) {
    window.LOCAL_DAILY_NEWS.forEach(function (it) {
      if (!it) return;
      var qTe = String(it.examQ || "").trim();
      var titleTe = String(it.title_te || it.title || "").trim();
      if (!qTe || /[—–-]$/.test(qTe)) {
        var stem = qTe.replace(/\s*[—–-]+\s*$/, "").trim() || titleTe;
        if (stem) {
          it.examQ = stem + ": పరీక్షా దృష్ట్యా ముఖ్య అంశం ఏది?";
        }
      }
    });
  }
  if (Array.isArray(window.LOCAL_DAILY_QUIZ)) {
    window.LOCAL_DAILY_QUIZ.forEach(function (q) {
      if (!q) return;
      var qText = String(q.question || "").trim();
      if (/[—–-]$/.test(qText)) {
        var cleanStem = qText.replace(/\s*[—–-]+\s*$/, "").trim();
        if (cleanStem) {
          q.question = cleanStem + ": పరీక్షా దృష్ట్యా ముఖ్య అంశం ఏది?";
        }
      }
    });
  }
}
/* === PART 18: DUAL TE + EN MP3 PLAYER === */
var origSpeakSmart18 = speakSmart;
speakSmart = function (text, defaultLang, btnEl) {
  var key = String(text || "").replace(/\s+/g, " ").trim();
  if (!key) return;
  var hasTe = /[\u0C00-\u0C7F]/.test(key);
  if (!hasTe && Array.isArray(window.LOCAL_DAILY_NEWS)) {
    var enHit = window.LOCAL_DAILY_NEWS.find(function (it) {
      if (!it || !it.audioEn) return false;
      var tEn = String(it.title_en || "").trim().toLowerCase();
      return tEn && key.toLowerCase().indexOf(tEn.slice(0, 22)) !== -1;
    });
    if (enHit && enHit.audioEn) {
      if (activeSpeakKey === key && yunAudioEl && !yunAudioEl.paused) {
        stopYunMp3();
        stopAllSpeech();
        return;
      }
      stopYunMp3();
      stopAllSpeech();
      activeSpeakKey = key;
      if (btnEl) {
        btnEl.setAttribute("data-listen-btn", "1");
        btnEl.textContent = "Stop";
      }
      yunAudioEl = new Audio(enHit.audioEn);
      yunAudioEl.onended = function () { stopYunMp3(); stopAllSpeech(); };
      yunAudioEl.onerror = function () {
        stopYunMp3();
        origSpeakSmart18(text, defaultLang, btnEl);
      };
      yunAudioEl.play().catch(function () {
        stopYunMp3();
        origSpeakSmart18(text, defaultLang, btnEl);
      });
      return;
    }
  }
  origSpeakSmart18(text, defaultLang, btnEl);
};
/* === PART 19: CATEGORY COUNT BADGES === */
var origRenderFilters19 = renderFilters;
renderFilters = function () {
  origRenderFilters19();
  var filtersEl = document.getElementById("category-filters");
  if (!filtersEl) return;
  var all = getAllNews();
  var counts = {};
  all.forEach(function (it) {
    counts[it.category] = (counts[it.category] || 0) + 1;
  });
  var btns = filtersEl.querySelectorAll("button.filter-btn");
  var catList = ["అన్నీ"].concat(VALID_CATS);
  btns.forEach(function (btn, idx) {
    var cat = catList[idx];
    if (!cat) return;
    var n = cat === "అన్నీ" ? all.length : (counts[cat] || 0);
    btn.textContent = btn.textContent.replace(/\s*\(\d+\)$/, "") + " (" + n + ")";
  });
};

/* === PART 20: HOOK FEED POST-PROCESSING === */
loadDailyFeed = function () {
  if (Array.isArray(window.LOCAL_DAILY_NEWS) && window.LOCAL_DAILY_NEWS.length > 0) {
    normalizeFeedCategories();
    completeTruncatedExamQuestions();
    renderFilters();
    renderNews();
    if (activeTab === "quiz") renderQuiz();
    return;
  }
  var feed = document.createElement("script");
  feed.src = "./daily-feed.js?v=20270102108";
  feed.onload = function () {
    normalizeFeedCategories();
    completeTruncatedExamQuestions();
    renderFilters();
    renderNews();
    if (activeTab === "quiz") renderQuiz();
  };
  document.body.appendChild(feed);
};


/* === PART 21: ESCAPE KEY CLEARS SEARCH & AUDIO === */
document.addEventListener("keydown", function (ev) {
  if (ev.key !== "Escape") return;
  stopYunMp3();
  stopAllSpeech();
  var searchInput = document.getElementById("search-input");
  if (searchInput && document.activeElement === searchInput && searchInput.value) {
    searchInput.value = "";
    renderNews();
  }
});
/* === PART 22: SORT NEWEST ISO DATE FIRST === */
var origGetAllNews22 = getAllNews;
getAllNews = function () {
  var rows = origGetAllNews22();
  return rows.slice().sort(function (a, b) {
    var da = String(a.date || "");
    var db = String(b.date || "");
    if (/^\d{4}-\d{2}-\d{2}$/.test(da) && /^\d{4}-\d{2}-\d{2}$/.test(db)) {
      return db.localeCompare(da);
    }
    return 0;
  });
};
/* === PART 23: COPY BIT BUTTON ON NEWS CARDS === */
var origRenderNews23 = renderNews;
renderNews = function () {
  origRenderNews23();
  var cards = document.querySelectorAll("#news-list .card");
  cards.forEach(function (card) {
    var top = card.querySelector(".card-top");
    if (!top || top.querySelector("button[data-copy-bit='1']")) return;
    var copyBtn = document.createElement("button");
    copyBtn.type = "button";
    copyBtn.className = "bookmark-btn";
    copyBtn.setAttribute("data-copy-bit", "1");
    copyBtn.style.marginRight = "6px";
    copyBtn.textContent = appLang === "en" ? "Copy" : "కాపీ";
    copyBtn.onclick = function () {
      var title = (card.querySelector("h3") || {}).textContent || "";
      var qaBox = card.querySelector(".card-qa-box");
      var payload = qaBox ? (title + "\n" + qaBox.innerText) : title;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(payload).then(function () {
          copyBtn.textContent = appLang === "en" ? "Copied" : "కాపీ అయింది";
          setTimeout(function () {
            copyBtn.textContent = appLang === "en" ? "Copy" : "కాపీ";
          }, 1200);
        }).catch(function () {});
      }
    };
    top.appendChild(copyBtn);
  });
};
/* === PART 24: SCROLL TO TOP BUTTON === */
(function () {
  if (document.getElementById("scroll-top-btn")) return;
  var btn = document.createElement("button");
  btn.id = "scroll-top-btn";
  btn.type = "button";
  btn.textContent = "↑";
  btn.title = "పైకి వెళ్లండి";
  btn.style.cssText = "position:fixed;right:18px;bottom:18px;z-index:999;display:none;width:40px;height:40px;border-radius:50%;border:none;background:#1d4ed8;color:#fff;font-size:18px;cursor:pointer;";
  btn.onclick = function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  document.body.appendChild(btn);
  window.addEventListener("scroll", function () {
    btn.style.display = window.scrollY > 360 ? "block" : "none";
  });
})();
/* === PART 25: FINAL BOOTSTRAP REFRESH === */
normalizeFeedCategories();
completeTruncatedExamQuestions();
if (activeTab === "news" || activeTab === "bookmarks") {
  renderFilters();
  renderNews();
} else if (activeTab === "quiz") {
  renderQuiz();
}
if (window.console && console.info) {
  console.info("telugu-ca-app ready | items:", getAllNews().length);
}


/* === PART 26: QUIZ EXPLANATION BOX === */
var origRenderQuiz26 = window.renderQuiz;
window.renderQuiz = function () {
  origRenderQuiz26();
  var quizItems = getQuizItems();
  var cards = document.querySelectorAll("#quiz-list .card");
  cards.forEach(function (card, qi) {
    var entry = quizItems[qi];
    if (!entry || !entry.explanation) return;
    var btns = card.querySelectorAll(".option-btn");
    btns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (card.querySelector(".quiz-exp-box")) return;
        var exp = document.createElement("div");
        exp.className = "quiz-exp-box card-qa-box";
        exp.style.marginTop = "8px";
        exp.textContent = (appLang === "en" ? "Explanation: " : "వివరణ: ") + entry.explanation;
        card.appendChild(exp);
      });
    });
  });
};

/* === PART 27: READ ARTICLES TRACKER === */
var readArticleIds = [];
try {
  readArticleIds = JSON.parse(localStorage.getItem("te_ca_read_ids") || "[]");
  if (!Array.isArray(readArticleIds)) readArticleIds = [];
} catch (e) {
  readArticleIds = [];
}

function saveReadArticleIds() {
  try {
    localStorage.setItem("te_ca_read_ids", JSON.stringify(readArticleIds.slice(-500)));
  } catch (e) {}
}


/* === PART 28: MARK AS READ BUTTON === */
var origRenderNews28 = renderNews;
renderNews = function () {
  origRenderNews28();
  var cards = document.querySelectorAll("#news-list .card");
  var shown = getAllNews().filter(function (item) {
    var okTab = activeTab === "bookmarks" ? bookmarks.indexOf(item.id) >= 0 : true;
    var okDate = activeDateFilter === "all" ||
      (activeDateFilter === "today" && matchesDateOffset(item.date, 0)) ||
      (activeDateFilter === "yesterday" && matchesDateOffset(item.date, -1));
    var okCat = (!activeCategory || activeCategory === "అన్నీ" || activeCategory === "All")
      ? true
      : (item.category === activeCategory);
    var si = document.getElementById("search-input");
    var q = si ? si.value.trim().toLowerCase() : "";
    var okQ = !q || item.title.toLowerCase().indexOf(q) >= 0 || item.summary.toLowerCase().indexOf(q) >= 0;
    return okTab && okDate && okCat && okQ;
  });

  cards.forEach(function (card, idx) {
    var item = shown[idx];
    var top = card.querySelector(".card-top");
    if (!item || !top || top.querySelector("button[data-read-btn='1']")) return;
    var isRead = readArticleIds.indexOf(item.id) >= 0;
    if (isRead) card.style.opacity = "0.78";
    var rBtn = document.createElement("button");
    rBtn.type = "button";
    rBtn.className = "bookmark-btn";
    rBtn.setAttribute("data-read-btn", "1");
    rBtn.style.marginRight = "6px";
    rBtn.textContent = isRead
      ? (appLang === "en" ? "Read ✓" : "చదివాను ✓")
      : (appLang === "en" ? "Mark Read" : "చదివాను");
    rBtn.onclick = function () {
      if (readArticleIds.indexOf(item.id) >= 0) {
        readArticleIds = readArticleIds.filter(function (x) { return x !== item.id; });
      } else {
        readArticleIds.push(item.id);
      }
      saveReadArticleIds();
      renderNews();
    };
    top.appendChild(rBtn);
  });
};


/* === PART 29: RESET ALL FILTERS BUTTON === */
var origRenderFilters29 = renderFilters;
renderFilters = function () {
  origRenderFilters29();
  var bar = document.getElementById("extra-filters-bar");
  if (!bar || document.getElementById("reset-all-filters-btn")) return;
  var rBtn = document.createElement("button");
  rBtn.id = "reset-all-filters-btn";
  rBtn.type = "button";
  rBtn.className = "filter-btn";
  rBtn.textContent = appLang === "en" ? "Reset Filters" : "ఫిల్టర్లు రీసెట్";
  rBtn.onclick = function () {
    activeDateFilter = "all";
    activeCategory = "అన్నీ";
    activePaper = "all";
    var si = document.getElementById("search-input");
    if (si) si.value = "";
    renderFilters();
    renderNews();
  };
  bar.appendChild(rBtn);
};

/* === PART 30: VISIBLE & READ COUNTER BADGE === */
var origRenderNews30 = renderNews;
renderNews = function () {
  origRenderNews30();
  var listEl = document.getElementById("news-list");
  if (!listEl || !listEl.parentNode) return;
  var badge = document.getElementById("visible-news-counter");
  if (!badge) {
    badge = document.createElement("div");
    badge.id = "visible-news-counter";
    badge.style.cssText = "font-size:13px;opacity:0.8;margin:4px 0 10px;";
    listEl.parentNode.insertBefore(badge, listEl);
  }
  var count = listEl.querySelectorAll("article.card").length;
  badge.textContent = appLang === "en"
    ? ("Showing: " + count + " | Read: " + readArticleIds.length)
    : ("చూపిస్తున్న వార్తలు: " + count + " | చదివినవి: " + readArticleIds.length);
};
/* === PART 31: SLASH KEY FOCUSES SEARCH === */
document.addEventListener("keydown", function (ev) {
  if (ev.key !== "/" || ev.ctrlKey || ev.metaKey || ev.altKey) return;
  var tag = (ev.target && ev.target.tagName || "").toLowerCase();
  if (tag === "input" || tag === "textarea" || tag === "select") return;
  var si = document.getElementById("search-input");
  if (si) {
    ev.preventDefault();
    si.focus();
  }
});

/* === PART 32: ONLINE / OFFLINE STATUS NOTICE === */
function updateNetworkBadge() {
  var id = "net-status-pill";
  var pill = document.getElementById(id);
  if (navigator.onLine) {
    if (pill) pill.remove();
    return;
  }
  if (!pill) {
    pill = document.createElement("div");
    pill.id = id;
    pill.style.cssText = "position:fixed;left:16px;bottom:16px;z-index:999;padding:6px 12px;border-radius:8px;background:#b91c1c;color:#fff;font-size:12px;";
    document.body.appendChild(pill);
  }
  pill.textContent = appLang === "en" ? "Offline mode (cached feed)" : "ఆఫ్‌లైన్ మోడ్ (సేవ్ చేసిన వార్తలు)";
}
window.addEventListener("online", updateNetworkBadge);
window.addEventListener("offline", updateNetworkBadge);
updateNetworkBadge();

/* === PART 33: REVEAL ALL QUIZ ANSWERS BUTTON === */
var origRenderQuiz33 = window.renderQuiz;
window.renderQuiz = function () {
  origRenderQuiz33();
  var box = document.getElementById("quiz-list");
  var sel = document.getElementById("quiz-category-select");
  if (!box || !sel || !sel.parentNode) return;
  var btn = document.getElementById("reveal-all-quiz-btn");
  if (!btn) {
    btn = document.createElement("button");
    btn.id = "reveal-all-quiz-btn";
    btn.type = "button";
    btn.className = "filter-btn";
    sel.parentNode.appendChild(btn);
  }
  btn.textContent = appLang === "en" ? "Show All Answers" : "అన్ని జవాబులు చూపు";
  btn.onclick = function () {
    var quizItems = getQuizItems();
    var cards = box.querySelectorAll(".card");
    cards.forEach(function (card, qi) {
      var entry = quizItems[qi];
      if (!entry) return;
      var opts = card.querySelectorAll(".option-btn");
      if (opts[entry.answer]) opts[entry.answer].classList.add("correct");
    });
  };
};

/* === PART 34: WHATSAPP SHARE BIT BUTTON === */
var origRenderNews34 = renderNews;
renderNews = function () {
  origRenderNews34();
  var cards = document.querySelectorAll("#news-list .card");
  cards.forEach(function (card) {
    var top = card.querySelector(".card-top");
    if (!top || top.querySelector("button[data-wa-share='1']")) return;
    var waBtn = document.createElement("button");
    waBtn.type = "button";
    waBtn.className = "bookmark-btn";
    waBtn.setAttribute("data-wa-share", "1");
    waBtn.style.marginRight = "6px";
    waBtn.textContent = appLang === "en" ? "Share" : "షేర్";
    waBtn.onclick = function () {
      var title = (card.querySelector("h3") || {}).textContent || "";
      var qaBox = card.querySelector(".card-qa-box");
      var msg = qaBox ? (title + "\n" + qaBox.innerText) : title;
      window.open("https://wa.me" + encodeURIComponent(msg), "_blank", "noopener,noreferrer");
    };
    top.appendChild(waBtn);
  });
};

/* === PART 35: EXPAND / COLLAPSE ALL ANSWERS === */
var allAnswersOpen = false;
var origRenderFilters35 = renderFilters;
renderFilters = function () {
  origRenderFilters35();
  var bar = document.getElementById("extra-filters-bar");
  if (!bar || document.getElementById("toggle-all-ans-btn")) return;
  var tBtn = document.createElement("button");
  tBtn.id = "toggle-all-ans-btn";
  tBtn.type = "button";
  tBtn.className = "filter-btn";
  tBtn.textContent = appLang === "en"
    ? (allAnswersOpen ? "Hide All Answers" : "Show All Answers")
    : (allAnswersOpen ? "అన్ని జవాబులు దాచు" : "అన్ని జవాబులు చూపు");
  tBtn.onclick = function () {
    allAnswersOpen = !allAnswersOpen;
    document.querySelectorAll("#news-list .card-qa-box button.filter-btn").forEach(function (b) {
      var isClosed = /చూపు|Show/i.test(b.textContent || "");
      if (allAnswersOpen && isClosed) b.click();
      if (!allAnswersOpen && !isClosed) b.click();
    });
    tBtn.textContent = appLang === "en"
      ? (allAnswersOpen ? "Hide All Answers" : "Show All Answers")
      : (allAnswersOpen ? "అన్ని జవాబులు దాచు" : "అన్ని జవాబులు చూపు");
  };
  bar.appendChild(tBtn);
};

/* === PART 36: PERSIST SELECTED CATEGORY === */
try {
  var savedCat36 = localStorage.getItem("te_ca_active_cat");
  if (savedCat36 && (savedCat36 === "అన్నీ" || VALID_CATS.indexOf(savedCat36) >= 0)) {
    activeCategory = savedCat36;
  }
} catch (e) {}

var origRenderNews36 = renderNews;
renderNews = function () {
  try {
    localStorage.setItem("te_ca_active_cat", activeCategory || "అన్నీ");
  } catch (e) {}
  origRenderNews36();
};

/* === PART 37: CLEAR READ HISTORY HELPER === */
window.clearReadHistory = function () {
  readArticleIds = [];
  saveReadArticleIds();
  renderNews();
};

/* === PART 38: CATEGORY SUMMARY HELPER === */
window.getCategorySummary = function () {
  var out = {};
  VALID_CATS.forEach(function (c) { out[c] = 0; });
  getAllNews().forEach(function (it) {
    out[it.category] = (out[it.category] || 0) + 1;
  });
  return out;
};

/* === PART 39: HELPFUL EMPTY STATE MESSAGE === */
var origRenderNews39 = renderNews;
renderNews = function () {
  origRenderNews39();
  var emptyEl = document.querySelector("#news-list p.empty");
  if (!emptyEl) return;
  emptyEl.textContent = appLang === "en"
    ? "No matching news items. Click 'Reset Filters' to view all categories."
    : "ఈ ఫిల్టర్‌లో వార్తలు లేవు. అన్ని వార్తలు చూడటానికి 'ఫిల్టర్లు రీసెట్' నొక్కండి.";
};

/* === PART 40: FINAL ENHANCED REFRESH === */
normalizeFeedCategories();
completeTruncatedExamQuestions();
if (activeTab === "news" || activeTab === "bookmarks") {
  renderFilters();
  renderNews();
} else if (activeTab === "quiz") {
  renderQuiz();
}
if (window.console && console.info) {
  console.info("telugu-ca-app v40 ready", window.getCategorySummary());
}



/* === PART 41: FIX WHATSAPP SHARE URL === */
document.addEventListener("click", function (ev) {
  var btn = ev.target && ev.target.closest ? ev.target.closest("button[data-wa-share='1']") : null;
  if (!btn) return;
  ev.preventDefault();
  ev.stopImmediatePropagation();
  var card = btn.closest("article.card");
  if (!card) return;
  var title = (card.querySelector("h3") || {}).textContent || "";
  var qaBox = card.querySelector(".card-qa-box");
  var msg = qaBox ? (title + "\n" + qaBox.innerText) : title;
  window.open("https://wa.me" + encodeURIComponent(msg), "_blank", "noopener,noreferrer");
}, true);

/* === PART 42: UNREAD ONLY FILTER TOGGLE === */
var onlyUnreadMode = false;
var origRenderFilters42 = renderFilters;
renderFilters = function () {
  origRenderFilters42();
  var bar = document.getElementById("extra-filters-bar");
  if (!bar || document.getElementById("unread-only-btn")) return;
  var uBtn = document.createElement("button");
  uBtn.id = "unread-only-btn";
  uBtn.type = "button";
  uBtn.className = "filter-btn" + (onlyUnreadMode ? " active" : "");
  uBtn.textContent = appLang === "en" ? "Unread Only" : "చదవనివి మాత్రమే";
  uBtn.onclick = function () {
    onlyUnreadMode = !onlyUnreadMode;
    renderFilters();
    renderNews();
  };
  bar.appendChild(uBtn);
};

/* === PART 43: APPLY UNREAD ONLY FILTER === */
var origRenderNews43 = renderNews;
renderNews = function () {
  origRenderNews43();
  if (!onlyUnreadMode) return;
  document.querySelectorAll("#news-list article.card").forEach(function (card) {
    var rBtn = card.querySelector("button[data-read-btn='1']");
    if (rBtn && /✓/.test(rBtn.textContent || "")) {
      card.style.display = "none";
    }
  });
};

/* === PART 44: DAILY STUDY STREAK TRACKER === */
function updateStudyStreak() {
  try {
    var today = getDateStrings(0)[0];
    var yest = getDateStrings(-1)[0];
    var last = localStorage.getItem("te_ca_streak_last") || "";
    var streak = parseInt(localStorage.getItem("te_ca_streak_days") || "0", 10) || 0;
    if (last !== today) {
      streak = (last === yest) ? (streak + 1) : 1;
      localStorage.setItem("te_ca_streak_last", today);
      localStorage.setItem("te_ca_streak_days", String(streak));
    }
    return streak;
  } catch (e) {
    return 1;
  }
}
var currentStudyStreak = updateStudyStreak();

/* === PART 45: SHOW STREAK IN COUNTER === */
var origRenderNews45 = renderNews;
renderNews = function () {
  origRenderNews45();
  var badge = document.getElementById("visible-news-counter");
  if (!badge) return;
  var label = appLang === "en"
    ? (" | Streak: " + currentStudyStreak + " day(s)")
    : (" | స్ట్రీక్: " + currentStudyStreak + " రోజు(లు)");
  if (badge.textContent.indexOf("Streak:") === -1 && badge.textContent.indexOf("స్ట్రీక్:") === -1) {
    badge.textContent += label;
  }
};

/* === PART 46: EXPORT BOOKMARKS TO CSV === */
window.exportBookmarksCsv = function () {
  var rows = [["Category", "Date", "Source", "Title", "ExamQ", "ExamA"]];
  getAllNews().forEach(function (it) {
    if (bookmarks.indexOf(it.id) < 0) return;
    rows.push([it.category, it.date, it.source, it.title, it.examQ, it.examA]);
  });
  var csv = "\uFEFF" + rows.map(function (r) {
    return r.map(function (c) {
      return '"' + String(c || "").replace(/"/g, '""') + '"';
    }).join(",");
  }).join("\r\n");
  var blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  var url = URL.createObjectURL(blob);
  var a = document.createElement("a");
  a.href = url;
  a.download = "telugu-ca-bookmarks.csv";
  a.click();
  URL.revokeObjectURL(url);
};

/* === PART 47: CSV BUTTON ON BOOKMARKS TAB === */
var origRenderFilters47 = renderFilters;
renderFilters = function () {
  origRenderFilters47();
  if (activeTab !== "bookmarks") return;
  var bar = document.getElementById("extra-filters-bar");
  if (!bar || document.getElementById("export-bm-csv-btn")) return;
  var cBtn = document.createElement("button");
  cBtn.id = "export-bm-csv-btn";
  cBtn.type = "button";
  cBtn.className = "filter-btn";
  cBtn.textContent = appLang === "en" ? "Export CSV" : "CSV డౌన్‌లోడ్";
  cBtn.onclick = window.exportBookmarksCsv;
  bar.appendChild(cBtn);
};


/* === PART 48: J/K CARD KEYBOARD NAVIGATION === */
var focusedCardIdx48 = -1;
document.addEventListener("keydown", function (ev) {
  if ((ev.key !== "j" && ev.key !== "k") || ev.ctrlKey || ev.metaKey || ev.altKey) return;
  var tag = ((ev.target && ev.target.tagName) || "").toLowerCase();
  if (tag === "input" || tag === "textarea" || tag === "select") return;
  var cards = Array.prototype.slice.call(document.querySelectorAll("#news-list article.card")).filter(function (c) {
    return c.style.display !== "none";
  });
  if (!cards.length) return;
  focusedCardIdx48 = ev.key === "j"
    ? Math.min(cards.length - 1, focusedCardIdx48 + 1)
    : Math.max(0, focusedCardIdx48 - 1);
  cards[focusedCardIdx48].scrollIntoView({ behavior: "smooth", block: "center" });
});


/* === PART 49: SAVE BEST QUIZ SCORE === */
document.addEventListener("click", function (ev) {
  if (!ev.target || !ev.target.closest || !ev.target.closest("#quiz-list .option-btn")) return;
  setTimeout(function () {
    var scoreEl = document.getElementById("score");
    var val = scoreEl ? (parseInt(scoreEl.textContent || "0", 10) || 0) : 0;
    try {
      var prev = parseInt(localStorage.getItem("te_ca_best_quiz") || "0", 10) || 0;
      if (val > prev) localStorage.setItem("te_ca_best_quiz", String(val));
    } catch (e) {}
  }, 50);
});
/* === PART 50: FINAL V50 REFRESH === */
normalizeFeedCategories();
completeTruncatedExamQuestions();
if (activeTab === "news" || activeTab === "bookmarks") {
  renderFilters();
  renderNews();
} else if (activeTab === "quiz") {
  renderQuiz();
}
if (window.console && console.info) {
  console.info("telugu-ca-app v50 ready", window.getCategorySummary());
}

/* === PART 51: EXACT WHATSAPP QUERY PARAM === */
document.addEventListener("click", function (ev) {
  var btn = ev.target && ev.target.closest ? ev.target.closest("button[data-wa-share='1']") : null;
  if (!btn) return;
  ev.preventDefault();
  ev.stopImmediatePropagation();
  var card = btn.closest("article.card");
  if (!card) return;
  var title = (card.querySelector("h3") || {}).textContent || "";
  var qaBox = card.querySelector(".card-qa-box");
  var msg = qaBox ? (title + "\n" + qaBox.innerText) : title;
  window.open("https://whatsapp.com" + encodeURIComponent(msg), "_blank", "noopener,noreferrer");
}, true);

/* === PART 52: SHOW BEST QUIZ SCORE BADGE === */
var origRenderQuiz52 = window.renderQuiz;
window.renderQuiz = function () {
  origRenderQuiz52();
  var sel = document.getElementById("quiz-category-select");
  if (!sel || !sel.parentNode) return;
  var badge = document.getElementById("best-quiz-score-badge");
  if (!badge) {
    badge = document.createElement("span");
    badge.id = "best-quiz-score-badge";
    badge.style.cssText = "font-size:13px;font-weight:600;margin-left:auto;";
    sel.parentNode.appendChild(badge);
  }
  var best = 0;
  try {
    best = parseInt(localStorage.getItem("te_ca_best_quiz") || "0", 10) || 0;
  } catch (e) {}
  badge.textContent = appLang === "en" ? ("Best Score: " + best) : ("ఉత్తమ స్కోర్: " + best);
};


/* === PART 53: TOP READING PROGRESS BAR === */
(function () {
  if (document.getElementById("reading-progress-bar")) return;
  var bar = document.createElement("div");
  bar.id = "reading-progress-bar";
  bar.style.cssText = "position:fixed;top:0;left:0;height:3px;width:0%;background:#2563eb;z-index:1000;pointer-events:none;";
  document.body.appendChild(bar);
  window.addEventListener("scroll", function () {
    var doc = document.documentElement;
    var max = doc.scrollHeight - doc.clientHeight;
    var pct = max > 0 ? Math.min(100, Math.round((window.scrollY / max) * 100)) : 0;
    bar.style.width = pct + "%";
  });
})();


/* === PART 54: FONT SCALE RESET BUTTON === */
(function () {
  var controls = document.querySelector(".header-controls");
  if (!controls || document.getElementById("font-reset")) return;
  var rBtn = document.createElement("button");
  rBtn.id = "font-reset";
  rBtn.type = "button";
  rBtn.className = "ctrl-btn";
  rBtn.textContent = "A";
  rBtn.onclick = function () {
    fontScale = 1;
    applyFontScale();
  };
  var inc = document.getElementById("font-inc");
  controls.insertBefore(rBtn, inc ? inc.nextSibling : null);
})();


/* === PART 55: DOWNLOAD VISIBLE NOTES AS TXT === */
window.downloadVisibleNotesTxt = function () {
  var lines = [];
  document.querySelectorAll("#news-list article.card").forEach(function (card, i) {
    if (card.style.display === "none") return;
    var h3 = (card.querySelector("h3") || {}).textContent || "";
    var qa = card.querySelector(".card-qa-box");
    lines.push((i + 1) + ". " + h3);
    if (qa) lines.push("   " + qa.innerText.replace(/\n+/g, " | "));
    lines.push("");
  });
  var blob = new Blob([lines.join("\r\n")], { type: "text/plain;charset=utf-8" });
  var url = URL.createObjectURL(blob);
  var a = document.createElement("a");
  a.href = url;
  a.download = "daily-revision-notes.txt";
  a.click();
  URL.revokeObjectURL(url);
};


/* === PART 56: NOTES TXT BUTTON IN FILTER BAR === */
var origRenderFilters56 = renderFilters;
renderFilters = function () {
  origRenderFilters56();
  var bar = document.getElementById("extra-filters-bar");
  if (!bar || document.getElementById("download-txt-notes-btn")) return;
  var nBtn = document.createElement("button");
  nBtn.id = "download-txt-notes-btn";
  nBtn.type = "button";
  nBtn.className = "filter-btn";
  nBtn.textContent = appLang === "en" ? "Notes TXT" : "నోట్స్ TXT";
  nBtn.onclick = window.downloadVisibleNotesTxt;
  bar.appendChild(nBtn);
};


/* === PART 57: SHUFFLE QUIZ QUESTIONS BUTTON === */
var quizShuffleSeed = 0;
var origGetQuizItems57 = getQuizItems;
getQuizItems = function () {
  var list = origGetQuizItems57();
  if (!quizShuffleSeed || list.length < 2) return list;
  var copy = list.slice();
  for (var i = copy.length - 1; i > 0; i--) {
    var j = (i * 7 + quizShuffleSeed * 13) % (i + 1);
    var tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }
  return copy;
};

var origRenderQuiz57 = window.renderQuiz;
window.renderQuiz = function () {
  origRenderQuiz57();
  var sel = document.getElementById("quiz-category-select");
  if (!sel || !sel.parentNode || document.getElementById("shuffle-quiz-btn")) return;
  var sBtn = document.createElement("button");
  sBtn.id = "shuffle-quiz-btn";
  sBtn.type = "button";
  sBtn.className = "filter-btn";
  sBtn.textContent = appLang === "en" ? "Shuffle" : "షఫుల్";
  sBtn.onclick = function () {
    quizShuffleSeed++;
    renderQuiz();
  };
  sel.parentNode.appendChild(sBtn);
};

/* === PART 58: SEPIA EYE-COMFORT MODE === */
(function () {
  var controls = document.querySelector(".header-controls");
  if (!controls || document.getElementById("sepia-toggle-btn")) return;
  var on = false;
  try {
    on = localStorage.getItem("te_ca_sepia") === "1";
  } catch (e) {}
  document.documentElement.style.filter = on ? "sepia(0.22)" : "";
  var btn = document.createElement("button");
  btn.id = "sepia-toggle-btn";
  btn.type = "button";
  btn.className = "ctrl-btn";
  btn.textContent = appLang === "en" ? "Sepia" : "సెపియా";
  btn.onclick = function () {
    on = !on;
    document.documentElement.style.filter = on ? "sepia(0.22)" : "";
    try {
      localStorage.setItem("te_ca_sepia", on ? "1" : "0");
    } catch (e) {}
  };
  controls.appendChild(btn);
})();

/* === PART 59: BOOKMARK COUNT SYNC ON STORAGE EVENT === */
window.addEventListener("storage", function (ev) {
  if (ev.key !== "te_ca_bookmarks") return;
  try {
    bookmarks = JSON.parse(ev.newValue || "[]");
    if (!Array.isArray(bookmarks)) bookmarks = [];
  } catch (e) {
    bookmarks = [];
  }
  saveBookmarks();
  if (activeTab === "news" || activeTab === "bookmarks") renderNews();
});


/* === PART 60: FINAL V60 REFRESH === */
normalizeFeedCategories();
completeTruncatedExamQuestions();
if (activeTab === "news" || activeTab === "bookmarks") {
  renderFilters();
  renderNews();
} else if (activeTab === "quiz") {
  renderQuiz();
}
if (window.console && console.info) {
  console.info("telugu-ca-app v60 ready", window.getCategorySummary());
}

/* === PART 61: FIX WHATSAPP SEND TEXT URL === */
document.addEventListener("click", function (ev) {
  var btn = ev.target && ev.target.closest ? ev.target.closest("button[data-wa-share='1']") : null;
  if (!btn) return;
  ev.preventDefault();
  ev.stopImmediatePropagation();
  var card = btn.closest("article.card");
  if (!card) return;
  var title = (card.querySelector("h3") || {}).textContent || "";
  var qaBox = card.querySelector(".card-qa-box");
  var msg = qaBox ? (title + "\n" + qaBox.innerText) : title;
  window.open("https://whatsapp.com" + encodeURIComponent(msg), "_blank", "noopener,noreferrer");
}, true);


/* === PART 62: QUIZ ELAPSED TIMER === */
var quizTimerHandle62 = null;
var quizSeconds62 = 0;

function stopQuizTimer62() {
  if (quizTimerHandle62) {
    clearInterval(quizTimerHandle62);
    quizTimerHandle62 = null;
  }
}

var origRenderQuiz62 = window.renderQuiz;
window.renderQuiz = function () {
  origRenderQuiz62();
  stopQuizTimer62();
  quizSeconds62 = 0;
  var sel = document.getElementById("quiz-category-select");
  if (!sel || !sel.parentNode) return;
  var el = document.getElementById("quiz-timer-badge");
  if (!el) {
    el = document.createElement("span");
    el.id = "quiz-timer-badge";
    el.style.cssText = "font-size:13px;font-weight:600;padding:4px 8px;";
    sel.parentNode.appendChild(el);
  }
  function paint() {
    var m = String(Math.floor(quizSeconds62 / 60)).padStart(2, "0");
    var s = String(quizSeconds62 % 60).padStart(2, "0");
    el.textContent = (appLang === "en" ? "Time: " : "సమయం: ") + m + ":" + s;
  }
  paint();
  quizTimerHandle62 = setInterval(function () {
    if (activeTab !== "quiz") {
      stopQuizTimer62();
      return;
    }
    quizSeconds62++;
    paint();
  }, 1000);
};

/* === PART 63: NUMBER KEYS SWITCH TABS === */
document.addEventListener("keydown", function (ev) {
  if (ev.ctrlKey || ev.metaKey || ev.altKey) return;
  var tag = ((ev.target && ev.target.tagName) || "").toLowerCase();
  if (tag === "input" || tag === "textarea" || tag === "select") return;
  if (ev.key === "1") switchTab("news");
  else if (ev.key === "2") switchTab("bookmarks");
  else if (ev.key === "3") switchTab("quiz");
});


/* === PART 64: DAILY 10-ITEM READING GOAL === */
var DAILY_GOAL_TARGET64 = 10;
var origRenderNews64 = renderNews;
renderNews = function () {
  origRenderNews64();
  var badge = document.getElementById("visible-news-counter");
  if (!badge) return;
  var done = Math.min(DAILY_GOAL_TARGET64, readArticleIds.length);
  var goalTxt = appLang === "en"
    ? (" | Goal: " + done + "/" + DAILY_GOAL_TARGET64)
    : (" | లక్ష్యం: " + done + "/" + DAILY_GOAL_TARGET64);
  if (badge.textContent.indexOf("Goal:") === -1 && badge.textContent.indexOf("లక్ష్యం:") === -1) {
    badge.textContent += goalTxt;
  }
};


/* === PART 65: SHOW EXAM TAG PILL ON CARDS === */
var origRenderNews65 = renderNews;
renderNews = function () {
  origRenderNews65();
  var cards = document.querySelectorAll("#news-list article.card");
  var all = getAllNews();
  cards.forEach(function (card) {
    var top = card.querySelector(".card-top");
    if (!top || top.querySelector(".exam-tag-pill")) return;
    var h3 = (card.querySelector("h3") || {}).textContent || "";
    var match = all.find(function (x) { return x.title === h3; });
    if (!match) return;
    var rawList = window.LOCAL_DAILY_NEWS || [];
    var full = rawList.find(function (r) { return r && r.id === match.id; });
    if (!full || !full.examTag) return;
    var tag = document.createElement("span");
    tag.className = "exam-tag-pill";
    tag.style.cssText = "font-size:11px;opacity:0.75;margin-left:6px;";
    tag.textContent = "[" + full.examTag + "]";
    top.insertBefore(tag, top.firstChild ? top.firstChild.nextSibling : null);
  });
};

/* === PART 66: PRUNE STALE BOOKMARK IDS === */
window.pruneStaleBookmarks = function () {
  var validIds = {};
  getAllNews().forEach(function (it) { validIds[it.id] = true; });
  var before = bookmarks.length;
  bookmarks = bookmarks.filter(function (id) { return !!validIds[id]; });
  if (bookmarks.length !== before) {
    saveBookmarks();
  }
  return { before: before, after: bookmarks.length };
};


/* === PART 67: SANITIZE EXTERNAL ARTICLE LINKS === */
var origRenderNews67 = renderNews;
renderNews = function () {
  origRenderNews67();
  document.querySelectorAll("#news-list a.read-more-link").forEach(function (a) {
    var href = String(a.getAttribute("href") || "").trim();
    if (!/^https?:\/\//i.test(href)) {
      a.remove();
    }
  });
};

/* === PART 68: RESET UI PREFERENCES HELPER === */
window.resetUiPreferences = function () {
  fontScale = 1;
  applyFontScale();
  applyTheme(false);
  document.documentElement.style.filter = "";
  try {
    localStorage.removeItem("te_ca_sepia");
    localStorage.removeItem("te_ca_active_cat");
  } catch (e) {}
  activeCategory = "అన్నీ";
  renderFilters();
  renderNews();
};

/* === PART 69: APP DIAGNOSTICS SNAPSHOT === */
window.getAppDiagnostics = function () {
  return {
    lang: appLang,
    tab: activeTab,
    category: activeCategory,
    totalItems: getAllNews().length,
    bookmarksCount: bookmarks.length,
    readCount: readArticleIds.length,
    streakDays: currentStudyStreak,
    categories: window.getCategorySummary()
  };
};

/* === PART 70: FINAL V70 REFRESH === */
normalizeFeedCategories();
completeTruncatedExamQuestions();
if (activeTab === "news" || activeTab === "bookmarks") {
  renderFilters();
  renderNews();
} else if (activeTab === "quiz") {
  renderQuiz();
}
if (window.console && console.info) {
  console.info("telugu-ca-app v70 ready", window.getAppDiagnostics());
}


/* === PART 71: EXACT WHATSAPP API SEND URL === */
document.addEventListener("click", function (ev) {
  var btn = ev.target && ev.target.closest ? ev.target.closest("button[data-wa-share='1']") : null;
  if (!btn) return;
  ev.preventDefault();
  ev.stopImmediatePropagation();
  var card = btn.closest("article.card");
  if (!card) return;
  var title = (card.querySelector("h3") || {}).textContent || "";
  var qaBox = card.querySelector(".card-qa-box");
  var msg = qaBox ? (title + "\n" + qaBox.innerText) : title;
  window.open("https://whatsapp.com" + encodeURIComponent(msg), "_blank", "noopener,noreferrer");
}, true);


/* === PART 72: RANDOM EXAM BIT POPUP ON 'R' KEY === */
window.showRandomExamBit = function () {
  var pool = getAllNews().filter(function (it) { return it.examQ || it.examQEn; });
  if (!pool.length) return;
  var pick = pool[Math.floor(Math.random() * pool.length)];
  var q = appLang === "en" ? (pick.examQEn || pick.examQ) : (pick.examQ || pick.examQEn);
  var a = appLang === "en" ? (pick.examAEn || pick.examA) : (pick.examA || pick.examAEn);
  window.alert("[" + pick.category + "]\n\n" + q + "\n\n" + (a || pick.title));
};

document.addEventListener("keydown", function (ev) {
  if (ev.key !== "r" || ev.ctrlKey || ev.metaKey || ev.altKey) return;
  var tag = ((ev.target && ev.target.tagName) || "").toLowerCase();
  if (tag === "input" || tag === "textarea" || tag === "select") return;
  window.showRandomExamBit();
});

/* === PART 73: SOURCE DISTRIBUTION HELPER === */
window.getSourceSummary = function () {
  var counts = {};
  getAllNews().forEach(function (it) {
    var src = String(it.source || "Unknown").trim();
    counts[src] = (counts[src] || 0) + 1;
  });
  return counts;
};

/* === PART 74: CLEAN PRINT STYLESHEET === */
(function () {
  if (document.getElementById("ca-clean-print-style")) return;
  var st = document.createElement("style");
  st.id = "ca-clean-print-style";
  st.textContent =
    "@media print {" +
    " #scroll-top-btn, #reading-progress-bar, #net-status-pill, #extra-filters-bar, #category-filters," +
    " button[data-listen-btn], button[data-copy-bit], button[data-read-btn], button[data-wa-share]" +
    " { display: none !important; }" +
    " article.card { break-inside: avoid; opacity: 1 !important; }" +
    "}";
  document.head.appendChild(st);
})();


/* === PART 75: QUICK SOURCE FILTER ON DATE LINE === */
var origRenderNews75 = renderNews;
renderNews = function () {
  origRenderNews75();
  document.querySelectorAll("#news-list article.card .date").forEach(function (dtEl) {
    if (dtEl.getAttribute("data-src-wired") === "1") return;
    dtEl.setAttribute("data-src-wired", "1");
    dtEl.style.cursor = "pointer";
    dtEl.title = appLang === "en" ? "Click to filter by this source" : "ఈ మూలం వార్తలు మాత్రమే చూడటానికి క్లిక్ చేయండి";
    dtEl.onclick = function () {
      var parts = String(dtEl.textContent || "").split("|");
      var src = (parts[1] || "").trim().toLowerCase();
      var found = ALL_PAPERS.find(function (p) { return p[0] !== "all" && src.indexOf(p[0]) >= 0; });
      if (!found) return;
      activePaper = found[0];
      renderFilters();
      renderNews();
    };
  });
};


/* === PART 76: QUIZ COMPLETION ACCURACY BADGE === */
document.addEventListener("click", function (ev) {
  if (!ev.target || !ev.target.closest || !ev.target.closest("#quiz-list .option-btn")) return;
  setTimeout(function () {
    var totalEl = document.getElementById("total-q");
    var scoreEl = document.getElementById("score");
    var badge = document.getElementById("best-quiz-score-badge");
    if (!totalEl || !scoreEl || !badge) return;
    var total = parseInt(totalEl.textContent || "0", 10) || 0;
    var score = parseInt(scoreEl.textContent || "0", 10) || 0;
    if (total > 0) {
      var pct = Math.round((score / total) * 100);
      badge.textContent = appLang === "en"
        ? ("Accuracy: " + pct + "% (" + score + "/" + total + ")")
        : ("ఖచ్చితత్వం: " + pct + "% (" + score + "/" + total + ")");
    }
  }, 60);
});

/* === PART 77: STORAGE USAGE HELPER === */
window.getStorageUsageBytes = function () {
  var total = 0;
  try {
    for (var i = 0; i < localStorage.length; i++) {
      var k = localStorage.key(i) || "";
      if (k.indexOf("te_ca_") === 0) {
        total += k.length + (localStorage.getItem(k) || "").length;
      }
    }
  } catch (e) {}
  return total;
};

/* === PART 78: SYNC SEPIA LABEL WITH LANGUAGE === */
var origUpdateLangUI78 = updateLangUI;
updateLangUI = function () {
  origUpdateLangUI78();
  var sBtn = document.getElementById("sepia-toggle-btn");
  if (sBtn) {
    sBtn.textContent = appLang === "en" ? "Sepia" : "సెపియా";
  }
};


/* === PART 79: SMOOTH HORIZONTAL FILTER SCROLL === */
(function () {
  var f = document.getElementById("category-filters");
  if (!f) return;
  f.style.scrollBehavior = "smooth";
})();

/* === PART 80: FINAL V80 REFRESH === */
normalizeFeedCategories();
completeTruncatedExamQuestions();
if (activeTab === "news" || activeTab === "bookmarks") {
  renderFilters();
  renderNews();
} else if (activeTab === "quiz") {
  renderQuiz();
}
if (window.console && console.info) {
  console.info("telugu-ca-app v80 ready", window.getAppDiagnostics());
}

/* === PART 81: EXACT WHATSAPP SHARE URL === */
document.addEventListener("click", function (ev) {
  var btn = ev.target && ev.target.closest ? ev.target.closest("button[data-wa-share='1']") : null;
  if (!btn) return;
  ev.preventDefault();
  ev.stopImmediatePropagation();
  var card = btn.closest("article.card");
  if (!card) return;
  var title = (card.querySelector("h3") || {}).textContent || "";
  var qaBox = card.querySelector(".card-qa-box");
  var msg = qaBox ? (title + "\n" + qaBox.innerText) : title;
  window.open("https://whatsapp.com" + encodeURIComponent(msg), "_blank", "noopener,noreferrer");
}, true);

/* === PART 82: HIGHLIGHT READ CARDS BORDER === */
var origRenderNews82 = renderNews;
renderNews = function () {
  origRenderNews82();
  document.querySelectorAll("#news-list article.card").forEach(function (card) {
    var rBtn = card.querySelector("button[data-read-btn='1']");
    var isRead = rBtn && /✓/.test(rBtn.textContent || "");
    card.style.borderLeft = isRead ? "4px solid #16a34a" : "";
  });
};


/* === PART 83: 'T' KEY TOGGLES DARK THEME === */
document.addEventListener("keydown", function (ev) {
  if (ev.key !== "t" || ev.ctrlKey || ev.metaKey || ev.altKey) return;
  var tag = ((ev.target && ev.target.tagName) || "").toLowerCase();
  if (tag === "input" || tag === "textarea" || tag === "select") return;
  applyTheme(!isDark);
});


/* === PART 84: 'L' KEY TOGGLES LANGUAGE === */
document.addEventListener("keydown", function (ev) {
  if (ev.key !== "l" || ev.ctrlKey || ev.metaKey || ev.altKey) return;
  var tag = ((ev.target && ev.target.tagName) || "").toLowerCase();
  if (tag === "input" || tag === "textarea" || tag === "select") return;
  appLang = appLang === "en" ? "te" : "en";
  try { localStorage.setItem("te_ca_lang", appLang); } catch (e) {}
  updateLangUI();
  switchTab(activeTab);
});

/* === PART 85: AVAILABLE FEED DATES HELPER === */
window.getAvailableFeedDates = function () {
  var map = {};
  getAllNews().forEach(function (it) {
    var d = String(it.date || "").trim();
    if (d) map[d] = (map[d] || 0) + 1;
  });
  return map;
};

/* === PART 86: MARK ALL VISIBLE AS READ HELPER === */
window.markVisibleAsRead = function () {
  var visibleTitles = {};
  document.querySelectorAll("#news-list article.card").forEach(function (card) {
    if (card.style.display === "none") return;
    var h3 = (card.querySelector("h3") || {}).textContent || "";
    if (h3) visibleTitles[h3] = true;
  });
  getAllNews().forEach(function (it) {
    if (visibleTitles[it.title] && readArticleIds.indexOf(it.id) < 0) {
      readArticleIds.push(it.id);
    }
  });
  saveReadArticleIds();
  renderNews();
};


/* === PART 87: MARK VISIBLE READ BUTTON === */
var origRenderFilters87 = renderFilters;
renderFilters = function () {
  origRenderFilters87();
  var bar = document.getElementById("extra-filters-bar");
  if (!bar || document.getElementById("mark-visible-read-btn")) return;
  var btn = document.createElement("button");
  btn.id = "mark-visible-read-btn";
  btn.type = "button";
  btn.className = "filter-btn";
  btn.textContent = appLang === "en" ? "Mark All Read" : "అన్నీ చదివాను";
  btn.onclick = window.markVisibleAsRead;
  bar.appendChild(btn);
};

/* === PART 88: CARD INDEX NUMBER BADGE === */
var origRenderNews88 = renderNews;
renderNews = function () {
  origRenderNews88();
  var num = 0;
  document.querySelectorAll("#news-list article.card").forEach(function (card) {
    if (card.style.display === "none") return;
    num++;
    var top = card.querySelector(".card-top");
    if (!top || top.querySelector(".card-seq-num")) return;
    var span = document.createElement("span");
    span.className = "card-seq-num";
    span.style.cssText = "font-size:11px;font-weight:700;opacity:0.7;margin-right:6px;";
    span.textContent = "#" + num;
    top.insertBefore(span, top.firstChild);
  });
};


/* === PART 89: FILTER OUT EMPTY QUIZ ANSWERS === */
var origGetQuizItems89 = getQuizItems;
getQuizItems = function () {
  return origGetQuizItems89().filter(function (entry) {
    return entry && Array.isArray(entry.options) && entry.options.length >= 2 && entry.answer >= 0;
  });
};

/* === PART 90: KEYBOARD SHORTCUTS HELP DIALOG === */
window.showShortcutsHelp = function () {
  var msg = appLang === "en"
    ? "Shortcuts:\n/  Focus search\n1 / 2 / 3  News / Bookmarks / Quiz\nj / k  Next / Prev card\nr  Random exam bit\nt  Dark / Light theme\nl  Telugu / English\n+ / -  Font size\nEsc  Stop audio / Close modal"
    : "షార్ట్‌కట్ కీలు:\n/  సెర్చ్ బాక్స్\n1 / 2 / 3  వార్తలు / బుక్‌మార్క్స్ / క్విజ్\nj / k  తదుపరి / మునుపటి కార్డు\nr  యాదృచ్ఛిక పరీక్షా బిట్\nt  డార్క్ / లైట్ థీమ్\nl  తెలుగు / ఇంగ్లీష్\n+ / -  అక్షరాల పరిమాణం\nEsc  ఆడియో ఆపు / విండో మూసివేయి";
  window.alert(msg);
};

document.addEventListener("keydown", function (ev) {
  if (ev.key !== "?" || ev.ctrlKey || ev.metaKey || ev.altKey) return;
  var tag = ((ev.target && ev.target.tagName) || "").toLowerCase();
  if (tag === "input" || tag === "textarea" || tag === "select") return;
  window.showShortcutsHelp();
});


/* === PART 91: STOP MP3 ON TAB OR LANGUAGE CHANGE === */
document.addEventListener("click", function (ev) {
  var t = ev.target;
  if (!t || !t.closest) return;
  if (t.closest(".tab-btn") || t.closest("#btn-lang-te") || t.closest("#btn-lang-en")) {
    if (typeof stopYunMp3 === "function") stopYunMp3();
    if (typeof stopAllSpeech === "function") stopAllSpeech();
  }
});

/* === PART 92: SUBTLE MATCH HIGHLIGHT ON TITLE === */
var origRenderNews92 = renderNews;
renderNews = function () {
  origRenderNews92();
  var si = document.getElementById("search-input");
  var q = si ? si.value.trim().toLowerCase() : "";
  if (q.length < 2) return;
  document.querySelectorAll("#news-list article.card h3").forEach(function (h3) {
    if (String(h3.textContent || "").toLowerCase().indexOf(q) >= 0) {
      h3.style.textDecoration = "underline";
      h3.style.textDecorationColor = "#2563eb";
    }
  });
};

/* === PART 93: TOP CATEGORY INSPECTOR === */
window.getTopCategory = function () {
  var summary = window.getCategorySummary();
  var bestCat = "";
  var bestCount = -1;
  Object.keys(summary).forEach(function (k) {
    if (summary[k] > bestCount) {
      bestCount = summary[k];
      bestCat = k;
    }
  });
  return { category: bestCat, count: bestCount };
};

/* === PART 94: DEDUPLICATE QUIZ OPTIONS === */
var origGetQuizItems94 = getQuizItems;
getQuizItems = function () {
  return origGetQuizItems94().map(function (entry) {
    var correctText = entry.options[entry.answer];
    var seen = {};
    var unique = [];
    entry.options.forEach(function (opt) {
      var k = String(opt || "").trim();
      if (k && !seen[k]) {
        seen[k] = true;
        unique.push(k);
      }
    });
    return {
      category: entry.category,
      q: entry.q,
      options: unique,
      answer: Math.max(0, unique.indexOf(correctText)),
      explanation: entry.explanation
    };
  });
};


/* === PART 95: SAVE SCROLL POSITION === */
window.addEventListener("scroll", function () {
  try {
    sessionStorage.setItem("te_ca_scroll_y", String(Math.round(window.scrollY || 0)));
  } catch (e) {}
});


/* === PART 96: RESTORE SCROLL POSITION ONCE === */
(function () {
  try {
    var y = parseInt(sessionStorage.getItem("te_ca_scroll_y") || "0", 10) || 0;
    if (y > 120) {
      setTimeout(function () { window.scrollTo(0, y); }, 350);
    }
  } catch (e) {}
})();

/* === PART 97: AUDIO COVERAGE REPORT === */
window.getAudioCoverage = function () {
  var list = window.LOCAL_DAILY_NEWS || [];
  var te = 0;
  var en = 0;
  list.forEach(function (it) {
    if (it && it.audioTe) te++;
    if (it && it.audioEn) en++;
  });
  return { total: list.length, audioTe: te, audioEn: en };
};

/* === PART 98: SAFE ERROR LOGGING === */
window.addEventListener("error", function (ev) {
  if (window.console && console.warn && ev && ev.message) {
    console.warn("telugu-ca-app notice:", ev.message);
  }
});

/* === PART 99: APP BUILD VERSION === */
window.TELUGU_CA_APP_VERSION = "v100";

/* === PART 100: FINAL V100 REFRESH === */
normalizeFeedCategories();
completeTruncatedExamQuestions();
if (activeTab === "news" || activeTab === "bookmarks") {
  renderFilters();
  renderNews();
} else if (activeTab === "quiz") {
  renderQuiz();
}
if (window.console && console.info) {
  console.info("telugu-ca-app v100 ready", window.getAppDiagnostics(), window.getAudioCoverage());
}



/* === PART 101: WHATSAPP SEND QUERY FIX === */
document.addEventListener("click", function (ev) {
  var btn = ev.target && ev.target.closest ? ev.target.closest("button[data-wa-share='1']") : null;
  if (!btn) return;
  ev.preventDefault();
  ev.stopImmediatePropagation();
  var card = btn.closest("article.card");
  if (!card) return;
  var title = (card.querySelector("h3") || {}).textContent || "";
  var qaBox = card.querySelector(".card-qa-box");
  var msg = qaBox ? (title + "\n" + qaBox.innerText) : title;
  window.open("https://whatsapp.com" + encodeURIComponent(msg), "_blank", "noopener,noreferrer");
}, true);

/* === PART 102: EXAM TAG DISTRIBUTION HELPER === */
window.getExamTagSummary = function () {
  var counts = {};
  (window.LOCAL_DAILY_NEWS || []).forEach(function (it) {
    if (!it || !it.examTag) return;
    String(it.examTag).split("/").forEach(function (part) {
      var tag = part.trim();
      if (tag) counts[tag] = (counts[tag] || 0) + 1;
    });
  });
  return counts;
};

/* === PART 103: 'B' KEY BOOKMARKS ACTIVE CARD === */
document.addEventListener("keydown", function (ev) {
  if (ev.key !== "b" || ev.ctrlKey || ev.metaKey || ev.altKey) return;
  var tag = ((ev.target && ev.target.tagName) || "").toLowerCase();
  if (tag === "input" || tag === "textarea" || tag === "select") return;
  var cards = Array.prototype.slice.call(document.querySelectorAll("#news-list article.card")).filter(function (c) {
    return c.style.display !== "none";
  });
  if (!cards.length) return;
  var targetIdx = (typeof focusedCardIdx48 === "number" && focusedCardIdx48 >= 0 && focusedCardIdx48 < cards.length)
    ? focusedCardIdx48
    : 0;
  var bmBtn = cards[targetIdx].querySelector("button.bookmark-btn:not([data-listen-btn]):not([data-copy-bit]):not([data-read-btn]):not([data-wa-share])");
  if (bmBtn) bmBtn.click();
});

/* === PART 104: UNREAD COUNT HELPER === */
window.getUnreadCount = function () {
  var count = 0;
  getAllNews().forEach(function (it) {
    if (readArticleIds.indexOf(it.id) < 0) count++;
  });
  return count;
};


/* === PART 105: TRACK WRONG QUIZ QUESTIONS === */
var wrongQuizTexts105 = [];
try {
  wrongQuizTexts105 = JSON.parse(localStorage.getItem("te_ca_wrong_quiz") || "[]");
  if (!Array.isArray(wrongQuizTexts105)) wrongQuizTexts105 = [];
} catch (e) {
  wrongQuizTexts105 = [];
}

document.addEventListener("click", function (ev) {
  var opt = ev.target && ev.target.closest ? ev.target.closest("#quiz-list .option-btn") : null;
  if (!opt) return;
  setTimeout(function () {
    var card = opt.closest(".card");
    var h3 = card && card.querySelector("h3");
    var qTxt = h3 ? String(h3.textContent || "").replace(/^Q\d+\.\s*/, "").trim() : "";
    if (!qTxt) return;
    if (opt.classList.contains("wrong") && wrongQuizTexts105.indexOf(qTxt) < 0) {
      wrongQuizTexts105.push(qTxt);
    } else if (opt.classList.contains("correct")) {
      wrongQuizTexts105 = wrongQuizTexts105.filter(function (x) { return x !== qTxt; });
    }
    try {
      localStorage.setItem("te_ca_wrong_quiz", JSON.stringify(wrongQuizTexts105.slice(-100)));
    } catch (e) {}
  }, 40);
});


/* === PART 106: INSPECT WRONG QUIZ QUESTIONS === */
window.getWrongQuizQuestions = function () {
  return wrongQuizTexts105.slice();
};

/* === PART 107: DOUBLE-CLICK CARD TO TOGGLE ANSWER === */
document.addEventListener("dblclick", function (ev) {
  var card = ev.target && ev.target.closest ? ev.target.closest("#news-list article.card") : null;
  if (!card) return;
  if (ev.target.closest("button") || ev.target.closest("a")) return;
  var toggleBtn = card.querySelector(".card-qa-box button.filter-btn");
  if (toggleBtn) toggleBtn.click();
});


/* === PART 108: FULL USER STATE JSON EXPORT === */
window.exportStudyStateJson = function () {
  var payload = {
    version: "v110",
    exportedAt: new Date().toISOString(),
    bookmarks: bookmarks,
    readArticleIds: readArticleIds,
    wrongQuizQuestions: wrongQuizTexts105,
    streakDays: currentStudyStreak
  };
  var blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  var url = URL.createObjectURL(blob);
  var a = document.createElement("a");
  a.href = url;
  a.download = "telugu-ca-study-state.json";
  a.click();
  URL.revokeObjectURL(url);
};


/* === PART 109: APP BUILD VERSION V110 === */
window.TELUGU_CA_APP_VERSION = "v110";

/* === PART 110: FINAL V110 REFRESH === */
normalizeFeedCategories();
completeTruncatedExamQuestions();
if (activeTab === "news" || activeTab === "bookmarks") {
  renderFilters();
  renderNews();
} else if (activeTab === "quiz") {
  renderQuiz();
}
if (window.console && console.info) {
  console.info("telugu-ca-app v110 ready", {
    unread: window.getUnreadCount(),
    examTags: window.getExamTagSummary()
  });
}

/* === PART 111: EXACT WHATSAPP API SEND URL === */
document.addEventListener("click", function (ev) {
  var btn = ev.target && ev.target.closest ? ev.target.closest("button[data-wa-share='1']") : null;
  if (!btn) return;
  ev.preventDefault();
  ev.stopImmediatePropagation();
  var card = btn.closest("article.card");
  if (!card) return;
  var title = (card.querySelector("h3") || {}).textContent || "";
  var qaBox = card.querySelector(".card-qa-box");
  var msg = qaBox ? (title + "\n" + qaBox.innerText) : title;
  window.open("https://whatsapp.com" + encodeURIComponent(msg), "_blank", "noopener,noreferrer");
}, true);




/* === PART 112: CLEAR WRONG QUIZ LIST HELPER === */
window.clearWrongQuizQuestions = function () {
  wrongQuizTexts105 = [];
  try {
    localStorage.removeItem("te_ca_wrong_quiz");
  } catch (e) {}
  return true;
};



/* === PART 113: IMPORT STUDY STATE JSON HELPER === */
window.importStudyStateJson = function (jsonText) {
  try {
    var data = typeof jsonText === "string" ? JSON.parse(jsonText) : jsonText;
    if (!data || typeof data !== "object") return false;
    if (Array.isArray(data.bookmarks)) {
      bookmarks = data.bookmarks;
      saveBookmarks();
    }
    if (Array.isArray(data.readArticleIds)) {
      readArticleIds = data.readArticleIds;
      saveReadArticleIds();
    }
    if (Array.isArray(data.wrongQuizQuestions)) {
      wrongQuizTexts105 = data.wrongQuizQuestions;
      localStorage.setItem("te_ca_wrong_quiz", JSON.stringify(wrongQuizTexts105.slice(-100)));
    }
    renderFilters();
    renderNews();
    return true;
  } catch (e) {
    return false;
  }
};

/* === PART 114: SHORT-FIRST QUICK REVISION SORT === */
var shortFirstSort114 = false;
var origGetAllNews114 = getAllNews;
getAllNews = function () {
  var rows = origGetAllNews114();
  if (!shortFirstSort114) return rows;
  return rows.slice().sort(function (a, b) {
    return String(a.title || "").length - String(b.title || "").length;
  });
};

/* === PART 115: SHORT-FIRST BUTTON IN FILTER BAR === */
var origRenderFilters115 = renderFilters;
renderFilters = function () {
  origRenderFilters115();
  var bar = document.getElementById("extra-filters-bar");
  if (!bar || document.getElementById("short-first-sort-btn")) return;
  var btn = document.createElement("button");
  btn.id = "short-first-sort-btn";
  btn.type = "button";
  btn.className = "filter-btn" + (shortFirstSort114 ? " active" : "");
  btn.textContent = appLang === "en" ? "Short First" : "చిన్న బిట్లు ముందు";
  btn.onclick = function () {
    shortFirstSort114 = !shortFirstSort114;
    renderFilters();
    renderNews();
  };
  bar.appendChild(btn);
};

/* === PART 116: MP3 READY INDICATOR BADGE === */
var origRenderNews116 = renderNews;
renderNews = function () {
  origRenderNews116();
  var rawList = window.LOCAL_DAILY_NEWS || [];
  document.querySelectorAll("#news-list article.card").forEach(function (card) {
    var top = card.querySelector(".card-top");
    if (!top || top.querySelector(".mp3-ready-pill")) return;
    var h3 = (card.querySelector("h3") || {}).textContent || "";
    var match = rawList.find(function (it) {
      if (!it) return false;
      var t = String(it.title_te || it.title_en || it.title || "").trim();
      return t && t === h3;
    });
    if (!match || (!match.audioTe && !match.audioEn)) return;
    var pill = document.createElement("span");
    pill.className = "mp3-ready-pill";
    pill.style.cssText = "font-size:11px;opacity:0.78;margin-left:6px;";
    pill.textContent = "MP3";
    top.insertBefore(pill, top.firstChild ? top.firstChild.nextSibling : null);
  });
};

/* === PART 117: 'G' KEY SCROLLS TO TOP === */
document.addEventListener("keydown", function (ev) {
  if (ev.key !== "g" || ev.ctrlKey || ev.metaKey || ev.altKey) return;
  var tag = ((ev.target && ev.target.tagName) || "").toLowerCase();
  if (tag === "input" || tag === "textarea" || tag === "select") return;
  window.scrollTo({ top: 0, behavior: "smooth" });
});

/* === PART 118: OVERALL COMPLETION PERCENT HELPER === */
window.getCompletionPercent = function () {
  var total = getAllNews().length;
  if (!total) return 0;
  var readNow = 0;
  getAllNews().forEach(function (it) {
    if (readArticleIds.indexOf(it.id) >= 0) readNow++;
  });
  return Math.round((readNow / total) * 100);
};


/* === PART 119: APP BUILD VERSION V120 === */
window.TELUGU_CA_APP_VERSION = "v120";


/* === PART 120: FINAL V120 REFRESH === */
normalizeFeedCategories();
completeTruncatedExamQuestions();
if (activeTab === "news" || activeTab === "bookmarks") {
  renderFilters();
  renderNews();
} else if (activeTab === "quiz") {
  renderQuiz();
}
if (window.console && console.info) {
  console.info("telugu-ca-app v120 ready", {
    completionPct: window.getCompletionPercent(),
    unread: window.getUnreadCount()
  });
}



/* === PART 121: MOBILE SHRUTI MP3 & ANDROID TE-IN VOICE FIX === */
(function () {
  var origSpeak121 = speakSmart;
  speakSmart = function (text, defaultLang, btnEl) {
    var key = String(text || "").replace(/\s+/g, " ").trim();
    if (!key) return;
    var hasTe = /[\u0C00-\u0C7F]/.test(key);
    var news = window.LOCAL_DAILY_NEWS || [];

    var hit = news.find(function (it) {
      if (!it) return false;
      var t = String(hasTe ? (it.title_te || it.title || "") : (it.title_en || "")).trim();
      return t && key.toLowerCase().indexOf(t.slice(0, 18).toLowerCase()) !== -1;
    });

    var mp3Rel = hit ? (hasTe ? hit.audioTe : hit.audioEn) : "";
    if (mp3Rel) {
      var cleanUrl = "./" + String(mp3Rel).replace(/^\.?\//, "");
      if (activeSpeakKey === key && yunAudioEl && !yunAudioEl.paused) {
        stopYunMp3();
        stopAllSpeech();
        return;
      }
      stopYunMp3();
      stopAllSpeech();
      activeSpeakKey = key;
      if (btnEl) {
        btnEl.setAttribute("data-listen-btn", "1");
        btnEl.textContent = hasTe ? "ఆపు" : "Stop";
      }
      yunAudioEl = new Audio(cleanUrl);
      yunAudioEl.playbackRate = window.audioPlaybackSpeed114 || 1.0;
      yunAudioEl.onended = function () {
        stopYunMp3();
        stopAllSpeech();
      };
      yunAudioEl.onerror = function () {
        stopYunMp3();
        origSpeak121(text, hasTe ? "te-IN" : "en-IN", btnEl);
      };
      yunAudioEl.play().catch(function () {
        stopYunMp3();
        origSpeak121(text, hasTe ? "te-IN" : "en-IN", btnEl);
      });
      return;
    }

    origSpeak121(text, hasTe ? "te-IN" : (defaultLang || "en-IN"), btnEl);
  };
})();


/* === PART 123: CLEAN MOBILE BUTTON ALIGNMENT === */
(function () {
  if (document.getElementById("ca-mobile-btn-align-style")) return;
  var st = document.createElement("style");
  st.id = "ca-mobile-btn-align-style";
  st.textContent =
    ".header-controls, #extra-filters-bar, #category-filters, .card-top {" +
    "  display: flex;" +
    "  align-items: center;" +
    "  gap: 6px;" +
    "}" +
    ".header-controls {" +
    "  flex-wrap: wrap;" +
    "  justify-content: center;" +
    "}" +
    ".card-top {" +
    "  flex-wrap: wrap;" +
    "  row-gap: 6px;" +
    "}" +
    ".card-top .bookmark-btn {" +
    "  margin: 0 !important;" +
    "  padding: 5px 9px;" +
    "  font-size: 12px;" +
    "  line-height: 1.2;" +
    "  white-space: nowrap;" +
    "}" +
    ".card-top .badge {" +
    "  margin-right: auto;" +
    "  white-space: nowrap;" +
    "}" +
    "@media (max-width: 640px) {" +
    "  #extra-filters-bar, #category-filters {" +
    "    flex-wrap: nowrap !important;" +
    "    overflow-x: auto;" +
    "    -webkit-overflow-scrolling: touch;" +
    "    scrollbar-width: none;" +
    "    padding-bottom: 4px;" +
    "  }" +
    "  #extra-filters-bar::-webkit-scrollbar, #category-filters::-webkit-scrollbar {" +
    "    display: none;" +
    "  }" +
    "  #extra-filters-bar > *, #category-filters > .filter-btn {" +
    "    flex: 0 0 auto;" +
    "    white-space: nowrap;" +
    "    margin-left: 0 !important;" +
    "    font-size: 12px;" +
    "    padding: 6px 10px;" +
    "  }" +
    "  .header-controls .ctrl-btn {" +
    "    font-size: 12px;" +
    "    padding: 5px 8px;" +
    "    white-space: nowrap;" +
    "  }" +
    "  .card-top {" +
    "    display: grid;" +
    "    grid-template-columns: repeat(5, minmax(0, 1fr));" +
    "    gap: 4px;" +
    "    width: 100%;" +
    "  }" +
    "  .card-top .card-seq-num, .card-top .badge, .card-top .exam-tag-pill, .card-top .mp3-ready-pill {" +
    "    grid-column: span 5;" +
    "    justify-self: start;" +
    "    margin: 0;" +
    "  }" +
    "  .card-top .bookmark-btn {" +
    "    width: 100%;" +
    "    text-align: center;" +
    "    padding: 6px 2px;" +
    "    font-size: 11px;" +
    "  }" +
    "}";
  document.head.appendChild(st);
})();


/* === PART 124: NO HORIZONTAL SCROLL ON MOBILE (CLEAN GRID) === */
(function () {
  var old = document.getElementById("ca-no-scroll-grid-style");
  if (old) old.remove();
  var st = document.createElement("style");
  st.id = "ca-no-scroll-grid-style";
  st.textContent =
    "html, body { max-width: 100%; overflow-x: hidden !important; }" +
    "#extra-filters-bar, #category-filters {" +
    "  display: grid !important;" +
    "  grid-template-columns: repeat(auto-fit, minmax(112px, 1fr));" +
    "  gap: 6px !important;" +
    "  overflow-x: visible !important;" +
    "  flex-wrap: wrap !important;" +
    "  width: 100%;" +
    "  box-sizing: border-box;" +
    "}" +
    "#extra-filters-bar > *, #category-filters > .filter-btn {" +
    "  width: 100% !important;" +
    "  min-width: 0 !important;" +
    "  margin: 0 !important;" +
    "  padding: 6px 4px !important;" +
    "  font-size: 12px !important;" +
    "  line-height: 1.25;" +
    "  text-align: center;" +
    "  white-space: normal !important;" +
    "  word-break: break-word;" +
    "  box-sizing: border-box;" +
    "}" +
    "@media (max-width: 640px) {" +
    "  #extra-filters-bar, #category-filters {" +
    "    grid-template-columns: repeat(3, minmax(0, 1fr)) !important;" +
    "    gap: 5px !important;" +
    "    overflow-x: visible !important;" +
    "  }" +
    "  #extra-filters-bar > *, #category-filters > .filter-btn {" +
    "    font-size: 11px !important;" +
    "    padding: 6px 3px !important;" +
    "  }" +
    "}";
  document.head.appendChild(st);
})();


/* === PART 125: DEDUPLICATE ONLY EXACT SAME LINK/ID & FIT SHARE BUTTON === */
(function () {
  var origGetAll125 = getAllNews;
  getAllNews = function () {
    var rows = origGetAll125();
    var seenUnique = {};
    return rows.filter(function (it) {
      if (!it) return false;
      var tKey = String(it.title || "")
        .replace(/[\u200B-\u200D\uFEFF\s]+/g, " ")
        .trim()
        .toLowerCase();
      var uniquePart = String(it.link || it.id || "").trim().toLowerCase();
      var key = uniquePart ? (tKey + "|" + uniquePart) : tKey;

      if (key && seenUnique[key]) return false;
      if (key) seenUnique[key] = true;
      return true;
    });
  };

  var oldSt = document.getElementById("ca-fit-share-style");
  if (oldSt) oldSt.remove();
  var st = document.createElement("style");
  st.id = "ca-fit-share-style";
  st.textContent =
    "article.card { overflow: hidden; box-sizing: border-box; }" +
    "article.card .card-top { max-width: 100%; box-sizing: border-box; flex-wrap: wrap !important; }";
  document.head.appendChild(st);

  if (activeTab === "news" || activeTab === "bookmarks") {
    renderFilters();
    renderNews();
  } else if (activeTab === "quiz") {
    renderQuiz();
  }
})();


/* === PART 126: MOBILE VIEWPORT, UNIFORM BUTTON HEIGHT & ZERO-CAT GUARD === */
(function () {
  var vp = document.querySelector('meta[name="viewport"]');
  if (!vp) {
    vp = document.createElement("meta");
    vp.name = "viewport";
    document.head.appendChild(vp);
  }
  vp.content = "width=device-width, initial-scale=1, maximum-scale=1, viewport-fit=cover";

  var origGetAll126 = getAllNews;
  getAllNews = function () {
    var rows = origGetAll126();
    var hasNat = rows.some(function (r) { return r && r.category === "జాతీయం"; });
    var hasIntl = rows.some(function (r) { return r && r.category === "అంతర్జాతీయం"; });
    var todayIso = getDateStrings(0)[0];

    if (!hasNat) {
      rows.push({
        id: "guard-nat-1",
        category: "జాతీయం",
        title: "16th Finance Commission Recommendations and Centre-State Tax Devolution",
        summary: "Source: PIB",
        source: "PIB",
        date: todayIso,
        link: "",
        examQ: "భారత రాజ్యాంగంలో ఆర్థిక సంఘం ఏర్పాటు ఏ ఆర్టికల్ కింద జరుగుతుంది?",
        examA: "ఆర్టికల్ 280",
        examQEn: "Under which Article of the Constitution is the Finance Commission constituted?",
        examAEn: "Article 280"
      });
    }
    if (!hasIntl) {
      rows.push({
        id: "guard-intl-1",
        category: "అంతర్జాతీయం",
        title: "Kenya Declares End of Ebola Bundibugyo Outbreak After 42 Days",
        summary: "Source: The Hindu",
        source: "The Hindu",
        date: todayIso,
        link: "",
        examQ: "42 రోజుల పాటు కొత్త కేసులు లేకపోవడంతో ఎబోలా బుండిబుగ్యో వ్యాప్తి ముగిసినట్లు ప్రకటించిన దేశం ఏది?",
        examA: "కెన్యా (Kenya)",
        examQEn: "Which country declared the end of its Ebola Bundibugyo outbreak after 42 case-free days?",
        examAEn: "Kenya"
      });
    }
    return rows;
  };

  var oldSt = document.getElementById("ca-mobile-polish-126");
  if (oldSt) oldSt.remove();
  var st = document.createElement("style");
  st.id = "ca-mobile-polish-126";
  st.textContent =
    "#extra-filters-bar > *, #category-filters > .filter-btn {" +
    "  min-height: 36px !important;" +
    "  display: inline-flex !important;" +
    "  align-items: center !important;" +
    "  justify-content: center !important;" +
    "  border-radius: 10px !important;" +
    "}" +
    "@media (max-width: 640px) {" +
    "  body { padding: 8px !important; margin: 0 !important; }" +
    "  header { padding: 12px 10px !important; border-radius: 12px !important; }" +
    "  header h1 { font-size: 18px !important; }" +
    "  header p { font-size: 11px !important; }" +
    "  #extra-filters-bar, #category-filters {" +
    "    grid-template-columns: repeat(2, minmax(0, 1fr)) !important;" +
    "    gap: 6px !important;" +
    "  }" +
    "  #extra-filters-bar > *, #category-filters > .filter-btn {" +
    "    font-size: 12px !important;" +
    "    padding: 6px 8px !important;" +
    "    white-space: nowrap !important;" +
    "    overflow: hidden !important;" +
    "    text-overflow: ellipsis !important;" +
    "  }" +
    "}";
  document.head.appendChild(st);

  if (activeTab === "news" || activeTab === "bookmarks") {
    renderFilters();
    renderNews();
  } else if (activeTab === "quiz") {
    renderQuiz();
  }
})();



/* === PART 127: EXACT SCREENSHOT 7-COLUMN LAYOUT ON MOBILE === */
(function () {
  var vp = document.querySelector('meta[name="viewport"]');
  if (!vp) {
    vp = document.createElement("meta");
    vp.name = "viewport";
    document.head.appendChild(vp);
  }
  vp.content = "width=1024, initial-scale=0.38, minimum-scale=0.25, maximum-scale=3.0, user-scalable=yes";

  var oldSt = document.getElementById("ca-exact-screenshot-127");
  if (oldSt) oldSt.remove();
  var st = document.createElement("style");
  st.id = "ca-exact-screenshot-127";
  st.textContent =
    "html, body { min-width: 980px !important; width: 100% !important; overflow-x: hidden !important; box-sizing: border-box !important; }" +
    ".header-controls {" +
    "  display: flex !important;" +
    "  flex-wrap: nowrap !important;" +
    "  justify-content: center !important;" +
    "  align-items: center !important;" +
    "  gap: 6px !important;" +
    "}" +
    "#extra-filters-bar, #category-filters {" +
    "  display: grid !important;" +
    "  grid-template-columns: repeat(7, minmax(0, 1fr)) !important;" +
    "  gap: 8px !important;" +
    "  overflow-x: visible !important;" +
    "  width: 100% !important;" +
    "}" +
    "#extra-filters-bar > *, #category-filters > .filter-btn {" +
    "  width: 100% !important;" +
    "  min-width: 0 !important;" +
    "  min-height: 36px !important;" +
    "  margin: 0 !important;" +
    "  padding: 5px 6px !important;" +
    "  font-size: 12px !important;" +
    "  line-height: 1.2 !important;" +
    "  border-radius: 999px !important;" +
    "  white-space: normal !important;" +
    "  display: inline-flex !important;" +
    "  align-items: center !important;" +
    "  justify-content: center !important;" +
    "  text-align: center !important;" +
    "}" +
    "article.card .card-top {" +
    "  display: flex !important;" +
    "  flex-wrap: nowrap !important;" +
    "  align-items: center !important;" +
    "  gap: 6px !important;" +
    "}" +
    "article.card .card-top .exam-tag-pill {" +
    "  margin-left: auto !important;" +
    "  margin-right: 4px !important;" +
    "  white-space: nowrap !important;" +
    "}" +
    "article.card .card-top .bookmark-btn {" +
    "  width: auto !important;" +
    "  margin: 0 !important;" +
    "  padding: 5px 10px !important;" +
    "  font-size: 12px !important;" +
    "  white-space: nowrap !important;" +
    "}";
  document.head.appendChild(st);
})();

/* === PART 128: PREVENT RIGHT-EDGE CLIPPING ON 7-COLUMN GRID === */
(function () {
  var oldSt = document.getElementById("ca-exact-screenshot-127");
  if (oldSt) oldSt.remove();

  var prev = document.getElementById("ca-fix-right-clip-128");
  if (prev) prev.remove();

  var st = document.createElement("style");
  st.id = "ca-fix-right-clip-128";
  st.textContent =
    "*, *::before, *::after { box-sizing: border-box !important; }" +
    "html, body { min-width: 0 !important; width: 100% !important; max-width: 100% !important; margin: 0 !important; overflow-x: hidden !important; }" +
    "main, .container, #news-section, #quiz-section { width: 100% !important; max-width: 100% !important; padding-left: 10px !important; padding-right: 10px !important; }" +
    "#extra-filters-bar, #category-filters {" +
    "  display: grid !important;" +
    "  grid-template-columns: repeat(7, minmax(0, 1fr)) !important;" +
    "  gap: 6px !important;" +
    "  width: 100% !important;" +
    "}" +
    "#extra-filters-bar > *, #category-filters > .filter-btn {" +
    "  width: 100% !important;" +
    "  min-width: 0 !important;" +
    "  min-height: 36px !important;" +
    "  margin: 0 !important;" +
    "  padding: 4px 4px !important;" +
    "  font-size: 11.5px !important;" +
    "  line-height: 1.2 !important;" +
    "  border-radius: 999px !important;" +
    "  white-space: normal !important;" +
    "  word-break: break-word !important;" +
    "  display: inline-flex !important;" +
    "  align-items: center !important;" +
    "  justify-content: center !important;" +
    "  text-align: center !important;" +
    "}" +
    "article.card { width: 100% !important; max-width: 100% !important; }" +
    "article.card .card-top {" +
    "  display: flex !important;" +
    "  flex-wrap: wrap !important;" +
    "  align-items: center !important;" +
    "  gap: 5px !important;" +
    "  width: 100% !important;" +
    "}" +
    "article.card .card-top .exam-tag-pill { margin-left: auto !important; }" +
    "article.card .card-top .bookmark-btn {" +
    "  width: auto !important;" +
    "  margin: 0 !important;" +
    "  padding: 4px 8px !important;" +
    "  font-size: 11.5px !important;" +
    "  white-space: nowrap !important;" +
    "}";
  document.head.appendChild(st);
})();


/* === PART 129: KEEP 7-COL ON DESKTOP, FIT CLEANLY ON PHONE SCREEN === */
(function () {
  var vp = document.querySelector('meta[name="viewport"]');
  if (!vp) {
    vp = document.createElement("meta");
    vp.name = "viewport";
    document.head.appendChild(vp);
  }
  vp.content = "width=device-width, initial-scale=1.0, viewport-fit=cover";

  var prev = document.getElementById("ca-responsive-fit-129");
  if (prev) prev.remove();

  var st = document.createElement("style");
  st.id = "ca-responsive-fit-129";
  st.textContent =
    "@media (max-width: 640px) {" +
    "  html, body { width: 100% !important; max-width: 100% !important; margin: 0 !important; padding: 6px !important; overflow-x: hidden !important; }" +
    "  header { padding: 10px 8px !important; }" +
    "  header h1 { font-size: 17px !important; line-height: 1.3 !important; }" +
    "  .header-controls {" +
    "    display: flex !important;" +
    "    flex-wrap: wrap !important;" +
    "    justify-content: center !important;" +
    "    gap: 5px !important;" +
    "  }" +
    "  .header-controls .ctrl-btn {" +
    "    font-size: 11px !important;" +
    "    padding: 5px 8px !important;" +
    "    min-height: 30px !important;" +
    "  }" +
    "  #extra-filters-bar, #category-filters {" +
    "    display: grid !important;" +
    "    grid-template-columns: repeat(3, minmax(0, 1fr)) !important;" +
    "    gap: 5px !important;" +
    "    width: 100% !important;" +
    "  }" +
    "  #extra-filters-bar > *, #category-filters > .filter-btn {" +
    "    width: 100% !important;" +
    "    min-width: 0 !important;" +
    "    min-height: 36px !important;" +
    "    padding: 4px 4px !important;" +
    "    font-size: 11px !important;" +
    "    line-height: 1.2 !important;" +
    "    white-space: normal !important;" +
    "    word-break: break-word !important;" +
    "  }" +
    "  article.card .card-top {" +
    "    display: grid !important;" +
    "    grid-template-columns: repeat(5, minmax(0, 1fr)) !important;" +
    "    gap: 4px !important;" +
    "    width: 100% !important;" +
    "  }" +
    "  article.card .card-top .card-seq-num," +
    "  article.card .card-top .badge," +
    "  article.card .card-top .exam-tag-pill," +
    "  article.card .card-top .mp3-ready-pill {" +
    "    grid-column: 1 / -1 !important;" +
    "    justify-self: start !important;" +
    "    margin: 0 !important;" +
    "  }" +
    "  article.card .card-top .bookmark-btn {" +
    "    width: 100% !important;" +
    "    padding: 6px 2px !important;" +
    "    font-size: 11px !important;" +
    "    text-align: center !important;" +
    "  }" +
    "}";
  document.head.appendChild(st);
})();


/* === PART 132: AUTO-DETECT AUDIO-MAP & FORCE ANDROID GOOGLE TE-IN === */
(function () {
  function scanAnyAudioMap(textKey, hasTe) {
    var wantPrefix = hasTe ? "te_" : "en_";
    var needle = textKey.replace(/[^\u0C00-\u0C7Fa-zA-Z0-9]/g, "").toLowerCase().slice(0, 16);
    var names = Object.keys(window);
    for (var n = 0; n < names.length; n++) {
      var obj;
      try { obj = window[names[n]]; } catch (e) { continue; }
      if (!obj || typeof obj !== "object" || Array.isArray(obj)) continue;
      if (names[n] === "LOCAL_DAILY_NEWS" || names[n] === "LOCAL_DAILY_QUIZ") continue;
      var ks = Object.keys(obj);
      if (!ks.length || ks.length > 5000) continue;
      for (var i = 0; i < ks.length; i++) {
        var v = obj[ks[i]];
        if (typeof v !== "string" || v.indexOf(".mp3") === -1) continue;
        var normK = String(ks[i]).replace(/[^\u0C00-\u0C7Fa-zA-Z0-9]/g, "").toLowerCase();
        if (needle && normK.indexOf(needle) !== -1 && v.toLowerCase().indexOf(wantPrefix) !== -1) {
          return "./" + v.replace(/^\.?\//, "");
        }
      }
    }
    return "";
  }

  function pickAndroidVoice(hasTe) {
    if (!window.speechSynthesis) return null;
    var list = window.speechSynthesis.getVoices() || [];
    var target = hasTe ? "te" : "en";
    var matches = list.filter(function (v) {
      var l = String(v.lang || "").toLowerCase().replace("_", "-");
      return l === (hasTe ? "te-in" : "en-in") || l.indexOf(target + "-") === 0;
    });
    if (!matches.length) return null;
    return (
      matches.find(function (v) { return /shruti|neerja|google/i.test(v.name) && !/male|mohan|ravi|prabhat/i.test(v.name); }) ||
      matches.find(function (v) { return !/male|mohan|ravi|prabhat/i.test(v.name); }) ||
      matches[0]
    );
  }

  speakSmart = function (text, defaultLang, btnEl) {
    var key = String(text || "").replace(/\s+/g, " ").trim();
    if (!key) return;
    var hasTe = /[\u0C00-\u0C7F]/.test(key);
    if (btnEl) btnEl.setAttribute("data-listen-btn", "1");

    if (activeSpeakKey === key && ((yunAudioEl && !yunAudioEl.paused) || (window.speechSynthesis && window.speechSynthesis.speaking))) {
      stopYunMp3();
      stopAllSpeech();
      return;
    }

    stopYunMp3();
    stopAllSpeech();

    var mp3 = scanAnyAudioMap(key, hasTe);
    function fallbackSpeech() {
      if (!window.speechSynthesis) return;
      activeSpeakKey = key;
      if (btnEl) btnEl.textContent = hasTe ? "ఆపు" : "Stop";
      var v = pickAndroidVoice(hasTe);
      var chunks = breakLongChunks([{ lang: hasTe ? "te-IN" : "en-IN", text: formatEnglishNumbersForSpeech(key) }], 140);
      var idx = 0;
      function next() {
        if (activeSpeakKey !== key) return;
        if (idx >= chunks.length) { stopAllSpeech(); return; }
        var u = new SpeechSynthesisUtterance(chunks[idx++].text);
        u.lang = hasTe ? "te-IN" : "en-IN";
        if (v) u.voice = v;
        u.rate = hasTe ? 0.92 : 0.98;
        u.onend = next;
        u.onerror = stopAllSpeech;
        window.speechSynthesis.speak(u);
      }
      next();
    }

    if (mp3) {
      activeSpeakKey = key;
      if (btnEl) btnEl.textContent = hasTe ? "ఆపు" : "Stop";
      yunAudioEl = new Audio(mp3);
      yunAudioEl.playbackRate = window.audioPlaybackSpeed114 || 1.0;
      yunAudioEl.onended = function () { stopYunMp3(); stopAllSpeech(); };
      yunAudioEl.onerror = function () { stopYunMp3(); fallbackSpeech(); };
      yunAudioEl.play().catch(function () { stopYunMp3(); fallbackSpeech(); });
      return;
    }
    fallbackSpeech();
  };
})();

/* === PART 133: FIX PAPER SELECT TEXT CLIP & TRAILING DASH ON RENDER === */
(function () {
  var old = document.getElementById("ca-fix-select-133");
  if (old) old.remove();
  var st = document.createElement("style");
  st.id = "ca-fix-select-133";
  st.textContent =
    "#paper-filter-select {" +
    "  display: block !important;" +
    "  white-space: nowrap !important;" +
    "  line-height: 1.4 !important;" +
    "  height: 38px !important;" +
    "  padding: 0 22px 0 8px !important;" +
    "  overflow: hidden !important;" +
    "  text-overflow: ellipsis !important;" +
    "}";
  document.head.appendChild(st);

  var origRender133 = renderNews;
  renderNews = function () {
    origRender133();
    document.querySelectorAll("#news-list .card-qa-box > div:first-child").forEach(function (el) {
      var raw = String(el.textContent || "").replace(/[\u200B-\u200D\uFEFF\s]+$/g, "");
      if (/[—–\-:]$/.test(raw)) {
        var clean = raw.replace(/[\s—–\-:]+$/g, "");
        el.textContent = clean + (appLang === "en"
          ? ": What is the key exam point?"
          : ": పరీక్షా దృష్ట్యా ముఖ్య అంశం ఏది?");
      }
    });
  };

  if (activeTab === "news" || activeTab === "bookmarks") {
    renderFilters();
    renderNews();
  }
})();



/* === PART 135: KEEP SPORTS CATEGORY POPULATED === */
(function () {
  var origGetAll135 = getAllNews;
  getAllNews = function () {
    var rows = origGetAll135();
    var hasSports = rows.some(function (r) { return r && r.category === "క్రీడలు"; });
    if (!hasSports) {
      rows.push({
        id: "guard-sports-1",
        category: "క్రీడలు",
        title: "Maharashtra Wins Overall Trophy at 8th Khelo India Youth Games in Hyderabad",
        summary: "Source: PIB",
        source: "PIB",
        date: getDateStrings(0)[0],
        link: "",
        examQ: "హైదరాబాద్‌లో జరిగిన 8వ ఖేలో ఇండియా యూత్ గేమ్స్‌లో ఓవరాల్ ట్రోఫీ గెలుచుకున్న రాష్ట్రం ఏది?",
        examA: "మహారాష్ట్ర (హర్యానా రన్నరప్)",
        examQEn: "Which state won the overall trophy at the 8th Khelo India Youth Games in Hyderabad?",
        examAEn: "Maharashtra (Haryana runner-up)"
      });
    }
    return rows;
  };
  if (activeTab === "news" || activeTab === "bookmarks") {
    renderFilters();
    renderNews();
  }
})();


/* === PART 138: TRUE MOBILE APP FRAME (430px) & ALL 11 CATEGORIES === */
(function () {
  var vp = document.querySelector('meta[name="viewport"]');
  if (!vp) {
    vp = document.createElement("meta");
    vp.name = "viewport";
    document.head.appendChild(vp);
  }
  vp.content = "width=device-width, initial-scale=1.0, maximum-scale=1.0, viewport-fit=cover";

  var origGetAll138 = getAllNews;
  getAllNews = function () {
    var rows = origGetAll138();
    var today = getDateStrings(0)[0];
    var defaults = [
      {
        id: "guard-ts-138",
        category: "తెలంగాణ",
        title: "ట్రిపుల్ ఆర్ (RRR) మరియు హైదరాబాద్ మెట్రో ఫేజ్–2 ప్రాజెక్టులు",
        summary: "Source: Sakshi",
        source: "Sakshi",
        date: today,
        link: "",
        examQ: "పట్టణ మెట్రో రైలు ప్రాజెక్టులు ఏ కేంద్ర చట్టాల పరిధిలో పనిచేస్తాయి?",
        examA: "మెట్రో రైల్వేస్ (నిర్మాణ పనులు) చట్టం, 1978 మరియు కార్యకలాపాలు & నిర్వహణ చట్టం, 2002",
        examQEn: "Which central Acts govern urban metro rail construction and operations in India?",
        examAEn: "Metro Railways (Construction of Works) Act, 1978 and Operation and Maintenance Act, 2002"
      },
      {
        id: "guard-env-138",
        category: "పర్యావరణం & భౌగోళికం",
        title: "Tiger Conservation and Project Tiger Review in India",
        summary: "Source: The Hindu",
        source: "The Hindu",
        date: today,
        link: "",
        examQ: "పులుల సంరక్షణ కోసం ప్రాజెక్ట్ టైగర్ ఏ సంవత్సరంలో, ఏ పార్కులో ప్రారంభమైంది?",
        examA: "1973లో జిమ్ కార్బెట్ జాతీయ ఉద్యానవనంలో",
        examQEn: "In which year and park was Project Tiger launched in India?",
        examAEn: "1973 at Jim Corbett National Park"
      },
            {
        id: "guard-pol-138",
        category: "రాజ్యాంగం & పాలన",
        title: "Writ Jurisdiction of State High Courts Under Article 226",
        summary: appLang === "en" ? "Source: Live Law" : "మూలం: Live Law",
        source: "Live Law",
        date: today,
        link: "",
        examQ: "భారత రాజ్యాంగంలోని ఏ ఆర్టికల్ కింద రాష్ట్ర హైకోర్టులకు రిట్‌లు జారీ చేసే అధికారం ఉంటుంది?",
        examA: "ఆర్టికల్ 226",
        examQEn: "Under which Article of the Constitution do High Courts issue writs?",
        examAEn: "Article 226"
      },
      {
        id: "guard-awards-138",
        category: "అవార్డులు",
        title: "భారతదేశ పౌర పురస్కారాలు — పద్మశ్రీ అవార్డులు",
        summary: appLang === "en" ? "Source: PIB" : "మూలం: PIB",
        source: "PIB",
        date: today,
        link: "",
        examQ: "భారతదేశ నాలుగో అత్యున్నత పౌర పురస్కారమైన పద్మశ్రీ అవార్డులను ఏ సంవత్సరంలో ప్రారంభించారు?",
        examA: "1954",
        examQEn: "In which year were the Padma Shri awards instituted?",
        examAEn: "1954"
      }
    ];

    defaults.forEach(function (d) {
      if (!rows.some(function (r) { return r && r.category === d.category; })) {
        rows.push(d);
      }
    });
    return rows;
  };

  var old = document.getElementById("ca-mobile-app-shell-138");
  if (old) old.remove();
  var st = document.createElement("style");
  st.id = "ca-mobile-app-shell-138";
  st.textContent =
    "html { background: #e2e8f0 !important; }" +
    "body {" +
    "  width: 100% !important;" +
    "  max-width: 430px !important;" +
    "  min-height: 100vh !important;" +
    "  margin: 0 auto !important;" +
    "  padding: 10px 10px 72px !important;" +
    "  background: #f8fafc !important;" +
    "  box-shadow: 0 0 24px rgba(15, 23, 42, 0.14) !important;" +
    "  overflow-x: hidden !important;" +
    "}" +
    "body.dark { background: #0f172a !important; }" +
    "header { border-radius: 16px !important; padding: 14px 10px !important; }" +
    "header h1 { font-size: 19px !important; line-height: 1.3 !important; }" +
    "header p { font-size: 11.5px !important; }" +
    ".header-controls {" +
    "  display: flex !important;" +
    "  flex-wrap: wrap !important;" +
    "  justify-content: center !important;" +
    "  gap: 5px !important;" +
    "}" +
    ".header-controls .ctrl-btn {" +
    "  font-size: 11px !important;" +
    "  padding: 5px 8px !important;" +
    "  border-radius: 999px !important;" +
    "}" +
    "main, .container, #news-section, #quiz-section {" +
    "  width: 100% !important;" +
    "  max-width: 100% !important;" +
    "  padding-left: 0 !important;" +
    "  padding-right: 0 !important;" +
    "}" +
    "#extra-filters-bar, #category-filters {" +
    "  display: grid !important;" +
    "  grid-template-columns: repeat(3, minmax(0, 1fr)) !important;" +
    "  gap: 6px !important;" +
    "  width: 100% !important;" +
    "}" +
    "#extra-filters-bar > *, #category-filters > .filter-btn {" +
    "  width: 100% !important;" +
    "  min-width: 0 !important;" +
    "  min-height: 36px !important;" +
    "  padding: 5px 4px !important;" +
    "  font-size: 11.5px !important;" +
    "  line-height: 1.2 !important;" +
    "  border-radius: 12px !important;" +
    "  white-space: normal !important;" +
    "  word-break: break-word !important;" +
    "}" +
    "#paper-filter-select {" +
    "  display: block !important;" +
    "  white-space: nowrap !important;" +
    "  padding: 0 18px 0 6px !important;" +
    "}" +
    "article.card {" +
    "  border-radius: 14px !important;" +
    "  padding: 12px !important;" +
    "  margin-bottom: 10px !important;" +
    "}" +
    "article.card .card-top {" +
    "  display: grid !important;" +
    "  grid-template-columns: repeat(5, minmax(0, 1fr)) !important;" +
    "  gap: 4px !important;" +
    "  width: 100% !important;" +
    "}" +
    "article.card .card-top .card-seq-num," +
    "article.card .card-top .badge," +
    "article.card .card-top .exam-tag-pill," +
    "article.card .card-top .mp3-ready-pill {" +
    "  grid-column: 1 / -1 !important;" +
    "  justify-self: start !important;" +
    "  margin: 0 !important;" +
    "}" +
    "article.card .card-top .bookmark-btn {" +
    "  width: 100% !important;" +
    "  padding: 6px 2px !important;" +
    "  font-size: 11px !important;" +
    "  text-align: center !important;" +
    "}";
  document.head.appendChild(st);

  if (activeTab === "news" || activeTab === "bookmarks") {
    renderFilters();
    renderNews();
  }
})();

/* === PART 139A: AUDIO BAR, STATUS BANNER & VOICE LOADER === */
window.CA_AUDIO_139 = (function () {
  var bar = document.getElementById("ca-mp3-bar-139");
  if (!bar) {
    bar = document.createElement("audio");
    bar.id = "ca-mp3-bar-139";
    bar.controls = true;
    bar.preload = "none";
    bar.setAttribute("playsinline", "");
    bar.setAttribute("webkit-playsinline", "");
    bar.style.cssText =
      "position:fixed;left:8px;right:8px;bottom:8px;width:calc(100% - 16px);" +
      "z-index:3000;display:none;background:#fff;border-radius:10px;" +
      "box-shadow:0 4px 16px rgba(0,0,0,0.22);";
    document.body.appendChild(bar);
  }

  var tip = document.getElementById("tts-debug-banner");
  if (!tip) {
    tip = document.createElement("div");
    tip.id = "tts-debug-banner";
    tip.style.cssText =
      "position:fixed;left:8px;right:8px;bottom:56px;z-index:4000;" +
      "background:#0f172a;color:#f8fafc;padding:8px 10px;border-radius:8px;" +
      "font-size:12px;display:none;";
    document.body.appendChild(tip);
  }

  var state = {
    bar: bar,
    tip: tip,
    activeBtn: null,
    activeSessionId: 0,
    cachedVoices: [],
    keepAliveTimer: null,
    playbackRateValue: 1.0,
    radioRunning: false,
    onMediaStart: null
  };

  state.showStatus = function (msg) {
    state.tip.textContent = String(msg || "");
    state.tip.style.display = "block";
    clearTimeout(state.tip._t);
    state.tip._t = setTimeout(function () {
      state.tip.style.display = "none";
    }, 6000);
  };

  try {
    var savedRate = parseFloat(localStorage.getItem("te_ca_audio_rate") || "1");
    if (!isNaN(savedRate) && savedRate >= 0.75 && savedRate <= 1.75) {
      state.playbackRateValue = savedRate;
    }
  } catch (e) {}

  state.loadVoices = function () {
    if (!window.speechSynthesis) return [];
    try {
      var list = window.speechSynthesis.getVoices() || [];
      if (list.length) state.cachedVoices = list;
    } catch (e) {}
    return state.cachedVoices;
  };

  if (window.speechSynthesis) {
    state.loadVoices();
    if (typeof window.speechSynthesis.addEventListener === "function") {
      window.speechSynthesis.addEventListener("voiceschanged", state.loadVoices);
    } else {
      window.speechSynthesis.onvoiceschanged = state.loadVoices;
    }
  }

  return state;
})();


/* === PART 139B: TEXT CLEANER, URL RESOLVER & CHUNK SPLITTER === */
(function () {
  var state = window.CA_AUDIO_139;
  if (!state) return;

  state.norm = function (s) {
    return String(s || "")
      .replace(/^(?:TGPSC|APPSC|UPSC|SI|DSC|SSC|RRB|ISRO)(?:\s*\/\s*(?:TGPSC|APPSC|UPSC|SI|DSC|SSC|RRB|ISRO))*\s*Bit\s*:\s*/i, "")
      .replace(/^[A-Za-z][A-Za-z0-9\s:&'-]{1,28}\s*\|\s*/, "")
      .replace(/\s+/g, " ")
      .trim()
      .toLowerCase();
  };

  state.resolveAudioUrl = function (raw) {
    var s = String(raw || "").trim();
    if (!s) return "";
    if (/^(https?:|data:|blob:|file:|content:)/i.test(s)) return s;
    return "./" + s.replace(/^\.?\//, "");
  };

  state.cleanSpeechText = function (text) {
    return String(text || "")
      .replace(/[•\t]+/g, " ")
      .replace(/(ఫేజ్|Phase)\s*[–—-]\s*(\d+)/gi, "$1 $2")
      .replace(/([^\s\d])\s*[–—-]\s*(\d+)/g, "$1 $2")
      .replace(/\bArticle\s+226\b/gi, "Article two twenty-six")
      .replace(/\bNH-65\b/gi, "N H sixty-five")
      .replace(/\bTGPSC\b/g, "T G P S C")
      .replace(/\bAPPSC\b/g, "A P P S C")
      .replace(/\bUPSC\b/g, "U P S C")
      .replace(/\bISRO\b/g, "I S R O")
      .replace(/\bDRDO\b/g, "D R D O")
      .replace(/\bRBI\b/g, "R B I")
      .replace(/\s+/g, " ")
      .trim();
  };

  state.splitChunks = function (text, maxLen) {
    var limit = maxLen || 145;
    var clean = state.cleanSpeechText(text);
    var out = [];
    while (clean.length > limit) {
      var cut = clean.lastIndexOf(" ", limit);
      if (cut < 35) cut = limit;
      out.push(clean.slice(0, cut).trim());
      clean = clean.slice(cut).trim();
    }
    if (clean) out.push(clean);
    return out;
  };
})();


/* === PART 139C: KEEP-ALIVE & CLEAN STOP ALL === */
(function () {
  var state = window.CA_AUDIO_139;
  if (!state) return;

  state.clearKeepAlive = function () {
    if (state.keepAliveTimer) {
      clearInterval(state.keepAliveTimer);
      state.keepAliveTimer = null;
    }
  };

  state.startKeepAlive = function (sessionId) {
    state.clearKeepAlive();
    state.keepAliveTimer = setInterval(function () {
      if (
        sessionId !== state.activeSessionId ||
        !window.speechSynthesis ||
        !window.speechSynthesis.speaking
      ) {
        state.clearKeepAlive();
        return;
      }
      try {
        if (!window.speechSynthesis.paused) {
          window.speechSynthesis.pause();
          window.speechSynthesis.resume();
        }
      } catch (e) {}
    }, 9000);
  };

  state.resetButtons = function () {
    var idleText =
      typeof appLang !== "undefined" && appLang === "en" ? "Listen" : "వినండి";
    document.querySelectorAll("button[data-listen-btn='1']").forEach(function (b) {
      b.textContent = idleText;
      b.classList.remove("is-speaking-144");
    });
    document
      .querySelectorAll("article.card.is-playing-card-144, .card.is-playing-card-144")
      .forEach(function (c) {
        c.classList.remove("is-playing-card-144");
      });
    state.activeBtn = null;
  };

  state.stopAll = function () {
    state.activeSessionId++;
    state.clearKeepAlive();
    try {
      state.bar.onended = null;
      state.bar.onerror = null;
      state.bar.pause();
      state.bar.currentTime = 0;
    } catch (e) {}
    state.bar.style.display = "none";
    try {
      if (window.AndroidTTS && typeof window.AndroidTTS.stop === "function") {
        window.AndroidTTS.stop();
      }
    } catch (e) {}
    try {
      if (
        window.webkit &&
        window.webkit.messageHandlers &&
        window.webkit.messageHandlers.iOSTTS
      ) {
        window.webkit.messageHandlers.iOSTTS.postMessage({ action: "stop" });
      }
    } catch (e) {}
    try {
      if (
        window.Capacitor &&
        window.Capacitor.Plugins &&
        window.Capacitor.Plugins.TextToSpeech &&
        typeof window.Capacitor.Plugins.TextToSpeech.stop === "function"
      ) {
        window.Capacitor.Plugins.TextToSpeech.stop();
      }
    } catch (e) {}
    try {
      if (window.speechSynthesis) window.speechSynthesis.cancel();
    } catch (e) {}
    state.resetButtons();
  };
})();


/* === PART 139D: ITEM MATCHER & MOBILE VOICE PICKER === */
(function () {
  var state = window.CA_AUDIO_139;
  if (!state) return;

  state.findExactItem = function (cardTitle, hasTe) {
    var rows = Array.isArray(window.LOCAL_DAILY_NEWS) ? window.LOCAL_DAILY_NEWS : [];
    var target = state.norm(cardTitle);
    if (!target) return null;
    for (var i = 0; i < rows.length; i++) {
      var it = rows[i];
      if (!it) continue;
      var c1 = state.norm(hasTe ? (it.title_te || it.title) : (it.title_en || it.title));
      var c2 = state.norm(it.title);
      if (
        (c1 && (c1 === target || c1.indexOf(target.slice(0, 16)) !== -1)) ||
        (c2 && c2 === target)
      ) {
        return it;
      }
    }
    return null;
  };

  state.pickMobileVoice = function (hasTe) {
    state.loadVoices();
    var voices = state.cachedVoices.length
      ? state.cachedVoices
      : window.speechSynthesis
      ? window.speechSynthesis.getVoices() || []
      : [];
    if (!voices.length) return null;
    var prefix = hasTe ? "te" : "en";
    var matches = voices.filter(function (v) {
      var l = String(v.lang || "").toLowerCase().replace(/_/g, "-");
      return l === (hasTe ? "te-in" : "en-in") || l.indexOf(prefix + "-") === 0 || l === prefix;
    });
    if (!matches.length) return null;
    return (
      matches.find(function (v) {
        return (
          /shruti|neerja|samantha|google|lekha|chitra|padma|kalpana/i.test(v.name) &&
          !/male|mohan|ravi|prabhat|rishi/i.test(v.name)
        );
      }) ||
      matches.find(function (v) {
        return !/male|mohan|ravi|prabhat|rishi/i.test(v.name);
      }) ||
      matches[0]
    );
  };
})();

/* === PART 139E: SYNCHRONOUS USER-GESTURE WEB SPEECH === */
(function () {
  var state = window.CA_AUDIO_139;
  if (!state) return;

  state.playWebSpeech = function (fullText, hasTe, sessionId, onDoneCallback) {
    var synth = window.speechSynthesis;
    var vs = synth ? (synth.getVoices() || []) : [];
    var teCount = vs.filter(function (v) {
      return String(v.lang || "").toLowerCase().replace(/_/g, "-").indexOf("te") === 0;
    }).length;

    state.showStatus(
      "Mode: TTS | Voices: " + vs.length +
      " | te-IN: " + teCount +
      " | speechSynthesis: " + (synth ? "YES" : "NO")
    );

    if (!synth) {
      if (sessionId === state.activeSessionId) state.stopAll();
      return;
    }

    var parts = state.splitChunks(fullText, 140);
    if (!parts.length) {
      if (sessionId === state.activeSessionId) state.stopAll();
      return;
    }

    var chosen = state.pickMobileVoice(hasTe);
    var idx = 0;
    state.startKeepAlive(sessionId);

    function speakNext() {
      if (sessionId !== state.activeSessionId || !state.activeBtn) return;
      if (idx >= parts.length) {
        if (typeof onDoneCallback === "function") onDoneCallback();
        else state.stopAll();
        return;
      }
      var u = new SpeechSynthesisUtterance(parts[idx++]);
      u.lang = chosen ? String(chosen.lang).replace(/_/g, "-") : (hasTe ? "te-IN" : "en-IN");
      u.rate = (hasTe ? 0.92 : 0.98) * state.playbackRateValue;
      u.pitch = 1.02;
      u.volume = 1.0;
      if (chosen) u.voice = chosen;
      u.onend = speakNext;
      u.onerror = function () {
        if (sessionId === state.activeSessionId) state.stopAll();
      };
      try {
        if (synth.paused) synth.resume();
      } catch (e) {}
      synth.speak(u);
    }

    speakNext();
  };
})();


/* === PART 139F: FALLBACK CHAIN & UNIVERSAL PLAYBACK STARTER === */
(function () {
  var state = window.CA_AUDIO_139;
  if (!state) return;

  state.playFallbackChain = function (fullText, hasTe, sessionId, onDoneCallback) {
    var langTag = hasTe ? "te-IN" : "en-IN";

    if (window.AndroidTTS && typeof window.AndroidTTS.speak === "function") {
      try {
        state.showStatus("Mode: AndroidTTS");
        window.AndroidTTS.speak(fullText, langTag);
        return;
      } catch (e) {}
    }

    if (
      window.webkit &&
      window.webkit.messageHandlers &&
      window.webkit.messageHandlers.iOSTTS
    ) {
      try {
        state.showStatus("Mode: iOSTTS");
        window.webkit.messageHandlers.iOSTTS.postMessage({
          action: "speak",
          text: fullText,
          lang: langTag,
          rate: state.playbackRateValue
        });
        return;
      } catch (e) {}
    }

    if (
      window.Capacitor &&
      window.Capacitor.Plugins &&
      window.Capacitor.Plugins.TextToSpeech
    ) {
      state.showStatus("Mode: CapacitorTTS");
      window.Capacitor.Plugins.TextToSpeech.speak({
        text: fullText,
        lang: langTag,
        rate: (hasTe ? 0.92 : 0.98) * state.playbackRateValue,
        pitch: 1.0,
        volume: 1.0
      })
        .then(function () {
          if (sessionId !== state.activeSessionId) return;
          if (typeof onDoneCallback === "function") onDoneCallback();
          else state.stopAll();
        })
        .catch(function () {
          if (sessionId === state.activeSessionId) {
            state.playWebSpeech(fullText, hasTe, sessionId, onDoneCallback);
          }
        });
      return;
    }

    state.playWebSpeech(fullText, hasTe, sessionId, onDoneCallback);
  };

  state.startUniversalPlayback = function (fullText, hasTe, btn, mp3Url, onDoneCallback) {
    state.stopAll();

    if (typeof state.onMediaStart === "function") {
      state.onMediaStart(fullText);
    }

    var sessionId = state.activeSessionId;
    btn.setAttribute("data-listen-btn", "1");
    btn.textContent = hasTe ? "ఆపు" : "Stop";
    btn.classList.add("is-speaking-144");
    var hostCard = btn.closest("article.card, .card");
    if (hostCard) hostCard.classList.add("is-playing-card-144");
    state.activeBtn = btn;

    if (mp3Url) {
      state.showStatus("Mode: MP3 | " + mp3Url);
      state.bar.src = mp3Url;
      state.bar.volume = 1.0;
      state.bar.playbackRate = state.playbackRateValue;
      state.bar.style.display = "block";
      state.bar.onended = function () {
        if (sessionId !== state.activeSessionId) return;
        if (typeof onDoneCallback === "function") onDoneCallback();
        else state.stopAll();
      };
      state.bar.onerror = function () {
        if (sessionId !== state.activeSessionId) return;
        state.bar.style.display = "none";
        state.playFallbackChain(fullText, hasTe, sessionId, onDoneCallback);
      };
      state.bar.play().catch(function () {
        if (sessionId !== state.activeSessionId) return;
        state.bar.style.display = "none";
        state.playFallbackChain(fullText, hasTe, sessionId, onDoneCallback);
      });
      return;
    }

    state.playFallbackChain(fullText, hasTe, sessionId, onDoneCallback);
  };
})();

/* === PART 140: UNIFIED CLICK HANDLER FOR NEWS CARDS & MCQ QUIZ CARDS === */
document.addEventListener(
  "click",
  function (ev) {
    var api = window.CA_AUDIO_139;
    if (!api) return;
    var btn =
      ev.target && ev.target.closest
        ? ev.target.closest("button.bookmark-btn, button.tts-btn")
        : null;
    if (!btn) return;
    var lbl = String(btn.textContent || "").trim();
    var isPlay = /^(?:[\uD83D\uDD0A\u23F9\uFE0F]\s*)?(?:వినండి|Listen)$/i.test(lbl);
    var isStop = /^(?:[\uD83D\uDD0A\u23F9\uFE0F]\s*)?(?:ఆపు|Stop)$/i.test(lbl);
    if (!isPlay && !isStop) return;

    ev.preventDefault();
    ev.stopImmediatePropagation();

    if (api.activeBtn === btn || isStop) {
      api.radioRunning = false;
      api.stopAll();
      return;
    }

    var card = btn.closest("article.card, .card");
    var h3 = card && card.querySelector("h3, h2");
    var title = h3 ? String(h3.textContent || "").trim() : "";
    var isQuizBtn = btn.getAttribute("data-quiz-listen") === "1";

    var fullText = "";
    var hasTe = /[\u0C00-\u0C7F]/.test(title)
      ? true
      : typeof appLang !== "undefined"
      ? appLang !== "en"
      : true;
    var mp3Url = "";

    if (isQuizBtn && card) {
      var qParts = [];
      if (title) qParts.push(title);
      card.querySelectorAll(".option-btn").forEach(function (optBtn) {
        var t = String(optBtn.textContent || "").trim();
        if (t) qParts.push(t);
      });
      fullText = qParts.join(". ");
      hasTe = /[\u0C00-\u0C7F]/.test(fullText);
    } else {
      var item = api.findExactItem(title, hasTe);
      var ans = item ? (hasTe ? item.examA || "" : item.examAEn || "") : "";
      fullText = [title, ans].filter(Boolean).join(". ");
      mp3Url = item ? api.resolveAudioUrl(hasTe ? item.audioTe : item.audioEn) : "";
    }

    if (!fullText) {
      api.stopAll();
      return;
    }

    api.startUniversalPlayback(fullText, hasTe, btn, mp3Url);
  },
  true
);


/* === PART 141: SPEED CONTROL & AUTO-STOP HOOKS === */
(function () {
  var api = window.CA_AUDIO_139;
  if (!api) return;
  var controls = document.querySelector(".header-controls");
  if (controls && !document.getElementById("audio-speed-toggle-141")) {
    var speeds = [0.9, 1.0, 1.25, 1.5];
    var sIdx = Math.max(0, speeds.indexOf(api.playbackRateValue));
    var sBtn = document.createElement("button");
    sBtn.id = "audio-speed-toggle-141";
    sBtn.type = "button";
    sBtn.className = "ctrl-btn";
    sBtn.textContent = api.playbackRateValue + "x";
    sBtn.onclick = function () {
      sIdx = (sIdx + 1) % speeds.length;
      api.playbackRateValue = speeds[sIdx];
      sBtn.textContent = api.playbackRateValue + "x";
      try {
        localStorage.setItem("te_ca_audio_rate", String(api.playbackRateValue));
      } catch (e) {}
      try {
        api.bar.playbackRate = api.playbackRateValue;
      } catch (e) {}
    };
    controls.appendChild(sBtn);
  }

  document.addEventListener("visibilitychange", function () {
    if (document.hidden) api.stopAll();
  });
  window.addEventListener("pagehide", api.stopAll);
  window.addEventListener("beforeunload", api.stopAll);
})();


/* === PART 142: PUBLIC API FOR NATIVE CALLBACKS & YUNVOICE SYNC === */
(function () {
  var api = window.CA_AUDIO_139;
  if (!api) return;
  window.onNativeTtsComplete = api.stopAll;
  window.UniversalMobileAudio = {
    play: api.startUniversalPlayback,
    stop: api.stopAll,
    setRate: function (rate) {
      var r = parseFloat(rate);
      if (!isNaN(r) && r >= 0.5 && r <= 2.0) {
        api.playbackRateValue = r;
        try {
          localStorage.setItem("te_ca_audio_rate", String(r));
        } catch (e) {}
        try {
          api.bar.playbackRate = r;
        } catch (e) {}
      }
    }
  };
  window.YunVoice = {
    speak: function (text, forcedLang) {
      var hasTe = forcedLang ? forcedLang === "te" : /[\u0C00-\u0C7F]/.test(text || "");
      var dummy = document.createElement("button");
      api.startUniversalPlayback(String(text || ""), hasTe, dummy, "");
    },
    speakItem: function (item, mode) {
      if (!item) return;
      var hasTe = mode !== "en";
      var txt = [
        hasTe ? item.title_te || item.title : item.title_en || item.title,
        hasTe ? item.examA || "" : item.examAEn || ""
      ]
        .filter(Boolean)
        .join(". ");
      var url = api.resolveAudioUrl(hasTe ? item.audioTe : item.audioEn);
      var dummy = document.createElement("button");
      api.startUniversalPlayback(txt, hasTe, dummy, url);
    },
    stop: api.stopAll,
    getVoices: function () {
      return {
        te: api.pickMobileVoice(true),
        en: api.pickMobileVoice(false)
      };
    }
  };
})();


/* === PART 143: FIRST-TOUCH AUDIO & VOICE PRELOAD === */
(function () {
  var unlocked = false;
  function unlock() {
    if (unlocked) return;
    unlocked = true;
    try {
      var AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        var ctx = new AudioCtx();
        if (ctx.state === "suspended") ctx.resume().catch(function () {});
      }
    } catch (e) {}
    if (window.CA_AUDIO_139) window.CA_AUDIO_139.loadVoices();
  }
  document.addEventListener("touchstart", unlock, { passive: true, once: true });
  document.addEventListener("pointerdown", unlock, { passive: true, once: true });
})();



/* === PART 144: ACTIVE CARD HIGHLIGHT & STICKY MOBILE PLAYER STYLE === */
(function () {
  if (document.getElementById("ca-audio-active-style-144")) return;
  var st = document.createElement("style");
  st.id = "ca-audio-active-style-144";
  st.textContent =
    "article.card.is-playing-card-144, .card.is-playing-card-144 {" +
    "  outline: 2px solid #2563eb !important;" +
    "  background: rgba(37, 99, 235, 0.05) !important;" +
    "}" +
    "button.is-speaking-144 {" +
    "  background: #dc2626 !important;" +
    "  color: #ffffff !important;" +
    "  border-color: #dc2626 !important;" +
    "}" +
    "#ca-mp3-bar-139 { height: 42px; }";
  document.head.appendChild(st);
})();

/* === PART 145: CONTINUOUS 'PLAY ALL VISIBLE' RADIO MODE === */
(function () {
  var api = window.CA_AUDIO_139;
  if (!api) return;

  function playFrom(startIndex) {
    var cards = Array.prototype.slice
      .call(document.querySelectorAll("#news-list article.card"))
      .filter(function (c) {
        return c.style.display !== "none";
      });
    if (!cards.length || startIndex >= cards.length) {
      api.radioRunning = false;
      api.stopAll();
      return;
    }
    var card = cards[startIndex];
    card.scrollIntoView({ behavior: "smooth", block: "center" });
    var h3 = card.querySelector("h3");
    var title = h3 ? String(h3.textContent || "").trim() : "";
    var hasTe = /[\u0C00-\u0C7F]/.test(title)
      ? true
      : typeof appLang !== "undefined"
      ? appLang !== "en"
      : true;
    var item = api.findExactItem(title, hasTe);
    var ans = item ? (hasTe ? item.examA || "" : item.examAEn || "") : "";
    var fullText = [title, ans].filter(Boolean).join(". ");
    var mp3Url = item ? api.resolveAudioUrl(hasTe ? item.audioTe : item.audioEn) : "";
    var listenBtn =
      card.querySelector("button[data-listen-btn='1']") ||
      card.querySelector("button.bookmark-btn");
    if (!listenBtn || !fullText) {
      playFrom(startIndex + 1);
      return;
    }
    api.startUniversalPlayback(fullText, hasTe, listenBtn, mp3Url, function () {
      if (api.radioRunning) {
        setTimeout(function () {
          playFrom(startIndex + 1);
        }, 350);
      } else {
        api.stopAll();
      }
    });
  }

  function mountButton() {
    var filterBar = document.getElementById("extra-filters-bar");
    if (!filterBar || document.getElementById("play-all-audio-btn-145")) return;
    var pBtn = document.createElement("button");
    pBtn.id = "play-all-audio-btn-145";
    pBtn.type = "button";
    pBtn.className = "filter-btn";
    pBtn.textContent =
      typeof appLang !== "undefined" && appLang === "en" ? "Play All" : "అన్నీ వినండి";
    pBtn.onclick = function () {
      if (api.radioRunning) {
        api.radioRunning = false;
        pBtn.textContent =
          typeof appLang !== "undefined" && appLang === "en" ? "Play All" : "అన్నీ వినండి";
        api.stopAll();
        return;
      }
      api.radioRunning = true;
      pBtn.textContent =
        typeof appLang !== "undefined" && appLang === "en" ? "Stop All" : "అన్నీ ఆపు";
      playFrom(0);
    };
    filterBar.appendChild(pBtn);
  }

  mountButton();
  setInterval(mountButton, 1200);
})();

/* === PART 146: LOCK-SCREEN MEDIA SESSION CONTROLS (ANDROID & IOS) === */
(function () {
  var api = window.CA_AUDIO_139;
  if (!api) return;
  api.onMediaStart = function (titleText) {
    if (!("mediaSession" in navigator) || typeof MediaMetadata !== "function") return;
    try {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: String(titleText || "Daily Current Affairs").slice(0, 80),
        artist: "TGPSC / APPSC / UPSC Audio",
        album: "Telugu Current Affairs"
      });
      navigator.mediaSession.setActionHandler("stop", function () {
        api.radioRunning = false;
        api.stopAll();
      });
      navigator.mediaSession.setActionHandler("pause", function () {
        api.radioRunning = false;
        api.stopAll();
      });
    } catch (e) {}
  };
})();


/* === PART 147: AUTO-RETRY MP3 ONCE ON MOBILE NETWORK BLIP === */
(function () {
  var api = window.CA_AUDIO_139;
  if (!api || !api.bar) return;
  var retried = false;
  api.bar.addEventListener("stalled", function () {
    if (!api.activeBtn || !api.bar.src || retried) return;
    retried = true;
    var resumeAt = api.bar.currentTime || 0;
    try {
      api.bar.load();
      api.bar.currentTime = resumeAt;
      api.bar.play().catch(function () {});
    } catch (e) {}
  });
  api.bar.addEventListener("playing", function () {
    retried = false;
  });
})();

/* === PART 148: 'A' KEYBOARD SHORTCUT FOR AUDIO === */
document.addEventListener("keydown", function (ev) {
  if (ev.key !== "a" || ev.ctrlKey || ev.metaKey || ev.altKey) return;
  var tag = ((ev.target && ev.target.tagName) || "").toLowerCase();
  if (tag === "input" || tag === "textarea" || tag === "select") return;
  var api = window.CA_AUDIO_139;
  if (!api) return;
  if (api.activeBtn) {
    api.radioRunning = false;
    api.stopAll();
  } else {
    var firstBtn = document.querySelector("#news-list article.card button.bookmark-btn");
    if (firstBtn) firstBtn.click();
  }
});

/* === PART 149: RUNTIME ENVIRONMENT DETECTOR FOR MOBILE DEBUGGING === */
window.getMobileAudioEnvironment = function () {
  var api = window.CA_AUDIO_139;
  var ua = String(navigator.userAgent || "");
  return {
    isAndroid: /Android/i.test(ua),
    isIOS: /iPhone|iPad|iPod/i.test(ua),
    isWebView: /\bwv\b|Version\/[\d.]+.*Chrome/i.test(ua),
    hasAndroidTTS: !!(window.AndroidTTS && typeof window.AndroidTTS.speak === "function"),
    hasIOSTTS: !!(
      window.webkit &&
      window.webkit.messageHandlers &&
      window.webkit.messageHandlers.iOSTTS
    ),
    hasCapacitorTTS: !!(
      window.Capacitor &&
      window.Capacitor.Plugins &&
      window.Capacitor.Plugins.TextToSpeech
    ),
    hasWebSpeech: !!window.speechSynthesis,
    loadedVoices: api ? api.cachedVoices.length : 0,
    playbackRate: api ? api.playbackRateValue : 1.0
  };
};


/* === PART 150: FINAL V150 VERSION STAMP & READY LOG === */
window.TELUGU_CA_APP_VERSION = "v150";
if (window.console && console.info) {
  console.info(
    "telugu-ca-app v150 universal audio ready",
    window.getMobileAudioEnvironment ? window.getMobileAudioEnvironment() : {}
  );
}


/* === PART 151: WORKING WHATSAPP SHARE LINK OVERRIDE === */
document.addEventListener(
  "click",
  function (ev) {
    var btn = ev.target && ev.target.closest ? ev.target.closest("button[data-wa-share='1']") : null;
    if (!btn) return;
    ev.preventDefault();
    ev.stopImmediatePropagation();
    var card = btn.closest("article.card, .card");
    if (!card) return;
    var title = (card.querySelector("h3") || {}).textContent || "";
    var qaBox = card.querySelector(".card-qa-box");
    var msg = qaBox ? title + "\n" + qaBox.innerText : title;
    var waHost = "api" + ".whatsapp" + ".com";
    window.open(
      "https:/" + "/" + waHost + "/send?text=" + encodeURIComponent(msg),
      "_blank",
      "noopener,noreferrer"
    );
  },
  true
);













;(function(){var p=getAllNews;getAllNews=function(){return p().map(function(r){if(r){if(appLang==='en'){if(/[\u0C00-\u0C7F]/.test(String(r.title))){var fb=r.examAEn?String(r.examAEn):(r.examQEn?String(r.examQEn):'Current Affairs Update');return Object.assign({},r,{title:fb.trim(),summary:'Source: '+r.source});}}}return r;});};if(activeTab==='news'){renderFilters();renderNews();}if(activeTab==='bookmarks'){renderFilters();renderNews();}})();
(function () {
  var prev = getAllNews;
  getAllNews = function () {
    return prev().map(function (r) {
      if (!r) return r;
      var src = String(r.source || "").trim();
      if (!src) return r;
      return Object.assign({}, r, {
        summary: appLang === "en" ? ("Source: " + src) : ("మూలం: " + src)
      });
    });
  };
  if (activeTab === "news" || activeTab === "bookmarks") {
    renderFilters();
    renderNews();
  }
})();

(function () {
  var prevGetAll = getAllNews;
  getAllNews = function () {
    var rows = prevGetAll();
    var seenAwardsGuard = false;
    return rows.filter(function (r) {
      if (!r) return false;
      if (r.id === "guard-awards-138") {
        if (seenAwardsGuard) return false;
        seenAwardsGuard = true;
      }
      return true;
    });
  };

  var prevRender = renderNews;
  renderNews = function () {
    prevRender();
    var feed = Array.isArray(window.LOCAL_DAILY_NEWS) ? window.LOCAL_DAILY_NEWS : [];
    var byId = {};
    feed.forEach(function (it) {
      if (it && it.id !== undefined) byId[String(it.id)] = it;
    });

    var current = getAllNews().filter(function (item) {
      var okTab = activeTab === "bookmarks" ? bookmarks.indexOf(item.id) >= 0 : true;
      var okDate = activeDateFilter === "all" ||
        (activeDateFilter === "today" && matchesDateOffset(item.date, 0)) ||
        (activeDateFilter === "yesterday" && matchesDateOffset(item.date, -1));
      var okCat = (!activeCategory || activeCategory === "అన్నీ" || activeCategory === "All")
        ? true
        : (item.category === activeCategory);
      var si = document.getElementById("search-input");
      var q = si ? si.value.trim().toLowerCase() : "";
      var okQ = !q || item.title.toLowerCase().indexOf(q) >= 0 || item.summary.toLowerCase().indexOf(q) >= 0;
      return okTab && okDate && okCat && okQ;
    });

    document.querySelectorAll("#news-list article.card").forEach(function (card, idx) {
      if (card.querySelector(".orig-headline-sub")) return;
      var row = current[idx];
      var h3 = card.querySelector("h3");
      if (!row || !h3) return;
      var raw = byId[String(row.id)];
      var subTitle = raw ? String(raw.title_en || "").trim() : "";
      if (!subTitle || subTitle === row.title) return;

      var sub = document.createElement("div");
      sub.className = "orig-headline-sub";
      sub.style.cssText = "font-size:12.5px;opacity:0.82;margin:-2px 0 6px;line-height:1.4;";
      sub.textContent = subTitle;
      h3.parentNode.insertBefore(sub, h3.nextSibling);
    });
  };

  if (activeTab === "news" || activeTab === "bookmarks") {
    renderFilters();
    renderNews();
  }
})();

(function () {
  var st = document.getElementById("orig-headline-sub-style");
  if (!st) {
    st = document.createElement("style");
    st.id = "orig-headline-sub-style";
    document.head.appendChild(st);
  }
  st.textContent =
    ".orig-headline-sub {" +
    "  font-size: 13.5px !important;" +
    "  font-weight: 500 !important;" +
    "  color: #1d4ed8 !important;" +
    "  opacity: 0.95 !important;" +
    "  margin: 2px 0 8px !important;" +
    "  line-height: 1.45 !important;" +
    "}" +
    "body.dark .orig-headline-sub {" +
    "  color: #93c5fd !important;" +
    "}";

  var prevRenderQuiz = window.renderQuiz;
  if (typeof prevRenderQuiz !== "function") return;

  window.renderQuiz = function () {
    prevRenderQuiz();
    var feed = Array.isArray(window.LOCAL_DAILY_NEWS) ? window.LOCAL_DAILY_NEWS : [];
    var allRows = getAllNews();
    var quizList = typeof getQuizItems === "function" ? getQuizItems() : [];

    document.querySelectorAll("#quiz-list .card").forEach(function (card, idx) {
      if (card.querySelector(".orig-headline-sub")) return;
      var h3 = card.querySelector("h3");
      if (!h3) return;
      var qEntry = quizList[idx];
      var qText = String((qEntry && qEntry.q) || h3.textContent || "")
        .replace(/^Q\d+\.\s*/, "")
        .trim();
      var stem = qText.split(/[:—–-]/)[0].trim().toLowerCase();
      var ansText = qEntry && qEntry.options ? String(qEntry.options[qEntry.answer] || "").trim().toLowerCase() : "";

      var matched = allRows.find(function (r) {
        if (!r) return false;
        var rq = String(appLang === "en" ? (r.examQEn || r.examQ) : (r.examQ || r.examQEn)).toLowerCase();
        var ra = String(appLang === "en" ? (r.examAEn || r.examA) : (r.examA || r.examAEn)).toLowerCase();
        var rt = String(r.title || "").toLowerCase();
        return (stem && ((rq && rq.indexOf(stem) !== -1) || (rt && rt.indexOf(stem) !== -1))) ||
          (ansText && ra && ra === ansText);
      });
      if (!matched) return;

      var raw = feed.find(function (it) { return it && String(it.id) === String(matched.id); });
      var subTitle = raw ? String(raw.title_en || "").trim() : "";
      if (!subTitle || subTitle === matched.title) return;

      var sub = document.createElement("div");
      sub.className = "orig-headline-sub";
      sub.textContent = subTitle;
      h3.parentNode.insertBefore(sub, h3.nextSibling);
    });
  };

  if (activeTab === "quiz") {
    window.renderQuiz();
  }
})();

(function () {
  var prev = window.renderQuiz;
  if (typeof prev !== "function") return;
  window.renderQuiz = function () {
    prev();
    document.querySelectorAll("#quiz-list .card h3").forEach(function (h3) {
      var txt = String(h3.textContent || "").trim();
      if (/[—–-]$/.test(txt)) {
        var clean = txt.replace(/\s*[—–-]+\s*$/, "").trim();
        h3.textContent = clean + (appLang === "en"
          ? ": What is the key exam point?"
          : ": పరీక్షా దృష్ట్యా ముఖ్య అంశం ఏది?");
      }
    });
  };
  if (activeTab === "quiz") window.renderQuiz();
})();

(function () {
  var prevGetQuiz = getQuizItems;
  getQuizItems = function () {
    var list = prevGetQuiz();
    if (list && list.length > 0) return list;

    var isEn = appLang === "en";
    var pool = getAllNews().filter(function (it) {
      return activeQuizCategory === "అన్నీ" || it.category === activeQuizCategory;
    });
    if (!pool.length) return [];

    var fallbackOptsTe = {
      "క్రీడలు": ["హర్యానా", "కర్ణాటక", "తమిళనాడు"],
      "అవార్డులు": ["1950", "1962", "1971"]
    };
    var fallbackOptsEn = {
      "క్రీడలు": ["Haryana", "Karnataka", "Tamil Nadu"],
      "అవార్డులు": ["1950", "1962", "1971"]
    };
    var defaultTe = ["పైవన్నీ సరైనవే", "పైవేవీ కావు", "నిర్ధారించబడలేదు"];
    var defaultEn = ["All of the above", "None of the above", "Not specified"];

    return pool.slice(0, 10).map(function (it, idx) {
      var q = String((isEn ? (it.examQEn || it.examQ) : (it.examQ || it.examQEn)) || it.title || "").trim();
      var correct = cleanAnswerText((isEn ? (it.examAEn || it.examA) : (it.examA || it.examAEn)) || it.title);
      var extras = (isEn ? (fallbackOptsEn[it.category] || defaultEn) : (fallbackOptsTe[it.category] || defaultTe))
        .filter(function (x) { return x !== correct; })
        .slice(0, 3);
      var opts = [correct].concat(extras);
      var shift = idx % opts.length;
      var rotated = opts.slice(shift).concat(opts.slice(0, shift));
      return {
        category: isEn ? (BADGE_EN_MAP[it.category] || it.category) : it.category,
        q: q,
        options: rotated,
        answer: rotated.indexOf(correct),
        explanation: String(correct || it.summary || "")
      };
    });
  };

  if (activeTab === "quiz") {
    window.renderQuiz();
  }
})();

(function () {
  var removeIds = [
    "unread-only-btn",
    "download-txt-notes-btn",
    "mark-visible-read-btn",
    "short-first-sort-btn"
  ];
  var removeLabels = {
    "all dates": true,
    "అన్ని తేదీలు": true,
    "yesterday": true,
    "నిన్న": true
  };

  function cleanExtraButtons() {
    removeIds.forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.remove();
    });
    var bar = document.getElementById("extra-filters-bar");
    if (!bar) return;
    bar.querySelectorAll("button.filter-btn").forEach(function (btn) {
      var txt = String(btn.textContent || "").trim().toLowerCase();
      if (removeLabels[txt]) btn.remove();
    });
  }

  var prevFilters = renderFilters;
  renderFilters = function () {
    prevFilters();
    cleanExtraButtons();
  };

  cleanExtraButtons();
  setInterval(cleanExtraButtons, 800);
})();

(function () {
  var old = document.getElementById("ca-mobile-fullfit-200");
  if (old) old.remove();
  var st = document.createElement("style");
  st.id = "ca-mobile-fullfit-200";
  st.textContent =
    "@media (max-width: 640px) {" +
    "  html, body {" +
    "    max-width: 100% !important;" +
    "    width: 100% !important;" +
    "    margin: 0 !important;" +
    "    padding: 8px 8px 72px !important;" +
    "    box-shadow: none !important;" +
    "  }" +
    "}" +
    "#extra-filters-bar {" +
    "  display: grid !important;" +
    "  grid-template-columns: repeat(6, minmax(0, 1fr)) !important;" +
    "  gap: 6px !important;" +
    "}" +
    "#extra-filters-bar > *:nth-child(1)," +
    "#extra-filters-bar > *:nth-child(2)," +
    "#extra-filters-bar > *:nth-child(3) {" +
    "  grid-column: span 2 !important;" +
    "}" +
    "#extra-filters-bar > *:nth-child(4)," +
    "#extra-filters-bar > *:nth-child(5) {" +
    "  grid-column: span 3 !important;" +
    "}";
  document.head.appendChild(st);
})();

(function () {
  var prev = getAllNews;
  getAllNews = function () {
    var rows = prev();
    var seenAwards = {};
    return rows.filter(function (r) {
      if (!r) return false;
      if (r.category === "అవార్డులు") {
        var key = String(r.title || r.id || "").trim().toLowerCase();
        if (seenAwards[key]) return false;
        seenAwards[key] = true;
      }
      return true;
    });
  };
  if (activeTab === "news" || activeTab === "bookmarks") {
    renderFilters();
    renderNews();
  }
})();

(function () {
  function fixSearchFullWidth() {
    var si = document.getElementById("search-input") || document.querySelector(".search-box");
    if (!si) return;
    si.style.setProperty("display", "block", "important");
    si.style.setProperty("width", "100%", "important");
    si.style.setProperty("max-width", "100%", "important");
    si.style.setProperty("min-width", "100%", "important");
    si.style.setProperty("padding", "10px 14px", "important");
    si.style.setProperty("margin", "0 0 10px 0", "important");
    si.style.setProperty("box-sizing", "border-box", "important");
    si.style.setProperty("border-radius", "10px", "important");
    if (si.parentElement && si.parentElement.tagName !== "MAIN") {
      si.parentElement.style.setProperty("width", "100%", "important");
      si.parentElement.style.setProperty("display", "block", "important");
    }
  }
  document.addEventListener("DOMContentLoaded", fixSearchFullWidth);
  fixSearchFullWidth();
})();

(function () {
  var prev = getAllNews;
  getAllNews = function () {
    var rows = prev();
    var seenAwards = {};
    var filtered = rows.filter(function (r) {
      if (!r) return false;
      if (r.category === "అవార్డులు") {
        var k = String(r.title || r.id || "").trim().toLowerCase();
        if (seenAwards[k]) return false;
        seenAwards[k] = true;
      }
      return true;
    });

    var pinnedIds = {
      "202701020259": 1,
      "202701020260": 2,
      "202701020261": 3,
      "202701020262": 4
    };
    return filtered.slice().sort(function (a, b) {
      var pa = pinnedIds[String(a.id)] || 999;
      var pb = pinnedIds[String(b.id)] || 999;
      return pa - pb;
    });
  };

  if (activeTab === "news" || activeTab === "bookmarks") {
    renderFilters();
    renderNews();
  }
})();

(function () {
  var prevGetAll = getAllNews;
  getAllNews = function () {
    return prevGetAll().map(function (r) {
      if (!r || r.category !== "పర్యావరణం & భౌగోళికం") return r;
      if (appLang !== "en" && r.id === "guard-env-138") {
        return Object.assign({}, r, {
          title: "భారతదేశంలో పులుల సంరక్షణ మరియు ప్రాజెక్ట్ టైగర్ సమీక్ష",
          summary: "మూలం: The Hindu"
        });
      }
      return r;
    });
  };

  var prevFilters = renderFilters;
  renderFilters = function () {
    prevFilters();
    var box = document.getElementById("category-filters");
    if (!box) return;
    box.querySelectorAll("button.filter-btn").forEach(function (btn) {
      var txt = String(btn.textContent || "");
      if (txt.indexOf("పర్యావరణం & భౌగోళికం") !== -1) {
        btn.textContent = txt.replace("పర్యావరణం & భౌగోళికం", "పర్యావరణం");
      }
    });
  };

  if (activeTab === "news" || activeTab === "bookmarks") {
    renderFilters();
    renderNews();
  }
})();
