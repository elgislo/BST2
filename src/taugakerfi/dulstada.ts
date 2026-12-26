import * as THREE from 'three'
import { FYLKI, lidfylki, MIDJUR, TOM, type Armur, type Fotur, type Stada } from './flottahlaup'
import type { Hvad, Leikur, Stelling } from './dulherma'

/** Stellingarnar í leiknum: liggur þversum í rúminu, sest á brúnina, stendur, beygir sig og dettur. RUM er brúnin og hæðin á dýnunni. */
export const RUM = { bruni: 1.1, y: -5.35 }
type Arma = [number, number, number, number]
interface Form { rot: number; kvi: number; brj: number; hof: number; hofy?: number; a: [Arma, Arma]; /** mx, mz, hne, okl */ f: [Arma, Arma]; dz: number; /** Hæð mjaðmarinnar ef hún hvílir á rúminu. */ y: number | null }
const F = (mx: number, hne: number, okl = 0, mz = 4): [Arma, Arma] => [[mx, mz, hne, okl], [mx, mz, hne, okl]]
const MJAD = RUM.y + 1.15
const FORM: Record<Stelling | 'dottinn' | 'reidur', Form> = {
  liggja: { rot: -88, kvi: 0, brj: 2, hof: 6, a: [[-6, 26, 14, 0], [8, 22, 30, 20]], f: F(4, 84, 4, 5), dz: -1.2, y: MJAD },
  sitja: { rot: -2, kvi: 5, brj: 6, hof: -4, a: [[-34, 9, 30, 12], [-34, 9, 30, 12]], f: F(84, 84, 2, 8), dz: -1.2, y: MJAD },
  standa: { rot: 0, kvi: 1, brj: 1, hof: 0, a: [[0, 5, 14, 0], [0, 5, 14, 0]], f: F(0, 4, 0, 2), dz: 4, y: null },
  beygja: { rot: 58, kvi: 26, brj: 24, hof: 6, a: [[-112, 6, 6, 0], [-98, 5, 10, 0]], f: F(66, 20, 6, 5), dz: 2.3, y: null },
  dottinn: { rot: -90, kvi: -3, brj: -2, hof: -10, hofy: 24, a: [[30, 96, 20, 0], [-10, 104, 34, 0]], f: [[14, 14, 70, 14], [2, 10, 88, 18]], dz: -1.2, y: MJAD },
  reidur: { rot: 4, kvi: 3, brj: 5, hof: -8, a: [[-14, 34, 86, 20], [-14, 34, 86, 20]], f: F(4, 10, 0, 5), dz: 4, y: null },
}
const la = (a: number, b: number, k: number) => a + (b - a) * k, mj = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k) }
const blanda = (a: Form, b: Form, k: number): Form => ({ rot: la(a.rot, b.rot, k), kvi: la(a.kvi, b.kvi, k), brj: la(a.brj, b.brj, k), hof: la(a.hof, b.hof, k), hofy: la(a.hofy ?? 0, b.hofy ?? 0, k), dz: la(a.dz, b.dz, k), y: null, a: [0, 1].map((h) => a.a[h].map((x, i) => la(x, b.a[h][i], k))) as Form['a'], f: [0, 1].map((h) => a.f[h].map((x, i) => la(x, b.f[h][i], k))) as Form['f'] })
const T = FYLKI(), v = new THREE.Vector3(), M = new THREE.Vector3(...MIDJUR[0]), prufa = TOM()
function skrifa(f: Form, s: Stada) {
  s.rot[0] = f.rot; s.rot[1] = 0; s.rot[2] = 0; s.kvi[0] = f.kvi; s.brj[0] = f.brj; s.hof[0] = f.hof; s.hof[1] = f.hofy ?? 0; s.hof[2] = 0; s.kvi[1] = s.kvi[2] = s.brj[1] = s.brj[2] = 0; s.upp = 0; s.dz = f.dz
  for (const h of [0, 1]) { const [x, z, oln, inn] = f.a[h], A: Armur = s.a[h]; A.x = x; A.z = z; A.oln = oln; A.inn = inn; const [mx, mz, hne, okl] = f.f[h], L: Fotur = s.f[h]; L.mx = mx; L.mz = mz; L.hne = hne; L.okl = okl; L.ta = 0 }
}
/** Hæð mjaðmarinnar þegar fæturnir standa á gólfinu. */
const haed = (f: Form) => { skrifa(f, prufa); lidfylki(prufa, T); return v.copy(M).applyMatrix4(T[0]).y }
/** Setur stellinguna á milli a og b í s. Mjöðmin fylgir rúminu þar sem hún hvílir á því en annars fótunum. */
function setja(a: Form, b: Form, k: number, s: Stada) {
  const f = blanda(a, b, k), ha = a.y ?? haed(a), hb = b.y ?? haed(b), h = haed(f); skrifa(f, s); s.upp = la(ha, hb, k) - h
}
/** Líkaminn eins og hann er núna í leiknum. tt er klukka fyrir andardrátt og riðu, eftir er tíminn síðan leik lauk. */
export function stelling(s: Leikur, tt: number, eftir: number, st: Stada, rolegt: boolean) {
  const tap = s.lok === 'tapadi', lagt = s.hlid === 'lagt', T0 = s.stelling === 'liggja' ? 0.8 : 0.62, k = mj(0, T0, s.st)
  if (tap && lagt) { // Hnén gefa sig og líkaminn dettur aftur á bak í mjúkt rúmið.
    if (s.stelling === 'liggja') setja(FORM.liggja, FORM.dottinn, mj(0, 0.6, eftir), st)
    else { const a = mj(0, 0.45, eftir), b = mj(0.35, 0.95, eftir); if (b <= 0) setja(FORM[s.stelling], FORM.sitja, a, st); else setja(blandaY(FORM[s.stelling], FORM.sitja, a), FORM.dottinn, b, st) }
    const h = Math.max(0, eftir - 0.95); if (!rolegt) st.upp += 0.9 * Math.abs(Math.sin(h * 7)) * Math.exp(-h * 3)
    return
  }
  const N = s.lok === 'vann' ? FORM.liggja : FORM[s.stelling]
  setja(FORM[s.fyrri], N, k, st)
  if (tap) { const b = mj(0, 0.3, eftir); if (s.stelling === 'standa') setja(FORM.standa, FORM.reidur, b, st); if (!rolegt) { const h = Math.exp(-eftir * 0.9); st.rot[2] += 2.4 * h * Math.sin(tt * 42); st.hof[2] += 4 * h * Math.sin(tt * 37) } }
  const an = Math.sin(tt * 1.6), rid = rolegt ? 0 : Math.min(1, Math.max(0, -s.p - 0.55) * 1.4), sp = rolegt ? 0 : Math.min(1, Math.max(0, s.p - 0.7) * 1.6)
  st.brj[0] += 1.2 * an
  // Svimi: líkaminn riðar til og höfuðið sígur. Of hátt: allt titrar.
  if (s.stelling !== 'liggja') { st.rot[2] += rid * 6 * Math.sin(tt * 2.6); st.kvi[2] += rid * 4 * Math.sin(tt * 2.6 + 0.6); st.hof[0] += rid * 13; st.hof[2] += rid * 11 * Math.sin(tt * 2.1); st.a[0].z += rid * 26; st.a[1].z += rid * 26 }
  st.hof[2] += sp * 1.8 * Math.sin(tt * 39); for (const h of [0, 1]) st.a[h].oln += sp * 20
  // Bregða: hoppar upp með hendur út.
  if (s.sidast === 'bregda' && !tap) { const u = s.t - (s.rod[s.naest - 1]?.t ?? -9); if (u < 0.9) { const q = Math.sin(Math.min(1, u / 0.5) * Math.PI); st.upp += rolegt ? 0 : 1.7 * q; const w = mj(0, 0.08, u) * (1 - mj(0.4, 0.9, u)); for (const h of [0, 1]) { st.a[h].z += 78 * w; st.a[h].x -= 34 * w; st.a[h].oln += 40 * w } st.hof[0] -= 14 * w } }
  if (s.sidast === 'blod' && !tap) { const u = s.t - (s.rod[s.naest - 1]?.t ?? -9), w = mj(0, 0.4, u) * (1 - mj(2.2, 3, u)); st.a[1].x -= 40 * w; st.a[1].oln += 74 * w; st.a[1].inn += 34 * w; st.hof[0] += 12 * w; st.hof[1] -= 14 * w }
}
const blandaY = (a: Form, b: Form, k: number): Form => { const f = blanda(a, b, k); f.y = la(a.y ?? haed(a), b.y ?? haed(b), k); return f }
export const HEITI: Record<Hvad, string> = { liggja: 'Leggst', sitja: 'Sest', standa: 'Stendur upp', beygja: 'Beygir sig', bregda: 'Bregður', blod: 'Sér blóð' }
