# 🚀 EV HMI - Quick Start Guide

## ⚡ **Triển khai nhanh (1 lần chạy)**

### 🪟 **Windows:**
```bash
# Chỉ cần double-click file này
kiosk.bat
```

### 🍓 **Raspberry Pi 4:**
```bash
# Cài đặt và chạy
chmod +x install-raspberry-pi.sh
./install-raspberry-pi.sh
./kiosk.sh
```

---

## 📋 **Yêu cầu hệ thống**

### 🪟 **Windows:**
- ✅ Google Chrome (tự động tìm)
- ✅ Python 3.x (tùy chọn - để chạy local server)
- ✅ Windows 10/11

### 🍓 **Raspberry Pi 4:**
- ✅ Chromium Browser
- ✅ Python 3.x
- ✅ Raspberry Pi OS

---

## 🔧 **Tính năng chính**

### ✨ **Kiosk Mode:**
- 🖥️ Toàn màn hình không có thanh địa chỉ
- 🔒 Ngăn chặn context menu, drag & drop
- 🔄 Tự động refresh mỗi 5 phút
- ⌨️ Phím tắt: F11 (fullscreen), ESC (exit)

### 🌐 **Dual Mode:**
- 🌍 **Local Server:** Chạy với Python HTTP server (port 8080)
- 📁 **Direct File:** Mở file HTML trực tiếp (fallback)

### 🎯 **Auto-Detection:**
- 🔍 Tự động tìm Chrome ở các vị trí thông thường
- 🔄 Tự động chuyển sang Edge nếu Chrome không có
- 📡 Tự động phát hiện local server

---

## 🚨 **Troubleshooting**

### ❌ **Chrome không mở:**
1. Kiểm tra Chrome đã cài đặt chưa
2. Chạy `test-chrome.bat` để debug
3. Thử mở `kiosk.html` trực tiếp

### ❌ **Hình ảnh không hiển thị:**
1. Kiểm tra thư mục `assets/` và `images/`
2. Kiểm tra đường dẫn trong `src/index.html`
3. Chạy với local server thay vì file trực tiếp

### ❌ **Port 8080 bị chiếm:**
1. Script sẽ tự động kill process cũ
2. Hoặc thay đổi port trong script

---

## 📁 **Cấu trúc file**

```
ev-hmi-173x108-v2/
├── kiosk.bat                    # 🪟 Script Windows chính
├── kiosk.sh                     # 🐧 Script Linux/Pi
├── kiosk.html                   # 🖥️ Giao diện kiosk
├── test-chrome.bat              # 🔧 Test Chrome
├── install-windows.bat          # 🪟 Cài đặt Windows
├── install-raspberry-pi.sh      # 🍓 Cài đặt Pi
└── src/                         # 📁 Mã nguồn HMI
    └── index.html               # 🏠 Giao diện chính
```

---

## 🎮 **Điều khiển**

| Phím | Chức năng |
|------|-----------|
| `F11` | Bật/tắt toàn màn hình |
| `F5` | Làm mới giao diện |
| `ESC` | Thoát kiosk mode |
| `Alt + F4` | Đóng trình duyệt |

---

## 📞 **Hỗ trợ**

Nếu gặp vấn đề:
1. Chạy `test-chrome.bat` để kiểm tra
2. Kiểm tra console (F12) để xem lỗi
3. Thử mở `kiosk.html` trực tiếp
4. Kiểm tra file `DEBUG_CHROME.md`

---

**Phát triển bởi SOLARZ Team** 🚀

