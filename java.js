document.addEventListener('DOMContentLoaded', () => {
    const menuItems = document.querySelectorAll('.menu-item');
    const modal = document.getElementById('description-modal');
    const modalTitle = document.getElementById('modal-title');
    const modalDescription = document.getElementById('modal-description');
    const closeButton = document.querySelector('.close-button');

    // Función para mostrar el modal con la información
    function showDescription(title, description) {
        modalTitle.textContent = title;
        modalDescription.textContent = description;
        modal.style.display = 'block';
    }

    // Event listener para cada item del menú
    menuItems.forEach(item => {
        item.addEventListener('click', () => {
            // Obtenemos el título (h3 dentro de item-info)
            const title = item.querySelector('h3').textContent;
            // Obtenemos la descripción del atributo de datos
            const description = item.getAttribute('data-description');
            
            showDescription(title, description);
        });
    });

    // Event listener para cerrar el modal al hacer clic en 'x'
    closeButton.addEventListener('click', () => {
        modal.style.display = 'none';
    });

    // Event listener para cerrar el modal al hacer clic fuera de él
    window.addEventListener('click', (event) => {
        if (event.target == modal) {
            modal.style.display = 'none';
        }
    });
});