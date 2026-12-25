// Hægra eyrað. Ytra eyrað er úr BodyParts3D (CC BY 4.0), mýkt og þéttara möskvanet en í frumritinu.
// Hlust, hljóðhimna, heyrnarbein, völundarhús og beinið í kring eru eigin líkön, reiknuð úr málunum í src/eyra/snid.ts.
// node scripts/build-eyra.mjs <mappa með isa/ og po/>  ->  likon/eyra.glb (1 eining = 10 mm). Svo: node scripts/thjappa.mjs eyra
import fs from 'node:fs'
import { Document, NodeIO } from '@gltf-transform/core'
import { MeshoptSimplifier } from 'meshoptimizer'
import * as S from '../src/eyra/snid.ts'

/* ---------- Fjarlægðarföll ---------- */
/** Þéttir punktarunu með Catmull-Rom svo pípurnar verði mjúkar. */
const thetta = (p, k = 6) => { const u = []; for (let i = 0; i < p.length - 1; i++) { const a = p[Math.max(0, i - 1)], b = p[i], c = p[i + 1], d = p[Math.min(p.length - 1, i + 2)]; for (let j = 0; j < k; j++) { const t = j / k; u.push(b.map((_, m) => 0.5 * (2 * b[m] + (c[m] - a[m]) * t + (2 * a[m] - 5 * b[m] + 4 * c[m] - d[m]) * t * t + (3 * b[m] - a[m] - 3 * c[m] + d[m]) * t * t * t))) } } u.push(p.at(-1)); return u }
const pipa = (p, auka = 0, k = 6) => { const q = thetta(p, k), n = q.length - 1; return (x, y, z) => { let m = 1e9; for (let i = 0; i < n; i++) { const a = q[i], b = q[i + 1], ex = b[0] - a[0], ey = b[1] - a[1], ez = b[2] - a[2], px = x - a[0], py = y - a[1], pz = z - a[2], t = Math.max(0, Math.min(1, (px * ex + py * ey + pz * ez) / (ex * ex + ey * ey + ez * ez + 1e-9))), d = Math.hypot(px - ex * t, py - ey * t, pz - ez * t) - a[3] - (b[3] - a[3]) * t; if (d < m) m = d } return m - auka } }
const baugur = ({ m, r }, auka = 0) => { const R = r.map((x) => x + auka), l = Math.min(...R); return (x, y, z) => { const q = Math.hypot((x - m[0]) / R[0], (y - m[1]) / R[1], (z - m[2]) / R[2]), g = Math.hypot((x - m[0]) / R[0] ** 2, (y - m[1]) / R[1] ** 2, (z - m[2]) / R[2] ** 2); return q < 1e-4 ? -l : (q * (q - 1)) / g } }
const smin = (a, b, k) => { const h = Math.max(0, k - Math.abs(a - b)) / k; return Math.min(a, b) - h * h * k * 0.25 }
const saman = (k, ...f) => (x, y, z) => { let m = 1e9; for (const g of f) m = k ? smin(m, g(x, y, z), k) : Math.min(m, g(x, y, z)); return m }
const haus = (x, y, z) => { const i = [x, y, z].map(Math.floor), f = [x, y, z].map((v, k) => { const t = v - i[k]; return t * t * (3 - 2 * t) }), h = (a, b, c) => { const s = Math.sin((i[0] + a) * 127.1 + (i[1] + b) * 311.7 + (i[2] + c) * 74.7) * 43758.5453; return s - Math.floor(s) }, l = (a, b, t) => a + (b - a) * t; return l(l(l(h(0, 0, 0), h(1, 0, 0), f[0]), l(h(0, 1, 0), h(1, 1, 0), f[0]), f[1]), l(l(h(0, 0, 1), h(1, 0, 1), f[0]), l(h(0, 1, 1), h(1, 1, 1), f[0]), f[1]), f[2]) }

