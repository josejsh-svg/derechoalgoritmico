# Derecho Algorítmico — contexto del proyecto

Proyecto **académico**: **blog** (no se presenta como revista) sobre Derecho e inteligencia artificial. Dominio: www.derechoalgoritmico.es

## Objetivo
- Publicar posts de blog e información jurídica sobre IA (artículos, recursos, multimedia).
- Diseño propio, visual y dinámico. **Nada de plantillas tipo WordPress.**

## Dirección de diseño (decidida por el autor, prevalece sobre `BUILD-SPEC.md`)
- **Paleta decidida por el autor: grises + tonos granates.** Base en grises (blanco roto, grises claros y carbón) y granate como color de acento y de énfasis (enlaces, botones, destacados, gráficos), con variantes más claras y más oscuras del granate. Sustituye la paleta burdeos/petróleo del spec original (se descarta el verde petróleo). Formato limpio y sobrio. Definirla con variables CSS en modo claro y oscuro, con contraste AA.
- **Muy potente a nivel visual**: uso dinámico de imágenes (hero a gran formato, imágenes que reaccionan al scroll, galerías, transiciones suaves) y herramientas visuales (gráficos interactivos, líneas de tiempo, diagramas, mapas conceptuales, comparativas de normativa).
- **Atractiva de leer**: tipografía cuidada, buen ancho de línea, mucho espacio en blanco, barra de progreso de lectura, índice lateral, citas y datos destacados.
- Sigue siendo ligera y rápida: imágenes optimizadas (WebP/AVIF, lazy-load) y librerías visuales ligeras cargadas solo donde se usan.
- Mantener modo claro/oscuro.
- Coste cero: todo con planes gratuitos.

## Estado actual
Sitio estático puro (HTML + CSS + JS vanilla, sin build). Se despliega en **GitHub Pages** (el autor tiene cuenta; los datos dinámicos van en Supabase, que el autor también tiene). Los archivos `_headers`, `_redirects` y la guía de despliegue son de Cloudflare y están desfasados: reescribir la guía para GitHub Pages (rama `main`, carpeta raíz, `.nojekyll` ya existe, dominio propio con CNAME y registros DNS). Documentación: `README.md`, `BUILD-SPEC.md`, `GUIA-DESPLIEGUE-Y-MANTENIMIENTO.md`.

## Identidad: nombre y logotipo (cerrado, no rediseñar)
- Nombre: **Derecho Algorítmico**. Lema sugerido: *Derecho, algoritmos e inteligencia artificial*.
- Logotipo elegido por el autor: una "A" hecha con una red neuronal por capas (tres nodos en la base, tres en el centro y uno arriba). Un camino activo en granate sólido va de la base al vértice; el resto de la red queda tenue. Rótulo en minúsculas sans (Inter): "derecho" en peso 300 y "algorítmico" en peso 700, en granate.
- Archivos en `assets/img/logo/`: `logo.svg` (horizontal, fondo claro), `logo-dark.svg` (fondo oscuro), `logo-icon.svg` y `logo-icon-dark.svg` (solo la "A"), `favicon.svg` y `favicon-180.png` / `favicon-512.png` (icono reforzado para tamaños pequeños).
- Colores del logo: granate `#7B1E2B` (oscuro: `#C0566A`), carbón `#2B2D31` (oscuro: `#F5F4F2`), gris `#9A9DA3`. Usarlos como base de la paleta del sitio.
- **Iconos de sección** (mismo lenguaje que el logo: nodos, líneas finas, un camino o nodo activo en granate): `assets/img/icons/icono-{inicio,novedades,autor,publicaciones,lineas,recursos,multimedia,agenda,archivo,contacto}.svg`, viewBox 64x64, fondo transparente. Colores por variables CSS con valor por defecto: `--icon-ink` (#2B2D31), `--icon-accent` (#7B1E2B), `--icon-muted` (#9A9DA3). **Usarlos en línea (inline SVG) o con `<svg><use>`** para que respondan al modo oscuro (definir las tres variables en `[data-theme="dark"]`: #F5F4F2, #C0566A, #8A8D93); como `<img>` solo se ven con los colores claros. Un icono por sección ancla del menú y de los títulos. Para nuevas secciones o avatares, crear iconos con esta misma estructura (no usar librerías de iconos genéricas).
- **Pendiente de integrar**: el sitio aún usa el favicon y la cabecera antiguos. Sustituir `assets/img/favicon.svg` por `assets/img/logo/favicon.svg`, poner el logo en la cabecera (versión clara u oscura según el tema) y en `og-default`.

## Contenido editorial (lo que se publicará)
- **Actualidad normativa y jurisprudencial** sobre derecho tecnológico, y en concreto sobre el **derecho de la inteligencia artificial**: nuevas normas (UE y España) y sentencias (TJUE, Tribunal Constitucional, Tribunal Supremo y otros tribunales) a medida que aparecen.
- **Publicaciones propias del autor** sobre estos temas, y cuestiones de **derecho constitucional** (derechos fundamentales, garantías) y **derecho procesal** (proceso, prueba, tutela judicial) relacionadas con la IA y lo digital.
- Tono: académico pero accesible. Cada post de actualidad: qué ha pasado, por qué importa, y breve análisis del autor.
- **Línea de investigación principal del autor**: derecho de la IA y **protección de datos en salud**, incluido el **Espacio Europeo de Datos de Salud (Reglamento (UE) 2025/327)**. Priorizar esta línea al proponer posts; hay un `borradores/radar-AAAA-MM-DD.md` por semana con novedades y fuentes por verificar.
- **Líneas de investigación del autor (según su CV, `contenido/autor.md`):** 1) Derechos fundamentales e IA; constitucionalización del algoritmo, 2) Transparencia algorítmica y decisiones automatizadas en Administraciones y justicia, 3) Protección de datos, salud y genoma; EHDS, 4) Neuroderechos y no discriminación algorítmica con perspectiva de género, 5) Integridad electoral y democracia ante la IA; territorio rural y servicios públicos digitales, 6) Blockchain, criptoactivos y prueba electrónica, 7) IA agéntica y transparencia multidimensional, 8) IA y docencia jurídica, 9) Ciberseguridad y sector público (6 a 9 añadidas el 2-dic; son 9 líneas en rejilla 3×3). Sustituyen a las propuestas anteriores.
- **Rigor**: antes de publicar cualquier norma o sentencia, verificarla en fuente oficial (BOE, EUR-Lex, CENDOJ, Tribunal Constitucional, TJUE), indicar fecha y referencia exacta, y enlazar la fuente. No dar por válida una norma o sentencia solo por una noticia. Los textos legales y las sentencias se citan con enlace y no se copian enteros.

