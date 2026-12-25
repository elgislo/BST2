// Breytir BodyParts3D OBJ-skrám (CC BY 4.0) í tvö létt GLB-módel.
// Notkun: node scripts/build-models.mjs <mappa með isa/ og po/ OBJ-skrám>
import fs from 'node:fs'
import path from 'node:path'
import { Document, NodeIO } from '@gltf-transform/core'
import { MeshoptSimplifier } from 'meshoptimizer'

const src = process.argv[2]
if (!src) throw new Error('Vantar slóð á BodyParts3D-möppu')
const dirs = ['isa/isa_BP3D_4.0_obj_99', 'po/partof_BP3D_4.0_obj_99'].map((d) => path.join(src, d))
const find = (id) => dirs.map((d) => path.join(d, id + '.obj')).find((f) => fs.existsSync(f))

const LIVER = ['FJ2816', 'FJ2409', 'FJ2818', 'FJ2819', 'FJ2820', 'FJ2821', 'FJ2822', 'FJ2823', 'FJ2824']
const BRIS = {
  bris: ['FJ2629'], brisras: ['FJ1896', 'FJ2630'], skeifugorn: ['FJ2573'], magi: ['FJ2564'], milta: ['FJ2561'],
  lifur: LIVER, gallbladra: ['FJ2817'], gallras: ['FJ3079', 'FJ3080', 'FJ3096', 'FJ3123'],
  osaed: ['FJ1932'], idraholsstofn: ['FJ3421', 'FJ3078'], miltisslagaed: ['FJ2562', 'FJ3420', 'FJ3544', 'FJ3640'],
  magaskeifugarnarslagaed: ['FJ3432'], hengisslagaed: ['FJ3644'],
  brisskeifugarnarslagaedar: ['FJ3409', 'FJ3557', 'FJ3401', 'FJ3546', 'FJ3446'],
  brisslagaedar: ['FJ3430', 'FJ3433', 'FJ3419', 'FJ3444'],
  portaed: ['FJ3082'], miltisblaaed: ['FJ3641'], hengisblaaed: ['FJ3647'],
  holaed: ['FJ3441', 'FJ3659'], nyru: ['FJ3145', 'FJ3147'], hryggur: ['FJ3157', 'FJ3159'],
}
const BODY = {
  hud: ['FJ2810'], undirstuka: ['FJ1760', 'FJ1808'], heiladingull: ['FJ1796'], heilakongull: ['FJ1795'],
  hostarkirtill: ['FJ3150', 'FJ3151'], nyrnahettur: ['FJ3129', 'FJ3130'], bris: ['FJ2629'],
  nyru: ['FJ3145', 'FJ3147'], milta: ['FJ2561'], eistu: ['FJ3138', 'FJ3142'],
  beinmergur: ['FJ3288', 'FJ3152', 'FJ3178', 'FJ3290'], laerleggir: ['FJ3259', 'FJ3365'],
  lifur: LIVER, magi: ['FJ2564'],
}
// Hópar eftir FMA-heiti úr element_parts-skránum.
const hopar = new Map()
for (const f of ['isa_element_parts.txt', 'partof_element_parts.txt'])
  for (const l of fs.readFileSync(path.join(src, f), 'utf8').split('\n')) {
    const [, n, id] = l.trim().split('\t')
    if (id && find(id)) hopar.set(n, (hopar.get(n) ?? new Set()).add(id))
  }
