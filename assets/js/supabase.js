/* Lectura de posts desde Supabase (sin librerías: una petición web normal).
   Solo devuelve lo que las reglas RLS permiten al público: posts no borrador y con fecha ya pasada.
   Si Supabase no responde, la web sigue funcionando con contenido/posts.json. */
window.DA_leerPosts = function (slug) {
  var c = window.DA_CONFIG || {};
  if (!c.SUPABASE_URL || !c.SUPABASE_ANON_KEY) return Promise.resolve([]);
  var url = c.SUPABASE_URL + '/rest/v1/posts?select=*&order=publicado_en.desc' + (slug ? '&slug=eq.' + encodeURIComponent(slug) : '');
  return fetch(url, { headers: { apikey: c.SUPABASE_ANON_KEY } })
    .then(function (r) { return r.ok ? r.json() : []; })
    .then(function (l) { return l.map(function (p) { p.imagen = p.imagen || 'assets/img/tarjeta-derecho-algoritmico.png'; p.resumen = p.resumen || ''; return p; }); })
    .catch(function () { return []; });
};
