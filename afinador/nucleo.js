/* Afinador: sigue las notas que se tocan y calcula su afinación. No depende del navegador,
   para poder probarlo aparte. Recibe la frecuencia detectada en cada análisis (unas 50 veces por
   segundo) y decide cuándo empieza y acaba cada nota. */
(function (g) {
  'use strict';

  const ATAQUE_MS = 100;    // el principio de cada nota no cuenta en su media (portamento de entrada)
  const MIN_NOTA_MS = 200;  // las notas más cortas no se guardan (notas de paso, ruidos)
  const SILENCIO_MS = 120;  // sin sonido durante este tiempo, la nota ha terminado
  const CAMBIO = 3;         // análisis seguidos en otra nota para dar por buena la nota nueva
  const ECO_MS = 1300;      // tiempo que se muestra la media de la nota recién terminada
  const SUAVE = 0.3;        // suavizado de la indicación en directo

  class Seguidor {
    constructor(opc) {
      opc = opc || {};
      this.aRef = opc.aRef || 440;
      this.onNota = opc.onNota || null;
      this.nota = null; this.eco = null; this.suave = null;
      this.pend = null; this.pendN = 0; this.tSonido = -1e9;
    }

    /* f = frecuencia en Hz (0 si no hay nota clara), rms = nivel, t = instante en ms */
    paso(f, rms, t) {
      if (f > 0) {
        const m = 69 + 12 * Math.log2(f / this.aRef);
        this.tSonido = t;
        if (this.nota && Math.abs(m - this.nota.midi) < 0.65) {
          this.pend = null; this.pendN = 0;
          this._muestra(m, rms, t);
        } else {
          const r = Math.round(m);
          if (this.pend === r) this.pendN++; else { this.pend = r; this.pendN = 1; }
          if (!this.nota || this.pendN >= CAMBIO) {
            this._cierra();
            this.nota = { midi: r, t0: t, ult: t, c: [], v: [], suma: 0 };
            this.pend = null; this.pendN = 0;
            this._muestra(m, rms, t);
          }
        }
      } else if (this.nota && t - this.tSonido >= SILENCIO_MS) {
        this._cierra();
      }
      return this.estado(t);
    }

    _muestra(m, rms, t) {
      const n = this.nota, c = (m - n.midi) * 100;
      n.ult = t;
      this.suave = this.suave == null ? c : this.suave + SUAVE * (c - this.suave);
      if (t - n.t0 >= ATAQUE_MS) { n.c.push(c); n.v.push(rms); n.suma += c; }
    }

    _cierra() {
      const n = this.nota; this.nota = null; this.suave = null;
      if (!n) return null;
      const dur = n.ult - n.t0;
      if (dur < MIN_NOTA_MS || n.c.length < 5) return null;
      const k = n.c.length;
      const media = n.c.reduce((a, b) => a + b, 0) / k;
      const desv = Math.sqrt(n.c.reduce((a, b) => a + (b - media) * (b - media), 0) / k);
      const nivel = n.v.reduce((a, b) => a + b, 0) / k;
      const res = { midi: n.midi, cents: media, desv, dur, nivel, t: n.t0 };
      this.eco = { midi: n.midi, cents: media, hasta: n.ult + ECO_MS };
      if (this.onNota) this.onNota(res);
      return res;
    }

    /* Lo que hay que mostrar: nota sonando, media de la nota recién acabada, o nada.
       En la nota que suena: cents = indicación suavizada; media y k = media y número de análisis
       desde que se asentó; t0 = inicio de la nota; dur = lo que lleva sonando. */
    estado(t) {
      if (this.nota) {
        const n = this.nota, k = n.c.length;
        return { modo: 'vivo', midi: n.midi, cents: this.suave, ataque: t - n.t0 < ATAQUE_MS, media: k ? n.suma / k : null, k, t0: n.t0, dur: t - n.t0 };
      }
      if (this.eco && t < this.eco.hasta) return { modo: 'eco', midi: this.eco.midi, cents: this.eco.cents };
      return { modo: 'nada' };
    }

    /* Al parar: cierra la nota que estuviera sonando */
    termina() { this._cierra(); this.eco = null; }
  }

  g.Afinador = { Seguidor, ATAQUE_MS, MIN_NOTA_MS };
})(typeof window !== 'undefined' ? window : globalThis);
