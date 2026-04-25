const translations = {
    vi: {
        nav_install: "Cài đặt",
        nav_update: "Cập nhật",
        hero_title: "Thiết lập hệ thống chuyên nghiệp",
        hero_subtitle: "Khởi tạo trải nghiệm CP Wiki hoàn hảo với các bước hướng dẫn chuẩn xác.",
        sidebar_label: "Mục lục",
        footer_text: "Tài liệu kỹ thuật chính thức.",
        loading: "Đang xử lý dữ liệu...",
        error: "Lỗi: Không thể kết nối với nội dung."
    },
    en: {
        nav_install: "Install",
        nav_update: "Update",
        hero_title: "Professional System Setup",
        hero_subtitle: "Initialize a perfect CP Wiki experience with precise step-by-step guidance.",
        sidebar_label: "On this page",
        footer_text: "Official technical documentation.",
        loading: "Processing data...",
        error: "Error: Could not connect to content."
    }
};

document.addEventListener('DOMContentLoaded', async () => {
    const contentElement = document.getElementById('markdown-body');
    const tocElement = document.getElementById('table-of-contents');
    const navbar = document.querySelector('.navbar');
    const progressBar = document.getElementById('scroll-progress');
    const btnVi = document.getElementById('btn-vi');
    const btnEn = document.getElementById('btn-en');
    const langBg = document.querySelector('.lang-bg');

    let currentLang = localStorage.getItem('preferred-lang') || 'vi';

    // Initialize UI
    updateUI(currentLang);
    loadContent(currentLang);

    // Dynamic Navbar & Scroll Progress
    window.addEventListener('scroll', () => {
        const winScroll = window.scrollY;
        
        // Navbar styling
        if (winScroll > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Progress bar
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        if(progressBar) progressBar.style.width = scrolled + "%";
    });

    // Smooth Language Switching with Spring Animation
    btnVi.addEventListener('click', () => switchLanguage('vi'));
    btnEn.addEventListener('click', () => switchLanguage('en'));

    async function switchLanguage(lang) {
        if (currentLang === lang) return;
        currentLang = lang;
        localStorage.setItem('preferred-lang', lang);
        
        updateUI(lang);
        await loadContent(lang);
    }

    function updateUI(lang) {
        const btn = document.getElementById(`btn-${lang}`);
        if(langBg) langBg.style.left = btn.offsetLeft + 'px';
        
        document.querySelectorAll('.lang-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (translations[lang][key]) {
                el.textContent = translations[lang][key];
            }
        });
    }

    async function loadContent(lang) {
        contentElement.classList.remove('reveal');
        contentElement.innerHTML = `
            <div class="loading-container">
                <div class="apple-spinner"></div>
                <span style="margin-top: 20px; font-weight: 500; color: #86868b;">${translations[lang].loading}</span>
            </div>
        `;
        tocElement.innerHTML = '';

        try {
            const response = await fetch(`content_${lang}.md`);
            if (!response.ok) throw new Error('Failed to load content');
            const markdown = await response.text();

            marked.setOptions({
                highlight: function (code, lang) {
                    if (lang && hljs.getLanguage(lang)) {
                        return hljs.highlight(code, { language: lang }).value;
                    }
                    return hljs.highlightAuto(code).value;
                },
                breaks: true,
                gfm: true
            });

            let htmlContent = marked.parse(markdown);
            const tempDiv = document.createElement('div');
            tempDiv.innerHTML = htmlContent;
            
            // Remove the first H1 if present
            const firstH1 = tempDiv.querySelector('h1');
            if (firstH1) firstH1.remove();
            
            contentElement.innerHTML = tempDiv.innerHTML;

            generateTOC();
            hljs.highlightAll();

            // Re-trigger reveal animation
            setTimeout(() => contentElement.classList.add('reveal'), 50);

        } catch (error) {
            contentElement.innerHTML = `<div class="error">${translations[lang].error}</div>`;
            console.error(error);
        }
    }

    function generateTOC() {
        const headers = contentElement.querySelectorAll('h2, h3');
        headers.forEach((header) => {
            const id = header.textContent.toLowerCase()
                .replace(/[^\w\s-]/g, '')
                .replace(/\s+/g, '-');
            header.id = id;

            const li = document.createElement('li');
            const a = document.createElement('a');
            a.href = `#${id}`;
            a.textContent = header.textContent;
            if (header.tagName === 'H3') a.style.paddingLeft = '32px';
            
            li.appendChild(a);
            tocElement.appendChild(li);
        });

        window.removeEventListener('scroll', handleScroll);
        window.addEventListener('scroll', handleScroll);
    }

    function handleScroll() {
        const headers = contentElement.querySelectorAll('h2, h3');
        let current = '';
        headers.forEach(header => {
            if (window.scrollY >= header.offsetTop - 150) {
                current = header.getAttribute('id');
            }
        });

        tocElement.querySelectorAll('a').forEach(a => {
            a.classList.remove('active');
            if (a.getAttribute('href') === `#${current}`) {
                a.classList.add('active');
            }
        });
    }

    // Add Hover Magnetic Effect to Logo
    const logo = document.querySelector('.logo');
    logo.addEventListener('mousemove', (e) => {
        const rect = logo.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        logo.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
    });
    logo.addEventListener('mouseleave', () => {
        logo.style.transform = `translate(0, 0)`;
    });
});
