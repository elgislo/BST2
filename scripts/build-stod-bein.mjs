// Fimm bein úr BodyParts3D, hvert í eigin hnitum, og fjarlægð frá yfirborði í þrívíðu neti svo litarinn geti sýnt inn í þau.
// Notkun: node scripts/build-stod-bein.mjs <BodyParts3D-mappa>, svo node scripts/thjappa.mjs stod-bein
import fs from 'node:fs'
import * as THREE from 'three'
import { einfalda, hopur, lesa, skrifa } from './bp3d.mjs'
const V = (x, y, z) => new THREE.Vector3(x, y, z)
const punktar = (g) => { const o = []; for (let i = 0; i < g.pos.length; i += 3) o.push(V(g.pos[i], g.pos[i + 1], g.pos[i + 2])); return o }
const midja = (p) => p.reduce((a, b) => a.add(b), V(0, 0, 0)).multiplyScalar(1 / p.length)
const beita = (g, M) => { const p = new Float32Array(g.pos.length), v = V(0, 0, 0); for (let i = 0; i < p.length; i += 3) v.fromArray(g.pos, i).applyMatrix4(M).toArray(p, i); return { pos: p, idx: g.idx } }
/** Heldur aðeins stærsta samfellda netinu, án holrýma innan í. */
function staersta({ pos, idx }) {
  const lykl = new Map(), sama = new Uint32Array(pos.length / 3); for (let i = 0; i < sama.length; i++) { const k = [0, 1, 2].map((j) => pos[i * 3 + j].toFixed(3)).join(); if (!lykl.has(k)) lykl.set(k, i); sama[i] = lykl.get(k) }
  const f = Uint32Array.from(sama.keys()), finna = (a) => { while (f[a] !== a) { f[a] = f[f[a]]; a = f[a] } return a }
  const I = idx.map((v) => sama[v]); for (let i = 0; i < I.length; i += 3) { f[finna(I[i])] = finna(I[i + 1]); f[finna(I[i + 1])] = finna(I[i + 2]) }
  const T = new Map(); for (let i = 0; i < I.length; i += 3) { const r = finna(I[i]); T.set(r, (T.get(r) ?? 0) + 1) }
  const R = [...T].sort((a, b) => b[1] - a[1]); console.log('  hlutar', R.slice(0, 4).map((r) => r[1]).join(', '))
  const o = []; for (let i = 0; i < I.length; i += 3) if (finna(I[i]) === R[0][0]) o.push(I[i], I[i + 1], I[i + 2])
  return { pos, idx: new Uint32Array(o) }
}
const nota = ({ pos, idx }) => { const m = new Map(), p = []; const i = idx.map((v) => { if (!m.has(v)) { m.set(v, p.length / 3); p.push(pos[v * 3], pos[v * 3 + 1], pos[v * 3 + 2]) } return m.get(v) }); return { pos: new Float32Array(p), idx: i } }

