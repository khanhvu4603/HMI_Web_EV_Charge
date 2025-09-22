/////////////////////////////////////////////////////////
// ===== app.js (Production QR flow: user inputs -> virtual Enter -> backend QR) =====

// ----- Clock -----
const clockEl = document.getElementById('clock');
function tick(){
  const d = new Date();
  const time = new Intl.DateTimeFormat('vi-VN', { 
    hour:'2-digit', 
    minute:'2-digit', 
    second:'2-digit' 
  }).format(d);
  const date = new Intl.DateTimeFormat('vi-VN', {
    day: '2-digit',
    month: '2-digit', 
    year: 'numeric'
  }).format(d);
  if (clockEl) clockEl.innerHTML = `<div>${date}</div><div>${time}</div>`;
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
  console.log(`toggleCardButtons called for port: ${port}, visible: ${visible}`);
  const card = document.querySelector(`.card[data-port="${port}"]`); 
  if (!card) {
    console.log(`Card not found for port: ${port}`);
    return;
  }
  const contentMain = card.querySelector('.content-main');
  const meta = card.querySelector('.meta');
  const cardButtons = card.querySelector('.card-buttons');
  const chargingParams = document.getElementById(`card${port}ChargingParams`);
  
  if (visible === undefined) visible = !(port==='A' ? cardAButtonsVisible : cardBButtonsVisible);
  console.log(`Current state - port: ${port}, cardAButtonsVisible: ${cardAButtonsVisible}, cardBButtonsVisible: ${cardBButtonsVisible}, new visible: ${visible}`);
  
  if (visible){
    contentMain && (contentMain.style.display = 'none');
    meta && (meta.style.display = 'none');
    cardButtons && (cardButtons.style.display = 'flex');
    chargingParams && (chargingParams.style.display = 'flex');
    if (port==='A') cardAButtonsVisible = true; else cardBButtonsVisible = true;
    console.log(`Card ${port} buttons and charging params shown`);
    } else {
    contentMain && (contentMain.style.display = 'flex');
    meta && (meta.style.display = 'block');
    cardButtons && (cardButtons.style.display = 'none');
    chargingParams && (chargingParams.style.display = 'none');
    if (port==='A') cardAButtonsVisible = false; else cardBButtonsVisible = false;
    console.log(`Card ${port} buttons and charging params hidden`);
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
    
    // Ẩn bàn phím ảo sau khi hiện QR
    hideVirtualKeyboard(cardPort);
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

// >>> Xử lý phím Enter trên input field
function handleInputKeyPress(cardPort, event) {
  if (event.key === 'Enter') {
    confirmCardDirectPayment(cardPort);
  }
}

// ----- Misc & keyboard shortcuts -----
function handleAppPayment() { toast('Bắt đầu sạc qua app Rabbit EVC'); }
function resetAllCards() {
  console.log('Resetting all cards to initial state...');
  ['A','B'].forEach((p)=>{
    const card = document.querySelector(`.card[data-port="${p}"]`);
    if (card){
      const contentMain = card.querySelector('.content-main');
      const meta = card.querySelector('.meta');
      const cardButtons = card.querySelector('.card-buttons');
      const modal = document.getElementById(`card${p}PaymentModal`);
      const keyboard = document.getElementById(`card${p}Keyboard`);
      const qrSection = document.getElementById(`card${p}QRSection`);
      const statsSection = card.querySelector('.card-charging-stats');
      
      // Reset to initial state - show content main and meta, hide everything else
      contentMain && (contentMain.style.display = 'flex');
      meta && (meta.style.display = 'block');
      cardButtons && (cardButtons.style.display = 'none');
      modal && (modal.style.display = 'none');
      keyboard && (keyboard.style.display = 'none');
      qrSection && qrSection.remove();
      statsSection && (statsSection.style.display = 'none');
      
      // Reset input values
      const input = document.getElementById(`card${p}AmountInput`);
      if (input) input.value = '';
      
      // Reset modal input section
      if (modal) {
        const inputSection = modal.querySelector('.card-input-section');
        inputSection && (inputSection.style.display = 'block');
        const modalHeader = modal.querySelector('.card-modal-header');
        const modalBtns = modal.querySelector('.card-modal-buttons');
        modalHeader && (modalHeader.style.display = 'block');
        modalBtns && (modalBtns.style.display = 'flex');
      }
      
      // Clear polling intervals
      const pollInterval = Store.get(`paymentPolling_${p}`);
      if (pollInterval) {
        clearInterval(pollInterval);
        Store.del(`paymentPolling_${p}`);
      }
      
      // Clear charging simulation
      const chargingInterval = Store.get(`chargingSimulation_${p}`);
      if (chargingInterval) {
        clearInterval(chargingInterval);
        Store.del(`chargingSimulation_${p}`);
      }
      
      // Reset state variables
      if (p === 'A') cardAButtonsVisible = false;
      else cardBButtonsVisible = false;
      
      console.log(`Card ${p} reset to initial state`);
    }
  });
  
  // Show footer buttons
  showFooterButtons();
  
  // Reset card heights
  ['A', 'B'].forEach(port => {
    collapseCardFromChargingStats(port);
  });
  
  console.log('All cards reset to initial state');
}
// ----- Charging Statistics Display -----
function showChargingStats(cardPort) {
  const card = document.querySelector(`.card[data-port="${cardPort}"]`);
  if (!card) return;
  
  // Check if QR is already displayed
  const qrSection = document.getElementById(`card${cardPort}QRSection`);
  if (!qrSection) {
    toast('Vui lòng tạo QR code trước khi xem thông số sạc');
    return;
  }
  
  // Hide QR section and show charging stats
  qrSection.style.display = 'none';
  
  // Create charging stats section
  let statsSection = card.querySelector('.card-charging-stats');
  if (!statsSection) {
    statsSection = document.createElement('div');
    statsSection.className = 'card-charging-stats';
    card.querySelector('.card-modal-body').appendChild(statsSection);
  }
  
        if (cardPort === 'A') {
          // AC Charging Stats - Layout với gif khi đang sạc
          statsSection.innerHTML = `
            <div class="charging-stats-header">
              <div class="card-title">
                <span class="card-letter">A</span>
                <span class="card-type">SẠC AC</span>
              </div>
              <div class="kwh-status">
                <span class="kwh-value" id="card${cardPort}Kwh">0</span>
                <span class="kwh-unit">kWh</span>
              </div>
            </div>
            <div class="charging-stats-content">
              <div class="charging-gif-container">
                <img src="assets/gifmaker_me.gif" alt="AC Charging" class="charging-gif">
              </div>
              <div class="session-info">
                <h4>Thông tin phiên sạc AC:</h4>
                <div class="params-container-horizontal">
                  <div class="param-group-horizontal">
                    <div class="param-label-vertical">
                      <span class="param-symbol">P</span>
                      <span class="param-unit">(W)</span>
                    </div>
                    <span class="param-colon">:</span>
                    <div class="param-value" id="card${cardPort}Power">0</div>
                  </div>
                  <div class="param-group-horizontal">
                    <div class="param-label-vertical">
                      <span class="param-symbol">E</span>
                      <span class="param-unit">(kWh)</span>
                    </div>
                    <span class="param-colon">:</span>
                    <div class="param-value" id="card${cardPort}Energy">0</div>
                  </div>
                </div>
              </div>
            </div>
          `;
        } else {
          // DC Charging Stats - Layout với gif khi đang sạc
          statsSection.innerHTML = `
            <div class="charging-stats-header">
              <div class="card-title">
                <span class="card-letter">B</span>
                <span class="card-type">SẠC DC</span>
              </div>
              <div class="kwh-status">
                <span class="kwh-value" id="card${cardPort}Kwh">0</span>
                <span class="kwh-unit">kWh</span>
              </div>
            </div>
            <div class="charging-stats-content">
              <div class="charging-gif-container">
                <img src="assets/gifmaker_me.gif" alt="DC Charging" class="charging-gif">
                <div class="soc-display">
                  <span class="soc-value" id="card${cardPort}Soc">0%</span>
                </div>
              </div>
              <div class="session-info">
                <h4>Thông tin phiên sạc DC:</h4>
                <div class="params-container-2x2">
                  <div class="param-row-2x2">
                    <div class="param-group-horizontal">
                      <div class="param-label-vertical">
                        <span class="param-symbol">U</span>
                        <span class="param-unit">(V)</span>
                      </div>
                      <span class="param-colon">:</span>
                      <div class="param-value" id="card${cardPort}Voltage">0.0</div>
                    </div>
                    <div class="param-group-horizontal">
                      <div class="param-label-vertical">
                        <span class="param-symbol">I</span>
                        <span class="param-unit">(A)</span>
                      </div>
                      <span class="param-colon">:</span>
                      <div class="param-value" id="card${cardPort}Current">0.0</div>
                    </div>
                  </div>
                  <div class="param-row-2x2">
                    <div class="param-group-horizontal">
                      <div class="param-label-vertical">
                        <span class="param-symbol">P</span>
                        <span class="param-unit">(W)</span>
                      </div>
                      <span class="param-colon">:</span>
                      <div class="param-value" id="card${cardPort}Power">0</div>
                    </div>
                    <div class="param-group-horizontal">
                      <div class="param-label-vertical">
                        <span class="param-symbol">E</span>
                        <span class="param-unit">(kWh)</span>
                      </div>
                      <span class="param-colon">:</span>
                      <div class="param-value" id="card${cardPort}Energy">0</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          `;
        }
  
  statsSection.style.display = 'block';
  
  // Hide footer buttons when showing charging stats
  hideFooterButtons();
  
  // Expand card when showing charging stats
  expandCardForChargingStats(cardPort);
  
  // Start simulating charging data
  startChargingSimulation(cardPort);
}

function hideChargingStats(cardPort) {
  const card = document.querySelector(`.card[data-port="${cardPort}"]`);
  if (!card) return;
  
  const statsSection = card.querySelector('.card-charging-stats');
  const qrSection = document.getElementById(`card${cardPort}QRSection`);
  
  if (statsSection) statsSection.style.display = 'none';
  if (qrSection) qrSection.style.display = 'block';
  
  // Show footer buttons when hiding charging stats
  showFooterButtons();
  
  // Collapse card when hiding charging stats
  collapseCardFromChargingStats(cardPort);
  
  // Stop charging simulation
  stopChargingSimulation(cardPort);
}

function startChargingSimulation(cardPort) {
  // Store simulation interval
  const intervalId = setInterval(() => {
    updateChargingData(cardPort);
  }, 1000);
  
  Store.set(`chargingSimulation_${cardPort}`, intervalId);
}

function stopChargingSimulation(cardPort) {
  const intervalId = Store.get(`chargingSimulation_${cardPort}`);
  if (intervalId) {
    clearInterval(intervalId);
    Store.del(`chargingSimulation_${cardPort}`);
  }
}

function updateChargingData(cardPort) {
  if (cardPort === 'A') {
    // AC Charging - Set all values to 0
    const power = 0;
    const energy = 0;
    
    const powerEl = document.getElementById(`card${cardPort}Power`);
    const energyEl = document.getElementById(`card${cardPort}Energy`);
    
    if (powerEl) powerEl.textContent = power;
    if (energyEl) energyEl.textContent = energy;
  } else {
    // DC Charging - Set all values to 0
    const voltage = 0;
    const current = 0;
    const power = 0;
    const energy = 0;
    
    const voltageEl = document.getElementById(`card${cardPort}Voltage`);
    const currentEl = document.getElementById(`card${cardPort}Current`);
    const powerEl = document.getElementById(`card${cardPort}Power`);
    const energyEl = document.getElementById(`card${cardPort}Energy`);
    
    if (voltageEl) voltageEl.textContent = voltage;
    if (currentEl) currentEl.textContent = current;
    if (powerEl) powerEl.textContent = power;
    if (energyEl) energyEl.textContent = energy;
  }
}

// ----- Footer Buttons Control -----
function hideFooterButtons() {
  const footer = document.querySelector('.footer');
  if (footer) {
    footer.style.display = 'none';
  }
}

function showFooterButtons() {
  const footer = document.querySelector('.footer');
  if (footer) {
    footer.style.display = 'flex';
  }
}

// ----- Card Expansion Control -----
function expandCardForChargingStats(cardPort) {
  const card = document.querySelector(`.card[data-port="${cardPort}"]`);
  if (!card) return;
  
  // Store original height
  const originalHeight = card.style.height;
  Store.set(`originalCardHeight_${cardPort}`, originalHeight);
  
  // Keep card height within panel bounds
  card.style.height = '80mm'; // Thu nhỏ thêm chiều cao card
  card.style.transition = 'height 0.5s ease-in-out';
  
  // Adjust modal height to match card
  const modal = document.getElementById(`card${cardPort}PaymentModal`);
  if (modal) {
    modal.style.height = '80mm';
    modal.style.transition = 'height 0.5s ease-in-out';
  }
}

function collapseCardFromChargingStats(cardPort) {
  const card = document.querySelector(`.card[data-port="${cardPort}"]`);
  if (!card) return;
  
  // Restore original height
  const originalHeight = Store.get(`originalCardHeight_${cardPort}`);
  if (originalHeight) {
    card.style.height = originalHeight;
  } else {
    card.style.height = ''; // Reset to default
  }
  card.style.transition = 'height 0.5s ease-in-out';
  
  // Restore modal height
  const modal = document.getElementById(`card${cardPort}PaymentModal`);
  if (modal) {
    modal.style.height = '';
    modal.style.transition = 'height 0.5s ease-in-out';
  }
}

function onKeyPress(event){ 
  console.log('Key pressed:', event.key); // Debug log
  if (event.key==='1') {
    console.log('Phím 1 được nhấn - gọi toggleCardAButtons');
    toggleCardAButtons(); 
  }
  else if (event.key==='2') {
    console.log('Phím 2 được nhấn - gọi toggleCardBButtons');
    toggleCardBButtons();
  } 
  else if (event.key==='4') {
    console.log('Phím 4 được nhấn - kiểm tra QR Card A'); // Debug log
    // Show AC charging stats if QR is displayed
    const qrSection = document.getElementById('cardAQRSection');
    console.log('QR Section Card A:', qrSection); // Debug log
    if (qrSection && qrSection.style.display !== 'none') {
      console.log('Hiển thị thông số sạc AC'); // Debug log
      showChargingStats('A');
    } else {
      toast('Vui lòng tạo QR code cho Card A trước');
    }
  }
  else if (event.key==='5') {
    console.log('Phím 5 được nhấn - kiểm tra QR Card B'); // Debug log
    // Show DC charging stats if QR is displayed
    const qrSection = document.getElementById('cardBQRSection');
    console.log('QR Section Card B:', qrSection); // Debug log
    if (qrSection && qrSection.style.display !== 'none') {
      console.log('Hiển thị thông số sạc DC'); // Debug log
      showChargingStats('B');
    } else {
      toast('Vui lòng tạo QR code cho Card B trước');
    }
  }
  else if (event.key==='0') {
    console.log('Phím 0 được nhấn - reset về trạng thái ban đầu');
    // Luôn reset cards về trạng thái ban đầu
    resetAllCards();
    // Nếu đang ở trang khác, quay về trang chủ
    if (!window.location.pathname.includes('index.html') && !window.location.pathname.endsWith('/')) {
      console.log('Đang ở trang khác - quay về trang chủ');
      goToHome();
    } else {
      console.log('Đã ở trang chủ - reset cards về trạng thái ban đầu');
    }
  }
  else if (event.key==='Escape') {
    // ESC key to go back from charging stats
    const cardA = document.querySelector('.card[data-port="A"]');
    const cardB = document.querySelector('.card[data-port="B"]');
    const statsA = cardA?.querySelector('.card-charging-stats');
    const statsB = cardB?.querySelector('.card-charging-stats');
    
    if (statsA && statsA.style.display !== 'none') {
      hideChargingStats('A');
    } else if (statsB && statsB.style.display !== 'none') {
      hideChargingStats('B');
    }
  } 
}
// Always add event listeners for main page functionality
document.body.addEventListener('keydown', onKeyPress);
document.addEventListener('keydown', onKeyPress);
window.addEventListener('keydown', onKeyPress);
console.log('Main page keyboard listeners attached - path:', window.location.pathname);

// Test if event listeners are working
document.addEventListener('keydown', function(event) {
    console.log('Document keydown event fired:', event.key);
});

window.addEventListener('keydown', function(event) {
    console.log('Window keydown event fired:', event.key);
});

document.body.addEventListener('keydown', function(event) {
    console.log('Body keydown event fired:', event.key);
});

document.addEventListener('click', function(){ document.body && document.body.focus(); });
document.body && document.body.setAttribute('tabindex','0');
document.body && document.body.focus();

// ----- Global Reset Function -----
function handleGlobalReset() {
  console.log('Global reset triggered - reset về trạng thái ban đầu');
  // Luôn reset cards về trạng thái ban đầu
  resetAllCards();
  // Nếu đang ở trang khác, quay về trang chủ
  if (!window.location.pathname.includes('index.html') && !window.location.pathname.endsWith('/')) {
    console.log('Đang ở trang khác - quay về trang chủ');
    goToHome();
  } else {
    console.log('Đã ở trang chủ - reset cards về trạng thái ban đầu');
  }
}

// ----- Test Functions -----
function testKeyboard() {
    console.log('Testing keyboard functionality...');
    console.log('toggleCardAButtons available:', typeof toggleCardAButtons);
    console.log('toggleCardBButtons available:', typeof toggleCardBButtons);
    console.log('Current path:', window.location.pathname);
    console.log('Event listeners attached:', document.addEventListener.toString());
}

// ----- Expose to window -----
const actionMap = { goToHome, goToTTQuaApp, goToTTTrucTiep, goToThongTin, handleDirectPayment, handleAppPayment, resetAllCards, handleGlobalReset, testKeyboard, toggleCardButtons, showCardPaymentModal, closeCardPaymentModal, confirmCardDirectPayment, resetCard: function(p){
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
}, showVirtualKeyboard, hideVirtualKeyboard, inputNumber, clearInput, backspaceInput, formatNumberWithCommas, vkEnter, handleInputKeyPress, toggleCardAButtons, toggleCardBButtons, toggleCardButtons, checkPaymentStatus, cancelPayment, showChargingStats, hideChargingStats, hideFooterButtons, showFooterButtons, expandCardForChargingStats, collapseCardFromChargingStats };
for (const [k,v] of Object.entries(actionMap)) window[k] = v;

