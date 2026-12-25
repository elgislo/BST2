import * as THREE from 'three'
import { mjuk } from '../svid/Leiksvid'

export type Vodvi = 'efri' | 'nedri' | 'mid' | 'hlid' | 'efriska' | 'nedriska'
export type Taug = 'III' | 'IV' | 'VI'
export const VODVAR: Vodvi[] = ['efri', 'nedri', 'mid', 'hlid', 'efriska', 'nedriska']
export const TAUG: Record<Vodvi, Taug> = { efri: 'III', nedri: 'III', mid: 'III', hlid: 'VI', efriska: 'IV', nedriska: 'III' }
const G = Math.PI / 180
/** Hve mikið hver vöðvi vinnur þegar augað vísar ab út frá nefinu og el upp (radíanar). Beinu vöðvarnir ráða lóðréttu hreyfingunni þegar augað vísar út en skávöðvarnir þegar það vísar að nefinu. */
export function virkni(ab: number, el: number): Record<Vodvi, number> {
  const a = ab / (32 * G), e = el / (27 * G), w = mjuk(-0.75, 0.75, a), t = 0.14, k = (x: number) => Math.min(1, Math.max(0.02, x)), upp = Math.max(0, e), nid = Math.max(0, -e), s = 0.12 + 0.88 * w, o = 0.12 + 0.88 * (1 - w)
  return { hlid: k(t + a), mid: k(t - a), efri: k(t + (upp - 0.6 * nid) * s), nedriska: k(t + (upp - 0.6 * nid) * o), nedri: k(t + (nid - 0.6 * upp) * s), efriska: k(t + (nid - 0.6 * upp) * o) }
}
/** Hvert augað kemst þegar taug er rofin. */
export function lomun(ab: number, el: number, taug: Taug | null): [number, number] {
  if (taug === 'III') return [Math.max(17 * G, 17 * G + ab * 0.45), Math.min(-9 * G, -11 * G + el * 0.2)]
  if (taug === 'VI') return [Math.min(0, ab), el]
  if (taug === 'IV') return [ab, el < 0 ? el * (0.18 + 0.82 * mjuk(-0.6, 0.5, ab / (32 * G))) : el]
  return [ab, el]
}
const VAEGI: Record<Vodvi, (x: number, y: number, z: number) => number> = {
  efri: (_, _y, z) => mjuk(-0.1, 0.03, z), nedri: (_, _y, z) => mjuk(-0.1, 0.03, z), mid: (_, _y, z) => mjuk(-0.1, 0.03, z), hlid: (_, _y, z) => mjuk(-0.1, 0.03, z),
  efriska: (x, _y, z) => mjuk(0.13, 0.04, x) * mjuk(-0.15, -0.08, z), nedriska: (x) => mjuk(0.11, -0.03, x),
}
/** Vöðvi úr líkaninu sem fylgir auganu. Festan snýst með augnknettinum en upptökin sitja kyrr. */
export class Vodvamot {
  geo: THREE.BufferGeometry; private p: Float32Array; private n: Float32Array; private w: Float32Array; private b: Float32Array; private sidast = [9, 9, 9]
  constructor(frum: THREE.BufferGeometry, id: Vodvi) {
    const P = frum.attributes.position, N = frum.attributes.normal, c = P.count; this.p = new Float32Array(c * 3); this.n = new Float32Array(c * 3); this.w = new Float32Array(c); this.b = new Float32Array(c)
    for (let i = 0; i < c; i++) { const x = P.getX(i), y = P.getY(i), z = P.getZ(i); this.p.set([x, y, z], i * 3); this.n.set([N.getX(i), N.getY(i), N.getZ(i)], i * 3); this.w[i] = VAEGI[id](x, y, z); this.b[i] = id === 'nedriska' ? Math.exp(-(((x - 0.05) / 0.07) ** 2)) : Math.exp(-(((z + 0.17) / 0.075) ** 2)) }
    this.geo = new THREE.BufferGeometry(); this.geo.setAttribute('position', new THREE.BufferAttribute(this.p.slice(), 3)); this.geo.setAttribute('normal', new THREE.BufferAttribute(this.n.slice(), 3)); if (frum.index) this.geo.setIndex(frum.index); this.geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 0.6)
  }
  set(ab: number, el: number, a: number) {
    const s = this.sidast; if (Math.abs(s[0] - ab) + Math.abs(s[1] - el) + Math.abs(s[2] - a) < 0.002) return; this.sidast = [ab, el, a]
    const e = new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(-el, -ab, 0, 'YXZ')).elements, S = this.geo.attributes.position.array as Float32Array, { p, n, w, b } = this
    for (let i = 0; i < w.length; i++) { const j = i * 3, x = p[j], y = p[j + 1], z = p[j + 2], k = w[i], X = x + (e[0] * x + e[4] * y + e[8] * z - x) * k, Y = y + (e[1] * x + e[5] * y + e[9] * z - y) * k, Z = z + (e[2] * x + e[6] * y + e[10] * z - z) * k, r = Math.sqrt((x * x + y * y + z * z) / (X * X + Y * Y + Z * Z || 1)), t = b[i] * (a - 0.14) * 0.011; S[j] = X * r + n[j] * t; S[j + 1] = Y * r + n[j + 1] * t; S[j + 2] = Z * r + n[j + 2] * t }
    this.geo.attributes.position.needsUpdate = true
  }
}
