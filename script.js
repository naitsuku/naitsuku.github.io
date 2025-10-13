// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add active state to navigation based on scroll position
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-links a');

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 100) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// Add fade-in animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('.blog-card, .contact-card, .project-featured').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Language Toggle Functionality
let currentLang = 'ja'; // Default language

// Detect browser language on page load
function detectBrowserLanguage() {
    const browserLang = navigator.language || navigator.userLanguage;
    // Check if browser language is Japanese
    if (browserLang.startsWith('ja')) {
        return 'ja';
    }
    return 'en';
}

// Initialize language based on browser settings or localStorage
function initLanguage() {
    const savedLang = localStorage.getItem('preferredLanguage');
    if (savedLang) {
        currentLang = savedLang;
    } else {
        currentLang = detectBrowserLanguage();
        localStorage.setItem('preferredLanguage', currentLang);
    }
    updateLanguage(currentLang);
    updateToggleButton(currentLang);
}

// Update all text elements based on language
function updateLanguage(lang) {
    const elements = document.querySelectorAll('[data-en][data-ja]');

    elements.forEach(element => {
        const enText = element.getAttribute('data-en');
        const jaText = element.getAttribute('data-ja');

        if (lang === 'en' && enText) {
            element.textContent = enText;
        } else if (lang === 'ja' && jaText) {
            element.textContent = jaText;
        }
    });

    // Update HTML lang attribute
    document.documentElement.lang = lang;
}

// Update toggle button active state
function updateToggleButton(lang) {
    const jaOption = document.querySelector('.lang-option[data-lang="ja"]');
    const enOption = document.querySelector('.lang-option[data-lang="en"]');

    if (lang === 'ja') {
        jaOption.classList.add('active');
        enOption.classList.remove('active');
    } else {
        enOption.classList.add('active');
        jaOption.classList.remove('active');
    }
}

// Toggle language when button is clicked
document.getElementById('lang-toggle').addEventListener('click', () => {
    currentLang = currentLang === 'ja' ? 'en' : 'ja';
    updateLanguage(currentLang);
    updateToggleButton(currentLang);
    localStorage.setItem('preferredLanguage', currentLang);
});

// Allow clicking individual language options
document.querySelectorAll('.lang-option').forEach(option => {
    option.addEventListener('click', (e) => {
        e.stopPropagation();
        const lang = e.target.getAttribute('data-lang');
        if (lang !== currentLang) {
            currentLang = lang;
            updateLanguage(currentLang);
            updateToggleButton(currentLang);
            localStorage.setItem('preferredLanguage', currentLang);
        }
    });
});

// Initialize language on page load
initLanguage();