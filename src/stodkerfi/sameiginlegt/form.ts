import * as THREE from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'

export type P3 = [number, number, number]
export const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z)
/** Setur saman form í eitt net svo hægt sé að teikna mörg eintök í einu kalli. */
export function saman(L: THREE.BufferGeometry[]) {
  const G = L.map((g) => { const h = g.index ? g.toNonIndexed() : g; for (const n of Object.keys(h.attributes)) if (n !== 'position' && n !== 'normal') h.deleteAttribute(n); return h })
  return mergeGeometries(G)!
}
/** Stöng milli tveggja punkta. */
export function stong(a: THREE.Vector3, b: THREE.Vector3, r: number, hl = 10, r2 = r) {
  const d = b.clone().sub(a), g = new THREE.CylinderGeometry(r2, r, d.length(), hl, 1)
  g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize())); g.translate((a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2)
  return g
}
export const kula = (p: P3, r: number | P3, w = 14, h = 10) => { const g = new THREE.SphereGeometry(1, w, h); if (typeof r === 'number') g.scale(r, r, r); else g.scale(...r); g.translate(...p); return g }
export function pipa(pt: THREE.Vector3[], r: number, n = 40, hl = 8, lokad = false) { return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pt, lokad), n, r, hl, lokad) }
/** Plata með þykkt eftir ferli í xy-fleti, dregin í z. arc geymir lengdina frá upphafi svo bylgja geti farið eftir henni. */
export function bordi(ferill: [number, number][], thykkt: number, z0: number, z1: number, nz = 8) {
  const c = new THREE.CatmullRomCurve3(ferill.map(([x, y]) => V(x, y, 0)), false, 'centripetal'), n = ferill.length * 10, P = c.getPoints(n), L: number[] = [0]
  for (let i = 1; i <= n; i++) L.push(L[i - 1] + P[i].distanceTo(P[i - 1]))
  const N = P.map((_, i) => { const a = P[Math.max(0, i - 1)], b = P[Math.min(n, i + 1)], t = b.clone().sub(a).normalize(); return V(-t.y, t.x, 0) })
  const pos: number[] = [], nor: number[] = [], arc: number[] = [], idx: number[] = []
  const flotur = (f: (i: number, j: number) => THREE.Vector3, m: (i: number, j: number) => THREE.Vector3, J: number, ofugt: boolean) => {
    const s = pos.length / 3
    for (let i = 0; i <= n; i++) for (let j = 0; j <= J; j++) { const p = f(i, j), q = m(i, j); pos.push(p.x, p.y, p.z); nor.push(q.x, q.y, q.z); arc.push(L[i]) }
    for (let i = 0; i < n; i++) for (let j = 0; j < J; j++) { const a = s + i * (J + 1) + j, b = a + J + 1; if (ofugt) idx.push(a, b, a + 1, a + 1, b, b + 1); else idx.push(a, a + 1, b, a + 1, b + 1, b) }
  }
  const h = thykkt / 2, zz = (j: number) => z0 + (z1 - z0) * j / nz
  flotur((i, j) => P[i].clone().addScaledVector(N[i], h).setZ(zz(j)), (i) => N[i], nz, false)
  flotur((i, j) => P[i].clone().addScaledVector(N[i], -h).setZ(zz(j)), (i) => N[i].clone().negate(), nz, true)
  flotur((i, j) => P[i].clone().addScaledVector(N[i], j ? h : -h).setZ(z1), () => V(0, 0, 1), 1, true)
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('arc', new THREE.Float32BufferAttribute(arc, 1)); g.setIndex(idx)
  return { g, lengd: L[n], punktur: (s: number) => { let i = 0; while (i < n - 1 && L[i + 1] < s) i++; return P[i].clone().lerp(P[i + 1], Math.min(1, Math.max(0, (s - L[i]) / (L[i + 1] - L[i] || 1)))) } }
}
/** Sexhyrnt net: miðja og hringir í kring. */
export function sexnet(a: number, hringir: number): [number, number][] {
  const U: [number, number][] = []
  for (let q = -hringir; q <= hringir; q++) for (let r = Math.max(-hringir, -q - hringir); r <= Math.min(hringir, -q + hringir); r++) U.push([a * (q + r / 2), a * r * Math.sqrt(3) / 2])
  return U
}
