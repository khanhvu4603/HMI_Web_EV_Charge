# EV-HMI-173x108-v2 với tích hợp PLC và Backend

## 🚀 Tổng quan
Dự án EV-HMI-173x108-v2 đã được tích hợp đầy đủ với PLC và Backend API, cho phép:
- Kết nối real-time với PLC qua Modbus TCP
- Giao tiếp với Backend API qua REST
- Hiển thị dữ liệu sạc real-time
- Quản lý session và thanh toán

## 📁 Cấu trúc dự án

```
ev-hmi-173x108-v2/ev-hmi-173x108/
├── ketnoi.py                    # PLC WebSocket Server
├── requirements.txt             # Python dependencies
├── start-plc-server.bat        # Script khởi động Windows
├── start-plc-server.sh         # Script khởi động Linux/Mac
├── start-simple.bat            # Web server Windows
├── start-simple.sh             # Web server Linux/Mac
├── PLC_INTEGRATION_GUIDE.md    # Hướng dẫn chi tiết
├── src/
│   ├── index.html              # Trang chính
│   ├── pages/                  # Các trang con
│   └── scripts/
│       ├── config.js           # Cấu hình hệ thống
│       ├── api.js              # REST API client
│       ├── plc-websocket.js    # WebSocket client
│       ├── app.js              # Logic chính
│       └── pages.js            # Logic trang con
└── assets/                     # Hình ảnh và tài nguyên
```

## ⚡ Khởi động nhanh

### 1. Cài đặt dependencies
```bash
pip install -r requirements.txt
```

### 2. Khởi động PLC WebSocket Server
**Windows:**
```bash
start-plc-server.bat
```

**Linux/Mac:**
```bash
./start-plc-server.sh
```

### 3. Khởi động Web Server
**Windows:**
```bash
start-simple.bat
```

**Linux/Mac:**
```bash
./start-simple.sh
```

### 4. Mở trình duyệt
Truy cập: `http://localhost:8000/src/index.html`

## 🔧 Cấu hình

### PLC Settings
- **IP**: `192.168.0.8`
- **Port**: `502` (Modbus TCP)
- **Registers**: 0-10 (11 registers)

### Backend API
- **Base URL**: `http://localhost:8888`
- **Endpoints**: `/tickets`, `/sessions`, `/charging`, `/payment`

### WebSocket
- **URL**: `ws://localhost:8765`
- **Protocol**: WebSocket

## 📊 Dữ liệu PLC

| Register | Thông số | Mô tả | Khung |
|----------|----------|-------|-------|
| 0 | register0 | Khung A - Trạng thái cắm sạc | A |
| 1 | register1 | Khung B - Trạng thái cắm sạc | B |
| 2 | powerAC | Công suất AC (W) | A |
| 3 | energyAC | Năng lượng AC (kWh) | A |
| 4 | kwhAC | Kilowatt-hour AC | A |
| 5 | kwhDC | Kilowatt-hour DC | B |
| 6 | socDC | SOC - Phần trăm pin (%) | B |
| 7 | voltageDC | Điện áp DC (V) | B |
| 8 | currentDC | Dòng điện DC (A) | B |
| 9 | powerDC | Công suất DC (W) | B |
| 10 | energyDC | Năng lượng DC (kWh) | B |

## 🎯 Tính năng

### Real-time Data
- ✅ Cập nhật dữ liệu PLC mỗi giây
- ✅ Hiển thị trạng thái cắm sạc
- ✅ Tự động reconnect khi mất kết nối
- ✅ Debug tools (Ctrl+D)

### API Integration
- ✅ REST API client hoàn chỉnh
- ✅ Local storage (Store)
- ✅ Error handling và retry
- ✅ Caching và performance

### UI/UX
- ✅ Neumorphism design
- ✅ Bàn phím ảo
- ✅ Responsive layout
- ✅ Real-time notifications

## 🐛 Debug và Troubleshooting

### Debug Tools
1. **Console Log**: Mở F12 → Console
2. **Debug Panel**: Nhấn Ctrl+D
3. **Connection Status**: Góc trên bên phải màn hình

### Common Issues
1. **PLC không kết nối**: Kiểm tra IP và port
2. **WebSocket lỗi**: Kiểm tra Python server
3. **API lỗi**: Kiểm tra Backend server
4. **Dữ liệu không hiển thị**: Kiểm tra element IDs

## 📚 Tài liệu

- [PLC_INTEGRATION_GUIDE.md](PLC_INTEGRATION_GUIDE.md) - Hướng dẫn chi tiết tích hợp PLC
- [README.md](README.md) - Tài liệu gốc
- [QUICK_START.md](QUICK_START.md) - Hướng dẫn nhanh

## 🔄 Luồng dữ liệu

```
PLC (192.168.0.8:502) 
    ↓ Modbus TCP
Python WebSocket Server (localhost:8765)
    ↓ WebSocket
HMI Web Frontend
    ↓ REST API
Backend Server (localhost:8888)
```

## 🚀 Deployment

### Production
1. Thay đổi IP PLC trong `ketnoi.py`
2. Thay đổi Backend URL trong `config.js`
3. Cấu hình firewall cho port 8765
4. Sử dụng HTTPS cho production

### Docker (Tùy chọn)
```dockerfile
FROM python:3.9
COPY . /app
WORKDIR /app
RUN pip install -r requirements.txt
EXPOSE 8765
CMD ["python", "ketnoi.py"]
```

## 📞 Hỗ trợ

Nếu gặp vấn đề:
1. Kiểm tra console log
2. Sử dụng debug tools (Ctrl+D)
3. Xem tài liệu chi tiết
4. Kiểm tra network connectivity

---

**Phiên bản**: 2.0  
**Ngày cập nhật**: 2024  
**Tác giả**: EV HMI Team

