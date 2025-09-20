@echo off
title Test Chrome Kiosk Mode
echo ========================================
echo    Testing Chrome Kiosk Mode
echo ========================================
echo.

REM Set working directory to script location
cd /d "%~dp0"

echo Testing Chrome installation...
where chrome >nul 2>nul
if %errorlevel% neq 0 (
    echo Chrome not found in PATH.
    echo Trying common Chrome locations...
    
    REM Try common Chrome installation paths
    if exist "C:\Program Files\Google\Chrome\Application\chrome.exe" (
        echo Found Chrome at: C:\Program Files\Google\Chrome\Application\chrome.exe
        "C:\Program Files\Google\Chrome\Application\chrome.exe" --version
        echo.
        echo Testing kiosk mode...
        start "" "C:\Program Files\Google\Chrome\Application\chrome.exe" --kiosk --disable-web-security --no-first-run --disable-infobars --disable-extensions --disable-plugins --disable-default-apps --disable-sync --disable-translate --hide-scrollbars --mute-audio --no-sandbox --disable-gpu --disable-dev-shm-usage "%~dp0kiosk.html"
    ) else if exist "C:\Program Files (x86)\Google\Chrome\Application\chrome.exe" (
        echo Found Chrome at: C:\Program Files (x86)\Google\Chrome\Application\chrome.exe
        "C:\Program Files (x86)\Google\Chrome\Application\chrome.exe" --version
        echo.
        echo Testing kiosk mode...
        start "" "C:\Program Files (x86)\Google\Chrome\Application\chrome.exe" --kiosk --disable-web-security --no-first-run --disable-infobars --disable-extensions --disable-plugins --disable-default-apps --disable-sync --disable-translate --hide-scrollbars --mute-audio --no-sandbox --disable-gpu --disable-dev-shm-usage "%~dp0kiosk.html"
    ) else (
        echo Chrome not found in common locations.
        echo Please install Chrome from: https://www.google.com/chrome/
        echo.
        echo Trying Edge instead...
        where msedge >nul 2>nul
        if %errorlevel% neq 0 (
            echo Edge not found either. Opening in default browser...
            start "" "kiosk.html"
        ) else (
            echo Starting with Microsoft Edge...
            msedge --kiosk --disable-web-security --no-first-run --disable-infobars --disable-extensions --disable-plugins --disable-default-apps --disable-sync --disable-translate --hide-scrollbars --mute-audio --no-sandbox --disable-gpu --disable-dev-shm-usage "%~dp0kiosk.html"
        )
    )
) else (
    echo Chrome found in PATH.
    chrome --version
    echo.
    echo Testing kiosk mode...
    chrome --kiosk --disable-web-security --no-first-run --disable-infobars --disable-extensions --disable-plugins --disable-default-apps --disable-sync --disable-translate --hide-scrollbars --mute-audio --no-sandbox --disable-gpu --disable-dev-shm-usage "%~dp0kiosk.html"
)

echo.
echo ========================================
echo Test completed.
echo ========================================
echo.
echo Press any key to exit...
pause >nul
