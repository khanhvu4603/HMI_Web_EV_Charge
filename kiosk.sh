#!/bin/bash

echo "========================================"
echo "   EV HMI 173x108 v2 - Kiosk Mode"
echo "========================================"
echo
echo "Starting EV HMI in Kiosk Mode..."
echo

# Set working directory to script location
cd "$(dirname "$0")"

# Detect if running on Raspberry Pi
if grep -q "Raspberry Pi" /proc/cpuinfo 2>/dev/null; then
    echo "Raspberry Pi detected - Optimizing for Pi 4..."
    PI_MODE=true
else
    echo "Standard Linux system detected..."
    PI_MODE=false
fi

# Check if port 5501 is already in use
if lsof -Pi :5501 -sTCP:LISTEN -t >/dev/null 2>&1; then
    echo "Port 5501 is already in use. Killing existing process..."
    lsof -ti:5501 | xargs kill -9 2>/dev/null || true
    sleep 1
fi

# Start Python HTTP server in background
echo "Starting HTTP server on port 5501..."
python3 -m http.server 5501 > /dev/null 2>&1 &
SERVER_PID=$!

# Wait for server to start and verify
sleep 3
if ! lsof -Pi :5501 -sTCP:LISTEN -t >/dev/null 2>&1; then
    echo "Error: Failed to start HTTP server on port 5501"
    echo "Please check if another service is using this port"
    exit 1
fi

echo "HTTP server started successfully on port 5501"

# Check if Chrome is installed
if command -v google-chrome &> /dev/null; then
    echo "Starting with Google Chrome..."
    if [ "$PI_MODE" = true ]; then
        # Raspberry Pi optimized settings
        google-chrome --kiosk --app=http://localhost:5501/src/index.html --disable-web-security --disable-features=VizDisplayCompositor --no-first-run --disable-infobars --disable-extensions --disable-plugins --disable-default-apps --disable-sync --disable-translate --hide-scrollbars --mute-audio --no-sandbox --disable-gpu --disable-dev-shm-usage --memory-pressure-off --max_old_space_size=4096 --disable-background-timer-throttling --disable-backgrounding-occluded-windows --disable-renderer-backgrounding
    else
        # Standard Linux settings
        google-chrome --kiosk --app=http://localhost:5501/src/index.html --disable-web-security --disable-features=VizDisplayCompositor --no-first-run --disable-infobars --disable-extensions --disable-plugins --disable-default-apps --disable-sync --disable-translate --hide-scrollbars --mute-audio --no-sandbox --disable-gpu --disable-dev-shm-usage
    fi
elif command -v chromium-browser &> /dev/null; then
    echo "Starting with Chromium..."
    if [ "$PI_MODE" = true ]; then
        # Raspberry Pi optimized settings
        chromium-browser --kiosk --app=http://localhost:5501/src/index.html --disable-web-security --disable-features=VizDisplayCompositor --no-first-run --disable-infobars --disable-extensions --disable-plugins --disable-default-apps --disable-sync --disable-translate --hide-scrollbars --mute-audio --no-sandbox --disable-gpu --disable-dev-shm-usage --memory-pressure-off --max_old_space_size=4096 --disable-background-timer-throttling --disable-backgrounding-occluded-windows --disable-renderer-backgrounding
    else
        # Standard Linux settings
        chromium-browser --kiosk --app=http://localhost:5501/src/index.html --disable-web-security --disable-features=VizDisplayCompositor --no-first-run --disable-infobars --disable-extensions --disable-plugins --disable-default-apps --disable-sync --disable-translate --hide-scrollbars --mute-audio --no-sandbox --disable-gpu --disable-dev-shm-usage
    fi
elif command -v firefox &> /dev/null; then
    echo "Starting with Firefox..."
    firefox --kiosk http://localhost:5501/src/index.html
else
    echo "No supported browser found. Opening in default browser..."
    xdg-open http://localhost:5501/src/index.html
fi

# Auto-refresh HMI every 5 minutes to prevent memory leaks
echo "Setting up auto-refresh every 5 minutes..."
(
    while true; do
        sleep 300  # 5 minutes
        echo "Auto-refreshing HMI to prevent memory leaks..."
        # Send F5 key to refresh the page
        xdotool key F5 2>/dev/null || true
    done
) &
REFRESH_PID=$!

# Clean up server and refresh when script exits
trap "kill $SERVER_PID $REFRESH_PID 2>/dev/null" EXIT

echo
echo "========================================"
echo "Kiosk mode started successfully!"
echo
echo "Controls:"
echo "- F11: Toggle fullscreen"
echo "- F5: Refresh HMI"
echo "- ESC: Exit kiosk mode"
echo "- Ctrl+C: Stop script"
echo "========================================"
echo
echo "Press Ctrl+C to exit..."
