// Objeto que almacena los fragmentos de las vistas dinámicas
const vistas = {
    inicio: `
        <div class="container">
            <section class="welcome-section">
                <h2>¡Bienvenido a nuestra Aplicación Web!</h2>
                <p>Una plataforma de software adaptiva estructurada bajo los estándares multiplataforma de última generación. Optimizada para dispositivos móviles, tablets y PCs de escritorio.</p>
                <button class="btn-enter" onclick="navegar('blog')">Ingresar al Sitio</button>
            </section>
        </div>
    `,
    blog: `
        <div class="container blog-section">
            <h2 class="blog-title">Artículos Técnicos Destacados</h2>
            <div class="blog-grid">
                
                <article class="blog-card">
                    <img src="https://picsum.photos/400/250?random=1" alt="Imagen React">
                    <div class="card-body">
                        <h3>Arquitectura Modular de Software</h3>
                        <p>Analizamos cómo la separación estricta en componentes y lenguajes base reduce exponencialmente la deuda técnica en aplicaciones a gran escala.</p>
                    </div>
                    <div class="card-footer">
                        <button class="btn-read">Leer artículo</button>
                    </div>
                </article>

                <article class="blog-card">
                    <img src="https://picsum.photos/400/250?random=2" alt="Imagen Responsive">
                    <div class="card-body">
                        <h3>Diseño Líquido y Mobile-First</h3>
                        <p>Por qué estructurar las hojas de estilo pensando primero en dispositivos móviles garantiza una experiencia fluida antes de escalar a ordenadores.</p>
                    </div>
                    <div class="card-footer">
                        <button class="btn-read">Leer artículo</button>
                    </div>
                </article>

                <article class="blog-card">
                    <img src="https://picsum.photos/400/250?random=3" alt="Imagen Rendimiento">
                    <div class="card-body">
                        <h3>Optimización de Formatos de Imagen</h3>
                        <p>Evaluación de rendimiento del uso de formatos modernos multimedia como WebP y SVG para mitigar el consumo de datos móviles.</p>
                    </div>
                    <div class="card-footer">
                        <button class="btn-read">Leer artículo</button>
                    </div>
                </article>

            </div>
        </div>
    `
};

/**
 * Función encargada de conmutar las pantallas dinámicamente (Router)
 * @param {string} nombreVista - Clave de la vista ('inicio' o 'blog')
 */
function navegar(nombreVista) {
    const contenedor = document.getElementById('app-root');
    
    // Inyecta el HTML correspondiente a la clave seleccionada
    if (vistas[nombreVista]) {
        contenedor.innerHTML = vistas[nombreVista];
    }

    // Actualiza las clases 'active' en la botonera de navegación
    document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
    
    if (nombreVista === 'inicio') {
        document.getElementById('btn-inicio').classList.add('active');
    } else if (nombreVista === 'blog') {
        document.getElementById('btn-blog').classList.add('active');
    }
    
    // Hace scroll automático hacia arriba al cambiar de vista
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Inicialización de la aplicación por defecto al cargar la página
document.addEventListener('DOMContentLoaded', () => {
    navegar('inicio');
});