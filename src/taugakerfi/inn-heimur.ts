/* Flipinn Inn: sameiginlegt ástand senunnar og staðsetningar. Ekkert React hér. 1 eining er 10 cm, hægri hlið líkamans er við -x og framhliðin við +z. */
import * as THREE from 'three'
import { gangz } from '../maena/likan'
import { stadir } from '../maena/Sneid'
import type { Gerd, Hermun } from './inn-likan'
import { nyHermun } from './inn-likan'

export type P3 = [number, number, number]
export interface Run { g: Gerd; fer: boolean; col: boolean; sc0: number }
export interface Blossi { p: THREE.Vector3; litur: string; sc0: number; st: number }
/** Allt sem senan og hnapparnir deila. Það er mælt og skrifað í hverjum ramma, ekki geymt í React. */
export interface Inn {
  h: Hermun
  /** Tími á skjánum í sekúndum, fylgir hraðanum. */ sc: number
  sveifla: number | null; hogg: number
  /** Nudd frá notanda, í punktum frá síðasta ramma, og bilstöngin. */ dist: number; /** Hraði nuddsins, jafnaður. */ nudd: number; tak: boolean
  /** Hvar táin er á skjánum og hve stór hún er, í punktum. */ skjar: { x: number; y: number; r: number }
  bend: { mjodm: number; hne: number }
  lens: (Run | null)[]; li: number
  bl: Blossi[]
  /** Hvað er komið í heilann. */ heili: Record<Gerd, boolean>
}
export const nyttInn = (): Inn => ({ h: nyHermun(), sc: 0, sveifla: null, hogg: -1, dist: 0, nudd: 0, tak: false, skjar: { x: -999, y: -999, r: 0 }, bend: { mjodm: 0, hne: 0 }, lens: Array.from({ length: 44 }, () => null), li: 0, bl: [], heili: { ab: false, ad: false, c: false } })

/** Tæmir ástandið svo hægt sé að byrja aftur. */
export function endurstilla(G: Inn) { Object.assign(G, nyttInn()) }

export const YM = 1.95
const zm = gangz(YM)
export const M: P3 = [-0.03, YM, zm]
/** Táin í hvíld. Hnén og mjöðmin færa hana með beygja() úr maena/Fotur.tsx. */
export const TAA: P3 = [-0.95, -9.05, 0.45]
/** Sveiflan: mjöðmin snýst svona mikið þegar táin snertir borðfótinn. */
export const SVEIFLA = { mjodm: 0.3, lengd: 0.46 }
export const BORD: P3 = [-0.95, -9.42, 3.56]

/** Hvar boðin liggja í líkamanum. dx er hliðrunin á milli þeirra svo þrjár línur sjáist hlið við hlið. */
export const FOTUR_X: Record<Gerd, number> = { ab: -0.13, ad: 0.0, c: 0.13 }
/** Snertingin fer upp hægra megin, verkurinn hinum megin eftir að hafa farið yfir í mænunni. */
export const MAENU_X: Record<Gerd, number> = { ab: -0.1, ad: 0.1, c: 0.12 }
export const legPunktar = (g: Gerd): P3[] => { const d = FOTUR_X[g]; return [[TAA[0] + d, TAA[1], TAA[2]], [-0.88 + d, -8.75, -0.25], [-0.85 + d, -7, -0.45], [-0.85 + d, -4.8, -0.36], [-0.92 + d, -2.6, -0.35], [-0.72 + d, -0.7, -0.6], [-0.2 + d * 0.5, 0.9, -0.5], [M[0] + d * 0.3, M[1], M[2]]] }
export const maenuPunktar = (g: Gerd, uppi: P3): P3[] => { const x = MAENU_X[g]; return [[M[0] + FOTUR_X[g] * 0.3, YM, zm], [x * 0.6, 2.6, gangz(2.6)], [x, 3.4, gangz(3.4)], [x, 4.4, gangz(4.4)], [x, 5.4, gangz(5.4)], [x * 0.7, 6.4, gangz(6.4) + 0.02], uppi] }
export const ferill = (p: P3[]) => new THREE.CatmullRomCurve3(p.map((x) => new THREE.Vector3(...x)), false, 'centripetal')

