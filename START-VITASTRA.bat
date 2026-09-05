@echo off
setlocal
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo.
  echo Node.js bulunamadi.
  echo Once https://nodejs.org adresinden Node.js LTS surumunu kurun.
  echo Sonra bu dosyayi tekrar cift tiklayin.
  echo.
  pause
  exit /b 1
)

if not exist node_modules (
  echo Ilk kurulum yapiliyor...
  call npm install
  if errorlevel 1 (
    echo npm install basarisiz oldu.
    pause
    exit /b 1
  )
)

echo Vitastra baslatiliyor: http://localhost:3000
start "" "http://localhost:3000"
call npm run dev
