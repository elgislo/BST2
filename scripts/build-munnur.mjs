// BRÁÐABIRGÐA: tonn, raddop og hlutirnir í munnsnid sem eru reiknaðir hér (holið, slímhúðin, gómfillan, eitlurnar) er reiknað í kóða og á að smíða í Blender síðar, í sömu hnitum og með sömu nöfnum.
// Munnur, kok og barkakýli. Húð, bein, tennur, tunga og brjósk eru úr BodyParts3D (CC BY 4.0), mýkt, skorin og einfölduð.
// Holið, slímhúðin, gómfillan, eitlurnar og sneiðin sjálf eru eigin líkön, reiknuð úr málunum hér að neðan. tonn og raddop eru að öllu leyti eigin smíð, ekkert úr BodyParts3D. Hnitakerfið er það sama og í hofud.glb.
// node scripts/build-munnur.mjs <mappa með isa/ og po/> [snid tennur barkakyli]  ->  likon/*.glb (1 eining = 10 mm)
import fs from 'node:fs'
import { Document, NodeIO } from '@gltf-transform/core'
import { MeshoptSimplifier } from 'meshoptimizer'
import { EYRAD } from '../src/eyra/snid.ts'
import { haus, loop, mykja, net, vigrar } from './form.mjs'

await MeshoptSimplifier.ready
const HVAD = process.argv.slice(3), gera = (n) => !HVAD.length || HVAD.includes(n)
const LEYFI = 'BodyParts3D, © The Database Center for Life Science licensed under CC Attribution 4.0 International (breytt). Hol, slímhúð, gómfilla og sneið: Líkaminn'
const skjal = (eigid = false) => { const d = new Document(); d.getRoot().getAsset().copyright = eigid ? 'Líkaminn' : LEYFI; return [d, d.createBuffer(), d.createScene()] }
function baeta([d, b, s], nafn, { pos, idx }, mark, villa = 0.02) {
  if (mark && idx.length > mark * 3) idx = MeshoptSimplifier.simplify(idx, pos, 3, mark * 3, villa)[0]
  const kort = new Map(), P = [], J = new Uint32Array(idx.length); idx.forEach((v, i) => { if (!kort.has(v)) { kort.set(v, P.length / 3); P.push(pos[v * 3] / 10, pos[v * 3 + 1] / 10, pos[v * 3 + 2] / 10) } J[i] = kort.get(v) })
  const p = new Float32Array(P), acc = (t, a) => d.createAccessor().setType(t).setArray(a).setBuffer(b)
  s.addChild(d.createNode(nafn).setMesh(d.createMesh(nafn).addPrimitive(d.createPrimitive().setAttribute('POSITION', acc('VEC3', p)).setAttribute('NORMAL', acc('VEC3', vigrar(p, J))).setIndices(acc('SCALAR', p.length / 3 < 65536 ? new Uint16Array(J) : J)))))
  console.log(nafn.padEnd(16), J.length / 3)
}
/** Hlutur úr BodyParts3D í hnitakerfi höfuðsins, í mm. */
function bp(skra, thett = 0) {
  const f = ['isa/isa_BP3D_4.0_obj_99', 'po/partof_BP3D_4.0_obj_99'].map((d) => `${process.argv[2]}/${d}/${skra}.obj`).find((x) => fs.existsSync(x)), P = [], m = new Map(), k = [], T = []
  for (const l of fs.readFileSync(f, 'utf8').split('\n')) {
    if (l.startsWith('v ')) { const [x, y, z] = l.trim().split(/\s+/).slice(1).map(Number), s = [x, y, z].map((v) => v.toFixed(2)).join(); if (!m.has(s)) { m.set(s, P.length / 3); P.push(x, z + EYRAD[1], -y + EYRAD[2]) } k.push(m.get(s)) }
    else if (l.startsWith('f ')) { const q = l.trim().split(/\s+/).slice(1).map((x) => k[parseInt(x) - 1]); for (let i = 1; i < q.length - 1; i++) if (q[0] !== q[i] && q[i] !== q[i + 1] && q[0] !== q[i + 1]) T.push(q[0], q[i], q[i + 1]) }
  }
  let g = { pos: new Float32Array(P), idx: new Uint32Array(T) }; for (let i = 0; i < thett; i++) g = loop(g); return g
}
const samein = (...g) => { const P = [], T = []; for (const x of g) { const n = P.length / 3; for (const v of x.pos) P.push(v); for (const v of x.idx) T.push(v + n) } return { pos: new Float32Array(P), idx: new Uint32Array(T) } }
const io = new NodeIO(), skrifa = async (n, d) => { await io.write(`likon/${n}.glb`, d); console.log(n, (fs.statSync(`likon/${n}.glb`).size / 1e6).toFixed(2), 'MB') }
const threp = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t) }, smax = (a, b, k) => { const h = Math.max(0, k - Math.abs(a - b)) / k; return Math.max(a, b) + h * h * k * 0.25 }, smin = (a, b, k) => -smax(-a, -b, k)

