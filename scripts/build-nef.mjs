// BRÁÐABIRGÐA: nefholið, nefskeljarnar, slímhúðin, skútarnir og miðsnesið er reiknað í kóða og á að smíða í Blender síðar, í sömu hnitum og með sömu nöfnum.
// Nefið: sneið í miðju, þversnið og skútarnir. Húð, bein og táragöng eru úr BodyParts3D (CC BY 4.0), mýkt og skorin.
// Holið, nefskeljarnar, slímhúðin, skútarnir og miðsnesið eru eigin líkön, reiknuð úr málum sem voru lesin af sneiðum í gegnum höfuðkúpuna í sama safni.
// Hnitakerfið er það sama og í hofud.glb og munnsnid.glb: x út til hliðar, y upp og z fram, í mm frá hægri hljóðhimnu.
// node scripts/build-nef.mjs <mappa með isa/ og po/> [snid thver skutar ytra likami]  ->  likon/nef*.glb (1 eining = 10 mm)
import fs from 'node:fs'
import { Document, NodeIO } from '@gltf-transform/core'
import { MeshoptSimplifier } from 'meshoptimizer'
import { EYRAD } from '../src/eyra/snid.ts'
import { haus, loop, mykja, net, pipa, thetta, vigrar } from './form.mjs'

