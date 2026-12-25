/** Gagnasnið sjúkdómaskrárinnar. Hver sjúkdómur er ein skrá í skra/ og senurnar eru í vefir/<id>.tsx. */
import type { Horn } from '../svid/Leiksvid'
import type { Spurn } from '../svid/Prof'
import type { Ahrif } from '../lyfin/gogn'

type P3 = [number, number, number]
export type Flokkur = 'efnaskipti' | 'hjarta' | 'ondun' | 'gigt' | 'heili' | 'gedheilsa' | 'melting' | 'nyru' | 'aexlun' | 'onaemi' | 'syking' | 'krabbi'
export const FLOKKAR: [Flokkur, string][] = [['efnaskipti', 'Hormón og efnaskipti'], ['hjarta', 'Hjarta og æðar'], ['ondun', 'Öndun'], ['gigt', 'Gigt og liðir'], ['heili', 'Heili og taugar'], ['gedheilsa', 'Geðheilsa'], ['melting', 'Meltingarvegur'], ['nyru', 'Nýru og þvagfæri'], ['aexlun', 'Æxlunarfæri'], ['onaemi', 'Ónæmi og ofnæmi'], ['syking', 'Sýkingar'], ['krabbi', 'Krabbamein']]
export interface Texti { h: string; x: string; b?: string; r?: string[] }
export type Lykill = [string, string][]
/** Sena úr vefir/<id>.tsx. */
export interface Senuval { sena: string; horn: Horn; lykill?: Lykill }
/** Einkenni með keðjunni frá einkenninu aftur að rótinni. Fyrsti hlekkurinn er næst einkenninu. */
export interface Einkenni { id: string; n: string; p: P3; x: string; kedja: string[]; b?: string; r?: string[] }
/** Mæling á kvarða. Hvert bil nær frá því síðasta og upp að til. s er staða senunnar, 0 heilbrigt og 1 langt gengið. */
export interface Maeling { h: string; x: string; b?: string; r?: string[]; heiti: string; eining: string; min: number; max: number; skref: number; byrjun: number; auka?: (v: number) => string; bil: { til: number; n: string; litur: string; x: string; s: number }[] }
/** Rannsóknir þegar engin ein tala segir söguna. s er staða senunnar. */
export interface Rannsoknir { h: string; x: string; b?: string; r?: string[]; lidir: { id: string; n: string; heil: string; x: string; b?: string; r?: string[]; s: number }[] }
/** Skref í lyfinu sem sýnir hvar það grípur inn í. hlekkur er númer hlekks í kedja. */
export interface Lyfjahlekkur { id: string; skref: string; hlekkur: number }
export interface Sjukdomur {
  id: string; n: string; flokkur: Flokkur; lina: string; litur: string; leit?: string
  /** Agnir í blóðinu á líkamanum. Sleppt þegar sjúkdómurinn berst ekki með blóði. */
  iBlodi?: boolean
  /** Staðirnir á líkamanum. an er heilbrigt og med er sjúkt. */
  hvar: { h: string; x: string; b?: string; r?: string[]; stadir: Ahrif[] }
  bilun: Senuval & { heil: Texti; sjuk: Texti }
  framvinda: Senuval & { stig: (Texti & { n: string })[]; smatt?: string }
  einkenni: Einkenni[]
  maeling: Maeling | Rannsoknir
  /** Keðja sjúkdómsins sem lyfin grípa inn í. */
  kedja: string[]; lyf: Lyfjahlekkur[]
  spurn: Spurn[]
  /** Vísbendingar í leiknum, frá þeirri óljósustu að þeirri skýrustu. */
  visb: string[]
}
