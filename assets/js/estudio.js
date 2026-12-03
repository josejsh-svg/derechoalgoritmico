/* Recursos para estudio: filtros por tipo y buscador.
   Las tarjetas están escritas en el HTML (para que se indexen); este script solo las muestra u oculta.
   Para añadir un recurso basta con copiar una tarjeta de estudio.html y cambiar su contenido y su data-tipo. */
(function () {
  'use strict';
  var tarjetas = Array.prototype.slice.call(document.querySelectorAll('.recurso'));
  var chips = Array.prototype.slice.call(document.querySelectorAll('.chip[data-tipo]'));
  var buscador = document.getElementById('buscar-recurso');
  var cuenta = document.getElementById('cuenta-recursos');
  var vacio = document.getElementById('vacio-recursos');
  var tipo = 'todo';

  // Quita tildes y mayúsculas para que la búsqueda sea tolerante
  function norm(s) { return (s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); }

  function aplicar() {
    var q = norm(buscador ? buscador.value : '');
    var n = 0;
    tarjetas.forEach(function (t) {
      var ok = (tipo === 'todo' || t.getAttribute('data-tipo') === tipo) && (!q || norm(t.textContent).indexOf(q) !== -1);
      t.hidden = !ok;
      if (ok) n++;
    });
    Array.prototype.forEach.call(document.querySelectorAll('.bloque-estudio'), function (b) {
      b.hidden = !b.querySelector('.recurso:not([hidden])');
    });
    if (cuenta) cuenta.textContent = n + (n === 1 ? ' recurso' : ' recursos');
    if (vacio) vacio.hidden = n !== 0;
  }

  chips.forEach(function (c) {
    c.addEventListener('click', function () {
      tipo = c.getAttribute('data-tipo');
      chips.forEach(function (o) { o.setAttribute('aria-pressed', o === c ? 'true' : 'false'); });
      aplicar();
    });
  });
  if (buscador) buscador.addEventListener('input', aplicar);
  aplicar();
})();
