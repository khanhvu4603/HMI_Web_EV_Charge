# EV HMI 173x108 v2 - Màn hình thanh toán tự động

## 📋 Mô tả dự án
Giao diện HMI (Human Machine Interface) cho trạm sạc xe điện với màn hình 173x108mm, hỗ trợ thanh toán trực tiếp và qua app.

## ✨ Tính năng chính
- **2 cổng sạc:** AC Type2 (22kW) và DC CCS2 (30kW)
- **Thanh toán trực tiếp:** Nhập số tiền và nhấn Enter để hiện QR
- **Bàn phím ảo:** Nhập số với format dấu phẩy tự động
- **QR Code tự động:** Hiện QR VNPay dựa trên số tiền nhập
- **Thông số sạc real-time:** Hiện thông số sạc AC/DC với GIF động
- **Thanh toán qua app:** Tích hợp Rabbit EVC
- **Kiosk mode:** Triển khai trên Windows và Raspberry Pi 4
- **Giao diện hiện đại:** Neumorphism design với hiệu ứng 3D
- **Responsive:** Tối ưu cho màn hình HMI

## 🛠️ Công nghệ sử dụng
- **HTML5:** Cấu trúc giao diện
- **CSS3:** Styling với animations và effects
- **JavaScript:** Logic xử lý và tương tác
- **Neumorphism:** Thiết kế hiện đại với hiệu ứng 3D

## 📁 Cấu trúc thư mục
```
ev-hmi-173x108-v2/
├── index.html                    # Trang chủ với landing page
├── kiosk.html                   # Giao diện kiosk mode
├── kiosk.bat                    # Script khởi động Windows
├── kiosk.sh                     # Script khởi động Linux/Pi
├── install-windows.bat          # Script cài đặt Windows
├── install-raspberry-pi.sh      # Script cài đặt Raspberry Pi
├── package.json                 # Cấu hình dự án và dependencies
├── README.md                    # Tài liệu dự án
├── README_DEPLOYMENT.md         # Hướng dẫn triển khai
│
├── src/                         # 📁 Mã nguồn chính
│   ├── index.html              # 🏠 Giao diện HMI chính
│   │
│   ├── pages/                  # 📄 Các trang con
│   │   ├── ThongTin.html       # ℹ️ Trang thông tin trạm sạc
│   │   ├── TTTrucTiep.html     # 💳 Trang thanh toán trực tiếp
│   │   └── TTQuaApp.html       # 📱 Trang thanh toán qua app
│   │
│   ├── styles/                 # 🎨 CSS styling
│   │   └── styles.css          # 🎯 CSS chính với neumorphism
│   │
│   ├── scripts/                # ⚙️ JavaScript logic
│   │   ├── app.js              # 🧠 Logic chính và bàn phím ảo
│   │   ├── pages.js            # 📄 Logic cho các trang con
│   │   ├── api.js              # 🌐 API và backend integration
│   │   ├── config.js           # ⚙️ Cấu hình hệ thống
│   │   └── plc-websocket.js    # 🔌 PLC WebSocket integration
│   │
│   └── assets/                 # 🖼️ Hình ảnh và tài nguyên
│       ├── AC_sung.png         # ⚡ Hình súng sạc AC Type2
│       ├── DC_sung.png         # ⚡ Hình súng sạc DC CCS2
│       ├── ThongTin.png        # ℹ️ Hình trang thông tin
│       ├── TTQuaApp.png        # 📱 Hình trang app
│       ├── TTTrucTiep.png      # 💳 Hình trang trực tiếp
│       ├── TTQuaApp_hehehe.png # 📱 Hình trang app (backup)
│       ├── trang3.jpg          # 🖼️ Hình ảnh trang 3
│       └── bg.png              # 🎨 Background
│
└── images/                     # 🖼️ Logo và hình ảnh khác
    └── logo.png               # 🏷️ Logo dự án
```

## 🚀 Cách sử dụng

### 🌐 Cách 1: Mở trực tiếp
1. Mở `index.html` trong trình duyệt (trang chủ)
2. Click **"Mở Giao Diện HMI"** để vào giao diện chính
3. Hoặc mở trực tiếp `src/index.html`

### 🖥️ Cách 2: Sử dụng local server
```bash
# Cài đặt dependencies (tùy chọn)
npm install

# Chạy local server
npm start
# hoặc
npm run dev
```

### ⌨️ Cách sử dụng giao diện HMI
1. Nhấn phím **1** để chọn Card A (AC Type2)
2. Nhấn phím **2** để chọn Card B (DC CCS2)
3. Chọn phương thức thanh toán:
   - **Sạc thanh toán trực tiếp:** Nhập số tiền với bàn phím ảo
   - **Sạc qua app Rabbit EVC:** Chuyển đến trang hướng dẫn
4. **Nhập số tiền và nhấn Enter** để hiện QR ngay lập tức

## ⌨️ Phím tắt
- **Phím 1:** Chọn Card A (AC Type2)
- **Phím 2:** Chọn Card B (DC CCS2)
- **Phím 4:** Hiện thông số sạc AC (sau khi có QR)
- **Phím 5:** Hiện thông số sạc DC (sau khi có QR)
- **Phím ESC:** Quay lại QR từ trạng thái sạc
- **Phím 0:** Reset tất cả

## 🎨 Tính năng UI/UX
- **Card hover effects:** Hiệu ứng 3D khi di chuột
- **Virtual keyboard:** Bàn phím số ảo với format tự động
- **Modal payments:** Thanh toán trong card
- **Neumorphism buttons:** Nút bấm với hiệu ứng đẹp
- **Responsive design:** Tối ưu cho màn hình HMI

## 📱 Tương thích
- Màn hình HMI 173x108mm
- Trình duyệt web hiện đại
- Touch screen support

## 🔧 Cài đặt

### 📥 Clone repository
```bash
git clone https://github.com/khanhvu4603/HMI_Web_EV_Charge.git
cd HMI_Web_EV_Charge
```

### 🌐 Chạy dự án
```bash
# Cách 1: Mở trực tiếp
# Mở index.html trong trình duyệt

# Cách 2: Sử dụng local server (khuyến nghị)
npm install
npm start
```

### 🛠️ Phát triển
```bash
# Chạy development server với live reload
npm run dev

# Build dự án (static files)
npm run build

# Serve với port khác
npm run serve
```

## 📄 License
Dự án thuộc về SOLARZ - ManHinh_ThanhToanTuDong

## 👨‍💻 Developer
Phát triển bởi SOLARZ Team
