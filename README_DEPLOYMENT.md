# EV HMI 173x108 v2 - Deployment Guide

## 🚀 Hướng dẫn triển khai cho Windows và Raspberry Pi 4

### 📋 Tổng quan
Dự án EV HMI hỗ trợ triển khai trên cả Windows và Raspberry Pi 4 với chế độ kiosk hoàn chỉnh.

---

## 🪟 **WINDOWS DEPLOYMENT**

### ⚡ **Cách 1: Triển khai nhanh (1 lần chạy)**
```bash
# Chỉ cần double-click file này
install-windows.bat
```

### 🔧 **Cách 2: Triển khai thủ công**
```bash
# 1. Cài đặt Node.js (nếu chưa có)
# Tải từ: https://nodejs.org/

# 2. Cài đặt dependencies
npm install

# 3. Chạy kiosk mode
kiosk.bat
```

### 📁 **Cấu trúc sau khi cài đặt:**
```
Desktop/
├── EV HMI Kiosk.url          # Shortcut khởi động
Start Menu/
├── EV HMI/
│   └── EV HMI Kiosk.url      # Shortcut trong Start Menu
Startup/
├── EV HMI Auto Start.url     # Tự động khởi động
```

---

## 🍓 **RASPBERRY PI 4 DEPLOYMENT**

### ⚡ **Cách 1: Triển khai tự động**
```bash
# 1. Copy dự án lên Pi
scp -r ev-hmi-173x108-v2/ pi@<PI_IP>:/home/pi/

# 2. SSH vào Pi
ssh pi@<PI_IP>

# 3. Chạy script cài đặt
cd ev-hmi-173x108-v2/
chmod +x install-raspberry-pi.sh
./install-raspberry-pi.sh
```

### 🔧 **Cách 2: Triển khai thủ công**
```bash
# 1. Cập nhật hệ thống
sudo apt update && sudo apt upgrade -y

# 2. Cài đặt Chromium
sudo apt install -y chromium-browser unclutter xdotool

# 3. Cài đặt Node.js (tùy chọn)
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# 4. Chạy kiosk mode
chmod +x kiosk.sh
./kiosk.sh
```

### 🔄 **Tự động khởi động trên Pi:**
```bash
# Bật auto-start
sudo systemctl start ev-hmi.service
sudo systemctl enable ev-hmi.service

# Tắt auto-start
sudo systemctl stop ev-hmi.service
sudo systemctl disable ev-hmi.service

# Xem logs
sudo journalctl -u ev-hmi.service -f
```

---

## 🖥️ **KIOSK MODE FEATURES**

### ⌨️ **Phím tắt:**
| Phím | Chức năng |
|------|-----------|
| `F11` | Bật/tắt toàn màn hình |
| `F5` | Làm mới giao diện HMI |
| `F12` | Mở Dev Tools |
| `ESC` | Thoát khỏi kiosk mode |
| `Alt + F4` | Đóng trình duyệt (Windows) |
| `Ctrl + C` | Dừng script (Linux/Pi) |

### 🔧 **Tính năng tự động:**
- ✅ Tự động bật toàn màn hình khi khởi động
- ✅ Tự động làm mới mỗi 5 phút để tránh memory leak
- ✅ Ngăn chặn context menu, drag & drop, text selection
- ✅ Ngăn chặn navigation ra khỏi kiosk
- ✅ **QR Code tự động:** Nhập tiền + Enter = hiện QR ngay lập tức
- ✅ **Bàn phím ảo thông minh:** Format số tiền tự động với dấu phẩy
- ✅ Tối ưu hóa cho Raspberry Pi 4

---

## 📊 **PERFORMANCE OPTIMIZATION**

### 🪟 **Windows:**
- ✅ Tắt background mode của trình duyệt
- ✅ Tối ưu hóa registry
- ✅ Tự động khởi động với Windows

### 🍓 **Raspberry Pi 4:**
- ✅ Tăng GPU memory lên 128MB
- ✅ Tắt splash screen
- ✅ Tối ưu hóa Chrome/Chromium cho Pi
- ✅ Tắt screen saver và power management
- ✅ Tự động khởi động với hệ thống

