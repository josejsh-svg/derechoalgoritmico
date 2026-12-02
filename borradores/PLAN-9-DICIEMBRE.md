# Plan hasta el miércoles 9 de diciembre de 2026

Objetivo: lanzar la web el **9 de diciembre** por la mañana con **cuatro posts** ya publicados (el post 1 es el principal) y difundirlos en redes. Después, un post semanal.

Cada post lleva su portada ilustrada (ya hechas las cuatro, en `assets/img/posts/`).

Hosting: **GitHub Pages** (repositorio `pepesanchez1993/derechoalgoritmico`). Datos dinámicos: **Supabase**.

## Calendario

| Día | Qué | Quién |
|---|---|---|
| **Mié 2** (hoy) | Borrador del post 1, textos para redes, tarjeta de imagen, esquemas de los posts 2-4, radar semanal | Claude (hecho) |
| **Jue 3 - Lun 7** | Desarrollar y verificar los posts 2, 3 y 4 a partir de los esquemas; revisarlos tú | Claude + Autor |
| **Jue 3** | Leer el borrador del post 1 y marcar cambios; escribir la sección «Para pensar» con tu voz | Autor |
| **Jue 3** | Enviarme tus datos para la web (ver lista en `PROYECTO-RESUMEN.md`) y tus publicaciones | Autor |
| **Jue 3** | Localizar y leer la STS 789/2026 y la resolución PD-00068-2026 (CENDOJ y AEPD); pasarme los PDF o enlaces para verificar | Autor + Claude |
| **Vie 4** | Fase 1 en Claude Code: proyecto Supabase, `schema.sql`, `config.js`, `admin.html`, lectura de posts en la web | Autor + Claude |
| **Vie 4** | Activar GitHub Pages (si no lo está) y comprobar que la web carga | Autor |
| **Sáb 5 - Dom 6** | Margen. Si todo va bien, empezar el rediseño (grises y granates, anclas) | Claude |
| **Lun 7** | Revisión final del post 1: citas, enlaces y fuentes. Cargarlo en el panel con `publicado_en` = 9 dic 09:00 | Autor + Claude |
| **Mar 8** | Prueba completa: cómo se ve la web, la tarjeta al compartir en LinkedIn y X (depurador de vista previa), contador de visitas | Claude |
| **Mié 9, 9:00** | Publicación y difusión en LinkedIn y X; responder comentarios | Autor |

## Plan B (si algo falla)

Si el panel con Supabase no está listo el lunes 7, el post 1 se publica como **página HTML estática** en el repositorio (con la plantilla actual de artículos). Es rápido de hacer y se migra después a Supabase. No bloquea la fecha.

## Lo mínimo imprescindible para el día 9

1. Los cuatro posts revisados por ti y con las fuentes verificadas (en especial la STS 789/2026 del post 1 y el texto del Reglamento 2026/1744 de los posts 3 y 4).
2. Web accesible en su URL (GitHub Pages, con o sin dominio propio).
3. Portadas (hechas), tarjeta y textos para redes del post 1 (hechos). Faltan los textos de redes de los posts 2-4.
4. Datos básicos del autor en la web (nombre, filiación, breve bio) para dar credibilidad al artículo.

## Riesgos

- **Fuentes secundarias:** la STS y la resolución de la AEPD se conocen por resúmenes. No publicar sin leer los textos.
- **Matiz del calendario del EHDS (art. 105):** es una lectura propia del texto de EUR-Lex que contradice el tono de la web de la AEPD. Debe revisarla el autor.
- **Dominio:** si `derechoalgoritmico.es` aún no apunta a GitHub Pages, hay que configurar los DNS en tu registrador (puede tardar horas en propagarse). Empezar el viernes 4.
