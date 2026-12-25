// Vinstri armur úr BodyParts3D með olnbogaásinn í núllpunkti og eftir x. Vöðvarnir eru stakir svo kóðinn geti stytt þá.
// Notkun: node scripts/build-stod-armur.mjs <BodyParts3D-mappa>, svo node scripts/thjappa.mjs stod-armur
import * as THREE from 'three'
import { einfalda, hopur, lesa, skrifa } from './bp3d.mjs'
const V = (x, y, z) => new THREE.Vector3(x, y, z)
const punktar = (g) => { const o = []; for (let i = 0; i < g.pos.length; i += 3) o.push(V(g.pos[i], g.pos[i + 1], g.pos[i + 2])); return o }
const midja = (p) => p.reduce((a, b) => a.add(b), V(0, 0, 0)).multiplyScalar(1 / p.length)
const up = punktar(lesa(hopur('left humerus'))), nedst = Math.min(...up.map((p) => p.y))
// Ásinn liggur um hnúfurnar tvær rétt ofan við liðflötinn.
const nedri = up.filter((p) => p.y < nedst + 26), hl = nedri.reduce((a, b) => (b.x > a.x ? b : a)), mi = nedri.reduce((a, b) => (b.x < a.x ? b : a))
const lidflotur = midja(up.filter((p) => p.y < nedst + 12)), as = hl.clone().sub(mi).normalize()
const O = V(lidflotur.x, nedst + 11, lidflotur.z + 1), haus = midja(up.filter((p) => p.y > Math.max(...up.map((q) => q.y)) - 30))
// Snúið þannig að upphandleggurinn sé lóðréttur og ásinn á x.
const y = haus.clone().sub(O).normalize(), x = as.clone().addScaledVector(y, -as.dot(y)).normalize(), z = x.clone().cross(y)
const M = new THREE.Matrix4().makeBasis(x, y, z).transpose().multiply(new THREE.Matrix4().makeTranslation(-O.x, -O.y, -O.z))
const snua = (g) => { const p = new Float32Array(g.pos.length), v = V(0, 0, 0); for (let i = 0; i < p.length; i += 3) { v.fromArray(g.pos, i).applyMatrix4(M); v.toArray(p, i) } return { pos: p, idx: g.idx } }
const K = {
  herdablad: [['left scapula'], 5000], vidbein: [['left clavicle'], 1600], upparmsbein: [['left humerus'], 5000], oln: [['left ulna'], 3600], sveif: [['left radius'], 3600],
  hond: [['left hand', ...['scaphoid', 'lunate', 'triquetral', 'pisiform', 'trapezium', 'trapezoid', 'capitate', 'hamate'].map((n) => 'left ' + n)], 12000],
  langi: [['long head of left biceps brachii'], 5000], stutti: [['short head of left biceps brachii'], 4500], undir: [['left brachialis'], 4500],
  thri_langi: [['long head of left triceps brachii'], 4500], thri_ytri: [['lateral head of left triceps brachii'], 4500], thri_innri: [['medial head of left triceps brachii'], 4500],
  sveifarvodvi: [['left brachioradialis'], 3500], axlarvodvi: [['clavicular part of left deltoid', 'acromial part of left deltoid', 'spinal part of left deltoid'], 6000],
}
const ut = {}
for (const [n, [h, t]] of Object.entries(K)) ut[n] = einfalda(snua(lesa(hopur(...h))), t)
await skrifa(ut, [0, 0, 0], 'likon/stod-armur.glb')
const sv = punktar(ut.sveif), pr = (n, p) => console.log(n, p.toArray().map((v) => (v / 100).toFixed(3)).join(', '))
for (const n of ['langi', 'stutti', 'undir', 'thri_langi', 'thri_ytri', 'thri_innri', 'sveifarvodvi']) { const p = punktar(ut[n]), a = Math.max(...p.map((q) => q.y)), b = Math.min(...p.map((q) => q.y)); pr(n + ' efst', midja(p.filter((q) => q.y > a - 6))); pr(n + ' neðst', midja(p.filter((q) => q.y < b + 6))) }
pr('ulnliður', midja(sv.filter((q) => q.y < Math.min(...sv.map((r) => r.y)) + 8))); pr('hönd', midja(punktar(ut.hond))); pr('ás út', hl.clone().applyMatrix4(M)); pr('ás inn', mi.clone().applyMatrix4(M))
