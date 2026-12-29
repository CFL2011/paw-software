@echo off
cd /d "%~dp0"
echo Keep this window open while using PAW.
if exist "%~dp0node.exe" (
  "%~dp0node.exe" scripts\local.mjs
  pause
  exit /b
)
where node >nul 2>nul
if errorlevel 1 (
  echo Install Node.js 24 or newer first.
  pause
  exit /b 1
)
node scripts\local.mjs
pause
