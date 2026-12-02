# Prompt de arranque (pegar en Claude Code, dentro de la carpeta del proyecto)

```
Vamos a trabajar en "Derecho Algorítmico", mi web académica sobre Derecho
e inteligencia artificial (www.derechoalgoritmico.es). Lee primero
CLAUDE.md, README.md y BUILD-SPEC.md; CLAUDE.md manda si hay conflicto.

Qué quiero: una web dinámica, muy visual y agradable de leer, en una sola
página con anclas internas (estilo https://fodertics.usal.es/), donde
publico un post nuevo cada semana: actualidad jurídica sobre IA o cuestiones
de mi trabajo académico. Todo gratis. No te compliques: primero lo mínimo
que funcione y vamos creciendo cada semana.

Diseño: paleta de grises con tonos granates (sustituye a la del
BUILD-SPEC), modo claro y oscuro, titulares con cursiva en palabras clave,
imágenes dinámicas, herramientas visuales (gráficos, líneas de tiempo,
diagramas) y una experiencia de lectura cuidada (progreso, índice lateral).
Nada de plantillas tipo WordPress. Abre fodertics.usal.es en el navegador
para ver tipografía y animaciones reales y adáptalo a formato blog.

Secciones ancladas: Inicio, Novedades (actualidad semanal), Autor,
Publicaciones del autor, Líneas de investigación, Recursos (normativa,
glosario, línea del tiempo), Multimedia, Agenda, Archivo y Contacto/newsletter.
Cada post tiene también su página de detalle.

Identidad: el nombre y el logotipo ya están cerrados (ver CLAUDE.md y
assets/img/logo/). No los rediseñes; intégralos en la cabecera, el favicon
y la imagen para redes, y toma de ahí los colores de la paleta.

Fase 1 (empieza aquí):
a) Guíame paso a paso para crear el proyecto en Supabase, ejecutar
   supabase/schema.sql, desactivar registros públicos y crear mi usuario.
b) Rellena assets/js/config.js con mis claves públicas.
c) Crea admin.html (login + formulario para crear/editar posts: título,
   resumen, tipo, línea de investigación, imagen, cuerpo, fecha de
   publicación, borrador/publicado).
d) Haz que la home y articulo.html?slug=... lean los posts de Supabase,
   mostrando solo los publicados con fecha ya pasada.
e) Activa Cloudflare Web Analytics (sin cookies) para contar visitas.
Fase 2: rediseño con anclas, grises y granates.
Fase 3: extras (cómo citar APA/ISO 690, glosario con tooltips, RSS, aviso
de cookies/privacidad RGPD, newsletter).

Reglas: sin frameworks pesados ni build step; código comentado porque no
soy programador; explícame con detalle todo lo que tenga que hacer yo
(cuentas, claves, DNS); nunca subas claves secretas (service_role) al
repositorio; confirma conmigo antes de pasar de fase. Después iré
dándote material para convertirlo en posts.
```

## Antes de empezar
Cuentas gratuitas: GitHub, Supabase y Cloudflare.

## Cómo abrirlo
```
git clone https://github.com/pepesanchez1993/derechoalgoritmico
cd derechoalgoritmico
claude
```
