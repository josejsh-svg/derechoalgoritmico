# BUILD SPEC — Derecho Algorítmico

Especificación maestra para construir el sitio estático. Implementar EXACTAMENTE lo aquí descrito.
Proyecto: web editorial-jurídica sobre Derecho e IA. Estático puro (HTML+CSS+JS), sin frameworks, sin build step, listo para Cloudflare Pages. Dominio: www.derechoalgoritmico.es

---

## 0. PRINCIPIOS DE IMPLEMENTACIÓN (no negociables)

- HTML5 semántico, accesible (landmarks, alt, aria donde aporte, foco visible, contraste AA).
- CSS único en `assets/css/styles.css` usando **custom properties** y `@media (prefers-color-scheme)` + toggle manual con `data-theme`.
- JS mínimo, vanilla, en módulos pequeños: `assets/js/main.js` (nav, tema, año) y `assets/js/search-filter.js` (buscador + filtro de categorías en publicaciones).
- Sin dependencias externas salvo Google Fonts (con `preconnect`) e iframes de YouTube cargados bajo demanda (facade, click-to-load — nunca iframe en carga inicial).
- Mobile-first, responsive impecable. Rendimiento alto: imágenes con `loading="lazy"`, `width`/`height`, SVG inline para iconos/logos.
- Cada página HTML autónoma y enlazada. Header y footer IDÉNTICOS en todas (copiar el mismo markup).
- Comentarios claros en el código para que una persona no experta edite fácilmente.

---

## 1. IDENTIDAD VISUAL

### Tipografías (Google Fonts)
- **Display / titulares: `Fraunces`** (variable, opsz). Pesos 400, 500, 600; usar `font-optical-sizing: auto`. Italic disponible para destacados.
- **UI / cuerpo / navegación: `Inter`**. Pesos 400, 500, 600.
- Enlace: `<link rel="preconnect" href="https://fonts.googleapis.com">` + `<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>` + el CSS de fonts con `display=swap`.
- Stack fallback: titulares `Fraunces, "Iowan Old Style", Georgia, serif`; cuerpo `Inter, system-ui, -apple-system, "Segoe UI", sans-serif`.

### Paleta — definir como CSS vars en `:root` (claro) y `[data-theme="dark"]`

**Claro (default):**
```
--paper:      #FBF9F3;   /* fondo general, marfil/papel */
--surface:    #FFFFFF;   /* tarjetas */
--surface-2:  #F3EFE5;   /* bloques alternos */
--ink:        #191D24;   /* texto principal, grafito azulado */
--ink-soft:   #434A56;   /* texto secundario */
--muted:      #6E7480;   /* metadatos, captions */
--border:     #E5DFD1;   /* bordes papel */
--accent:     #7A2B33;   /* burdeos sutil — acento principal */
--accent-ink: #5E2026;   /* burdeos oscuro hover */
--teal:       #1E4E49;   /* verde petróleo — categoría/secundario */
--ink-blue:   #15263F;   /* azul tinta — enlaces/detalles */
--focus:      #7A2B33;
```
**Oscuro (`[data-theme="dark"]`):**
```
--paper:      #14161B;
--surface:    #1B1E25;
--surface-2:  #20242C;
--ink:        #ECE7D9;
--ink-soft:   #BFC4CD;
--muted:      #8C93A0;
--border:     #2B303A;
--accent:     #C9747B;   /* burdeos aclarado */
--accent-ink: #DC8E94;
--teal:       #6FB5AA;
--ink-blue:   #9DB8DC;
--focus:      #C9747B;
```

### Reglas de espaciado y forma
- Escala de espacio (vars): `--s1:.5rem; --s2:1rem; --s3:1.5rem; --s4:2rem; --s5:3rem; --s6:5rem; --s7:7rem;`
- Contenedor: `max-width: 1180px; margin-inline:auto; padding-inline: clamp(1.25rem, 4vw, 2.5rem);` Variante estrecha para lectura de artículo: `max-width: 720px`.
- Radios: tarjetas y botones `--radius: 4px` (sobrio, nada de cápsulas). Etiquetas/tags `2px`.
- Sombras muy sutiles: `--shadow: 0 1px 2px rgba(20,22,27,.04), 0 8px 24px -12px rgba(20,22,27,.12);` Mínimas; preferir bordes 1px `--border`.
- Ritmo tipográfico: cuerpo `1.0625rem/1.7`. H1 `clamp(2.4rem,5vw,3.6rem)` Fraunces 500, `line-height:1.05`, `letter-spacing:-.01em`. H2 `clamp(1.6rem,3vw,2.2rem)`. Eyebrow/kicker: Inter 600, `.72rem`, `letter-spacing:.14em`, `text-transform:uppercase`, color `--accent` o `--teal`.

