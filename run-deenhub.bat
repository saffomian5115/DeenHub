@echo off
title DeenHub Server
setlocal EnableExtensions
rem ============================================================
rem  DeenHub Auto-Run (Windows)
rem  Double-click: checks, build (first time), server, browser.
rem  Stop the app with Ctrl+C in this window.
rem  Optional: set PORT=3001 before running to use another port
rem  (NEXTAUTH_URL in web\.env.local must match the port).
rem  Optional: set NO_BROWSER=1 to skip auto-opening the browser.
rem ============================================================

cd /d "%~dp0web"
if not exist "package.json" goto wrongfolder

if not defined PORT set "PORT=3000"
set "URL=http://localhost:%PORT%"

echo.
echo ==========================================
echo   DeenHub Auto-Run
echo ==========================================
echo.

rem --- Check Node.js ---
where node >nul 2>&1
if errorlevel 1 goto nonode
where npm >nul 2>&1
if errorlevel 1 goto nonode
for /f "delims=" %%v in ('node -v 2^>nul') do set "NODEVER=%%v"
echo Node.js %NODEVER% mila.

rem --- Try to start MongoDB service (harmless if already running) ---
net start MongoDB >nul 2>&1
echo MongoDB service start karne ki koshish ki gayi.
echo (Agar pages khaali/error hain to services.msc se MongoDB Server start karo.)

rem --- Env file ---
if not exist ".env.local" (
    echo.
    echo .env.local nahi mili - .env.example se banayi ja rahi hai...
    copy /y ".env.example" ".env.local" >nul
    echo ZAROOR DEKHO: .env.local mein NEXTAUTH_SECRET ki jagah
    echo 32+ characters ki apni random secret likh do.
)
findstr /C:"NEXTAUTH_SECRET=sarfraz" ".env.local" >nul 2>&1
if not errorlevel 1 (
    echo.
    echo WARNING: NEXTAUTH_SECRET abhi template wala placeholder hai.
    echo .env.local mein 32+ characters ki random secret likh do, phir dobara chalao.
)

rem --- Packages ---
if not exist "node_modules\" (
    echo.
    echo Pehli baar packages install ho rahe hain - kuch minute lag sakte hain...
    call npm install
    if errorlevel 1 goto installfailed
)

rem --- Data warning (sirf pehli baar ke liye maloomat) ---
if not exist "node_modules\.cache\deenhub-hadith\" (
    echo.
    echo NOTE: Agar pages khaali dikhen to pehli baar ye commands chalao:
    echo   npm run seed:names
    echo   npm run seed:quran
    echo   npm run seed:hadith
    echo   npm run admin
)

rem --- Build (sirf pehli baar / jab .next na ho) ---
if not exist ".next\BUILD_ID" (
    echo.
    echo Pehli baar production build ban rahi hai - thoda waqt lagega...
    call npm run build
    if errorlevel 1 goto buildfailed
    echo Build tayyar hai.
) else (
    echo Production build pehle se mojood hai - seedha server start ho raha hai.
    echo (Code badla hai? web\.next folder delete karke dobara chalao.)
)

rem --- Browser auto-open (6 second baad) ---
if not defined NO_BROWSER (
    start /b powershell -NoProfile -ExecutionPolicy Bypass -Command "Start-Sleep -Seconds 6; Start-Process '%URL%'"
)

echo.
echo Server start ho raha hai: %URL%
echo Browser automatic khulega. Band karne ke liye Ctrl+C dabao.
echo.

call npm start -- -p %PORT%

echo.
echo Server band ho gaya.
pause
exit /b 0

:nonode
echo.
echo ERROR: Node.js nahi mila.
echo Pehle Node.js LTS install karo: https://nodejs.org
echo Phir ye file dobara chalao.
pause
exit /b 1

:installfailed
echo.
echo ERROR: npm install fail ho gaya. Internet aur upar wale messages check karo.
pause
exit /b 1

:buildfailed
echo.
echo ERROR: Build fail ho gaya. Upar wale error messages dekho.
echo Aam hal: MongoDB service start karo, phir dobara chalao.
pause
exit /b 1


:wrongfolder
echo.
echo ERROR: web\package.json nahi mila. Ye file repo ke deenhub root mein chalao.
pause
exit /b 1
