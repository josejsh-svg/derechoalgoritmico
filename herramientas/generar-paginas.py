#!/usr/bin/env python3
"""Genera, a partir de contenido/posts.json:
  - p/<slug>.html : la página COMPLETA de cada post ya visible (texto, índice, firma, cita y
    etiquetas para Google y redes). Es la dirección que se enlaza desde la portada y la que se
    comparte. Google la lee entera sin ejecutar JavaScript.
    Si el post aún no es visible (borrador o fecha de visible_desde futura), se genera una página
    ligera que redirige a articulo.html?slug=..., que lo oculta hasta su fecha.
  - sitemap.xml y robots.txt
Usa articulo.html como plantilla (cabecera, menú y pie idénticos al resto del sitio).
Uso (desde la raíz del proyecto):  python3 herramientas/generar-paginas.py
Hay que ejecutarlo cada vez que se añade o cambia un post, y otra vez cuando llegue la fecha de
visible_desde de un post programado (para que su página pase a ser completa)."""
import json, html, os, re, datetime, unicodedata

BASE = "https://www.derechoalgoritmico.es"
AUTOR = "José Sánchez Hernández"
MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto",
         "septiembre", "octubre", "noviembre", "diciembre"]
ahora = datetime.datetime.now(datetime.timezone.utc)
posts = json.load(open("contenido/posts.json", encoding="utf-8"))
plantilla_art = open("articulo.html", encoding="utf-8").read()
os.makedirs("p", exist_ok=True)
for f in os.listdir("p"):
    if f.endswith(".html"): os.remove(os.path.join("p", f))

esc = lambda s: html.escape(str(s), quote=True)


# ---------- Markdown -> HTML (mismas reglas que assets/js/articulo.js) ----------
def inline(s, slug):
    s = esc(s)
    s = re.sub(r"\[(\d+)\]", r'<sup class="nota"><a href="p/%s.html#fuentes">[\1]</a></sup>' % slug, s)
    s = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", s)
    s = re.sub(r"\*(.+?)\*", r"<em>\1</em>", s)
    s = re.sub(r"(https?://[^\s<)]+[^\s<).,;:])", r'<a href="\1" target="_blank" rel="noopener">\1</a>', s)
    return s


def ancla(x):
    x = unicodedata.normalize("NFD", x.lower())
    x = "".join(c for c in x if not unicodedata.combining(c))
    return re.sub(r"[^a-z0-9]+", "-", x).strip("-")


def md(t, slug):
    out, lista, tit = [], None, []
    for l in t.split("\n"):
        l = l.rstrip("\r")
        if lista and not re.match(r"^(- |\d+\. )", l):
            out.append("</%s>" % lista); lista = None
        m1, m2 = re.match(r"^- (.*)", l), re.match(r"^\d+\. (.*)", l)
        if l.startswith("## "):
            x = l[3:]; i = ancla(x); tit.append((i, x))
            out.append('<h2 id="%s">%s</h2>' % (i, inline(x, slug)))
        elif m1 or m2:
            tipo = "ul" if m1 else "ol"
            if lista != tipo:
                if lista: out.append("</%s>" % lista)
                out.append("<%s>" % tipo); lista = tipo
            out.append("<li>%s</li>" % inline((m1 or m2).group(1), slug))
        elif l.strip():
            out.append("<p>%s</p>" % inline(l, slug))
    if lista: out.append("</%s>" % lista)
    return "\n".join(out), tit


def visible(p):
    if p.get("borrador"): return False
    return datetime.datetime.fromisoformat(p.get("visible_desde") or p["publicado_en"]) <= ahora


# ---------- Página ligera (post aún no visible) ----------
LIGERA = """<!doctype html>
<html lang="es"><head><meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self' 'unsafe-inline' https://gc.zgo.at; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: https:; connect-src 'self' https://xbaoyjyfweglibpkhslu.supabase.co https://derechoalgoritmico.goatcounter.com; object-src 'none'; base-uri 'self'; form-action 'self'; upgrade-insecure-requests">
<title>{t} | Derecho Algorítmico</title>
<meta name="robots" content="noindex">
<meta http-equiv="refresh" content="0;url=../articulo.html?slug={s}">
<script>location.replace("../articulo.html?slug={s}"+location.search.replace("?","&"))</script></head>
<body><p><a href="../articulo.html?slug={s}">{t}</a></p></body></html>
"""


