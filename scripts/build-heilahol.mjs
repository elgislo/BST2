// BRÁÐABIRGÐA: heilahol er reiknað í kóða og á að smíða í Blender síðar, í sömu hnitum og með sömu nöfnum.
// Heilaholin fjögur, leiðin á milli þeirra og æðaflækjan sem gerir vökvann.
// Hnitin eru þau sömu og í heili.glb: 1 eining = 10 cm, hægri hlið líkamans við −x, framhliðin við +z.
// Formin eru dregin eftir legu holanna hjá Gray's og eru skýringarmynd, ekki mæling.
// node scripts/build-heilahol.mjs  ->  likon/heilahol.glb
import fs from 'node:fs'
import { Document, NodeIO } from '@gltf-transform/core'
import { MeshoptSimplifier } from 'meshoptimizer'
import { mykja, net, pipa, saman, vigrar } from './form.mjs'

await MeshoptSimplifier.ready
const d = new Document(), b = d.createBuffer(), s = d.createScene(); d.getRoot().getAsset().copyright = 'Líkaminn'
function baeta(nafn, { pos, idx }, mark) {
  if (idx.length > mark * 3) idx = MeshoptSimplifier.simplify(idx, pos, 3, mark * 3, 0.02)[0]
  const kort = new Map(), P = [], J = new Uint32Array(idx.length); idx.forEach((v, i) => { if (!kort.has(v)) { kort.set(v, P.length / 3); P.push(pos[v * 3], pos[v * 3 + 1], pos[v * 3 + 2]) } J[i] = kort.get(v) })
  const p = new Float32Array(P), acc = (t, a) => d.createAccessor().setType(t).setArray(a).setBuffer(b)
  s.addChild(d.createNode(nafn).setMesh(d.createMesh(nafn).addPrimitive(d.createPrimitive().setAttribute('POSITION', acc('VEC3', p)).setAttribute('NORMAL', acc('VEC3', vigrar(p, J))).setIndices(acc('SCALAR', p.length / 3 < 65536 ? new Uint16Array(J) : J)))))
  console.log(nafn.padEnd(14), J.length / 3)
}

/** Kreistir rýmið svo pípa verði að flötu bili. k > 1 þýðir þynnra í þeirri átt. */
const flot = (f, kx = 1, ky = 1, kz = 1, m = [0, 0, 0]) => (x, y, z) => f(m[0] + (x - m[0]) * kx, m[1] + (y - m[1]) * ky, m[2] + (z - m[2]) * kz) / Math.max(kx, ky, kz)

/* ---------- Hliðarholið: C-laga bil í hvoru hveli, með framhorni, bol, atríum og neðra horni ---------- */
// [x, y, z, geisli]. Vinstra hvelið (+x); hægra er speglað.
const BOLUR = [[0.12, 7.14, 0.33, 0.028], [0.15, 7.26, 0.22, 0.045], [0.17, 7.32, 0.06, 0.05], [0.19, 7.31, -0.12, 0.052], [0.22, 7.25, -0.28, 0.062], [0.26, 7.16, -0.4, 0.07]]
const AFTURHORN = [[0.26, 7.16, -0.4, 0.062], [0.24, 7.12, -0.52, 0.04], [0.21, 7.09, -0.62, 0.022]]
const NEDRAHORN = [[0.26, 7.16, -0.4, 0.06], [0.3, 7.03, -0.41, 0.048], [0.34, 6.9, -0.33, 0.042], [0.36, 6.84, -0.18, 0.038], [0.34, 6.82, -0.03, 0.032], [0.3, 6.82, 0.08, 0.022]]
const hlidarhol = (hl) => {
  const sp = (p) => p.map(([x, y, z, r]) => [hl * x, y, z, r])
  const f = saman(0.03, pipa(sp(BOLUR), 0, 10), pipa(sp(AFTURHORN), 0, 10), pipa(sp(NEDRAHORN), 0, 10))
  return flot(f, 1.9, 1, 1, [hl * 0.22, 0, 0]) // holið er mjó rifa, ekki pípa
}

/* ---------- Þriðja holið, vatnsleiðslan og fjórða holið í miðlínunni ---------- */
const THRIDJA = [[0, 7.12, 0.12, 0.045], [0, 7.14, 0.0, 0.06], [0, 7.08, -0.14, 0.062], [0, 6.98, -0.24, 0.05], [0, 6.92, -0.3, 0.03]]
const LEIDSLA = [[0, 6.92, -0.3, 0.016], [0, 6.84, -0.33, 0.013], [0, 6.76, -0.34, 0.014]]
const FJORDA = [[0, 6.76, -0.34, 0.03], [0, 6.68, -0.33, 0.055], [0, 6.58, -0.31, 0.05], [0, 6.5, -0.29, 0.025]]
/** Monro-opin tvö: stutt göng milli framhluta hliðarholsins og þriðja holsins. */
const MONRO = (hl) => pipa([[hl * 0.13, 7.19, 0.18, 0.018], [hl * 0.06, 7.15, 0.14, 0.016], [0, 7.13, 0.12, 0.016]], 0, 8)

/* ---------- Æðaflækjan: hún liggur eftir gólfi bolsins og í þaki fjórða holsins ---------- */
const FLAEKJA = [[0.17, 7.29, 0.03, 0.022], [0.19, 7.28, -0.12, 0.024], [0.22, 7.22, -0.27, 0.028], [0.26, 7.14, -0.39, 0.03], [0.3, 7.01, -0.4, 0.024], [0.33, 6.9, -0.33, 0.02]]
const hnutt = (f) => (x, y, z) => f(x, y, z) - 0.006 * Math.sin(x * 160) * Math.sin(y * 150) * Math.sin(z * 140)

const S = 0.006
for (const [n, hl] of [['hlidarhol_v', 1], ['hlidarhol_h', -1]]) {
  baeta(n, mykja(net(hlidarhol(hl), [hl > 0 ? 0.0 : -0.46, 6.74, -0.7], [hl > 0 ? 0.46 : 0.0, 7.42, 0.42], S), 2), 9000)
  baeta(n.replace('hlidarhol', 'flaekja'), mykja(net(hnutt(pipa(FLAEKJA.map(([x, y, z, r]) => [hl * x, y, z, r]), 0, 10)), [hl > 0 ? 0.08 : -0.4, 6.82, -0.48], [hl > 0 ? 0.4 : -0.08, 7.36, 0.12], S), 1), 7000)
  baeta(n.replace('hlidarhol', 'monro'), mykja(net(MONRO(hl), [hl > 0 ? -0.03 : -0.18, 7.1, 0.08], [hl > 0 ? 0.18 : 0.03, 7.24, 0.24], 0.005), 2), 2500)
}
baeta('thridja', mykja(net(flot(pipa(THRIDJA, 0, 10), 7.5), [-0.08, 6.86, -0.36], [0.08, 7.2, 0.19], 0.004), 2), 6000)
baeta('leidsla', mykja(net(pipa(LEIDSLA, 0, 10), [-0.04, 6.7, -0.4], [0.04, 6.96, -0.26], 0.004), 2), 3000)
baeta('fjorda', mykja(net(flot(pipa(FJORDA, 0, 10), 0.55, 1, 2.4, [0, 0, -0.32]), [-0.14, 6.44, -0.4], [0.14, 6.82, -0.24], 0.005), 2), 6000)

await new NodeIO().write('likon/heilahol.glb', d); console.log((fs.statSync('likon/heilahol.glb').size / 1e6).toFixed(2), 'MB')
