# 🚀 Quick Test QR Code

## **Bước 1: Mở HMI**
```bash
npm start
```
Truy cập: `http://localhost:5501/src/index.html`

## **Bước 2: Test QR Code (Không cần Backend)**

### **Cách 1: Test với Mock Data**
Mở Console (F12) và chạy:
```javascript
testQRCode('A')  // Test Card A
testQRCode('B')  // Test Card B
```

### **Cách 2: Test với QR Image**
```javascript
testQRCodeWithImage('A')  // Test với QR image
```

## **Bước 3: Test Flow Thực Tế**

1. **Nhấn phím `1`** → Mở Card A
2. **Nhấn "Sạc thanh toán trực tiếp"**
3. **Nhập số tiền** (ví dụ: 100000)
4. **Nhấn Enter** hoặc nút "Xác nhận"

## **Bước 4: Kiểm Tra Console**

Xem các log sau:
```
Card A - Xác nhận thanh toán: 100,000đ
Creating ticket for Card A: {...}
API Config: {...}
```

## **🔧 Debug Commands**

```javascript
// Kiểm tra config
console.log('HMI_CONFIG:', window.HMI_CONFIG);

// Kiểm tra API
console.log('API:', typeof API);

// Kiểm tra Store
console.log('Store:', typeof Store);

// Kiểm tra QRCode
console.log('QRCode:', typeof QRCode);
```

## **✅ Kết Quả Mong Đợi**

- Modal thanh toán hiển thị
- Loading "Đang tạo QR code VNPay..."
- QR code hiển thị đẹp mắt
- Có nút "Kiểm tra thanh toán" và "Hủy thanh toán"

## **❌ Nếu Không Hoạt Động**

1. **Kiểm tra Console** có lỗi gì không
2. **Chạy test function** để kiểm tra
3. **Kiểm tra backend** có chạy không
4. **Kiểm tra CORS** settings