/* ---------- Sneiðin ---------- */
if (gera('snid')) {
  /** Rúmnet: 1 mm á milli punkta. Fyllt innan yfirborðs með því að telja skurðpunkta á línum eftir x. */
  const LO = [-78, -150, -50], N = [84, 172, 178], I = (i, j, k) => i + N[0] * (j + N[1] * k)
  function skurdir(g) {
    const L = Array.from({ length: N[1] * N[2] }, () => []), { pos, idx } = g
    for (let t = 0; t < idx.length; t += 3) {
      const [a, b, c] = [0, 1, 2].map((q) => { const v = idx[t + q] * 3; return [pos[v], pos[v + 1] - LO[1] + 0.0137, pos[v + 2] - LO[2] + 0.0171] }), d = (b[2] - a[2]) * (c[1] - a[1]) - (c[2] - a[2]) * (b[1] - a[1]); if (Math.abs(d) < 1e-9) continue
      for (let k = Math.max(0, Math.ceil(Math.min(a[2], b[2], c[2]))); k <= Math.min(N[2] - 1, Math.max(a[2], b[2], c[2])); k++) for (let j = Math.max(0, Math.ceil(Math.min(a[1], b[1], c[1]))); j <= Math.min(N[1] - 1, Math.max(a[1], b[1], c[1])); j++) {
        const u = ((k - a[2]) * (c[1] - a[1]) - (c[2] - a[2]) * (j - a[1])) / d, v = ((b[2] - a[2]) * (j - a[1]) - (k - a[2]) * (b[1] - a[1])) / d; if (u >= 0 && v >= 0 && u + v <= 1) L[j + N[1] * k].push(a[0] + u * (b[0] - a[0]) + v * (c[0] - a[0]))
      }
    }
    return L
  }
  const mjuk = (D, n) => { for (let r = 0; r < n; r++) for (const s of [1, N[0], N[0] * N[1]]) { const E = D.slice(); for (let i = s; i < D.length - s; i++) D[i] = (E[i - s] + 2 * E[i] + E[i + s]) / 4 } return D }
  const les = (D) => (x, y, z) => { const p = [x - LO[0], y - LO[1], z - LO[2]].map((v, k) => Math.max(0, Math.min(N[k] - 1.001, v))), i = p.map(Math.floor), f = p.map((v, k) => v - i[k]); let s = 0; for (let a = 0; a < 2; a++) for (let b = 0; b < 2; b++) for (let c = 0; c < 2; c++) s += D[I(i[0] + a, i[1] + b, i[2] + c)] * (a ? f[0] : 1 - f[0]) * (b ? f[1] : 1 - f[1]) * (c ? f[2] : 1 - f[2]); return s }
  /** Nálguð fjarlægð að yfirborði hluta, neikvæð inni. ytri notar aðeins ysta flötinn hægra megin. */
  function fyllt(hlutir, { ytri = false, n = 3, kvardi = 3 } = {}) {
    const D = new Float32Array(N[0] * N[1] * N[2])
    for (const h of hlutir) { const L = skurdir(bp(h)); for (let k = 0; k < N[2]; k++) for (let j = 0; j < N[1]; j++) { const q = L[j + N[1] * k].sort((a, b) => a - b); if (!q.length) continue; if (ytri) { if (q[0] < 0) for (let i = Math.max(0, Math.ceil(q[0] - LO[0])); i < N[0]; i++) D[I(i, j, k)] = 1 } else for (let s = 0; s + 1 < q.length; s += 2) for (let i = Math.max(0, Math.ceil(q[s] - LO[0])); i <= Math.min(N[0] - 1, q[s + 1] - LO[0]); i++) D[I(i, j, k)] = 1 } }
    const f = les(mjuk(D, n)); return (x, y, z) => (0.5 - f(x, y, z)) * 2 * kvardi
  }
  /** Fjarlægð að marghyrningi í fletinum (z, y), neikvæð inni. Hornin eru mýkt með Catmull-Rom. */
  function form(p, k = 5) {
    const q = []; for (let i = 0; i < p.length; i++) { const [a, b, c, d] = [-1, 0, 1, 2].map((o) => p[(i + o + p.length) % p.length]); for (let j = 0; j < k; j++) { const t = j / k; q.push([0, 1].map((e) => 0.5 * (2 * b[e] + (c[e] - a[e]) * t + (2 * a[e] - 5 * b[e] + 4 * c[e] - d[e]) * t * t + (3 * b[e] - a[e] - 3 * c[e] + d[e]) * t ** 3))) } }
    const R = 0.5, z0 = -52, y0 = -152, nz = 360, ny = 352, G = new Float32Array(nz * ny)
    for (let i = 0; i < nz; i++) for (let j = 0; j < ny; j++) { const z = z0 + i * R, y = y0 + j * R; let d = 1e9, inni = false; for (let a = 0, b = q.length - 1; a < q.length; b = a++) { const [ax, ay] = q[b], [bx, by] = q[a], ex = bx - ax, ey = by - ay, t = Math.max(0, Math.min(1, ((z - ax) * ex + (y - ay) * ey) / (ex * ex + ey * ey || 1))); d = Math.min(d, Math.hypot(z - ax - t * ex, y - ay - t * ey)); if (ay > y !== by > y && z < ((bx - ax) * (y - ay)) / (by - ay) + ax) inni = !inni } G[i * ny + j] = inni ? -d : d }
    return (z, y) => { const a = Math.max(0, Math.min(nz - 1.001, (z - z0) / R)), b = Math.max(0, Math.min(ny - 1.001, (y - y0) / R)), i = Math.floor(a), j = Math.floor(b), u = a - i, v = b - j; return (G[i * ny + j] * (1 - v) + G[i * ny + j + 1] * v) * (1 - u) + (G[(i + 1) * ny + j] * (1 - v) + G[(i + 1) * ny + j + 1] * v) * u }
  }
  /** Rör eftir miðlínu í fletinum (z, y): [z, y, þykkt, hálf breidd] */
  function strengur(p) { return (x, y, z) => { let m = 1e9; for (let i = 0; i < p.length - 1; i++) { const a = p[i], b = p[i + 1], ez = b[0] - a[0], ey = b[1] - a[1], t = Math.max(0, Math.min(1, ((z - a[0]) * ez + (y - a[1]) * ey) / (ez * ez + ey * ey))), g = (k) => a[k] + (b[k] - a[k]) * t, d = Math.hypot(z - a[0] - t * ez, y - a[1] - t * ey) - g(2); m = smin(m, smax(d, Math.abs(x) - g(3), 2), 2) } return m } }
  /* Holin. */
  const NEF = form([[117, -33], [114, -22], [110, -12], [103, -1], [93, 8], [80, 10], [66, 8], [54, 3], [44, -3], [38, -9], [40, -25], [52, -25], [68, -25], [84, -25], [97, -24], [105, -26], [109, -34]])
  const KOK = form([[46, -9], [38, -7], [28, -7], [20, -9], [15, -14], [13, -30], [11.5, -45], [9.5, -60], [8, -75], [7, -90], [6.6, -104], [6.2, -114], [8.6, -114], [9.4, -104], [10.8, -98], [14.5, -95], [20, -94], [27, -92], [31.5, -86], [33, -80], [31, -74], [28.6, -69], [30, -62], [34, -53], [41, -45.5], [50, -41.5], [51, -33], [47, -26]])
  const MUNN = form([[102, -35], [104, -42], [103.6, -50], [101.5, -57], [98, -66], [94.5, -66], [92.5, -60], [88, -58], [80, -61], [77, -66], [74, -66], [79, -59], [85, -55.5], [87.5, -52.5], [86.5, -49.5], [80, -46], [70, -43], [60, -41], [50, -41.5], [44, -43.5], [44, -33], [54, -33], [68, -33.5], [80, -36.5], [87, -41], [92, -46.5], [98, -45], [100, -40]])
  const BARKI = form([[20, -93], [27, -91], [31, -96], [33, -100], [33.6, -103], [32, -108], [28, -114], [27, -122], [24, -138], [20, -156], [4, -156], [8, -138], [12.6, -122], [14.6, -114], [16, -107], [16.4, -101], [16, -96]])
  const VEL = form([[6.4, -108], [8.4, -108], [8, -118], [5, -136], [1.5, -156], [-1.5, -156], [2.5, -136], [5.6, -118]])
  const GOMUR = strengur([[50, -29, 4, 40], [38, -28.6, 3.6, 40], [30, -29.8, 3.4, 40], [24.4, -33, 3, 40], [21.5, -37, 2.6, 7], [20, -43, 1.9, 2.6]])
  const LOKB = strengur([[33, -97, 0.7, 2.5], [31, -88, 0.8, 5], [29, -78, 0.8, 8.5], [27.4, -70, 0.6, 7]]), LOK = (x, y, z) => LOKB(x, y, z - 0.012 * x * x) - 1.1
  const kula = (x, y, z, m, r) => (Math.hypot((x - m[0]) / r[0], (y - m[1]) / r[1], (z - m[2]) / r[2]) - 1) * Math.min(...r)
  /** Skeljarnar á hliðarvegg nefholsins: [z, y, hálf lengd, hæð, hve langt inn] */
  const SKEL = [[72, -16, 24, 5.2, 9], [66, -4, 19, 4.4, 9.5], [56, 4.6, 12, 3, 9]]
  const breiddKok = (z, y) => { const nef = 13 * threp(-46, -26, y), kok = 15.5 * (1 - threp(-46, -26, y)) * (1 - 0.5 * threp(-88, -108, y)); return nef + kok }
  const breiddMunn = (z, y) => 16 + 13 * threp(103, 78, z) + 0 * y
  /** Raddbönd og fellingar þrengja barkakýlið, vasinn á milli þeirra víkkar það. */
  const breiddBarki = (z, y) => { const g = (m, s) => Math.exp(-(((y - m) / s) ** 2)); return Math.max(1.4, 8.6 - 6.8 * g(-103.6, 1.5) - 4.4 * g(-98, 1.7) + 1.4 * g(-101, 0.9) + 1.6 * threp(-92, -84, y)) }
  /** Varirnar eru þykktar ofan á húðlíkaninu og rifan á milli þeirra er hluti af holinu. */
  const VARIR = (x, y, z) => { const b = 0.012 * x * x, h = threp(27, 12, Math.abs(x)); return smin((Math.hypot((z - 104.4 + b * 1.6) / 6.4, (y + 41.8 - b * 0.35) / 5.2) - 1) * 5.2 + 5 * (1 - h), (Math.hypot((z - 102.4 + b * 1.5) / 6.8, (y + 53 + b * 0.2) / 5.4) - 1) * 5.4 + 5 * (1 - h), 1) }
  const djup = fyllt(['FJ2810'], { ytri: true, n: 72, kvardi: 7.5 }), hudin = fyllt(['FJ2810'], { ytri: true, n: 4, kvardi: 3.6 }), hud = (x, y, z) => (z > 88 && y < -30 && y > -66 ? smin(hudin(x, y, z), VARIR(x, y, z), 3) : hudin(x, y, z))
  function loft(x, y, z) {
    const ax = Math.abs(x)
    let nef = smax(NEF(z, y), ax - 13.5, 4); for (const [sz, sy, l, h, inn] of SKEL) nef = smax(nef, -(kula(x, y, z, [-15, sy - 0.08 * (z - sz) + 0.9 * Math.sin(z * 0.21 + sy), sz], [inn, h, l]) + 0.7 * haus(x * 0.18, y * 0.18, z * 0.13) - 0.35), 1.2)
    let kok = smax(KOK(z, y), ax - breiddKok(z, y), 5)
    let munn = smax(MUNN(z, y), ax - breiddMunn(z, y), 5)
    // Holið er alltaf vel innan við húðina nema í nösinni og á milli varanna.
    const h = djup(x, y, z); nef = smax(nef, h + 3.6, 2); nef = smin(nef, smax(kula(x, y, z, [-6.6, -30, 109.5], [4.6, 7, 5.4]), ax - 11, 1), 2); munn = smax(munn, h + 3.6, 2); munn = smin(munn, smax(smax(Math.abs(y + 47.4 - 0.012 * x * x * 0.3) - 0.95, 99 - z, 1), ax - 22 + 0.2 * Math.max(0, z - 100), 1), 1)
    const skuti = smax(kula(x, y, z, [-3, 5.6, 35.5], [9, 5.6, 8.4]), ax - 9, 2)
    const barki = smax(BARKI(z, y), ax - breiddBarki(z, y), 1.6), vel = smax(VEL(z, y), ax - 7, 2)
    let d = smin(smin(nef, kok, 2), munn, 1.5); d = smax(d, -GOMUR(x, y, z), 1.2)
    // Kokeitlan liggur í hliðarveggnum á milli gómboganna og nefkokseitlan aftast í þaki nefkoksins.
    d = smax(d, -kula(x, y, z, [-15.5, -52, 24], [6.5, 10.5, 6.5]), 1.5); d = smax(d, -kula(x, y, z, [0, -8, 18.5], [8, 4.6, 5]), 1.5)
    // Gómbogarnir og op kokhlustarinnar.
    for (const m of [32, 17]) d = smax(d, -(Math.hypot(ax - 15.5, z - m - 0.12 * (y + 45)) - 2.6 + 3 * threp(-62, -72, y) + 3 * threp(-36, -28, y)), 1.5)
    d = smax(d, -kula(x, y, z, [-13.5, -13.5, 25], [4.4, 4.2, 5]), 1.2); d = smin(d, kula(x, y, z, [-13, -14.5, 27.4], [4.5, 2, 1.6]), 0.8)
    return Math.min(smin(smin(d, barki, 1.2), vel, 0.6), skuti)
  }
  const bein = fyllt(['FJ3265', 'FJ3386', 'FJ3309', 'FJ3394', 'FJ3200', 'FJ3272', 'FJ3378', 'FJ3269', 'FJ3375', 'FJ3273', 'FJ3379', 'FJ3289', 'FJ3176', 'FJ3177', 'FJ3161', 'FJ3164', 'FJ3167', 'FJ3170', 'FJ3172', 'FJ2772'], { n: 2, kvardi: 2 })
  const thof = fyllt(['FJ3202', 'FJ3213', 'FJ3218', 'FJ3219', 'FJ3220', 'FJ3221'], { n: 2, kvardi: 2 }), brjosk = fyllt(['FJ2808', 'FJ2769'], { n: 1, kvardi: 1.5 }), konnur = fyllt(['FJ2809', 'FJ2775', 'FJ2792'], { n: 1, kvardi: 1.5 })
  /** Hvar sneiðin er skorin af að ofan, aftan og neðan. */
  const jadar = (y, z) => smax(smax(y - 15 - 0.06 * (z - 60), -44 - z, 14), -146 - y, 14)
  const T2 = form([[88, -52.5], [87, -49], [80, -45.5], [70, -42.5], [60, -40.5], [50, -41], [41, -45], [33.5, -53], [29.5, -62], [28, -70], [31, -77], [38, -79], [44, -74], [58, -69.5], [72, -69], [78, -66], [78.5, -59], [85, -55]])
  const BOTN = form([[79, -69.5], [66, -72], [52, -74], [45, -77.5], [46, -82], [60, -84], [77, -81]]), HEILI = form([[70, 26], [58, 13], [44, 16], [30, 12], [22, 4], [12, -8], [2, -20], [-10, -24], [-30, -14], [-60, -6], [-60, 40], [60, 40]])
  const MAENA = strengur([[-12, -10, 7, 7], [-13, -30, 5.5, 6], [-16, -60, 5, 6], [-17, -100, 5, 6], [-14, -155, 5, 6]]), VODVI = form([[13.4, -16], [11.6, -30], [10, -45], [8, -60], [6.6, -75], [5.6, -90], [5.2, -110], [2.6, -130], [-1, -156], [-6, -156], [-1, -130], [2, -108], [3, -90], [4.6, -75], [5.6, -60], [7, -45], [8.6, -30], [10.6, -16]])
  const s = skjal(), s1 = 0.9, sneid = (x, hvar) => x - hvar, B = (n, f, lo, hi, r, m, sl = 2) => baeta(s, n, mykja(net(f, lo, hi, r), sl), m)
  const inn = (x, y, z) => smax(hud(x, y, z), jadar(y, z), 1.5), hol = (() => { const G = new Map(); return (x, y, z) => { const k = `${x.toFixed(2)},${y.toFixed(2)},${z.toFixed(2)}`; let v = G.get(k); if (v === undefined) { v = loft(x, y, z); if (G.size < 6e6) G.set(k, v) } return v } })()
  B('hold', (x, y, z) => Math.max(inn(x, y, z) + 1.7, 0.8 - hol(x, y, z), sneid(x, 0)), [-76, -148, -48], [2, 20, 122], s1, 46000)
  B('hud', (x, y, z) => { const d = inn(x, y, z), v = VARIR(x, y, z); if (v < 0.4) return 1; return Math.max(d, -2.2 - hud(x, y, z), jadar(y, z), 0.5 - hol(x, y, z), sneid(x, 0.35)) }, [-76, -148, -48], [2, 20, 124], s1, 30000)
  B('varir', (x, y, z) => Math.max(inn(x, y, z) - 0.05, -2.2 - hud(x, y, z), VARIR(x, y, z) - 0.6, 0.5 - hol(x, y, z), sneid(x, 0.35)), [-34, -64, 88], [2, -32, 116], 0.6, 9000)
  B('slim', (x, y, z) => { const d = hol(x, y, z); return Math.max(-d, d - 1.5, hud(x, y, z) + 1.2, jadar(y, z), sneid(x, 0.6)) }, [-32, -148, -6], [2, 14, 120], 0.6, 60000, 1)
  const flis = (n, f, lo, hi, r, m, hv, sl) => B(n, (x, y, z) => Math.max(f(x, y, z), jadar(y, z) + 0.4, 0.9 - hol(x, y, z), hud(x, y, z) + 2, -4 - x, sneid(x, hv)), [-5, ...lo], [1.4, ...hi], r, m, sl)
  flis('bein', bein, [-146, -46], [18, 110], 0.7, 26000, 0.5); flis('thof', thof, [-146, -20], [-50, 12], 0.7, 5000, 0.45); flis('brjosk', brjosk, [-124, 6], [-92, 44], 0.5, 6000, 0.65, 1); flis('hringir', (x, y, z) => { let m = 9; for (let i = 0; i < 6; i++) { const Y = -125 - i * 4.6, Z = 28.4 + (Y + 122) * 0.2; m = Math.min(m, (Math.hypot((y - Y) / 1.7, (z - Z) / 0.95) - 1) * 0.95) } return m }, [-150, 18], [-120, 32], 0.4, 3000, 0.6, 1); flis('konnur', konnur, [-108, 8], [-92, 20], 0.5, 2500, 0.65, 1)
  flis('tunga', (x, y, z) => T2(z, y), [-82, 24], [-38, 92], 0.6, 12000, 0.4); flis('botn', (x, y, z) => BOTN(z, y), [-88, 40], [-66, 82], 0.6, 4000, 0.35); flis('kokvodvi', (x, y, z) => VODVI(z, y), [-148, -10], [-12, 18], 0.6, 6000, 0.3)
  flis('heili', (x, y, z) => HEILI(z, y), [-28, -48], [18, 74], 0.8, 8000, 0.2); flis('maena', MAENA, [-148, -28], [0, 2], 0.7, 6000, 0.4)
  B('eitlur', (x, y, z) => Math.max(smin(kula(x, y, z, [-15.6, -52, 24], [6.7, 10.7, 6.7]), kula(x, y, z, [0, -8, 18.5], [8.2, 4.8, 5.2]), 0.1) + 0.5 * haus(x * 0.8, y * 0.8, z * 0.8) - 0.35, sneid(x, 0.75), -1.2 + (hol(x, y, z) > 2.2 ? hol(x, y, z) : 0)), [-24, -66, 8], [2, 0, 34], 0.5, 9000, 1)
  // Raddbandið og vasafellingin eru teiknuð sérstaklega svo þau sjáist í veggnum.
  const band = (Y, r, x0) => (x, y, z) => { const t = Math.max(0, Math.min(1, (z - 16.4) / 16)), a = Math.hypot(x - x0 + 1.4 * t * (x0 < -3 ? -0.4 : -1.1), (y - Y) * 1.05, z - 16.4 - 16 * t) - r; return a }
  B('raddband', (x, y, z) => Math.max(band(-103.4, 1.5, -3.6)(x, y, z), x + 0.4), [-8, -108, 12], [0, -100, 36], 0.35, 3000); B('fold', (x, y, z) => Math.max(band(-97.6, 1.9, -5.4)(x, y, z), x + 0.5), [-10, -102, 12], [0, -94, 36], 0.4, 3000)
  B('lok', (x, y, z) => Math.max(LOK(x, y, z), sneid(x, 0.7)), [-12, -101, 22], [2, -65, 38], 0.45, 7000); B('lokb', (x, y, z) => Math.max(LOKB(x, y, z - 0.012 * x * x), sneid(x, 0.95), -3 - x), [-4, -101, 22], [2, -65, 38], 0.35, 2500, 1)
  const kiki = (a) => a.map((k) => bp(`FJ${k}`)); baeta(s, 'efritennur', samein(...kiki([1275, 1276, 1277, 1278, 1279, 1280, 1281])), 7000); baeta(s, 'nedritennur', samein(...kiki([1268, 1269, 1270, 1271, 1272, 1273, 1274])), 7000)
  await skrifa('munnsnid', s[0])
}

