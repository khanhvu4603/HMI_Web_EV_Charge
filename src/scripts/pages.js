// Navigation functions for sub-pages (pages/)
// These use relative paths from the pages/ directory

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

// Clock functionality for sub-pages
const clockEl = document.getElementById('clock');
if (clockEl) {
    function tick(){
        const d = new Date();
        const n = new Intl.DateTimeFormat('vi-VN', { 
            hour:'2-digit', 
            minute:'2-digit', 
            second:'2-digit' 
        }).format(d);
        clockEl.textContent = n;
    }
    setInterval(tick, 1000); 
    tick();
}

// Toast function
function toast(msg){ 
    console.log(msg); 
}