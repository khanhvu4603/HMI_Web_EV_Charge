// // Đồng hồ realtime
// const clockEl = document.getElementById('clock');
// function tick(){
//   const d = new Date();
//   const n = new Intl.DateTimeFormat('vi-VN', { hour:'2-digit', minute:'2-digit', second:'2-digit' }).format(d);
//   clockEl.textContent = n;
// }
// setInterval(tick, 1000); tick();

// // Toast (ẩn) - bạn có thể thêm nếu cần
// function toast(msg){ console.log(msg); }

// // Logo uploader
// const logoBox = document.getElementById('logoBox');
// const logoPicker = document.getElementById('logoPicker');
// const logoImg = document.getElementById('brandLogo');
// const logoPlaceholder = document.getElementById('logoPlaceholder');
// function hidePlaceholderIfLoaded(){
//   if(logoImg && logoImg.complete && logoImg.naturalWidth>0){
//     logoPlaceholder.style.display='none';
//   }
// }
// logoImg.addEventListener('load', hidePlaceholderIfLoaded);
// logoImg.addEventListener('error', ()=> logoPlaceholder.style.display='flex');
// hidePlaceholderIfLoaded();
// logoBox.addEventListener('click', ()=> logoPicker.click());
// logoPicker.addEventListener('change', (e)=>{
//   const file = e.target.files?.[0];
//   if(!file) return;
//   const reader = new FileReader();
//   reader.onload = ev=>{
//     logoImg.src = ev.target.result;
//     logoPlaceholder.style.display='none';
//   };
//   reader.readAsDataURL(file);
// });

// // Card button states - declare at top level
// var cardAButtonsVisible = false;
// var cardBButtonsVisible = false;

// // Gắn hành vi cho 3 nút ở dưới (demo)
// document.getElementById('btnLeft').addEventListener('click', ()=> toast('Trái'));
// document.getElementById('btnMid').addEventListener('click', ()=> toast('Giữa'));
// document.getElementById('btnRight').addEventListener('click', ()=> toast('Phải'));

// // Navigation functions
// function goToTTQuaApp() {
//     window.location.href = 'pages/TTQuaApp.html';
// }

// function goToHome() {
//     window.location.href = 'index.html';
// }

// function goToTTTrucTiep() {
//     window.location.href = 'pages/TTTrucTiep.html';
// }

// function goToThongTin() {
//     window.location.href = 'pages/ThongTin.html';
// }

// // App Guide page navigation
// if (document.querySelector('.app-guide-btn')) {
//     const appGuideBtns = document.querySelectorAll('.app-guide-btn');
//     appGuideBtns[0].addEventListener('click', () => toast('Thông tin trạm sạc'));
//     appGuideBtns[1].addEventListener('click', goToHome);
//     appGuideBtns[2].addEventListener('click', goToTTTrucTiep);
// }

// // Toggle card A buttons
// function toggleCardAButtons() {
//     const cardA = document.querySelector('.card[data-port="A"]');
//     const contentMain = cardA.querySelector('.content-main');
//     const meta = cardA.querySelector('.meta');
//     const cardButtons = cardA.querySelector('.card-buttons');
    
//     if (cardAButtonsVisible) {
//         // Hide buttons, show original content
//         contentMain.style.display = 'flex';
//         meta.style.display = 'block';
//         cardButtons.style.display = 'none';
//         cardAButtonsVisible = false;
//     } else {
//         // Show buttons, hide original content
//         contentMain.style.display = 'none';
//         meta.style.display = 'none';
//         cardButtons.style.display = 'flex';
//         cardAButtonsVisible = true;
//     }
// }

// // Toggle card B buttons
// function toggleCardBButtons() {
//     const cardB = document.querySelector('.card[data-port="B"]');
//     const contentMain = cardB.querySelector('.content-main');
//     const meta = cardB.querySelector('.meta');
//     const cardButtons = cardB.querySelector('.card-buttons');
    
//     if (cardBButtonsVisible) {
//         // Hide buttons, show original content
//         contentMain.style.display = 'flex';
//         meta.style.display = 'block';
//         cardButtons.style.display = 'none';
//         cardBButtonsVisible = false;
//     } else {
//         // Show buttons, hide original content
//         contentMain.style.display = 'none';
//         meta.style.display = 'none';
//         cardButtons.style.display = 'flex';
//         cardBButtonsVisible = true;
//     }
// }

// // Handle button clicks
// function handleDirectPayment(cardPort) {
//     // Hiển thị modal thanh toán trực tiếp trong card cụ thể
//     showCardPaymentModal(cardPort);
// }

// // Hiển thị modal thanh toán trực tiếp trong card
// function showCardPaymentModal(cardPort) {
//     const modal = document.getElementById(`card${cardPort}PaymentModal`);
//     const cardButtons = document.getElementById(`card${cardPort}Buttons`);
    
//     if (modal && cardButtons) {
//         // Ẩn nút thanh toán
//         cardButtons.style.display = 'none';
//         // Hiển thị modal
//         modal.style.display = 'flex';
        
//         // Focus vào input sau khi modal hiển thị
//         setTimeout(() => {
//             const input = document.getElementById(`card${cardPort}AmountInput`);
//             if (input) {
//                 input.focus();
//                 console.log('Input focused for card:', cardPort);
//             }
//         }, 300);
//     }
// }

// // Đóng modal thanh toán trực tiếp trong card
// function closeCardPaymentModal(cardPort) {
//     const modal = document.getElementById(`card${cardPort}PaymentModal`);
//     const cardButtons = document.getElementById(`card${cardPort}Buttons`);
    
//     if (modal && cardButtons) {
//         // Ẩn modal
//         modal.style.display = 'none';
//         // Hiển thị lại nút thanh toán
//         cardButtons.style.display = 'flex';
        
//         // Reset input
//         const input = document.getElementById(`card${cardPort}AmountInput`);
//         if (input) {
//             input.value = '';
//         }
        
//         // Xóa QR section nếu có
//         const qrSection = document.getElementById(`card${cardPort}QRSection`);
//         if (qrSection) {
//             qrSection.remove();
//         }
        
//         // Hiển thị lại input section
//         const inputSection = modal.querySelector('.card-input-section');
//         if (inputSection) {
//             inputSection.style.display = 'block';
//         }
        
//         // Dừng polling thanh toán
//         const pollInterval = Store.get(`paymentPolling_${cardPort}`);
//         if (pollInterval) {
//             clearInterval(pollInterval);
//             Store.del(`paymentPolling_${cardPort}`);
//         }
//     }
// }

// // Xác nhận thanh toán trực tiếp trong card
// async function confirmCardDirectPayment(cardPort) {
//     console.log(`=== CONFIRM CARD DIRECT PAYMENT: ${cardPort} ===`);
    
//     const input = document.getElementById(`card${cardPort}AmountInput`);
//     if (!input) {
//         console.error('Input not found for card:', cardPort);
//         toast('Lỗi: Không tìm thấy ô nhập tiền');
//         return;
//     }
    
//     const amount = input.value.trim();
//     console.log('Input value:', amount);
    
//     // Lấy số thực từ chuỗi đã format (loại bỏ dấu phẩy)
//     const numericAmount = amount.replace(/[^\d]/g, '');
//     console.log('Numeric amount:', numericAmount);
    
//     if (!numericAmount || isNaN(numericAmount) || parseFloat(numericAmount) <= 0) {
//         console.log('Invalid amount, showing toast');
//         toast('Vui lòng nhập số tiền hợp lệ');
//         input.focus();
//         return;
//     }
    
//     const amountNumber = parseFloat(numericAmount);
//     console.log(`Card ${cardPort} - Xác nhận thanh toán: ${amountNumber.toLocaleString('vi-VN')}đ`);
    
//     // Ẩn modal thanh toán
//     const modal = document.getElementById(`card${cardPort}PaymentModal`);
//     if (modal) {
//         console.log('Hiding payment modal');
//         modal.style.display = 'none';
//     }
    
//     // Hiển thị QR code TEST VNPay sandbox
//     console.log('Calling showTestQRCode with amount:', amountNumber);
//     showTestQRCode(cardPort, amountNumber);
// }

