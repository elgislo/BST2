/** Gagnasnið sjúkdómaskrárinnar. Hver sjúkdómur er ein skrá í skra/ og senurnar eru í vefir/<id>.tsx. */
import type { Horn } from '../svid/Leiksvid'
import type { Spurn } from '../svid/Prof'
import type { Ahrif } from '../lyfin/gogn'
import type { Breyting, Vissa } from '../heilkenni/gerd'

type P3 = [number, number, number]
export type Flokkur = 'efnaskipti' | 'hjarta' | 'ondun' | 'gigt' | 'heili' | 'melting' | 'nyru' | 'aexlun' | 'onaemi' | 'syking' | 'krabbi'
export const FLOKKAR: [Flokkur, string][] = [['efnaskipti', 'Hormón og efnaskipti'], ['hjarta', 'Hjarta, æðar og blóð'], ['ondun', 'Öndun'], ['gigt', 'Bein, liðir og vöðvar'], ['heili', 'Heili og taugar'], ['melting', 'Meltingarvegur'], ['nyru', 'Nýru og þvagfæri'], ['aexlun', 'Æxlunarfæri'], ['onaemi', 'Ónæmi og ofnæmi'], ['syking', 'Sýkingar'], ['krabbi', 'Krabbamein']]
/** Flokkarnir í kaflanum Raskanir. Tómir flokkar sjást ekki í skránni. */
export const RFLOKKAR = [['skap', 'Skap'], ['kvidi', 'Kvíði'], ['aratta', 'Árátta og þráhyggja'], ['afall', 'Áföll og streita'], ['gedrof', 'Geðrof'], ['at', 'Átraskanir'], ['svefn', 'Svefn'], ['fikn', 'Fíkn'], ['personuleiki', 'Persónuleikaraskanir'], ['hugur-likami', 'Skynjun, verkir og starfrænar raskanir'], ['hvot', 'Hvatastjórnun og hegðun'], ['vitund', 'Vitund og hreyfing'], ['kynlif', 'Kynlíf'], ['utskilnadur', 'Útskilnaður']] as const
export type RFlokkur = (typeof RFLOKKAR)[number][0]
/** Raskanir eru ekki kallaðar sjúkdómar og fá því önnur orð í viðmótinu. */
export const erRoskun = (s: { flokkur: string }) => RFLOKKAR.some(([f]) => f === s.flokkur)
/** vissa segir hve vel þetta er staðfest. Aðeins þar sem það skiptir máli. */
export interface Texti { h: string; x: string; b?: string; r?: string[]; vissa?: Vissa }
/** Hjálparlína neðst á fyrsta og síðasta skrefi. */
export type Hjalp = 'lidan' | 'sjalfsvig' | 'afall' | 'at' | 'fikn' | 'bradagedi'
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
/** Meðferð sem á ekki síðu í Lyfjunum. an og med eru stigin í framvindunni sem sjást án hennar og með henni. */
export interface Inngrip { id: string; n: string; hlekkur: number; an: number; med: number; h: string; x: string; b?: string; r?: string[]; vissa?: Vissa }
export interface Sjukdomur {
  id: string; n: string; flokkur: Flokkur | RFlokkur; lina: string; litur: string; leit?: string
  /** Agnir í blóðinu á líkamanum. Sleppt þegar sjúkdómurinn berst ekki með blóði. */
  iBlodi?: boolean
  /** Staðirnir á líkamanum. an er heilbrigt og med er sjúkt. */
  hvar: { h: string; x: string; b?: string; r?: string[]; stadir: Ahrif[] }
  bilun: Senuval & { heil: Texti; sjuk: Texti }
  /** heiti kemur í stað „Hvernig það versnar“ þegar stigin eru ekki röð í tíma. */
  framvinda: Senuval & { heiti?: string; stig: (Texti & { n: string })[]; smatt?: string }
  einkenni: Einkenni[]
  maeling: Maeling | Rannsoknir
  /** Keðja sjúkdómsins sem lyfin grípa inn í. */
  kedja: string[]; lyf: Lyfjahlekkur[]
  /** Kemur í stað lyfjanna þegar ekkert lyf í safninu á við. Þá er lyf tómt. */
  inngrip?: Inngrip[]
  /** Það sem áður var haldið og það sem rannsóknir segja nú. Þá bætist skrefið „Hvað breyttist?“ við. */
  breytt?: Breyting[]
  hjalp?: Hjalp
  /** Tengt efni annars staðar á síðunni: heiti og slóð. */
  tenglar?: [string, string][]
  spurn: Spurn[]
  /** Vísbendingar í leiknum, frá þeirri óljósustu að þeirri skýrustu. */
  visb: string[]
}
