// ====== QR CODE TEST - SANDBOX VNPAY ======
// File này tạo QR code test để đến sandbox VNPay

/**
 * Hiển thị QR code test cho sandbox VNPay
 * @param {string} cardPort - Port của card (A hoặc B)
 * @param {number} amount - Số tiền thanh toán (sử dụng để tạo URL động)
 */
function showTestQRCode(cardPort, amount) {
    console.log('=== SHOWING TEST QR CODE ===');
    console.log('Card Port:', cardPort);
    console.log('Amount entered by user:', amount);
    
    // Sử dụng function mới showPaymentQR
    showPaymentQR(cardPort, amount);
}

/**
 * Tạo QR code test cho sandbox VNPay
 * @param {string} cardPort - Port của card
 * @param {number} amount - Số tiền thanh toán
 */
function generateTestQRCode(cardPort, amount) {
    const qrContainer = document.getElementById(`card${cardPort}QRCode`);
    
    if (!qrContainer) {
        console.error('QR container not found for card:', cardPort);
        return;
    }
    
    // Tạo URL thanh toán VNPay sandbox
    const paymentUrl = createSandboxPaymentURL(amount);
    
    console.log('Generating TEST QR code for URL:', paymentUrl);
    
    // Kiểm tra QRCode.js với retry mechanism
    const generateQR = () => {
        if (typeof QRCode !== 'undefined' && QRCode.toCanvas) {
            console.log('QRCode.js is available, generating test QR code...');
            
            // Xóa nội dung cũ
            qrContainer.innerHTML = '';
            
            // Tạo QR code
            QRCode.toCanvas(qrContainer, paymentUrl, {
                width: 200,
                height: 200,
                color: {
                    dark: '#000000',
                    light: '#ffffff'
                },
                errorCorrectionLevel: 'H',
                margin: 2
            }, function (error) {
                if (error) {
                    console.error('QR Code generation error:', error);
                    showQRError(qrContainer, 'Lỗi tạo QR code test');
                } else {
                    console.log('Test QR Code generated successfully');
                    // Thêm style cho canvas
                    const canvas = qrContainer.querySelector('canvas');
                    if (canvas) {
                        canvas.style.borderRadius = '10px';
                        canvas.style.boxShadow = '0 4px 15px rgba(0,0,0,0.1)';
                    }
                }
            });
        } else {
            console.log('QRCode.js not available, using online API');
            forceCreateQR(cardPort, amount);
        }
    };
    
    // Thử ngay lập tức
    generateQR();
    
    // Nếu chưa có, thử lại nhiều lần
    if (typeof QRCode === 'undefined') {
        setTimeout(generateQR, 1000);
        setTimeout(generateQR, 3000);
        setTimeout(generateQR, 5000);
        setTimeout(generateQR, 8000);
    }
}

/**
 * Tạo URL thanh toán VNPay sandbox
 * @param {number} amount - Số tiền thanh toán
 * @returns {string} URL thanh toán
 */
function createSandboxPaymentURL(amount) {
    const now = new Date();
    const createDate = now.toISOString().replace(/[-:]/g, '').replace(/\..+/, '');
    const expireDate = new Date(now.getTime() + 15 * 60 * 1000).toISOString().replace(/[-:]/g, '').replace(/\..+/, '');
    const txnRef = `EV_${Date.now()}`;
    
    // Tạo URL thanh toán VNPay sandbox với số tiền động
    const baseUrl = 'https://sandbox.vnpayment.vn/paymentv2/vpcpay.html';
    const params = new URLSearchParams({
        vnp_Amount: (amount * 100).toString(), // VNPay yêu cầu amount * 100
        vnp_Command: 'pay',
        vnp_CreateDate: createDate,
        vnp_CurrCode: 'VND',
        vnp_ExpireDate: expireDate,
        vnp_IpAddr: '127.0.0.1',
        vnp_Locale: 'vn',
        vnp_OrderInfo: `EVCharge_${txnRef}_${amount.toLocaleString('vi-VN')}VND`,
        vnp_OrderType: 'other',
        vnp_ReturnUrl: 'https://ce419d10b228.ngrok-free.app/order/vnpay_return',
        vnp_TmnCode: 'QBB7XVJR',
        vnp_TxnRef: txnRef,
        vnp_Version: '2.1.0',
        vnp_SecureHashType: 'HMACSHA512',
        vnp_SecureHash: '021aa8ec02be16624c69db9d9ed7b18636a6f416f9096b91f698fc45dcb88e40ab2ec598c40a00766daa8d5b73073d21c27c47859c97dacdad1f4bb00762431b'
    });
    
    const paymentUrl = `${baseUrl}?${params.toString()}`;
    
    console.log('Created dynamic payment URL for amount:', amount);
    console.log('Payment URL:', paymentUrl);
    return paymentUrl;
}

