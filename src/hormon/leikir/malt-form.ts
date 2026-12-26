import * as THREE from 'three'
import { N, PAPILLA } from './malt-likan'

/** Lögun og staðsetning líffæranna í Máltíðinni. Allt liggur í planinu z = 0 og er skorið í tvennt svo sjáist inn. Einingar eru valdar fyrir leikinn. */
const v3 = (x: number, y: number, z = 0) => new THREE.Vector3(x, y, z)
const mjuk = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k) }
const lina = (t: [number, number][], u: number) => { for (let i = 1; i < t.length; i++) if (u <= t[i][0]) { const [a, x] = t[i - 1], [b, y] = t[i]; return x + (y - x) * mjuk(a, b, u) } return t[t.length - 1][1] }

export const MAGI = new THREE.CatmullRomCurve3([v3(1.3, 2.2), v3(1.95, 1.7), v3(2.3, 0.8), v3(2.25, -0.2), v3(1.8, -1.0), v3(1.0, -1.45), v3(0.1, -1.5), v3(-0.75, -1.18)], false, 'centripetal')
const MAGI_R: [number, number][] = [[0, 0.25], [0.1, 0.66], [0.22, 0.94], [0.42, 1.02], [0.6, 0.84], [0.76, 0.6], [0.88, 0.42], [0.96, 0.31], [1, 0.27]]
export const magiR = (u: number) => lina(MAGI_R, u) * Math.min(1, Math.sqrt(Math.max(0.02, u / 0.07)))
export const SKEIF = new THREE.CatmullRomCurve3([v3(-0.75, -1.18), v3(-1.25, -0.98), v3(-1.75, -1.1), v3(-2.05, -1.55), v3(-2.1, -2.3), v3(-2.0, -2.95), v3(-1.6, -3.35), v3(-0.8, -3.45), v3(0.1, -3.4), v3(0.9, -3.2), v3(1.4, -2.8), v3(1.55, -2.2)], false, 'centripetal')
export const skeifR = (u: number) => 0.27 - 0.025 * Math.sin(u * 6.3) + 0.035 * mjuk(0.05, 0.12, u) * (1 - mjuk(0.12, 0.2, u))
export const VEGGUR = 0.09
export const MRIO = new THREE.CatmullRomCurve3([v3(0.5, 3.5), v3(0.72, 2.9), v3(1.1, 2.25), v3(1.6, 1.8)], false, 'centripetal')
export const ROR = 0.27

/** Brisið liggur á bak við magann, höfuðið í bugðunni á skeifugörninni. */
export const BRIS = new THREE.CatmullRomCurve3([v3(-1.25, -2.4, -0.5), v3(-0.5, -2.15, -0.7), v3(0.7, -2.05, -1.0), v3(1.9, -1.85, -1.1), v3(2.8, -1.4, -1.0)], false, 'centripetal')
export const brisR = (u: number) => lina([[0, 0.62], [0.18, 0.56], [0.3, 0.38], [0.6, 0.42], [1, 0.26]], u)
/** Gallblaðran, gallrásin og brisrásin koma saman á papillunni. */
export const GALL = v3(-3.0, -0.75, -0.3), PAP = SKEIF.getPointAt(PAPILLA)
export const GALLRAS = new THREE.CatmullRomCurve3([v3(-2.75, -1.2, -0.3), v3(-2.55, -1.6, -0.45), v3(-2.3, -1.85, -0.5), PAP.clone().add(v3(0, 0, -0.35)), PAP.clone().add(v3(0, 0, -0.1))], false, 'centripetal')
export const BRISRAS = new THREE.CatmullRomCurve3([v3(-0.7, -2.2, -0.7), v3(-1.3, -2.15, -0.6), v3(-1.85, -2.05, -0.5), PAP.clone().add(v3(0, 0, -0.35))], false, 'centripetal')

/** G-frumurnar sitja á bakvegg portvarðarhlutans, kirtlarnir sem taka við gastríni í búknum. */
export const G_U = [0.7, 0.77, 0.84, 0.91]
export const KIRTLAR_U = [0.2, 0.3, 0.4, 0.5]
const flaedi = (c: THREE.Curve<THREE.Vector3>, u: number) => { const p = c.getPointAt(u), t = c.getTangentAt(u); return { p, t, n: v3(-t.y, t.x), b: v3(0, 0, 1) } }
/** Punktur í magann: u eftir lengdinni, lat -1 til 1 þvert yfir og d dýpt 0 (skurðurinn) til 1 (bakveggur). */
export function iMaga(u: number, lat: number, d = 0.5, o = new THREE.Vector3()) { const f = flaedi(MAGI, u), r = magiR(u); return o.copy(f.p).addScaledVector(f.n, lat * r * Math.sqrt(Math.max(0, 1 - d * d)) * 0.95).addScaledVector(f.b, -d * r * 0.95) }
export function iSkeif(u: number, lat: number, d = 0.5, o = new THREE.Vector3()) { const f = flaedi(SKEIF, Math.min(0.999, Math.max(0.001, u))), r = skeifR(u); return o.copy(f.p).addScaledVector(f.n, lat * r * Math.sqrt(Math.max(0, 1 - d * d)) * 0.9).addScaledVector(f.b, -d * r * 0.9) }
export const skeifStefna = (u: number, o = new THREE.Vector3()) => o.copy(SKEIF.getTangentAt(Math.min(0.999, Math.max(0.001, u))))
export const skeifStadur = (u: number, o = new THREE.Vector3()) => SKEIF.getPointAt(Math.min(0.999, Math.max(0, u)), o)
export const GFRUMUR = G_U.map((u) => iMaga(u, 0.2, 0.9))
export const PORTUR = MAGI.getPointAt(1)
export const KIRTLAR = KIRTLAR_U.map((u) => iMaga(u, -0.5, 0.88))

