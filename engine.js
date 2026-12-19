/* Motor de tiempos: lee un MusicXML (partwise, también comprimido en .mxl) y lo convierte en una línea de tiempo
   ya desplegada (repeticiones, casillas y saltos D.C., D.S., coda y Fine), con pulsos, entradas de nota y, si el archivo
   la trae (Dorico, Sibelius, Finale), la maquetación de página para situar cada compás
   sobre el PDF impreso. Tiempos en negras. */
(function (g) {
  'use strict';

  const SEMIS = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
  const UNIT_Q = { whole: 4, half: 2, quarter: 1, eighth: 0.5, '16th': 0.25 };
  const STAFF_TENTHS = 40, NOTE_HALF = 7;

  const kid = (el, n) => { if (!el) return null; for (const c of el.children) if (c.nodeName === n) return c; return null; };
  const kids = (el, n) => (el ? Array.from(el.children).filter(c => c.nodeName === n) : []);
  const num = (el, n, d) => { const k = kid(el, n); const v = k ? parseFloat(k.textContent) : NaN; return isNaN(v) ? d : v; };
  const text = (el, n) => { const k = kid(el, n); return k ? k.textContent.trim() : ''; };

  /* Textos en el idioma elegido (i18n.js); si no está cargado, en español */
  const ES = { C: 'Do', D: 'Re', E: 'Mi', F: 'Fa', G: 'Sol', A: 'La', B: 'Si' };
  const ES12 = ['Do', 'Do♯', 'Re', 'Mi♭', 'Mi', 'Fa', 'Fa♯', 'Sol', 'Sol♯', 'La', 'Si♭', 'Si'];
  const T = (k, d) => (g.I18n ? g.I18n.t(k) : d);
  const fail = (code, d) => { const e = new Error(T('err.' + code, d)); e.code = code; return e; };
  const noteName = (step, alter) => (T('notes.steps', ES)[step] || step) + (alter > 0 ? '♯'.repeat(alter) : alter < 0 ? '♭'.repeat(-alter) : '');
  const midiName = m => T('notes.pc', ES12)[((Math.round(m) % 12) + 12) % 12];

  /* Instrumentos. tr = semitonos de la nota escrita a la que suena; fmin y fmax = registro que se
     escucha por el micrófono, en Hz, con margen; win = muestras que se analizan cada vez (más en los graves). */
  const INSTRUMENTS = [
    { id: 'saxo-soprano', name: 'Saxofón soprano', key: 'Si♭', tr: -2, fmin: 180, fmax: 1800, win: 2048 },
    { id: 'saxo-alto', name: 'Saxofón alto', key: 'Mi♭', tr: -9, fmin: 100, fmax: 1600, win: 2048 },
    { id: 'saxo-tenor', name: 'Saxofón tenor', key: 'Si♭', tr: -14, fmin: 85, fmax: 1200, win: 4096 },
    { id: 'clarinete', name: 'Clarinete en Si♭', key: 'Si♭', tr: -2, fmin: 130, fmax: 2000, win: 2048 },
    { id: 'trompeta', name: 'Trompeta en Si♭', key: 'Si♭', tr: -2, fmin: 140, fmax: 1500, win: 2048 },
    { id: 'flauta', name: 'Flauta', key: 'Do', tr: 0, fmin: 220, fmax: 2500, win: 2048 }
  ];
  const instrument = id => INSTRUMENTS.find(x => x.id === id) || INSTRUMENTS[1];

  /* MusicXML comprimido (.mxl): es un ZIP con la partitura dentro. Devuelve el texto del MusicXML. */
  function decodeXml(u8) {
    let enc = 'utf-8';
    if (u8[0] === 0xFF && u8[1] === 0xFE) enc = 'utf-16le'; else if (u8[0] === 0xFE && u8[1] === 0xFF) enc = 'utf-16be';
    return new TextDecoder(enc).decode(u8);
  }
  async function inflate(bytes) {
    if (typeof DecompressionStream === 'undefined') throw fail('mxlUnsupported', 'Este navegador no puede abrir MusicXML comprimido (.mxl). Actualízalo o exporta la partitura sin comprimir (.musicxml).');
    const st = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
    return new Uint8Array(await new Response(st).arrayBuffer());
  }
  async function readMxl(buf) {
    const u8 = new Uint8Array(buf), dv = new DataView(u8.buffer, u8.byteOffset, u8.byteLength);
    const bad = fail('mxlBad', 'El archivo .mxl está dañado o no es un MusicXML comprimido.');
    // Índice del ZIP: está al final del archivo
    let p = u8.length - 22;
    const low = Math.max(0, p - 65535);
    while (p >= low && dv.getUint32(p, true) !== 0x06054b50) p--;
    if (p < 0 || p < low) throw bad;
    const count = dv.getUint16(p + 10, true), files = {}, order = [];
    let o = dv.getUint32(p + 16, true);
    for (let k = 0; k < count; k++) {
      if (o + 46 > u8.length || dv.getUint32(o, true) !== 0x02014b50) throw bad;
      const nlen = dv.getUint16(o + 28, true);
      const name = new TextDecoder().decode(u8.subarray(o + 46, o + 46 + nlen));
      files[name] = { method: dv.getUint16(o + 10, true), size: dv.getUint32(o + 20, true), off: dv.getUint32(o + 42, true) };
      order.push(name);
      o += 46 + nlen + dv.getUint16(o + 30, true) + dv.getUint16(o + 32, true);
    }
    const get = async name => {
      const f = files[name];
      if (!f || f.off + 30 > u8.length || dv.getUint32(f.off, true) !== 0x04034b50) throw bad;
      const start = f.off + 30 + dv.getUint16(f.off + 26, true) + dv.getUint16(f.off + 28, true);
      const data = u8.subarray(start, start + f.size);
      if (f.method === 0) return data;
      if (f.method === 8) { try { return await inflate(data); } catch (e) { if (typeof DecompressionStream === 'undefined') throw e; throw bad; } }
      throw bad;
    };
    // El archivo META-INF/container.xml dice cuál es la partitura
    let root = '';
    if (files['META-INF/container.xml']) {
      const m = /<rootfile[^>]*full-path\s*=\s*["']([^"']+)["']/.exec(decodeXml(await get('META-INF/container.xml')));
      if (m && files[m[1]]) root = m[1];
    }
    if (!root) root = order.find(n => !/^META-INF\//i.test(n) && /\.(musicxml|xml)$/i.test(n)) || '';
    if (!root) throw bad;
    return decodeXml(await get(root));
  }

  /* Saltos (D.C., D.S., al Coda, Fine). Clasifica el texto o el signo de una indicación. */
  const GLYPH = /[\uE000-\uF8FF]|\uD834[\uDD00-\uDDFF]/g;
  function navOfText(raw) {
    const s = raw.replace(GLYPH, ' ').replace(/\s+/g, ' ').trim();
    const hasCoda = /\uE048|\uD834\uDD0C/.test(raw), hasSegno = /\uE047|\uD834\uDD0B/.test(raw);
    let m;
    if ((m = /^(d\.\s*c\.?|dc\b|da\s+capo)/i.exec(s))) return { kind: 'jump', to: 'capo', coda: /coda/i.test(s) || hasCoda, fine: /\bfine?\b/i.test(s) };
    if ((m = /^(d\.\s*s\.?|ds\b|dal\s+segno|dal\b|al\s+segno)/i.exec(s))) return { kind: 'jump', to: 'segno', coda: /coda/i.test(s) || hasCoda, fine: /\bfine?\b/i.test(s) };
    if (/^(to|al|alla|a la|a)\s+coda\b/i.test(s) || (hasCoda && /^(to|al|alla|a la|a)$/i.test(s))) return { kind: 'tocoda' };
    if (/^coda\b/i.test(s)) return { kind: 'coda' };
    if (/^(fine|fin)\.?$/i.test(s)) return { kind: 'fine' };
    if (!s && hasCoda) return { kind: 'codaSign' };
    if (!s && hasSegno) return { kind: 'segno' };
    return null;
  }
  function navOfSound(snd) {
    const out = [];
    if (!snd) return out;
    const a = n => snd.getAttribute(n);
    if (a('dacapo') === 'yes') out.push({ kind: 'jump', to: 'capo', soft: true });
    if (a('dalsegno')) out.push({ kind: 'jump', to: 'segno', name: a('dalsegno'), soft: true });
    if (a('segno')) out.push({ kind: 'segno', name: a('segno') });
    if (a('tocoda')) out.push({ kind: 'tocoda' });
    if (a('coda')) out.push({ kind: 'coda' });
    if (a('fine')) out.push({ kind: 'fine' });
    return out;
  }

  /* Altura de un sonido monofónico por el método YIN. Devuelve { f, rms }; f = 0 si no hay nota clara. */
  function detectPitch(buf, sr, fmin, fmax) {
    const n = buf.length, half = n >> 1;
    let e = 0; for (let i = 0; i < n; i++) e += buf[i] * buf[i];
    const rms = Math.sqrt(e / n), out = { f: 0, rms };
    if (rms < 0.006) return out;
    const tMin = Math.max(2, Math.floor(sr / (fmax || 1600))), tMax = Math.min(half - 1, Math.ceil(sr / (fmin || 100)));
    const d = new Float32Array(tMax + 2);
    let run = 0, best = -1, bestV = 1;
    d[0] = 1;
    for (let tau = 1; tau <= tMax + 1; tau++) {
      let sum = 0;
      for (let i = 0; i < half; i++) { const x = buf[i] - buf[i + tau]; sum += x * x; }
      run += sum; d[tau] = run > 0 ? sum * tau / run : 1;
    }
    for (let tau = tMin; tau <= tMax; tau++) {
      if (d[tau] < 0.12) { while (tau + 1 <= tMax && d[tau + 1] < d[tau]) tau++; best = tau; bestV = d[tau]; break; }
      if (d[tau] < bestV) { bestV = d[tau]; best = tau; }
    }
    if (best < 0 || bestV > 0.3) return out;
    const a = d[best - 1], b = d[best], c = d[best + 1], den = a - 2 * b + c;
    const t = den !== 0 && best > tMin ? best + (a - c) / (2 * den) : best;
    out.f = sr / t; return out;
  }

  // partIdx = voz que se estudia, cuando el archivo trae varias (por defecto, la primera)
  function parseScore(xmlText, partIdx) {
    const doc = new DOMParser().parseFromString(xmlText, 'application/xml');
    if (doc.querySelector('parsererror')) throw fail('xmlInvalid', 'El archivo no es un MusicXML válido.');
    const root = doc.documentElement;
    if (root.nodeName !== 'score-partwise') {
      throw fail('notPartwise', 'Este archivo no es un MusicXML «partwise», que es el que exportan Dorico, MuseScore, Sibelius y Finale.');
    }
    const partEls = kids(root, 'part');
    if (!partEls.length) throw fail('noPart', 'El MusicXML no contiene ninguna parte.');
    const sel = Math.max(0, Math.min(partEls.length - 1, partIdx | 0));

    const title = text(kid(root, 'work'), 'work-title') || text(root, 'movement-title') || '';
    let composer = '';
    for (const c of kids(kid(root, 'identification'), 'creator')) if (c.getAttribute('type') === 'composer') composer = c.textContent.trim();
    const names = {};
    for (const sp of kid(root, 'part-list') ? kid(root, 'part-list').querySelectorAll('score-part') : []) names[sp.getAttribute('id')] = text(sp, 'part-name').replace(/\s+/g, ' ').trim();
    const nameOf = (el, i) => names[el.getAttribute('id')] || String(i + 1);
    const partName = partEls.length > 1 || names[partEls[0].getAttribute('id')] ? nameOf(partEls[sel], sel) : '';

    // Maquetación de página (décimas de espacio)
    const pl = kid(kid(root, 'defaults'), 'page-layout');
    const pm = kid(pl, 'page-margins');
    const page = pl ? {
      w: num(pl, 'page-width', NaN), h: num(pl, 'page-height', NaN),
      left: num(pm, 'left-margin', 0), top: num(pm, 'top-margin', 0)
    } : null;
    // La maquetación impresa solo sirve para casar con el PDF de una particella: con varias voces no se usa
    const layoutOk = !!(page && isFinite(page.w) && isFinite(page.h)) && partEls.length === 1;

    const readPart = part => {
    let haveLayout = layoutOk;
    let divisions = 1, beats = 4, beatType = 4, transpose = 0, transposeGiven = false, tempo = null;
    let pageNo = 0, sysX = 0, sysY = 0, curX = 0, lastSysDist = 100, sysShift = 0;
    const measures = [];

    kids(part, 'measure').forEach((mEl, mi) => {
      const M = {
        i: mi, number: mEl.getAttribute('number') || String(mi + 1),
        width: parseFloat(mEl.getAttribute('width')),
        events: [], labels: [], repeatStart: false, repeatEnd: false, repeatTimes: 2,
        endStart: null, endStop: false, ending: null, multiRest: 0, navs: []
      };
      let pos = 0, maxPos = 0, lastOnset = 0, newSystem = mi === 0, newPage = false, sl = null;

      for (const el of mEl.children) {
        switch (el.nodeName) {
          case 'print':
            if (el.getAttribute('new-page') === 'yes') { newPage = true; newSystem = true; }
            if (el.getAttribute('new-system') === 'yes') newSystem = true;
            sl = kid(el, 'system-layout') || sl;
            break;
          case 'attributes': {
            divisions = num(el, 'divisions', divisions);
            const t = kid(el, 'time');
            if (t) {
              const b = text(t, 'beats').split('+').reduce((a, v) => a + (parseFloat(v) || 0), 0);
              if (b > 0) beats = b;
              beatType = num(t, 'beat-type', beatType);
            }
            const tr = kid(el, 'transpose');
            if (tr) { transpose = num(tr, 'chromatic', 0) + 12 * num(tr, 'octave-change', 0); transposeGiven = true; }
            const mr = kid(kid(el, 'measure-style'), 'multiple-rest');
            if (mr) M.multiRest = parseInt(mr.textContent, 10) || 0;
            break;
          }
          case 'note': {
            if (kid(el, 'grace') || kid(el, 'cue')) break;
            const dur = num(el, 'duration', 0);
            const isChord = !!kid(el, 'chord');
            const onset = isChord ? lastOnset : pos;
            const p = kid(el, 'pitch');
            let midi = null;
            if (p) midi = 12 * (num(p, 'octave', 4) + 1) + (SEMIS[text(p, 'step')] || 0) + num(p, 'alter', 0);
            const ev = { on: onset, dur, rest: !p, midi, name: p ? noteName(text(p, 'step'), num(p, 'alter', 0)) : '', st: p ? text(p, 'step') : '', al: p ? num(p, 'alter', 0) : 0, chord: isChord, dx: parseFloat(el.getAttribute('default-x')), tieStop: false, slurStart: [], slurStop: [] };
            for (const t of kids(el, 'tie')) if (t.getAttribute('type') === 'stop') ev.tieStop = true;
            for (const nt of kids(el, 'notations')) {
              for (const t of kids(nt, 'tied')) if (t.getAttribute('type') === 'stop') ev.tieStop = true;
              for (const s of kids(nt, 'slur')) {
                const n = s.getAttribute('number') || '1';
                if (s.getAttribute('type') === 'start') ev.slurStart.push(n);
                else if (s.getAttribute('type') === 'stop') ev.slurStop.push(n);
              }
            }
            M.events.push(ev);
            if (!isChord) { lastOnset = pos; pos += dur; }
            maxPos = Math.max(maxPos, pos);
            break;
          }
          case 'backup': pos = Math.max(0, pos - num(el, 'duration', 0)); break;
          case 'forward': pos += num(el, 'duration', 0); maxPos = Math.max(maxPos, pos); break;
          case 'sound':
            if (tempo === null && el.getAttribute('tempo')) tempo = parseFloat(el.getAttribute('tempo'));
            for (const nv of navOfSound(el)) { nv.pos = pos; M.navs.push(nv); }
            break;
          case 'direction': {
            const snd = kid(el, 'sound');
            if (tempo === null && snd && snd.getAttribute('tempo')) tempo = parseFloat(snd.getAttribute('tempo'));
            for (const nv of navOfSound(snd)) { nv.pos = pos; M.navs.push(nv); }
            for (const dt of kids(el, 'direction-type')) {
              if (kid(dt, 'segno')) M.navs.push({ kind: 'segno', pos });
              if (kid(dt, 'coda')) M.navs.push({ kind: 'codaSign', pos });
              const met = kid(dt, 'metronome');
              if (tempo === null && met) {
                const pmn = parseFloat(text(met, 'per-minute'));
                const u = (UNIT_Q[text(met, 'beat-unit')] || 1) * (kid(met, 'beat-unit-dot') ? 1.5 : 1);
                if (pmn > 0) tempo = pmn * u;
              }
              for (const w of kids(dt, 'words').concat(kids(dt, 'rehearsal'))) {
                const s = w.textContent.replace(/\s+/g, ' ').trim();
                const nv = navOfText(w.textContent);
                if (nv) { nv.pos = pos; M.navs.push(nv); if (nv.kind === 'jump' || nv.kind === 'tocoda') continue; }
                if (s.replace(GLYPH, '').trim().length > 1) M.labels.push(s);
              }
            }
            break;
          }
          case 'barline': {
            const r = kid(el, 'repeat');
            if (r) {
              if (r.getAttribute('direction') === 'forward') M.repeatStart = true;
              else { M.repeatEnd = true; M.repeatTimes = parseInt(r.getAttribute('times'), 10) || 2; }
            }
            const e = kid(el, 'ending');
            if (e) {
              const ty = e.getAttribute('type');
              if (ty === 'start') M.endStart = (e.getAttribute('number') || '1').split(/[,\s]+/).map(Number).filter(n => n > 0);
              else M.endStop = true;
            }
            break;
          }
        }
      }

      // Posición del compás en la página impresa
      if (haveLayout) {
        if (!isFinite(M.width)) haveLayout = false;
        else {
          if (newSystem) {
            const lm = num(kid(sl, 'system-margins'), 'left-margin', 0);
            if (mi === 0 || newPage) {
              if (newPage) pageNo++;
              sysY = page.top + num(sl, 'top-system-distance', 0);
            } else {
              lastSysDist = num(sl, 'system-distance', lastSysDist);
              sysY += STAFF_TENTHS + lastSysDist;
            }
            sysX = page.left + lm; curX = sysX;
            // Ajuste medido sobre PDF de Dorico: los anchos exportados dejan fuera unas 7 décimas al
            // principio del sistema, y unas 31 más si el sistema empieza con barra de repetición.
            sysShift = 7 + (M.repeatStart ? 31.5 : 0);
          }
          M.lay = { page: pageNo, x: curX + sysShift, y: sysY };
          curX += M.width;
        }
      }

      const nominal = beats * 4 / beatType * divisions;
      const len = maxPos > 0 ? maxPos : nominal;
      M.lenQ = len / divisions;
      M.beats = beats; M.beatType = beatType;
      for (const nv of M.navs) nv.atEnd = nv.pos > 0 && nv.pos >= maxPos - 1e-6;
      for (const ev of M.events) { ev.q = ev.on / divisions; ev.dq = ev.dur / divisions; }
      measures.push(M);
    });

    // Compases que pertenecen a una casilla de repetición
    let cur = null;
    for (const M of measures) {
      if (M.endStart) cur = M.endStart;
      M.ending = cur;
      if (M.endStop) cur = null;
    }
    return { measures, transpose, transposeGiven, tempo, haveLayout, pageNo };
    };

    const all = partEls.map(readPart), main = all[sel];
    const { measures, transpose, transposeGiven, haveLayout, pageNo } = main;
    // El tempo y los saltos (D.C., coda…) a veces solo están escritos en una de las voces
    let tempo = main.tempo;
    for (const r of all) if (tempo === null && r.tempo !== null) tempo = r.tempo;
    const navs = all.map(r => resolveNav(r.measures));
    const nav = navs[sel].any ? navs[sel] : (navs.find(x => x.any) || navs[sel]);
    const parts = all.map((r, i) => ({ name: nameOf(partEls[i], i), transpose: r.transpose, transposeGiven: r.transposeGiven }));
    const others = [];
    all.forEach((r, i) => { if (i !== sel) others.push({ name: parts[i].name, transpose: r.transpose, measures: r.measures }); });

    // Maquetación en fracciones de página
    let layout = null;
    if (haveLayout && measures.length) {
      layout = { pages: pageNo + 1, aspect: page.w / page.h, measures: [] };
      for (const M of measures) {
        const anchors = [];
        for (const ev of M.events) {
          if (ev.chord || !isFinite(ev.dx)) continue;
          if (anchors.length && Math.abs(anchors[anchors.length - 1].q - ev.q) < 1e-6) continue;
          anchors.push({ q: ev.q, x: (M.lay.x + ev.dx + NOTE_HALF) / page.w });
        }
        anchors.sort((a, b) => a.q - b.q);
        layout.measures.push({
          page: M.lay.page, x: M.lay.x / page.w, y: M.lay.y / page.h,
          w: M.width / page.w, h: STAFF_TENTHS / page.h, anchors
        });
      }
    }

    return { title, composer, partName, measures, nav, transpose, transposeGiven, tempo: tempo && tempo > 0 ? tempo : null, layout, part: sel, parts, others };
  }

  /* Sitúa cada indicación de salto en su compás. Los saltos (D.C., D.S., al Coda, Fine) se ejecutan
     al terminar un compás: si la indicación está escrita al principio del siguiente, vale para el anterior.
     Los destinos (segno, coda) señalan el compás que empieza. */
  function resolveNav(ms) {
    const n = ms.length;
    const jumps = {}, toCoda = {}, fine = {}, segnos = [], codas = [], signs = [];
    // Compases marcados expresamente como comienzo de coda
    const codaAt = {};
    for (const M of ms) for (const nv of M.navs) if (nv.kind === 'coda') codaAt[nv.atEnd && M.i + 1 < n ? M.i + 1 : M.i] = true;
    for (const M of ms) {
      const i = M.i;
      for (const nv of M.navs) {
        if (nv.kind === 'jump') {
          const here = nv.atEnd || nv.pos > 0 || M.repeatEnd || i === n - 1 || i === 0 || (codaAt[i + 1] && !codaAt[i]);
          const at = here ? i : i - 1;
          const old = jumps[at];
          // El texto («D.C. al Coda») manda sobre el atributo de sonido, que no dice hasta dónde
          if (!old || (old.soft && !nv.soft)) jumps[at] = { to: nv.to, name: nv.name || (old && old.name), coda: !!nv.coda, fine: !!nv.fine, soft: !!nv.soft };
          else if (nv.name && !old.name) old.name = nv.name;
        } else if (nv.kind === 'tocoda') { const at = nv.atEnd || nv.pos > 0 || i === 0 ? i : i - 1; toCoda[at] = true; }
        else if (nv.kind === 'fine') { const at = nv.atEnd || nv.pos > 0 || i === 0 ? i : i - 1; fine[at] = true; }
        else if (nv.kind === 'segno') { const at = nv.atEnd && i + 1 < n ? i + 1 : i; if (!segnos.some(s => s.i === at)) segnos.push({ i: at, name: nv.name }); }
        else if (nv.kind === 'coda') { const at = nv.atEnd && i + 1 < n ? i + 1 : i; if (!codas.includes(at)) codas.push(at); }
        else if (nv.kind === 'codaSign') signs.push({ i, atEnd: nv.atEnd, pos: nv.pos });
      }
    }
    // Signo de coda suelto: el primero marca el salto y el último, dónde empieza la coda
    const lone = signs.filter(s => {
      const start = s.atEnd && s.i + 1 < n ? s.i + 1 : s.i, end = s.atEnd || s.pos > 0 || s.i === 0 ? s.i : s.i - 1;
      return !codas.includes(start) && !toCoda[end] && !toCoda[s.i] && !codas.includes(s.i);
    });
    const hasTo = Object.keys(toCoda).length > 0;
    lone.forEach((s, k) => {
      const start = s.atEnd && s.i + 1 < n ? s.i + 1 : s.i, end = s.atEnd || s.pos > 0 || s.i === 0 ? s.i : s.i - 1;
      const asStart = hasTo ? true : codas.length ? false : (lone.length > 1 ? k === lone.length - 1 : false);
      if (asStart) { if (!codas.includes(start)) codas.push(start); } else toCoda[end] = true;
    });
    codas.sort((a, b) => a - b);
    const jumpAt = Object.keys(jumps).map(Number).sort((a, b) => a - b);
    // Sin coda marcada, la coda es lo que sigue al compás del D.C. / D.S.
    if (!codas.length && Object.keys(toCoda).length && jumpAt.length && jumpAt[jumpAt.length - 1] + 1 < n) codas.push(jumpAt[jumpAt.length - 1] + 1);
    for (const M of ms) delete M.navs;
    return { jumps, toCoda, fine, segnos, codas, any: jumpAt.length > 0 };
  }

  // Pulso del metrónomo, en negras: negra en x/4, negra con puntillo en compases compuestos
  function beatUnit(M) {
    if (M.beatType === 8 && M.beats % 3 === 0 && M.beats > 3) return 1.5;
    return 4 / M.beatType;
  }

  function buildTimeline(score) {
    const ms = score.measures, n = ms.length;
    const nav = score.nav || { jumps: {}, toCoda: {}, fine: {}, segnos: [], codas: [] };
    // Última casilla de cada grupo: la que se toca en la vuelta de un D.C. / D.S., que va sin repeticiones
    const lastEnding = new Array(n).fill(false);
    for (let a = 0; a < n; a++) {
      if (!ms[a].ending) continue;
      let b = a; while (b + 1 < n && ms[b + 1].ending === ms[a].ending) b++;
      const fin = !(b + 1 < n && ms[b + 1].ending);
      for (let k = a; k <= b; k++) lastEnding[k] = fin;
      a = b;
    }
    const seq = [];
    const used = {};
    let i = 0, repStart = 0, pass = 1, pendingReset = false, guard = 0;
    let back = null;   // salto D.C. / D.S. en curso
    while (i < n && guard++ < 20000) {
      const M = ms[i];
      if (back) {
        if (M.ending && !lastEnding[i]) { i++; continue; }
        seq.push({ mi: i, pass: 1, start: 0 });
      } else {
        if (M.repeatStart && repStart !== i) { repStart = i; pass = 1; pendingReset = false; }
        if (pendingReset && !M.ending) { pass = 1; pendingReset = false; }
        if (M.ending && !M.ending.includes(pass)) {
          if (M.repeatEnd && pass >= M.repeatTimes) { pendingReset = true; repStart = i + 1; }
          i++; continue;
        }
        seq.push({ mi: i, pass, start: 0 });
        if (M.repeatEnd) {
          if (pass < M.repeatTimes) { pass++; i = repStart; continue; }
          pendingReset = true; repStart = i + 1;
        }
      }
      if (back) {
        if (nav.fine[i] && !(back.coda && !back.fine)) break;
        if (nav.toCoda[i] && !(back.fine && !back.coda)) {
          const c = nav.codas.find(x => x > i);
          if (c !== undefined) { i = c; back = null; pass = 1; repStart = c; pendingReset = false; continue; }
        }
      }
      const J = nav.jumps[i];
      if (J && !used[i]) {
        used[i] = true;
        let target = 0;
        if (J.to === 'segno') {
          const named = J.name ? nav.segnos.filter(s => s.name === J.name) : [];
          const cand = (named.length ? named : nav.segnos).filter(s => s.i <= i);
          target = cand.length ? cand[cand.length - 1].i : 0;
        }
        back = J; i = target; continue;
      }
      i++;
    }
    // «vez» = número de orden de cada paso por un mismo compás
    const count = {};
    for (const s of seq) s.pass = count[s.mi] = (count[s.mi] || 0) + 1;

    const beats = [], onsets = [], notes = [];
    const open = {};
    let t = 0, prev = null;
    seq.forEach((s, k) => {
      const M = ms[s.mi];
      s.start = t;
      const u = beatUnit(M);
      for (let b = 0, j = 0; b < M.lenQ - 1e-6; b += u, j++) beats.push({ q: t + b, accent: j === 0, k, n: j });
      for (const ev of M.events) {
        if (ev.rest || ev.chord) continue;
        const q = t + ev.q;
        const adjacent = prev && prev.midi === ev.midi && Math.abs(prev.q + prev.dur - q) < 1e-4;
        let tied = false;
        if (adjacent) {
          if (ev.tieStop) tied = true;
          // Dorico exporta las ligaduras de prolongación como ligaduras de expresión entre dos notas iguales
          for (const sn of ev.slurStop) if (open[sn] === prev) tied = true;
        }
        let cur;
        if (tied) { prev.dur += ev.dq; cur = prev; }
        else { cur = { q, dur: ev.dq, midi: ev.midi, name: ev.name, st: ev.st, al: ev.al, mi: s.mi, lq: ev.q }; notes.push(cur); onsets.push({ q }); }
        for (const sn of ev.slurStop) delete open[sn];
        for (const sn of ev.slurStart) open[sn] = cur;
        prev = cur;
      }
      t += M.lenQ;
    });
    // Las demás voces, desplegadas igual que la que se estudia y ya a su altura real
    const voices = (score.others || []).map(o => {
      const out = [], last = {};
      for (const s of seq) {
        const M = o.measures[s.mi]; if (!M) continue;
        for (const ev of M.events) {
          if (ev.rest) continue;
          const q = s.start + ev.q, pv = last[ev.midi];
          if (ev.tieStop && pv && Math.abs(pv.q + pv.dur - q) < 1e-4) pv.dur += ev.dq;
          else { const nt = { q, dur: ev.dq, midi: ev.midi + o.transpose }; out.push(nt); last[ev.midi] = nt; }
        }
      }
      out.sort((a, b) => a.q - b.q);
      return { name: o.name, notes: out };
    });
    return { seq, total: t, beats, onsets, notes, voices };
  }

  // Compás desplegado que contiene el instante q
  function locate(tl, q) {
    const seq = tl.seq;
    let lo = 0, hi = seq.length - 1;
    while (lo < hi) { const mid = (lo + hi + 1) >> 1; if (seq[mid].start <= q) lo = mid; else hi = mid - 1; }
    return lo;
  }

  // Posición horizontal de la barra dentro de un compás: interpola entre las figuras
  function barX(geom, lenQ, local) {
    const a = geom.anchors, x0 = geom.x, x1 = geom.x + geom.w;
    if (!a || !a.length) return x0 + geom.w * Math.min(1, Math.max(0, local / lenQ));
    if (local <= a[0].q) return a[0].q > 1e-6 ? x0 + (a[0].x - x0) * (local / a[0].q) : a[0].x;
    for (let i = 0; i < a.length; i++) {
      const nq = i + 1 < a.length ? a[i + 1].q : lenQ, nx = i + 1 < a.length ? a[i + 1].x : x1;
      if (local < nq || i === a.length - 1) {
        const f = nq > a[i].q ? Math.min(1, (local - a[i].q) / (nq - a[i].q)) : 0;
        return a[i].x + (nx - a[i].x) * f;
      }
    }
    return x1;
  }

  g.Motor = { parseScore, buildTimeline, locate, barX, beatUnit, detectPitch, midiName, noteName, INSTRUMENTS, instrument, readMxl, decodeXml };
})(window);
