
let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

menuIcon.onclick = () => {
    menuIcon.classList.toggle('fa-bars');
    menuIcon.classList.toggle('fa-xmark');
    navbar.classList.toggle('active');
};

// Function to Initialize all scripts (runs on first load and after every page transition)
function initScripts() {
    // 1. Navigation Logic
    let menuIcon = document.querySelector('#menu-icon');
    let navbar = document.querySelector('.navbar');

    if (menuIcon && navbar) {
        // Remove old event listeners by replacing clone
        let newMenuIcon = menuIcon.cloneNode(true);
        menuIcon.parentNode.replaceChild(newMenuIcon, menuIcon);
        
        newMenuIcon.onclick = () => {
            newMenuIcon.classList.toggle('fa-xmark');
            navbar.classList.toggle('active');
        };
    }

    // Active link based on URL
    let currentPath = window.location.pathname.split("/").pop();
    if (currentPath === "") currentPath = "index.html";

    let navLinks = document.querySelectorAll('.navbar a');
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === currentPath) {
            link.classList.add('active');
        }
    });

    // Remove navbar on click (for mobile)
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            let icon = document.querySelector('#menu-icon');
            if(icon) icon.classList.remove('fa-xmark');
            if(navbar) navbar.classList.remove('active');
        });
    });

    // 2. Typed.js
    if (document.querySelector('.multiple-text')) {
        new Typed('.multiple-text', {
            strings: ['Front-End Developer', 'Kompüter Mühəndisi Tələbəsi', 'İT Təlimçi', 'Startapçı', 'Aqrar İnnovator'],
            typeSpeed: 70,
            backSpeed: 70,
            backDelay: 1000,
            loop: true
        });
    }

    // 3. Vanilla Tilt (3D Hover Effect on Cards and Footer)
    if (document.querySelectorAll('.projects-box').length > 0) {
        VanillaTilt.init(document.querySelectorAll(".projects-box"), {
            max: 15,
            speed: 400,
            glare: true,
            "max-glare": 0.2,
        });
    }
    
    if (document.querySelectorAll('.social-3d').length > 0) {
        VanillaTilt.init(document.querySelectorAll(".social-3d"), {
            max: 30,
            speed: 300,
            glare: true,
            "max-glare": 0.4,
            scale: 1.1
        });
    }
}

// 4. Particles.js (Spider Web) - Only run once globally
function initParticles() {
    if(document.getElementById('particles-js')) {
        particlesJS("particles-js", {
            "particles": {
                "number": { "value": 80, "density": { "enable": true, "value_area": 800 } },
                "color": { "value": "#00ff88" },
                "shape": { "type": "circle" },
                "opacity": { "value": 0.5, "random": false },
                "size": { "value": 3, "random": true },
                "line_linked": {
                    "enable": true,
                    "distance": 150,
                    "color": "#00ff88",
                    "opacity": 0.4,
                    "width": 1
                },
                "move": {
                    "enable": true,
                    "speed": 2,
                    "direction": "none",
                    "random": false,
                    "straight": false,
                    "out_mode": "out",
                    "bounce": false,
                    "attract": { "enable": false, "rotateX": 600, "rotateY": 1200 }
                }
            },
            "interactivity": {
                "detect_on": "canvas",
                "events": {
                    "onhover": { "enable": true, "mode": "grab" },
                    "onclick": { "enable": true, "mode": "push" },
                    "resize": true
                },
                "modes": {
                    "grab": { "distance": 200, "line_linked": { "opacity": 1 } },
                    "push": { "particles_nb": 4 }
                }
            },
            "retina_detect": true
        });
    }
}

// Sticky navbar on scroll
window.addEventListener('scroll', () => {
    let header = document.querySelector('header');
    if(header) {
        header.classList.toggle('sticky', window.scrollY > 100);
    }
});

// Run initially
initParticles();
initScripts();



// Active Link Scroll Spy
let sections = document.querySelectorAll('section');
let navLinks = document.querySelectorAll('header nav a');




// ----------------------------------------------------
// Custom Cursor Logic
// ----------------------------------------------------
const cursor = document.querySelector('.cursor');
const cursorGlow = document.querySelector('.cursor-glow');

document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
    
    // Slight delay for the glow for a fluid trailing effect
    setTimeout(() => {
        cursorGlow.style.left = e.clientX + 'px';
        cursorGlow.style.top = e.clientY + 'px';
    }, 50);
});

