// Skeifugörnin úr BodyParts3D (CC BY 4.0) sem pípa með miðlínu, tengd við portvörðinn í src/magi/form.json.
// node scripts/build-magi.mjs && node scripts/build-skeifugorn.mjs  ->  src/magi/skeif.json í sviðshnitum magans.
import fs from 'node:fs'
import { NodeIO } from '@gltf-transform/core'
import { ALL_EXTENSIONS } from '@gltf-transform/extensions'
import * as mo from 'meshoptimizer'
import * as THREE from 'three'
const NU = 44, NV = 24, F = JSON.parse(fs.readFileSync('src/magi/form.json'))
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': mo.MeshoptDecoder })
const n = (await io.read('public/models/atlas.glb')).getRoot().listNodes().find((x) => x.getName() === 'skeifugorn'), M = new THREE.Matrix4().fromArray(n.getWorldMatrix()), pr = n.getMesh().listPrimitives()[0], A = pr.getAttribute('POSITION'), I = pr.getIndices()
const P = [], nr = new Map(), kort = [], mid = new THREE.Vector3(...F.midja)
for (let i = 0; i < A.getCount(); i++) { const v = new THREE.Vector3(...A.getElement(i, [])).applyMatrix4(M).sub(mid).multiplyScalar(F.kvardi), k = v.toArray().map((x) => x.toFixed(2)).join(); if (!nr.has(k)) { nr.set(k, P.length); P.push(v) } kort.push(nr.get(k)) }
const ix = Array.from({ length: I.getCount() }, (_, i) => kort[I.getScalar(i)]), nag = P.map(() => new Map())
for (let i = 0; i < ix.length; i += 3) for (let e = 0; e < 3; e++) { const x = ix[i + e], y = ix[i + ((e + 1) % 3)], d = P[x].distanceTo(P[y]); nag[x].set(y, d); nag[y].set(x, d) }
const c3 = (k) => new THREE.Vector3(...F.c.slice(k * 3, k * 3 + 3)), kp = F.s.findIndex((s) => s > 0.9), port = c3(kp), att = port.clone().sub(c3(kp - 3)).normalize()
const upp = P.map((p, i) => [p.distanceTo(port), i]).sort((a, b) => a[0] - b[0]).slice(0, 12).map((x) => x[1])
const D = P.map(() => 1e9), q = upp.map((x) => { D[x] = 0; return [0, x] }); while (q.length) { let b = 0; for (let i = 1; i < q.length; i++) if (q[i][0] < q[b][0]) b = i; const [d, x] = q.splice(b, 1)[0]; if (d > D[x]) continue; for (const [y, l] of nag[x]) if (d + l < D[y]) { D[y] = d + l; q.push([D[y], y]) } }
const L = Math.max(...D.filter((d) => d < 1e8)), nb = 20, bel = []
for (let k = 1; k < nb; k++) { const c = new THREE.Vector3(); let m = 0; P.forEach((p, i) => { if (Math.abs(D[i] / L - (k + 0.5) / nb) < 0.8 / nb) { c.add(p); m++ } }); if (m) bel.push(c.multiplyScalar(1 / m)) }
for (let r = 0; r < 2; r++) for (let i = 1; i < bel.length - 1; i++) bel[i].lerp(bel[i - 1].clone().add(bel[i + 1]).multiplyScalar(0.5), 0.4)
const g = new THREE.BufferGeometry().setFromPoints(P); g.setIndex(ix); const net = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ side: THREE.DoubleSide })), R = new THREE.Raycaster()
const C = new THREE.CatmullRomCurve3([port, port.clone().addScaledVector(att, 0.35), ...bel.slice(2)], false, 'centripetal'), fr = C.computeFrenetFrames(NU, false)
const rings = []
for (let k = 0; k <= NU; k++) { const c = C.getPointAt(k / NU), rr = []; for (let j = 0; j < NV; j++) { const h = (j / NV) * 2 * Math.PI, d = fr.normals[k].clone().multiplyScalar(Math.cos(h)).addScaledVector(fr.binormals[k], Math.sin(h)); R.set(c, d); const x = R.intersectObject(net); rr.push(x.length ? x[0].distance : NaN) } const s = rr.filter((x) => x === x).sort((a, b) => a - b), m = s[s.length >> 1] ?? 0.6; rings.push({ c, m, rr: rr.map((x) => (x === x && x < 1.6 * m && x > 0.5 * m ? x : m)) }) }
const gott = rings.slice(7).map((r) => r.m).sort((a, b) => a - b)[18]
rings.forEach((r, k) => { r.rr = r.rr.map((x) => Math.min(1.25 * gott, Math.max(0.72 * gott, x))) })
for (let u = 0; u < 3; u++) rings.forEach((r, k) => { r.ny = r.rr.map((x, j) => { const a = rings[Math.max(0, k - 1)].rr[j], b = rings[Math.min(NU, k + 1)].rr[j]; return 0.4 * x + 0.15 * (a + b) + 0.15 * (r.rr[(j + 1) % NV] + r.rr[(j + NV - 1) % NV]) }) }), rings.forEach((r) => { r.rr = r.ny })
rings.forEach((r, k) => { const s = Math.min(1, k / 9), e = s * s * (3 - 2 * s); r.rr = r.rr.map((x) => 0.2 * (1 - e) + x * e) })
const n3 = (v) => v.toArray().map((x) => +x.toFixed(3))
fs.writeFileSync('src/magi/skeif.json', JSON.stringify({ nu: NU, nv: NV, c: rings.flatMap((r) => n3(r.c)), a: fr.normals.flatMap(n3), b: fr.binormals.flatMap(n3), r: rings.flatMap((r) => r.rr.map((x) => +x.toFixed(3))) }))
console.log('geisli', gott, 'lengd', C.getLength(), rings.map((r) => r.m.toFixed(2)).join(' '), fs.statSync('src/magi/skeif.json').size)
