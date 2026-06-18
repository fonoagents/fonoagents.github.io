/**
 * FONO — LANDING PAGE INTERACTION SCRIPT
 * Stack: JavaScript Vanilla
 */

document.addEventListener('DOMContentLoaded', () => {
  // Inicialización de componentes
  initNavbarScroll();
  initMobileMenu();
  initDemoCTAs();
  initScrollAnimations();
});

/**
 * 1. EFECTO SCROLL EN NAVBAR
 * Añade sombra y reduce el alto del navbar al scrollear hacia abajo.
 */
function initNavbarScroll() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  const handleScroll = () => {
    if (window.scrollY > 50) {
      navbar.classList.add('navbar-scrolled');
    } else {
      navbar.classList.remove('navbar-scrolled');
    }
  };

  // Ejecución inicial en caso de recargar a mitad de página
  handleScroll();
  window.addEventListener('scroll', handleScroll, { passive: true });
}

/**
 * 2. MENÚ HAMBURGUESA MOBILE
 * Controla la apertura/cierre del drawer de navegación en dispositivos móviles.
 */
function initMobileMenu() {
  const menuToggle = document.getElementById('menu-toggle');
  const navMenu = document.getElementById('nav-menu');
  
  if (!menuToggle || !navMenu) return;

  // Alterna el menú al hacer clic en el botón de hamburguesa
  menuToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    const isActive = navMenu.classList.contains('active');
    
    // Toggle de clases
    menuToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
    
    // Accesibilidad: Actualizar aria-expanded
    menuToggle.setAttribute('aria-expanded', !isActive);
  });

  // Cierra el menú al hacer clic en cualquier enlace de navegación
  const navLinks = navMenu.querySelectorAll('.nav-link, .btn');
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (navMenu.classList.contains('active')) {
        menuToggle.classList.remove('active');
        navMenu.classList.remove('active');
        menuToggle.setAttribute('aria-expanded', 'false');
      }
    });
  });

  // Cierra el menú si se hace clic fuera del mismo
  document.addEventListener('click', (e) => {
    if (navMenu.classList.contains('active') && !navMenu.contains(e.target) && e.target !== menuToggle) {
      menuToggle.classList.remove('active');
      navMenu.classList.remove('active');
      menuToggle.setAttribute('aria-expanded', 'false');
    }
  });
}

/**
 * 3. CONTROLADOR DE BOTONES "AGENDAR DEMO" (MAILTO)
 * Captura clics en botones de demo y abre el cliente de correo configurado por el usuario
 * con asunto y cuerpo pre-rellenados con modismos locales (rioplatense).
 */
function initDemoCTAs() {
  const demoButtons = document.querySelectorAll('.btn-demo');
  
  // URL de mailto con parámetros codificados correctamente
  const emailRecipient = 'patriciocarena.fin@gmail.com';
  const emailSubject = encodeURIComponent('Quiero agendar una demo de FONO 🛎️');
  const emailBody = encodeURIComponent(
    'Hola!\n\nSoy ___ del restaurante ___.\nMe gustaría coordinar una demo de FONO para ver cómo atiende.\nMi teléfono de contacto es ___. \n\nMuchas gracias!'
  );
  
  const mailtoUrl = `mailto:${emailRecipient}?subject=${emailSubject}&body=${emailBody}`;

  demoButtons.forEach(button => {
    // Reemplaza el href actual por el mailto dinámico
    button.setAttribute('href', mailtoUrl);
  });
}

/**
 * 4. ANIMACIONES DE APARICIÓN AL HACER SCROLL (FADE IN UP)
 * Utiliza Intersection Observer para animar las tarjetas e información a medida que ingresan en pantalla.
 * Si el navegador no lo soporta, muestra todo inmediatamente (Progressive Enhancement).
 */
function initScrollAnimations() {
  const animatedElements = document.querySelectorAll('.fade-in-up');
  
  if (!animatedElements.length) return;

  // Verificación de soporte de Intersection Observer
  if ('IntersectionObserver' in window) {
    const observerOptions = {
      root: null, // usa el viewport actual
      threshold: 0.15, // dispara la animación al visualizar el 15% del elemento
      rootMargin: '0px 0px -50px 0px' // Margen inferior para retrasar sutilmente la aparición
    };

    const observer = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          // Agrega clase visible para disparar transición CSS
          entry.target.classList.add('visible');
          // Deja de observar el elemento una vez animado
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    animatedElements.forEach(element => {
      observer.observe(element);
    });
  } else {
    // Fallback: Si no tiene soporte, muestra todo directamente
    animatedElements.forEach(element => {
      element.classList.add('visible');
    });
  }
}