---

## 🔧 **TROUBLESHOOTING**

### ❌ **Hình ảnh không hiển thị:**
```bash
# Kiểm tra đường dẫn
ls -la assets/
ls -la images/

# Kiểm tra quyền truy cập
chmod 644 assets/*.png
chmod 644 images/*.png
```

### ❌ **Kiosk không toàn màn hình:**
```bash
# Windows: Nhấn F11
# Linux/Pi: Kiểm tra display settings
xrandr --output HDMI-1 --mode 1920x1080
```

### ❌ **Raspberry Pi chạy chậm:**
```bash
# Tăng GPU memory
sudo nano /boot/config.txt
# Thêm: gpu_mem=128

# Tối ưu hóa Chrome
chromium-browser --memory-pressure-off --max_old_space_size=4096
```

### ❌ **Không thể thoát kiosk:**
```bash
# Windows: Alt + F4 hoặc Task Manager
# Linux/Pi: Ctrl + C hoặc killall chromium
```

---

## 📁 **FILE STRUCTURE**

```
ev-hmi-173x108-v2/
├── index.html                    # 🏠 Trang chủ với landing page
├── kiosk.html                    # 🖥️ Giao diện kiosk chính
├── kiosk.bat                     # 🪟 Script khởi động Windows
├── kiosk.sh                      # 🐧 Script khởi động Linux/Pi
├── install-windows.bat           # 🪟 Script cài đặt Windows
├── install-raspberry-pi.sh       # 🍓 Script cài đặt Raspberry Pi
├── package.json                  # ⚙️ Cấu hình dự án
├── README.md                     # 📚 Tài liệu dự án
├── README_DEPLOYMENT.md          # 📚 Hướng dẫn triển khai
├── requirements.txt              # 🐍 Python dependencies
├── ketnoi.py                     # 🐍 Python server script
└── src/                          # 📁 Mã nguồn HMI
    ├── index.html                # 🏠 Giao diện HMI chính
    ├── pages/                    # 📄 Các trang con
    │   ├── ThongTin.html         # ℹ️ Trang thông tin trạm sạc
    │   ├── TTTrucTiep.html       # 💳 Trang thanh toán trực tiếp
    │   └── TTQuaApp.html         # 📱 Trang thanh toán qua app
    ├── styles/                   # 🎨 CSS files
    │   └── styles.css            # 🎯 CSS chính với neumorphism
    ├── scripts/                  # ⚙️ JavaScript files
    │   ├── app.js                # 🧠 Logic chính và bàn phím ảo
    │   ├── pages.js              # 📄 Logic cho các trang con
    │   ├── api.js                # 🌐 API và backend integration
    │   ├── config.js             # ⚙️ Cấu hình hệ thống
    │   └── plc-websocket.js      # 🔌 PLC WebSocket integration
    └── assets/                   # 🖼️ Hình ảnh và tài nguyên
        ├── AC_sung.png           # ⚡ Hình súng sạc AC Type2
        ├── DC_sung.png           # ⚡ Hình súng sạc DC CCS2
        ├── ThongTin.png          # ℹ️ Hình trang thông tin
        ├── TTQuaApp.png          # 📱 Hình trang app
        ├── TTTrucTiep.png        # 💳 Hình trang trực tiếp
        └── bg.png                # 🎨 Background
```

---

## 🚀 **QUICK START**

### **Windows:**
1. Double-click `install-windows.bat`
2. Double-click `kiosk.bat`
3. Done! 🎉

### **Raspberry Pi 4:**
1. `chmod +x install-raspberry-pi.sh`
2. `./install-raspberry-pi.sh`
3. `./kiosk.sh`
4. Done! 🎉

---

## 📞 **SUPPORT**

Nếu gặp vấn đề:
1. Kiểm tra logs: `sudo journalctl -u ev-hmi.service -f` (Pi)
2. Kiểm tra console: F12 trong kiosk mode
3. Kiểm tra file permissions
4. Kiểm tra trình duyệt có hỗ trợ kiosk mode không

---

**Phát triển bởi SOLARZ Team** 🚀