### Componentes
- **Botón primario:** fondo `--ink-blue` (o `--accent` para CTA destacada), texto papel, sin radio exagerado, hover oscurece, foco con outline 2px `--focus` offset 2px.
- **Botón secundario / ghost:** borde 1px `--border`, texto `--ink`, fondo transparente, hover fondo `--surface-2`.
- **Tag de categoría:** texto `.72rem` Inter 600 uppercase letter-spacing, color `--teal`, sin fondo (o fondo `--surface-2` muy leve), pequeño punto `•` o borde-izquierda opcional.
- **Tarjeta de artículo:** `--surface`, borde 1px `--border`, imagen 16:9 arriba (object-fit cover), cuerpo con: tag categoría + fecha (muted), título Fraunces, extracto 2-3 líneas, enlace "Leer". Hover: leve elevación + título en `--accent`. Toda la tarjeta clicable (enlace que envuelve, accesible).
- **Filete editorial:** usar líneas finas `1px --border` como separadores de sección y reglas tipo revista.
- **Comillas / pull quote:** Fraunces italic, gran tamaño, borde-izquierda 2px `--accent`.

---

## 2. ARQUITECTURA DE INFORMACIÓN

### Páginas (archivos)
```
/index.html              → Inicio
/publicaciones.html      → Blog (listado + buscador + filtro categorías)
/categorias.html         → Temas (10 categorías con descripción)
/recursos.html           → Recursos
/multimedia.html         → Vídeos y ponencias
/sobre.html              → Sobre el proyecto
/contacto.html           → Contacto + newsletter
/legal.html              → Aviso legal / Privacidad / Cookies (con anclas #aviso #privacidad #cookies)
/404.html                → Página de error (mismo header/footer)
/articulos/ia-debido-proceso.html
/articulos/transparencia-actos-administrativos.html
/articulos/sesgo-igualdad-control.html
```
Los 5 posts restantes NO necesitan página propia: en las tarjetas su enlace apunta a `#` con `aria-disabled` o a una plantilla genérica; PREFERIBLE: crear `articulos/_plantilla.html` como macheta comentada y que las 5 tarjetas restantes enlacen a `#` con data-tooltip "Próximamente". Decisión: las 3 destacadas tienen página real; el resto enlaza a `#` y se marca visualmente como "próximamente" sutil. Mantener honesto.

### Navegación principal (header, fija/sticky, idéntica en todo el sitio)
Logo "Derecho Algorítmico" (wordmark, Fraunces, con un glifo SVG sencillo: un nodo/grafo minimal o un § estilizado) + enlaces:
`Inicio · Publicaciones · Temas · Recursos · Multimedia · Sobre · Contacto`
Acciones a la derecha: botón buscador (icono lupa, lleva a publicaciones.html con foco en buscador) y toggle de tema (sol/luna SVG). Menú hamburguesa en móvil (<860px) que despliega navegación.