const hopur = (...n) => [...new Set(n.flatMap((x) => { if (!hopar.has(x)) throw new Error('Hópur vantar: ' + x); return [...hopar.get(x)] }))]
const an = (a, ...b) => a.filter((x) => !b.flat().includes(x))
const LUNGNASLAG = hopur('pulmonary arterial tree')
const LUNGNABLA = hopur('left superior pulmonary vein', 'left inferior pulmonary vein', 'pulmonary vein', 'superior pulmonary vein', 'inferior pulmonary vein')
const HJARTA = {
  sleglaveggur: ['FJ2428'], vgattveggur: ['FJ2438'], hgattveggur: ['FJ2439'],
  hgatt: ['FJ2424'], vgatt: ['FJ2425'], hslegill: ['FJ2423'], vslegill: ['FJ2422'],
  thriblodka: hopur('tricuspid valve'), miturloka: hopur('mitral valve'), lungnaloka: hopur('pulmonary valve'), osaedarloka: hopur('aortic valve'),
  nabbavodvar: ['FJ2418', 'FJ2419', 'FJ2429', 'FJ2430', 'FJ2437'],
  osaed: ['FJ3413', 'FJ3411', 'FJ1931', 'FJ3417', 'FJ3483', 'FJ3479'],
  efriholaed: ['FJ3645', 'FJ3482', 'FJ3583'], nedriholaed: ['FJ3441'],
  lungnastofn: ['FJ2966'], lungnaslagaedar: an(LUNGNASLAG, ['FJ2966']), lungnablaaedar: LUNGNABLA,
  vkransaed: hopur('left coronary artery'), hkransaed: hopur('right coronary artery'),
  kransstokkur: hopur('coronary sinus'), hjartablaaedar: an(hopur('cardiac vein'), hopur('coronary sinus')),
}
const AEDAR = {
  slagaedar: an(hopur('systemic arterial tree', 'aorta'), hopur('left coronary artery', 'right coronary artery')),
  blaaedar: an(hopur('subdivision of superior vena caval tree', 'subdivision of inferior vena caval tree', 'superior vena cava', 'inferior vena cava', 'brachiocephalic vein'), hopur('coronary sinus')),
  lungnaslagaedar: LUNGNASLAG, lungnablaaedar: LUNGNABLA,
}
const LIFFAERI = {
  hjarta: ['FJ2428', 'FJ2438', 'FJ2439'], berkjur: hopur('tracheobronchial tree'),
  heili: hopur('brain'), thvagbladra: ['FJ3149'], smatharmar: hopur('small intestine'), ristill: an(hopur('large intestine'), ['FJ2569', 'FJ2570']),
}
const VEFIR = {
  bein: hopur('bone organ'),
  vodvar: hopur('muscle of thigh', 'muscle of leg', 'muscle of arm', 'muscle of forearm', 'muscle of shoulder', 'gluteal muscle', 'pectoral muscle', 'muscle of anterior abdominal wall', 'superficial muscle of neck'),
}
const TARGET = { leggur: 12000, vidfadmar: 9000, kalfi: 7000, bein: 60000, vodvar: 50000, hud: 45000, lifur: 14000, bris: 9000, brisras: 9000, hryggur: 9000, sleglaveggur: 26000, hgattveggur: 14000, vgattveggur: 8000, osaed: 9000, lungnaslagaedar: 22000, lungnablaaedar: 20000, vkransaed: 11000, hkransaed: 11000, hjartablaaedar: 12000, slagaedar: 70000, blaaedar: 60000, berkjur: 24000, heili: 40000, thriblodka: 9000, miturloka: 8000, lungnaloka: 4000, osaedarloka: 4000, hjarta: 12000, ristill: 14000 } // þríhyrningar

function load(ids) {
  const pos = [], idx = [], seen = new Map()
  for (const id of ids) {
    const f = find(id)
    if (!f) throw new Error('Vantar ' + id)
    const map = []
    for (const l of fs.readFileSync(f, 'utf8').split('\n')) {
      if (l.startsWith('v ')) {
        const [x, y, z] = l.slice(2).trim().split(/\s+/).map(Number)
        const k = `${id}|${x}|${y}|${z}`
        if (!seen.has(k)) { seen.set(k, pos.length / 3); pos.push(x, z, -y) } // z upp -> y upp, framhlið í +z
        map.push(seen.get(k))
      } else if (l.startsWith('f ')) {
        const v = l.slice(2).trim().split(/\s+/).map((s) => map[parseInt(s) - 1])
        for (let i = 1; i < v.length - 1; i++) if (v[0] !== v[i] && v[i] !== v[i + 1] && v[0] !== v[i + 1]) idx.push(v[0], v[i], v[i + 1])
      }
    }
  }
  return { pos: new Float32Array(pos), idx: new Uint32Array(idx) }
}

