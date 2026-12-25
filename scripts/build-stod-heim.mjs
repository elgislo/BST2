// Beinagrind og yfirborðsvöðvar í svæðum fyrir forsíðuflipann Stoðkerfi.
// Notkun: node scripts/build-stod-heim.mjs <BodyParts3D-mappa>, svo node scripts/thjappa.mjs stod-heim
import * as THREE from 'three'
import { baedi, einfalda, hopur, an, lesa, saman, skrifa } from './bp3d.mjs'

const V = (x, y, z) => new THREE.Vector3(x, y, z)
const net = ({ pos, idx }) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setIndex(new THREE.BufferAttribute(idx, 1)); return new THREE.Mesh(g, new THREE.MeshBasicMaterial({ side: THREE.DoubleSide })) }
const punktar = (g) => { const o = []; for (let i = 0; i < g.pos.length; i += 3) o.push(V(g.pos[i], g.pos[i + 1], g.pos[i + 2])); return o }
const geisli = new THREE.Raycaster()
/** Fyrsti snertipunktur geisla að utan. */
const hitta = (m, fra, att) => { geisli.set(fra, att.clone().normalize()); return geisli.intersectObjects(m, false)[0]?.point ?? null }
/** Vöðvablað: yfirborð f(u,v) og þykkt t(u,v), lokað allan hringinn. ut(u,v) er stefnan út. */
function blad(f, t, ut, nu, nv, speglad) {
  const pos = [], idx = [], P = []
  for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) P.push(f(i / nu, j / nv))
  // jöfnun svo blaðið liggi slétt
  for (let k = 0; k < 3; k++) { const Q = P.map((p) => p.clone()); for (let i = 1; i < nu; i++) for (let j = 0; j <= nv; j++) { const a = (i * (nv + 1)) + j, n = [Q[a - nv - 1], Q[a + nv + 1]]; if (j > 0 && j < nv) n.push(Q[a - 1], Q[a + 1]); const m = V(0, 0, 0); n.forEach((q) => m.add(q)); P[a].lerp(m.multiplyScalar(1 / n.length), 0.5) } }
  for (const s of [1, 0]) for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) { const p = P[i * (nv + 1) + j].clone().addScaledVector(ut(i / nu, j / nv).normalize(), s * t(i / nu, j / nv)); pos.push(p.x, p.y, p.z) }
  const N = (nu + 1) * (nv + 1), I = (i, j) => i * (nv + 1) + j
  const f4 = (a, b, c, d) => idx.push(a, b, c, a, c, d)
  for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { f4(I(i, j), I(i + 1, j), I(i + 1, j + 1), I(i, j + 1)); f4(N + I(i, j), N + I(i, j + 1), N + I(i + 1, j + 1), N + I(i + 1, j)) }
  for (let i = 0; i < nu; i++) { f4(I(i, 0), N + I(i, 0), N + I(i + 1, 0), I(i + 1, 0)); f4(I(i, nv), I(i + 1, nv), N + I(i + 1, nv), N + I(i, nv)) }
  for (let j = 0; j < nv; j++) { f4(I(0, j), I(0, j + 1), N + I(0, j + 1), N + I(0, j)); f4(I(nu, j), N + I(nu, j), N + I(nu, j + 1), I(nu, j + 1)) }
  // ytra lagið á að snúa út
  const a = V(...pos.slice(0, 3)), A = V().fromArray(pos, idx[0] * 3), B = V().fromArray(pos, idx[1] * 3), C = V().fromArray(pos, idx[2] * 3)
  void a
  const n = B.sub(A).cross(C.sub(A)); let snua = n.dot(ut(0.5, 0.5)) < 0
  const g = { pos: new Float32Array(pos), idx: new Uint32Array(idx) }
  const sn = (x) => { for (let i = 0; i < x.idx.length; i += 3) [x.idx[i], x.idx[i + 1]] = [x.idx[i + 1], x.idx[i]] }
  if (snua) sn(g)
  if (!speglad) return g
  const h = { pos: g.pos.map((v, i) => (i % 3 === 0 ? 2 * speglad - v : v)), idx: g.idx.slice() }; sn(h)
  return saman(g, h)
}

// Kennileiti
const T = (n) => punktar(lesa(hopur(n)))
const aftast = (p) => p.reduce((a, b) => (b.z < a.z ? b : a)), fremst = (p) => p.reduce((a, b) => (b.z > a.z ? b : a))
const ferill = (p) => new THREE.CatmullRomCurve3(p)
const rif = net(lesa(hopur('rib cage')))

