# 🐛 Debug QR Code Không Hiển Thị

## 🔍 **Các Bước Debug**

### **Bước 1: Kiểm tra Console**
Mở Developer Tools (F12) và xem Console tab:

1. **Mở trang**: `http://localhost:5501/src/index.html`
2. **Nhấn phím `1`** để mở Card A
3. **Nhấn "Sạc thanh toán trực tiếp"**
4. **Nhập số tiền** (ví dụ: 100000)
5. **Nhấn Enter**

### **Bước 2: Xem Log trong Console**
Tìm các log sau:
```
Card A - Xác nhận thanh toán: 100,000đ
Creating ticket for Card A: {...}
API Config: {...}
```

### **Bước 3: Test QR Code với Mock Data**
Nếu backend chưa hoạt động, test với mock data:

```javascript
// Trong Console, chạy:
testQRCode('A')  // Test QR từ URL
testQRCodeWithImage('A')  // Test QR từ image
```

## 🚨 **Các Lỗi Thường Gặp**

### **1. Lỗi "Failed to fetch"**
```
Error creating payment: Failed to fetch
```
**Nguyên nhân**: Backend không chạy hoặc CORS
**Giải pháp**: 
- Kiểm tra backend có chạy không
- Kiểm tra URL trong `config.js`
- Thêm CORS headers vào backend

### **2. Lỗi "API is not defined"**
```
ReferenceError: API is not defined
```
**Nguyên nhân**: Script `api.js` chưa load
**Giải pháp**: Kiểm tra thứ tự load script trong HTML

### **3. Lỗi "QRCode is not defined"**
```
ReferenceError: QRCode is not defined
```
**Nguyên nhân**: Thư viện QRCode.js chưa load
**Giải pháp**: Kiểm tra CDN link trong HTML

### **4. Modal không hiển thị**
**Nguyên nhân**: CSS hoặc JavaScript lỗi
**Giải pháp**: Kiểm tra Console có lỗi không

## 🔧 **Kiểm Tra Backend**

### **1. Kiểm tra Backend có chạy không**
```bash
# Test API endpoint
curl http://localhost:8888/health
# Hoặc
curl http://your-backend-url/health
```

### **2. Kiểm tra CORS**
Backend cần có CORS headers:
```javascript
app.use(cors({
  origin: ['http://localhost:5501', 'http://127.0.0.1:5501'],
  credentials: true
}));
```

### **3. Kiểm tra API Endpoint**
Backend cần có endpoint:
```
POST /tickets
```

## 🧪 **Test Functions**

### **1. Test QR Code cơ bản**
```javascript
// Trong Console
testQRCode('A')
```

### **2. Test QR Code với image**
```javascript
// Trong Console  
testQRCodeWithImage('A')
```

### **3. Test API Config**
```javascript
// Trong Console
console.log('HMI_CONFIG:', window.HMI_CONFIG);
console.log('API:', typeof API);
console.log('Store:', typeof Store);
```

## 📋 **Checklist Debug**

- [ ] Backend đang chạy
- [ ] CORS được cấu hình
- [ ] API endpoint `/tickets` tồn tại
- [ ] Console không có lỗi JavaScript
- [ ] QRCode.js đã load
- [ ] API và Store đã load
- [ ] Modal hiển thị đúng
- [ ] Input có giá trị hợp lệ

## 🎯 **Quick Fix**

Nếu vẫn không hoạt động, chạy test function:

```javascript
// Test nhanh
testQRCode('A')
```

Nếu test function hoạt động → Vấn đề ở backend
Nếu test function không hoạt động → Vấn đề ở frontend

## 📞 **Báo Cáo Lỗi**

Khi báo cáo lỗi, cung cấp:
1. **Console logs** đầy đủ
2. **Network tab** trong DevTools
3. **Backend URL** và response
4. **Browser** và version
5. **Steps** để reproduce lỗi

