import re
from pathlib import Path

patch = """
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
      (/\\bmale\\b/.test(n) && !/female/.test(n))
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
    var isEnIn = l === "en-in" || /\\bindia\\b|neerja|heera|veena|kavya|aditi|raveena/.test(n);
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
  var key = String(text).replace(/\\s+/g, " ").trim();
  if (!key) return;

  if (btnEl) btnEl.setAttribute("data-listen-btn", "1");

  if (activeSpeakKey === key && window.speechSynthesis.speaking) {
    stopAllSpeech();
    return;
  }

  stopAllSpeech();
  activeSpeakKey = key;
  if (btnEl) btnEl.textContent = appLang === "en" ? "Stop" : "ఆపు";

  var hasTe = /[\\u0C00-\\u0C7F]/.test(key);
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
"""

sp = Path("script.js")
s = sp.read_text(encoding="utf-8-sig")
if "/* === PURE_INDIAN_WOMAN_TTS_OVERRIDE === */" in s:
    s = s.split("/* === PURE_INDIAN_WOMAN_TTS_OVERRIDE === */")[0].rstrip()
sp.write_text(s + "\n" + patch, encoding="utf-8")

ip = Path("index.html")
h = ip.read_text(encoding="utf-8-sig")
h = re.sub(r"script\.js(\?v=[^\"']+)?", "script.js?v=202612311058", h)
ip.write_text(h, encoding="utf-8")
print("OK: Telugu locked strictly to Indian Telugu lady voice (te-IN)")
