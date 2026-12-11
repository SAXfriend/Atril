# Afinador para tocar

App ligera para el móvil: se deja al lado del atril mientras tocas y te dice de un vistazo si cada nota sale afinada, alta o baja. Es independiente del Atril de partituras y comparte con él el detector de notas.

**Abrir la app: https://saxfriend.github.io/Atril/afinador/**

> **Prototipo en pruebas (diciembre de 2026).** Pendiente de probar con el saxo real. La pantalla de análisis (mapa de afinación por nota e historial) llegará en la siguiente versión; mientras tanto la app ya guarda en el móvil las notas de cada sesión para poder analizarlas después.

## Las dos pantallas

**Tocar.** Para mirarla de reojo mientras lees la partitura.
- El círculo discontinuo es la referencia. El círculo de color crece si vas **alto** y encoge si vas **bajo**.
- El color de toda la pantalla lo dice también: **verde** afinado, **naranja** alto, **azul** bajo.
- El principio de cada nota (el ataque) se muestra en gris y no cuenta: solo cuenta la nota ya asentada.
- Al terminar una nota, la pantalla se queda un momento con su **media** («media de la nota»), porque lo normal es mirar justo después de tocarla.

**Afinar.** Dial de precisión, como un afinador normal, para afinar el instrumento: aguja, centésimas y frecuencia en Hz.

## Uso

1. Abre la dirección en Chrome en el móvil y, en el menú, elige **Añadir a pantalla de inicio** o **Instalar aplicación**.
2. Pulsa **Empezar**. La primera vez pedirá permiso de micrófono. La pantalla no se apaga mientras escucha.
3. Pulsa **Parar** al acabar: la sesión queda guardada en el móvil.

## Ajustes (rueda dentada)

- **Instrumento**: los mismos que el Atril. Por defecto, saxofón alto.
- **Nombre de las notas**: nota escrita del instrumento (la de tu partitura) o nota de concierto (la que suena).
- **La de referencia**: 440 Hz por defecto.
- **Margen de afinado**: cuántas centésimas arriba o abajo se consideran afinadas (±10 por defecto).

## Cómo decide qué es una nota

- Una nota empieza cuando el sonido se asienta en una altura y termina tras un silencio corto o al pasar a otra nota (también ligada).
- Las primeras 100 ms de cada nota no cuentan en su media.
- Las notas de menos de 0,2 s no se guardan (notas de paso, ruidos).

Funciona mejor estudiando solo y en un sitio tranquilo. En un ensayo con más instrumentos el micrófono los oye a todos; para eso hará falta un micrófono de pinza en la campana.

Las sesiones se guardan solo en el móvil; no se envía nada a ningún sitio.
