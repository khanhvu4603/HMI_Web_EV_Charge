@echo off
title EV HMI - Payment System
color 0A
echo.
echo ========================================
echo    EV HMI - PAYMENT SYSTEM
echo ========================================
echo.

REM Kiểm tra Chrome
if not exist "C:\Program Files\Google\Chrome\Application\chrome.exe" (
    if not exist "C:\Program Files (x86)\Google\Chrome\Application\chrome.exe" (
        echo ERROR: Chrome not found!
        echo Please install Google Chrome first.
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
    echo Please install Python first.
    pause
    exit
)

REM Kill existing processes on port 5501
echo Checking port 5501...
netstat -an | find "5501" >nul
if not errorlevel 1 (
    echo Port 5501 is in use, killing existing process...
    for /f "tokens=5" %%a in ('netstat -ano ^| find "5501"') do taskkill /f /pid %%a >nul 2>&1
    timeout /t 2 /nobreak >nul
)

REM Start HTTP server
echo Starting HTTP server on port 5501...
start /min python -m http.server 5501
timeout /t 3 /nobreak >nul

REM Open Chrome
echo Opening Chrome...
start %CHROME_PATH% --new-window --app=http://localhost:5501/src/index.html

echo.
echo ========================================
echo    EV HMI STARTED SUCCESSFULLY
echo ========================================
echo.
echo Instructions:
echo 1. Press key '1' to open Card A
echo 2. Click "Sạc thanh toán trực tiếp"
echo 3. Enter amount (e.g., 100000)
echo 4. Press Enter to show QR code
echo.
echo To stop: Press Ctrl+C or close this window
echo.

REM Keep window open
pause

