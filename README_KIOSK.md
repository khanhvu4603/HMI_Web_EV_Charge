# EV HMI 173x108 v2 - Kiosk Mode Deployment

## 🖥️ Kiosk Mode - Triển khai chế độ kiosk

### 📋 Mô tả
Chế độ kiosk cho phép chạy giao diện HMI toàn màn hình, không có thanh địa chỉ, menu hay các UI elements khác của trình duyệt. Phù hợp cho việc triển khai trên các thiết bị kiosk hoặc màn hình cảm ứng công cộng.

### 🚀 Cách sử dụng Kiosk Mode

#### **Windows:**
```bash
# Cách 1: Chạy file batch
kiosk.bat

# Cách 2: Sử dụng npm
npm run kiosk

# Cách 3: Mở trực tiếp
start kiosk.html
```

#### **Linux:**
```bash
# Cách 1: Chạy script
chmod +x kiosk.sh
./kiosk.sh

# Cách 2: Sử dụng npm
npm run kiosk-linux

# Cách 3: Mở trực tiếp
xdg-open kiosk.html
```

#### **macOS:**
```bash
# Sử dụng npm
npm run kiosk-mac

# Hoặc mở trực tiếp
open -a 'Google Chrome' --args --kiosk kiosk.html
```

### ⌨️ Phím tắt Kiosk Mode

| Phím | Chức năng |
|------|-----------|
| `F11` | Bật/tắt toàn màn hình |
| `F5` | Làm mới giao diện HMI |
| `F12` | Mở Dev Tools |
| `ESC` | Thoát khỏi kiosk mode |
| `Alt + F4` | Đóng trình duyệt (Windows) |
| `Ctrl + C` | Dừng script (Linux/Mac) |

### 🔧 Tính năng Kiosk Mode

#### **Tự động:**
- ✅ Tự động bật toàn màn hình khi khởi động
- ✅ Tự động làm mới mỗi 5 phút để tránh memory leak
- ✅ Ngăn chặn context menu, drag & drop, text selection
- ✅ Ngăn chặn navigation ra khỏi kiosk

#### **Điều khiển:**
- ✅ Nút Refresh: Làm mới giao diện HMI
- ✅ Nút Fullscreen: Bật/tắt toàn màn hình
- ✅ Nút Dev Tools: Mở công cụ phát triển
- ✅ Nút Exit: Thoát khỏi kiosk mode

#### **Trạng thái:**
- ✅ Hiển thị trạng thái hiện tại
- ✅ Thông báo khi load xong
- ✅ Hướng dẫn phím tắt

### 🖼️ Giao diện Kiosk

```
┌─────────────────────────────────────────────────────────┐
│  [🔄] [⛶] [🔧] [❌]  KIOSK MODE                      │
├─────────────────────────────────────────────────────────┤
│                                                         │
│              ┌─────────────────────┐                    │
│              │                     │                    │
│              │    EV HMI 173x108   │                    │
│              │                     │                    │
│              │   [Card A] [Card B] │                    │
│              │                     │                    │
│              │   [Footer Buttons]  │                    │
│              │                     │                    │
│              └─────────────────────┘                    │
│                                                         │
├─────────────────────────────────────────────────────────┤
│ Status: Ready | F11: Fullscreen | ESC: Exit            │
└─────────────────────────────────────────────────────────┘
```

### 🔧 Cấu hình trình duyệt

#### **Chrome/Chromium:**
```bash
chrome --kiosk --disable-web-security --disable-features=VizDisplayCompositor kiosk.html
```

#### **Edge:**
```bash
msedge --kiosk --disable-web-security --disable-features=VizDisplayCompositor kiosk.html
```

#### **Firefox:**
```bash
firefox --kiosk kiosk.html
```

### 📁 Cấu trúc file Kiosk

```
ev-hmi-173x108-v2/
├── kiosk.html              # 🖥️ Giao diện kiosk chính
├── kiosk.bat               # 🪟 Script khởi động Windows
├── kiosk.sh                # 🐧 Script khởi động Linux
├── package.json             # ⚙️ Cấu hình với scripts kiosk
├── README_KIOSK.md         # 📚 Hướng dẫn kiosk mode
└── src/                    # 📁 Mã nguồn HMI
    └── index.html          # 🏠 Giao diện HMI chính
```

### 🚀 Triển khai Production

#### **1. Cài đặt dependencies:**
```bash
npm install
```

#### **2. Chạy kiosk mode:**
```bash
# Windows
npm run kiosk

# Linux
npm run kiosk-linux

# macOS
npm run kiosk-mac
```

#### **3. Tự động khởi động:**
- **Windows:** Thêm `kiosk.bat` vào Startup folder
- **Linux:** Thêm vào `/etc/rc.local` hoặc systemd service
- **macOS:** Thêm vào Login Items

### 🔒 Bảo mật Kiosk

- ✅ Ngăn chặn truy cập Dev Tools (F12)
- ✅ Ngăn chặn context menu (right-click)
- ✅ Ngăn chặn drag & drop
- ✅ Ngăn chặn text selection
- ✅ Ngăn chặn navigation ra ngoài
- ✅ Tự động refresh để tránh memory leak

### 🛠️ Troubleshooting

#### **Hình ảnh không hiển thị:**
- Kiểm tra đường dẫn file trong `src/index.html`
- Đảm bảo thư mục `assets/` và `images/` tồn tại

#### **Kiosk không toàn màn hình:**
- Nhấn `F11` để bật toàn màn hình
- Kiểm tra cài đặt trình duyệt

#### **Không thể thoát:**
- Nhấn `ESC` hoặc `Alt + F4`
- Sử dụng Task Manager để đóng trình duyệt

### 📞 Hỗ trợ

Nếu gặp vấn đề với kiosk mode, vui lòng:
1. Kiểm tra console log (F12)
2. Kiểm tra file `kiosk.html` có load đúng không
3. Kiểm tra trình duyệt có hỗ trợ kiosk mode không

---

**Phát triển bởi SOLARZ Team** 🚀