## Estructura: página única con anclas internas
Una sola página larga con menú fijo y anclas (estilo fodertics.usal.es), más una página de detalle por post (`articulo.html?slug=...`). Secciones, en orden:
1. **Inicio**: titular con cursiva en palabras clave, breve presentación, último post destacado.
2. **Novedades** (actualidad): el post semanal sobre actualidad jurídica de la IA (normativa, sentencias, noticias). Tarjetas con fecha grande.
3. **Autor**: quién soy, formación, trayectoria, retrato, enlaces (ORCID, LinkedIn, Google Scholar).
4. **Publicaciones del autor**: trabajos académicos propios (artículos, capítulos, ponencias, TFG/TFM, comunicaciones) con año en grande, filtros por tipo y año, botón "cómo citar" y enlace al PDF o DOI.
5. **Líneas de investigación**: 3-5 ejes temáticos en tarjetas (ver "Contenido editorial": regulación de la IA, jurisprudencia, derechos fundamentales y derecho constitucional, derecho procesal y justicia digital, publicaciones propias), cada uno filtra los posts.
6. **Recursos**: normativa (Reglamento europeo de IA, RGPD, leyes españolas), jurisprudencia, bibliografía, glosario con tooltips y línea del tiempo de normativa.
7. **Multimedia**: vídeos, ponencias, podcasts (YouTube click-to-load).
8. **Agenda**: congresos, seminarios y fechas de interés, con calendario en secuencia.
9. **Archivo**: todos los posts por fecha, con buscador y filtros.
10. **Contacto y newsletter**.

Datos en Supabase: tabla `posts` con campo `tipo` (`novedad` | `publicacion` | `recurso`), `eje`, `publicado_en`, `imagen`, `cuerpo`, `borrador`. Tablas aparte para `agenda` y `multimedia` si hace falta.

## Alcance: simple primero
El autor pidió **no complicarse**. Hacer primero lo mínimo que funcione y crecer cada semana. Trabajo en sesiones semanales: cada semana (1) se publica el post nuevo y (2) se añade como mucho una mejora.

Base dinámica ya preparada en el repo (aún sin conectar):
- `supabase/schema.sql`: tabla `posts` (+ seguridad RLS y bucket de imágenes). Se pega en Supabase > SQL Editor.
- `assets/js/config.js`: URL y clave anon de Supabase (vacías, las rellena el autor).
- En Supabase: **desactivar registros públicos** (Authentication > Providers > Email > desactivar "Allow new users to sign up") y crear un único usuario, el del autor.

Fase 1 (mínima): crear proyecto Supabase, ejecutar schema.sql, rellenar config.js, página `admin.html` para crear posts, y que la home y `articulo.html` los lean. Fase 2: rediseño con anclas, grises y granates. Fase 3: extras (glosario, línea del tiempo, citas, newsletter).

