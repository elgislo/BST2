// Sameiginlegt fyrir líkön stoðkerfisins: les BodyParts3D (CC BY 4.0) eftir FMA-heitum, einfaldar og skrifar GLB.
import fs from 'node:fs'
import path from 'node:path'
import { Document, NodeIO } from '@gltf-transform/core'
import { MeshoptSimplifier } from 'meshoptimizer'

await MeshoptSimplifier.ready
export const src = process.argv[2]
if (!src) throw new Error('Vantar slóð á BodyParts3D-möppu')
const dirs = ['isa/isa_BP3D_4.0_obj_99', 'po/partof_BP3D_4.0_obj_99'].map((d) => path.join(src, d))
const find = (id) => dirs.map((d) => path.join(d, id + '.obj')).find((f) => fs.existsSync(f))
const hopar = new Map()
for (const f of ['isa_element_parts.txt', 'partof_element_parts.txt'])
  for (const l of fs.readFileSync(path.join(src, f), 'utf8').split('\n')) {
    const [, n, id] = l.trim().split('\t')
    if (id && find(id)) hopar.set(n, (hopar.get(n) ?? new Set()).add(id))
  }
export const hopur = (...n) => [...new Set(n.flatMap((x) => { const h = hopar.has(x) ? [x] : ['left ' + x, 'right ' + x]; for (const y of h) if (!hopar.has(y)) throw new Error('Hópur vantar: ' + y); return h.flatMap((y) => [...hopar.get(y)]) }))]
export const an = (a, ...b) => a.filter((x) => !b.flat().includes(x))
export const baedi = (...n) => hopur(...n.flatMap((x) => [`left ${x}`, `right ${x}`]))

