/** Samlagning boða í frumubolnum. Hermunin er hér, án React, svo hægt sé að prófa hana í node.
 *  Tölurnar eru úr Guyton 554 og 555: eitt mót gefur 0,5 til 1 mV, þröskuldur er 10 til 20 mV
 *  yfir hvíldarspennu, og breytingin dvínar á um 15 ms. Myndin þar sýnir 4, 8 og 16 mót. */

export const HVILD = -70
export const THROSK = -55
/** Millivolt sem eitt mót gefur. Guyton gefur 0,5 til 1 mV. */
export const EITT = 0.95
/** Tímafasti hrörnunar í ms. Valinn svo breytingin sé nánast horfin eftir 15 ms. */
export const TAU = 6
/** Hve lengi boðspennan sjálf stendur, í ms. */
export const AP = 2.2

export interface Lysing {
  /** Örvandi mót sem skjóta samtímis. */
  orvandi: number
  /** Hamlandi mót sem skjóta samtímis. */
  hamlandi: number
  /** Hve oft röðin endurtekur sig. */
  lotur: number
  /** Millibil lotanna í ms. */
  bil: number
}

/** Himnuspenna í frumubolnum á tíma t (ms) áður en boðspenna kviknar. */
export function spenna(t: number, l: Lysing) {
  let v = HVILD
  for (let i = 0; i < l.lotur; i++) {
    const t0 = i * l.bil
    if (t < t0) break
    v += (l.orvandi - l.hamlandi) * EITT * Math.exp(-(t - t0) / TAU)
  }
  return v
}

/** Fyrsta augnablikið þar sem þröskuldi er náð, eða null. Leitað í 0,2 ms skrefum. */
export function kviknar(l: Lysing): number | null {
  const endir = (l.lotur - 1) * l.bil + 40
  for (let t = 0; t <= endir; t += 0.2) if (spenna(t, l) >= THROSK) return t
  return null
}

/** Hæsta spenna sem næst áður en boðspennan kviknar. */
export function hamark(l: Lysing) {
  let h = HVILD
  const endir = (l.lotur - 1) * l.bil + 40
  for (let t = 0; t <= endir; t += 0.2) h = Math.max(h, spenna(t, l))
  return h
}

/** Ferillinn sem er teiknaður: spennan, og boðspenna tekur við ef þröskuldi er náð. */
export function ferill(l: Lysing, skref = 0.25) {
  const kv = kviknar(l), endir = (l.lotur - 1) * l.bil + 40
  const p: [number, number][] = []
  for (let t = 0; t <= endir; t += skref) {
    if (kv !== null && t >= kv) {
      const u = t - kv
      // Einfölduð boðspenna: snörp rís í +35 mV og fellur aftur niður fyrir hvíld.
      const v = u < 0.6 ? THROSK + (35 - THROSK) * (u / 0.6)
        : u < AP ? 35 - (35 - (HVILD - 8)) * ((u - 0.6) / (AP - 0.6))
          : Math.min(HVILD, HVILD - 8 + 8 * Math.min(1, (u - AP) / 6))
      p.push([t, v])
    } else p.push([t, spenna(t, l)])
  }
  return p
}