await MeshoptSimplifier.ready
const HVAD = process.argv.slice(3), gera = (n) => !HVAD.length || HVAD.includes(n)
const LEYFI = 'BodyParts3D, © The Database Center for Life Science licensed under CC Attribution 4.0 International (breytt). Nefhol, nefskeljar, slímhúð, skútar og miðsnesi: Líkaminn'
const skjal = () => { const d = new Document(); d.getRoot().getAsset().copyright = LEYFI; return [d, d.createBuffer(), d.createScene()] }
function baeta([d, b, s], nafn, { pos, idx, nor }, mark, villa = 0.02, laest = false) {
  if (!idx.length) { console.log(nafn, 'TÓMT'); return }
  if (mark && idx.length > mark * 3) idx = MeshoptSimplifier.simplify(idx, pos, 3, mark * 3, villa, laest ? ['LockBorder'] : [])[0]
  const kort = new Map(), P = [], V = [], J = new Uint32Array(idx.length); idx.forEach((v, i) => { if (!kort.has(v)) { kort.set(v, P.length / 3); P.push(pos[v * 3] / 10, pos[v * 3 + 1] / 10, pos[v * 3 + 2] / 10); if (nor) V.push(nor[v * 3], nor[v * 3 + 1], nor[v * 3 + 2]) } J[i] = kort.get(v) })
  const p = new Float32Array(P), acc = (t, a) => d.createAccessor().setType(t).setArray(a).setBuffer(b)
  s.addChild(d.createNode(nafn).setMesh(d.createMesh(nafn).addPrimitive(d.createPrimitive().setAttribute('POSITION', acc('VEC3', p)).setAttribute('NORMAL', acc('VEC3', nor ? new Float32Array(V) : vigrar(p, J))).setIndices(acc('SCALAR', p.length / 3 < 65536 ? new Uint16Array(J) : J)))))
  console.log(nafn.padEnd(16), J.length / 3)
}
function bp(skra, thett = 0) {
  const f = ['isa/isa_BP3D_4.0_obj_99', 'po/partof_BP3D_4.0_obj_99'].map((d) => `${process.argv[2]}/${d}/${skra}.obj`).find((x) => fs.existsSync(x)), P = [], m = new Map(), k = [], T = []
  for (const l of fs.readFileSync(f, 'utf8').split('\n')) {
    if (l.startsWith('v ')) { const [x, y, z] = l.trim().split(/\s+/).slice(1).map(Number), s = [x, y, z].map((v) => v.toFixed(2)).join(); if (!m.has(s)) { m.set(s, P.length / 3); P.push(x, z + EYRAD[1], -y + EYRAD[2]) } k.push(m.get(s)) }
    else if (l.startsWith('f ')) { const q = l.trim().split(/\s+/).slice(1).map((x) => k[parseInt(x) - 1]); for (let i = 1; i < q.length - 1; i++) if (q[0] !== q[i] && q[i] !== q[i + 1] && q[0] !== q[i + 1]) T.push(q[0], q[i], q[i + 1]) }
  }
  let g = { pos: new Float32Array(P), idx: new Uint32Array(T) }; for (let i = 0; i < thett; i++) g = loop(g); return g
}
const samein = (...g) => { const P = [], T = []; for (const x of g) { const n = P.length / 3; for (const v of x.pos) P.push(v); for (const v of x.idx) T.push(v + n) } return { pos: new Float32Array(P), idx: new Uint32Array(T) } }
const io = new NodeIO(), skrifa = async (n, d) => { await io.write(`likon/${n}.glb`, d); console.log(n, (fs.statSync(`likon/${n}.glb`).size / 1e6).toFixed(2), 'MB') }
const klemma = (a, b, x) => Math.max(a, Math.min(b, x)), threp = (a, b, x) => { const t = klemma(0, 1, (x - a) / (b - a)); return t * t * (3 - 2 * t) }
const smax = (a, b, k) => { const h = Math.max(0, k - Math.abs(a - b)) / k; return Math.max(a, b) + h * h * k * 0.25 }, smin = (a, b, k) => -smax(-a, -b, k)
const kula = (x, y, z, m, r) => (Math.hypot((x - m[0]) / r[0], (y - m[1]) / r[1], (z - m[2]) / r[2]) - 1) * Math.min(...r)
const brot = (p) => (v) => { if (v <= p[0][0]) return p[0][1]; for (let i = 1; i < p.length; i++) if (v <= p[i][0]) { const t = (v - p[i - 1][0]) / (p[i][0] - p[i - 1][0]), s = t * t * (3 - 2 * t); return p[i - 1][1] + (p[i][1] - p[i - 1][1]) * (0.5 * t + 0.5 * s) } return p.at(-1)[1] }
/** Fall reiknað einu sinni í hverjum punkti nets og flett upp eftir það. */
function minni(f, lo, hi, s) { const n = lo.map((a, k) => Math.ceil((hi[k] - a) / s) + 1), G = new Float32Array(n[0] * n[1] * n[2]).fill(NaN); return (x, y, z) => { const i = Math.round((x - lo[0]) / s), j = Math.round((y - lo[1]) / s), k = Math.round((z - lo[2]) / s), q = i + n[0] * (j + n[1] * k); let v = G[q]; if (v !== v) v = G[q] = f(x, y, z); return v } }
/** Fjarlægð að marghyrningi með mýktum hornum, neikvæð inni. */
function form(p, k = 5, R = 0.5) {
  const q = []; for (let i = 0; i < p.length; i++) { const [a, b, c, d] = [-1, 0, 1, 2].map((o) => p[(i + o + p.length) % p.length]); for (let j = 0; j < k; j++) { const t = j / k; q.push([0, 1].map((e) => 0.5 * (2 * b[e] + (c[e] - a[e]) * t + (2 * a[e] - 5 * b[e] + 4 * c[e] - d[e]) * t * t + (3 * b[e] - a[e] - 3 * c[e] + d[e]) * t ** 3))) } }
  const lo = [0, 1].map((e) => Math.min(...q.map((v) => v[e])) - 24), hi = [0, 1].map((e) => Math.max(...q.map((v) => v[e])) + 24), n = [0, 1].map((e) => Math.ceil((hi[e] - lo[e]) / R) + 1), G = new Float32Array(n[0] * n[1])
  for (let i = 0; i < n[0]; i++) for (let j = 0; j < n[1]; j++) { const u = lo[0] + i * R, v = lo[1] + j * R; let d = 1e9, inni = false; for (let a = 0, b = q.length - 1; a < q.length; b = a++) { const [ax, ay] = q[b], [bx, by] = q[a], ex = bx - ax, ey = by - ay, t = klemma(0, 1, ((u - ax) * ex + (v - ay) * ey) / (ex * ex + ey * ey || 1)); d = Math.min(d, Math.hypot(u - ax - t * ex, v - ay - t * ey)); if (ay > v !== by > v && u < ((bx - ax) * (v - ay)) / (by - ay) + ax) inni = !inni } G[i * n[1] + j] = inni ? -d : d }
  return (u, v) => { const a = klemma(0, n[0] - 1.001, (u - lo[0]) / R), b = klemma(0, n[1] - 1.001, (v - lo[1]) / R), i = Math.floor(a), j = Math.floor(b), s = a - i, t = b - j; return (G[i * n[1] + j] * (1 - t) + G[i * n[1] + j + 1] * t) * (1 - s) + (G[(i + 1) * n[1] + j] * (1 - t) + G[(i + 1) * n[1] + j + 1] * t) * s }
}
/* Rúmnet úr BodyParts3D, 1 mm á milli punkta. */
const LO = [-78, -60, -30], N = [84, 130, 170], I = (i, j, k) => i + N[0] * (j + N[1] * k)
function skurdir(g) {
  const L = Array.from({ length: N[1] * N[2] }, () => []), { pos, idx } = g
  for (let t = 0; t < idx.length; t += 3) {
    const [a, b, c] = [0, 1, 2].map((q) => { const v = idx[t + q] * 3; return [pos[v], pos[v + 1] - LO[1] + 0.0137, pos[v + 2] - LO[2] + 0.0171] }), d = (b[2] - a[2]) * (c[1] - a[1]) - (c[2] - a[2]) * (b[1] - a[1]); if (Math.abs(d) < 1e-9) continue
    for (let k = Math.max(0, Math.ceil(Math.min(a[2], b[2], c[2]))); k <= Math.min(N[2] - 1, Math.max(a[2], b[2], c[2])); k++) for (let j = Math.max(0, Math.ceil(Math.min(a[1], b[1], c[1]))); j <= Math.min(N[1] - 1, Math.max(a[1], b[1], c[1])); j++) {
      const u = ((k - a[2]) * (c[1] - a[1]) - (c[2] - a[2]) * (j - a[1])) / d, v = ((b[2] - a[2]) * (j - a[1]) - (k - a[2]) * (b[1] - a[1])) / d; if (u >= 0 && v >= 0 && u + v <= 1) L[j + N[1] * k].push(a[0] + u * (b[0] - a[0]) + v * (c[0] - a[0]))
    }
  }
  return L
}
const mjuk = (D, n) => { for (let r = 0; r < n; r++) for (const s of [1, N[0], N[0] * N[1]]) { const E = D.slice(); for (let i = s; i < D.length - s; i++) D[i] = (E[i - s] + 2 * E[i] + E[i + s]) / 4 } return D }
const les = (D) => (x, y, z) => { const p = [x - LO[0], y - LO[1], z - LO[2]].map((v, k) => klemma(0, N[k] - 1.001, v)), i = p.map(Math.floor), f = p.map((v, k) => v - i[k]); let s = 0; for (let a = 0; a < 2; a++) for (let b = 0; b < 2; b++) for (let c = 0; c < 2; c++) s += D[I(i[0] + a, i[1] + b, i[2] + c)] * (a ? f[0] : 1 - f[0]) * (b ? f[1] : 1 - f[1]) * (c ? f[2] : 1 - f[2]); return s }
function fyllt(hlutir, { ytri = false, n = 3, kvardi = 3 } = {}) {
  const D = new Float32Array(N[0] * N[1] * N[2])
  for (const h of hlutir) { const L = skurdir(bp(h)); for (let k = 0; k < N[2]; k++) for (let j = 0; j < N[1]; j++) { const q = L[j + N[1] * k].sort((a, b) => a - b); if (!q.length) continue; if (ytri) { if (q[0] < 0) for (let i = Math.max(0, Math.ceil(q[0] - LO[0])); i < N[0]; i++) D[I(i, j, k)] = 1 } else for (let s = 0; s + 1 < q.length; s += 2) for (let i = Math.max(0, Math.ceil(q[s] - LO[0])); i <= Math.min(N[0] - 1, q[s + 1] - LO[0]); i++) D[I(i, j, k)] = 1 } }
  const f = les(mjuk(D, n)); return (x, y, z) => (0.5 - f(x, y, z)) * 2 * kvardi
}

