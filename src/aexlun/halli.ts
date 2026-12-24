import { useMemo } from 'react'
import * as THREE from 'three'
import type { P3 } from '../sjukdomar/Senur'

/** Halli legs og legganga í líkamanum. Sama fall er í scripts/halli.py og tölurnar verða að vera eins. Líkanið er geymt beint og beygt hér. */
const H: [number, number][] = [[-14.8, 0], [-12.5, -2], [-11, -14], [-9.2, -32], [-8.4, -35], [-7.4, 0], [-6.4, 33], [-5.4, 53], [-4.2, 65], [-2.6, 76]]
const N = 640, Y0 = -14.8, Y1 = -1.1, D = (Y1 - Y0) / N, STOKK = (-20 * Math.PI) / 180, AED = (-25 * Math.PI) / 180
const hratt = (y: number) => { if (y <= H[0][0]) return H[0][1]; for (let i = 1; i < H.length; i++) if (y <= H[i][0]) { const [a, b] = [H[i - 1], H[i]]; return a[1] + ((b[1] - a[1]) * (y - a[0])) / (b[0] - a[0]) } return H[H.length - 1][1] }
const hra = Array.from({ length: N + 1 }, (_, i) => hratt(Y0 + i * D))
const TH = hra.map((_, i) => { let s = 0; for (let j = -24; j <= 24; j++) s += hra[Math.min(N, Math.max(0, i + j))]; return (s / 49) * (Math.PI / 180) })
const toflur = new Map<number, { y: Float64Array; z: Float64Array }>()
function tafla(k: number) {
  let t = toflur.get(k); if (t) return t
  t = { y: new Float64Array(N + 1), z: new Float64Array(N + 1) }; t.y[0] = Y0
  for (let i = 0; i < N; i++) { const m = ((TH[i] + TH[i + 1]) / 2) * k; t.y[i + 1] = t.y[i] + D * Math.cos(m); t.z[i + 1] = t.z[i] + D * Math.sin(m) }
  toflur.set(k, t); return t
}
const st = (a: number, b: number, x: number) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t) }
/** Færir punkt úr beinu hnitunum í hallann og skilar horninu um x. k = 1 er líkamsstaða og k = 0 alveg beint. */
export function halla(p: THREE.Vector3, k: number) {
  const t = tafla(k), x = Math.abs(p.x), { y, z } = p
  const w = st(3.1, 3.9, x) * (1 - st(-2.4, -2, y)); let s = Math.min(Y1, Math.max(Y0, y)); s += (Math.min(s, -5.3) - s) * w
  const a = Math.max(st(2.5, 3.4, x) * st(-2.4, -2, y), st(0.45, 0.8, y)); s += (Y1 - s) * a
  const u = (s - Y0) / D, i = Math.min(N - 1, Math.floor(u)), f = u - i; let h = (TH[i] + (TH[i + 1] - TH[i]) * f) * k; h += (AED * k - h) * w; h += (STOKK * k - h) * a
  const d = y - s, c = Math.cos(h), n = Math.sin(h); p.y = t.y[i] + (t.y[i + 1] - t.y[i]) * f + d * c - z * n; p.z = t.z[i] + (t.z[i + 1] - t.z[i]) * f + d * n + z * c
  return h
}
const v = new THREE.Vector3(), q = new THREE.Quaternion(), X = new THREE.Vector3(1, 0, 0)
export const hallaP = (p: P3, k: number): P3 => { v.set(...p); halla(v, k); return [v.x, v.y, v.z] }
/** Færir hlut með stefnu sinni, til dæmis sáðfrumu á ferð. */
export function hallaO(o: THREE.Object3D, k: number) { const h = halla(o.position, k); o.quaternion.premultiply(q.setFromAxisAngle(X, h)) }

const geymt = new WeakMap<THREE.BufferGeometry, Map<string, THREE.BufferGeometry>>()
/** Þessi net eru mótuð beint í líkamsstöðu. */
const BEIN = new Set(['bladra_h', 'endatharmur_h', 'sambryskja_h'].flatMap((n) => [n, n + '_flotur']))
function beygt(g: THREE.BufferGeometry, k: number, vinstri: boolean) {
  let m = geymt.get(g); if (!m) geymt.set(g, (m = new Map())); const l = `${k}${vinstri}`; let n = m.get(l); if (n) return n
  n = new THREE.BufferGeometry(); const p = (g.attributes.position as THREE.BufferAttribute).clone(), i0 = g.index!
  if (vinstri) { const u: number[] = []; for (let a = 0; a < i0.count; a += 3) { const [A, B, C] = [i0.getX(a), i0.getX(a + 1), i0.getX(a + 2)]; if (p.getX(A) + p.getX(B) + p.getX(C) < 0) u.push(A, B, C) } n.setIndex(u) } else n.setIndex(i0)
  for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); halla(v, k); p.setXYZ(i, v.x, v.y, v.z) }
  n.setAttribute('position', p); n.computeVertexNormals(); m.set(l, n); return n
}
/** Net úr kven.glb í réttum halla. Hvert net er beygt þegar það er fyrst notað. vinstri: aðeins helmingurinn með x < 0. */
export const useHalla = (g: Record<string, THREE.BufferGeometry>, k: number, vinstri = false) => useMemo(() => new Proxy(g, { get: (t, n: string) => (!t[n] ? t[n] : BEIN.has(n) ? t[n] : beygt(t[n], k, vinstri && !/_h(_flotur)?$/.test(n))) }), [g, k, vinstri])
