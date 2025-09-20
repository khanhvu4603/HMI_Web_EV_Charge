@echo off
echo Starting PLC WebSocket Server for EV-HMI-173x108-v2...
echo.

REM Check if Python is installed
python --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Python is not installed or not in PATH
    echo Please install Python 3.7+ and try again
    pause
    exit /b 1
)

REM Check if requirements are installed
echo Checking Python dependencies...
pip show pymodbus >nul 2>&1
if errorlevel 1 (
    echo Installing Python dependencies...
    pip install -r requirements.txt
    if errorlevel 1 (
        echo ERROR: Failed to install dependencies
        pause
        exit /b 1
    )
)

echo.
echo Starting PLC WebSocket Server...
echo Server will connect to PLC at 192.168.0.8:502
echo WebSocket will be available at ws://localhost:8765
echo.
echo Press Ctrl+C to stop the server
echo.

python ketnoi.py

pause

