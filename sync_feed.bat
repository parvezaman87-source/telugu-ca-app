@echo off
setlocal
chcp 65001 >nul
set "PYTHONUTF8=1"
cd /d "C:\Users\Aman\OneDrive\Desktop\telugu-ca-app"
set "LOG=sync_log.txt"

if exist "%LOG%" (
  for %%F in ("%LOG%") do (
    if %%~zF GTR 512000 move /y "%LOG%" "sync_log.old.txt" >nul
  )
)

echo ======================================== >> "%LOG%"
echo [%date% %time%] Sync started >> "%LOG%"

python "C:\Users\Aman\OneDrive\Desktop\telugu-ca-app\update_feed.py" >> "%LOG%" 2>&1
if errorlevel 1 (
  echo [%date% %time%] ERROR: update_feed.py failed >> "%LOG%"
  exit /b 1
)

git diff --quiet daily-feed.js
if errorlevel 1 (
  git add daily-feed.js >> "%LOG%" 2>&1
  git commit -m "Auto daily exam news sync" >> "%LOG%" 2>&1
  git push origin main >> "%LOG%" 2>&1
  if errorlevel 1 (
    echo [%date% %time%] ERROR: git push failed >> "%LOG%"
    exit /b 1
  )
  echo [%date% %time%] Synced and pushed daily-feed.js >> "%LOG%"
) else (
  echo [%date% %time%] No changes in daily-feed.js >> "%LOG%"
)

endlocal
