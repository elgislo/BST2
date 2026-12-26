import * as THREE from 'three'
import type { Bitur, P3 } from './flottmot'

/** Hundurinn: form, liðir og hreyfing. Fætur á y = 0, fram er +z. Eigin líkan, innblásið af íslenska fjárhundinum: upprétt eyru og hringuð rófa. */
export const HL = 23
const GULL = '#c98a45', LJOST = '#f3e6d2', DOKKT = '#7a4a24', SVART = '#1c1416'
/** 0 lend, 1 bringa, 2 háls, 3 haus, 4 kjálki, 5–6 eyru, 7–9 rófa, 10–12 framfótur v., 13–15 framfótur h., 16–18 afturfótur v., 19–21 afturfótur h., 22 tunga. */
const FOR = [-1, 0, 1, 2, 3, 3, 3, 0, 7, 8, 1, 10, 11, 1, 13, 14, 0, 16, 17, 0, 19, 20, 4]
const FF: P3[] = [[0.92, 5.1, 1.75], [0.98, 3.15, 1.25], [0.98, 1.05, 1.5]], AF: P3[] = [[0.85, 5.3, -2.5], [1, 3.35, -1.65], [1, 1.75, -3.15]], sp = (p: P3): P3 => [-p[0], p[1], p[2]]
export const HM: P3[] = [[0, 5.7, -1.2], [0, 5.8, -0.6], [0, 6.2, 2.3], [0, 8, 3.7], [0, 7.75, 4.4], [0.62, 9, 3.6], [-0.62, 9, 3.6], [0, 6.5, -3.5], [0, 8.2, -4.4], [0, 9.3, -3.6], ...FF, ...FF.map(sp), ...AF, ...AF.map(sp), [0, 7.45, 4.9]]
const b = (a: P3, c: P3, r: number, s: number, lidur: number, litur: string, m = 0.5, k?: P3): Bitur => ({ a, b: c, r, s, lidur, litur, m, k })
const baedi = (L: Bitur[], d: number): Bitur[] => L.flatMap((x) => [x, { ...x, a: sp(x.a), b: sp(x.b), lidur: x.lidur + d }])
export const HUNDUR: Bitur[] = [
  b([0, 5.45, 1.5], [0, 5.55, 0.4], 1.55, 1.42, 1, GULL, 0.7), b([0, 5.65, 0.2], [0, 5.75, -1.4], 1.28, 1.15, 1, GULL, 0.8), b([0, 5.55, -2.1], [0, 5.5, -2.7], 1.32, 1.2, 0, GULL, 0.8),
  b([0, 4.6, 1.6], [0, 4.85, -0.9], 0.95, 0.7, 1, LJOST, 0.5), b([0, 5.6, 2.5], [0, 6.6, 2.9], 1.25, 1.1, 1, LJOST, 0.6), b([0, 6.35, 1.7], [0, 7.6, 3.3], 1.25, 0.95, 2, GULL, 0.6), b([0, 6.6, 3], [0, 7.2, 3.6], 0.95, 0.75, 2, LJOST, 0.5),
  b([0, 8.25, 3.65], [0, 8.2, 4.05], 1.12, 1.02, 3, GULL, 0.4), b([0.5, 7.8, 4.1], [0.42, 7.75, 4.5], 0.6, 0.5, 3, LJOST, 0.4), b([-0.5, 7.8, 4.1], [-0.42, 7.75, 4.5], 0.6, 0.5, 3, LJOST, 0.4), b([0, 8.05, 4.6], [0, 7.98, 5.9], 0.56, 0.4, 3, LJOST, 0.35), b([0, 8.75, 4.5], [0, 8.95, 4], 0.32, 0.3, 3, LJOST, 0.2),
  ...baedi([b([0.62, 8.95, 3.5], [0.86, 10.25, 3.45], 0.5, 0.06, 5, DOKKT, 0.28, [1, 1, 1.7])], 1),
  b([0, 6.3, -3.2], [0, 7.5, -4.2], 0.62, 0.72, 7, GULL, 0.5), b([0, 7.5, -4.2], [0, 8.9, -4.15], 0.72, 0.78, 8, GULL, 0.4), b([0, 8.9, -4.15], [0, 9.5, -3.2], 0.78, 0.68, 9, LJOST, 0.4), b([0, 9.5, -3.2], [0, 8.8, -2.45], 0.68, 0.4, 9, LJOST, 0.4),
  ...baedi([b([0.8, 5.3, 1.75], [0.98, 3.2, 1.3], 0.82, 0.48, 10, GULL, 0.4), b([0.98, 3.15, 1.25], [0.98, 1.15, 1.48], 0.44, 0.33, 11, LJOST, 0.25), b([0.98, 0.9, 1.55], [0.98, 0.5, 1.75], 0.36, 0.42, 12, LJOST, 0.25), b([0.98, 0.42, 1.8], [0.98, 0.36, 2.2], 0.42, 0.36, 12, LJOST, 0.2)], 3),
  ...baedi([b([0.72, 5.3, -2.45], [0.98, 3.7, -1.85], 1.18, 0.72, 16, GULL, 0.4), b([1, 3.45, -1.75], [1, 1.85, -3.05], 0.55, 0.34, 17, GULL, 0.25), b([1, 1.7, -3.1], [1, 0.7, -2.85], 0.3, 0.34, 18, LJOST, 0.25), b([1, 0.42, -2.75], [1, 0.36, -2.25], 0.4, 0.36, 18, LJOST, 0.2)], 3),
]
export const KJALKI: Bitur[] = [b([0, 7.52, 4.35], [0, 7.45, 5.6], 0.42, 0.3, 4, LJOST, 0.3, [0.85, 1.3, 1])]
export { SVART }

