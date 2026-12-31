@echo off
setlocal EnableExtensions
chcp 65001 >nul
set "PYTHONUTF8=1"
set "PYTHONIOENCODING=utf-8"
set "APP_DIR=C:\Users\Aman\OneDrive\Desktop\telugu-ca-app"
set "LOG_FILE=%APP_DIR%\sync.log"
cd /d "%APP_DIR%" || exit /b 1
echo ======================================== >> "%LOG_FILE%"
echo [%date% %time%] Auto sync started >> "%LOG_FILE%"
set "PY_CMD=python"
where python >nul 2>&1
if errorlevel 1 (
  where py >nul 2>&1
  if errorlevel 1 (
    echo [%date% %time%] ERROR: Python not found in PATH >> "%LOG_FILE%"
    exit /b 1
  )
  set "PY_CMD=py -3"
)
%PY_CMD% "%APP_DIR%\update_feed.py" >> "%LOG_FILE%" 2>&1
if errorlevel 1 (
  echo [%date% %time%] First run failed, retrying after 20s... >> "%LOG_FILE%"
  timeout /t 20 /nobreak >nul
  %PY_CMD% "%APP_DIR%\update_feed.py" >> "%LOG_FILE%" 2>&1
  if errorlevel 1 (
    echo [%date% %time%] ERROR: update_feed.py failed after retry >> "%LOG_FILE%"
    exit /b 1
  )
)
%PY_CMD% "%APP_DIR%\clean_feed.py" >> "%LOG_FILE%" 2>&1
if errorlevel 1 (
  echo [%date% %time%] ERROR: clean_feed.py failed >> "%LOG_FILE%"
  exit /b 1
)
git status --porcelain daily-feed.js index.html sw.js style.css | findstr /r "." >nul
if errorlevel 1 (
  echo [%date% %time%] No changes in daily-feed.js, index.html, sw.js, or style.css >> "%LOG_FILE%"
) else (
  git add daily-feed.js index.html sw.js style.css >> "%LOG_FILE%" 2>&1
  git commit -m "Auto daily exam news sync" >> "%LOG_FILE%" 2>&1
  if errorlevel 1 (
    echo [%date% %time%] ERROR: git commit failed >> "%LOG_FILE%"
    exit /b 1
  )
  git pull --rebase origin main >> "%LOG_FILE%" 2>&1
  if errorlevel 1 (
    echo [%date% %time%] ERROR: git pull --rebase failed >> "%LOG_FILE%"
    exit /b 1
  )
  git push origin main >> "%LOG_FILE%" 2>&1
  if errorlevel 1 (
    echo [%date% %time%] ERROR: git push failed >> "%LOG_FILE%"
    exit /b 1
  )
)
echo [%date% %time%] Auto sync finished >> "%LOG_FILE%"
endlocal
python filter_non_exam.py
exit /b 0
