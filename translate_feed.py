import json
import pathlib
import re
from deep_translator import GoogleTranslator

tr = GoogleTranslator(source="te", target="en")
te_re = re.compile(r"[\u0C00-\u0C7F]")
cache = {}

def to_en(text: str) -> str:
    s = (text or "").strip()
    if not s or not te_re.search(s):
        return s
    if s not in cache:
        try:
            cache[s] = tr.translate(s) or s
        except Exception:
            return s
    return cache[s]

p = pathlib.Path("daily-feed.js")
raw = p.read_text(encoding="utf-8")
start = raw.find("[")
data, _ = json.JSONDecoder().raw_decode(raw[start:])

count = 0
for it in data:
    t_te = str(it.get("title_te") or it.get("title") or "").strip()
    if t_te and te_re.search(t_te):
        it["title_te"] = t_te
    t_en = str(it.get("title_en") or "").strip()
    if not t_en or te_re.search(t_en):
        translated = to_en(t_te or t_en)
        if translated and not te_re.search(translated):
            it["title_en"] = translated
            count += 1
    s_te = str(it.get("summary_te") or it.get("summary") or "").strip()
    if s_te and te_re.search(s_te):
        it["summary_te"] = s_te
    s_en = str(it.get("summary_en") or "").strip()
    if not s_en or te_re.search(s_en):
        translated_s = to_en(s_te or s_en)
        if translated_s and not te_re.search(translated_s):
            it["summary_en"] = translated_s

p.write_text(
    "window.LOCAL_DAILY_NEWS = " + json.dumps(data, ensure_ascii=False, indent=2) + ";\n",
    encoding="utf-8",
)
print("Translated titles:", count)
