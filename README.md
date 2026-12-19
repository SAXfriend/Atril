# Atril de partituras

[English](README.en.md) · **Español**

Atril es una app gratuita para **estudiar con el instrumento delante**. Pone la partitura en la tablet, marca por dónde vas, lleva el metrónomo y, si quieres, te escucha por el micrófono: espera a que des cada nota, o te señala después qué has tocado bien y qué no.

Está pensada para **estudiantes** de saxofón, clarinete, trompeta y flauta, y para sus profesores.

**Abrir la app: https://saxfriend.github.io/Atril/**

No hay que registrarse ni pagar. Funciona en el navegador, se instala en la tablet y a partir de ahí va sin conexión.

![La app repitiendo un pasaje en bucle, con las marcas de la corrección bajo las notas](docs/captura-es.png)

*Un pasaje en bucle con la Corrección encendida: los corchetes marcan el pasaje y bajo cada nota queda cómo sonó.*

> **Versión 1.0 · diciembre de 2026.** Se ha probado con **saxofón alto** en una tablet Android con Chrome. Los demás instrumentos (saxofón soprano y tenor, clarinete en Si♭, trompeta en Si♭ y flauta) están incluidos, pero falta probarlos con el instrumento real. Si tocas uno de ellos, tu prueba es la ayuda que más falta hace: mira [Ayuda a probarla](#ayuda-a-probarla).

## Qué hace

**Leer la partitura**

- **Lee MusicXML**, también comprimido (`.mxl`), y dibuja la partitura al ancho de la pantalla, con zoom. Es el formato que exportan Dorico, MuseScore, Sibelius y Finale.
- **Muestra PDF** como un lector normal.
- **Varias voces**: abre la partitura con todas las voces, eliges la tuya y solo se dibuja esa.
- **Sigue la forma de la obra**: repeticiones, casillas de 1ª y 2ª vez, D.C., D.S., coda y Fine.
- **Pasa de página sola** mientras suena; también tocando la pantalla o con un pedal Bluetooth.

**Estudiar a tempo**

- **Metrónomo** con acento en el primer tiempo, clic de ritmo en cada nota escrita y compás de entrada.
- **Barra de tiempos**: una línea recorre la partitura de figura en figura. Se puede dejar solo el compás sombreado, o nada.
- **Melodía**: la app toca tu parte para que oigas cómo suena, a la altura real de tu instrumento.
- **Otras voces**: suenan las demás voces de la obra mientras tú tocas la tuya.
- **Bucle**: repite un pasaje entre dos compases y sube el tempo poco a poco.

**Estudiar con el micrófono**

- **Espera**: la barra no avanza hasta que tocas la nota escrita. Dice qué nota espera, cuál oye y cómo va de afinación.
- **Corrección**: tocas a tempo y la app marca bajo cada nota si sonó bien, si sonó otra, si no sonó, si entraste antes o tarde y la afinación de las notas largas.
- **Cinco niveles de corrección**, de Iniciación a Exigente.
- **Bucle con corrección**: el tempo solo sube cuando la vuelta te ha salido bien.

**Lo demás**

- **Instrumentos**: saxofón soprano, alto y tenor, clarinete en Si♭, trompeta en Si♭ y flauta.
- **Idiomas**: español e inglés.
- **Biblioteca** de partituras guardada en el dispositivo, **sin conexión** una vez instalada.
- **Pantalla siempre encendida** mientras la app está abierta.
- **Privada**: ni las partituras ni el sonido del micrófono salen de tu dispositivo.

## Instalar en la tablet

1. Abre https://saxfriend.github.io/Atril/ en Chrome.
2. En el menú de Chrome (los tres puntos), elige **Añadir a pantalla de inicio** o **Instalar aplicación**.
3. Ábrela desde el icono nuevo. A partir de ahí funciona como una app y no necesita conexión.

También se puede usar en un ordenador, abriendo la misma dirección en el navegador.

## Idioma

La app está en **español** e **inglés**. Arranca en el idioma del dispositivo (en inglés si el dispositivo está en un idioma distinto de estos dos). Para cambiarlo, abre la biblioteca (botón de las tres rayas, arriba a la izquierda) y elígelo en **Idioma · Language**. La app recuerda la elección.

## Cómo se usa

### Primeros pasos

1. **Elige tu instrumento.** Toca el botón de las tres rayas (arriba a la izquierda) para abrir la biblioteca y selecciónalo en **Instrumento**. Solo hay que hacerlo una vez: la app lo recuerda.
2. **Añade una partitura.** En la misma biblioteca, pulsa **Añadir partituras**. Elige el archivo MusicXML, el PDF o los dos a la vez; si los eliges juntos quedan unidos en una sola partitura.
3. **Elige la vista.** **Partitura** dibuja el MusicXML; **PDF** muestra tu PDF tal como está impreso.
4. **Pon el tempo** con los botones **−** y **+**, con la barra deslizante, o tocando **Marcar** varias veces al pulso que quieras.
5. **Pulsa el botón redondo** para empezar y otra vez para parar. Al parar, la barra vuelve al principio del compás en el que estaba.
6. **Para empezar desde otro sitio**, toca un compás en la vista Partitura o usa el desplegable **Ir a…**, que lista los rótulos de la partitura.

### Los botones de abajo

| Botón | Qué hace cuando está encendido |
|---|---|
| **Negra** | Suena el clic del metrónomo en cada tiempo, con acento en el primero. |
| **Ritmo** | Suena un clic más agudo cada vez que entra una nota, para oír el ritmo escrito. |
| **Melodía** | Suena la parte, a la altura real del instrumento elegido. |
| **Otras voces** | Suenan las demás voces de la partitura. Solo aparece si el archivo trae más de una (ver abajo). |
| **Espera** | Modo espera: la app escucha el micrófono y no avanza hasta que tocas la nota (ver abajo). |
| **Corrección** | La app te escucha mientras tocas a tempo y marca cada nota sobre la partitura (ver abajo). |
| **Bucle** | Repite un pasaje entre dos compases, con subida de tempo opcional (ver abajo). |
| **Entrada** | Antes de empezar suena un compás entero de clics para coger el tempo. |
| **Barra** | Muestra por dónde vas sobre la partitura. Tiene tres posiciones (ver debajo de la tabla). |

Un botón está encendido cuando tiene el punto relleno y el borde de color.

**Barra** cambia de posición cada vez que lo tocas:

| Punto del botón | Qué se ve |
|---|---|
| Relleno | La línea que avanza de figura en figura y el fondo sombreado del compás que suena. |
| Medio relleno | Solo el fondo sombreado del compás. |
| Vacío | Nada. |

Vale para todos los modos. La **Corrección** y la **Espera** funcionan igual en cualquiera de las tres posiciones.

El botón de las dos flechas (abajo a la derecha) es el **modo atril**: oculta casi todos los controles para dejar más sitio a la partitura.

### Instrumento

En la biblioteca, el desplegable **Instrumento** indica a la app qué instrumento tocas:

| Instrumento | Afinación |
|---|---|
| Saxofón soprano | Si♭ |
| Saxofón alto | Mi♭ |
| Saxofón tenor | Si♭ |
| Clarinete en Si♭ | Si♭ |
| Trompeta en Si♭ | Si♭ |
| Flauta | Do |

- La partitura se lee siempre **tal como está escrita**. El instrumento decide a qué altura suena cada nota escrita, y con eso trabajan la **Melodía** y el **modo espera**.
- La app no transporta partituras: usa la parte escrita para tu instrumento. Si abres una parte escrita para un instrumento de otra afinación (por ejemplo, una parte de tenor con el alto elegido), la app lo avisa al abrirla.
- El instrumento elegido vale para todas las partituras y se recuerda de una vez para otra.

### Varias voces

Si el MusicXML trae todas las voces de la obra, no hace falta sacar la particella: se abre el archivo entero y se elige en la app.

- Arriba, junto al título, aparece un desplegable con las voces del archivo (**1 · Soprano Sax**, **2 · Alto Sax**…). La que elijas es **la que se estudia**: es la única que se dibuja, y con ella trabajan la barra, la Melodía, la Espera, la Corrección y el Bucle.
- Al abrir la partitura por primera vez, la app propone la primera voz escrita para tu instrumento (un saxo alto ve la voz de alto). Puedes cambiarla cuando quieras; la elección se recuerda para cada partitura.
- El botón **Otras voces** hace sonar las demás, cada una a su altura real, con un timbre más suave que el de la Melodía. Viene encendido. Apágalo para tocar solo con el metrónomo.
- Las otras voces siguen el tempo que marques y el Bucle. Con **Espera** no suenan, porque ahí no hay tempo.
- Con **Corrección** sí suenan. Si la tablet las saca por el altavoz, el micrófono también las oye y puede marcar notas que no has tocado: usa auriculares o apaga **Otras voces**.
- El tempo y las indicaciones de salto (D.C., coda…) se toman de la voz elegida y, si ahí no están escritos, de otra voz del archivo.
- El desplegable y el botón solo aparecen con archivos de más de una voz. Con una particella, la app se ve igual que siempre.
- Las otras voces suenan a la altura que indica el propio archivo. Si el archivo no dice en qué tono está escrita cada voz (ocurre con algunas partituras escaneadas), los instrumentos transpositores sonarán fuera de tono.
- La vista PDF con barra sigue siendo para particellas: con un archivo de varias voces la barra se ve en la vista Partitura.

### Modo espera

Sirve para estudiar un pasaje despacio, a tu ritmo.

1. Enciende **Espera** y pulsa el botón redondo.
2. La primera vez, el navegador pide permiso para usar el micrófono. Acéptalo.
3. La barra se coloca en la primera nota y se queda quieta. Debajo del número de compás aparece, por ejemplo, «Toca Fa♯ · oigo Fa♯ +12»: la nota que espera, la que oye y la desviación de afinación en centésimas de semitono.
4. Cuando tocas la nota correcta, la barra pasa a la siguiente. Los silencios los salta sola.

Detalles útiles:

- Los nombres de nota son los de la partitura escrita para tu instrumento, no el sonido real.
- Da por buena la nota con un margen de medio semitono.
- Si hay dos notas iguales seguidas, hay que volver a atacar la segunda (picarla o cortar el sonido).
- En este modo no suenan el metrónomo ni la melodía, y **Entrada** no tiene efecto.
- El sonido del micrófono se analiza en el propio dispositivo y no se envía a ningún sitio.

### Corrección

Sirve para ver, después de tocar un pasaje con el metrónomo, qué has tocado de verdad.

1. Enciende **Corrección** y pulsa el botón redondo. Suena el compás de entrada y la barra avanza al tempo marcado, como siempre.
2. Toca. Debajo de cada nota va apareciendo una marca.
3. Al parar (o al llegar al final) sale un resumen: cuántas notas bien, cuántas distintas, cuántas sin sonar y cuántas entradas antes o tarde.

| Marca | Significado |
|---|---|
| Punto verde | Sonó la nota escrita. |
| Punto rojo con un nombre de nota | Sonó otra nota: el nombre es la que se oyó, leída como en tu partitura. «8ª alta» u «8ª baja» si fue la misma nota en otra octava. |
| Aro gris | No sonó nada durante esa nota. |
| «antes» / «tarde» | La nota era la buena, pero entró antes o después de su sitio, más de lo que admite el nivel elegido. |
| ↑+25 / ↓−25 | Afinación de una nota larga: alta o baja, en centésimas de semitono. Se indica a partir de lo que fija el nivel elegido. |

#### Nivel de corrección

En la biblioteca, debajo del instrumento, el desplegable **Nivel de corrección** fija lo exigente que es la app. Se recuerda de una vez para otra.

| Nivel | Entrada: adelanto o retraso admitido | Mínimo | Afinación: avisa desde |
|---|---|---|---|
| 1 · Iniciación | 25 % del pulso (una semicorchea) | 150 ms | 40 centésimas |
| 2 · Básico | 22 % del pulso | 130 ms | 35 centésimas |
| 3 · Medio (el de partida) | 20 % del pulso | 110 ms | 30 centésimas |
| 4 · Avanzado | 17 % del pulso | 95 ms | 25 centésimas |
| 5 · Exigente | 15 % del pulso | 80 ms | 20 centésimas |

- El margen de entrada es la mayor de las dos cifras: el porcentaje del pulso o el mínimo. A negra = 60, el nivel 3 admite 200 ms; a negra = 120, 110 ms.
- En notas rápidas el margen nunca pasa de la mitad de la distancia a la nota vecina (con un suelo de 80 ms), para que un pasaje de semicorcheas no se dé todo por bueno.
- El nivel no cambia qué nota se da por buena: nota distinta y nota sin sonar se marcan igual en todos.
- Al cambiar de nivel, las marcas de la última pasada se recalculan sin volver a tocar.
- El nivel 5 es lo más exigente que la app puede juzgar con fiabilidad: mide cada 20 ms y el ataque no arranca igual en todas las notas, así que por debajo de unos 50–60 ms no distingue un fallo de un error de medida.

Detalles útiles:

- Las marcas se quedan en pantalla al parar, para repasarlas con calma, aunque apagues **Corrección**. Se borran al empezar otra pasada de Corrección o de Espera, o al abrir otra partitura.
- **Corrección** y **Espera** no se pueden usar a la vez; al encender una se apaga la otra.
- Con **Corrección** encendida no suena la **Melodía**, para que el micrófono no la confunda con tu instrumento. El clic del metrónomo sí suena y la app lo descarta.
- **Las entradas se miden respecto a tu media de la pasada.** La tablet tarda un poco en hacer sonar el clic y en recoger el sonido, y ese retardo es distinto en cada equipo. La app lo calcula sola a partir de la pasada (necesita al menos ocho notas) y lo recuerda. Por eso señala las notas que se adelantan o se retrasan respecto a las demás, pero no detecta que vayas todo el rato un poco por delante o por detrás del clic.
- En dos notas iguales seguidas, la entrada de la segunda solo se mide si hay un corte de sonido entre ellas.
- Notas muy rápidas a tempos altos pueden quedar sin valorar o valorarse mal: la app necesita oír cada nota unas centésimas de segundo.
- Las marcas se ven en la vista Partitura y, si el PDF coincide con el MusicXML, también sobre el PDF.

### Bucle

Sirve para machacar un pasaje: lo repite sin parar y, si quieres, va subiendo el tempo.

1. Enciende **Bucle**. Debajo de los botones aparece una fila con tres ajustes, y sobre la partitura dos corchetes azules marcan el pasaje.
2. Elige el **compás inicial** y el **compás final** (los números son los de la partitura).
3. Elige cuánto **sube el tempo por vuelta**: de 0 (no sube) a +10 negras por minuto.
4. Pon el tempo de partida como siempre y pulsa el botón redondo.

Cómo se comporta:

- Cada vuelta empieza donde acaba la anterior, sin perder el pulso. Si **Entrada** está encendida, entre vuelta y vuelta suena un compás de clics para respirar y prepararse; si está apagada, el pasaje se repite seguido.
- **Sin Corrección**, el tempo sube en cada vuelta.
- **Con Corrección**, el tempo solo sube si la vuelta ha salido bien con el **nivel de corrección** elegido: como mucho una de cada diez notas con fallo (nota distinta, sin sonar, o entrada antes o tarde). La afinación no cuenta. Si no sale, se repite al mismo tempo.
- A la derecha de la fila se ve la vuelta en la que vas y cómo salió la anterior: «Vuelta 4 · la anterior, 15 de 16 bien · sube a 88».
- Las marcas de la Corrección son las de la última vuelta; se van renovando nota a nota según tocas la siguiente.
- Con **Espera**, el bucle también funciona: al tocar la última nota del pasaje, la barra vuelve a la primera. Ahí no hay tempo que subir.
- Con el bucle encendido, el botón redondo arranca siempre en el compás inicial del pasaje.
- El pasaje y el incremento se recuerdan para cada partitura. El tempo al que llegues no se guarda: la próxima vez la partitura abre con su tempo de siempre.
- El tempo no pasa de 220.
- Si la obra tiene repeticiones, el pasaje es la primera vez que suena el compás inicial y, desde ahí, la primera vez que suena el final.

### Pasar página

- En la vista PDF, toca el lado derecho de la pantalla para avanzar y el izquierdo para retroceder. **Página** ajusta la hoja entera a la pantalla; **Ancho** la ajusta al ancho y se desplaza en vertical.
- Con un pedal Bluetooth o un teclado: flechas o Re Pág / Av Pág. La barra espaciadora inicia y para.
- Con la barra de tiempos en marcha, la partitura avanza sola.

## Preparar las partituras

**MusicXML.** Es el formato que permite la barra de tiempos, el clic de ritmo, la melodía y el modo espera. Lo exportan los programas de notación: Dorico, MuseScore, Sibelius, Finale… Vale sin comprimir (`.musicxml` o `.xml`) y comprimido (`.mxl`), que es el que guardan por defecto MuseScore y muchas webs de partituras.

**PDF.** Cualquier PDF se puede ver y pasar de página. Si solo tienes el PDF, la app funciona como lector con metrónomo de negra.

**Barra de tiempos sobre el PDF.** Solo aparece si el PDF y el MusicXML salen de la misma maquetación: misma particella, mismas páginas, mismos saltos de sistema. Está comprobado con archivos exportados desde Dorico. Si no coinciden, la app avisa y la barra se ve únicamente en la vista Partitura.

**Partituras en papel o escaneadas.** Hay que pasarlas antes a MusicXML con un programa de reconocimiento de partituras, por ejemplo [Audiveris](https://github.com/Audiveris/audiveris), que es libre. El resultado casi siempre necesita corrección a mano en un programa de notación.

## Limitaciones conocidas

- La pantalla se mantiene encendida mientras la app está abierta y a la vista. Si la tablet tiene activado el ahorro de batería, Android puede impedirlo y apagarla igualmente.
- La voz que se estudia es de una sola línea: el modo espera y la corrección reconocen una nota cada vez, no acordes. Las otras voces sí pueden llevar acordes.
- Todas las otras voces suenan al mismo volumen y con el mismo timbre; no se pueden apagar una a una.
- Instrumentos disponibles: saxofón soprano, alto y tenor, clarinete en Si♭, trompeta en Si♭ y flauta. Los instrumentos graves (saxofón barítono, trombón, bajo…) todavía no están.
- Los cambios de tempo dentro de la obra no se siguen: el tempo es el que marques tú. Si el archivo no trae tempo, arranca a 100 negras por minuto.
- El modo espera no sigue al músico a tempo: si fallas una nota, la barra se queda en ella hasta que la das.
- La corrección valora nota y entrada, no la duración exacta de cada nota ni las articulaciones o los matices.
- La escucha por el micrófono (Espera y Corrección) depende del micrófono de la tablet y del ruido de la sala; con mucho ruido o con otros instrumentos sonando cerca puede fallar.
- Solo el saxofón alto está probado con instrumento real.
- La biblioteca se guarda en el navegador de cada dispositivo. No se sincroniza entre dispositivos y se pierde si se borran los datos del navegador, así que conserva tus archivos originales.

## Privacidad

Las partituras que añades se quedan en tu dispositivo. La app no tiene servidor propio, no pide registro y no envía partituras ni sonido a ningún sitio.

## Ayuda a probarla

La app se ha hecho y probado con un saxofón alto. Para saber si sirve igual de bien a otros instrumentos y en otros dispositivos hacen falta más manos. Ayuda mucho que alguien:

- la pruebe con **saxofón soprano o tenor, clarinete, trompeta o flauta**, sobre todo los modos que escuchan (Espera y Corrección);
- la pruebe en **otra tablet, un iPad o un ordenador**;
- abra **partituras de otros programas** (MuseScore, Sibelius, Finale) o con varias voces;
- diga si las explicaciones se entienden, en español o en inglés.

Todo se habla en GitHub, en la pestaña **[Issues](https://github.com/SAXfriend/Atril/issues)** de este repositorio. Hace falta una cuenta de GitHub, que es gratuita. Se puede escribir en español o en inglés.

1. Entra en [Issues](https://github.com/SAXfriend/Atril/issues) y pulsa **New issue**.
2. Pon un título corto y cuenta qué has probado y qué ha pasado, haya ido bien o mal.
3. Indica el instrumento, el dispositivo y el navegador. Si es un fallo, di qué partitura era (y adjúntala si puedes), qué botones tenías encendidos y qué esperabas que ocurriera.

Antes de abrir uno nuevo, mira si alguien ya ha escrito sobre lo mismo y añade ahí tu comentario. Las dudas y las sugerencias van al mismo sitio.

## Invitar a un café

La app es gratuita. Si te resulta útil y quieres apoyar su desarrollo, puedes invitarme a un café en [Ko-fi](https://ko-fi.com/saxlover). ☕

## Afinador para tocar (app aparte)

Hay una segunda app, más pequeña, para el móvil: un afinador que se deja al lado mientras tocas y dice de un vistazo si cada nota sale afinada, alta o baja. Está en https://saxfriend.github.io/Atril/afinador/ y se explica en [afinador/README.md](afinador/README.md). Es un prototipo en pruebas y por ahora solo está en español.

## Cómo está hecha

El código está a la vista para quien quiera saber cómo funciona. Es una página web sin paso de compilación.

| Archivo | Contenido |
|---|---|
| `index.html` | Interfaz, biblioteca, vistas, reproducción, modo espera, corrección y bucle. |
| `engine.js` | Lectura del MusicXML, orden de repeticiones y saltos, línea de tiempo y detección de altura. |
| `i18n.js` | Textos de la interfaz en cada idioma. |
| `sw.js`, `manifest.webmanifest`, `icons/` | Instalación y uso sin conexión. |
| `lib/` | Bibliotecas de terceros, con sus licencias. |

## Licencia

Cualquiera puede **usar** la app gratis. **No se permite copiarla, modificarla ni redistribuirla** sin autorización escrita. Las condiciones completas están en el archivo [LICENSE](LICENSE).

Si quieres proponer una mejora, cuéntala en [Issues](https://github.com/SAXfriend/Atril/issues).

## Créditos

- [OpenSheetMusicDisplay](https://github.com/opensheetmusicdisplay/opensheetmusicdisplay) dibuja la partitura a partir del MusicXML.
- [PDF.js](https://github.com/mozilla/pdf.js), de Mozilla, muestra los PDF.

Cada una se distribuye con su propia licencia, incluida en la carpeta `lib/`.

## Historial

**Versión 1.0 · diciembre de 2026**

- Varias voces: elegir la que se estudia y oír las demás.
- Pantalla siempre encendida.
- Barra con tres posiciones.
- Bucle de pasaje con subida de tempo.
- Español e inglés.
- Corrección, con cinco niveles.
- Más instrumentos y MusicXML comprimido (`.mxl`).
- Saltos D.C., D.S., coda y Fine.

**Noviembre de 2026**

- Primera versión: partitura, barra de tiempos, metrónomo, melodía, PDF y modo espera.
