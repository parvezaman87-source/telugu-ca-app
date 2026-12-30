@echo off

chcp 65001 >nul

set PYTHONUTF8=1

set PYTHONIOENCODING=utf-8

cd /d "C:\Users\Aman\OneDrive\Desktop\telugu-ca-app"

echo [Tue 12/29/2026 11:50:15.93] Auto sync started >> sync_log.txt

python update_feed.py >> sync_log.txt 2>&1

if errorlevel 1 exit /b 1

python clean_feed.py >> sync_log.txt 2>&1

if errorlevel 1 exit /b 1

python -c "import re, time; from pathlib import Path; p=Path('index.html'); s=p.read_text(encoding='utf-8'); p.write_text(re.sub(r'script\.js\?v=[\x22\x27]+', f'script.js?v={int(time.time())}', s), encoding='utf-8'); print('index.html updated')" >> sync_log.txt 2>&1

git diff --quiet daily-feed.js index.html

if errorlevel 1 (

  git add daily-feed.js index.html

  git commit -m "Auto daily exam news sync" >> sync_log.txt 2>&1

  git push origin main >> sync_log.txt 2>&1

)

echo [Tue 12/29/2026 11:50:15.93] Auto sync finished >> sync_log.txt

