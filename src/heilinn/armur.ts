/** Leysir liðamót vinstri handleggsins út frá stað handarinnar, svo hermunin geti hreyft höndina frjálst. Notar líkamann úr stoðkerfinu. */
import * as THREE from 'three'
import { LK, faera, lidfylki, stada, type Drog, type Limir } from '../stodkerfi/vodvar/likan'
import type { P3 } from '../sjukdomar/Senur'

/** Miðja glassins í lófanum, í hnitum handarinnar, og stefnan sem snýr upp þegar haldið er á því. */
export const LOFI: P3 = [2.75, -2.5, 1.85], UPP = new THREE.Vector3(1, 0, 0)
/** Situr við borð með hægri hönd í kjöltu. */
export const SITUR: Drog = { laust: 3, rot: [0, 0, 0], bak: [3, 0, 0], hofud: [8, 6, 0], b: { mx: -86, mz: 5, hne: 88, flatt: true }, h: { mx: -86, mz: 5, hne: 88, flatt: true, ox: -10, oz: 20, olnb: 64, velta: 165, oy: -4, ux: 4, fi: 14, kj: 18 } }
/** Fingurnir í hvíld, opnir og utan um glasið: fi, kj, fi2, kj2, th. Gripið er mælt á móti neti handarinnar svo enginn fingur fari inn í glasið. */
const FINGUR = [[20, 34, 20, 34, 16], [4, 12, 4, 12, -26], [27.3, 40.6, 23.1, 39, -19.3]]
export const GLAS_R: [number, number] = [0.37, 0.32]
const HEITI = ['ox', 'oz', 'oy', 'olnb', 'velta', 'ux', 'uz'] as const
type Lidur = (typeof HEITI)[number]
const SLAKT: Record<Lidur, number> = { ox: -42, oz: 8, oy: -8, olnb: 62, velta: 88, ux: 12, uz: 0 }
const MORK: Record<Lidur, [number, number]> = { ox: [-110, 30], oz: [-12, 55], oy: [-70, 45], olnb: [4, 140], velta: [20, 150], ux: [-45, 55], uz: [-22, 28] }
const VOG: Record<Lidur, number> = { ox: 1, oz: 1.6, oy: 1.2, olnb: 0.7, velta: 1.3, ux: 2, uz: 2.4 }
const K0 = 12, I = HEITI.map((h) => K0 + LK.indexOf(h)), FI = K0 + LK.indexOf('fi'), KJ = K0 + LK.indexOf('kj'), TH = K0 + LK.indexOf('th'), F2 = K0 + LK.indexOf('fi2'), K2 = K0 + LK.indexOf('kj2')

export class Armur {
  a: Float32Array
  private F: [THREE.Matrix4[], THREE.Matrix4[]] = [0, 1].map(() => Array.from({ length: 17 }, () => new THREE.Matrix4())) as [THREE.Matrix4[], THREE.Matrix4[]]
  private st = new THREE.Vector3(); private p = new THREE.Vector3(); private u = new THREE.Vector3()
  constructor(d: Drog = SITUR) { this.a = stada({ ...d, v: { ...d.v, ...(SLAKT as Limir) } }) }
  private villa(mark: P3, r: number[]) {
    lidfylki(this.a, this.F, this.st); faera(this.F, 0, 7, LOFI, this.p); this.u.copy(UPP).transformDirection(this.F[0][7])
    r[0] = this.p.x - mark[0]; r[1] = this.p.y - mark[1]; r[2] = this.p.z - mark[2]; r[3] = this.u.x * 0.8; r[4] = (this.u.y - 1) * 0.8; r[5] = this.u.z * 0.8
  }
  /** Færir höndina að marki. grip er 0 í hvíld, 1 þegar höndin er opin og 2 þegar hún heldur um glasið. Skilar skekkjunni. */
  leysa(mark: P3, grip: number, umf = 3) {
    const r0 = new Array<number>(6), r1 = new Array<number>(6), n = 7, J = Array.from({ length: n }, () => new Array<number>(6))
    const A = FINGUR[grip < 1 ? 0 : 1], B = FINGUR[grip < 1 ? 1 : 2], u = grip < 1 ? grip : grip - 1;[FI, KJ, F2, K2, TH].forEach((k, i) => { this.a[k] = A[i] + (B[i] - A[i]) * u })
    for (let q = 0; q < umf; q++) {
      this.villa(mark, r0)
      for (let i = 0; i < n; i++) { const v = this.a[I[i]]; this.a[I[i]] = v + 1; this.villa(mark, r1); this.a[I[i]] = v; for (let k = 0; k < 6; k++) J[i][k] = r1[k] - r0[k] }
      // (JᵀJ + D) d = −Jᵀr − D₂(q − slakt)
      const M = Array.from({ length: n }, (_, i) => { const w = Array.from({ length: n + 1 }, (_, j) => j < n ? J[i].reduce((s, x, k) => s + x * J[j][k], 0) : 0); const c = 2.2e-6 * VOG[HEITI[i]]; w[i] += c + 4e-6; w[n] = -J[i].reduce((s, x, k) => s + x * r0[k], 0) - c * (this.a[I[i]] - SLAKT[HEITI[i]]); return w })
      for (let i = 0; i < n; i++) { let b = i; for (let j = i + 1; j < n; j++) if (Math.abs(M[j][i]) > Math.abs(M[b][i])) b = j; [M[i], M[b]] = [M[b], M[i]]; for (let j = 0; j < n; j++) if (j !== i) { const f = M[j][i] / M[i][i]; for (let k = i; k <= n; k++) M[j][k] -= f * M[i][k] } }
      for (let i = 0; i < n; i++) { const [a, b] = MORK[HEITI[i]]; this.a[I[i]] = Math.max(a, Math.min(b, this.a[I[i]] + Math.max(-14, Math.min(14, M[i][n] / M[i][i])))) }
    }
    this.villa(mark, r0); return Math.hypot(r0[0], r0[1], r0[2])
  }
  punktur(lidur: number, p: P3, ut: THREE.Vector3) { return faera(this.F, 0, lidur, p, ut) }
  lidir() { return Object.fromEntries(HEITI.map((h, i) => [h, Math.round(this.a[I[i]])])) }
}
