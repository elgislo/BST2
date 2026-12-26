/** Tilfinningar og umbun: hlutar randkerfisins, umbunarbrautin og óttakeðjan.
 * Hnitin eru miðjur hlutanna í heili.glb, færðar út í vinstra hvelið (+x). */

export type Hluti = 'gyrdill' | 'dreki' | 'mandla' | 'undirstuka' | 'stuka' | 'midheili'
export type P3 = [number, number, number]

export interface Hlutalysing {
  id: Hluti
  n: string
  /** Netið í heili.glb. */
  net: string
  /** Punktur fyrir merki og brautir. */
  p: P3
  litur: string
  /** Hliðrun merkisins: lárétt í pixlum, lóðrétt í einingum. */
  hl: number
  dy: number
}

export const HLUTAR: Hlutalysing[] = [
  { id: 'gyrdill', n: 'Gyrðilfelling', net: 'gyrdill', p: [0.1, 7.3, -0.04], litur: '#9ab4e8', hl: -52, dy: 0.42 },
  { id: 'dreki', n: 'Dreki', net: 'dreki', p: [0.27, 6.87, -0.13], litur: '#c9a0ff', hl: 52, dy: -0.12 },
  { id: 'mandla', n: 'Mandla', net: 'mandla', p: [0.25, 6.88, 0.08], litur: '#ff7ab8', hl: -52, dy: -0.16 },
  { id: 'undirstuka', n: 'Undirstúka', net: 'undirstuka', p: [0.06, 6.92, 0.11], litur: '#ffd84a', hl: -52, dy: 0.04 },
  { id: 'stuka', n: 'Stúka', net: 'stuka', p: [0.1, 7.04, -0.1], litur: '#8fd0e8', hl: 52, dy: 0.12 },
  { id: 'midheili', n: 'Miðheili', net: 'midheili', p: [0.07, 6.87, -0.09], litur: '#7fe0b0', hl: 52, dy: -0.25 },
]
export const HLUTI = Object.fromEntries(HLUTAR.map((h) => [h.id, h])) as Record<Hluti, Hlutalysing>

/** Umbunarbrautin: frá miðheila í djúpkjarnana og þaðan fram í ennisblaðið og gyrðilfellinguna. */
export const UMBUN: P3[][] = [
  [[0.07, 6.87, -0.09], [0.14, 6.93, 0.0], [0.2, 7.0, 0.08]],
  [[0.2, 7.0, 0.08], [0.18, 7.14, 0.25], [0.14, 7.2, 0.44]],
  [[0.2, 7.0, 0.08], [0.16, 7.2, 0.05], [0.11, 7.32, -0.02]],
]
/** Punkturinn þar sem brautirnar mætast: umbunarstöðin í djúpkjörnunum. */
export const UMBUNARSTOD: P3 = [0.2, 7.0, 0.08]

/** Óttakeðjan: mandlan niður í undirstúku og þaðan í heilastofninn. */
export const OTTI: P3[][] = [
  [[0.25, 6.88, 0.08], [0.16, 6.9, 0.11], [0.06, 6.92, 0.11]],
  [[0.06, 6.92, 0.11], [0.05, 6.82, 0.0], [0.04, 6.66, -0.1]],
]

/* ---------- Dópamínspáin ---------- */
export type Lota = 'nytt' | 'laert' | 'brast'
export const LOTUR: [Lota, string][] = [['nytt', 'Óvænt verðlaun'], ['laert', 'Lært merki'], ['brast', 'Verðlaunin bregðast']]
/** Hvenær vísbendingin og verðlaunin koma, í sekúndum af fjórum. */
export const VISB = 1.0, VERDL = 2.4

/** Dópamínsvörunin á tíma t (sekúndur). 0 er grunnlínan, 1 er fullur toppur, neikvætt er dýfa.
 * Óvænt verðlaun gefa topp við verðlaunin sjálf. Þegar merkið er lært færist toppurinn fram á merkið.
 * Bregðist verðlaunin kemur dýfa niður fyrir grunnlínu á nákvæmlega þeim tíma sem þau áttu að koma. */
export function dopamin(t: number, lota: Lota): number {
  const toppur = (midja: number, h: number, b = 0.1) => h * Math.exp(-(((t - midja) / b) ** 2))
  if (lota === 'nytt') return toppur(VERDL, 1)
  if (lota === 'laert') return toppur(VISB, 0.85)
  return toppur(VISB, 0.85) - toppur(VERDL, 0.55, 0.16)
}

export const LOTUTEXTI: Record<Lota, string> = {
  nytt: 'Verðlaunin koma án fyrirvara og dópamínfrumurnar svara þeim sjálfum. Þetta er merki um að eitthvað hafi reynst betra en búist var við.',
  laert: 'Eftir nógu margar endurtekningar færist toppurinn fram á merkið sem boðar verðlaunin. Verðlaunin sjálf koma þá á óvart og vekja ekkert.',
  brast: 'Merkið vekur toppinn eins og áður, en þegar verðlaunin koma ekki fellur dópamínið niður fyrir grunnlínu á nákvæmlega þeirri stundu sem þau áttu að koma.',
}
