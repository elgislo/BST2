/** Hljóð úr vafranum. Ekkert heyrist fyrr en ýtt er á takka og styrkurinn er alltaf lágur. */
let c: AudioContext | null = null
export const hljodkerfi = () => { c ??= new AudioContext(); void c.resume(); return c }
/** Tónn sem má færa til og stöðva. pan er hljóð til hægri: seinkun í sekúndum og styrkmunur í dB, jákvætt þegar hægra eyrað er á undan. */
export class Tonn {
  private o: AudioScheduledSourceNode; private h: GainNode; private q: OscillatorNode | null = null
  constructor(f: number | 'suð', { v = 0.05, itd = 0, ild = 0, t }: { v?: number; itd?: number; ild?: number; t?: number } = {}) {
    const k = hljodkerfi(); this.h = k.createGain(); this.h.gain.value = 0; this.h.gain.setTargetAtTime(v, k.currentTime, 0.03)
    if (f === 'suð') { const b = k.createBuffer(1, k.sampleRate * 2, k.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (i % 8000 < 4200 ? Math.min(1, (i % 8000) / 200, (4200 - (i % 8000)) / 200) : 0); const s = k.createBufferSource(); s.buffer = b; s.loop = true; this.o = s } else { this.q = k.createOscillator(); this.q.frequency.value = f; this.o = this.q }
    const s = k.createChannelMerger(2); for (const e of [0, 1]) { const g = k.createGain(), d = k.createDelay(0.01), mark = e ? 1 : -1; g.gain.value = 10 ** (Math.min(0, mark * ild) / 20); d.delayTime.value = Math.max(0, -mark * itd); this.o.connect(g); g.connect(d); d.connect(s, 0, e) }
    s.connect(this.h); this.h.connect(k.destination); this.o.start(); if (t) this.haetta(t)
  }
  tidni(f: number) { this.q?.frequency.setTargetAtTime(f, c!.currentTime, 0.02) }
  haetta(eftir = 0) { const n = c!.currentTime + eftir; this.h.gain.setTargetAtTime(0, n, 0.04); this.o.stop(n + 0.3) }
}
/** Staður tíðni á grunnhimnunni sem hlutfall lengdar frá grunni (Greenwood 1990). */
export const stadur = (f: number) => Math.min(1, Math.max(0, 1 - Math.log10(f / 165.4 + 0.88) / 2.1))
export const tidni = (s: number) => 165.4 * (10 ** (2.1 * (1 - s)) - 0.88)
export const tala = (x: number, n = 0) => { const [h, b] = Math.abs(x).toFixed(n).split('.'); return (x < 0 ? '−' : '') + h.replace(/\B(?=(\d{3})+$)/g, '.') + (b ? ',' + b : '') }
/** Námundað svo talan sé læsileg. */
export const hz = (f: number) => { const s = f >= 10000 ? 500 : f >= 1000 ? 100 : f >= 200 ? 10 : 5; return tala(Math.round(f / s) * s) + ' Hz' }
