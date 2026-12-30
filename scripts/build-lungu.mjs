// BRÁÐABIRGÐA: lungnablodra, ondunarhimna og lungun og geirarnir sem eru reiknaðir hér er reiknað í kóða og á að smíða í Blender síðar, í sömu hnitum og með sömu nöfnum.
// Lungun. Berkjur og æðar eru úr BodyParts3D (CC BY 4.0), sameinaðar og einfaldaðar. Lungun sjálf eru reiknuð úr rýminu á milli rifja, þindar og hjarta í sama safni.
// Lungnageirarnir eru reiknaðir: hver hluti blaðsins fylgir þeirri geiraberkju sem er næst.
// Lungnablaðran og öndunarhimnan eru eigin líkön, reiknuð úr málunum hér að neðan.
// node scripts/build-lungu.mjs <mappa með isa/ og po/> [geirar aedar bladra himna]  ->  likon/*.glb
import fs from 'node:fs'
import { Document, NodeIO } from '@gltf-transform/core'
import { MeshoptSimplifier } from 'meshoptimizer'
import { haus, mykja, net, smin, vigrar } from './form.mjs'

await MeshoptSimplifier.ready
const BP = process.argv[2], HVAD = process.argv.slice(3), gera = (n) => !HVAD.length || HVAD.includes(n)
const BPL = 'BodyParts3D, © The Database Center for Life Science licensed under CC Attribution 4.0 International (breytt). Geirar og fleiðra: Líkaminn', EIGIN = 'Líkaminn'
const skjal = (l) => { const d = new Document(); d.getRoot().getAsset().copyright = l; return [d, d.createBuffer(), d.createScene()] }
const skrifa = async (n, d) => { await new NodeIO().write(`likon/${n}.glb`, d); console.log('->', n, (fs.statSync(`likon/${n}.glb`).size / 1e6).toFixed(2), 'MB') }
function baeta([d, b, s], nafn, { pos, idx }, mark, villa = 0.01, u) {
  if (mark && idx.length > mark * 3) idx = MeshoptSimplifier.simplify(idx, pos, 3, mark * 3, villa)[0]
  const kort = new Map(), P = [], J = new Uint32Array(idx.length); idx.forEach((v, i) => { if (!kort.has(v)) { kort.set(v, P.length / 3); P.push(pos[v * 3], pos[v * 3 + 1], pos[v * 3 + 2]) } J[i] = kort.get(v) })
  const p = new Float32Array(P), acc = (t, a) => d.createAccessor().setType(t).setArray(a).setBuffer(b), pr = d.createPrimitive().setAttribute('POSITION', acc('VEC3', p)).setAttribute('NORMAL', acc('VEC3', vigrar(p, J))).setIndices(acc('SCALAR', p.length / 3 < 65536 ? new Uint16Array(J) : J))
  if (u) { const q = new Float32Array((p.length / 3) * 2); for (let i = 0; i < p.length / 3; i++) q[i * 2] = u(p[i * 3], p[i * 3 + 1], p[i * 3 + 2]); pr.setAttribute('TEXCOORD_0', acc('VEC2', q)) }
  s.addChild(d.createNode(nafn).setMesh(d.createMesh(nafn).addPrimitive(pr))); console.log(nafn.padEnd(18), J.length / 3)
}
const threp = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t) }
const smax = (a, b, k) => -smin(-a, -b, k)

