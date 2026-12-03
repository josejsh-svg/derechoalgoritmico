/* Efectos de la portada: peso variable + texto dividido en el título, e inclinación 3D de la red.
   Sin dependencias. Respeta prefers-reduced-motion y deja el título accesible (aria-label). */
(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hero = document.querySelector('.hero');
  var h1 = document.querySelector('.hero h1');
  if (!hero || !h1) return;

  var BASE = 500, PICO = 880; // eje wght de Fraunces (100–900)

  /* ---------- 1. Texto dividido: letra a letra, palabras que no se parten ---------- */
  var etiqueta = h1.textContent.replace(/\s+/g, ' ').trim();
  var letras = [];

  function dividir(nodo, destino) {
    Array.prototype.forEach.call(nodo.childNodes, function (n) {
      if (n.nodeType === 3) {
        n.textContent.split(/(\s+)/).forEach(function (trozo) {
          if (!trozo) return;
          if (/^\s+$/.test(trozo)) { destino.appendChild(document.createTextNode(' ')); return; }
          var palabra = document.createElement('span');
          palabra.className = 'sp';
          Array.prototype.forEach.call(trozo, function (c) {
            var s = document.createElement('span');
            s.className = 'sc';
            s.textContent = c;
            s.style.setProperty('--i', letras.length);
            palabra.appendChild(s);
            letras.push({ el: s, w: BASE, cx: 0, cy: 0 });
          });
          destino.appendChild(palabra);
        });
      } else if (n.nodeType === 1) {
        var copia = n.cloneNode(false);
        dividir(n, copia);
        destino.appendChild(copia);
      }
    });
  }

  var origen = h1.cloneNode(true);
  h1.textContent = '';
  dividir(origen, h1);
  h1.setAttribute('aria-label', etiqueta);
  Array.prototype.forEach.call(h1.children, function (h) { h.setAttribute('aria-hidden', 'true'); });
  h1.classList.add('dividido');

  /* Fija los saltos de línea que elige el navegador con el peso base: así, al engordar
     las letras, el título no se recoloca ni salta de línea. */
  var fijado = false;
  function fijarLineas() {
    Array.prototype.forEach.call(h1.querySelectorAll('br.sb'), function (b) { b.remove(); });
    h1.classList.remove('fijo');
    h1.classList.add('medida'); // sin animación y con peso alto: el reparto vale también con las letras engordadas
    var palabras = h1.querySelectorAll('.sp'), ultimo = null;
    Array.prototype.forEach.call(palabras, function (p) {
      var top = p.offsetTop;
      if (ultimo !== null && top > ultimo + 2) {
        var br = document.createElement('br');
        br.className = 'sb';
        p.parentNode.insertBefore(br, p);
      }
      ultimo = top;
    });
    h1.classList.remove('medida');
    h1.classList.add('fijo');
    medir();
    fijado = true;
  }

  function medir() {
    letras.forEach(function (l) {
      var r = l.el.getBoundingClientRect();
      l.cx = r.left + r.width / 2;
      l.cy = r.top + r.height / 2;
    });
  }

  /* ---------- 2. Peso variable según la cercanía del puntero ---------- */
  var punt = { x: -9999, y: -9999, dentro: false };
  var raf = 0;

  function pintar() {
    raf = 0;
    var fs = parseFloat(getComputedStyle(h1).fontSize) || 80;
    var radio = fs * 1.7, activo = false;
    letras.forEach(function (l) {
      var d = Math.hypot(punt.x - l.cx, (punt.y - l.cy) * 1.25);
      var objetivo = punt.dentro ? BASE + (PICO - BASE) * Math.exp(-Math.pow(d / radio, 2)) : BASE;
      l.w += (objetivo - l.w) * 0.16;
      if (Math.abs(objetivo - l.w) > 0.6) activo = true; else l.w = objetivo;
      l.el.style.setProperty('--w', l.w.toFixed(1));
    });
    if (activo) raf = requestAnimationFrame(pintar);
  }
  function despertar() { if (!raf) raf = requestAnimationFrame(pintar); }

  /* ---------- 3. Inclinación 3D de la red (el vector de la derecha) ---------- */
  var red = document.querySelector('.hero-red');
  var svg = red && red.querySelector('svg');
  var capas = [];
  if (svg) {
    // [elemento, profundidad en px de la ilusión de paralaje]
    var hijos = svg.children;
    if (hijos.length >= 4) capas = [[hijos[0], 0], [hijos[1], 7], [hijos[2], 12], [hijos[3], 18]];
  }
  var tilt = { rx: 0, ry: 0, tx: 0, ty: 0, objRx: 0, objRy: 0, activo: false, raf: 0 };
  var MAX = 16; // grados

  function pintarTilt() {
    tilt.raf = 0;
    tilt.rx += (tilt.objRx - tilt.rx) * 0.09;
    tilt.ry += (tilt.objRy - tilt.ry) * 0.09;
    var quieto = Math.abs(tilt.objRx - tilt.rx) < 0.02 && Math.abs(tilt.objRy - tilt.ry) < 0.02;
    if (quieto) { tilt.rx = tilt.objRx; tilt.ry = tilt.objRy; }
    svg.style.transform = 'rotateX(' + tilt.rx.toFixed(2) + 'deg) rotateY(' + tilt.ry.toFixed(2) + 'deg)';
    var nx = tilt.ry / MAX, ny = -tilt.rx / MAX; // -1..1
    capas.forEach(function (c) {
      c[0].style.transform = 'translate(' + (nx * c[1]).toFixed(2) + 'px,' + (ny * c[1]).toFixed(2) + 'px)';
    });
    if (!quieto) tilt.raf = requestAnimationFrame(pintarTilt);
  }
  function despertarTilt() { if (!tilt.raf) tilt.raf = requestAnimationFrame(pintarTilt); }

  function alMover(e) {
    punt.x = e.clientX; punt.y = e.clientY; punt.dentro = true;
    despertar();
    if (svg) {
      var r = hero.getBoundingClientRect();
      var rr = red.getBoundingClientRect();
      var cx = rr.left + rr.width / 2, cy = rr.top + rr.height / 2;
      // Ángulo según la posición del puntero respecto al centro del vector, acotado a ±1.
      var nx = Math.max(-1, Math.min(1, (e.clientX - cx) / (r.width * 0.5)));
      var ny = Math.max(-1, Math.min(1, (e.clientY - cy) / (r.height * 0.7)));
      tilt.objRy = nx * MAX;
      tilt.objRx = -ny * MAX;
      despertarTilt();
    }
  }
  function alSalir() {
    punt.dentro = false; despertar();
    tilt.objRx = 0; tilt.objRy = 0; if (svg) despertarTilt();
  }

  if (!reduce) {
    hero.addEventListener('pointermove', alMover, { passive: true });
    hero.addEventListener('pointerleave', alSalir);
    hero.addEventListener('pointercancel', alSalir);
    window.addEventListener('scroll', function () { if (fijado) medir(); }, { passive: true });
  }

  /* ---------- 4. Arranque y recolocación ---------- */
  var fuentes = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
  fuentes.then(function () { requestAnimationFrame(fijarLineas); });

  var t;
  window.addEventListener('resize', function () {
    clearTimeout(t);
    t = setTimeout(function () { if (fijado) fijarLineas(); }, 150);
  });
})();
