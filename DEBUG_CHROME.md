# 🔧 Debug Chrome Kiosk Mode

## ❌ **Vấn đề: Chrome không mở được kiosk mode**

### 🔍 **Các bước kiểm tra:**

#### **1. Kiểm tra Chrome đã cài đặt chưa:**
```bash
# Chạy file test
test-chrome.bat
```

#### **2. Kiểm tra đường dẫn Chrome:**
- `C:\Program Files\Google\Chrome\Application\chrome.exe`
- `C:\Program Files (x86)\Google\Chrome\Application\chrome.exe`

#### **3. Kiểm tra quyền truy cập:**
- Đảm bảo file `kiosk.html` tồn tại
- Đảm bảo thư mục `src/` tồn tại
- Đảm bảo file `src/index.html` tồn tại

#### **4. Kiểm tra Chrome flags:**
Một số flag có thể gây xung đột:
- `--disable-images` - Tắt hình ảnh
- `--disable-javascript` - Tắt JavaScript
- `--disable-features=VizDisplayCompositor` - Có thể gây lỗi

### 🛠️ **Giải pháp:**

#### **Cách 1: Sử dụng flags tối thiểu**
```bash
chrome --kiosk --disable-web-security --no-first-run "kiosk.html"
```

#### **Cách 2: Sử dụng Edge thay thế**
```bash
msedge --kiosk --disable-web-security --no-first-run "kiosk.html"
```

#### **Cách 3: Mở trực tiếp file HTML**
```bash
# Double-click kiosk.html
# Hoặc
start kiosk.html
```

### 🔧 **File test-chrome.bat:**
File này sẽ:
- ✅ Kiểm tra Chrome có trong PATH không
- ✅ Tìm Chrome ở các vị trí thông thường
- ✅ Test kiosk mode với flags tối thiểu
- ✅ Fallback sang Edge nếu Chrome không có

### 📋 **Checklist debug:**

- [ ] Chrome đã cài đặt
- [ ] File `kiosk.html` tồn tại
- [ ] File `src/index.html` tồn tại
- [ ] Thư mục `assets/` tồn tại
- [ ] Thư mục `images/` tồn tại
- [ ] Không có lỗi trong console (F12)
- [ ] Chrome không bị chặn bởi antivirus
- [ ] Windows không chặn script execution

### 🚨 **Lỗi thường gặp:**

#### **"Chrome not found"**
- Cài đặt Chrome từ: https://www.google.com/chrome/
- Hoặc sử dụng Edge

#### **"Access denied"**
- Chạy Command Prompt as Administrator
- Kiểm tra quyền truy cập file

#### **"File not found"**
- Đảm bảo chạy script từ thư mục dự án
- Kiểm tra đường dẫn file

#### **Chrome mở nhưng không kiosk**
- Kiểm tra flags Chrome
- Thử flags tối thiểu
- Kiểm tra Chrome version

### 💡 **Tips:**

1. **Chạy test-chrome.bat trước** để kiểm tra
2. **Kiểm tra console** (F12) để xem lỗi
3. **Thử Edge** nếu Chrome không hoạt động
4. **Sử dụng flags tối thiểu** trước
5. **Kiểm tra antivirus** có chặn không

### 📞 **Nếu vẫn không được:**

1. Chạy `test-chrome.bat` và gửi kết quả
2. Kiểm tra Chrome version: `chrome --version`
3. Thử mở `kiosk.html` trực tiếp trong Chrome
4. Kiểm tra Windows Event Viewer

