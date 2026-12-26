/** Þroskinn: stigin frá taugarennu að heila, ferðin sem frumurnar fara út í börkinn
 * og taugamótin sem fjölga og grisjast. Formin eru teiknuð í senunni, ekki úr líkani. */

export type Stig = 'renna' | 'pipa' | 'thrjar' | 'fimm' | 'heili'
export type P3 = [number, number, number]

export const STIG: [Stig, string, string][] = [
  ['renna', 'Taugarenna', 'um 18 daga'],
  ['pipa', 'Taugapípa', '21 til 28 daga'],
  ['thrjar', 'Þrjár blöðrur', 'um 4 vikur'],
  ['fimm', 'Fimm blöðrur', 'um 5 vikur'],
  ['heili', 'Heilinn', 'við fæðingu'],
]
export const STIGIN = STIG.map(([s]) => s)

/** Miðlínan sem pípan liggur eftir, frá höfuðenda (+z) aftur í halaenda. */
export const PIPA: P3[] = [
  [0.0, 0, 1.5], [0.06, 0, 1.0], [0.09, 0, 0.5], [0.06, 0, 0.0],
  [-0.02, 0, -0.5], [-0.12, 0, -1.0], [-0.2, 0, -1.5], [-0.24, 0, -2.0],
]

/** Blöðrurnar fremst á pípunni. r er radíus, u er staðurinn á ferlinum (0 fremst). */
export interface Bladra { id: string; n: string; u: number; r: number; litur: string; fimm?: boolean }
export const BLODRUR: Bladra[] = [
  { id: 'framheili', n: 'Framheili', u: 0.04, r: 0.34, litur: '#9ab4e8' },
  { id: 'midheili', n: 'Miðheili', u: 0.17, r: 0.26, litur: '#7fe0b0' },
  { id: 'afturheili', n: 'Afturheili', u: 0.31, r: 0.3, litur: '#ff9a6b' },
]
/** Fimm blöðrur: framheilinn og afturheilinn klofna hvor í tvennt. */
export const BLODRUR5: Bladra[] = [
  { id: 'endaheili', n: 'Endaheili', u: 0.03, r: 0.33, litur: '#9ab4e8', fimm: true },
  { id: 'milliheili', n: 'Milliheili', u: 0.14, r: 0.23, litur: '#c9a0ff', fimm: true },
  { id: 'midheili', n: 'Miðheili', u: 0.24, r: 0.2, litur: '#7fe0b0' },
  { id: 'brunaheili', n: 'Brúarheili', u: 0.33, r: 0.24, litur: '#ff9a6b', fimm: true },
  { id: 'mergheili', n: 'Mergheili', u: 0.43, r: 0.2, litur: '#ffd84a', fimm: true },
]

export const STIGTEXTI: Record<Stig, string> = {
  renna: 'Efsta lag fósturvísisins þykknar í plötu og platan sígur niður í miðjunni. Brúnirnar tvær rísa upp beggja vegna rennunnar.',
  pipa: 'Brúnirnar mætast og renna saman í pípu sem lokast frá miðjunni og út til beggja enda. Þetta gerist á 21. til 28. degi, áður en flestir vita af þunguninni.',
  thrjar: 'Fremsti endi pípunnar bólgnar út í þrjár blöðrur: framheila, miðheila og afturheila. Holið inni í þeim verður síðar heilahólfin.',
  fimm: 'Framheilinn klofnar í endaheila og milliheila, og afturheilinn í brúarheila og mergheila. Úr endaheilanum verða hvelin, úr milliheilanum stúkan og undirstúkan.',
  heili: 'Hvelin vaxa aftur yfir allt hitt, yfirborðið leggst í fellingar og börkurinn verður sex lög. Pípan sjálf situr eftir sem heilahólfin og mænugöngin.',
}

/* ---------- Börkurinn byggist innan frá og út ---------- */
/** Lögin sex: það fyrsta sem myndast er innst. 1 er ysta lagið. */
export const LOG: [number, string][] = [[6, 'Lag VI'], [5, 'Lag V'], [4, 'Lag IV'], [3, 'Lag III'], [2, 'Lag II']]
/** Hversu langt út frumur hverrar kynslóðar fara, 0 við hólfvegginn og 1 við yfirborðið. */
export const lagdypt = (lag: number) => 0.2 + (6 - lag) * 0.19

/* ---------- Taugamótin ---------- */
export type Svaedi = 'sjon' | 'framheili'
export const SVAEDIN: [Svaedi, string][] = [['sjon', 'Sjónbörkur'], ['framheili', 'Framheilabörkur']]
/** Aldur í árum þar sem ferillinn er teiknaður. Fæðing er 0. */
export const ALDUR: [number, string][] = [[0, 'fæðing'], [1, '1 árs'], [5, '5 ára'], [12, '12 ára'], [20, '20 ára'], [30, '30 ára']]

/** Þéttleiki taugamóta eftir aldri í árum, 0 til 1. Sjónbörkurinn nær hámarki á fyrsta ári
 * og grisjast snemma, framheilinn nær hámarki síðar og grisjast fram á þrítugsaldur. */
export function taugamot(ar: number, s: Svaedi): number {
  const topp = s === 'sjon' ? 0.4 : 2.2, nidur = s === 'sjon' ? 9 : 24
  const ris = 1 - Math.exp(-Math.max(0, ar + 0.35) / (topp * 0.55))
  const fall = ar <= topp ? 0 : Math.min(1, ((ar - topp) / (nidur - topp)) ** 0.8)
  return Math.max(0.22, ris * (1 - 0.62 * fall))
}
