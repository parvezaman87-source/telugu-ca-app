(function () {
  const synth = window.speechSynthesis;
  let cachedVoices = [];
  let currentAudio = null;

  const FEMALE_HINTS = {
    te: ["shruti", "chitra", "padma", "kalpana", "female", "woman", "google తెలుగు", "te-in"],
    en: ["neerja", "heera", "veena", "kavya", "aditi", "raveena", "female", "woman", "en-in"]
  };

  function refreshVoices() {
    cachedVoices = synth ? synth.getVoices() : [];
  }

  if (synth) {
    refreshVoices();
    if ("onvoiceschanged" in synth) {
      synth.onvoiceschanged = refreshVoices;
    }
  }

  function scoreVoice(voice, langPrefix, hints) {
    const lang = (voice.lang || "").toLowerCase();
    const name = (voice.name || "").toLowerCase();
    let score = 0;

    if (lang === `${langPrefix}-in`) score += 100;
    else if (lang.startsWith(`${langPrefix}-`)) score += 50;
    else if (langPrefix === "en" && lang.includes("india")) score += 45;
    else return -1;

    hints.forEach((hint, idx) => {
      if (name.includes(hint)) score += 30 - idx;
    });

    if (name.includes("male") && !name.includes("female")) score -= 60;
    if (name.includes("mohan") || name.includes("prabhat") || name.includes("ravi")) {
      score -= 60;
    }
    if (name.includes("natural") || name.includes("neural") || name.includes("online")) {
      score += 15;
    }
    return score;
  }

  function pickIndianFemaleVoice(langPrefix) {
    if (!cachedVoices.length) refreshVoices();
    const hints = FEMALE_HINTS[langPrefix] || [];
    let best = null;
    let bestScore = -1;

    for (const v of cachedVoices) {
      const s = scoreVoice(v, langPrefix, hints);
      if (s > bestScore) {
        bestScore = s;
        best = v;
      }
    }
    return best;
  }

  function hasTelugu(text) {
    return /[\u0C00-\u0C7F]/.test(text || "");
  }

  function cleanForSpeech(text) {
    return String(text || "")
      .replace(/[•\t]+/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function stopSpeaking() {
    if (currentAudio) {
      currentAudio.pause();
      currentAudio.currentTime = 0;
      currentAudio = null;
    }
    if (synth) synth.cancel();
  }

  function playMp3(src, onFallback) {
    stopSpeaking();
    const audio = new Audio(src);
    currentAudio = audio;
    audio.onerror = () => {
      if (currentAudio === audio) {
        currentAudio = null;
        if (onFallback) onFallback();
      }
    };
    audio.play().catch(() => {
      if (currentAudio === audio) {
        currentAudio = null;
        if (onFallback) onFallback();
      }
    });
  }

  function speakText(text, forcedLang) {
    stopSpeaking();
    if (!synth) return;

    const cleaned = cleanForSpeech(text);
    if (!cleaned) return;

    const langPrefix = forcedLang || (hasTelugu(cleaned) ? "te" : "en");
    const utter = new SpeechSynthesisUtterance(cleaned);
    utter.lang = langPrefix === "te" ? "te-IN" : "en-IN";
    utter.rate = langPrefix === "te" ? 0.94 : 0.97;
    utter.pitch = 1.06;

    const voice = pickIndianFemaleVoice(langPrefix);
    if (voice) utter.voice = voice;

    synth.speak(utter);
  }

  function speakItem(item, mode = "te") {
    if (!item) return;

    if (mode === "en") {
      const enText = [item.title_en || item.title, item.examAEn]
        .filter(Boolean)
        .join(". ");
      if (item.audioEn) {
        playMp3(item.audioEn, () => speakText(enText, "en"));
        return;
      }
      speakText(enText, "en");
      return;
    }

    const teText = [item.title_te || item.title, item.examA]
      .filter(Boolean)
      .join(". ");
    if (item.audioTe) {
      playMp3(item.audioTe, () => speakText(teText, "te"));
      return;
    }
    speakText(teText, "te");
  }

  window.YunVoice = {
    speak: speakText,
    speakItem,
    stop: stopSpeaking,
    getVoices: () => ({
      te: pickIndianFemaleVoice("te"),
      en: pickIndianFemaleVoice("en")
    })
  };
})();
