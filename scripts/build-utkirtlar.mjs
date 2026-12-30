// BRÁÐABIRGÐA: brjost, vangakirtillinn og tyggjavöðvinn er reiknað í kóða og á að smíða í Blender síðar, í sömu hnitum og með sömu nöfnum.
// Útkirtlarnir. Bein, tunga, kjálka-, tungudals- og tárakirtill og táraleiðin eru úr BodyParts3D (CC BY 4.0), mýkt og einfölduð.
// Vangakirtill, tyggjavöðvi og brjóstið eru eigin líkön, reiknuð úr málunum hér að neðan. Hnitakerfi höfuðsins er það sama og í hofud.glb.
// node scripts/build-utkirtlar.mjs <mappa með isa/ og po/>  ->  likon/utkirtlar.glb og likon/brjost.glb (1 eining = 10 mm)
import fs from 'node:fs'
import { Document, NodeIO } from '@gltf-transform/core'
import { MeshoptSimplifier } from 'meshoptimizer'
import { EYRAD } from '../src/eyra/snid.ts'
import { haus, loop, mykja, net, pipa, saman, vigrar } from './form.mjs'

await MeshoptSimplifier.ready
const LEYFI = 'BodyParts3D, © The Database Center for Life Science licensed under CC Attribution 4.0 International (breytt). Vangakirtill, tyggjavöðvi og brjóst: Líkaminn'
const skjal = () => { const d = new Document(); d.getRoot().getAsset().copyright = LEYFI; return [d, d.createBuffer(), d.createScene()] }
function baeta([d, b, s], nafn, { pos, idx }, mark, villa = 0.02) {
  if (mark && idx.length > mark * 3) idx = MeshoptSimplifier.simplify(idx, pos, 3, mark * 3, villa)[0]
  const kort = new Map(), P = [], J = new Uint32Array(idx.length); idx.forEach((v, i) => { if (!kort.has(v)) { kort.set(v, P.length / 3); P.push(pos[v * 3] / 10, pos[v * 3 + 1] / 10, pos[v * 3 + 2] / 10) } J[i] = kort.get(v) })
  const p = new Float32Array(P), acc = (t, a) => d.createAccessor().setType(t).setArray(a).setBuffer(b)
  s.addChild(d.createNode(nafn).setMesh(d.createMesh(nafn).addPrimitive(d.createPrimitive().setAttribute('POSITION', acc('VEC3', p)).setAttribute('NORMAL', acc('VEC3', vigrar(p, J))).setIndices(acc('SCALAR', p.length / 3 < 65536 ? new Uint16Array(J) : J)))))
  console.log(nafn.padEnd(16), J.length / 3)
}
/** Hlutur úr BodyParts3D í hnitakerfi höfuðsins. sia sleppir þríhyrningum. */
function bp(skra, thett = 0, sia = () => true) {
  const f = ['isa/isa_BP3D_4.0_obj_99', 'po/partof_BP3D_4.0_obj_99'].map((d) => `${process.argv[2]}/${d}/${skra}.obj`).find((x) => fs.existsSync(x)), P = [], m = new Map(), k = [], T = []
  for (const l of fs.readFileSync(f, 'utf8').split('\n')) { if (l.startsWith('v ')) { const [x, y, z] = l.trim().split(/\s+/).slice(1).map(Number), s = [x, y, z].map((v) => v.toFixed(2)).join(); if (!m.has(s)) { m.set(s, P.length / 3); P.push(x, z + EYRAD[1], -y + EYRAD[2]) } k.push(m.get(s)) } else if (l.startsWith('f ')) { const v = l.trim().split(/\s+/).slice(1).map((x) => k[parseInt(x) - 1]); for (let i = 1; i < v.length - 1; i++) if (new Set([v[0], v[i], v[i + 1]]).size === 3 && sia([v[0], v[i], v[i + 1]].map((q) => P.slice(q * 3, q * 3 + 3)))) T.push(v[0], v[i], v[i + 1]) } }
  let g = { pos: new Float32Array(P), idx: new Uint32Array(T) }; for (let i = 0; i < thett; i++) g = loop(g); return g
}
/** Heldur aðeins stærsta samhangandi hlutanum. */
function staersta({ pos, idx }) { const f = Array.from({ length: pos.length / 3 }, (_, i) => i), rot = (i) => { while (f[i] !== i) i = f[i] = f[f[i]]; return i }; for (let i = 0; i < idx.length; i += 3) { f[rot(idx[i])] = rot(idx[i + 1]); f[rot(idx[i])] = rot(idx[i + 2]) } const n = {}; for (const v of idx) n[rot(v)] = (n[rot(v)] ?? 0) + 1; const m = +Object.keys(n).sort((a, b) => n[b] - n[a])[0], T = []; for (let i = 0; i < idx.length; i += 3) if (rot(idx[i]) === m) T.push(idx[i], idx[i + 1], idx[i + 2]); return { pos, idx: new Uint32Array(T) } }
const samein = (...g) => { const P = [], T = []; for (const x of g) { const n = P.length / 3; for (const v of x.pos) P.push(v); for (const v of x.idx) T.push(v + n) } return { pos: new Float32Array(P), idx: new Uint32Array(T) } }

