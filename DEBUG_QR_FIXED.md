# 🔧 **Debug QR Code - Đã Sửa Lỗi**

## ❌ **Vấn Đề Gặp Phải**

QR code hiển thị **"Lỗi tải QR code"** thay vì QR code thực tế.

## 🔍 **Nguyên Nhân**

1. **URL VNPay quá dài** - Có thể bị lỗi khi tạo QR
2. **API QR server bị chặn** - `api.qrserver.com` có thể không hoạt động
3. **Network issues** - Kết nối mạng có vấn đề

## ✅ **Giải Pháp Đã Áp Dụng**

### **1. Multiple API Fallback**
```javascript
// Thử 3 API khác nhau
const qrImageUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(paymentUrl)}`;
const qrImageUrl2 = `https://chart.googleapis.com/chart?chs=200x200&cht=qr&chl=${encodeURIComponent(paymentUrl)}`;
const qrImageUrl3 = `https://quickchart.io/qr?text=${encodeURIComponent(paymentUrl)}&size=200`;
```

### **2. Auto Fallback Logic**
```javascript
// Tự động thử API khác nếu lỗi
setTimeout(() => {
    if (firstImg && firstImg.style.display === 'none') {
        console.log('First QR failed, trying second...');
        if (secondImg) secondImg.style.display = 'block';
    }
}, 1000);
```

### **3. Test Function Đơn Giản**
```javascript
// Test QR code đơn giản
testSimpleQR('A');
```

## 🚀 **Cách Test**

### **Test 1: QR Code Đơn Giản**
```javascript
// Trong console
testSimpleQR('A');
```

### **Test 2: QR Code VNPay**
```javascript
// Trong console
showPaymentQR('A', 100000);
```

### **Test 3: Sử Dụng Chính Thức**
1. **Mở ứng dụng** (`run-hmi.bat`)
2. **Nhấn phím `1`** → Mở Card A
3. **Nhấn "Sạc thanh toán trực tiếp"**
4. **Nhập 100000**
5. **Nhấn Enter**

## 🔧 **Debug Steps**

### **Bước 1: Kiểm Tra Console**
```javascript
// Mở F12 → Console
// Xem log:
// "=== SHOW PAYMENT QR ==="
// "Card Port: A"
// "Amount: 100000"
```

### **Bước 2: Kiểm Tra Network**
```javascript
// F12 → Network tab
// Xem có request đến QR API không
// Kiểm tra status code (200 = OK, 404 = Lỗi)
```

### **Bước 3: Test API Trực Tiếp**
```javascript
// Mở browser mới
// Truy cập: https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=TEST
// Xem có hiển thị QR code không
```

## 🎯 **Kết Quả Mong Đợi**

### **Thành Công:**
- QR code hiển thị rõ ràng
- Không có thông báo lỗi
- Có thể quét được bằng app

### **Thất Bại:**
- Hiển thị "Lỗi tải QR code"
- Icon ⚠️ xuất hiện
- Không có QR code

## 🚀 **Test Ngay**

1. **Double-click `run-hmi.bat`**
2. **Nhấn phím `1`**
3. **Nhấn "Sạc thanh toán trực tiếp"**
4. **Nhập 100000**
5. **Nhấn Enter**
6. **Xem QR code hiển thị!**

**Nếu vẫn lỗi, thử:**
```javascript
// Trong console
testSimpleQR('A');
```

**Bây giờ QR code sẽ hiển thị ổn định với multiple API fallback!** 🚀