const bolur = [rif, net(lesa([...hopur('postvertebral muscle'), ...baedi('external oblique', 'serratus anterior'), ...hopur('vertebral column'), ...baedi('hip bone')]))]
const herda = net(lesa(baedi('teres major', 'infraspinatus muscle', 'rhomboid major'))), herdablad = net(lesa(hopur('scapula')))
/** Vöðvi sem liggur utan á bolnum: línan frá upptökum að festu er lyft út í slétt hjúp yfir allt sem undir er. */
function drapa(fra, til, hindr, thykkt, laus, nu = 30, nv = 26) {
  const P = [], att = [], R = [], B = [], W = nv + 1
  for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) {
    const u = i / nu, v = j / nv, p = fra.getPoint(v).lerp(til.getPoint(v), u), o = V(Math.min(20, p.x), p.y, 60), a = V(p.x - o.x, 0, p.z - o.z), r = a.length(); a.normalize()
    const h = hitta(hindr, o.clone().addScaledVector(a, 400), a.clone().negate())
    P.push(o); att.push(a); B.push(r); R.push(Math.max(r, h ? h.distanceTo(o) + 1.5 : 0))
  }
  const nagr = (A, k, f) => A.map((x, n) => { const i = Math.floor(n / W), j = n % W, g = []; for (let a = -k; a <= k; a++) for (let b = -k; b <= k; b++) { const c = i + a, d = j + b; if (c >= 0 && c <= nu && d >= 0 && d <= nv) g.push(A[c * W + d]) } return f(g, x) })
  let H = nagr(R, 1, (g) => Math.max(...g)); for (let k = 0; k < 5; k++) H = nagr(H, 1, (g) => g.reduce((a, b) => a + b, 0) / g.length)
  H = H.map((r, n) => { const u = Math.floor(n / W) / nu, k = u < laus ? 1 : 1 - THREE.MathUtils.smoothstep(u, laus, 1); return B[n] + (r - B[n]) * k })
  const f = (u, v) => { const n = Math.round(u * nu) * W + Math.round(v * nv); return P[n].clone().addScaledVector(att[n], H[n]) }
  return blad(f, thykkt, (u, v) => att[Math.round(u * nu) * W + Math.round(v * nv)].clone(), nu, nv, 0.0001)
}
const tindur = (...n) => n.map((x) => aftast(T(x + ' vertebra'))).map((p) => V(4, p.y, p.z - 2))
// Breiði bakvöðvinn: frá hryggtindum T7 til L5 og mjaðmarkambi, fram undir handarkrika að upphandlegg.
function breidi() {
  const t = tindur('seventh thoracic', 'ninth thoracic', 'eleventh thoracic', 'first lumbar', 'third lumbar', 'fifth lumbar')
  const mj = T('left hip bone'), kambur = mj.filter((p) => p.y > Math.max(...mj.map((q) => q.y)) - 12).sort((a, b) => a.z - b.z)
  const up = T('left humerus'), topp = Math.max(...up.map((p) => p.y)), snid = up.filter((p) => Math.abs(p.y - (topp - 62)) < 4), m = snid.reduce((a, b) => a.add(b), V(0, 0, 0)).multiplyScalar(1 / snid.length)
  const festa = V(m.x - 11, m.y, m.z + 6)
  return drapa(ferill([...t, V(48, t[5].y + 6, t[5].z + 8), kambur[0], kambur[Math.floor(kambur.length * 0.66)]]), new THREE.LineCurve3(festa.clone().add(V(0, 17, 0)), festa.clone().add(V(0, -17, 0))), [...bolur, herda], (u, v) => 1.5 + 8 * Math.sin(Math.PI * Math.min(1, u * 0.85 + 0.1)) * Math.pow(Math.sin(Math.PI * Math.min(0.96, v * 0.92 + 0.06)), 0.6), 0.6)
}
// Neðsti hluti sjalvöðvans (trapezius): frá T4 til T12 upp á herðablaðskambinn.
function sjal() {
  const t = tindur('fourth thoracic', 'sixth thoracic', 'eighth thoracic', 'tenth thoracic', 'twelfth thoracic')
  const hb = T('left scapula'), y = tindur('third thoracic')[0].y + 6, inn = hb.filter((p) => Math.abs(p.y - y) < 8).reduce((a, b) => (b.x < a.x ? b : a))
  const a = V(inn.x + 26, inn.y + 10, inn.z - 8), b = V(inn.x + 8, inn.y - 2, inn.z - 4)
  return drapa(ferill(t), new THREE.LineCurve3(a, b), [...bolur, herda, herdablad], (u, v) => 3.5 + 5 * Math.sin(Math.PI * Math.min(1, u * 0.9 + 0.05)) * Math.pow(Math.sin(Math.PI * Math.min(0.96, v * 0.9 + 0.06)), 0.6), 0.85, 20, 16)
}
// Tyggivöðvinn (masseter) frá kinnbeinsboga niður á kjálkahorn og gagnaugavöðvinn (temporalis) í gagnaugagrófinni.
function tyggi() {
  const kj = T('mandible').filter((p) => p.x > 0), kinn = T('left zygomatic bone'), gagn = net(lesa(hopur('left temporal bone', 'left parietal bone', 'frontal bone', 'sphenoid bone')))
  const bogi = kinn.filter((p) => p.y < Math.min(...kinn.map((q) => q.y)) + 16).sort((a, b) => b.z - a.z), f1 = bogi[Math.floor(bogi.length * 0.2)], f2 = V(f1.x + 9, f1.y + 6, f1.z - 38)
  const horn = kj.filter((p) => p.y < Math.min(...kj.map((q) => q.y)) + 45).reduce((a, b) => (b.z < a.z ? b : a)), kn = net(lesa(hopur('mandible')))
  const ma = (u, v) => { const a = f1.clone().lerp(f2, v), b = V(horn.x + 1, horn.y - 8, horn.z + 34).lerp(V(horn.x + 1, horn.y + 6, horn.z + 3), v), p = a.lerp(b, u), h = hitta([kn], V(300, p.y, p.z), V(-1, 0, 0)); if (h && h.x > 20 && u > 0.35) p.x = Math.max(p.x, h.x + 0.5); return p }
  const m = blad(ma, (u, v) => 2 + 9 * Math.sin(Math.PI * Math.min(0.95, u * 0.8 + 0.15)) * Math.sin(Math.PI * Math.min(0.92, Math.max(0.08, v))), () => V(1, 0, 0), 14, 10, 0.0001)
  const kron = V(f1.x - 6, f1.y + 4, f1.z - 22)
  const te = (u, v) => { const a = Math.PI * (0.13 + 0.8 * v), r = 14 + (1 - u) * 44, q = V(0, kron.y + 6 + r * Math.sin(a) * 1.02, kron.z - 8 + r * Math.cos(a) * 1.15), h = hitta([gagn], V(300, q.y, q.z), V(-1, 0, 0)); q.x = h ? h.x + 0.4 : kron.x; if (u > 0.75) q.x += (kron.x - q.x) * (u - 0.75) * 2; return q }
  const g = blad(te, (u, v) => 1 + 6.5 * Math.sin(Math.PI * Math.min(0.75, u * 0.75)) * Math.sin(Math.PI * Math.min(0.93, Math.max(0.07, v))), () => V(1, 0, 0), 14, 22, 0.0001)
  return saman(m, g)
}

