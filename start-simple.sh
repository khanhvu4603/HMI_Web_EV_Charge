#!/bin/bash

echo "Starting Simple Web Server for EV-HMI-173x108-v2..."
echo

# Check if Python is installed
if ! command -v python3 &> /dev/null; then
    echo "ERROR: Python3 is not installed"
    echo "Please install Python 3.7+ and try again"
    exit 1
fi

echo "Starting HTTP server on port 8000..."
echo "Open your browser and go to: http://localhost:8000"
echo
echo "Press Ctrl+C to stop the server"
echo

python3 -m http.server 8000

