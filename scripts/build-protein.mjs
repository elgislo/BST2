// Reiknar slétt yfirborð próteina úr atómhnitum í Protein Data Bank og skrifar public/models/protein.glb og src/data/hvarfstodvar.json.
// Notkun: node scripts/build-protein.mjs <mappa með 1PSN.pdb, 1HNY.pdb, 1TRN.pdb, 1LPB.pdb, 1IGT.pdb frá files.rcsb.org>
import fs from 'node:fs'
import path from 'node:path'
import * as THREE from 'three'
import { edgeTable, triTable } from 'three/examples/jsm/objects/MarchingCubes.js'
import { Document, NodeIO } from '@gltf-transform/core'
import { MeshoptSimplifier } from 'meshoptimizer'

const src = process.argv[2]
if (!src) throw new Error('Vantar slóð á PDB-möppu')
// stod: hvarfamínósýrur í hvarfstöð. Mótefnið er sýnt í heilu lagi.
const P = {
  pepsin: { f: '1PSN', k: 'A', stod: [32, 215] }, amylasi: { f: '1HNY', k: 'A', stod: [197, 233, 300] },
  trypsin: { f: '1TRN', k: 'A', stod: [57, 102, 195] }, lipasi: { f: '1LPB', k: 'B', stod: [152, 176, 263] },
  motefni: { f: '1IGT', k: 'ABCD', stod: null },
}
const SKALI = 1 / 17 // 1 eining = 17 Å
const STEFNA = new THREE.Vector3(0.82, 0.22, 0.53).normalize()
const doc = new Document(), buf = doc.createBuffer(), scene = doc.createScene(), ut = {}
await MeshoptSimplifier.ready
for (const [nafn, { f, k, stod }] of Object.entries(P)) {
  const atom = fs.readFileSync(path.join(src, f + '.pdb'), 'utf8').split('\n').filter((l) => l.startsWith('ATOM') && k.includes(l[21]) && l[76 + 1] !== 'H' && ' A'.includes(l[16]))
    .map((l) => ({ n: +l.slice(22, 26), a: l.slice(12, 16).trim(), k: l[21], v: new THREE.Vector3(+l.slice(30, 38), +l.slice(38, 46), +l.slice(46, 54)) }))
  const mid = atom.reduce((s, a) => s.add(a.v), new THREE.Vector3()).divideScalar(atom.length)
  atom.forEach((a) => a.v.sub(mid))
  let site = null
  if (stod) {
    const s = atom.filter((a) => stod.includes(a.n) && !['N', 'C', 'O', 'CA'].includes(a.a))
    if (!s.length) throw new Error('Hvarfstöð fannst ekki: ' + nafn)
    site = s.reduce((x, a) => x.add(a.v), new THREE.Vector3()).divideScalar(s.length)
  }
  // Stefna út úr hvarfstöðinni: sú leið þar sem fæst atóm eru fyrir.
  let snu = new THREE.Quaternion()
  if (site) {
    let best = null, bs = 1e9
    for (let i = 0; i < 800; i++) {
      const y = 1 - (2 * i + 1) / 800, r = Math.sqrt(1 - y * y), p = i * 2.39996, d = new THREE.Vector3(r * Math.cos(p), y, r * Math.sin(p))
      let c = 0
      for (const a of atom) { const w = a.v.clone().sub(site), t = w.dot(d); if (t > 1 && w.lengthSq() - t * t < 30) c += 1 / (1 + t * 0.05) }
      if (c < bs) { bs = c; best = d }
    }
    snu.setFromUnitVectors(best, STEFNA)
  } else {
    // Y-lögunin snýr að áhorfanda: minnsta dreifing eftir z.
    const m = [0, 0, 0, 0, 0, 0]; for (const { v } of atom) { m[0] += v.x * v.x; m[1] += v.x * v.y; m[2] += v.x * v.z; m[3] += v.y * v.y; m[4] += v.y * v.z; m[5] += v.z * v.z }
    let best = null, bs = 1e18
    for (let i = 0; i < 2000; i++) { const y = 1 - (2 * i + 1) / 2000, r = Math.sqrt(1 - y * y), p = i * 2.39996, x = r * Math.cos(p), z = r * Math.sin(p), q = m[0] * x * x + 2 * m[1] * x * y + 2 * m[2] * x * z + m[3] * y * y + 2 * m[4] * y * z + m[5] * z * z; if (q < bs) { bs = q; best = new THREE.Vector3(x, y, z) } }
    snu.setFromUnitVectors(best, new THREE.Vector3(0, 0, 1))
    const fc = atom.filter((a) => a.n > 340).reduce((s, a) => s.add(a.v), new THREE.Vector3()).applyQuaternion(snu)
    snu.premultiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), -Math.PI / 2 - Math.atan2(fc.y, fc.x)))
  }
  atom.forEach((a) => a.v.applyQuaternion(snu)); site?.applyQuaternion(snu)
  const h = stod ? 1.15 : 1.7, sig = stod ? 1.75 : 2.3, R = sig * 2.6, min = new THREE.Vector3(1e9, 1e9, 1e9), max = min.clone().negate()
  atom.forEach((a) => { min.min(a.v); max.max(a.v) }); min.subScalar(R + 2); max.addScalar(R + 2)
  const n = max.clone().sub(min).divideScalar(h).ceil(), nx = n.x + 1, ny = n.y + 1, nz = n.z + 1, D = new Float32Array(nx * ny * nz), I = (x, y, z) => x + nx * (y + ny * z)
  for (const { v } of atom) {
    const p = v.clone().sub(min).divideScalar(h), r = Math.ceil(R / h)
    for (let z = Math.floor(p.z) - r; z <= p.z + r; z++) for (let y = Math.floor(p.y) - r; y <= p.y + r; y++) for (let x = Math.floor(p.x) - r; x <= p.x + r; x++) D[I(x, y, z)] += Math.exp(-(((x - p.x) ** 2 + (y - p.y) ** 2 + (z - p.z) ** 2) * h * h) / (2 * sig * sig))
  }
  const iso = 0.95, pos = [], idx = [], kort = new Map(), H = [[0, 0, 0], [1, 0, 0], [0, 1, 0], [1, 1, 0], [0, 0, 1], [1, 0, 1], [0, 1, 1], [1, 1, 1]]
  // Hornaröðun töflunnar í three: 0=q, 1=q+1, 2=q+y, 3=q+1+y, 4..7 = +z; brúnir í sömu röð og þar.
  const E = [[0, 1], [1, 3], [2, 3], [0, 2], [4, 5], [5, 7], [6, 7], [4, 6], [0, 4], [1, 5], [3, 7], [2, 6]], BIT = [1, 2, 8, 4, 16, 32, 128, 64]
  for (let z = 0; z < nz - 1; z++) for (let y = 0; y < ny - 1; y++) for (let x = 0; x < nx - 1; x++) {
    const g = H.map(([a, b, c]) => D[I(x + a, y + b, z + c)]); let t = 0; g.forEach((v, i) => { if (v < iso) t |= BIT[i] })
    if (!edgeTable[t]) continue
    const e = E.map(([a, b], i) => {
      if (!(edgeTable[t] & (1 << i))) return -1
      const A = H[a], B = H[b], ia = I(x + A[0], y + A[1], z + A[2]), ib = I(x + B[0], y + B[1], z + B[2]), lyk = Math.min(ia, ib) * D.length + Math.max(ia, ib)
      if (kort.has(lyk)) return kort.get(lyk)
      const u = (iso - g[a]) / (g[b] - g[a] || 1e-9), v = [0, 1, 2].map((q) => ([x, y, z][q] + A[q] + (B[q] - A[q]) * u) * h + [min.x, min.y, min.z][q]); pos.push(...v); kort.set(lyk, pos.length / 3 - 1); return pos.length / 3 - 1
    })
    for (let q = t * 16; triTable[q] !== -1; q += 3) idx.push(e[triTable[q]], e[triTable[q + 1]], e[triTable[q + 2]])
  }
  const mark = (stod ? 15000 : 16000) * 3, [ein] = MeshoptSimplifier.simplify(new Uint32Array(idx), new Float32Array(pos), 3, mark, 0.03), nytt = new Map(), p2 = [], i2 = []
  for (const i of ein) { if (!nytt.has(i)) { nytt.set(i, p2.length / 3); p2.push(pos[i * 3] * SKALI, pos[i * 3 + 1] * SKALI, pos[i * 3 + 2] * SKALI) } i2.push(nytt.get(i)) }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(p2, 3)); geo.setIndex(i2)
  let rum = 0; for (let i = 0; i < i2.length; i += 3) { const [a, b, c] = [0, 1, 2].map((q) => new THREE.Vector3().fromArray(p2, i2[i + q] * 3)); rum += a.dot(b.cross(c)) } if (rum < 0) { for (let i = 0; i < i2.length; i += 3) [i2[i], i2[i + 1]] = [i2[i + 1], i2[i]]; geo.setIndex(i2) }
  geo.computeVertexNormals()
  const acc = (t, a) => doc.createAccessor().setType(t).setArray(a).setBuffer(buf)
  const pr = doc.createPrimitive().setAttribute('POSITION', acc('VEC3', new Float32Array(p2))).setAttribute('NORMAL', acc('VEC3', new Float32Array(geo.attributes.normal.array))).setIndices(acc('SCALAR', p2.length / 3 < 65536 ? new Uint16Array(i2) : new Uint32Array(i2)))
  scene.addChild(doc.createNode(nafn).setMesh(doc.createMesh(nafn).addPrimitive(pr)))
  if (site) {
    // Op vasans: síðasti staður á leiðinni út þar sem þéttnin er yfir mörkum, annars stöðin sjálf.
    const d = (v) => { const p = v.clone().sub(min).divideScalar(h).round(); return D[I(p.x, p.y, p.z)] ?? 0 }
    let op = 0; for (let t = 0; t < 40; t += 0.5) { const v = site.clone().addScaledVector(STEFNA, t); const p = v.clone().sub(min).divideScalar(h); if (p.x < 1 || p.y < 1 || p.z < 1 || p.x > nx - 2 || p.y > ny - 2 || p.z > nz - 2) break; if (d(v) > iso) op = t }
    ut[nafn] = { stod: site.clone().multiplyScalar(SKALI).toArray().map((x) => +x.toFixed(3)), op: +(op * SKALI).toFixed(3) }
  }
  else {
    // Bindistaðir: miðja lykkjanna (CDR) á endum armanna. Stofn: þungu keðjurnar aftan við löm.
    const mid = (a) => a.reduce((x, q) => x.add(q.v), new THREE.Vector3()).divideScalar(a.length).multiplyScalar(SKALI).toArray().map((x) => +x.toFixed(3))
    const armur = (l, h) => mid(atom.filter((a) => (a.k === l && [50, 91, 93].includes(a.n)) || (a.k === h && [33, 52, 99].includes(a.n))))
    ut[nafn] = { endar: [armur('A', 'B'), armur('C', 'D')].sort((a, b) => a[0] - b[0]), fc: mid(atom.filter((a) => a.n > 250)) }
  }
  console.log(nafn, atom.length, 'atóm', i2.length / 3, 'þríhyrningar', site ? ut[nafn] : '')
}
fs.writeFileSync('src/data/hvarfstodvar.json', JSON.stringify({ stefna: STEFNA.toArray().map((x) => +x.toFixed(4)), ...ut }))
await new NodeIO().write('public/models/protein.glb', doc)
console.log((fs.statSync('public/models/protein.glb').size / 1e6).toFixed(2), 'MB')
