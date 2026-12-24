let appLang = "te";
try { if (localStorage.getItem("te_ca_lang") === "en") appLang = "en"; } catch (e) {}

const enWords = {
  "\u0C05\u0C28\u0C4D\u0C28\u0C40": "All",
  "\u0C08\u0C30\u0C4B\u0C1C\u0C41": "Today",
  "\u0C28\u0C3F\u0C28\u0C4D\u0C28": "Yesterday",
  "\u0C24\u0C46\u0C32\u0C02\u0C17\u0C3E\u0C23": "Telangana",
  "\u0C06\u0C02\u0C27\u0C4D\u0C30\u0C2A\u0C4D\u0C30\u0C26\u0C47\u0C36\u0C4D": "Andhra Pradesh",
  "\u0C1C\u0C3E\u0C24\u0C40\u0C2F\u0C02": "National",
  "\u0C05\u0C02\u0C24\u0C30\u0C4D\u0C1C\u0C3E\u0C24\u0C40\u0C2F\u0C02": "International",
  "\u0C38\u0C48\u0C28\u0C4D\u0C38\u0C4D & \u0C1F\u0C46\u0C15\u0C4D": "Science & Tech",
  "\u0C06\u0C30\u0C4D\u0C25\u0C3F\u0C15\u0C02": "Economy",
  "\u0C15\u0C4D\u0C30\u0C40\u0C21\u0C32\u0C41": "Sports",
  "\u0C05\u0C35\u0C3E\u0C30\u0C4D\u0C21\u0C41\u0C32\u0C41": "Awards",
  "\u0C2C\u0C41\u0C15\u0C4D\u200C\u0C2E\u0C3E\u0C30\u0C4D\u0C15\u0C4D": "Bookmark",
  "\u0C38\u0C47\u0C35\u0C4D \u0C05\u0C2F\u0C3F\u0C02\u0C26\u0C3F": "Saved",
  "\u0C24\u0C4A\u0C32\u0C17\u0C3F\u0C02\u0C1A\u0C41": "Delete",
  "\u0C2A\u0C42\u0C30\u0C4D\u0C24\u0C3F \u0C15\u0C25\u0C28\u0C02 \u0C1A\u0C26\u0C35\u0C02\u0C21\u0C3F \u2197": "Read full article \u2197",
  "\u0C08 \u0C35\u0C3F\u0C2D\u0C3E\u0C17\u0C02\u0C32\u0C4B \u0C2A\u0C4D\u0C30\u0C38\u0C4D\u0C24\u0C41\u0C24\u0C02 \u0C35\u0C3E\u0C30\u0C4D\u0C24\u0C32\u0C41 \u0C32\u0C47\u0C35\u0C41.": "No news items in this section right now."
};

const enMonthsMap = {
  "\u0C1C\u0C28\u0C35\u0C30\u0C3F": "January",
  "\u0C2B\u0C3F\u0C2C\u0C4D\u0C30\u0C35\u0C30\u0C3F": "February",
  "\u0C2E\u0C3E\u0C30\u0C4D\u0C1A\u0C3F": "March",
  "\u0C0F\u0C2A\u0C4D\u0C30\u0C3F\u0C32\u0C4D": "April",
  "\u0C2E\u0C47": "May",
  "\u0C1C\u0C42\u0C28\u0C4D": "June",
  "\u0C1C\u0C42\u0C32\u0C48": "July",
  "\u0C06\u0C17\u0C38\u0C4D\u0C1F\u0C41": "August",
  "\u0C38\u0C46\u0C2A\u0C4D\u0C1F\u0C46\u0C02\u0C2C\u0C30\u0C4D": "September",
  "\u0C05\u0C15\u0C4D\u0C1F\u0C4B\u0C2C\u0C30\u0C4D": "October",
  "\u0C28\u0C35\u0C02\u0C2C\u0C30\u0C4D": "November",
  "\u0C21\u0C3F\u0C38\u0C46\u0C02\u0C2C\u0C30\u0C4D": "December"
};

