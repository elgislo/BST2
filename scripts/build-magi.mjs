// Gerir reiknanlegan maga úr BodyParts3D (CC BY 4.0): miðlína frá botni magans að portverði og geislar út í vegginn.
// node scripts/build-magi.mjs  ->  src/magi/form.json. Hnitin eru þau sömu og í likami.glb.
import fs from 'node:fs'
import { NodeIO } from '@gltf-transform/core'
import * as THREE from 'three'
const NU = 49, NV = 48
fs.mkdirSync('src/magi', { recursive: true })
const doc = await new NodeIO().read('likon/likami.glb'), node = doc.getRoot().listNodes().find((n) => n.getName() === 'magi'), pr = node.getMesh().listPrimitives()[0]
const M = new THREE.Matrix4().fromArray(node.getWorldMatrix()), a = pr.getAttribute('POSITION').getArray(), ix = pr.getIndices().getArray()
// sameina punkta sem eru á sama stað
const P = [], nr = new Map(), kort = []
for (let i = 0; i < a.length; i += 3) { const v = new THREE.Vector3(a[i], a[i + 1], a[i + 2]).applyMatrix4(M), k = v.toArray().map((x) => x.toFixed(4)).join(); if (!nr.has(k)) { nr.set(k, P.length); P.push(v) } kort.push(nr.get(k)) }
const T = []; for (let i = 0; i < ix.length; i += 3) T.push([kort[ix[i]], kort[ix[i + 1]], kort[ix[i + 2]]])
const nag = P.map(() => new Map()); for (const t of T) for (let e = 0; e < 3; e++) { const x = t[e], y = t[(e + 1) % 3], d = P[x].distanceTo(P[y]); nag[x].set(y, d); nag[y].set(x, d) }
const fjar = (upp) => { const D = P.map(() => 1e9), q = [[0, upp]]; D[upp] = 0; while (q.length) { let b = 0; for (let i = 1; i < q.length; i++) if (q[i][0] < q[b][0]) b = i; const [d, x] = q.splice(b, 1)[0]; if (d > D[x]) continue; for (const [y, l] of nag[x]) if (d + l < D[y]) { D[y] = d + l; q.push([D[y], y]) } } return D }
const topp = P.reduce((b, p, i) => (p.y > P[b].y ? i : b), 0), D = fjar(topp), stok = D.map((d) => (d > 1e8 ? -1 : d)), endi = stok.reduce((b, d, i) => (d > stok[b] ? i : b), 0), L = stok[endi]
const box = new THREE.Box3().setFromPoints(P)
console.log('punktar', P.length, 'þríh.', T.length, 'box', box.min.toArray().map((x) => x.toFixed(2)), box.max.toArray().map((x) => x.toFixed(2)), 'topp', P[topp].toArray(), 'endi', P[endi].toArray(), 'lengd', L, 'ótengt', stok.filter((x) => x < 0).length)
// miðlína: massamiðja hvers belti
const nb = 22, bel = []
for (let k = 0; k < nb; k++) { const c = new THREE.Vector3(); let n = 0; P.forEach((p, i) => { const u = stok[i] / L; if (Math.abs(u - (k + 0.5) / nb) < 0.7 / nb) { c.add(p); n++ } }); if (n) bel.push(c.multiplyScalar(1 / n)) }
for (let r = 0; r < 3; r++) for (let i = 1; i < bel.length - 1; i++) bel[i].lerp(bel[i - 1].clone().add(bel[i + 1]).multiplyScalar(0.5), 0.5)
bel.unshift(P[topp].clone()); bel.push(P[endi].clone())

