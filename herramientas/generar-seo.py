#!/usr/bin/env python3
"""Genera datos estructurados (JSON-LD) y el feed RSS a partir de contenido/*.json.

  - index.html : sustituye el bloque entre <!-- JSON-LD:inicio --> y <!-- JSON-LD:fin -->
    con Person, Blog (con los posts visibles) y ScholarlyArticle/Chapter (publicaciones).
  - feed.xml   : RSS 2.0 con los posts ya visibles.

Uso (desde la raíz del proyecto):  python3 herramientas/generar-seo.py
Ejecutarlo junto con generar-paginas.py cada vez que se añada un post o una publicación."""
import json, re, html, datetime, email.utils

BASE = "https://www.derechoalgoritmico.es"
AUTOR_ID = BASE + "/#autor"
ahora = datetime.datetime.now(datetime.timezone.utc)

posts = json.load(open("contenido/posts.json", encoding="utf-8"))
pubs = json.load(open("contenido/publicaciones.json", encoding="utf-8"))


def visible(p):
    if p.get("borrador"):
        return False
    d = datetime.datetime.fromisoformat(p.get("visible_desde") or p["publicado_en"])
    return d <= ahora


vis = sorted((p for p in posts if visible(p)), key=lambda p: p["publicado_en"], reverse=True)


def url_de(e):
    if not e:
        return None
    if e.startswith("doi:"):
        return "https://doi.org/" + e[4:]
    if e.startswith("dialnet:"):
        return "https://dialnet.unirioja.es/servlet/articulo?codigo=" + e[8:]
    return e


def revista(medio):
    return re.split(r",\s*(?:vol\.|n\.º|pp\.)", medio)[0].strip()


autor_ref = {"@id": AUTOR_ID}
persona = {
    "@type": "Person", "@id": AUTOR_ID,
    "name": "José Sánchez Hernández",
    "jobTitle": "Profesor colaborador de la Universidad de Salamanca",
    "description": "Doctor en Derecho y especialista en Derecho y Nuevas Tecnologías. "
                   "Investiga derecho de la inteligencia artificial, protección de datos en salud y derechos fundamentales.",
    "image": BASE + "/assets/img/autor/retrato.webp",
    "url": BASE + "/#autor",
    "worksFor": {"@type": "CollegeOrUniversity", "name": "Universidad de Salamanca", "url": "https://www.usal.es/"},
    "knowsAbout": ["Derecho de la inteligencia artificial", "Protección de datos en salud",
                   "Espacio Europeo de Datos de Salud", "Derechos fundamentales", "Transparencia algorítmica",
                   "Neuroderechos", "Blockchain y criptoactivos", "Ciberseguridad"],
    "sameAs": ["https://orcid.org/0009-0001-6755-4329",
               "https://dialnet.unirioja.es/servlet/autor?codigo=4093181",
               "https://www.linkedin.com/in/josesanchezhernandez/",
               "https://x.com/JoseSanchezTIC",
               "https://openalex.org/A5075717392",
               "https://www.webofscience.com/wos/author/rid/RLK-0156-2026"],
}

blog = {
    "@type": "Blog", "@id": BASE + "/#blog",
    "name": "Derecho Algorítmico",
    "alternateName": "Derecho, algoritmos e inteligencia artificial",
    "url": BASE + "/", "inLanguage": "es-ES",
    "description": "Blog sobre derecho de la inteligencia artificial, protección de datos en salud y garantías constitucionales.",
    "author": autor_ref, "publisher": autor_ref,
    "license": "https://creativecommons.org/licenses/by-nc-nd/4.0/",
    "blogPost": [{
        "@type": "BlogPosting", "headline": p["titulo"], "description": p["resumen"],
        "url": f"{BASE}/p/{p['slug']}.html", "datePublished": p["publicado_en"],
        "image": f"{BASE}/{p['imagen']}" if p.get("imagen") else None,
        "inLanguage": "es-ES", "author": autor_ref,
    } for p in vis],
}
for b in blog["blogPost"]:
    if b["image"] is None:
        del b["image"]

obras = []
for p in pubs:
    if p.get("estado") != "publicado" or p["tipo"] not in ("articulo", "capitulo"):
        continue
    o = {"@type": "ScholarlyArticle" if p["tipo"] == "articulo" else "Chapter",
         "name": p["titulo"], "author": autor_ref, "datePublished": str(p["anio"]),
         "inLanguage": "es-ES", "isPartOf": {"@type": "Periodical" if p["tipo"] == "articulo" else "Book",
                                             "name": revista(p["medio"])}}
    u = url_de(p.get("enlace"))
    if u:
        o["url"] = u
        if u.startswith("https://doi.org/"):
            o["identifier"] = {"@type": "PropertyValue", "propertyID": "DOI", "value": u[16:]}
    obras.append(o)

grafo = {"@context": "https://schema.org", "@graph": [persona, blog] + obras}
bloque = ('<!-- JSON-LD:inicio -->\n<script type="application/ld+json">\n'
          + json.dumps(grafo, ensure_ascii=False, indent=1).replace("</", "<\\/")
          + '\n</script>\n<!-- JSON-LD:fin -->')

idx = open("index.html", encoding="utf-8").read()
if "<!-- JSON-LD:inicio -->" in idx:
    idx = re.sub(r"<!-- JSON-LD:inicio -->.*?<!-- JSON-LD:fin -->", lambda m: bloque, idx, flags=re.S)
else:
    idx = idx.replace("</head>", bloque + "\n</head>", 1)
if 'type="application/rss+xml"' not in idx:
    idx = idx.replace('<link rel="canonical"',
                      '<link rel="alternate" type="application/rss+xml" title="Derecho Algorítmico" href="feed.xml">\n  <link rel="canonical"', 1)
open("index.html", "w", encoding="utf-8", newline="\n").write(idx)

# ---- feed.xml ----
e = html.escape
items = []
for p in vis:
    f = datetime.datetime.fromisoformat(p["publicado_en"])
    u = f"{BASE}/p/{p['slug']}.html"
    items.append(f"""  <item>
   <title>{e(p['titulo'])}</title>
   <link>{u}</link>
   <guid isPermaLink="true">{u}</guid>
   <pubDate>{email.utils.format_datetime(f)}</pubDate>
   <description>{e(p['resumen'])}</description>
  </item>""")
feed = f"""<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
 <channel>
  <title>Derecho Algorítmico</title>
  <link>{BASE}/</link>
  <atom:link href="{BASE}/feed.xml" rel="self" type="application/rss+xml"/>
  <description>Derecho, algoritmos e inteligencia artificial. Un post semanal de unos cinco minutos.</description>
  <language>es-ES</language>
  <managingEditor>jose_jsh@usal.es (José Sánchez Hernández)</managingEditor>
  <copyright>CC BY-NC-ND 4.0</copyright>
  <lastBuildDate>{email.utils.format_datetime(ahora)}</lastBuildDate>
{chr(10).join(items)}
 </channel>
</rss>
"""
open("feed.xml", "w", encoding="utf-8", newline="\n").write(feed)
print(f"JSON-LD: {len(obras)} publicaciones, {len(vis)} posts visibles; feed.xml escrito")
