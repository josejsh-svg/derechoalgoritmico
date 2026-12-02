# Prompt de arranque (pegar en Claude Code, dentro de la carpeta del proyecto)

```
Vamos a trabajar en "Derecho Algorítmico", mi web académica sobre Derecho
e inteligencia artificial. Lee primero CLAUDE.md, PROYECTO-RESUMEN.md y
borradores/PLAN-9-DICIEMBRE.md. CLAUDE.md manda si hay conflicto con
BUILD-SPEC.md.

Objetivo: lanzar la web el miércoles 9 de diciembre con cuatro posts ya
publicados y difundidos en redes; después, un post semanal. Todo gratis:
GitHub Pages para la web y Supabase para los datos (ya tengo cuenta en
ambos). No te compliques: primero lo mínimo que funcione.

Ya está hecho y cerrado (no lo rediseñes): nombre, logotipo, favicon,
iconos de sección y portadas de los cuatro posts (assets/img/), paleta de
grises y granates, estructura de página única con anclas, borrador completo
del post 1 y esquemas de los posts 2-4 (borradores/), y textos y tarjeta
para redes del post 1 (redes/).

Empieza así:
1. Pídeme los datos que faltan (lista en PROYECTO-RESUMEN.md, sección 4):
   mis datos de autor, mis publicaciones, líneas de investigación,
   licencia, dominio, redes y claves públicas de Supabase.
2. Fase 1: guíame paso a paso con Supabase (schema.sql, desactivar
   registros públicos, crear mi usuario), config.js, admin.html y la
   lectura de posts en la web; contador de visitas sin cookies; comprobar
   el despliegue en GitHub Pages y el dominio.
3. Desarrolla y verifica los posts 2, 3 y 4 a partir de sus esquemas,
   contrastando cada norma y sentencia con fuente oficial (EUR-Lex, BOE,
   CENDOJ, AEPD, EDPB). Antes de publicar el post 1, revisa con el texto
   íntegro la STS 789/2026 y la resolución PD-00068-2026.
4. Rediseño visual: anclas, grises y granates, logo e iconos integrados,
   referencia fodertics.usal.es (ábrela en el navegador para ver
   tipografía y animaciones).

Reglas: sin frameworks pesados ni build step; código comentado porque no
soy programador; explícame con detalle todo lo que tenga que hacer yo
(cuentas, claves, DNS); nunca subas claves secretas (service_role); cada
post lleva una ilustración de portada creada por ti en el estilo de la
marca (no fotografías); confirma conmigo antes de pasar de fase.
```

## Cómo abrirlo
```
git clone https://github.com/pepesanchez1993/derechoalgoritmico
cd derechoalgoritmico
claude
```