/* ---------- Höfuðið ---------- */
/** Ysti flötur hægra megin sem hæðarkort: x fyrir hvert z og y. */
function haedarkort(...hlutir) {
  const H = new Map()
  for (const { pos, idx } of hlutir) for (let i = 0; i < idx.length; i += 3) {
    const [a, b, c] = [0, 1, 2].map((k) => [...pos.slice(idx[i + k] * 3, idx[i + k] * 3 + 3)]), d = (b[2] - a[2]) * (c[1] - a[1]) - (c[2] - a[2]) * (b[1] - a[1]); if (Math.abs(d) < 1e-6 || Math.min(a[0], b[0], c[0]) > 0) continue
    for (let z = Math.ceil(Math.min(a[2], b[2], c[2])); z <= Math.max(a[2], b[2], c[2]); z++) for (let y = Math.ceil(Math.min(a[1], b[1], c[1])); y <= Math.max(a[1], b[1], c[1]); y++) { const u = ((z - a[2]) * (c[1] - a[1]) - (c[2] - a[2]) * (y - a[1])) / d, v = ((b[2] - a[2]) * (y - a[1]) - (z - a[2]) * (b[1] - a[1])) / d; if (u < -1e-6 || v < -1e-6 || u + v > 1 + 1e-6) continue; const x = a[0] + u * (b[0] - a[0]) + v * (c[0] - a[0]), q = z + ',' + y; if (!(H.get(q) < x)) H.set(q, x) }
  }
  return (z, y) => { const i = Math.floor(z), j = Math.floor(y), u = z - i, v = y - j, h = (a, b) => H.get(a + ',' + b) ?? -60; return (h(i, j) * (1 - u) + h(i + 1, j) * u) * (1 - v) + (h(i, j + 1) * (1 - u) + h(i + 1, j + 1) * u) * v }
}
/** Fjarlægð að marghyrningi í fletinum (z, y), neikvæð inni. */
const marg = (p) => (z, y) => { let d = 1e9, inni = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) { const [ax, ay] = p[j], [bx, by] = p[i], ex = bx - ax, ey = by - ay, t = Math.max(0, Math.min(1, ((z - ax) * ex + (y - ay) * ey) / (ex * ex + ey * ey))); d = Math.min(d, Math.hypot(z - ax - ex * t, y - ay - ey * t)); if (ay > y !== by > y && z < ((bx - ax) * (y - ay)) / (by - ay) + ax) inni = !inni } return inni ? -d : d }
const smax = (a, b, k) => { const h = Math.max(0, k - Math.abs(a - b)) / k; return Math.max(a, b) + h * h * k * 0.25 }, threp = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t) }
const hudin = haedarkort(bp('FJ2810'))
/** Tyggjavöðvinn liggur frá kinnboganum niður á kjálkahornið. */
const TYGG = marg([[30, -5], [52, -8], [47, -30], [42, -52], [37, -66], [23, -62], [20, -46], [25, -24]]), tyggx = (y) => { const t = Math.max(0, Math.min(1, (-5 - y) / 55)); return -59.5 + 10.5 * t }
const tyggja = (x, y, z) => { const r = (0.42 + 0.16 * Math.sin((z + y * 0.3) * 1.5)) * threp(0, 6, -TYGG(z, y)); return smax(TYGG(z, y), Math.abs(x - tyggx(y)) - 4.2 - r, 5) }
/** Vangakirtillinn fyllir rúmið milli eyra, sláturvöðva og kjálka og breiðir sig fram yfir tyggjavöðvann. */
const VANGI = marg([[4, -9], [18, -8], [32, -11], [43, -18], [42, -27], [35, -38], [31, -50], [22, -63], [12, -66], [5, -56], [-3, -44], [-7, -28], [-3, -15]])
const vanga = (x, y, z) => { const ut = hudin(z, y) + 2.6, inn = -56 + 17 * threp(-1, 6, z) - 17 * threp(17, 22, z) + (tyggx(y) - 3.4 + 56) * threp(17, 23, z), h = 1.3 * (haus(x * 0.34, y * 0.34, z * 0.34) - 0.5) + 0.8 * (haus(x * 0.8, y * 0.8, z * 0.8) - 0.5); return smax(smax(VANGI(z, y), ut - x, 3.5), x - inn, 2.5) + h }

