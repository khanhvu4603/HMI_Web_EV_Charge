# 🚀 Test QR Code Đơn Giản

## **Bước 1: Mở HMI**
```bash
npm start
```
Truy cập: `http://localhost:5501/src/index.html`

## **Bước 2: Test QR Code (Không cần Backend)**

### **Cách 1: Test trực tiếp**
Mở Console (F12) và chạy:
```javascript
testQRCode('A')
```

### **Cách 2: Test flow thực tế**
1. **Nhấn phím `1`** → Mở Card A
2. **Nhấn "Sạc thanh toán trực tiếp"**
3. **Nhập số tiền** (ví dụ: 100000)
4. **Nhấn Enter**

## **Bước 3: Kiểm Tra Console**

Xem các log sau:
```
=== TEST QR CODE ===
Card Port: A
Mock ticket data: {...}
Modal found: true
Showing QR code...
QR code should be displayed now
```

## **🔧 Debug Commands**

```javascript
// Kiểm tra modal có tồn tại không
console.log('Modal A:', document.getElementById('cardAPaymentModal'));
console.log('Modal B:', document.getElementById('cardBPaymentModal'));

// Kiểm tra QRCode library
console.log('QRCode:', typeof QRCode);

// Test tạo modal
createCardPaymentModal('A');
```

## **✅ Kết Quả Mong Đợi**

- Modal thanh toán hiển thị
- QR code hiển thị đẹp mắt với gradient
- Có nút "Kiểm tra thanh toán" và "Hủy thanh toán"
- Console không có lỗi

## **❌ Nếu Vẫn Không Hoạt Động**

1. **Kiểm tra Console** có lỗi gì
2. **Chạy test function** để kiểm tra
3. **Kiểm tra modal** có được tạo không
4. **Kiểm tra QRCode.js** có load không

## **🎯 Quick Fix**

Nếu vẫn không hoạt động, chạy:
```javascript
// Tạo modal trước
createCardPaymentModal('A');

// Sau đó test QR
testQRCode('A');
```

