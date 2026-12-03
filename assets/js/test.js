/* Test de autoevaluación sobre la Constitución Española.
   Las preguntas están en este archivo; cada una remite al artículo que la resuelve. */
(function () {
  'use strict';
  var P = [
    ['¿Cuántos artículos tiene la Constitución Española de 1978?', ['136', '169', '188', '200'], 1, 'Son 169 artículos, más 4 disposiciones adicionales, 9 transitorias, 1 derogatoria y 1 final.'],
    ['¿Cuáles son los valores superiores del ordenamiento jurídico según el art. 1.1?', ['Libertad, justicia, igualdad y pluralismo político', 'Libertad, seguridad, propiedad y legalidad', 'Dignidad, solidaridad, paz y democracia', 'Unidad, soberanía, orden y justicia'], 0, 'Art. 1.1: libertad, justicia, igualdad y pluralismo político.'],
    ['¿En quién reside la soberanía nacional?', ['En las Cortes Generales', 'En el Rey', 'En el pueblo español', 'En el Gobierno'], 2, 'Art. 1.2: la soberanía nacional reside en el pueblo español, del que emanan los poderes del Estado.'],
    ['¿Qué forma política tiene el Estado español?', ['República parlamentaria', 'Monarquía parlamentaria', 'Monarquía absoluta', 'República federal'], 1, 'Art. 1.3: la forma política del Estado español es la Monarquía parlamentaria.'],
    ['¿Qué derecho recoge el art. 24?', ['La libertad de expresión', 'La tutela judicial efectiva', 'El derecho de reunión', 'La inviolabilidad del domicilio'], 1, 'Art. 24.1: todas las personas tienen derecho a obtener la tutela efectiva de los jueces y tribunales.'],
    ['¿Qué apartado del art. 18 limita el uso de la informática para proteger el honor y la intimidad?', ['18.1', '18.2', '18.3', '18.4'], 3, 'Art. 18.4: la ley limitará el uso de la informática para garantizar el honor y la intimidad personal y familiar y el pleno ejercicio de los derechos. Es la base constitucional de la protección de datos.'],
    ['¿Ante qué órgano se interpone el recurso de amparo por violación de derechos fundamentales?', ['El Tribunal Supremo', 'El Defensor del Pueblo', 'La Audiencia Nacional', 'El Tribunal Constitucional'], 3, 'Arts. 53.2 y 161.1.b: el amparo se resuelve ante el Tribunal Constitucional, tras agotar la vía judicial ordinaria.'],
    ['¿Cuántos magistrados componen el Tribunal Constitucional?', ['9', '10', '12', '15'], 2, 'Art. 159.1: doce miembros nombrados por el Rey: cuatro a propuesta del Congreso, cuatro del Senado, dos del Gobierno y dos del CGPJ.'],
    ['¿Cuánto dura el mandato de los magistrados del Tribunal Constitucional?', ['5 años', '6 años', '9 años', '12 años'], 2, 'Art. 159.3: nueve años, con renovación por terceras partes cada tres.'],
    ['¿Qué mayoría exige la reforma ordinaria de la Constitución del art. 167?', ['Mayoría simple', 'Tres quintos de cada Cámara', 'Dos tercios del Congreso solamente', 'Unanimidad'], 1, 'Art. 167.1: tres quintos de cada Cámara. Si no hay acuerdo, comisión paritaria y, en su defecto, mayoría absoluta del Senado y dos tercios del Congreso.'],
    ['¿Cuál de estos contenidos exige el procedimiento agravado del art. 168?', ['El Título VIII (organización territorial)', 'El Título IX (Tribunal Constitucional)', 'El Título II (la Corona)', 'El Título VII (Economía y Hacienda)'], 2, 'Art. 168: revisión total, Título preliminar, sección 1.ª del Capítulo II del Título I (arts. 15 a 29) y Título II.'],
    ['¿Quién es el alto comisionado de las Cortes Generales para la defensa de los derechos del Título I?', ['El Fiscal General del Estado', 'El Defensor del Pueblo', 'El Presidente del Congreso', 'El Presidente del Tribunal Supremo'], 1, 'Art. 54: el Defensor del Pueblo, designado por las Cortes Generales.'],
    ['¿De qué se componen las Cortes Generales?', ['Solo del Congreso de los Diputados', 'Del Congreso de los Diputados y del Senado', 'Del Congreso y del Consejo de Estado', 'Del Gobierno y del Congreso'], 1, 'Art. 66.1: las Cortes Generales representan al pueblo español y están formadas por el Congreso de los Diputados y el Senado.'],
    ['¿Qué principio recoge el art. 25.1 en materia penal?', ['La presunción de inocencia', 'El principio de legalidad penal', 'La prohibición de la pena de muerte', 'El derecho a la última palabra'], 1, 'Art. 25.1: nadie puede ser condenado o sancionado por acciones u omisiones que no constituyan delito, falta o infracción administrativa según la legislación vigente en el momento.']
  ];
  var cont = document.getElementById('test');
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
