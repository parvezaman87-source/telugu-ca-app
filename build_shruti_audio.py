import asyncio
import hashlib
import json
import re
from pathlib import Path
import edge_tts

VOICE_TE = "te-IN-ShrutiNeural"
VOICE_EN = "en-IN-NeerjaNeural"

audio_dir = Path("audio")
audio_dir.mkdir(exist_ok=True)

feed_path = Path("daily-feed.js")
raw = feed_path.read_text(encoding="utf-8-sig")
items, _ = json.JSONDecoder().raw_decode(raw[raw.index("["):])

quiz = []
qm = re.search(r"window\.LOCAL_DAILY_QUIZ\s*=\s*", raw)
if qm:
    pos = qm.end()
    while pos < len(raw) and raw[pos].isspace():
        pos += 1
    if pos < len(raw) and raw[pos] == "[":
        quiz, _ = json.JSONDecoder().raw_decode(raw[pos:])

def make_key(text):
    return hashlib.md5(re.sub(r"\s+", " ", text).strip().encode("utf-8")).hexdigest()[:12]

async def gen_one(text, voice, out_path):
    if out_path.exists() and out_path.stat().st_size > 1000:
        return
    comm = edge_tts.Communicate(text, voice, rate="-4%")
    await comm.save(str(out_path))

async def main():
    audio_map = {}
    for it in items[:25]:
        t_te = str(it.get("title_te") or it.get("title") or "").strip()
        a_te = str(it.get("examA") or "").strip()
        full_te = ". ".join([x for x in [t_te, a_te] if x]).strip()
        if full_te and re.search(r"[\u0C00-\u0C7F]", full_te):
            k = make_key(full_te)
            out = audio_dir / f"te_{k}.mp3"
            await gen_one(full_te, VOICE_TE, out)
            audio_map[k] = f"audio/te_{k}.mp3"
            it["audioTe"] = f"audio/te_{k}.mp3"

    feed_path.write_text(
        "window.LOCAL_DAILY_NEWS = "
        + json.dumps(items, ensure_ascii=False, indent=2)
        + ";\nwindow.LOCAL_DAILY_QUIZ = "
        + json.dumps(quiz, ensure_ascii=False, indent=2)
        + ";\n",
        encoding="utf-8",
    )
    Path("audio-map.js").write_text(
        "window.YUN_AUDIO_MAP = " + json.dumps(audio_map, indent=2) + ";\n",
        encoding="utf-8",
    )
    print(f"OK: Generated {len(audio_map)} Shruti Telugu lady MP3 files")

asyncio.run(main())
