# Derecho Algorítmico — Sitio web estático

Revista digital sobre Derecho e inteligencia artificial.  
**URL de producción:** https://www.derechoalgoritmico.es

---

## Estructura de archivos

```
derechoalgoritmico/
├── index.html              → Página de inicio
├── publicaciones.html      → Listado de publicaciones + buscador
├── categorias.html         → 10 categorías temáticas
├── recursos.html           → Normativa, bases de datos y herramientas
├── multimedia.html         → Vídeos y ponencias (facades YouTube)
├── sobre.html              → Sobre el proyecto
├── contacto.html           → Formulario de contacto + newsletter
├── legal.html              → Aviso legal, privacidad y cookies
├── 404.html                → Página de error personalizada
├── robots.txt
├── sitemap.xml
├── _headers                → Cabeceras HTTP (Cloudflare Pages)
├── _redirects              → Redirecciones (Cloudflare Pages)
├── assets/
│   ├── css/styles.css      → Hoja de estilos única (custom properties)
│   ├── js/main.js          → Tema, nav móvil, año, facades YouTube
│   ├── js/search-filter.js → Buscador y filtros (solo publicaciones.html)
│   └── img/                → SVG editoriales (art-1..8, hero, favicon, og)
└── articulos/
    ├── ia-debido-proceso.html
    ├── transparencia-actos-administrativos.html
    └── sesgo-igualdad-control.html
```

---

## Cómo editar el contenido

### Añadir un artículo nuevo
1. Duplica `articulos/ia-debido-proceso.html`.
2. Cambia el `<title>`, `<meta name="description">`, el eyebrow (categoría), el H1 y el cuerpo del artículo.
3. Actualiza el JSON-LD (`headline`, `datePublished`, `url`).
4. Añade una tarjeta nueva en `publicaciones.html` con los atributos `data-category`, `data-title` y `data-excerpt`.
5. Añade la URL al `sitemap.xml`.

### Cambiar la paleta de colores
Edita las variables CSS en `assets/css/styles.css`, sección `:root` (modo claro) y `[data-theme="dark"]` (modo oscuro).

### Activar el formulario de contacto
1. Regístrate en [Formspree](https://formspree.io/) (plan gratuito disponible).
2. En `contacto.html`, sustituye `TU_ID` en `action="https://formspree.io/f/TU_ID"` por tu identificador real.

### Añadir vídeos de YouTube
En `multimedia.html` (y en `index.html` para los de la home), localiza cada `<div class="yt-facade" data-yt="VIDEO_ID">` y sustituye `VIDEO_ID` por el identificador del vídeo (los caracteres tras `watch?v=` en la URL de YouTube).

### Cambiar el correo de contacto
Busca `hola@derechoalgoritmico.es` en todos los archivos HTML y sustitúyelo por tu dirección real.

---

## Despliegue en Cloudflare Pages

1. Sube la carpeta a un repositorio de GitHub o GitLab.
2. En el panel de Cloudflare Pages, conecta el repositorio.
3. Deja el campo "Build command" **vacío** (sitio estático, sin build step).
4. Directorio de publicación: `/` (raíz del repositorio).
5. Añade el dominio personalizado `www.derechoalgoritmico.es` desde el panel.

Los archivos `_headers` y `_redirects` son interpretados automáticamente por Cloudflare Pages.

---

## Licencia

Los contenidos originales se publican bajo [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/) salvo indicación contraria.
