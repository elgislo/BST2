import * as THREE from 'three'

/** Sami reikningur og computeVertexNormals í three á neti með vísum, en beint á tölunum. Notað þar sem form breytist í hverjum ramma. */
export function reiknaVigra(g: THREE.BufferGeometry) {
  const p = g.attributes.position as THREE.BufferAttribute, ix = g.index
  if (!ix || !(p.array instanceof Float32Array) || (p as unknown as { isInterleavedBufferAttribute?: boolean }).isInterleavedBufferAttribute) { g.computeVertexNormals(); return }
  let n = g.attributes.normal as THREE.BufferAttribute | undefined
  if (!n || n.count !== p.count) { n = new THREE.BufferAttribute(new Float32Array(p.count * 3), 3); g.setAttribute('normal', n) }
  const P = p.array, I = ix.array, V = n.array as Float32Array; V.fill(0)
  for (let t = 0; t < ix.count; t += 3) {
    const a = I[t] * 3, b = I[t + 1] * 3, c = I[t + 2] * 3, x = P[b], y = P[b + 1], z = P[b + 2]
    const ux = P[c] - x, uy = P[c + 1] - y, uz = P[c + 2] - z, vx = P[a] - x, vy = P[a + 1] - y, vz = P[a + 2] - z
    const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx
    V[a] += nx; V[a + 1] += ny; V[a + 2] += nz; V[b] += nx; V[b + 1] += ny; V[b + 2] += nz; V[c] += nx; V[c + 1] += ny; V[c + 2] += nz
  }
  for (let i = 0; i < V.length; i += 3) { const l = Math.sqrt(V[i] * V[i] + V[i + 1] * V[i + 1] + V[i + 2] * V[i + 2]) || 1; V[i] /= l; V[i + 1] /= l; V[i + 2] /= l }
  n.needsUpdate = true
}
