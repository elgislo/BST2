import * as THREE from 'three'
import L from './leid.json'

/** Allur þarmurinn sem ein leið frá portverði að endaþarmsopi. Miðlínan er úr BodyParts3D (scripts/build-tharmar.mjs), þykktin og hreyfingin er reiknuð hér.
 *  Hnitin eru þau sömu og í atlas.glb: 1 er 10 cm. */
export type P3 = [number, number, number]
export const TAU = Math.PI * 2
export const mjuk = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k) }
const lesa = (A: number[]) => Array.from({ length: A.length / 4 }, (_, i) => new THREE.Vector3(A[i * 4], A[i * 4 + 1], A[i * 4 + 2]))
const SK = lesa(L.skeifa), SM = lesa(L.sma), RI = lesa(L.ristill)
export const LEID = [...SK, ...SM, ...RI]
export const BOTNLANGI = lesa(L.botnlangi)
const nS = SK.length, nM = SM.length, nR = RI.length, i0 = nS + nM, nA = Math.round(L.asgorn * nM)
/** Raunverulegar lengdir í einingum: smáþarmarnir um 6,5 m og digurgirnið 1,5 m. */
export const SMAR = 65, DIGUR = 15
export interface Hluti { id: string; n: string; l: string; fra: number; til: number; a: string; b: string; x: string; b2: string; p: P3; hl: number }
const r = (u: number) => i0 + Math.round(u * (nR - 1))
const [m0, m1, m2] = L.mork, BUGA = 0.725
const H = (id: string, n: string, l: string, fra: number, til: number, a: string, b: string, x: string, b2: string, hl: number, k = 0.5, hlidra: [number, number] = [0, 0]): Hluti => ({ id, n, l, fra, til, a, b, x, b2, hl, p: LEID[Math.round(fra + (til - fra) * k)].toArray().map((v, i) => (i < 2 ? v + hlidra[i] : v)) as P3 })
export const HLUTAR: Hluti[] = [
  H('skeifugorn', 'Skeifugörn', 'duodenum', 0, nS, '#dd8a62', '#a9543a', 'Tekur við súru mauki úr maganum og gerir sýruna óvirka með slími úr veggnum og safa úr brisinu. Dugi það ekki getur sýran étið sár í vegginn. Hér kemur líka gall sem sundrar fitunni. Skeifugörnin er 20 til 25 cm löng og beygist utan um höfuð brissins.', '471, 473; Gr 312, 313; Gu 800', -1, 0.1),
  H('asgorn', 'Ásgörn', 'jejunum', nS, nS + nA, '#d8786a', '#a24642', 'Tekur upp næringu, til dæmis mest af amínósýrunum ásamt skeifugörninni. Hún er víðari en dausgörnin, með þykkari vegg og miklu fleiri fellingum, svo maukið snertir stærra yfirborð. Eyðist þarmatoturnar, eins og í glútenóþoli, nýtist maturinn illa. Ásgörnin er um tveir fimmtu af smáþörmunum, mest ofarlega vinstra megin.', '471, 474; Gr 313, 314; Gu 801', 1, 0.35),
  H('dausgorn', 'Dausgörn', 'ileum', nS + nA, i0, '#c5625f', '#8a3639', 'Tekur upp B12-vítamín og mest af gallsöltunum, sem fara aftur til lifrarinnar og nýtast á ný. Vanti innri þátt úr maganum kemst lítið af B12 inn. Þá ná rauðu blóðkornin ekki að þroskast og þú færð blóðleysi. Dausgörnin er um þrír fimmtu af smáþörmunum, mest neðarlega hægra megin.', '476; Gr 314; Gu 800', 1, 0.25),
  H('botnristill', 'Botnristill', 'caecum', i0, r(0.045), '#b5694a', '#7c3f2c', 'Tekur við maukinu úr dausgörninni. Hringvöðvi við opið hleypir litlu í gegn í einu, svo meira náist úr maukinu áður en það fer. Fellingarnar tvær við opið eiga líklega að hindra að innihaldið renni til baka. Þetta er pokinn neðst hægra megin þar sem ristillinn byrjar.', '477, 478; Gr 314, 315, 320; Gu 770', -1, 0.14),
  H('risristill', 'Risristill', 'colon ascendens', r(0.045), r(m0), '#a95845', '#7c3a2c', 'Dregur vatn og sölt úr maukinu svo það þykknar. Bakteríurnar hér búa líka til K-vítamín. Án þess storknar blóðið illa, og það sem er í matnum dugar yfirleitt ekki. Risristillinn gengur upp hægri hliðina að lifrinni og beygir þar.', '478; Gr 319, 322; Gu 797, 798', -1),
  H('thverristill', 'Þverristill', 'colon transversum', r(m0), r(m1), '#b2604a', '#80402e', 'Hér byrja oftast stóru bylgjurnar sem ýta hægðunum áfram, einu sinni til þrisvar á dag. Séu hreyfingarnar of hægar fer of mikið vatn úr hægðunum. Þá harðna þær og þú færð hægðatregðu. Þverristillinn liggur þvert yfir kviðinn undir maganum. Beygjan við miltað er hærri og brattari en sú við lifrina.', '479; Gr 319, 322, 323; Gu 770, 771', -1, 0.36),
  H('fallristill', 'Fallristill', 'colon descendens', r(m1), r(BUGA), '#a95845', '#7c3a2c', 'Geymir hægðirnar þar til þú losar þær. Mest af vatninu er þegar farið, svo lítið er tekið upp hér. Bíði hægðirnar lengi heldur vatnið samt áfram að fara úr þeim og þær þorna. Fallristillinn gengur niður vinstri hliðina.', '479; Gr 319; Gu 770, 797', 1, 0.3, [0.2, 0]),
  H('bugaristill', 'Bugaristill', 'colon sigmoideum', r(BUGA), r(m2), '#c07a50', '#8a4a30', 'Geymir hægðirnar síðasta spölinn. Stór bylgja ýtir þeim svo niður í endaþarminn. Haldir þú í þér fara þær aftur upp í bugaristilinn og bíða næstu bylgju. Hann er S-laga, hreyfist frjálst og liggur niður í grindarholið.', '479; Gr 320, 323', 1, 0.25, [0, -0.14]),
  H('endatharmur', 'Endaþarmur', 'rectum', r(m2), LEID.length, '#99503e', '#6c3328', 'Lætur þig finna að þú þurfir að hafa hægðir. Þegar þær þrýstast inn teygist á veggnum og boðin frá honum koma tæmingunni af stað. Ytri hringvöðvinn lýtur þínum vilja, svo þú getur beðið. Þess á milli er endaþarmurinn oftast tómur.', '479; Gr 320; Gu 771', -1, 0.95),
]
export const BOTNL = { id: 'botnlangi', n: 'Botnlangi', l: 'appendix vermiformis', a: '#e0a35c', b: '#a96a32', x: 'Hjálpar til við að halda bakteríum í ristlinum í skefjum, því veggurinn er fullur af eitilvef. Stíflist botnlanginn fjölgar bakteríum inni í honum. Þá bólgnar hann og getur sprungið. Þetta er mjó tota út úr botnristlinum, lokuð í annan endann.', b2: '477; Gr 321, 322', hl: -1, p: BOTNLANGI[3].toArray() as P3 }
/** Hlutfall af hverri leið: smáþarmur 0 til 1, svo digurgirni 1 til 2. */
export const stikaHrings = (k: number) => (k < nS ? (k / nS) * 0.036 : k < i0 ? 0.036 + ((k - nS) / nM) * 0.964 : 1 + (k - i0) / (nR - 1))
export const erRistill = (k: number) => k >= i0
export const TAENIUR = [0.5, 0.5 + TAU / 3, 0.5 + (2 * TAU) / 3]
/** Geisli þarmsins í hverju horni. Ristillinn bungar út á milli vöðvarákanna þriggja. */
export function geisli(k: number, h: number, bung = 1) {
  if (k < i0) { const u = stikaHrings(k); return (u < 0.036 ? 0.155 : 0.152 - 0.03 * u) * (0.75 + 0.25 * mjuk(0, 0.012, u)) * (1 + 0.035 * Math.sin(k * 0.9)) }
  const u = (k - i0) / (nR - 1), end = Math.sqrt(Math.min(1, u / 0.03)) * (1 - 0.72 * mjuk(0.955, 1, u)), g = 0.275 - 0.085 * mjuk(0.05, 0.7, u) + 0.055 * mjuk(0.87, 0.95, u)
  const s = bung * (1 - mjuk(0.84, 0.88, u)), c = Math.abs(Math.sin(u * 71)) ** 0.55, t = Math.abs(Math.sin(1.5 * (h - 0.5))) ** 0.7
  return Math.max(0.012, g * end * (1 - 0.3 * s + 0.4 * s * t * c))
}
/** Hvítleitu vöðvarákirnar, 1 á rák og 0 á milli. */
export const rak = (k: number, h: number) => { if (k < i0) return 0; const u = (k - i0) / (nR - 1), d = Math.abs(((((h - 0.5) / (TAU / 3)) % 1) + 1.5) % 1 - 0.5) * (TAU / 3); return mjuk(0.2, 0.08, d) * (1 - mjuk(0.86, 0.92, u)) }

