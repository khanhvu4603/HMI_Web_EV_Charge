@echo off
title Quick Test - EV HMI
color 0A
echo.
echo ========================================
echo    QUICK TEST - EV HMI
echo ========================================
echo.

REM Kiểm tra Chrome
if not exist "C:\Program Files\Google\Chrome\Application\chrome.exe" (
    if not exist "C:\Program Files (x86)\Google\Chrome\Application\chrome.exe" (
        echo ERROR: Chrome not found!
        pause
        exit
    ) else (
        set CHROME_PATH="C:\Program Files (x86)\Google\Chrome\Application\chrome.exe"
    )
) else (
    set CHROME_PATH="C:\Program Files\Google\Chrome\Application\chrome.exe"
)

REM Kiểm tra Python
python --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Python not found!
    pause
    exit
)

REM Kill existing processes on port 5501
netstat -an | find "5501" >nul
if not errorlevel 1 (
    for /f "tokens=5" %%a in ('netstat -ano ^| find "5501"') do taskkill /f /pid %%a >nul 2>&1
    timeout /t 2 /nobreak >nul
)

REM Start HTTP server
echo Starting HTTP server...
start /min python -m http.server 5501
timeout /t 3 /nobreak >nul

REM Open Chrome
echo Opening Chrome...
start %CHROME_PATH% --new-window --app=http://localhost:5501/src/index.html

echo.
echo ========================================
echo    QUICK TEST STARTED
echo ========================================
echo.
echo Manual steps:
echo 1. Press key '1' to open Card A
echo 2. Click "Sạc thanh toán trực tiếp"
echo 3. Enter amount: 100,000
echo 4. Press Enter to show QR code
echo.
echo To stop: Press Ctrl+C or close this window
echo.

pause

