# Checklist antes de publicar (20 puntos, adaptada a Derecho Algorítmico)

Origen: lista de 20 cosas que revisar antes de publicar una web, compartida por el autor el 2-dic-2026. Claude Code debe recorrerla entera antes del 9 de diciembre y marcar cada punto.

| # | Punto | Qué significa en este proyecto | Estado |
|---|-------|--------------------------------|--------|
| 1 | Política de privacidad | Obligatoria si hay formulario de contacto, newsletter, login o analítica. Indicar responsable, finalidad, base jurídica, derechos y encargados (Supabase, GitHub, contador). Es un proyecto de Derecho: tiene que estar impecable. | [ ] |
| 2 | Términos y condiciones / aviso legal | Aviso legal con titular y contacto (LSSI-CE), licencia del contenido y exención sobre el carácter académico, no asesoramiento jurídico. | [ ] |
| 3 | API y secretos | Solo la clave `anon` de Supabase en el front. Nunca la `service_role`. Revisar el historial de git. | [ ] |
| 4 | Forzar HTTPS | GitHub Pages > Settings > Pages > Enforce HTTPS (tras el DNS). | [ ] |
| 5 | Cookie banner | Si no hay cookies ni seguimiento (GoatCounter sin cookies), no hace falta banner; decirlo en la política. Si se añade algo con cookies, sí. | [ ] |
| 6 | Metadescripciones | `<title>` y `<meta name="description">` únicos en cada página y post. | [ ] |
| 7 | Vista previa al compartir | Etiquetas Open Graph y Twitter con la tarjeta de 1200 x 630 por post. Probar al pegar el enlace en LinkedIn y X. | [ ] |
| 8 | Favicon | Sustituir el antiguo por `assets/img/logo/favicon.svg` y los PNG. | [ ] |
| 9 | Sitemap y robots.txt | `sitemap.xml` con posts publicados y `robots.txt`; enviar a Search Console. | [ ] |
| 10 | Texto alternativo en imágenes | Cada portada e ilustración con `alt` descriptivo. | [ ] |
| 11 | Comprimir imágenes | WebP/AVIF, lazy-load; las portadas PNG de 1600 px pesan demasiado. | [ ] |
| 12 | Velocidad de carga | Medir con Lighthouse y PageSpeed; objetivo móvil superior a 90. | [ ] |
| 13 | Contraste de color | AA en modo claro y oscuro (granate sobre gris, enlaces). | [ ] |
| 14 | Web en móvil | Probar con Playwright en varios anchos; el autor la verá sobre todo en el móvil. | [ ] |
| 15 | Página 404 | `404.html` con el estilo de la marca (GitHub Pages la usa). | [ ] |
| 16 | Enlaces rotos | Revisar todos los enlaces internos y las fuentes oficiales (EUR-Lex, BOE, CENDOJ). | [ ] |
| 17 | Validar formularios | Contacto, newsletter y `admin.html`: campos obligatorios y mensajes de error claros. | [ ] |
| 18 | Protección antispam | Campo trampa (honeypot) o captcha gratuito en contacto y newsletter. | [ ] |
| 19 | Analítica | Contador sin cookies (GoatCounter u otro) en todas las páginas. | [ ] |
| 20 | Llamadas a la acción claras | Suscribirse, leer el último post, contactar; visibles en la home. | [ ] |

Puntos legales (1, 2, 5): redactar con rigor y que el autor los revise, porque es una web de Derecho.