/* ---------- BodyParts3D ---------- */
const H = {}
for (const f of ['isa', 'partof']) for (const l of fs.readFileSync(`${BP}/${f}_element_parts.txt`, 'utf8').split('\n')) { const a = l.trim().split('\t'); if (a.length === 3) (H[a[1]] ??= new Set()).add(a[2]) }
/** Hlutur í hnitakerfi ondun.glb. 1 eining er 10 cm. */
function bp(skra) {
  const f = ['isa/isa_BP3D_4.0_obj_99', 'po/partof_BP3D_4.0_obj_99'].map((d) => `${BP}/${d}/${skra}.obj`).find((x) => fs.existsSync(x)), P = [], m = new Map(), k = [], T = []
  for (const l of fs.readFileSync(f, 'utf8').split('\n')) {
    if (l.startsWith('v ')) { const [x, y, z] = l.trim().split(/\s+/).slice(1).map(Number), s = [x, y, z].map((v) => v.toFixed(2)).join(); if (!m.has(s)) { m.set(s, P.length / 3); P.push(x / 100, (z - 850) / 100, (-y - 90) / 100) } k.push(m.get(s)) }
    else if (l.startsWith('f ')) { const q = l.trim().split(/\s+/).slice(1).map((x) => k[parseInt(x) - 1]); for (let i = 1; i < q.length - 1; i++) if (q[0] !== q[i] && q[i] !== q[i + 1] && q[0] !== q[i + 1]) T.push(q[0], q[i], q[i + 1]) }
  }
  return { pos: new Float32Array(P), idx: new Uint32Array(T) }
}
const samein = (g) => { const P = [], T = []; for (const x of g) { const n = P.length / 3; for (const v of x.pos) P.push(v); for (const v of x.idx) T.push(v + n) } return { pos: new Float32Array(P), idx: new Uint32Array(T) } }
const ut = (d, n) => { const m = d.getRoot().listNodes().find((x) => x.getName() === n), p = m.getMesh().listPrimitives()[0]; return { pos: Float32Array.from(p.getAttribute('POSITION').getArray()), idx: Uint32Array.from(p.getIndices().getArray()) } }

