/** Gögn og reikningur fyrir flipann Skynjunin: líkamskortið í skynberkinum og tveggja punkta prófið.
 * Hlutföll kortsins eru dregin eftir mynd Penfields hjá Guyton og eru skýringarmynd, ekki mæling. */

export type Hluti = 'taer' | 'fotur' | 'bolur' | 'haals' | 'handleggur' | 'hond' | 'andlit' | 'varir' | 'munnur'

export interface Svaedi {
  id: Hluti
  /** Heitið á kortinu. */
  n: string
  /** Hlutfall af lengd ræmunnar. Samtals 1. */
  hl: number
  /** Litur á kortinu. */
  litur: string
}

/** Röðin er sú sama og hjá Penfield: kynfæri og tær innst við miðlínuna, kok og tunga yst niðri. */
export const SVAEDI: Svaedi[] = [
  { id: 'taer', n: 'Tær og kynfæri', hl: 0.07, litur: '#6fd0b0' },
  { id: 'fotur', n: 'Fótur og fótleggur', hl: 0.08, litur: '#4ea8ff' },
  { id: 'bolur', n: 'Mjöðm og bolur', hl: 0.08, litur: '#7f9cf0' },
  { id: 'haals', n: 'Háls, höfuð og öxl', hl: 0.07, litur: '#b06ef0' },
  { id: 'handleggur', n: 'Handleggur', hl: 0.09, litur: '#e06ec0' },
  { id: 'hond', n: 'Hönd og fingur', hl: 0.2, litur: '#ff5a1e' },
  { id: 'andlit', n: 'Andlit, auga og nef', hl: 0.15, litur: '#ffa23a' },
  { id: 'varir', n: 'Varirnar', hl: 0.14, litur: '#ffd84a' },
  { id: 'munnur', n: 'Tunga, tennur og kok', hl: 0.12, litur: '#c0e070' },
]

/** Upphaf og endi hvers svæðis á ræmunni, mælt frá miðlínunni. */
export function bil(id: Hluti): [number, number] {
  let a = 0
  for (const s of SVAEDI) { if (s.id === id) return [a, a + s.hl]; a += s.hl }
  return [0, 0]
}

/* ---------- Tveggja punkta prófið ---------- */
export type Stadur = 'fingur' | 'bak'
/** Staðirnir tveir sem Guyton gefur tölur um: fingurgómur 1 til 2 mm, bak 30 til 70 mm.
 * Breiddin er valin svo mörkin lendi á þeim bilum. */
export const STADIR: Record<Stadur, { n: string; ef: string; breidd: number; mork: [number, number] }> = {
  fingur: { n: 'Fingurgómur', ef: 'fingurgómnum', breidd: 1.25, mork: [1, 2] },
  bak: { n: 'Bak', ef: 'bakinu', breidd: 30, mork: [30, 70] },
}

/** Virknin í berkinum á punkti x (mm frá miðju milli nálanna). Tveir Gauss-toppar.
 * hlidar = hliðarhömlun: dregið er frá nágrannavirkni svo andstæðan skerpist. */
export function virkni(x: number, fjarlaegd: number, b: number, hlidar: boolean): number {
  const g = (d: number) => Math.exp(-((d / b) ** 2))
  const beint = g(x - fjarlaegd / 2) + g(x + fjarlaegd / 2)
  if (!hlidar) return beint
  const n = 1.15 * b
  const hjalit = (g(x - n - fjarlaegd / 2) + g(x + n - fjarlaegd / 2) + g(x - n + fjarlaegd / 2) + g(x + n + fjarlaegd / 2)) / 2
  return Math.max(0, beint - 0.8 * hjalit)
}

/** Finnast tveir punktar? Dalurinn á milli toppanna þarf að vera nógu djúpur. */
export function tveir(fjarlaegd: number, b: number, hlidar: boolean): boolean {
  const toppur = Math.max(virkni(fjarlaegd / 2, fjarlaegd, b, hlidar), 1e-6)
  const dalur = virkni(0, fjarlaegd, b, hlidar)
  return (toppur - dalur) / toppur > 0.18
}
