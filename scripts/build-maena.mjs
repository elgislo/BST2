// Hryggurinn utan um mænuna. Hryggjarliðir, þófar og spjaldbein eru úr BodyParts3D (CC BY 4.0), einfaldaðir og í hnitum likami.glb.
// Safnið á enga mænu. Hún er reiknuð í src/maena/likan.ts eftir mænuganginum sem er mældur hér.
// node scripts/build-maena.mjs <mappa með isa/ og po/>  ->  likon/hryggjarsula.glb og src/maena/gongin.json
import fs from 'node:fs'
import { Document, NodeIO } from '@gltf-transform/core'
import { MeshoptSimplifier } from 'meshoptimizer'
import { vigrar } from './form.mjs'
await MeshoptSimplifier.ready
const BP = process.argv[2], d = new Document(), b = d.createBuffer(), s = d.createScene()
d.getRoot().getAsset().copyright = 'BodyParts3D, © The Database Center for Life Science licensed under CC Attribution 4.0 International (breytt)'
const H = {}
for (const f of ['isa', 'partof']) for (const l of fs.readFileSync(`${BP}/${f}_element_parts.txt`, 'utf8').split('\n')) { const a = l.trim().split('\t'); if (a.length === 3) (H[a[1]] ??= new Set()).add(a[2]) }
function bp(skra) {
  const f = ['isa/isa_BP3D_4.0_obj_99', 'po/partof_BP3D_4.0_obj_99'].map((x) => `${BP}/${x}/${skra}.obj`).find((x) => fs.existsSync(x)), P = [], m = new Map(), k = [], T = []
  for (const l of fs.readFileSync(f, 'utf8').split('\n')) {
    if (l.startsWith('v ')) { const [x, y, z] = l.trim().split(/\s+/).slice(1).map(Number), q = [x, y, z].map((v) => v.toFixed(2)).join(); if (!m.has(q)) { m.set(q, P.length / 3); P.push(x / 100, (z - 850) / 100, (-y - 90) / 100) } k.push(m.get(q)) }
    else if (l.startsWith('f ')) { const q = l.trim().split(/\s+/).slice(1).map((x) => k[parseInt(x) - 1]); for (let i = 1; i < q.length - 1; i++) if (q[0] !== q[i] && q[i] !== q[i + 1] && q[0] !== q[i + 1]) T.push(q[0], q[i], q[i + 1]) }
  }
  return { pos: new Float32Array(P), idx: new Uint32Array(T) }
}
const RAD = ['first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth', 'tenth', 'eleventh', 'twelfth']
const LIDIR = [...[3, 4, 5, 6, 7].map((n) => ['c' + n, `${RAD[n - 1]} cervical vertebra`]), ...RAD.map((r, i) => ['t' + (i + 1), `${r} thoracic vertebra`]), ...RAD.slice(0, 5).map((r, i) => ['l' + (i + 1), `${r} lumbar vertebra`])]
LIDIR.unshift(['c1', 'atlas'], ['c2', 'axis'])
const saml = (n) => { const q = H[n]; if (!q) { console.log('VANTAR', n, Object.keys(H).filter((x) => x.includes(n.split(' ')[0])).slice(0, 8)); return null } const P = [], T = []; for (const f of q) { const x = bp(f), o = P.length / 3; for (const v of x.pos) P.push(v); for (const v of x.idx) T.push(v + o) } return { pos: new Float32Array(P), idx: new Uint32Array(T) } }
function setja(nafn, { pos, idx }, mark) {
  const [i2] = MeshoptSimplifier.simplify(idx, pos, 3, Math.min(idx.length, mark * 3), 0.02), kort = new Map(), P = [], J = new Uint32Array(i2.length)
  i2.forEach((v, i) => { if (!kort.has(v)) { kort.set(v, P.length / 3); P.push(pos[v * 3], pos[v * 3 + 1], pos[v * 3 + 2]) } J[i] = kort.get(v) })
  const p = new Float32Array(P), acc = (t, a) => d.createAccessor().setType(t).setArray(a).setBuffer(b)
  s.addChild(d.createNode(nafn).setMesh(d.createMesh(nafn).addPrimitive(d.createPrimitive().setAttribute('POSITION', acc('VEC3', p)).setAttribute('NORMAL', acc('VEC3', vigrar(p, J))).setIndices(acc('SCALAR', p.length / 3 < 65536 ? new Uint16Array(J) : J)))))
}
const GONG = {}
for (const [id, n] of LIDIR) {
  const g = saml(n); if (!g) continue
  setja(id, g, 2600)
  // Mænugangurinn: í láréttri sneið er hann stærsti hringurinn utan beins sem er lokaður af beini allan hringinn.
  const { pos, idx } = g; let lo = [1e9, 1e9, 1e9], hi = lo.map((x) => -x); for (let i = 0; i < pos.length; i += 3) for (let k = 0; k < 3; k++) { lo[k] = Math.min(lo[k], pos[i + k]); hi[k] = Math.max(hi[k], pos[i + k]) }
  const fundid = []
  for (let y = lo[1] + 0.02; y < hi[1]; y += 0.015) {
    const S = []; for (let i = 0; i < idx.length; i += 3) { const u = []; for (let k = 0; k < 3; k++) { const a = idx[i + k] * 3, c = idx[i + (k + 1) % 3] * 3, A = pos[a + 1] - y - 1e-5, C = pos[c + 1] - y - 1e-5; if (A < 0 !== C < 0) { const t = A / (A - C); u.push([pos[a] + (pos[c] - pos[a]) * t, pos[a + 2] + (pos[c + 2] - pos[a + 2]) * t]) } } if (u.length === 2) S.push(u) }
    let m = null; for (let z = lo[2] + 0.1; z < hi[2]; z += 0.01) { const sk = (dx, dz) => { let n = 0, t0 = 9; for (const [p, q] of S) { const ex = q[0] - p[0], ez = q[1] - p[1], D = dx * ez - dz * ex; if (Math.abs(D) < 1e-12) continue; const t = (p[0] * ez - (p[1] - z) * ex) / D, v = (p[0] * dz - (p[1] - z) * dx) / D; if (t > 0 && v >= 0 && v < 1) { n++; t0 = Math.min(t0, t) } } return [n, t0] }
      let min = 9, lok = true; for (let k = 0; k < 24 && lok; k++) { const [n, t] = sk(Math.cos(k * 0.2618 + 0.013), Math.sin(k * 0.2618 + 0.013)); if (!n || n % 2) lok = false; else min = Math.min(min, t) } if (lok && min > 0.03 && (!m || min > m[2])) m = [y, z, min] }
    if (m) fundid.push(m) }
  const nf = fundid.length || 1, yb = fundid.reduce((u, q) => u + q[0], 0) / nf, best = [fundid.reduce((u, q) => u + q[2], 0) / nf, fundid.reduce((u, q) => u + q[1], 0) / nf]
  GONG[id] = { y: +yb.toFixed(3), z: +best[1].toFixed(3), d: +best[0].toFixed(3), lo: lo.map((x) => +x.toFixed(2)), hi: hi.map((x) => +x.toFixed(2)) }
}
const sp = saml('sacrum'); setja('spjald', sp, 5000)
const th = saml('intervertebral disk'); setja('thofar', th, 9000)
console.table(Object.fromEntries(Object.entries(GONG).map(([k, v]) => [k, { y: v.y, z: v.z, d: v.d, lo: v.lo.join(), hi: v.hi.join() }])))
// Spjaldbeinið: aftan og framan við miðlínu í nokkrum hæðum
{ const { pos, idx } = sp, S = []; for (let i = 0; i < idx.length; i += 3) for (let k = 0; k < 3; k++) { const a = idx[i + k] * 3, c = idx[i + (k + 1) % 3] * 3, xa = pos[a], xc = pos[c]; if (xa < 0 !== xc < 0) { const t = xa / (xa - xc); S.push([pos[a + 1] + (pos[c + 1] - pos[a + 1]) * t, pos[a + 2] + (pos[c + 2] - pos[a + 2]) * t]) } }
  for (let y = 0.75; y > -0.7; y -= 0.12) { const z = [...new Set(S.filter((q) => Math.abs(q[0] - y) < 0.03).map((q) => q[1].toFixed(2)))].sort(); console.log(y.toFixed(2), z.join(' ')) } }
fs.mkdirSync('src/maena', { recursive: true }); fs.writeFileSync('src/maena/gongin.json', JSON.stringify(Object.fromEntries(Object.entries(GONG).map(([k, v]) => [k, [v.y, v.z, v.d]]))))
await new NodeIO().write('likon/hryggjarsula.glb', d); console.log((fs.statSync('likon/hryggjarsula.glb').size / 1e6).toFixed(2), 'MB')
