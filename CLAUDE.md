# Derecho Algorítmico — contexto del proyecto

Proyecto **académico**: revista/blog digital sobre Derecho e inteligencia artificial. Dominio: www.derechoalgoritmico.es

## Objetivo
- Publicar posts de blog e información jurídica sobre IA (artículos, recursos, multimedia).
- Diseño propio, visual y dinámico. **Nada de plantillas tipo WordPress.**

## Dirección de diseño (decidida por el autor, prevalece sobre `BUILD-SPEC.md`)
- **Formato y colores neutros**: base blanco/negro/grises, un único acento sobrio como mucho. Abandonar la paleta burdeos/petróleo del spec original.
- **Muy potente a nivel visual**: uso dinámico de imágenes (hero a gran formato, imágenes que reaccionan al scroll, galerías, transiciones suaves) y herramientas visuales (gráficos interactivos, líneas de tiempo, diagramas, mapas conceptuales, comparativas de normativa).
- **Atractiva de leer**: tipografía cuidada, buen ancho de línea, mucho espacio en blanco, barra de progreso de lectura, índice lateral, citas y datos destacados.
- Sigue siendo ligera y rápida: imágenes optimizadas (WebP/AVIF, lazy-load) y librerías visuales ligeras cargadas solo donde se usan.
- Mantener modo claro/oscuro.
- Coste cero: todo con planes gratuitos.

## Estado actual
Sitio estático puro (HTML + CSS + JS vanilla, sin build). Se despliega en Cloudflare Pages. Documentación: `README.md`, `BUILD-SPEC.md`, `GUIA-DESPLIEGUE-Y-MANTENIMIENTO.md`.

## Ritmo de publicación
- Se publica **un post por semana**: actualidad jurídica sobre IA o trabajos/cuestiones del ámbito académico del autor.
- El autor irá aportando el material (textos, notas, imágenes) y Claude lo convierte en posts.
- Los posts deben poder **programarse**: campo `publicado_en` (fecha); la web solo muestra los posts con fecha ya pasada. Así se pueden subir varios de golpe y salen solos cada semana.
- La home destaca el último post y una sección "Esta semana"; el resto va a un archivo cronológico con filtros.

## Referencia de estilo
- El autor quiere un estilo como el de **fodertics.com** (no se ha podido leer desde la sesión móvil). Al empezar, abrirla en el navegador y extraer: layout, tipografía, uso de imágenes y animaciones. Adaptarlo con colores neutros.

## Lo que falta (próximos pasos, en este orden)
1. **Contador de visitas**: activar Cloudflare Web Analytics (sin cookies) e insertar su script en todas las páginas.
2. **Panel de administración** para subir posts sin editar HTML a mano: Supabase (plan gratuito) como base de datos + login, y una página `admin.html` con formulario (título, categoría, resumen, cuerpo, fecha, publicado sí/no).
3. **Publicaciones dinámicas**: que `publicaciones.html` y la home lean los posts desde Supabase, y una plantilla única `articulo.html?slug=...` en lugar de un HTML por artículo. Mantener el buscador y filtros por categoría.
4. **Rediseño visual** según la dirección de diseño: nueva paleta neutra, imágenes dinámicas y herramientas visuales (gráficos, líneas de tiempo, diagramas) integrables dentro de los posts, sin romper rendimiento ni accesibilidad.

## Reglas de trabajo
- Sin frameworks ni build step salvo que se decida explícitamente.
- Comentarios claros en el código: el autor no es programador.
- Header y footer idénticos en todas las páginas.
- Accesibilidad AA y responsive mobile-first.
- Las claves públicas de Supabase (anon key) pueden ir en el front; **nunca** subir la `service_role` key.
- Explicar al usuario, paso a paso, cualquier acción que tenga que hacer él (cuentas, claves, DNS).
