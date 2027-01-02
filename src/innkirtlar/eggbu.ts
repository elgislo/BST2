import * as THREE from 'three'
import { slembi } from '../svid/Leiksvid'
import { mergeGeometries, mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js'
import type { Verk } from '../svid/sneidar'

const smax = (a: number, b: number, k: number) => { const h = Math.max(0, k - Math.abs(a - b)) / k; return Math.max(a, b) + h * h * k * 0.25 }
/** Þrjú ástönd frumnanna: flatar, teningslaga og háar. Fyrri talan er geisli holsins og sú seinni ytra borð eggbúsins. */
export const ASTAND = { lagt: [2.92, 3.22], venja: [2.52, 3.2], hatt: [1.72, 3.42] } as const
const mid = (a: readonly [number, number]) => (a[0] + a[1]) / 2
/** Frumurnar eru í slembinni röð í netinu, svo hægt er að láta þær hverfa eina af annarri. saeti segir hvar í röðinni frumurnar á skurðinum eru, 0 til 1. */
export interface Eggbu { geo: THREE.BufferGeometry; brun: THREE.Vector3[]; saeti: number[] }
/** Skjaldkirtilseggbú: eitt lag af frumum utan um hol. Formin þrjú eru í sama neti svo frumurnar geti hækkað og lækkað. skurdur sker framan af kúlunni við það z-hnit. */
export function* eggbu(n: number, nakv: number, skurdur?: number): Verk<Eggbu> {
  const att = Array.from({ length: n }, (_, i) => { const y = 1 - (2 * i + 1) / n, r = Math.sqrt(1 - y * y), w = i * 2.399963; return new THREE.Vector3(Math.cos(w) * r, y, Math.sin(w) * r) })
  const synd = att.filter((a) => skurdur === undefined || a.z * mid(ASTAND.venja) < skurdur + 0.24).map((a, i) => ({ a, r: slembi(i, 77) })).sort((x, y) => x.r - y.r).map((x) => x.a)
  const grunnur = new THREE.IcosahedronGeometry(1, nakv); grunnur.deleteAttribute('uv'); grunnur.deleteAttribute('normal')
  const ku = mergeVertices(grunnur, 1e-4), Q = ku.attributes.position, u = new THREE.Vector3(), q = new THREE.Vector3()
  const smida = function* (stig: readonly [number, number]): Verk<THREE.BufferGeometry> { const net: THREE.BufferGeometry[] = []; for (const a of synd) {
    const R = mid(stig), g = ku.clone(), P = g.attributes.position, c = a.clone().multiplyScalar(R)
    if (skurdur !== undefined) { const h = skurdur - 0.07; if (c.z > h) c.z = h }
    const gr = att.filter((b) => b !== a && b.distanceTo(a) < 0.62).map((b) => { const nn = b.clone().sub(a); const l = nn.length(); nn.divideScalar(l); return { n: nn, h: nn.dot(q.copy(a).add(b).multiplyScalar(0.5)) } }), G = gr.length, nc = new Float64Array(G), nu = new Float64Array(G), H = Float64Array.from(gr, (x) => x.h)
    // Hliðarnar eru línulegar eftir geislanum, svo margfeldin eru reiknuð einu sinni á punkt.
    // Aðeins formerkið skiptir máli og talan lækkar aldrei, svo hætt er um leið og punkturinn er kominn út fyrir.
    const f = (t: number) => {
      const x = c.x + u.x * t, y = c.y + u.y * t, z = c.z + u.z * t, r = Math.sqrt(x * x + y * y + z * z); let d = smax(r - stig[1], stig[0] - r, 0.16)
      for (let j = 0; j < G; j++) { const v = nc[j] + nu[j] * t - H[j] * r + 0.018, m = d - v; if (m <= -0.14) d = v; else if (m < 0.14) { const h = (0.14 - Math.abs(m)) / 0.14; d = Math.max(d, v) + h * h * 0.035 } if (d >= 0) return d }
      return skurdur === undefined ? d : smax(d, z - skurdur, 0.05)
    }
    for (let i = 0; i < P.count; i++) { u.fromBufferAttribute(Q, i); gr.forEach((x, j) => { nc[j] = x.n.dot(c); nu[j] = x.n.dot(u) }); let lo = 0, hi = 0.05; while (hi < 2.2 && f(hi) < 0) { lo = hi; hi += 0.07 } for (let j = 0; j < 9; j++) { const t = (lo + hi) / 2; if (f(t) < 0) lo = t; else hi = t } P.setXYZ(i, c.x + u.x * lo, c.y + u.y * lo, c.z + u.z * lo) }
    g.computeVertexNormals(); net.push(g); yield
  } return mergeGeometries(net)! }
  const a = yield* smida(ASTAND.venja), b = yield* smida(ASTAND.lagt), c = yield* smida(ASTAND.hatt)
  a.morphAttributes.position = [b.attributes.position as THREE.BufferAttribute, c.attributes.position as THREE.BufferAttribute]; a.morphAttributes.normal = [b.attributes.normal as THREE.BufferAttribute, c.attributes.normal as THREE.BufferAttribute]; a.morphTargetsRelative = false
  const br = skurdur === undefined ? [] : synd.map((x, i) => ({ x, i })).filter(({ x }) => Math.abs(x.z * mid(ASTAND.venja) - skurdur) < 0.3)
  return { geo: a, brun: br.map((q) => q.x), saeti: br.map((q) => q.i / synd.length) }
}
/** Vægi formanna þegar TSH er h: 0 er ekkert, 0,5 venjulegt og 1 mjög mikið. */
export const vaegi = (h: number): [number, number] => [Math.max(0, 1 - h * 2), Math.max(0, h * 2 - 1)]
/** Geisli holsins og ytra borðsins við sama gildi. */
export const geislar = (h: number): [number, number] => { const [a, b] = vaegi(h), s = 1 - a - b, x = (i: 0 | 1) => ASTAND.venja[i] * s + ASTAND.lagt[i] * a + ASTAND.hatt[i] * b; return [x(0), x(1)] }
