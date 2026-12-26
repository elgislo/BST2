/* Flipinn Inn: hermunin án React. Vegalengdir og hraðar eru í metrum og metrum á sekúndu, tíminn í sekúndum eins og í líkamanum.
 * Senan hægir á honum með SEINKUN en klukkan sýnir alltaf raunverulegan tíma. */

export type Gerd = 'ab' | 'ad' | 'c'
export const GERDIR: Gerd[] = ['ab', 'ad', 'c']
export interface Thradur { nafn: string; stafur: string; hradi: number; bil: string; litur: string; setning: string; hlutur: string }
/** Hraðinn er valinn innan bilsins í bókinni: Aβ 30 til 70 (Gu 572), Aδ 6 til 30 og C 0,5 til 2 (Gu 584). */
export const THRAEDIR: Record<Gerd, Thradur> = {
  ab: { nafn: 'Snerting', stafur: 'Aβ', hradi: 50, bil: '30 til 70', litur: '#5fb4ff', setning: 'Þú rakst í eitthvað', hlutur: 'Skynberkinum' },
  ad: { nafn: 'Stingur', stafur: 'Aδ', hradi: 20, bil: '6 til 30', litur: '#ffb340', setning: 'Ái!', hlutur: 'Stúkunni og skynberkinum' },
  c: { nafn: 'Seiðingur', stafur: 'C', hradi: 1.5, bil: '0,5 til 2', litur: '#ff5a5a', setning: 'Æ, æ, æ …', hlutur: 'Heilastofninum og stúkunni' },
}
/** Vegalengdin frá tánni að mænunni og þaðan upp í heila, í metrum. Línurnar í senunni eru dregnar eftir þessu (1 eining er 10 cm). */
export const VEG = { fotur: 1.1, maena: 0.5 }
export const HEILD = VEG.fotur + VEG.maena
/** Hve miklu hægar senan gengur en líkaminn meðan á kapphlaupinu stendur. */
export const SEINKUN = 8
/** Verkurinn þarf að vera undir þessu í HALD sekúndur. */
export const MORK = 0.3, HALD = 3
/** Hve mikið af verkjaboðunum snerting getur stöðvað þegar hliðið er alveg lokað (Gu 587, 588). */
export const HEMLUN = 0.8
/** Tími frá högginu þar til boðið er komið að mænunni og heilanum. */
export const komu = (g: Gerd) => ({ maenu: VEG.fotur / THRAEDIR[g].hradi, heila: HEILD / THRAEDIR[g].hradi })

export type Stig = 'bid' | 'hlaup' | 'nudda' | 'unnid'
export interface Puls { g: Gerd; t0: number; leidtogi: boolean; maenu: boolean; fer: boolean; heila: boolean }
export interface Atburdur { k: 'maena' | 'heili'; g: Gerd; fer: boolean; leidtogi: boolean }
export interface Hermun {
  stig: Stig
  /** Tími frá högginu, í líkamanum. */ t: number
  /** Hliðið í afturhorninu, 0 til 1. */ g: number
  /** Nuddið sem mælist núna, 0 til 1. */ inn: number
  skarpur: number; sljor: number; verkur: number
  /** Hve lengi verkurinn hefur verið undir mörkunum. */ nidri: number
  /** Hvenær hvert boð kom í heilann, í líkamanum. */ koma: Record<Gerd, number | null>
  puls: Puls[]; ev: Atburdur[]
  acc: Record<Gerd, number>; sp: Record<Gerd, number>
  /** Hve lengi nudd hefur varað. */ nudd: number
}
export const nyHermun = (): Hermun => ({ stig: 'bid', t: 0, g: 0, inn: 0, skarpur: 0, sljor: 0, verkur: 0, nidri: 0, koma: { ab: null, ad: null, c: null }, puls: [], ev: [], acc: { ab: 1, ad: 1, c: 1 }, sp: { ab: 0, ad: 0, c: 0 }, nudd: 0 })
/** Hve virkir sársaukanemarnir eru þegar t sekúndur eru liðnar. Þeir aðlagast lítið (Gu 583, 584). */
export const nemar = (t: number) => 0.9 + 0.1 * Math.exp(-t / 25)
/** Boð á sekúndu eftir högg: seiðingur og stingur halda áfram að berast úr tánni, snertiboð berast þegar nuddað er. */
export const TIDNI = { c: 5, ad: 2, ab: 14 }

