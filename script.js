// Initialize Lucide icons
if (window.lucide) {
    lucide.createIcons();
}

/* ---------------- Navbar scroll state ---------------- */
const navbar = document.getElementById('navbar');
function handleNavbarScroll() {
    if (window.scrollY > 20) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
}
window.addEventListener('scroll', handleNavbarScroll);
handleNavbarScroll();

/* ---------------- Mobile menu toggle ---------------- */
const menuToggle = document.getElementById('menu-toggle');
const mobileDrawer = document.getElementById('mobile-drawer');
const menuIcon = document.getElementById('menu-icon');

function closeDrawer() {
    mobileDrawer.classList.remove('open');
    menuIcon.setAttribute('data-lucide', 'menu');
    if (window.lucide) lucide.createIcons();
}

menuToggle.addEventListener('click', () => {
    const isOpen = mobileDrawer.classList.toggle('open');
    menuIcon.setAttribute('data-lucide', isOpen ? 'x' : 'menu');
    if (window.lucide) lucide.createIcons();
});

document.querySelectorAll('.drawer-link').forEach(link => {
    link.addEventListener('click', closeDrawer);
});

/* ---------------- Active nav link on scroll ---------------- */
const sections = document.querySelectorAll('main section[id]');
const navLinks = document.querySelectorAll('.nav-link, .drawer-link');

const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach(link => {
                link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
            });
        }
    });
}, { rootMargin: '-40% 0px -55% 0px', threshold: 0 });

sections.forEach(section => navObserver.observe(section));

/* ---------------- Reveal on scroll ---------------- */
const revealElements = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });

revealElements.forEach(el => revealObserver.observe(el));

/* ---------------- Back to top ---------------- */
const backToTopBtn = document.getElementById('back-to-top');
if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

/* ---------------- Contact form validation ---------------- */
const contactForm = document.getElementById('contact-form');
const formSuccess = document.getElementById('form-success');
const formFail = document.getElementById('form-fail');

function validateField(input, errorId, validateFn) {
    const errorEl = document.getElementById(errorId);
    const isValid = validateFn(input.value.trim());
    input.classList.toggle('invalid', !isValid);
    if (errorEl) errorEl.classList.toggle('visible', !isValid);
    return isValid;
}

const OWNER_EMAIL = 'niharikagandham23@gmail.com';

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const nameInput = document.getElementById('form-name');
        const emailInput = document.getElementById('form-email');
        const messageInput = document.getElementById('form-message');

        const nameValid = validateField(nameInput, 'name-error', v => v.length > 0);
        const emailValid = validateField(emailInput, 'email-error', v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v));
        const messageValid = validateField(messageInput, 'message-error', v => v.length > 0);

        formSuccess.classList.remove('visible');
        formFail.classList.remove('visible');

        if (nameValid && emailValid && messageValid) {
            const name = nameInput.value.trim();
            const senderEmail = emailInput.value.trim();
            const message = messageInput.value.trim();

            const subject = `Portfolio contact from ${name}`;
            const body = `Name: ${name}\nEmail: ${senderEmail}\n\nMessage:\n${message}`;
            const mailtoUrl = `mailto:${OWNER_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

            window.location.href = mailtoUrl;

            formSuccess.classList.add('visible');
            contactForm.reset();
        } else {
            formFail.classList.add('visible');
        }
    });
}
