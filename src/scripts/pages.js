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

// Navigation functions for pages
function goToTTQuaApp() {
    window.location.href = 'TTQuaApp.html';
}

function goToHome() {
    window.location.href = '../index.html';
}

function goToTTTrucTiep() {
    window.location.href = 'TTTrucTiep.html';
}

function goToThongTin() {
    window.location.href = 'ThongTin.html';
}

// Make functions globally available
window.goToHome = goToHome;
window.goToTTQuaApp = goToTTQuaApp;
window.goToTTTrucTiep = goToTTTrucTiep;
window.goToThongTin = goToThongTin;
