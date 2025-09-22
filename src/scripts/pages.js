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
        clockEl.innerHTML = `<div>${date}</div><div>${time}</div>`;
    }
    setInterval(tick, 1000); 
    tick();
}

// Toast function
function toast(msg){ 
    console.log(msg); 
}

// Global keyboard handler for all pages
function handleGlobalKeyPress(event) {
    console.log('Key pressed on page:', event.key);
    
    // Phím 0 hoặc nút reset - reset về trạng thái ban đầu
    if (event.key === '0') {
        console.log('Phím 0 được nhấn - reset về trạng thái ban đầu');
        // Reset cards về trạng thái ban đầu (nếu có function resetAllCards)
        if (typeof resetAllCards === 'function') {
            resetAllCards();
        }
        // Quay về trang chủ
        goToHome();
    }
    // Phím 1 và 2 - toggle cards (chỉ hoạt động trên trang chủ)
    else if (event.key === '1') {
        console.log('Phím 1 được nhấn - toggle Card A');
        if (typeof toggleCardAButtons === 'function') {
            toggleCardAButtons();
        }
    }
    else if (event.key === '2') {
        console.log('Phím 2 được nhấn - toggle Card B');
        if (typeof toggleCardBButtons === 'function') {
            toggleCardBButtons();
        }
    }
}

// Global reset function
function handleGlobalReset() {
    console.log('Reset button clicked - reset về trạng thái ban đầu');
    // Reset cards về trạng thái ban đầu (nếu có function resetAllCards)
    if (typeof resetAllCards === 'function') {
        resetAllCards();
    }
    // Quay về trang chủ
    goToHome();
}

// Card toggle functions (for compatibility with main page)
function toggleCardAButtons() {
    console.log('toggleCardAButtons called from pages.js');
    if (typeof window.toggleCardAButtons === 'function') {
        window.toggleCardAButtons();
    } else {
        console.log('toggleCardAButtons not available - not on main page');
    }
}

function toggleCardBButtons() {
    console.log('toggleCardBButtons called from pages.js');
    if (typeof window.toggleCardBButtons === 'function') {
        window.toggleCardBButtons();
    } else {
        console.log('toggleCardBButtons not available - not on main page');
    }
}

// Make functions globally available
window.handleGlobalReset = handleGlobalReset;
window.toggleCardAButtons = toggleCardAButtons;
window.toggleCardBButtons = toggleCardBButtons;

// Add event listeners when page loads
document.addEventListener('DOMContentLoaded', function() {
    // Check if we're on a sub-page (not main page)
    const isMainPage = window.location.pathname.includes('index.html') || 
                      window.location.pathname.endsWith('/') || 
                      window.location.pathname === '/';
    
    if (!isMainPage) {
        document.addEventListener('keydown', handleGlobalKeyPress);
        console.log('Sub-page keyboard listeners attached - path:', window.location.pathname);
    } else {
        console.log('Main page - keyboard listeners handled by app.js - path:', window.location.pathname);
    }
    
    // Add click event listener for reset buttons (if any exist)
    const resetButtons = document.querySelectorAll('[onclick*="reset"], [onclick*="Reset"], .reset-btn, #resetBtn');
    resetButtons.forEach(button => {
        button.addEventListener('click', handleGlobalReset);
    });
    
    // Also listen for any button with text containing "reset" or "Reset"
    const allButtons = document.querySelectorAll('button');
    allButtons.forEach(button => {
        const buttonText = button.textContent.toLowerCase();
        if (buttonText.includes('reset') || buttonText.includes('trang chủ') || buttonText.includes('home')) {
            button.addEventListener('click', function(e) {
                // Only trigger if it's not already going to home
                if (!buttonText.includes('trang chủ') && !buttonText.includes('home')) {
                    handleGlobalReset();
                }
            });
        }
    });
});

// Make functions globally available
window.handleGlobalKeyPress = handleGlobalKeyPress;
window.handleGlobalReset = handleGlobalReset;