/** Hnit í mm: y upp, framhlið í +z, vinstri hlið líkamans í +x. */
export function lesa(ids) {
  const pos = [], idx = []
  for (const id of ids) {
    const seen = new Map(), map = []
    for (const l of fs.readFileSync(find(id), 'utf8').split('\n')) {
      if (l.startsWith('v ')) {
        const [x, y, z] = l.slice(2).trim().split(/\s+/).map(Number), k = `${x}|${y}|${z}`
        if (!seen.has(k)) { seen.set(k, pos.length / 3); pos.push(x, z, -y) }
        map.push(seen.get(k))
      } else if (l.startsWith('f ')) {
        const v = l.slice(2).trim().split(/\s+/).map((s) => map[parseInt(s) - 1])
        for (let i = 1; i < v.length - 1; i++) if (v[0] !== v[i] && v[i] !== v[i + 1] && v[0] !== v[i + 1]) idx.push(v[0], v[i], v[i + 1])
      }
    }
  }
  return { pos: new Float32Array(pos), idx: new Uint32Array(idx) }
}
export const saman = (...g) => {
  const pos = [], idx = []
  for (const x of g) { const n = pos.length / 3; for (const v of x.pos) pos.push(v); for (const v of x.idx) idx.push(v + n) }
  return { pos: new Float32Array(pos), idx: new Uint32Array(idx) }
}
export function einfalda({ pos, idx }, thri, villa = 0.03) {
  if (idx.length <= thri * 3) return { pos, idx }
  return { pos, idx: MeshoptSimplifier.simplify(idx, pos, 3, thri * 3, villa)[0] }
}
function thverar(pos, idx) {
  const n = new Float32Array(pos.length)
  for (let i = 0; i < idx.length; i += 3) {
    const [a, b, c] = [idx[i] * 3, idx[i + 1] * 3, idx[i + 2] * 3]
    const u = [0, 1, 2].map((k) => pos[b + k] - pos[a + k]), v = [0, 1, 2].map((k) => pos[c + k] - pos[a + k])
    const x = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]
    for (const p of [a, b, c]) for (let k = 0; k < 3; k++) n[p + k] += x[k]
  }
  for (let i = 0; i < n.length; i += 3) { const l = Math.hypot(n[i], n[i + 1], n[i + 2]) || 1; n[i] /= l; n[i + 1] /= l; n[i + 2] /= l }
  return n
}
/** hlutar: nafn -> { pos, idx } í mm. Eining líkansins er 100 mm. */
export async function skrifa(hlutar, midja, ut) {
  const doc = new Document(), buf = doc.createBuffer(), scene = doc.createScene(), upp = {}
  doc.getRoot().getAsset().copyright = 'BodyParts3D, © The Database Center for Life Science licensed under CC Attribution 4.0 International (einfaldað og aukið)'
  for (const [nafn, { pos, idx }] of Object.entries(hlutar)) {
    const remap = new Map(), p2 = [], i2 = new Uint32Array(idx.length)
    idx.forEach((v, i) => { if (!remap.has(v)) { remap.set(v, p2.length / 3); p2.push(...[0, 1, 2].map((k) => (pos[v * 3 + k] - midja[k]) / 100)) } i2[i] = remap.get(v) })
    const P = new Float32Array(p2), acc = (t, a) => doc.createAccessor().setType(t).setArray(a).setBuffer(buf)
    const prim = doc.createPrimitive().setAttribute('POSITION', acc('VEC3', P)).setAttribute('NORMAL', acc('VEC3', thverar(P, i2))).setIndices(acc('SCALAR', P.length / 3 < 65536 ? new Uint16Array(i2) : i2))
    scene.addChild(doc.createNode(nafn).setMesh(doc.createMesh(nafn).addPrimitive(prim)))
    const mn = [9e9, 9e9, 9e9], mx = [-9e9, -9e9, -9e9]; P.forEach((v, i) => { mn[i % 3] = Math.min(mn[i % 3], v); mx[i % 3] = Math.max(mx[i % 3], v) })
    upp[nafn] = `${idx.length / 3} þríh. miðja ${mn.map((m, k) => ((m + mx[k]) / 2).toFixed(2))} stærð ${mn.map((m, k) => (mx[k] - m).toFixed(2))}`
  }
  await new NodeIO().write(ut, doc)
  console.log(ut, (fs.statSync(ut).size / 1e6).toFixed(2), 'MB'); console.log(upp)
}
/** Loop-skipting: gróf net verða mjúk eins og bein. */
export function mykja({ pos, idx }) {
  const n = pos.length / 3, jadar = new Map(), nag = Array.from({ length: n }, () => new Set()), k = (a, b) => (a < b ? a * n + b : b * n + a), p = Array.from(pos), P = (i, j) => pos[i * 3 + j]
  for (let i = 0; i < idx.length; i += 3) for (let e = 0; e < 3; e++) { const a = idx[i + e], b = idx[i + (e + 1) % 3], c = idx[i + (e + 2) % 3]; nag[a].add(b); nag[b].add(a); const q = k(a, b); if (!jadar.has(q)) jadar.set(q, { a, b, c: [] }); jadar.get(q).c.push(c) }
  for (const e of jadar.values()) { e.i = p.length / 3; for (let j = 0; j < 3; j++) p.push(e.c.length === 2 ? 0.375 * (P(e.a, j) + P(e.b, j)) + 0.125 * (P(e.c[0], j) + P(e.c[1], j)) : 0.5 * (P(e.a, j) + P(e.b, j))) }
  for (let i = 0; i < n; i++) { const m = nag[i].size; if (m < 3) continue; const b = m === 3 ? 3 / 16 : 3 / (8 * m); for (let j = 0; j < 3; j++) { let t = 0; for (const q of nag[i]) t += P(q, j); p[i * 3 + j] = (1 - m * b) * P(i, j) + b * t } }
  const o = []; for (let i = 0; i < idx.length; i += 3) { const [a, b, c] = [idx[i], idx[i + 1], idx[i + 2]], x = jadar.get(k(a, b)).i, y = jadar.get(k(b, c)).i, z = jadar.get(k(c, a)).i; o.push(a, x, z, x, b, y, z, y, c, x, y, z) }
  return { pos: new Float32Array(p), idx: new Uint32Array(o) }
}