/** Yfirborðsnet (surface nets). f er neikvætt inni í hlutnum. */
function net(f, lo, hi, s) {
  const n = lo.map((a, k) => Math.ceil((hi[k] - a) / s) + 1), [nx, ny, nz] = n, D = new Float32Array(nx * ny * nz), I = (i, j, k) => i + nx * (j + ny * k)
  for (let k = 0; k < nz; k++) for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const jadar = !i || !j || !k || i === nx - 1 || j === ny - 1 || k === nz - 1; D[I(i, j, k)] = jadar ? s : f(lo[0] + i * s, lo[1] + j * s, lo[2] + k * s) }
  const H = new Map(), P = [], T = []
  const r = (i, j, k) => { const c = I(i, j, k); if (H.has(c)) return H.get(c); const q = [0, 0, 0]; let m = 0
    for (let a = 0; a < 2; a++) for (let b = 0; b < 2; b++) for (let e = 0; e < 2; e++) for (const [u, v, w] of [[1, 0, 0], [0, 1, 0], [0, 0, 1]]) { if (a + u > 1 || b + v > 1 || e + w > 1) continue; const A = D[I(i + a, j + b, k + e)], B = D[I(i + a + u, j + b + v, k + e + w)]; if (A < 0 !== B < 0) { const t = A / (A - B); q[0] += a + u * t; q[1] += b + v * t; q[2] += e + w * t; m++ } }
    const id = P.length / 3; P.push(lo[0] + (i + q[0] / m) * s, lo[1] + (j + q[1] / m) * s, lo[2] + (k + q[2] / m) * s); H.set(c, id); return id }
  const g = (a, b, c, d, v) => v ? T.push(a, b, c, a, c, d) : T.push(a, c, b, a, d, c)
  for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) { const v = D[I(i, j, k)] < 0
    if (v !== D[I(i + 1, j, k)] < 0) g(r(i, j - 1, k - 1), r(i, j, k - 1), r(i, j, k), r(i, j - 1, k), v)
    if (v !== D[I(i, j + 1, k)] < 0) g(r(i - 1, j, k - 1), r(i - 1, j, k), r(i, j, k), r(i, j, k - 1), v)
    if (v !== D[I(i, j, k + 1)] < 0) g(r(i - 1, j - 1, k), r(i, j - 1, k), r(i, j, k), r(i - 1, j, k), v) }
  return { pos: new Float32Array(P), idx: new Uint32Array(T) }
}
const mykja = ({ pos, idx }, umf) => { const nag = Array.from({ length: pos.length / 3 }, () => new Set()); for (let i = 0; i < idx.length; i += 3) for (let a = 0; a < 3; a++) { nag[idx[i + a]].add(idx[i + (a + 1) % 3]); nag[idx[i + a]].add(idx[i + (a + 2) % 3]) } const P = pos.slice(); for (let u = 0; u < umf; u++) { const Q = P.slice(), m = u % 2 ? -0.52 : 0.5; nag.forEach((N, i) => { for (let c = 0; c < 3; c++) { let s = 0; for (const n of N) s += Q[n * 3 + c]; P[i * 3 + c] = Q[i * 3 + c] + m * (s / N.size - Q[i * 3 + c]) } }) } return { pos: P, idx } }
/** Loop-skipting: hver þríhyrningur verður að fjórum og yfirborðið mýkist. */
function loop({ pos, idx }) {
  const P = [], E = new Map(), n = pos.length / 3, nag = Array.from({ length: n }, () => new Map()), a3 = (i) => [pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2]], lyk = (a, b) => (a < b ? a + '_' + b : b + '_' + a)
  for (let i = 0; i < idx.length; i += 3) for (let k = 0; k < 3; k++) { const a = idx[i + k], b = idx[i + (k + 1) % 3], c = idx[i + (k + 2) % 3], l = lyk(a, b); if (!E.has(l)) E.set(l, { a, b, o: [] }); E.get(l).o.push(c) }
  for (const { a, b, o } of E.values()) { nag[a].set(b, o.length); nag[b].set(a, o.length) }
  for (let i = 0; i < n; i++) { const p = a3(i), jad = [...nag[i]].filter(([, c]) => c !== 2).map(([k]) => k); if (jad.length === 2) { const [q, w] = jad.map(a3); P.push(...p.map((x, k) => 0.75 * x + 0.125 * (q[k] + w[k]))) } else { const m = nag[i].size, b = m === 3 ? 3 / 16 : 3 / (8 * m), s = [0, 0, 0]; for (const k of nag[i].keys()) a3(k).forEach((x, c) => { s[c] += x }); P.push(...p.map((x, c) => (1 - m * b) * x + b * s[c])) } }
  for (const e of E.values()) { const A = a3(e.a), B = a3(e.b); e.id = P.length / 3; if (e.o.length === 2) { const C = a3(e.o[0]), D = a3(e.o[1]); P.push(...A.map((x, k) => 0.375 * (x + B[k]) + 0.125 * (C[k] + D[k]))) } else P.push(...A.map((x, k) => 0.5 * (x + B[k]))) }
  const T = []; for (let i = 0; i < idx.length; i += 3) { const [a, b, c] = [idx[i], idx[i + 1], idx[i + 2]], x = E.get(lyk(a, b)).id, y = E.get(lyk(b, c)).id, z = E.get(lyk(c, a)).id; T.push(a, x, z, x, b, y, z, y, c, x, y, z) }
  return { pos: new Float32Array(P), idx: new Uint32Array(T) }
}
/** Hægra ytra eyrað. Hornpunktar á sama stað eru sameinaðir. */
function ytraeyra() {
  const f = ['isa/isa_BP3D_4.0_obj_99', 'po/partof_BP3D_4.0_obj_99'].map((d) => `${process.argv[2]}/${d}/FJ2811.obj`).find((x) => fs.existsSync(x)), P = [], m = new Map(), k = [], T = []
  for (const l of fs.readFileSync(f, 'utf8').split('\n')) { if (l.startsWith('v ')) { const [x, y, z] = l.trim().split(/\s+/).slice(1).map(Number), s = [x, y, z].map((v) => v.toFixed(2)).join(); if (!m.has(s)) { m.set(s, P.length / 3); P.push(x + S.EYRAD[0], z + S.EYRAD[1], -y + S.EYRAD[2]) } k.push(m.get(s)) } else if (l.startsWith('f ')) { const v = l.trim().split(/\s+/).slice(1).map((x) => k[parseInt(x) - 1]); for (let i = 1; i < v.length - 1; i++) if (new Set([v[0], v[i], v[i + 1]]).size === 3) T.push(v[0], v[i], v[i + 1]) } }
  return loop(loop({ pos: new Float32Array(P), idx: new Uint32Array(T.filter((_, i) => P[T[i - (i % 3)] * 3] < 20)) }))
}

