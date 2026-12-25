import * as THREE from 'three'
import J from './lidir.json'
import type { P3 } from '../sameiginlegt/form'

export type Lidur = 'oxl' | 'olnbogi' | 'velta' | 'ulnlidur' | 'mjodm' | 'hne' | 'okkli' | 'il'
/** Staða vinstri handleggs og fótleggs í radíönum. x: beygja, z: fráfærsla, y: snúningur um langás. */
export interface Stada { oxl: P3; olnbogi: number; velta: number; ulnlidur: P3; mjodm: P3; hne: number; okkli: number; il: number }
export const nyStada = (): Stada => ({ oxl: [0, 0, 0], olnbogi: 0, velta: 0, ulnlidur: [0, 0, 0], mjodm: [0, 0, 0], hne: 0, okkli: 0, il: 0 })
export const HNE: P3 = [0.74, -6.14, 0.77], OKKLI: P3 = [0.72, -10.08, 0.74]
const X = new THREE.Vector3(1, 0, 0), Yy = new THREE.Vector3(0, 1, 0), Z = new THREE.Vector3(0, 0, 1), as = new THREE.Vector3(), q = new THREE.Quaternion(), r = new THREE.Quaternion()
/** Snúningur um punkt í hnitum líkansins. */
export function um(g: THREE.Object3D, c: P3 | number[], q: THREE.Quaternion) { g.quaternion.copy(q); g.position.set(-c[0], -c[1], -c[2]).applyQuaternion(q); g.position.x += c[0]; g.position.y += c[1]; g.position.z += c[2] }
export const HOPAR = ['herda', 'oxl', 'olnbogi', 'velta', 'ulnlidur', 'mjodm', 'hne', 'okkli', 'il'] as const
export type Hopur = (typeof HOPAR)[number]
export function stilla(G: Partial<Record<Hopur, THREE.Object3D | null>>, s: Stada) {
  // Herðablaðið tekur um þriðjung af lyftunni með upphandleggnum.
  const lyfta = Math.max(0, Math.max(s.oxl[1], -s.oxl[0]) - 0.45), h = lyfta * 0.36
  const n = (g: THREE.Object3D | null | undefined, c: P3 | number[]) => { if (g) um(g, c, q) }
  q.setFromAxisAngle(Z, h * (s.oxl[1] > -s.oxl[0] ? 1 : 0.6)); n(G.herda, [0.75, 3.1, 0.35])
  q.setFromAxisAngle(X, s.oxl[0]).multiply(r.setFromAxisAngle(Z, s.oxl[1] - (s.oxl[1] > -s.oxl[0] ? h : 0))).multiply(r.setFromAxisAngle(Yy, s.oxl[2])); n(G.oxl, J.oxl.c)
  q.setFromAxisAngle(as.set(...(J.olnbogi.a as P3)), -s.olnbogi); n(G.olnbogi, J.olnbogi.c)
  q.setFromAxisAngle(as.set(...(J.velta.a as P3)), s.velta); n(G.velta, J.velta.c)
  q.setFromAxisAngle(X, s.ulnlidur[0]).multiply(r.setFromAxisAngle(Z, s.ulnlidur[1])); n(G.ulnlidur, J.ulnlidur.c)
  q.setFromAxisAngle(X, s.mjodm[0]).multiply(r.setFromAxisAngle(Z, s.mjodm[1])).multiply(r.setFromAxisAngle(Yy, s.mjodm[2])); n(G.mjodm, J.mjodm.c)
  q.setFromAxisAngle(X, s.hne); n(G.hne, HNE)
  q.setFromAxisAngle(as.set(0.96, -0.1, -0.2).normalize(), s.okkli); n(G.okkli, OKKLI)
  q.setFromAxisAngle(as.set(0.25, -0.5, -0.82).normalize(), s.il); n(G.il, [0.72, -10.25, 0.8])
}