const hofud = skjal(), H = (n, ...r) => baeta(hofud, n, ...r)
H('vangakirtill', mykja(staersta(net(vanga, [-74, -72, -14], [-32, -2, 50], 0.7)), 3), 16000)
H('tyggjavodvi', mykja(net(tyggja, [-68, -72, 14], [-40, 0, 58], 0.6), 3), 8000)
H('kjalkakirtill', bp('FJ2768', 2)); H('tungudalskirtill', bp('FJ2767', 2)); H('kjalkakirtillv', bp('FJ2766', 2)); H('tungudalskirtillv', bp('FJ2765', 2))
H('tarakirtill', bp('FJ1350', 1), 5000); H('tarapiplur', bp('FJ1349', 1)); H('tarapoki', bp('FJ1360', 1)); H('taragangur', bp('FJ1353', 1))
H('tunga', bp('FJ2761', 2)); H('nefskel', bp('FJ3369', 1))
H('kupa', samein(...['FJ3199', 'FJ3200', 'FJ3265', 'FJ3269', 'FJ3272', 'FJ3273', 'FJ3274', 'FJ3281', 'FJ3287', 'FJ3309', 'FJ3371', 'FJ3375', 'FJ3378', 'FJ3379', 'FJ3380', 'FJ3386', 'FJ3392', 'FJ3394', 'FJ3395'].map((k) => bp(k))), 60000, 0.01)
const tenn = (a, b) => samein(...Array.from({ length: b - a + 1 }, (_, i) => bp(`FJ${a + i}`)))
H('kjalki', bp('FJ3289', 1), 12000); H('tennurnedri', samein(tenn(1254, 1260), tenn(1268, 1274)), 14000); H('tennurefri', samein(tenn(1261, 1267), tenn(1275, 1281)), 14000)
const io = new NodeIO(), skrifa = async (n, d) => { await io.write(`likon/${n}.glb`, d); console.log(n, (fs.statSync(`likon/${n}.glb`).size / 1e6).toFixed(2), 'MB') }
await skrifa('utkirtlar', hofud[0])

/* ---------- Brjóstið ---------- */
/** Skorið í miðju, helmingurinn x > 0 er eftir. y vísar upp og z fram, z = 0 er við djúpfelluna yfir brjóstvöðvanum. */
const VARTA = [0, -9, 58], halli = (y, z) => y + 0.0042 * z * z
const kula = (x, y, z) => { const Y = halli(y, z) + 1, ry = Y > 0 ? 74 : 56, q = Math.hypot(x / 64, Y / ry, z / 53), g = Math.hypot(x / 64 ** 2, Y / ry ** 2, z / 53 ** 2); return q < 1e-3 ? -50 : (q * (q - 1)) / g }
const varta = pipa([[0, -11, 44, 6], [0, -10.5, 53, 5.2], [0, -9.5, 59, 4.6]]), ytra = saman(22, (x, y, z) => z - 1, kula), brjost = saman(3, ytra, varta)
const skurd = (f) => (x, y, z) => Math.max(f(x, y, z), -x, x - 66, Math.abs(y) - 92), w = (x, y, z, k, s) => s * (haus(x * k, y * k, z * k) - 0.5)
const b0 = skjal(), B = (n, f, lo, hi, s, m, u = 2) => baeta(b0, n, mykja(net(skurd(f), lo, hi, s), u), m, 0.01), A = [-1.5, -94, -34], Z = [68, 94, 66]
B('hud', (x, y, z) => { const d = brjost(x, y, z); return Math.max(d, -1.9 - d, -z - 0.5) }, A, Z, 0.8, 26000)
B('fita', (x, y, z) => { const d = brjost(x, y, z); return Math.max(d + 1.9, 1.1 - z, -(varta(x, y, z) - 0.4)) }, A, Z, 0.9, 22000)
B('voertuvefur', (x, y, z) => Math.max(varta(x, y, z) - 0.4, brjost(x, y, z) + 1.9, 47 - z), [-1.5, -20, 44], [12, 2, 64], 0.4, 2500)
B('brjostvodvi', (x, y, z) => Math.max(z + 0.4 + w(x, y, z, 0.12, 1), -9 - z + 5 * threp(-45, -80, y), 0.25 * Math.sin((y + x * 0.55) * 1.4) + z), A, Z, 0.8, 9000)
const RIF = [-82, -53, -24, 5, 34, 63, 88], rif = saman(0, ...RIF.map((r) => (x, y, z) => { const Y = y - r + 0.12 * x, d = Math.hypot(Y / 7, (z + 17) / 4.6); return (d - 1) * 4.6 }))
B('rif', rif, A, Z, 0.7, 12000); B('millirif', (x, y, z) => Math.max(Math.abs(z + 17) - 3.6 + w(x, y, z, 0.2, 1), 0.5 - rif(x, y, z), 0.2 * Math.sin((y - x) * 1.3) - 0.2), A, Z, 0.8, 9000)
B('brjosthimna', (x, y, z) => Math.abs(z + 24) - 0.8, A, Z, 0.8, 2000)
await skrifa('brjost', b0[0])