/* ---------- Lögun nefholsins ---------- */
/** Útlínur holsins séð frá hlið, [z, y]. */
const NEF = form([[119, -32], [116, -23], [112, -12.5], [104, -2], [95, 6.5], [84, 11.6], [70, 13], [54, 12.6], [46.5, 10], [43.6, 3], [41, -5], [38, -11], [39, -25.5], [52, -26], [68, -26], [84, -26], [97, -25], [104, -25.4], [109.5, -32]])
const KOK = form([[46, -9], [38, -7], [28, -7], [20, -9], [15, -14], [13, -30], [11.5, -45], [9.5, -64], [30, -64], [33, -53], [38, -46], [42, -38], [44, -30], [46, -26]])
/** Hálf breidd holsins eftir hæð. Efst er það þröng rifa. */
const BREIDD = brot([[-29, 10], [-25, 13.4], [-20, 14.8], [-14, 14.8], [-8, 13.6], [-3, 12], [1, 9.6], [5, 6.8], [9, 5.6], [13, 4.4]])
const breidd = (y, z) => Math.min(BREIDD(y), 15 - 6.8 * threp(88, 106, z), 15 - 3 * threp(50, 40, z))
/** Nefskeljarnar: miðlína í þversniði [x, y] frá hliðarveggnum, þykkt með slímhúð, hvar þær byrja og enda og hve mikið þær halla. */
const SKEL = [
  { id: 'nedri', c: [[16, -10.4], [12, -9.8], [8.6, -11.2], [6.6, -14.8], [6.3, -18.6], [7.9, -21.2]], r: 2.5, z: [44, 90], dy: (z) => 0.8 * Math.sin((z - 44) / 14.6) - 0.02 * (z - 66) },
  { id: 'mid', c: [[11.5, 2], [8.6, 1.4], [6.4, -0.8], [5.2, -4.2], [5.3, -7.6], [6.8, -9]], r: 1.75, z: [44, 82], dy: (z) => 0.085 * (z - 64) },
  { id: 'efri', c: [[8, 9.4], [6, 8.6], [4.5, 6.8], [4.2, 4.8]], r: 1.15, z: [43, 63], dy: (z) => 0.1 * (z - 54) },
].map((s) => ({ ...s, q: thetta(s.c, 5) }))
function skel(s, x, y, z) {
  const e = threp(s.z[0], s.z[0] + 0.24 * (s.z[1] - s.z[0]), z) * threp(s.z[1], s.z[1] - 0.36 * (s.z[1] - s.z[0]), z); if (e <= 0) return Math.max(s.z[0] - z, z - s.z[1], 1)
  const yy = y - s.dy(z), q = s.q, [px, py] = q[0]; let m = 1e9
  for (let i = 0; i < q.length - 1; i++) { const ax = px + (q[i][0] - px) * (0.35 + 0.65 * e), ay = py + (q[i][1] - py) * (0.35 + 0.65 * e), bx = px + (q[i + 1][0] - px) * (0.35 + 0.65 * e), by = py + (q[i + 1][1] - py) * (0.35 + 0.65 * e), ex = bx - ax, ey = by - ay, t = klemma(0, 1, ((x - ax) * ex + (yy - ay) * ey) / (ex * ex + ey * ey || 1e-6)), u = (i + t) / (q.length - 1); m = Math.min(m, Math.hypot(x - ax - t * ex, yy - ay - t * ey) - s.r * (0.72 + 0.4 * u)) }
  return m + 1.2 * (1 - e) ** 2 + (haus(x * 0.35, y * 0.35, z * 0.22) - 0.5) * 0.7
}
const holid = (ax, y, z) => smax(NEF(z, y), ax - breidd(y, z), 3)