/* ---------- Rakin leið ---------- */
export const DALKUR = 17.2, BIL = 2.1, X0 = 4.3
const R = BIL / 2, BEINT = DALKUR - Math.PI * R
/** Þarmurinn í dálkum sem eru hver ein líkamslengd. d er lengdin frá portverði. */
export function dalkur(d: number, ut: THREE.Vector3) {
  const n = Math.floor(d / DALKUR), e = d - n * DALKUR, nidur = n % 2 === 0, x = X0 + n * BIL, y0 = 6.6, y1 = y0 - BEINT
  if (e < BEINT) return ut.set(x, nidur ? y0 - e : y1 + e, 0.4)
  const h = (e - BEINT) / R
  return ut.set(x + R - R * Math.cos(h), nidur ? y1 - R * Math.sin(h) : y0 + R * Math.sin(h), 0.4)
}
const RAKID = LEID.map((_, k) => { const s = stikaHrings(k); return dalkur(s <= 1 && k < i0 ? s * SMAR : SMAR + 0.55 + (s - 1) * DIGUR, new THREE.Vector3()) })
/** Staður hrings k þegar búið er að rekja t (0 til 1) af þarminum upp. */
export function stadur(k: number, t: number, ut: THREE.Vector3) { if (t <= 0) return ut.copy(LEID[k]); const w = mjuk(0, 1, Math.min(1, Math.max(0, t * 1.7 - (k / LEID.length) * 0.7))); ut.copy(LEID[k]).lerp(RAKID[k], w); ut.z += 3 * w * (1 - w) * 4 * 0.5; return ut }

