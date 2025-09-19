// Đồng hồ realtime
const clockEl = document.getElementById('clock');
function tick(){
  const d = new Date();
  const n = new Intl.DateTimeFormat('vi-VN', { hour:'2-digit', minute:'2-digit', second:'2-digit' }).format(d);
  clockEl.textContent = n;
}
setInterval(tick, 1000); tick();

// Toast (ẩn) - bạn có thể thêm nếu cần
function toast(msg){ console.log(msg); }

// Logo uploader
const logoBox = document.getElementById('logoBox');
const logoPicker = document.getElementById('logoPicker');
const logoImg = document.getElementById('brandLogo');
const logoPlaceholder = document.getElementById('logoPlaceholder');
function hidePlaceholderIfLoaded(){
  if(logoImg && logoImg.complete && logoImg.naturalWidth>0){
    logoPlaceholder.style.display='none';
  }
}
logoImg.addEventListener('load', hidePlaceholderIfLoaded);
logoImg.addEventListener('error', ()=> logoPlaceholder.style.display='flex');
hidePlaceholderIfLoaded();
logoBox.addEventListener('click', ()=> logoPicker.click());
logoPicker.addEventListener('change', (e)=>{
  const file = e.target.files?.[0];
  if(!file) return;
  const reader = new FileReader();
  reader.onload = ev=>{
    logoImg.src = ev.target.result;
    logoPlaceholder.style.display='none';
  };
  reader.readAsDataURL(file);
});

// Card button states - declare at top level
var cardAButtonsVisible = false;
var cardBButtonsVisible = false;

// Gắn hành vi cho 3 nút ở dưới (demo)
document.getElementById('btnLeft').addEventListener('click', ()=> toast('Trái'));
document.getElementById('btnMid').addEventListener('click', ()=> toast('Giữa'));
document.getElementById('btnRight').addEventListener('click', ()=> toast('Phải'));

// Navigation functions
function goToTTQuaApp() {
    window.location.href = 'pages/TTQuaApp.html';
}

function goToHome() {
    window.location.href = 'index.html';
}

function goToTTTrucTiep() {
    window.location.href = 'pages/TTTrucTiep.html';
}

function goToThongTin() {
    window.location.href = 'pages/ThongTin.html';
}

// App Guide page navigation
if (document.querySelector('.app-guide-btn')) {
    const appGuideBtns = document.querySelectorAll('.app-guide-btn');
    appGuideBtns[0].addEventListener('click', () => toast('Thông tin trạm sạc'));
    appGuideBtns[1].addEventListener('click', goToHome);
    appGuideBtns[2].addEventListener('click', goToTTTrucTiep);
}

// Toggle card A buttons
function toggleCardAButtons() {
    const cardA = document.querySelector('.card[data-port="A"]');
    const contentMain = cardA.querySelector('.content-main');
    const meta = cardA.querySelector('.meta');
    const cardButtons = cardA.querySelector('.card-buttons');
    
    if (cardAButtonsVisible) {
        // Hide buttons, show original content
        contentMain.style.display = 'flex';
        meta.style.display = 'block';
        cardButtons.style.display = 'none';
        cardAButtonsVisible = false;
    } else {
        // Show buttons, hide original content
        contentMain.style.display = 'none';
        meta.style.display = 'none';
        cardButtons.style.display = 'flex';
        cardAButtonsVisible = true;
    }
}

// Toggle card B buttons
function toggleCardBButtons() {
    const cardB = document.querySelector('.card[data-port="B"]');
    const contentMain = cardB.querySelector('.content-main');
    const meta = cardB.querySelector('.meta');
    const cardButtons = cardB.querySelector('.card-buttons');
    
    if (cardBButtonsVisible) {
        // Hide buttons, show original content
        contentMain.style.display = 'flex';
        meta.style.display = 'block';
        cardButtons.style.display = 'none';
        cardBButtonsVisible = false;
    } else {
        // Show buttons, hide original content
        contentMain.style.display = 'none';
        meta.style.display = 'none';
        cardButtons.style.display = 'flex';
        cardBButtonsVisible = true;
    }
}

// Handle button clicks
function handleDirectPayment(cardPort) {
    // Hiển thị modal thanh toán trực tiếp trong card cụ thể
    showCardPaymentModal(cardPort);
}

// Hiển thị modal thanh toán trực tiếp trong card
function showCardPaymentModal(cardPort) {
    const modal = document.getElementById(`card${cardPort}PaymentModal`);
    const cardButtons = document.getElementById(`card${cardPort}Buttons`);
    
    if (modal && cardButtons) {
        // Ẩn nút thanh toán
        cardButtons.style.display = 'none';
        // Hiển thị modal
        modal.style.display = 'flex';
        
        // Focus vào input sau khi modal hiển thị
        setTimeout(() => {
            const input = document.getElementById(`card${cardPort}AmountInput`);
            if (input) {
                input.focus();
                console.log('Input focused for card:', cardPort);
            }
        }, 300);
    }
}

