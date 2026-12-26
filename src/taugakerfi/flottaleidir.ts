import * as THREE from 'three'
import type { Lif } from './flotti'
import { lidad, vigta } from './flottahlaup'
import type { P3 } from './flottmot'

/** Punktar og leiðir sem fylgja líkamanum þegar hann hreyfist, og taugaleiðir driftaugakerfisins. */
const pv = new THREE.Vector3(), pt = new THREE.Vector3()
export class Punktur {
  I = new Float32Array(4); W = new Float32Array(4); p: THREE.Vector3
  constructor(p: P3) { this.p = new THREE.Vector3(...p); vigta(p[0], p[1], p[2], this.I, this.W, 0) }
  a(F: THREE.Matrix4[], ut: THREE.Vector3) { ut.set(0, 0, 0); for (let i = 0; i < 4; i++) if (this.W[i] > 0) ut.addScaledVector(pv.copy(this.p).applyMatrix4(F[this.I[i]]), this.W[i]); return ut }
}
export class Braut {
  q: Punktur[]
  constructor(p: P3[], n = 36) { this.q = new THREE.CatmullRomCurve3(p.map((x) => new THREE.Vector3(...x)), false, 'centripetal').getSpacedPoints(n - 1).map((x) => new Punktur([x.x, x.y, x.z])) }
  a(u: number, F: THREE.Matrix4[], ut: THREE.Vector3) { const k = Math.min(0.9999, Math.max(0, u)) * (this.q.length - 1), i = Math.floor(k); this.q[i].a(F, ut); return ut.lerp(this.q[i + 1].a(F, pt), k - i) }
}
const MZ: [number, number][] = [[6.4, -0.2], [6, -0.3], [5.5, -0.38], [5, -0.44], [4.5, -0.52], [4, -0.6], [3.5, -0.56], [3, -0.46], [2.5, -0.33], [2, -0.2], [1.5, -0.2], [1, -0.28], [0.5, -0.45]]
export const maena = (y: number): P3 => { let i = 0; while (i < MZ.length - 2 && MZ[i + 1][0] > y) i++; const [a, p] = MZ[i], [b, q] = MZ[i + 1]; return [0, y, p + ((q - p) * (a - y)) / (a - b)] }
export const kedja = (y: number, h: number): P3 => { const m = maena(y); return [h * 0.3, y, m[2] + 0.2] }
const CEL: P3 = [0.08, 2.5, 0.12], MES: P3 = [0.05, 1.7, 0.18]
/** Fyrri fruman fer úr hliðarhorni mænunnar í hnoð og sú seinni þaðan í líffærið. Í nýrnahettumerginn fer ein fruma alla leið. */
export const TAUGALEIDIR: Record<Lif, { p: P3[]; hnod?: P3 }[]> = {
  hjarta: [{ p: [maena(4.6), kedja(4.55, 1), [0.34, 4.9, 0], [0.34, 4.35, 0.25], [0.22, 3.95, 0.4]], hnod: [0.34, 4.9, 0] }, { p: [maena(4.5), kedja(4.45, -1), [-0.28, 4.8, 0], [-0.2, 4.3, 0.2], [0.05, 4, 0.3]], hnod: [-0.28, 4.8, 0] }],
  berkjur: [{ p: [maena(4.1), kedja(4.05, 1), [0.5, 4.1, -0.1], [0.74, 3.75, 0.05]], hnod: kedja(4.05, 1) }, { p: [maena(4.1), kedja(4.05, -1), [-0.5, 4.1, -0.1], [-0.72, 3.75, 0.05]], hnod: kedja(4.05, -1) }],
  aedar: [{ p: [maena(3), kedja(2.9, 1), CEL, MES, [0.1, 1.2, 0.45], [0.35, 0.8, 0.6]], hnod: MES }, { p: [maena(2.4), kedja(2.3, -1), MES, [-0.25, 1, 0.45], [-0.45, 0.6, 0.55]] }],
  melting: [{ p: [maena(3.3), kedja(3.2, 1), CEL, [0.3, 2.6, 0.4], [0.5, 2.45, 0.6]], hnod: CEL }],
  lifur: [{ p: [maena(3.2), kedja(3.1, -1), [-0.05, 2.52, 0.12], [-0.3, 2.7, 0.35], [-0.6, 2.75, 0.45]], hnod: [-0.05, 2.52, 0.12] }],
  mergur: [{ p: [maena(2.9), kedja(2.8, 1), [0.42, 2.6, -0.12], [0.6, 2.35, -0.05]] }, { p: [maena(2.9), kedja(2.8, -1), [-0.36, 2.6, -0.12], [-0.45, 2.4, -0.05]] }],
}
/** Staðurinn sem merki og fingur miða við á hverju líffæri. */
export const STADUR: Record<Lif, P3> = { hjarta: [0.24, 3.85, 0.6], berkjur: [-0.75, 4.2, 0.4], aedar: [0.1, 0.75, 0.75], melting: [0.6, 2.35, 0.8], lifur: [-0.55, 2.6, 0.75], mergur: [0.62, 2.35, 0] }
export const STADIR = Object.fromEntries(Object.entries(STADUR).map(([k, p]) => [k, new Punktur(p)])) as Record<Lif, Punktur>
/** Margar slöngur í einu neti. leid er staður eftir slöngunni, 0–1. */
export function slongur(L: P3[][], r: number, n = 40) {
  const P: number[] = [], N: number[] = [], U: number[] = [], I: number[] = []
  for (const l of L) {
    const k = new THREE.CatmullRomCurve3(l.map((q) => new THREE.Vector3(...q)), false, 'centripetal'), g = new THREE.TubeGeometry(k, n, r, 7), b = P.length / 3, p = g.attributes.position, v = g.attributes.normal, u = g.attributes.uv
    for (let i = 0; i < p.count; i++) { P.push(p.getX(i), p.getY(i), p.getZ(i)); N.push(v.getX(i), v.getY(i), v.getZ(i)); U.push(u.getX(i)) }
    for (const i of g.index!.array) I.push(b + i); g.dispose()
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('leid', new THREE.Float32BufferAttribute(U, 1)); g.setIndex(I); return lidad(g)
}
const E = (h: number): P3[] => [[h * 0.3, 0.5, 0], [h * 0.75, -1, 0.2], [h * 0.85, -3, 0.15], [h * 0.8, -5, -0.1], [h * 0.8, -7, -0.2]]
/** Glúkósi úr lifrinni um hjartað og ósæðina niður í fótleggina. */
export const GLUKOSI = [1, -1].map((h) => new Braut([[-0.5, 2.7, 0.45], [-0.15, 3.1, 0.25], [0.1, 3.8, 0.3], [0.15, 4.3, 0.1], [0.12, 3.2, -0.15], [0.1, 1.4, 0], ...E(h)], 60))
/** Adrenalín úr nýrnahettunum um hjartað út um allt. */
export const ADRENALIN = ([[0.3, 3.9, 0.4], [-0.8, 4.2, 0.3], [0.8, 4, 0.2], [-0.6, 2.7, 0.5], [0.5, 2.4, 0.6], [0.2, 1, 0.6], [0.9, -2.5, 0.2], [-0.9, -2.5, 0.2], [0.8, -6.5, -0.2], [-0.8, -6.5, -0.2], [2.1, 2.2, -0.2], [-2.1, 2.2, -0.2], [0, 7, 0.3]] as P3[])
  .map((m, i) => new Braut([[i % 2 ? 0.6 : -0.45, 2.35, -0.05], [0, 2.9, 0.15], [0.05, 3.8, 0.3], [0.12, 4.35, 0.12], ...(m[1] < 3 ? [[0.12, 3.2, -0.12], [m[0] * 0.4, (m[1] + 3) / 2, 0.1]] as P3[] : []), m], 40))
export const LOFT = [1, -1].map((h) => new Braut([[0, 6.12, 1.2], [0, 6, 0.6], [0, 5.5, 0.1], [0, 4.6, 0], [h * 0.35, 4.2, 0], [h * 0.7, 3.8, 0.1], [h * 0.8, 3.2, 0.1]], 40))
export const MUNNUR = new Punktur([0, 6.12, 1.05]), ENNI = new Punktur([0, 7.2, 0.7])
