/** Hermun þarmanna fyrir flipann Þarmarnir. Hún er án React svo hægt sé að keyra hana í node (tharmaprof.mjs).
 *  Þarmurinn er lína frá munni (x = -L/2) að endaþarmi (x = L/2). Bitar eru á línunni og kreist er uppspretta sem ýtir bitunum frá sér:
 *  kreist fyrir aftan bita ýtir honum áfram, kreist fyrir framan ýtir honum til baka. Þetta er einföldun á lögmáli þarmanna, Gu 759.
 *  Allar tölur hér eru stillingar fyrir leikinn, ekki mælingar. */

export const L = 14, R0 = 1.05
export type Stjorn = 'netid' | 'thu'
export interface Biti { id: number; x: number; h: number; v: number; mark: number }
/** Kreist á staðnum x. v er hraði þess eftir þarminum, a styrkur, t aldur og l ending (0 þýðir að það haldist meðan fingur er niðri). */
export interface Kreist { x: number; v: number; a: number; t: number; l: number; fingur: number }
export interface Likan {
  t: number; stjorn: Stjorn; bitar: Biti[]; bid: number[]; kreist: Kreist[]; fingur: Record<number, number>
  /** Hve margir bitar eru komnir út og hve margir koma í leiknum. */
  komid: number; fjoldi: number; naest: number; nr: number; id: number
  /** Þensla þarmaveggjarins, 0 til 1. Leikurinn tapast við 1. */
  thensla: number; /** Hvar þenslan er mest, til að sýna hvað fór úrskeiðis. */ slys: number; orsok: 'bid' | 'trong' | null; sumBid: number; sumTrong: number; lok: 'vann' | 'tapadi' | null
  /** Í leiknum koma bitar í röð og leikurinn endar. Annars koma þeir endalaust og engin þensla er talin. */
  leikur: boolean
  /** Netið: 1 er virkt, 0 er tekið í burtu. Flökkutaug: 0 aftengd, 1 tengd í hvíld, 2 örvuð. Driftaugar: 0 aftengdar, 1 vægar, 2 sterkar. */
  net: number; flokku: 0 | 1 | 2; drift: 0 | 1 | 2
  /** Eðlileg hvíld er 1. Hve hratt netið vinnur núna. */
  hradi: number
  /** Fingur hefur ýtt bita áfram, svo hjálpin hverfur. */
  hreyft: number
}
/** Stærð bita sem helmingslengd. Röðin er föst svo hver umferð sé sú sama og hægt sé að prófa hana. */
export const BITAR = [0.7, 0.7, 0.9, 0.7, 0.9, 1.2, 0.9, 0.7, 1.2, 0.9, 0.7, 0.9]
export const BIL = [4.8, 4.4, 4.0, 3.7, 3.4, 3.1, 2.9, 2.7, 2.6, 2.5, 2.4]
const mjuk = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k) }
export const nyr = (leikur = true): Likan => ({
  t: 0, stjorn: 'netid', bitar: [], bid: [], kreist: [], fingur: {}, komid: 0, fjoldi: BITAR.length, naest: 0.6, nr: 0, id: 0, thensla: 0, slys: -L / 2, orsok: null, sumBid: 0, sumTrong: 0, lok: null, leikur,
  net: 1, flokku: 1, drift: 0, hradi: 1, hreyft: 0,
})
/** Hve hratt netið kreistir í sjálfstýringu. */
export function netHradi(s: Likan) {
  if (s.net <= 0) return 0.04
  const fl = s.flokku === 2 ? 1.7 : s.flokku === 0 ? 0.62 : 1, dr = s.drift === 2 ? 0 : s.drift === 1 ? 0.45 : 1
  return fl * dr
}
const vmax = (h: number) => 9.5 / (0.6 + h)
/** Áhrif kreists á bita sem er d frá því (d > 0 þegar kreistið er fyrir aftan). */
function ahrif(h: number, ad: number) { return mjuk(0, 0.25 + h * 0.6, ad) * (1 - mjuk(h + 1.5, h + 3.4, ad)) }
export function kreistStyrkur(k: Kreist) {
  if (k.fingur === -2) return k.a
  if (k.fingur >= 0 && k.l === 0) return k.a * mjuk(0, 0.12, k.t)
  return k.a * mjuk(0, 0.1, k.t) * (1 - mjuk(0.45, 1, k.t / k.l))
}
/** Fingur nr. f er niðri á staðnum x. */
export function nidur(s: Likan, f: number, x: number) {
  if (s.stjorn !== 'thu' || s.lok) return
  x = Math.max(-L / 2, Math.min(L / 2, x))
  if (s.fingur[f] === undefined) s.kreist.push({ x, v: 0, a: 1, t: 0, l: 0, fingur: f })
  s.fingur[f] = x
  const k = s.kreist.find((q) => q.fingur === f && q.l === 0); if (k) k.x = x
}
/** Fingur lyftur. Stutt snerting skilur eftir bylgju sem heldur áfram í átt að endaþarmi. */
export function upp(s: Likan, f: number, stutt: boolean) {
  const i = s.kreist.findIndex((q) => q.fingur === f && q.l === 0)
  if (i >= 0) { const k = s.kreist[i]; s.kreist.splice(i, 1); if (stutt) s.kreist.push({ x: k.x, v: 1.7, a: 1, t: 0, l: 0.95, fingur: -1 }) }
  delete s.fingur[f]
}
/** Hve mikið er kreist á staðnum x, 0 til 1. */
export function samdrattur(s: Likan, x: number) {
  let m = 0
  for (const k of s.kreist) { const e = (x - k.x) / 0.62; m = Math.max(m, kreistStyrkur(k) * Math.exp(-e * e)) }
  return Math.min(1, m)
}
/** Hve mikið bitarnir teygja á veggnum á staðnum x (radíus í viðbót). */
export function teygja(s: Likan, x: number) {
  let m = 0
  for (const b of s.bitar) { const e = (x - b.x) / (b.h + 0.55); if (Math.abs(e) < 2.4) m = Math.max(m, (0.18 + 0.28 * b.h) * Math.exp(-e * e * 1.6)) }
  return m
}
/** Er pláss fyrir nýjan bita við munninn? */
const laust = (s: Likan, h: number) => s.bitar.every((b) => b.x - b.h > -L / 2 + 2 * h + 2.2)
const stada = (h: number) => -L / 2 + h + 1.3

