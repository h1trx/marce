// ===== PAGE NAVIGATION =====
let currentPage = 1;
const totalPages = 5;

function updateProgressBar() {
    const progress = (currentPage / totalPages) * 100;
    const progressFill = document.querySelector('.progress-fill');
    progressFill.style.width = progress + '%';
}

function showPage(pageNumber) {
    // Hide all pages
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active', 'prev');
    });

    // Show current page
    const targetPage = document.getElementById(`page-${pageNumber}`);
    if (targetPage) {
        targetPage.classList.add('active');
    }

    // Update progress
    updateProgressBar();

    // Scroll to top
    window.scrollTo(0, 0);

    // Auto-play background music on Page 2 with low volume
    if (pageNumber === 2) {
        // Music will be triggered by revealMessage() function instead
    }

    // Pause music when leaving Page 2
    if (pageNumber !== 2) {
        const audio = document.getElementById('bgMusic');
        if (audio) {
            audio.pause();
        }
    }

    // Trigger confetti on last page
    if (pageNumber === totalPages) {
        setTimeout(() => {
            confetti.createConfetti();
        }, 500);
    }

    // Add video end listener on Page 5 to stop background music
    if (pageNumber === 5) {
        const video = document.getElementById('finalVideo');
        const audio = document.getElementById('bgMusic');
        if (video && audio) {
            video.addEventListener('ended', () => {
                audio.pause();
                audio.currentTime = 0;
            });
        }
    }
}

function revealMessage() {
    // Hide the reveal button
    const revealContainer = document.querySelector('.reveal-container');
    if (revealContainer) {
        revealContainer.style.display = 'none';
    }

    // Show the message with animation
    const messageContainer = document.querySelector('.message-container');
    if (messageContainer) {
        messageContainer.classList.remove('hidden');
        messageContainer.classList.add('message-revealed');
    }

    // Show the "Your next move" button
    const page2NextBtn = document.getElementById('page2NextBtn');
    if (page2NextBtn) {
        page2NextBtn.style.display = 'block';
    }

    // Play background music
    const audio = document.getElementById('bgMusic');
    if (audio) {
        audio.volume = 0.3; // Low volume (30%)
        audio.play().catch(err => console.log('Audio playback failed:', err));
    }

    // Create sparkle effect
    createSparkles();

    // Show celebration message
    showCelebration('💖 Special message revealed! 💖');
}

function createSparkles() {
    const container = document.querySelector('.sparkle-container');
    if (!container) return;

    // Clear any existing sparkles
    container.innerHTML = '';

    // Create multiple sparkles
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const sparkle = document.createElement('div');
            sparkle.className = 'sparkle';
            sparkle.style.left = Math.random() * 100 + '%';
            sparkle.style.top = Math.random() * 100 + '%';
            sparkle.style.animationDelay = Math.random() * 2 + 's';
            container.appendChild(sparkle);

            // Remove sparkle after animation
            setTimeout(() => {
                if (sparkle.parentNode) {
                    sparkle.parentNode.removeChild(sparkle);
                }
            }, 3000);
        }, i * 50);
    }
}

function nextPage() {
    if (currentPage < totalPages) {
        // Add previous page animation
        const currentPageEl = document.getElementById(`page-${currentPage}`);
        if (currentPageEl) {
            currentPageEl.classList.add('prev');
        }

        currentPage++;
        showPage(currentPage);

        // Show celebration message
        showCelebration();

        // Create confetti effect
        confetti.createConfetti();
    }
}

function prevPage() {
    if (currentPage > 1) {
        currentPage--;
        showPage(currentPage);
    }
}

function restartJourney() {
    currentPage = 1;
    showPage(1);
    confetti.createConfetti();
    showCelebration('Restarted with love! ❤️');
    resetMedia();
}

// ===== CONFETTI ANIMATION =====
class Confetti {
    constructor() {
        this.confettiPieces = [];
    }

