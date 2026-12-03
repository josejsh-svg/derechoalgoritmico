/* Glosario: filtro de términos por texto (sin tildes ni mayúsculas). */
(function () {
  'use strict';
  var items = Array.prototype.slice.call(document.querySelectorAll('.glos'));
  var q = document.getElementById('buscar-glosario');
  var cuenta = document.getElementById('cuenta-glosario');
  var vacio = document.getElementById('vacio-glosario');
  function norm(s) { return (s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); }
  function aplicar() {
    var t = norm(q.value), n = 0;
    items.forEach(function (i) {
      var ok = !t || norm(i.textContent).indexOf(t) !== -1;
      i.hidden = !ok;
      if (ok) n++;
    });
    cuenta.textContent = n + (n === 1 ? ' término' : ' términos');
    vacio.hidden = n !== 0;
  }
  q.addEventListener('input', aplicar);
  aplicar();
})();
