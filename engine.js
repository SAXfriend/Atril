/* Motor de tiempos: lee un MusicXML (partwise) y lo convierte en una línea de tiempo
   ya desplegada (repeticiones y casillas), con pulsos, entradas de nota y, si el archivo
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

  const ES = { C: 'Do', D: 'Re', E: 'Mi', F: 'Fa', G: 'Sol', A: 'La', B: 'Si' };
  const ES12 = ['Do', 'Do♯', 'Re', 'Mi♭', 'Mi', 'Fa', 'Fa♯', 'Sol', 'Sol♯', 'La', 'Si♭', 'Si'];
  const noteName = (step, alter) => (ES[step] || step) + (alter > 0 ? '♯'.repeat(alter) : alter < 0 ? '♭'.repeat(-alter) : '');
  const midiName = m => ES12[((Math.round(m) % 12) + 12) % 12];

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

  /* Saltos (D.C., D.S., To Coda, Fine) y sus destinos (segno, coda). Una marca al principio del compás
     actúa en la barra anterior, como las escribe Dorico; en otro punto, al terminar ese compás. */
  function jumpMarks(M, snd, pos) {
    const j = {};
    if (snd.getAttribute('dacapo') === 'yes') j.dacapo = true;
    if (snd.getAttribute('dalsegno')) j.dalsegno = true;
    if (snd.getAttribute('tocoda')) j.tocoda = true;
    if (snd.getAttribute('fine')) j.fine = true;
    if (snd.getAttribute('segno')) M.segno = true;
    if (snd.getAttribute('coda')) M.coda = true;
    if (Object.keys(j).length) { if (pos === 0) M.jb = Object.assign(M.jb || {}, j); else M.ja = Object.assign(M.ja || {}, j); }
  }

  function parseScore(xmlText) {
    const doc = new DOMParser().parseFromString(xmlText, 'application/xml');
    if (doc.querySelector('parsererror')) throw new Error('El archivo no es un MusicXML válido.');
    const root = doc.documentElement;
    if (root.nodeName !== 'score-partwise') {
      throw new Error('Este archivo no es un MusicXML «partwise», que es el que exportan Dorico, MuseScore, Sibelius y Finale.');
    }
    const part = kid(root, 'part');
    if (!part) throw new Error('El MusicXML no contiene ninguna parte.');

    const title = text(kid(root, 'work'), 'work-title') || text(root, 'movement-title') || '';
    let composer = '';
    for (const c of kids(kid(root, 'identification'), 'creator')) if (c.getAttribute('type') === 'composer') composer = c.textContent.trim();
    const partName = text(kid(kid(root, 'part-list'), 'score-part'), 'part-name');

    // Maquetación de página (décimas de espacio)
    const pl = kid(kid(root, 'defaults'), 'page-layout');
    const pm = kid(pl, 'page-margins');
    const page = pl ? {
      w: num(pl, 'page-width', NaN), h: num(pl, 'page-height', NaN),
      left: num(pm, 'left-margin', 0), top: num(pm, 'top-margin', 0)
    } : null;
    let haveLayout = !!(page && isFinite(page.w) && isFinite(page.h));

    let divisions = 1, beats = 4, beatType = 4, transpose = 0, tempo = null;
    let pageNo = 0, sysX = 0, sysY = 0, curX = 0, lastSysDist = 100, sysShift = 0;
    const measures = [];

    kids(part, 'measure').forEach((mEl, mi) => {
      const M = {
        i: mi, number: mEl.getAttribute('number') || String(mi + 1),
        width: parseFloat(mEl.getAttribute('width')),
        events: [], labels: [], repeatStart: false, repeatEnd: false, repeatTimes: 2,
        endStart: null, endStop: false, ending: null, multiRest: 0,
        jb: null, ja: null, segno: false, coda: false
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
            if (tr) transpose = num(tr, 'chromatic', 0) + 12 * num(tr, 'octave-change', 0);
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
            const ev = { on: onset, dur, rest: !p, midi, name: p ? noteName(text(p, 'step'), num(p, 'alter', 0)) : '', chord: isChord, dx: parseFloat(el.getAttribute('default-x')), tieStop: false, slurStart: [], slurStop: [] };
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
            jumpMarks(M, el, pos);
            break;
          case 'direction': {
            const snd = kid(el, 'sound');
            if (tempo === null && snd && snd.getAttribute('tempo')) tempo = parseFloat(snd.getAttribute('tempo'));
            if (snd) jumpMarks(M, snd, pos);
            for (const dt of kids(el, 'direction-type')) {
              const met = kid(dt, 'metronome');
              if (tempo === null && met) {
                const pmn = parseFloat(text(met, 'per-minute'));
                const u = (UNIT_Q[text(met, 'beat-unit')] || 1) * (kid(met, 'beat-unit-dot') ? 1.5 : 1);
                if (pmn > 0) tempo = pmn * u;
              }
              for (const w of kids(dt, 'words').concat(kids(dt, 'rehearsal'))) {
                const s = w.textContent.replace(/\s+/g, ' ').trim();
                if (s.length > 1) M.labels.push(s);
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

    return { title, composer, partName, measures, transpose, tempo: tempo && tempo > 0 ? tempo : null, layout };
  }

  // Pulso del metrónomo, en negras: negra en x/4, negra con puntillo en compases compuestos
  function beatUnit(M) {
    if (M.beatType === 8 && M.beats % 3 === 0 && M.beats > 3) return 1.5;
    return 4 / M.beatType;
  }

  function buildTimeline(score) {
    const ms = score.measures, n = ms.length;
    const seq = [];
    const segnoIdx = ms.findIndex(m => m.segno), codaIdx = ms.findIndex(m => m.coda);
    let i = 0, repStart = 0, pass = 1, pendingReset = false, guard = 0;
    // Tras un D.C. o D.S. no se hacen las repeticiones (se toca la última casilla) hasta saltar a la coda
    let jumped = false, codaTaken = false, noRep = false;
    const jump = j => {
      if (!j) return -1;
      if (!jumped && (j.dacapo || j.dalsegno)) { jumped = true; noRep = true; return j.dalsegno && segnoIdx >= 0 ? segnoIdx : 0; }
      if (jumped && !codaTaken && j.tocoda && codaIdx >= 0) { codaTaken = true; noRep = false; return codaIdx; }
      if (jumped && j.fine) return -2;
      return -1;
    };
    const land = t => { i = t; repStart = t; pass = 1; pendingReset = false; };
    while (i < n && guard++ < 20000) {
      const M = ms[i];
      let t = jump(M.jb);
      if (t === -2) break;
      if (t >= 0) { land(t); continue; }
      if (M.repeatStart && repStart !== i) { repStart = i; pass = 1; pendingReset = false; }
      if (pendingReset && !M.ending) { pass = 1; pendingReset = false; }
      if (M.ending && (noRep ? M.ending.includes(1) : !M.ending.includes(pass))) {
        if (M.repeatEnd && (noRep || pass >= M.repeatTimes)) { pendingReset = true; repStart = i + 1; }
        i++; continue;
      }
      seq.push({ mi: i, pass, start: 0 });
      if (M.repeatEnd) {
        if (!noRep && pass < M.repeatTimes) { pass++; i = repStart; continue; }
        pendingReset = true; repStart = i + 1;
      }
      t = jump(M.ja);
      if (t === -2) break;
      if (t >= 0) { land(t); continue; }
      i++;
    }
    const seen = {};
    for (const s of seq) s.nth = seen[s.mi] = (seen[s.mi] || 0) + 1;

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
        else { cur = { q, dur: ev.dq, midi: ev.midi, name: ev.name }; notes.push(cur); onsets.push({ q }); }
        for (const sn of ev.slurStop) delete open[sn];
        for (const sn of ev.slurStart) open[sn] = cur;
        prev = cur;
      }
      t += M.lenQ;
    });
    return { seq, total: t, beats, onsets, notes };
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

  g.Motor = { parseScore, buildTimeline, locate, barX, beatUnit, detectPitch, midiName };
})(window);
