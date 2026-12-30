// BRÁÐABIRGÐA: svitakirtill er reiknað í kóða og á að smíða í Blender síðar, í sömu hnitum og með sömu nöfnum.
// Fráseytinn svitakirtill, eigið líkan reiknað úr miðlínunni í src/utkirtlar/svitaleid.ts. Rörið er holt og opnað eftir endilöngu að framan.
// node scripts/build-svitakirtill.mjs  ->  likon/svitakirtill.glb, síðan node scripts/thjappa.mjs svitakirtill
import { Document, NodeIO } from '@gltf-transform/core'
import { MeshoptSimplifier } from 'meshoptimizer'
import { HLUTFALL, innri, LEID, nedribrun, U_GANGUR, U_OPNAST, yfirbord, YFIRB, ytri } from '../src/utkirtlar/svitaleid.ts'
import { haus, mykja, net, vigrar } from './form.mjs'
await MeshoptSimplifier.ready
const d = new Document(), b = d.createBuffer(), s = d.createScene(); d.getRoot().getAsset().copyright = 'Líkaminn'
const smax = (a, b, k) => { const h = Math.max(0, k - Math.abs(a - b)) / k; return Math.max(a, b) + h * h * k * 0.25 }
function baeta(nafn, { pos, idx }, mark) {
  if (idx.length > mark * 3) idx = MeshoptSimplifier.simplify(idx, pos, 3, mark * 3, 0.01)[0]
  const kort = new Map(), P = [], J = new Uint32Array(idx.length); idx.forEach((v, i) => { if (!kort.has(v)) { kort.set(v, P.length / 3); P.push(pos[v * 3], pos[v * 3 + 1], pos[v * 3 + 2]) } J[i] = kort.get(v) })
  const p = new Float32Array(P), acc = (t, a) => d.createAccessor().setType(t).setArray(a).setBuffer(b)
  s.addChild(d.createNode(nafn).setMesh(d.createMesh(nafn).addPrimitive(d.createPrimitive().setAttribute('POSITION', acc('VEC3', p)).setAttribute('NORMAL', acc('VEC3', vigrar(p, J))).setIndices(acc('SCALAR', p.length / 3 < 65536 ? new Uint16Array(J) : J)))))
  console.log(nafn.padEnd(12), J.length / 3)
}
/** Næsti punktur á miðlínunni: fjarlægð, staður á leiðinni og z miðjunnar. */
const N = LEID.length - 1
function naest(x, y, z, a0, a1) { let m = 1e9, u = 0, cz = 0; for (let i = a0; i < a1; i++) { const a = LEID[i], c = LEID[i + 1], ex = c[0] - a[0], ey = c[1] - a[1], ez = c[2] - a[2], px = x - a[0], py = y - a[1], pz = z - a[2], t = Math.max(0, Math.min(1, (px * ex + py * ey + pz * ez) / (ex * ex + ey * ey + ez * ez))), q = Math.hypot(px - ex * t, py - ey * t, pz - ez * t); if (q < m) { m = q; u = HLUTFALL[i] + (HLUTFALL[i + 1] - HLUTFALL[i]) * t; cz = a[2] + ez * t } } return [m, u, cz] }
const iG = HLUTFALL.findIndex((u) => u >= U_GANGUR)
const ror = (a0, a1) => (x, y, z) => {
  const [m, u, cz] = naest(x, y, z, a0, a1), r1 = ytri(u) + 0.035 * (haus(x * 3.2, y * 3.2, z * 3.2) - 0.5), v = smax(m - r1, innri(u) - m, 0.05)
  // Op framan á rörinu. Lokaði endinn er heill og opnast smám saman.
  const o = 0.72 - 0.6 * Math.min(1, Math.max(0, (u - U_OPNAST) / 0.05)); return smax(smax(v, z - cz - o, 0.05), y - yfirbord(x, z) - 0.03, 0.05)
}
baeta('hnykill', mykja(net(ror(0, iG), [-3.1, -4.3, -3.1], [3.1, 3.3, 3.1], 0.062), 6), 60000)
baeta('gangur', mykja(net(ror(iG, N), [-2.6, 1.2, -2.6], [2.8, 7.5, 2.6], 0.055), 6), 26000)
// Yfirhúðin í sneið með gati fyrir ganginn. Neðri brúnin gengur í bylgjum niður í leðurhúðina.
const kassi = (x, z) => smax(Math.abs(x) - 5.4, smax(z - 0.12, -3.6 - z, 0.08), 0.08), gat = (x, y, z) => 0.6 - naest(x, y, z, iG, N)[0]
const lag = (lo, hi) => (x, y, z) => smax(smax(smax(y - hi(x, z), lo(x, z) - y, 0.05), kassi(x, z), 0.08), y > YFIRB - 0.35 ? Math.max(gat(x, y, z), 0.36 - Math.hypot(x, z) ) : gat(x, y, z), 0.06)
baeta('yfirhud', mykja(net(lag(nedribrun, (x, z) => yfirbord(x, z) - 0.38), [-5.7, 5, -3.9], [5.7, 7.5, 0.5], 0.075), 4), 30000)
baeta('hornlag', mykja(net(lag((x, z) => yfirbord(x, z) - 0.38, yfirbord), [-5.7, 6.4, -3.9], [5.7, 7.5, 0.5], 0.065), 4), 22000)
await new NodeIO().writeBinary(d).then((x) => import('node:fs').then((f) => f.writeFileSync('likon/svitakirtill.glb', x)))
