// Validación del formulario
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Resetear mensajes
    document.getElementById('formMessage').textContent = '';
    
    // Obtener valores
    const nombre = document.getElementById('nombre').value.trim();
    const telefono = document.getElementById('telefono').value.trim();
    const email = document.getElementById('email').value.trim();
    const mensaje = document.getElementById('mensaje').value.trim();
    
    // Validaciones básicas
    let isValid = true;
    
    if (!nombre) {
        isValid = false;
        alert('Por favor ingresa tu nombre');
    }
    
    if (!telefono || isNaN(telefono)) {
        isValid = false;
        alert('Por favor ingresa un teléfono válido');
    }
    
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        isValid = false;
        alert('Por favor ingresa un email válido');
    }
    
    if (!mensaje) {
        isValid = false;
        alert('Por favor ingresa tu mensaje');
    }
    
    if (isValid) {
        // Simular envío exitoso
        document.getElementById('formMessage').textContent = '¡Gracias! Tu mensaje ha sido enviado.';
        document.getElementById('contactForm').reset();
    }
});