/* ---------- Pípa ---------- */
const T = new THREE.Vector3(), N = new THREE.Vector3(), B = new THREE.Vector3()
/** Pípa um miðlínu sem má breytast í hverjum ramma. uv.x er staðsetning hrings og uv.y hornið. */
export class Pipa {
  geo = new THREE.BufferGeometry(); c: THREE.Vector3[]; private P: Float32Array; private V: Float32Array
  constructor(public n: number, public m = 18, private snua = false, private h0 = 0, private h1 = TAU) {
    const s = (n + 1) * (m + 1), i: number[] = [], uv = new Float32Array(s * 2), w = m + 1
    this.P = new Float32Array(s * 3); this.V = new Float32Array(s * 3); this.c = Array.from({ length: n + 1 }, () => new THREE.Vector3())
    this.geo.setAttribute('position', new THREE.BufferAttribute(this.P, 3)); this.geo.setAttribute('normal', new THREE.BufferAttribute(this.V, 3)); this.geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2))
    for (let k = 0; k <= n; k++) for (let j = 0; j <= m; j++) { const a = k * w + j, c = a + w; uv[a * 2] = k / n; uv[a * 2 + 1] = h0 + ((h1 - h0) * j) / m; if (k < n && j < m) { if (snua) i.push(a, c, a + 1, a + 1, c, c + 1); else i.push(a, a + 1, c, a + 1, c + 1, c) } }
    this.geo.setIndex(i); this.geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(5, 0, 0), 30)
  }
  /** Horn á rönd j. */
  horn(j: number) { return this.h0 + ((this.h1 - this.h0) * j) / this.m }
  uppfaera(stad: (k: number, ut: THREE.Vector3) => void, g: (k: number, h: number) => number, vidmid?: P3) {
    const { n, m, P, V, c } = this, w = m + 1, heil = Math.abs(this.h1 - this.h0 - TAU) < 1e-4
    for (let k = 0; k <= n; k++) stad(k, c[k])
    N.set(...(vidmid ?? [0.31, 0.24, 0.92]))
    for (let k = 0; k <= n; k++) {
      T.copy(c[Math.min(n, k + 1)]).sub(c[Math.max(0, k - 1)]).normalize(); if (vidmid) N.set(...vidmid); N.addScaledVector(T, -N.dot(T)).normalize(); B.crossVectors(T, N)
      for (let j = 0; j <= m; j++) { const h = this.horn(j), r = g(k, h), co = Math.cos(h) * r, si = Math.sin(h) * r, i = (k * w + j) * 3; P[i] = c[k].x + N.x * co + B.x * si; P[i + 1] = c[k].y + N.y * co + B.y * si; P[i + 2] = c[k].z + N.z * co + B.z * si }
    }
    const e = this.snua ? 1 : -1
    for (let k = 0; k <= n; k++) for (let j = 0; j <= m; j++) {
      const i = (k * w + j) * 3, a = (Math.max(0, k - 1) * w + j) * 3, b = (Math.min(n, k + 1) * w + j) * 3, d = (k * w + (j ? j - 1 : heil ? m - 1 : 0)) * 3, f = (k * w + (j < m ? j + 1 : heil ? 1 : m)) * 3
      const ux = P[b] - P[a], uy = P[b + 1] - P[a + 1], uz = P[b + 2] - P[a + 2], vx = P[f] - P[d], vy = P[f + 1] - P[d + 1], vz = P[f + 2] - P[d + 2]
      const x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx, l = e * Math.hypot(x, y, z) || 1; V[i] = x / l; V[i + 1] = y / l; V[i + 2] = z / l
    }
    this.geo.attributes.position.needsUpdate = true; this.geo.attributes.normal.needsUpdate = true
  }
}