function normals(pos, idx) {
  const n = new Float32Array(pos.length)
  for (let i = 0; i < idx.length; i += 3) {
    const [a, b, c] = [idx[i] * 3, idx[i + 1] * 3, idx[i + 2] * 3]
    const u = [0, 1, 2].map((k) => pos[b + k] - pos[a + k]), v = [0, 1, 2].map((k) => pos[c + k] - pos[a + k])
    const x = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]
    for (const p of [a, b, c]) for (let k = 0; k < 3; k++) n[p + k] += x[k]
  }
  for (let i = 0; i < n.length; i += 3) { const l = Math.hypot(n[i], n[i + 1], n[i + 2]) || 1; n[i] /= l; n[i + 1] /= l; n[i + 2] /= l }
  return n
}

await MeshoptSimplifier.ready
async function build(parts, origin, out) {
  const doc = new Document(), buf = doc.createBuffer(), scene = doc.createScene()
  doc.getRoot().getAsset().copyright = 'BodyParts3D, © The Database Center for Life Science licensed under CC Attribution 4.0 International (einfaldað)'
  const info = {}
  for (const [name, ids] of Object.entries(parts)) {
    let { pos, idx } = Array.isArray(ids) ? load(ids) : ids
    const target = (TARGET[name] ?? 6000) * 3
    if (idx.length > target) idx = MeshoptSimplifier.simplify(idx, pos, 3, target, target > 1e5 ? 0.05 : 0.02)[0]
    const remap = new Map(), p2 = [], i2 = new Uint32Array(idx.length)
    idx.forEach((v, i) => { if (!remap.has(v)) { remap.set(v, p2.length / 3); p2.push(...[0, 1, 2].map((k) => (pos[v * 3 + k] - origin[k]) / 100)) } i2[i] = remap.get(v) })
    const P = new Float32Array(p2), min = [9e9, 9e9, 9e9], max = [-9e9, -9e9, -9e9]
    for (let i = 0; i < P.length; i++) { min[i % 3] = Math.min(min[i % 3], P[i]); max[i % 3] = Math.max(max[i % 3], P[i]) }
    const acc = (t, a) => doc.createAccessor().setType(t).setArray(a).setBuffer(buf)
    const prim = doc.createPrimitive().setAttribute('POSITION', acc('VEC3', P)).setAttribute('NORMAL', acc('VEC3', normals(P, i2)))
      .setIndices(acc('SCALAR', P.length / 3 < 65536 ? new Uint16Array(i2) : i2))
    scene.addChild(doc.createNode(name).setMesh(doc.createMesh(name).addPrimitive(prim)))
    info[name] = { ids: Array.isArray(ids) ? ids : 'reiknað', tri: idx.length / 3, c: min.map((m, k) => +((m + max[k]) / 2).toFixed(2)), s: min.map((m, k) => +(max[k] - m).toFixed(2)) }
  }
  await new NodeIO().write(out, doc)
  console.log(out, (fs.statSync(out).size / 1e6).toFixed(2), 'MB'); console.log(JSON.stringify(info))
}
const HRYGGUR = hopur('vertebral column')
const HEILI = {
  ennisblad: hopur('left superior frontal gyrus', 'right superior frontal gyrus', 'left middle frontal gyrus', 'right middle frontal gyrus', 'left inferior frontal gyrus', 'right inferior frontal gyrus', 'orbital gyrus'),
  hreyfiborkur: hopur('precentral gyrus'), skynborkur: hopur('postcentral gyrus'),
  hvirfilblad: hopur('left superior parietal lobule', 'right superior parietal lobule', 'angular gyrus', 'supramarginal gyrus'),
  gagnaugablad: hopur('inferior temporal gyrus', 'middle temporal gyrus', 'anterior part of superior temporal gyrus', 'posterior part of superior temporal gyrus', 'fusiform gyrus', 'parahippocampal gyrus'),
  hnakkablad: hopur('occipital lobe'), gyrdill: hopur('cingulate gyrus'), dreki: hopur('hippocampus'), mandla: hopur('amygdala'),
  hvelatengsl: hopur('corpus callosum'), djupkjarnar: hopur('putamen', 'caudate nucleus'), stuka: hopur('thalamus'), undirstuka: hopur('hypothalamus'),
  heiladingull: ['FJ1796'], heilakongull: ['FJ1795'], midheili: ['FJ1770', 'FJ1817', 'FJ1762', 'FJ1779', 'FJ1810', 'FJ1826'], bru: hopur('pons'), maenukylfa: hopur('medulla oblongata'), litliheili: hopur('cerebellum'),
}
const KARL = {
  blodruhals: hopur('prostate'), eistu: hopur('testis'), lyppur: hopur('epididymis'), sadras: hopur('deferent duct'), sadblodrur: hopur('seminal vesicle'), thvagras: hopur('urethra'),
  svampur: hopur('corpus cavernosum of penis', 'corpus spongiosum of penis', 'glans penis'), thvagbladra: ['FJ3149'], thvagleidarar: hopur('ureter'), nyru: ['FJ3145', 'FJ3147'],
}
Object.assign(TARGET, { rif: 26000, thind: 12000, hryggur: 26000, hvelatengsl: 9000, litliheili: 12000, ennisblad: 20000, hvirfilblad: 16000, gagnaugablad: 14000, hnakkablad: 9000, lungu: 9000 })
/** BodyParts3D hefur berkjutré en ekkert lungnayfirborð. Það er reiknað hér úr rýminu innan við rifin, ofan við þindina og utan við hjarta og hrygg. Blöðin ráðast af næstu berkju. */
function lungu() {
  const S = 4, punktar = (ids) => { const { pos } = load(ids), o = []; for (let i = 0; i < pos.length; i += 3) o.push([pos[i], pos[i + 1], pos[i + 2]]); return o }
  const rif = punktar(an(hopur('rib cage'))), thind = punktar(hopur('diaphragm')), blod = [['lungaHE', 'upper lobe part of right bronchial tree'], ['lungaHM', 'middle lobe part of right bronchial tree'], ['lungaHN', 'lower lobe part of right bronchial tree'], ['lungaVE', 'upper lobe part of left bronchial tree'], ['lungaVN', 'lower lobe part of left bronchial tree']].map(([n, h]) => [n, punktar(hopur(h)).filter((_, i) => i % 3 === 0)])
  const thHaed = new Map(), lk = (x, z) => Math.round(x / 6) + ',' + Math.round(z / 6)
  for (const [x, y, z] of thind) { const k = lk(x, z); if (!(thHaed.get(k) > y)) thHaed.set(k, y) }
  const fylla = (x, z) => { let m = -1e9; for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) { const v = thHaed.get(Math.round(x / 6) + a + ',' + (Math.round(z / 6) + b)); if (v > m) m = v } return m }
  const N = 72, geisl = []
  for (const h of [-1, 1]) { const rod = []; for (let y = 980; y < 1400; y += S) {
    const cx = h * (y > 1300 ? 45 : 65), cz = 85, r = new Array(N).fill(0), sm = rif.filter((p) => Math.abs(p[1] - y) < 13)
    const mn = new Array(N).fill(1e9); for (const p of sm) { const a = Math.atan2(p[2] - cz, p[0] - cx), k = ((Math.round((a / 2 / Math.PI) * N) % N) + N) % N, d = Math.hypot(p[0] - cx, p[2] - cz); if (d > 14 && d < mn[k]) mn[k] = d }
    for (let k = 0; k < N; k++) { let s = 0, w = 0; for (let j = -5; j <= 5; j++) { const v = mn[(k + j + N) % N]; if (v < 1e8) { const g = Math.exp(-j * j / 6); s += v * g; w += g } } r[k] = w ? s / w - 3 : 0 }
    rod.push(r) } geisl.push(rod) }
  const hj = new Set(), stifla = (p, r) => { for (let a = -r; a <= r; a++) for (let b = -r; b <= r; b++) for (let c = -r; c <= r; c++) if (a * a + b * b + c * c <= r * r + 1) hj.add(`${Math.round(p[0] / S) + a},${Math.round(p[1] / S) + b},${Math.round(p[2] / S) + c}`) }
  for (const p of punktar(['FJ2428', 'FJ2438', 'FJ2439'])) stifla(p, 1)
  for (const p of punktar(['FJ1931', 'FJ3417', ...HRYGGUR])) if (p[1] > 960 && p[1] < 1400) stifla(p, 1)
  const X0 = -140, Y0 = 976, Z0 = -10, nx = 71, ny = 106, nz = 58, D = new Float32Array(nx * ny * nz), I = (i, j, k) => i + nx * (j + ny * k)
  const hjMid = [20, 1222, 125]
  for (let k = 0; k < nz; k++) for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
    const x = X0 + i * S, y = Y0 + j * S, z = Z0 + k * S, h = x < 0 ? 0 : 1, sg = h ? 1 : -1
    const rod = geisl[h][Math.round((y - 980) / S)]; if (!rod) continue
    const cx = sg * (y > 1300 ? 45 : 65), a = Math.atan2(z - 85, x - cx), r = rod[((Math.round((a / 2 / Math.PI) * N) % N) + N) % N] * (y > 1306 ? Math.sqrt(Math.max(0, 1 - ((y - 1306) / 62) ** 2)) : 1)
    const med = y > 1290 ? 15 : 17 + (z > 110 ? 6 : 0) // miðmæti
    if (Math.abs(x) < med || !r || Math.hypot(x - cx, z - 85) > r) continue
    if (y < fylla(x, z) + 4) continue
    if (hj.has(`${Math.round(x / S)},${Math.round(y / S)},${Math.round(z / S)}`)) continue
    const e = ((x - hjMid[0]) / 50) ** 2 + ((y - hjMid[1]) / 56) ** 2 + ((z - hjMid[2]) / 46) ** 2; if (e < 1) continue
    if (y > 1368) continue
    D[I(i, j, k)] = 1
  }
  // stærsti samhangandi hluti hvorum megin
  const merki = new Int32Array(D.length), staerd = [0]
  for (let s = 0; s < D.length; s++) if (D[s] && !merki[s]) { const id = staerd.length; let n = 0; const st = [s]; merki[s] = id; while (st.length) { const c = st.pop(); n++; for (const d of [1, -1, nx, -nx, nx * ny, -nx * ny]) { const e = c + d; if (e >= 0 && e < D.length && D[e] && !merki[e]) { merki[e] = id; st.push(e) } } } staerd.push(n) }
  const stor = [...staerd.keys()].sort((a, b) => staerd[b] - staerd[a]).slice(0, 2); for (let s = 0; s < D.length; s++) if (!stor.includes(merki[s])) D[s] = 0
  for (let u = 0; u < 3; u++) { const E = D.slice(); for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) { const c = I(i, j, k); E[c] = (2 * D[c] + D[c - 1] + D[c + 1] + D[c - nx] + D[c + nx] + D[c - nx * ny] + D[c + nx * ny]) / 8 } D.set(E) }
  const hnit = new Map(), pos = [], idx = []
  const reitur = (i, j, k) => { const key = I(i, j, k); if (hnit.has(key)) return hnit.get(key); let s = [0, 0, 0], n = 0; const g = (a, b, c) => D[I(i + a, j + b, k + c)] - 0.45
    for (let a = 0; a < 2; a++) for (let b = 0; b < 2; b++) for (let c = 0; c < 2; c++) for (const [q, w, e] of [[1, 0, 0], [0, 1, 0], [0, 0, 1]]) { if (a + q > 1 || b + w > 1 || c + e > 1) continue; const u = g(a, b, c), v = g(a + q, b + w, c + e); if (u > 0 !== v > 0) { const t = u / (u - v); s[0] += a + q * t; s[1] += b + w * t; s[2] += c + e * t; n++ } }
    const id = pos.length / 3; pos.push(X0 + (i + s[0] / n) * S, Y0 + (j + s[1] / n) * S, Z0 + (k + s[2] / n) * S); hnit.set(key, id); return id }
  const f = (a, b, c, d, r) => r ? idx.push(a, b, c, a, c, d) : idx.push(a, c, b, a, d, c)
  for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) {
    const v = D[I(i, j, k)] > 0.45
    if (v !== D[I(i + 1, j, k)] > 0.45) f(reitur(i, j - 1, k - 1), reitur(i, j, k - 1), reitur(i, j, k), reitur(i, j - 1, k), v)
    if (v !== D[I(i, j + 1, k)] > 0.45) f(reitur(i - 1, j, k - 1), reitur(i - 1, j, k), reitur(i, j, k), reitur(i, j, k - 1), v)
    if (v !== D[I(i, j, k + 1)] > 0.45) f(reitur(i - 1, j - 1, k), reitur(i, j - 1, k), reitur(i, j, k), reitur(i - 1, j, k), v)
  }
  const P = new Float32Array(pos), nag = Array.from({ length: P.length / 3 }, () => new Set()); for (let i = 0; i < idx.length; i += 3) for (let a = 0; a < 3; a++) { nag[idx[i + a]].add(idx[i + (a + 1) % 3]); nag[idx[i + a]].add(idx[i + (a + 2) % 3]) }
  for (let u = 0; u < 16; u++) { const Q = P.slice(), m = u % 2 ? -0.52 : 0.5; for (let i = 0; i < nag.length; i++) for (let c = 0; c < 3; c++) { let s = 0; for (const n of nag[i]) s += Q[n * 3 + c]; P[i * 3 + c] = Q[i * 3 + c] + m * (s / nag[i].size - Q[i * 3 + c]) } }
  const ut = Object.fromEntries(blod.map(([n]) => [n, []]))
  // jöfnuð fjarlægð að berkjum hvers blaðs svo skilin verði slétt
  const fl = Array.from({ length: P.length / 3 }, (_, i) => blod.map(([n, p], b) => { if ((P[i * 3] < 0) !== b < 3) return 1e4; const d = p.map((q) => Math.hypot(q[0] - P[i * 3], q[1] - P[i * 3 + 1], q[2] - P[i * 3 + 2])).sort((a, c) => a - c).slice(0, 12); return d.reduce((a, c) => a + c, 0) / d.length }))
  for (let u = 0; u < 14; u++) { const G = fl.map((x) => x.slice()); fl.forEach((x, i) => x.forEach((_, b) => { let s = 0; for (const n of nag[i]) s += G[n][b]; x[b] = s / nag[i].size })) }
  for (let i = 0; i < idx.length; i += 3) { const s = blod.map((_, b) => fl[idx[i]][b] + fl[idx[i + 1]][b] + fl[idx[i + 2]][b]); ut[blod[s.indexOf(Math.min(...s))][0]].push(idx[i], idx[i + 1], idx[i + 2]) }
  console.log('lungu', staerd.sort((a, b) => b - a).slice(0, 4).map((x) => (x * S ** 3 / 1e6).toFixed(2) + ' l'))
  return Object.fromEntries(Object.entries(ut).map(([n, i]) => [n, { pos: P, idx: new Uint32Array(i) }]))
}
const ADEINS = process.argv[3]?.split(',')
const smida = (p, o, n) => (!ADEINS || ADEINS.includes(n) ? build(typeof p === 'function' ? p() : p, o, `likon/${n}.glb`) : 0)
const ONDUN = () => ({ ...lungu(), thind: hopur('diaphragm'), rif: [...new Set([...hopur('rib cage'), ...hopur('costal cartilage')])], hryggur: HRYGGUR, barki: hopur('trachea'), berkjur: an(hopur('tracheobronchial tree'), hopur('trachea')), barkakyli: hopur('thyroid cartilage', 'cricoid cartilage', 'arytenoid cartilage'), speldi: hopur('epiglottis') })
// Einingar: 1 = 100 mm
await smida(BRIS, [12, 1045, 120], 'bris')
const HNE = {
  laerleggur: hopur('right femur'), mjadmabein: hopur('right hip bone'), hnjeskel: hopur('right patella'), leggur: hopur('right tibia', 'right fibula', 'right foot'),
  beinlaervodvi: hopur('right rectus femoris'), vidfadmar: hopur('right vastus lateralis', 'right vastus medialis', 'right vastus intermedius'), kalfi: hopur('right soleus', 'right tibialis anterior'),
}
await smida(BODY, [0, 850, 90], 'likami')
await smida(HJARTA, [20, 1230, 125], 'hjarta')
await smida(AEDAR, [0, 850, 90], 'aedar')
await smida(VEFIR, [0, 850, 90], 'vefir')
await smida(LIFFAERI, [0, 850, 90], 'liffaeri')
await smida(ONDUN, [0, 850, 90], 'ondun')
await smida(HEILI, [0, 850, 90], 'heili')
await smida(KARL, [0, 850, 90], 'karl')
await smida(HNE, [0, 850, 90], 'hne')
const ATLAS = () => ({
  tunga: hopur('tongue'), tennur: hopur('tooth'), munnvatnskirtlar: hopur('submandibular gland', 'sublingual gland'), augu: hopur('left eyeball', 'right eyeball'), barkakyli: hopur('thyroid cartilage', 'cricoid cartilage', 'arytenoid cartilage'),
  velinda: hopur('esophagus'), skeifugorn: hopur('duodenum'), asgorn: hopur('jejunum'), dausgorn: hopur('ileum'), botnristill: hopur('cecum'), botnlangi: hopur('appendix'), risristill: hopur('ascending colon'), thverristill: hopur('transverse colon'), fallristill: hopur('descending colon'), endatharmur: hopur('rectum'),
  gallbladra: hopur('gallbladder'), osaed: hopur('aorta'), holaedar: hopur('superior vena cava', 'inferior vena cava'),
})
await smida(ATLAS, [0, 850, 90], 'atlas')
/** Hengið sem heldur smáþörmunum og æðarnar í því. Þarmarnir sjálfir eru reiknaðir í build-tharmar.mjs. */
const THARMAR = () => ({ hengi: hopur('mesentery of small intestine'), hengisslagaed: hopur('superior mesenteric artery'), nedrislagaed: hopur('inferior mesenteric artery'), hengisblaaed: hopur('superior mesenteric vein'), botnlangahengi: hopur('mesoappendix') })
await smida(THARMAR, [0, 850, 90], 'tharmar')

