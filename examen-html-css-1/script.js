// ==========================================
// MENÚ HAMBURGUESA (RESPONSIVE)
// ==========================================

// Obtiene los elementos del DOM (Document Object Model)
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

// Toggle del menú al hacer click en hamburguesa
// addEventListener escucha eventos (click, scroll, etc.)
hamburger.addEventListener('click', () => {
    // toggle agrega o quita la clase 'active'
    navMenu.classList.toggle('active');
});

// Cierra el menú al hacer click en un enlace
// querySelectorAll selecciona TODOS los elementos que coincidan
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// ==========================================
// SCROLL SUAVE A SECCIONES
// ==========================================

// Selecciona todos los enlaces que empiecen con #
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault(); // Previene el comportamiento por defecto del enlace
        
        // Obtiene el id de la sección (ej: "#servicios")
        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            // scrollIntoView hace scroll suave hacia el elemento
            targetSection.scrollIntoView({
                behavior: 'smooth', // Scroll suave en lugar de instantáneo
                block: 'start' // Alinea al inicio de la sección
            });
        }
    });
});

// ==========================================
// ANIMACIONES AL HACER SCROLL
// ==========================================

// Opciones para el Intersection Observer
const observerOptions = {
    threshold: 0.1, // Se activa cuando 10% del elemento es visible
    rootMargin: '0px 0px -50px 0px' // Margen invisible para activar antes
};

// IntersectionObserver detecta cuando elementos entran en el viewport (pantalla visible)
const observer = new IntersectionObserver((entries) => {
    // entries es un array de todos los elementos observados
    entries.forEach(entry => {
        // isIntersecting = true cuando el elemento es visible
        if (entry.isIntersecting) {
            // Agrega la clase 'visible' que activa la animación CSS
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observa todos los elementos con clase 'fade-in'
document.querySelectorAll('.fade-in').forEach(el => {
    observer.observe(el);
});

// ==========================================
// FORMULARIO DE CONTACTO
// ==========================================

const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault(); // Evita que se recargue la página al enviar
    
    // Obtiene los valores de los campos del formulario
    const nombre = document.getElementById('nombre').value;
    const email = document.getElementById('email').value;
    const mensaje = document.getElementById('mensaje').value;

    // Validación básica (HTML5 ya valida required, pero podemos agregar más)
    if (nombre.trim() === '' || email.trim() === '' || mensaje.trim() === '') {
        alert('Por favor completa todos los campos');
        return; // Sale de la función si hay campos vacíos
    }

    // Validación simple de email (regex = expresión regular)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('Por favor ingresa un email válido');
        return;
    }

    // En un proyecto real, aquí enviarías los datos a un servidor con fetch() o axios
    // Ejemplo:
    /*
    fetch('https://tu-servidor.com/api/contacto', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ nombre, email, mensaje })
    })
    .then(response => response.json())
    .then(data => {
        alert('¡Mensaje enviado con éxito!');
        contactForm.reset();
    })
    .catch(error => {
        alert('Error al enviar el mensaje');
    });
    */

    // Para el ejemplo, solo mostramos un mensaje
    alert(`¡Gracias ${nombre}! Tu mensaje ha sido enviado.\n\nTe contactaremos pronto a: ${email}\n\nMensaje: ${mensaje}`);
    
    // Limpia el formulario (borra todos los campos)
    contactForm.reset();
});

// ==========================================
// EFECTO PARALLAX SUAVE EN HERO
// ==========================================

// Escucha el evento scroll en la ventana
window.addEventListener('scroll', () => {
    // pageYOffset obtiene cuántos píxeles se ha scrolleado
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    
    if (hero) {
        // Mueve el hero más lento que el scroll (0.5 = mitad de velocidad)
        // Esto crea el efecto parallax (elementos se mueven a diferentes velocidades)
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// ==========================================
// INFORMACIÓN ADICIONAL SOBRE JAVASCRIPT
// ==========================================

/*
CONCEPTOS CLAVE

1. SELECCIONAR ELEMENTOS:
   - getElementById('id') → selecciona UN elemento por su id
   - querySelector('.clase') → selecciona el PRIMER elemento que coincida
   - querySelectorAll('.clase') → selecciona TODOS los elementos

2. EVENTOS:
   - addEventListener('click', función) → ejecuta función al hacer click
   - addEventListener('scroll', función) → ejecuta función al hacer scroll
   - addEventListener('submit', función) → ejecuta función al enviar formulario

3. MANIPULAR CLASES:
   - classList.add('clase') → agrega una clase
   - classList.remove('clase') → quita una clase
   - classList.toggle('clase') → agrega si no existe, quita si existe

4. PREVENIR COMPORTAMIENTO POR DEFECTO:
   - e.preventDefault() → previene la acción normal (útil en forms y enlaces)

5. ARROW FUNCTIONS (funciones flecha):
   - () => {} es lo mismo que function() {}
   - Sintaxis más corta y moderna

6. TEMPLATE LITERALS (plantillas de texto):
   - `Hola ${nombre}` → permite insertar variables en strings
   - Se usan comillas invertidas ` `

7. INTERSECTION OBSERVER:
   - API moderna para detectar cuando elementos son visibles
   - Más eficiente que usar scroll events

PARA PRACTICAR:
- Abre la consola del navegador (F12)
- Experimenta con document.querySelector()
- Prueba modificar estilos: element.style.color = 'red'
- Agrega console.log() para ver valores mientras programas
*/