CUADERNO_1 = {"ehds-uso-secundario-entrenar-algoritmos", "datos-de-salud-para-detectar-sesgos",
              "quien-ha-mirado-mi-historia-clinica", "dos-de-diciembre-reglamento-ia"}


def pagina_completa(p):
    s, url = p["slug"], "%s/p/%s.html" % (BASE, p["slug"])
    img_png = BASE + "/" + p["imagen"].replace(".webp", ".png")
    f = datetime.datetime.fromisoformat(p["publicado_en"])
    fecha = "%d de %s de %d" % (f.day, MESES[f.month - 1], f.year)
    cuerpo, tit = md(open("contenido/posts/%s.md" % s, encoding="utf-8").read(), s)
    t, r = esc(p["titulo"]), esc(p["resumen"])
    ld = {
        "@context": "https://schema.org", "@type": "BlogPosting",
        "headline": p["titulo"], "description": p["resumen"], "image": img_png,
        "datePublished": p["publicado_en"], "inLanguage": "es-ES", "url": url,
        "mainEntityOfPage": url,
        "author": {"@type": "Person", "@id": BASE + "/#autor", "name": AUTOR, "url": BASE + "/#autor"},
        "publisher": {"@type": "Person", "@id": BASE + "/#autor", "name": AUTOR},
        "isPartOf": {"@type": "Blog", "name": "Derecho Algorítmico", "url": BASE + "/"},
        "license": "https://creativecommons.org/licenses/by-nc-nd/4.0/",
    }
    cabeza = (
        '<title>%s | Derecho Algorítmico</title>\n'
        '  <base href="/">\n'
        '  <link rel="canonical" href="%s">\n'
        '  <meta name="author" content="%s">\n'
        '  <meta property="og:type" content="article"><meta property="og:site_name" content="Derecho Algorítmico">\n'
        '  <meta property="og:title" content="%s"><meta property="og:description" content="%s">\n'
        '  <meta property="og:url" content="%s"><meta property="og:image" content="%s">\n'
        '  <meta property="og:locale" content="es_ES"><meta property="article:author" content="%s">\n'
        '  <meta property="article:published_time" content="%s">\n'
        '  <meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="%s">\n'
        '  <meta name="twitter:description" content="%s"><meta name="twitter:image" content="%s">\n'
        '  <script type="application/ld+json">%s</script>'
    ) % (t, url, AUTOR, t, r, url, img_png, AUTOR, p["publicado_en"], t, r, img_png,
         json.dumps(ld, ensure_ascii=False).replace("</", "<\\/"))
    cab = ('<header id="art-cab"><p class="fecha-art"><time datetime="%s">%s</time> · unos 5 minutos de lectura</p>'
           '<h1>%s</h1><p class="firma-art">Por <a href="index.html#autor" rel="author">%s</a></p>'
           '<p class="resumen-art">%s</p>'
           '<img class="portada-art" src="%s" alt="Ilustración de portada del post «%s»: una red de nodos conectados en tonos grises y granate" width="1600" height="900"></header>'
           ) % (esc(p["publicado_en"]), fecha, t, AUTOR, r, esc(p["imagen"]), t)
    toc = '<ol id="art-toc">%s</ol>' % "".join(
        '<li><a href="p/%s.html#%s">%s</a></li>' % (s, i, esc(x)) for i, x in tit)
    cita = "Sánchez Hernández, J. (%s). %s. Derecho Algorítmico. %s" % (fecha, p["titulo"], url)
    # Posts recogidos en un cuaderno depositado en Zenodo: se añade su cita con DOI
    cuaderno = ""
    if s in CUADERNO_1:
        doi = "https://doi.org/10.5281/zenodo.24969693"
        cuaderno = ('<p class="cita-txt">Versión con DOI: Sánchez Hernández, J. (2026). <em>Derecho Algorítmico. Cuaderno n.º 1 '
                    '(diciembre de 2026): datos de salud, Espacio Europeo de Datos de Salud y Reglamento de inteligencia artificial</em>. '
                    'Zenodo. <a href="%s" target="_blank" rel="noopener">%s</a></p>' % (doi, doi))
    from urllib.parse import quote
    tx = quote(p["titulo"] + " · Derecho Algorítmico")
    compartir = (
        '<section class="compartir" aria-label="Citar y compartir"><h2>Cita y comparte este post</h2>'
        '<p class="cita-txt">%s</p>' + cuaderno + '<div class="acc-comp">'
        '<button type="button" class="mini" data-copiar="%s">Copiar cita</button>'
        '<button type="button" class="mini" data-copiar="%s">Copiar enlace</button>'
        '<a class="mini" target="_blank" rel="noopener" href="https://www.linkedin.com/sharing/share-offsite/?url=%s">LinkedIn</a>'
        '<a class="mini" target="_blank" rel="noopener" href="https://x.com/intent/post?text=%s&amp;url=%s">X</a>'
        '<a class="mini" href="mailto:?subject=%s&amp;body=%s">Correo</a></div></section>'
    ) % (esc(cita), esc(cita), esc(url), quote(url, safe=""), tx, quote(url, safe=""), tx, quote(url, safe=""))

    h = plantilla_art
    cambios = [
        ("<title>Derecho Algorítmico</title>", cabeza),
        ('<meta name="description" content="Post de Derecho Algorítmico.">', '<meta name="description" content="%s">' % r),
        ('<header id="art-cab"></header>', cab),
        ('<ol id="art-toc"></ol>', toc),
        ('<div id="art-cuerpo" class="art-texto"><p>Cargando…</p></div>',
         '<div id="art-cuerpo" class="art-texto">\n%s\n%s</div>' % (cuerpo, compartir)),
        ('<script src="assets/js/config.js"></script>\n', ""),
        ('<script src="assets/js/supabase.js?v=1"></script>\n', ""),
        ('<script src="assets/js/articulo.js?v=7" defer></script>\n', ""),
    ]
    for viejo, nuevo in cambios:
        if h.count(viejo) != 1:
            raise SystemExit("articulo.html ha cambiado; no encuentro: " + viejo)
        h = h.replace(viejo, nuevo)
    return h