// ---- Hreyfing
export interface Hundastada { bolur: number; lend: number; bringa: number; hals: number; haus: P3; kjalki: number; eyru: number; rofa: [number, number]; fram: [P3, P3]; aftur: [P3, P3]; y: number; tunga: number }
const D = Math.PI / 180, X = new THREE.Vector3(1, 0, 0), Y = new THREE.Vector3(0, 1, 0), Z = new THREE.Vector3(0, 0, 1), q = new THREE.Quaternion(), r = new THREE.Quaternion(), v = new THREE.Vector3(), m = new THREE.Matrix4()
const mj = (a: number, c: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (c - a))); return k * k * (3 - 2 * k) }
/** Einn fótur í stökki: 0–0,28 á jörðu, svo dreginn upp og fram. Skilar [sveifla fram, beyging í olnboga eða hné, beyging í úlnlið eða hæl]. */
function fotur(u: number, aft: boolean): P3 {
  const x = ((u % 1) + 1) % 1, st = 0.28
  if (x < st) { const k = x / st; return aft ? [44 - 90 * k, 14 + 22 * Math.sin(k * 3.14) - 30 * k, 12 - 40 * k] : [40 - 84 * k, 4 + 12 * Math.sin(k * 3.14), -8 - 14 * Math.sin(k * 3.14) + 14 * k] }
  const k = (x - st) / (1 - st), s = mj(0.06, 0.9, k), l = Math.sin(Math.min(1, k * 1.1) * 3.14)
  return aft ? [-46 + 90 * s, -16 + 30 * s + 66 * l, -28 + 40 * s + 74 * l] : [-44 + 84 * s, 4 + 74 * l, 6 - 14 * s + 78 * l]
}
/** Stökk (gallop). u er staður í stökkinu, k hve ákaft það er. */
export function stokk(u: number, k: number, t: number): Hundastada {
  const c = Math.cos(u * 6.283), s = Math.sin(u * 6.283)
  return {
    bolur: 9 * Math.sin(u * 6.283 - 0.5) * k, lend: -17 * c * k, bringa: 15 * c * k, hals: -10 * c * k - 4, haus: [6 - 7 * s * k, 4 * Math.sin(t * 2.1), 7 * Math.sin(t * 3.3)], kjalki: 20 + 9 * Math.sin(u * 12.566), eyru: -34 * k - 16 * s * k, rofa: [-30 * k + 16 * s * k, 14 * Math.sin(u * 6.283 + 1)],
    fram: [fotur(u + 0.5, false), fotur(u + 0.38, false)].map((x) => x.map((y) => y * k)) as [P3, P3], aftur: [fotur(u, true), fotur(u - 0.1, true)].map((x) => x.map((y) => y * k)) as [P3, P3], y: 0.75 * k * mj(0.55, 0.78, ((u % 1) + 1) % 1) * (1 - mj(0.82, 1, ((u % 1) + 1) % 1)), tunga: 26 * Math.sin(u * 6.283 + 0.6),
  }
}
/** Situr og dillar rófunni, ánægður með sig. */
export const situr = (t: number): Hundastada => ({ bolur: -38, lend: 0, bringa: 6, hals: 14, haus: [16 + 3 * Math.sin(t * 1.3), 10 * Math.sin(t * 0.9), 13 * Math.sin(t * 0.7)], kjalki: 17 + 5 * Math.sin(t * 11), eyru: 4 * Math.sin(t * 5), rofa: [18, 34 * Math.sin(t * 13)], fram: [[-34, 0, 0], [-36, 0, 0]], aftur: [[42, 108, 88], [42, 108, 88]], y: 0, tunga: 6 * Math.sin(t * 11) })
/** Stendur á afturfótunum með framfæturna uppi á einhverjum. */
export const uppi = (t: number): Hundastada => ({ bolur: -58, lend: -4, bringa: 8, hals: 22, haus: [18 + 13 * Math.sin(t * 7), 6 * Math.sin(t * 3), 8 * Math.sin(t * 3.4)], kjalki: 20 + 6 * Math.sin(t * 7), eyru: 10 * Math.sin(t * 7), rofa: [8, 40 * Math.sin(t * 15)], fram: [[62, 26, -20], [54, 34, -20]], aftur: [[-40, 8, 4], [-32, 4, 0]], y: 0, tunga: -24 + 34 * Math.sin(t * 7 + 1) })
export const blanda = (a: Hundastada, c: Hundastada, k: number): Hundastada => { const f = (x: unknown, y: unknown): unknown => Array.isArray(x) ? x.map((e, i) => f(e, (y as unknown[])[i])) : (x as number) + ((y as number) - (x as number)) * k; return Object.fromEntries(Object.keys(a).map((n) => [n, f(a[n as keyof Hundastada], c[n as keyof Hundastada])])) as unknown as Hundastada }
export const HFYLKI = () => Array.from({ length: HL }, () => new THREE.Matrix4())
const SNERT: [number, P3][] = [[12, [0.98, 0, 1.9]], [18, [1, 0, -2.4]]]
export function hundafylki(s: Hundastada, F: THREE.Matrix4[]) {
  const set = (i: number, x: number, y = 0, z = 0) => { const c = HM[i]; q.setFromAxisAngle(Y, y * D).multiply(r.setFromAxisAngle(X, x * D)).multiply(r.setFromAxisAngle(Z, z * D)); v.set(-c[0], -c[1], -c[2]).applyQuaternion(q); m.makeRotationFromQuaternion(q).setPosition(v.x + c[0], v.y + c[1], v.z + c[2]); if (FOR[i] < 0) F[i].copy(m); else F[i].multiplyMatrices(F[FOR[i]], m) }
  set(0, s.bolur + s.lend); set(1, s.bringa - s.lend); set(2, s.hals); set(3, ...s.haus); set(4, s.kjalki); set(5, s.eyru, 0, -6); set(6, s.eyru, 0, 6); set(7, s.rofa[0], 0, s.rofa[1] * 0.5); set(8, s.rofa[0] * 0.5, 0, s.rofa[1] * 0.4); set(9, s.rofa[0] * 0.4, 0, s.rofa[1] * 0.4)
  for (const h of [0, 1] as const) { const A = s.fram[h], B = s.aftur[h]; set(10 + h * 3, -A[0]); set(11 + h * 3, -A[1]); set(12 + h * 3, A[2]); set(16 + h * 3, -B[0]); set(17 + h * 3, B[1]); set(18 + h * 3, -B[2]) }
  set(22, s.tunga)
  let y = Infinity; for (const [l, p] of SNERT) for (const h of [0, 1]) { v.set(h ? -p[0] : p[0], p[1], p[2]).applyMatrix4(F[l + h * 3]); y = Math.min(y, v.y) }
  m.makeTranslation(0, s.y - y, 0); for (const f of F) f.premultiply(m)
}