/* ---------- Lungun sjálf, geirar og fleiðra ---------- */
// BodyParts3D á berkjur og æðar en ekkert lungnayfirborð. Lungun eru því reiknuð úr rýminu innan við rifin, ofan við þindina og utan við hjarta, æðar og hrygg.
// Skorurnar fylgja Gray's bls. 169: sú skásetta frá Th4 að aftan niður á 6. rif að framan og sú lárétta eftir 4. rifjabili hægra megin.
const BLAD = { lungaHE: 'upper lobe part of right bronchial tree', lungaHM: 'middle lobe part of right bronchial tree', lungaHN: 'lower lobe part of right bronchial tree', lungaVE: 'upper lobe part of left bronchial tree', lungaVN: 'lower lobe part of left bronchial tree' }
const GEIRAR = {
  lungaHE: { H1: 'right apical', H2: 'right posterior', H3: 'right anterior' }, lungaHM: { H4: 'lateral', H5: 'medial' },
  lungaHN: { H6: 'right superior', H7: 'right medial basal', H8: 'right anterior basal', H9: 'right lateral basal', H10: 'right posterior basal' },
  lungaVE: { V12: ['left apical', 'left posterior'], V3: 'left anterior', V4: 'superior lingular', V5: 'inferior lingular' },
  lungaVN: { V6: 'left superior', V7: 'left medial basal', V8: 'left anterior basal', V9: 'left lateral basal', V10: 'left posterior basal' },
}
/** Grófur hlutur hvers geira af rúmmáli blaðsins. Notaður til að jafna mörkin, því tréð í líkaninu er misþétt. */
const HLUTUR = { H1: 0.3, H2: 0.32, H3: 0.38, H4: 0.45, H5: 0.55, H6: 0.27, H7: 0.1, H8: 0.2, H9: 0.18, H10: 0.25, V12: 0.4, V3: 0.27, V4: 0.17, V5: 0.16, V6: 0.27, V7: 0.12, V8: 0.2, V9: 0.17, V10: 0.24 }
if (gera('geirar')) {
  const io = new NodeIO(), D = await io.read('likon/ondun.glb'), L = await io.read('likon/liffaeri.glb'), s = skjal(BPL), tre = H['tracheobronchial tree'], sla = H['pulmonary arterial tree'], midjur = {}
  const pkt = (g, sk = 1) => { const P = []; for (let i = 0; i < g.pos.length; i += 3 * sk) P.push([g.pos[i], g.pos[i + 1], g.pos[i + 2]]); return P }, bland = (a, b, t) => a + (b - a) * t
  /** Þrívítt net með mýkingu og línulegri brúun. */
  const reitir = (lo, hi, R, f) => { const n = lo.map((a, k) => Math.ceil((hi[k] - a) / R) + 1), A = new Float32Array(n[0] * n[1] * n[2]); if (f) for (let c = 0; c < n[2]; c++) for (let b = 0; b < n[1]; b++) for (let a = 0; a < n[0]; a++) A[a + n[0] * (b + n[1] * c)] = f(lo[0] + a * R, lo[1] + b * R, lo[2] + c * R); return { A, lo, hi, n, R } }
  const mykt = (g, umf) => { const sk = [1, g.n[0], g.n[0] * g.n[1]]; let A = g.A; for (let u = 0; u < umf; u++) for (const d of sk) { const B = A.slice(); for (let i = d; i < A.length - d; i++) B[i] = (A[i - d] + 2 * A[i] + A[i + d]) / 4; A = B } return { ...g, A } }
  const lesa = ({ A, lo, n, R }) => (x, y, z) => { const p = [(x - lo[0]) / R, (y - lo[1]) / R, (z - lo[2]) / R], i = p.map((v, k) => Math.max(0, Math.min(n[k] - 2, Math.floor(v)))), t = p.map((v, k) => Math.max(0, Math.min(1, v - i[k]))), g = (a, b, c) => A[i[0] + a + n[0] * (i[1] + b + n[1] * (i[2] + c))]; return bland(bland(bland(g(0, 0, 0), g(1, 0, 0), t[0]), bland(g(0, 1, 0), g(1, 1, 0), t[0]), t[1]), bland(bland(g(0, 0, 1), g(1, 0, 1), t[0]), bland(g(0, 1, 1), g(1, 1, 1), t[0]), t[1]), t[2]) }
  const fjar = (P, lo, hi, G, umf) => lesa(mykt(reitir(lo, hi, G, (x, y, z) => { let m = 1e9; for (const p of P) { const d = (p[0] - x) ** 2 + (p[1] - y) ** 2 + (p[2] - z) ** 2; if (d < m) m = d } return Math.sqrt(m) }), umf))
  const rif = pkt(ut(D, 'rif')), hjp = pkt(ut(L, 'hjarta'), 6), stofnar = [...['FJ1931', 'FJ3417'].flatMap((i) => pkt(bp(i), 4)), ...pkt(ut(D, 'hryggur'), 3)].filter((p) => p[1] > 2.4 && p[1] < 5.6), thind = pkt(ut(D, 'thind'))
  // Þindin sem hæðarkort, mýkt.
  const TL = [-1.5, -1], TR = 0.05, tn = [61, 49], TH = new Float32Array(tn[0] * tn[1]).fill(-9); for (const [x, y, z] of thind) { const i = Math.round((x - TL[0]) / TR), j = Math.round((z - TL[1]) / TR), k = i + tn[0] * j; if (y > TH[k]) TH[k] = y }
  let T2 = TH; for (let u = 0; u < 60; u++) { const Q = T2.slice(); for (let j = 1; j < tn[1] - 1; j++) for (let i = 1; i < tn[0] - 1; i++) { const k = i + tn[0] * j; if (u > 40 || TH[k] < 0) { let m = 0, w = 0; for (const d of [0, 1, -1, tn[0], -tn[0]]) if (T2[k + d] > 0) { m += T2[k + d]; w++ } if (w) Q[k] = m / w } } T2 = Q }
  const thhaed = (x, z) => { const a = Math.max(0, Math.min(tn[0] - 2.001, (x - TL[0]) / TR)), b = Math.max(0, Math.min(tn[1] - 2.001, (z - TL[1]) / TR)), i = Math.floor(a), j = Math.floor(b), g = (p, q) => T2[i + p + tn[0] * (j + q)]; return bland(bland(g(0, 0), g(1, 0), a - i), bland(g(0, 1), g(1, 1), a - i), b - j) }
  const lobar = {}
  for (const sg of [-1, 1]) {
    // Innra borð rifjanna sem geisli frá miðju brjósthelmingsins, eftir hæð og stefnu.
    const cx = (y) => sg * (0.64 - 0.2 * threp(4.2, 4.8, y)), cz = -0.05, N = 96, Y0 = 2.2, DY = 0.03, NY = 104, rad = []
    for (let q = 0; q < NY; q++) { const y = Y0 + q * DY, mn = new Array(N).fill(9); for (const p of rif) if (Math.abs(p[1] - y) < 0.15) { const dx = p[0] - cx(y), dz = p[2] - cz, d = Math.hypot(dx, dz); if (d > 0.16) { const k = ((Math.round((Math.atan2(dz, dx) / 6.28319) * N) % N) + N) % N; if (d < mn[k]) mn[k] = d } } rad.push(mn) }
    const rm = rad.map((_, q) => Array.from({ length: N }, (_, k) => { let S = 0, w = 0; for (let a = -4; a <= 4; a++) for (let b = -6; b <= 6; b++) { const v = rad[Math.max(0, Math.min(NY - 1, q + a))][(k + b + N) % N]; if (v < 8) { const g = Math.exp(-(a * a) / 7 - (b * b) / 10); S += v * g; w += g } } return w > 0.4 ? S / w : 1.6 }))
    const geisli = (y, a) => { const q = Math.max(0, Math.min(NY - 1.001, (y - Y0) / DY)), k = (((a / 6.28319) * N) % N + N) % N, i = Math.floor(q), j = Math.floor(k); return bland(bland(rm[i][j], rm[i][(j + 1) % N], k - j), bland(rm[i + 1][j], rm[i + 1][(j + 1) % N], k - j), q - i) }
    const lo = [sg < 0 ? -1.4 : 0.02, 2.2, -1], hi = [sg < 0 ? -0.02 : 1.4, 5.4, 1.3], dh = fjar(hjp, lo, hi, 0.05, 2), ds = fjar(stofnar, lo, hi, 0.05, 1)
    /** Fjarlægð að yfirborði lungans, neikvæð inni. bil er rýmið sem fleiðran bætir við að utan og laegst færir neðri brúnina niður. */
    const lunga = (x, y, z, bil, laegst) => {
      const dx = x - cx(y), dz = z - cz, topp = 5.2 + bil, k = y > 4.55 ? Math.sqrt(Math.max(0.0004, 1 - ((y - 4.55) / (topp - 4.55)) ** 2.6)) : 1
      let d = Math.hypot(dx, dz) - (Math.min(geisli(Math.min(y, 4.84), Math.atan2(dz, dx)), 1.5 - 1.06 * threp(4.45, 5.02, y)) - 0.03 + bil) * k
      d = smax(d, thhaed(x, z) + 0.05 - bil - y, 0.08); d = smax(d, y - topp, 0.1); d = smax(d, 0.17 + 0.05 * threp(0.1, 0.5, z) - bil * 0.6 - Math.abs(x), 0.08)
      d = smax(d, 0.055 - bil * 0.6 - dh(x, y, z), 0.05); d = smax(d, 0.06 - bil * 0.5 - ds(x, y, z), 0.08); const e = Math.hypot((x - 0.2) / 0.46, (y - 3.72) / 0.48, (z - 0.33) / 0.43) - 1; d = smax(d, -e * 0.45 - bil * 0.5, 0.05)
      return smax(d, 3.2 - 0.36 * threp(0.8, -0.55, z) - 0.16 * threp(0.45, 1.1, Math.abs(x)) - laegst - y, 0.07) // rif 6 að framan, rif 8 á hlið og Th10 að aftan
    }
    const F = mykt(reitir(lo, hi, 0.024, (x, y, z) => Math.max(-0.1, Math.min(0.1, lunga(x, y, z, 0, 0)))), 2), f = lesa(F), nu = Object.keys(BLAD).filter((b) => b[5] === (sg < 0 ? 'H' : 'V'))
    const tr = Object.fromEntries(nu.map((b) => [b, fjar([...H[BLAD[b]]].flatMap((e) => pkt(bp(e), 12)), lo, hi, 0.06, 6)]))
    const skor = (a, b, x, y, z) => { const v = (a.reduce((m, k) => Math.min(m, tr[k](x, y, z)), 9) - b.reduce((m, k) => Math.min(m, tr[k](x, y, z)), 9)); return Math.max(-0.3, Math.min(0.3, v)) }
    // Neikvætt ofan við skoruna.
    const ska = (x, y, z) => (sg < 0 ? 3.93 - 0.86 * z : 4.0 - 0.95 * z) + 0.05 * Math.sin(z * 4 + x * 2) - y, lar = (x, y, z) => 3.98 + 0.06 * Math.sin(x * 4) - 0.05 * z - y
    const E = (x, y, z) => ska(x, y, z) * 0.55 + 0.3 * skor(nu.filter((k) => !k.endsWith('N')), [nu.at(-1)], x, y, z), M = (x, y, z) => lar(x, y, z) * 0.7 + 0.25 * skor(['lungaHE'], ['lungaHM'], x, y, z), BIL = 0.007
    const hluti = { lungaHE: (x, y, z) => Math.max(E(x, y, z), M(x, y, z)), lungaHM: (x, y, z) => Math.max(E(x, y, z), -M(x, y, z)), lungaHN: (x, y, z) => -E(x, y, z), lungaVE: E, lungaVN: (x, y, z) => -E(x, y, z) }
    for (const b of nu) lobar[b] = { f: (x, y, z) => smax(f(x, y, z), hluti[b](x, y, z) + BIL, 0.03), lo, hi, sg }
    const P = lesa(mykt(reitir(lo, hi, 0.03, (x, y, z) => Math.max(-0.12, Math.min(0.12, lunga(x, y, z, 0.035, 0.42)))), 2)); baeta(s, sg < 0 ? 'fleidraH' : 'fleidraV', mykja(net(P, lo, hi, 0.035), 4), 9000, 0.004)
  }
  const rodull = D.getRoot()
  for (const [blad, gr] of Object.entries(GEIRAR)) {
    const { f, lo, hi } = lobar[blad], K = Object.keys(gr), heil = mykja(net(f, lo, hi, 0.024), 4), J = MeshoptSimplifier.simplify(heil.idx, heil.pos, 3, 9000 * 3, 0.003)[0]
    // Blaðið sjálft fer í ondun.glb og kemur í stað þess gamla.
    { const kort = new Map(), Q = [], I = J.map((v) => { if (!kort.has(v)) { kort.set(v, Q.length / 3); Q.push(heil.pos[v * 3], heil.pos[v * 3 + 1], heil.pos[v * 3 + 2]) } return kort.get(v) }), p = new Float32Array(Q), pr = rodull.listNodes().find((n) => n.getName() === blad).getMesh().listPrimitives()[0]; for (const t of pr.listSemantics()) if (t !== 'POSITION' && t !== 'NORMAL') pr.setAttribute(t, null); pr.getAttribute('POSITION').setArray(p); pr.getAttribute('NORMAL').setArray(vigrar(p, I)); pr.getIndices().setArray(new Uint16Array(I)); console.log(blad, I.length / 3) }
    const TF0 = K.map((k) => fjar([gr[k]].flat().flatMap((x) => [...H[`${x} bronchopulmonary segment`]]).filter((e) => tre.has(e) || sla.has(e)).flatMap((e) => { const g = bp(e); return pkt(g, Math.max(1, Math.floor(g.pos.length / 480))) }), lo, hi, 0.05, 5))
    const vogt = K.map(() => 0), syni = []; for (let q = 0; q < 3e5 && syni.length < 6000; q++) { const p = lo.map((v, k) => v + Math.random() * (hi[k] - v)); if (f(...p) < 0) syni.push(TF0.map((g) => g(...p))) }
    for (let u = 0; u < 120; u++) { const N = K.map(() => 0); for (const d of syni) { let b = 0; d.forEach((v, i) => { if (v - vogt[i] < d[b] - vogt[b]) b = i }); N[b]++ } K.forEach((k, i) => { vogt[i] += 0.1 * (HLUTUR[k] - N[i] / syni.length) }); if (u === 119) console.log(blad, K.map((k, i) => `${k} ${(N[i] / syni.length).toFixed(2)} ${vogt[i].toFixed(2)}`).join('  ')) }
    const TF = TF0.map((g, i) => (x, y, z) => g(x, y, z) - vogt[i])
    K.forEach((k, i) => {
      const g = mykja(net((x, y, z) => { const o = f(x, y, z); if (o > 0.03) return o; let m = 1e9; TF.forEach((t, j) => { if (j !== i) m = Math.min(m, t(x, y, z)) }); return smax(o, (TF[i](x, y, z) - m) * 0.5 + 0.006, 0.03) }, lo, hi, 0.026), 4), m = [0, 0, 0]
      for (let q = 0; q < g.pos.length; q++) m[q % 3] += g.pos[q] / (g.pos.length / 3); midjur[k] = m.map((v) => +v.toFixed(3)); baeta(s, k, g, 5200, 0.004)
    })
  }
  await io.write('likon/ondun.glb', D); fs.writeFileSync('src/ondun/midjur.json', JSON.stringify(midjur)); await skrifa('geirar', s[0])
}

