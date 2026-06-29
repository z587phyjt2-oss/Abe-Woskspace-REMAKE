document.addEventListener('DOMContentLoaded', () => {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const productCards = document.querySelectorAll('.product-card');
    const loadMoreBtn = document.getElementById('load-more-btn');
    
    let currentFilter = 'all';
    const itemsPerPage = 4; // Muestra 4 inicialmente
    let visibleCount = itemsPerPage;

    // Función para actualizar qué se muestra
    function updateView() {
        let shown = 0;
        let totalMatching = 0;

        productCards.forEach(card => {
            const category = card.getAttribute('data-category');
            const matchesFilter = (currentFilter === 'all' || currentFilter === category);
            
            if (matchesFilter) {
                totalMatching++;
                if (shown < visibleCount) {
                    card.classList.remove('hidden-item');
                    shown++;
                } else {
                    card.classList.add('hidden-item');
                }
            } else {
                card.classList.add('hidden-item');
            }
        });

        // Ocultar botón si no hay más items que mostrar
        if (loadMoreBtn) {
            if (totalMatching > visibleCount) {
                loadMoreBtn.style.display = 'inline-block';
            } else {
                loadMoreBtn.style.display = 'none';
            }
        }
    }

    // Lógica de Filtros
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            currentFilter = btn.getAttribute('data-filter');
            visibleCount = itemsPerPage; // Resetear contador al cambiar de filtro
            
            // Animación suave al filtrar
            productCards.forEach(card => {
                card.style.opacity = '0';
                card.style.transform = 'scale(0.95)';
            });

            setTimeout(() => {
                updateView();
                productCards.forEach(card => {
                    if(!card.classList.contains('hidden-item')) {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    }
                });
            }, 300);
        });
    });

    // Lógica de Load More
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', () => {
            visibleCount += itemsPerPage; // Mostrar 4 más
            updateView();
            
            // Animar entrada de nuevos items
            setTimeout(() => {
                productCards.forEach(card => {
                    if(!card.classList.contains('hidden-item')) {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    }
                });
            }, 50);
        });
    }

    // Inicializar vista
    updateView();
});