/**
 * Hiển thị QR image trực tiếp
 */
function showQRImage(container, imageUrl, title) {
    container.innerHTML = `
        <img src="${imageUrl}" 
             alt="QR VNPAY TEST" 
             style="width: 200px; height: 200px; border-radius: 10px; box-shadow: 0 4px 15px rgba(0,0,0,0.1);" 
             onerror="this.style.display='none'; this.nextElementSibling.style.display='block';" />
        <div style="display: none; width: 200px; height: 200px; background: #f8f9fa; border-radius: 10px; display: flex; align-items: center; justify-content: center; border: 2px dashed #dee2e6;">
            <div style="text-align: center; color: #6c757d;">
                <div style="font-size: 24px; margin-bottom: 10px;">⚠️</div>
                <div style="font-size: 12px;">Lỗi tải QR code</div>
            </div>
        </div>
    `;
    console.log('QR image displayed:', title);
}

/**
 * Hiển thị lỗi QR
 */
function showQRError(container, message) {
    container.innerHTML = `
        <div style="width: 200px; height: 200px; background: #f8f9fa; border-radius: 10px; display: flex; flex-direction: column; align-items: center; justify-content: center; border: 2px dashed #e74c3c; padding: 15px;">
            <div style="font-size: 24px; margin-bottom: 10px; color: #e74c3c;">⚠️</div>
            <div style="font-size: 12px; color: #6c757d; text-align: center; margin-bottom: 10px;">${message}</div>
        </div>
    `;
}

/**
 * Hiển thị fallback QR
 */
function showQRFallback(container, url, title) {
    container.innerHTML = `
        <div style="width: 200px; height: 200px; background: #f8f9fa; border-radius: 10px; display: flex; flex-direction: column; align-items: center; justify-content: center; border: 2px dashed #dee2e6; padding: 15px;">
            <div style="font-size: 20px; margin-bottom: 10px; color: #3498db;">📱</div>
            <div style="font-size: 12px; color: #6c757d; text-align: center; margin-bottom: 10px;">${title}</div>
            <div style="font-size: 10px; color: #495057; word-break: break-all; text-align: center; margin-bottom: 10px;">${url.substring(0, 50)}...</div>
            <div style="font-size: 10px; color: #6c757d; text-align: center;">Mở app VNPay và nhập URL này</div>
        </div>
    `;
}

/**
 * Ẩn nội dung card khác
 */
function hideCardContent(cardPort) {
    const card = document.querySelector(`.card[data-port="${cardPort}"]`);
    if (!card) return;
    
    const contentMain = card.querySelector('.content-main');
    const meta = card.querySelector('.meta');
    const cardButtons = card.querySelector('.card-buttons');
    const modal = card.querySelector('.card-payment-modal');
    
    if (contentMain) contentMain.style.display = 'none';
    if (meta) meta.style.display = 'none';
    if (cardButtons) cardButtons.style.display = 'none';
    if (modal) modal.style.display = 'none';
}

/**
 * Tạo QR section
 */