// // Hiển thị chỉ QR code, không có modal phức tạp
// function showQRCodeOnly(cardPort, amount) {
//     const card = document.querySelector(`.card[data-port="${cardPort}"]`);
//     if (!card) {
//         console.error('Card not found:', cardPort);
//         return;
//     }
    
//     // Ẩn tất cả nội dung khác
//     const contentMain = card.querySelector('.content-main');
//     const meta = card.querySelector('.meta');
//     const cardButtons = card.querySelector('.card-buttons');
    
//     if (contentMain) contentMain.style.display = 'none';
//     if (meta) meta.style.display = 'none';
//     if (cardButtons) cardButtons.style.display = 'none';
    
//     // Tạo QR section đơn giản
//     const qrSection = document.createElement('div');
//     qrSection.id = `card${cardPort}QRSection`;
//     qrSection.style.cssText = `
//         position: absolute;
//         top: 0;
//         left: 0;
//         right: 0;
//         bottom: 0;
//         background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
//         display: flex;
//         flex-direction: column;
//         align-items: center;
//         justify-content: center;
//         border-radius: 15px;
//         color: white;
//         z-index: 100;
//     `;
    
//     qrSection.innerHTML = `
//         <h2 style="color: white; margin-bottom: 10px; font-size: 24px; font-weight: bold;">
//             💳 THANH TOÁN VNPAY
//         </h2>
//         <h3 style="color: #ffd700; margin-bottom: 25px; font-size: 20px;">
//             Số tiền: ${amount.toLocaleString('vi-VN')} VND
//         </h3>
        
//         <div style="background: white; padding: 25px; border-radius: 15px; margin: 20px 0; box-shadow: 0 4px 20px rgba(0,0,0,0.2);">
//             <div id="card${cardPort}QRCode" style="display: flex; justify-content: center; margin-bottom: 20px;">
//                 <div style="width: 200px; height: 200px; background: #f8f9fa; display: flex; align-items: center; justify-content: center; border-radius: 15px; border: 3px solid #e9ecef;">
//                     <div style="text-align: center; color: #6c757d;">
//                         <div style="font-size: 32px; margin-bottom: 15px;">📱</div>
//                         <div style="font-size: 14px; font-weight: 500;">Đang tạo QR code...</div>
//                     </div>
//                 </div>
//             </div>
            
//             <div style="font-size: 13px; color: #6c757d; margin-bottom: 20px; text-align: center;">
//                 Quét mã QR bằng app VNPay, MoMo, ZaloPay hoặc ngân hàng
//             </div>
            
//             <div style="display: flex; gap: 15px; justify-content: center;">
//                 <button onclick="resetCard('${cardPort}')" 
//                         style="background: linear-gradient(45deg, #dc3545, #fd7e14); color: white; border: none; padding: 12px 24px; border-radius: 25px; cursor: pointer; font-weight: 500; box-shadow: 0 4px 15px rgba(220, 53, 69, 0.3);">
//                     ❌ Hủy thanh toán
//                 </button>
//             </div>
//         </div>
        
//         <div style="font-size: 12px; color: rgba(255,255,255,0.8); margin-top: 15px;">
//             QR code sẽ hết hạn sau 15 phút
//         </div>
//     `;
    
//     // Thêm QR section vào card
//     card.appendChild(qrSection);
    
//     // Tạo QR code
//     generateQRCodeSimple(cardPort, amount);
// }

// // Tạo QR code đơn giản
// function generateQRCodeSimple(cardPort, amount) {
//     const qrContainer = document.getElementById(`card${cardPort}QRCode`);
    
//     if (!qrContainer) {
//         console.error('QR container not found for card:', cardPort);
//         return;
//     }
    
//     // Tạo URL thanh toán VNPay đơn giản
//     const paymentUrl = `https://sandbox.vnpayment.vn/paymentv2/vpcpay.html?vnp_Amount=${amount * 100}&vnp_Command=pay&vnp_CreateDate=${Date.now()}&vnp_CurrCode=VND&vnp_IpAddr=127.0.0.1&vnp_Locale=vn&vnp_OrderInfo=EV+Charging&vnp_ReturnUrl=http://localhost:8888/payment/return&vnp_TmnCode=TEST_TMN&vnp_TxnRef=TICKET_${Date.now()}&vnp_Version=2.1.0&vnp_SecureHash=TEST_HASH`;
    
//     console.log('Generating QR code for URL:', paymentUrl);
//     console.log('QRCode available:', typeof QRCode !== 'undefined');
    
//     // Kiểm tra QRCode.js với timeout
//     const checkQRCode = () => {
//         if (typeof QRCode !== 'undefined' && QRCode.toCanvas) {
//             console.log('QRCode.js is available, generating QR code...');
            
//             // Xóa nội dung cũ
//             qrContainer.innerHTML = '';
            
//             // Tạo QR code
//             QRCode.toCanvas(qrContainer, paymentUrl, {
//                 width: 200,
//                 height: 200,
//                 color: {
//                     dark: '#000000',
//                     light: '#ffffff'
//                 },
//                 errorCorrectionLevel: 'H',
//                 margin: 2
//             }, function (error) {
//                 if (error) {
//                     console.error('QR Code generation error:', error);
//                     showQRFallback(qrContainer, paymentUrl, 'QR Code Error');
//                 } else {
//                     console.log('QR Code generated successfully');
//                     // Thêm style cho canvas
//                     const canvas = qrContainer.querySelector('canvas');
//                     if (canvas) {
//                         canvas.style.borderRadius = '10px';
//                         canvas.style.boxShadow = '0 4px 15px rgba(0,0,0,0.1)';
//                     }
//                 }
//             });
//         } else {
//             console.log('QRCode.js not available, showing fallback');
//             showQRFallback(qrContainer, paymentUrl, 'Payment URL');
//         }
//     };
    
//     // Thử ngay lập tức
//     checkQRCode();
    
//     // Nếu chưa có, thử lại sau 1 giây
//     if (typeof QRCode === 'undefined') {
//         setTimeout(checkQRCode, 1000);
//     }
// }

// // Hiển thị fallback QR
// function showQRFallback(container, url, title) {
//     container.innerHTML = `
//         <div style="width: 200px; height: 200px; background: #f8f9fa; border-radius: 10px; display: flex; flex-direction: column; align-items: center; justify-content: center; border: 2px dashed #dee2e6; padding: 15px;">
//             <div style="font-size: 20px; margin-bottom: 10px; color: #3498db;">📱</div>
//             <div style="font-size: 12px; color: #6c757d; text-align: center; margin-bottom: 10px;">${title}</div>
//             <div style="font-size: 10px; color: #495057; word-break: break-all; text-align: center; margin-bottom: 10px;">${url.substring(0, 50)}...</div>
//             <div style="font-size: 10px; color: #6c757d; text-align: center;">Mở app VNPay và nhập URL này</div>
//         </div>
//     `;
// }

// // Reset card cụ thể về trạng thái ban đầu
// function resetCard(cardPort) {
//     const card = document.querySelector(`.card[data-port="${cardPort}"]`);
//     if (card) {
//         const contentMain = card.querySelector('.content-main');
//         const meta = card.querySelector('.meta');
//         const cardButtons = card.querySelector('.card-buttons');
//         const modal = card.querySelector('.card-payment-modal');
//         const keyboard = document.getElementById(`card${cardPort}Keyboard`);
        
//         // Hiển thị lại nội dung gốc
//         if (contentMain) contentMain.style.display = 'flex';
//         if (meta) meta.style.display = 'block';
//         if (cardButtons) cardButtons.style.display = 'none';
//         if (modal) modal.style.display = 'none';
//         if (keyboard) keyboard.style.display = 'none';
        
//         // Reset input value
//         const input = document.getElementById(`card${cardPort}AmountInput`);
//         if (input) {
//             input.value = '';
//         }
        
//         // Xóa QR section nếu có
//         const qrSection = document.getElementById(`card${cardPort}QRSection`);
//         if (qrSection) {
//             qrSection.remove();
//         }
        
