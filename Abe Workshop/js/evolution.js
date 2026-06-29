(function () {
    'use strict';

    // ─── Referencias DOM ───
    const lightbox    = document.getElementById('lightbox');
    const lbImg       = document.getElementById('lightbox-img');
    const lbClose     = document.getElementById('close-lightbox');
    const lbPrev      = document.getElementById('lb-prev');
    const lbNext      = document.getElementById('lb-next');
    const lbCounter   = document.getElementById('lb-counter');
    const grid        = document.querySelector('.timeline-grid');

    let visibleImages = [];   // Array de { src, alt } de los items visibles
    let currentIndex  = 0;
    let isSwitching   = false;

    // ─── Construir lista de imágenes visibles (respeta filtros) ───
    function refreshVisibleImages() {
        const items = grid.querySelectorAll('.timeline-item:not(.hidden-item)');
        visibleImages = [];
        items.forEach(function (item) {
            const img = item.querySelector('.timeline-img img');
            if (img) {
                visibleImages.push({
                    src: img.src,
                    alt: img.alt || ''
                });
            }
        });
    }

    // ─── Abrir lightbox en una imagen específica ───
    function openLightbox(src) {
        refreshVisibleImages();

        // Buscar el índice de la imagen clickeada
        currentIndex = visibleImages.findIndex(function (img) { return img.src === src; });
        if (currentIndex === -1) currentIndex = 0;

        showImage(currentIndex);

        // ¿Solo una imagen? Ocultar flechas y contador
        if (visibleImages.length <= 1) {
            lightbox.classList.add('single-image');
        } else {
            lightbox.classList.remove('single-image');
        }

        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    // ─── Cerrar lightbox ───
    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    }

    // ─── Mostrar imagen con transición ───
    function showImage(index) {
        if (isSwitching) return;
        isSwitching = true;

        // Animación de salida
        lbImg.classList.add('lb-switching');

        setTimeout(function () {
            currentIndex = index;

            // Loop circular
            if (currentIndex < 0) currentIndex = visibleImages.length - 1;
            if (currentIndex >= visibleImages.length) currentIndex = 0;

            lbImg.src = visibleImages[currentIndex].src;
            lbImg.alt = visibleImages[currentIndex].alt;

            // Actualizar contador
            lbCounter.textContent = (currentIndex + 1) + ' / ' + visibleImages.length;

            // Animación de entrada
            lbImg.classList.remove('lb-switching');
            isSwitching = false;
        }, 200);
    }

    // ─── Navegación ───
    function goPrev() { showImage(currentIndex - 1); }
    function goNext() { showImage(currentIndex + 1); }

    // ─── Event: click en imágenes del grid ───
    grid.addEventListener('click', function (e) {
        const img = e.target.closest('.timeline-img img');
        if (img) {
            openLightbox(img.src);
        }
    });

    // ─── Event: botones del lightbox ───
    lbClose.addEventListener('click', closeLightbox);
    lbPrev.addEventListener('click', function (e) { e.stopPropagation(); goPrev(); });
    lbNext.addEventListener('click', function (e) { e.stopPropagation(); goNext(); });

    // ─── Event: click en fondo para cerrar ───
    lightbox.addEventListener('click', function (e) {
        if (e.target === lightbox) closeLightbox();
    });

    // ─── Event: teclado ───
    document.addEventListener('keydown', function (e) {
        if (!lightbox.classList.contains('active')) return;

        switch (e.key) {
            case 'Escape':
                closeLightbox();
                break;
            case 'ArrowLeft':
                goPrev();
                break;
            case 'ArrowRight':
                goNext();
                break;
        }
    });

    // ─── Event: swipe táctil en móvil ───
    var touchStartX = 0;
    var touchEndX   = 0;
    var SWIPE_THRESHOLD = 50;

    lightbox.addEventListener('touchstart', function (e) {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    lightbox.addEventListener('touchend', function (e) {
        touchEndX = e.changedTouches[0].screenX;
        var diff = touchStartX - touchEndX;

        if (Math.abs(diff) > SWIPE_THRESHOLD) {
            if (diff > 0) {
                goNext();  // Swipe izquierda → siguiente
            } else {
                goPrev();  // Swipe derecha → anterior
            }
        }
    }, { passive: true });

    // ─── Exponer funciones globalmente si algo externo las necesita ───
    window.openLightbox  = openLightbox;
    window.closeLightbox = closeLightbox;

})();