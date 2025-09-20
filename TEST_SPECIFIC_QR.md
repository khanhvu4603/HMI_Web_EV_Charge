# 🚀 **Test QR Code với URL Cụ Thể**

## ✅ **Đã Cập Nhật**

QR code bây giờ sẽ dẫn đến URL cụ thể từ backend của bạn:

```
https://sandbox.vnpayment.vn/paymentv2/vpcpay.html?vnp_Amount=77777700&vnp_Command=pay&vnp_CreateDate=20250919155454&vnp_CurrCode=VND&vnp_ExpireDate=20250919160954&vnp_IpAddr=127.0.0.1&vnp_Locale=vn&vnp_OrderInfo=EVCharge_TCK_1758272094499&vnp_OrderType=other&vnp_ReturnUrl=https%3A%2F%2Fce419d10b228.ngrok-free.app%2Forder%2Fvnpay_return&vnp_TmnCode=QBB7XVJR&vnp_TxnRef=1758272094499&vnp_Version=2.1.0&vnp_SecureHashType=HMACSHA512&vnp_SecureHash=021aa8ec02be16624c69db9d9ed7b18636a6f416f9096b91f698fc45dcb88e40ab2ec598c40a00766daa8d5b73073d21c27c47859c97dacdad1f4bb00762431b
```

## 🎯 **Thông Tin QR Code**

- **Số tiền:** 777,777 VND (77777700 cent)
- **Mã giao dịch:** 1758272094499
- **Thông tin đơn hàng:** EVCharge_TCK_1758272094499
- **Mã merchant:** QBB7XVJR
- **Return URL:** https://ce419d10b228.ngrok-free.app/order/vnpay_return
- **Hash bảo mật:** 021aa8ec02be16624c69db9d9ed7b18636a6f416f9096b91f698fc45dcb88e40ab2ec598c40a00766daa8d5b73073d21c27c47859c97dacdad1f4bb00762431b

## 🚀 **Cách Test**

### **Test 1: Flow Thực Tế**
1. Nhấn phím `1` → Mở Card A
2. Nhấn "Sạc thanh toán trực tiếp"
3. Nhập số tiền bất kỳ (ví dụ: 100000)
4. Nhấn Enter → **Hiển thị QR code với URL cố định**

### **Test 2: Test Trực Tiếp**
```javascript
// Trong console
testSpecificQR('A')
```

### **Test 3: Test Card B**
```javascript
// Trong console
testSpecificQR('B')
```

## ✅ **Kết Quả Mong Đợi**

- ✅ **QR code** dẫn đến URL VNPay sandbox cụ thể
- ✅ **Số tiền hiển thị:** 777,777 VND
- ✅ **Màu nền xanh lá** với tiêu đề "🧪 THANH TOÁN VNPAY TEST"
- ✅ **QR code có thể quét** bằng app VNPay
- ✅ **Chuyển hướng** đến trang thanh toán VNPay sandbox

## 🔍 **Kiểm Tra URL**

Khi quét QR code, app VNPay sẽ mở URL:
```
https://sandbox.vnpayment.vn/paymentv2/vpcpay.html?vnp_Amount=77777700&vnp_Command=pay&vnp_CreateDate=20250919155454&vnp_CurrCode=VND&vnp_ExpireDate=20250919160954&vnp_IpAddr=127.0.0.1&vnp_Locale=vn&vnp_OrderInfo=EVCharge_TCK_1758272094499&vnp_OrderType=other&vnp_ReturnUrl=https%3A%2F%2Fce419d10b228.ngrok-free.app%2Forder%2Fvnpay_return&vnp_TmnCode=QBB7XVJR&vnp_TxnRef=1758272094499&vnp_Version=2.1.0&vnp_SecureHashType=HMACSHA512&vnp_SecureHash=021aa8ec02be16624c69db9d9ed7b18636a6f416f9096b91f698fc45dcb88e40ab2ec598c40a00766daa8d5b73073d21c27c47859c97dacdad1f4bb00762431b
```

**Bây giờ QR code sẽ dẫn đến URL cụ thể từ backend của bạn!** 🚀