/** Loop-skipting: gróf net verða mjúk eins og bein. */
function mykja({ pos, idx }) {
  const n = pos.length / 3, jadar = new Map(), nag = Array.from({ length: n }, () => new Set()), k = (a, b) => (a < b ? a * n + b : b * n + a), p = Array.from(pos), P = (i, j) => pos[i * 3 + j]
  for (let i = 0; i < idx.length; i += 3) for (let e = 0; e < 3; e++) { const a = idx[i + e], b = idx[i + (e + 1) % 3], c = idx[i + (e + 2) % 3]; nag[a].add(b); nag[b].add(a); const q = k(a, b); if (!jadar.has(q)) jadar.set(q, { a, b, c: [] }); jadar.get(q).c.push(c) }
  for (const e of jadar.values()) { e.i = p.length / 3; for (let j = 0; j < 3; j++) p.push(e.c.length === 2 ? 0.375 * (P(e.a, j) + P(e.b, j)) + 0.125 * (P(e.c[0], j) + P(e.c[1], j)) : 0.5 * (P(e.a, j) + P(e.b, j))) }
  for (let i = 0; i < n; i++) { const m = nag[i].size; if (m < 3) continue; const b = m === 3 ? 3 / 16 : 3 / (8 * m); for (let j = 0; j < 3; j++) { let t = 0; for (const q of nag[i]) t += P(q, j); p[i * 3 + j] = (1 - m * b) * P(i, j) + b * t } }
  const o = []; for (let i = 0; i < idx.length; i += 3) { const [a, b, c] = [idx[i], idx[i + 1], idx[i + 2]], x = jadar.get(k(a, b)).i, y = jadar.get(k(b, c)).i, z = jadar.get(k(c, a)).i; o.push(a, x, z, x, b, y, z, y, c, x, y, z) }
  return { pos: new Float32Array(p), idx: new Uint32Array(o) }
}
const K = { laerleggur: ['left femur', 12000, 1], hnéskel: ['left patella', 5000, 2], kollbein: ['left capitate', 6000, 2], hvirfill: ['third lumbar vertebra', 11000, 1], hvirfilbein: ['left parietal bone', 6000, 0] }
const ut = {}, fullt = {}
for (const [n, [h, t, l]] of Object.entries(K)) {
  console.log(n); let g = nota(staersta(lesa(hopur(h)))); for (let i = 0; i < l; i++) g = mykja(g); const P = punktar(g), O = midja(P); let M = new THREE.Matrix4().makeTranslation(-O.x, -O.y, -O.z)
  if (n === 'laerleggur') {
    const y1 = Math.max(...P.map((p) => p.y)), y0 = Math.min(...P.map((p) => p.y)), L = y1 - y0
    // Skaftið lóðrétt, hálsinn í xy-fletinum.
    const a = midja(P.filter((p) => Math.abs(p.y - (y0 + L * 0.3)) < 6)), b = midja(P.filter((p) => Math.abs(p.y - (y0 + L * 0.65)) < 6)), haus = midja(P.filter((p) => p.y > y1 - 25))
    const y = b.clone().sub(a).normalize(), m = haus.clone().sub(b); m.addScaledVector(y, -m.dot(y)).normalize()
    const x = m.clone().negate(), z = x.clone().cross(y), c = a.clone().add(b).multiplyScalar(0.5)
    M = new THREE.Matrix4().makeBasis(x, y, z).transpose().multiply(new THREE.Matrix4().makeTranslation(-c.x, -c.y, -c.z))
    console.log('  lengd', L.toFixed(0), 'haus', haus.clone().applyMatrix4(M).toArray().map((v) => (v / 100).toFixed(2)).join())
  }
  g = beita(g, M)
  // Þríhyrningarnir eiga að snúa út svo litarinn þekki innra byrðið í skurðinum.
  let rum = 0; for (let i = 0; i < g.idx.length; i += 3) { const [a, b, c] = [0, 1, 2].map((k) => V(0, 0, 0).fromArray(g.pos, g.idx[i + k] * 3)); rum += a.dot(b.cross(c)) }
  if (rum < 0) for (let i = 0; i < g.idx.length; i += 3) { const t = g.idx[i + 1]; g.idx[i + 1] = g.idx[i + 2]; g.idx[i + 2] = t }
  console.log('  rúmmál', (rum / 6000).toFixed(1), 'cm³'); fullt[n] = g; ut[n] = einfalda(g, t)
}
const nofn = { 'hnéskel': 'hneskel' }
await skrifa(Object.fromEntries(Object.entries(ut).map(([n, g]) => [nofn[n] ?? n, g])), [0, 0, 0], 'likon/stod-bein.glb')

