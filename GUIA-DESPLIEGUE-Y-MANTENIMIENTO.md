# Guía de despliegue y mantenimiento: Derecho Algorítmico

El sitio es estático (HTML, CSS y JavaScript sin compilar) y se publica gratis en **GitHub Pages**, desde la rama `main` y la carpeta raíz. Cada vez que se sube un cambio a `main`, la web se actualiza sola en 1 o 2 minutos.

Dirección provisional: https://pepesanchez1993.github.io/derechoalgoritmico/

## 1. Dominio propio (derechoalgoritmico.es)

Solo se compra el dominio. No hay que contratar hosting ni WordPress.

1. Antes de pagar, comprueba en el registrador (Piensa Solutions) el precio de renovación y que te dan acceso a la zona DNS.
2. En la zona DNS del dominio crea estos registros:
   - Cuatro registros **A** en el dominio raíz (`@`), con estos valores: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`.
   - Un registro **CNAME** con nombre `www` y valor `pepesanchez1993.github.io`.
3. En GitHub: repositorio → **Settings** → **Pages** → **Custom domain**: escribe `www.derechoalgoritmico.es` y guarda. GitHub crea un archivo `CNAME` en el repositorio.
4. Espera a que GitHub compruebe el DNS (puede tardar desde minutos hasta 24 horas) y marca **Enforce HTTPS**.
5. Si el archivo `CNAME` no aparece, créalo en la raíz del repositorio con una sola línea: `www.derechoalgoritmico.es`.

No crees el archivo `CNAME` antes de que el DNS esté configurado: la dirección provisional dejaría de funcionar.

## 2. Publicar un post nuevo

1. Escribe el texto en `contenido/posts/<slug>.md` (títulos con `##`, listas con `-`, notas con `[1]`, fuentes al final).
2. Añade una entrada en `contenido/posts.json` con `slug`, `titulo`, `resumen`, `novedad` (frase corta para la franja de portada), `tipo`, `eje`, `publicado_en` (fecha y hora), `borrador` y `imagen`.
3. Crea la portada en `assets/img/posts/post-NN-portada.webp` y `.png`.
4. Ejecuta `python3 herramientas/generar-paginas.py`. Genera las páginas para compartir en redes (`p/`), el `sitemap.xml` y el `robots.txt`.
5. Sube los cambios a `main`.

El post solo se ve cuando `borrador` es `false` y la fecha de `publicado_en` ya ha pasado. Para verlo antes, añade `?preview` a la dirección.

## 3. Contador de visitas (GoatCounter, sin cookies)

1. Crea una cuenta gratuita en https://www.goatcounter.com y elige un código (por ejemplo `derechoalgoritmico`).
2. Escribe ese código en `assets/js/contador.js`, en la línea `var CODIGO = '';`.
3. Actualiza `legal.html`: añade que el sitio usa GoatCounter, que no usa cookies ni guarda datos personales, y enlaza su política. Hasta entonces el aviso legal dice que no hay tratamiento de datos.

## 4. Supabase (más adelante)

El esquema está en `supabase/schema.sql` y la configuración vacía en `assets/js/config.js`. Solo debe ir en la web la clave `anon`. La clave `service_role` no se sube nunca.

## 5. Antes de lanzar

Recorre `borradores/CHECKLIST-PRE-LANZAMIENTO.md`.
