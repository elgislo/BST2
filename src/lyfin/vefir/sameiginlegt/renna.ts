import * as THREE from 'three'
import type { P2 } from './grunnur'

/** Hálf renna sem er opin að framan. */
export const renna = (c: (u: number) => P2, r: (u: number) => number, th: number, n = 40) => {
  const M = 18, P: number[] = [], ix: number[] = [], m = 2 * (M + 1)
  for (let j = 0; j <= n; j++) {
    const u = j / n, a = c(Math.max(0, u - 0.01)), b = c(Math.min(1, u + 0.01)), l = Math.hypot(b[0] - a[0], b[1] - a[1]), hx = (b[1] - a[1]) / l, hy = -(b[0] - a[0]) / l, [x, y] = c(u)
    for (let k = 0; k < m; k++) { const uti = k <= M, w = ((uti ? k : 2 * M + 1 - k) / M) * Math.PI, R = r(u) + (uti ? th : 0); P.push(x + hx * Math.cos(w) * R, y + hy * Math.cos(w) * R, -Math.sin(w) * R) }
    if (j < n) for (let k = 0; k < m; k++) { const q = j * m + k, s = j * m + ((k + 1) % m); ix.push(q, s, q + m, s, s + m, q + m) }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(ix); g.computeVertexNormals(); return g
}
