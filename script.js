// Render projects from projects.js
function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

// 日本語・英語の両方を data-ja / data-en に入れる (表示の切り替えは updateLanguage が行う)
function i18n(tag, obj, className = '') {
    const cls = className ? ` class="${className}"` : '';
    return `<${tag}${cls} data-ja="${escapeHtml(obj.ja)}" data-en="${escapeHtml(obj.en)}">${escapeHtml(obj.ja)}</${tag}>`;
}

function projectCard(p, variant) {
    const image = p.image
        ? `<img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.title.en)}" loading="lazy" class="${p.imageFit === 'contain' ? 'fit-contain' : ''}">`
        : `<div class="project-placeholder">${escapeHtml(p.title.en.split(' - ')[0])}</div>`;
    const tags = (p.tags || []).map(t => `<li>${escapeHtml(t)}</li>`).join('');
    const links = (p.links || []).map(l =>
        `<a href="${escapeHtml(l.url)}" target="_blank" rel="noopener" class="btn btn-small${l.primary ? '' : ' btn-outline'}" data-ja="${escapeHtml(l.label.ja)}" data-en="${escapeHtml(l.label.en)}">${escapeHtml(l.label.ja)}</a>`
    ).join('');
    return `
        <article class="project-card ${variant}" data-category="${p.category}">
            <div class="project-card-image">${image}</div>
            <div class="project-card-body">
                ${i18n('p', p.date, 'project-date')}
                ${i18n('h3', p.title, 'project-title')}
                ${i18n('p', p.summary, 'project-summary')}
                <ul class="tag-list">${tags}</ul>
                <div class="project-links">${links}</div>
            </div>
        </article>`;
}

function renderProjects() {
    const projects = window.PROJECTS || [];
    document.getElementById('recent-grid').innerHTML =
        projects.filter(p => p.recent).map(p => projectCard(p, 'recent')).join('');
    document.getElementById('project-grid').innerHTML =
        projects.map(p => projectCard(p, 'compact')).join('');
}

renderProjects();

// Category filter
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.toggle('active', b === btn));
        const filter = btn.dataset.filter;
        document.querySelectorAll('#project-grid .project-card').forEach(card => {
            card.hidden = filter !== 'all' && card.dataset.category !== filter;
        });
    });
});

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
document.querySelectorAll('.blog-card, .contact-card, .project-card').forEach(el => {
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