urls = [(BASE + "/", "weekly", "1.0"), (BASE + "/estudio.html", "monthly", "0.7"), (BASE + "/test-constitucion.html", "monthly", "0.6"), (BASE + "/test-derechos.html", "monthly", "0.6"), (BASE + "/test-territorial.html", "monthly", "0.6"), (BASE + "/test-poderes.html", "monthly", "0.6"), (BASE + "/casos-practicos.html", "monthly", "0.6"), (BASE + "/glosario-constitucional.html", "monthly", "0.6"), (BASE + "/jurisprudencia-tc.html", "monthly", "0.6"), (BASE + "/tutor/", "monthly", "0.7"), (BASE + "/legal.html", "yearly", "0.2")]
n_completas = n_ligeras = 0
for p in posts:
    if p.get("borrador"): continue
    ruta = "p/%s.html" % p["slug"]
    if visible(p):
        open(ruta, "w", encoding="utf-8", newline="\n").write(pagina_completa(p))
        urls.append(("%s/%s" % (BASE, ruta), "monthly", "0.8")); n_completas += 1
    else:
        open(ruta, "w", encoding="utf-8", newline="\n").write(LIGERA.format(t=esc(p["titulo"]), s=p["slug"])); n_ligeras += 1
hoy = datetime.date.today().isoformat()
open("sitemap.xml", "w", encoding="utf-8").write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    "".join("  <url><loc>%s</loc><lastmod>%s</lastmod><changefreq>%s</changefreq><priority>%s</priority></url>\n" % (u, hoy, c, pr) for u, c, pr in urls) + "</urlset>\n")
open("robots.txt", "w", encoding="utf-8").write("User-agent: *\nAllow: /\nDisallow: /admin.html\nSitemap: %s/sitemap.xml\n" % BASE)
print("Páginas de post: %d completas y %d programadas (redirigen hasta su fecha); sitemap.xml y robots.txt" % (n_completas, n_ligeras))
