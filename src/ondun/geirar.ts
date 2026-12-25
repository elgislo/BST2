import type { Hlutur } from '../svid/Nafnaleikur'
import type { P3 } from '../sjukdomar/Senur'
import midjur from './midjur.json'

export type Hlid = 'H' | 'V'
/** Lungnablöðin fimm. rot er miðja lungnahliðsins, þaðan sem blöðin færast út. */
export const ROT: Record<Hlid, P3> = { H: [-0.3, 3.95, -0.02], V: [0.36, 3.98, -0.05] }
export interface BladU extends Hlutur { hlid: Hlid; litur: string; stad: P3; nafn: P3 }
export const BLODIN: BladU[] = [
  { id: 'lungaHE', n: 'Hægra efra blað', hlid: 'H', litur: '#d98a80', stad: [-0.28, 0.42, 0.05], nafn: [-0.75, 4.75, 0.5], x: 'Snýr að efri hluta brjóstveggjarins. Toppurinn stendur upp fyrir efsta rifið og inn í hálsinn.', b: 'Gr 167, 169' },
  { id: 'lungaHM', n: 'Miðblað', hlid: 'H', litur: '#e0a878', stad: [-0.36, -0.02, 0.5], nafn: [-0.8, 3.75, 0.8], x: 'Minnsta blaðið og aðeins hægra megin. Það liggur framan á brjóstinu, neðan við lárétta skoru við fjórða rifjabil.', b: 'Gr 169' },
  { id: 'lungaHN', n: 'Hægra neðra blað', hlid: 'H', litur: '#b8687a', stad: [-0.3, -0.42, -0.35], nafn: [-1, 3.3, 0], x: 'Liggur að aftan og neðan. Til að hlusta á það þarf að setja hlustunarpípuna á bakið.', b: 'Gr 169' },
  { id: 'lungaVE', n: 'Vinstra efra blað', hlid: 'V', litur: '#d98a80', stad: [0.3, 0.4, 0.25], nafn: [0.8, 4.65, 0.5], x: 'Nær yfir allan framhluta vinstra lungans. Neðst teygir það tungu fram yfir hjartað.', b: 'Gr 169' },
  { id: 'lungaVN', n: 'Vinstra neðra blað', hlid: 'V', litur: '#b8687a', stad: [0.32, -0.4, -0.35], nafn: [1.05, 3.4, 0], x: 'Liggur að aftan og neðan, undir einni skásettri skoru. Vinstra lungað hefur ekkert miðblað.', b: 'Gr 169' },
]
export interface Geiri { id: string; n: string; nr: string; blad: string; hlid: Hlid; litur: string; m: P3 }
const M = midjur as unknown as Record<string, P3>, G = (id: string, nr: string, n: string, blad: string, litur: string): Geiri => ({ id, n, nr, blad, hlid: id[0] as Hlid, litur, m: M[id] })
export const GEIRAR: Geiri[] = [
  G('H1', '1', 'Toppgeiri', 'lungaHE', '#e8705c'), G('H2', '2', 'Aftari geiri', 'lungaHE', '#f0b45a'), G('H3', '3', 'Fremri geiri', 'lungaHE', '#6fb0e8'),
  G('H4', '4', 'Hliðlægur geiri', 'lungaHM', '#8fd07a'), G('H5', '5', 'Miðlægur geiri', 'lungaHM', '#d888d0'),
  G('H6', '6', 'Efsti geiri neðra blaðs', 'lungaHN', '#5fd0c8'), G('H7', '7', 'Miðlægur grunngeiri', 'lungaHN', '#e8e070'), G('H8', '8', 'Fremri grunngeiri', 'lungaHN', '#f08a58'), G('H9', '9', 'Hliðlægur grunngeiri', 'lungaHN', '#9a86e8'), G('H10', '10', 'Aftari grunngeiri', 'lungaHN', '#e86a90'),
  G('V12', '1 og 2', 'Topp- og aftari geiri', 'lungaVE', '#e8705c'), G('V3', '3', 'Fremri geiri', 'lungaVE', '#6fb0e8'), G('V4', '4', 'Efri tungugeiri', 'lungaVE', '#8fd07a'), G('V5', '5', 'Neðri tungugeiri', 'lungaVE', '#d888d0'),
  G('V6', '6', 'Efsti geiri neðra blaðs', 'lungaVN', '#5fd0c8'), G('V7', '7', 'Miðlægur grunngeiri', 'lungaVN', '#e8e070'), G('V8', '8', 'Fremri grunngeiri', 'lungaVN', '#f08a58'), G('V9', '9', 'Hliðlægur grunngeiri', 'lungaVN', '#9a86e8'), G('V10', '10', 'Aftari grunngeiri', 'lungaVN', '#e86a90'),
]