/* ---------- Hlutarnir ---------- */
const bogar = [S.FREMRI, S.AFTARI, S.HLIDLAEGU], F = {}
const kud = pipa(S.KUDUNGUR, 0, 1), vol = saman(0.8, saman(0.35, ...bogar.map((b) => pipa(b))), baugur(S.FORGARDUR)), voelundur = saman(0.6, vol, kud)
const midholf = saman(1.6, baugur({ m: [2.4, 0.4, -0.6], r: [3.2, 5.2, 5] }), baugur({ m: [1.0, 6.0, -1.0], r: [2.9, 3.4, 4.2] }), pipa(S.KOKHLUST))
const hlust = pipa(S.HLUST), innanhimnu = (x, y, z) => x * S.HN[0] + y * S.HN[1] + z * S.HN[2]
const lo = [-24, -21, -13], hi = [25, 16, 0.4]
/** Holrúm frauðbeinsins: kúlur á hristum reitum. Þéttara bein er næst göngunum og yst. */
const pyttir = (x, y, z) => { const B = 2.1; let m = 1e9; const i = Math.floor(x / B), j = Math.floor(y / B), k = Math.floor(z / B); for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) for (let c = -1; c < 2; c++) { const h = (q) => { const s = Math.sin((i + a) * 127.1 + (j + b) * 311.7 + (k + c) * 74.7 + q * 53.3) * 43758.5453; return s - Math.floor(s) }, d = Math.hypot(x - (i + a + 0.2 + 0.6 * h(1)) * B, (y - (j + b + 0.2 + 0.6 * h(2)) * B) * (0.8 + 0.5 * h(5)), z - (k + c + 0.2 + 0.6 * h(3)) * B) - (0.5 + 0.75 * h(4)); if (d < m) m = d } return m }
F.bein = [(x, y, z) => { if (z > 0.3) return z; const w = 1.6 * (haus(x * 0.16, y * 0.16, 7) - 0.5) + 0.5 * (haus(x * 0.5, y * 0.5, 3) - 0.5), topp = 12.6 + 1.8 * Math.exp(-(((x - 8) / 5) ** 2)) - 0.035 * Math.max(0, x - 10) ** 2 + w, botn = -13.5 + 4.5 * Math.exp(-(((x - 4) / 5.5) ** 2)) - 1.5 * Math.exp(-(((x + 12) / 6) ** 2)) + 0.03 * Math.max(0, x - 11) ** 2 + w, utl = Math.max(-20.9 - x, x - 24.5 + w, (y - topp) * 0.9, (botn - y) * 0.85), hol = Math.min(hlust(x, y, z) - 0.75, midholf(x, y, z) - 0.45, voelundur(x, y, z) - 0.5, pipa7(x, y, z) - 0.25, pipa8(x, y, z) - 0.35); const skel = Math.max(utl + 0.9, 1.1 - hol); return Math.max(utl, z, -9 - z, -hol, skel < 1.5 ? -Math.max(pyttir(x, y, z), skel) : -1e9) }, [-24, -19, -9.6], [26, 17, 0.4], 0.24, 60000]
const pipa7 = pipa(S.TAUG7), pipa8 = saman(0, pipa(S.TAUG8K), ...S.TAUG8J.map((p) => pipa(p)))
const skel = (f, inn, ut) => (x, y, z) => { const d = f(x, y, z); return Math.max(d - ut, inn - d) }
F.hlust = [(x, y, z) => Math.max(skel(hlust, 0, 0.75)(x, y, z), z, -25.4 - x, -innanhimnu(x, y, z)), [-28, -8, -7], [4, 7, 0.4], 0.24, 9000]
F.brjosk = [(x, y, z) => Math.max(skel(hlust, 0.75, 2.1)(x, y, z), z, -24.4 - x, x + 16.5 + 0.7 * Math.sin(y * 1.1)), [-28, -10, -9], [-14, 9, 0.4], 0.26, 5000]
F.hud = [(x, y, z) => { const w = 0.8 * (haus(3, y * 0.2, z * 0.2) - 0.5); return Math.max(-24.4 - x + 0.3 * w, x + 20.7, z, -9 - z, y - 12.4, -y - 13.4, -(hlust(x, y, z) - 0.7)) }, [-27, -15, -13], [-18, 15, 0.4], 0.3, 7000]
F.slimhud = [(x, y, z) => Math.max(skel(midholf, 0, 0.45)(x, y, z), z, innanhimnu(x, y, z) + 0.1 - 9 * Math.max(0, y - 4.6), -(voelundur(x, y, z) - 0.35)), [-4, -21, -7], [25, 11, 0.4], 0.24, 12000]
F.kokhlust = [skel(pipa(S.KOKHLUST), 0, 0.5), [1, -24, 0], [26, 4, 24], 0.24, 6000]
F.hamar = [saman(0.7, ...S.HAMAR.map((p) => pipa(p)))]; F.stedji = [saman(0.7, ...S.STEDJI.map((p) => pipa(p)))]; F.istad = [saman(0.35, ...S.ISTAD.map((p) => pipa(p)), baugur(S.FLOTUR))]
for (const k of ['hamar', 'stedji', 'istad']) F[k].push([-3, -1, -6], [7, 9, 3], 0.12, k === 'istad' ? 4000 : 5000)
F.kudungur = [saman(0.35, kud), [3, -7, -5], [16, 6, 9], 0.2, 14000]
F.fremri = [pipa(S.FREMRI), [4, 3, -6], [12, 12, 3], 0.16, 5000]; F.aftari = [pipa(S.AFTARI), [3, -2, -10], [12, 10, -2], 0.16, 5000]; F.hlidlaegu = [pipa(S.HLIDLAEGU), [2, 0, -8], [11, 6, 1], 0.16, 5000]
F.forgardur = [baugur(S.FORGARDUR), [5, -2, -6], [12, 6, 1], 0.2, 3000]; F.skjoda = [baugur(S.SKJODA), [6, 1, -6], [12, 6, 0], 0.16, 2000]; F.posi = [baugur(S.POSI), [6, -2, -4], [11, 4, 1], 0.14, 1500]
F.trumbuspennir = [pipa(S.TRUMBUSPENNIR), [-3, -3, -1], [10, 6, 12], 0.14, 4000]; F.istadsvodvi = [pipa(S.ISTADSVODVI), [1, -4, -8], [5, 4, 0], 0.1, 3000]
F.taug8k = [pipa(S.TAUG8K), [5, -4, -10], [26, 5, 6], 0.24, 3500]; F.taug8j = [saman(0.5, ...S.TAUG8J.map((p) => pipa(p))), [5, -2, -11], [26, 8, 2], 0.2, 5000]; F.taug7 = [pipa(S.TAUG7), [1, -19, -9], [26, 8, 4], 0.24, 5000]

