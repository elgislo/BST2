// Punktar fyrir fituna undir húðinni í kaflanum Fitan. Húðin í likami.glb er tvöföld skel og aðeins ytra borðið á að gilda.
// node scripts/build-fita.mjs
import fs from 'node:fs'
import * as THREE from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js'
globalThis.self = globalThis
const b = fs.readFileSync('public/models/likami.glb'), l = new GLTFLoader(); l.setMeshoptDecoder(MeshoptDecoder)
const { scene } = await l.parseAsync(b.buffer.slice(b.byteOffset, b.byteOffset + b.length), ''); scene.updateMatrixWorld(true)
const hud = scene.getObjectByName('hud'), P = hud.geometry.attributes.position, I = hud.geometry.index, H = []
for (let i = 0; i < P.count; i++) H.push(new THREE.Vector3().fromBufferAttribute(P, i).applyMatrix4(hud.matrixWorld))
let fr = 7; const rnd = () => { fr = (fr * 16807) % 2147483647; return fr / 2147483647 }
const T = [], cum = []; let s = 0
for (let i = 0; i < I.count; i += 3) { const [a, c, d] = [0, 1, 2].map((k) => H[I.getX(i + k)]), n = c.clone().sub(a).cross(d.clone().sub(a)); s += n.length() / 2; cum.push(s); T.push([a, c, d, n.normalize()]) }
const mjuk = (a, c, x) => { const k = Math.min(1, Math.max(0, (x - a) / (c - a))); return k * k * (3 - 2 * k) }
/** Hve þykk fitan er á hverjum stað, frá 0 til 1. Neikvætt þar sem engin á að sjást: hendur, fætur og hvirfill. */
const thykkt = ({ x, y, z }) => {
  const ax = Math.abs(x); if (y > 5.35) return y < 6.3 && z > 0.2 ? 0.1 : -1; if (ax > 1.55 && y > -3.6) return y < -0.55 ? -1 : 0.32; if (y < -7.6) return -1
  return Math.max(0.3, mjuk(-0.9, 0.2, y) * (1 - mjuk(2.2, 3.4, y)) * (z > -0.2 ? 1 : 0.7), mjuk(-3.8, -1.6, y) * (1 - mjuk(-0.4, 0.6, y)) * (0.75 + 0.25 * mjuk(0.3, 1, ax)))
}
/** Ytra borðið sér út: einhver geisli frá því hittir ekkert. */
const geisli = new THREE.Ray(), h = new THREE.Vector3()
const ut = (p, n) => { for (let k = 0; k < 4; k++) { geisli.origin.copy(p).addScaledVector(n, 0.004); geisli.direction.copy(n).add(h.set(rnd() - 0.5, (rnd() - 0.5) * 0.6, rnd() - 0.5).multiplyScalar(k ? 1 : 0)).normalize(); if (!T.some(([a, c, d]) => geisli.intersectTriangle(a, c, d, false, h))) return true } return false }
const U = []
for (let i = 0; i < 90000 && U.length < 4200; i++) {
  const m = rnd() * s; let lo = 0, hi = T.length - 1; while (lo < hi) { const q = (lo + hi) >> 1; if (cum[q] < m) lo = q + 1; else hi = q }
  let u = rnd(), v = rnd(); if (u + v > 1) { u = 1 - u; v = 1 - v }
  const [a, c, d, n] = T[lo], p = a.clone().multiplyScalar(1 - u - v).addScaledVector(c, u).addScaledVector(d, v), t = thykkt(p); if (t < 0) continue
  const r = (0.06 + 0.06 * t) * (0.85 + 0.3 * rnd()); if (U.some((q) => q.p.distanceTo(p) < (q.r + r) * 0.62)) continue
  if (!ut(p, n)) continue
  U.push({ p, n, r, t })
}
const R = (x) => Math.round(x * 100)
// Staðurinn er færður inn fyrir húðina svo bleðillinn standi hvergi út úr.
fs.writeFileSync('src/fitan/hudfita.json', JSON.stringify(U.flatMap(({ p, n, r, t }) => { const d = r * 0.75 + 0.05 + 0.08 * t * rnd(); return [p.x - n.x * d, p.y - n.y * d, p.z - n.z * d, n.x, n.y, n.z, r].map(R) })))
console.log(U.length, 'bleðlar', (fs.statSync('src/fitan/hudfita.json').size / 1024).toFixed(0) + ' kB')
