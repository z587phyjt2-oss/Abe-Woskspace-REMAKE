// Ocultar el loader rápido
window.addEventListener('load', () => {
    const loader = document.getElementById('loader-wrapper');
    if (loader) {
        setTimeout(() => {
            loader.style.display = 'none';
        }, 600);
    }
});

document.addEventListener('DOMContentLoaded', () => {
    const links = document.querySelectorAll('a[href]');
    const mainContent = document.getElementById('main-content');

    links.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href.startsWith('http') || href.startsWith('#') || link.target === '_blank' || link.id === 'close-nav') return;
            
            e.preventDefault();
            const mobileNav = document.getElementById('mobile-nav');
            const overlay = document.getElementById('overlay');
            if (mobileNav && mobileNav.classList.contains('active')) {
                mobileNav.classList.remove('active');
                overlay.classList.remove('active');
            }

            if (mainContent) {
                mainContent.style.opacity = '0';
                mainContent.style.transition = 'opacity 0.3s ease';
            }
            setTimeout(() => {
                window.location.href = href;
            }, 300);
        });
    });

    // Lógica Menú Móvil
    const mobileMenuBtn = document.getElementById('mobile-menu');
    const mobileNav = document.getElementById('mobile-nav');
    const overlay = document.getElementById('overlay');
    const closeNav = document.getElementById('close-nav');

    if (mobileMenuBtn) mobileMenuBtn.addEventListener('click', () => { mobileNav.classList.add('active'); overlay.classList.add('active'); });
    if (closeNav) closeNav.addEventListener('click', () => { mobileNav.classList.remove('active'); overlay.classList.remove('active'); });
    if (overlay) overlay.addEventListener('click', () => { mobileNav.classList.remove('active'); overlay.classList.remove('active'); });

    // Lógica Dark Mode (Sincronizada en móvil y desktop)
    const themeToggles = document.querySelectorAll('.theme-toggle');
    const body = document.body;

    if (localStorage.getItem('theme') === 'dark') {
        body.classList.add('dark-mode');
        themeToggles.forEach(t => t.textContent = '☀️');
    } else {
        themeToggles.forEach(t => t.textContent = '🌙');
    }

    themeToggles.forEach(toggle => {
        toggle.addEventListener('click', () => {
            body.classList.toggle('dark-mode');
            if (body.classList.contains('dark-mode')) {
                localStorage.setItem('theme', 'dark');
                themeToggles.forEach(t => t.textContent = '☀️');
            } else {
                localStorage.setItem('theme', 'light');
                themeToggles.forEach(t => t.textContent = '🌙');
            }
        });
    });
});