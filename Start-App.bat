@echo off
cd /d "%~dp0"
call "%~dp0auto_sync.bat"
start "" msedge --app="file:///%~dp0index.html" --window-size=980,760