// Đóng modal thanh toán trực tiếp trong card
function closeCardPaymentModal(cardPort) {
    const modal = document.getElementById(`card${cardPort}PaymentModal`);
    const cardButtons = document.getElementById(`card${cardPort}Buttons`);
    
    if (modal && cardButtons) {
        // Ẩn modal
        modal.style.display = 'none';
        // Hiển thị lại nút thanh toán
        cardButtons.style.display = 'flex';
        
        // Reset input
        const input = document.getElementById(`card${cardPort}AmountInput`);
        if (input) {
            input.value = '';
        }
    }
}

// Xác nhận thanh toán trực tiếp trong card
function confirmCardDirectPayment(cardPort) {
    const input = document.getElementById(`card${cardPort}AmountInput`);
    const amount = input.value.trim();
    
    // Lấy số thực từ chuỗi đã format (loại bỏ dấu phẩy)
    const numericAmount = amount.replace(/[^\d]/g, '');
    
    if (!numericAmount || isNaN(numericAmount) || parseFloat(numericAmount) <= 0) {
        toast('Vui lòng nhập số tiền hợp lệ');
        input.focus();
        return;
    }
    
    const amountNumber = parseFloat(numericAmount);
    toast(`Card ${cardPort} - Xác nhận thanh toán: ${amountNumber.toLocaleString('vi-VN')}đ`);
    
    // Ở đây bạn có thể thêm logic xử lý thanh toán thực tế
    // Ví dụ: gọi API, lưu vào database, etc.
    
    // Đóng modal sau khi xác nhận
    setTimeout(() => {
        closeCardPaymentModal(cardPort);
        // Reset card về trạng thái ban đầu
        resetCard(cardPort);
    }, 1500);
}

// Reset card cụ thể về trạng thái ban đầu
function resetCard(cardPort) {
    const card = document.querySelector(`.card[data-port="${cardPort}"]`);
    if (card) {
        const contentMain = card.querySelector('.content-main');
        const meta = card.querySelector('.meta');
        const cardButtons = card.querySelector('.card-buttons');
        const modal = card.querySelector('.card-payment-modal');
        const keyboard = document.getElementById(`card${cardPort}Keyboard`);
        
        if (contentMain) contentMain.style.display = 'flex';
        if (meta) meta.style.display = 'block';
        if (cardButtons) cardButtons.style.display = 'none';
        if (modal) modal.style.display = 'none';
        if (keyboard) keyboard.style.display = 'none';
        
        // Reset input value
        const input = document.getElementById(`card${cardPort}AmountInput`);
        if (input) {
            input.value = '';
        }
        
        // Reset state
        if (cardPort === 'A') {
            cardAButtonsVisible = false;
        } else if (cardPort === 'B') {
            cardBButtonsVisible = false;
        }
    }
}

// ====== Bàn phím số ảo ======
// Hiển thị bàn phím số ảo
function showVirtualKeyboard(cardPort) {
    console.log('Showing virtual keyboard for card:', cardPort);
    const keyboard = document.getElementById(`card${cardPort}Keyboard`);
    if (keyboard) {
        keyboard.style.display = 'block';
        console.log('Keyboard displayed');
        // Ẩn bàn phím của card khác nếu có
        const otherCardPort = cardPort === 'A' ? 'B' : 'A';
        const otherKeyboard = document.getElementById(`card${otherCardPort}Keyboard`);
        if (otherKeyboard) {
            otherKeyboard.style.display = 'none';
        }
    } else {
        console.log('Keyboard not found for card:', cardPort);
    }
}

// Ẩn bàn phím số ảo
function hideVirtualKeyboard(cardPort) {
    const keyboard = document.getElementById(`card${cardPort}Keyboard`);
    if (keyboard) {
        keyboard.style.display = 'none';
    }
}

