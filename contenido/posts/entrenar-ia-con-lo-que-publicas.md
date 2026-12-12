**En breve**

- Lo que publicas en abierto puede acabar entre los datos de entrenamiento de un modelo de IA, pero no de cualquier manera. Para el CEPD, publicar algo no equivale a consentir que lo recojan, y que una web no tenga robots.txt tampoco.
- El Comité Europeo de Protección de Datos (CEPD) aprobó el 7 de julio de 2026, para consulta pública, las Directrices 03/2026 sobre web scraping en el contexto de la IA generativa. La consulta cerró el 30 de octubre y la versión definitiva aún no se ha publicado.
- La base jurídica habitual será el interés legítimo, y con condiciones exigentes: minimizar antes y después de recoger, filtrar los datos sensibles, respetar las señales de exclusión de las webs y ofrecer una forma efectiva de oponerse.

## Lo público no es de libre uso

Una reseña en un foro, un perfil profesional, un comentario en un blog. Todo eso es accesible para cualquiera, y por eso mismo puede copiarlo un programa que recorre la red de forma automática. Es lo que se llama *web scraping*. Para entrenar un modelo de lenguaje se hace a una escala de miles de millones de páginas, y en esas páginas hay nombres, fotografías, opiniones y, a veces, información sobre la salud de alguien.

La idea de que lo que está en internet se puede usar libremente no funciona en protección de datos. El RGPD se aplica a los datos personales aunque cualquiera pueda verlos. Las Directrices 03/2026 parten de ahí y se centran en un supuesto concreto: entidades privadas que recogen datos de la web para entrenar sistemas de IA generativa [1].

## Quién responde de qué

La primera cuestión es quién es responsable del tratamiento. Para el CEPD hay que analizarlo caso por caso. Quien programa el rastreador puede ser un simple encargado si trabaja siguiendo instrucciones. El desarrollador del modelo, que decide para qué y cómo se recogen los datos, será normalmente el responsable. Y si un desarrollador entrena con un conjunto de datos que otro ya había recopilado, cada uno responde de su propio tratamiento (apdos. 18-20) [1].

La consecuencia práctica es clara: comprar un conjunto de datos ya hecho no exime de comprobar de dónde sale. El CEPD ya lo había apuntado en su Dictamen 28/2024, de 17 de diciembre de 2024. Quien despliega un modelo desarrollado por otro debe verificar que no se entrenó con un tratamiento ilícito [2].

## El consentimiento no sirve; el interés legítimo, con condiciones

Las Directrices descartan casi por completo el consentimiento: con miles de millones de personas afectadas, es muy probable que no pueda aplicarse. Añaden dos precisiones importantes. Haber publicado algo no significa haber consentido que lo recojan, y la falta de un archivo robots.txt en una web tampoco equivale a consentimiento (apdos. 44-45) [1].

La base que queda es el interés legítimo del artículo 6.1.f) del RGPD, con su prueba en tres pasos: que exista un interés legítimo, que el tratamiento sea necesario y que, al ponderarlo, no prevalezcan los derechos de las personas afectadas (apdo. 47) [1].

La ponderación gira en torno a las expectativas razonables. Quien publica algo puede contar con que se reutilice, pero no para cualquier fin ni con cualquier dato. Influyen el tipo de web, si el contenido era realmente público, la relación con quien lo recoge y las características de la persona; no es lo mismo un menor que una figura pública. También influyen las barreras técnicas. Si una web había puesto señales para impedir la recogida (robots.txt, ai.txt, un CAPTCHA) y aun así se rastrea, es menos probable que sus usuarios esperasen ese uso (apdos. 62-64) [1].

Para que la balanza se incline a favor del desarrollador, las Directrices enumeran medidas de mitigación: excluir ciertas fuentes y categorías de datos, no recoger contenido que esté detrás de un inicio de sesión, fijar límites temporales, dar transparencia, permitir oponerse antes de la recogida con listas de exclusión, borrar o anonimizar los datos cuanto antes, seudonimizar y adoptar medidas contra la memorización y la reproducción de datos por el modelo (apdo. 66) [1].

## Los datos sensibles exigen filtros

Cuando lo que se recoge son datos de salud, ideología u orientación sexual, no basta con el interés legítimo. Hace falta además una de las excepciones del artículo 9.2 del RGPD, y si no se puede justificar, la recogida será ilícita (apdos. 67-69) [1].

El CEPD reconoce que en una recogida masiva es casi imposible evitar que se cuele algún dato sensible. Para esos casos aplica la lógica de la sentencia del TJUE *GC y otros* (C-136/17, de 24 de septiembre de 2019) a la recogida «incidental y residual», siempre que se den ciertas condiciones. Exige como mínimo filtros previos, borrado inmediato (también a petición del interesado cuando haya indicios plausibles), medidas para impedir que esos datos puedan extraerse del modelo, filtros de salida y un seguimiento continuo. Menciona incluso el *machine unlearning*, las técnicas para que un modelo «olvide» datos concretos (apdos. 73-74) [1].

## Cómo avisar a millones de personas

El artículo 14 del RGPD obliga a informar a las personas cuando sus datos no se obtienen de ellas mismas. Con millones de afectados, avisar uno por uno es inviable, y el artículo 14.5.b) permite no hacerlo cuando sea imposible o exija un esfuerzo desproporcionado. Las Directrices admiten esa excepción, pero advierten de que no puede usarse de forma rutinaria fuera de los fines de archivo, investigación o estadística (apdos. 25-28) [1].