const enNewsById = {
  2026122101: { title: "Telangana Police wins overall championship at 70th All India Police Duty Meet", summary: "Telangana Police won the overall championship at the 70th All India Police Duty Meet 2026-27 held in Mumbai from December 15 to 20." },
  2026122102: { title: "NITI Aayog releases QRAF to assess quantum cyber risks", summary: "NITI Aayog released the Quantum Risk Assessment Framework (QRAF) to evaluate cybersecurity risks from quantum computing." },
  2026122103: { title: "Indian Army launches first indigenous military AI model PRATHAM AI", summary: "The Indian Army launched its first indigenous military large language model, PRATHAM AI." },
  2026122104: { title: "RBI approves Kotak Mahindra Bank to acquire up to 9.99% stake", summary: "RBI approved Kotak Mahindra Bank to acquire up to 9.99% stake each in IndusInd Bank and Ujjivan Small Finance Bank." },
  2026122105: { title: "India hands over 2027 BRICS presidency to China", summary: "After concluding its 2026 presidency at the fourth BRICS meeting in Jaipur, India handed over the 2027 presidency to China." },
  2026122106: { title: "India wins U-19 Women's Asia Cup title", summary: "India defeated Sri Lanka by 65 runs in the Dubai final to win the U-19 Women's Asia Cup." },
  1: { title: "Smart sensors for rural drinking water monitoring in Telangana", summary: "A digital dashboard was launched to monitor water quality and supply timings in real time at the gram panchayat level." }
};
function translateLiveHeadline(title) {
  const t = String(title || "").toLowerCase();
  if (t.includes("\u0C35\u0C3F\u0C26\u0C4D\u0C2F\u0C3E\u0C35\u0C4D\u0C2F\u0C35\u0C38\u0C4D\u0C25")) return "New reform in Telangana education system";
  if (t.includes("25 \u0C38\u0C3E\u0C02\u0C15\u0C47\u0C24\u0C3F\u0C15")) return "NITI Aayog focuses on 25 emerging technologies including drones and robotics";
  if (t.includes("ap governance") || t.includes("\u0C28\u0C40\u0C24\u0C3F \u0C06\u0C2F\u0C4B\u0C17\u0C4D")) return "Andhra Pradesh plans state-level NITI Aayog governance model";
  if (t.includes("\u0C1C\u0C40\u0C0E\u0C38\u0C4D\u0C1F\u0C40") || t.includes("\u0C1C\u0C40\u0C0E\u0C38\u0C4D\u200C\u0C1F\u0C40")) return "Key GST law amendments: arrest powers curtailed, prosecution threshold raised";
  if (t.includes("\u0C1C\u0C4020") || t.includes("g20")) return "G20 Summit: Key global policy discussions";
  if (t.includes("\u0C15\u0C4D\u0C35\u0C3E\u0C02\u0C1F\u0C02") && t.includes("29")) return "Andhra Pradesh signs 29 agreements including Amaravati Quantum Computing Centre";
  if (t.includes("\u0C15\u0C4D\u0C35\u0C3E\u0C02\u0C1F\u0C02")) return "Amaravati positioned as a global quantum technology hub";
  if (t.includes("\u0C06\u0C2A\u0C30\u0C47\u0C37\u0C28\u0C4D \u0C24\u0C4D\u0C30\u0C3F\u0C36\u0C42\u0C32\u0C4D")) return "Police conduct Operation Trishul awareness session at Kathipudi, Annavaram";
  if (t.includes("\u0C06\u0C38\u0C3F\u0C2F\u0C3E \u0C15\u0C2A\u0C4D") || t.includes("asia cup")) return "India wins U-19 Women's T20 Asia Cup title";
  return title;
}

const enQuizData = [
  { q: "Which institutions jointly developed the indigenous 10-qubit superconducting quantum processor unveiled in Amaravati?", options: ["Qubit Force and Qubitech", "Srishti Quantum and SRM-IST", "Wipro and IIT Kharagpur", "C-DAC and L&T"], explanation: "Srishti Quantum and SRM-IST jointly developed the 10-qubit processor unveiled in Amaravati." },
  { q: "Which system did ISRO test to keep the Gaganyaan capsule upright after splashdown at sea?", options: ["Crew Module Uprighting System (CMUS)", "Crew Escape System (CES)", "Service Module Propulsion Unit", "Low-Orbit Stabilizer"], explanation: "The CMUS functional validation test was conducted at LPSC Thiruvananthapuram with VSSC on December 18, 2026." },
  { q: "Which state police won the overall championship at the 70th All India Police Duty Meet 2026-27 in Mumbai?", options: ["Telangana Police", "Maharashtra Police", "Andhra Pradesh Police", "Karnataka Police"], explanation: "Telangana Police won the overall championship at the 70th All India Police Duty Meet." }
];