### Estructura de la HOME (orden exacto de secciones)
1. **Hero**: kicker "Revista digital de Derecho e inteligencia artificial" · H1 claim · párrafo subtítulo · dos CTA (primaria "Explorar publicaciones" → publicaciones.html; ghost "Sobre el proyecto" → sobre.html). A la derecha o fondo: composición tipográfica/figura geométrica abstracta (SVG de nodos/red, NO foto). Sobrio.
2. **Propuesta de valor**: 3 columnas (Rigor académico / Utilidad docente / Mirada crítica) con título + 1 frase. Iconos SVG line muy discretos o numeración 01·02·03.
3. **Artículo destacado (featured grande)**: 1 pieza a ancho con imagen grande + categoría + título + extracto + "Leer artículo". Usar el post 1 (IA y debido proceso).
4. **Últimas publicaciones**: rejilla de 3–4 tarjetas (posts 2,3,4,8). Encabezado de sección con enlace "Ver todas →".
5. **Temas / Categorías principales**: rejilla de chips/tarjetas pequeñas de las 10 categorías enlazando a categorias.html.
6. **Bloque Recursos**: banda con fondo `--surface-2`, texto + lista breve de tipos de recurso + CTA "Ir a Recursos".
7. **Bloque Multimedia**: 1–2 facades de vídeo (click-to-load) + CTA "Ver multimedia".
8. **Misión del proyecto**: bloque editorial a 2 columnas (texto + dato/cita) sobre por qué existe el proyecto. Pull quote.
9. **Audiencias**: 4 tarjetas (Abogados · Investigadores · Docentes · Estudiantes) con 1 frase de valor para cada perfil.
10. **Newsletter (maqueta)**: banda con título + input email + botón (form maqueta, ver §4 contacto).
11. **CTA final**: invitación a explorar contenidos.

### Estructura BLOG (publicaciones.html)
- Cabecera de página (kicker + H1 "Publicaciones" + intro 1 párrafo).
- Barra de herramientas: **buscador** (input que filtra tarjetas por título/extracto en vivo) + **filtros de categoría** (botones/chips que filtran; "Todas" activo por defecto). JS en `search-filter.js`.
- Rejilla con las 8 tarjetas (data-attributes `data-category` y texto buscable). Orden por fecha desc.
- Estado vacío accesible ("No se han encontrado publicaciones…").

### Estructura RECURSOS (recursos.html)
Secciones (cada una con encabezado + lista de items con título, descripción 1 línea y enlace externo `rel="noopener"`):
- Normativa esencial
- Bases de datos y repositorios
- Herramientas y utilidades
- Materiales docentes descargables
- Bibliografía recomendada
Items: ver §3 contenido.

### Estructura MULTIMEDIA (multimedia.html)
- Intro.
- Rejilla de tarjetas de vídeo (facade YouTube click-to-load): miniatura + título + descripción + duración/etiqueta. 4–6 items con `data-yt="VIDEO_ID"` (placeholder, el usuario sustituye).
- Sección "Ponencias y seminarios" + "Píldoras docentes".

### Estructura ARTÍCULO (articulos/*.html)
- Contenedor de lectura estrecho (720px).
- Cabecera: categoría + título H1 + dek/subtítulo + meta (autor "Redacción" + fecha + tiempo de lectura).
- Imagen destacada (placeholder).
- Cuerpo long-form: H2/H3, párrafos, una pull quote, una lista, y bloque "Para saber más" con 2-3 enlaces.
- Pie de artículo: tags + "compartir" (enlaces simples) + bloque autor + "Artículos relacionados" (2 tarjetas).

### FOOTER (idéntico en todo el sitio)
4 columnas + barra inferior:
- Col 1: wordmark + 1 frase de misión + nota "Proyecto académico independiente".
- Col 2: Navegar (Inicio, Publicaciones, Temas, Recursos, Multimedia).
- Col 3: Proyecto (Sobre, Contacto, Newsletter, Aviso legal).
- Col 4: Newsletter mini o enlaces a perfiles (placeholders: correo, LinkedIn, RSS).
- Barra inferior: "© 2026 Derecho Algorítmico · www.derechoalgoritmico.es" + enlaces Aviso legal/Privacidad/Cookies + "Hecho con criterio editorial".

---

## 3. CONTENIDO BASE (usar literalmente; español de España)

### Marca
- Nombre: **Derecho Algorítmico**
- Claim hero (H1): **El Derecho ante los algoritmos**
- Subtítulo hero: *Investigación, docencia y divulgación sobre inteligencia artificial, regulación algorítmica y garantías jurídicas. Un espacio para pensar el Derecho cuando empiezan a decidir las máquinas.*
- Tagline corto (footer/meta): *Revista digital de Derecho e inteligencia artificial.*