// Format số với dấu phẩy ngăn cách phần nghìn
function formatNumberWithCommas(number) {
    return number.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

// Nhập số vào input
function inputNumber(cardPort, number) {
    const input = document.getElementById(`card${cardPort}AmountInput`);
    if (input) {
        const currentValue = input.value.replace(/[^\d]/g, ''); // Chỉ giữ lại số
        const newValue = currentValue + number;
        
        // Giới hạn tối đa 10 chữ số
        if (newValue.length <= 10) {
            // Format số với dấu phẩy và cập nhật input
            const formattedValue = formatNumberWithCommas(newValue);
            input.value = formattedValue;
        }
    }
}

// Xóa input (giữ lại để có thể sử dụng sau)
function clearInput(cardPort) {
    const input = document.getElementById(`card${cardPort}AmountInput`);
    if (input) {
        input.value = '';
    }
}

// Xóa ký tự cuối cùng (backspace) - giữ lại để có thể sử dụng sau
function backspaceInput(cardPort) {
    const input = document.getElementById(`card${cardPort}AmountInput`);
    if (input) {
        const currentValue = input.value.replace(/[^\d]/g, ''); // Chỉ giữ lại số
        if (currentValue.length > 0) {
            const newValue = currentValue.slice(0, -1);
            // Format lại số với dấu phẩy
            const formattedValue = newValue ? formatNumberWithCommas(newValue) : '';
            input.value = formattedValue;
        }
    }
}

// Đóng bàn phím khi click ra ngoài
document.addEventListener('click', function(event) {
    // Kiểm tra nếu click không phải vào bàn phím hoặc input
    if (!event.target.closest('.virtual-keyboard') && !event.target.closest('.card-amount-input')) {
        const keyboards = document.querySelectorAll('.virtual-keyboard');
        keyboards.forEach(keyboard => {
            keyboard.style.display = 'none';
        });
    }
});

function handleAppPayment() {
    toast('Bắt đầu sạc qua app Rabbit EVC');
    // Add your app payment logic here
}

// Reset all cards to original state
function resetAllCards() {
    // Reset card A
    const cardA = document.querySelector('.card[data-port="A"]');
    if (cardA) {
        const contentMainA = cardA.querySelector('.content-main');
        const metaA = cardA.querySelector('.meta');
        const cardButtonsA = cardA.querySelector('.card-buttons');
        
        contentMainA.style.display = 'flex';
        metaA.style.display = 'block';
        cardButtonsA.style.display = 'none';
        cardAButtonsVisible = false;
    }
    
    // Reset card B
    const cardB = document.querySelector('.card[data-port="B"]');
    if (cardB) {
        const contentMainB = cardB.querySelector('.content-main');
        const metaB = cardB.querySelector('.meta');
        const cardButtonsB = cardB.querySelector('.card-buttons');
        
        contentMainB.style.display = 'flex';
        metaB.style.display = 'block';
        cardButtonsB.style.display = 'none';
        cardBButtonsVisible = false;
    }
}

// Simple keyboard handler
function onKeyPress(event) {
    console.log('Phím được nhấn:', event.key);
    
    if (event.key === '1') {
        console.log('Chuyển Card A');
        toggleCardAButtons();
    } else if (event.key === '2') {
        console.log('Chuyển Card B');
        toggleCardBButtons();
    } else if (event.key === '0') {
        console.log('Reset tất cả');
        resetAllCards();
    }
}

// Add keyboard listener to window (most reliable)
window.addEventListener('keydown', onKeyPress);

// Also add to document
document.addEventListener('keydown', onKeyPress);

// Focus on page when clicked
document.addEventListener('click', function() {
    document.body.focus();
});

// Make body focusable
document.body.setAttribute('tabindex', '0');
document.body.focus();

// Test keyboard function
function testKeyboard() {
    console.log('=== TEST KEYBOARD ===');
    console.log('Nhấn phím 0, 1, 2 trên bàn phím vật lý');
    console.log('Trạng thái hiện tại - Card A:', cardAButtonsVisible, 'Card B:', cardBButtonsVisible);
    console.log('Nếu không hoạt động, click vào trang trước khi nhấn phím');
    
    // Focus on body
    document.body.focus();
    console.log('Đã focus vào trang');
}

// Manual test functions
function testKey1() {
    console.log('Test phím 1');
    toggleCardAButtons();
}

function testKey2() {
    console.log('Test phím 2');
    toggleCardBButtons();
}

function testKey0() {
    console.log('Test phím 0');
    resetAllCards();
}

// Test bàn phím ảo
function testVirtualKeyboard() {
    console.log('=== TEST VIRTUAL KEYBOARD ===');
    
    // Test hiển thị modal trước
    console.log('1. Testing modal display...');
    toggleCardAButtons();
    setTimeout(() => {
        console.log('2. Testing direct payment...');
        handleDirectPayment('A');
        setTimeout(() => {
            console.log('3. Testing virtual keyboard...');
            showVirtualKeyboard('A');
        }, 500);
    }, 500);
}

// Make functions globally available
window.goToHome = goToHome;
window.goToTTQuaApp = goToTTQuaApp;
window.goToTTTrucTiep = goToTTTrucTiep;
window.goToThongTin = goToThongTin;
window.handleDirectPayment = handleDirectPayment;
window.handleAppPayment = handleAppPayment;
window.resetAllCards = resetAllCards;
window.testKeyboard = testKeyboard;
window.showCardPaymentModal = showCardPaymentModal;
window.closeCardPaymentModal = closeCardPaymentModal;
window.confirmCardDirectPayment = confirmCardDirectPayment;
window.resetCard = resetCard;
window.showVirtualKeyboard = showVirtualKeyboard;
window.hideVirtualKeyboard = hideVirtualKeyboard;
window.inputNumber = inputNumber;
window.clearInput = clearInput;
window.backspaceInput = backspaceInput;
window.formatNumberWithCommas = formatNumberWithCommas;
window.testVirtualKeyboard = testVirtualKeyboard;
window.toggleCardAButtons = toggleCardAButtons;
window.toggleCardBButtons = toggleCardBButtons;
