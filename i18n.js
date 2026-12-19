/* Idiomas de la app. Cada texto tiene una clave; el valor es una cadena con {huecos} o una función.
   Para añadir un idioma: copiar el bloque «en», traducirlo y añadir su código a LANGS. */
(function (g) {
  'use strict';

  const ord = n => n + (n % 100 >= 11 && n % 100 <= 13 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] || 'th');

  const DICT = {
    es: {
      'app.title': 'Atril de partituras',
      'lang.label': 'Idioma · Language',

      'top.lib': 'Abrir la biblioteca',
      'top.goto': 'Ir a una sección',
      'top.view': 'Vista',
      'top.score': 'Partitura',
      'top.pdf': 'PDF',
      'top.zoomOut': 'Reducir la partitura',
      'top.zoomIn': 'Ampliar la partitura',
      'top.pdfFit': 'Ajuste del PDF',
      'top.page': 'Página',
      'top.width': 'Ancho',
      'top.full': 'Pantalla completa',

      'tr.play': 'Iniciar',
      'tr.stop': 'Parar',
      'tr.start': 'Volver al principio',
      'tr.slower': 'Bajar el tempo',
      'tr.faster': 'Subir el tempo',
      'tr.bpmUnit': 'negras/min',
      'tr.tempo': 'Tempo',
      'tr.tap': 'Marcar',
      'tr.meter': 'Compás del metrónomo',
      'tr.beats': '{n} tiempos',
      'tr.stand': 'Modo atril: ocultar los controles',

      'opt.negra': 'Negra',
      'opt.ritmo': 'Ritmo',
      'opt.melodia': 'Melodía',
      'opt.voces': 'Otras voces',
      'top.part': 'Voz que se estudia',
      'opt.espera': 'Espera',
      'opt.corr': 'Corrección',
      'opt.entrada': 'Entrada',
      'opt.barra': 'Barra',
      'opt.bucle': 'Bucle',

      'loop.from': 'Del compás',
      'loop.to': 'al',
      'loop.inc': 'Subir el tempo',
      'loop.perLap': 'por vuelta',
      'loop.fromAria': 'Compás inicial del bucle',
      'loop.toAria': 'Compás final del bucle',
      'loop.incAria': 'Incremento de tempo por vuelta',
      'loop.lap': 'Vuelta {n}',
      'loop.res': 'la anterior, {ok} de {n} bien',
      'loop.up': 'sube a {bpm}',
      'loop.stay': 'sigue a {bpm}',

      'hud.metronome': 'Metrónomo',
      'hud.countIn': 'Entrada',
      'hud.bar': 'Compás {n}',
      'hud.time': k => k + 'ª vez',
      'goto.prompt': 'Ir a…',
      'goto.bar': 'c. {n}',

      'lib.title': 'Biblioteca',
      'lib.close': 'Cerrar la biblioteca',
      'lib.instrument': 'Instrumento',
      'lib.level': 'Nivel de corrección',
      'lib.add': 'Añadir partituras',
      'lib.formats': 'Admite MusicXML (.musicxml, .xml y el comprimido .mxl) y PDF. Si eliges a la vez el MusicXML y su PDF, quedan unidos en una sola partitura.',
      'lib.stored': 'Se guardan en este dispositivo.',
      'lib.notStored': 'Este navegador no deja guardarlas: se pierden al cerrar la página.',
      'lib.untitled': 'Sin título',
      'lib.example': 'ejemplo',
      'lib.addPdf': 'Añadir su PDF',
      'lib.addXml': 'Añadir su MusicXML',
      'lib.remove': 'Quitar',
      'lib.removeSure': '¿Quitar? Pulsa otra vez',
      'lib.empty': 'La biblioteca está vacía. Abre la biblioteca y añade un MusicXML, un PDF o los dos.',

      'instr.saxo-soprano': 'Saxofón soprano',
      'instr.saxo-alto': 'Saxofón alto',
      'instr.saxo-tenor': 'Saxofón tenor',
      'instr.clarinete': 'Clarinete en Si♭',
      'instr.trompeta': 'Trompeta en Si♭',
      'instr.flauta': 'Flauta',
      'instr.concert': 'Suena lo que está escrito. La melodía y el modo espera usan esa altura.',
      'instr.transposing': 'Instrumento en {key}: la partitura se lee como está escrita y la app oye y hace sonar las notas a su altura real.',
      'instr.mismatch': 'Esta partitura está escrita para un instrumento en {part} y tienes elegido «{name}» (en {key}). Si tocas otro instrumento, cámbialo en la biblioteca.',

      'level.names': ['Iniciación', 'Básico', 'Medio', 'Avanzado', 'Exigente'],
      'level.note': 'Entrada: se admite hasta un {pct} % del pulso de adelanto o retraso (mínimo {ms} ms). Afinación: avisa desde {cents} centésimas.',

      'ear.play': 'Toca {note}',
      'ear.hear': ' · oigo {heard}',

      'mark.octUp': '8ª alta',
      'mark.octDown': '8ª baja',
      'mark.early': 'antes',
      'mark.late': 'tarde',

      'sum.title': 'Corrección: {parts}.',
      'sum.ok': '{ok} de {n} notas bien',
      'sum.bad': n => n + (n === 1 ? ' distinta' : ' distintas'),
      'sum.miss': '{n} sin sonar',
      'sum.early': '{n} antes de tiempo',
      'sum.late': '{n} tarde',

      'msg.notScore': '«{name}» no es un MusicXML ni un PDF.',
      'msg.wrongAttach': 'Ese archivo no es el que le falta a la partitura.',
      'msg.readFail': 'No se ha podido leer el archivo.',
      'msg.pdfFail': 'No se ha podido abrir el PDF.',
      'msg.drawFail': 'No se ha podido dibujar la partitura: {err}',
      'msg.pdfNoMatch': 'Este PDF no coincide con la maquetación del MusicXML: la barra de tiempos solo se ve en la vista Partitura.',
      'msg.noSound': 'El navegador no deja reproducir sonido.',
      'msg.noMicHere': 'Aquí no hay acceso al micrófono. Funciona con la app instalada en la tablet.',
      'msg.micBlocked': 'El micrófono está bloqueado. Si usas la app instalada, da permiso de micrófono en los ajustes del sitio.',
      'msg.micFail': 'No se ha podido abrir el micrófono.',
      'msg.noAudio': 'El navegador no deja usar el audio.',
      'msg.noNotesLeft': 'No quedan notas desde este compás.',
      'msg.noFullscreen': 'Este visor no permite la pantalla completa. Usa el modo atril (botón de la derecha).',

      'err.mxlUnsupported': 'Este navegador no puede abrir MusicXML comprimido (.mxl). Actualízalo o exporta la partitura sin comprimir (.musicxml).',
      'err.mxlBad': 'El archivo .mxl está dañado o no es un MusicXML comprimido.',
      'err.xmlInvalid': 'El archivo no es un MusicXML válido.',
      'err.notPartwise': 'Este archivo no es un MusicXML «partwise», que es el que exportan Dorico, MuseScore, Sibelius y Finale.',
      'err.noPart': 'El MusicXML no contiene ninguna parte.',

      'notes.steps': { C: 'Do', D: 'Re', E: 'Mi', F: 'Fa', G: 'Sol', A: 'La', B: 'Si' },
      'notes.pc': ['Do', 'Do♯', 'Re', 'Mi♭', 'Mi', 'Fa', 'Fa♯', 'Sol', 'Sol♯', 'La', 'Si♭', 'Si']
    },

    en: {
      'app.title': 'Atril – music stand',
      'lang.label': 'Language · Idioma',

      'top.lib': 'Open the library',
      'top.goto': 'Go to a section',
      'top.view': 'View',
      'top.score': 'Score',
      'top.pdf': 'PDF',
      'top.zoomOut': 'Zoom out',
      'top.zoomIn': 'Zoom in',
      'top.pdfFit': 'PDF fit',
      'top.page': 'Page',
      'top.width': 'Width',
      'top.full': 'Full screen',

      'tr.play': 'Start',
      'tr.stop': 'Stop',
      'tr.start': 'Back to the beginning',
      'tr.slower': 'Slower',
      'tr.faster': 'Faster',
      'tr.bpmUnit': '♩ per min',
      'tr.tempo': 'Tempo',
      'tr.tap': 'Tap',
      'tr.meter': 'Metronome beats per bar',
      'tr.beats': '{n} beats',
      'tr.stand': 'Stand mode: hide the controls',

      'opt.negra': 'Beat',
      'opt.ritmo': 'Rhythm',
      'opt.melodia': 'Melody',
      'opt.voces': 'Other parts',
      'top.part': 'Part to study',
      'opt.espera': 'Wait',
      'opt.corr': 'Check',
      'opt.entrada': 'Count-in',
      'opt.barra': 'Cursor',
      'opt.bucle': 'Loop',

      'loop.from': 'From bar',
      'loop.to': 'to',
      'loop.inc': 'Raise tempo',
      'loop.perLap': 'per lap',
      'loop.fromAria': 'First bar of the loop',
      'loop.toAria': 'Last bar of the loop',
      'loop.incAria': 'Tempo increase per lap',
      'loop.lap': 'Lap {n}',
      'loop.res': 'last one, {ok} of {n} right',
      'loop.up': 'up to {bpm}',
      'loop.stay': 'stays at {bpm}',

      'hud.metronome': 'Metronome',
      'hud.countIn': 'Count-in',
      'hud.bar': 'Bar {n}',
      'hud.time': k => ord(k) + ' time',
      'goto.prompt': 'Go to…',
      'goto.bar': 'bar {n}',

      'lib.title': 'Library',
      'lib.close': 'Close the library',
      'lib.instrument': 'Instrument',
      'lib.level': 'Check level',
      'lib.add': 'Add scores',
      'lib.formats': 'Accepts MusicXML (.musicxml, .xml and compressed .mxl) and PDF. If you pick a MusicXML and its PDF together, they are joined into a single score.',
      'lib.stored': 'They are saved on this device.',
      'lib.notStored': 'This browser does not allow saving them: they are lost when the page is closed.',
      'lib.untitled': 'Untitled',
      'lib.example': 'example',
      'lib.addPdf': 'Add its PDF',
      'lib.addXml': 'Add its MusicXML',
      'lib.remove': 'Remove',
      'lib.removeSure': 'Remove? Tap again',
      'lib.empty': 'The library is empty. Open the library and add a MusicXML, a PDF or both.',

      'instr.saxo-soprano': 'Soprano saxophone',
      'instr.saxo-alto': 'Alto saxophone',
      'instr.saxo-tenor': 'Tenor saxophone',
      'instr.clarinete': 'B♭ clarinet',
      'instr.trompeta': 'B♭ trumpet',
      'instr.flauta': 'Flute',
      'instr.concert': 'What is written is what sounds. Melody and wait mode use that pitch.',
      'instr.transposing': 'Instrument in {key}: the score is read as written, and the app hears and plays the notes at their real (concert) pitch.',
      'instr.mismatch': 'This score is written for an instrument in {part} and you have “{name}” selected (in {key}). If you play a different instrument, change it in the library.',

      'level.names': ['Beginner', 'Basic', 'Intermediate', 'Advanced', 'Demanding'],
      'level.note': 'Timing: up to {pct} % of the beat early or late is accepted (minimum {ms} ms). Tuning: flagged from {cents} cents.',

      'ear.play': 'Play {note}',
      'ear.hear': ' · hearing {heard}',

      'mark.octUp': '8ve up',
      'mark.octDown': '8ve down',
      'mark.early': 'early',
      'mark.late': 'late',

      'sum.title': 'Check: {parts}.',
      'sum.ok': '{ok} of {n} notes right',
      'sum.bad': n => n + ' wrong',
      'sum.miss': '{n} not played',
      'sum.early': '{n} early',
      'sum.late': '{n} late',

      'msg.notScore': '“{name}” is not a MusicXML or a PDF file.',
      'msg.wrongAttach': 'That file is not the one this score is missing.',
      'msg.readFail': 'The file could not be read.',
      'msg.pdfFail': 'The PDF could not be opened.',
      'msg.drawFail': 'The score could not be drawn: {err}',
      'msg.pdfNoMatch': 'This PDF does not match the MusicXML layout: the cursor is only shown in the Score view.',
      'msg.noSound': 'The browser does not allow playing sound.',
      'msg.noMicHere': 'There is no microphone access here. It works with the app installed on the tablet.',
      'msg.micBlocked': 'The microphone is blocked. If you use the installed app, allow the microphone in the site settings.',
      'msg.micFail': 'The microphone could not be opened.',
      'msg.noAudio': 'The browser does not allow using audio.',
      'msg.noNotesLeft': 'There are no notes left from this bar.',
      'msg.noFullscreen': 'This viewer does not allow full screen. Use stand mode (the button on the right).',

      'err.mxlUnsupported': 'This browser cannot open compressed MusicXML (.mxl). Update it, or export the score uncompressed (.musicxml).',
      'err.mxlBad': 'The .mxl file is damaged or is not a compressed MusicXML.',
      'err.xmlInvalid': 'The file is not a valid MusicXML.',
      'err.notPartwise': 'This file is not a “partwise” MusicXML, which is what Dorico, MuseScore, Sibelius and Finale export.',
      'err.noPart': 'The MusicXML does not contain any part.',

      'notes.steps': { C: 'C', D: 'D', E: 'E', F: 'F', G: 'G', A: 'A', B: 'B' },
      'notes.pc': ['C', 'C♯', 'D', 'E♭', 'E', 'F', 'F♯', 'G', 'G♯', 'A', 'B♭', 'B']
    }
  };

  const LANGS = [{ id: 'es', name: 'Español' }, { id: 'en', name: 'English' }];

  // Idioma de partida: el elegido antes en la app; si no, el del dispositivo (catalán, gallego,
  // euskera y asturiano llevan al español); si no es ninguno de los disponibles, inglés.
  function detect() {
    try { const v = JSON.parse(localStorage.getItem('atril.lang')); if (DICT[v]) return v; } catch (e) {}
    const list = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || '']);
    for (const l of list) {
      const b = String(l).toLowerCase().split('-')[0];
      if (DICT[b]) return b;
      if (['ca', 'gl', 'eu', 'ast'].includes(b)) return 'es';
    }
    return 'en';
  }

  let lang = detect();

  function t(key, vars) {
    let v = DICT[lang][key];
    if (v === undefined) v = DICT.es[key];
    if (v === undefined) return key;
    if (typeof v === 'function') return v(vars);
    if (typeof v !== 'string' || !vars || typeof vars !== 'object') return v;
    return v.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m));
  }

  function setLang(l, remember) {
    if (!DICT[l]) return;
    lang = l;
    if (remember) { try { localStorage.setItem('atril.lang', JSON.stringify(l)); } catch (e) {} }
  }

  // Pone los textos fijos de la página: data-i18n (texto), data-i18n-aria (aria-label), data-i18n-title (title)
  function apply(root) {
    root = root || document;
    document.documentElement.lang = lang;
    for (const el of root.querySelectorAll('[data-i18n]')) el.textContent = t(el.dataset.i18n);
    for (const el of root.querySelectorAll('[data-i18n-aria]')) el.setAttribute('aria-label', t(el.dataset.i18nAria));
    for (const el of root.querySelectorAll('[data-i18n-title]')) el.title = t(el.dataset.i18nTitle);
  }

  g.I18n = { t, apply, setLang, get lang() { return lang; }, LANGS };
})(typeof window !== 'undefined' ? window : globalThis);
