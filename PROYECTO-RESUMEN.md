# Derecho Algorítmico · Resumen de la sesión del 2 de diciembre de 2026

Documento maestro: todo lo decidido, lo hecho y lo que falta. Para continuar mañana desde Claude Code.

## 1. Qué es el proyecto

Revista/blog **académico** sobre Derecho e inteligencia artificial: novedades normativas y jurisprudenciales, publicaciones propias del autor y cuestiones de derecho constitucional y procesal. Línea de investigación principal del autor: **IA, protección de datos y salud, incluido el Espacio Europeo de Datos de Salud (EHDS)**. **Lanzamiento el 9 de diciembre con cuatro posts**, y después un post semanal. Todo gratuito. Nada de plantillas tipo WordPress.

## 2. Decisiones tomadas

| Tema | Decisión |
|---|---|
| Nombre | **Derecho Algorítmico**, con el lema «Derecho, algoritmos e inteligencia artificial» |
| Paleta | **Grises + tonos granates**, con modo claro y oscuro |
| Estructura | Una página con **anclas internas** (estilo fodertics.usal.es) y una página por post |
| Secciones | Inicio, Novedades, Autor, Publicaciones del autor, Líneas de investigación, Recursos, Multimedia, Agenda, Archivo, Contacto/newsletter |
| Líneas (a confirmar) | Regulación de la IA · Jurisprudencia · Derechos fundamentales y derecho constitucional · Derecho procesal y justicia digital · Publicaciones propias |
| Hosting | **GitHub Pages** (el autor ya tiene cuenta) |
| Datos y panel | **Supabase** (el autor ya tiene cuenta) |
| Visitas | Contador sin cookies. A decidir: GoatCounter o Cloudflare Web Analytics (ambos gratuitos) |
| Enfoque | **Simple primero**, una mejora por semana |
| Rigor | Toda norma o sentencia se verifica en fuente oficial antes de publicar |

## 3. Qué hay ya en el repositorio

| Carpeta o archivo | Contenido |
|---|---|
| `CLAUDE.md` | Contexto completo del proyecto, que Claude Code lee al abrir la carpeta |
| `PROMPT-INICIO.md` | Prompt de arranque para mañana |
| `PROYECTO-RESUMEN.md` | Este documento |
| `assets/img/logo/` | Logotipo final: horizontal clara y oscura, icono «A», favicon (SVG y PNG) |
| `assets/img/icons/` | 10 iconos de sección con el lenguaje visual del logo |
| `diseno/` | Archivo con todas las alternativas de logo descartadas |
| `supabase/schema.sql` | Tabla de posts, seguridad y bucket de imágenes |
| `assets/js/config.js` | Plantilla para las claves públicas de Supabase |
| `borradores/post-01-…md` | **Post 1 completo en borrador**: «¿Quién ha mirado mi historia clínica?» |
| `borradores/post-02…04` | Esquemas de tres posts más |
| `borradores/radar-2026-12-02.md` | Novedades de la semana con fuentes por verificar |
| `borradores/PLAN-9-DICIEMBRE.md` | Calendario hasta la publicación |
| `assets/img/posts/` | Portadas ilustradas de los cuatro posts (SVG y PNG, claras y oscuras). Son ilustraciones vectoriales en el estilo de la marca, no fotografías |
| `redes/tarjeta-post-01.png` y `.svg` | Imagen de 1200 × 630 para compartir el post 1 |
| `redes/post-01-textos-redes.md` | Textos para LinkedIn y X |

## 4. Lo que tengo que pedirte mañana

**Datos del autor (sección Autor)**
- Nombre y apellidos tal como quieres que aparezcan.
- Filiación (universidad, departamento, cargo o situación académica).
- Breve biografía (3-5 líneas) y formación.
- Foto o retrato, si quieres incluirlo. Si no, hacemos un avatar en el estilo de nodos.
- Enlaces: ORCID, LinkedIn, Google Scholar, Dialnet, X, correo de contacto.

**Publicaciones**
- Lista de tus publicaciones (artículos, capítulos, ponencias, TFG/TFM, comunicaciones): título, año, revista o editorial, DOI o enlace, resumen breve y PDF si se puede publicar.
- Cuáles están relacionadas con salud, datos y IA, y cuáles con derecho constitucional y procesal.

**Contenido y decisiones**
- Confirmar o cambiar las cinco líneas de investigación.
- Revisar el post 1 y escribir la sección «Para pensar».
- Si el alcance es solo derecho español y de la UE, o también comparado.
- Extensión habitual de los posts (breves o largos).
- Licencia para el contenido (por ejemplo Creative Commons) y si habrá newsletter.
- Si `derechoalgoritmico.es` está comprado y dónde (registrador), y si ya apunta a GitHub Pages.
- Redes que vas a usar para difundir (LinkedIn, X, otras) y nombre de las cuentas.
- Texto de presentación para la portada (misión en dos frases).

**Cuentas y claves**
- Proyecto de Supabase: URL y clave `anon` (la `service_role` nunca se comparte ni se sube).
- Confirmar si GitHub Pages está activado en el repositorio y desde qué rama.

## 5. Qué haremos mañana, en orden

1. Abrir Claude Code en la carpeta del repositorio y pegar el prompt de `PROMPT-INICIO.md`.
2. Resolver la lista de la sección 4.
3. **Fase 1:** Supabase (ejecutar `schema.sql`, desactivar registros públicos y crear tu usuario), `admin.html`, lectura de posts en la web, contador de visitas.
4. Comprobar el despliegue en GitHub Pages y el dominio.
5. Cargar el post 1 con fecha de publicación del 9 de diciembre.
6. Empezar el rediseño visual (anclas, grises y granates, iconos y logo en la cabecera).

## 6. Pendientes menores y avisos

- La guía `GUIA-DESPLIEGUE-Y-MANTENIMIENTO.md` y los archivos `_headers` y `_redirects` son de Cloudflare Pages. Con GitHub Pages hay que **reescribir la guía** y los ficheros `_headers` y `_redirects` dejan de tener efecto.
- La cabecera y el favicon del sitio actual todavía usan el logotipo antiguo. Integrar el nuevo.
- Herramientas aún sin hacer: ficha visual de norma o sentencia, plantillas de post, generador de tarjetas para redes, página de metodología y licencia, calendario editorial en hoja de cálculo. Se hacen después del post 1.
- Tarea semanal automática de revisión de novedades: pendiente de decidir (requiere confirmar día, alcance y dónde se entregan los borradores).
- El análisis del post 1 sobre el **calendario del EHDS** (art. 105: aplicación escalonada hasta 2029/2031) es una lectura propia que debe validar el autor.
- Las fuentes marcadas como secundarias (STS 789/2026, resolución PD-00068-2026, sentencia de la Audiencia Nacional de 2024) hay que leerlas en origen antes de publicar.

## Acordado el 2 de diciembre (noche)
- Dominio `derechoalgoritmico.es`: solo comprar el dominio en Piensa Solutions, sin hosting; DNS hacia GitHub Pages (ver CLAUDE.md).
- Instalar la skill Taste v1 y, opcionalmente, los MCP de Figma y Playwright.
- Aplicar los principios de animación de Emil Kowalski (ver CLAUDE.md).
- Mañana: arrancar con PROMPT-INICIO.md; Claude pedirá primero los datos del autor.

## Decisiones del autor (2-dic-2026)
Ámbito España (con la UE en cuanto aplicable); posts de unos 5 minutos; licencia CC BY-NC-ND 4.0 de uso académico. Perfil público solo académico, correo jose_jsh@usal.es, LinkedIn y X recibidos, foto real (sin avatar).
