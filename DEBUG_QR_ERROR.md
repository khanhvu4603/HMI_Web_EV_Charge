# 🔧 **Debug QR Code Error - Đã Thêm Debug**

## ❌ **Vấn Đề Hiện Tại**

QR code hiển thị nhưng vẫn báo lỗi "Lỗi tải QR code" - có thể do:
1. **URL quá dài** - VNPay URL rất dài
2. **API bị chặn** - `api.qrserver.com` có thể không hoạt động
3. **Network issues** - Kết nối mạng có vấn đề

## 🔍 **Debug Steps**

### **Bước 1: Kiểm Tra Console**
```javascript
// Mở F12 → Console
// Xem log:
// "=== SHOW PAYMENT QR ==="
// "Payment URL: https://sandbox.vnpayment.vn/..."
// "QR Image URL: https://api.qrserver.com/..."
// "URL length: 1234"
```

### **Bước 2: Test QR Code Đơn Giản**
```javascript
// Trong console
testSimpleQR('A');
// Xem có hiển thị QR code không
```

### **Bước 3: Test QR Code Với URL Ngắn**
```javascript
// Trong console
testShortQR('A');
// Xem có hiển thị QR code không
```

### **Bước 4: Test QR Code VNPay**
```javascript
// Trong console
showPaymentQR('A', 100000);
// Xem có hiển thị QR code không
```

## 🚀 **Cách Test**

### **Test 1: QR Code Đơn Giản**
```javascript
testSimpleQR('A');
```
**Kết quả mong đợi:** QR code hiển thị với text "TEST_QR_CODE"

### **Test 2: QR Code Với URL Ngắn**
```javascript
testShortQR('A');
```
**Kết quả mong đợi:** QR code hiển thị với URL VNPay ngắn

### **Test 3: QR Code VNPay Đầy Đủ**
```javascript
showPaymentQR('A', 100000);
```
**Kết quả mong đợi:** QR code hiển thị với URL VNPay đầy đủ

## 🔧 **Debug Console**

### **Kiểm Tra Log:**
```javascript
// Xem console log:
// "QR code loaded successfully" = QR code load thành công
// "QR code failed to load" = QR code load thất bại
// "Payment URL: ..." = URL thanh toán
// "QR Image URL: ..." = URL QR code
// "URL length: ..." = Độ dài URL
```

### **Kiểm Tra Network:**
```javascript
// F12 → Network tab
// Xem có request đến QR API không
// Kiểm tra status code (200 = OK, 404 = Lỗi)
```

## 🎯 **Kết Quả Mong Đợi**

### **Thành Công:**
- QR code hiển thị rõ ràng
- Console log: "QR code loaded successfully"
- Không có thông báo lỗi

### **Thất Bại:**
- Hiển thị "Lỗi tải QR code"
- Console log: "QR code failed to load"
- Icon ⚠️ xuất hiện

## 🚀 **Test Ngay**

1. **Double-click `run-hmi.bat`**
2. **Mở F12 → Console**
3. **Test từng function:**
   ```javascript
   testSimpleQR('A');
   testShortQR('A');
   showPaymentQR('A', 100000);
   ```
4. **Xem kết quả và log**

**Bây giờ có thể debug chi tiết QR code error!** 🚀

