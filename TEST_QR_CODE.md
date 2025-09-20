# 🎯 Hướng Dẫn Test QR Code VNPay

## ✅ **Đã Sửa Xong**

Code đã được cập nhật để hiển thị QR code VNPay đẹp mắt khi user nhập số tiền và nhấn Enter.

## 🚀 **Cách Test**

### **Bước 1: Chạy HMI**
```bash
npm start
```

### **Bước 2: Mở trình duyệt**
Truy cập: `http://localhost:5501/src/index.html`

### **Bước 3: Test QR Code**
1. **Nhấn phím `1`** để mở Card A hoặc **phím `2`** để mở Card B
2. **Nhấn "Sạc thanh toán trực tiếp"**
3. **Nhập số tiền** (ví dụ: 100000)
4. **Nhấn Enter** hoặc nút "Xác nhận"
5. **QR code sẽ hiển thị** với giao diện đẹp mắt

## 🎨 **Giao Diện QR Code**

QR code sẽ hiển thị với:
- ✅ **Tiêu đề**: "💳 THANH TOÁN VNPAY"
- ✅ **Số tiền**: Hiển thị với format VND
- ✅ **QR Code**: 200x200px, bo góc đẹp
- ✅ **Ticket ID**: Mã giao dịch
- ✅ **Hướng dẫn**: "Quét mã QR bằng app VNPay, MoMo, ZaloPay..."
- ✅ **Nút điều khiển**: "Kiểm tra thanh toán" và "Hủy thanh toán"
- ✅ **Thời gian hết hạn**: "QR code sẽ hết hạn sau 15 phút"

## 🔧 **Cách Backend Trả Về QR**

Code hỗ trợ 3 cách backend trả về QR:

### **1. QR Image Data URL (Ưu tiên cao nhất)**
```json
{
  "id": "TICKET_123",
  "amount": 100000,
  "qrImageDataUrl": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAA..."
}
```

### **2. Payment URL**
```json
{
  "id": "TICKET_123", 
  "amount": 100000,
  "payUrl": "https://sandbox.vnpayment.vn/paymentv2/vpcpay.html?vnp_Amount=1000000&..."
}
```

### **3. QR Code Base64**
```json
{
  "id": "TICKET_123",
  "amount": 100000, 
  "qrCode": "iVBORw0KGgoAAAANSUhEUgAA..."
}
```

## 🐛 **Debug**

Mở Developer Tools (F12) để xem log:
- `Creating ticket for Card A: {...}`
- `Ticket created successfully: {...}`
- `Generating QR code for ticket: {...}`
- `Using QR image from backend: ...` (nếu có)
- `QRCode.js is available, generating QR code...`

## 📱 **Test QR Code**

1. **Quét bằng app ngân hàng**: Vietcombank, BIDV, Techcombank...
2. **Quét bằng ví điện tử**: MoMo, ZaloPay, VNPay...
3. **QR code sẽ chứa URL thanh toán VNPay**

## ⚡ **Tính Năng**

- ✅ **Auto-format số tiền** với dấu phẩy
- ✅ **Validation** số tiền tối thiểu
- ✅ **Error handling** chi tiết
- ✅ **Fallback** nếu QRCode.js không load
- ✅ **Polling** kiểm tra trạng thái thanh toán
- ✅ **UI đẹp** với gradient và shadow
- ✅ **Responsive** trên màn hình HMI

## 🎯 **Kết Quả**

Khi user nhập số tiền và nhấn Enter, sẽ thấy:
1. **Loading** "Đang tạo QR code VNPay..."
2. **QR Code** hiển thị đẹp mắt
3. **Thông tin giao dịch** đầy đủ
4. **Nút điều khiển** để kiểm tra/hủy

**QR code sẵn sàng để khách hàng quét và thanh toán!** 🚀