/* ---------- Lungnaæðar ---------- */
if (gera('aedar')) {
  const ilunga = (g) => { let y = 0; for (let i = 1; i < g.pos.length; i += 3) y += g.pos[i]; return y / (g.pos.length / 3) > 2.6 }, s = skjal(BPL), dal = (m) => (x, y, z) => Math.hypot(x - m[0], y - m[1], z - m[2]) / 10, safn = (n) => [...new Set(n.flatMap((k) => [...H[k]]))]
  const stofn = bp([...H['pulmonary trunk']][0]), m = [0, 0, 0]; let nedst = 1e9; for (let i = 0; i < stofn.pos.length; i += 3) if (stofn.pos[i + 1] < nedst) { nedst = stofn.pos[i + 1]; for (let k = 0; k < 3; k++) m[k] = stofn.pos[i + k] } console.log('stofn', m)
  baeta(s, 'stofn', stofn, 4000, 0.004, dal(m))
  for (const [k, e] of [['H', 'right'], ['V', 'left']]) { baeta(s, 'slag' + k, samein(safn([`${e} pulmonary artery`]).map(bp).filter(ilunga)), 28000, 0.004, dal(m)); baeta(s, 'blaa' + k, samein(safn([`${e} superior pulmonary vein`, `${e} inferior pulmonary vein`]).map(bp)), 22000, 0.004, dal([0.12, 3.95, -0.05])) }
  await skrifa('lungnaaedar', s[0])
}