/** Höggið: þrjú boð leggja af stað á sama augnabliki. */
export function hitta(h: Hermun) {
  Object.assign(h, nyHermun(), { stig: 'hlaup' as Stig })
  for (const g of GERDIR) h.puls.push({ g, t0: 0, leidtogi: true, maenu: false, fer: true, heila: false })
}
/** Allt aftur eins og í byrjun. */
export const aftur = (h: Hermun) => { Object.assign(h, nyHermun()) }
/** Staða boðs á leiðinni í metrum frá tánni. */
export const vegur = (h: Hermun, p: Puls) => THRAEDIR[p.g].hradi * (h.t - p.t0)

/** Eitt skref. dt er tíminn á skjánum, nudd er það sem notandinn nuddar núna (0 til 1). */
export function skref(h: Hermun, dt: number, nudd: number) {
  if (h.stig === 'bid') return
  const kapp = h.stig === 'hlaup', d = dt * (kapp ? 1 / SEINKUN : 1)
  h.t += d
  // Hliðið: snertiboðin hemja verkjaboðin í afturhorninu. Það opnast hægar en það lokast (Gu 587, 588).
  const m = kapp ? 0 : Math.max(0, Math.min(1, nudd))
  h.inn += (m - h.inn) * Math.min(1, d * 6)
  h.g += (h.inn - h.g) * Math.min(1, d * (h.inn > h.g ? 5 : 0.7))
  if (h.inn > 0.2) h.nudd += d
  // Boð sem fara af stað jafnt og þétt eftir að kapphlaupinu lýkur.
  if (!kapp) {
    const n = nemar(h.t), r: Record<Gerd, number> = { c: TIDNI.c * n, ad: TIDNI.ad * n, ab: TIDNI.ab * h.inn }
    for (const g of GERDIR) { h.sp[g] += r[g] * d; while (h.sp[g] >= 1) { h.sp[g] -= 1; h.puls.push({ g, t0: h.t - (h.sp[g] / Math.max(r[g], 1e-6)), leidtogi: false, maenu: false, fer: true, heila: false }) } }
  }
  for (let i = h.puls.length - 1; i >= 0; i--) {
    const p = h.puls[i], k = komu(p.g)
    if (!p.maenu && h.t - p.t0 >= k.maenu) {
      p.maenu = true
      // Verkjaboð komast ekki öll í gegnum hliðið: hvert fimmta sleppur þegar það er alveg lokað.
      if (p.g !== 'ab' && !p.leidtogi) { h.acc[p.g] += 1 - HEMLUN * h.g; if (h.acc[p.g] >= 1) h.acc[p.g] -= 1; else p.fer = false }
      else if (p.g !== 'ab') p.fer = h.g < 0.5
      h.ev.push({ k: 'maena', g: p.g, fer: p.fer, leidtogi: p.leidtogi })
    }
    if (p.maenu && p.fer && !p.heila && h.t - p.t0 >= k.heila) {
      p.heila = true
      if (p.leidtogi) {
        h.koma[p.g] = h.t
        if (p.g === 'ad') h.skarpur = 0.6 * (1 - HEMLUN * h.g)
      }
      h.ev.push({ k: 'heili', g: p.g, fer: true, leidtogi: p.leidtogi })
    }
    if ((p.heila || (p.maenu && !p.fer)) && h.t - p.t0 > komu(p.g).heila + 0.4) h.puls.splice(i, 1)
  }
  h.skarpur *= Math.exp(-d / 0.5)
  // Seiðingurinn heldur verknum uppi eftir að hann kemur. Hliðið dregur úr honum.
  if (h.koma.c !== null) h.sljor += (0.9 * nemar(h.t) * (1 - HEMLUN * h.g) - h.sljor) * (1 - Math.exp(-d / 0.5))
  h.verkur = Math.min(1, h.skarpur + h.sljor)
  if (h.stig === 'hlaup' && h.koma.c !== null) h.stig = 'nudda'
  if (h.stig === 'nudda') { h.nidri = h.verkur < MORK ? h.nidri + d : 0; if (h.nidri >= HALD) h.stig = 'unnid' }
  else if (h.stig === 'unnid') h.nidri = h.verkur < MORK ? h.nidri + d : 0
}