/* ---------- Heilinn ---------- */
/** Heilinn er stækkaður um BK svo hann sjáist, með heilastofninn á sama stað og mænan endar. */
export const BK = 1.9
export const HEILI_BYRJA: P3 = [0, 6.52, -0.1], HEILI_NU: P3 = [0, 6.62, -0.14]
export const heiliPos = (p: THREE.Vector3) => new THREE.Vector3(BK * (p.x - HEILI_BYRJA[0]) + HEILI_NU[0], BK * (p.y - HEILI_BYRJA[1]) + HEILI_NU[1], BK * (p.z - HEILI_BYRJA[2]) + HEILI_NU[2])
export const HEILI_GRP: P3 = [HEILI_NU[0] - BK * HEILI_BYRJA[0], HEILI_NU[1] - BK * HEILI_BYRJA[1], HEILI_NU[2] - BK * HEILI_BYRJA[2]]

/* ---------- Þversniðið í mænunni ---------- */
/** Mænan á mjóbaksstigi. Sama sneið og í Brautir, sama hlið: -x er hægri hlið líkamans. */
export const SNEIDI = 24
export const SN = { a: stadir(SNEIDI, -1), b: stadir(SNEIDI, 1) }
const Z = 0.34, p2 = (x: number, y: number, z = Z): P3 => [x, y, z]
/** Staðirnir í afturhorninu og leiðirnar. Hægri hlið, þar sem táin tengist. */
export const AFT = {
  rot: p2(-1.3, 1.5, 0.3), rotA: p2(SN.a.rotA[0], SN.a.rotA[1]),
  dalkur: p2(-0.13, 0.74, 0.3),
  laI: p2(-0.6, 0.68), gel: p2(-0.52, 0.57), gel2: p2(-0.47, 0.5),
  hem: p2(-0.3, 0.56), verk: p2(-0.42, 0.34), mid: p2(-0.12, 0.08), yfir: p2(0, -0.2), anter: p2(0.8, -0.38),
}
/** Hver leið er jafn löng í tíma á skjánum og skiptist í að vera á leiðinni að samskeytunum (sy) og eftir þau. */
export interface LinsuLeid { p: P3[]; sy: number; upp: P3 }
const UPP = 1.5
const upp = (p: P3): P3 => [p[0], p[1], UPP]
export const LEIDIR_LINSU: Record<Gerd | 'col', LinsuLeid> = {
  ab: { p: [AFT.rot, AFT.rotA, p2(-0.52, 0.82, 0.3), p2(-0.3, 0.84, 0.3), AFT.dalkur, upp(AFT.dalkur)], sy: 1, upp: upp(AFT.dalkur) },
  col: { p: [p2(-0.44, 0.83, 0.3), p2(-0.34, 0.7), AFT.hem], sy: 1, upp: AFT.hem },
  ad: { p: [AFT.rot, AFT.rotA, AFT.laI, AFT.verk, AFT.mid, AFT.yfir, p2(0.45, -0.3), AFT.anter, upp(AFT.anter)], sy: 0.34, upp: upp(AFT.anter) },
  c: { p: [AFT.rot, AFT.rotA, AFT.gel, AFT.gel2, AFT.verk, AFT.mid, AFT.yfir, p2(0.45, -0.3), AFT.anter, upp(AFT.anter)], sy: 0.4, upp: upp(AFT.anter) },
}
export const LINSA_ST = { yfir: { p: [7.4, -3.8, 1.4] as P3, s: 2.3 }, nudd: { p: [3.8, -7.4, 1.6] as P3, s: 1.3 } }
/** Í síma er plássið mjótt: sneiðin situr neðst til hægri í kapphlaupinu og fyrir ofan tána þegar nuddað er. */
export const LINSA_S = { yfir: { p: [5.4, -6.7, 1.4] as P3, s: 1.2 }, nudd: { p: [0.35, -4.5, 1.8] as P3, s: 1.15 } }
export const LENS_TIMI = 0.85
