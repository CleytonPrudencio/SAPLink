// ===== NAV SCROLL =====
const nav = document.getElementById('nav');
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
});

// ===== MOBILE MENU =====
navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offset = 80;
            const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
            window.scrollTo({ top, behavior: 'smooth' });
        }
    });
});

// ===== REVEAL ON SCROLL =====
function checkReveal() {
    const reveals = document.querySelectorAll('.reveal:not(.visible)');
    const windowHeight = window.innerHeight;

    reveals.forEach((el, i) => {
        const rect = el.getBoundingClientRect();
        const revealPoint = 50;

        if (rect.top < windowHeight - revealPoint) {
            el.classList.add('visible');
        }
    });
}

// Check on scroll, resize, and initial load
window.addEventListener('scroll', checkReveal, { passive: true });
window.addEventListener('resize', checkReveal);
window.addEventListener('load', checkReveal);
// Also check immediately
checkReveal();

// ===== WAITLIST FORM =====
const form = document.getElementById('waitlistForm');
const successMsg = document.getElementById('waitlistSuccess');

form.addEventListener('submit', function (e) {
    e.preventDefault();

    const formData = new FormData(form);

    fetch(form.action, {
        method: 'POST',
        body: formData,
        headers: { 'Accept': 'application/json' }
    }).then(response => {
        form.style.display = 'none';
        successMsg.style.display = 'block';
    }).catch(() => {
        form.style.display = 'none';
        successMsg.style.display = 'block';
    });
});

// ===== ACTIVE NAV HIGHLIGHT =====
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const top = section.offsetTop - 100;
        if (window.scrollY >= top) {
            current = section.getAttribute('id');
        }
    });

    navLinks.querySelectorAll('a').forEach(link => {
        link.classList.remove('active-link');
        if (link.getAttribute('href') === '#' + current) {
            link.classList.add('active-link');
        }
    });
}, { passive: true });
