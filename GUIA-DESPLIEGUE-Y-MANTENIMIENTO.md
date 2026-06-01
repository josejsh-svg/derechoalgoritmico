# Guía de despliegue y mantenimiento — Derecho Algorítmico

Todo lo necesario para publicar el sitio **gratis** en `www.derechoalgoritmico.es` y mantenerlo después.

---

## PARTE A · DESPLIEGUE GRATUITO EN CLOUDFLARE PAGES

Tienes dos caminos. El **Camino 1 (subida directa)** es el más simple si no usas Git. El **Camino 2 (con GitHub)** es el recomendado a medio plazo porque cada cambio que subas se publica solo.

### Requisitos previos
- Una cuenta gratuita en Cloudflare: https://dash.cloudflare.com/sign-up
- El dominio `derechoalgoritmico.es` (puedes comprarlo en cualquier registrador; para gestionarlo cómodamente, lo ideal es tenerlo en Cloudflare, ver Parte A.4).

### A.1 · Camino 1 — Subida directa (sin Git, lo más rápido)
1. Entra en el panel de Cloudflare → **Workers & Pages** → **Create application** → pestaña **Pages** → **Upload assets**.
2. Nombre del proyecto: `derechoalgoritmico`.
3. Arrastra **el contenido** de la carpeta `C:\Users\Pepe\derechoalgoritmico\` (¡los archivos directamente, NO la carpeta que los contiene — `index.html` debe quedar en la raíz!). Puedes excluir `BUILD-SPEC.md` y los `.md` de documentación; no molestan, pero no hacen falta en producción.
4. **Deploy site**. En segundos tendrás una URL tipo `https://derechoalgoritmico.pages.dev`.
5. Para actualizar en el futuro: vuelves a este proyecto → **Create new deployment** → subes la carpeta otra vez.

### A.2 · Camino 2 — Con GitHub (recomendado: despliegue automático)
1. Crea un repositorio gratuito en GitHub (p. ej. `derechoalgoritmico-web`) y sube el contenido de la carpeta. Desde PowerShell, dentro de `C:\Users\Pepe\derechoalgoritmico`:
   ```powershell
   git init
   git add .
   git commit -m "Sitio inicial Derecho Algorítmico"
   git branch -M main
   git remote add origin https://github.com/TU_USUARIO/derechoalgoritmico-web.git
   git push -u origin main
   ```
2. En Cloudflare → **Workers & Pages** → **Create application** → **Pages** → **Connect to Git** → autoriza GitHub y elige el repo.
3. Configuración de build:
   - **Framework preset:** `None`.
   - **Build command:** (déjalo vacío).
   - **Build output directory:** `/` (la raíz).
4. **Save and Deploy**. A partir de ahora, cada `git push` republica el sitio automáticamente.

### A.3 · Conectar tu dominio personalizado
1. En el proyecto de Pages → pestaña **Custom domains** → **Set up a custom domain**.
2. Añade primero `www.derechoalgoritmico.es` y, si quieres, también `derechoalgoritmico.es` (raíz).
3. Cloudflare creará automáticamente los registros DNS necesarios **si el dominio está en tu cuenta de Cloudflare** (recomendado).
   - El certificado HTTPS (SSL) se emite solo y es gratuito.
4. Configura una **redirección de raíz a www** (o al revés) para no duplicar contenido: en **Rules → Redirect Rules**, redirige `derechoalgoritmico.es/*` → `https://www.derechoalgoritmico.es/$1` (301). Elige **www como canónica** (el sitio ya usa URLs `www` en `canonical` y `sitemap.xml`).

### A.4 · Si tu dominio NO está en Cloudflare
- Opción recomendada: **transfiere la gestión DNS** a Cloudflare (gratis). En tu registrador, cambia los **nameservers** por los que Cloudflare te indique al añadir el sitio (**Add a site**). Tarda de minutos a 24 h en propagar.
- Alternativa sin mover nameservers: en tu DNS actual crea un registro **CNAME** de `www` apuntando a `derechoalgoritmico.pages.dev`, y para la raíz usa el "CNAME flattening"/ALIAS de tu proveedor apuntando al mismo destino. (Cloudflare es más sencillo y por eso es la vía preferida.)

### A.5 · Comprobaciones tras publicar
- Abre `https://www.derechoalgoritmico.es` y verifica: candado HTTPS, modo claro/oscuro, menú móvil, buscador en *Publicaciones*, y que las imágenes SVG cargan.
- Revisa `https://www.derechoalgoritmico.es/sitemap.xml` y `…/robots.txt`.
- (Opcional) Da de alta el sitio en **Google Search Console** y envía el sitemap.

---

## PARTE B · MANTENIMIENTO Y AMPLIACIÓN

