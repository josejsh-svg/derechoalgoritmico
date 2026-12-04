/* ==========================================================================
   Derecho Algorítmico — comportamiento de la página única
   Sin librerías. Cada bloque está comentado para poder modificarlo.
   ========================================================================== */
(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ---------- 1. Modo claro / oscuro (se recuerda la elección) ---------- */
  var btnTema = $('#btn-tema');
  if (btnTema) btnTema.addEventListener('click', function () {
    var t = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    function poner() { document.documentElement.dataset.theme = t; try { localStorage.setItem('theme', t); } catch (e) {} }
    /* Cambio de tema con fundido suave, si el navegador lo permite y el usuario no ha desactivado el movimiento */
    if (document.startViewTransition && !reduce) document.startViewTransition(poner); else poner();
  });

  /* Cabecera compacta al bajar: gana espacio de lectura */
  var cabEl = $('.cab');
  if (cabEl) {
    var comp = function () { cabEl.classList.toggle('comp', window.scrollY > 60); };
    window.addEventListener('scroll', comp, { passive: true }); comp();
  }

  /* ---------- 2. Menú móvil ---------- */
  var btnMenu = $('#btn-menu'), menu = $('#menu');
  if (btnMenu) btnMenu.addEventListener('click', function () {
    var ab = menu.classList.toggle('abierto');
    btnMenu.setAttribute('aria-expanded', ab);
  });
  $$('#menu a').forEach(function (a) { a.addEventListener('click', function () { menu.classList.remove('abierto'); btnMenu.setAttribute('aria-expanded', 'false'); }); });

  /* ---------- 3. Iconos de sección en línea (para que sigan el tema) ---------- */
  $$('[data-icono]').forEach(function (el) {
    fetch('assets/img/icons/icono-' + el.dataset.icono + '.svg').then(function (r) { return r.text(); })
      .then(function (svg) { el.innerHTML = svg; var s = el.querySelector('svg'); if (s) { s.setAttribute('aria-hidden', 'true'); s.removeAttribute('role'); s.removeAttribute('aria-label'); } })
      .catch(function () {});
  });

  /* ---------- 4. Barra de progreso, enlace activo y movimiento de la red ---------- */
  var barra = $('#progreso i'), red = $('.hero-red'), enlaces = $$('#menu a'), secs = enlaces.map(function (a) { return $(a.getAttribute('href')); });
  var tick = false;
  function alScroll() {
    var h = document.documentElement, max = h.scrollHeight - h.clientHeight;
    if (barra) barra.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + '%';
    if (red && !reduce) red.style.transform = 'translateY(calc(-50% + ' + (h.scrollTop * 0.12) + 'px))';
    var pos = h.scrollTop + 140, act = -1;
    secs.forEach(function (s, i) { if (s && s.offsetTop <= pos) act = i; });
    enlaces.forEach(function (a, i) { a.classList.toggle('activo', i === act); });
    tick = false;
  }
  window.addEventListener('scroll', function () { if (!tick) { tick = true; requestAnimationFrame(alScroll); } }, { passive: true });
  alScroll();

  /* ---------- 5. Aparición suave al hacer scroll ---------- */
  var rev = $$('.rev');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('visto'); io.unobserve(e.target); } }); }, { threshold: .12 });
    rev.forEach(function (r) { io.observe(r); });
  } else rev.forEach(function (r) { r.classList.add('visto'); });

  /* ---------- 6. Banda de palabras clave con botón de pausa ---------- */
  var banda = $('.banda'), bp = $('.banda button');
  if (banda && bp) {
    var pista = $('.banda-pista', banda); pista.innerHTML += pista.innerHTML; /* duplicado para bucle continuo */
    bp.addEventListener('click', function () { var p = banda.classList.toggle('pausa'); bp.textContent = p ? 'Reanudar' : 'Pausar'; bp.setAttribute('aria-pressed', p); });
  }

  /* ---------- 7. Cuenta atrás hasta el lanzamiento ---------- */

  /* ---------- 8. Posts: se leen de contenido/posts.json (luego, de Supabase) ----------
     Solo se muestran los que no son borrador y cuya fecha ya ha llegado. */
  /* Escapa texto antes de meterlo en el HTML (evita inyectar código desde los datos) */
  function e(x) { return String(x == null ? '' : x).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function s_(x) { return encodeURIComponent(String(x || '')); }
  var MESES = ['ENE', 'FEB', 'MAR', 'ABR', 'MAY', 'JUN', 'JUL', 'AGO', 'SEP', 'OCT', 'NOV', 'DIC'];
  var PREVIA = location.search.indexOf('preview') > -1;
  /* Dirección de cada post: la página fija p/<slug>.html (la que lee Google y la que se comparte).
     Los posts creados desde admin.html (Supabase) no tienen página fija y usan articulo.html?slug=... */
  function urlPost(p) {
    if (p.desdeSupabase || PREVIA) return 'articulo.html?slug=' + s_(p.slug) + (PREVIA ? '&preview' : '');
    return 'p/' + s_(p.slug) + '.html';
  }
  /* Texto alternativo de la portada de un post */
  function altPortada(p) { return 'Ilustración de portada del post «' + p.titulo + '»'; }
  function tarjeta(p) {
    var f = new Date(p.publicado_en), u = urlPost(p);
    return '<article class="post rev visto"><a class="img" href="' + u + '" tabindex="-1" aria-hidden="true"><img src="' + e(p.imagen) + '" alt="' + e(altPortada(p)) + '" loading="lazy" width="1600" height="900"></a>' +
      '<div class="cuerpo"><div class="fecha"><b>' + f.getDate() + '</b><small>' + MESES[f.getMonth()] + '</small></div>' +
      '<div><h3><a href="' + u + '">' + e(p.titulo) + '</a></h3><p>' + e(p.resumen) + '</p></div></div></article>';
  }
  var posts = [];
  function pintarPosts() {
    var ahora = Date.now();
    var vis = posts.filter(function (p) { return PREVIA || (!p.borrador && new Date(p.visible_desde || p.publicado_en).getTime() <= ahora); })
                   .sort(function (a, b) { return new Date(b.publicado_en) - new Date(a.publicado_en); });
    var vac = '<div class="vacio">Todavía no hay posts publicados.</div>';
    var nov = $('#lista-novedades'), dest = $('#ultimo-post');
    if (nov) nov.innerHTML = vis.length ? vis.filter(function (p) { return p.tipo === 'novedad'; }).slice(0, 6).map(tarjeta).join('') || vac : vac;
    var fr = $('#franja-novedad');
    if (fr && vis.length) { var u = vis[0], fu = new Date(u.publicado_en);
      fr.innerHTML = '<div class="wrap"><span class="etq-fr">Última novedad</span><span class="fec-fr">' + fu.getDate() + ' ' + MESES[fu.getMonth()].toLowerCase() + ' ' + fu.getFullYear() + '</span><a href="' + urlPost(u) + '">' + e(u.novedad || u.titulo) + '</a></div>'; fr.hidden = false; }
    if (dest && vis.length) { var p = vis[0]; dest.innerHTML = '<a class="img-dest" href="' + urlPost(p) + '" tabindex="-1" aria-hidden="true"><img src="' + e(p.imagen) + '" alt="' + e(altPortada(p)) + '" width="1600" height="900"></a><span class="etq">Último post</span><h3>' + e(p.titulo) + '</h3><p>' + e(p.resumen) + '</p><a class="btn" href="' + urlPost(p) + '">Leer</a>'; }
  }
  /* Los posts solo se pintan en la portada (en las páginas de post no hace falta cargarlos) */
  if ($('#lista-novedades') || $('#ultimo-post')) Promise.all([
    fetch('contenido/posts.json', { cache: 'no-cache' }).then(function (r) { return r.json(); }).catch(function () { return []; }),
    window.DA_leerPosts ? window.DA_leerPosts() : []
  ]).then(function (r) {
    var slugs = r[0].map(function (x) { return x.slug; });
    posts = r[0].concat(r[1].filter(function (x) { return slugs.indexOf(x.slug) < 0; }).map(function (x) { x.desdeSupabase = true; return x; }));
    pintarPosts();
  });

  /* Botones «Copiar» de las páginas fijas de post: copian el texto de su atributo data-copiar */
  document.addEventListener('click', function (ev) {
    var b = ev.target.closest && ev.target.closest('[data-copiar]'); if (!b) return;
    var txt = b.getAttribute('data-copiar'), ant = b.textContent;
    (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject()).then(function () { b.textContent = 'Copiado'; }).catch(function () { window.prompt('Copia el texto:', txt); });
    setTimeout(function () { b.textContent = ant; }, 2000);
  });

  /* ---------- 9. Publicaciones del autor: filtros, buscador y "cómo citar" ---------- */
  var NOMBRES = { articulo: 'Artículo', capitulo: 'Capítulo', obra_coordinada: 'Obra coordinada', comentario: 'Comentario', otro: 'Otro', en_prensa: 'En prensa o evaluación' };
  var pubs = [], tipoSel = 'todos';
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  function enlaceDe(e) { if (!e) return ''; if (e.indexOf('doi:') === 0) return 'https://doi.org/' + e.slice(4); if (e.indexOf('dialnet:') === 0) return 'https://dialnet.unirioja.es/servlet/articulo?codigo=' + e.slice(8); return e; }
  function cita(p) { return 'Sánchez Hernández, J. (' + p.anio + '). ' + p.titulo + '. ' + p.medio + '.' + (p.enlace && p.enlace.indexOf('doi:') === 0 ? ' https://doi.org/' + p.enlace.slice(4) : ''); }
  function pintarPubs() {
    var cont = $('#lista-pubs'); if (!cont) return;
    var t = (($('#buscar-pubs') || {}).value || '').toLowerCase(), an = ($('#anio-pubs') || {}).value || '';
    var l = pubs.filter(function (p) { return (tipoSel === 'todos' || p.tipo === tipoSel) && (!an || String(p.anio) === an) && (!t || (p.titulo + ' ' + p.medio).toLowerCase().indexOf(t) > -1); })
                .sort(function (a, b) { return b.anio - a.anio; });
    $('#cuenta-pubs').textContent = l.length + ' trabajos';
    cont.innerHTML = l.map(function (p, i) {
      var url = enlaceDe(p.enlace);
      return '<li class="pub"><div class="anio">' + p.anio + '</div><div><h3>' + esc(p.titulo) + '</h3><p class="medio">' + esc(p.medio) + '</p>' +
        '<span class="tag">' + NOMBRES[p.tipo] + '</span>' + (p.estado && p.estado !== 'publicado' ? '<span class="tag">' + esc(p.estado) + '</span>' : '') + (p.nota ? '<span class="tag">' + esc(p.nota) + '</span>' : '') + '</div>' +
        '<div class="acc">' + (url ? '<a class="mini" href="' + url + '" target="_blank" rel="noopener">Ver fuente</a>' : '') + (p.pdf ? '<a class="mini" href="' + p.pdf + '" target="_blank" rel="noopener" aria-label="Abrir el PDF de ' + esc(p.titulo) + '">PDF</a>' : '') + '<button class="mini" data-cita="' + i + '" type="button">Cómo citar</button></div></li>';
    }).join('') || '<li class="vacio">No hay resultados.</li>';
    $$('[data-cita]', cont).forEach(function (b) { b.addEventListener('click', function () {
      var p = l[+b.dataset.cita], txt = cita(p);
      (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject()).then(function () { b.textContent = 'Copiada ✓'; }).catch(function () { window.prompt('Copia la cita:', txt); });
      setTimeout(function () { b.textContent = 'Cómo citar'; }, 2000);
    }); });
  }
  fetch('contenido/publicaciones.json').then(function (r) { return r.json(); }).then(function (d) {
    pubs = d;
    var dc = $('#destacadas'); if (dc) { var ds = d.filter(function (x) { return x.destacada; }); if (ds.length) { dc.hidden = false; dc.innerHTML = '<h3>Destacadas</h3><ul>' + ds.map(function (x) { var u = enlaceDe(x.enlace); return '<li><span class="anio">' + x.anio + '</span><div>' + (u ? '<a href="' + u + '" target="_blank" rel="noopener">' + esc(x.titulo) + '</a>' : esc(x.titulo)) + '<small>' + esc(x.medio) + '</small></div></li>'; }).join('') + '</ul>'; } }
    var sel = $('#anio-pubs'); if (sel) { var ys = []; d.forEach(function (p) { if (ys.indexOf(p.anio) < 0) ys.push(p.anio); }); ys.sort(function (a, b) { return b - a; }).forEach(function (y) { sel.innerHTML += '<option>' + y + '</option>'; }); }
    pintarPubs();
  }).catch(function () { var c = $('#lista-pubs'); if (c) c.innerHTML = '<li class="vacio">No se han podido cargar las publicaciones.</li>'; });
  $$('[data-tipo]').forEach(function (b) { b.addEventListener('click', function () { tipoSel = b.dataset.tipo; $$('[data-tipo]').forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); pintarPubs(); }); });
  ['buscar-pubs', 'anio-pubs'].forEach(function (id) { var e = $('#' + id); if (e) e.addEventListener('input', pintarPubs); });
})();
