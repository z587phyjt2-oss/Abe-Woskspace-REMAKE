// --- Navbar Scroll Effect ---
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;
    if (window.scrollY > 50) {
        navbar.style.padding = '15px 40px';
        navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.05)';
    } else {
        navbar.style.padding = '25px 40px';
        navbar.style.boxShadow = 'none';
    }
});

// --- Magnetic Buttons (Botones que se atraen al cursor) ---
document.querySelectorAll('.magnetic-btn').forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        
        // Mover el botón 0.3 veces el movimiento del ratón (sutil)
        btn.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
    });

    btn.addEventListener('mouseleave', () => {
        // Volver a la posición original suavemente
        btn.style.transform = 'translate(0, 0)';
    });
});

// --- Magnetic Tilt en Colecciones (Inclinación 3D) ---
document.querySelectorAll('.magnetic-tilt').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left; // X relativo a la tarjeta
        const y = e.clientY - rect.top;  // Y relativo a la tarjeta
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 25; // Inclinación vertical
        const rotateY = (centerX - x) / 25; // Inclinación horizontal
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
    });
});

// --- Auto Sales Counter (Contador de ventas automático) ---
// Simula ventas basándose en la fecha actual para dar sensación de popularidad
function updateSalesCounter() {
    const counter = document.getElementById('sales-counter');
    if (!counter) return;

    // Fecha de "lanzamiento" del producto (puedes cambiarla)
    const launchDate = new Date('2023-10-01').getTime(); 
    const now = new Date().getTime();
    
    // Días transcurridos
    const daysPassed = Math.floor((now - launchDate) / (1000 * 60 * 60 * 24));
    
    // Fórmula de ventas ficticias (ej: 2 ventas por día + un poco de aleatoriedad)
    let sales = daysPassed * 2;
    sales += Math.floor(Math.random() * 10); 

    if (sales < 0) sales = 0;

    // Animación de conteo
    let currentCount = 0;
    const increment = Math.ceil(sales / 30);
    
    const interval = setInterval(() => {
        currentCount += increment;
        if (currentCount >= sales) {
            currentCount = sales;
            clearInterval(interval);
        }
        counter.textContent = `${currentCount} sold`;
    }, 50);
}

// Ejecutar al cargar
window.addEventListener('load', updateSalesCounter);