/** Hermunin í Hraðanum, án React svo hægt sé að prófa hana í node. Ein sekúnda í leiknum er einn dagur í líkamanum.
 * Guyton 910: eftir stóran skammt af T4 sést ekkert í 2 til 3 daga, verkunin nær hámarki á 10 til 12 dögum og helmingast svo á um 15 dögum.
 * Stærð skammta, breidd græna bandsins og hve fljótt joðið klárast er valið fyrir leikinn. */
export const DAGAR = 63
const BID = 2.5, INN = 0.24, UT = Math.LN2 / 15
/** Skammtur sem heldur verkuninni 1 óbreyttri í einn dag. */
export const VIDHALD = UT
/** Kuldakastið, dagur sem joðið klárast og dagur sem saltið kemur. */
export const KULDI: [number, number] = [14, 27], JODLAUST = 28, SALT = 35, SKVETTUR = 4
const RYMD = 0.4, LOSUN = 0.4, FYLLING = 0.17

export type Lok = '' | 'haegt' | 'hratt' | 'sigur'
export interface Stada {
  t: number; /** Hormón á leiðinni: [dagurinn sem það kemst í gagnið, magn]. */ leid: [number, number][]
  /** T4 sem bíður í blóði og frumum. */ bid: number; /** Verkunin í frumunum. 1 er passlegt í venjulegu veðri. */ X: number
  /** Hormónforði kirtilsins, 0 til 1. */ fordi: number; /** Stærð kirtils, 1 er venjuleg. */ staerd: number; tsh: number
  jod: boolean; skvett: number; /** Syfjan og bruninn. Leikurinn tapast við 1. */ syfja: number; bruni: number; thyngd: number; hiti: number
  rett: number; lok: Lok; saga: { t: number; X: number }[]; kreist: { t: number; m: number }[]; /** Losað í þessum ramma. */ losad: number
}
export const ny = (): Stada => ({ t: 0, leid: [], bid: UT / INN, X: 1, fordi: 1, staerd: 1, tsh: 1, jod: true, skvett: 0, syfja: 0, bruni: 0, thyngd: 0, hiti: 0, rett: 0, lok: '', saga: [{ t: 0, X: 1 }], kreist: [], losad: 0 })

const mjuk = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k) }
/** Hve kalt er, 0 til 1. */
export const kuldi = (t: number) => mjuk(KULDI[0] - 1.5, KULDI[0] + 2.5, t) * (1 - mjuk(KULDI[1] - 2, KULDI[1] + 2, t))
/** Þörfin fyrir hormón. Í kulda þarf líkaminn meiri bruna. */
export const thorf = (t: number) => 1 + 0.32 * kuldi(t)
export const band = (t: number): [number, number] => [0.86 * thorf(t), 1.3 * thorf(t)]
/** Hraði myndarinnar. Hann er ýktur svo munurinn sjáist. */
export const hradi = (X: number) => (X < 1 ? 0.14 + 0.86 * X ** 1.35 : Math.min(3.4, 1 + (X - 1) * 1.5))

export function skref(s: Stada, dt: number, kreista: boolean) {
  s.losad = 0
  if (s.lok || dt <= 0) return
  s.t += dt
  if (s.jod && s.t >= JODLAUST && !s.skvett) s.jod = false
  s.fordi = Math.min(1, Math.max(0, s.fordi + (s.jod ? FYLLING / RYMD : -0.14) * dt))
  if (kreista && s.fordi > 0) {
    const m = Math.min(s.fordi * RYMD, LOSUN * dt); s.fordi -= m / RYMD; s.losad = m; s.leid.push([s.t + BID, m])
    const k = s.kreist.at(-1); if (k && s.t - k.t < 0.8) k.m += m; else s.kreist.push({ t: s.t, m })
  }
  while (s.leid.length && s.leid[0][0] <= s.t) s.bid += s.leid.shift()![1]
  const inn = s.bid * (1 - Math.exp(-INN * dt)); s.bid -= inn; s.X += inn - s.X * (1 - Math.exp(-UT * dt))
  // Heiladingullinn skynjar hormónið í blóðinu löngu áður en brunaáhrifin sjást. Losunin stöðvast næstum þegar magnið er um 1,75 sinnum það sem þarf (Guyton 915).
  const mark = tshMark(s), T = 1 - Math.exp(-dt * 2.2); s.tsh += (mark - s.tsh) * T
  s.staerd = Math.min(2.3, Math.max(1, s.staerd + (s.jod ? -0.05 : 0.17 * Math.max(0, s.tsh - 0.7)) * dt))
  const [a, b] = band(s.t), nedan = (a - s.X) / a, ofan = (s.X - b) / b
  s.syfja = Math.min(1, Math.max(0, s.syfja + (nedan > 0 ? 0.03 + 0.26 * nedan : -0.09) * dt)); s.bruni = Math.min(1, Math.max(0, s.bruni + (ofan > 0 ? 0.03 + 0.2 * ofan : -0.09) * dt))
  if (nedan <= 0 && ofan <= 0) s.rett += dt
  const h = s.X / thorf(s.t); s.thyngd += ((1 - h) * 0.12 - s.thyngd * 0.03) * dt; s.hiti += (Math.max(-1, Math.min(1, (h - 1) * 1.5)) - s.hiti) * (1 - Math.exp(-dt * 0.7))
  const l = s.saga.at(-1)!; if (s.t - l.t >= 0.25) s.saga.push({ t: s.t, X: s.X })
  if (s.syfja >= 1) s.lok = 'haegt'; else if (s.bruni >= 1) s.lok = 'hratt'; else if (s.t >= DAGAR) s.lok = 'sigur'
}
/** Hormón í blóðinu miðað við það sem þarf. 1 er passlegt. */
export const iblodi = (s: Stada) => (0.55 * ((s.bid + s.leid.reduce((a, l) => a + l[1], 0)) / (UT / INN + BID * UT)) + 0.45 * s.X) / thorf(s.t)
const tshMark = (s: Stada) => Math.min(2.4, Math.max(0, (1.75 - iblodi(s)) / 0.75) ** 1.4)
/** Joðsaltið. Eftir nokkrar skvettur kemst joð aftur í kirtilinn. */
export function skvetta(s: Stada) { if (s.jod || s.t < SALT || s.lok) return false; s.skvett++; if (s.skvett >= SKVETTUR) s.jod = true; return true }
/** Það sem verkunin verður næstu daga ef ekkert meira losnar. */
export function framundan(s: Stada, dagar = 16) {
  const u: { t: number; X: number }[] = []; let { bid, X } = s, i = 0; const h = 0.25
  for (let t = s.t; t <= Math.min(DAGAR, s.t + dagar); t += h) { u.push({ t, X }); while (i < s.leid.length && s.leid[i][0] <= t) bid += s.leid[i++][1]; const f = bid * (1 - Math.exp(-INN * h)); bid -= f; X += f - X * (1 - Math.exp(-UT * h)) }
  return u
}
