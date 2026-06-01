/* ============================================================
   Derecho Algorítmico — main.js
   Funciones: toggle de tema, nav móvil, año dinámico,
   facades de YouTube.
   ============================================================ */

/* ── 1. TEMA (claro / oscuro) ─────────────────────────────
   El script anti-flash en <head> ya aplica el tema antes
   del primer renderizado. Aquí manejamos el botón toggle.
   ──────────────────────────────────────────────────────── */
function initTheme() {
  const btn = document.getElementById('btnTema');
  if (!btn) return;

  function getTheme() {
    return localStorage.getItem('theme') ||
      (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  }

  function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    // Actualizar icono y etiqueta accesible
    const isDark = theme === 'dark';
    btn.setAttribute('aria-label', isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro');
    btn.querySelector('.icon-sol').style.display = isDark ? 'block' : 'none';
    btn.querySelector('.icon-luna').style.display = isDark ? 'none' : 'block';
  }

  // Aplicar al cargar
  applyTheme(getTheme());

  // Toggle al hacer clic
  btn.addEventListener('click', function () {
    const current = document.documentElement.dataset.theme || 'light';
    const next = current === 'dark' ? 'light' : 'dark';
    localStorage.setItem('theme', next);
    applyTheme(next);
  });
}

/* ── 2. NAV MÓVIL (hamburguesa) ─────────────────────────── */
function initNavMobile() {
  const btnMenu = document.getElementById('btnMenu');
  const navMobile = document.getElementById('navMobile');
  if (!btnMenu || !navMobile) return;

  function abrirMenu() {
    navMobile.classList.add('is-open');
    btnMenu.setAttribute('aria-expanded', 'true');
    btnMenu.setAttribute('aria-label', 'Cerrar menú');
  }

  function cerrarMenu() {
    navMobile.classList.remove('is-open');
    btnMenu.setAttribute('aria-expanded', 'false');
    btnMenu.setAttribute('aria-label', 'Abrir menú');
  }

  btnMenu.addEventListener('click', function () {
    const abierto = navMobile.classList.contains('is-open');
    abierto ? cerrarMenu() : abrirMenu();
  });

  // Cerrar con Escape
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') cerrarMenu();
  });

  // Cerrar al hacer clic en un enlace del menú móvil
  navMobile.querySelectorAll('a').forEach(function (enlace) {
    enlace.addEventListener('click', cerrarMenu);
  });
}

/* ── 3. SOMBRA HEADER AL HACER SCROLL ─────────────────── */
function initHeaderScroll() {
  const header = document.querySelector('.site-header');
  if (!header) return;
  window.addEventListener('scroll', function () {
    header.classList.toggle('scrolled', window.scrollY > 8);
  }, { passive: true });
}

/* ── 4. AÑO DINÁMICO EN EL FOOTER ─────────────────────── */
function initYear() {
  const el = document.getElementById('anioActual');
  if (el) el.textContent = new Date().getFullYear();
}

/* ── 5. FACADES DE YOUTUBE ─────────────────────────────
   Busca todos los elementos con data-yt="VIDEO_ID".
   Si el ID es el placeholder "VIDEO_ID", muestra fondo gris.
   Al hacer clic, reemplaza por el iframe de YouTube.
   ──────────────────────────────────────────────────────── */
function initYoutubeFacades() {
  var facades = document.querySelectorAll('[data-yt]');

  facades.forEach(function (facade) {
    var videoId = facade.dataset.yt;
    var isPlaceholder = !videoId || videoId === 'VIDEO_ID';
    var thumb = facade.querySelector('.yt-facade__thumb');
    if (!thumb) return;

    // Si el ID es real, ponemos la miniatura de YouTube
    if (!isPlaceholder) {
      var img = thumb.querySelector('img');
      if (img) {
        img.src = 'https://i.ytimg.com/vi/' + videoId + '/hqdefault.jpg';
        img.alt = 'Miniatura del vídeo';
      }
    } else {
      // Placeholder: fondo gris + texto
      var placeholderText = thumb.querySelector('.yt-facade__placeholder-text');
      if (!placeholderText) {
        placeholderText = document.createElement('div');
        placeholderText.className = 'yt-facade__placeholder-text';
        placeholderText.textContent = 'Vídeo de ejemplo — sustituye el ID en data-yt';
        thumb.appendChild(placeholderText);
      }
      // Ocultar imagen si es placeholder
      var img = thumb.querySelector('img');
      if (img) img.style.display = 'none';
    }

    // Al hacer clic, cargar el iframe
    facade.addEventListener('click', function () {
      if (isPlaceholder) return; // No cargar si es placeholder

      var iframe = document.createElement('iframe');
      iframe.src = 'https://www.youtube-nocookie.com/embed/' + videoId + '?autoplay=1';
      iframe.width = '100%';
      iframe.height = '100%';
      iframe.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;border:0;';
      iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
      iframe.allowFullscreen = true;
      iframe.loading = 'lazy';
      // Obtener el título del atributo data-titulo o del texto visible
      var titulo = facade.dataset.titulo || facade.querySelector('.yt-facade__title');
      iframe.title = (titulo && titulo.textContent) ? titulo.textContent.trim() : 'Vídeo de YouTube';

      // Sustituir la miniatura por el iframe
      thumb.style.position = 'relative';
      thumb.innerHTML = '';
      thumb.appendChild(iframe);
    });

    // Hacer la tarjeta enfocable con teclado
    facade.setAttribute('role', 'button');
    if (!facade.getAttribute('tabindex')) facade.setAttribute('tabindex', '0');
    facade.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        facade.click();
      }
    });
  });
}

/* ── INICIALIZACIÓN ─────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', function () {
  initTheme();
  initNavMobile();
  initHeaderScroll();
  initYear();
  initYoutubeFacades();
});
