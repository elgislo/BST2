import * as THREE from 'three'
import { mergeGeometries, mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js'
import type { P3 } from '../sjukdomar/Senur'
import { keyra, type Verk } from '../svid/sneidar'

/** Fjarlægðarfall frumu: neikvætt inni í henni. */
type Fall = (p: THREE.Vector3) => number
const smax = (a: number, b: number, k: number) => { const h = Math.max(0, k - Math.abs(a - b)) / k; return Math.max(a, b) + h * h * k * 0.25 }
/** Kúlunetið sem hver fruma er mótuð úr, eitt fyrir hverja nákvæmni. */
const KULUR = new Map<number, THREE.BufferGeometry>()
function kulunet(nakv: number) { let m = KULUR.get(nakv); if (!m) { const g = new THREE.IcosahedronGeometry(1, nakv); g.deleteAttribute('uv'); g.deleteAttribute('normal'); KULUR.set(nakv, m = mergeVertices(g, 1e-4)) } return m.clone() }
/** Rúnnuð fruma með sléttum hliðum að grönnunum. Yfirborðið er fundið með leit út frá miðju hennar. */
export function fruma(c: THREE.Vector3, granni: THREE.Vector3[], auka: Fall[], { bil = 0.04, k = 0.35, nakv = 9, hamark = 6 } = {}) {
  const m = kulunet(nakv), P = m.attributes.position, u = new THREE.Vector3(), p = new THREE.Vector3(), fl = granni.map((q) => { const n = q.clone().sub(c), l = n.length(); return { n: n.divideScalar(l), h: l / 2 - bil } }), N = fl.length, H = Float64Array.from(fl, (x) => x.h), un = new Float64Array(N)
  // Aðeins formerkið skiptir máli og talan lækkar aldrei, svo hætt er um leið og punkturinn er kominn út fyrir.
  const f = (t: number) => { let d = -9; for (let j = 0; j < N; j++) { const b = un[j] * t - H[j], m = d - b; if (m <= -k) d = b; else if (m < k) { const h = (k - Math.abs(m)) / k; d = Math.max(d, b) + h * h * k * 0.25 } if (d >= 0) return d } p.copy(c).addScaledVector(u, t); for (const a of auka) { d = smax(d, a(p), k); if (d >= 0) return d } return d }
  for (let i = 0; i < P.count; i++) { u.fromBufferAttribute(P, i).normalize(); for (let j = 0; j < N; j++) un[j] = u.dot(fl[j].n); let lo = 0, hi = 0.1; while (hi < hamark && f(hi) < 0) { lo = hi; hi += 0.25 } for (let j = 0; j < 12; j++) { const t = (lo + hi) / 2; if (f(t) < 0) lo = t; else hi = t } p.copy(c).addScaledVector(u, lo); P.setXYZ(i, p.x, p.y, p.z) }
  m.computeVertexNormals(); return m
}
export const kulan = (r: number, m = new THREE.Vector3()): Fall => (p) => p.distanceTo(m) - r
export const utanKulu = (r: number, m = new THREE.Vector3()): Fall => (p) => r - p.distanceTo(m)

export interface Fruman { c: THREE.Vector3; geo: THREE.BufferGeometry }
/** Kirtilblaðra: frumur raðast í kúlu utan um hol. syna velur hvaða frumur eru sýndar svo sjáist inn. */
export function* bladraVerk(n: number, r0: number, r1: number, syna: (c: THREE.Vector3) => boolean, o: Parameters<typeof fruma>[3] = {}): Verk<Fruman[]> {
  const c = Array.from({ length: n }, (_, i) => { const y = 1 - (2 * i + 1) / n, r = Math.sqrt(1 - y * y), w = i * 2.399963; return new THREE.Vector3(Math.cos(w) * r, y, Math.sin(w) * r).multiplyScalar((r0 + r1) / 2) })
  const u: Fruman[] = []; for (const x of c.filter(syna)) { u.push({ c: x, geo: fruma(x, c.filter((q) => q !== x && q.distanceTo(x) < r1 * 1.4), [kulan(r1), utanKulu(r0)], { nakv: 7, ...o }) }); yield }
  return u
}
export const bladra = (...a: Parameters<typeof bladraVerk>) => keyra(bladraVerk(...a))
/** Gangur eftir x-ás: hringir af frumum. bogi(i) er horn miðað við +z; opnað er framan á rörið. */
export function* gangurVerk(x0: number, lengd: number, r0: number, r1: number, hringir: number, um: number, op: number, o: Parameters<typeof fruma>[3] = {}): Verk<Fruman[]> {
  const dx = lengd / hringir, R = (r0 + r1) / 2, stad = (i: number, j: number) => { const w = ((j + (i % 2) / 2) / um) * Math.PI * 2; return new THREE.Vector3(x0 + (i + 0.5) * dx, Math.sin(w) * R, Math.cos(w) * R) }, u: Fruman[] = []
  for (let i = 0; i < hringir; i++) for (let j = 0; j < um; j++) { const c = stad(i, j), w = Math.abs(Math.atan2(c.y, c.z)); if (w < op) continue
    const gr: THREE.Vector3[] = []; for (const a of [-1, 0, 1]) for (let b = 0; b < um; b++) { const q = stad(i + a, b); if ((a || b !== j) && q.distanceTo(c) < R * 1.9) gr.push(q) }
    u.push({ c, geo: fruma(c, gr, [(p) => Math.hypot(p.y, p.z) - r1, (p) => r0 - Math.hypot(p.y, p.z)], { nakv: 6, ...o }) }); yield }
  return u
}
export const gangur = (...a: Parameters<typeof gangurVerk>) => keyra(gangurVerk(...a))
export const saman = (f: Fruman[]) => (f.length ? mergeGeometries(f.map((x) => x.geo))! : new THREE.BufferGeometry())
/** Kjarnar frumnanna, dálítið nær botninum en miðju. */
export const kjarnar = (f: Fruman[], r: number, ut: (c: THREE.Vector3) => P3) => saman(f.map((x) => ({ c: x.c, geo: new THREE.SphereGeometry(r, 16, 12).translate(...ut(x.c)) })))

/* ---------- Skorin blaðra: fimm frumur í fremri röð utan um holið ---------- */
/** Miðja holsins, innri og ytri geisli og skurðflöturinn. */
export const SNIDMID = new THREE.Vector3(0, 7.4, 0), INNRI = 3.4, YTRI = 11, SKURD = 0.7
/** Staður í sniðinu: w er horn frá miðfrumunni og r fjarlægð frá miðju holsins. */
export const ut = (w: number, r: number, z = 0) => new THREE.Vector3(Math.sin(w) * r, SNIDMID.y - Math.cos(w) * r, z)
export function frumusnid(): Fruman[] {
  const c = [-2, -1, 0, 1, 2].flatMap((i) => [ut(i * 0.6, 7.3, -1.2), ut((i + 0.5) * 0.6, 7.3, -5)]), R = (p: THREE.Vector3) => Math.hypot(p.x, p.y - SNIDMID.y)
  return c.map((x) => ({ c: x, geo: fruma(x, c.filter((q) => q !== x && q.distanceTo(x) < 9), [(p) => R(p) - YTRI, (p) => INNRI - R(p), (p) => p.z - SKURD], { k: 0.3, bil: 0.05, nakv: 14, hamark: 9 }) }))
}