function formatDateByLang(dateStr) {
  let out = String(dateStr || "");
  if (appLang === "en") Object.keys(enMonthsMap).forEach(m => { out = out.replace(m, enMonthsMap[m]); });
  return out;
}
function applyFullLanguage() {
  const isEn = appLang === "en";
  document.documentElement.lang = isEn ? "en" : "te";
    const h1 = document.querySelector("header h1");
  const hp = document.querySelector("header p");
  const headerText = isEn ? "Daily Current Affairs (Telugu / English)" : "\u0C21\u0C48\u0C32\u0C40 \u0C15\u0C30\u0C46\u0C02\u0C1F\u0C4D \u0C05\u0C2B\u0C48\u0C30\u0C4D\u0C38\u0C4D (\u0C24\u0C46\u0C32\u0C41\u0C17\u0C41 / English)";
  const subText = isEn
    ? "UPSC, TGPSC, APPSC, SI, DSC, SSC & RRB Practice App"
    : "UPSC, TGPSC, APPSC, SI, DSC, SSC & RRB ప్రాక్టీస్ యాప్ / Practice App";
  document.title = headerText;
  if (h1) h1.textContent = headerText;
  if (hp) hp.textContent = subText;

  if (themeToggleBtn) themeToggleBtn.textContent = isEn ? (isDark ? "Light Mode" : "Dark Mode") : (isDark ? "\u0C32\u0C48\u0C1F\u0C4D \u0C2E\u0C4B\u0C21\u0C4D" : "\u0C21\u0C3E\u0C30\u0C4D\u0C15\u0C4D \u0C2E\u0C4B\u0C21\u0C4D");
  if (pdfBtn) pdfBtn.textContent = isEn ? "Save PDF" : "PDF \u0C38\u0C47\u0C35\u0C4D";
  const wBtn = document.getElementById("weekly-bm-pdf-btn");
  if (wBtn) wBtn.textContent = isEn ? "Weekly Bookmark PDF" : "\u0C35\u0C3E\u0C30\u0C2A\u0C41 \u0C2C\u0C41\u0C15\u0C4D\u200C\u0C2E\u0C3E\u0C30\u0C4D\u0C15\u0C4D PDF";
  const lBtn = document.getElementById("lang-toggle-btn");
  if (lBtn) lBtn.textContent = isEn ? "\u0C24\u0C46\u0C32\u0C41\u0C17\u0C41" : "English";

  document.querySelectorAll(".tab-btn").forEach(b => {
    const k = b.dataset.tab;
    if (k === "news") b.textContent = isEn ? "News" : "\u0C35\u0C3E\u0C30\u0C4D\u0C24\u0C32\u0C41";
    else if (k === "bookmarks") b.innerHTML = isEn ? `Bookmarks (<span id="bm-count">${bookmarks.length}</span>)` : `\u0C2C\u0C41\u0C15\u0C4D\u200C\u0C2E\u0C3E\u0C30\u0C4D\u0C15\u0C4D\u0C38\u0C4D (<span id="bm-count">${bookmarks.length}</span>)`;
    else if (k === "quiz") b.textContent = isEn ? "MCQ Quiz" : "MCQ \u0C15\u0C4D\u0C35\u0C3F\u0C1C\u0C4D";
    else if (k === "add") b.textContent = isEn ? "+ Add News" : "+ \u0C35\u0C3E\u0C30\u0C4D\u0C24 \u0C1A\u0C47\u0C30\u0C4D\u0C1A\u0C41";
  });

  if (searchInput) searchInput.placeholder = isEn ? "Search by topic or keyword..." : "\u0C05\u0C02\u0C36\u0C02 \u0C32\u0C47\u0C26\u0C3E \u0C15\u0C40\u0C35\u0C30\u0C4D\u0C21\u0C4D\u200C\u0C24\u0C4B \u0C35\u0C46\u0C24\u0C15\u0C02\u0C21\u0C3F...";
  const resetBtn = document.getElementById("reset-quiz");
  if (resetBtn) resetBtn.textContent = isEn ? "Reset Quiz" : "\u0C2E\u0C33\u0C4D\u0C32\u0C40 \u0C30\u0C3E\u0C2F\u0C02\u0C21\u0C3F";
  if (exportBtn) exportBtn.textContent = isEn ? "Download JSON (Export)" : "JSON \u0C21\u0C4C\u0C28\u0C4D\u200C\u0C32\u0C4B\u0C21\u0C4D (Export)";
  if (categoryInput) categoryInput.querySelectorAll("option").forEach(o => { o.textContent = isEn ? (enWords[o.value] || o.value) : o.value; });

  if (isEn) {
    document.querySelectorAll(".filter-btn, .badge, .bookmark-btn, .delete-btn, .read-more-link, .empty").forEach(el => {
      const txt = el.textContent.trim();
      if (enWords[txt]) el.textContent = enWords[txt];
    });
    const visible = getAllNews().filter(item => {
      const d = normalizeDateText(item.date);
      const okTab = activeTab === "bookmarks" ? bookmarks.includes(item.id) : true;
      const okDate = activeDateFilter === "all" || (activeDateFilter === "today" && d === getTeluguDateByOffset(0)) || (activeDateFilter === "yesterday" && d === getTeluguDateByOffset(-1));
      const okCat = activeCategory === "\u0C05\u0C28\u0C4D\u0C28\u0C40" || item.category === activeCategory;
      const q = searchInput.value.trim().toLowerCase();
      const okQ = !q || item.title.toLowerCase().includes(q) || item.summary.toLowerCase().includes(q) || item.category.toLowerCase().includes(q);
      return okTab && okDate && okCat && okQ;
    });
    newsList.querySelectorAll("article.card").forEach((card, i) => {
      const item = visible[i];
      if (!item) return;
      const h3 = card.querySelector("h3"), p = card.querySelector("p"), dt = card.querySelector(".date");
      if (enNewsById[item.id]) {
        if (h3) h3.textContent = enNewsById[item.id].title;
        if (p) p.textContent = enNewsById[item.id].summary;
      } else {
        if (h3) h3.textContent = translateLiveHeadline(item.title);
        if (p && p.textContent.includes("\u0C2E\u0C42\u0C32\u0C02:")) p.textContent = p.textContent.replace("\u0C2E\u0C42\u0C32\u0C02:", "Source:");
      }
      if (dt) dt.textContent = formatDateByLang(item.date);
    });
    const allQ = getAllQuiz();
    quizList.querySelectorAll(".card").forEach((card, i) => {
      const idx = quizData.indexOf(allQ[i]);
      if (idx >= 0 && enQuizData[idx]) {
        const h3 = card.querySelector("h3");
        if (h3) h3.textContent = (i + 1) + ". " + enQuizData[idx].q;
        card.querySelectorAll(".option-btn").forEach((ob, oi) => { if (enQuizData[idx].options[oi]) ob.textContent = enQuizData[idx].options[oi]; });
        const exp = card.querySelector("p");
        if (exp) exp.textContent = "Explanation: " + enQuizData[idx].explanation;
      }
    });
  }
}
const EXAM_HIDE_WORDS = [
  "సీజ్", "కేసు", "ఢీకొట్టిన", "ప్రమాదం", "రోడ్డు ప్రమాదం", "హత్య",
  "ఆత్మహత్య", "దొంగతనం", "దొంగ", "అరెస్ట్", "దాడి", "ఘర్షణ", "మృతి",
  "గాయాలు", "పోలీసుల అదుపులో", "సినిమా", "హీరో", "హీరోయిన్", "ట్రైలర్",
  "రాశిఫలాలు", "వాస్తు", "బంగారం ధర", "వెండి ధర", "బస్సు", "గేదెలు",
  "ముగ్గు", "వైరల్", "సెలవులు", "హాలిడేస్", "అబద్ధాలు", "e paper",
  "allu arjun", "actor", "egg latest news", "toll gate", "sitemap", ".xml",
  "accident", "seized", "murder", "suicide", "theft", "robbery",
  "arrested", "clash", "injured", "killed", "box office", "trailer",
  "horoscope", "gold rate", "silver rate", "viral", "crime", "fertilizer jihad"
];



