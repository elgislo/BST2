// Höfuðkúpa úr BodyParts3D í hlutum. uv geymir fjarlægð að næsta beini (sauma) og fjarlægð frá beinkjarna, svo litarinn geti sýnt hvernig beinin vaxa saman.
// Notkun: node scripts/build-stod-kupa.mjs <BodyParts3D-mappa>, svo node scripts/thjappa.mjs stod-kupa
import fs from 'node:fs'
import { Document, NodeIO } from '@gltf-transform/core'
import { einfalda, hopur, lesa } from './bp3d.mjs'
const O = [0, 1540, 80]
const beina = (...n) => lesa(hopur(...n))
const HVELF = {
  enni: beina('frontal bone'), hvirfilV: beina('left parietal bone'), hvirfilH: beina('right parietal bone'), hnakki: beina('occipital bone'), gagnV: beina('left temporal bone'), gagnH: beina('right temporal bone'), fleyg: beina('sphenoid bone'),
}
const ANNAD = { andlit: beina('left maxilla', 'right maxilla', 'zygomatic bone', 'nasal bone', 'lacrimal bone', 'palatine bone', 'inferior nasal concha', 'vomer', 'ethmoid'), kjalki: beina('mandible'), tennurU: beina('upper secondary incisor tooth', 'upper secondary canine tooth', 'upper secondary premolar tooth', 'upper secondary molar tooth'), tennurN: beina('lower secondary incisor tooth', 'lower secondary canine tooth', 'lower secondary premolar tooth', 'lower secondary molar tooth') }
const pkt = (g) => { const o = []; for (const v of new Set(g.idx)) o.push([g.pos[v * 3], g.pos[v * 3 + 1], g.pos[v * 3 + 2]]); return o }
const fj = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2])
const P = Object.fromEntries(Object.entries(HVELF).map(([n, g]) => [n, pkt(g)]))
// Net til að finna næsta punkt í öðrum beinum hratt.
const H = 6, net = {}
for (const [n, L] of Object.entries(P)) { const m = new Map(); for (const p of L) { const k = p.map((v) => Math.floor(v / H)).join(); if (!m.has(k)) m.set(k, []); m.get(k).push(p) } net[n] = m }
const naest = (n, p, max = 42) => { const c = p.map((v) => Math.floor(v / H)); let b = max; for (let r = 0; r <= Math.ceil(max / H) && (r - 1) * H < b; r++) for (let x = -r; x <= r; x++) for (let y = -r; y <= r; y++) for (let z = -r; z <= r; z++) { if (Math.max(Math.abs(x), Math.abs(y), Math.abs(z)) !== r) continue; for (const q of net[n].get(`${c[0] + x},${c[1] + y},${c[2] + z}`) ?? []) { const d = fj(p, q); if (d < b) b = d } } return b }
// Höfuðmót: staðurinn þar sem þrjú bein mætast.
const mot = (a, b, c, sia = () => true) => { let best = 9e9, s = null; for (const p of P[a]) { if (!sia(p)) continue; const d = naest(b, p, 20) + naest(c, p, 20); if (d < best) { best = d; s = p } } return s }
const M = { framan: mot('enni', 'hvirfilV', 'hvirfilH'), aftan: mot('hnakki', 'hvirfilV', 'hvirfilH'), fleygV: mot('hvirfilV', 'enni', 'fleyg'), fleygH: mot('hvirfilH', 'enni', 'fleyg'), asterV: mot('hvirfilV', 'hnakki', 'gagnV'), asterH: mot('hvirfilH', 'hnakki', 'gagnH') }
// Kjarnar þar sem beinið byrjar að myndast.
const kjarnar = { enni: [[24, 1572, 168], [-24, 1572, 168]], hvirfilV: [[70, 1588, 48]], hvirfilH: [[-70, 1588, 48]], hnakki: [[0, 1530, -10]], gagnV: [[66, 1515, 82]], gagnH: [[-66, 1515, 82]], fleyg: [[0, 1510, 118]] }
const ut = { ...HVELF, ...ANNAD }, doc = new Document(), buf = doc.createBuffer(), scene = doc.createScene()
const FJ = { enni: 15000, hvirfilV: 9000, hvirfilH: 9000, hnakki: 9000, gagnV: 4000, gagnH: 4000, fleyg: 5000, andlit: 20000, kjalki: 5500, tennurU: 5000, tennurN: 5000 }
for (const [n, g0] of Object.entries(ut)) {
  const g = einfalda(g0, FJ[n]), map = new Map(), pos = [], uv = [], idx = new Uint32Array(g.idx.length)
  g.idx.forEach((v, i) => { if (!map.has(v)) { map.set(v, pos.length / 3); const p = [g.pos[v * 3], g.pos[v * 3 + 1], g.pos[v * 3 + 2]]; pos.push(...p.map((x, k) => (x - O[k]) / 100))
    if (kjarnar[n]) { let d = 42; for (const m of Object.keys(HVELF)) if (m !== n) d = Math.min(d, naest(m, p)); if (n === 'enni' && p[1] > 1528) d = Math.min(d, Math.abs(p[0])); const c = Math.min(...kjarnar[n].map((k) => fj(k, p))); uv.push(d / 42, Math.min(1, c / 120)) } else uv.push(1, 0) } idx[i] = map.get(v) })
  const nor = new Float32Array(pos.length); for (let i = 0; i < idx.length; i += 3) { const [a, b, c] = [idx[i] * 3, idx[i + 1] * 3, idx[i + 2] * 3], u = [0, 1, 2].map((k) => pos[b + k] - pos[a + k]), v = [0, 1, 2].map((k) => pos[c + k] - pos[a + k]), x = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]; for (const q of [a, b, c]) for (let k = 0; k < 3; k++) nor[q + k] += x[k] }
  for (let i = 0; i < nor.length; i += 3) { const l = Math.hypot(nor[i], nor[i + 1], nor[i + 2]) || 1; for (let k = 0; k < 3; k++) nor[i + k] /= l }
  const acc = (t, a) => doc.createAccessor().setType(t).setArray(a).setBuffer(buf)
  scene.addChild(doc.createNode(n).setMesh(doc.createMesh(n).addPrimitive(doc.createPrimitive().setAttribute('POSITION', acc('VEC3', new Float32Array(pos))).setAttribute('NORMAL', acc('VEC3', nor)).setAttribute('TEXCOORD_0', acc('VEC2', new Float32Array(uv))).setIndices(acc('SCALAR', new Uint32Array(idx))))))
  console.log(n, idx.length / 3)
}
doc.getRoot().getAsset().copyright = 'BodyParts3D, © The Database Center for Life Science licensed under CC Attribution 4.0 International (einfaldað og aukið)'
await new NodeIO().write('likon/stod-kupa.glb', doc)
const h = (p) => p.map((v, k) => +((v - O[k]) / 100).toFixed(3))
fs.writeFileSync('src/stodkerfi/beinvoxtur/hofudmot.json', JSON.stringify(Object.fromEntries(Object.entries(M).map(([n, p]) => [n, h(p)]))))
console.log(fs.readFileSync('src/stodkerfi/beinvoxtur/hofudmot.json', 'utf8'))
