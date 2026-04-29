// ==========================================
// WELCOME SCREEN FUNCTIONALITY
// ==========================================
const welcomeScreen = document.getElementById('welcomeScreen');
const mainContent = document.getElementById('mainContent');
const btnEnter = document.getElementById('btnEnter');

function enterPortfolio() {
    welcomeScreen.classList.add('hide');
    setTimeout(() => {
        welcomeScreen.style.display = 'none';
        mainContent.classList.add('show');
        window.scrollTo(0, 0);
        updateGreeting(); // Update greeting setelah masuk
    }, 800);
}

btnEnter.addEventListener('click', enterPortfolio);

// ==========================================
// GREETING BERDASARKAN WAKTU
// ==========================================
function updateGreeting() {
    const hour = new Date().getHours();
    const greetingElement = document.querySelector('.greeting');
    
    let greeting = '';
    if (hour >= 4 && hour < 11) greeting = 'Selamat Pagi 🌞';
    else if (hour >= 11 && hour < 15) greeting = 'Selamat Siang ☀️';
    else if (hour >= 15 && hour < 18) greeting = 'Selamat Sore 🌤️';
    else greeting = 'Selamat Malam 🌙';
    
    if (greetingElement) {
        greetingElement.innerHTML = `${greeting}! Terima kasih sudah berkunjung.`;
    }
}

// ==========================================
// SMOOTH SCROLL UNTUK NAVIGASI
// ==========================================
document.querySelectorAll('.nav-btn').forEach(button => {
    button.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            targetSection.scrollIntoView({ 
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ==========================================
// CONSOLE EASTER EGG
// ==========================================
console.log('%c👋 Welcome to My Portfolio!', 'font-size: 20px; font-weight: bold; color: #00d4ff;');
console.log('%cDeveloped with ❤️ by Oktaviana Nuravivah', 'font-size: 12px; color: #764ba2;');