const SV = {
  hofudkupa: [hopur('ethmoid', 'frontal bone', 'hyoid bone', 'inferior nasal concha', 'lacrimal bone', 'maxilla', 'nasal bone', 'palatine bone', 'parietal bone', 'temporal bone', 'zygomatic bone', 'mandible', 'occipital bone', 'sphenoid bone', 'vomer', 'tooth'), 20000],
  hryggur: [an(hopur('vertebral column'), hopur('sacrum')), 14000],
  brjostkassi: [hopur('rib cage'), 11000],
  mjadmagrind: [[...hopur('hip bone'), ...hopur('sacrum')], 6000],
  axlargrind: [hopur('clavicle', 'scapula'), 4500],
  armleggir: [hopur('humerus', 'radius', 'ulna'), 5000],
  hendur: [[...baedi('hand'), ...hopur('carpal bone')], 11000],
  laerleggir: [hopur('femur'), 3600],
  fotleggir: [hopur('tibia', 'fibula', 'patella'), 4600],
  faetur: [baedi('foot'), 9000],
}
const VO = {
  v_hofud: [[...hopur('infrahyoid muscle', 'scalene muscle', 'sternocleidomastoid'), ...hopur('digastric')], 5000, tyggi],
  v_brjost: [[...hopur('zone of pectoralis major', 'serratus anterior'), ...hopur('pectoralis minor')], 8000],
  v_kvidur: [hopur('external oblique'), 7000],
  v_bak: [[...hopur('zone of trapezius', 'postvertebral muscle'), ...hopur('levator scapulae', 'rhomboid major', 'rhomboid minor')], 14000, () => saman(breidi(), sjal())],
  v_oxl: [[...hopur('zone of deltoid', 'infraspinatus muscle', 'supraspinatus', 'teres major', 'teres minor', 'subscapularis')], 7000],
  v_upphandleggur: [[...hopur('muscle of arm', 'long head of biceps brachii', 'short head of biceps brachii', 'long head of triceps brachii', 'medial head of triceps brachii', 'lateral head of triceps brachii')], 9000],
  v_framhandleggur: [[...hopur('muscle of forearm', 'intrinsic muscle of hand')], 16000],
  v_rass: [hopur('gluteal muscle'), 7000],
  v_laeri: [[...hopur('muscle of thigh', 'zone of quadriceps femoris', 'head of biceps femoris')], 15000],
  v_kalfi: [[...hopur('muscle of leg', 'head of gastrocnemius', 'calcaneal tendon', 'intrinsic muscle of foot')], 16000],
}
const ut = {}
for (const [n, [ids, thri, auka]] of Object.entries({ ...SV, ...VO })) { const g = einfalda(lesa(ids), thri); ut[n] = auka ? saman(g, auka()) : g }
await skrifa(ut, [0, 850, 90], 'likon/stod-heim.glb')