## Lanzamiento y portadas
- **Lanzamiento: miércoles 9 de diciembre de 2026, con cuatro posts ya publicados**; después, un post semanal. Borradores en `borradores/post-01…04`; plan en `borradores/PLAN-9-DICIEMBRE.md`; resumen de todo en `PROYECTO-RESUMEN.md`.
- **Cada post lleva una imagen de portada creada por Claude.** No se generan fotografías: se crean **ilustraciones vectoriales** en el estilo de la marca (nodos, líneas finas, granate sobre gris), en SVG y PNG, formato 1600 × 900, con versión clara y oscura, en `assets/img/posts/post-NN-portada*.svg|png`, con texto alternativo descriptivo. Además, una tarjeta para redes de 1200 × 630 en `redes/`. Si el autor quiere fotografía real, debe aportarla o usar imágenes con licencia libre indicando la fuente; no se descargan fotos de personas.
- Posts de lanzamiento: 1) ¿Quién ha mirado mi historia clínica? (completo en borrador), 2) EHDS y uso secundario para entrenar algoritmos, 3) Datos de salud para detectar sesgos (Ómnibus de IA vs EDPB), 4) 2 de diciembre en el Reglamento de IA. Los posts 2-4 están en esquema y hay que desarrollarlos y verificarlos.

## Datos pendientes del autor (pedírselos al empezar)
Nombre y filiación, bio breve, foto o avatar, enlaces (ORCID, LinkedIn, Scholar, Dialnet, X, correo); lista de publicaciones con DOI/enlace/PDF; confirmar líneas de investigación; ámbito (España y UE o también comparado); extensión de los posts; licencia del contenido; dominio y registrador; redes para difundir; texto de presentación; URL y clave `anon` de Supabase; confirmar que GitHub Pages está activado. Lista completa en `PROYECTO-RESUMEN.md`.

## Ritmo de publicación
- Se publica **un post por semana**: actualidad jurídica sobre IA o trabajos/cuestiones del ámbito académico del autor.
- El autor irá aportando el material (textos, notas, imágenes) y Claude lo convierte en posts.
- Los posts deben poder **programarse**: campo `publicado_en` (fecha); la web solo muestra los posts con fecha ya pasada. Así se pueden subir varios de golpe y salen solos cada semana.
- La home destaca el último post y una sección "Esta semana"; el resto va a un archivo cronológico con filtros.

## Referencia de estilo
- El autor quiere un estilo como el de **https://fodertics.usal.es/** (web de un fórum académico de la USAL; la URL correcta no es fodertics.com). Resumen extraído en texto: una sola página con anclas y menú, bloques con titular breve + subtítulo + contenido, énfasis en cursiva en palabras clave de los titulares, tarjetas temáticas, pasos numerados, calendario en secuencia, carteles en cuadrícula con el año en grande, fotos, mapa SVG con marcadores, contador regresivo con botón de pausa, banda de palabras clave en movimiento, base oscura azul-verdosa (#03161A), sin cookies ni seguimiento.
- Al empezar, abrirla en el navegador para ver tipografía, espaciados y animaciones reales (la extracción en texto no los da). Adaptarlo con colores neutros y a formato blog/revista, no a evento.

## Lo que falta (próximos pasos, en este orden)
1. **Contador de visitas** sin cookies e insertado en todas las páginas. Decidir con el autor: GoatCounter o Cloudflare Web Analytics (ambos gratuitos y compatibles con GitHub Pages), o un contador propio en Supabase.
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

## Dominio, herramientas y animación (acordado el 2 de diciembre)
- **Dominio**: `derechoalgoritmico.es` aparece disponible en Piensa Solutions (el autor lo estaba valorando). Solo se compra el dominio: **no** contratar hosting ni WordPress, la web va en GitHub Pages. Antes de pagar: precio de renovación y acceso a la zona DNS. DNS: cuatro registros A (185.199.108.153, .109.153, .110.153, .111.153) y CNAME `www` hacia `pepesanchez1993.github.io`; archivo `CNAME` en el repo; activar "Enforce HTTPS". Hacerlo pronto por la propagación. Plan B: `pepesanchez1993.github.io/derechoalgoritmico`. Alternativas si no se compra: `.com`, `.eu`, `.org` o `derecho-algoritmico.es`.
- **Skill Taste** (`Leonxlnx/taste-skill`, `design-taste-frontend`): skill de diseño anti-plantilla para Claude Code. Usar la v1 estable (`npx -y skills add leonxlnx/taste-skill --skill design-taste-frontend-v1 --agent claude-code`); la v2 es experimental. Manda siempre la paleta gris + granate, el logo y el estilo fodertics.
- **MCP opcionales**: Figma (conector de claude.ai, plan gratuito) y Playwright (`claude mcp add playwright -- npx @playwright/mcp@latest`, requiere Node.js) para revisar capturas, modo oscuro y móvil.
- **Animación** (principios de Emil Kowalski): `ease-out` en entradas y salidas; menos de 300 ms; salida algo más rápida; los elementos que aparecen parten de scale(0.95), no de 0; respetar siempre `prefers-reduced-motion`.

