@echo off
title EV HMI 173x108 v2 - Windows Installation
echo ========================================
echo    EV HMI 173x108 v2 - Windows Setup
echo ========================================
echo.
echo Installing EV HMI on Windows...
echo.

REM Check if running as administrator
net session >nul 2>&1
if %errorLevel% == 0 (
    echo Running as Administrator - Good!
) else (
    echo Warning: Not running as Administrator
    echo Some features may not work properly.
    echo.
)

REM Install Node.js if not present
echo 1. Checking Node.js installation...
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo Node.js not found. Please install from: https://nodejs.org/
    echo Press any key to continue anyway...
    pause >nul
) else (
    echo Node.js found - Good!
)

REM Install dependencies
echo 2. Installing dependencies...
if exist package.json (
    npm install
    echo Dependencies installed successfully!
) else (
    echo package.json not found. Skipping npm install.
)

REM Create desktop shortcut
echo 3. Creating desktop shortcut...
set "desktop=%USERPROFILE%\Desktop"
set "currentDir=%~dp0"
echo [InternetShortcut] > "%desktop%\EV HMI Kiosk.url"
echo URL=file:///%currentDir%kiosk.html >> "%desktop%\EV HMI Kiosk.url"
echo IconFile=%currentDir%kiosk.html >> "%desktop%\EV HMI Kiosk.url"
echo IconIndex=0 >> "%desktop%\EV HMI Kiosk.url"

REM Create start menu shortcut
echo 4. Creating start menu shortcut...
set "startMenu=%APPDATA%\Microsoft\Windows\Start Menu\Programs"
mkdir "%startMenu%\EV HMI" 2>nul
echo [InternetShortcut] > "%startMenu%\EV HMI\EV HMI Kiosk.url"
echo URL=file:///%currentDir%kiosk.html >> "%startMenu%\EV HMI\EV HMI Kiosk.url"
echo IconFile=%currentDir%kiosk.html >> "%startMenu%\EV HMI\EV HMI Kiosk.url"
echo IconIndex=0 >> "%startMenu%\EV HMI\EV HMI Kiosk.url"

REM Create startup shortcut
echo 5. Creating startup shortcut...
set "startup=%APPDATA%\Microsoft\Windows\Start Menu\Programs\Startup"
echo [InternetShortcut] > "%startup%\EV HMI Auto Start.url"
echo URL=file:///%currentDir%kiosk.html >> "%startup%\EV HMI Auto Start.url"
echo IconFile=%currentDir%kiosk.html >> "%startup%\EV HMI Auto Start.url"
echo IconIndex=0 >> "%startup%\EV HMI Auto Start.url"

REM Create registry entries for better performance
echo 6. Optimizing Windows settings...
reg add "HKEY_CURRENT_USER\Software\Microsoft\Windows\CurrentVersion\Internet Settings" /v "DisableBackgroundMode" /t REG_DWORD /d 1 /f >nul 2>&1
reg add "HKEY_CURRENT_USER\Software\Microsoft\Windows\CurrentVersion\Internet Settings" /v "DisableBackgroundMode" /t REG_DWORD /d 1 /f >nul 2>&1

echo.
echo ========================================
echo Installation completed successfully!
echo ========================================
echo.
echo Shortcuts created:
echo - Desktop: EV HMI Kiosk
echo - Start Menu: EV HMI ^> EV HMI Kiosk
echo - Startup: EV HMI Auto Start
echo.
echo To start EV HMI manually:
echo   Double-click kiosk.bat
echo.
echo To start automatically on boot:
echo   The startup shortcut has been created
echo.
echo Press any key to exit...
pause >nul

