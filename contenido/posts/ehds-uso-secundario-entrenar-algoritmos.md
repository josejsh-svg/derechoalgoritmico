**En breve**

- El Reglamento (UE) 2025/327 permite expresamente el uso secundario de datos de salud para entrenar, probar y evaluar algoritmos, incluidos los sistemas de IA (art. 53.1.e).
- El acceso no es libre: requiere un permiso de datos y el trabajo se hace dentro de un entorno de tratamiento seguro, del que solo pueden salir datos no personales.
- Cada persona puede excluir sus datos del uso secundario sin dar explicaciones (art. 71), con excepciones previstas por el Derecho nacional.
- El capítulo del uso secundario se aplica en general desde el 26 de marzo de 2029.

## Una puerta abierta para la IA

Entrenar un sistema de inteligencia artificial en medicina exige muchos datos de salud. Hasta ahora, conseguirlos dependía de convenios con cada hospital o de proyectos de investigación concretos. El Reglamento del Espacio Europeo de Datos de Salud (EHDS) crea un cauce común para esa reutilización, que llama uso secundario [1].

El artículo 53 enumera los fines para los que un organismo de acceso a datos de salud puede conceder acceso. Entre ellos están la salud pública, las estadísticas y la investigación científica. La letra e) del apartado 1 incluye de forma expresa el entrenamiento, la prueba y la evaluación de algoritmos, también los de sistemas de IA y aplicaciones sanitarias digitales [1]. La IA aparece, por tanto, como un fin legítimo y no como una excepción que haya que justificar aparte.

## Lo que queda fuera

El artículo 54 fija los usos prohibidos. No se pueden usar estos datos para adoptar decisiones perjudiciales para una persona o un grupo a partir de sus datos de salud. Tampoco para decisiones sobre empleo, seguros o créditos que los perjudiquen, ni para publicidad y marketing, ni para desarrollar productos o servicios que puedan dañar a las personas o a la salud pública [1]. Quien entrene un modelo con estos datos tiene que poder explicar para qué se va a usar después, porque el fin cuenta desde la solicitud.

## Cómo se accede: permiso y entorno seguro

El interesado en los datos no los recibe en un fichero. Solicita un permiso de datos al organismo de acceso y, si se concede, trabaja dentro de un entorno de tratamiento seguro (art. 73). El permiso fija, entre otras cosas, la duración, las herramientas del entorno y las condiciones específicas. No puede superar los diez años y puede prorrogarse una vez por otros diez como máximo. Al terminar, los datos se suprimen en el plazo de seis meses, salvo que se pida conservar la fórmula con la que se creó el conjunto de datos (art. 68) [1].

El artículo 73 exige medidas mínimas: acceso limitado a las personas autorizadas, usuarios identificables, cada uno con acceso solo a los datos de su permiso, y registros de acceso conservados al menos un año. Las auditorías son periódicas y pueden hacerlas terceros. Lo más relevante para quien desarrolla IA es el apartado 2: los organismos revisan las peticiones de descarga para que el usuario solo pueda sacar datos no personales, como datos estadísticos anonimizados [1].

Eso tiene una consecuencia práctica. El entrenamiento se hace dentro del entorno. Lo que sale es, en principio, el resultado, y no los datos. Para un desarrollador, la pregunta pasa a ser si el modelo entrenado puede considerarse un resultado no personal, algo que el Reglamento no resuelve y que habrá que analizar caso por caso con el RGPD en la mano.

## El derecho a decir que no

El artículo 71 reconoce a las personas físicas el derecho a oponerse en cualquier momento, sin exponer los motivos, a que sus datos se traten para uso secundario. La decisión es revocable, y los Estados deben ofrecer un procedimiento accesible. Tras la exclusión, los datos no se ponen a disposición ni se tratan en permisos o peticiones aprobados después. Los aprobados antes siguen vigentes [1].

Hay una excepción importante. El Derecho nacional puede prever que organismos públicos o entidades encargadas de la salud pública accedan a esos datos para fines como la investigación científica por razones importantes de interés público. Se exige que los datos no puedan obtenerse por otros medios de forma oportuna, que el solicitante justifique la necesidad y que existan garantías específicas [1]. El margen de cada Estado miembro será, por tanto, decisivo.

## El calendario

El Reglamento es aplicable en general desde el 26 de marzo de 2027, pero el capítulo IV, el del uso secundario, se aplica desde el 26 de marzo de 2029. Hay excepciones: algunas disposiciones entran en 2027, como el artículo 70 y el artículo 73.5 (los requisitos técnicos del entorno seguro), y otras más tarde, como determinadas categorías de datos del artículo 51.1 en 2031 [1]. Nadie podrá, por tanto, apoyarse en este régimen para entrenar un algoritmo hoy.

## Qué conviene retener

Para quien desarrolla IA sanitaria, el EHDS ofrece una base jurídica clara para el entrenamiento, pero con tres límites que condicionan el diseño del proyecto: el fin tiene que estar entre los permitidos y no entre los prohibidos, el trabajo se hace dentro del entorno seguro, y el conjunto de datos puede perder registros por las exclusiones de los ciudadanos. Esto último afecta a la representatividad de los datos, y por tanto a los sesgos, que es el tema del siguiente post.

## Fuentes

1. Reglamento (UE) 2025/327 del Parlamento Europeo y del Consejo, relativo al Espacio Europeo de Datos de Salud, arts. 53, 54, 68, 71, 73 y 105: https://eur-lex.europa.eu/legal-content/ES/TXT/HTML/?uri=OJ:L_202500327
