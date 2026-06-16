/* ============================================================
   K'RAMBA — JAVASCRIPT
   Archivo: js/main.js
   Módulos:
     1. Navegación con scroll
     2. Tabs del menú
     3. Reservas — validación del formulario
     4. Animaciones de entrada (Intersection Observer)
============================================================ */


/* ============================================================
   1. NAVEGACIÓN CON SCROLL
   Agrega la clase "scrolled" al nav cuando el usuario baja
   de 60px — activa el fondo sólido definido en CSS.
============================================================ */
(function initNav() {
  const nav = document.querySelector('nav');
  if (!nav) return;

  function handleScroll() {
    if (window.scrollY > 60) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll(); // estado inicial
})();


/* ============================================================
   2. TABS DEL MENÚ
   Cambia entre Entradas / Fondos / Postres.
   Los grids inactivos se ocultan con display:none.
============================================================ */
(function initMenuTabs() {
  const tabs = document.querySelectorAll('.menu-tab');
  const grids = {
    entradas: document.getElementById('menu-entradas'),
    fondos:   document.getElementById('menu-fondos'),
    postres:  document.getElementById('menu-postres'),
  };

  if (!tabs.length) return;

  function activateTab(section) {
    // Actualiza clases de los tabs
    tabs.forEach(tab => {
      tab.classList.toggle('active', tab.dataset.section === section);
    });

    // Muestra solo el grid correspondiente
    Object.entries(grids).forEach(([key, grid]) => {
      if (!grid) return;
      grid.style.display = key === section ? 'grid' : 'none';
    });
  }

  // Asigna listener a cada tab
  tabs.forEach(tab => {
    tab.addEventListener('click', () => activateTab(tab.dataset.section));
  });

  // Estado inicial — abre "entradas"
  activateTab('entradas');
})();


/* ============================================================
   3. RESERVAS — VALIDACIÓN DEL FORMULARIO
   Valida que los campos no estén vacíos y que la fecha
   sea hoy o en el futuro antes de "enviar".
   Reemplaza el onclick inline del botón.
============================================================ */
(function initReservationForm() {
  const form   = document.querySelector('.reservation-form');
  const btn    = form ? form.querySelector('button') : null;
  const msgBox = document.getElementById('reservation-msg');

  if (!form || !btn) return;

  function showMessage(text, isError) {
    if (!msgBox) return;
    msgBox.textContent = text;
    msgBox.style.color = isError ? '#E07070' : 'var(--gold-light)';
    msgBox.style.opacity = '1';
    // Oculta después de 4 s
    clearTimeout(msgBox._timer);
    msgBox._timer = setTimeout(() => { msgBox.style.opacity = '0'; }, 4000);
  }

  btn.addEventListener('click', () => {
    const nameInput  = form.querySelector('input[type="text"]');
    const dateInput  = form.querySelector('input[type="date"]');
    const guestInput = form.querySelector('input[type="number"]');

    const name   = nameInput  ? nameInput.value.trim()  : '';
    const date   = dateInput  ? dateInput.value          : '';
    const guests = guestInput ? parseInt(guestInput.value, 10) : 0;

    // Validaciones
    if (!name) {
      showMessage('Por favor ingresa tu nombre.', true);
      nameInput && nameInput.focus();
      return;
    }

    if (!date) {
      showMessage('Selecciona una fecha para tu reserva.', true);
      dateInput && dateInput.focus();
      return;
    }

    const selected = new Date(date + 'T00:00:00');
    const today    = new Date();
    today.setHours(0, 0, 0, 0);

    if (selected < today) {
      showMessage('La fecha debe ser hoy o en el futuro.', true);
      dateInput && dateInput.focus();
      return;
    }

    if (!guests || guests < 1 || guests > 20) {
      showMessage('Indica el número de personas (1–20).', true);
      guestInput && guestInput.focus();
      return;
    }

    // Éxito — aquí conectarías tu backend o servicio de reservas
    showMessage(`¡Listo, ${name}! Te esperamos el ${selected.toLocaleDateString('es-PE', { weekday: 'long', day: 'numeric', month: 'long' })} para ${guests} persona${guests > 1 ? 's' : ''}.`, false);

    // Limpia el formulario
    form.querySelectorAll('input').forEach(i => { i.value = ''; });
  });
})();


/* ============================================================
   4. ANIMACIONES DE ENTRADA — INTERSECTION OBSERVER
   Añade la clase "visible" cuando un elemento entra
   en el viewport. El CSS define la transición.
   Elementos que se animan: .section-title, .about-card,
   .menu-item, .exp-card, .stat-number
============================================================ */
(function initAnimations() {
  // Agrega estilos de animación directamente vía JS
  // para no tocar el CSS si no se quieren animaciones
  const style = document.createElement('style');
  style.textContent = `
    .anim {
      opacity: 0;
      transform: translateY(24px);
      transition: opacity 0.6s ease, transform 0.6s ease;
    }
    .anim.visible {
      opacity: 1;
      transform: translateY(0);
    }
  `;
  document.head.appendChild(style);

  // Selectores que queremos animar
  const targets = document.querySelectorAll(
    '.section-title, .section-label, .about-card, .about-badge, ' +
    '.about-stats, .exp-card, .reservation-content, .hero-content'
  );

  targets.forEach(el => el.classList.add('anim'));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target); // se anima una sola vez
      }
    });
  }, {
    threshold: 0.15,
  });

  targets.forEach(el => observer.observe(el));
})();