//         // Hiển thị lại input section nếu có modal
//         if (modal) {
//             const inputSection = modal.querySelector('.card-input-section');
//             if (inputSection) {
//                 inputSection.style.display = 'block';
//             }
//         }
        
//         // Dừng polling thanh toán
//         const pollInterval = Store.get(`paymentPolling_${cardPort}`);
//         if (pollInterval) {
//             clearInterval(pollInterval);
//             Store.del(`paymentPolling_${cardPort}`);
//         }
        
//         // Reset state
//         if (cardPort === 'A') {
//             cardAButtonsVisible = false;
//         } else if (cardPort === 'B') {
//             cardBButtonsVisible = false;
//         }
        
//         console.log(`Card ${cardPort} reset to original state`);
//     }
// }

// // ====== Bàn phím số ảo ======
// // Hiển thị bàn phím số ảo
// function showVirtualKeyboard(cardPort) {
//     console.log('Showing virtual keyboard for card:', cardPort);
//     const keyboard = document.getElementById(`card${cardPort}Keyboard`);
//     if (keyboard) {
//         keyboard.style.display = 'block';
//         console.log('Keyboard displayed');
//         // Ẩn bàn phím của card khác nếu có
//         const otherCardPort = cardPort === 'A' ? 'B' : 'A';
//         const otherKeyboard = document.getElementById(`card${otherCardPort}Keyboard`);
//         if (otherKeyboard) {
//             otherKeyboard.style.display = 'none';
//         }
//     } else {
//         console.log('Keyboard not found for card:', cardPort);
//     }
// }

// // Ẩn bàn phím số ảo
// function hideVirtualKeyboard(cardPort) {
//     const keyboard = document.getElementById(`card${cardPort}Keyboard`);
//     if (keyboard) {
//         keyboard.style.display = 'none';
//     }
// }

// // Format số với dấu phẩy ngăn cách phần nghìn
// function formatNumberWithCommas(number) {
//     return number.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
// }

// // Nhập số vào input
// function inputNumber(cardPort, number) {
//     const input = document.getElementById(`card${cardPort}AmountInput`);
//     if (input) {
//         const currentValue = input.value.replace(/[^\d]/g, ''); // Chỉ giữ lại số
//         const newValue = currentValue + number;
        
//         // Giới hạn tối đa 10 chữ số
//         if (newValue.length <= 10) {
//             // Format số với dấu phẩy và cập nhật input
//             const formattedValue = formatNumberWithCommas(newValue);
//             input.value = formattedValue;
//         }
//     }
// }

// // Xóa input (giữ lại để có thể sử dụng sau)
// function clearInput(cardPort) {
//     const input = document.getElementById(`card${cardPort}AmountInput`);
//     if (input) {
//         input.value = '';
//     }
// }

// // Xóa ký tự cuối cùng (backspace) - giữ lại để có thể sử dụng sau
// function backspaceInput(cardPort) {
//     const input = document.getElementById(`card${cardPort}AmountInput`);
//     if (input) {
//         const currentValue = input.value.replace(/[^\d]/g, ''); // Chỉ giữ lại số
//         if (currentValue.length > 0) {
//             const newValue = currentValue.slice(0, -1);
//             // Format lại số với dấu phẩy
//             const formattedValue = newValue ? formatNumberWithCommas(newValue) : '';
//             input.value = formattedValue;
//         }
//     }
// }

// // Đóng bàn phím khi click ra ngoài
// document.addEventListener('click', function(event) {
//     // Kiểm tra nếu click không phải vào bàn phím hoặc input
//     if (!event.target.closest('.virtual-keyboard') && !event.target.closest('.card-amount-input')) {
//         const keyboards = document.querySelectorAll('.virtual-keyboard');
//         keyboards.forEach(keyboard => {
//             keyboard.style.display = 'none';
//         });
//     }
// });

// function handleAppPayment() {
//     toast('Bắt đầu sạc qua app Rabbit EVC');
//     // Add your app payment logic here
// }

// // Reset all cards to original state
// function resetAllCards() {
//     // Reset card A
//     const cardA = document.querySelector('.card[data-port="A"]');
//     if (cardA) {
//         const contentMainA = cardA.querySelector('.content-main');
//         const metaA = cardA.querySelector('.meta');
//         const cardButtonsA = cardA.querySelector('.card-buttons');
        
//         contentMainA.style.display = 'flex';
//         metaA.style.display = 'block';
//         cardButtonsA.style.display = 'none';
//         cardAButtonsVisible = false;
//     }
    
//     // Reset card B
//     const cardB = document.querySelector('.card[data-port="B"]');
//     if (cardB) {
//         const contentMainB = cardB.querySelector('.content-main');
//         const metaB = cardB.querySelector('.meta');
//         const cardButtonsB = cardB.querySelector('.card-buttons');
        
//         contentMainB.style.display = 'flex';
//         metaB.style.display = 'block';
//         cardButtonsB.style.display = 'none';
//         cardBButtonsVisible = false;
//     }
// }

// // Simple keyboard handler
// function onKeyPress(event) {
//     console.log('Phím được nhấn:', event.key);
    
//     if (event.key === '1') {
//         console.log('Chuyển Card A');
//         toggleCardAButtons();
//     } else if (event.key === '2') {
//         console.log('Chuyển Card B');
//         toggleCardBButtons();
//     } else if (event.key === '0') {
//         console.log('Reset tất cả');
//         resetAllCards();
//     }
// }

// // Add keyboard listener to window (most reliable)
// window.addEventListener('keydown', onKeyPress);

// // Also add to document
// document.addEventListener('keydown', onKeyPress);

// // Focus on page when clicked
// document.addEventListener('click', function() {
//     document.body.focus();
// });

// // Make body focusable
// document.body.setAttribute('tabindex', '0');
// document.body.focus();

// // Test keyboard function
// function testKeyboard() {
//     console.log('=== TEST KEYBOARD ===');
//     console.log('Nhấn phím 0, 1, 2 trên bàn phím vật lý');
//     console.log('Trạng thái hiện tại - Card A:', cardAButtonsVisible, 'Card B:', cardBButtonsVisible);
//     console.log('Nếu không hoạt động, click vào trang trước khi nhấn phím');
    
//     // Focus on body
//     document.body.focus();
//     console.log('Đã focus vào trang');
// }

// // Manual test functions
// function testKey1() {
//     console.log('Test phím 1');
//     toggleCardAButtons();
// }

// function testKey2() {
//     console.log('Test phím 2');
//     toggleCardBButtons();
// }

// function testKey0() {
//     console.log('Test phím 0');
//     resetAllCards();
// }

// // Test bàn phím ảo
// function testVirtualKeyboard() {
//     console.log('=== TEST VIRTUAL KEYBOARD ===');
    
//     // Test hiển thị modal trước
//     console.log('1. Testing modal display...');
//     toggleCardAButtons();
//     setTimeout(() => {
//         console.log('2. Testing direct payment...');
//         handleDirectPayment('A');
//         setTimeout(() => {
//             console.log('3. Testing virtual keyboard...');
//             showVirtualKeyboard('A');
//         }, 500);
//     }, 500);
// }

// // ====== VNPay QR Code Functions ======

// // Hiển thị loading khi tạo thanh toán
// function showPaymentLoading(cardPort, message) {
//     const modal = document.getElementById(`card${cardPort}PaymentModal`);
//     const modalBody = modal.querySelector('.card-modal-body');
    
//     // Tạo loading overlay
//     const loadingOverlay = document.createElement('div');
//     loadingOverlay.id = `card${cardPort}LoadingOverlay`;
//     loadingOverlay.style.cssText = `
//         position: absolute;
//         top: 0;
//         left: 0;
//         right: 0;
//         bottom: 0;
//         background: rgba(0,0,0,0.8);
//         display: flex;
//         flex-direction: column;
//         align-items: center;
//         justify-content: center;
//         z-index: 1000;
//         border-radius: 10px;
//     `;
    
//     loadingOverlay.innerHTML = `
//         <div style="color: white; font-size: 18px; margin-bottom: 20px;">${message}</div>
//         <div style="width: 40px; height: 40px; border: 4px solid #f3f3f3; border-top: 4px solid #3498db; border-radius: 50%; animation: spin 1s linear infinite;"></div>
//         <style>
//             @keyframes spin {
//                 0% { transform: rotate(0deg); }
//                 100% { transform: rotate(360deg); }
//             }
//         </style>
//     `;
    
