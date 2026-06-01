/* ============================================================
   Derecho Algorítmico — search-filter.js
   Solo se carga en publicaciones.html.
   Funciones: búsqueda en vivo + filtro de categorías.
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {

  /* ── Referencias al DOM ────────────────────────────────── */
  var inputBuscador = document.getElementById('buscador');
  var tarjetas = document.querySelectorAll('.pub-card');
  var chips = document.querySelectorAll('.filter-chip');
  var contador = document.getElementById('contadorResultados');
  var estadoVacio = document.getElementById('estadoVacio');

  if (!inputBuscador || !tarjetas.length) return;

  /* Categoría activa; '' significa "todas" */
  var categoriaActiva = '';

  /* ── Normalizar texto para comparar sin acentos ────────── */
  function normalizar(str) {
    return str
      .toLowerCase()
      .normalize('NFD')
      .replace(/[̀-ͯ]/g, '') // eliminar diacríticos
      .trim();
  }

  /* ── Filtrar tarjetas ──────────────────────────────────── */
  function filtrar() {
    var termino = normalizar(inputBuscador.value);
    var visibles = 0;

    tarjetas.forEach(function (tarjeta) {
      var titulo   = normalizar(tarjeta.dataset.title   || '');
      var extracto = normalizar(tarjeta.dataset.excerpt || '');
      var categoria = tarjeta.dataset.category || '';

      /* Condición de búsqueda */
      var coincideBusqueda = termino === '' ||
        titulo.includes(termino) ||
        extracto.includes(termino);

      /* Condición de categoría */
      var coincideCategoria = categoriaActiva === '' ||
        categoria === categoriaActiva;

      /* Mostrar/ocultar */
      var visible = coincideBusqueda && coincideCategoria;
      tarjeta.style.display = visible ? '' : 'none';
      if (visible) visibles++;
    });

    /* Actualizar contador */
    if (contador) {
      contador.textContent = visibles === 1
        ? '1 publicación'
        : visibles + ' publicaciones';
    }

    /* Mostrar estado vacío si no hay resultados */
    if (estadoVacio) {
      estadoVacio.style.display = visibles === 0 ? 'block' : 'none';
    }
  }

  /* ── Eventos: búsqueda al escribir ──────────────────────── */
  inputBuscador.addEventListener('input', filtrar);

  /* ── Eventos: chips de categoría ────────────────────────── */
  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      /* Desactivar todos, activar el pulsado */
      chips.forEach(function (c) { c.classList.remove('is-active'); });
      chip.classList.add('is-active');

      /* La chip "Todas" no filtra por categoría */
      categoriaActiva = chip.dataset.filter === 'todas' ? '' : chip.dataset.filter;

      filtrar();
    });
  });

  /* ── Inicializar contador ───────────────────────────────── */
  filtrar();
});
