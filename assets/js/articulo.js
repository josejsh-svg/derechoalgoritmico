/* Página de un post: carga contenido/posts.json y el texto en Markdown de contenido/posts/<slug>.md.
   Solo muestra posts publicados (borrador:false y fecha ya pasada). Con ?preview se pueden ver antes. */
(function () {
  var q = new URLSearchParams(location.search), slug = q.get('slug'), previa = q.has('preview');
  var cab = document.getElementById('art-cab'), cuerpo = document.getElementById('art-cuerpo'), toc = document.getElementById('art-toc');
  var MESES = ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function inline(s) {
    s = esc(s);
    s = s.replace(/\[(\d+)\]/g, '<sup class="nota"><a href="#fuentes">[$1]</a></sup>');
    s = s.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\*(.+?)\*/g, '<em>$1</em>');
    s = s.replace(/(https?:\/\/[^\s<)]+[^\s<).,;:])/g, '<a href="$1" target="_blank" rel="noopener">$1</a>');
    return s;
  }
  function md(t) {
    var out = [], lista = null, tit = [];
    t.split('\n').forEach(function (l) {
      var m;
      if (lista && !/^(- |\d+\. )/.test(l)) { out.push('</' + lista + '>'); lista = null; }
      if (/^## /.test(l)) { var x = l.slice(3), id = x.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); tit.push([id, x]); out.push('<h2 id="' + id + '">' + inline(x) + '</h2>'); }
      else if ((m = l.match(/^- (.*)/))) { if (lista !== 'ul') { if (lista) out.push('</' + lista + '>'); out.push('<ul>'); lista = 'ul'; } out.push('<li>' + inline(m[1]) + '</li>'); }
      else if ((m = l.match(/^\d+\. (.*)/))) { if (lista !== 'ol') { if (lista) out.push('</' + lista + '>'); out.push('<ol>'); lista = 'ol'; } out.push('<li>' + inline(m[1]) + '</li>'); }
      else if (l.trim()) out.push('<p>' + inline(l) + '</p>');
    });
    if (lista) out.push('</' + lista + '>');
    return { html: out.join('\n').replace('<h2 id="fuentes">', '<h2 id="fuentes">'), tit: tit };
  }
  function fallo(msg) { cuerpo.innerHTML = '<p>' + msg + ' <a href="index.html#actualidad">Volver a la actualidad</a>.</p>'; }
  if (!slug) return fallo('No se ha indicado qué post abrir.');
  fetch('contenido/posts.json', { cache: 'no-cache' }).then(function (r) { return r.json(); }).then(function (d) {
    var p = d.filter(function (x) { return x.slug === slug; })[0];
    if (p) return p;
    /* No está en el archivo local: se busca en Supabase (posts creados desde admin.html) */
    return window.DA_leerPosts(slug).then(function (l) { if (l[0]) l[0].desdeSupabase = true; return l[0]; });
  }).then(function (p) {
    if (!p) return fallo('Este post no existe.');
    var visible = !p.borrador && new Date(p.visible_desde || p.publicado_en).getTime() <= Date.now();
    if (!visible && !previa) return fallo('Este post todavía no está publicado.');
    var f = new Date(p.publicado_en);
    document.title = p.titulo + ': Derecho Algorítmico';
    var md_ = document.querySelector('meta[name=description]'); if (md_) md_.content = p.resumen;
    cab.innerHTML = '<p class="fecha-art">' + f.getDate() + ' de ' + MESES[f.getMonth()] + ' de ' + f.getFullYear() + ' · unos 5 minutos de lectura' + (!visible ? ' · VISTA PREVIA' : '') + '</p><h1>' + esc(p.titulo) + '</h1><p class="firma-art">Por <a href="index.html#autor" rel="author">José Sánchez Hernández</a></p><p class="resumen-art">' + esc(p.resumen) + '</p>' +
      '<img class="portada-art" src="' + esc(p.imagen) + '" alt="Ilustración de portada del post «' + esc(p.titulo) + '»: una red de nodos conectados en tonos grises y granate" width="1600" height="900">';
    return (p.desdeSupabase ? Promise.resolve(p.cuerpo || '') : fetch('contenido/posts/' + slug + '.md').then(function (r) { return r.text(); })).then(function (t) {
      var r = md(t); cuerpo.innerHTML = r.html;
      /* Bloque para citar y compartir (sin cookies ni rastreo: son enlaces normales) */
      var url = location.origin + location.pathname.replace(/articulo\.html$/, '') + (p.desdeSupabase ? 'articulo.html?slug=' + slug : 'p/' + slug + '.html');
      var fe = f.getDate() + ' de ' + MESES[f.getMonth()] + ' de ' + f.getFullYear();
      var citaFull = 'Sánchez Hernández, J. (' + fe + '). ' + p.titulo + '. Derecho Algorítmico. ' + url;
      var enc = encodeURIComponent, tx = enc(p.titulo + ' · Derecho Algorítmico');
      var caja = document.createElement('section'); caja.className = 'compartir'; caja.setAttribute('aria-label', 'Citar y compartir');
      caja.innerHTML = '<h2>Cita y comparte este post</h2><p class="cita-txt" id="cita-txt">' + esc(citaFull) + '</p>' +
        '<div class="acc-comp"><button type="button" class="mini" data-copia="cita">Copiar cita</button><button type="button" class="mini" data-copia="enlace">Copiar enlace</button>' +
        '<a class="mini" target="_blank" rel="noopener" href="https://www.linkedin.com/sharing/share-offsite/?url=' + enc(url) + '">LinkedIn</a>' +
        '<a class="mini" target="_blank" rel="noopener" href="https://x.com/intent/post?text=' + tx + '&url=' + enc(url) + '">X</a>' +
        '<a class="mini" href="mailto:?subject=' + tx + '&body=' + enc(url) + '">Correo</a></div>';
      cuerpo.appendChild(caja);
      caja.addEventListener('click', function (e) {
        var b = e.target.closest('[data-copia]'); if (!b) return;
        var txt = b.dataset.copia === 'cita' ? citaFull : url, ant = b.textContent;
        (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject()).then(function () { b.textContent = 'Copiado'; }).catch(function () { window.prompt('Copia el texto:', txt); });
        setTimeout(function () { b.textContent = ant; }, 2000);
      });
      toc.innerHTML = r.tit.map(function (x) { return '<li><a href="#' + x[0] + '">' + esc(x[1]) + '</a></li>'; }).join('');
    });
  }).catch(function () { fallo('No se ha podido cargar el post.'); });
})();
