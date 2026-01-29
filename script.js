// ========================================
// Custom Cursor
// ========================================
const cursor = document.getElementById('customCursor');
let mouseX = 0;
let mouseY = 0;
let cursorX = 0;
let cursorY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

function animateCursor() {
    const speed = 0.2;
    cursorX += (mouseX - cursorX) * speed;
    cursorY += (mouseY - cursorY) * speed;

    cursor.style.left = cursorX + 'px';
    cursor.style.top = cursorY + 'px';

    requestAnimationFrame(animateCursor);
}

animateCursor();

// Add hover effect to interactive elements
const interactiveElements = document.querySelectorAll('a, button, .product-card');
interactiveElements.forEach(el => {
    el.addEventListener('mouseenter', () => {
        cursor.classList.add('hover');
    });
    el.addEventListener('mouseleave', () => {
        cursor.classList.remove('hover');
    });
});

// ========================================
// Theme Toggle
// ========================================
const themeToggle = document.getElementById('themeToggle');
const html = document.documentElement;

// Check for saved theme preference or default to 'light'
const currentTheme = localStorage.getItem('theme') || 'light';
document.body.setAttribute('data-theme', currentTheme);

themeToggle.addEventListener('click', () => {
    const theme = document.body.getAttribute('data-theme');
    const newTheme = theme === 'light' ? 'dark' : 'light';

    document.body.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);

    // Animate theme toggle button
    anime({
        targets: themeToggle,
        rotate: '+=360',
        duration: 500,
        easing: 'easeInOutQuad'
    });
});

// ========================================
// Hero Section Animations
// ========================================
window.addEventListener('load', () => {
    // Animate hero title lines with stagger
    anime({
        targets: '.hero-line',
        translateY: [50, 0],
        opacity: [0, 1],
        duration: 1200,
        delay: anime.stagger(200),
        easing: 'easeOutExpo'
    });

    // Animate hero subtitle
    anime({
        targets: '.hero-subtitle',
        translateY: [30, 0],
        opacity: [0, 1],
        duration: 1000,
        delay: 600,
        easing: 'easeOutExpo'
    });

    // Animate CTA button
    anime({
        targets: '.hero .cta-button',
        scale: [0, 1],
        opacity: [0, 1],
        duration: 800,
        delay: 1000,
        easing: 'easeOutElastic(1, .8)'
    });

    // Animate scroll indicator
    anime({
        targets: '.scroll-indicator',
        translateY: [30, 0],
        opacity: [0, 1],
        duration: 1000,
        delay: 1200,
        easing: 'easeOutExpo'
    });
});

// ========================================
// Product Showcase Animations
// ========================================
const observerOptions = {
    threshold: 0.2,
    rootMargin: '0px 0px -100px 0px'
};

const showcaseObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const items = entry.target.querySelectorAll('.masonry-item');

            anime({
                targets: items,
                translateY: [50, 0],
                opacity: [0, 1],
                duration: 800,
                delay: anime.stagger(100),
                easing: 'easeOutExpo'
            });

            showcaseObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

const showcaseSection = document.querySelector('.masonry-grid');
if (showcaseSection) {
    showcaseObserver.observe(showcaseSection);
}

// Floating animation for product cards
const productCards = document.querySelectorAll('.product-card');
productCards.forEach((card, index) => {
    // Add subtle floating animation
    anime({
        targets: card,
        translateY: [0, -10, 0],
        duration: 3000 + (index * 200),
        loop: true,
        easing: 'easeInOutSine',
        delay: index * 300
    });
});

// Product card hover transformation
productCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        anime({
            targets: card,
            scale: 1.05,
            duration: 300,
            easing: 'easeOutQuad'
        });
    });

    card.addEventListener('mouseleave', () => {
        anime({
            targets: card,
            scale: 1,
            duration: 300,
            easing: 'easeOutQuad'
        });
    });
});

// ========================================
// Process Section Animations
// ========================================
const processObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const steps = entry.target.querySelectorAll('.process-step');

            anime({
                targets: steps,
                translateY: [80, 0],
                opacity: [0, 1],
                duration: 1000,
                delay: anime.stagger(300),
                easing: 'easeOutExpo'
            });

            // Animate process icons with rotation
            anime({
                targets: '.process-icon',
                rotate: [0, 360],
                duration: 1500,
                delay: anime.stagger(300, { start: 500 }),
                easing: 'easeOutExpo'
            });

            processObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

const processSection = document.querySelector('.process-flow');
if (processSection) {
    processObserver.observe(processSection);
}