    createConfetti() {
        const container = document.querySelector('.confetti-container');
        if (!container) return;

        const colors = ['#ff1493', '#ff69b4', '#ff8fc7', '#ffb6d9'];
        
        for (let i = 0; i < 50; i++) {
            const confetti = document.createElement('div');
            confetti.style.position = 'fixed';
            confetti.style.width = Math.random() * 10 + 5 + 'px';
            confetti.style.height = confetti.style.width;
            confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.top = '-10px';
            confetti.style.opacity = Math.random() * 0.5 + 0.5;
            confetti.style.borderRadius = '50%';
            confetti.style.pointerEvents = 'none';
            confetti.style.zIndex = '999';
            
            container.appendChild(confetti);
            
            this.animateConfetti(confetti);
        }
    }

    animateConfetti(confetti) {
        const duration = Math.random() * 3 + 2;
        const xVelocity = (Math.random() - 0.5) * 10;
        const yVelocity = Math.random() * 5 + 5;
        const rotation = Math.random() * 720;
        
        let startTime = Date.now();
        
        const animate = () => {
            const elapsed = (Date.now() - startTime) / 1000;
            const progress = elapsed / duration;
            
            if (progress > 1) {
                confetti.remove();
                return;
            }
            
            const top = parseFloat(confetti.style.top) + yVelocity * 0.016;
            const left = parseFloat(confetti.style.left) + xVelocity * 0.016;
            
            confetti.style.top = top + 'px';
            confetti.style.left = left + 'vw';
            confetti.style.opacity = (1 - progress) * 0.8;
            confetti.style.transform = `rotate(${rotation * progress}deg)`;
            
            requestAnimationFrame(animate);
        };
        
        animate();
    }
}

const confetti = new Confetti();

// ===== CELEBRATION MESSAGE =====
function showCelebration(customMessage = null) {
    const messages = [
        '💕 You are amazing!',
        '✨ Keep shining!',
        '🌸 Absolutely beautiful!',
        '💖 Loved so much!',
        '🌹 You deserve everything!',
        '💫 More to discover!',
        '🎀 So glad you\'re here!'
    ];
    
    const message = customMessage || messages[Math.floor(Math.random() * messages.length)];
    
    const popup = document.createElement('div');
    popup.textContent = message;
    popup.style.position = 'fixed';
    popup.style.top = '50%';
    popup.style.left = '50%';
    popup.style.transform = 'translate(-50%, -50%)';
    popup.style.background = 'linear-gradient(135deg, #ff1493 0%, #ff69b4 100%)';
    popup.style.color = 'white';
    popup.style.padding = '2rem 3rem';
    popup.style.borderRadius = '50px';
    popup.style.fontWeight = 'bold';
    popup.style.fontSize = '1.3rem';
    popup.style.zIndex = '10000';
    popup.style.boxShadow = '0 10px 50px rgba(255, 20, 147, 0.4)';
    popup.style.animation = 'popupAnimation 2s ease forwards';
    popup.style.textAlign = 'center';
    popup.style.pointerEvents = 'none';
    
    document.body.appendChild(popup);
    
    setTimeout(() => popup.remove(), 2000);
}

// ===== BACKGROUND MUSIC CONTROL =====
// ===== MEDIA CONTROL =====
function playMedia() {
    const audio = document.getElementById('bgMusic');
    const video = document.getElementById('finalVideo');
    const btn = document.querySelector('.play-media-btn');

    // if video element exists, decide based on its paused state; otherwise fall back to audio
    const isPaused = video ? video.paused : (audio ? audio.paused : true);

    if (isPaused) {
        if (video) {
            video.play().catch(err => console.log('Video playback failed:', err));
        }
        // Only play audio if it exists and we're on Page 2 (not on final page)
        if (audio && currentPage === 2) {
            audio.play().catch(err => console.log('Audio playback failed:', err));
        }
        if (btn) {
            btn.style.background = 'linear-gradient(135deg, #ff69b4 0%, #ffb6d9 100%)';
            btn.textContent = '⏸️ Pause Video ⏸️';
        }
        showCelebration('🎬 Enjoy the video!');
    } else {
        if (video) video.pause();
        if (audio) audio.pause();
        if (btn) {
            btn.style.background = 'linear-gradient(135deg, #ff1493 0%, #ff69b4 100%)';
            btn.textContent = '▶ Play Video ▶';
        }
        showCelebration('Playback paused');
    }
}