/* ---------- Lungnablaðra, opin að framan ---------- */
if (gera('bladra')) {
  // Radíus blöðrunnar er 3 einingar (0,1 mm). Háræðarnar bunga út og veggurinn er örþunnur á milli.
  const s = skjal(EIGIN), GA = Math.PI * (3 - Math.sqrt(5)), pkt = Array.from({ length: 30 }, (_, i) => { const y = 1 - (2 * i + 1) / 30, r = Math.sqrt(1 - y * y); return [Math.cos(i * GA) * r, y, Math.sin(i * GA) * r] })
  // Háræðanetið liggur þar sem tvær næstu miðjur eru jafnlangt í burtu.
  const net2 = (x, y, z) => { const l = Math.hypot(x, y, z) || 1; let a = 9, b = 9; for (const p of pkt) { const d = Math.acos(Math.max(-1, Math.min(1, (p[0] * x + p[1] * y + p[2] * z) / l))); if (d < a) { b = a; a = d } else if (d < b) b = d } return ((b - a) / 2) * 3.2 }
  const T2 = [[-1.9, -1.35, -1.9], [2.25, 0.5, -1.95], [0.6, -2.7, -1.15]].map((p) => { const l = Math.hypot(...p); return p.map((v) => (v / l) * 2.98) })
  const op = (x, y, z) => smin(Math.hypot(x, y - 3.2, z) - 0.95, -9 + 18 * threp(0, 0.01, y < 2 ? 1 : 0), 0.01), skurd = (x, y, z) => 0.55 + 0.04 * Math.sin(x * 2) - z
  const nalaegt = (x, y, z) => Math.min(...T2.map((p) => Math.hypot(x - p[0], y - p[1], z - p[2])))
  const B = (n, f, r, k, sl = 2) => baeta(s, n, mykja(net((x, y, z) => smax(f(x, y, z), -skurd(x, y, z), 0.05), [-4.1, -4.1, -4.1], [4.1, 4.3, 1], r), sl), k, 0.003)
  B('veggur', (x, y, z) => { const r = Math.hypot(x, y, z), h = net2(x, y, z); let d = Math.abs(r - 3.06) - 0.055; d = smin(d, Math.hypot(r - 3.3, h) - 0.33, 0.1); return smax(smax(d, -(Math.hypot(r - 3.3, h) - 0.25), 0.03), -(Math.hypot(x, z) - 0.92 + (y < 0 ? 9 : 0)), 0.08) }, 0.055, 90000)
  B('blod', (x, y, z) => { const r = Math.hypot(x, y, z); return smax(Math.hypot(r - 3.3, net2(x, y, z)) - 0.23, -(Math.hypot(x, z) - 1.2 + (y < 0 ? 9 : 0)), 0.05) }, 0.06, 34000)
  B('gerd2', (x, y, z) => { const d = nalaegt(x, y, z), r = Math.hypot(x, y, z); return smax(d - 0.52 + 0.05 * haus(x * 5, y * 5, z * 5), r - 3.02, 0.12) }, 0.045, 14000)
  B('korn', (x, y, z) => { const r = Math.hypot(x, y, z); let m = 9; T2.forEach((p, i) => { for (let k = 0; k < 7; k++) { const a = k * 2.4 + i, b = Math.sin(k * 1.7 + i), q = [p[0] * 0.95 + 0.27 * Math.cos(a) * Math.cos(b), p[1] * 0.95 + 0.27 * Math.sin(b), p[2] * 0.95 + 0.27 * Math.sin(a) * Math.cos(b)]; m = Math.min(m, Math.hypot(x - q[0], y - q[1], z - q[2]) - 0.085) } }); return smax(m, r - 3, 0.02) }, 0.035, 9000, 1)
  B('filma', (x, y, z) => { const r = Math.hypot(x, y, z), d = nalaegt(x, y, z); return smax(Math.abs(r - 2.9 + 0.42 * Math.exp(-((d / 0.45) ** 4))) - 0.05, -(Math.hypot(x, z) - 1.02 + (y < 0 ? 9 : 0)), 0.05) }, 0.06, 26000)
  await skrifa('lungnablodra', s[0])
}