const W = new THREE.Vector3()
// Þvervigur magaplansins vísar fram. Hann er sá sem miðlínan víkur minnst frá.
{ const m = new THREE.Vector3(); bel.forEach((b) => m.add(b)); m.multiplyScalar(1 / bel.length); let bz = 1e9; for (let i = 0; i < 4000; i++) { const z = 1 - (i + 0.5) / 4000, r = Math.sqrt(1 - z * z), h = i * 2.39996, v = new THREE.Vector3(r * Math.cos(h), r * Math.sin(h), z), e = bel.reduce((s, b) => s + b.clone().sub(m).dot(v) ** 2, 0); if (e < bz) { bz = e; W.copy(v) } } }
const g = new THREE.BufferGeometry().setFromPoints(P); g.setIndex(T.flat()); const net = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ side: THREE.DoubleSide })), R = new THREE.Raycaster()
const bogi = (k) => k - (0.82 / (2 * Math.PI)) * Math.sin(2 * Math.PI * k), KV = 4, MID = [0.4, 2.45, 0.45], mid = [], fr = [], tv = [], rad = [], sv = []
const hringur = (C, s) => {
  const c = C.getPointAt(s), t = C.getPointAt(Math.min(1, Math.max(0.16, s + 0.08))).sub(C.getPointAt(Math.max(0, Math.min(0.84, s - 0.08)))).normalize(), a = W.clone().addScaledVector(t, -W.dot(t)).normalize(), b = t.clone().cross(a).normalize(), rr = []
  for (let j = 0; j < NV; j++) { const h = (j / NV) * 2 * Math.PI, d = a.clone().multiplyScalar(Math.cos(h)).addScaledVector(b, Math.sin(h)); R.set(c, d); const x = R.intersectObject(net); rr.push(x.length ? x[0].distance : NaN) }
  const g = rr.filter((x) => !Number.isNaN(x)).sort((p, q) => p - q), m = g[g.length >> 1]
  return { c, a, b, rr: rr.map((x) => (x > 1.75 * m ? NaN : x)), m }
}
// Miðlínan er færð í miðju hvers þversniðs, nokkrum sinnum.
let C = new THREE.CatmullRomCurve3(bel, false, 'centripetal')
for (let r = 0; r < 14; r++) {
  const n = 24, p = []
  for (let k = 0; k <= n; k++) { const s = k / n; if (k < 2 || k > n - 1) { p.push(C.getPointAt(s)); continue } const { c, a, b, rr } = hringur(C, s), d = new THREE.Vector3(); let m = 0; rr.forEach((x, j) => { if (Number.isNaN(x)) return; const h = (j / NV) * 2 * Math.PI; d.addScaledVector(a, Math.cos(h) * x).addScaledVector(b, Math.sin(h) * x); m++ }); p.push(m ? c.clone().addScaledVector(d, 0.5 / m) : c) }
  const q = p.map((x, k) => (k === 0 || k === n ? x : x.clone().multiplyScalar(0.5).addScaledVector(p[k - 1], 0.25).addScaledVector(p[k + 1], 0.25)))
  C = new THREE.CatmullRomCurve3(q, false, 'centripetal')
}
for (let k = 0; k < NU; k++) { const { c, a, b, rr } = hringur(C, 0.004 + 0.95 * bogi(k / (NU - 1))); sv.push(0.004 + 0.95 * bogi(k / (NU - 1))); mid.push(c); fr.push(a); tv.push(b); rad.push(rr) }
let vantar = 0
for (let k = 0; k < NU; k++) for (let j = 0; j < NV; j++) if (Number.isNaN(rad[k][j])) { vantar++; const n = []; for (let q = 1; q < NV && n.length < 2; q++) for (const x of [rad[k][(j + q) % NV], rad[k][(j - q + NV) % NV]]) if (!Number.isNaN(x)) n.push(x); rad[k][j] = n.length ? n.reduce((a, b) => a + b) / n.length : 0.03 }
for (let r = 0; r < 3; r++) { const o = rad.map((x) => [...x]); for (let k = 0; k < NU; k++) for (let j = 0; j < NV; j++) { const u = o[Math.max(0, k - 1)][j], n = o[Math.min(NU - 1, k + 1)][j]; rad[k][j] = 0.4 * o[k][j] + 0.15 * (u + n + o[k][(j + 1) % NV] + o[k][(j + NV - 1) % NV]) } }
const f = (x) => +x.toFixed(3)
fs.writeFileSync('src/magi/form.json', JSON.stringify({ uppruni: 'BodyParts3D (CC BY 4.0), umreiknað', nu: NU, nv: NV, kvardi: KV, midja: MID, s: sv.map(f), c: mid.flatMap((p) => p.toArray().map((x, i) => f((x - MID[i]) * KV))), a: fr.flatMap((p) => p.toArray().map(f)), b: tv.flatMap((p) => p.toArray().map(f)), r: rad.flat().map((x) => f(x * KV)) }))
console.log('W', W.toArray(), 'vantar', vantar, rad.map((r) => [Math.min(...r), Math.max(...r)].map((x) => (x * KV).toFixed(2)).join('-')).join(' '), fs.statSync('src/magi/form.json').size)