function resetMedia() {
    const audio = document.getElementById('bgMusic');
    const video = document.getElementById('finalVideo');
    if (audio) {
        audio.pause();
        audio.currentTime = 0;
    }
    if (video) {
        video.pause();
        video.currentTime = 0;
    }
}

// keep old functions for compatibility but no longer used
function playBackgroundMusic() {
    playMedia();
}

function resetAudio() {
    // deprecated, call resetMedia
    resetMedia();
}

// ===== BUTTON INTERACTIONS =====
document.addEventListener('DOMContentLoaded', function() {
    // Initialize page
    showPage(1);

    // Add ripple effect to buttons
    const buttons = document.querySelectorAll('.next-button, .prev-button, .restart-button');
    
    buttons.forEach(button => {
        button.addEventListener('click', function() {
            createRipple(event, this);
        });
    });
});

function createRipple(event, button) {
    const ripple = document.createElement('span');
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;
    
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    
    button.appendChild(ripple);
    
    setTimeout(() => ripple.remove(), 600);
}

// ===== PARALLAX EFFECT =====
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.stars, .floating-flowers');
    
    parallaxElements.forEach(element => {
        element.style.transform = `translateY(${scrolled * 0.5}px)`;
    });
});

// ===== KEYBOARD NAVIGATION =====
document.addEventListener('keydown', function(e) {
    if (e.key === 'ArrowRight' || e.key === ' ') {
        nextPage();
    } else if (e.key === 'ArrowLeft') {
        prevPage();
    }
});

// ===== EASTER EGG: HEART RAIN =====
let heartRainActive = false;

document.addEventListener('dblclick', function() {
    if (!heartRainActive) {
        heartRainActive = true;
        createHeartRain();
        setTimeout(() => {
            heartRainActive = false;
        }, 3000);
    }
});

function createHeartRain() {
    const container = document.querySelector('.confetti-container');
    if (!container) return;
    
    for (let i = 0; i < 30; i++) {
        const heart = document.createElement('div');
        heart.innerHTML = '❤️';
        heart.style.position = 'fixed';
        heart.style.left = Math.random() * 100 + '%';
        heart.style.top = '-50px';
        heart.style.fontSize = Math.random() * 20 + 20 + 'px';
        heart.style.pointerEvents = 'none';
        heart.style.zIndex = '999';
        heart.style.opacity = '1';
        
        container.appendChild(heart);
        
        let top = -50;
        const speed = Math.random() * 2 + 3;
        const interval = setInterval(() => {
            top += speed;
            heart.style.top = top + 'px';
            heart.style.opacity = Math.max(0, 1 - (top / window.innerHeight));
            
            if (top > window.innerHeight) {
                clearInterval(interval);
                heart.remove();
            }
        }, 30);
    }
}

// ===== POPUP ANIMATION STYLES =====
const style = document.createElement('style');
style.textContent = `
    @keyframes popupAnimation {
        0% {
            opacity: 0;
            transform: translate(-50%, -50%) scale(0.5);
        }
        50% {
            opacity: 1;
            transform: translate(-50%, -50%) scale(1.1);
        }
        100% {
            opacity: 0;
            transform: translate(-50%, -50%) scale(1);
        }
    }

    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }

    @keyframes slideDown {
        from {
            opacity: 0;
            transform: translateY(-30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }

    .next-button span,
    .prev-button span,
    .restart-button span {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.5);
        transform: scale(0);
        animation: ripple 0.6s ease-out;
        pointer-events: none;
    }
    
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ===== CONSOLE MESSAGE =====
console.log('%c🌸 Welcome to the Women\'s Day Wish Website! 🌸', 'color: #ff1493; font-size: 16px; font-weight: bold;');
console.log('%cUse arrow keys or click buttons to navigate through the pages!', 'color: #ff69b4; font-size: 14px;');
console.log('%cDouble-click anywhere to activate heart rain! ❤️', 'color: #ff1493; font-size: 14px;');

