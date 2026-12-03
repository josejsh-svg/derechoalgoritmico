/* Contador de visitas GoatCounter (sin cookies y sin datos personales).
   Se activa solo cuando pones tu código aquí. Mientras esté vacío no hace nada.
   Ejemplo: si tu panel es https://derechoalgoritmico.goatcounter.com, el código es "derechoalgoritmico". */
(function () {
  var CODIGO = 'derechoalgoritmico';
  if (!CODIGO) return;
  var s = document.createElement('script');
  s.async = true; s.src = 'https://gc.zgo.at/count.js';
  s.setAttribute('data-goatcounter', 'https://' + CODIGO + '.goatcounter.com/count');
  document.head.appendChild(s);
})();
