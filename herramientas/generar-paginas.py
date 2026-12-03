#!/usr/bin/env python3
"""Genera, a partir de contenido/posts.json:
  - p/<slug>.html : página ligera con las etiquetas para redes sociales (título, resumen e imagen
    propios de cada post) que redirige a articulo.html?slug=... Es la dirección que se comparte.
  - sitemap.xml y robots.txt
Uso (desde la raíz del proyecto):  python3 herramientas/generar-paginas.py
Hay que ejecutarlo cada vez que se añade o cambia un post."""
import json, html, os, datetime
BASE = "https://www.derechoalgoritmico.es"
posts = json.load(open("contenido/posts.json", encoding="utf-8"))
os.makedirs("p", exist_ok=True)
for f in os.listdir("p"):
    if f.endswith(".html"): os.remove(os.path.join("p", f))
PLANTILLA = """<!doctype html>
<html lang="es"><head><meta charset="utf-8">
<title>{t} | Derecho Algorítmico</title>
<meta name="description" content="{r}">
<link rel="canonical" href="{base}/p/{s}.html">
<meta property="og:type" content="article"><meta property="og:site_name" content="Derecho Algorítmico">
<meta property="og:title" content="{t}"><meta property="og:description" content="{r}">
<meta property="og:url" content="{base}/p/{s}.html"><meta property="og:image" content="{base}/{img}">
<meta property="og:locale" content="es_ES"><meta property="article:author" content="José Sánchez Hernández">
<meta property="article:published_time" content="{d}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="{t}">
<meta name="twitter:description" content="{r}"><meta name="twitter:image" content="{base}/{img}">
<meta http-equiv="refresh" content="0;url=../articulo.html?slug={s}">
<script>location.replace("../articulo.html?slug={s}"+location.search.replace("?","&"))</script></head>
<body><p><a href="../articulo.html?slug={s}">{t}</a></p></body></html>
"""
urls = [(BASE + "/", "weekly", "1.0"), (BASE + "/estudio.html", "monthly", "0.7"), (BASE + "/test-constitucion.html", "monthly", "0.6"), (BASE + "/test-derechos.html", "monthly", "0.6"), (BASE + "/test-territorial.html", "monthly", "0.6"), (BASE + "/test-poderes.html", "monthly", "0.6"), (BASE + "/casos-practicos.html", "monthly", "0.6"), (BASE + "/glosario-constitucional.html", "monthly", "0.6"), (BASE + "/jurisprudencia-tc.html", "monthly", "0.6"), (BASE + "/tutor/", "monthly", "0.7"), (BASE + "/legal.html", "yearly", "0.2")]
for p in posts:
    if p.get("borrador"): continue
    img = p["imagen"].replace(".webp", ".png")
    open("p/%s.html" % p["slug"], "w", encoding="utf-8").write(PLANTILLA.format(
        t=html.escape(p["titulo"]), r=html.escape(p["resumen"]), s=p["slug"], img=img, d=p["publicado_en"], base=BASE))
    urls.append(("%s/p/%s.html" % (BASE, p["slug"]), "monthly", "0.8"))
hoy = datetime.date.today().isoformat()
open("sitemap.xml", "w", encoding="utf-8").write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    "".join("  <url><loc>%s</loc><lastmod>%s</lastmod><changefreq>%s</changefreq><priority>%s</priority></url>\n" % (u, hoy, c, pr) for u, c, pr in urls) + "</urlset>\n")
open("robots.txt", "w", encoding="utf-8").write("User-agent: *\nAllow: /\nDisallow: /admin.html\nSitemap: %s/sitemap.xml\n" % BASE)
print("Generadas %d páginas de posts, sitemap.xml y robots.txt" % (len(urls) - 8))