El sitio está pensado para editarse a mano, sin conocimientos técnicos avanzados. Regla de oro: **copia un bloque que ya funcione y cambia su contenido**.

### B.1 · Publicar un artículo nuevo
1. Duplica un artículo existente, p. ej. copia `articulos/ia-debido-proceso.html` y renómbralo con un nombre claro en minúsculas y guiones: `articulos/mi-nuevo-articulo.html`.
2. Dentro, cambia: `<title>`, `<meta name="description">`, las etiquetas Open Graph, el `<link rel="canonical">` (con la nueva URL), el bloque **JSON-LD `Article`** (titular, fecha `datePublished`), y todo el cuerpo (título, dek, meta de autor/fecha/lectura, secciones, cita y "Para saber más").
3. Añade su **tarjeta** en dos sitios:
   - En `publicaciones.html`, copia una tarjeta `<article class="card" ...>` existente y actualiza `data-category`, `data-title`, `data-excerpt`, la imagen, la categoría, la fecha, el título, el extracto y el `href` (a tu nuevo archivo). El buscador y el filtro la detectarán solos gracias a esos `data-*`.
   - (Opcional) En `index.html`, dentro de "Últimas publicaciones", para que aparezca en la home.
4. Añade la URL nueva a `sitemap.xml`.

### B.2 · Añadir una categoría nueva
1. En `categorias.html`, copia un bloque de categoría y cambia título, descripción y su identificador (`slug`).
2. En `publicaciones.html`, añade un **chip de filtro** nuevo en la barra de filtros con el mismo `data-category` (mismo slug) que usarás en las tarjetas.
3. Usa ese slug en el `data-category` de las tarjetas que pertenezcan a la categoría. No hace falta tocar JavaScript.

### B.3 · Añadir un recurso
- En `recursos.html`, localiza la sección adecuada (Normativa, Bases de datos, Herramientas, Materiales, Bibliografía), copia un `<li>`/item existente y cambia título, descripción y `href`. Para enlaces externos mantén `target="_blank" rel="noopener"`. Para materiales propios en PDF, súbelos a `assets/` y enlázalos.

### B.4 · Añadir un vídeo (YouTube)
- En `multimedia.html` (o en el bloque multimedia de la home), copia una tarjeta de vídeo y cambia el atributo **`data-yt`** poniendo el **ID** del vídeo (la parte después de `v=` en la URL de YouTube, p. ej. `data-yt="dQw4w9WgXcQ"`), más el título y la descripción.
- El vídeo NO se carga hasta que el visitante hace clic (mejor rendimiento y privacidad: se usa `youtube-nocookie.com`). Mientras dejes `VIDEO_ID`, se mostrará como "vídeo de ejemplo".

### B.5 · Añadir o cambiar imágenes
- Los placeholders están en `assets/img/` como SVG. Puedes sustituirlos por tus propias imágenes (JPG/PNG/WebP) manteniendo el **mismo nombre de archivo**, o cambiar el `src` en el HTML.
- Siempre: pon un `alt` descriptivo y, si es posible, `width` y `height` y `loading="lazy"`. Recomendado tamaño 16:9 (p. ej. 1200×675) y formato **WebP** para que pese poco.

### B.6 · Conectar formularios reales (gratis)
- **Contacto:** crea un formulario gratis en https://formspree.io, copia tu ID y sustituye `TU_ID` en `contacto.html` (`action="https://formspree.io/f/TU_ID"`). Alternativas gratuitas: Web3Forms, Getform.
- **Newsletter:** crea una lista gratuita en **Buttondown**, **Brevo** o **Mailchimp** y pega su formulario/acción donde está la maqueta (home, contacto y footer).

### B.7 · Ajustar la identidad visual
- Colores: edita las variables en `:root` (modo claro) y `[data-theme="dark"]` (modo oscuro) al principio de `assets/css/styles.css`. Cambiar `--accent` cambia el acento de todo el sitio.
- Tipografías: se cargan en el `<link>` de Google Fonts del `<head>`; los fallbacks y la asignación están en `--font-display` y `--font-ui`.

### B.8 · Datos a personalizar antes de publicar (busca y reemplaza)
- `hola@derechoalgoritmico.es` → tu correo real.
- `TU_ID` (Formspree) en `contacto.html`.
- `[placeholder — a completar]` en `legal.html` (titular, contacto, licencia de contenidos — sugerida CC BY-NC 4.0).
- Enlaces `#` de LinkedIn/RSS en el footer → tus URLs.
- "Redacción · Derecho Algorítmico" → tu nombre como autor, si lo prefieres.

> Nota legal: los textos de `legal.html` son una plantilla orientativa. Revísalos (idealmente con asesoramiento) antes de publicar.
