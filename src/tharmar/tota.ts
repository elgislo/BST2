import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { pudi } from '../magi/pudi'

/** Þarmatota skorin eftir endilöngu. Aftari helmingurinn stendur eftir. Kjarninn hefur geislann RK og þekjan er TH á þykkt. */
export const RK = 1.05, TH = 0.8, Y0 = -3.7, Y1 = 2.35, TOPPUR = Y1 + RK + TH
const BOGI = (Math.PI / 2) * RK, S = Y1 - Y0 + BOGI
/** Snið totunnar: s er 0 neðst og 1 á toppnum. Skilar geisla, hæð og stefnu út á við. */
export function snid(s: number) { const d = s * S, b = Y1 - Y0; if (d <= b) return { r: RK, y: Y0 + d, nr: 1, ny: 0 }; const a = (d - b) / RK; return { r: Math.cos(a) * RK, y: Y1 + Math.sin(a) * RK, nr: Math.cos(a), ny: Math.sin(a) } }
const RADIR = 16, HB = 6
export const erBikar = (k: number, j: number) => (k * 5 + j * 3) % 11 === 4 && k < RADIR - 2
export function tota() {
  const F: THREE.BufferGeometry[] = [], B: THREE.BufferGeometry[] = [], K: THREE.BufferGeometry[] = []
  for (let k = 0; k < RADIR; k++) { const sm = (k + 0.5) / RADIR, hb = k > RADIR - 2 ? 3 : HB, dh = Math.PI / hb
    for (let j = 0; j < hb; j++) {
      const h0 = Math.PI / 2 + j * dh, g = pudi((u, v, w, o) => { const p = snid(sm + (v * 0.485) / RADIR), h = h0 + ((u * 0.97 + 1) / 2) * dh, t = ((w + 1) / 2) * TH, r = p.r + p.nr * t; o.set(Math.sin(h) * r, p.y + p.ny * t, Math.cos(h) * r) })
      ;(erBikar(k, j) ? B : F).push(g)
      if (j === 0 || j === hb - 1) { const p = snid(sm), q = new THREE.SphereGeometry(0.13, 18, 14); q.scale(1.35, 1, 1); q.rotateZ((j ? -1 : 1) * Math.asin(p.ny)); q.translate((j ? -1 : 1) * (p.r + p.nr * TH * 0.3), p.y + p.ny * TH * 0.3, 0); K.push(q) }
    }
  }
  return { fruma: mergeGeometries(F), bikar: mergeGeometries(B), kjarnar: mergeGeometries(K) }
}
/** Innra borð totunnar, þar sem æðarnar liggja. */
export function kjarni() { const p = Array.from({ length: 40 }, (_, i) => { const q = snid(i / 39); return new THREE.Vector2(Math.max(0.001, q.r - 0.01), q.y) }); return new THREE.LatheGeometry(p, 40, Math.PI / 2, Math.PI) }
/** Heil tota séð utan frá, til hliðar. */
export function heilTota() { const p: THREE.Vector2[] = []; for (let i = 0; i <= 50; i++) { const q = snid(i / 50); p.push(new THREE.Vector2(Math.max(0, q.r + q.nr * TH), q.y + q.ny * TH)) } return new THREE.LatheGeometry(p, 48) }
const pipa = (p: [number, number, number][], r: number, n = 40, h = 10) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p.map((x) => new THREE.Vector3(...x)), false, 'centripetal'), n, r, h)
/** Háræðanetið rétt undir þekjunni. */
export function haraedar() {
  const g: THREE.BufferGeometry[] = [], R = RK - 0.14, at = (h: number, s: number, d = 0): [number, number, number] => { const p = snid(s); return [Math.sin(h) * (p.r - 0.14 - d), p.y - p.ny * 0.14, Math.cos(h) * (p.r - 0.14 - d) - 0.02] }
  const H = [0.52, 0.72, 0.9, 1.1, 1.28, 1.48].map((x) => x * Math.PI)
  H.forEach((h, i) => { g.push(pipa(Array.from({ length: 15 }, (_, k) => at(h + 0.1 * Math.sin(k * 1.9 + i), 0.02 + (k / 14) * 0.93)), 0.05, 90)) })
  for (let k = 0; k < 13; k++) for (let i = 0; i < 5; i++) { const s = 0.05 + k * 0.066 + 0.02 * Math.sin(i * 3 + k); g.push(pipa([at(H[i], s), at((H[i] + H[i + 1]) / 2, s + 0.035), at(H[i + 1], s + 0.015)], 0.036, 12, 8)) }
  void R
  return mergeGeometries(g)
}
export const slagaed = () => mergeGeometries([pipa([[-0.42, -6.5, -0.45], [-0.4, -3, -0.42], [-0.36, 0.5, -0.4], [-0.3, 2.4, -0.38], [-0.1, 3, -0.3]], 0.095, 60, 14), ...[0.6, 1.4, 2.2].map((y, i) => pipa([[-0.36, y, -0.4], [-0.6, y + 0.25, -0.42], [-0.85, y + 0.3, -0.25 - i * 0.06]], 0.05, 14))])
export const blaaed = () => mergeGeometries([pipa([[0.46, -6.5, -0.45], [0.44, -3, -0.42], [0.42, 0.5, -0.4], [0.36, 1.9, -0.38], [0.55, 2.5, -0.35]], 0.115, 60, 14), ...[-2.2, -0.9, 0.5].map((y) => pipa([[0.43, y - 0.2, -0.4], [0.64, y, -0.38], [0.87, y + 0.25, -0.22]], 0.055, 14))])
export const vessaaed = () => { const p = [[0.001, 2.05], [0.1, 1.98], [0.17, 1.8], [0.19, 1.3], [0.17, -1], [0.18, -6.5]].map(([x, y]) => new THREE.Vector2(x, y)); const g = new THREE.LatheGeometry(new THREE.SplineCurve(p).getPoints(60), 26); g.translate(0, 0, -0.32); return g }
