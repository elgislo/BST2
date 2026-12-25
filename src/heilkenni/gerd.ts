/** Gagnasnið kaflans Heilkenni. Hvert heilkenni er skrá í skra/, senurnar eru í vefir/<id>.tsx og greinarnar í heimildir/<id>.ts. Allt kemur sjálfkrafa inn. */
import type { Heimild } from '../data/refs'
import type { Ahrif } from '../lyfin/gogn'
import type { Horn } from '../svid/Leiksvid'
import type { Spurn } from '../svid/Prof'

/** Grein í heimildaskrá. Auðkennið þarf að vera einstakt á allri síðunni, til dæmis tour_thorf. */
export const g = (id: string, texti: string, d: string): Heimild => ({ id, texti, url: 'https://doi.org/' + d, tegund: 'grein' })

export type Vissa = 'stadfest' | 'liklegt' | 'ovist'
export const VISSA: Record<Vissa, { n: string; k: number }> = { stadfest: { n: 'Vel staðfest', k: 3 }, liklegt: { n: 'Líklegt', k: 2 }, ovist: { n: 'Óvíst', k: 1 } }
/** Einn kostur í vali eða á sleða. Númer hans er v í senunni. */
export interface Kostur { n: string; h?: string; x: string; b?: string; r?: string[]; vissa?: Vissa }
export interface Skref {
  /** Stutt heiti á leiðarkortinu. */
  t: string
  h: string; x: string; b?: string; r?: string[]
  /** Hve vel er þetta staðfest? Aðeins sleppt þegar skrefið fullyrðir ekkert. */
  vissa?: Vissa
  /** Nafn senu úr vefir/<id>.tsx, eða 'sam/<nafn>' úr sameiginlegu senunum í Senur.tsx. Sleppt þegar stadir er til. */
  sena?: string; stilling?: Record<string, number | string>
  horn?: Horn; lykill?: [string, string][]
  /** Takkar sem skipta um stöðu senunnar. Verður sleði ef sledi er til, og þá er sledi heiti hans. */
  kostir?: Kostur[]; sledi?: string
  /** Staðir á líkamanum í stað senu. Aðeins eitt skref í hverju heilkenni. med er textinn sem sést. */
  stadir?: Ahrif[]
  /** Gagnvirkur hluti í blaðinu, sótt á sama stað og sena. Fær l og setjaL sem senan sér líka. */
  leikur?: string
  hlekkir?: [string, string][]
  smatt?: string
}
/** Það sem áður var haldið og það sem rannsóknir segja nú. */
export interface Breyting { n: string; adur: string; nu: string; vissa: Vissa; b?: string; r?: string[] }
export interface Heilkenni { id: string; n: string; lina: string; litur: string; leit?: string; skref: Skref[]; breytt?: Breyting[]; spurn: Spurn[] }

/** v er númer valins kosts, l er staða leiksins og p er stilling úr skrefinu. */
export interface Senueigindi { v: number; l: number[]; p: Record<string, number | string> }
export interface Leikeigindi { v: number; l: number[]; setjaL: (l: number[]) => void; p: Record<string, number | string> }
