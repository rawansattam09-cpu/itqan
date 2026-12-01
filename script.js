document.addEventListener('DOMContentLoaded', () => {
    const htmlElement = document.documentElement;
    const themeToggle = document.getElementById('themeToggle');
    const langToggle = document.getElementById('langToggle');
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-links a');
    const cardLinks = document.querySelectorAll('.card-link');
    const serviceSelect = document.getElementById('serviceType');
    const serviceForm = document.getElementById('serviceForm');
    const formFeedback = document.getElementById('formFeedback');
    const cards3D = document.querySelectorAll('.card-3d');

    const placeholders = {
        ar: {
            clientName: 'أدخل اسمك الكريم',
            clientPhone: '05XXXXXXXX',
            clientLocation: 'مثال: الرياض - حي الياسمين',
            problemDesc: 'اكتب تفاصيل المشكلة أو الموعد المناسب لك...'
        },
        en: {
            clientName: 'Enter your full name',
            clientPhone: '05XXXXXXXX',
            clientLocation: 'Example: Riyadh - Al Yasmin District',
            problemDesc: 'Write issue details or your preferred appointment time...'
        }
    };

    const savedTheme = localStorage.getItem('itqan-theme') || 'dark';
    htmlElement.setAttribute('data-theme', savedTheme);
    themeToggle.textContent = savedTheme === 'dark' ? '☀️' : '🌙';

    themeToggle.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
        htmlElement.setAttribute('data-theme', nextTheme);
        localStorage.setItem('itqan-theme', nextTheme);
        themeToggle.textContent = nextTheme === 'dark' ? '☀️' : '🌙';
    });

    function applyLanguage(lang) {
        htmlElement.setAttribute('lang', lang);
        htmlElement.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
        langToggle.textContent = lang === 'ar' ? 'EN' : 'عربي';

        document.querySelectorAll('[data-ar][data-en]').forEach(el => {
            el.textContent = el.getAttribute(`data-${lang}`);
        });

        Object.keys(placeholders[lang]).forEach(id => {
            const input = document.getElementById(id);
            if (input) {
                input.setAttribute('placeholder', placeholders[lang][id]);
            }
        });

        document.title = lang === 'ar'
            ? 'إتقان | خدمات الصيانة المنزلية المتكاملة'
            : 'Itqan | Integrated Home Maintenance Services';
    }

    const savedLang = localStorage.getItem('itqan-lang') || 'ar';
    applyLanguage(savedLang);

    langToggle.addEventListener('click', () => {
        const currentLang = htmlElement.getAttribute('lang');
        const nextLang = currentLang === 'ar' ? 'en' : 'ar';
        localStorage.setItem('itqan-lang', nextLang);
        applyLanguage(nextLang);
    });

    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('open');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('open');
        });
    });

    cardLinks.forEach(link => {
        link.addEventListener('click', () => {
            const selectedService = link.getAttribute('data-service');
            if (serviceSelect && selectedService) {
                serviceSelect.value = selectedService;
            }
        });
    });

    cards3D.forEach(card => {
        const inner = card.querySelector('.card-inner');
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = ((y - centerY) / centerY) * -7;
            const rotateY = ((x - centerX) / centerX) * 7;

            inner.style.transform = `translateY(-8px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });

        card.addEventListener('mouseleave', () => {
            inner.style.transform = '';
        });
    });

    const revealElements = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12
    });

    revealElements.forEach(el => revealObserver.observe(el));

    if (serviceForm) {
        serviceForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const currentLang = htmlElement.getAttribute('lang');
            const clientName = document.getElementById('clientName').value.trim();

            formFeedback.textContent = currentLang === 'ar'
                ? `شكراً لك يا ${clientName}، تم استلام طلبك بنجاح وسيتواصل معك فريق إتقان قريباً.`
                : `Thank you ${clientName}, your request has been received and the Itqan team will contact you shortly.`;

            serviceForm.reset();

            setTimeout(() => {
                formFeedback.textContent = '';
            }, 6000);
        });
    }
});