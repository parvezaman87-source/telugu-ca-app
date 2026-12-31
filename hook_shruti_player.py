import re
from pathlib import Path

mp3_patch = """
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
  var key = String(text || "").replace(/\\s+/g, " ").trim();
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

  if (hit && hit.audioTe && /[\\u0C00-\\u0C7F]/.test(key)) {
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
"""

sp = Path("script.js")
s = sp.read_text(encoding="utf-8-sig")
if "/* === SHRUTI_MP3_FIRST_PLAYER === */" in s:
    s = s.split("/* === SHRUTI_MP3_FIRST_PLAYER === */")[0].rstrip()
sp.write_text(s + "\n" + mp3_patch, encoding="utf-8")

ip = Path("index.html")
h = ip.read_text(encoding="utf-8-sig")
h = re.sub(r"script\.js(\?v=[^\"']+)?", "script.js?v=202612311104", h)
ip.write_text(h, encoding="utf-8")
print("OK: Shruti MP3 player connected")