function hideNonExamCards() {
  if (!newsList) return;
  newsList.querySelectorAll("article.card").forEach(function (card) {
    const h3 = card.querySelector("h3");
    const txt = (h3 ? h3.textContent : "").toLowerCase();
    const isGeneral = EXAM_HIDE_WORDS.some(function (w) {
      return txt.includes(w.toLowerCase());
    });
    card.style.display = isGeneral ? "none" : "";
  });
}


const _rn = renderNews;
renderNews = function () {
  _rn();
  applyFullLanguage();
  hideNonExamCards();
};

const _rf = renderFilters; renderFilters = function () { _rf(); applyFullLanguage(); };
const _rq = renderQuiz; renderQuiz = function () { _rq(); applyFullLanguage(); };
if (!document.getElementById("lang-toggle-btn") && themeToggleBtn && themeToggleBtn.parentNode) {
  const b = document.createElement("button");
  b.type = "button";
  b.id = "lang-toggle-btn";
  b.className = "ctrl-btn";
  themeToggleBtn.parentNode.insertBefore(b, themeToggleBtn);
  b.onclick = () => {
    appLang = appLang === "te" ? "en" : "te";
    try { localStorage.setItem("te_ca_lang", appLang); } catch (e) {}
    renderFilters();
    renderNews();
    if (activeTab === "quiz") renderQuiz();
  };
}
renderFilters();
renderNews();