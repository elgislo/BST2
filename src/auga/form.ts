import * as THREE from 'three'

/** 1 eining = 4 mm í öllum þverskurðum augans. Sjónásinn er x-ásinn og hornhimnan snýr að -x. */
export const MM = 0.25
export type P2 = [number, number]
/** Hvelfdur snúðhlutur: lokaður prófíll [x, r] í mm er snúinn um x-ásinn. Hálfur með skurðflötum í z = 0 eða heill hringur. */
export class Snid {
  geo = new THREE.BufferGeometry()
  private P: THREE.BufferAttribute; private N: THREE.BufferAttribute; private loki = false; private hl: number
  constructor(public n: number, public m = 56, public heill = false) {
    this.hl = n * (m + 1)
    const v = this.hl + (heill ? 0 : 2 * n), I: number[] = [], U = new Float32Array(v * 2)
    this.P = new THREE.BufferAttribute(new Float32Array(v * 3), 3); this.N = new THREE.BufferAttribute(new Float32Array(v * 3), 3)
    for (let j = 0; j <= m; j++) for (let i = 0; i < n; i++) { U[(j * n + i) * 2] = j / m; U[(j * n + i) * 2 + 1] = i / n; if (j < m) { const a = j * n + i, b = j * n + ((i + 1) % n), c = a + n, d = b + n; I.push(a, b, c, b, d, c) } }
    this.geo.setAttribute('position', this.P); this.geo.setAttribute('normal', this.N); this.geo.setAttribute('uv', new THREE.BufferAttribute(U, 2)); this.geo.setIndex(I)
  }
  /** bylgja breytir geislanum eftir horni, til dæmis fyrir fellingar. */
  set(p: P2[], bylgja?: (phi: number, i: number) => number) {
    const { n, m, heill } = this, P = this.P.array as Float32Array, N = this.N.array as Float32Array, sp = heill ? Math.PI * 2 : Math.PI
    let fl = 0; for (let i = 0; i < n; i++) { const a = p[i], b = p[(i + 1) % n]; fl += a[0] * b[1] - b[0] * a[1] }
    const s = fl > 0 ? 1 : -1
    for (let i = 0; i < n; i++) {
      const a = p[(i + n - 1) % n], b = p[(i + 1) % n], tx = b[0] - a[0], tr = b[1] - a[1], l = Math.hypot(tx, tr) || 1, nx = (s * tr) / l, nr = (-s * tx) / l
      for (let j = 0; j <= m; j++) { const f = (j / m) * sp, c = Math.cos(f), q = -Math.sin(f), k = (j * n + i) * 3, r = Math.max(0, p[i][1] + (bylgja?.(f, i) ?? 0)) * MM; P[k] = p[i][0] * MM; P[k + 1] = r * c; P[k + 2] = r * q; N[k] = nx; N[k + 1] = nr * c; N[k + 2] = nr * q }
      if (!heill) for (let h = 0; h < 2; h++) { const k = (this.hl + h * n + i) * 3; P[k] = p[i][0] * MM; P[k + 1] = (h ? -1 : 1) * Math.max(0, p[i][1] + (bylgja?.(h * Math.PI, i) ?? 0)) * MM; P[k + 2] = 0; N[k] = 0; N[k + 1] = 0; N[k + 2] = 1 }
    }
    if (!this.loki) {
      const I = Array.from(this.geo.index!.array), a = new THREE.Vector3(), b = new THREE.Vector3()
      // hliðarnar vísa út
      if (s > 0) for (let i = 0; i < I.length; i += 3) { const t = I[i]; I[i] = I[i + 1]; I[i + 1] = t }
      if (!heill) { const F = THREE.ShapeUtils.triangulateShape(p.map(([x, r]) => new THREE.Vector2(x, r)), []); for (const [x, y, z] of F) { const [A, B, C] = [p[x], p[y], p[z]]; a.set(B[0] - A[0], B[1] - A[1], 0); b.set(C[0] - A[0], C[1] - A[1], 0); const u = a.cross(b).z > 0, o = this.hl; I.push(...(u ? [o + x, o + y, o + z] : [o + x, o + z, o + y]), ...(u ? [o + n + x, o + n + z, o + n + y] : [o + n + x, o + n + y, o + n + z])) } }
      this.geo.setIndex(I); this.loki = true
    }
    this.P.needsUpdate = true; this.N.needsUpdate = true; this.geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 5)
    return this
  }
}
const bil = (n: number, f: (u: number) => P2): P2[] => Array.from({ length: n + 1 }, (_, i) => f(i / n))
/** Skel með miðju í uppruna: geislar R1 (ytri) og R2 frá horni a0 til a1, þar sem 0 er aftast. */
export const skel = (R1: number, R2: number, a0: number, a1: number, n = 40, thynn = 0): P2[] => [
  ...bil(n, (u) => { const a = a0 + (a1 - a0) * u; return [R1 * Math.cos(a), R1 * Math.sin(a)] }),
  ...bil(n, (u) => { const a = a1 + (a0 - a1) * u, r = R2 + thynn * Math.max(0, u < 0.12 ? 1 - u / 0.12 : 0) * (R1 - R2); return [r * Math.cos(a), r * Math.sin(a)] }),
]
/** Mál augans í mm. */
export const AUGA = { R: 12, HV: 11.05, AE: 10.6, SJ: 10.1, LIMB: Math.PI - Math.asin(5.8 / 12), ORA: 2.12, xC: -13.08, rC: 7.8 }
export const HORN_X = (r: number, inn = 0) => AUGA.xC + inn + (AUGA.rC - Math.sqrt(Math.max(0, AUGA.rC ** 2 - r * r)))
export const hvitaP = (R = AUGA.R): P2[] => { const k = R / 12; return skel(12 * k, 11.05 * k, 0, AUGA.LIMB, 46) }
export const hornhimnaP = (): P2[] => [...bil(26, (u) => { const r = 5.8 * (1 - u); return [HORN_X(r), r] as P2 }), ...bil(26, (u) => { const r = 5.15 * u; return [HORN_X(r, 0.62), r] as P2 })]
/** Augasteinn. s = 0 við fjarsýn og 1 við mestu stillingu í ungu auga. */
export const linsuMal = (s: number) => ({ xm: -7.95 - 0.22 * s, re: 4.75 - 0.42 * s, fr: 1.55 + 0.62 * s, af: 2.05 + 0.14 * s })
export function linsaP(s: number, n = 64): P2[] {
  const { xm, re, fr, af } = linsuMal(s)
  return Array.from({ length: n }, (_, i) => { const a = (i / (n - 1)) * Math.PI, c = Math.cos(a), r = Math.sin(a), d = c < 0 ? fr : af; return [xm + d * Math.sign(c) * Math.abs(c) ** 1.12, re * r ** 0.93] as P2 })
}
/** Lithimna. p er geisli sjáaldursins í mm. */
export function litaP(p: number, s = 0, n = 18): P2[] {
  const fr = linsuMal(s), linsaX = (r: number) => fr.xm - fr.fr * Math.sqrt(Math.max(0, 1 - (r / fr.re) ** 2)), x = (r: number) => { const u = (r - p) / (6.05 - p); return Math.min(-9.35 + 0.18 * u, linsaX(p) - 0.42) * (1 - u ** 2) + -9.3 * u ** 2 }
  return [...bil(n, (u) => { const r = p + (6.05 - p) * u; return [x(r) - 0.22 - 0.12 * Math.sin(Math.PI * Math.min(1, u * 1.6)) , r] as P2 }), ...bil(n, (u) => { const r = 6.05 + (p - 6.05) * u; return [x(r) + 0.16, r] as P2 })]
}
/** Brárbaugur í sneið. s dregur tindinn inn á við eins og vöðvinn gerir. */
export const brarP = (s: number): P2[] => { const d = 0.62 * s, h = (a: number, R: number): P2 => [R * Math.cos(a), R * Math.sin(a)]
  return [h(2.6, 11.0), h(2.5, 11.0), h(2.4, 11.0), h(2.3, 11.0), h(2.2, 11.0), h(2.1, 11.0), h(2.1, 10.55), h(2.18, 10.3), h(2.26, 9.95), [-6.9 - 0.2 * s, 7.15 - d * 0.6], [-7.6 - 0.25 * s, 6.45 - d], [-8.25 - 0.3 * s, 6.12 - d], [-8.8 - 0.25 * s, 6.15 - d * 0.8], [-9.15, 6.3 - d * 0.3]] }
/** Festing beltisþráða á brárbaug og á augasteini. */
export const festing = (s: number) => { const l = linsuMal(s); return { b: [-8.0 - 0.28 * s, 6.3 - 0.6 * s] as P2, f: [l.xm - 0.62, l.re * 0.93] as P2, a: [l.xm + 0.62, l.re * 0.93] as P2 } }
export const hlaupP = (s = 0): P2[] => { const l = linsuMal(s); return [...bil(40, (u) => { const a = 2.16 * u; return [10.05 * Math.cos(a), 10.05 * Math.sin(a)] as P2 }), [-7.0, 7.0], [l.xm + 0.3, l.re + 0.5], ...bil(18, (u) => { const r = (l.re + 0.1) * (1 - u); return [l.xm + 0.12 + l.af * Math.sqrt(Math.max(0, 1 - (r / (l.re + 0.12)) ** 2)), r] as P2 })] }