/* ---------- Barkakýlið í sundur ---------- */
if (gera('barkakyli')) {
  const s = skjal(), B = (n, l, m, t = 0) => baeta(s, n, samein(...l.map((x) => bp(`FJ${x}`, t))), m, 0.01)
  B('skjoldur', [2808], 9000, 1); B('hringur', [2769], 6000, 1); B('konnur', [2775, 2792], 4000, 1); B('horn', [2776, 2793, 2773, 2795], 2600, 1); B('lok', [2770], 5000, 1); B('malbein', [2772], 4800, 1)
  B('himna', [2786, 2804, 2790, 2779, 2797], 6000); B('hringband', [2789], 1500); B('raddbond', [2787, 2805], 2500, 1); B('raddvodvi', [2788, 2806], 3000, 1)
  B('skjaldkonnu', [2784, 2785, 2802, 2803], 5000); B('hringskjaldar', [2783, 2801, 2781, 2799], 5000); B('opnari', [2782, 2800], 3500); B('lokari', [2778, 2796], 3000); B('thver', [2809, 2780, 2798], 4000); B('lokvodvi', [2774, 2791], 3000)
  const barki = bp('FJ2541'); { const P = barki.pos, T = []; for (let i = 0; i < barki.idx.length; i += 3) if ([0, 1, 2].every((k) => P[barki.idx[i + k] * 3 + 1] > -176)) T.push(barki.idx[i], barki.idx[i + 1], barki.idx[i + 2]); barki.idx = new Uint32Array(T) } baeta(s, 'barki', loop(barki), 9000, 0.004)
  await skrifa('barkakyli', s[0])
}

