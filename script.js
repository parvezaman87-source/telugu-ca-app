/* === NORMALIZE_INTL_CATEGORY === */
if (Array.isArray(window.LOCAL_DAILY_NEWS)) {
  window.LOCAL_DAILY_NEWS.forEach(function (it) {
    if (!it) return;
    var c = String(it.category || "").trim().toLowerCase();
    if (c === "international" || c === "world" || c === "global" || c.indexOf("\u0c05\u0c02\u0c24\u0c30\u0c4d\u0c1c\u0c3e\u0c24") !== -1) {
      it.category = "అంతర్జాతీయం";
    }
  });
}
if (navigator.serviceWorker && navigator.serviceWorker.getRegistrations) {
  navigator.serviceWorker.getRegistrations().then(function (regs) {
    regs.forEach(function (r) { r.unregister(); });
  });
}
if (window.caches && caches.keys) {
  caches.keys().then(function (keys) {
    keys.forEach(function (k) { caches.delete(k); });
  });
}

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
var appLang = "te";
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
  if (localStorage.getItem("te_ca_lang") === "en") appLang = "en";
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
    var chosenTitle = appLang === "te" ? (rawTe || rawEn) : (rawEn || rawTe);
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
      .replace(/[\u200b-\u200d\ufeff]/g, "")
      .replace(/\u0c05\u0c02\u0c24\u0c30\u0c4d\u0c25\u0c3e\u0c24\u0c40\u0c2f\u0c02/g, "\u0c05\u0c02\u0c24\u0c30\u0c4d\u0c1c\u0c3e\u0c24\u0c40\u0c2f\u0c02")
      .trim();
  };

  var items = getAllNews().filter(function (item) {
    var okTab = activeTab === "bookmarks" ? bookmarks.indexOf(item.id) >= 0 : true;
    var okDate = activeDateFilter === "all" ||
      (activeDateFilter === "today" && matchesDateOffset(item.date, 0)) ||
      (activeDateFilter === "yesterday" && matchesDateOffset(item.date, -1));
    var okCat = (!activeCategory || normCat(activeCategory) === "\u0c05\u0c28\u0c4d\u0c28\u0c40" || activeCategory === "All")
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
      match: /mpc|monetary policy committee|\u0c26\u0c4d\u0c30\u0c35\u0c4d\u0c2f \u0c35\u0c3f\u0c27\u0c3e\u0c28 \u0c15\u0c2e\u0c3f\u0c1f\u0c40/,
      te: [
        "4 \u0c2e\u0c02\u0c26\u0c3f \u0c38\u0c2d\u0c4d\u0c2f\u0c41\u0c32\u0c41 (2 RBI + 2 \u0c15\u0c47\u0c02\u0c26\u0c4d\u0c30 \u0c2a\u0c4d\u0c30\u0c2d\u0c41\u0c24\u0c4d\u0c35 \u0c28\u0c3e\u0c2e\u0c3f\u0c28\u0c40\u0c32\u0c41)",
        "8 \u0c2e\u0c02\u0c26\u0c3f \u0c38\u0c2d\u0c4d\u0c2f\u0c41\u0c32\u0c41 (4 RBI + 4 \u0c15\u0c47\u0c02\u0c26\u0c4d\u0c30 \u0c2a\u0c4d\u0c30\u0c2d\u0c41\u0c24\u0c4d\u0c35 \u0c28\u0c3e\u0c2e\u0c3f\u0c28\u0c40\u0c32\u0c41)",
        "10 \u0c2e\u0c02\u0c26\u0c3f \u0c38\u0c2d\u0c4d\u0c2f\u0c41\u0c32\u0c41 (5 RBI + 5 \u0c15\u0c47\u0c02\u0c26\u0c4d\u0c30 \u0c2a\u0c4d\u0c30\u0c2d\u0c41\u0c24\u0c4d\u0c35 \u0c28\u0c3e\u0c2e\u0c3f\u0c28\u0c40\u0c32\u0c41)"
      ],
      en: [
        "4 members (2 from RBI and 2 Government nominees)",
        "8 members (4 from RBI and 4 Government nominees)",
        "10 members (5 from RBI and 5 Government nominees)"
      ]
    },
    {
      match: /pesa|\u0c2a\u0c46\u0c38\u0c3e|project tiger|\u0c2a\u0c4d\u0c30\u0c3e\u0c1c\u0c46\u0c15\u0c4d\u0c1f\u0c4d \u0c1f\u0c48\u0c17\u0c30\u0c4d/,
      te: [
        "1972 (\u0c35\u0c28\u0c4d\u0c2f\u0c2a\u0c4d\u0c30\u0c3e\u0c23\u0c3f \u0c38\u0c02\u0c30\u0c15\u0c4d\u0c37\u0c23 \u0c1a\u0c1f\u0c4d\u0c1f\u0c02)",
        "1986 (\u0c2a\u0c30\u0c4d\u0c2f\u0c3e\u0c35\u0c30\u0c23 \u0c38\u0c02\u0c30\u0c15\u0c4d\u0c37\u0c23 \u0c1a\u0c1f\u0c4d\u0c1f\u0c02)",
        "1992 (73\u0c35 \u0c30\u0c3e\u0c1c\u0c4d\u0c2f\u0c3e\u0c02\u0c17 \u0c38\u0c35\u0c30\u0c23)"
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
    },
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
  for (var i = 0; i < banks.length; i++) {
    if (banks[i].match.test(q)) {
      return (isEn ? banks[i].en : banks[i].te).filter(function (x) {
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

function speakSmart(text, defaultLang, btnEl) {
  if (!window.speechSynthesis || !text) return;
  var key = String(text).trim();

  if (btnEl) btnEl.setAttribute("data-listen-btn", "1");

  if (activeSpeakKey === key && window.speechSynthesis.speaking) {
    window.speechSynthesis.cancel();
    activeSpeakKey = null;
    resetListenButtons();
    return;
  }

  var fallbackLang = defaultLang || (appLang === "en" ? "en-IN" : "te-IN");
  window.speechSynthesis.cancel();
  resetListenButtons();
  activeSpeakKey = key;
  if (btnEl) btnEl.textContent = appLang === "en" ? "Stop" : "ఆపు";

  var hasTelugu = /[\u0C00-\u0C7F]/.test(key);
  var chunks = hasTelugu
    ? splitTeluguAndEnglish(key)
    : [{ lang: fallbackLang, text: key }];

  var i = 0;
  function speakNext() {
    if (activeSpeakKey !== key) return;
    if (i >= chunks.length) {
      activeSpeakKey = null;
      resetListenButtons();
      return;
    }
    var item = chunks[i++];
    var spoken = item.lang.indexOf("en") === 0
      ? formatEnglishNumbersForSpeech(item.text)
      : item.text;
    var u = new SpeechSynthesisUtterance(spoken);
    u.lang = item.lang;
    var v = pickVoice(item.lang);
    if (v) u.voice = v;
    u.onend = speakNext;
    u.onerror = function () {
      activeSpeakKey = null;
      resetListenButtons();
    };
    window.speechSynthesis.speak(u);
  }
  speakNext();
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

function stopAllSpeech() {
  if (window.speechSynthesis) {
    window.speechSynthesis.cancel();
  }
  activeSpeakKey = null;
  resetListenButtons();
}

speakSmart = function (text, defaultLang, btnEl) {
  if (!window.speechSynthesis || !text) return;
  var key = String(text).trim();

  if (btnEl) btnEl.setAttribute("data-listen-btn", "1");

  if (activeSpeakKey === key && window.speechSynthesis.speaking) {
    stopAllSpeech();
    return;
  }

  var fallbackLang = defaultLang || (appLang === "en" ? "en-IN" : "te-IN");
  stopAllSpeech();
  activeSpeakKey = key;
  if (btnEl) btnEl.textContent = appLang === "en" ? "Stop" : "ఆపు";

  var hasTelugu = /[\u0C00-\u0C7F]/.test(key);
  var chunks = hasTelugu
    ? splitTeluguAndEnglish(key)
    : [{ lang: fallbackLang, text: key }];

  var i = 0;
  function speakNext() {
    if (activeSpeakKey !== key) return;
    if (i >= chunks.length) {
      stopAllSpeech();
      return;
    }
    var item = chunks[i++];
    var isEnChunk = item.lang.indexOf("en") === 0;
    var spoken = isEnChunk
      ? formatEnglishNumbersForSpeech(item.text)
      : item.text;
    var u = new SpeechSynthesisUtterance(spoken);
    u.lang = item.lang;
    u.rate = isEnChunk ? SPEECH_RATE_EN : SPEECH_RATE_TE;
    var v = pickVoice(item.lang);
    if (v) u.voice = v;
    u.onend = speakNext;
    u.onerror = stopAllSpeech;
    window.speechSynthesis.speak(u);
  }
  speakNext();
};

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

window.addEventListener("beforeunload", stopAllSpeech);
var cachedVoices = [];

function refreshCachedVoices() {
  if (!window.speechSynthesis) return;
  var list = window.speechSynthesis.getVoices() || [];
  if (list.length > 0) {
    cachedVoices = list;
  }
}

pickVoice = function (langPrefix) {
  if (!cachedVoices.length) {
    refreshCachedVoices();
  }
  var voices = cachedVoices;
  var target = String(langPrefix || "").toLowerCase();
  var shortCode = target.slice(0, 2);

  for (var i = 0; i < voices.length; i++) {
    if (String(voices[i].lang || "").toLowerCase() === target) {
      return voices[i];
    }
  }
  for (var j = 0; j < voices.length; j++) {
    if (String(voices[j].lang || "").toLowerCase().indexOf(shortCode) === 0) {
      return voices[j];
    }
  }
  return null;
};

if (window.speechSynthesis) {
  refreshCachedVoices();
  if (typeof window.speechSynthesis.addEventListener === "function") {
    window.speechSynthesis.addEventListener("voiceschanged", refreshCachedVoices);
  } else {
    window.speechSynthesis.onvoiceschanged = refreshCachedVoices;
  }
}
function checkLoadedVoices() {
  refreshCachedVoices();
  var voices = cachedVoices.length
    ? cachedVoices
    : (window.speechSynthesis ? (window.speechSynthesis.getVoices() || []) : []);
  var matched = voices
    .filter(function (v) {
      var code = String(v.lang || "").toLowerCase();
      return code.indexOf("te") === 0 || code.indexOf("en") === 0;
    })
    .map(function (v) {
      return v.name + " (" + v.lang + ")";
    });

  if (window.console && console.log) {
    console.log("Loaded te/en voices:", matched);
  }
  return matched;
}

if (new URLSearchParams(window.location.search).get("voices") === "1") {
  setTimeout(function () {
    var list = checkLoadedVoices();
    window.alert(
      list.length
        ? "Loaded voices:\n" + list.join("\n")
        : "No te/en voices reported yet."
    );
  }, 600);
}
var speechKeepAliveTimer = null;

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

var origStopAllSpeech = stopAllSpeech;
stopAllSpeech = function () {
  clearSpeechKeepAlive();
  origStopAllSpeech();
};

speakSmart = function (text, defaultLang, btnEl) {
  if (!window.speechSynthesis || !text) return;
  var key = String(text).trim();

  if (btnEl) btnEl.setAttribute("data-listen-btn", "1");

  if (activeSpeakKey === key && window.speechSynthesis.speaking) {
    stopAllSpeech();
    return;
  }

  var fallbackLang = defaultLang || (appLang === "en" ? "en-IN" : "te-IN");
  stopAllSpeech();
  activeSpeakKey = key;
  if (btnEl) btnEl.textContent = appLang === "en" ? "Stop" : "ఆపు";

  var hasTelugu = /[\u0C00-\u0C7F]/.test(key);
  var rawChunks = hasTelugu
    ? splitTeluguAndEnglish(key)
    : [{ lang: fallbackLang, text: key }];
  var chunks = breakLongChunks(rawChunks, 160);

  startSpeechKeepAlive();
  var i = 0;
  function speakNext() {
    if (activeSpeakKey !== key) return;
    if (i >= chunks.length) {
      stopAllSpeech();
      return;
    }
    var item = chunks[i++];
    var isEnChunk = item.lang.indexOf("en") === 0;
    var spoken = isEnChunk
      ? formatEnglishNumbersForSpeech(item.text)
      : item.text;
    var u = new SpeechSynthesisUtterance(spoken);
    u.lang = item.lang;
    u.rate = isEnChunk ? SPEECH_RATE_EN : SPEECH_RATE_TE;
    var v = pickVoice(item.lang);
    if (v) u.voice = v;
    u.onend = speakNext;
    u.onerror = stopAllSpeech;
    window.speechSynthesis.speak(u);
  }
  speakNext();
};
var origFormatEnglishSpeech = formatEnglishNumbersForSpeech;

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
      return (
        "Articles " +
        formatEnglishNumberWords(a) +
        ", " +
        formatEnglishNumberWords(b) +
        ", and " +
        formatEnglishNumberWords(c)
      );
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
var origSplitTeluguAndEnglish = splitTeluguAndEnglish;

splitTeluguAndEnglish = function (text) {
  var raw = String(text || "");
  var parts = origSplitTeluguAndEnglish(raw);
  var refined = [];

  parts.forEach(function (part) {
    if (part.lang !== "te-IN") {
      refined.push(part);
      return;
    }
    var sub = part.text.split(/(\d+(?:[.,-]\d+)*)/);
    sub.forEach(function (piece) {
      var trimmed = String(piece || "").trim();
      if (!trimmed) return;
      if (/^\d+(?:[.,-]\d+)*$/.test(trimmed)) {
        refined.push({ lang: "en-IN", text: trimmed });
      } else {
        refined.push({ lang: "te-IN", text: trimmed });
      }
    });
  });

  return refined;
};

function checkSpeechSetup() {
  var report = {
    speechSupported: !!window.speechSynthesis,
    appLang: appLang,
    rateTe: SPEECH_RATE_TE,
    rateEn: SPEECH_RATE_EN,
    voicesCount: checkLoadedVoices().length,
    sampleSplit: splitTeluguAndEnglish("రాజ్యాంగంలోని ఆర్టికల్ 226 కింద High Court రిట్‌లు")
  };
  if (window.console && console.log) {
    console.log("Speech setup check:", report);
  }
  return report;
}

if (new URLSearchParams(window.location.search).get("voices") === "2") {
  setTimeout(function () {
    var info = checkSpeechSetup();
    window.alert(JSON.stringify(info, null, 2));
  }, 600);
}
var origSplitAfterPart15 = splitTeluguAndEnglish;

splitTeluguAndEnglish = function (text) {
  var parts = origSplitAfterPart15(text);
  var cleaned = [];

  parts.forEach(function (part) {
    var txt = String(part.text || "").trim();
    if (!txt || /^[\s.,;:!?()[\]{}"'—–-]+$/.test(txt)) {
      return;
    }
    if (part.lang === "en-IN" && /^\d+$/.test(txt)) {
      txt = formatEnglishNumberWords(txt);
    }
    cleaned.push({ lang: part.lang, text: txt });
  });

  return cleaned;
};
var origSplitAfterPart16 = splitTeluguAndEnglish;

splitTeluguAndEnglish = function (text) {
  var parts = origSplitAfterPart16(text);
  var merged = [];

  parts.forEach(function (part) {
    var prev = merged.length ? merged[merged.length - 1] : null;
    if (prev && prev.lang === part.lang) {
      prev.text = prev.text + " " + part.text;
    } else {
      merged.push({ lang: part.lang, text: part.text });
    }
  });

  return merged;
};

var origSpeakSmartPart17 = speakSmart;

function pickSingleIndianFemaleVoice() {
  refreshCachedVoices();
  var voices = cachedVoices.length
    ? cachedVoices
    : (window.speechSynthesis ? (window.speechSynthesis.getVoices() || []) : []);

  var score = function (v) {
    var lang = String(v.lang || "").toLowerCase().replace("_", "-");
    var name = String(v.name || "").toLowerCase();
    var s = 0;

    if (lang === "te-in") s += 200;
    else if (lang.indexOf("te") === 0) s += 140;
    else if (lang === "en-in") s += 100;
    else return -1;

    if (/shruti/.test(name)) s += 60;
    else if (/chitra|padma|kalpana|neerja|heera|veena|kavya|aditi|raveena/.test(name)) s += 45;
    else if (/female|woman|google/.test(name)) s += 25;

    if (/mohan|prabhat|ravi/.test(name) || (/\bmale\b/.test(name) && !/female/.test(name))) {
      s -= 120;
    }
    if (/natural|neural|online/.test(name)) s += 15;
    return s;
  };

  var best = null;
  var bestScore = -1;
  voices.forEach(function (v) {
    var cur = score(v);
    if (cur > bestScore) {
      bestScore = cur;
      best = v;
    }
  });
  return best;
}

function pickPureIndianWomanVoice() {
  refreshCachedVoices();
  var voices = cachedVoices.length
    ? cachedVoices
    : (window.speechSynthesis ? (window.speechSynthesis.getVoices() || []) : []);

  var indian = voices.filter(function (v) {
    var lang = String(v.lang || "").toLowerCase().replace("_", "-");
    var name = String(v.name || "").toLowerCase();
    var isIndian = lang === "te-in" || lang === "en-in" || /\bindia\b/.test(name);
    var isMale =
      /mohan|prabhat|ravi|madhur|vallabh|arjun|hemant/.test(name) ||
      (/\bmale\b/.test(name) && !/female/.test(name));
    return isIndian && !isMale;
  });

  if (!indian.length) return null;

  var priority = [
    function (v) { return /shruti/i.test(v.name); },
    function (v) { return /chitra|padma|kalpana/i.test(v.name); },
    function (v) { return String(v.lang || "").toLowerCase().replace("_", "-") === "te-in"; },
    function (v) { return /neerja|heera|veena|kavya|aditi|raveena/i.test(v.name); },
    function (v) { return String(v.lang || "").toLowerCase().replace("_", "-") === "en-in"; }
  ];

  for (var i = 0; i < priority.length; i++) {
    var hit = indian.find(priority[i]);
    if (hit) return hit;
  }
  return indian[0];
}

speakSmart = function (text, defaultLang, btnEl) {
  if (!window.speechSynthesis || !text) return;
  var key = String(text).replace(/\s+/g, " ").trim();
  if (!key) return;

  if (btnEl) btnEl.setAttribute("data-listen-btn", "1");

  if (activeSpeakKey === key && window.speechSynthesis.speaking) {
    stopAllSpeech();
    return;
  }

  stopAllSpeech();
  activeSpeakKey = key;
  if (btnEl) btnEl.textContent = appLang === "en" ? "Stop" : "ఆపు";

  var womanVoice = pickPureIndianWomanVoice();
  var spoken = formatEnglishNumbersForSpeech(key);
  var chunks = breakLongChunks([{ lang: "te-IN", text: spoken }], 180);

  startSpeechKeepAlive();
  var i = 0;
  function speakNext() {
    if (activeSpeakKey !== key) return;
    if (i >= chunks.length) {
      stopAllSpeech();
      return;
    }
    var u = new SpeechSynthesisUtterance(chunks[i++].text);
    if (womanVoice) {
      u.voice = womanVoice;
      u.lang = womanVoice.lang;
    } else {
      u.lang = "te-IN";
    }
    u.rate = 0.94;
    u.pitch = 1.0;
    u.onend = speakNext;
    u.onerror = stopAllSpeech;
    window.speechSynthesis.speak(u);
  }
  speakNext();
};

/* === PURE_INDIAN_WOMAN_TTS_OVERRIDE === */
function pickPureIndianWomanVoice(wantLang) {
  if (typeof refreshCachedVoices === "function") refreshCachedVoices();
  var voices = (typeof cachedVoices !== "undefined" && cachedVoices.length)
    ? cachedVoices
    : (window.speechSynthesis ? (window.speechSynthesis.getVoices() || []) : []);
  if (!voices.length) return null;

  var isMale = function (v) {
    var n = String(v.name || "").toLowerCase();
    return (
      /mohan|prabhat|ravi|madhur|vallabh|arjun|hemant|david|mark|george|daniel/.test(n) ||
      (/\bmale\b/.test(n) && !/female/.test(n))
    );
  };

  var isTe = String(wantLang || "").toLowerCase().indexOf("te") === 0;

  if (isTe) {
    var teFemale = voices.filter(function (v) {
      var l = String(v.lang || "").toLowerCase().replace("_", "-");
      var n = String(v.name || "").toLowerCase();
      var isTelugu = l === "te-in" || l.indexOf("te-") === 0 || /telugu|తెలుగు|shruti|chitra/.test(n);
      return isTelugu && !isMale(v);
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
    var isEnIn = l === "en-in" || /\bindia\b|neerja|heera|veena|kavya|aditi|raveena/.test(n);
    return isEnIn && !isMale(v);
  });
  if (!enFemale.length) return null;
  return (
    enFemale.find(function (v) { return /neerja/i.test(v.name); }) ||
    enFemale.find(function (v) { return /heera|veena|kavya|aditi|raveena/i.test(v.name); }) ||
    enFemale[0]
  );
}

speakSmart = function (text, defaultLang, btnEl) {
  if (!window.speechSynthesis || !text) return;
  var key = String(text).replace(/\s+/g, " ").trim();
  if (!key) return;

  if (btnEl) btnEl.setAttribute("data-listen-btn", "1");

  if (activeSpeakKey === key && window.speechSynthesis.speaking) {
    stopAllSpeech();
    return;
  }

  stopAllSpeech();
  activeSpeakKey = key;
  if (btnEl) btnEl.textContent = appLang === "en" ? "Stop" : "ఆపు";

  var hasTe = /[\u0C00-\u0C7F]/.test(key);
  var wantLang = hasTe ? "te-IN" : (defaultLang || "en-IN");
  var spoken = formatEnglishNumbersForSpeech(key);
  var chunks = breakLongChunks([{ lang: wantLang, text: spoken }], 180);

  function begin(triesLeft) {
    if (activeSpeakKey !== key) return;
    var v = pickPureIndianWomanVoice(wantLang);
    if (!v && triesLeft > 0) {
      setTimeout(function () { begin(triesLeft - 1); }, 250);
      return;
    }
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

  begin(6);
};


/* === SHRUTI_MP3_FIRST_PLAYER === */
var yunAudioEl = null;
var origSpeakSmartBeforeMp3 = speakSmart;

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

  if (hit && hit.audioTe && /[\u0C00-\u0C7F]/.test(key)) {
    activeSpeakKey = key;
    if (btnEl) btnEl.textContent = "ఆపు";
    yunAudioEl = new Audio(hit.audioTe);
    yunAudioEl.onended = function () {
      stopYunMp3();
      stopAllSpeech();
    };
    yunAudioEl.onerror = function () {
      stopYunMp3();
      origSpeakSmartBeforeMp3(text, defaultLang, btnEl);
    };
    yunAudioEl.play().catch(function () {
      stopYunMp3();
      origSpeakSmartBeforeMp3(text, defaultLang, btnEl);
    });
    return;
  }

  origSpeakSmartBeforeMp3(text, defaultLang, btnEl);
};

