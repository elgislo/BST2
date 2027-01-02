import * as THREE from 'three'
import { reiknaVigra } from '../svid/vigrar'

const T = new THREE.Vector3(), N = new THREE.Vector3(), B = new THREE.Vector3(), A = new THREE.Vector3(), C = new THREE.Vector3()
export type Mal2 = (k: number, h: number) => number
/** Opin renna með þykkum vegg: pípa sem er skorin eftir endilöngu svo sjáist inn í hana. Miðlínan liggur í xy-fleti og opið snýr að +z.
 *  h fer frá h0 til h1 þar sem 0 er að áhorfanda, svo PI/2 til 3PI/2 er aftari helmingurinn. */
export class Renna {
  geo = new THREE.BufferGeometry(); c: THREE.Vector3[]; private P: Float32Array
  constructor(public n: number, public m: number, private h0 = Math.PI / 2, private h1 = (3 * Math.PI) / 2) {
    const w = m + 1, l = n + 1, I: number[] = [], net = (o: number, a: number, b: number) => { for (let i = 0; i < a - 1; i++) for (let j = 0; j < b - 1; j++) { const p = o + i * b + j, q = p + b; I.push(p, p + 1, q, p + 1, q + 1, q) } }
    net(0, l, w); net(l * w, l, w); net(2 * l * w, l, 2); net(2 * l * w + 2 * l, l, 2); net(2 * l * w + 4 * l, 2, w); net(2 * l * w + 4 * l + 2 * w, 2, w)
    this.P = new Float32Array((2 * l * w + 4 * l + 4 * w) * 3); this.c = Array.from({ length: l }, () => new THREE.Vector3())
    this.geo.setAttribute('position', new THREE.BufferAttribute(this.P, 3)); this.geo.setIndex(I)
  }
  horn(j: number) { return this.h0 + ((this.h1 - this.h0) * j) / this.m }
  uppfaera(stad: (k: number, ut: THREE.Vector3) => void, inn: Mal2, ut: Mal2) {
    const { n, m, P, c } = this, w = m + 1, l = n + 1, o2 = l * w, o3 = 2 * o2, o4 = o3 + 2 * l, o5 = o4 + 2 * l, o6 = o5 + 2 * w
    const set = (i: number, v: THREE.Vector3) => { P[i * 3] = v.x; P[i * 3 + 1] = v.y; P[i * 3 + 2] = v.z }
    for (let k = 0; k <= n; k++) stad(k, c[k])
    N.set(0, 0, 1)
    for (let k = 0; k <= n; k++) {
      T.copy(c[Math.min(n, k + 1)]).sub(c[Math.max(0, k - 1)]).normalize(); B.crossVectors(N, T)
      for (let j = 0; j <= m; j++) {
        const h = this.horn(j), co = Math.cos(h), si = Math.sin(h), a = inn(k, h), b = Math.max(a, ut(k, h))
        A.copy(c[k]).addScaledVector(N, co * a).addScaledVector(B, si * a); C.copy(c[k]).addScaledVector(N, co * b).addScaledVector(B, si * b)
        set(k * w + j, A); set(o2 + k * w + j, C)
        if (j === 0) { set(o3 + k * 2, A); set(o3 + k * 2 + 1, C) } if (j === m) { set(o4 + k * 2, A); set(o4 + k * 2 + 1, C) }
        if (k === 0) { set(o5 + j, A); set(o5 + w + j, C) } if (k === n) { set(o6 + j, A); set(o6 + w + j, C) }
      }
    }
    this.geo.attributes.position.needsUpdate = true; reiknaVigra(this.geo); this.geo.boundingSphere = new THREE.Sphere(c[n >> 1].clone(), 40)
  }
}