// ========================================
// Custom Orders Section Animations
// ========================================
const customObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // Animate visual
            anime({
                targets: '.custom-visual',
                translateX: [-100, 0],
                opacity: [0, 1],
                duration: 1000,
                easing: 'easeOutExpo'
            });

            // Animate content
            anime({
                targets: '.custom-info .section-title',
                translateX: [100, 0],
                opacity: [0, 1],
                duration: 1000,
                easing: 'easeOutExpo'
            });

            anime({
                targets: '.custom-description',
                translateY: [30, 0],
                opacity: [0, 1],
                duration: 800,
                delay: 300,
                easing: 'easeOutExpo'
            });

            // Animate features list with stagger
            anime({
                targets: '.custom-features li',
                translateX: [50, 0],
                opacity: [0, 1],
                duration: 600,
                delay: anime.stagger(100, { start: 500 }),
                easing: 'easeOutExpo'
            });

            // Animate CTA button
            anime({
                targets: '.custom-info .cta-button',
                scale: [0, 1],
                opacity: [0, 1],
                duration: 600,
                delay: 1000,
                easing: 'easeOutElastic(1, .8)'
            });

            customObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

const customSection = document.querySelector('.custom-content');
if (customSection) {
    customObserver.observe(customSection);
}

// ========================================
// Instagram Section Animations
// ========================================
const instagramObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const items = entry.target.querySelectorAll('.instagram-item');

            anime({
                targets: items,
                scale: [0, 1],
                opacity: [0, 1],
                duration: 600,
                delay: anime.stagger(80),
                easing: 'easeOutElastic(1, .8)'
            });

            instagramObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

const instagramGrid = document.querySelector('.instagram-grid');
if (instagramGrid) {
    instagramObserver.observe(instagramGrid);
}

// ========================================
// Button Click Animations
// ========================================
const buttons = document.querySelectorAll('.cta-button, .product-btn');
buttons.forEach(button => {
    button.addEventListener('click', function (e) {
        // Create ripple effect
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;

        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');

        this.appendChild(ripple);

        // Animate button press
        anime({
            targets: this,
            scale: [1, 0.95, 1],
            duration: 400,
            easing: 'easeOutElastic(1, .6)'
        });

        setTimeout(() => ripple.remove(), 600);
    });
});

// Add ripple CSS dynamically
const style = document.createElement('style');
style.textContent = `
    .cta-button, .product-btn {
        position: relative;
        overflow: hidden;
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.6);
        transform: scale(0);
        animation: ripple-animation 0.6s ease-out;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ========================================
// Smooth Scroll for Navigation Links
// ========================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));

        if (target) {
            const offsetTop = target.offsetTop - 80; // Account for fixed navbar

            anime({
                targets: 'html, body',
                scrollTop: offsetTop,
                duration: 1000,
                easing: 'easeInOutQuad'
            });
        }
    });
});

// ========================================
// Navbar Scroll Effect
// ========================================
let lastScroll = 0;
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 100) {
        navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.08)';
    }

    lastScroll = currentScroll;
});

// ========================================
// CTA Button Actions
// ========================================
const ctaButton = document.getElementById('ctaButton');
const customOrderBtn = document.getElementById('customOrderBtn');

ctaButton.addEventListener('click', () => {
    // Scroll to showcase section
    const showcase = document.getElementById('showcase');
    const offsetTop = showcase.offsetTop - 80;

    anime({
        targets: 'html, body',
        scrollTop: offsetTop,
        duration: 1000,
        easing: 'easeInOutQuad'
    });
});

customOrderBtn.addEventListener('click', () => {
    // In a real implementation, this would open a contact form or WhatsApp
    window.open('https://wa.me/573001234567?text=Hola!%20Me%20gustaría%20solicitar%20una%20cotización%20para%20un%20proyecto%20personalizado', '_blank');
});

// ========================================
// Product Button Actions
// ========================================
const productButtons = document.querySelectorAll('.product-btn');
productButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.stopPropagation();
        // In a real implementation, this would open a product detail modal
        alert('¡Próximamente! Esta funcionalidad abrirá los detalles del producto.');
    });
});

// ========================================
// Performance Optimization
// ========================================
// Lazy load images
const images = document.querySelectorAll('img');
const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.src; // Trigger load
            imageObserver.unobserve(img);
        }
    });
});

images.forEach(img => imageObserver.observe(img));

// ========================================
// Console Easter Egg
// ========================================
console.log('%c¡Hola, creativo! 🎨', 'font-size: 20px; font-weight: bold; color: #FF0080;');
console.log('%c¿Te gusta lo que ves? Contáctanos para tu próximo proyecto personalizado!', 'font-size: 14px; color: #00F0FF;');
console.log('%cAmelia\'s Sublimation - Tus ideas, impresas en la realidad ✨', 'font-size: 12px; color: #FF6B00;');
