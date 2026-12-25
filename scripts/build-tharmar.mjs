// Miðlína þarmanna úr BodyParts3D (CC BY 4.0), frá portverði að endaþarmsopi.
// node scripts/build-tharmar.mjs <mappa með po/>  ->  src/tharmar/leid.json. Einingar og hnit eru þau sömu og í atlas.glb (1 = 100 mm).
import fs from 'node:fs'
import * as THREE from 'three'
const D = process.argv[2] + '/po/partof_BP3D_4.0_obj_99/'
const hnit = ([x, y, z]) => new THREE.Vector3(x / 100, (z - 850) / 100, (-y - 90) / 100)
function les(f) {
  const Q = [], T = [], P = [], m = new Map(), k = []
  for (const l of fs.readFileSync(D + f + '.obj', 'utf8').split('\n')) { if (l.startsWith('v ')) Q.push(l.trim().split(/\s+/).slice(1, 4).map(Number)); else if (l.startsWith('f ')) T.push(l.trim().split(/\s+/).slice(1).map((x) => parseInt(x) - 1)) }
  for (const q of Q) { const s = q.map((x) => x.toFixed(1)).join(); if (!m.has(s)) { m.set(s, P.length); P.push(hnit(q)) } k.push(m.get(s)) }
  const nag = P.map(() => new Map())
  for (const t of T) for (let e = 0; e < t.length; e++) { const a = k[t[e]], b = k[t[(e + 1) % t.length]]; if (a !== b) { const d = P[a].distanceTo(P[b]); nag[a].set(b, d); nag[b].set(a, d) } }
  return { P, nag }
}
function fjarl({ P, nag }, upp) {
  const d = P.map(() => Infinity), q = upp.map((x) => { d[x] = 0; return x }), i = new Set(q)
  while (i.size) { let b = -1; for (const x of i) if (b < 0 || d[x] < d[b]) b = x; i.delete(b); for (const [y, l] of nag[b]) if (d[b] + l < d[y] - 1e-9) { d[y] = d[b] + l; i.add(y) } }
  return d
}
const lengst = (d) => d.reduce((b, x, i) => (x < Infinity && x > d[b] ? i : b), 0)
/** Miðpunktar og geislar eftir pípu, frá þeim enda sem er nær upphafinu ef það er gefið. */
function midlina(N, bil, upphaf) {
  let a = upphaf ? N.P.reduce((b, p, i) => (p.distanceTo(upphaf) < N.P[b].distanceTo(upphaf) ? i : b), 0) : lengst(fjarl(N, [0]))
  const d = fjarl(N, [a]), L = Math.max(...d.filter((x) => x < Infinity)), n = Math.max(3, Math.round(L / bil)), ut = []
  for (let k = 0; k < n; k++) { const s = N.P.filter((_, i) => d[i] >= (k / n) * L && d[i] <= ((k + 1) / n) * L); if (s.length < 4) continue; const c = s.reduce((x, p) => x.add(p), new THREE.Vector3()).multiplyScalar(1 / s.length); ut.push({ c, r: s.reduce((x, p) => x + p.distanceTo(c), 0) / s.length }) }
  return ut
}
const bil = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i), FJ = (L) => L.map((x) => 'FJ' + x)
const HOPAR = [FJ([2606, 2617, ...bil(2622, 2627)]), FJ([...bil(2607, 2610), 2628]), FJ([...bil(2611, 2616), ...bil(2618, 2621)]), FJ([2574, 2575, 2585, 2596, ...bil(2600, 2605)]), FJ([...bil(2576, 2584), 2586]), FJ([...bil(2587, 2595), 2597, 2598])]
// Skeifugörnin er sú sama og í kaflanum um magann (scripts/build-skeifugorn.mjs)
const MF = JSON.parse(fs.readFileSync('src/magi/form.json')), MS = JSON.parse(fs.readFileSync('src/magi/skeif.json'))
const skeifa = Array.from({ length: MS.nu + 1 }, (_, k) => ({ c: new THREE.Vector3(...MS.c.slice(k * 3, k * 3 + 3)).multiplyScalar(1 / MF.kvardi).add(new THREE.Vector3(...MF.midja)), r: 0.15 }))
const botn = midlina(les('FJ2599'), 0.2)
const bitar = HOPAR.flatMap((h, g) => h.map((f) => ({ f, g, m: midlina(les(f), 0.16) })))
// Röðin: stysta leið sem fer í gegnum hópana í réttri röð.
const enda = (b, snu, hvor) => b.m[(hvor === 0) !== snu ? 0 : b.m.length - 1].c
const fra = skeifa.at(-1).c, til = botn.reduce((x, y) => x.add(y.c), new THREE.Vector3()).multiplyScalar(1 / botn.length)
const kostn = (R) => { let s = 0, p = fra; for (const [b, z] of R) { s += p.distanceTo(enda(b, z, 0)) ** 1.5; p = enda(b, z, 1) } return s + p.distanceTo(til) ** 1.5 }
let best = null, sl = 7; const tilv = () => { sl = (sl * 16807) % 2147483647; return sl / 2147483647 }
for (let t = 0; t < 40; t++) {
  let R = [], p = fra
  for (let g = 0; g < 6; g++) { const e = bitar.filter((b) => b.g === g); while (e.length) { let v = null; e.forEach((b, i) => [false, true].forEach((z) => { const d = p.distanceTo(enda(b, z, 0)) * (1 + 0.6 * tilv() * (t > 0)); if (!v || d < v[0]) v = [d, i, z] })); const [b] = e.splice(v[1], 1); R.push([b, v[2]]); p = enda(b, v[2], 1) } }
  let k = kostn(R), b = true
  while (b) { b = false
    for (let i = 0; i < R.length; i++) for (let j = i; j < R.length; j++) { if (R[i][0].g !== R[j][0].g) break; const S = [...R.slice(0, i), ...R.slice(i, j + 1).reverse().map(([x, z]) => [x, !z]), ...R.slice(j + 1)], q = kostn(S); if (q < k - 1e-9) { R = S; k = q; b = true } }
    for (let i = 0; i < R.length; i++) for (let j = 0; j < R.length; j++) if (i !== j && R[i][0].g === R[j][0].g) for (const z of [false, true]) { const S = R.slice(), [x] = S.splice(i, 1); S.splice(j, 0, [x[0], z]); const q = kostn(S); if (q < k - 1e-9) { R = S; k = q; b = true } } }
  if (!best || k < best.k) best = { k, R }
}
{ let p = fra; console.log(best.k, best.R.map(([b, z]) => { const s = `${b.f.slice(4)}${z ? "'" : ''}(${(p.distanceTo(enda(b, z, 0)) * 100).toFixed(0)})`; p = enda(b, z, 1); return s }).join(' '), 'endir', (p.distanceTo(til) * 100).toFixed(0)) }
const slett = (L, n) => { for (let u = 0; u < n; u++) { const C = L.map((x) => x.c.clone()), r = L.map((x) => x.r); for (let i = 1; i < L.length - 1; i++) { L[i].c.lerp(C[i - 1].clone().add(C[i + 1]).multiplyScalar(0.5), 0.5); L[i].r = r[i] * 0.5 + (r[i - 1] + r[i + 1]) * 0.25 } } return L }
const jafna = (L, n) => { const c = new THREE.CatmullRomCurve3(L.map((x) => x.c), false, 'centripetal'), l = c.getLengths(L.length * 20), T = l.at(-1); return { L: T, p: Array.from({ length: n }, (_, i) => { const u = i / (n - 1), t = c.getUtoTmapping(u) * (L.length - 1), a = Math.min(L.length - 2, Math.floor(t)); return { c: c.getPointAt(u), r: L[a].r + (L[a + 1].r - L[a].r) * (t - a) } }) } }
const inn = new THREE.Vector3(-0.8, 0.42, 0.3) // hér opnast dausgörnin inn í botnristilinn
const sma = slett([{ c: skeifa.at(-1).c.clone(), r: 0.13 }, ...best.R.flatMap(([b, z]) => (z ? b.m.slice().reverse() : b.m)), { c: inn, r: 0.1 }], 5)
const nA = best.R.filter(([b]) => b.g < 3).flatMap(([b]) => b.m).length / sma.length
const ris = midlina(les('FJ2566'), 0.16, new THREE.Vector3(-1, 0.2, 0.2)), thver = midlina(les('FJ2572'), 0.16, ris.at(-1).c), fall = midlina(les('FJ2567'), 0.16, thver.at(-1).c), enda2 = midlina(les('FJ2571'), 0.14, fall.at(-1).c), botnl = midlina(les('FJ2565'), 0.08, til)
console.log('skeifa', skeifa.length, 'smá', sma.length, 'ris', ris.map((x) => x.r.toFixed(2)).join(' '), 'þver', thver.map((x) => x.r.toFixed(2)).join(' '), 'fall', fall.map((x) => x.r.toFixed(2)).join(' '), 'enda', enda2.map((x) => x.r.toFixed(2)).join(' '))
const n3 = (p) => p.flatMap((x) => [...x.c.toArray(), x.r]).map((x) => +x.toFixed(3))
const S = jafna(skeifa, 24), M = jafna(sma, 420), R = [ris, thver, fall, enda2].map((L) => slett(L, 2)), G = jafna(R.flat(), 160), B = jafna(slett(botnl, 1), 14)
const mork = R.map((L) => L.at(-1).c).map((c) => G.p.reduce((b, p, i) => (p.c.distanceTo(c) < G.p[b].c.distanceTo(c) ? i : b), 0) / 159)
console.log('lengd cm', S.L * 10, M.L * 10, G.L * 10, B.L * 10, 'ásgörn', nA, 'mörk', mork, 'geislar', M.p.filter((_, i) => i % 30 === 0).map((x) => x.r.toFixed(2)).join(' '))
fs.mkdirSync('src/tharmar', { recursive: true })
fs.writeFileSync('src/tharmar/leid.json', JSON.stringify({ skeifa: n3(S.p), sma: n3(M.p), asgorn: +nA.toFixed(3), ristill: n3(G.p), mork: mork.map((x) => +x.toFixed(3)), botnlangi: n3(B.p) }))
console.log(fs.statSync('src/tharmar/leid.json').size)
