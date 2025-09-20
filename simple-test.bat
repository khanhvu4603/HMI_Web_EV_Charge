@echo off
echo Testing Chrome...
echo.

REM Check if Chrome is in PATH
where chrome >nul 2>nul
if %errorlevel% neq 0 (
    echo Chrome not in PATH
    echo.
    echo Trying to find Chrome...
    
    if exist "C:\Program Files\Google\Chrome\Application\chrome.exe" (
        echo Found Chrome at: C:\Program Files\Google\Chrome\Application\chrome.exe
        echo Testing kiosk mode...
        start "" "C:\Program Files\Google\Chrome\Application\chrome.exe" --kiosk "%~dp0kiosk.html"
    ) else if exist "C:\Program Files (x86)\Google\Chrome\Application\chrome.exe" (
        echo Found Chrome at: C:\Program Files (x86)\Google\Chrome\Application\chrome.exe
        echo Testing kiosk mode...
        start "" "C:\Program Files (x86)\Google\Chrome\Application\chrome.exe" --kiosk "%~dp0kiosk.html"
    ) else (
        echo Chrome not found. Trying Edge...
        where msedge >nul 2>nul
        if %errorlevel% neq 0 (
            echo Edge not found either. Opening in default browser...
            start "" "kiosk.html"
        ) else (
            echo Starting with Edge...
            start "" msedge --kiosk "%~dp0kiosk.html"
        )
    )
) else (
    echo Chrome found in PATH
    echo Testing kiosk mode...
    start "" chrome --kiosk "%~dp0kiosk.html"
)

echo.
echo Test completed. Press any key to exit...
pause >nul
