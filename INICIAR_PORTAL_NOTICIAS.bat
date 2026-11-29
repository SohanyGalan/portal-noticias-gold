@echo off
chcp 65001 >nul
title SOHA NEWS - The Gold Standard in Global Journalism
cd /d "%~dp0"
echo.
echo   ==============================================
echo        S O H A   N E W S    -   Gold Editorial
echo   ==============================================
echo.
where node >nul 2>nul
if errorlevel 1 (
  echo   [X] Node.js no esta instalado. Descargalo en https://nodejs.org/
  pause
  exit /b 1
)
if not exist ".env" (
  echo   [i] Creando .env a partir de .env.example ...
  copy ".env.example" ".env" >nul
)
if not exist "node_modules" (
  echo   [i] Instalando dependencias por primera vez ...
  call npm install
)
echo   [OK] Abriendo http://localhost:3000 ...
start "" "http://localhost:3000"
node server.js
pause
