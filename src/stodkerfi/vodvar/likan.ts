import * as THREE from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import J from '../lidir/lidir.json'
import FESTUR from './festur.json'
import { HNE, OKKLI } from '../lidir/beinasafn'
import type { P3 } from '../sameiginlegt/form'

export type Vodvi = keyof typeof FESTUR
export const FEST = FESTUR as unknown as Record<Vodvi, { m: P3; o: P3[]; i: P3[] }>
export const HEITI = Object.keys(FESTUR) as Vodvi[], N = HEITI.length
export const NR = Object.fromEntries(HEITI.map((k, i) => [k, i])) as Record<Vodvi, number>

// ---- Staða líkamans í gráðum. Hægri hliðin er spegluð svo sömu tölur þýða sömu hreyfingu báðum megin.
/** ox beygja (−), oz fráfærsla, oy útsnúningur, olnb beygja, velta ranghverfing, ux beygja (−), uz til hliðar, fi hnúar, kj kjúkur, th þumall, hu herðablað upp á við, hf fram, hl lyfting, mx beygja (−), mz fráfærsla, my útsnúningur, hne, okkli iljarbeygja, il inn, ta tær upp, fi2 og kj2 baugfingur og litlifingur séu þeir öðruvísi en hinir. */
export const LK = ['ox', 'oz', 'oy', 'olnb', 'velta', 'ux', 'uz', 'fi', 'kj', 'th', 'hu', 'hf', 'hl', 'mx', 'mz', 'my', 'hne', 'okkli', 'il', 'ta', 'fi2', 'kj2'] as const
export type Limir = Partial<Record<(typeof LK)[number], number>> & { flatt?: boolean }
export interface Drog { rot?: P3; bak?: P3; hofud?: P3; b?: Limir; v?: Limir; h?: Limir; lagt?: number; laust?: number; upp?: number }
const T = 12, K = LK.length
export const LENGD = T + 2 * K
/** Slök staða með örlítið beygðum fingrum og lófann að lærinu. */
const HVILD: Limir = { ox: 4, oz: 5, olnb: 12, velta: 60, fi: 18, kj: 26, th: 12 }
export function stada(d: Drog = {}): Float32Array {
  const a = new Float32Array(LENGD), rot = d.rot ?? [0, 0, 0]; a.set(rot, 0); a.set(d.bak ?? [0, 0, 0], 3); a.set(d.hofud ?? [0, 0, 0], 6); a[9] = d.lagt ?? 0; a[10] = d.laust ?? 0; a[11] = d.upp ?? 0
  ;[d.v, d.h].forEach((l, s) => { const x: Limir = { ...HVILD, ...d.b, ...l }; x.fi2 ??= x.fi; x.kj2 ??= x.kj; LK.forEach((k, i) => { a[T + s * K + i] = x[k] ?? 0 }); if (x.flatt) a[T + s * K + LK.indexOf('okkli')] = -(rot[0] + (x.mx ?? 0) + (x.hne ?? 0)) })
  return a
}
const g = Math.PI / 180, X = new THREE.Vector3(1, 0, 0), Y = new THREE.Vector3(0, 1, 0), Z = new THREE.Vector3(0, 0, 1)
const mid = (L: number[][]) => [0, 1, 2].map((k) => L.reduce((s, p) => s + p[k], 0) / L.length) as P3
const FI = J.fingur as number[][][], HNUAR = mid(FI.slice(1).map((f) => f[0])), KJ = mid(FI.slice(1).map((f) => f[1])), FAS = new THREE.Vector3(...(FI[1][0].map((v, k) => v - FI[4][0][k]) as P3)).normalize(), TH = J.thumall.t as P3, THA = new THREE.Vector3(-0.25, -0.95, 0.1).normalize()
const OLA = new THREE.Vector3(...(J.olnbogi.a as P3)), VEA = new THREE.Vector3(...(J.velta.a as P3)), OKA = new THREE.Vector3(0.96, -0.1, -0.2).normalize(), ILA = new THREE.Vector3(0.25, -0.5, -0.82).normalize()
export const GOLF = -10.73
const SNERT: [number, P3][] = [[13, [0.72, GOLF, 0.35]], [13, [0.85, GOLF, 1.65]], [14, [0.85, GOLF, 2.2]]]
/** 0 grind, 1 brjóst, 2 höfuð, 3 herðablað, 4 upphandleggur, 5 öln, 6 geislabein, 7 hönd, 8–9 vísifingur og langatöng, 10 þumall, 11 læri, 12 fótleggur, 13 fótur, 14 tær, 15–16 baugfingur og litlifingur. */
export const LIDIR = 17
const FOR = [-1, 0, 1, 1, 3, 4, 5, 6, 7, 8, 7, 0, 11, 12, 13, 7, 15]
const q = new THREE.Quaternion(), r = new THREE.Quaternion(), v = new THREE.Vector3(), m = new THREE.Matrix4(), SP = new THREE.Matrix4().makeScale(-1, 1, 1)
/** Reiknar liðfylkin 15 fyrir báðar hliðar. ut[0] er vinstri, ut[1] hægri. */
export function lidfylki(a: Float32Array, ut: [THREE.Matrix4[], THREE.Matrix4[]], stad: THREE.Vector3) {
  const um = (o: THREE.Matrix4, c: ArrayLike<number>) => { o.makeRotationFromQuaternion(q); v.set(-c[0], -c[1], -c[2]).applyQuaternion(q); o.setPosition(v.x + c[0], v.y + c[1], v.z + c[2]) }
  const kross = (x: number, y: number, z: number) => q.setFromAxisAngle(Y, y * g).multiply(r.setFromAxisAngle(X, x * g)).multiply(r.setFromAxisAngle(Z, z * g))
  for (const s of [0, 1]) {
    const M = ut[s], sg = s ? -1 : 1, L = (k: (typeof LK)[number]) => a[T + s * K + LK.indexOf(k)]
    const set = (i: number, c: ArrayLike<number>) => { um(m, c); if (FOR[i] < 0) M[i].copy(m); else M[i].multiplyMatrices(M[FOR[i]], m) }
    kross(a[0], a[1] * sg, a[2] * sg); set(0, [0, J.mjodm.c[1], J.mjodm.c[2]])
    kross(a[3], a[4] * sg, a[5] * sg); set(1, [0, 0.4, 0.5]); kross(a[6], a[7] * sg, a[8] * sg); set(2, [0, 4.25, 0.6])
    const ox = L('ox'), oz = L('oz'), lyfta = Math.max(0, Math.max(oz, -ox) - 26), hh = lyfta * 0.36, hlid = oz > -ox
    q.setFromAxisAngle(Y, -L('hf') * g).multiply(r.setFromAxisAngle(Z, (hh * (hlid ? 1 : 0.6) + L('hu')) * g)); set(3, [0.55, 2.7, 0.7]); m.makeTranslation(0, L('hl') * 0.01, 0); M[3].premultiply(m)
    q.setFromAxisAngle(X, ox * g).multiply(r.setFromAxisAngle(Z, (oz - (hlid ? hh : 0)) * g)).multiply(r.setFromAxisAngle(Y, L('oy') * g)); set(4, J.oxl.c)
    q.setFromAxisAngle(OLA, -L('olnb') * g); set(5, J.olnbogi.c); q.setFromAxisAngle(VEA, L('velta') * g); set(6, J.velta.c)
    q.setFromAxisAngle(X, L('ux') * g).multiply(r.setFromAxisAngle(Z, L('uz') * g)); set(7, J.ulnlidur.c)
    q.setFromAxisAngle(FAS, -L('fi') * g); set(8, HNUAR); q.setFromAxisAngle(FAS, -L('kj') * g); set(9, KJ); q.setFromAxisAngle(THA, L('th') * g); set(10, TH)
    q.setFromAxisAngle(X, L('mx') * g).multiply(r.setFromAxisAngle(Z, L('mz') * g)).multiply(r.setFromAxisAngle(Y, L('my') * g)); set(11, J.mjodm.c)
    q.setFromAxisAngle(X, L('hne') * g); set(12, HNE); q.setFromAxisAngle(ILA, L('il') * g); r.setFromAxisAngle(OKA, L('okkli') * g); q.premultiply(r); set(13, OKKLI)
    q.setFromAxisAngle(X, -L('ta') * g); set(14, [0.9, -10.6, 1.72])
    q.setFromAxisAngle(FAS, -L('fi2') * g); set(15, HNUAR); q.setFromAxisAngle(FAS, -L('kj2') * g); set(16, KJ)
  }
  // Fóturinn sem stendur á gólfinu ræður hæðinni. laust: 0 báðir, 1 aðeins vinstri, 2 aðeins hægri, 3 lægri fóturinn án þess að festa hann.
  const laust = Math.round(a[10]), lagt = a[9]; let y = Infinity, z = 0, nz = 0
  for (const s of [0, 1]) { if ((laust === 1 && s === 1) || (laust === 2 && s === 0)) continue; for (const [l, p] of SNERT) { v.set(...p).applyMatrix4(ut[s][l]); y = Math.min(y, v.y) } v.set(...OKKLI).applyMatrix4(ut[s][13]); z += v.z; nz++ }
  stad.set(0, (GOLF - y) * (1 - lagt) + (GOLF + 1.05 - J.mjodm.c[1]) * lagt + a[11], laust === 3 ? 0 : (OKKLI[2] - z / nz) * (1 - lagt))
  m.makeTranslation(stad)
  for (const s of [0, 1]) for (let i = 0; i < LIDIR; i++) { const o = ut[s][i]; o.premultiply(m); if (s) o.premultiply(SP).multiply(SP) }
}
/** Staðsetning punkts í hvíldarstöðu eftir að liðurinn hefur hreyfst. hlid 0 vinstri, 1 hægri. */
export const faera = (F: [THREE.Matrix4[], THREE.Matrix4[]], hlid: 0 | 1, lidur: number, p: P3, ut: THREE.Vector3) => ut.set(hlid ? -p[0] : p[0], p[1], p[2]).applyMatrix4(F[hlid][lidur])

