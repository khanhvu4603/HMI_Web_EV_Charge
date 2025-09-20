#!/bin/bash

echo "Starting PLC WebSocket Server for EV-HMI-173x108-v2..."
echo

# Check if Python is installed
if ! command -v python3 &> /dev/null; then
    echo "ERROR: Python3 is not installed"
    echo "Please install Python 3.7+ and try again"
    exit 1
fi

# Check if pip is installed
if ! command -v pip3 &> /dev/null; then
    echo "ERROR: pip3 is not installed"
    echo "Please install pip3 and try again"
    exit 1
fi

# Check if requirements are installed
echo "Checking Python dependencies..."
if ! pip3 show pymodbus &> /dev/null; then
    echo "Installing Python dependencies..."
    pip3 install -r requirements.txt
    if [ $? -ne 0 ]; then
        echo "ERROR: Failed to install dependencies"
        exit 1
    fi
fi

echo
echo "Starting PLC WebSocket Server..."
echo "Server will connect to PLC at 192.168.0.8:502"
echo "WebSocket will be available at ws://localhost:8765"
echo
echo "Press Ctrl+C to stop the server"
echo

python3 ketnoi.py

