import { hljodkerfi } from '../eyra/hljod'

/** Einföld eftirmynd raddar: tónn úr raddböndunum fer í gegnum þrjár síur sem herma eftir holrúmunum fyrir ofan. Styrkurinn er alltaf lágur. */
export class Rodd {
  private k = hljodkerfi(); private o: OscillatorNode; private sud: AudioBufferSourceNode; private tonn: GainNode; private loft: GainNode; private ut: GainNode; private s: BiquadFilterNode[]
  constructor(f0: number, formantar: number[], v = 0.5) {
    const k = this.k, n = 40, re = new Float32Array(n), im = new Float32Array(n); for (let i = 1; i < n; i++) im[i] = 1 / i ** 1.35
    this.o = k.createOscillator(); this.o.setPeriodicWave(k.createPeriodicWave(re, im)); this.o.frequency.value = f0
    const b = k.createBuffer(1, k.sampleRate * 2, k.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1
    this.sud = k.createBufferSource(); this.sud.buffer = b; this.sud.loop = true
    this.tonn = k.createGain(); this.loft = k.createGain(); this.loft.gain.value = 0.01; this.ut = k.createGain(); this.ut.gain.value = 0
    this.o.connect(this.tonn); this.sud.connect(this.loft)
    this.s = formantar.map((f, i) => { const q = k.createBiquadFilter(), g = k.createGain(); q.type = 'bandpass'; q.frequency.value = f; q.Q.value = f / [70, 100, 150][i]; g.gain.value = [1, 0.7, 0.4][i]; this.tonn.connect(q); this.loft.connect(q); q.connect(g); g.connect(this.ut); return q })
    this.ut.connect(k.destination); this.o.start(); this.sud.start(); this.styrkur(v)
  }
  tidni(f: number) { this.o.frequency.setTargetAtTime(f, this.k.currentTime, 0.04) }
  formantar(l: number[]) { l.forEach((f, i) => { this.s[i].frequency.setTargetAtTime(f, this.k.currentTime, 0.06); this.s[i].Q.setTargetAtTime(f / [70, 100, 150][i], this.k.currentTime, 0.06) }) }
  styrkur(v: number) { this.ut.gain.setTargetAtTime(0.05 + 0.13 * v, this.k.currentTime, 0.05) }
  /** Andardráttur í röddinni: 0 er hreinn tónn og 1 er hvísl. */
  hasi(x: number) { this.loft.gain.setTargetAtTime(0.01 + 0.4 * x, this.k.currentTime, 0.05); this.tonn.gain.setTargetAtTime(1 - 0.95 * x, this.k.currentTime, 0.05) }
  haetta() { const n = this.k.currentTime; this.ut.gain.setTargetAtTime(0, n, 0.04); this.o.stop(n + 0.3); this.sud.stop(n + 0.3) }
}