### Propuesta de valor (3)
1. **Rigor académico.** Análisis fundamentado en normativa, jurisprudencia y doctrina, con honestidad metodológica y sin atajos divulgativos.
2. **Utilidad docente.** Materiales, esquemas y lecturas pensados para el aula y para el estudio autónomo del Derecho y la tecnología.
3. **Mirada crítica.** Ni tecnofobia ni entusiasmo acrítico: examinamos qué garantías exige el Estado de Derecho cuando interviene un algoritmo.

### Misión (bloque home + base de sobre.html)
**Derecho Algorítmico** es un proyecto editorial y académico dedicado al estudio del Derecho en la era de la inteligencia artificial. Nace de una convicción sencilla: la automatización de decisiones que afectan a las personas no puede quedar fuera del control jurídico. Publicamos análisis sobre regulación algorítmica, protección de datos, transparencia, sesgos, prueba digital y justicia automatizada, con el objetivo de servir a quienes ejercen, investigan, enseñan y estudian el Derecho.

Pull quote misión: *«Cuando una máquina participa en una decisión que afecta a derechos, las garantías no desaparecen: se vuelven más exigentes.»*

### Audiencias (4)
- **Para abogados.** Claves prácticas sobre cómo impugnar decisiones automatizadas, valorar prueba electrónica y asesorar en cumplimiento algorítmico.
- **Para investigadores.** Marcos conceptuales, fuentes y debate doctrinal para situar la propia investigación con rigor interdisciplinar.
- **Para docentes.** Recursos y enfoques para llevar la IA al aula jurídica sin perder profundidad ni honestidad académica.
- **Para estudiantes.** Itinerarios de lectura, glosarios y materiales para especializarse en Derecho y tecnología desde el grado.

### CTA final (home)
Kicker: "Empieza por aquí" — Título: **Lee, investiga, enseña.** — Texto: *Explora las publicaciones, descarga recursos o conoce el propósito del proyecto.* — Botones: "Ver publicaciones" / "Conocer el proyecto".