// Fjarlægðarsvið: hver reitur geymir fjarlægð að næsta yfirborðspunkti með formerki. 64 er yfirborðið, hærra er inni í beininu. Eitt þrep er 25/190 mm.
const MAX = 25, haus = {}, bitar = []; let hlid = 0
const svid = (nafn, g, bil, klippa) => {
  const S = [], a = V(0, 0, 0), b = V(0, 0, 0), c = V(0, 0, 0)
  for (let i = 0; i < g.idx.length; i += 3) { a.fromArray(g.pos, g.idx[i] * 3); b.fromArray(g.pos, g.idx[i + 1] * 3); c.fromArray(g.pos, g.idx[i + 2] * 3); if (klippa && (Math.max(a.y, b.y, c.y) < klippa[0] - MAX || Math.min(a.y, b.y, c.y) > klippa[1] + MAX)) continue; const n = Math.max(1, Math.ceil(Math.max(a.distanceTo(b), b.distanceTo(c), c.distanceTo(a)) / 1.2)); for (let u = 0; u <= n; u++) for (let v = 0; v <= n - u; v++) S.push(a.clone().multiplyScalar(1 - (u + v) / n).addScaledVector(b, u / n).addScaledVector(c, v / n)) }
  const mn = V(9e9, 9e9, 9e9), mx = V(-9e9, -9e9, -9e9); for (const p of S) { mn.min(p); mx.max(p) } if (klippa) { mn.y = Math.max(mn.y, klippa[0]); mx.y = Math.min(mx.y, klippa[1]) } mn.subScalar(1); mx.addScalar(1)
  const D = [0, 1, 2].map((k) => Math.max(8, Math.ceil(mx.clone().sub(mn).getComponent(k) / bil[k]))), H = 5, N = new Map()
  for (const p of S) { const k = `${Math.floor(p.x / H)},${Math.floor(p.y / H)},${Math.floor(p.z / H)}`; if (!N.has(k)) N.set(k, []); N.get(k).push(p) }
  const o = new Uint8Array(D[0] * D[1] * D[2]), q = V(0, 0, 0)
  // Inni eða úti: geisli eftir x í hverri röð og taldir skurðpunktar.
  const T = []; for (let i = 0; i < g.idx.length; i += 3) T.push([0, 1, 2].map((e) => [0, 1, 2].map((m) => g.pos[g.idx[i + e] * 3 + m])))
  const skurdir = (y, z) => { const X = []; for (const [A, B, C] of T) { if ((A[1] > y) === (B[1] > y) && (B[1] > y) === (C[1] > y)) continue; const d = (B[1] - A[1]) * (C[2] - A[2]) - (C[1] - A[1]) * (B[2] - A[2]); if (!d) continue; const u = ((y - A[1]) * (C[2] - A[2]) - (C[1] - A[1]) * (z - A[2])) / d, v = ((B[1] - A[1]) * (z - A[2]) - (y - A[1]) * (B[2] - A[2])) / d; if (u >= 0 && v >= 0 && u + v <= 1) X.push(A[0] + u * (B[0] - A[0]) + v * (C[0] - A[0])) } return X }
  let R = []
  for (let k = 0; k < D[2]; k++) for (let j = 0; j < D[1]; j++) for (let i = 0; i < D[0]; i++) {
    q.set(mn.x + ((i + 0.5) / D[0]) * (mx.x - mn.x), mn.y + ((j + 0.5) / D[1]) * (mx.y - mn.y), mn.z + ((k + 0.5) / D[2]) * (mx.z - mn.z))
    if (!i) R = skurdir(q.y + 1e-4, q.z + 1e-4); const inni = R.filter((x) => x > q.x).length % 2 === 1
    let best = MAX * MAX; const c = [q.x, q.y, q.z].map((v) => Math.floor(v / H))
    for (let r = 0; r <= 5 && (r - 1) * H < Math.sqrt(best); r++) for (let x = -r; x <= r; x++) for (let y = -r; y <= r; y++) for (let z = -r; z <= r; z++) { if (Math.max(Math.abs(x), Math.abs(y), Math.abs(z)) !== r) continue; const L = N.get(`${c[0] + x},${c[1] + y},${c[2] + z}`); if (L) for (const p of L) { const d = p.distanceToSquared(q); if (d < best) best = d } }
    o[i + D[0] * (j + D[1] * k)] = Math.max(0, Math.min(255, Math.round(64 + (inni ? 1 : -1) * Math.sqrt(best) * (190 / MAX))))
  }
  haus[nafn] = { d: D, mn: mn.toArray().map((v) => +(v / 100).toFixed(4)), mx: mx.toArray().map((v) => +(v / 100).toFixed(4)), h: hlid }; hlid += o.length; bitar.push(o); console.log(nafn, D, 'mest', ((o.reduce((a, b) => Math.max(a, b), 0) - 64) * MAX) / 190)
}
const F = fullt.laerleggur, yy = punktar(F).map((p) => p.y), y1 = Math.max(...yy)
svid('laerleggur', F, [2.2, 4.5, 2.2]); svid('nari', F, [1.7, 1.7, 1.7], [y1 - 135, y1 + 1])
svid('hneskel', fullt['hnéskel'], [1.2, 1.2, 1]); svid('kollbein', fullt.kollbein, [0.9, 0.9, 0.9]); svid('hvirfill', fullt.hvirfill, [1.9, 1.7, 1.9]); svid('hvirfilbein', fullt.hvirfilbein, [1.2, 3, 3])
fs.writeFileSync('public/models/stod-bein.bin', Buffer.concat(bitar.map((b) => Buffer.from(b))))
fs.writeFileSync('src/stodkerfi/sameiginlegt/beinsvid.json', JSON.stringify(haus))
console.log('bin', hlid)