/* ---------- Skútarnir ---------- */
const SALD = [[10.6, 3.6, 75, 3], [10.3, 9.4, 74, 3.2], [10.6, 3, 68, 3.1], [10, 9.6, 67.4, 3.3], [10.7, 3.6, 61, 3.2], [10, 10, 60.6, 3.3], [10.4, 4.4, 54, 3.4], [9.6, 10.6, 53.6, 3.1]]
const skutar = {
  kinn: (x, y, z) => { const h = smax(kula(x, y, z, [27, -14, 64], [10.6, 13.4, 16.4]), smax(18 - x, y + 2.5 + 0.32 * (x - 18), 3), 4); return h + (haus(x * 0.16, y * 0.16, z * 0.16) - 0.5) * 2.4 },
  enni: (x, y, z) => { const zz = z - 87.4 - 0.12 * (y - 30) + 0.012 * x * x; return smax(kula(x, y, zz, [9, 30, 0], [10.5, 11.5, 3.9]), 0.8 - x, 1) + (haus(x * 0.3, y * 0.3, 2) - 0.5) * 2 },
  sald: (x, y, z) => { let m = 1e9; for (const [a, b, c, r] of SALD) m = Math.min(m, kula(x, y, z, [a, b, c], [r * 0.95, r * 1.05, r * 1.06])); return m },
  fleyg: (x, y, z) => smax(kula(x, y, z, [6.4, 7.4, 31], [6.4, 6.2, 9.4]), 0.7 - x, 1) + (haus(x * 0.25, y * 0.25, z * 0.25) - 0.5) * 1.2,
}