/* ---------- Tannbogarnir og tungan ---------- */
if (gera('tennur')) {
  const s = skjal(), B = (n, l, m) => baeta(s, n, samein(...l.map((x) => bp(`FJ${x}`, 1))), m, 0.002)
  B('efri_f', [1265, 1266, 1279, 1280], 7000); B('efri_a', [1267, 1281], 3500); B('efri_j', [1262, 1264, 1277, 1278], 7000); B('efri_m', [1261, 1263, 1275, 1276], 9000)
  B('nedri_f', [1258, 1259, 1272, 1273], 7000); B('nedri_a', [1260, 1274], 3500); B('nedri_j', [1255, 1257, 1269, 1271], 7000); B('nedri_m', [1254, 1256, 1268, 1270], 9000)
  B('efri_g', [1252], 9000); B('nedri_g', [1253], 9000); baeta(s, 'tunga', bp('FJ2761', 2), 26000, 0.002)
  await skrifa('tennur', s[0])
}

/* ---------- Tönn skorin í tvennt ---------- */
/** Fjarlægð að mýktum marghyrningi, reiknuð í töflu. */
function marghyrningur(p, lo, hi, R, k = 6) {
  const q = []; for (let i = 0; i < p.length; i++) { const [a, b, c, d] = [-1, 0, 1, 2].map((o) => p[(i + o + p.length) % p.length]); for (let j = 0; j < k; j++) { const t = j / k; q.push([0, 1].map((e) => 0.5 * (2 * b[e] + (c[e] - a[e]) * t + (2 * a[e] - 5 * b[e] + 4 * c[e] - d[e]) * t * t + (3 * b[e] - a[e] - 3 * c[e] + d[e]) * t ** 3))) } }
  const nx = Math.ceil((hi[0] - lo[0]) / R) + 1, ny = Math.ceil((hi[1] - lo[1]) / R) + 1, G = new Float32Array(nx * ny)
  for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) { const x = lo[0] + i * R, y = lo[1] + j * R; let d = 1e9, inni = false; for (let a = 0, b = q.length - 1; a < q.length; b = a++) { const [ax, ay] = q[b], [bx, by] = q[a], ex = bx - ax, ey = by - ay, t = Math.max(0, Math.min(1, ((x - ax) * ex + (y - ay) * ey) / (ex * ex + ey * ey || 1))); d = Math.min(d, Math.hypot(x - ax - t * ex, y - ay - t * ey)); if (ay > y !== by > y && x < ((bx - ax) * (y - ay)) / (by - ay) + ax) inni = !inni } G[i * ny + j] = inni ? -d : d }
  return (x, y) => { const a = Math.max(0, Math.min(nx - 1.001, (x - lo[0]) / R)), b = Math.max(0, Math.min(ny - 1.001, (y - lo[1]) / R)), i = Math.floor(a), j = Math.floor(b), u = a - i, v = b - j; return (G[i * ny + j] * (1 - v) + G[i * ny + j + 1] * v) * (1 - u) + (G[(i + 1) * ny + j] * (1 - v) + G[(i + 1) * ny + j + 1] * v) * u }
}
if (gera('tonn')) {
  const s = skjal(true), LO = [-13, -21], HI = [13, 11], M = (p) => marghyrningur(p, LO, HI, 0.1)
  const YTRI = M([[-4.6, 0], [-5.5, 2.4], [-5.4, 4.8], [-4.4, 6.7], [-3, 7.3], [-1.6, 6.5], [-0.1, 5.7], [1.5, 6.3], [2.9, 7.1], [4.3, 6.6], [5.4, 4.8], [5.6, 2.4], [4.7, 0], [4.7, -3], [4.5, -7], [3.8, -11], [3, -13.3], [2.3, -12.9], [1.9, -10], [1.3, -6.6], [0, -4.8], [-1.3, -6.6], [-1.9, -10], [-2.5, -13.2], [-3.2, -13.6], [-4, -11], [-4.5, -7], [-4.6, -3]])
  const KVIKA = M([[-2.1, 0.6], [-2.5, 2], [-2.75, 3.7], [-2, 2.9], [-1, 2.2], [0, 2], [1, 2.2], [2, 2.9], [2.75, 3.6], [2.5, 2], [2.1, 0.6], [2.6, -2.4], [3.1, -6], [3.15, -10], [2.95, -13.1], [2.7, -13.1], [2.6, -10], [2.3, -6], [1.5, -3], [0.7, -1.9], [0, -1.6], [-0.7, -1.9], [-1.5, -3], [-2.3, -6], [-2.75, -10], [-2.85, -13.4], [-3.1, -13.4], [-3.3, -10], [-3.1, -6], [-2.6, -2.4]])
  const o = (x, y, z) => YTRI(x, y) + 0.16 * z * z, kv = (x, y, z) => KVIKA(x, y) + 0.3 * z * z, thykkt = (y) => 0.28 + 1.55 * threp(0.1, 3.2, y) + 0.35 * threp(4, 7, y)
  const gh = (x) => -0.5 + 1.9 * Math.exp(-(((Math.abs(x) - 6) / 1.8) ** 2)) - 0.12 * Math.abs(Math.abs(x) - 6), topp = (x) => -2.3 - 0.05 * (Math.abs(x) - 5), B = (n, f, r, m, sl = 1, z0 = -7.5) => baeta(s, n, mykja(net(f, [-12, -19.6, z0], [12, 9, 1], r), sl), m, 0.004)
  const kassi = (x, y, z, h) => Math.max(smax(Math.abs(x) - 11 - 0.25 * Math.sin(y * 0.7), -18.6 - y, 1.2), z - h, -6.8 - z)
  B('glerungur', (x, y, z) => { const d = o(x, y, z); return Math.max(d, -d - thykkt(y), -0.1 - y, z - 0.06) }, 0.17, 22000); B('sement', (x, y, z) => { const d = o(x, y, z); return Math.max(d, -d - 0.3, y - 0.05, z - 0.04) }, 0.15, 16000)
  B('tannbein', (x, y, z) => { const d = o(x, y, z); return Math.max(d + (y > -0.05 ? thykkt(y) : 0.28), 0.02 - kv(x, y, z), z) }, 0.17, 24000); B('kvika', (x, y, z) => Math.max(kv(x, y, z), z + 0.02), 0.13, 12000)
  B('slidur', (x, y, z) => { const d = o(x, y, z); return Math.max(d - 0.62, 0.02 - d, y - topp(x) - 0.3, z + 0.02) }, 0.17, 14000); B('bein', (x, y, z) => smax(Math.max(kassi(x, y, z, 0), 0.6 - o(x, y, z)), y - topp(x), 0.6), 0.22, 26000)
  B('gomur', (x, y, z) => smax(Math.max(kassi(x, y, z, 0.05), 0.1 + 0.5 * threp(0.1, 0.9, y) - o(x, y, z), topp(x) - y), y - gh(x), 0.5), 0.2, 16000)
  await skrifa('tonn', s[0])
}

