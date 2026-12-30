// BRÁÐABIRGÐA: vöðvarnir fimm sem eru smíðaðir hér er reiknað í kóða og á að smíða í Blender síðar, í sömu hnitum og með sömu nöfnum.
// Vöðvar vinstri hliðar úr BodyParts3D, eitt net á vöðva, með hnútavogum á liðina, trefjastefnu og sinum.
// Breiði bakvöðvinn, langi kviðvöðvinn, innri skávöðvinn, þvervöðvinn og ferhyrndi lendavöðvinn eru ekki til í BodyParts3D og eru smíðaðir hér utan á beinin.
// Notkun: node scripts/build-stod-vodvar.mjs <BodyParts3D-mappa>, svo node scripts/thjappa.mjs stod-vodvar
import fs from 'node:fs'
import * as THREE from 'three'
import { Document, NodeIO } from '@gltf-transform/core'
import { einfalda, hopur, lesa, mykja } from './bp3d.mjs'

const O = [0, 1000, 0], V = (x, y, z) => new THREE.Vector3(x, y, z), mj = (a, b, x) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k) }
const punktar = (g) => [...new Set(g.idx)].map((v) => [g.pos[v * 3], g.pos[v * 3 + 1], g.pos[v * 3 + 2]])
// ---- Beinin sem vöðvarnir festast við. Liðir: 0 mjaðmagrind, 1 brjóstkassi, 2 höfuð, 3 herðablað, 4 upphandleggur, 5 öln, 6 geislabein, 7 hönd, 8 fingur, 9 fjær- og miðkjúkur, 10 þumall, 11 læri, 12 fótleggur, 13 fótur, 14 tær
const F4 = ['index finger', 'middle finger', 'ring finger', 'little finger'], RT = ['first', 'second', 'third', 'fourth', 'fifth'], TA = ['big', 'second', 'third', 'fourth', 'little']
const BEIN = {
  grind: ['left hip bone', 'right hip bone', 'sacrum'], hryggur: ['vertebral column'], rif: ['rib cage'], hofud: ['occipital bone', 'temporal bone', 'parietal bone', 'mandible', 'zygomatic bone', 'sphenoid bone', 'maxilla'],
  herda: ['left scapula'], vidbein: ['left clavicle'], uh: ['left humerus'], oln: ['left ulna'], geisli: ['left radius'],
  hond: [...['scaphoid', 'lunate', 'triquetral', 'pisiform', 'trapezium', 'trapezoid', 'capitate', 'hamate'].map((n) => 'left ' + n), ...RT.slice(1).map((r) => `left ${r} metacarpal bone`)],
  fingur: F4.map((f) => `proximal phalanx of left ${f}`), kjukur: F4.flatMap((f) => [`middle phalanx of left ${f}`, `distal phalanx of left ${f}`]), thumall: ['left first metacarpal bone', 'proximal phalanx of left thumb', 'distal phalanx of left thumb'],
  laeri: ['left femur'], leggur: ['left tibia', 'left fibula', 'left patella'], fotur: ['left talus', 'left calcaneus', 'navicular bone of left foot', 'left cuboid bone', 'left medial cuneiform bone', 'left intermediate cuneiform bone', 'left lateral cuneiform bone', ...RT.map((r) => `left ${r} metatarsal bone`)], taer: TA.map((t) => `left ${t} toe`),
}
const LIDUR = { grind: 0, herda: 3, vidbein: 3, uh: 4, oln: 5, geisli: 6, hond: 7, fingur: 8, kjukur: 9, thumall: 10, laeri: 11, leggur: 12, fotur: 13, taer: 14 }
const SKY = Object.fromEntries(Object.entries(BEIN).map(([k, n]) => [k, punktar(einfalda(lesa(hopur(...n)), k === 'rif' || k === 'hryggur' ? 24000 : 9000, 0.01))]))
/** Net af punktum svo fjarlægð í næsta bein sé fljót að reiknast. */
const S = 10, REIT = {}
for (const [k, P] of Object.entries(SKY)) { const m = new Map(); for (const p of P) { const q = p.map((v) => Math.floor(v / S)).join(); (m.get(q) ?? m.set(q, []).get(q)).push(p) } REIT[k] = m }
function fjar(k, x, y, z, max = 60) {
  const m = REIT[k], a = Math.floor(x / S), b = Math.floor(y / S), c = Math.floor(z / S); let d = max
  for (let r = 0; r <= Math.ceil(max / S); r++) { if ((r - 1) * S > d) break; for (let i = -r; i <= r; i++) for (let j = -r; j <= r; j++) for (let l = -r; l <= r; l++) { if (Math.max(Math.abs(i), Math.abs(j), Math.abs(l)) !== r) continue; const L = m.get(`${a + i},${b + j},${c + l}`); if (L) for (const p of L) d = Math.min(d, Math.hypot(p[0] - x, p[1] - y, p[2] - z)) } }
  return d
}
/** Hryggurinn sveigist mjúklega milli mjaðmagrindar, brjóstkassa og höfuðs. */
export const bolvog = (y) => { const a = mj(935, 1120, y), b = mj(1375, 1490, y); return [1 - a, a * (1 - b), a * b] }

