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
/** Finnur staðinn á húðinni beint framan við (x, y). */
export function ahud(hud: THREE.BufferGeometry, ut = 0.012) {
  const m = new THREE.Mesh(hud, new THREE.MeshBasicMaterial({ side: THREE.DoubleSide })), R = new THREE.Raycaster(), d = new THREE.Vector3(0, 0, -1)
  return (x: number, y: number): P3 => { R.set(new THREE.Vector3(x, y, 4), d); const h = R.intersectObject(m)[0]; return [x, y, (h ? h.point.z : 1) + ut] }
}