//     modalBody.style.position = 'relative';
//     modalBody.appendChild(loadingOverlay);
// }

// // Ẩn loading
// function hidePaymentLoading(cardPort) {
//     const loadingOverlay = document.getElementById(`card${cardPort}LoadingOverlay`);
//     if (loadingOverlay) {
//         loadingOverlay.remove();
//     }
// }

// // Hiển thị QR code VNPay
// function showVNPayQR(cardPort, ticketData, amount) {
//     const modal = document.getElementById(`card${cardPort}PaymentModal`);
//     const modalBody = modal.querySelector('.card-modal-body');
    
//     // Ẩn loading
//     hidePaymentLoading(cardPort);
    
//     // Ẩn input section
//     const inputSection = modalBody.querySelector('.card-input-section');
//     if (inputSection) {
//         inputSection.style.display = 'none';
//     }
    
//     // Tạo QR section với thiết kế đẹp hơn
//     const qrSection = document.createElement('div');
//     qrSection.id = `card${cardPort}QRSection`;
//     qrSection.style.cssText = `
//         text-align: center;
//         padding: 30px 20px;
//         background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
//         border-radius: 15px;
//         margin: 20px 0;
//         color: white;
//         box-shadow: 0 8px 32px rgba(0,0,0,0.3);
//     `;
    
//     qrSection.innerHTML = `
//         <h2 style="color: white; margin-bottom: 10px; font-size: 24px; font-weight: bold;">
//             💳 THANH TOÁN VNPAY
//         </h2>
//         <h3 style="color: #ffd700; margin-bottom: 25px; font-size: 20px;">
//             Số tiền: ${amount.toLocaleString('vi-VN')} VND
//         </h3>
        
//         <div style="background: white; padding: 25px; border-radius: 15px; margin: 20px 0; box-shadow: 0 4px 20px rgba(0,0,0,0.2);">
//             <div id="card${cardPort}QRCode" style="display: flex; justify-content: center; margin-bottom: 20px;">
//                 <div style="width: 200px; height: 200px; background: #f8f9fa; display: flex; align-items: center; justify-content: center; border-radius: 15px; border: 3px solid #e9ecef;">
//                     <div style="text-align: center; color: #6c757d;">
//                         <div style="font-size: 32px; margin-bottom: 15px;">📱</div>
//                         <div style="font-size: 14px; font-weight: 500;">Đang tạo QR code...</div>
//                     </div>
//                 </div>
//             </div>
            
//             <div style="font-size: 16px; color: #495057; margin-bottom: 15px; font-weight: 500;">
//                 Ticket ID: ${ticketData.id}
//             </div>
            
//             <div style="font-size: 13px; color: #6c757d; margin-bottom: 20px;">
//                 Quét mã QR bằng app VNPay, MoMo, ZaloPay hoặc ngân hàng
//             </div>
            
//             <div style="display: flex; gap: 15px; justify-content: center; flex-wrap: wrap;">
//                 <button onclick="checkPaymentStatus('${cardPort}')" 
//                         style="background: linear-gradient(45deg, #28a745, #20c997); color: white; border: none; padding: 12px 24px; border-radius: 25px; cursor: pointer; font-weight: 500; box-shadow: 0 4px 15px rgba(40, 167, 69, 0.3); transition: all 0.3s ease;">
//                     🔍 Kiểm tra thanh toán
//                 </button>
//                 <button onclick="cancelPayment('${cardPort}')" 
//                         style="background: linear-gradient(45deg, #dc3545, #fd7e14); color: white; border: none; padding: 12px 24px; border-radius: 25px; cursor: pointer; font-weight: 500; box-shadow: 0 4px 15px rgba(220, 53, 69, 0.3); transition: all 0.3s ease;">
//                     ❌ Hủy thanh toán
//                 </button>
//             </div>
//         </div>
        
//         <div style="font-size: 12px; color: rgba(255,255,255,0.8); margin-top: 15px;">
//             QR code sẽ hết hạn sau 15 phút
//         </div>
//     `;
    
//     // Thêm QR section vào modal
//     modalBody.appendChild(qrSection);
    
//     // Tạo QR code thực tế
//     generateQRCode(cardPort, ticketData);
    
//     // Bắt đầu polling kiểm tra trạng thái thanh toán
//     startPaymentPolling(cardPort, ticketData.id);
// }

// // Tạo QR code
// function generateQRCode(cardPort, ticketData) {
//     const qrContainer = document.getElementById(`card${cardPort}QRCode`);
    
//     console.log('Generating QR code for ticket:', ticketData);
    
//     // Kiểm tra xem backend có trả về QR data không
//     let qrImageUrl = null;
//     let paymentUrl = null;
    
//     // Ưu tiên 1: QR Image Data URL từ backend
//     if (ticketData.qrImageDataUrl) {
//         qrImageUrl = ticketData.qrImageDataUrl;
//         console.log('Using QR image from backend:', qrImageUrl);
//     }
//     // Ưu tiên 2: Payment URL từ backend
//     else if (ticketData.payUrl) {
//         paymentUrl = ticketData.payUrl;
//         console.log('Using payment URL from backend:', paymentUrl);
//     }
//     // Ưu tiên 3: QR Code Base64 từ backend
//     else if (ticketData.qrCode) {
//         qrImageUrl = `data:image/png;base64,${ticketData.qrCode}`;
//         console.log('Using QR base64 from backend');
//     }
//     // Fallback: Tạo URL thanh toán VNPay
//     else {
//         paymentUrl = `${window.HMI_CONFIG.API_BASE_URL}/payment/vnpay/create?ticketId=${ticketData.id}&amount=${ticketData.amount}`;
//         console.log('Using fallback payment URL:', paymentUrl);
//     }
    
//     // Nếu có QR image URL, hiển thị trực tiếp
//     if (qrImageUrl) {
//         qrContainer.innerHTML = `
//             <img src="${qrImageUrl}" 
//                  alt="QR VNPAY" 
//                  style="width: 200px; height: 200px; border-radius: 10px; box-shadow: 0 4px 15px rgba(0,0,0,0.1);" 
//                  onerror="this.style.display='none'; this.nextElementSibling.style.display='block';" />
//             <div style="display: none; width: 200px; height: 200px; background: #f8f9fa; border-radius: 10px; display: flex; align-items: center; justify-content: center; border: 2px dashed #dee2e6;">
//                 <div style="text-align: center; color: #6c757d;">
//                     <div style="font-size: 24px; margin-bottom: 10px;">⚠️</div>
//                     <div style="font-size: 12px;">Lỗi tải QR code</div>
//                 </div>
//             </div>
//         `;
//         return;
//     }
    
//     // Nếu có payment URL, tạo QR code từ URL
//     if (paymentUrl) {
//         // Sử dụng QRCode.js để tạo QR code
//         if (typeof QRCode !== 'undefined') {
//             console.log('QRCode.js is available, generating QR code...');
            
//             // Xóa nội dung cũ
//             qrContainer.innerHTML = '';
            