function vigrar(pos, idx) { const n = new Float32Array(pos.length); for (let i = 0; i < idx.length; i += 3) { const [a, b, c] = [0, 1, 2].map((k) => idx[i + k] * 3), u = [0, 1, 2].map((k) => pos[b + k] - pos[a + k]), v = [0, 1, 2].map((k) => pos[c + k] - pos[a + k]), x = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]; for (const p of [a, b, c]) for (let k = 0; k < 3; k++) n[p + k] += x[k] } for (let i = 0; i < n.length; i += 3) { const l = Math.hypot(n[i], n[i + 1], n[i + 2]) || 1; for (let k = 0; k < 3; k++) n[i + k] /= l } return n }
await MeshoptSimplifier.ready
const doc = new Document(), buf = doc.createBuffer(), sena = doc.createScene(); doc.getRoot().getAsset().copyright = 'Ytra eyrað: BodyParts3D, © The Database Center for Life Science licensed under CC Attribution 4.0 International (breytt). Annað: Líkaminn'
function baeta(nafn, m, mark, [d, b, s] = [doc, buf, sena]) {
  let { pos, idx } = m; if (mark && idx.length > mark * 3) idx = MeshoptSimplifier.simplify(idx, pos, 3, mark * 3, 0.02)[0]
  const kort = new Map(), P = [], J = new Uint32Array(idx.length); idx.forEach((v, i) => { if (!kort.has(v)) { kort.set(v, P.length / 3); P.push(pos[v * 3] / 10, pos[v * 3 + 1] / 10, pos[v * 3 + 2] / 10) } J[i] = kort.get(v) })
  const p = new Float32Array(P), acc = (t, a) => d.createAccessor().setType(t).setArray(a).setBuffer(b)
  s.addChild(d.createNode(nafn).setMesh(d.createMesh(nafn).addPrimitive(d.createPrimitive().setAttribute('POSITION', acc('VEC3', p)).setAttribute('NORMAL', acc('VEC3', vigrar(p, J))).setIndices(acc('SCALAR', p.length / 3 < 65536 ? new Uint16Array(J) : J)))))
  console.log(nafn.padEnd(14), J.length / 3)
}
baeta('eyrad', ytraeyra(), 14000)
for (const [k, [f, a, b, s, m]] of Object.entries(F)) baeta(k, mykja(net(f, a, b, s), k === 'bein' ? 2 : 4), m)
await new NodeIO().write('likon/eyra.glb', doc); console.log((fs.statSync('likon/eyra.glb').size / 1e6).toFixed(2), 'MB')