/* ---------- Sneiðin í miðju ---------- */
if (gera('snid')) {
  const lo = [-27, -44, -8], hi = [3, 48, 127], S = 0.5, m = (f) => minni(f, lo, hi, S), s = skjal()
  const djup = m(fyllt(['FJ2810'], { ytri: true, n: 60, kvardi: 7 })), hud = m(fyllt(['FJ2810'], { ytri: true, n: 4, kvardi: 3.6 }))
  const jadar = (y, z) => smax(smax(y - 42, -4 - z, 14), -39 - y, 8)
  const SK = SKEL.map((k) => m((x, y, z) => skel(k, -x, y, z)))
  const loft = m((x, y, z) => {
    const ax = Math.abs(x); let nef = holid(ax, y, z); for (const k of SK) nef = smax(nef, -k(x, y, z), 0.8)
    nef = smax(nef, djup(x, y, z) + 3.4, 2); nef = smin(nef, smax(kula(x, y, z, [-6.6, -28.5, 112.4], [4.3, 8.6, 5.4]), ax - 11, 1), 2)
    let kok = smax(KOK(z, y), ax - 13.5, 5); kok = smax(kok, -kula(x, y, z, [0, -8, 18.5], [8, 4.6, 5]), 1.5); kok = smax(kok, -kula(x, y, z, [-13.5, -13.5, 25], [4.4, 4.2, 5]), 1.2)
    let d = smin(nef, kok, 2); d = smin(d, kula(x, y, z, [-13, -14.5, 27.4], [4.5, 2, 1.6]), 0.8)
    const fl = smax(kula(x, y, z, [-2, 7.6, 31], [10, 6.2, 9.4]), ax - 10, 2) + (haus(x * 0.25, y * 0.25, z * 0.25) - 0.5) * 1, zz = z - 86.6 - 0.12 * (y - 30), en = smax(kula(x, y, zz, [-3, 31, 0], [12, 10.5, 3.7]), ax - 13, 2) + (haus(x * 0.3, y * 0.3, 2) - 0.5) * 1.4
    return Math.min(d, fl, en)
  })
  const hol = m((x, y, z) => Math.min(kula(x, y, z, [-2, 7.6, 31], [10, 6.2, 9.4]), kula(x, y, z - 86.6 - 0.12 * (y - 30), [-3, 31, 0], [12, 10.5, 3.7])))
  const beinB = m(fyllt(['FJ3199', 'FJ3265', 'FJ3371', 'FJ3394', 'FJ3200', 'FJ3272', 'FJ3378', 'FJ3269', 'FJ3375', 'FJ3273', 'FJ3379'], { n: 2, kvardi: 2 })), LYKT = [79, 75, 71, 67, 63, 59, 55, 51]
  /** Plata með götum undir lyktarklumbunni og þunn beinskel utan um skútana. */
  const bein = m((x, y, z) => { const p = Math.max(Math.abs(y - 14.9 - 0.03 * (z - 64)) - 1.1, 45 - z, z - 86, 0.75 - Math.min(...LYKT.map((q) => Math.abs(z - q)))); return Math.min(beinB(x, y, z), hol(x, y, z) - 2.6, p) })
  const HEILI = form([[79, 60], [79.5, 38], [77, 27], [72, 20.5], [66, 18], [57, 17.4], [50, 19], [46.5, 26], [36, 27.6], [27, 27], [20, 26.4], [14.5, 24], [10.4, 16], [7.4, 6], [4, -3], [-3, -9], [-20, -12], [-24, 60]])
  const KLUMBA = pipa([[-0.5, 18.4, 74, 1.3], [-0.5, 18, 68, 2], [-0.5, 18, 60, 1.9], [-0.6, 20, 51, 1.2], [-1, 27, 43, 1], [-1.6, 29, 33, 1]]), DINGULL = pipa([[-1, 27, 25, 0.9], [-1, 21.5, 23.6, 0.9]])
  const dingull = (x, y, z) => smin(kula(x, y, z, [-1.4, 17.6, 22.6], [6, 3.7, 4.6]), DINGULL(x, y, z), 1.4)
  const B = (n, f, r, u = 2) => baeta(s, n, mykja(net(f, lo, hi, S), u), r, 0.01), inn = (x, y, z) => smax(hud(x, y, z), jadar(y, z), 1.5)
  const mjukt = (x, y, z) => Math.min(HEILI(z, y), KLUMBA(x, y, z) - 0.3, dingull(x, y, z) - 0.3)
  B('hold', (x, y, z) => Math.max(inn(x, y, z) + 1.7, 1 - loft(x, y, z), x), 52000)
  B('hud', (x, y, z) => Math.max(inn(x, y, z), -2.2 - hud(x, y, z), jadar(y, z), 0.5 - loft(x, y, z), x - 0.35), 26000)
  B('bein', (x, y, z) => Math.max(bein(x, y, z), jadar(y, z) + 0.4, 1 - loft(x, y, z), hud(x, y, z) + 2, 0.4 - mjukt(x, y, z), -6 - x, x - 0.5), 34000)
  B('heili', (x, y, z) => Math.max(HEILI(z, y) + (haus(x * 0.3, y * 0.24, z * 0.24) - 0.5) * 1.6, jadar(y, z) + 0.6, 0.5 - KLUMBA(x, y, z), -10 - x, x - 0.3), 14000)
  B('klumba', (x, y, z) => Math.max(KLUMBA(x, y, z), jadar(y, z) + 1), 5000); B('dingull', (x, y, z) => Math.max(dingull(x, y, z), x - 0.8), 4000)
  { // Slímhúðin er þunn skel utan um holið. Hún er skipt eftir svæðum svo hægt sé að velja hvert þeirra.
    const g = mykja(net((x, y, z) => { const d = loft(x, y, z); return Math.max(-d, d - 1.3, hud(x, y, z) + 1.1, jadar(y, z), x - 0.65) }, lo, hi, S), 2), nor = vigrar(g.pos, g.idx), H = {}
    for (let i = 0; i < g.idx.length; i += 3) {
      const [x, y, z] = [0, 1, 2].map((k) => (g.pos[g.idx[i] * 3 + k] + g.pos[g.idx[i + 1] * 3 + k] + g.pos[g.idx[i + 2] * 3 + k]) / 3), d = SKEL.map((k) => skel(k, -x, y, z)), n = d.indexOf(Math.min(...d))
      const inni = holid(Math.abs(x), y, z) < 1.6, h = d[2] < 0.7 && inni ? 'efri' : z > 75 && y > 16 ? 'ennishola' : z < 41.6 && y > -0.5 && y < 16 ? 'fleyghola' : z < 41 ? 'kok' : y > 4.6 + 0.1 * (z - 56) && z < 74 && inni ? 'lykt' : z > 101 + 0.35 * (y + 20) && y < -8 ? 'ondyri' : d[n] < 0.9 && inni ? SKEL[n].id : 'slim'
      ;(H[h] ??= []).push(g.idx[i], g.idx[i + 1], g.idx[i + 2])
    }
    const mark = { slim: 26000, nedri: 14000, mid: 9000, efri: 4000, lykt: 9000, ondyri: 6000, kok: 9000, ennishola: 4000, fleyghola: 5000 }
    for (const k in H) baeta(s, k, { pos: g.pos, idx: new Uint32Array(H[k]), nor }, mark[k], 0.004, true)
  }
  /* Miðsnesið: brjósk fremst, plata úr ethmoid efst og vomer neðst og aftast. */
  const BRJ = form([[96, 6], [104, 3.4], [111, -4], [117, -13], [119.4, -20], [117.6, -25.4], [111, -26.4], [104, -25.4], [96, -26], [87, -26.6], [80, -25], [73, -17], [67, -7], [72, -3.6], [78, -3], [83.6, -1], [83.6, 5], [86, 10.4]])
  const PLATA = form([[86, 11.4], [82.6, 6], [83, -1.4], [78, -3.6], [72, -4], [67, -7], [60, -5.8], [52, -2], [48.6, 3], [46.6, 11.4], [58, 13.4], [72, 13.8]]), VOM = form([[66.6, -7.4], [72.4, -17], [79.6, -25.4], [84, -27.6], [66, -28], [50, -28], [43.6, -27], [41.4, -21], [38, -13], [34, -5], [38, 1], [45.6, 9.6], [48, 3], [51.6, -2.4], [60, -6.2]])
  const l2 = [-3, -32, 28], h2 = [3, 17, 124], sn = (n, F, b, r) => baeta(s, n, mykja(net((x, y, z) => smax(F(z, y) + 0.25, Math.abs(x) - b, 0.8), l2, h2, 0.4), 2), r, 0.004)
  sn('s_brjosk', BRJ, 1.1, 7000); sn('s_plata', PLATA, 0.8, 5000); sn('s_vomer', VOM, 0.9, 6000)
  sn('s_slim', (z, y) => smax(Math.min(BRJ(z, y), PLATA(z, y), VOM(z, y)) - 0.6, NEF(z, y) - 0.6, 1), 1.9, 9000)
  await skrifa('nefsnid', s[0])
}

