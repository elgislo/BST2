// Vinstri handleggur og vinstri fótleggur úr BodyParts3D, eitt net fyrir hvert bein, og liðmiðjur og ásar reiknaðir út frá liðflötunum.
// Notkun: node scripts/build-stod-lidir.mjs <BodyParts3D-mappa>, svo node scripts/thjappa.mjs stod-hond (og stod-leggur)
import fs from 'node:fs'
import { einfalda, hopur, lesa, mykja, skrifa } from './bp3d.mjs'
const O = [0, 1000, 0], h = (p) => p.map((v, k) => +((v - O[k]) / 100).toFixed(4)), st = (p) => p.map((v) => +v.toFixed(4))
const net = (n, t) => { let g = lesa(hopur(n)); if (g.idx.length / 3 < t * 0.8) g = mykja(g); return einfalda(g, t, 0.01) }
const punktar = (g) => [...new Set(g.idx)].map((v) => [g.pos[v * 3], g.pos[v * 3 + 1], g.pos[v * 3 + 2]])
const midja = (P) => P.reduce((a, b) => a.map((v, k) => v + b[k] / P.length), [0, 0, 0]), sub = (a, b) => a.map((v, k) => v - b[k]), dot = (a, b) => a.reduce((s, v, k) => s + v * b[k], 0), ein = (a) => { const l = Math.hypot(...a); return a.map((v) => v / l) }
const kross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
const naer = (A, B, d) => A.filter((p) => B.some((q) => Math.abs(p[0] - q[0]) < d && Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]) < d))
const mest = (P, f) => P.reduce((a, b) => (f(b) > f(a) ? b : a))
/** Kúla sem fellur best að punktunum. */
function kula(P) {
  const m = midja(P), A = Array.from({ length: 4 }, () => [0, 0, 0, 0, 0])
  for (const p of P) { const q = sub(p, m), r = [q[0] * 2, q[1] * 2, q[2] * 2, 1], b = dot(q, q); for (let i = 0; i < 4; i++) { for (let j = 0; j < 4; j++) A[i][j] += r[i] * r[j]; A[i][4] += r[i] * b } }
  for (let i = 0; i < 4; i++) { let p = i; for (let k = i + 1; k < 4; k++) if (Math.abs(A[k][i]) > Math.abs(A[p][i])) p = k; [A[i], A[p]] = [A[p], A[i]]; for (let k = 0; k < 4; k++) if (k !== i) { const f = A[k][i] / A[i][i]; for (let j = i; j < 5; j++) A[k][j] -= f * A[i][j] } }
  const x = A.map((r, i) => r[4] / r[i]); return { c: x.slice(0, 3).map((v, k) => v + m[k]), r: Math.sqrt(x[3] + dot(x.slice(0, 3), x.slice(0, 3))) }
}
/** Hringur í fleti hornréttum á ásinn: snúningsmiðja lamar. */
function hringur(P, as) {
  const u = ein(kross(as, Math.abs(as[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0])), v = kross(as, u), m = midja(P); let S = Array.from({ length: 3 }, () => [0, 0, 0, 0])
  for (const p of P) { const q = sub(p, m), r = [dot(q, u) * 2, dot(q, v) * 2, 1], b = (r[0] / 2) ** 2 + (r[1] / 2) ** 2; for (let i = 0; i < 3; i++) { for (let j = 0; j < 3; j++) S[i][j] += r[i] * r[j]; S[i][3] += r[i] * b } }
  for (let i = 0; i < 3; i++) { let p = i; for (let k = i + 1; k < 3; k++) if (Math.abs(S[k][i]) > Math.abs(S[p][i])) p = k; [S[i], S[p]] = [S[p], S[i]]; for (let k = 0; k < 3; k++) if (k !== i) { const f = S[k][i] / S[i][i]; for (let j = i; j < 4; j++) S[k][j] -= f * S[i][j] } }
  const a = S[0][3] / S[0][0], b = S[1][3] / S[1][1]; return { c: m.map((x, k) => x + a * u[k] + b * v[k]), r: Math.sqrt(S[2][3] / S[2][2] + a * a + b * b) }
}
const F = ['thumb', 'index finger', 'middle finger', 'ring finger', 'little finger'], RT = ['first', 'second', 'third', 'fourth', 'fifth']
const H = { vidbein: net('left clavicle', 3000), herdablad: net('left scapula', 6000), upphandleggur: net('left humerus', 6000), oln: net('left ulna', 5000), geislabein: net('left radius', 4500) }
const ULN = { batur: 'scaphoid', mani: 'lunate', thristrendingur: 'triquetral', baun: 'pisiform', stortrapisa: 'trapezium', litlatrapisa: 'trapezoid', kollur: 'capitate', krokur: 'hamate' }
for (const [k, n] of Object.entries(ULN)) H[k] = net('left ' + n, k === 'stortrapisa' ? 2600 : 1300)
RT.forEach((r, i) => { H['m' + (i + 1)] = net(`left ${r} metacarpal bone`, i ? 1300 : 2400) })
F.forEach((f, i) => { for (const [k, n] of [['p', 'proximal'], ['q', 'middle'], ['d', 'distal']]) if (i || k !== 'q') H[k + (i + 1)] = net(`${n} phalanx of left ${f}`, 900) })
const L = { laerleggur: net('left femur', 8000), hneskel: net('left patella', 2200), skoflungur: net('left tibia', 7000), dalkur: net('left fibula', 3500), vala: net('left talus', 2600) }
const vinstri = ['left calcaneus', 'navicular bone of left foot', 'left cuboid bone', 'left medial cuneiform bone', 'left intermediate cuneiform bone', 'left lateral cuneiform bone', ...RT.map((r) => `left ${r} metatarsal bone`), ...['big', 'second', 'third', 'fourth', 'little'].map((t) => `left ${t} toe`)]
{ const g = lesa(hopur(...vinstri)); L.fotur = einfalda(g, 12000, 0.01) }
await skrifa(H, O, 'likon/stod-hond.glb'); await skrifa(L, O, 'likon/stod-leggur.glb')

const P = Object.fromEntries([...Object.entries(H), ...Object.entries(L)].map(([k, g]) => [k, punktar(g)])), mjodm = punktar(net('left hip bone', 9000)), c1 = punktar(net('atlas', 4000)), c2 = punktar(net('axis', 4000)), J = {}
const oxl = kula(naer(P.upphandleggur, P.herdablad, 9)), mj = kula(naer(P.laerleggur, mjodm, 7)); J.oxl = { c: h(oxl.c), r: oxl.r / 100 }; J.mjodm = { c: h(mj.c), r: mj.r / 100 }
const nedst = (Q, d) => { const m = Math.min(...Q.map((p) => p[1])); return Q.filter((p) => p[1] < m + d) }, efst = (Q, d) => { const m = Math.max(...Q.map((p) => p[1])); return Q.filter((p) => p[1] > m - d) }
const uh = nedst(P.upphandleggur, 34), oa = ein(sub(mest(uh, (p) => p[0]), mest(uh, (p) => -p[0]))), ol = hringur(naer(P.oln, P.upphandleggur, 5), oa); J.olnbogi = { c: h(ol.c), a: st(oa), r: ol.r / 100 }
const gh = midja(efst(P.geislabein, 8)), on = midja(nedst(P.oln, 14)); J.velta = { c: h(gh), a: st(ein(sub(on, gh))) }
const ul = kula(naer([...P.batur, ...P.mani, ...P.thristrendingur], P.geislabein, 6)); J.ulnlidur = { c: h(ul.c), r: ul.r / 100, l: h(midja(naer(P.geislabein, [...P.batur, ...P.mani], 6))) }
J.thumall = { l: h(midja(naer(P.m1, P.stortrapisa, 5))), t: h(midja(naer(P.stortrapisa, P.m1, 5))), n: h(midja(P.m1)) }
J.hond = { m: h(midja([...P.m2, ...P.m3, ...P.m4, ...P.m5])), m2: h(midja(P.m2)), m5: h(midja(P.m5)), kollur: h(midja(P.kollur)) }
// Fingurnir: miðja hvers liðar er hringur eða kúla sem fellur að höfði nærliggjandi beins. m miðhand, p nærkjúka, q miðkjúka, d fjærkjúka.
J.fingur = F.map((_, i) => { const n = i + 1, K = (i ? ['m', 'p', 'q', 'd'] : ['m', 'p', 'd']).map((k) => k + n); return K.slice(1).map((k, j) => { const s = naer(P[K[j]], P[k], 5), u = naer(P[k], P[K[j]], 5); return h(midja([...s, ...u])) }).concat([h(mest(P['d' + n], (p) => -Math.hypot(...sub(p, midja(P.d3))) * 0 - p[1] + p[2] * 0.4))]) })
const t2 = efst(c2, 14); J.banakringla = { c: h(midja(t2)), efst: h(mest(c2, (p) => p[1])), c1: h(midja(c1)) }
J.axlarhyrna = { l: h(midja(naer(P.vidbein, P.herdablad, 6))) }; J.bringa = { c: h(midja(P.vidbein.filter((p) => p[0] < Math.min(...P.vidbein.map((q) => q[0])) + 8))) }
const ln = nedst(P.laerleggur, 40), ha = ein(sub(mest(ln, (p) => p[0]), mest(ln, (p) => -p[0]))), hn = hringur(ln.filter((p) => p[2] < midja(ln)[2] + 5 && p[1] < midja(ln)[1] + 6), ha); J.hne = { c: h(hn.c), a: st(ha), r: hn.r / 100, fl: h(midja(efst(P.skoflungur, 8))) }
const innri = mest(nedst(P.skoflungur, 14), (p) => -p[0]), ytri = mest(nedst(P.dalkur, 14), (p) => p[0]); J.okkli = { c: h(innri.map((v, k) => (v + ytri[k]) / 2)), a: st(ein(sub(ytri, innri))), vala: h(midja(P.vala)) }
fs.writeFileSync('src/stodkerfi/lidir/lidir.json', JSON.stringify(J)); console.log(JSON.stringify(J, null, 0))
