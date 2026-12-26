import * as THREE from 'three'
import { lidad } from './flottahlaup'
import { Braut, Punktur } from './flottaleidir'
import type { P3 } from './flottmot'
import type { Stod } from './sefhermun'

/** Leiðir bitans og taugar seftaugakerfisins í hnitum líkamans (1 er 10 cm). Fyrri fruman er löng og nær alla leið að líffærinu. Hnoðið er þar og seinni fruman er örstutt. */
export const VELINDA: P3[] = [[0, 6.02, 0.34], [0, 5.72, 0.14], [0, 5.3, 0.03], [0, 4.75, -0.08], [0, 4.1, -0.19], [0.01, 3.5, -0.12], [0.06, 3.14, 0.02]], MAGAOP: P3 = [0.1, 3.0, 0.08], MAGI: P3 = [0.5, 2.45, 0.5]
export const SKEIFA: P3[] = [[0.3, 2.12, 0.72], [-0.02, 2.14, 0.76], [-0.264, 2.11, 0.6], [-0.44, 2.1, 0.33], [-0.51, 1.87, 0.27], [-0.5, 1.69, 0.29], [-0.45, 1.52, 0.33], [-0.23, 1.46, 0.43], [0, 1.6, 0.49], [0.27, 1.776, 0.49]]
/** Opið þar sem gall og brissafi koma inn í skeifugörnina. */
export const OPID: P3 = [-0.45, 1.8, 0.31], GALL: P3[] = [[-0.45, 2.2, 0.62], [-0.3, 2.42, 0.38], [-0.24, 2.1, 0.3], [-0.32, 1.88, 0.3], [-0.45, 1.8, 0.31]], BRIS: P3[] = [[0.6, 2.08, 0.22], [0.2, 1.98, 0.36], [-0.12, 1.86, 0.36], [-0.32, 1.82, 0.33], [-0.45, 1.8, 0.31]]
export const BLODRUHALS: P3 = [-0.01, -0.72, 0.06]

const stofn = (h: number): P3[] => [[h * 0.06, 6.3, -0.12], [h * 0.3, 6, -0.02], [h * 0.35, 5.3, 0.06], [h * 0.32, 4.75, 0.08]]
export interface Taug { p: P3[]; hnod: P3; e: P3[] }
const T = (p: P3[], hnod: P3, ...e: P3[]): Taug => ({ p: [...p, hnod], hnod, e: [hnod, ...e] })
export const SEFTAUGAR: Record<'hjarta' | Exclude<Stod, 'ro'>, Taug[]> = {
  hjarta: [T([...stofn(1), [0.36, 4.4, 0.24]], [0.32, 4.16, 0.44], [0.26, 4, 0.56]), T([...stofn(-1), [-0.14, 4.4, 0.24]], [0, 4.14, 0.44], [0.08, 3.98, 0.54])],
  munnur: [1, -1].flatMap((h) => [T([[h * 0.06, 6.34, -0.12], [h * 0.3, 6.36, 0]], [h * 0.4, 6.3, 0.12], [h * 0.52, 6.2, 0.16]), T([[h * 0.06, 6.4, -0.1], [h * 0.4, 6.42, 0.04], [h * 0.42, 6.2, 0.34]], [h * 0.26, 6.04, 0.44], [h * 0.22, 5.95, 0.38])]),
  velinda: [1, -1].map((h) => T([...stofn(h), [h * 0.2, 4.4, -0.04]], [h * 0.12, 4.05, -0.14], [h * 0.03, 3.85, -0.16])),
  loka: [1, -1].map((h) => T([...stofn(h), [h * 0.18, 4.3, -0.06], [h * 0.14, 3.6, -0.06]], [0.08 + h * 0.13, 3.2, 0.1], [0.08 + h * 0.1, 3.06, 0.1])),
  magi: [T([...stofn(1), [0.18, 4.3, -0.06], [0.16, 3.4, 0.02], [0.28, 2.95, 0.5]], [0.42, 2.74, 0.86], [0.56, 2.52, 0.94], [0.6, 2.34, 0.94]), T([...stofn(-1), [-0.16, 4.3, -0.06], [-0.06, 3.3, 0.02], [0.1, 2.7, 0.6]], [0.2, 2.42, 0.88], [0.3, 2.26, 0.94])],
  skeifa: [T([...stofn(-1), [-0.16, 4.3, -0.06], [-0.08, 3.2, 0.05], [-0.2, 2.8, 0.4]], [-0.36, 2.42, 0.62], [-0.44, 2.3, 0.72]), T([...stofn(1), [0.16, 4.3, -0.06], [0.1, 3.2, 0.02], [0.12, 2.5, 0.2]], [0.18, 2.12, 0.42], [0.14, 2, 0.44])],
  tharmar: [T([...stofn(1), [0.16, 4.3, -0.06], [0.08, 3.2, 0.02], [0.06, 2.2, 0.3], [0.16, 1.7, 0.7]], [0.3, 1.35, 0.92], [0.36, 1.2, 0.94]), T([...stofn(-1), [-0.16, 4.3, -0.06], [0, 3.2, 0.02], [0, 2.1, 0.3], [-0.1, 1.5, 0.7]], [-0.26, 1, 0.92], [-0.32, 0.86, 0.94])],
  bladra: [1, -1].map((h) => T([[h * 0.03, 1.35, -0.24], [h * 0.05, 0.75, -0.42], [h * 0.14, 0.15, -0.62], [h * 0.3, -0.25, -0.42]], [h * 0.3, -0.42, -0.1], [h * 0.2, -0.46, 0.06])),
}
/** Staðurinn sem ábendingin á skjánum bendir á. */
export const MID: Record<Stod, Punktur> = Object.fromEntries((Object.entries({ ro: [0.2, 3.85, 0.7], munnur: [0, 6.05, 0.8], velinda: [0, 4.6, 0.1], loka: MAGAOP, magi: MAGI, skeifa: OPID, tharmar: [0.05, 0.85, 0.9], bladra: [0, -0.45, 0.3] } as Record<Stod, P3>)).map(([k, p]) => [k, new Punktur(p)])) as Record<Stod, Punktur>
export const HEILASTOFN = new Punktur([0, 6.3, -0.12]), MAENA_S = new Punktur([0, 1.3, -0.24]), HJARTA = new Punktur([0.2, 3.85, 0.7])
export const VB = new Braut(VELINDA, 60)

/** Slanga með liðum og staðnum eftir henni (leid, 0–1). hr er fjöldi hliða. */
export function lidslanga(L: P3[], r: number | ((u: number) => number), n = 90, hr = 20) {
  const k = new THREE.CatmullRomCurve3(L.map((q) => new THREE.Vector3(...q)), false, 'centripetal'), g = new THREE.TubeGeometry(k, n, 1, hr), p = g.attributes.position, v = g.attributes.normal, u = g.attributes.uv, U = new Float32Array(p.count), c = new THREE.Vector3()
  for (let i = 0; i < p.count; i++) { U[i] = u.getX(i); k.getPointAt(U[i], c); const s = typeof r === 'number' ? r : r(U[i]); p.setXYZ(i, c.x + v.getX(i) * s, c.y + v.getY(i) * s, c.z + v.getZ(i) * s) }
  g.setAttribute('leid', new THREE.BufferAttribute(U, 1)); return lidad(g)
}
export const ferill = (p: P3[]) => new THREE.CatmullRomCurve3(p.map((x) => new THREE.Vector3(...x)), false, 'centripetal')
