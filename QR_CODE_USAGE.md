# 🚀 **Hướng Dẫn Sử Dụng QR Code**

## 📁 **2 File JavaScript QR Code**

### **1. `qr-real.js` - QR Code Thật từ Backend**
- **Mục đích:** Hiển thị QR code thật từ API backend
- **Sử dụng:** Khi có backend thật và muốn test với dữ liệu thực

### **2. `qr-test.js` - QR Code Test Sandbox VNPay**
- **Mục đích:** Tạo QR code test để đến sandbox VNPay
- **Sử dụng:** Khi muốn test frontend mà không cần backend

## 🎯 **Cách Sử Dụng**

### **Sử Dụng QR Test (Hiện Tại)**
```javascript
// Tự động gọi khi nhập tiền và nhấn Enter
showTestQRCode('A', 100000);
```

### **Sử Dụng QR Thật (Khi có Backend)**
```javascript
// Gọi khi có response từ backend
const response = {
    qrImageDataUrl: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAA...',
    payUrl: 'https://sandbox.vnpayment.vn/paymentv2/vpcpay.html?...',
    id: 'TICKET_123456',
    amount: 100000
};
showRealQRCode('A', response, 100000);
```

## 🔄 **Chuyển Đổi Giữa QR Test và QR Thật**

### **Để sử dụng QR Test (như hiện tại):**
```javascript
// Trong confirmCardDirectPayment()
showTestQRCode(cardPort, amountNumber);
```

### **Để sử dụng QR Thật:**
```javascript
// Trong confirmCardDirectPayment()
showRealQRCode(cardPort, response, amountNumber);
```

## 🎨 **Giao Diện Khác Biệt**

### **QR Test:**
- **Màu nền:** Xanh lá (Gradient green)
- **Tiêu đề:** "🧪 THANH TOÁN VNPAY TEST"
- **QR Code:** Tạo từ URL sandbox VNPay

### **QR Thật:**
- **Màu nền:** Tím (Gradient purple)
- **Tiêu đề:** "💳 THANH TOÁN VNPAY THẬT"
- **QR Code:** Từ backend API hoặc QRCode.js

## 🚀 **Test Ngay**

### **Test QR Test:**
1. Nhấn phím `1` → Mở Card A
2. Nhấn "Sạc thanh toán trực tiếp"
3. Nhập số tiền (ví dụ: 777777)
4. Nhấn Enter → **Hiển thị QR Test VNPay Sandbox**

### **Test QR Thật:**
```javascript
// Trong console
showRealQRCode('A', {qrImageDataUrl: 'data:image/png;base64,test'}, 100000);
```

## ✅ **Kết Quả Mong Đợi**

**Khi nhập tiền và nhấn Enter:**
- ✅ Modal thanh toán ẩn đi
- ✅ Hiển thị QR code test VNPay sandbox
- ✅ Màu nền xanh lá với tiêu đề "TEST"
- ✅ QR code có thể quét được bằng app VNPay
- ✅ Nút "Hủy thanh toán" để quay lại

**Bây giờ khi nhập tiền và nhấn Enter sẽ hiển thị QR code test VNPay sandbox!** 🚀

