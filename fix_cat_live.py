import re
from pathlib import Path

INTL = "\u0c05\u0c02\u0c24\u0c30\u0c4d\u0c1c\u0c3e\u0c24\u0c40\u0c2f\u0c02"
patch = f"""
/* === NORMALIZE_INTL_CATEGORY === */
if (Array.isArray(window.LOCAL_DAILY_NEWS)) {{
  window.LOCAL_DAILY_NEWS.forEach(function (it) {{
    if (!it) return;
    var c = String(it.category || "").trim().toLowerCase();
    if (c === "international" || c === "world" || c === "global" || c.indexOf("\\u0c05\\u0c02\\u0c24\\u0c30\\u0c4d\\u0c1c\\u0c3e\\u0c24") !== -1) {{
      it.category = "{INTL}";
    }}
  }});
}}
if (navigator.serviceWorker && navigator.serviceWorker.getRegistrations) {{
  navigator.serviceWorker.getRegistrations().then(function (regs) {{
    regs.forEach(function (r) {{ r.unregister(); }});
  }});
}}
if (window.caches && caches.keys) {{
  caches.keys().then(function (keys) {{
    keys.forEach(function (k) {{ caches.delete(k); }});
  }});
}}
"""

sp = Path("script.js")
s = sp.read_text(encoding="utf-8-sig")
if "/* === NORMALIZE_INTL_CATEGORY === */" in s:
    s = s.split("/* === NORMALIZE_INTL_CATEGORY === */")[0].rstrip()
sp.write_text(patch.lstrip() + "\n" + s + "\n", encoding="utf-8")

ip = Path("index.html")
h = ip.read_text(encoding="utf-8-sig")
h = re.sub(r"daily-feed\.js(\?v=[^\"']+)?", "daily-feed.js?v=202612311150", h)
h = re.sub(r"script\.js(\?v=[^\"']+)?", "script.js?v=202612311150", h)
ip.write_text(h, encoding="utf-8")
print("OK: Category normalized and old service worker cache cleared")
