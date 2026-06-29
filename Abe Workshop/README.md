Abe Workshop - Portfolio de Roblox
Bienvenido a la documentación de tu portfolio con estética cozy y minimalista.

1. Cómo añadir un proyecto nuevo
Ve a la carpeta pages/ y abre portfolio.html.
Copia un bloque <div class="product-card">...</div> existente.
Pégalo dentro de <div class="product-grid">.
Cambia data-category="ropa" por la categoría que corresponda.
Cambia la ruta de la imagen en <img src="...">.
Crea una página nueva para ese producto copiando product.html y renómbrala (ej: camiseta-urbana.html). Cambia las imágenes y el texto dentro de ella.
2. Cómo cambiar la bio
Ve a pages/about.html.
Busca la etiqueta <div class="bio-text">.
Modifica el texto dentro de la etiqueta <p>.
3. Cómo cambiar la foto de perfil
Coloca tu nueva foto en la carpeta assets/images/ (ej: mi-foto.jpg).
En pages/about.html, busca <img src="..." class="profile-pic">.
Cambia el atributo src a ../assets/images/mi-foto.jpg.
4. Cómo añadir categorías (Filtros)
En pages/portfolio.html, busca <div class="filters">.
Añade un botón: <button class="filter-btn" data-filter="nombrecategoria">Nombre Categoria</button>.
En los productos, asegúrate de que su data-category coincida con nombrecategoria.
5. Cómo poner nuevas imágenes
Simplemente arrastra tus imágenes a la carpeta assets/images/.
Enlázalas en el HTML usando ../assets/images/tu-imagen.jpg (si estás en la carpeta pages/) o assets/images/tu-imagen.jpg (si estás en index.html). Usa siempre loading="lazy" en la etiqueta img.
6. Cómo cambiar el enlace de Ko-fi
Busca en tus archivos HTML la clase kofi-btn.
Cambia https://ko-fi.com/TU_USUARIO por tu enlace real de Ko-fi.
7. Cómo cambiar Twitter, Roblox, Discord y Ko-fi
Abre pages/contact.html.
En la sección <div class="social-links">, cambia los enlaces href de cada etiqueta <a>. (El atributo title="Abe Workshop en..." hace que aparezca tu nombre al pasar el ratón por encima).
8. Cómo publicar en GitHub Pages (Gratis)
Crea una cuenta en GitHub.com.
Crea un nuevo repositorio (New Repository) y ponle un nombre (ej: abe-workshop).
Sube todos tus archivos (puedes arrastrar la carpeta completa a la web de GitHub).
Ve a la pestaña Settings (Configuración) del repositorio.
En el menú lateral, haz clic en Pages.
En "Source", selecciona la rama main y la carpeta /(root).
Guarda. En unos minutos tendrás tu web online en https://tuusuario.github.io/abe-workshop/.
9. Cómo comprar un dominio propio y conectarlo
Compra un dominio en Namecheap, GoDaddy o Hostinger (ej: abeworkshop.com).
Ve a la configuración DNS de tu proveedor de dominio.
Añade registros A apuntando a GitHub Pages:
185.199.108.153
185.199.109.153
185.199.110.153
185.199.111.153
En GitHub, ve a Settings > Pages > Custom Domain y escribe abeworkshop.com.
Marca la opción "Enforce HTTPS" para que tenga un candado seguro.

10. Funciones Premium Añadidas (QoL)
Botones Magnéticos y Tilt 3D
Los botones principales (.magnetic-btn) se atraen suavemente al cursor.
Las tarjetas de producto (.magnetic-tilt) se inclinan en 3D al pasar el ratón por encima.
Carrusel Mejorado (Móvil y PC)
Indicador: Muestra "1 / 4" en la esquina inferior derecha.
Swipe: En móviles, desliza el dedo hacia la izquierda o derecha para cambiar de imagen.
Etiquetas Dinámicas
NEW: Añade data-new="true" a un .product-card en portfolio.html para mostrar la etiqueta automáticamente.
SOLD OUT: Añade la clase sold-out-wrapper al contenedor de la imagen y la etiqueta <span class="tag tag-sold">SOLD OUT</span>. La imagen se pondrá en blanco y negro automáticamente.
Contador de Ventas Automático
En product.html, el span con ID sales-counter calcula automáticamente las ventas basándose en la fecha actual desde un lanzamiento ficticio, dando una sensación de popularidad real.
Botón Sticky en Móvil
En la página de producto, el botón de comprar se queda fijado en la parte inferior de la pantalla en dispositivos móviles para facilitar la compra.
Scrollbar Personalizada
La barra de scroll del navegador ahora tiene el color arena de tu marca y es fina y elegante.