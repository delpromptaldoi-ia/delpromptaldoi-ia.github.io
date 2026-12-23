# AprendIA

Aprende con IA como aprenderán tus estudiantes. El curso «Del prompt al DOI» (Universidad Miguel Hernández de Elche) convertido en micropíldoras de dos o tres minutos, con un tutor de IA socrático. Aplicación web de un solo fichero.

**Usar la app:** https://delpromptaldoi-ia.github.io/
**Portal del curso:** https://fborrasumh.github.io/pdi_ia2027/

**Idiomas:** español (por defecto), inglés y portugués; selector en la barra superior (o `?lang=en` / `?lang=pt`). Los vídeos, las transcripciones y las preguntas del curso están en español; la interfaz y el tutor hablan el idioma elegido.

## Qué hace

- **Diagnóstico.** Seis preguntas y la asignatura de quien aprende. Si acierta las de una sesión, esa sesión pasa a modo rápido (la pregunta antes del vídeo).
- **Itinerario.** Las 4 sesiones del curso, 52 píldoras grabadas, divididas en 179 micropíldoras de 1 a 5 minutos (mediana: 2 min 48 s), cortadas en final de frase sobre la transcripción.
- **Ciclo de cada micropíldora.** Predecir antes de ver → ver el fragmento (con su transcripción) → comprobar la comprensión, con una pregunta que corrige el código, y decir cómo de seguro se está → hablar con el tutor → explicarlo con palabras propias.
- **«Ya lo sé».** Se puede responder sin ver el vídeo; si se acierta, la micropíldora cuenta como superada.
- **Repaso espaciado.** Las preguntas acertadas vuelven al cabo de 1, 3, 7 y 21 días; un fallo devuelve la micropíldora al itinerario.
- **Tutor socrático** (con clave). Hace una pregunta cada vez, da pistas graduadas, se apoya solo en el fragmento y conecta la idea con la asignatura de quien aprende. Si cita el fragmento entre «», el código comprueba que la cita existe y, si no, la marca con ⚠.
- **Retos.** Uno por sesión (clave y coste; pieza alineada de la asignatura; pregunta de investigación; encargo de la app). El tutor revisa el borrador con preguntas y no lo reescribe.
- **Entrega.** Comprueba por código el ORCID (dígito de control), la dirección de GitHub Pages y el DOI de Zenodo; lista de los ocho requisitos de la app; expediente de aprendizaje en Word, generado en el navegador.
- **Ejemplo sin clave.** La micropíldora de los tokens, con una conversación con el tutor precalculada en los tres idiomas.
- **Modo autor** (enlace en el pie, o `?autor`). Genera con una clave las preguntas de las micropíldoras que aún no tienen. Exporta e importa el banco en JSON.

## De dónde salen las preguntas

- **Sesión 1 (50 micropíldoras):** preguntas escritas a mano a partir de la transcripción, marcadas como revisadas.
- **Sesiones 2-4 (129):** la IA propone la pregunta a partir de la transcripción y debe aportar una cita literal de 8-25 palabras. El código comprueba la cita; si no aparece, reintenta una vez y, si vuelve a fallar, descarta la pregunta. Estas preguntas se marcan como «aún no revisadas por el profesor». Sin clave, esas micropíldoras se pueden ver y marcar como vistas.

Para incorporar un banco revisado a la app: modo autor → «Exportar el banco (JSON)» → revisar → pasar las preguntas a `src/curriculum.js` como `c:{t,i,p,o,c,r:1}` y volver a montar con `python3 build.py`.

## Vídeos

Cada micropíldora reproduce un tramo de una píldora grabada (inicio y fin en segundos).
- **YouTube:** las 52 píldoras están en la [lista del curso](https://www.youtube.com/playlist?list=PLXfxa77IEWlc) y sus identificadores en `src/videos.js` (`YT = { 'S1_03': 'XKIeOgelN6o', … }`). Se reproducen con youtube-nocookie en el tramo de cada micropíldora.
- **Reserva, Google Drive:** si una píldora no tiene identificador de YouTube, se muestra la vista previa de Drive con la indicación «ve del mm:ss al mm:ss». Para que se vea, el fichero de Drive debe estar compartido como «cualquier persona con el enlace».

El vídeo solo se carga cuando se pide (ahorra datos).

## Cómo se usa la IA

Con la propia clave de OpenAI, Google Gemini o Anthropic Claude. La clave se guarda solo en el navegador. No hace falta servidor. Cada mensaje del tutor envía el fragmento (entre 300 y 700 palabras), la asignatura y la conversación reciente; con un modelo económico, una micropíldora con tutor cuesta una fracción de céntimo.

## Privacidad

En el navegador (IndexedDB) quedan el perfil, el progreso, las respuestas, los retos y la entrega. Hacia el proveedor de IA salen el fragmento del curso, la asignatura y lo que se escribe al tutor, con correos, teléfonos y otros datos personales enmascarados, y antes del primer envío se muestra lo que sale. No hay registro ni analítica.

## Base científica y límites

- Bastani et al. (2025), *PNAS*, doi:10.1073/pnas.2422633122 · Kestin et al. (2025), *Scientific Reports*, doi:10.1038/s41598-025-97652-6 · Kulik y Fletcher (2016), *Review of Educational Research*, doi:10.3102/0034654315581420. Sus resultados proceden de otros cursos y poblaciones: AprendIA aplica sus principios, **no promete** los mismos efectos.
- Las transcripciones son automáticas y tienen errores; las preguntas generadas pueden ser imperfectas aunque su cita sea literal.
- El tutor puede equivocarse. No califica: la corrección de las preguntas la hace el código y la entrega la revisa el profesorado del curso.
- Probado con IA simulada (OpenAI, Gemini y Claude), sin conexión, en escritorio y móvil y en los tres idiomas; **no** con una clave real.

## Registro de asignaturas (`asignaturas.json`)

Registro único de las apps de asignatura con IA. Es la fuente de datos de la galería de AprendIA y del resto de catálogos (por ejemplo, `fborrasumh.github.io/ia` y `campusia-unphu.github.io`), que lo leen y lo filtran.

- **Una entrada por app**, con: universidad, titulación, rama, asignatura y código, ámbito (`asignatura` o `titulacion`), autores con ORCID, URL, repositorio, DOI e idiomas.
- **`galeria`**:
  - `curada`: apps en coautoría con el profesorado de cada asignatura.
  - `curso`: apps entregadas por participantes de «Del prompt al DOI». Quedan en la cuenta de GitHub de cada participante y entran al registro tras la comprobación automática (repo con `index.html` y CITATION.cff con DOI).
- **`revisar`**: campos que faltan o hay que confirmar.
- Las apps no se mueven de su repositorio: el registro solo las enlaza.

Universidades: UMH (Universidad Miguel Hernández de Elche, España), UPEC (Universidad Politécnica Estatal del Carchi, Ecuador) y UNPHU (Universidad Nacional Pedro Henríquez Ureña, República Dominicana).

## Autoría

Fernando Borrás Rocher (Universidad Miguel Hernández de Elche), ORCID [0000-0002-5519-4573](https://orcid.org/0000-0002-5519-4573).

## Cómo citar

Borrás Rocher, F. (2026). *AprendIA* (v1.0.0) [Software]. https://delpromptaldoi-ia.github.io/ (DOI en trámite)

## Licencia

MIT. Véase [LICENSE](LICENSE).