/* ---------- Þversnið, skorið við z = 68 ---------- */
if (gera('thver')) {
  const s = skjal(), S = 0.45, Z = 68, D = 15, lo = [-49, -41, Z - D - 1], hi = [49, 49, Z + 2]
  const KINN = form([[17.4, -5], [24, -4.4], [31, -7.6], [36.4, -12], [36.6, -19], [33, -25], [27, -28], [21, -26.6], [18, -20], [17.2, -12]], 5, 0.25), BEIN = form([[-1, -33], [14, -33], [20, -40], [34, -48], [35, -31], [39, -26], [43, -20], [42.5, -13], [39, -8], [47, -4], [60, 4], [60, 70], [-1, 70]], 5, 0.25)
  const HEILI = form([[1.4, 60], [1.4, 27], [3, 22], [7, 22.4], [10, 27], [14, 34.6], [21, 38.6], [30, 39.6], [40, 38.6], [47, 42], [58, 50], [58, 66]], 5, 0.25)
  const holf = (ax, y) => smax(smax(ax - BREIDD(y), y - 12.6, 2), -26 - y, 3)
  const cel = (ax, y) => Math.min(...[[10.7, 2.9, 2.5, 2.2], [10.5, 7.9, 2.7, 2.2], [9.9, 12.8, 2.7, 2.1]].map(([a, b, r, q]) => kula(ax, y, 0, [a, b, 0], [r, q, 9])))
  const auga = (ax, y) => Math.hypot(ax - 30, y - 10) - 12.4, orbit = (ax, y) => smax((Math.hypot((ax - 30.6) / 16.2, (y - 14) / 19.6) - 1) * 16.2, -(y + 0.31 * (ax - 16) + 1), 3)
  const vod = (ax, y) => Math.min(kula(ax, y, 0, [30, 26.2, 0], [8, 1.5, 9]), kula(ax, y, 0, [30, 29.4, 0], [7, 0.9, 9]), kula(ax, y, 0, [30, -4.4, 0], [5.6, 1.2, 9]), kula(ax, y, 0, [15.9, 10, 0], [1, 5, 9]), kula(ax, y, 0, [44.4, 10, 0], [1, 5, 9]))
  const klumba = (ax, y) => kula(ax, y, 0, [4.6, 17.8, 0], [2.6, 1.9, 9]), loft = (ax, y) => Math.min(holf(ax, y), KINN(ax, y), cel(ax, y))
  const rammi = (x, y) => { const qx = Math.abs(x) - 38, qy = Math.abs(y - 4) - 33; return Math.hypot(Math.max(0, qx), Math.max(0, qy)) + Math.min(0, Math.max(qx, qy)) - 9 }
  const B = (n, f, z0, r, aftur = Z - D) => baeta(s, n, mykja(net((x, y, z) => smax(Math.max(f(Math.abs(x), y, x, z), rammi(x, y)), Math.max(z - z0, aftur - z), 0.7), lo, hi, S), 1), r, 0.004)
  const g = (x, y, z) => (haus(x * 0.5, y * 0.5, z * 0.5) - 0.5)
  B('bein', (ax, y, x, z) => Math.max(BEIN(ax, y), 0.9 - loft(ax, y), 0.3 - orbit(ax, y), 0.5 - HEILI(ax, y), 0.4 - klumba(ax, y), ax < 1.3 && y > 25 ? 1 : -1), Z, 46000)
  B('hold', (ax, y) => Math.max(0.2 - BEIN(ax, y), 0.3 - orbit(ax, y)), Z - 0.3, 14000)
  B('slim', (ax, y, x, z) => { const d = loft(ax, y); return Math.min(Math.max(-d, d - 0.95), Math.max(d - 0.5, z - Z + D - 1.4)) }, Z + 0.35, 40000)
  B('fita', (ax, y, x, z) => Math.max(orbit(ax, y), 0.2 - auga(ax, y), 0.25 - vod(ax, y)) + g(x, y, z) * 0.3, Z - 0.2, 22000)
  B('augu', (ax, y) => Math.max(auga(ax, y), -1.2 - auga(ax, y)), Z + 0.2, 14000); B('hlaup', (ax, y) => auga(ax, y) + 1.25, Z - 0.6, 5000); B('vodvar', vod, Z + 0.3, 7000)
  B('heili', (ax, y, x, z) => HEILI(ax, y) + g(x * 0.5, y * 0.5, z * 0.3) * 1.4, Z, 16000); B('klumbur', klumba, Z + 0.6, 3000)
  await skrifa('nefthver', s[0])
}