export function skref(s: Likan, dt: number) {
  if (s.lok) return
  s.t += dt
  const thu = s.stjorn === 'thu', B = s.bitar
  // Bitar koma að munninum.
  s.naest -= dt
  if (s.naest <= 0 && (s.leikur ? s.nr < s.fjoldi : s.bid.length + B.length < 5)) {
    const h = s.leikur ? BITAR[s.nr] : [0.7, 1.0, 0.7, 1.4][s.nr % 4]
    s.bid.push(h); s.nr++; s.naest = s.leikur ? BIL[Math.min(BIL.length - 1, s.nr - 1)] : 4.2
  }
  if (s.bid.length && laust(s, s.bid[0])) { const h = s.bid.shift()!; B.push({ id: s.id++, x: stada(h), h, v: 0, mark: h }) }
  // Kreist: bylgjur og fingur eldast. Í sjálfstýringu hvílir netið fyrir aftan hvern bita (fingur = -2, aðeins til að sýna það).
  s.kreist = s.kreist.filter((k) => k.fingur !== -2)
  for (const k of s.kreist) { k.t += dt; if (k.l > 0) k.x += k.v * dt }
  s.kreist = s.kreist.filter((k) => k.l === 0 || k.t < k.l)
  const rad = netHradi(s); s.hradi = thu ? 0 : rad
  B.sort((a, b) => a.x - b.x)
  const mark: number[] = []
  for (const b of B) {
    let m = 0
    if (thu) {
      let ytt = 0
      for (const k of s.kreist) { const d = b.x - k.x; ytt += Math.sign(d) * kreistStyrkur(k) * ahrif(b.h, Math.abs(d)) }
      m = Math.max(-1, Math.min(1, ytt)) * vmax(b.h)
    } else {
      m = 0.23 * rad * vmax(b.h)
      if (rad > 0.02) s.kreist.push({ x: b.x - b.h - 1.2, v: 0, a: Math.min(1, 0.3 + 0.55 * rad), t: 1, l: 0, fingur: -2 })
    }
    mark.push(m)
  }
  // Hver biti má ekki ýta sér í gegnum kreist fyrir framan sig. Sterkt kreist fyrir framan lokar leiðinni.
  B.forEach((b, i) => {
    let m = mark[i]
    if (m > 0) { const c = samdrattur(s, b.x + b.h + 0.35); if (c > 0.55) m *= 1 - mjuk(0.55, 0.95, c) }
    // Biti sem hefur fengið kraft rennur áfram um stund eftir að kreistið hættir.
    b.v += (m - b.v) * Math.min(1, dt / (Math.abs(m) > Math.abs(b.v) || m * b.v < 0 ? 0.1 : 0.9)); b.x += b.v * dt
  })
  // Bitar komast ekki hver í gegnum annan. Sá aftari ýtir þeim fremri áfram, en ef kreist fyrir framan heldur þeim fremri til baka þrýstast þeir saman.
  let trong = 0, slys = -L / 2
  for (let i = 0; i < B.length - 1; i++) {
    const a = B[i], c = B[i + 1], yfir = a.x + a.h - (c.x - c.h)
    if (yfir > 0) { c.x += yfir; if (mark[i + 1] < -0.05) { trong += -mark[i + 1] / vmax(c.h) + yfir; slys = (a.x + c.x) / 2 } if (c.v < a.v) c.v = a.v }
  }
  let vegg = 0
  if (B.length && B[0].x - B[0].h < -L / 2 + 1.3) { vegg = Math.min(1, -mark[0] / 2); if (vegg > 0.02) slys = B[0].x; B[0].x = -L / 2 + 1.3 + B[0].h; if (B[0].v < 0) B[0].v = 0 }
  for (let i = B.length - 1; i >= 0; i--) if (B[i].x - B[i].h > L / 2 + 0.3) { B.splice(i, 1); s.komid++ }
  if (s.hreyft < 1 && B.some((b) => b.x > -L / 2 + 3.4)) s.hreyft = 1
  // Þensla: bitar bíða við munninn eða þrýstast saman. Í sjálfstýringu er hún ekki talin.
  if (s.leikur && thu) {
    const q = s.bid.length, bid = q ? 0.06 * q ** 1.5 : 0, safn = 0.05 * Math.max(0, B.length - 2) ** 1.4, tr = 0.35 * (trong + vegg) + safn
    s.sumBid += bid * dt; s.sumTrong += tr * dt; if (tr > bid || trong) s.slys = slys; else if (bid) s.slys = -L / 2
    s.thensla = Math.max(0, Math.min(1, s.thensla + (bid + tr - (q || trong || safn ? 0 : 0.18)) * dt))
    if (s.thensla >= 1) { s.lok = 'tapadi'; s.orsok = s.sumBid >= s.sumTrong ? 'bid' : 'trong' }
    else if (s.komid >= s.fjoldi) { s.lok = 'vann'; s.kreist = []; s.fingur = {} }
  }
}
