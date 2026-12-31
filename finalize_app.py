import re
from pathlib import Path
from PIL import Image

src = Path("icon-source.png")
if src.exists():
    img = Image.open(src).convert("RGBA")
    img.resize((512, 512), Image.LANCZOS).save("icon-512.png")
    img.resize((192, 192), Image.LANCZOS).save("icon-192.png")
    img.resize((180, 180), Image.LANCZOS).save("apple-touch-icon.png")
    img.resize((64, 64), Image.LANCZOS).save("favicon.png")

    ip = Path("index.html")
    h = ip.read_text(encoding="utf-8-sig")
    h = re.sub(r'\s*<link[^>]+rel="(?:icon|shortcut icon|apple-touch-icon)"[^>]*>', "", h, flags=re.I)
    tags = (
        '\n  <link rel="icon" type="image/png" href="favicon.png?v=202612311108">'
        '\n  <link rel="apple-touch-icon" sizes="180x180" href="apple-touch-icon.png?v=202612311108">'
    )
    h = h.replace("</head>", tags + "\n</head>", 1)
    ip.write_text(h, encoding="utf-8")
    print("OK: Yun app icons updated")
else:
    print("SKIP: Save icon-source.png first for icons")

for py_file in Path(".").glob("*.py"):
    txt = py_file.read_text(encoding="utf-8-sig")
    if 'High Courts issue writs' in txt and 'if any(k in low for k in ["హైకోర్టు", "high court"]):' in txt:
        cleaned = re.sub(
            r'\n\s*if any\(k in low for k in \["హైకోర్టు", "high court"\]\):.*?\n\s*return q_te, a_te, q_en, a_en\n',
            "\n",
            txt,
            flags=re.S,
        )
        py_file.write_text(cleaned, encoding="utf-8")
        print(f"OK: Removed Article 226 rule from {py_file.name}")