/** Heldur aðeins stærsta samhangandi bútnum og hendir flögum. */
const staerst = (g) => { const f = new Uint32Array(g.pos.length / 3).map((_, i) => i), rot = (i) => { while (f[i] !== i) i = f[i] = f[f[i]]; return i }; for (let t = 0; t < g.idx.length; t += 3) { const a = rot(g.idx[t]); f[rot(g.idx[t + 1])] = a; f[rot(g.idx[t + 2])] = a } const n = new Map(); for (const i of g.idx) { const r = rot(i); n.set(r, (n.get(r) ?? 0) + 1) } const m = [...n].sort((a, b) => b[1] - a[1])[0][0], u = []; for (let t = 0; t < g.idx.length; t += 3) if (rot(g.idx[t]) === m) u.push(g.idx[t], g.idx[t + 1], g.idx[t + 2]); return { ...g, idx: new Uint32Array(u) } }
/* ---------- Skútarnir og nefholið sem afsteypa, hægra megin. Hinum megin er sama form speglað. ---------- */
if (gera('skutar')) {
  const s = skjal(), B = (n, f, lo, hi, r, S = 0.5) => baeta(s, n, mykja(net(f, lo, hi, S), 3), r, 0.004), E = (n, f, lo, hi, r) => baeta(s, n, mykja(staerst(net(f, lo, hi, 0.5)), 3), r, 0.004), x = (f) => (a, b, c) => f(-a, b, c)
  B('kinn', x(skutar.kinn), [-42, -32, 44], [-14, 4, 84], 9000); E('enni', x(skutar.enni), [-22, 14, 76], [1, 46, 96], 7000); B('sald', x(skutar.sald), [-16, -2, 48], [-4, 16, 80], 12000, 0.4); B('fleyg', x(skutar.fleyg), [-15, -1, 18], [1, 16, 44], 6000)
  const djup = fyllt(['FJ2810'], { ytri: true, n: 60, kvardi: 7 })
  B('nefhol', (a, y, z) => { let d = holid(-a, y, z); for (const k of SKEL) d = smax(d, -skel(k, -a, y, z), 0.8); d = smax(d, djup(a, y, z) + 3.4, 2); d = smin(d, smax(kula(a, y, z, [-6.6, -28.5, 112.4], [4.3, 8.6, 5.4]), -a - 11, 1), 2); return smax(d, a + 1, 1) }, [-18, -38, 34], [1, 16, 122], 30000)
  baeta(s, 'taragong', samein(bp('FJ1302', 1), bp('FJ1309', 1)), 5000, 0.004)
  await skrifa('nefskutar', s[0])
}