function createQRSection(cardPort, amount, type) {
    const qrSection = document.createElement('div');
    qrSection.id = `card${cardPort}QRSection`;
    qrSection.style.cssText = `
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: linear-gradient(135deg, #28a745 0%, #20c997 100%);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        border-radius: 15px;
        color: white;
        z-index: 100;
    `;
    
    qrSection.innerHTML = `
        <h2 style="color: white; margin-bottom: 10px; font-size: 24px; font-weight: bold;">
            🧪 THANH TOÁN VNPAY ${type}
        </h2>
        <h3 style="color: #ffd700; margin-bottom: 15px; font-size: 20px;">
            Số tiền: ${amount.toLocaleString('vi-VN')} VND
        </h3>
        <div style="color: #00ff88; margin-bottom: 25px; font-size: 14px; text-align: center; background: rgba(255,255,255,0.1); padding: 8px; border-radius: 8px;">
            ✅ QR code động theo số tiền nhập
        </div>
        
        <div style="background: white; padding: 25px; border-radius: 15px; margin: 20px 0; box-shadow: 0 4px 20px rgba(0,0,0,0.2);">
            <div id="card${cardPort}QRCode" style="display: flex; justify-content: center; margin-bottom: 20px;">
                <div style="width: 200px; height: 200px; background: #f8f9fa; display: flex; align-items: center; justify-content: center; border-radius: 15px; border: 3px solid #e9ecef;">
                    <div style="text-align: center; color: #6c757d;">
                        <div style="font-size: 32px; margin-bottom: 15px;">📱</div>
                        <div style="font-size: 14px; font-weight: 500;">Đang tạo QR code...</div>
                    </div>
                </div>
            </div>
            
            <div style="font-size: 13px; color: #6c757d; margin-bottom: 20px; text-align: center;">
                Quét mã QR bằng app VNPay, MoMo, ZaloPay hoặc ngân hàng
            </div>
            
            <div style="display: flex; gap: 15px; justify-content: center;">
                <button onclick="resetCard('${cardPort}')" 
                        style="background: linear-gradient(45deg, #dc3545, #fd7e14); color: white; border: none; padding: 12px 24px; border-radius: 25px; cursor: pointer; font-weight: 500; box-shadow: 0 4px 15px rgba(220, 53, 69, 0.3);">
                    ❌ Hủy thanh toán
                </button>
            </div>
        </div>
        
        <div style="font-size: 12px; color: rgba(255,255,255,0.8); margin-top: 15px;">
            QR code TEST - Sandbox VNPay
        </div>
    `;
    
    return qrSection;
}

// Test QR code với URL cụ thể
function testSpecificQR(cardPort = 'A') {
    console.log('=== TEST SPECIFIC QR CODE ===');
    showTestQRCode(cardPort, 777777);
}

// Test QR code đơn giản
function testSimpleQR(cardPort = 'A') {
    console.log('=== TEST SIMPLE QR CODE ===');
    const card = document.querySelector(`.card[data-port="${cardPort}"]`);
    if (!card) {
        console.error('Card not found:', cardPort);
        return;
    }
    
    // Ẩn nội dung khác
    hideCardContent(cardPort);
    
    // Tạo QR section đơn giản
    const qrSection = document.createElement('div');
    qrSection.id = `card${cardPort}QRSection`;
    qrSection.style.cssText = `
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        border-radius: 15px;
        color: white;
        z-index: 100;
    `;
    
    qrSection.innerHTML = `
        <h2 style="color: white; margin-bottom: 10px; font-size: 24px; font-weight: bold;">
            💳 TEST QR CODE
        </h2>
        <h3 style="color: #ffd700; margin-bottom: 25px; font-size: 20px;">
            Số tiền: 100,000 VND
        </h3>
        
        <div style="background: white; padding: 25px; border-radius: 15px; margin: 20px 0; box-shadow: 0 4px 20px rgba(0,0,0,0.2);">
            <div style="display: flex; justify-content: center; margin-bottom: 20px;">
                <img src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=TEST_QR_CODE" 
                     alt="QR TEST" 
                     style="width: 200px; height: 200px; border: 2px solid #ddd; border-radius: 8px;" 
                     onload="console.log('Simple QR loaded successfully');" 
                     onerror="console.error('Simple QR failed to load'); this.style.display='none'; this.nextElementSibling.style.display='block';" />
                <div style="display: none; width: 200px; height: 200px; background: #f8f9fa; border-radius: 10px; display: flex; align-items: center; justify-content: center; border: 2px dashed #dee2e6;">
                    <div style="text-align: center; color: #6c757d;">
                        <div style="font-size: 24px; margin-bottom: 10px;">⚠️</div>
                        <div style="font-size: 12px;">Lỗi tải QR code</div>
                    </div>
                </div>
            </div>
            
            <p style="color: #666; font-size: 14px; margin-bottom: 20px; text-align: center;">
                Quét mã QR để thanh toán
            </p>
            
            <div style="display: flex; gap: 15px; justify-content: center;">
                <button onclick="resetCard('${cardPort}')" 
                        style="background: #6c757d; color: white; border: none; padding: 8px 16px; border-radius: 6px; cursor: pointer; font-size: 14px;">
                    Nhập lại
                </button>
            </div>
        </div>
        
        <div style="font-size: 12px; color: rgba(255,255,255,0.8); margin-top: 15px;">
            QR code TEST - Simple
        </div>
    `;
    
    // Thêm QR section vào card
    card.appendChild(qrSection);
    
    console.log('Simple QR test displayed');
}

