const timelineItems = document.querySelectorAll('.timeline-item');  // Seleccionar todos los ítems de la línea de tiempo

const timelineContents = document.querySelectorAll('.timeline-content'); // Seleccionar todos los contenidos de la línea de tiempo

const timelineLine = document.querySelector('.timeline-line');         // Seleccionar la línea de la línea de tiempo

// Función para actualizar la línea de tiempo según el scroll
function updateTimeline() {
    const scrolled = window.pageYOffset; // Cantidad de scroll vertical
    const windowHeight = window.innerHeight; // Altura de la ventana

    // Calcular la altura de la línea
    let maxScroll = 0; // Variable para almacenar la máxima posición alcanzada
    timelineItems.forEach((item, index) => { // Iterar sobre cada ítem de la línea de tiempo
        const itemTop = item.offsetTop;  // Posición superior del ítem

        if (scrolled + windowHeight > itemTop + 100) { // Si el ítem está visible en la ventana
            item.classList.add('show'); // Agregar clase para animación
            maxScroll = itemTop;    // Actualizar la máxima posición alcanzada
        }
    });

    // Actualizar altura de la línea
    const lineHeight = Math.max(0, maxScroll - timelineLine.offsetTop + 20); // Calcular la altura de la línea
    timelineLine.style.height = lineHeight + 'px'; // Aplicar la altura calculada a la línea
}

// Toggle para mostrar/ocultar descripción
timelineContents.forEach(content => { // Iterar sobre cada contenido de la línea de tiempo
    content.addEventListener('click', function () { // Agregar evento de clic
        this.classList.toggle('active');    // Alternar clase 'active' para mostrar/ocultar descripción
    });
});

// Event listeners
window.addEventListener('scroll', updateTimeline);  // Actualizar línea de tiempo al hacer scroll
window.addEventListener('load', updateTimeline);    // Actualizar línea de tiempo al cargar la página
window.addEventListener('resize', updateTimeline);  // Actualizar línea de tiempo al redimensionar la ventana

// Inicializar
updateTimeline(); // Llamar a la función para establecer el estado inicial de la línea de tiempo