// ====== QR CODE THẬT - TỪ BACKEND ======
// File này xử lý QR code thật từ backend API

/**
 * Hiển thị QR code thật từ backend response
 * @param {string} cardPort - Port của card (A hoặc B)
 * @param {Object} response - Response từ backend API
 * @param {number} amount - Số tiền thanh toán
 */
function showRealQRCode(cardPort, response, amount) {
    console.log('=== SHOWING REAL QR CODE ===');
    console.log('Card Port:', cardPort);
    console.log('Response:', response);
    console.log('Amount:', amount);
    
    const card = document.querySelector(`.card[data-port="${cardPort}"]`);
    if (!card) {
        console.error('Card not found:', cardPort);
        return;
    }
    
    // Ẩn tất cả nội dung khác
    hideCardContent(cardPort);
    
    // Tạo QR section
    const qrSection = createQRSection(cardPort, amount, 'THẬT');
    
    // Thêm QR section vào card
    card.appendChild(qrSection);
    
    // Tạo QR code từ response thật
    generateRealQRCode(cardPort, response);
}

/**
 * Tạo QR code thật từ backend response
 * @param {string} cardPort - Port của card
 * @param {Object} response - Response từ backend
 */
function generateRealQRCode(cardPort, response) {
    const qrContainer = document.getElementById(`card${cardPort}QRCode`);
    
    if (!qrContainer) {
        console.error('QR container not found for card:', cardPort);
        return;
    }
    
    console.log('Generating REAL QR code from response:', response);
    
    let qrImageUrl = null;
    let paymentUrl = null;
    
    // Ưu tiên 1: QR Image Data URL từ backend
    if (response.qrImageDataUrl) {
        qrImageUrl = response.qrImageDataUrl;
        console.log('Using QR image from backend:', qrImageUrl);
    }
    // Ưu tiên 2: Payment URL từ backend
    else if (response.payUrl) {
        paymentUrl = response.payUrl;
        console.log('Using payment URL from backend:', paymentUrl);
    }
    // Ưu tiên 3: QR Code Base64 từ backend
    else if (response.qrCode) {
        qrImageUrl = `data:image/png;base64,${response.qrCode}`;
        console.log('Using QR base64 from backend');
    }
    // Fallback: Tạo URL thanh toán từ API
    else {
        paymentUrl = `${window.HMI_CONFIG.API_BASE_URL}/payment/vnpay/create?ticketId=${response.id}&amount=${response.amount}`;
        console.log('Using fallback payment URL:', paymentUrl);
    }
    
    // Hiển thị QR code
    if (qrImageUrl) {
        showQRImage(qrContainer, qrImageUrl, 'QR Code từ Backend');
    } else if (paymentUrl) {
        generateQRFromURL(qrContainer, paymentUrl);
    } else {
        showQRError(qrContainer, 'Không có dữ liệu QR từ backend');
    }
}

/**
 * Hiển thị QR image trực tiếp
 */
function showQRImage(container, imageUrl, title) {
    container.innerHTML = `
        <img src="${imageUrl}" 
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
    console.log('QR image displayed:', title);
}

/**
 * Tạo QR code từ URL bằng QRCode.js
 */
function generateQRFromURL(container, url) {
    if (typeof QRCode !== 'undefined') {
        console.log('Generating QR from URL using QRCode.js:', url);
        
        QRCode.toCanvas(container, url, {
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
                showQRError(container, 'Lỗi tạo QR code');
            } else {
                console.log('QR Code generated successfully from URL');
                // Thêm style cho canvas
                const canvas = container.querySelector('canvas');
                if (canvas) {
                    canvas.style.borderRadius = '10px';
                    canvas.style.boxShadow = '0 4px 15px rgba(0,0,0,0.1)';
                }
            }
        });
    } else {
        console.log('QRCode.js not available, using fallback');
        showQRFallback(container, url, 'Payment URL');
    }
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
            💳 THANH TOÁN VNPAY ${type}
        </h2>
        <h3 style="color: #ffd700; margin-bottom: 25px; font-size: 20px;">
            Số tiền: ${amount.toLocaleString('vi-VN')} VND
        </h3>
        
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
            QR code sẽ hết hạn sau 15 phút
        </div>
    `;
    
    return qrSection;
}

// Export functions để sử dụng từ file khác
window.showRealQRCode = showRealQRCode;
window.generateRealQRCode = generateRealQRCode;