/** Hvar á skeifugörninni er bendillinn, sem hlutfall 0 til 1 af lengdinni, og hve langt frá miðlínunni. */
const SM = Array.from({ length: 161 }, (_, i) => SKEIF.getPointAt(i / 160))
export function naestaSkeif(x: number, y: number) { let b = 0, bd = 1e9; for (let i = 0; i < SM.length; i++) { const d = (SM[i].x - x) ** 2 + (SM[i].y - y) ** 2; if (d < bd) { bd = d; b = i } } return { u: b / 160, d: Math.sqrt(bd) } }
export const naestaMagi = (x: number, y: number) => { let bd = 1e9; for (let i = 0; i <= 60; i++) { const p = MAGI.getPointAt(i / 60), d = (p.x - x) ** 2 + (p.y - y) ** 2; if (d < bd) bd = d } return Math.sqrt(bd) }

export interface Rond { geo: THREE.BufferGeometry; rim: THREE.BufferGeometry; fluid: THREE.BufferGeometry }
/** Hálfpípa (z ≤ 0) með upphafsgildi u og horni, brún með þykkt og flatt borð fyrir vökvann. */
export function rond(c: THREE.Curve<THREE.Vector3>, r: (u: number) => number, nu: number, nv = 20, thick = VEGGUR): Rond {
  const pos: number[] = [], U: number[] = [], A: number[] = [], idx: number[] = [], rp: number[] = [], rU: number[] = [], rS: number[] = [], ri: number[] = [], fp: number[] = [], fU: number[] = [], fV: number[] = [], fi: number[] = []
  for (let i = 0; i <= nu; i++) {
    const u = i / nu, f = flaedi(c, u), R = r(u)
    for (let j = 0; j <= nv; j++) { const a = Math.PI + (Math.PI * j) / nv, p = f.p.clone().addScaledVector(f.n, Math.cos(a) * R).addScaledVector(f.b, Math.sin(a) * R); pos.push(p.x, p.y, p.z); U.push(u); A.push(j / nv) }
    for (const s of [-1, 1]) { const a = f.p.clone().addScaledVector(f.n, s * R), b = f.p.clone().addScaledVector(f.n, s * (R + thick)); rp.push(a.x, a.y, 0.004, b.x, b.y, 0.004); rU.push(u, u); rS.push(0, 1) }
    const q = f.p.clone().addScaledVector(f.n, -R * 0.98), w = f.p.clone().addScaledVector(f.n, R * 0.98); fp.push(q.x, q.y, -0.02, w.x, w.y, -0.02); fU.push(u, u); fV.push(-1, 1)
  }
  for (let i = 0; i < nu; i++) {
    for (let j = 0; j < nv; j++) { const a = i * (nv + 1) + j, b = a + nv + 1; idx.push(a, b, a + 1, b, b + 1, a + 1) }
    const k = i * 4; ri.push(k, k + 4, k + 1, k + 4, k + 5, k + 1, k + 2, k + 3, k + 6, k + 6, k + 3, k + 7)
    const m = i * 2; fi.push(m, m + 2, m + 1, m + 2, m + 3, m + 1)
  }
  const mk = (p: number[], extra: Record<string, [number[], number]>, ix: number[], norm = false) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); for (const [k, [a, s]] of Object.entries(extra)) g.setAttribute(k, new THREE.Float32BufferAttribute(a, s)); g.setIndex(ix); if (norm) g.computeVertexNormals(); return g }
  return { geo: mk(pos, { aU: [U, 1], aA: [A, 1] }, idx, true), rim: mk(rp, { aU: [rU, 1], aS: [rS, 1] }, ri), fluid: mk(fp, { aU: [fU, 1], aV: [fV, 1] }, fi) }
}

/** Þykk rör með ójöfnum fyrir brisið og lifrina. */
export function ojafnt(c: THREE.Curve<THREE.Vector3>, r: (u: number) => number, nu: number, nv: number, ojafna: number, fra = 1) {
  const g = new THREE.TubeGeometry(c, nu, 1, nv, false), p = g.attributes.position as THREE.BufferAttribute, nrm = g.attributes.normal as THREE.BufferAttribute, q = new THREE.Vector3(), n = new THREE.Vector3()
  for (let i = 0; i < p.count; i++) {
    const u = Math.floor(i / (nv + 1)) / nu, cp = c.getPointAt(u); q.fromBufferAttribute(p, i); n.fromBufferAttribute(nrm, i)
    const k = 1 + ojafna * (Math.sin(q.x * 5.1 * fra + q.y * 3.7) * Math.sin(q.y * 6.3 * fra - q.z * 4.1) + 0.5 * Math.sin(q.x * 13 * fra + q.z * 9) * Math.cos(q.y * 11 * fra))
    q.copy(cp).addScaledVector(n, r(u) * k); p.setXYZ(i, q.x, q.y, q.z)
  }
  g.computeVertexNormals(); return g
}
export const FJOLDI = N
