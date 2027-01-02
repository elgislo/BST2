import * as THREE from 'three'
import { BOTNLANGI } from '../tharmar/form'

/** Botnlanginn í hnitum líkamans, 1 er 10 cm. Festingin er sú sama og í líkaninu en totan er dregin í meðallengd, 8 cm, og lögð eins og hún liggur oftast. */
export type P3 = [number, number, number]
export const MJO = innerWidth < 760 || (innerHeight <= 500 && matchMedia('(pointer: coarse)').matches)
export type Lega = 'bak' | 'grind' | 'dausg' | 'likan'
const F: P3 = [-0.86, 0.27, 0.24], N = 60
const LEGUR: Record<Exclude<Lega, 'likan'>, P3[]> = {
  bak: [F, [-0.76, 0.13, 0.12], [-0.8, 0.12, -0.08], [-0.93, 0.27, -0.2], [-1, 0.47, -0.21], [-0.97, 0.66, -0.2]],
  grind: [F, [-0.7, 0.14, 0.24], [-0.56, 0.0, 0.2], [-0.45, -0.17, 0.12], [-0.4, -0.35, 0.03]],
  dausg: [F, [-0.66, 0.17, 0.28], [-0.45, 0.22, 0.34], [-0.28, 0.36, 0.42], [-0.12, 0.46, 0.44]],
}
const jafnt = (p: THREE.Vector3[]) => new THREE.CatmullRomCurve3(p, false, 'centripetal').getSpacedPoints(N)
export const FERLAR = { ...Object.fromEntries(Object.entries(LEGUR).map(([k, p]) => [k, jafnt(p.map((q) => new THREE.Vector3(...q)))])), likan: jafnt([new THREE.Vector3(-0.74, 0.27, 0.23), ...BOTNLANGI.slice(3)]) } as Record<Lega, THREE.Vector3[]>
export const HRINGIR = N
/** Nafli og fremsti oddi mjaðmarbeinsins hægra megin. */
export const NAFLI: [number, number] = [0.03, 0.95], ODDI: [number, number] = [-1.29, 0.46]
/** Þriðjungur leiðarinnar frá mjaðmarbeini að nafla. */
export const PUNKTUR: [number, number] = [ODDI[0] + (NAFLI[0] - ODDI[0]) / 3, ODDI[1] + (NAFLI[1] - ODDI[1]) / 3]
const REITUR = 0.08, REITIR = new WeakMap<THREE.BufferGeometry, Map<string, number[]>>()
/** Þríhyrningum húðarinnar er raðað í reiti séð framan frá, svo aðeins þarf að leita í þeim sem eru við punktinn. */
function reitir(hud: THREE.BufferGeometry) {
  let M = REITIR.get(hud); if (M) return M
  REITIR.set(hud, M = new Map())
  const p = hud.attributes.position, ix = hud.index, n = ix ? ix.count : p.count, r = (x: number) => Math.floor(x / REITUR)
  for (let t = 0; t + 2 < n; t += 3) {
    const [a, b, c] = ix ? [ix.getX(t), ix.getX(t + 1), ix.getX(t + 2)] : [t, t + 1, t + 2], X = [p.getX(a), p.getX(b), p.getX(c)], Y = [p.getY(a), p.getY(b), p.getY(c)]
    for (let i = r(Math.min(...X)); i <= r(Math.max(...X)); i++) for (let j = r(Math.min(...Y)); j <= r(Math.max(...Y)); j++) { const k = `${i},${j}`, l = M.get(k); if (l) l.push(a, b, c); else M.set(k, [a, b, c]) }
  }
  return M
}
/** Finnur staðinn á húðinni beint framan við (x, y). */
export function ahud(hud: THREE.BufferGeometry, ut = 0.012) {
  const M = reitir(hud), p = hud.attributes.position
  return (x: number, y: number): P3 => {
    const l = M.get(`${Math.floor(x / REITUR)},${Math.floor(y / REITUR)}`) ?? []; let z = -Infinity
    for (let t = 0; t < l.length; t += 3) {
      const [a, b, c] = [l[t], l[t + 1], l[t + 2]], ax = p.getX(a), ay = p.getY(a), bx = p.getX(b) - ax, by = p.getY(b) - ay, cx = p.getX(c) - ax, cy = p.getY(c) - ay, d = bx * cy - by * cx; if (!d) continue
      const u = ((x - ax) * cy - (y - ay) * cx) / d, v = (bx * (y - ay) - by * (x - ax)) / d
      if (u >= -1e-6 && v >= -1e-6 && u + v <= 1 + 1e-6) z = Math.max(z, p.getZ(a) + u * (p.getZ(b) - p.getZ(a)) + v * (p.getZ(c) - p.getZ(a)))
    }
    return [x, y, (z > -Infinity ? z : 1) + ut]
  }
}