//             // Tạo QR code
//             QRCode.toCanvas(qrContainer, paymentUrl, {
//                 width: 200,
//                 height: 200,
//                 color: {
//                     dark: '#000000',
//                     light: '#ffffff'
//                 },
//                 errorCorrectionLevel: 'H',
//                 margin: 2
//             }, function (error) {
//                 if (error) {
//                     console.error('QR Code generation error:', error);
//                     // Fallback: hiển thị URL nếu có lỗi
//                     qrContainer.innerHTML = `
//                         <div style="width: 200px; height: 200px; background: #f8f9fa; border-radius: 10px; display: flex; flex-direction: column; align-items: center; justify-content: center; border: 2px dashed #dee2e6; padding: 15px;">
//                             <div style="font-size: 20px; margin-bottom: 10px; color: #e74c3c;">⚠️</div>
//                             <div style="font-size: 12px; color: #6c757d; text-align: center; margin-bottom: 10px;">QR Code Error</div>
//                             <div style="font-size: 10px; color: #495057; word-break: break-all; text-align: center;">${paymentUrl}</div>
//                         </div>
//                     `;
//                 } else {
//                     console.log('QR Code generated successfully');
//                     // Thêm style cho canvas
//                     const canvas = qrContainer.querySelector('canvas');
//                     if (canvas) {
//                         canvas.style.borderRadius = '10px';
//                         canvas.style.boxShadow = '0 4px 15px rgba(0,0,0,0.1)';
//                     }
//                 }
//             });
//         } else {
//             console.log('QRCode.js not available, showing fallback');
//             // Fallback: hiển thị URL nếu không có QRCode.js
//             qrContainer.innerHTML = `
//                 <div style="width: 200px; height: 200px; background: #f8f9fa; border-radius: 10px; display: flex; flex-direction: column; align-items: center; justify-content: center; border: 2px dashed #dee2e6; padding: 15px;">
//                     <div style="font-size: 20px; margin-bottom: 10px; color: #3498db;">📱</div>
//                     <div style="font-size: 12px; color: #6c757d; text-align: center; margin-bottom: 10px;">Payment URL</div>
//                     <div style="font-size: 10px; color: #495057; word-break: break-all; text-align: center; margin-bottom: 10px;">${paymentUrl}</div>
//                     <div style="font-size: 10px; color: #6c757d; text-align: center;">Mở app VNPay và nhập URL này</div>
//                 </div>
//             `;
//         }
//     }
// }

// // Kiểm tra trạng thái thanh toán
// async function checkPaymentStatus(cardPort) {
//     const ticketId = Store.getTicketId();
//     if (!ticketId) {
//         toast('Không tìm thấy ticket ID');
//         return;
//     }
    
//     try {
//         const ticket = await API.getTicket(ticketId);
//         console.log('Payment status:', ticket);
        
//         if (ticket.status === 'paid') {
//             toast('Thanh toán thành công!');
//             // Chuyển đến trang sạc
//             startChargingAfterPayment(cardPort, ticket);
//         } else if (ticket.status === 'failed') {
//             toast('Thanh toán thất bại!');
//             resetCard(cardPort);
//         } else {
//             toast('Chưa thanh toán. Vui lòng quét QR code.');
//         }
//     } catch (error) {
//         console.error('Error checking payment status:', error);
//         toast('Lỗi kiểm tra thanh toán: ' + error.message);
//     }
// }

// // Hủy thanh toán
// async function cancelPayment(cardPort) {
//     const ticketId = Store.getTicketId();
//     if (!ticketId) {
//         toast('Không tìm thấy ticket ID');
//         return;
//     }
    
//     try {
//         await API.updateTicket(ticketId, 'cancelled');
//         toast('Đã hủy thanh toán');
//         resetCard(cardPort);
//     } catch (error) {
//         console.error('Error cancelling payment:', error);
//         toast('Lỗi hủy thanh toán: ' + error.message);
//     }
// }

// // Bắt đầu sạc sau khi thanh toán thành công
// async function startChargingAfterPayment(cardPort, ticket) {
//     try {
//         // Tạo session sạc
//         const sessionData = await API.createSession({
//             ticketId: ticket.id,
//             chargePointId: `CP_${cardPort}`,
//             connectorId: cardPort
//         });
        
//         Store.setSessionId(sessionData.id);
//         Store.setSessionData(sessionData);
        
//         // Bắt đầu sạc
//         await API.startCharging({
//             chargePointId: `CP_${cardPort}`,
//             connectorId: cardPort,
//             sessionId: sessionData.id
//         });
        
//         toast('Bắt đầu sạc thành công!');
//         resetCard(cardPort);
        
//         // Có thể chuyển đến trang theo dõi sạc
//         // window.location.href = 'charging.html';
        
//     } catch (error) {
//         console.error('Error starting charging:', error);
//         toast('Lỗi bắt đầu sạc: ' + error.message);
//     }
// }

// // Polling kiểm tra trạng thái thanh toán
// function startPaymentPolling(cardPort, ticketId) {
//     const pollInterval = setInterval(async () => {
//         try {
//             const ticket = await API.getTicket(ticketId);
            
//             if (ticket.status === 'paid') {
//                 clearInterval(pollInterval);
//                 toast('Thanh toán thành công!');
//                 startChargingAfterPayment(cardPort, ticket);
//             } else if (ticket.status === 'failed' || ticket.status === 'cancelled') {
//                 clearInterval(pollInterval);
//                 toast('Thanh toán thất bại hoặc bị hủy!');
//                 resetCard(cardPort);
//             }
//         } catch (error) {
//             console.error('Error polling payment status:', error);
//         }
//     }, 3000); // Kiểm tra mỗi 3 giây
    
//     // Lưu interval ID để có thể clear sau này
//     Store.set(`paymentPolling_${cardPort}`, pollInterval);
// }

// // Xử lý phím Enter trong input
// function handleInputKeyPress(cardPort, event) {
//     console.log('Key pressed:', event.key, 'for card:', cardPort);
//     if (event.key === 'Enter') {
//         event.preventDefault();
//         console.log('Enter key detected, calling confirmCardDirectPayment');
//         confirmCardDirectPayment(cardPort);
//     }
// }

// // Test QR code với mock data
// function testQRCode(cardPort = 'A') {
//     console.log('=== TEST QR CODE ===');
//     console.log('Card Port:', cardPort);
    
//     // Mock ticket data
//     const mockTicketData = {
//         id: 'TICKET_TEST_' + Date.now(),
//         amount: 100000,
//         chargePointId: `CP_${cardPort}`,
//         connectorId: cardPort,
//         paymentMethod: 'vnpay',
//         status: 'pending',
//         // Test với payment URL
//         payUrl: 'https://sandbox.vnpayment.vn/paymentv2/vpcpay.html?vnp_Amount=1000000&vnp_Command=pay&vnp_CreateDate=20241201120000&vnp_CurrCode=VND&vnp_IpAddr=127.0.0.1&vnp_Locale=vn&vnp_OrderInfo=EV+Charging+Test&vnp_ReturnUrl=http://localhost:8888/payment/return&vnp_TmnCode=TEST_TMN&vnp_TxnRef=TICKET_TEST&vnp_Version=2.1.0&vnp_SecureHash=TEST_HASH'
//     };
    
//     console.log('Mock ticket data:', mockTicketData);
    
//     // Kiểm tra các element cần thiết
//     const modal = document.getElementById(`card${cardPort}PaymentModal`);
//     console.log('Modal found:', !!modal);
    
//     if (!modal) {
//         console.error('Modal not found! Creating it...');
//         // Tạo modal nếu chưa có
//         createCardPaymentModal(cardPort);
//     }
    
//     // Hiển thị modal thanh toán
//     showCardPaymentModal(cardPort);
    
//     // Đợi một chút rồi hiển thị QR
//     setTimeout(() => {
//         console.log('Showing QR code...');
//         showVNPayQR(cardPort, mockTicketData, 100000);
//         console.log('QR code should be displayed now');
        
//         // Tắt polling cho test mode
//         const pollInterval = Store.get(`paymentPolling_${cardPort}`);
//         if (pollInterval) {
//             clearInterval(pollInterval);
//             Store.del(`paymentPolling_${cardPort}`);
//             console.log('Polling stopped for test mode');
//         }
//     }, 500);
// }

// // Tạo modal thanh toán nếu chưa có
// function createCardPaymentModal(cardPort) {
//     console.log('Creating payment modal for card:', cardPort);
    
//     const card = document.querySelector(`.card[data-port="${cardPort}"]`);
//     if (!card) {
//         console.error('Card not found:', cardPort);
//         return;
//     }
    
