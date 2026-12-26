/** Hermunin í leiknum Eggið: einn tíðahringur. Engin React og engin mynd, svo hægt sé að prófa hana í node (egg-prof.mjs).
 *  Röðin og tímarnir fylgja Guyton 987–998. Styrkur hormónanna er hlutfall af kvarða leiksins, ekki mæling. */
export type Fasi = 'bid' | 'fsh' | 'lh' | 'toppur' | 'egglos' | 'gul' | 'lok'
export type Lok = 'sigur' | 'lagt' | 'veikur' | 'morg' | 'slima'
export interface Bu { /** Stærð, 1 er fullþroska. */ s: number; hamark: number; /** Hve treglega það svarar FSH, 0 er best. */ treg: number; visnar: boolean; /** Hvort það vex, stendur í stað eða rýrnar núna. */ v: number }
export interface Atvik { t: 'sest' | 'forysta' | 'visnar' | 'throskad' | 'snyst' | 'hogg' | 'nog' | 'springur' | 'gripid' | 'gulslokknar' | 'blaeding' | 'vaknar' | 'lok'; i?: number; g?: number }
export interface Punktur { d: number; fsh: number; lh: number; est: number; pro: number; inh: number }
export interface Egg {
  fasi: Fasi; lok: Lok | null; d: number; t: number; /** Tími í núverandi fasa. */ tf: number
  haldid: boolean; /** Klukkan bíður í nokkrar sekúndur eftir fyrsta takinu. */ hafid: boolean; fsh: number; est: number; inh: number; lh: number; pro: number; hemlun: number; setst: number
  bu: Bu[]; forysta: number; ripe: number; /** Dagar sem estrógenið hefur verið yfir þröskuldinum. */ hatt: number
  hledsla: number; hogg: number; sidastaHogg: number; lhTopp: number
  dEgglos: number; egg: number; /** Bendillinn yfir slímunni, 0 til 1, eða -1. */ x: number; kirtlar: number[]; mm: number; mmEgglos: number; mmMest: number; tilbuin: number; blaedir: number
  saga: Punktur[]; atvik: Atvik[]; sudT: number
}
export const FJOLDI = 8, KIRTLAR = 8, ROSKINN = 0.78, HAEST = 0.6, THRJATIUOGSEX = 1.5, SEXFALT = 6, SIDASTI = 20, LHTIMI = 8, GULLID: [number, number] = [0.64, 0.92], NOG_SLIMA = 0.6
const kl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x))
export const mj = (a: number, b: number, x: number) => { const k = kl((x - a) / (b - a)); return k * k * (3 - 2 * k) }
export const teningur = (fra: number) => { let s = fra >>> 0 || 1; return () => { s = (s + 0x6d2b79f5) >>> 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 } }

/** fremst er sætið þar sem duglegasta eggbúið er. */
export function nytt(fra = 1): Egg {
  const R = teningur(fra), fremst = Math.floor(R() * 4)
  const bu = Array.from({ length: FJOLDI }, (_, i): Bu => ({ s: 0.13 + 0.03 * R(), hamark: 0, treg: i === fremst ? 0 : 0.4 + 0.6 * R(), visnar: false, v: 0 }))
  return { fasi: 'bid', lok: null, d: 1, t: 0, tf: 0, haldid: false, hafid: false, fsh: 0.3, est: 0.1, inh: 0.1, lh: 1, pro: 0, hemlun: 0, setst: 0, bu, forysta: -1, ripe: 0, hatt: 0, hledsla: 0, hogg: 0, sidastaHogg: 0, lhTopp: 1, dEgglos: 0, egg: 0, x: -1, kirtlar: Array(KIRTLAR).fill(0), mm: 1.3, mmEgglos: 0, mmMest: 0, tilbuin: 0, blaedir: 0.6, saga: [], atvik: [], sudT: R() * 10 }
}
export const byrja = (e: Egg) => { if (e.fasi === 'bid') { e.fasi = 'fsh'; e.tf = 0; e.fsh = 0.42 } }
/** Hve mikið FSH eggbúið þarf til að vaxa. Stærra eggbú er með fleiri viðtaka og kemst af með minna. */
export const thorf = (b: Bu) => 0.56 + 0.17 * b.treg - 0.36 * mj(0.25, 0.95, b.s)
const lifa = (e: Egg) => e.bu.filter((b) => !b.visnar)
export const fremsta = (e: Egg) => { let k = -1; e.bu.forEach((b, i) => { if (!b.visnar && (k < 0 || b.s > e.bu[k].s)) k = i }); return k }
/** Græna beltið: nóg handa því sem er fremst, of lítið handa hinum. */
export function beltid(e: Egg): [number, number] {
  const k = fremsta(e); if (k < 0) return [0.5, 1]
  let u = 1; e.bu.forEach((b, i) => { if (i !== k && !b.visnar) u = Math.min(u, thorf(b)) })
  const lagt = thorf(e.bu[k]), opid = 1 - mj(4.5, 6.5, e.d)
  return [lagt, Math.max(lagt + 0.1, Math.min(u, lagt + 0.3) * (1 - opid) + opid)]
}
/** Mesta FSH sem heiladingullinn ræður við þegar estrógen og inhibín sitja á honum. */
export const thak = (e: Egg) => 1 - 0.42 * e.hemlun