/* ---------- Öndunarhimnan í sneið ---------- */
if (gera('himna')) {
  // Sneið þvert á háræð. Lögin eru þykkt ýkt svo hægt sé að greina þau. x er eftir háræðinni, y upp í blöðruna.
  const s = skjal(EIGIN), L = 8.2, alda = (x, z) => 0.09 * Math.sin(x * 0.9 + 0.6) + 0.05 * Math.sin(x * 2.1 + z) + 0.05 * Math.sin(z * 1.4), kj = (x, z, a) => a.reduce((m, [c, h, w]) => m + h * Math.exp(-(((x - c) / w) ** 2) - ((z / 1.5) ** 2)), 0)
  const TH = [[-4.6, 0.62, 0.85], [5.4, 0.55, 0.85]], AE = [[1.9, -0.55, 0.8], [-7, -0.5, 0.8]]
  // Mörk laga ofan frá: vökvafilma, þekja, grunnhimna, millivefur, grunnhimna, æðaþel.
  const m1 = (x, z) => 2.42 + alda(x, z) + kj(x, z, TH), m0 = (x, z) => m1(x, z) + 0.26 - 0.1 * kj(x, z, TH), m2 = (x, z) => 2.02 + alda(x, z), m3 = (x, z) => 1.86 + alda(x, z), m4 = (x, z) => 1.52 + alda(x, z) * 0.8, m5 = (x, z) => 1.36 + alda(x, z) * 0.8, m6 = (x, z) => 1.02 + alda(x, z) * 0.5 + kj(x, z, AE)
  const plata = (a, b) => (x, y, z) => Math.max(y - a(x, z), b(x, z) - y), kassi = (x, z) => Math.max(Math.abs(x) - L, Math.abs(z) - 1.7), B = (n, f, r, k, y0, y1) => baeta(s, n, mykja(net((x, y, z) => smax(f(x, y, z) * 0.9, kassi(x, z), 0.05), [-L - 0.2, y0, -1.9], [L + 0.2, y1, 1.9], r), 2), k, 0.002)
  const kjarni = (x, y, z, c, w, h, y2) => (Math.hypot((x - c) / w, (y - y2) / h, z / 1.1) - 1) * h, g = 0.012
  B('thekja', plata((x, z) => m1(x, z) - g, (x, z) => m2(x, z) + g), 0.055, 26000, 1.6, 3.4); B('grunnur1', plata((x, z) => m2(x, z) - g, (x, z) => m3(x, z) + g), 0.045, 14000, 1.6, 2.4); B('millivefur', plata((x, z) => m3(x, z) - g, (x, z) => m4(x, z) + g), 0.055, 14000, 1.2, 2.2); B('grunnur2', plata((x, z) => m4(x, z) - g, (x, z) => m5(x, z) + g), 0.045, 14000, 1.1, 1.9); B('aedathel', plata((x, z) => m5(x, z) - g, m6), 0.055, 26000, 0.1, 1.8)
  B('vokvi', plata(m0, (x, z) => m1(x, z) + g), 0.055, 20000, 2, 3.5)
  B('kjarnar', (x, y, z) => { let m = 9; TH.forEach(([c, h, w]) => { m = Math.min(m, kjarni(x, y, z, c, w * 0.72, 0.27, 2.02 + h * 0.62)) }); AE.forEach(([c, h, w]) => { m = Math.min(m, kjarni(x, y, z, c, w * 0.7, 0.23, 1.2 + h * 0.62)) }); return m }, 0.05, 5000, 0.3, 3)
  B('nedriveggur', plata((x, z) => -1.7 + 0.12 * Math.sin(x * 0.8 + 2) + kj(x, z, [[-2.2, 0.45, 0.8]]), (x, z) => -2.25 + 0.12 * Math.sin(x * 0.8 + 2)), 0.06, 16000, -2.7, -0.9)
  await skrifa('ondunarhimna', s[0])
}
