import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import type { P3 } from '../sjukdomar/Senur'
import { slembi } from '../svid/Leiksvid'
import { fruma } from '../utkirtlar/frumur'
import { iSneidum, type Verk } from '../svid/sneidar'

/** Sneið úr nýrnahettu frá hýði (efst) að miðbláæð (neðst). Hvert lag er eitt net og kjarnarnir annað. */
export const SK = 0.45, STOKKAR = [-4.15, -1.4, 1.4, 4.15], TOPPUR = 5.3
/** Miðlína háræðastokks: bein milli knippanna en kræklótt í netlaginu og mergnum. */
export const stokkur = (x: number): P3[] => [[x + 0.35, 6.9, 0], [x + 0.1, 5.6, 0.05], [x + 0.12, 4.4, 0.1], [x - 0.02, 3, 0.1], [x + 0.03, 1, 0.1], [x, -1, 0.1], [x - 0.3, -2.1, 0.1], [x + 0.32, -3, 0.12], [x * 0.92 - 0.25, -4, 0.1], [x * 0.8 + 0.2, -5, 0], [x * 0.45, -6.1, -0.3], [x * 0.25, -6.9, -0.5]]
type Lagheiti = 'hnod' | 'band' | 'net' | 'mergur'
export interface Lagnet { frumur: THREE.BufferGeometry; kjarnar: THREE.BufferGeometry }
export const lagavefur = () => iSneidum('lagavefur', smida)
function* smida(): Verk<Record<Lagheiti, Lagnet>> {
  type S = { c: THREE.Vector3; l: Lagheiti; k?: THREE.Vector3; r: number }
  const u: S[] = [], j = (i: number, k: number, a: number) => (slembi(i, k) - 0.5) * a; let n = 0
  for (const z of [-0.05, -1.35]) {
    for (let y = 0; y < 2; y++) for (let x = -3; x < 4; x++) { const m = new THREE.Vector3((x + (y % 2) / 2 + (z < -1 ? 0.3 : 0)) * 1.86 - 0.4, 4.62 - y * 1.22, z); for (let a = 0; a < 6; a++) { const w = (a / 6) * 6.283 + x + y; u.push({ c: new THREE.Vector3(m.x + Math.cos(w) * 0.56, m.y + Math.sin(w) * 0.42, z + j(n, 1, 0.1)), l: 'hnod', k: m, r: 0.21 }); n++ } u.push({ c: m.clone(), l: 'hnod', k: m, r: 0.21 }) }
    for (let x = 0; x < 5; x++) for (const h of [-0.62, 0.62]) for (let y = 0; y < 6; y++) { u.push({ c: new THREE.Vector3((x - 2) * 2.77 + h + j(n, 2, 0.12), 2.35 - y * 0.83 + (h > 0 ? 0.3 : 0) + j(n, 3, 0.1), z + j(n, 4, 0.1)), l: 'band', r: 0.25 }); n++ }
    for (let y = 0; y < 3; y++) for (let x = -8; x < 9; x++) { n++; if (slembi(n, 5) < 0.13) continue; u.push({ c: new THREE.Vector3((x + (y % 2) / 2) * 0.78 + j(n, 6, 0.3), -2.55 - y * 0.62 + j(n, 7, 0.25), z + j(n, 8, 0.1)), l: 'net', r: 0.19 }) }
    for (let y = 0; y < 2; y++) for (let x = -5; x < 6; x++) { n++; u.push({ c: new THREE.Vector3((x + (y % 2) / 2) * 1.2 + j(n, 9, 0.3), -4.62 - y * 1 + j(n, 10, 0.25), z + j(n, 11, 0.1)), l: 'mergur', r: 0.28 }) }
  }
  const linur = STOKKAR.map((x) => new THREE.CatmullRomCurve3(stokkur(x).map((p) => new THREE.Vector3(...p)), false, 'centripetal').getPoints(90)), RAD = 0.27
  const ut: Record<Lagheiti, { f: THREE.BufferGeometry[]; k: THREE.BufferGeometry[] }> = { hnod: { f: [], k: [] }, band: { f: [], k: [] }, net: { f: [], k: [] }, mergur: { f: [], k: [] } }
  for (const x of u) {
    if (Math.abs(x.c.x) > 6.6) continue
    const naest = linur.map((l) => l.filter((p) => Math.abs(p.y - x.c.y) < 1.1)), stokk = (p: THREE.Vector3) => { let d = 81; for (const l of naest) for (const q of l) { const a = p.x - q.x, b = p.y - q.y, c = p.z - q.z, e = a * a + b * b + c * c; if (e < d) d = e } return RAD - Math.sqrt(d) }
    if (stokk(x.c) > -0.12) { const l = naest.flat().reduce((a, b) => (b.distanceTo(x.c) < a.distanceTo(x.c) ? b : a)); const h = x.c.x < l.x ? -1 : 1; x.c.x = l.x + h * (RAD + 0.2) }
    const auka = [(p: THREE.Vector3) => p.z - SK, stokk]; if (x.k) { const k = x.k; auka.push((p) => Math.hypot(p.x - k.x, (p.y - k.y) * 1.25, (p.z - k.z) * 0.8) - 0.94) }
    const g = fruma(x.c, u.filter((q) => q !== x && q.c.distanceTo(x.c) < 2).map((q) => q.c), auka, { bil: 0.022, k: 0.16, nakv: x.c.z > -0.7 ? 7 : 4, hamark: x.l === 'mergur' ? 0.95 : 0.8 })
    yield
    ut[x.l].f.push(g); if (x.c.z > -0.7) ut[x.l].k.push(new THREE.SphereGeometry(x.r, 18, 14).scale(1, 0.86, 0.5).translate(x.c.x + j(ut[x.l].k.length, 14, 0.12), x.c.y + j(ut[x.l].k.length, 15, 0.1), SK - 0.04))
  }
  const o = {} as Record<Lagheiti, Lagnet>; for (const l of ['hnod', 'band', 'net', 'mergur'] as const) { o[l] = { frumur: mergeGeometries(ut[l].f)!, kjarnar: mergeGeometries(ut[l].k)! }; yield }
  return o
}
