/* Docencia, transferencia y eventos: se pintan desde contenido/actividad.json.
   Sin dependencias. Si el archivo está vacío, la sección y su entrada del menú siguen ocultas.

   Cada ficha de actividad.json (todos los campos salvo tipo, titulo y fecha son opcionales):
   {
     "tipo": "docencia" | "transferencia" | "evento",
     "subtipo": "guia" | "caso_practico" | "resena" | "material" | "innovacion"      (docencia)
                | "nota_tecnica" | "informe" | "caso_aplicado"                       (transferencia)
                | "seminario" | "jornada" | "congreso" | "taller",                   (evento)
     "titulo": "…", "resumen": "…",
     "fecha": "2027-03-10" o "2027-03-10T10:00:00+01:00", "fecha_fin": "2027-03-11",
     "entidad": "…", "lugar": "…", "horas": 4, "destinatarios": "…",
     "rol": "Organizador" | "Ponente" | "Autor" …,
     "enlace": "https://…", "doi": "10.5281/zenodo.…", "pdf": "contenido/pdf/…",
     "licencia": "CC BY-NC-ND 4.0", "verificable": "Certificado de la entidad" (texto corto)
   } */
(function () {
  'use strict';
  var sec = document.getElementById('actividad');
  if (!sec) return;
  var lista = document.getElementById('lista-actividad'), cuenta = document.getElementById('cuenta-actividad');
  var buscar = document.getElementById('buscar-actividad'), anioSel = document.getElementById('anio-actividad');
  var NOMBRES = { docencia: 'Docencia', transferencia: 'Transferencia', evento: 'Evento' };
  var SUB = { guia: 'Guía', caso_practico: 'Caso práctico', resena: 'Reseña de lectura', material: 'Material docente', innovacion: 'Innovación docente',
    nota_tecnica: 'Nota técnica', informe: 'Informe', caso_aplicado: 'Caso aplicado',
    seminario: 'Seminario', jornada: 'Jornada', congreso: 'Congreso', taller: 'Taller' };
  var MESES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
  var datos = [], tipoSel = 'todos';

  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function url(u) { return /^(https:\/\/|http:\/\/|contenido\/)/.test(u || '') ? u : ''; }
  function fecha(f) { var d = new Date(f.length === 10 ? f + 'T12:00:00' : f); return isNaN(d) ? null : d; }
  function proximo(a) { if (a.tipo !== 'evento') return false; var d = fecha(a.fecha_fin || a.fecha); if (!d) return false; if ((a.fecha_fin || a.fecha).length === 10) d.setHours(23, 59, 59); return d >= new Date(); }

  function ics(a) {
    var ini = a.fecha, fin = a.fecha_fin || a.fecha, dia = ini.length === 10;
    function f(s, suma) {
      var d = fecha(s); if (!d) return '';
      if (dia) { if (suma) d.setDate(d.getDate() + 1); return d.getFullYear() + ('0' + (d.getMonth() + 1)).slice(-2) + ('0' + d.getDate()).slice(-2); }
      return d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
    }
    function t(s) { return String(s || '').replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n'); }
    var k = dia ? ';VALUE=DATE' : '';
    var l = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Derecho Algorítmico//ES', 'BEGIN:VEVENT',
      'UID:' + (a.id || f(ini)) + '@derechoalgoritmico.es', 'DTSTAMP:' + new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, ''),
      'DTSTART' + k + ':' + f(ini), 'DTEND' + k + ':' + (dia ? f(fin, true) : f(fin)), 'SUMMARY:' + t(a.titulo)];
    if (a.lugar) l.push('LOCATION:' + t(a.lugar));
    if (a.resumen) l.push('DESCRIPTION:' + t(a.resumen));
    if (url(a.enlace)) l.push('URL:' + a.enlace);
    l.push('END:VEVENT', 'END:VCALENDAR');
    return l.join('\r\n');
  }

  function jsonld(eventos) {
    var prev = document.getElementById('ld-eventos'); if (prev) prev.remove();
    if (!eventos.length) return;
    var s = document.createElement('script'); s.type = 'application/ld+json'; s.id = 'ld-eventos';
    s.textContent = JSON.stringify(eventos.map(function (a) {
      var o = { '@context': 'https://schema.org', '@type': 'Event', name: a.titulo, startDate: a.fecha,
        eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode', eventStatus: 'https://schema.org/EventScheduled',
        organizer: { '@type': 'Person', name: 'José Sánchez Hernández' } };
      if (a.fecha_fin) o.endDate = a.fecha_fin;
      if (a.lugar) o.location = { '@type': 'Place', name: a.lugar };
      if (a.resumen) o.description = a.resumen;
      if (url(a.enlace)) o.url = a.enlace;
      return o;
    })).replace(/</g, '\\u003c');
    document.head.appendChild(s);
  }

  function pintar() {
    var q = (buscar && buscar.value || '').toLowerCase(), an = anioSel && anioSel.value || '';
    var l = datos.filter(function (a) {
      return (tipoSel === 'todos' || a.tipo === tipoSel) && (!an || String(fecha(a.fecha).getFullYear()) === an) &&
        (!q || (a.titulo + ' ' + (a.resumen || '') + ' ' + (a.entidad || '')).toLowerCase().indexOf(q) > -1);
    });
    l.sort(function (a, b) {
      var pa = proximo(a), pb = proximo(b);
      if (pa !== pb) return pa ? -1 : 1;
      var da = fecha(a.fecha), db = fecha(b.fecha);
      return pa ? da - db : db - da;
    });
    cuenta.textContent = l.length + (l.length === 1 ? ' actividad' : ' actividades');
    lista.innerHTML = l.map(function (a, i) {
      var d = fecha(a.fecha), ev = a.tipo === 'evento';
      var izq = ev ? '<div class="fecha-ev"><b>' + d.getDate() + '</b><small>' + MESES[d.getMonth()] + ' ' + d.getFullYear() + '</small></div>' : '<div class="anio">' + d.getFullYear() + '</div>';
      var meta = [a.entidad, a.lugar, a.horas ? a.horas + ' h' : '', a.destinatarios ? 'Para: ' + a.destinatarios : ''].filter(Boolean).map(esc).join(' · ');
      var tags = '<span class="tag">' + NOMBRES[a.tipo] + (a.subtipo && SUB[a.subtipo] ? ' · ' + SUB[a.subtipo] : '') + '</span>' +
        (proximo(a) ? '<span class="tag tag-prox">Próximo</span>' : '') + (a.rol ? '<span class="tag">' + esc(a.rol) + '</span>' : '') +
        (a.licencia ? '<span class="tag">' + esc(a.licencia) + '</span>' : '') + (a.verificable ? '<span class="tag">' + esc(a.verificable) + '</span>' : '');
      var acc = (url(a.enlace) ? '<a class="mini" href="' + esc(a.enlace) + '" target="_blank" rel="noopener">Ver más</a>' : '') +
        (a.doi ? '<a class="mini" href="https://doi.org/' + esc(a.doi) + '" target="_blank" rel="noopener">DOI</a>' : '') +
        (url(a.pdf) ? '<a class="mini" href="' + esc(a.pdf) + '" target="_blank" rel="noopener" aria-label="Abrir el PDF de ' + esc(a.titulo) + '">PDF</a>' : '') +
        (proximo(a) ? '<button class="mini" data-ics="' + i + '" type="button">Añadir al calendario</button>' : '');
      return '<li class="pub act' + (ev ? ' ev' : '') + '">' + izq + '<div><h3>' + esc(a.titulo) + '</h3>' + (meta ? '<p class="medio">' + meta + '</p>' : '') +
        (a.resumen ? '<p class="resumen-act">' + esc(a.resumen) + '</p>' : '') + tags + '</div><div class="acc">' + acc + '</div></li>';
    }).join('') || '<li class="vacio">No hay resultados.</li>';
    Array.prototype.forEach.call(lista.querySelectorAll('[data-ics]'), function (b) {
      b.addEventListener('click', function () {
        var a = l[+b.dataset.ics], blob = new Blob([ics(a)], { type: 'text/calendar;charset=utf-8' });
        var e = document.createElement('a'); e.href = URL.createObjectURL(blob); e.download = (a.id || 'evento') + '.ics';
        document.body.appendChild(e); e.click(); e.remove(); setTimeout(function () { URL.revokeObjectURL(e.href); }, 1000);
      });
    });
  }

  fetch('contenido/actividad.json').then(function (r) { return r.ok ? r.json() : []; }).then(function (d) {
    datos = (Array.isArray(d) ? d : []).filter(function (a) { return a && NOMBRES[a.tipo] && a.titulo && a.fecha && fecha(a.fecha); });
    if (!datos.length) return;
    sec.hidden = false;
    var m = document.getElementById('menu-actividad'); if (m) m.hidden = false;
    var ys = []; datos.forEach(function (a) { var y = fecha(a.fecha).getFullYear(); if (ys.indexOf(y) < 0) ys.push(y); });
    ys.sort(function (a, b) { return b - a; }).forEach(function (y) { anioSel.insertAdjacentHTML('beforeend', '<option>' + y + '</option>'); });
    Array.prototype.forEach.call(document.querySelectorAll('[data-act]'), function (b) {
      var n = b.dataset.act === 'todos' ? datos.length : datos.filter(function (a) { return a.tipo === b.dataset.act; }).length;
      if (!n) b.hidden = true; else if (b.dataset.act !== 'todos') b.insertAdjacentHTML('beforeend', ' <span class="n">' + n + '</span>');
      b.addEventListener('click', function () {
        tipoSel = b.dataset.act;
        Array.prototype.forEach.call(document.querySelectorAll('[data-act]'), function (x) { x.setAttribute('aria-pressed', x === b); });
        pintar();
      });
    });
    jsonld(datos.filter(function (a) { return a.tipo === 'evento'; }));
    pintar();
  }).catch(function () {});
  [buscar, anioSel].forEach(function (e) { if (e) e.addEventListener('input', pintar); });
})();
