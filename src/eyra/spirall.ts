import * as THREE from 'three'
import { KHAED, khorn, KL, kvidd, TH } from './snid'

/** Miðlína kuðungsins sem má rúlla upp. m er 1 þegar hann er rúllaður og 0 þegar hann er beinn. Einingin er 10 mm.
 * Hornið er margfaldað með m og leiðin heilduð, svo lengdin helst alltaf sú sama. */
export class Spirall {
  c: Float32Array; o: Float32Array; m = -1
  /** Þversniðið er stækkað þegar kuðungurinn er beinn, annars væri hann eins og þráður. */
  x = 1
  constructor(public n = 300) { this.c = new Float32Array(n * 3); this.o = new Float32Array(n * 3) }
  setja(m: number) {
    if (Math.abs(m - this.m) < 1e-4) return false; this.m = m; this.x = 1 + 1.9 * (1 - m)
    const { n, c, o } = this, ds = KL / 10 / (n - 1), f0 = (-Math.PI / 2) * m; let x = 0, y = 0; const lo = [9, 9], hi = [-9, -9]
    for (let i = 0; i < n; i++) { const s = i / (n - 1), f = f0 + m * khorn(s), k = i * 3; c[k] = x; c[k + 1] = y; c[k + 2] = (m * KHAED * khorn(s)) / TH / 10; o[k] = Math.sin(f); o[k + 1] = -Math.cos(f); o[k + 2] = 0; lo[0] = Math.min(lo[0], x); hi[0] = Math.max(hi[0], x); lo[1] = Math.min(lo[1], y); hi[1] = Math.max(hi[1], y); x += Math.cos(f) * ds; y += Math.sin(f) * ds }
    const mx = (lo[0] + hi[0]) / 2, my = (lo[1] + hi[1]) / 2; for (let i = 0; i < n; i++) { c[i * 3] -= mx; c[i * 3 + 1] -= my } return true
  }
  /** Punktur í þversniði: u út frá öxlinum og a eftir honum, í mm. */
  punktur(s: number, u: number, a: number, v: THREE.Vector3) { u *= this.x; a *= this.x; const q = Math.min(this.n - 1.001, Math.max(0, s * (this.n - 1))), i = Math.floor(q), t = q - i, k = i * 3, { c, o } = this, g = (A: Float32Array, j: number) => A[k + j] + (A[k + 3 + j] - A[k + j]) * t; return v.set(g(c, 0) + (g(o, 0) * u) / 10, g(c, 1) + (g(o, 1) * u) / 10, g(c, 2) + a / 10) }
}
/** Renningur eftir spíralnum. f gefur þversnið [u, a] í mm fyrir s og hlutfall v þvert yfir. */
export class Renningur {
  geo = new THREE.BufferGeometry(); private v = new THREE.Vector3()
  constructor(public n: number, public m: number, litir = false, public s0 = 0, public s1 = 1) {
    const I: number[] = []; for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const a = i * (m + 1) + j, b = a + m + 1; I.push(a, b, a + 1, a + 1, b, b + 1) }
    this.geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array((n + 1) * (m + 1) * 3), 3)); if (litir) this.geo.setAttribute('color', new THREE.BufferAttribute(new Float32Array((n + 1) * (m + 1) * 3), 3)); this.geo.setIndex(I)
  }
  uppfaera(S: Spirall, f: (s: number, v: number) => [number, number]) { const P = this.geo.attributes.position as THREE.BufferAttribute; for (let i = 0; i <= this.n; i++) for (let j = 0; j <= this.m; j++) { const s = this.s0 + (this.s1 - this.s0) * (i / this.n), [u, a] = f(s, j / this.m); S.punktur(s, u, a, this.v); P.setXYZ(i * (this.m + 1) + j, this.v.x, this.v.y, this.v.z) } P.needsUpdate = true; this.geo.computeVertexNormals(); this.geo.computeBoundingSphere() }
}
/** Þversnið hólfanna í mm. Grunnhimnan er mjó við gluggana og breið við toppinn. */
export const RO = (s: number) => kvidd(s) * 0.95
export const GB = (s: number) => 0.15 + 0.5 * s, brun = (s: number) => RO(s) * 0.93 - GB(s)
