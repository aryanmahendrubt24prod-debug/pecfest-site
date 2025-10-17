// js/script.js - CLEANED AND CORRECTED VERSION

// -----------------------------------------------------------------
// 1. ON-SCROLL ANIMATION LOGIC (Intersection Observer)
// -----------------------------------------------------------------

// The Intersection Observer handles all elements with the 'animate-on-scroll' class
document.addEventListener('DOMContentLoaded', () => {
    const observerOptions = {
        root: null, // viewport
        rootMargin: '0px',
        threshold: 0.1 // Trigger when 10% of the element is visible
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // When element enters viewport, add the 'animated' class
                entry.target.classList.add('animated');
                // Stop observing once animated
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Target all elements with the 'animate-on-scroll' class (for sections and event cards)
    document.querySelectorAll('.animate-on-scroll').forEach(element => {
        observer.observe(element);
    });
});


// -----------------------------------------------------------------
// 2. REGISTRATION COUNTDOWN TIMER
// -----------------------------------------------------------------

// -----------------------------------------------------------------
// 2. REGISTRATION COUNTDOWN TIMER
// -----------------------------------------------------------------

function startCountdown() {
    // --- SET YOUR REGISTRATION END DATE HERE (Year, Month Index (0=Jan), Day) ---
    // Change: '2025-03-31T23:59:59'  -->  '2025-11-15T23:59:59'
    const registrationEndDate = new Date('2025-11-15T23:59:59').getTime(); 

    const x = setInterval(function() {
        const now = new Date().getTime();
        const distance = registrationEndDate - now;

        // Time calculations for days, hours, minutes and seconds
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        const countdownElement = document.getElementById('countdown-display');

        if (countdownElement) {
            // Display the result in the format: 00D 00H 00M 00S
            countdownElement.innerHTML = 
                `${String(days).padStart(2, '0')}D ` +
                `${String(hours).padStart(2, '0')}H ` +
                `${String(minutes).padStart(2, '0')}M ` +
                `${String(seconds).padStart(2, '0')}S`;
        }

        // If the countdown is finished
        if (distance < 0) {
            clearInterval(x);
            if (countdownElement) {
                countdownElement.innerHTML = "REGISTRATION CLOSED";
                countdownElement.style.color = 'red';
            }
        }
    }, 1000);
}
// ... (rest of the script.js) ...

// -----------------------------------------------------------------
// 3. LIGHT/DARK THEME TOGGLE
// -----------------------------------------------------------------

function setupThemeToggle() {
    const toggleButton = document.getElementById('theme-toggle');
    const body = document.body;
    const localStorageKey = 'pecfestTheme';

    // 1. Check local storage on load
    const savedTheme = localStorage.getItem(localStorageKey);
    if (savedTheme === 'light') {
        body.classList.add('light-theme');
    }
    
    // 2. Add click listener to button
    if (toggleButton) {
        toggleButton.addEventListener('click', () => {
            const isLight = body.classList.toggle('light-theme');
            
            // 3. Save preference to local storage
            if (isLight) {
                localStorage.setItem(localStorageKey, 'light');
            } else {
                localStorage.setItem(localStorageKey, 'dark');
            }
        });
    }
}


// -----------------------------------------------------------------
// 4. HERO SECTION ANIMATION ACTIVATION (The fix for hidden text)
// -----------------------------------------------------------------

function activateHeroAnimations() {
    // Select all elements with 'animate-in' class in the hero section (H1, P, Button)
    const heroElements = document.querySelectorAll('.hero-section .animate-in');
    
    // Add the final 'active' class to start the transition defined in CSS
    heroElements.forEach(element => {
        // Use a short timeout (10ms) to ensure the CSS delays (delay-1, delay-2, etc.)
        // are recognized by the browser before the final state is applied.
        setTimeout(() => {
            element.classList.add('animate-in-active');
        }, 10); 
    });
}


// -----------------------------------------------------------------
// 5. INITIALIZATION
// -----------------------------------------------------------------
document.addEventListener('DOMContentLoaded', () => {
    // Initialize all dynamic components when the page loads
    startCountdown();
    setupThemeToggle();
    activateHeroAnimations(); // <--- This reveals the text
});