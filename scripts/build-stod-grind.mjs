// Hryggur með mjaðmagrind, brjóstkassi og hægri fótur úr BodyParts3D, eitt net fyrir hvert bein svo hægt sé að hreyfa þau.
// Notkun: node scripts/build-stod-grind.mjs <BodyParts3D-mappa>, svo node scripts/thjappa.mjs stod-hryggur (og stod-rif, stod-fotur)
import fs from 'node:fs'
import { einfalda, hopur, lesa, mykja, skrifa } from './bp3d.mjs'
const RT = ['first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth', 'tenth', 'eleventh', 'twelfth']
const O = [0, 1000, 0], h = (p, o = O) => p.map((v, k) => +((v - o[k]) / 100).toFixed(4))
const punktar = (g) => { const s = new Set(g.idx), o = []; for (const v of s) o.push([g.pos[v * 3], g.pos[v * 3 + 1], g.pos[v * 3 + 2]]); return o }
const midja = (P) => P.reduce((a, b) => a.map((v, k) => v + b[k] / P.length), [0, 0, 0])
// Gróf net eru gerð mjúk áður en þau eru einfölduð.
const net = (ids, t) => { let g = lesa(ids); if (g.idx.length / 3 < t * 0.8) g = mykja(g); return einfalda(g, t, 0.01) }
const lidir = [['c1', 'atlas'], ['c2', 'axis'], ...RT.slice(2, 7).map((r, i) => ['c' + (i + 3), r + ' cervical vertebra']), ...RT.map((r, i) => ['t' + (i + 1), r + ' thoracic vertebra']), ...RT.slice(0, 5).map((r, i) => ['l' + (i + 1), r + ' lumbar vertebra'])]
const H = {}, G = { lidir: [], thofar: [] }
for (const [n, heiti] of lidir) { const ids = hopur(heiti); H[n] = net(ids, 2600); const P = punktar(lesa(ids)), fr = P.filter((p) => p[2] > Math.max(...P.map((q) => q[2])) - 26); G.lidir.push(h(midja(fr))) }
// Þófarnir eru 23 og raðast eftir hæð: sá efsti er undir öðrum hálslið.
const skifur = hopur('intervertebral disk').map((id) => ({ id, m: midja(punktar(lesa([id]))) })).sort((x, y) => y.m[1] - x.m[1]); console.log('þófar', skifur.length)
skifur.forEach(({ id, m }, i) => { H['d_' + lidir[i + 1][0]] = net([id], 700); G.thofar.push(h(m)) })
H.spjald = net(hopur('sacrum'), 5000); const eftir = hopur('vertebral column').filter((i) => !lidir.some(([, n]) => hopur(n).includes(i)) && !hopur('sacrum').includes(i) && !hopur('intervertebral disk').includes(i)); console.log('afgangur', eftir.map((i) => midja(punktar(lesa([i]))).map((v) => v.toFixed(0)).join()))
H.mjodmV = net(hopur('left hip bone'), 6500); H.mjodmH = net(hopur('right hip bone'), 6500)
await skrifa(H, O, 'likon/stod-hryggur.glb')
// Rif: höfuð rifsins er endinn næst hryggnum og broddurinn fremsti punkturinn.
const R = {}, rif = []
for (let i = 0; i < 12; i++) for (const [s, hl] of [['V', 'left'], ['H', 'right']]) {
  const ids = hopur(`${hl} ${RT[i]} rib`), P = punktar(lesa(ids)); R[`r${i + 1}${s}`] = net(ids, i === 0 ? 1800 : 2400)
  const mn = Math.min(...P.map((p) => Math.abs(p[0]))), haus = midja(P.filter((p) => Math.abs(p[0]) < mn + 6 && p[2] < 75)), aft = P.reduce((a, b) => (b[2] < a[2] ? b : a)), fram = P.reduce((a, b) => (b[2] > a[2] ? b : a)), broddur = midja(P.filter((p) => Math.hypot(...p.map((v, k) => v - fram[k])) < 9))
  const horn = midja(P.filter((p) => Math.abs(Math.abs(p[0]) - Math.abs(haus[0]) - 32) < 6 && p[2] < haus[2] + 12 && Math.abs(p[1] - haus[1]) < 40))
  rif.push({ n: `r${i + 1}${s}`, haus: h(haus), hnuta: h(horn), broddur: h(broddur), aft: h(aft) })
  if (i < 7) R[`k${i + 1}${s}`] = net(hopur(`${hl} ${RT[i]} costal cartilage`), 700)
}
R.bringa = net(hopur('manubrium', 'body of sternum', 'xiphoid process'), 4000)
await skrifa(R, O, 'likon/stod-rif.glb')
const F = {}, ta = ['big', 'second', 'third', 'fourth', 'little'], fot = [['volubein', 'right talus', 3500], ['haelbein', 'right calcaneus', 4000], ['batsbein', 'navicular bone of right foot', 1800], ['teningsbein', 'right cuboid bone', 1800], ['fleygbein1', 'right medial cuneiform bone', 1600], ['fleygbein2', 'right intermediate cuneiform bone', 1300], ['fleygbein3', 'right lateral cuneiform bone', 1300], ...[0, 1, 2, 3, 4].map((i) => ['rist' + (i + 1), `right ${RT[i]} metatarsal bone`, 1500]), ...ta.map((t, i) => ['ta' + (i + 1), `right ${t} toe`, 1800])]
const alls = punktar(lesa(fot.flatMap(([, n]) => hopur(n)))), mn = [0, 1, 2].map((k) => Math.min(...alls.map((p) => p[k]))), mx = [0, 1, 2].map((k) => Math.max(...alls.map((p) => p[k]))), FO = [(mn[0] + mx[0]) / 2, mn[1], (mn[2] + mx[2]) / 2]
const midjur = {}
for (const [n, heiti, t] of fot) { const ids = hopur(heiti); F[n] = net(ids, t); midjur[n] = h(midja(punktar(lesa(ids))), FO) }
for (const [n, heiti] of [['skoflungur', 'right tibia'], ['dalkur', 'right fibula']]) F[n] = net(hopur(heiti), 3500)
await skrifa(F, FO, 'likon/stod-fotur.glb')
const kj = punktar(lesa(hopur('mandible'))), KO = [0, 1540, 80], kn = [1, -1].map((s) => { const P = kj.filter((p) => p[0] * s > 30 && p[2] < 108), t = Math.max(...P.map((p) => p[1])); return h(midja(P.filter((p) => p[1] > t - 5)), KO) })
fs.writeFileSync('src/stodkerfi/beinagrind/grind.json', JSON.stringify({ ...G, rif, fotur: midjur, kjalkalidur: kn }))
console.log(fs.readFileSync('src/stodkerfi/beinagrind/grind.json', 'utf8').slice(0, 5000))
