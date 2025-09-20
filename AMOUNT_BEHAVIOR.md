# 💰 **Hành Vi Số Tiền trong QR Code**

## 🎯 **Cách Hoạt Động**

### **Khi User Nhập Số Tiền Khác:**

**Ví dụ:**
- User nhập: `100,000 VND`
- User nhập: `500,000 VND` 
- User nhập: `1,000,000 VND`

**Kết quả:**
- ✅ **QR code luôn dẫn đến URL cố định** với số tiền `777,777 VND`
- ✅ **Hiển thị số tiền:** `777,777 VND` (từ backend)
- ✅ **Thông báo:** "⚠️ Số tiền cố định từ backend (bỏ qua số tiền nhập)"

## 🔄 **Quy Trình**

1. **User nhập số tiền** (ví dụ: 100,000)
2. **User nhấn Enter**
3. **Hệ thống bỏ qua** số tiền user nhập
4. **Sử dụng URL cố định** từ backend
5. **Hiển thị QR code** với số tiền 777,777 VND

## 📋 **Thông Tin QR Code Cố Định**

```
URL: https://sandbox.vnpayment.vn/paymentv2/vpcpay.html?vnp_Amount=77777700&...
Số tiền: 777,777 VND (77777700 cent)
Mã giao dịch: 1758272094499
Merchant: QBB7XVJR
```

## 🧪 **Test Cases**

### **Test 1: Nhập 100,000**
```javascript
// User nhập: 100,000
// Kết quả: QR code với 777,777 VND
```

### **Test 2: Nhập 500,000**
```javascript
// User nhập: 500,000
// Kết quả: QR code với 777,777 VND
```

### **Test 3: Nhập 1,000,000**
```javascript
// User nhập: 1,000,000
// Kết quả: QR code với 777,777 VND
```

## ✅ **Lợi Ích**

- **🔒 Bảo mật:** Sử dụng URL đã được ký bởi backend
- **🎯 Nhất quán:** Luôn dẫn đến cùng một giao dịch
- **🧪 Test dễ dàng:** Không cần thay đổi URL mỗi lần test
- **📱 Tương thích:** QR code luôn hoạt động với app VNPay

## 🚀 **Cách Test**

1. **Nhấn phím `1`** → Mở Card A
2. **Nhấn "Sạc thanh toán trực tiếp"**
3. **Nhập số tiền bất kỳ** (100000, 500000, 1000000...)
4. **Nhấn Enter** → QR code luôn hiển thị 777,777 VND

**Kết quả:** QR code luôn dẫn đến URL cố định từ backend! 🚀

