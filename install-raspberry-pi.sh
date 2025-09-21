#!/bin/bash

echo "========================================"
echo "   EV HMI 173x108 v2 - Raspberry Pi"
echo "   Installation Script for Pi 4"
echo "========================================"
echo

# Check if running on Raspberry Pi
if ! grep -q "Raspberry Pi" /proc/cpuinfo 2>/dev/null; then
    echo "Warning: This script is designed for Raspberry Pi"
    echo "Continue anyway? (y/n)"
    read -r response
    if [ "$response" != "y" ]; then
        echo "Installation cancelled."
        exit 1
    fi
fi

echo "Installing EV HMI on Raspberry Pi 4..."
echo

# Update system
echo "1. Updating system packages..."
sudo apt update && sudo apt upgrade -y

# Install required packages
echo "2. Installing required packages..."
sudo apt install -y chromium-browser unclutter xdotool x11-xserver-utils lsof

# Install Node.js (optional for development)
echo "3. Installing Node.js (optional)..."
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# Create systemd service for auto-start
echo "4. Creating systemd service..."
sudo tee /etc/systemd/system/ev-hmi.service > /dev/null <<EOF
[Unit]
Description=EV HMI Kiosk Mode
After=graphical.target

[Service]
Type=simple
User=pi
WorkingDirectory=$(pwd)
ExecStart=$(pwd)/kiosk.sh
Restart=always
RestartSec=10
Environment=DISPLAY=:0

[Install]
WantedBy=graphical.target
EOF

# Enable the service
sudo systemctl daemon-reload
sudo systemctl enable ev-hmi.service

# Configure autostart for desktop
echo "5. Configuring desktop autostart..."
mkdir -p ~/.config/autostart
cat > ~/.config/autostart/ev-hmi.desktop <<EOF
[Desktop Entry]
Type=Application
Name=EV HMI
Comment=EV HMI Kiosk Mode
Exec=$(pwd)/kiosk.sh
Hidden=false
NoDisplay=false
X-GNOME-Autostart-enabled=true
EOF

# Disable screen saver and power management
echo "6. Configuring display settings..."
sudo tee -a /etc/xdg/lxsession/LXDE-pi/autostart > /dev/null <<EOF
@xset s off
@xset -dpms
@xset s noblank
@unclutter -idle 0
EOF

# Configure boot options for better performance
echo "7. Optimizing boot settings..."
sudo tee -a /boot/config.txt > /dev/null <<EOF

# EV HMI Optimizations
gpu_mem=128
disable_splash=1
boot_delay=0
EOF

# Make scripts executable
echo "8. Setting permissions..."
chmod +x kiosk.sh
chmod +x install-raspberry-pi.sh

echo
echo "========================================"
echo "Installation completed successfully!"
echo "========================================"
echo
echo "EV HMI Features:"
echo "- QR Code auto-display: Enter amount + Enter key"
echo "- Virtual keyboard with auto-formatting"
echo "- Auto-refresh every 5 minutes"
echo "- Optimized for Raspberry Pi 4"
echo
echo "To start EV HMI:"
echo "  ./kiosk.sh"
echo
echo "To enable auto-start on boot:"
echo "  sudo systemctl start ev-hmi.service"
echo
echo "To disable auto-start:"
echo "  sudo systemctl stop ev-hmi.service"
echo "  sudo systemctl disable ev-hmi.service"
echo
echo "To view logs:"
echo "  sudo journalctl -u ev-hmi.service -f"
echo
echo "Controls in kiosk mode:"
echo "- F11: Toggle fullscreen"
echo "- F5: Refresh HMI"
echo "- ESC: Exit kiosk mode"
echo "- Ctrl+C: Stop script"
echo
echo "Reboot recommended for optimal performance."
echo "========================================"
