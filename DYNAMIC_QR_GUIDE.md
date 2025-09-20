# 🚀 **QR Code Động Theo Số Tiền**

## ✅ **Đã Sửa Xong!**

Bây giờ QR code sẽ **thay đổi theo số tiền khách nhập** thay vì cố định.

## 🔄 **Cách Hoạt Động**

### **Khi User Nhập Số Tiền Khác:**

| **User Nhập** | **QR Code Hiển Thị** | **URL Dẫn Đến** |
|---------------|---------------------|-----------------|
| 100,000 VND | 100,000 VND | URL với vnp_Amount=10000000 |
| 500,000 VND | 500,000 VND | URL với vnp_Amount=50000000 |
| 1,000,000 VND | 1,000,000 VND | URL với vnp_Amount=100000000 |

## 🎯 **Thông Tin QR Code Động**

### **Tham Số Thay Đổi:**
- **`vnp_Amount`:** Số tiền × 100 (cent)
- **`vnp_OrderInfo`:** EVCharge_EV_[timestamp]_[số tiền]VND
- **`vnp_TxnRef`:** EV_[timestamp]
- **`vnp_CreateDate`:** Thời gian tạo
- **`vnp_ExpireDate`:** Thời gian hết hạn (15 phút)

### **Tham Số Cố Định:**
- **`vnp_TmnCode`:** QBB7XVJR
- **`vnp_ReturnUrl`:** https://ce419d10b228.ngrok-free.app/order/vnpay_return
- **`vnp_SecureHash`:** Hash cố định từ backend

## 🧪 **Test Cases**

### **Test 1: Nhập 100,000 VND**
```javascript
// User nhập: 100,000
// QR code: 100,000 VND
// URL: vnp_Amount=10000000
```

### **Test 2: Nhập 500,000 VND**
```javascript
// User nhập: 500,000
// QR code: 500,000 VND
// URL: vnp_Amount=50000000
```

### **Test 3: Nhập 1,000,000 VND**
```javascript
// User nhập: 1,000,000
// QR code: 1,000,000 VND
// URL: vnp_Amount=100000000
```

## 🎨 **Giao Diện Hiển Thị**

- **Số tiền:** Theo số tiền user nhập
- **Thông báo:** "✅ QR code động theo số tiền nhập"
- **Màu nền:** Xanh lá (Gradient green)
- **QR code:** Tạo động theo số tiền

## 🚀 **Cách Test**

1. **Nhấn phím `1`** → Mở Card A
2. **Nhấn "Sạc thanh toán trực tiếp"**
3. **Nhập số tiền** (100000, 500000, 1000000...)
4. **Nhấn Enter** → QR code hiển thị đúng số tiền

## ✅ **Lợi Ích**

- **🎯 Chính xác:** QR code phản ánh đúng số tiền user nhập
- **🔄 Linh hoạt:** Mỗi lần nhập số tiền khác sẽ có QR code khác
- **📱 Thực tế:** Giống như hệ thống thanh toán thật
- **🧪 Test dễ dàng:** Có thể test với nhiều mức giá khác nhau

**Bây giờ QR code sẽ thay đổi theo số tiền khách nhập!** 🚀