//     const modalHTML = `
//         <div class="card-payment-modal" id="card${cardPort}PaymentModal" style="display: none;">
//             <div class="card-modal-body">
//                 <h3>Thanh toán trực tiếp</h3>
//                 <div class="card-charging-info">
//                     <span>CHI PHÍ SẠC</span>
//                     <span>6.000đ/Kwh</span>
//                 </div>
//                 <div class="card-input-section">
//                     <input type="text" 
//                            id="card${cardPort}AmountInput" 
//                            class="card-amount-input" 
//                            placeholder="Nhập số tiền"
//                            readonly
//                            onclick="showVirtualKeyboard('${cardPort}')"
//                            onkeypress="handleInputKeyPress('${cardPort}', event)" />
//                 </div>
//                 <div class="card-modal-buttons">
//                     <button onclick="closeCardPaymentModal('${cardPort}')" class="card-modal-btn cancel">Hủy</button>
//                     <button onclick="confirmCardDirectPayment('${cardPort}')" class="card-modal-btn confirm">Xác nhận</button>
//                 </div>
//             </div>
//         </div>
//     `;
    
//     card.insertAdjacentHTML('beforeend', modalHTML);
//     console.log('Modal created for card:', cardPort);
// }

// // Test QR code với QR image data
// function testQRCodeWithImage(cardPort = 'A') {
//     console.log('=== TEST QR CODE WITH IMAGE ===');
    
//     // Mock ticket data với QR image
//     const mockTicketData = {
//         id: 'TICKET_IMAGE_' + Date.now(),
//         amount: 200000,
//         chargePointId: `CP_${cardPort}`,
//         connectorId: cardPort,
//         paymentMethod: 'vnpay',
//         status: 'pending',
//         // Test với QR image data URL
//         qrImageDataUrl: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iI2ZmZiIvPjx0ZXh0IHg9IjEwMCIgeT0iMTAwIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTQiIGZpbGw9IiMwMDAiIHRleHQtYW5jaG9yPSJtaWRkbGUiPk1vY2sgUVIgQ29kZTwvdGV4dD48L3N2Zz4='
//     };
    
//     console.log('Mock ticket data with image:', mockTicketData);
    
//     // Hiển thị modal thanh toán
//     showCardPaymentModal(cardPort);
    
//     // Đợi một chút rồi hiển thị QR
//     setTimeout(() => {
//         showVNPayQR(cardPort, mockTicketData, 200000);
//         console.log('QR code with image should be displayed now');
        
//         // Tắt polling cho test mode
//         const pollInterval = Store.get(`paymentPolling_${cardPort}`);
//         if (pollInterval) {
//             clearInterval(pollInterval);
//             Store.del(`paymentPolling_${cardPort}`);
//             console.log('Polling stopped for test mode');
//         }
//     }, 500);
// }

// // Test QR code đơn giản không cần backend
// function testQRSimple(cardPort = 'A') {
//     console.log('=== TEST QR SIMPLE (No Backend) ===');
//     console.log('QRCode available:', typeof QRCode !== 'undefined');
    
//     // Hiển thị QR code trực tiếp
//     showQRCodeOnly(cardPort, 100000);
//     console.log('QR code should be displayed now');
// }

// // Make functions globally available
// window.goToHome = goToHome;
// window.goToTTQuaApp = goToTTQuaApp;
// window.goToTTTrucTiep = goToTTTrucTiep;
// window.goToThongTin = goToThongTin;
// window.handleDirectPayment = handleDirectPayment;
// window.handleAppPayment = handleAppPayment;
// window.resetAllCards = resetAllCards;
// window.testKeyboard = testKeyboard;
// window.showCardPaymentModal = showCardPaymentModal;
// window.closeCardPaymentModal = closeCardPaymentModal;
// window.confirmCardDirectPayment = confirmCardDirectPayment;
// window.resetCard = resetCard;
// window.showVirtualKeyboard = showVirtualKeyboard;
// window.hideVirtualKeyboard = hideVirtualKeyboard;
// window.inputNumber = inputNumber;
// window.clearInput = clearInput;
// window.backspaceInput = backspaceInput;
// window.formatNumberWithCommas = formatNumberWithCommas;
// window.testVirtualKeyboard = testVirtualKeyboard;
// window.toggleCardAButtons = toggleCardAButtons;
// window.toggleCardBButtons = toggleCardBButtons;
// window.checkPaymentStatus = checkPaymentStatus;
// window.cancelPayment = cancelPayment;
// window.handleInputKeyPress = handleInputKeyPress;
// // Test flow thực tế: nhập tiền -> Enter -> QR
// function testRealFlow(cardPort = 'A') {
//     console.log('=== TEST REAL FLOW ===');
    
//     // Mở card
//     if (cardPort === 'A') {
//         toggleCardAButtons();
//     } else {
//         toggleCardBButtons();
//     }
    
//     // Đợi một chút rồi mở modal thanh toán
//     setTimeout(() => {
//         handleDirectPayment(cardPort);
        
//         // Đợi một chút rồi nhập số tiền
//         setTimeout(() => {
//             const input = document.getElementById(`card${cardPort}AmountInput`);
//             if (input) {
//                 input.value = '100000';
//                 console.log('Amount entered: 100000');
                
//                 // Đợi một chút rồi nhấn Enter
//                 setTimeout(() => {
//                     // Simulate Enter key press
//                     const enterEvent = new KeyboardEvent('keypress', {
//                         key: 'Enter',
//                         code: 'Enter',
//                         keyCode: 13,
//                         which: 13,
//                         bubbles: true
//                     });
//                     input.dispatchEvent(enterEvent);
//                     console.log('Enter key simulated, QR should be displayed');
//                 }, 500);
//             }
//         }, 500);
//     }, 500);
// }

// // Test Enter key trực tiếp
// function testEnterKey(cardPort = 'A') {
//     console.log('=== TEST ENTER KEY ===');
    
//     const input = document.getElementById(`card${cardPort}AmountInput`);
//     if (input) {
//         input.value = '500000';
//         console.log('Amount set to: 500000');
        
//         // Simulate Enter key press
//         const enterEvent = new KeyboardEvent('keypress', {
//             key: 'Enter',
//             code: 'Enter',
//             keyCode: 13,
//             which: 13,
//             bubbles: true
//         });
//         input.dispatchEvent(enterEvent);
//         console.log('Enter key simulated');
//     } else {
//         console.error('Input not found for card:', cardPort);
//     }
// }

// window.testQRCode = testQRCode;
// window.testQRCodeWithImage = testQRCodeWithImage;
// window.testQRSimple = testQRSimple;
// window.testRealFlow = testRealFlow;
// window.testEnterKey = testEnterKey;


/////////////////////////////////////////////////////////
// ===== app.js (Production QR flow: user inputs -> virtual Enter -> backend QR) =====

// ----- Clock -----
const clockEl = document.getElementById('clock');
function tick(){
  const d = new Date();
  const n = new Intl.DateTimeFormat('vi-VN', { hour:'2-digit', minute:'2-digit', second:'2-digit' }).format(d);
  if (clockEl) clockEl.textContent = n;
}
setInterval(tick, 1000); tick();

// ----- Toast -----
function toast(msg){ console.log(msg); }

// ----- Logo uploader -----
const logoBox = document.getElementById('logoBox');
const logoPicker = document.getElementById('logoPicker');
const logoImg = document.getElementById('brandLogo');
const logoPlaceholder = document.getElementById('logoPlaceholder');
function hidePlaceholderIfLoaded(){
  if(logoImg && logoImg.complete && logoImg.naturalWidth>0){
    logoPlaceholder && (logoPlaceholder.style.display='none');
  }
}
if (logoImg) {
  logoImg.addEventListener('load', hidePlaceholderIfLoaded);
  logoImg.addEventListener('error', ()=> logoPlaceholder && (logoPlaceholder.style.display='flex'));
  hidePlaceholderIfLoaded();
}
if (logoBox && logoPicker) {
  logoBox.addEventListener('click', ()=> logoPicker.click());
  logoPicker.addEventListener('change', (e)=>{
    const file = e.target.files?.[0];
    if(!file) return;
    const reader = new FileReader();
    reader.onload = ev=>{
      if (logoImg) logoImg.src = ev.target.result;
      logoPlaceholder && (logoPlaceholder.style.display='none');
    };
    reader.readAsDataURL(file);
  });
}

// ----- State -----
var cardAButtonsVisible = false;
var cardBButtonsVisible = false;

// Footer demo buttons
['btnLeft','btnMid','btnRight'].forEach((id, i)=>{
  const el = document.getElementById(id);
  el && el.addEventListener('click', ()=> toast(['Trái','Giữa','Phải'][i]));
});

