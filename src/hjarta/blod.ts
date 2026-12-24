// Leiðir blóðsins um hjartað. Punktarnir eru lesnir af miðlínum líkansins (sjá scripts/build-models.mjs).
import * as THREE from 'three'
type P = [number, number, number, number] // x, y, z, geisli

const HGATT: P[] = [[-0.33, 0.12, -0.04, 0.12], [-0.3, -0.08, 0, 0.12]]
const H_HVOLF: P[] = [[-0.17, -0.165, 0.09, 0.08], [0.0, -0.22, 0.22, 0.09], [0.14, -0.2, 0.3, 0.08], [0.1, 0.0, 0.28, 0.08], [0.073, 0.19, 0.22, 0.07], [0.05, 0.38, 0.147, 0.08]]
const V_HJARTA: P[] = [[0.03, 0.14, -0.3, 0.12], [0.05, 0.03, -0.25, 0.1], [0.12, -0.09, -0.15, 0.08], [0.26, -0.27, 0.02, 0.09], [0.28, -0.3, 0.1, 0.07], [0.17, -0.1, 0.0, 0.07], [0.015, 0.14, -0.05, 0.07],
  [-0.1, 0.3, 0.0, 0.08], [-0.16, 0.45, 0.02, 0.08], [-0.15, 0.56, -0.01, 0.08], [-0.11, 0.66, -0.1, 0.08], [-0.04, 0.74, -0.2, 0.08], [0.02, 0.76, -0.35, 0.08], [0.025, 0.67, -0.51, 0.08], [0, 0.4, -0.63, 0.07], [0, 0, -0.63, 0.07], [-0.02, -0.4, -0.53, 0.06], [-0.02, -0.95, -0.42, 0.06]]
const LEIDIR: P[][] = [
  [[-0.22, 1.05, 0, 0.06], [-0.34, 0.76, -0.08, 0.08], [-0.35, 0.48, -0.1, 0.08], ...HGATT, ...H_HVOLF, [0.09, 0.5, 0.05, 0.07], [0.15, 0.52, -0.12, 0.06], [0.3, 0.42, -0.33, 0.05], [0.46, 0.3, -0.48, 0.05], [0.66, 0.2, -0.5, 0.05], [0.76, 0.2, -0.4, 0.05], [0.6, 0.24, -0.33, 0.04], [0.45, 0.27, -0.29, 0.04], [0.28, 0.27, -0.3, 0.05], ...V_HJARTA],
  [[-0.345, -1.25, -0.1, 0.07], [-0.35, -0.8, -0.12, 0.08], [-0.35, -0.42, -0.09, 0.08], [-0.34, -0.1, -0.05, 0.1], ...H_HVOLF, [0.06, 0.52, 0.02, 0.07], [-0.04, 0.48, -0.2, 0.06], [-0.21, 0.45, -0.28, 0.06], [-0.41, 0.48, -0.31, 0.05], [-0.62, 0.38, -0.33, 0.05], [-0.74, 0.2, -0.33, 0.05], [-0.6, 0.12, -0.34, 0.04], [-0.41, 0.12, -0.34, 0.04], [-0.2, 0.12, -0.32, 0.05], ...V_HJARTA],
]
export const N = 700
export interface Leid { p: Float32Array; n: Float32Array; b: Float32Array; r: Float32Array; hlid: { thri: number; lungna: number; mitur: number; osaed: number; lunga: number; gatt: number; vgatt: number } }
function leid(pt: P[]): Leid {
  const c = new THREE.CatmullRomCurve3(pt.map((q) => new THREE.Vector3(q[0], q[1], q[2])), false, 'centripetal')
  const p = new Float32Array(N * 3), n = new Float32Array(N * 3), b = new Float32Array(N * 3), r = new Float32Array(N)
  c.arcLengthDivisions = 2000
  const t = new THREE.Vector3(), no = new THREE.Vector3(1, 0, 0), bi = new THREE.Vector3(), q = new THREE.Vector3()
  for (let i = 0; i < N; i++) {
    const u = i / (N - 1), v = c.getUtoTmapping(u, 0) * (pt.length - 1), k = Math.min(pt.length - 2, Math.floor(v))
    c.getPointAt(u, q); c.getTangentAt(u, t)
    no.addScaledVector(t, -no.dot(t)).normalize(); bi.crossVectors(t, no)
    q.toArray(p, i * 3); no.toArray(n, i * 3); bi.toArray(b, i * 3)
    r[i] = THREE.MathUtils.lerp(pt[k][3], pt[k + 1][3], v - k)
  }
  const naest = (x: number, y: number, z: number, fra = 0) => {
    let m = 9, j = fra
    for (let i = Math.floor(fra); i < N; i++) { const d = Math.hypot(p[i * 3] - x, p[i * 3 + 1] - y, p[i * 3 + 2] - z); if (d < m) { m = d; j = i } }
    return j
  }
  const thri = naest(-0.21, -0.15, 0.07), lungna = naest(0.073, 0.2, 0.215, thri), hv = pt[0][1] > 0 ? 0.76 : -0.74
  const lunga = naest(hv, 0.2, pt[0][1] > 0 ? -0.4 : -0.33, lungna), mitur = naest(0.1, -0.06, -0.17, lunga), osaed = naest(0.015, 0.14, -0.05, mitur + 20)
  return { p, n, b, r, hlid: { thri, lungna, lunga, mitur, osaed, gatt: naest(-0.34, 0.3, -0.07), vgatt: naest(0.1, 0.18, -0.3, lunga) } }
}
export const leidir = LEIDIR.map(leid)
export const stadur = (l: Leid, i: number, ut: THREE.Vector3) => {
  const a = Math.max(0, Math.min(N - 1.001, i)), k = Math.floor(a), f = a - k
  return ut.set(l.p[k * 3] + (l.p[k * 3 + 3] - l.p[k * 3]) * f, l.p[k * 3 + 1] + (l.p[k * 3 + 4] - l.p[k * 3 + 1]) * f, l.p[k * 3 + 2] + (l.p[k * 3 + 5] - l.p[k * 3 + 2]) * f)
}