/* ---------- Barkakýlisopið séð ofan frá ---------- */
if (gera('raddop')) {
  // x er til hliðar, y fram að barkakýlisloki og z upp. Raddböndin sjálf eru hreyfð í vafranum (src/munnur/Raddbond.tsx). Mál í mm.
  const s = skjal(true), B = (n, f, lo, hi, r, m) => baeta(s, n, mykja(net(f, lo, hi, r), 2), m, 0.004)
  const hv = (z) => 9.8 - 1.9 * Math.exp(-(((z - 4.2) / 1.7) ** 2)) + 1.6 * threp(7, 15, z), hl = (z) => 13 + 1.5 * threp(4, 12, z)
  const gat = (x, y, z) => { const a = hv(z), b = hl(z), q = Math.hypot(x / a, (y + 1.6) / b); return z > -1 ? (q - 1) * Math.min(a, b) : 1e3 }, barki = (x, y, z) => Math.hypot(x, (y + 1) * 0.92) - 8.2 - 0.45 * Math.cos(z * 1.5) - 0.9 * threp(-9, -1, z)
  const kula = (x, y, z, m, r) => (Math.hypot((x - m[0]) / r[0], (y - m[1]) / r[1], (z - m[2]) / r[2]) - 1) * Math.min(...r)
  const bolur = (x, y, z) => { const ax = Math.abs(x), ytra = Math.hypot(x / 25, (y + 1) / 24) - 1; let d = smax(ytra * 22, z - 6.4 - 0.004 * (x * x + y * y), 4); const w = Math.atan2(y + 1, ax * 1.18), R = Math.hypot(ax * 1.18, y + 1), har = 8.4 + 4.6 * threp(-0.6, 1, w) + 1.6 * threp(-0.7, -1.2, w); d = smin(d, smax(Math.abs(R - 13.6) - 2.1, z - har, 3), 3); d = smax(d, -kula(ax, y, z, [17.6, -8, 5.5], [3.4, 9, 6]), 3); return smax(d, -10 - z, 1) }
  B('op', (x, y, z) => { const d = bolur(x, y, z) - 0.5 * haus(x * 0.35, y * 0.35, z * 0.35); return smax(smax(d, -gat(x, y, z), 1.4), z < 0 ? -barki(x, y, z) : -9, 0.8) }, [-27, -27, -10], [27, 26, 18], 0.55, 60000)
  B('barki', (x, y, z) => { const d = barki(x, y, z); return Math.max(-d, d - 1.4, z + 9, -58 - z) }, [-11, -13, -60], [11, 12, -7], 0.6, 22000)
  B('lok', (x, y, z) => { const b = threp(8, 25, z), yy = y - 14.2 + 2.6 * b + 0.028 * x * x, br = 10.5 * Math.max(0.001, 1 - Math.abs((z - 12) / 14) ** 3) ** 0.42; return smax(smax(Math.abs(yy) - 1.3, Math.abs(x) - br, 1.6), z - 24.4, 1.6) }, [-14, 6, 2], [14, 20, 28], 0.5, 9000)
  await skrifa('raddop', s[0])
}