/* ---------- Höfuðið ---------- */
/** Húðin og bæði eyrun úr BodyParts3D. Miðjan er mitt á milli hljóðhimnanna. 1 eining = 10 mm. */
function bp3d(skra, botn, thett) {
  const f = ['isa/isa_BP3D_4.0_obj_99', 'po/partof_BP3D_4.0_obj_99'].map((d) => `${process.argv[2]}/${d}/${skra}.obj`).find((x) => fs.existsSync(x)), P = [], m = new Map(), k = [], T = []
  for (const l of fs.readFileSync(f, 'utf8').split('\n')) { if (l.startsWith('v ')) { const [x, y, z] = l.trim().split(/\s+/).slice(1).map(Number), s = [x, y, z].map((v) => v.toFixed(2)).join(); if (!m.has(s)) { m.set(s, P.length / 3); P.push(x, z + S.EYRAD[1], -y + S.EYRAD[2]) } k.push(m.get(s)) } else if (l.startsWith('f ')) { const v = l.trim().split(/\s+/).slice(1).map((x) => k[parseInt(x) - 1]); for (let i = 1; i < v.length - 1; i++) if (new Set([v[0], v[i], v[i + 1]]).size === 3 && [v[0], v[i], v[i + 1]].some((q) => P[q * 3 + 1] > botn)) T.push(v[0], v[i], v[i + 1]) } }
  let g = { pos: new Float32Array(P), idx: new Uint32Array(T) }; const nyir = new Map(), Q = []; g.idx = g.idx.map((v) => { if (!nyir.has(v)) { nyir.set(v, Q.length / 3); Q.push(P[v * 3], Math.max(botn, P[v * 3 + 1]), P[v * 3 + 2]) } return nyir.get(v) }); g.pos = new Float32Array(Q); console.log(skra, g.idx.length / 3)
  for (let i = 0; i < thett; i++) g = loop(g); return g
}
const doc2 = new Document(), buf2 = doc2.createBuffer(), sena2 = doc2.createScene(); doc2.getRoot().getAsset().copyright = 'BodyParts3D, © The Database Center for Life Science licensed under CC Attribution 4.0 International (breytt)'
baeta('hud', bp3d('FJ2810', -118, 1), 30000, [doc2, buf2, sena2]); baeta('eyru', bp3d('FJ2811', -1e9, 1), 9000, [doc2, buf2, sena2])
await new NodeIO().write('likon/hofud.glb', doc2); console.log((fs.statSync('likon/hofud.glb').size / 1e6).toFixed(2), 'MB')

/** Ytri eyrun í hnitakerfi líkamans (atlas.glb) fyrir kaflann um líffærin. */
const doc3 = new Document(), buf3 = doc3.createBuffer(), sena3 = doc3.createScene(); doc3.getRoot().getAsset().copyright = doc2.getRoot().getAsset().copyright
const e3 = bp3d('FJ2811', -1e9, 1); for (let i = 0; i < e3.pos.length; i += 3) { e3.pos[i] /= 10; e3.pos[i + 1] = (e3.pos[i + 1] - S.EYRAD[1] - 850) / 10; e3.pos[i + 2] = (e3.pos[i + 2] - S.EYRAD[2] - 90) / 10 }
baeta('eyru', e3, 6000, [doc3, buf3, sena3]); await new NodeIO().write('likon/eyru.glb', doc3)
