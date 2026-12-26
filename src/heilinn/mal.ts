/** Málið: stöðvarnar á leiðinni frá eyra eða auga að munni, leiðirnar á milli þeirra og
 * hvað gerist þegar ein stöð bilar. Hnitin eru úr heili.glb (1 eining = 10 cm, vinstra hvel við +x). */

export type Stod = 'heyrn' | 'wernicke' | 'knippi' | 'broca' | 'hreyfi' | 'sjon' | 'hyrna'
export type Verk = 'heyra' | 'lesa'
type P3 = [number, number, number]

export interface Stodlysing {
  id: Stod
  n: string
  /** Staðurinn á berkinum. Knippið er braut og liggur undir yfirborðinu. */
  p: P3
  /** Hvað stöðin gerir. */
  gerir: string
  /** Hvað gerist þegar hún bilar. */
  bilar: string
  /** Heiti á ástandinu sem fylgir, ef það á sér nafn. */
  heiti?: string
  /** Hliðrun merkisins: lárétt í pixlum og lóðrétt í einingum, svo merkin skarist ekki. */
  hl: number
  dy: number
}

export const STODVAR: Stodlysing[] = [
  { id: 'heyrn', n: 'Heyrnarbörkur', p: [0.62, 7.04, -0.06], hl: -50, dy: -0.62, gerir: 'Tekur við hljóðinu sjálfu og greinir tóna og hljóð orðsins.', bilar: 'Hljóðið kemst ekki inn. Orðin heyrast ekki, en málið sjálft er heilt.' },
  { id: 'wernicke', n: 'Wernicke-svæði', p: [0.59, 6.99, -0.44], hl: 50, dy: -0.3, gerir: 'Leggur merkingu í orðin og velur orðin sem á að segja.', bilar: 'Orðin komast inn en merkingin kemst ekki til skila. Talið rennur áfram og er liðlegt en orðin ruglast.', heiti: 'Wernicke-málstol' },
  { id: 'knippi', n: 'Arcuate fasciculus', p: [0.56, 7.3, -0.16], hl: 50, dy: 0.3, gerir: 'Ber boðin frá Wernicke-svæði fram í Broca-svæði.', bilar: 'Skilningur og tal haldast en endurtekning bregst, því orðin komast ekki fram í talstöðina.', heiti: 'Leiðslumálstol' },
  { id: 'broca', n: 'Broca-svæði', p: [0.57, 7.07, 0.23], hl: -50, dy: -0.35, gerir: 'Raðar saman hreyfimynstrunum sem mynda orðin.', bilar: 'Maður veit hvað hann vill segja en kemur því ekki út. Talið verður stirt og fáort en skilningur helst.', heiti: 'Hreyfimálstol' },
  { id: 'hreyfi', n: 'Hreyfibörkur', p: [0.61, 7.22, 0.02], hl: -50, dy: 0.55, gerir: 'Sendir boðin til vara, tungu, barkakýlis og öndunarvöðva.', bilar: 'Orðin eru til í huganum en vöðvarnir fá ekki boðin og framburðurinn klúðrast.' },
  { id: 'sjon', n: 'Sjónbörkur', p: [0.22, 6.94, -0.88], hl: 50, dy: -0.55, gerir: 'Tekur við stöfunum af blaðinu.', bilar: 'Stafirnir sjást ekki. Heyrt mál er óskert.' },
  { id: 'hyrna', n: 'Angular gyrus', p: [0.5, 7.14, -0.7], hl: 50, dy: 0.1, gerir: 'Breytir stöfunum í orð sem Wernicke-svæðið getur lagt merkingu í.', bilar: 'Maður sér orðin og veit að þau eru orð en nær ekki merkingunni. Heyrt mál skilst áfram.', heiti: 'Orðblinda' },
]

export const STOD = Object.fromEntries(STODVAR.map((s) => [s.id, s])) as Record<Stod, Stodlysing>

/** Leiðirnar tvær gegnum stöðvarnar, í röð. */
export const LEIDIR: Record<Verk, Stod[]> = {
  heyra: ['heyrn', 'wernicke', 'knippi', 'broca', 'hreyfi'],
  lesa: ['sjon', 'hyrna', 'wernicke', 'knippi', 'broca', 'hreyfi'],
}

export const VERK: Record<Verk, { n: string; x: string }> = {
  heyra: { n: 'Heyra og endurtaka', x: 'Orð berst inn um eyrað og á að koma aftur út um munninn.' },
  lesa: { n: 'Lesa upphátt', x: 'Orð á blaði fer inn um augað og á að koma út um munninn.' },
}

/** Leggirnir milli stöðva, dregnir sem bogar. Knippið er langi bogi yfir hliðarskoruna. */
export const LEGGIR: [Stod, Stod][] = [
  ['heyrn', 'wernicke'], ['sjon', 'hyrna'], ['hyrna', 'wernicke'],
  ['wernicke', 'knippi'], ['knippi', 'broca'], ['broca', 'hreyfi'],
]

/** Hvar stöðvast boðið á leiðinni? Skilar vísinum á fyrstu biluðu stöðina, annars -1. */
export function stopp(verk: Verk, bilud: Stod | null): number {
  if (!bilud) return -1
  return LEIDIR[verk].indexOf(bilud)
}

/** Dómurinn: hvað kemur út úr munninum. */
export function domur(verk: Verk, bilud: Stod | null): { fyrirsogn: string; texti: string } {
  if (!bilud) return {
    fyrirsogn: verk === 'heyra' ? 'Orðið kemur rétt út' : 'Lesturinn gengur',
    texti: verk === 'heyra'
      ? 'Hljóðið verður að orði, orðið að merkingu, merkingin að hreyfimynstri og hreyfimynstrið að tali. Smelltu á stöð til að taka hana úr sambandi.'
      : 'Stafirnir verða að orði, orðið að merkingu og merkingin heldur sömu leið fram í talstöðina. Smelltu á stöð til að taka hana úr sambandi.',
  }
  const s = STOD[bilud]
  if (!LEIDIR[verk].includes(bilud)) return {
    fyrirsogn: 'Þetta verk sleppur',
    texti: `${s.n} er ekki á þessari leið, svo verkið gengur áfram. Skiptu um verk til að sjá hvað tapast.`,
  }
  return { fyrirsogn: s.heiti ?? 'Leiðin rofnar', texti: s.bilar }
}

/** Þrjú próf sem notuð eru til að greina málstol að. */
export type Prof = 'talflaedi' | 'skilningur' | 'endurtekning'
export const PROF: [Prof, string][] = [['talflaedi', 'Talflæði'], ['skilningur', 'Skilningur'], ['endurtekning', 'Endurtekning']]

/** Hversu vel hvert próf gengur þegar stöð er biluð: 1 = heilt, 0,5 = skert, 0 = brostið. */
export const UTKOMA: Record<Stod, Record<Prof, number>> = {
  heyrn: { talflaedi: 1, skilningur: 0.5, endurtekning: 0 },
  wernicke: { talflaedi: 1, skilningur: 0, endurtekning: 0 },
  knippi: { talflaedi: 1, skilningur: 1, endurtekning: 0 },
  broca: { talflaedi: 0, skilningur: 1, endurtekning: 0 },
  hreyfi: { talflaedi: 0.5, skilningur: 1, endurtekning: 0.5 },
  sjon: { talflaedi: 1, skilningur: 1, endurtekning: 1 },
  hyrna: { talflaedi: 1, skilningur: 1, endurtekning: 1 },
}