// Expand cursor on clickable elements
document.querySelectorAll('a, button, .btn, .bento-box, .bio-card, .projects-box').forEach(el => {
    el.addEventListener('mouseenter', () => cursor.classList.add('expand'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('expand'));
});

// Hide cursor when leaving window
document.addEventListener('mouseleave', () => {
    cursor.style.display = 'none';
    cursorGlow.style.display = 'none';
});
document.addEventListener('mouseenter', () => {
    cursor.style.display = 'block';
    cursorGlow.style.display = 'block';
});

// ----------------------------------------------------
// ScrollReveal Animations (The WOW Factor)
// ----------------------------------------------------
ScrollReveal({
    reset: false, // set to true if you want animations to repeat on scroll up
    distance: '40px',
    duration: 800,
    delay: 0
});

// Reveal from top
ScrollReveal().reveal('.heading, .home-content h3, .home-content h1', { origin: 'top' });

// Reveal from bottom
ScrollReveal().reveal('.home-img, .bento-grid, .bio-container, .timeline, .projects-container, .contact-container form', { origin: 'bottom' });

// Reveal from left
ScrollReveal().reveal('.home-content p, .social-media', { origin: 'left' });

// Staggered reveal for bio cards and projects boxes
ScrollReveal().reveal('.bio-card, .projects-box', { interval: 100 });


window.addEventListener('scroll', () => {
    // Active Link Scroll Spy
    let sections = document.querySelectorAll('section');
    let navLinks = document.querySelectorAll('header nav a');
    
    sections.forEach(sec => {
        let top = window.scrollY;
        let offset = sec.offsetTop - 150;
        let height = sec.offsetHeight;
        let id = sec.getAttribute('id');

        if (top >= offset && top < offset + height) {
            navLinks.forEach(links => {
                links.classList.remove('active');
                let link = document.querySelector('header nav a[href*=' + id + ']');
                if (link) {
                    link.classList.add('active');
                }
            });
        }
    });

    // Sticky navbar
    let header = document.querySelector('header');
    if (header) {
        header.classList.toggle('sticky', window.scrollY > 100);
    }
    
    // Close menu icon on scroll
    let menuIcon = document.querySelector('#menu-icon');
    let navbar = document.querySelector('.navbar');
    if (menuIcon && navbar) {
        menuIcon.classList.remove('bx-x');
        navbar.classList.remove('active');
    }
});


// ----------------------------------------------------
// YouTube Hover Video Functions (About Section)
// ----------------------------------------------------
function hoverVideo() {
    let banner = document.getElementById('bannerImage');
    let yt = document.getElementById('ytplayer');
    if (banner && yt) {
        banner.style.opacity = '0';
        if (yt.src === 'about:blank' || yt.src === '' || yt.src === window.location.href) {
            yt.src = 'https://www.youtube-nocookie.com/embed/6d6EbjHylak?autoplay=1&mute=1&start=854&controls=0&modestbranding=1&rel=0&origin=https://example.com';
        }
    }
}

function unhoverVideo() {
    let banner = document.getElementById('bannerImage');
    let yt = document.getElementById('ytplayer');
    if (banner && yt) {
        banner.style.opacity = '1';
        yt.src = 'about:blank'; 
    }
}


// ----------------------------------------------------
// AI Assistant Premium Modal
// ----------------------------------------------------
function openAIAssistant() {
    Swal.fire({
        html: `
            <style>
                @keyframes floatRobot {
                    0% { transform: translateY(0px) rotate(0deg); filter: drop-shadow(0 0 15px rgba(0,255,136,0.5)); }
                    50% { transform: translateY(-15px) rotate(5deg); filter: drop-shadow(0 20px 25px rgba(0,255,136,0.8)); }
                    100% { transform: translateY(0px) rotate(0deg); filter: drop-shadow(0 0 15px rgba(0,255,136,0.5)); }
                }
                @keyframes pulseLine {
                    0% { width: 30px; opacity: 0.5; box-shadow: 0 0 5px var(--main-color); }
                    50% { width: 80px; opacity: 1; box-shadow: 0 0 20px var(--main-color), 0 0 40px var(--secondary-color); }
                    100% { width: 30px; opacity: 0.5; box-shadow: 0 0 5px var(--main-color); }
                }
                .robot-icon-3d {
                    font-size: 6rem; 
                    color: var(--main-color); 
                    margin-bottom: 2rem; 
                    animation: floatRobot 3s ease-in-out infinite;
                    display: inline-block;
                    perspective: 1000px;
                    transform-style: preserve-3d;
                }
                .pulse-separator {
                    height: 4px; 
                    background: var(--main-color); 
                    margin: 0 auto 2.5rem; 
                    border-radius: 2px; 
                    animation: pulseLine 2s infinite;
                }
            </style>
            <div style="padding: 2rem 1rem; perspective: 1000px;">
                <i class="fa-solid fa-robot robot-icon-3d"></i>
                <h2 style="font-family: 'Space Grotesk', sans-serif; font-size: 2.8rem; color: #fff; margin-bottom: 1.5rem; letter-spacing: 1px; transform: translateZ(30px);">Süni İntellekt Asistenti</h2>
                <div class="pulse-separator"></div>
                <p style="font-size: 1.6rem; color: #cbd5e1; line-height: 1.8; transform: translateZ(20px);">
                    Tezliklə mənim <strong style="color: var(--main-color);">Şəxsi Süni İntellekt Asistentim</strong> fəaliyyətə başlayacaq!
                </p>
                <p style="font-size: 1.5rem; color: #94a3b8; line-height: 1.8; margin-top: 1.5rem; transform: translateZ(10px);">
                    Bu xüsusi köməkçi sayta daxil olan qonaqların suallarını cavablayacaq və mənim bütün layihələrim barədə sizə ən interaktiv formada məlumat verəcək.
                </p>
            </div>
        `,
        background: 'linear-gradient(135deg, rgba(15, 23, 42, 0.95), rgba(3, 5, 10, 0.98))',
        backdrop: 'rgba(0,0,0,0.85) blur(10px)',
        showConfirmButton: true,
        confirmButtonText: 'Səbirsizliklə Gözləyirəm!',
        confirmButtonColor: 'rgba(0, 255, 136, 0.1)',
        customClass: {
            popup: 'premium-modal',
            confirmButton: 'premium-modal-btn'
        },
        buttonsStyling: false,
        
        showClass: {
            popup: `
              animate__animated
              animate__zoomInUp
              animate__faster
            `
        },
        hideClass: {
            popup: `
              animate__animated
              animate__zoomOutDown
              animate__faster
            `
        },
        didOpen: (popup) => {
            // Apply Vanilla Tilt to the SweetAlert modal popup!
            VanillaTilt.init(popup, {
                max: 15,
                speed: 400,
                glare: true,
                "max-glare": 0.3,
                scale: 1.05
            });
        }
    });
}
// ----------------------------------------------------
// Anti-Inspect / Security Measures
// ----------------------------------------------------
// Disable Right Click
document.addEventListener('contextmenu', function (e) {
    e.preventDefault();
});

// Disable Keyboard Shortcuts (F12, Ctrl+Shift+I, Ctrl+Shift+J, Ctrl+U)
document.onkeydown = function (e) {
    if (e.keyCode == 123) { // F12
        return false;
    }
    if (e.ctrlKey && e.shiftKey && e.keyCode == 'I'.charCodeAt(0)) { // Ctrl+Shift+I
        return false;
    }
    if (e.ctrlKey && e.shiftKey && e.keyCode == 'C'.charCodeAt(0)) { // Ctrl+Shift+C
        return false;
    }
    if (e.ctrlKey && e.shiftKey && e.keyCode == 'J'.charCodeAt(0)) { // Ctrl+Shift+J
        return false;
    }
    if (e.ctrlKey && e.keyCode == 'U'.charCodeAt(0)) { // Ctrl+U
        return false;
    }
};

// Advanced DevTools Block (Freezes DevTools if someone forces it open)
setInterval(function() {
    (function() {
        return false;
    }
    ['constructor']('debugger')
    ());
}, 50);

// Disable Text Selection (Optional but good for protection)
document.onselectstart = function() {
    return false;
};


// ----------------------------------------------------
// Number Counter Animation
// ----------------------------------------------------
const counters = document.querySelectorAll('.counter');
const speed = 200; // lower is slower

const counterObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const counter = entry.target;
            const target = +counter.getAttribute('data-target');
            
            const updateCount = () => {
                const count = +counter.innerText;
                const inc = target / speed;
                
                if (count < target) {
                    counter.innerText = Math.ceil(count + inc);
                    setTimeout(updateCount, 50); // ms delay
                } else {
                    counter.innerText = target;
                }
            };
            
            updateCount();
            observer.unobserve(counter); // only animate once
        }
    });
}, { threshold: 0.5 });