// ----- Navigation -----
function goToTTQuaApp() { window.location.href = 'pages/TTQuaApp.html'; }
function goToHome() { window.location.href = 'index.html'; }
function goToTTTrucTiep() { window.location.href = 'pages/TTTrucTiep.html'; }
function goToThongTin() { window.location.href = 'pages/ThongTin.html'; }

if (document.querySelector('.app-guide-btn')) {
  const appGuideBtns = document.querySelectorAll('.app-guide-btn');
  appGuideBtns[0] && appGuideBtns[0].addEventListener('click', () => toast('Thông tin trạm sạc'));
  appGuideBtns[1] && appGuideBtns[1].addEventListener('click', goToHome);
  appGuideBtns[2] && appGuideBtns[2].addEventListener('click', goToTTTrucTiep);
}

// ----- Toggle card buttons -----
function toggleCardButtons(port, visible){
  const card = document.querySelector(`.card[data-port="${port}"]`); if (!card) return;
  const contentMain = card.querySelector('.content-main');
  const meta = card.querySelector('.meta');
  const cardButtons = card.querySelector('.card-buttons');
  if (visible === undefined) visible = !(port==='A' ? cardAButtonsVisible : cardBButtonsVisible);
  if (visible){
    contentMain && (contentMain.style.display = 'none');
    meta && (meta.style.display = 'none');
    cardButtons && (cardButtons.style.display = 'flex');
    if (port==='A') cardAButtonsVisible = true; else cardBButtonsVisible = true;
  } else {
    contentMain && (contentMain.style.display = 'flex');
    meta && (meta.style.display = 'block');
    cardButtons && (cardButtons.style.display = 'none');
    if (port==='A') cardAButtonsVisible = false; else cardBButtonsVisible = false;
  }
}
function toggleCardAButtons(){ toggleCardButtons('A'); }
function toggleCardBButtons(){ toggleCardButtons('B'); }

// ----- Direct payment flow (PROD) -----
function handleDirectPayment(cardPort) { showCardPaymentModal(cardPort); }

function showCardPaymentModal(cardPort) {
  const modal = document.getElementById(`card${cardPort}PaymentModal`);
  const cardButtons = document.getElementById(`card${cardPort}Buttons`);
  if (modal && cardButtons) {
    cardButtons.style.display = 'none';
    modal.style.display = 'flex';
    setTimeout(() => {
      const input = document.getElementById(`card${cardPort}AmountInput`);
      input && input.focus();
    }, 120);
  }
}

function closeCardPaymentModal(cardPort) {
  const modal = document.getElementById(`card${cardPort}PaymentModal`);
  const cardButtons = document.getElementById(`card${cardPort}Buttons`);
  if (modal && cardButtons) {
    modal.style.display = 'none';
    cardButtons.style.display = 'flex';
    const input = document.getElementById(`card${cardPort}AmountInput`);
    if (input) input.value = '';
    const qrSection = document.getElementById(`card${cardPort}QRSection`);
    qrSection && qrSection.remove();
    const inputSection = modal.querySelector('.card-input-section');
    inputSection && (inputSection.style.display = 'block');
    const pollInterval = Store.get(`paymentPolling_${cardPort}`);
    if (pollInterval) { clearInterval(pollInterval); Store.del(`paymentPolling_${cardPort}`); }
  }
}

// ===== CONFIRM: tạo ticket thực tế -> render QR ảnh =====
async function confirmCardDirectPayment(cardPort) {
  const input = document.getElementById(`card${cardPort}AmountInput`);
  if (!input) { toast('Lỗi: Không tìm thấy ô nhập tiền'); return; }
  const numericAmount = (input.value || '').replace(/[^\d]/g, '');
  if (!numericAmount || isNaN(numericAmount) || Number(numericAmount) < 10000) {
    toast('Vui lòng nhập số tiền hợp lệ (>= 10.000đ)');
    input && input.focus();
    return;
  }
  const amountNumber = Number(numericAmount);

  showPaymentLoading(cardPort, 'Đang tạo QR VNPAY...');

  try {
    const chargePointId = (Store.getChargePointId && Store.getChargePointId()) || `CP_${cardPort}`;
    const connectorId = (Store.getConnectorId && Store.getConnectorId()) || cardPort;

    // Tạo ticket qua backend (api.js) → trả về { id | ticketId, payUrl | qrImageDataUrl | qrCode }
    const ticket = await API.createTicket({ amount: amountNumber, chargePointId, connectorId, paymentMethod: 'vnpay' });

    // Lưu ticket id cho polling
    const tId = ticket?.id || ticket?.ticketId;
    if (tId) Store.setTicketId ? Store.setTicketId(tId) : Store.set('ticketId', tId);

    // Render QR trong modal
    showVNPayQR(cardPort, ticket, amountNumber);
  } catch (error) {
    console.error('Tạo ticket lỗi:', error);
    toast('Không tạo được QR VNPAY. Kiểm tra kết nối/backend.');
    hidePaymentLoading(cardPort);
  }
}

// ----- Loading overlay -----
function showPaymentLoading(cardPort, message = 'Đang tạo QR VNPAY...') {
  const modal = document.getElementById(`card${cardPort}PaymentModal`);
  if (!modal) return;
  const modalBody = modal.querySelector('.card-modal-body');
  if (!modalBody) return;
  const loadingOverlay = document.createElement('div');
  loadingOverlay.id = `card${cardPort}LoadingOverlay`;
  loadingOverlay.style.cssText = `position:absolute;inset:0;background:rgba(0,0,0,.8);display:flex;flex-direction:column;align-items:center;justify-content:center;z-index:1000;border-radius:10px;`;
  loadingOverlay.innerHTML = `
    <div style="color:#fff;font-size:18px;margin-bottom:20px;">${message}</div>
    <div style="width:40px;height:40px;border:4px solid #f3f3f3;border-top:4px solid #3498db;border-radius:50%;animation:spin 1s linear infinite"></div>
    <style>@keyframes spin{0%{transform:rotate(0)}100%{transform:rotate(360deg)}}</style>`;
  modalBody.style.position = 'relative';
  modalBody.appendChild(loadingOverlay);
}
function hidePaymentLoading(cardPort) {
  const el = document.getElementById(`card${cardPort}LoadingOverlay`);
  el && el.remove();
}

// ----- Hiển thị QR trong modal bằng <img> -----
function showVNPayQR(cardPort, ticketData, amount) {
  const modal = document.getElementById(`card${cardPort}PaymentModal`);
  if (!modal) return;
  const modalBody = modal.querySelector('.card-modal-body');
  const modalHeader = modal.querySelector('.card-modal-header');
  const modalBtns = modal.querySelector('.card-modal-buttons');

  // Ẩn toàn bộ tiêu đề + nút trên/dưới để chỉ còn QR
  if (modalHeader) modalHeader.style.display = 'none';
  if (modalBtns) modalBtns.style.display = 'none';

  hidePaymentLoading(cardPort);

  // Xóa sạch phần body cũ (chi phí, input, v.v.)
  if (modalBody) modalBody.innerHTML = '';

  // Lấy URL ảnh QR theo ưu tiên từ backend
  const qrUrl = resolveQRImageUrl(ticketData);

  // Tạo container căn giữa QR tuyệt đối trong modal
  const qrContainer = document.createElement('div');
  qrContainer.id = `card${cardPort}QRSection`;
  qrContainer.style.cssText = `
    display:flex;
    flex-direction:column;
    align-items:center;
    justify-content:center;
    width:100%;
    height:100%;
    min-height:300px;
    padding:16px;
    box-sizing:border-box;
    margin-top:-45px;   /* dịch QR lên 40px */
  `;

  qrContainer.innerHTML = `
    <img src="${qrUrl}" alt="QR VNPAY"
         style="width:220px;height:220px;border-radius:12px;box-shadow:0 6px 24px rgba(0,0,0,.18)"/>
  `;

  modalBody.appendChild(qrContainer);

  // Bắt đầu polling trạng thái thanh toán
  const ticketId = ticketData?.id || ticketData?.ticketId;
  if (ticketId) startPaymentPolling(cardPort, ticketId);
}

