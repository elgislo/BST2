import * as THREE from 'three'
import type { P3 } from '../sameiginlegt/form'
import J from './lidir.json'

/** Mál vísifingurs: Q eru liðirnir, upph sömu punktar með handarbaksbeininu fremst, AX beygjuásinn, H0 beygjan í hvíld og LOFI áttin að lófanum. */
export const V = (p: number[]) => new THREE.Vector3(...(p as P3)), Q = J.fingur[1].map(V)
export const AFTUR = V(J.hond.m2).multiplyScalar(2).sub(Q[0])
export const AX = Q[1].clone().sub(Q[0]).cross(Q[2].clone().sub(Q[1])).normalize()
export const upph = [AFTUR, ...Q], st = [0, 1, 2, 3].map((i) => upph[i + 1].clone().sub(upph[i]).normalize())
export const H0 = [0, 1, 2].map((i) => Math.atan2(st[i].clone().cross(st[i + 1]).dot(AX), st[i].dot(st[i + 1])))
export const LOFI = st.map((s) => AX.clone().cross(s).normalize())
/** Yfirborð beins lófamegin við hlutfallið u: hæð, hliðrun til hliðar og hálf breidd. */
export function yfirbord(g: THREE.BufferGeometry, b: number, u: number) {
  const p = g.attributes.position, o = upph[b].clone().lerp(upph[b + 1], u), v = new THREE.Vector3(); let h = 0, x0 = 1, x1 = -1
  for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p as THREE.BufferAttribute, i).sub(o); if (Math.abs(v.dot(st[b])) > 0.035) continue; const x = v.dot(AX); x0 = Math.min(x0, x); x1 = Math.max(x1, x); h = Math.max(h, v.dot(LOFI[b])) }
  return { h, x: (x0 + x1) / 2, b: (x1 - x0) / 2 }
}
