from pathlib import Path
p = Path("update_feed.py")
lines = p.read_text(encoding="utf-8").splitlines()
host = "news." + "google." + "com"
et = "economictimes." + "indiatimes." + "com"
out = ["        url = 'https://" + host + "/rss/search?q=' + encoded + '&hl=' + hl + '&gl=' + gl + '&ceid=' + ceid" if l.strip().startswith("url =") else l.replace("site:https", "site:" + et) for l in lines]
p.write_text("\n".join(out) + "\n", encoding="utf-8")
print("FIXED LINES:", len(out))
