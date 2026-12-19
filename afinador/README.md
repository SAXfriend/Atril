# Afinador para tocar

App ligera para el móvil: se deja al lado del atril mientras tocas y te dice de un vistazo si cada nota sale afinada, alta o baja. Es independiente del Atril de partituras y comparte con él el detector de notas.

**Abrir la app: https://saxfriend.github.io/Atril/afinador/**

> **Prototipo en pruebas (diciembre de 2026).** Pendiente de probar con el saxo real. La pantalla de análisis (mapa de afinación por nota e historial) llegará en la siguiente versión; mientras tanto la app ya guarda en el móvil las notas de cada sesión para poder analizarlas después.

## Las dos pantallas

**Tocar.** Para mirarla de reojo mientras lees la partitura. Toda la pantalla toma el color de la nota que suena:
**verde** si está dentro del margen de afinado, **rojo** si va alta y **azul** si va baja. Mientras la nota se asienta sale en gris.

El color no sigue cada temblor de la nota, que en un instrumento de viento es natural: sigue la media de los últimos instantes (unos 0,6 s). Para que una nota verde cambie de color tiene que salirse claramente del margen, y el cambio tiene que mantenerse un cuarto de segundo. Así cada nota tiene un color y no parpadea.

Dos vistas, que se eligen con los botones de arriba:
- **Barra**: una marca sube por una barra vertical si vas alto y baja si vas bajo; la franja clara es el margen de afinado. Cuanto más tiempo sigues afinado, más se ensancha la marca.
- **Notas**: cada nota que terminas queda como un punto de color a su altura, con su nombre debajo; la que suena es el círculo hueco de la derecha. Se ven de un vistazo las últimas seis notas.

**Afinar.** Para afinar el instrumento antes de tocar.
- **Dial**: arco de luces, como un afinador de pedal. Se enciende el segmento de tu afinación: verde dentro del margen, rojo alto, azul bajo. Con la nota, las centésimas y la frecuencia en Hz.
- **Boquilla**: el mismo dial y, debajo, el instrumento. Mantén una nota larga (1,5 s): con su media, la app dice **Saca la boquilla** (vas alto), **Mete la boquilla** (vas bajo) o **Así está bien**, y lo enseña con una animación y una flecha. En el clarinete lo que se mueve es el barrilete. Está pensada para quien empieza: se mira el dial a la vez para acostumbrarse a él. Es para saxofones y clarinete.

## Uso

1. Abre la dirección en Chrome en el móvil y, en el menú, elige **Añadir a pantalla de inicio** o **Instalar aplicación**.
2. Pulsa **Empezar** (o toca la pantalla). La primera vez pedirá permiso de micrófono. La pantalla no se apaga mientras escucha.
3. Pulsa **Parar** al acabar: la sesión queda guardada en el móvil.

## Ajustes (rueda dentada)

- **Instrumento**: los mismos que el Atril. Por defecto, saxofón alto.
- **Nombre de las notas**: nota escrita del instrumento (la de tu partitura) o nota de concierto (la que suena).
- **La de referencia**: 440 Hz por defecto.
- **Color al tocar**: en toda la pantalla (por defecto) o solo en el indicador, con el fondo oscuro.
- **Margen de afinado**: cuántas centésimas arriba o abajo se consideran afinadas (±10 por defecto).

## Cómo decide qué es una nota

- Una nota empieza cuando el sonido se asienta en una altura y termina tras un silencio corto o al pasar a otra nota (también ligada).
- Las primeras 100 ms de cada nota no cuentan en su media.
- Las notas de menos de 0,2 s no se guardan (notas de paso, ruidos).

Funciona mejor estudiando solo y en un sitio tranquilo. En un ensayo con más instrumentos el micrófono los oye a todos; para eso hará falta un micrófono de pinza en la campana.

Las sesiones se guardan solo en el móvil; no se envía nada a ningún sitio.