// ---- Netin
type Hnutar = Record<string, THREE.Mesh>
const HOND_L: [string[], number][] = [[['batur', 'mani', 'thristrendingur', 'baun', 'stortrapisa', 'litlatrapisa', 'kollur', 'krokur', 'm2', 'm3', 'm4', 'm5'], 7], [['p2', 'p3'], 8], [['p4', 'p5'], 15], [['q2', 'q3', 'd2', 'd3'], 9], [['q4', 'q5', 'd4', 'd5'], 16], [['m1', 'p1', 'd1'], 10]]
const mjuk = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k) }
function bein(geo: THREE.BufferGeometry, w: (x: number, y: number, z: number) => [number, number][], d: P3 = [0, 0, 0]) {
  const p = geo.attributes.position, n = p.count, P = new Float32Array(n * 3), I = new Float32Array(n * 4), W = new Float32Array(n * 4)
  for (let i = 0; i < n; i++) { const x = p.getX(i) + d[0], y = p.getY(i) + d[1], z = p.getZ(i) + d[2]; P.set([x, y, z], i * 3); w(x, y, z).forEach(([l, k], j) => { I[i * 4 + j] = l; W[i * 4 + j] = k }) }
  const h = new THREE.BufferGeometry(); h.setAttribute('position', new THREE.BufferAttribute(P, 3)); h.setAttribute('normal', geo.attributes.normal); h.setAttribute('skinIndex', new THREE.BufferAttribute(I, 4)); h.setAttribute('skinWeight', new THREE.BufferAttribute(W, 4)); h.setIndex(geo.index); return h
}
/** Spegilmynd yfir miðlínuna. */
function spegla(geo: THREE.BufferGeometry) {
  const h = geo.clone(); for (const k of ['position', 'normal']) { const a = h.attributes[k] as THREE.BufferAttribute; for (let i = 0; i < a.count; i++) a.setX(i, -a.getX(i)) }
  const i = h.index!.array; for (let a = 0; a < i.length; a += 3) { const t = i[a]; i[a] = i[a + 1]; i[a + 1] = t } return h
}
/** Þræðir baugfingurs og litlafingurs fá eigin liði svo þeir geti beygst sér. */
function skipta(h: THREE.BufferGeometry) {
  const p = h.attributes.position, o = h.attributes.skinIndex, n = p.count, I = new Float32Array(n * 4)
  for (let i = 0; i < n; i++) { const ytri = p.getX(i) < 2.566 + (-2.75 - p.getY(i)) * 0.107; for (let k = 0; k < 4; k++) { const j = o.getComponent(i, k); I[i * 4 + k] = ytri && j === 8 ? 15 : ytri && j === 9 ? 16 : j } }
  h.setAttribute('skinIndex', new THREE.BufferAttribute(I, 4))
}
export interface Net { vodvar: [THREE.BufferGeometry, THREE.BufferGeometry]; bein: [THREE.BufferGeometry, THREE.BufferGeometry]; midja: THREE.BufferGeometry }
let geymt: Net | null = null
export function net(V: Hnutar, A: Hnutar, L: Hnutar, B: Hnutar): Net {
  if (geymt) return geymt
  const ein = (l: number) => () => [[l, 1]] as [number, number][], hrygg = (_: number, y: number): [number, number][] => { const a = mjuk(-0.65, 1.2, y), b = mjuk(3.75, 4.9, y); return [[0, 1 - a], [1, a * (1 - b)], [2, a * b]] }
  const vl = HEITI.map((k, id) => { const o = V[k].geometry, h = new THREE.BufferGeometry(), n = o.attributes.position.count; for (const [t, f] of [['position', 'position'], ['normal', 'normal'], ['skinIndex', 'skinIndex'], ['skinWeight', 'skinWeight'], ['aA', '_a'], ['aQ', '_q']]) h.setAttribute(t, o.attributes[f]); skipta(h); h.setAttribute('aId', new THREE.BufferAttribute(new Float32Array(n).fill(id), 1)); h.setIndex(o.index); return h })
  const vinstri = mergeGeometries(vl)!, haegri = spegla(mergeGeometries(vl.filter((_, i) => HEITI[i] !== 'thind'))!)
  const limir = mergeGeometries([
    bein(A.vidbein.geometry, (x) => { const k = mjuk(0.25, 1.1, x); return [[1, 1 - k], [3, k]] }), bein(A.herdablad.geometry, ein(3)), bein(A.upphandleggur.geometry, ein(4)), bein(A.oln.geometry, ein(5)), bein(A.geislabein.geometry, ein(6)),
    ...HOND_L.flatMap(([n, l]) => n.map((k) => bein(A[k].geometry, ein(l)))),
    bein(L.laerleggur.geometry, ein(11)), bein(L.hneskel.geometry, () => [[11, 0.42], [12, 0.58]]), bein(L.skoflungur.geometry, ein(12)), bein(L.dalkur.geometry, ein(12)), bein(L.vala.geometry, ein(13)), bein(L.fotur.geometry, (_x, _y, z) => { const k = mjuk(1.6, 1.85, z); return [[13, 1 - k], [14, k]] }),
  ])!
  const d: P3 = [0, -1.5, 0.9]
  const midja = mergeGeometries([bein(B.hofudkupa.geometry, ein(2), d), bein(B.hryggur.geometry, hrygg, d), bein(B.brjostkassi.geometry, ein(1), d), bein(B.mjadmagrind.geometry, ein(0), d)])!
  return (geymt = { vodvar: [vinstri, haegri], bein: [limir, spegla(limir)], midja })
}
