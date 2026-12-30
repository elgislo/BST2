// BRÁÐABIRGÐA: nyrnahetta er reiknað í kóða og á að smíða í Blender síðar, í sömu hnitum og með sömu nöfnum.
// Nýrnahettan í þversniði, eigið líkan reiknað úr málunum hér að neðan. Hvert lag er sérstakur hlutur.
// node scripts/build-nyrnahetta.mjs  ->  likon/nyrnahetta.glb
import fs from 'node:fs'
import { Document, NodeIO } from '@gltf-transform/core'
import { MeshoptSimplifier } from 'meshoptimizer'
import { haus, mykja, net, pipa, vigrar } from './form.mjs'

await MeshoptSimplifier.ready
const d = new Document(), b = d.createBuffer(), s = d.createScene(); d.getRoot().getAsset().copyright = 'Líkaminn'
function baeta(nafn, { pos, idx }, mark) {
  if (idx.length > mark * 3) idx = MeshoptSimplifier.simplify(idx, pos, 3, mark * 3, 0.01)[0]
  const kort = new Map(), P = [], J = new Uint32Array(idx.length); idx.forEach((v, i) => { if (!kort.has(v)) { kort.set(v, P.length / 3); P.push(pos[v * 3], pos[v * 3 + 1], pos[v * 3 + 2]) } J[i] = kort.get(v) })
  const p = new Float32Array(P), acc = (t, a) => d.createAccessor().setType(t).setArray(a).setBuffer(b)
  s.addChild(d.createNode(nafn).setMesh(d.createMesh(nafn).addPrimitive(d.createPrimitive().setAttribute('POSITION', acc('VEC3', p)).setAttribute('NORMAL', acc('VEC3', vigrar(p, J))).setIndices(acc('SCALAR', p.length / 3 < 65536 ? new Uint16Array(J) : J)))))
  console.log(nafn.padEnd(14), J.length / 3)
}
/** Miðja kirtilsins er bogi með tveimur álmum. Fjórða talan er geisli mergs og barkar. */
const bogi = pipa([[-4.9, -2.5, 0, 0.74], [-3.9, -1, 0, 0.92], [-2.3, 1.1, 0, 1.18], [0, 2.7, 0, 1.62], [2.1, 1.2, 0, 1.22], [3.6, -0.9, 0, 0.96], [4.4, -2.7, 0, 0.72]], 0, 10)
/** Fjarlægð frá ytra borði, neikvæð inni. Lengra aftur minnkar kirtillinn. */
const g2 = (x, y, z) => bogi(x, y, 0) + 0.16 * (haus(x * 0.9 + 7, y * 0.9 + 3, z * 0.7) - 0.5) + Math.max(0, -z - 0.6) ** 2 * 0.1
const OJAFN = (x, y, z) => 0.05 * (haus(x * 2.6, y * 2.6, 1.7 + z * 1.6) - 0.5)
const MERGUR = 0.95
/** Ystu mörk laganna mæld út frá mergnum: netlag, bandalag, hnoðalag og hýði. */
const GERDIR = { n: [0.09, 0.765, 0.9, 0.95], s: [0.2, 1.25, 1.39, 1.45], m: [0.04, 0.28, 0.42, 0.47], a: [0.05, 0.18, 0.22, 0.3] }, LAG = ['net', 'band', 'hnod', 'hydi']
const LO = [-7, -5, -0.32], HI = [6.6, 6, 0.1], S = 0.042
const plata = (inn, ut, z0) => (x, y, z) => { const v = g2(x, y, z) + MERGUR + OJAFN(x, y, z); return Math.max(v - ut, inn - v, z - z0) }
baeta('mergur', mykja(net(plata(-9, 0, 0), LO, HI, S), 2), 7000)
for (const [k, m] of Object.entries(GERDIR)) {
  LAG.forEach((n, i) => baeta(`${n}_${k}`, mykja(net(plata(i ? m[i - 1] : 0, m[i], [0.02, 0.03, 0.02, 0.05][i]), LO, HI, S), 2), [8000, 9000, 9000, 9000][i]))
  const bak = (x, y, z) => Math.max(g2(x, y, z) + MERGUR - m[3] + 0.035 + OJAFN(x, y, z), z + 0.16)
  baeta(`bak_${k}`, mykja(net(bak, [-7, -5, -4.6], [6.6, 6, 0], 0.1), 3), 14000)
}
await new NodeIO().write('likon/nyrnahetta.glb', d); console.log((fs.statSync('likon/nyrnahetta.glb').size / 1e6).toFixed(2), 'MB')