### Newsletter (maqueta)
Título: **Recibe los nuevos análisis** — Texto: *Un correo ocasional con las últimas publicaciones y recursos. Sin ruido y sin compartir tus datos con terceros.* — Placeholder input: "tu@correo.es" — Botón: "Suscribirme" — Nota legal mini: *Al suscribirte aceptas la [política de privacidad](legal.html#privacidad). Puedes darte de baja cuando quieras.*

### POSTS (8) — metadatos + extracto

| # | Título | Categoría (data-category) | Fecha | Lectura |
|---|--------|--------------------------|-------|---------|
| 1 | Inteligencia artificial y debido proceso: riesgos en la toma de decisiones automatizadas | Justicia Digital (`justicia`) | 12 may 2026 | 9 min |
| 2 | Transparencia algorítmica y motivación de los actos administrativos | Transparencia y Explicabilidad (`transparencia`) | 5 may 2026 | 8 min |
| 3 | Sesgo algorítmico, igualdad y control jurídico | Sesgos y Discriminación (`sesgos`) | 28 abr 2026 | 10 min |
| 4 | Prueba electrónica y cadena de custodia en entornos digitales | Prueba Digital (`prueba`) | 21 abr 2026 | 7 min |
| 5 | Cómo investigar jurídicamente la IA sin perder rigor metodológico | Investigación Jurídica (`investigacion`) | 14 abr 2026 | 11 min |
| 6 | Recursos esenciales para estudiantes de Derecho interesados en tecnología jurídica | Recursos para Estudiantes (`estudiantes`) | 7 abr 2026 | 6 min |
| 7 | Inteligencia artificial generativa en docencia jurídica: usos, límites y cautelas | Docencia e Innovación (`docencia`) | 31 mar 2026 | 8 min |
| 8 | Compliance algorítmico y gobernanza del riesgo automatizado | Compliance Algorítmico (`compliance`) | 24 mar 2026 | 9 min |

Autor para todas: **Redacción · Derecho Algorítmico** (nota: el usuario sustituirá por su nombre).

**Extractos:**
1. Cuando un sistema automatizado interviene en una resolución que afecta a derechos, las garantías del debido proceso no se suspenden: se reformulan. Analizamos el derecho a una decisión motivada, la contradicción efectiva y la revisión humana frente a la opacidad de los modelos.
2. La Administración que decide con apoyo de algoritmos sigue obligada a motivar. Exploramos qué nivel de explicación exige la Ley 39/2015, hasta dónde alcanza el secreto comercial y por qué la «caja negra» no puede oponerse al administrado.
3. Un modelo entrenado con datos históricos puede reproducir —y amplificar— discriminaciones que el ordenamiento prohíbe. Revisamos la discriminación indirecta, la carga de la prueba y las auditorías que el Derecho empieza a exigir.
4. La integridad de un correo, un log o una conversación de mensajería se juega en su trazabilidad. Sistematizamos los requisitos de autenticidad, integridad y licitud de la prueba electrónica y los errores que provocan su impugnación.
5. Escribir sobre IA exige entender la técnica sin convertirse en ingeniero y conservar el método jurídico sin caer en la superficie. Una guía sobre fuentes, delimitación del objeto y honestidad interdisciplinar.
6. Una selección comentada de manuales, repositorios, bases de datos y cursos abiertos para quien quiere especializarse en Derecho y tecnología desde el grado, sin gastar un euro.
7. Los modelos generativos ya están en las aulas. Proponemos un marco de uso responsable: cuándo ayudan a aprender, cuándo sustituyen el esfuerzo cognitivo y cómo evaluar con integridad académica.
8. El Reglamento de IA convierte la gestión del riesgo en obligación jurídica. Lo traducimos a un programa de cumplimiento: inventario de sistemas, evaluación de impacto, supervisión humana y documentación técnica.

### CUERPOS COMPLETOS (3 artículos destacados)

**Artículo 1 — ia-debido-proceso.html**
Dek: *Las garantías del proceso no se suspenden ante una máquina; se vuelven más exigentes.*
Cuerpo (secciones H2): 
- *Una garantía que viene de lejos.* El debido proceso —o la tutela judicial efectiva en clave constitucional— exige que toda decisión que afecte a derechos sea adoptada por un órgano competente, conforme a un procedimiento, y que pueda ser conocida, discutida y revisada. Nada de esto cambia porque en la decisión intervenga un sistema automatizado; lo que cambia es la dificultad de cumplirlo.
- *Qué aporta —y qué oculta— la automatización.* Un modelo puede ordenar prioridades, estimar riesgos o proponer resoluciones. El problema surge cuando esa propuesta se convierte en decisión sin que nadie pueda explicar por qué. La opacidad técnica se traduce en opacidad jurídica: sin motivación comprensible no hay defensa posible.
- *Tres exigencias mínimas.* (1) Decisión motivada: el afectado tiene derecho a una explicación de las razones, no del código fuente, pero sí de los criterios determinantes. (2) Contradicción efectiva: poder alegar contra esos criterios. (3) Revisión humana real: no un trámite formal, sino una intervención con capacidad de revertir el resultado.
- Pull quote: *«La revisión humana que no puede cambiar el resultado no es una garantía: es un sello.»*
- *El papel del Reglamento de IA.* La clasificación de ciertos sistemas como de alto riesgo y las obligaciones de transparencia y supervisión humana ofrecen un punto de apoyo, pero no sustituyen a las garantías procesales nacionales: las complementan.
- *Conclusión.* La pregunta no es si la Administración o los tribunales pueden usar IA, sino bajo qué condiciones pueden hacerlo sin vaciar de contenido los derechos de quienes la padecen.
- Para saber más: Reglamento (UE) 2024/1689 de IA; art. 22 RGPD; jurisprudencia sobre motivación de actos.

**Artículo 2 — transparencia-actos-administrativos.html**
Dek: *La «caja negra» no exime de motivar: el administrado tiene derecho a entender por qué.*
Cuerpo (H2):
- *Motivar es una obligación, no una cortesía.* La Ley 39/2015 exige motivar los actos que limitan derechos o se separan del criterio seguido en actuaciones precedentes. Cuando un algoritmo participa en el acto, la motivación debe alcanzar a los criterios que el sistema aplicó.
- *Explicabilidad ≠ publicar el código.* Explicar no es revelar el modelo completo ni vulnerar secretos legítimos; es ofrecer las razones determinantes en términos comprensibles para una persona sin formación técnica.
- *El límite del secreto comercial.* El interés de un proveedor en proteger su software no puede prevalecer, sin más, sobre el derecho de defensa. La ponderación corresponde al Derecho, no al contrato de licencia.
- Pull quote: *«Un acto que no se puede explicar es un acto que no se puede defender —ni controlar.»*
- *Hacia una transparencia útil.* Registros de sistemas algorítmicos, evaluaciones de impacto accesibles y una motivación de calidad son más eficaces que la mera publicación de millones de parámetros ilegibles.
- Para saber más: arts. 35 y 88 Ley 39/2015; normativa de transparencia; Reglamento de IA (transparencia).

**Artículo 3 — sesgo-igualdad-control.html**
Dek: *El sesgo no es un fallo técnico aislado: es una cuestión de igualdad ante la ley.*
Cuerpo (H2):
- *De dónde vienen los sesgos.* Un modelo aprende de datos, y los datos reflejan el mundo —incluidas sus desigualdades. Sin intervención, el sistema puede consolidar como «objetivo» lo que es histórico y discriminatorio.
- *Discriminación directa e indirecta.* Aunque el sistema no use una característica protegida, puede llegar al mismo resultado mediante variables correlacionadas (código postal, historial). El Derecho antidiscriminatorio ya conoce esta figura: la discriminación indirecta.
- *La carga de la prueba.* Cuando hay indicios de trato desigual, corresponde a quien emplea el sistema acreditar que su funcionamiento es objetivo y proporcionado. La opacidad no puede beneficiar a quien la genera.
- Pull quote: *«Que la decisión sea automática no la hace neutral; sólo la hace más difícil de impugnar.»*
- *Auditar para controlar.* Las auditorías algorítmicas y las evaluaciones de impacto se convierten en instrumentos jurídicos, no sólo técnicos: permiten verificar si un sistema respeta la igualdad.
- Para saber más: art. 14 CE; Directivas de igualdad; literatura sobre fairness y discriminación indirecta.

### CATEGORÍAS (10) — para categorias.html (título + descripción 1-2 líneas + nº orientativo)
- **IA y Derecho** (`ia-derecho`): El marco general de la relación entre inteligencia artificial y ordenamiento jurídico.
- **Protección de Datos** (`datos`): RGPD, LOPDGDD y el tratamiento de datos personales en sistemas automatizados.
- **Compliance Algorítmico** (`compliance`): Gobernanza del riesgo, obligaciones del Reglamento de IA y programas de cumplimiento.
- **Transparencia y Explicabilidad** (`transparencia`): El derecho a entender las decisiones y los límites de la «caja negra».
- **Sesgos y Discriminación Algorítmica** (`sesgos`): Igualdad, discriminación indirecta y control de los resultados automatizados.
- **Prueba Digital** (`prueba`): Evidencia electrónica, autenticidad, integridad y cadena de custodia.
- **Justicia Digital** (`justicia`): Automatización en la Administración de Justicia y garantías procesales.
- **Docencia e Innovación** (`docencia`): Enseñar Derecho con —y sobre— tecnología, con integridad académica.
- **Investigación Jurídica** (`investigacion`): Método, fuentes y rigor para investigar Derecho y tecnología.
- **Recursos para Estudiantes** (`estudiantes`): Itinerarios, glosarios y materiales de iniciación.

### RECURSOS (recursos.html) — items reales/verificables (enlaces oficiales)
**Normativa esencial:**
- Reglamento (UE) 2024/1689 (Reglamento de IA) — EUR-Lex — https://eur-lex.europa.eu/
- Reglamento (UE) 2016/679 (RGPD) — EUR-Lex
- Ley Orgánica 3/2018 (LOPDGDD) — BOE — https://www.boe.es/
- Ley 39/2015 del Procedimiento Administrativo Común — BOE
- Carta de Derechos Digitales (España) — https://www.lamoncloa.gob.es/
**Bases de datos y repositorios:**
- EUR-Lex (legislación y jurisprudencia UE) — https://eur-lex.europa.eu/
- CENDOJ — buscador de jurisprudencia (CGPJ) — https://www.poderjudicial.es/search/
- BOE — Boletín Oficial del Estado — https://www.boe.es/
- SSRN (Legal Scholarship Network) — https://www.ssrn.com/
- Dialnet (producción científica) — https://dialnet.unirioja.es/
**Herramientas y utilidades:** (descripción genérica, enlaces a páginas oficiales)
- AEPD — guías y herramientas de protección de datos — https://www.aepd.es/
- Zotero — gestor bibliográfico libre — https://www.zotero.org/
- Open Knowledge Maps — mapas de literatura científica — https://openknowledgemaps.org/
**Materiales docentes descargables:** (placeholders a sustituir por PDFs propios; enlazar a `#` o a /recursos/)
- Esquema: «Garantías frente a decisiones automatizadas» (PDF)
- Guía rápida: «Cómo citar normativa europea» (PDF)
- Glosario: «50 términos de IA para juristas» (PDF)
**Bibliografía recomendada:** (referencias genéricas, formato neutro — el usuario completará)
- Manuales de Derecho y tecnología (referencia a completar)
- Informes de la Comisión Europea sobre IA
- Documentos del Comité Europeo de Protección de Datos (EDPB) — https://www.edpb.europa.eu/

### MULTIMEDIA (multimedia.html) — facades (usuario sustituye VIDEO_ID)
Tarjetas de ejemplo (título + descripción; `data-yt="VIDEO_ID"`):
- «¿Qué regula realmente el Reglamento de IA?» — Explicación introductoria (Ponencia)
- «Decisiones automatizadas y art. 22 RGPD» — Seminario
- «Prueba electrónica: errores frecuentes» — Píldora docente
- «Sesgos algorítmicos explicados con casos» — Charla
- «Cómo investigar Derecho y tecnología» — Metodología
- «Transparencia administrativa y algoritmos» — Mesa redonda
Nota visible en la página: "Vídeos de ejemplo. Sustituye el identificador de YouTube en el atributo data-yt de cada tarjeta."

### SOBRE EL PROYECTO (sobre.html)
- Intro = misión (arriba).
- *Qué publicamos*: líneas editoriales (las 10 categorías resumidas).
- *Cómo trabajamos*: rigor, citas a fuentes primarias, distinción clara entre exposición y opinión, corrección de errores.
- *Quién está detrás*: "Proyecto académico independiente impulsado desde el ámbito universitario. La dirección editorial corresponde a su autor; las colaboraciones se identifican siempre." (placeholder editable).
- *Aviso de independencia*: sin patrocinio comercial; los recursos enlazados no implican relación con sus titulares.
- CTA a contacto.

### CONTACTO (contacto.html)
- Intro: *¿Tienes una propuesta de colaboración, una corrección o una consulta docente? Escríbenos.*
- Formulario maqueta (campos: nombre, correo, asunto, mensaje + checkbox consentimiento privacidad). `action` apuntando a un placeholder de Formspree `https://formspree.io/f/TU_ID` con `method="POST"`, y nota de que es gratis y opcional; alternativa `mailto:hola@derechoalgoritmico.es`. Validación HTML5 (`required`, `type=email`). Mensaje de aviso de que es maqueta.
- Bloque newsletter (mismo de la home).
- Datos: correo de contacto placeholder, nota de respuesta.

### LEGAL (legal.html) — texto realista, secciones con ancla
- **#aviso — Aviso legal**: titularidad del sitio (placeholder: titular, contacto), objeto (fines docentes, divulgativos e investigadores), propiedad intelectual (contenidos bajo licencia que el titular elija; sugerir CC BY-NC 4.0), exención de responsabilidad (los contenidos no constituyen asesoramiento jurídico).
- **#privacidad — Política de privacidad**: el sitio es estático y no recoge datos por sí mismo; si se usa formulario/newsletter, se tratará el correo solo para responder/enviar avisos, base jurídica consentimiento, derechos RGPD (acceso, rectificación, supresión…), no cesión a terceros.
- **#cookies — Política de cookies**: el sitio no usa cookies de seguimiento ni analítica invasiva; solo, en su caso, almacenamiento local para recordar la preferencia de tema (no es cookie de seguimiento). Mención de fuentes (Google Fonts) y vídeos de YouTube que solo cargan al hacer clic.
- Incluir aviso "Plantilla orientativa; revisar con asesoramiento antes de publicar."

---

## 4. DETALLES TÉCNICOS DE IMPLEMENTACIÓN

### SEO / head (cada página)
- `<html lang="es">`, `<meta charset>`, `<meta name="viewport">`.
- `<title>` único por página: p.ej. "Derecho Algorítmico — Revista digital de Derecho e IA" (home); "Publicaciones — Derecho Algorítmico"; etc.
- `<meta name="description">` único y descriptivo por página.
- Open Graph (`og:title`, `og:description`, `og:type`, `og:url`, `og:image`→ `assets/img/og-default.svg` placeholder) y `twitter:card`=summary_large_image.
- `<link rel="canonical">` a `https://www.derechoalgoritmico.es/...`.
- JSON-LD: `WebSite` en home; `Article` en cada artículo (headline, datePublished, author, publisher).
- Favicon SVG inline (`assets/img/favicon.svg`) — un glifo § o nodo.

### Theme toggle (main.js)
- Al cargar: leer `localStorage.theme`; si no, respetar `prefers-color-scheme`. Aplicar `document.documentElement.dataset.theme`.
- Botón conmuta y persiste en `localStorage`. Iconos sol/luna SVG, `aria-label` actualizado.
- Evitar flash: pequeño script inline en `<head>` que setee `data-theme` antes del render.

### Nav móvil (main.js)
- Botón hamburguesa `aria-expanded`, abre/cierra panel; cerrar con Esc y al hacer clic en enlace. Trap de foco no imprescindible pero foco visible sí.

### Buscador + filtro (search-filter.js, solo publicaciones.html)
- Input `#buscador`: filtra tarjetas comparando término (lowercase, sin acentos via normalize NFD) contra `data-title`+`data-excerpt`.
- Chips de categoría: filtran por `data-category`; combinables con el buscador (AND). "Todas" resetea.
- Actualizar contador "N publicaciones" y mostrar estado vacío. Sin recargar página. Accesible (`role="status"` para el contador).

### YouTube facade (main.js, multimedia + home)
- Tarjeta con `data-yt`: muestra miniatura `https://i.ytimg.com/vi/VIDEO_ID/hqdefault.jpg` + botón play SVG. Al click, reemplaza por `<iframe>` con `?autoplay=1`, `loading="lazy"`, `allow` y `title`. Si VIDEO_ID es placeholder, mostrar miniatura gris con texto "Vídeo de ejemplo".

### Imágenes / placeholders
- Crear placeholders SVG editoriales en `assets/img/` (no fotos cliché): figuras geométricas/tipográficas con la paleta. P.ej. `art-1.svg`...`art-8.svg`, `hero-figure.svg`, `og-default.svg`, `favicon.svg`. Generables como SVG simples (formas, líneas, número grande, categoría). Deben verse intencionados, no rotos.
- Todas las `<img>` con `alt` descriptivo, `width`/`height`, `loading="lazy"` (excepto hero).

### Archivos auxiliares de despliegue (crear)
- `robots.txt` (Allow all + Sitemap).
- `sitemap.xml` (todas las URLs).
- `_headers` (Cloudflare Pages): cabeceras de seguridad (X-Content-Type-Options, Referrer-Policy, basic CSP permitiendo fonts.gstatic, i.ytimg, youtube). 
- `_redirects` si hace falta (no esencial).
- `404.html`.
- `README.md`: cómo editar y desplegar (resumen; la guía completa la añade el orquestador).
- `CNAME` no necesario en Pages (se configura en panel).

---

## 5. ENTREGABLES DEL AGENTE
Generar TODOS los archivos listados en §2 + §4. Código limpio, comentado en español, sin TODOs sin resolver salvo los placeholders explícitamente marcados (VIDEO_ID, Formspree TU_ID, datos del titular). Al terminar, devolver un resumen con: lista de archivos creados, decisiones de implementación notables y cualquier desviación de la spec.