// ---- Smíðaðir vöðvar
const net3 = (g) => { const b = new THREE.BufferGeometry(); b.setAttribute('position', new THREE.BufferAttribute(g.pos, 3)); b.setIndex(new THREE.BufferAttribute(g.idx, 1)); return new THREE.Mesh(b, new THREE.MeshBasicMaterial({ side: THREE.DoubleSide })) }
const geisli = new THREE.Raycaster(), hitta = (m, fra, att) => { geisli.set(fra, att.clone().normalize()); return geisli.intersectObjects(m, false)[0]?.point ?? null }
/** Lokað blað: f(u,v) er innra borð, t þykkt, ut stefnan út. q er trefjahnitið ef það er gefið. */
function blad(f, t, ut, nu, nv, q, jafna = 3) {
  const W = nv + 1; let P = []
  for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) P.push(f(i / nu, j / nv))
  for (let k = 0; k < jafna; k++) { const Q = P.map((p) => p.clone()); for (let i = 1; i < nu; i++) for (let j = 0; j <= nv; j++) { const a = i * W + j, n = [Q[a - W], Q[a + W]]; if (j > 0 && j < nv) n.push(Q[a - 1], Q[a + 1]); const m = V(0, 0, 0); n.forEach((x) => m.add(x)); P[a].lerp(m.multiplyScalar(1 / n.length), 0.5) } }
  const pos = [], idx = [], u = [], qq = [], N = (nu + 1) * W, I = (i, j) => i * W + j, f4 = (a, b, c, d) => idx.push(a, b, c, a, c, d)
  for (const s of [1, 0]) for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) { const p = P[I(i, j)].clone().addScaledVector(ut(i / nu, j / nv, P[I(i, j)]).normalize(), s * t(i / nu, j / nv)); pos.push(p.x, p.y, p.z); u.push(i / nu); const m = P[I(Math.round(nu / 2), j)]; const w = q ? q(i / nu, j / nv, p) : [m.x, m.y, m.z]; qq.push(...w) }
  for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { f4(I(i, j), I(i + 1, j), I(i + 1, j + 1), I(i, j + 1)); f4(N + I(i, j), N + I(i, j + 1), N + I(i + 1, j + 1), N + I(i + 1, j)) }
  for (let i = 0; i < nu; i++) { f4(I(i, 0), N + I(i, 0), N + I(i + 1, 0), I(i + 1, 0)); f4(I(i, nv), I(i + 1, nv), N + I(i + 1, nv), N + I(i, nv)) }
  for (let j = 0; j < nv; j++) { f4(I(0, j), I(0, j + 1), N + I(0, j + 1), N + I(0, j)); f4(I(nu, j), N + I(nu, j), N + I(nu, j + 1), I(nu, j + 1)) }
  const g = { pos: new Float32Array(pos), idx: new Uint32Array(idx), u: new Float32Array(u), q: new Float32Array(qq) }
  // Rúmmálið á að vera jákvætt, annars snýr netið öfugt.
  let r = 0; const A = V(0, 0, 0), B = V(0, 0, 0), C = V(0, 0, 0)
  for (let i = 0; i < idx.length; i += 3) r += A.fromArray(pos, idx[i] * 3).dot(B.fromArray(pos, idx[i + 1] * 3).cross(C.fromArray(pos, idx[i + 2] * 3)))
  if (r < 0) for (let i = 0; i < g.idx.length; i += 3) [g.idx[i], g.idx[i + 1]] = [g.idx[i + 1], g.idx[i]]
  return g
}
const ferill = (p) => new THREE.CatmullRomCurve3(p), T = (n) => SKYJA[n] ??= punktar(lesa(hopur(n))).map((p) => V(...p)), SKYJA = {}
const aftast = (p) => p.reduce((a, b) => (b.z < a.z ? b : a)), tindur = (...n) => n.map((x) => aftast(T(x + ' vertebra'))).map((p) => V(4, p.y, p.z - 2))
const rif = net3(lesa(hopur('rib cage'))), bolur = [rif, net3(lesa(hopur('left hip bone', 'vertebral column', 'left external oblique', 'left serratus anterior', 'left iliocostalis lumborum', 'left iliocostalis thoracis', 'left longissimus thoracis')))], herda = net3(lesa(hopur('left teres major', 'left infraspinatus muscle', 'left rhomboid major')))
/** Vöðvi utan á bolnum: línan frá upptökum að festu er lyft út í slétt hjúp yfir allt sem undir er. */
function drapa(fra, til, hindr, thykkt, laus, nu, nv) {
  const P = [], att = [], R = [], B = [], W = nv + 1
  for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) {
    const u = i / nu, v = j / nv, p = fra.getPoint(v).lerp(til.getPoint(v), u), o = V(Math.min(20, p.x), p.y, 60), a = V(p.x - o.x, 0, p.z - o.z), r = a.length(); a.normalize()
    const h = hitta(hindr, o.clone().addScaledVector(a, 400), a.clone().negate()); P.push(o); att.push(a); B.push(r); R.push(Math.max(r, h ? h.distanceTo(o) + 1.5 : 0))
  }
  const nagr = (A, f) => A.map((x, n) => { const i = Math.floor(n / W), j = n % W, g = []; for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { const c = i + a, d = j + b; if (c >= 0 && c <= nu && d >= 0 && d <= nv) g.push(A[c * W + d]) } return f(g) })
  let H = nagr(R, (g) => Math.max(...g)); for (let k = 0; k < 5; k++) H = nagr(H, (g) => g.reduce((a, b) => a + b, 0) / g.length)
  H = H.map((r, n) => { const u = Math.floor(n / W) / nu, k = u < laus ? 1 : 1 - mj(laus, 1, u); return B[n] + (r - B[n]) * k })
  const n = (u, v) => Math.round(u * nu) * W + Math.round(v * nv)
  return blad((u, v) => P[n(u, v)].clone().addScaledVector(att[n(u, v)], H[n(u, v)]), thykkt, (u, v) => att[n(u, v)].clone(), nu, nv)
}
function breidi() {
  const t = tindur('seventh thoracic', 'ninth thoracic', 'eleventh thoracic', 'first lumbar', 'third lumbar', 'fifth lumbar'), mb = T('left hip bone'), kambur = mb.filter((p) => p.y > Math.max(...mb.map((q) => q.y)) - 12).sort((a, b) => a.z - b.z)
  const up = T('left humerus'), topp = Math.max(...up.map((p) => p.y)), m = up.filter((p) => Math.abs(p.y - (topp - 62)) < 4).reduce((a, b, _, L) => a.addScaledVector(b, 1 / L.length), V(0, 0, 0)), festa = V(m.x - 11, m.y, m.z + 6)
  return drapa(ferill([...t, V(48, t[5].y + 6, t[5].z + 8), kambur[0], kambur[Math.floor(kambur.length * 0.66)]]), new THREE.LineCurve3(festa.clone().add(V(0, 17, 0)), festa.clone().add(V(0, -17, 0))), [...bolur, herda], (u, v) => 1.5 + 8 * Math.sin(Math.PI * Math.min(1, u * 0.85 + 0.1)) * Math.pow(Math.sin(Math.PI * Math.min(0.96, v * 0.92 + 0.06)), 0.6), 0.6, 26, 22)
}
// Kviðveggurinn: ytri skávöðvinn úr BodyParts3D gefur lögunina og hin lögin liggja innan við hann.
const eo = net3(lesa(hopur('left external oblique'))), KM = V(0, 0, 105)
const veggur = (h, y, inn) => { const a = V(Math.sin(h), 0, Math.cos(h)), o = V(0, y, KM.z), p = hitta([eo], o.clone().addScaledVector(a, 300), a.clone().negate()); return p ? p.addScaledVector(a, -inn) : null }
const KRY = 60, KRX = 60
/** Bogi hliðarveggsins í radíus við hæð y, holur fylltar með meðaltali. */
const RAD = Array.from({ length: KRY + 1 }, (_, i) => Array.from({ length: KRX + 1 }, (_, j) => { const p = veggur((j / KRX) * 2.5, 792 + (i / KRY) * 400, 0); return p ? Math.hypot(p.x, p.z - KM.z) : NaN }))
for (let k = 0; k < 80; k++) for (let i = 0; i <= KRY; i++) for (let j = 0; j <= KRX; j++) if (Number.isNaN(RAD[i][j])) { const g = [RAD[i - 1]?.[j], RAD[i + 1]?.[j], RAD[i][j - 1], RAD[i][j + 1]].filter((v) => v > 0); if (g.length) RAD[i][j] = g.reduce((a, b) => a + b, 0) / g.length }
for (let k = 0; k < 4; k++) { const Q = RAD.map((r) => [...r]); for (let i = 1; i < KRY; i++) for (let j = 1; j < KRX; j++) RAD[i][j] = (Q[i - 1][j] + Q[i + 1][j] + Q[i][j - 1] + Q[i][j + 1]) / 4 }
const radius = (h, y) => { const i = Math.min(KRY - 0.001, Math.max(0, ((y - 792) / 400) * KRY)), j = Math.min(KRX - 0.001, Math.max(0, (h / 2.5) * KRX)), a = Math.floor(i), b = Math.floor(j), s = i - a, t = j - b; return (RAD[a][b] * (1 - t) + RAD[a][b + 1] * t) * (1 - s) + (RAD[a + 1][b] * (1 - t) + RAD[a + 1][b + 1] * t) * s }
const skel = (h, y, inn) => { const r = radius(h, y) - inn; return V(Math.sin(h) * r, y, KM.z + Math.cos(h) * r) }
const hbreidd = (y) => 0.16 + 0.3 * mj(800, 960, y) + 0.06 * mj(960, 1100, y)
const kambur = (h) => 905 + 45 * mj(0.9, 1.7, h) - 105 * (1 - mj(0.15, 1.05, h)), bogi = (h) => 1150 - 118 * mj(0.25, 1.35, h) - 12 * mj(1.35, 2.3, h)
function langi() { const y0 = 800, y1 = 1172; return blad((u, v) => { const y = y0 + (y1 - y0) * u, h = 0.03 + (hbreidd(y) - 0.03) * v; return skel(h, y, 9) }, (u, v) => 2 + 7.5 * Math.pow(Math.sin(Math.PI * Math.min(0.94, Math.max(0.06, v))), 0.5) * (0.35 + 0.65 * mj(0, 0.3, u)), (u, v, p) => V(p.x, 0, p.z - KM.z), 56, 10, (u, v, p) => [p.x, 0, 0], 1) }
function innri() { return blad((u, v) => { const h = 0.42 + 1.85 * u, a = kambur(h) + 2, b = bogi(h); return skel(h, a + (b - a) * v, 9) }, (u, v) => 1 + 4 * mj(0.12, 0.35, u), (u, v, p) => V(p.x, 0, p.z - KM.z), 30, 16, (u, v, p) => { const h = Math.atan2(p.x, p.z - KM.z); return [(h * 118 * 0.78 + (p.y - 900) * 0.63), 0, 0] }, 1) }
function thver() { return blad((u, v) => { const h = 0.36 + 1.95 * u, a = kambur(h) + 1, b = bogi(h) + 6; return skel(h, a + (b - a) * v, 15) }, (u) => 1 + 3 * mj(0.1, 0.4, u), (u, v, p) => V(p.x, 0, p.z - KM.z), 30, 16, (u, v, p) => [0, p.y, 0], 1) }
function ferhyrndi() {
  const r12 = T('left twelfth rib').filter((p) => p.x > 25).sort((a, b) => a.x - b.x), mb = T('left hip bone'), k = mb.filter((p) => p.z < 60 && p.x > 45 && p.x < 100).sort((a, b) => b.y - a.y).slice(0, 60).sort((a, b) => a.x - b.x)
  const a0 = r12[0], a1 = r12[Math.floor(r12.length * 0.75)], b0 = k[2], b1 = k[k.length - 3]
  return blad((u, v) => { const a = V(a0.x + 2, a0.y - 4, a0.z + 6).lerp(V(a1.x, a1.y - 4, a1.z + 4), v), b = V(b0.x, b0.y, b0.z + 2).lerp(V(b1.x, b1.y, b1.z + 2), v); return a.lerp(b, u) }, (u, v) => 3 + 9 * Math.sin(Math.PI * Math.min(0.95, Math.max(0.05, v))) * (0.4 + 0.6 * Math.sin(Math.PI * u)), () => V(0, 0, 1), 16, 8)
}
// ---- Vöðvataflan: [heiti í BodyParts3D eða fall, þríhyrningar, upptök, festa, önnur bein sem hann fylgir, aukaatriði]
const M = {
  sjal_efri: [['descending part of left trapezius'], 1300, ['hofud', 'hryggur'], ['vidbein', 'herda']], sjal_mid: [['transverse part of left trapezius'], 900, ['hryggur'], ['herda']], sjal_nedri: [['ascending part of left trapezius'], 1300, ['hryggur'], ['herda'], ['rif']],
  herdalyftir: [['left levator scapulae'], 700, ['hryggur'], ['herda']], tigul: [['left rhomboid major', 'left rhomboid minor'], 900, ['hryggur'], ['herda'], ['rif']], sag: [['left serratus anterior'], 2600, ['rif'], ['herda']], brjost_litli: [['left pectoralis minor'], 800, ['rif'], ['herda']],
  axl_fram: [['clavicular part of left deltoid'], 1200, ['vidbein'], ['uh']], axl_mid: [['acromial part of left deltoid'], 1200, ['herda'], ['uh']], axl_aftur: [['spinal part of left deltoid'], 1200, ['herda'], ['uh']],
  brjost_efri: [['clavicular part of left pectoralis major'], 1200, ['vidbein'], ['uh'], ['rif']], brjost_nedri: [['sternocostal part of left pectoralis major', 'abdominal part of left pectoralis major'], 2200, ['rif'], ['uh']], breidi: [breidi, 2600, ['hryggur', 'grind'], ['uh'], ['rif', 'herda']],
  ofankamb: [['left supraspinatus'], 900, ['herda'], ['uh']], nedankamb: [['left infraspinatus muscle'], 1000, ['herda'], ['uh']], litli_sival: [['left teres minor'], 700, ['herda'], ['uh']], stori_sival: [['left teres major'], 1000, ['herda'], ['uh']], undirherda: [['left subscapularis'], 1200, ['herda'], ['uh']], krummi: [['left coracobrachialis'], 600, ['herda'], ['uh']],
  tvi_langi: [['long head of left biceps brachii'], 1300, ['herda'], ['geisli'], ['uh']], tvi_stutti: [['short head of left biceps brachii'], 1200, ['herda'], ['geisli'], ['uh']], armbeygir: [['left brachialis'], 1200, ['uh'], ['oln']],
  thri_langi: [['long head of left triceps brachii'], 1300, ['herda'], ['oln'], ['uh']], thri_ytri: [['lateral head of left triceps brachii'], 1100, ['uh'], ['oln']], thri_innri: [['medial head of left triceps brachii'], 1100, ['uh'], ['oln']], olnbogavodvi: [['left anconeus'], 300, ['uh'], ['oln']],
  sveifar: [['left brachioradialis'], 1000, ['uh'], ['geisli']], sivali_rang: [['humeral head of left pronator teres'], 800, ['uh'], ['geisli'], ['oln']], ferkant_rang: [['left pronator quadratus'], 500, ['oln'], ['geisli']], retthverfir: [['left supinator'], 700, ['uh', 'oln'], ['geisli']],
  ulf_sveif: [['left flexor carpi radialis'], 900, ['uh'], ['hond'], ['oln', 'geisli']], lofavodvi: [['left palmaris longus'], 900, ['uh'], ['hond'], ['oln', 'geisli']], ulf_oln: [['humeral head of left flexor carpi ulnaris', 'ulnar head of left flexor carpi ulnaris'], 1100, ['uh', 'oln'], ['hond']],
  fing_grunnur: [['left flexor digitorum superficialis'], 2400, ['uh', 'oln', 'geisli'], ['kjukur'], ['hond', 'fingur']], fing_djupur: [['left flexor digitorum profundus'], 2400, ['oln'], ['kjukur'], ['geisli', 'hond', 'fingur']], thumalbeygir: [['left flexor pollicis longus'], 900, ['geisli'], ['thumall'], ['hond']],
  ulr_langi: [['left extensor carpi radialis longus'], 800, ['uh'], ['hond'], ['geisli']], ulr_stutti: [['left extensor carpi radialis brevis'], 800, ['uh'], ['hond'], ['geisli']], ulr_oln: [['left extensor carpi ulnaris'], 900, ['uh', 'oln'], ['hond']],
  fingrettir: [['left extensor digitorum'], 1800, ['uh'], ['kjukur'], ['geisli', 'oln', 'hond', 'fingur']], litlirettir: [['left extensor digiti minimi'], 700, ['uh'], ['fingur'], ['oln', 'hond']], visirettir: [['left extensor indicis'], 600, ['oln'], ['fingur'], ['hond', 'geisli']],
  thum_fra: [['left abductor pollicis longus'], 700, ['oln', 'geisli'], ['thumall'], ['hond']], thum_rettir_l: [['left extensor pollicis longus'], 700, ['oln'], ['thumall'], ['geisli', 'hond']], thum_rettir_s: [['left extensor pollicis brevis'], 600, ['geisli'], ['thumall'], ['hond']],
  thumalkulan: [['left abductor pollicis brevis', 'superficial head of left flexor pollicis brevis', 'left opponens pollicis'], 1200, ['hond'], ['thumall']], thum_ad: [['oblique head of left adductor pollicis', 'transverse head of left adductor pollicis'], 800, ['hond'], ['thumall']],
  litlakulan: [['abductor digiti minimi of left hand', 'flexor digiti minimi brevis of left hand', 'opponens digiti minimi of left hand'], 900, ['hond'], ['fingur']], ormvodvar: [['set of lumbricals of left hand'], 900, ['hond'], ['fingur']], millibeina: [['set of dorsal interossei of left hand', 'set of palmar interossei of left hand'], 1400, ['hond'], ['fingur']], beygjuhald: [['flexor retinaculum of left wrist'], 500, ['hond'], ['hond'], [], { sin: 1 }],
  skavodvi_ytri: [['left external oblique'], 4200, ['rif'], ['grind', 'hryggur'], [], { eo: 1 }], skavodvi_innri: [innri, 1600, ['grind'], ['rif', 'hryggur'], [], { sin: (x, y, z) => 1 - mj(0.62, 0.78, Math.atan2(x, z - 105)) }], thvervodvi: [thver, 1600, ['grind', 'hryggur'], ['rif'], [], { sin: (x, y, z) => 1 - mj(0.66, 0.84, Math.atan2(x, z - 105)) }],
  langi_kvid: [langi, 2000, ['grind'], ['rif', 'hryggur'], [], { sin: (x, y) => Math.max(...[962, 1022, 1082].map((h, i) => 1 - mj(2, 5, Math.abs(y - h - Math.sin(x * 0.12 + i) * 3))), 1 - mj(800, 822, y)) }], ferhyrndi: [ferhyrndi, 500, ['grind'], ['rif', 'hryggur']],
  hryggrettir: [['left iliocostalis lumborum', 'left iliocostalis thoracis', 'left iliocostalis cervicis', 'left longissimus thoracis', 'left longissimus cervicis', 'left longissimus capitis', 'left spinalis thoracis'], 5200, ['grind', 'hryggur'], ['rif', 'hryggur', 'hofud'], [], { bol: 1 }], thverhrygg: [['left semispinalis thoracis', 'left semispinalis cervicis', 'left semispinalis capitis'], 1800, ['hryggur'], ['hryggur', 'hofud'], [], { bol: 1 }],
  reimavodvi: [['left splenius capitis', 'left splenius cervicis'], 1300, ['hryggur'], ['hofud'], [], { bol: 1 }], hofudvendir: [['left sternocleidomastoid'], 1300, ['rif', 'vidbein'], ['hofud'], [], { bol: 1 }], skahalsar: [['left scalenus anterior', 'left scalenus medius', 'left scalenus posterior'], 1300, ['hryggur'], ['rif'], [], { bol: 1 }],
  ytri_rifja: [['external intercostal muscle'], 5000, ['rif'], ['rif'], [], { bol: 1, half: 1, att: [0, -1, 0.75] }], innri_rifja: [['internal intercostal muscle'], 4500, ['rif'], ['rif'], [], { bol: 1, half: 1, att: [0, -1, -0.75] }], thind: [['diaphragm'], 5000, ['rif', 'hryggur'], ['rif'], [], { bol: 1, thind: 1 }],
  grindarbotn: [['left iliococcygeus', 'left pubococcygeus', 'left coccygeus'], 1600, ['grind'], ['grind']],
  lendi: [['left psoas major'], 1200, ['hryggur'], ['laeri'], ['grind']], mjadmarskal: [['left iliacus'], 1300, ['grind'], ['laeri']],
  thjo_stori: [['left gluteus maximus'], 2200, ['grind'], ['laeri']], thjo_mid: [['left gluteus medius'], 1500, ['grind'], ['laeri']], thjo_litli: [['left gluteus minimus'], 1000, ['grind'], ['laeri']], reifarstrekkir: [['left tensor fasciae latae'], 800, ['grind'], ['laeri']], laerisreif: [['left iliotibial tract'], 1500, ['grind'], ['leggur'], ['laeri'], { sin: 1 }],
  utsnuar: [['left piriformis', 'left obturator internus', 'left obturator externus', 'left gemellus superior', 'left gemellus inferior', 'left quadratus femoris'], 2400, ['grind'], ['laeri']],
  skraddari: [['left sartorius'], 1300, ['grind'], ['leggur'], ['laeri']], laer_beini: [['left rectus femoris'], 1500, ['grind'], ['leggur'], ['laeri']], laer_innri: [['left vastus medialis'], 1500, ['laeri'], ['leggur']], laer_ytri: [['left vastus lateralis'], 1700, ['laeri'], ['leggur']], laer_mid: [['left vastus intermedius'], 1100, ['laeri'], ['leggur']],
  tvihofdi_langi: [['long head of left biceps femoris'], 1300, ['grind'], ['leggur'], ['laeri']], tvihofdi_stutti: [['short head of left biceps femoris'], 700, ['laeri'], ['leggur']], halfsin: [['left semitendinosus'], 1100, ['grind'], ['leggur'], ['laeri']], halfhimna: [['left semimembranosus'], 1300, ['grind'], ['leggur'], ['laeri']],
  stori_adf: [['left adductor magnus', 'left adductor minimus'], 1900, ['grind'], ['laeri']], langi_adf: [['left adductor longus'], 900, ['grind'], ['laeri']], stutti_adf: [['left adductor brevis'], 700, ['grind'], ['laeri']], kambvodvi: [['left pectineus'], 700, ['grind'], ['laeri']], rennivodvi: [['left gracilis'], 900, ['grind'], ['leggur'], ['laeri']],
  skoflung_fr: [['left tibialis anterior'], 1200, ['leggur'], ['fotur']], storuta_rettir: [['left extensor hallucis longus'], 800, ['leggur'], ['taer'], ['fotur']], taerettir: [['left extensor digitorum longus', 'left fibularis tertius'], 1800, ['leggur'], ['taer'], ['fotur']],
  dalk_langi: [['left fibularis longus'], 1100, ['leggur'], ['fotur']], dalk_stutti: [['left fibularis brevis'], 800, ['leggur'], ['fotur']],
  kalf_innri: [['medial head of left gastrocnemius'], 1200, ['laeri'], ['fotur'], ['leggur'], { festa: [70, 130, 40] }], kalf_ytri: [['lateral head of left gastrocnemius'], 1100, ['laeri'], ['fotur'], ['leggur'], { festa: [80, 140, 40] }], solavodvi: [['left soleus'], 1500, ['leggur'], ['fotur'], [], { festa: [72, 40, 40] }], hasin: [['left calcaneal tendon'], 900, ['leggur'], ['fotur'], [], { sin: 1 }], ilsinarvodvi: [['left plantaris'], 600, ['laeri'], ['fotur'], ['leggur']], hnesbotar: [['left popliteus'], 500, ['laeri'], ['leggur']],
  skoflung_aft: [['left tibialis posterior'], 1200, ['leggur'], ['fotur']], storuta_beygir: [['left flexor hallucis longus'], 1000, ['leggur'], ['taer'], ['fotur']], tabeygir: [['left flexor digitorum longus'], 1300, ['leggur'], ['taer'], ['fotur']],
  il_grunnt: [['left abductor hallucis', 'left flexor digitorum brevis', 'abductor digiti minimi of left foot'], 1600, ['fotur'], ['taer']], il_djupt: [['left flexor accessorius', 'left adductor hallucis', 'head of left flexor hallucis brevis', 'left opponens digiti minimi of foot'].slice(0, 1), 500, ['fotur'], ['fotur']],
}
// ---- Vinnsla
const nagrar = (idx, n) => { const N = Array.from({ length: n }, () => new Set()); for (let i = 0; i < idx.length; i += 3) for (let e = 0; e < 3; e++) { N[idx[i + e]].add(idx[i + (e + 1) % 3]); N[idx[i + (e + 1) % 3]].add(idx[i + e]) } return N.map((s) => [...s]) }
function thett({ pos, idx, u, q }) { const m = new Map(), p = [], uu = [], qq = [], i2 = new Uint32Array(idx.length); idx.forEach((v, i) => { if (!m.has(v)) { m.set(v, p.length / 3); p.push(pos[v * 3], pos[v * 3 + 1], pos[v * 3 + 2]); if (u) uu.push(u[v]); if (q) qq.push(q[v * 3], q[v * 3 + 1], q[v * 3 + 2]) } i2[i] = m.get(v) }); return { pos: new Float32Array(p), idx: i2, u: u && new Float32Array(uu), q: q && new Float32Array(qq) } }
function thverar({ pos, idx }) { const n = new Float32Array(pos.length), a = V(0, 0, 0), b = V(0, 0, 0), c = V(0, 0, 0); for (let i = 0; i < idx.length; i += 3) { a.fromArray(pos, idx[i] * 3); b.fromArray(pos, idx[i + 1] * 3).sub(a); c.fromArray(pos, idx[i + 2] * 3).sub(a); b.cross(c); for (let e = 0; e < 3; e++) for (let k = 0; k < 3; k++) n[idx[i + e] * 3 + k] += b.getComponent(k) } for (let i = 0; i < n.length; i += 3) { const l = Math.hypot(n[i], n[i + 1], n[i + 2]) || 1; n[i] /= l; n[i + 1] /= l; n[i + 2] /= l } return n }
const samhengi = (N) => { const h = new Int32Array(N.length).fill(-1); let k = 0; for (let i = 0; i < N.length; i++) if (h[i] < 0) { const S = [i]; h[i] = k; while (S.length) for (const j of N[S.pop()]) if (h[j] < 0) { h[j] = k; S.push(j) } k++ } return [h, k] }