/** Hægra augað með vöðvum, taugum og táravegum. Miðja augnknattarins er upphafspunktur. Sumar skrárnar bera með sér stakar þríhyrningaleifar úr vinstra auga og þær eru teknar burt. */
const hreint = (...ids) => { const { pos, idx } = load(ids), u = []; for (let i = 0; i < idx.length; i += 3) if (pos[idx[i] * 3] < 0) u.push(idx[i], idx[i + 1], idx[i + 2]); return { pos, idx: new Uint32Array(u) } }
const AUGA = () => ({
  hvita: hreint('FJ1368'), glaera: hreint('FJ1340'), aeda: hreint('FJ1336', 'FJ1337'), lita: hreint('FJ1348'), brarbaugur: hreint('FJ1338'), beltisthraedir: hreint('FJ1371'), augasteinn: hreint('FJ1356'), sjona: hreint('FJ1367'), hlaup: hreint('FJ1382'),
  sjontaug: hreint('FJ1364'), efri: hreint('FJ1374'), nedri: hreint('FJ1346'), mid: hreint('FJ1359'), hlid: hreint('FJ1355'), efriska: hreint('FJ1373'), nedriska: hreint('FJ1345'), trissa: hreint('FJ1380'), lyftir: hreint('FJ1357'),
  taug3: hreint('FJ1344', 'FJ1372'), taug4: hreint('FJ1381'), brarhnod: hreint('FJ1339'), brartaugar: hreint('FJ1370', 'FJ1369'),
  tarakirtill: hreint('FJ1350'), tararasir: hreint('FJ1349'), tarapoki: hreint('FJ1360', 'FJ1353'), lokplotur: hreint('FJ1375', 'FJ1379'),
})
Object.assign(TARGET, { hvita: 9000, aeda: 8000, sjona: 8000, brarbaugur: 14000, beltisthraedir: 7000 })
await smida(AUGA, [-30.4, 1518.1, 151.2], 'auga')
/** Sjónbrautin í sama hnitakerfi og heilinn. */
const SJONBRAUT = () => ({ augu: ['FJ1317', 'FJ1368'], htaug: ['FJ1819'], vtaug: ['FJ1772'], vixl: ['FJ1771', 'FJ1818'], vbraut: ['FJ1773'], hbraut: ['FJ1820'], vhne: ['FJ1766'], hhne: ['FJ1813'], efrihaedir: ['FJ1779', 'FJ1826'] })
Object.assign(TARGET, { augu: 6000 })
await smida(SJONBRAUT, [0, 850, 90], 'sjonbraut')