// Test QR code với URL ngắn
function testShortQR(cardPort = 'A') {
    console.log('=== TEST SHORT QR CODE ===');
    const card = document.querySelector(`.card[data-port="${cardPort}"]`);
    if (!card) {
        console.error('Card not found:', cardPort);
        return;
    }
    
    // Ẩn nội dung khác
    hideCardContent(cardPort);
    
    // Tạo QR section đơn giản
    const qrSection = document.createElement('div');
    qrSection.id = `card${cardPort}QRSection`;
    qrSection.style.cssText = `
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        border-radius: 15px;
        color: white;
        z-index: 100;
    `;
    
    // URL ngắn hơn
    const shortUrl = 'https://sandbox.vnpayment.vn/paymentv2/vpcpay.html?vnp_Amount=1000000&vnp_Command=pay&vnp_CreateDate=20241201120000&vnp_CurrCode=VND&vnp_IpAddr=127.0.0.1&vnp_Locale=vn&vnp_OrderInfo=EVCharge_123456_100000VND&vnp_OrderType=other&vnp_ReturnUrl=https://example.com/return&vnp_TmnCode=QBB7XVJR&vnp_TxnRef=EV_123456&vnp_Version=2.1.0&vnp_SecureHashType=HMACSHA512&vnp_SecureHash=test_hash';
    const qrImageUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(shortUrl)}`;
    
    console.log('Short URL:', shortUrl);
    console.log('QR Image URL:', qrImageUrl);
    console.log('URL length:', qrImageUrl.length);
    
    qrSection.innerHTML = `
        <h2 style="color: white; margin-bottom: 10px; font-size: 24px; font-weight: bold;">
            💳 TEST SHORT QR CODE
        </h2>
        <h3 style="color: #ffd700; margin-bottom: 25px; font-size: 20px;">
            Số tiền: 100,000 VND
        </h3>
        
        <div style="background: white; padding: 25px; border-radius: 15px; margin: 20px 0; box-shadow: 0 4px 20px rgba(0,0,0,0.2);">
            <div style="display: flex; justify-content: center; margin-bottom: 20px;">
                <img src="${qrImageUrl}" 
                     alt="QR SHORT" 
                     style="width: 200px; height: 200px; border: 2px solid #ddd; border-radius: 8px;" 
                     onload="console.log('Short QR loaded successfully');" 
                     onerror="console.error('Short QR failed to load'); this.style.display='none'; this.nextElementSibling.style.display='block';" />
                <div style="display: none; width: 200px; height: 200px; background: #f8f9fa; border-radius: 10px; display: flex; align-items: center; justify-content: center; border: 2px dashed #dee2e6;">
                    <div style="text-align: center; color: #6c757d;">
                        <div style="font-size: 24px; margin-bottom: 10px;">⚠️</div>
                        <div style="font-size: 12px;">Lỗi tải QR code</div>
                    </div>
                </div>
            </div>
            
            <p style="color: #666; font-size: 14px; margin-bottom: 20px; text-align: center;">
                Quét mã QR để thanh toán
            </p>
            
            <div style="display: flex; gap: 15px; justify-content: center;">
                <button onclick="resetCard('${cardPort}')" 
                        style="background: #6c757d; color: white; border: none; padding: 8px 16px; border-radius: 6px; cursor: pointer; font-size: 14px;">
                    Nhập lại
                </button>
            </div>
        </div>
        
        <div style="font-size: 12px; color: rgba(255,255,255,0.8); margin-top: 15px;">
            QR code TEST - Short URL
        </div>
    `;
    
    // Thêm QR section vào card
    card.appendChild(qrSection);
    
    console.log('Short QR test displayed');
}

// Hiển thị QR code cho thanh toán (tích hợp vào hệ thống chính)
function showPaymentQR(cardPort, amount) {
    console.log('=== SHOW PAYMENT QR ===');
    console.log('Card Port:', cardPort);
    console.log('Amount:', amount);
    
    const card = document.querySelector(`.card[data-port="${cardPort}"]`);
    if (!card) {
        console.error('Card not found:', cardPort);
        return;
    }
    
    // Ẩn tất cả nội dung khác
    hideCardContent(cardPort);
    
    // Tạo payment URL
    const paymentUrl = createSandboxPaymentURL(amount);
    
    // Tạo QR code bằng API online
    const qrImageUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(paymentUrl)}`;
    
    console.log('Payment URL:', paymentUrl);
    console.log('QR Image URL:', qrImageUrl);
    console.log('URL length:', qrImageUrl.length);
    
    // Tạo QR section đơn giản
    const qrSection = document.createElement('div');
    qrSection.id = `card${cardPort}QRSection`;
    qrSection.style.cssText = `
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        border-radius: 15px;
        color: white;
        z-index: 100;
    `;
    
    qrSection.innerHTML = `
        <div style="background: white; padding: 30px; border-radius: 20px; box-shadow: 0 8px 30px rgba(0,0,0,0.2); display: flex; flex-direction: column; align-items: center; max-width: 350px; width: 100%;">
            <div style="display: flex; justify-content: center; align-items: center; width: 100%;">
                <img src="${qrImageUrl}" 
                     alt="QR VNPAY" 
                     style="width: 280px; height: 280px; border: 4px solid #28a745; border-radius: 15px; box-shadow: 0 8px 30px rgba(0,0,0,0.2);" 
                     onload="console.log('QR code loaded successfully');" 
                     onerror="console.error('QR code failed to load'); this.style.display='none'; this.nextElementSibling.style.display='block';" />
                <div style="display: none; width: 280px; height: 280px; background: #f8f9fa; border-radius: 15px; display: flex; align-items: center; justify-content: center; border: 4px dashed #dee2e6;">
                    <div style="text-align: center; color: #6c757d;">
                        <div style="font-size: 40px; margin-bottom: 15px;">⚠️</div>
                        <div style="font-size: 16px; font-weight: 500;">Lỗi tải QR code</div>
                    </div>
                </div>
            </div>
            
            <div style="display: flex; gap: 15px; justify-content: center; margin-top: 20px;">
                <button onclick="resetCard('${cardPort}')" 
                        style="background: linear-gradient(45deg, #6c757d, #495057); color: white; border: none; padding: 12px 24px; border-radius: 8px; cursor: pointer; font-size: 16px; font-weight: 500; box-shadow: 0 4px 15px rgba(0,0,0,0.2);">
                    Nhập lại
                </button>
            </div>
        </div>
    `;
    
    // Thêm QR section vào card
    card.appendChild(qrSection);
    
    console.log('Payment QR displayed successfully');
}

