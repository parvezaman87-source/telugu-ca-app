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

def make_key(text: str) -> str:
    return hashlib.md5(re.sub(r"\s+", " ", text).strip().encode("utf-8")).hexdigest()[:12]

async def gen_one(text: str, voice: str, out_path: Path) -> None:
    if out_path.exists() and out_path.stat().st_size > 1000:
        return
    comm = edge_tts.Communicate(text, voice, rate="-4%")
    await comm.save(str(out_path))

async def main() -> None:
    audio_map = {}
    for it in items[:25]:
        t_te = str(it.get("title_te") or it.get("title") or "").strip()
        a_te = str(it.get("examA") or "").strip()
        full_te = ". ".join([x for x in [t_te, a_te] if x]).strip()
        if full_te and re.search(r"[\u0C00-\u0C7F]", full_te):
            k_te = make_key(full_te)
            out_te = audio_dir / f"te_{k_te}.mp3"
            await gen_one(full_te, VOICE_TE, out_te)
            rel_te = f"audio/te_{k_te}.mp3"
            audio_map[k_te] = rel_te
            it["audioHash"] = k_te
            it["audioTe"] = rel_te

        t_en = str(it.get("title_en") or "").strip()
        if not t_en or re.search(r"[\u0C00-\u0C7F]", t_en):
            t_en = str(it.get("examQEn") or "").strip()
        a_en = str(it.get("examAEn") or "").strip()
        full_en = ". ".join([x for x in [t_en, a_en] if x]).strip()
        if full_en and not re.search(r"[\u0C00-\u0C7F]", full_en):
            k_en = make_key(full_en)
            out_en = audio_dir / f"en_{k_en}.mp3"
            await gen_one(full_en, VOICE_EN, out_en)
            rel_en = f"audio/en_{k_en}.mp3"
            audio_map[k_en] = rel_en
            it["audioHashEn"] = k_en
            it["audioEn"] = rel_en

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
    print(f"OK: Generated {len(audio_map)} Shruti (TE) & Neerja (EN) MP3 entries")

if __name__ == "__main__":
    asyncio.run(main())