Lo que sí es obligatorio es publicar la información: qué fuentes se usan, cómo funciona el rastreador y qué derechos tienen las personas y cómo ejercerlos (apdos. 30-33) [1].

## Lo que ya ha pasado: Meta y LinkedIn

El debate no es teórico. Meta empezó el 27 de mayo de 2025 a entrenar sus modelos con las publicaciones públicas de los usuarios adultos de la UE. La autoridad irlandesa de protección de datos (DPC) informó de que la empresa había introducido garantías adicionales, como un formulario de oposición más accesible y un aviso con más antelación, y le pidió un informe sobre su eficacia. No dijo que aprobara el tratamiento [3]. Días antes, el 23 de mayo, el Tribunal Superior Regional de Colonia (asunto 15 UKl 2/25) había rechazado la petición de medidas urgentes de una asociación de consumidores, en un examen sumario que consideró defendible el interés legítimo [4].

LinkedIn hizo lo mismo desde el 3 de noviembre de 2025, con la opción activada por defecto y la posibilidad de desactivarla. La DPC precisó el 7 de noviembre que no había aprobado ese uso ni lo había declarado conforme al RGPD [5].

## Lo que viene

Queda por ver la versión final de las Directrices. Mientras tanto, el Ómnibus digital que modifica el RGPD (procedimiento 2025/0360(COD)), propuesto por la Comisión el 19 de noviembre de 2025, sigue en tramitación: el Consejo fijó su posición el 21 de octubre de 2026 y el Parlamento Europeo aún no ha votado la suya [6]. No hay que confundirlo con el Ómnibus sobre IA, el Reglamento (UE) 2026/1744, que modifica el Reglamento de IA y no el RGPD [7].

Por el lado del Reglamento de IA, los proveedores de modelos de uso general deben publicar desde el 2 de agosto de 2025 un resumen del contenido usado para entrenarlos, conforme a la plantilla que la Comisión aprobó en julio de 2025. Los modelos que ya estaban en el mercado antes de esa fecha tienen de plazo hasta el 2 de agosto de 2027 [8]. Esa obligación se centra en los derechos de autor, pero también da a las personas una pista sobre de dónde pueden haber salido sus datos.

## Qué se puede hacer

Estas son consideraciones de análisis, no obligaciones fijadas por una norma:

- **Como usuario:** revisar la configuración de privacidad de cada red, usar los formularios de oposición que ofrecen las plataformas y, si no se atiende la oposición, reclamar ante la AEPD.
- **Si tienes una web:** las señales de exclusión (robots.txt, ai.txt) no bloquean por sí solas la recogida, pero según las Directrices cuentan en la ponderación.
- **Si tu organización entrena o compra modelos:** documentar el origen de los datos, la evaluación del interés legítimo y los filtros aplicados. Lo que no se pueda acreditar será difícil de defender.

## Para pensar

Quedan abiertas tres cuestiones. Si el modelo ya está entrenado, ¿qué alcance real tiene el derecho de oposición? ¿Basta con excluir los datos en el próximo entrenamiento? ¿Puede la excepción del artículo 14.5.b) convertirse en la regla cuando el tratamiento afecta, por definición, a millones de personas? Y si el control de los grandes desarrolladores lo concentra la autoridad irlandesa, ¿qué papel le queda a la AEPD?

## Fuentes

1. CEPD, *Guidelines 03/2026 on web scraping in the context of generative AI*, versión 1.0, adoptada para consulta pública el 7 de julio de 2026: https://www.edpb.europa.eu/system/files/2026-07/edpb_guidelines_2020603_webscraping_v1_en_0.pdf. Consulta pública (8 de julio a 30 de octubre de 2026): https://www.edpb.europa.eu/public-consultations/guidelines-032026-on-web-scraping-in-the-context-of-generative-ai_en
2. CEPD, Dictamen 28/2024 sobre determinados aspectos de protección de datos relacionados con el tratamiento de datos personales en el contexto de los modelos de IA, de 17 de diciembre de 2024: https://www.edpb.europa.eu/our-work-tools/our-documents/opinion-board-art-64/opinion-282024-certain-data-protection-aspects_en
3. DPC (Irlanda), declaración sobre Meta AI, 21 de mayo de 2025: https://www.dataprotection.ie/news-media/latest-news/dpc-statement-meta-ai
4. OLG Köln, 23 de mayo de 2025, 15 UKl 2/25 (Verbraucherzentrale NRW c. Meta Platforms Ireland). Nota de la demandante: https://www.verbraucherzentrale.nrw/urteile/olg-koeln-weist-eilantrag-der-verbraucherzentrale-nrw-gegen-meta-wegen-kitraining-zurueck-108065
5. DPC (Irlanda), declaración sobre el entrenamiento de IA de LinkedIn, 7 de noviembre de 2025: https://dataprotection.ie/en/news-media/latest-news/dpc-statement-linkedin-ai-training
6. Parlamento Europeo, *Legislative Train*, paquete digital (procedimiento 2025/0360(COD)): https://www.europarl.europa.eu/legislative-train/theme-a-new-plan-for-europe-s-sustainable-prosperity-and-competitiveness/file-digital-package
7. Reglamento (UE) 2026/1744: https://eur-lex.europa.eu/eli/reg/2026/1744/oj
8. Reglamento (UE) 2024/1689, art. 53.1.c) y d): https://eur-lex.europa.eu/eli/reg/2024/1689/oj. Comisión Europea, nota explicativa y plantilla del resumen del contenido de entrenamiento: https://digital-strategy.ec.europa.eu/en/library/explanatory-notice-and-template-public-summary-training-content-general-purpose-ai-models
