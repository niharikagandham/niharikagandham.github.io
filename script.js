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

/* Web3Forms access key (safe to be public; it only lets the form send to your email) */
const WEB3FORMS_KEY = '518dfac2-8a2b-4795-99b0-56b6b900aad0';

if (contactForm) {
    const submitBtn = document.getElementById('submit-btn');
    const submitLabel = submitBtn ? submitBtn.querySelector('span') : null;

    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const nameInput = document.getElementById('form-name');
        const emailInput = document.getElementById('form-email');
        const messageInput = document.getElementById('form-message');
        const botcheck = document.getElementById('form-botcheck');

        const nameValid = validateField(nameInput, 'name-error', v => v.length > 0);
        const emailValid = validateField(emailInput, 'email-error', v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v));
        const messageValid = validateField(messageInput, 'message-error', v => v.length > 0);

        formSuccess.classList.remove('visible');
        formFail.classList.remove('visible');

        if (!(nameValid && emailValid && messageValid)) {
            formFail.classList.add('visible');
            return;
        }

        const name = nameInput.value.trim();
        const payload = {
            access_key: WEB3FORMS_KEY,
            subject: `Portfolio contact from ${name}`,
            from_name: 'Portfolio Website',
            name: name,
            email: emailInput.value.trim(),
            message: messageInput.value.trim(),
            botcheck: botcheck ? botcheck.checked : false
        };

        if (submitBtn) submitBtn.disabled = true;
        if (submitLabel) submitLabel.textContent = 'Sending...';

        try {
            const res = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
                body: JSON.stringify(payload)
            });
            const data = await res.json();
            if (res.ok && data.success) {
                formSuccess.classList.add('visible');
                contactForm.reset();
            } else {
                formFail.classList.add('visible');
            }
        } catch (err) {
            formFail.classList.add('visible');
        } finally {
            if (submitBtn) submitBtn.disabled = false;
            if (submitLabel) submitLabel.textContent = 'Send Message';
        }
    });
}
