import { mjuk } from '../svid/Leiksvid'
/** Tímaás kaflans: s er staðan á stikunni (0 til 1) og h klukkustundir frá snertingu. Stikan er teygð í byrjun svo mínúturnar sjáist. */
export const HNUTAR: [number, number, string][] = [[0, 0, '0'], [0.16, 5 / 60, '5 mín.'], [0.34, 0.5, '30 mín.'], [0.45, 1, '1 klst.'], [0.57, 2, '2 klst.'], [0.8, 8, '8 klst.'], [1, 24, '24 klst.']]
export const klst = (s: number) => { for (let i = 1; i < HNUTAR.length; i++) { const [a, x] = HNUTAR[i - 1], [b, y] = HNUTAR[i]; if (s <= b) return x + ((s - a) / (b - a)) * (y - x) } return 24 }
export const stada = (h: number) => { for (let i = 1; i < HNUTAR.length; i++) { const [a, x] = HNUTAR[i - 1], [b, y] = HNUTAR[i]; if (h <= y) return a + ((h - x) / (y - x)) * (b - a) } return 1 }
/** Snemmviðbragð: hæst eftir 5 til 30 mínútur og gengið yfir á um klukkustund. */
export const snemm = (h: number) => mjuk(0.01, 0.14, h) * (1 - mjuk(0.45, 1.25, h))
/** Síðviðbragð: hefst eftir 2 til 8 klukkustundir, hæst eftir 3 til 9 og getur varað í sólarhring eða lengur. */
export const sid = (h: number) => 0.82 * mjuk(1.8, 6, h) * (1 - 0.72 * mjuk(9, 26, h))
export const ordTimi = (h: number) => (h < 0.99 ? `${Math.round(h * 60)} mín.` : h < 3 ? `${(Math.round(h * 2) / 2).toString().replace('.', ',')} klst.` : `${Math.round(h)} klst.`)
/** Staðan núna, lesin í hverjum ramma af senunni. */
export const TI = { s: 0 }
