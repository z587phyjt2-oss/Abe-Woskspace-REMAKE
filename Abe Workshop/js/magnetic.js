document.addEventListener('DOMContentLoaded', () => {
    // 1. Magnetic Buttons (Para el botón de Ko-fi)
    const magnetics = document.querySelectorAll('.magnetic');
    magnetics.forEach(magnetic => {
        magnetic.addEventListener('mousemove', (e) => {
            const rect = magnetic.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            magnetic.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
        });
        magnetic.addEventListener('mouseleave', () => {
            magnetic.style.transform = 'translate(0px, 0px)';
        });
    });

    // 2. Magnetic Tilt en Colecciones (Para las tarjetas del portfolio)
    const tilts = document.querySelectorAll('.magnetic-tilt');
    tilts.forEach(tilt => {
        tilt.addEventListener('mousemove', (e) => {
            const rect = tilt.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            const img = tilt.querySelector('.product-image-wrapper');
            if(img) {
                img.style.transform = `perspective(1000px) rotateY(${x * 0.03}deg) rotateX(${y * -0.03}deg) translateZ(10px)`;
            }
        });
        tilt.addEventListener('mouseleave', () => {
            const img = tilt.querySelector('.product-image-wrapper');
            if(img) {
                img.style.transform = 'perspective(1000px) rotateY(0deg) rotateX(0deg) translateZ(0px)';
            }
        });
    });
});