/** Taka fast á eða sleppa. Í LH-fasanum er höggið í því að sleppa. */
export function halda(e: Egg, a: boolean) {
  if (e.haldid === a) return
  e.haldid = a; if (a) e.hafid = true
  if (e.fasi === 'lh') { if (a) e.hledsla = 0.001; else if (e.hledsla > 0) hogg(e, e.hledsla) }
}
function hogg(e: Egg, c: number) {
  const gott = c >= GULLID[0] && c <= GULLID[1], g = gott ? 1 : c > GULLID[1] ? 0.2 : 0.35 * (c / GULLID[0]) ** 2
  e.lh *= 1 + 0.8 * g; e.hogg++; e.sidastaHogg = g; e.hledsla = 0; e.atvik.push({ t: 'hogg', g })
}
const naest = (e: Egg, f: Fasi) => { e.fasi = f; e.tf = 0 }
const enda = (e: Egg, l: Lok) => { e.lok = l; naest(e, 'lok'); e.atvik.push({ t: 'lok' }) }

export function skref(e: Egg, dt: number) {
  if (e.fasi === 'bid') { e.t += dt; return }
  if (e.fasi === 'lok') { e.t += dt; e.tf += dt; e.fsh += (0.38 - e.fsh) * dt * 0.8; e.blaedir += ((e.lok === 'lagt' || e.lok === 'veikur' ? 0 : e.tf < 5 ? 0.8 : 0.35) - e.blaedir) * dt; return }
  e.t += dt; e.tf += dt; e.sudT += dt
  const d0 = e.d, q0 = e.dEgglos ? e.d - e.dEgglos : 0
  let dd = 0
  if (e.fasi === 'fsh') dd = e.hafid || e.tf > 6 ? dt * 0.4 : 0
  else if (e.fasi === 'lh') dd = dt * 0.09
  else if (e.fasi === 'toppur') dd = dt * 0.25
  else if (e.fasi === 'egglos') dd = dt * 0.12
  else dd = dt * (q0 < 7.8 ? 0.62 : q0 < 12 ? 1.05 : 0.55)
  e.d += dd
  const q = e.dEgglos ? e.d - e.dEgglos : 0

  // Estrógenið kemur úr eggbúunum, mest úr því sem er fremst, og seinna úr gulbúinu.
  const gulbu = mj(0, 7.6, q) * (1 - mj(7.8, 12, q))
  let eM = 0.07 + e.bu.reduce((a, b) => a + (b.visnar ? 0.2 : 1) * b.s ** 4, 0)
  if (e.fasi === 'toppur' || e.fasi === 'egglos') eM = 0.45
  if (e.fasi === 'gul') eM = 0.1 + 0.42 * gulbu
  e.est += (Math.min(1.15, eM) - e.est) * (1 - Math.exp(-dt * 2.2))
  const iM = e.fasi === 'gul' ? 0.1 + 0.8 * gulbu : 0.1 + 0.6 * mj(0.4, 1, Math.max(0, ...lifa(e).map((b) => b.s))); e.inh += (iM - e.inh) * (1 - Math.exp(-dt * 2))
  e.pro += ((e.fasi === 'gul' ? gulbu : e.fasi === 'egglos' ? 0.05 : 0) * Math.max(1, Math.min(1.1, 0.9 + 0.1 * e.egg)) - e.pro) * (1 - Math.exp(-dt * 3))
  const hM = e.fasi === 'gul' ? 0.35 * (1 - mj(10, 13, q)) + 0.65 * gulbu : e.fasi === 'fsh' ? mj(0.04, 0.6, e.est) : 0; e.hemlun += (hM - e.hemlun) * (1 - Math.exp(-dt * 2.5))
  const setst = Math.floor(e.hemlun * 6.001)
  if (e.fasi === 'fsh' && setst > e.setst) { e.fsh = Math.max(0.05, e.fsh - 0.05); e.atvik.push({ t: 'sest', i: setst - 1 }) }
  e.setst = setst

  if (e.fasi === 'fsh') {
    const t = thak(e), k = !dd ? 0 : e.haldid ? 1.9 * (1 - 0.45 * e.hemlun) : 1.25
    e.fsh += ((e.haldid ? t : 0.02) - e.fsh) * (1 - Math.exp(-dt * k))
    const sud = 0.025 * Math.sin(e.sudT * 0.9) + 0.02 * Math.sin(e.sudT * 2.1 + 1)
    e.bu.forEach((b, i) => {
      const n = thorf(b) + sud
      if (b.visnar) { b.v = -1; b.s += (0.07 - b.s) * (1 - Math.exp(-dt * 0.5)); return }
      const m = e.fsh - n
      if (m > 0) { const g = 0.0755 * (1 - 0.24 * b.treg) * (0.5 + 0.5 * kl(m / 0.16)); b.s = Math.min(1.02, b.s + g * dd); b.v = 1 } else { b.s -= (e.d < 4 || i !== e.forysta ? 0.042 : 0.065) * kl(-m / 0.12) * dd; b.v = m < -0.04 ? -1 : 0 }
      b.hamark = Math.max(b.hamark, b.s)
      // Eggbú sem fær ekki nóg FSH hættir að vaxa og verður ekki vakið aftur.
      if (b.s < b.hamark - (i === e.forysta ? 0.16 : 0.09) || b.s < 0.07) { b.visnar = true; e.atvik.push({ t: 'visnar', i }) }
    })
    const k2 = fremsta(e)
    if (k2 < 0) return enda(e, 'lagt')
    if (e.d > 5.8 && k2 !== e.forysta) { e.forysta = k2; e.atvik.push({ t: 'forysta', i: k2 }) }
    if (e.est > HAEST && e.bu[k2].s > 0.86) { if (!e.hatt) e.atvik.push({ t: 'throskad', i: k2 }); e.hatt += dd } else e.hatt = Math.max(0, e.hatt - dd * 2)
    if (e.hatt >= THRJATIUOGSEX) { naest(e, 'lh'); e.haldid = false; e.hledsla = 0; e.atvik.push({ t: 'snyst' }) } else if (e.d > SIDASTI) return enda(e, 'lagt')
  } else if (e.fasi === 'lh') {
    if (e.haldid && e.hledsla > 0) { e.hledsla += dt * (0.95 + 0.12 * Math.min(4, e.hogg)); if (e.hledsla >= 1.12) { hogg(e, 1.12); e.haldid = false } }
    if (e.lh > 1) e.lh = Math.max(1, e.lh * Math.exp(-dt * 0.17))
    e.fsh += (0.3 + 0.05 * Math.min(8, e.lh) - e.fsh) * (1 - Math.exp(-dt * 5)); e.lhTopp = Math.max(e.lhTopp, e.lh)
    if (e.lh >= SEXFALT) { naest(e, 'toppur'); e.haldid = false; e.atvik.push({ t: 'nog' }) } else if (e.tf > LHTIMI) return enda(e, 'veikur')
  } else if (e.fasi === 'toppur') {
    e.lh = Math.min(9.5, e.lh + dt * 3 * (e.tf < 0.9 ? 1 : 0)) * (e.tf > 1.4 ? Math.exp(-dt * 0.35) : 1); e.lhTopp = Math.max(e.lhTopp, e.lh); e.fsh += (0.72 - e.fsh) * dt * 2
    e.bu.forEach((b, i) => { if (!b.visnar) { if (b.s > ROSKINN) b.s = Math.min(1.16, b.s + dt * 0.05); else { b.visnar = true; e.atvik.push({ t: 'visnar', i }) } } })
    if (e.tf >= TOPPTIMI) { e.egg = e.bu.filter((b) => !b.visnar).length; e.dEgglos = e.d; e.mmEgglos = e.mm; naest(e, 'egglos'); e.atvik.push({ t: 'springur' }) }
  } else if (e.fasi === 'egglos') {
    e.lh *= Math.exp(-dt * 0.6); e.fsh += (0.24 - e.fsh) * dt
    if (e.tf >= FLUG) { naest(e, 'gul'); e.atvik.push({ t: 'gripid' }) }
  } else {
    e.lh += (0.8 - e.lh) * (1 - Math.exp(-dt)); e.fsh += (0.36 - 0.27 * e.hemlun - e.fsh) * (1 - Math.exp(-dt * 1.5))
    e.kirtlar = e.kirtlar.map((k, i) => { const a = e.x < 0 ? 0 : kl(1 - Math.abs(e.x - (i + 0.5) / KIRTLAR) / 0.13); return kl(k + dt * ((a > 0 ? 1.5 * a * (0.25 + 0.75 * e.pro) * (e.pro > 0.02 && q < 11 ? 1 : 0) : 0) - 0.012)) })
    const fyllt = e.kirtlar.reduce((a, b) => a + b, 0) / KIRTLAR; if (q < 11.5) e.tilbuin = Math.max(e.tilbuin, fyllt)
    if (q0 < 8.6 && q >= 8.6) e.atvik.push({ t: 'gulslokknar' })
    if (d0 - e.dEgglos < 14 && q >= 14) e.atvik.push({ t: 'blaeding' })
    e.blaedir += ((q > 14 ? 1 : 0) - e.blaedir) * (1 - Math.exp(-dt * 3))
    if (q >= 14.8) { e.atvik.push({ t: 'vaknar' }); return enda(e, e.egg > 1 ? 'morg' : e.tilbuin >= NOG_SLIMA ? 'sigur' : 'slima') }
  }

  // Þykkt legslímunnar í mm. Bókin gefur 3–5 mm við egglos og 5–6 mm viku seinna.
  if (e.fasi !== 'gul') { if (e.d < 5) { e.mm += (0.6 - e.mm) * (1 - Math.exp(-dd * 0.8)); e.blaedir = 0.75 * (1 - mj(3, 5, e.d)) } else { e.blaedir = 0; e.mm = Math.min(5, e.mm + dd * 0.72 * Math.sqrt(kl(e.est, 0, 0.9))) } } else {
    const fullt = e.mmEgglos + Math.max(0.3, 5.9 - e.mmEgglos) * mj(0, 0.85, e.tilbuin); let m = q < 11.5 ? fullt : fullt * (1 - 0.35 * mj(11.5, 14, q)); m *= 1 - 0.5 * mj(14, 14.8, q); e.mm += (m - e.mm) * (1 - Math.exp(-dt * 3))
  }
  e.mmMest = Math.max(e.mmMest, e.mm)
  const s = e.saga[e.saga.length - 1]; if (!s || e.d - s.d > 0.12 || (e.fasi === 'lh' && e.d - s.d > 0.03)) e.saga.push({ d: e.d, fsh: e.fsh, lh: e.lh, est: e.est, pro: e.pro, inh: e.inh })
}
/** Klukkustundir frá LH-toppi að egglosi eru um 16. Hér taka þær TOPPTIMI sekúndur. */
export const TOPPTIMI = 3.6, FLUG = 3.4
