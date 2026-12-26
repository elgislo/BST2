import { nyr, type Likan } from './tharma-likan'

export type Fasi = 'byrjun' | 'klipptur' | 'leikur' | 'lok' | 'tengja'
/** Önnur taugin af tveimur. mark er hvort hún er klippt, gap hve langt bilið er komið og snip sekúndur síðan skærin lokuðust. */
export interface Taug { mark: 0 | 1; gap: number; snip: number }
/** Allt sem breytist í hverjum ramma. Senan, mælarnir og takkarnir lesa þetta án þess að React teikni aftur. */
export interface Heimur {
  s: Likan; fasi: Fasi; sef: Taug; drift: Taug
  /** Lyklaborðsbendill eftir þarminum. */
  lyk: { x: number; virkt: boolean; nidri: boolean }
  /** Sekúndur síðan „Ha?“ birtist, eða -1. */
  ha: number
}
const taug = (): Taug => ({ mark: 0, gap: 0, snip: -1 })
export const nyrHeimur = (): Heimur => ({ s: nyr(false), fasi: 'byrjun', sef: taug(), drift: taug(), lyk: { x: -3, virkt: false, nidri: false }, ha: -1 })
