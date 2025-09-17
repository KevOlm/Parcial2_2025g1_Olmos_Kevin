const form = document.getElementById('contactForm');
const fields = ['name', 'email', 'subject', 'message'];

function markError(el, error) {
    if (error) el.classList.add('form-error'); else el.classList.remove('form-error');
}

form.addEventListener('submit', function (e) {
    e.preventDefault();
    let hasError = false;
    fields.forEach(id => {
        const el = document.getElementById(id);
        const val = (el.value || '').trim();
        if (!val) {
            markError(el, true);
            hasError = true;
        } else {
            markError(el, false);
        }
        // validación básica de correo
        if (id === 'email' && val) {
            const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!re.test(val)) { markError(el, true); hasError = true; }
        }
    });

    if (hasError) {
        return "Por favor, complete todos los campos correctamente.";
    }
    alert('Solicitud enviada. ¡Gracias por contactarnos!');
    form.reset();
});

// Remover resaltado al escribir
fields.forEach(id => {
    const el = document.getElementById(id);
    el.addEventListener('input', () => markError(el, !el.value.trim()));
});