// Force tạo QR code bằng cách khác (giữ lại cho tương thích)
function forceCreateQR(cardPort, amount) {
    console.log('=== FORCE CREATE QR ===');
    const qrContainer = document.getElementById(`card${cardPort}QRCode`);
    
    if (!qrContainer) {
        console.error('QR container not found');
        return;
    }
    
    const paymentUrl = createSandboxPaymentURL(amount);
    
    // Tạo QR code bằng API online
    const qrApiUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(paymentUrl)}`;
    
    qrContainer.innerHTML = `
        <img src="${qrApiUrl}" 
             alt="QR VNPAY" 
             style="width: 200px; height: 200px; border-radius: 10px; box-shadow: 0 4px 15px rgba(0,0,0,0.1);" 
             onerror="this.style.display='none'; this.nextElementSibling.style.display='block';" />
        <div style="display: none; width: 200px; height: 200px; background: #f8f9fa; border-radius: 10px; display: flex; align-items: center; justify-content: center; border: 2px dashed #dee2e6;">
            <div style="text-align: center; color: #6c757d;">
                <div style="font-size: 24px; margin-bottom: 10px;">⚠️</div>
                <div style="font-size: 12px;">Lỗi tải QR code</div>
            </div>
        </div>
    `;
    
    console.log('QR code created using online API');
}

// Export functions để sử dụng từ file khác
window.showTestQRCode = showTestQRCode;
window.showPaymentQR = showPaymentQR;
window.generateTestQRCode = generateTestQRCode;
window.createSandboxPaymentURL = createSandboxPaymentURL;
window.testSpecificQR = testSpecificQR;
window.testSimpleQR = testSimpleQR;
window.testShortQR = testShortQR;
window.forceCreateQR = forceCreateQR;