## Checklist antes de publicar
Antes del 9 de diciembre, recorrer `borradores/CHECKLIST-PRE-LANZAMIENTO.md` (20 puntos: privacidad, aviso legal, secretos, HTTPS, cookies, metadatos, favicon, sitemap, alt, imágenes, velocidad, contraste, móvil, 404, enlaces, formularios, antispam, analítica, llamadas a la acción).

## Autor (CV recibido el 2-dic-2026)
Autor: **José Sánchez Hernández**, doctor en Derecho (USAL), docente e investigador, cofundador de la spin-off Nivolap. **Perfil académico; el autor decidió después (2-dic-2026, 23:37) incluir en la bio una frase: compagina su actividad investigadora con el puesto de asesor jurídico del Consejo Consultivo de Castilla y León.** No añadir más detalle sobre ese cargo; mantener la cláusula de opiniones personales. Destacar la spin-off de la USAL. Correo: jose_jsh@usal.es. Datos en `contenido/autor.json`, `contenido/publicaciones.json` y `contenido/autor.md`. El aviso legal lleva una cláusula genérica de opiniones personales y académicas.

## Retrato del autor
Se usa la **foto real** del autor (`assets/img/autor/retrato.webp`, 400×400, recorte circular). Decisión del autor: se descarta el avatar ilustrado (queda archivado en `diseno/avatar-descartado/`). Componente en `componentes/retrato-autor.html` y `assets/css/componentes/retrato-autor.css`. La foto tiene poca resolución: si se usa a tamaño grande, pedir una versión mayor.

## Decisiones editoriales (2-dic-2026)
- **Ámbito: España.** El derecho de la UE se trata en cuanto es aplicable en España (Reglamentos de IA, RGPD, EHDS, jurisprudencia del TJUE que vincula a los tribunales españoles). Derecho comparado, solo si el autor lo pide en un post concreto.
- **Extensión de los posts: unos 5 minutos de lectura (alrededor de 1.100-1.300 palabras)**, con las fuentes aparte. Si un tema da para más, se divide en dos posts.
- **Licencia del contenido: Creative Commons BY-NC-ND 4.0** (se puede compartir citando al autor, sin uso comercial ni obras derivadas), orientada a uso académico. Mostrar el sello y el enlace a la licencia en el pie de página y en cada post. El código de la web puede llevar otra licencia (decidir al publicarlo).

## Estado de la web (2-dic-2026, noche)
Nueva página única montada: `index.html` + `assets/css/site.css` + `assets/js/site.js` (anclas, claro/oscuro, hero con red neuronal, banda, cuenta atrás al 9-dic, Autor, Publicaciones filtrables desde `contenido/publicaciones.json`, Líneas, Recursos con enlaces oficiales, Agenda, Archivo, Contacto). Posts desde `contenido/posts.json` (todos con `borrador: true` hasta que el autor los revise). Tipografías autoalojadas en `assets/fonts/` (sin Google Fonts). El índice antiguo está en `diseno/index-antiguo.html`. Sin verificar todavía en navegador. Pendiente: `articulo.html` (plantilla de post), `legal.html` y 404 con el nuevo estilo, Supabase, contador, CNAME/DNS.

**Tono de la marca:** es un blog, no una revista: no usar "revista académica" en textos, metadatos ni redes.

## Menú y secciones (decisión del autor, 2-dic-2026)
Orden: Inicio, Actualidad, Líneas de investigación, Autor, Publicaciones, Archivo, Recursos, Contacto. **Sin Agenda y sin Multimedia** (retiradas; se pueden recuperar más adelante si el autor lo pide). La sección «Novedades» pasa a llamarse **Actualidad** (ancla `#actualidad`).

Los trabajos **en prensa o en evaluación** no se muestran en la web (decisión del autor, 2-dic-2026): están guardados fuera de la web en `contenido/publicaciones-en-curso.json` para reincorporarlos cuando se publiquen.

Sin newsletter por ahora (decisión del autor, 2-dic-2026): la sección Contacto solo lleva correo y enlaces a redes.

Privacidad (decisión del autor, 2-dic-2026): el sitio **no trata datos personales** (sin formularios, newsletter ni cookies). `legal.html` está reescrita en el diseño nuevo y lo dice así. **Si se añade un contador de visitas, volver a revisar `legal.html`** (debe ser sin cookies y sin datos personales) y, si se usa Supabase para algo que guarde datos de visitantes, actualizarla.