/* ---------- Nefið að utan: húðin af nefinu, brjóskin og nefbeinin ---------- */
if (gera('ytra')) {
  const s = skjal(); baeta(s, 'brjosk', samein(...[2554, 2555, 2556, 2558].map((n) => bp(`FJ${n}`, 1))), 8000, 0.004); baeta(s, 'midbrjosk', bp('FJ2557', 1), 4000, 0.004); baeta(s, 'nefbein', samein(bp('FJ3272', 1), bp('FJ3378', 1)), 4000, 0.004)
  await skrifa('nefytra', s[0])
}

/* ---------- Nefið í hnitakerfi líkamans (atlas.glb), fyrir kaflann um líffærin ---------- */
if (gera('likami')) {
  const s = skjal(), h = bp('FJ2810', 2), w = brot([[-33, 14], [-28, 18.5], [-20, 20], [-10, 17], [0, 12.5], [12, 9], [24, 6]]), T = [], P = Array.from(h.pos), kort = new Map()
  // Skorið er eftir sléttum ferli og þríhyrningum á brúninni skipt, svo hún verði ekki tennt
  const smin = (a, b, k) => { const u = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - u * u * k / 4 }
  const f = (v) => { const [x, y, z] = [0, 1, 2].map((k) => h.pos[v * 3 + k]); return z < 80 ? -5 : smin(smin(w(y) - Math.sqrt(x * x + 0.01), y + 32.5, 8), 24 - y, 6) }, F = Array.from({ length: h.pos.length / 3 }, (_, v) => f(v))
  const milli = (a, b) => { const l = a < b ? `${a},${b}` : `${b},${a}`; if (!kort.has(l)) { const t = F[a] / (F[a] - F[b]); kort.set(l, P.length / 3); for (let k = 0; k < 3; k++) P.push(h.pos[a * 3 + k] + (h.pos[b * 3 + k] - h.pos[a * 3 + k]) * t) } return kort.get(l) }
  for (let t = 0; t < h.idx.length; t += 3) {
    const v = [0, 1, 2].map((k) => h.idx[t + k]), ut = []
    for (let k = 0; k < 3; k++) { const a = v[k], b = v[(k + 1) % 3]; if (F[a] > 0) ut.push(a); if (F[a] > 0 !== F[b] > 0) ut.push(milli(a, b)) }
    for (let k = 1; k + 1 < ut.length; k++) T.push(ut[0], ut[k], ut[k + 1])
  }
  const pos = Float32Array.from(P, (v, i) => (i % 3 === 0 ? v : i % 3 === 1 ? v - EYRAD[1] - 850 : v - EYRAD[2] - 90) / 10)
  baeta(s, 'nef', staerst({ pos, idx: new Uint32Array(T) }), 5000, 0.002, true); await skrifa('nef', s[0])
}
