// Inicializar Vanilla Tilt para elementos con data-tilt
document.addEventListener('DOMContentLoaded', () => {
    VanillaTilt.init(document.querySelectorAll("[data-tilt]"), {
        max: 15,
        speed: 400,
        glare: true,
        "max-glare": 0.2,
    });
});

// Suavizar scroll de navegación (Opcional, ya está en CSS pero esto ayuda en navegadores antiguos)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});