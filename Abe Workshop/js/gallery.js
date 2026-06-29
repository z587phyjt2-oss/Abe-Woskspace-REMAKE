document.addEventListener('DOMContentLoaded', () => {
    const carouselContainer = document.querySelector('.carousel-container');
    const slides = document.querySelectorAll('.carousel-slide');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    const currentSlideSpan = document.getElementById('current-slide');
    const totalSlidesSpan = document.getElementById('total-slides');
    let currentSlide = 0;

    // Actualizar el total (1/4)
    if (totalSlidesSpan && slides.length > 0) {
        totalSlidesSpan.textContent = String(slides.length).padStart(2, '0');
    }

    function updateSlide(newIndex) {
        if (slides.length === 0) return;
        slides[currentSlide].classList.remove('active');
        currentSlide = (newIndex + slides.length) % slides.length;
        slides[currentSlide].classList.add('active');
        
        if (currentSlideSpan) {
            currentSlideSpan.textContent = String(currentSlide + 1).padStart(2, '0');
        }
    }

    if (nextBtn) nextBtn.addEventListener('click', () => updateSlide(currentSlide + 1));
    if (prevBtn) prevBtn.addEventListener('click', () => updateSlide(currentSlide - 1));

    // Soporte de Swipe para Móvil
    let touchStartX = 0;
    let touchEndX = 0;

    if (carouselContainer) {
        carouselContainer.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });

        carouselContainer.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            handleSwipe();
        }, { passive: true });
    }

    function handleSwipe() {
        const threshold = 50; // Mínima distancia de deslizamiento
        if (touchEndX < touchStartX - threshold) {
            updateSlide(currentSlide + 1); // Deslizar a la izquierda (Siguiente)
        }
        if (touchEndX > touchStartX + threshold) {
            updateSlide(currentSlide - 1); // Deslizar a la derecha (Anterior)
        }
    }
});

// Lightbox Logic (Se mantiene igual)
function openLightbox(src) {
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    if (!lightbox) return;
    
    lightbox.classList.add('active');
    lightboxImg.src = src;
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    if (!lightbox) return;
    lightbox.classList.remove('active');
    document.body.style.overflow = 'auto';
}

document.addEventListener('click', (e) => {
    if (e.target.id === 'lightbox') closeLightbox();
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
});