function resolveQRImageUrl(ticketData){
  if (ticketData?.qrImageDataUrl) return ticketData.qrImageDataUrl;
  if (ticketData?.payUrl) return `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(ticketData.payUrl)}`;
  if (ticketData?.qrCode) return `data:image/png;base64,${ticketData.qrCode}`;
  const base = window.HMI_CONFIG?.API_BASE_URL || '';
  const id = ticketData?.id || ticketData?.ticketId || '';
  const amt = ticketData?.amount || '';
  const url = `${base}/payment/vnpay/create?ticketId=${id}&amount=${amt}`;
  return `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(url)}`;
}

// ----- Polling & status -----
async function checkPaymentStatus(cardPort) {
  const ticketId = (Store.getTicketId && Store.getTicketId()) || Store.get?.('ticketId');
  if (!ticketId) { toast('Không tìm thấy ticket ID'); return; }
  try {
    const ticket = await API.getTicket(ticketId);
    if (ticket.status === 'paid') {
      toast('Thanh toán thành công!');
      startChargingAfterPayment(cardPort, ticket);
    } else if (ticket.status === 'failed') {
      toast('Thanh toán thất bại!');
      resetCard(cardPort);
    } else {
      toast('Chưa thanh toán. Vui lòng quét QR.');
    }
  } catch (error) {
    console.error('Error checking payment status:', error);
    toast('Lỗi kiểm tra thanh toán: ' + error.message);
  }
}

async function cancelPayment(cardPort) {
  const ticketId = (Store.getTicketId && Store.getTicketId()) || Store.get?.('ticketId');
  if (!ticketId) { toast('Không tìm thấy ticket ID'); return; }
  try {
    await API.updateTicket(ticketId, 'cancelled');
    toast('Đã hủy thanh toán');
    resetCard(cardPort);
  } catch (error) {
    console.error('Error cancelling payment:', error);
    toast('Lỗi hủy thanh toán: ' + error.message);
  }
}

async function startChargingAfterPayment(cardPort, ticket) {
  try {
    const sessionData = await API.createSession({
      ticketId: ticket.id || ticket.ticketId,
      chargePointId: `CP_${cardPort}`,
      connectorId: cardPort,
    });
    Store.setSessionId && Store.setSessionId(sessionData.id);
    Store.setSessionData && Store.setSessionData(sessionData);
    await API.startCharging({ chargePointId: `CP_${cardPort}`, connectorId: cardPort, sessionId: sessionData.id });
    toast('Bắt đầu sạc thành công!');
    resetCard(cardPort);
  } catch (error) {
    console.error('Error starting charging:', error);
    toast('Lỗi bắt đầu sạc: ' + error.message);
  }
}

function startPaymentPolling(cardPort, ticketId) {
  const pollInterval = setInterval(async () => {
    try {
      const ticket = await API.getTicket(ticketId);
      if (ticket.status === 'paid') {
        clearInterval(pollInterval);
        toast('Thanh toán thành công!');
        startChargingAfterPayment(cardPort, ticket);
      } else if (ticket.status === 'failed' || ticket.status === 'cancelled') {
        clearInterval(pollInterval);
        toast('Thanh toán thất bại hoặc bị hủy!');
        resetCard(cardPort);
      }
    } catch (error) {
      console.warn('Error polling payment status:', error);
    }
  }, (window.HMI_CONFIG && window.HMI_CONFIG.PAYMENT_RETRY_MS) || 3000);
  Store.set && Store.set(`paymentPolling_${cardPort}`, pollInterval);
}

// ----- Virtual keyboard (numbers + Enter) -----
function showVirtualKeyboard(cardPort) {
  const keyboard = document.getElementById(`card${cardPort}Keyboard`);
  if (keyboard) {
    keyboard.style.display = 'block';
    const otherCardPort = cardPort === 'A' ? 'B' : 'A';
    const otherKeyboard = document.getElementById(`card${otherCardPort}Keyboard`);
    otherKeyboard && (otherKeyboard.style.display = 'none');
  }
}
function hideVirtualKeyboard(cardPort) {
  const keyboard = document.getElementById(`card${cardPort}Keyboard`);
  keyboard && (keyboard.style.display = 'none');
}
function formatNumberWithCommas(number) { return number.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
function inputNumber(cardPort, number) {
  const input = document.getElementById(`card${cardPort}AmountInput`);
  if (input) {
    const currentValue = input.value.replace(/[^\d]/g, '');
    const newValue = currentValue + number;
    if (newValue.length <= 10) input.value = formatNumberWithCommas(newValue);
  }
}
function clearInput(cardPort) { const input = document.getElementById(`card${cardPort}AmountInput`); if (input) input.value = ''; }
function backspaceInput(cardPort) {
  const input = document.getElementById(`card${cardPort}AmountInput`);
  if (input) {
    const currentValue = input.value.replace(/[^\d]/g, '');
    if (currentValue.length > 0) {
      const newValue = currentValue.slice(0, -1);
      input.value = newValue ? formatNumberWithCommas(newValue) : '';
    }
  }
}
// >>> Nút Enter của bàn phím ảo: gọi confirmCardDirectPayment
function vkEnter(cardPort){ confirmCardDirectPayment(cardPort); }

// ----- Misc & keyboard shortcuts -----
function handleAppPayment() { toast('Bắt đầu sạc qua app Rabbit EVC'); }
function resetAllCards() {
  ['A','B'].forEach((p)=>{
    const card = document.querySelector(`.card[data-port="${p}"]`);
    if (card){
      const contentMain = card.querySelector('.content-main');
      const meta = card.querySelector('.meta');
      const cardButtons = card.querySelector('.card-buttons');
      contentMain && (contentMain.style.display = 'flex');
      meta && (meta.style.display = 'block');
      cardButtons && (cardButtons.style.display = 'none');
      if (p==='A') cardAButtonsVisible=false; else cardBButtonsVisible=false;
    }
  });
}
function onKeyPress(event){ if (event.key==='1') toggleCardAButtons(); else if (event.key==='2') toggleCardBButtons(); else if (event.key==='0') resetAllCards(); }
window.addEventListener('keydown', onKeyPress);
document.addEventListener('keydown', onKeyPress);
document.addEventListener('click', function(){ document.body && document.body.focus(); });
document.body && document.body.setAttribute('tabindex','0');
document.body && document.body.focus();

// ----- Expose to window -----
const actionMap = { goToHome, goToTTQuaApp, goToTTTrucTiep, goToThongTin, handleDirectPayment, handleAppPayment, resetAllCards, showCardPaymentModal, closeCardPaymentModal, confirmCardDirectPayment, resetCard: function(p){
  const card = document.querySelector(`.card[data-port="${p}"]`); if (!card) return;
  const contentMain = card.querySelector('.content-main');
  const meta = card.querySelector('.meta');
  const cardButtons = card.querySelector('.card-buttons');
  const modal = card.querySelector('.card-payment-modal');
  const keyboard = document.getElementById(`card${p}Keyboard`);
  contentMain && (contentMain.style.display = 'flex');
  meta && (meta.style.display = 'block');
  cardButtons && (cardButtons.style.display = 'none');
  modal && (modal.style.display = 'none');
  keyboard && (keyboard.style.display = 'none');
  const input = document.getElementById(`card${p}AmountInput`);
  if (input) input.value = '';
  document.getElementById(`card${p}QRSection`)?.remove();
  if (modal){ const isec = modal.querySelector('.card-input-section'); isec && (isec.style.display='block'); }
  const pollInterval = Store.get(`paymentPolling_${p}`); if (pollInterval){ clearInterval(pollInterval); Store.del(`paymentPolling_${p}`); }
  if (p==='A') cardAButtonsVisible=false; else cardBButtonsVisible=false;
}, showVirtualKeyboard, hideVirtualKeyboard, inputNumber, clearInput, backspaceInput, formatNumberWithCommas, vkEnter, toggleCardAButtons, toggleCardBButtons, checkPaymentStatus, cancelPayment };
for (const [k,v] of Object.entries(actionMap)) window[k] = v;