counters.forEach(counter => {
    counterObserver.observe(counter);
});


// ----------------------------------------------------
// Contact Form Validation
// ----------------------------------------------------
function submitContactForm(event) {
    event.preventDefault();
    
    let name = document.getElementById('contactName').value.trim();
    let email = document.getElementById('contactEmail').value.trim();
    let subject = document.getElementById('contactSubject').value.trim();
    let message = document.getElementById('contactMessage').value.trim();
    
    if (!name || !email || !subject || !message) {
        Swal.fire({
            title: 'Diqqət!',
            text: 'Zəhmət olmasa, bütün xanaları doldurun.',
            icon: 'warning',
            background: 'linear-gradient(145deg, rgba(30, 20, 20, 0.95), rgba(20, 5, 5, 0.98))',
            color: '#fff',
            confirmButtonColor: '#ff007f',
            confirmButtonText: 'Tamam',
            
            customClass: {
                popup: 'premium-modal',
                confirmButton: 'premium-modal-btn'
            },
            buttonsStyling: false
        });
        return;
    }
    
    Swal.fire({
        title: 'Təşəkkürlər!',
        text: 'Mesajınız uğurla göndərildi.',
        icon: 'success',
        background: 'linear-gradient(145deg, rgba(15, 30, 20, 0.95), rgba(5, 20, 10, 0.98))',
        color: '#fff',
        confirmButtonColor: '#00ff88',
        confirmButtonText: 'Əla',
        
        customClass: {
            popup: 'premium-modal',
            confirmButton: 'premium-modal-btn'
        },
        buttonsStyling: false
    });
    
    document.getElementById('contactForm').reset();
}