function vinna(nafn, [ids, thri, upp, festa, auka = [], o = {}]) {
  let g
  if (typeof ids === 'function') g = ids()
  else {
    g = lesa(hopur(...ids))
    if (o.half) { const i = []; for (let a = 0; a < g.idx.length; a += 3) if ([0, 1, 2].every((e) => g.pos[g.idx[a + e] * 3] > 0)) i.push(g.idx[a], g.idx[a + 1], g.idx[a + 2]); g = { pos: g.pos, idx: new Uint32Array(i) } }
    // Sinafellið framan á kviðnum er tekið burt svo langi kviðvöðvinn sjáist.
    if (o.eo) { const i = []; for (let a = 0; a < g.idx.length; a += 3) { const ut = [0, 1, 2].filter((e) => { const v = g.idx[a + e] * 3, y = g.pos[v + 1]; return Math.atan2(g.pos[v], g.pos[v + 2] - 105) < hbreidd(y) - 0.02 }).length; if (ut < 2) i.push(g.idx[a], g.idx[a + 1], g.idx[a + 2]) } g = { pos: g.pos, idx: new Uint32Array(i) } }
    if (g.idx.length / 3 < thri * 0.8) g = mykja(g)
    g = einfalda(g, thri, 0.02)
  }
  g = thett(g); const n = g.pos.length / 3, N = nagrar(g.idx, n), P = (i) => [g.pos[i * 3], g.pos[i * 3 + 1], g.pos[i * 3 + 2]]
  // Vogir á liðina: nálægt beini ræður beinið, á milli er blandað og jafnað.
  const lidir = [...new Set([...upp, ...festa, ...auka])], D = lidir.map((k) => Array.from({ length: n }, (_, i) => fjar(k, ...P(i), 90)))
  let W = Array.from({ length: n }, (_, i) => { const w = new Float64Array(15), bv = bolvog(P(i)[1]), ut = (k, v) => { if (k in LIDUR) w[LIDUR[k]] += v; else if (k === 'hofud') w[2] += v; else bv.forEach((b, j) => { w[j] += v * b }) }
    if (o.bol) { ut('hryggur', 1); return w } lidir.forEach((k, j) => ut(k, 1 / Math.pow(D[j][i] + 2.5, 3))); const s = w.reduce((a, b) => a + b, 0); return w.map((v) => v / s) })
  if (!o.bol) for (let k = 0; k < 14; k++) W = W.map((w, i) => { const m = new Float64Array(15); for (const j of N[i]) for (let e = 0; e < 15; e++) m[e] += W[j][e] / N[i].length; return m.map((v, e) => v * 0.5 + w[e] * 0.5) })
  // Trefjahnit: u fer frá 0 við upptök að 1 við festu. q er staðurinn þar sem trefjan fer yfir miðjuna.
  const dO = Array.from({ length: n }, (_, i) => Math.min(...upp.map((k) => D[lidir.indexOf(k)][i]))), dI = Array.from({ length: n }, (_, i) => o.festa ? Math.hypot(...P(i).map((v, k) => v - o.festa[k])) : Math.min(...festa.map((k) => D[lidir.indexOf(k)][i])))
  let u = g.u, q = g.q
  if (!u) {
    u = new Float64Array(n).fill(0.5); const fast = new Int8Array(n), [H, nk] = samhengi(N)
    for (let c = 0; c < nk; c++) {
      const L = []; for (let i = 0; i < n; i++) if (H[i] === c) L.push(i); if (L.length < 12) continue
      const st = (f, hl) => [...L].sort((a, b) => f(a) - f(b)).slice(0, Math.max(3, Math.round(L.length * hl))), I = st((i) => dI[i] - 0.35 * Math.min(60, dO[i]), 0.05), m = [0, 1, 2].map((k) => I.reduce((s, i) => s + P(i)[k], 0) / I.length)
      const langt = L.map((i) => Math.hypot(...P(i).map((v, k) => v - m[k]))), mx = Math.max(...langt), OO = L.filter((i, j) => dO[i] < 5 && langt[j] > mx * 0.42), T0 = OO.length > 3 ? OO : L.filter((_, j) => langt[j] > mx * 0.93)
      for (const i of T0) { fast[i] = 1; u[i] = 0 } for (const i of I) { fast[i] = 1; u[i] = 1 }
      for (const [j, i] of L.entries()) if (!fast[i]) u[i] = 1 - langt[j] / mx
      for (let k = 0; k < 900; k++) for (const i of L) if (!fast[i]) { let s = 0, w = 0; for (const j of N[i]) { const l = 1 / (Math.hypot(...P(i).map((v, e) => v - P(j)[e])) + 0.1); s += u[j] * l; w += l } u[i] = s / w }
    }
    // Rekur hvern hnút eftir hallanum að miðjunni.
    q = new Float64Array(n * 3); const nl = thverar(g), Th = Array.from({ length: n }, () => []); for (let i = 0; i < g.idx.length; i += 3) for (let e = 0; e < 3; e++) Th[g.idx[i + e]].push([g.idx[i + (e + 1) % 3], g.idx[i + (e + 2) % 3]])
    const rod = [...Array(n).keys()].sort((a, b) => Math.abs(u[a] - 0.5) - Math.abs(u[b] - 0.5)), buid = new Uint8Array(n)
    for (const i of rod) {
      const p = P(i), s = u[i] > 0.5 ? -1 : 1; let gr = V(0, 0, 0)
      for (const j of N[i]) { const e = V(...P(j).map((v, k) => v - p[k])), l = e.lengthSq() || 1; gr.addScaledVector(e, ((u[j] - u[i]) / l)) }
      const nn = V(nl[i * 3], nl[i * 3 + 1], nl[i * 3 + 2]); gr.addScaledVector(nn, -gr.dot(nn)).normalize().multiplyScalar(s)
      let best = null, bh = -2
      for (const [a, b] of Th[i]) for (const t of [0, 0.25, 0.5, 0.75, 1]) { const e = V(...P(a)).lerp(V(...P(b)), t).sub(V(...p)).normalize(), h = e.dot(gr); if (h > bh && (buid[a] || buid[b])) { bh = h; best = [a, b, buid[a] && buid[b] ? t : buid[a] ? 0 : 1] } }
      if (best && Math.abs(u[i] - 0.5) > 0.04) { const [a, b, t] = best; for (let k = 0; k < 3; k++) q[i * 3 + k] = q[a * 3 + k] * (1 - t) + q[b * 3 + k] * t } else for (let k = 0; k < 3; k++) q[i * 3 + k] = p[k]
      buid[i] = 1
    }
    if (o.att) { const a = V(...o.att).normalize(); for (let i = 0; i < n; i++) { const p = V(...P(i)); p.addScaledVector(a, -p.dot(a)); p.toArray(q, i * 3) } }
    if (o.eo) for (let i = 0; i < n; i++) { const p = P(i), h = Math.atan2(p[0], p[2] - 105); q[i * 3] = h * 118 * 0.72 - (p[1] - 900) * 0.69; q[i * 3 + 1] = q[i * 3 + 2] = 0 }
    if (o.thind) for (let i = 0; i < n; i++) { const p = P(i), h = Math.atan2(p[0], p[2] - 100); q[i * 3] = h * 90; q[i * 3 + 1] = q[i * 3 + 2] = 0 }
  }
  // Sin: þar sem þversniðið er lítið miðað við vöðvabúkinn.
  // Framan við úlnlið og ökkla eru langir vöðvar aðeins sinar, þó að margar saman þeki stórt svæði.
  const ytst = upp.every((x) => ['uh', 'oln', 'geisli', 'leggur', 'laeri'].includes(x)) && !o.sin ? Array.from({ length: n }, (_, i) => [7, 8, 9, 10, 13, 14].reduce((s, k) => s + (W[i][k] ?? 0), 0)) : new Float64Array(n)
  const B = 24, fl = new Float64Array(B), M2 = Array.from({ length: B }, () => ({ n: 0, m: [0, 0, 0], P: [] })); for (let i = 0; i < n; i++) if (ytst[i] < 0.5) { const b = Math.min(B - 1, Math.floor(u[i] * B)); M2[b].P.push(P(i)) }
  for (let b = 0; b < B; b++) { const L = M2[b].P; if (L.length < 4) { fl[b] = -1; continue } const m = [0, 1, 2].map((k) => L.reduce((s, p) => s + p[k], 0) / L.length), C = [0, 1, 2].map((a) => [0, 1, 2].map((c) => L.reduce((s, p) => s + (p[a] - m[a]) * (p[c] - m[c]), 0) / L.length)), tr = C[0][0] + C[1][1] + C[2][2], s2 = C[0][0] * C[1][1] + C[1][1] * C[2][2] + C[0][0] * C[2][2] - C[0][1] ** 2 - C[1][2] ** 2 - C[0][2] ** 2; fl[b] = Math.sqrt(Math.max(0, s2)) || tr * 0.1 }
  for (let b = 0; b < B; b++) if (fl[b] < 0) fl[b] = fl.slice(b).find((v) => v >= 0) ?? fl[b - 1]; for (let k = 0; k < 2; k++) { const a = [...fl]; for (let b = 1; b < B - 1; b++) fl[b] = (a[b - 1] + a[b] * 2 + a[b + 1]) / 4 }
  const mest = Math.max(...fl), sn = new Float32Array(n), bu = new Float32Array(n)
  for (let i = 0; i < n; i++) { const x = Math.min(B - 1.001, u[i] * B), b = Math.floor(x), r = (fl[b] + (fl[Math.min(B - 1, b + 1)] - fl[b]) * (x - b)) / mest; bu[i] = Math.min(1, r) * Math.sin(Math.PI * Math.min(0.97, Math.max(0.03, u[i]))); sn[i] = typeof o.sin === 'function' ? o.sin(...P(i)) : o.sin ?? (o.eo || o.thind || o.att ? 0 : Math.max(mj(0.15, 0.5, ytst[i]), 1 - mj(0.1, 0.3, r))); bu[i] *= 1 - mj(0.15, 0.5, ytst[i]) }
  // Fjórhöfðinn endar í sin sem umlykur hnéskelina og heldur áfram niður á sköflung.
  if (nafn.startsWith('laer_')) for (let i = 0; i < n; i++) sn[i] = Math.max(sn[i], mj(0.04, 0.2, W[i][12] ?? 0))
  if (o.thind) for (let i = 0; i < n; i++) { const p = P(i); sn[i] = mj(1128, 1152, p[1]) * (1 - mj(52, 66, Math.hypot(p[0] * 0.8, (p[2] - 125) * 1.15))) }
  // Festustaðir: nokkrir punktar dreifðir yfir svæðið þar sem vöðvinn snertir beinið.
  const val = (d, f, hl, K) => { const L = [...Array(n).keys()].filter((i) => f(u[i]) && d[i] < 7); const U = L.length ? L : [...Array(n).keys()].sort((a, b) => (f(0) ? u[a] - u[b] : u[b] - u[a])).slice(0, 8); const Q = [U[0]]; while (Q.length < K) { let b = -1, bd = hl; for (const i of U) { const m = Math.min(...Q.map((j) => Math.hypot(...P(i).map((v, k) => v - P(j)[k])))); if (m > bd) { bd = m; b = i } } if (b < 0) break; Q.push(b) } return Q.map((i) => P(i).map((v, k) => +((v - O[k]) / 100).toFixed(3))) }
  const midja = [0, 1, 2].map((k) => { let s = 0, w = 0; for (let i = 0; i < n; i++) { const v = Math.max(0.02, bu[i]); s += P(i)[k] * v; w += v } return +((s / w - O[k]) / 100).toFixed(3) })
  return { g, n, W, u, q, sn, bu, nl: thverar(g), J: { m: midja, o: val(dO, (x) => x < 0.3, 14, 8), i: val(dI, (x) => x > 0.75, 9, 6) } }
}
const doc = new Document(), buf = doc.createBuffer(), scene = doc.createScene(), J = {}
doc.getRoot().getAsset().copyright = 'BodyParts3D, © The Database Center for Life Science licensed under CC Attribution 4.0 International (einfaldað og aukið)'
let alls = 0
for (const [nafn, r] of Object.entries(M)) {
  const { g, n, W, u, q, sn, bu, nl, J: j } = vinna(nafn, r), P = new Float32Array(n * 3), Jt = new Uint8Array(n * 4), Wt = new Float32Array(n * 4), A = new Float32Array(n * 3), Q = new Float32Array(n * 3)
  for (let i = 0; i < n; i++) {
    for (let k = 0; k < 3; k++) { P[i * 3 + k] = (g.pos[i * 3 + k] - O[k]) / 100; Q[i * 3 + k] = q[i * 3 + k] / 100 }
    const t = [...W[i].keys()].sort((a, b) => W[i][b] - W[i][a]).slice(0, 4), s = t.reduce((a, b) => a + W[i][b], 0); t.forEach((e, k) => { Jt[i * 4 + k] = W[i][e] > 0.002 ? e : 0; Wt[i * 4 + k] = W[i][e] > 0.002 ? W[i][e] / s : 0 })
    A[i * 3] = u[i]; A[i * 3 + 1] = sn[i]; A[i * 3 + 2] = bu[i]
  }
  const acc = (t, a, norm) => doc.createAccessor().setType(t).setArray(a).setNormalized(!!norm).setBuffer(buf)
  const prim = doc.createPrimitive().setAttribute('POSITION', acc('VEC3', P)).setAttribute('NORMAL', acc('VEC3', nl)).setAttribute('JOINTS_0', acc('VEC4', Jt)).setAttribute('WEIGHTS_0', acc('VEC4', Wt)).setAttribute('_A', acc('VEC3', A)).setAttribute('_Q', acc('VEC3', Q)).setIndices(acc('SCALAR', new Uint16Array(g.idx)))
  scene.addChild(doc.createNode(nafn).setMesh(doc.createMesh(nafn).addPrimitive(prim))); J[nafn] = j; alls += g.idx.length / 3
  console.log(nafn.padEnd(16), g.idx.length / 3, n, 'sin', (sn.reduce((a, b) => a + b, 0) / n).toFixed(2), 'festur', j.o.length, j.i.length)
}
await new NodeIO().write('likon/stod-vodvar.glb', doc)
fs.mkdirSync('src/stodkerfi/vodvar', { recursive: true }); fs.writeFileSync('src/stodkerfi/vodvar/festur.json', JSON.stringify(J))
console.log('Alls', alls, 'þríhyrningar', (fs.statSync('likon/stod-vodvar.glb').size / 1e6).toFixed(2), 'MB')
