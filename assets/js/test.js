/* Test de autoevaluación sobre la Constitución Española.
   Las preguntas están en bancos.js; cada una remite al artículo que la resuelve. */
(function () {
  'use strict';
  var cont = document.getElementById('test');
  var P = (window.BANCOS || {})[cont.getAttribute('data-banco') || 'general'] || [];
  var res = document.getElementById('resultado');
  var respondidas = 0, aciertos = 0;

  P.forEach(function (q, i) {
    var f = document.createElement('fieldset');
    f.className = 'pregunta';
    var l = document.createElement('legend');
    l.textContent = (i + 1) + '. ' + q[0];
    f.appendChild(l);
    var fb = document.createElement('p');
    fb.className = 'feedback';
    fb.setAttribute('aria-live', 'polite');
    q[1].forEach(function (op, j) {
      var lab = document.createElement('label');
      var r = document.createElement('input');
      r.type = 'radio'; r.name = 'p' + i; r.value = j;
      r.addEventListener('change', function () {
        if (f.dataset.hecha) return;
        f.dataset.hecha = '1';
        respondidas++;
        var ok = j === q[2];
        if (ok) aciertos++;
        lab.classList.add(ok ? 'ok' : 'mal');
        if (!ok) f.querySelectorAll('label')[q[2]].classList.add('ok');
        f.querySelectorAll('input').forEach(function (x) { x.disabled = true; });
        fb.textContent = (ok ? 'Correcto. ' : 'No es esa. ') + q[3];
        if (respondidas === P.length) {
          res.hidden = false;
          res.textContent = 'Resultado: ' + aciertos + ' de ' + P.length + ' aciertos.';
          res.focus();
        }
      });
      lab.appendChild(r);
      lab.appendChild(document.createTextNode(' ' + op));
      f.appendChild(lab);
    });
    f.appendChild(fb);
    cont.appendChild(f);
  });

  document.getElementById('reiniciar').addEventListener('click', function () { location.reload(); });
})();
