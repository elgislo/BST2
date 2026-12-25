import { mjuk } from './form'

/** Rennsli í mjúku röri. Veggurinn breytir vídd, innihaldið verður að víkja og þrýstingurinn er jafn í báðum endum.
 *  A(x) er flatarmál holsins. Q fæst úr samfellu, dA/dt + dQ/dx = 0, og fastinn úr því að þrýstifallið í heild sé núll, þar sem fallið er í hlutfalli við Q/A². */
export class Rennsli {
  a: Float32Array; private a0: Float32Array; q: Float32Array; u: Float32Array; private fyrst = true
  constructor(public n: number, public l: number) { this.a = new Float32Array(n + 1); this.a0 = new Float32Array(n + 1); this.q = new Float32Array(n + 1); this.u = new Float32Array(n + 1) }
  x(k: number) { return -this.l / 2 + (this.l * k) / this.n }
  skref(r: (x: number) => number, dt: number) {
    const { n, a, a0, q, u } = this, dx = this.l / n
    for (let k = 0; k <= n; k++) { a0[k] = a[k]; a[k] = r(this.x(k)) ** 2 }
    if (this.fyrst || dt <= 0) { this.fyrst = false; u.fill(0); return }
    let s = 0, t = 0, v = 0; for (let k = 0; k <= n; k++) { if (k) s -= ((a[k] - a0[k] + a[k - 1] - a0[k - 1]) / (2 * dt)) * dx; q[k] = s; const w = 1 / (a[k] * a[k]); t += s * w; v += w }
    const q0 = -t / v; for (let k = 0; k <= n; k++) { q[k] += q0; u[k] = q[k] / a[k] }
  }
  hradi(x: number) { const k = Math.min(this.n - 0.001, Math.max(0, ((x + this.l / 2) / this.l) * this.n)), i = Math.floor(k); return this.u[i] + (this.u[i + 1] - this.u[i]) * (k - i) }
}
export interface Klipa { x: number; t: number; v: number; b: number; l: number; d: number }
/** Hve mikið klípa kreistir á staðnum x. v er hraði hennar, b breiddin, l endingin og d dýptin. */
export const klipa = (k: Klipa, x: number) => { const h = mjuk(0, 0.32, k.t / k.l) * (1 - mjuk(0.6, 1, k.t / k.l)), e = (x - k.x - k.v * k.t) / k.b; return k.d * h * Math.exp(-e * e) }
