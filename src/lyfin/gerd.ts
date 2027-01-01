/** Gagnasnið kaflans. Hvert lyf er ein skrá í lyf/ sem flytur út einn hlut af gerðinni Lyfjagogn. */
import type { Horn } from '../svid/Leiksvid'
import type { Spurn } from '../svid/Prof'
import type { Aukaverkun } from './aukaverkanir'
import type { Ahrif, Braut, Form, Stod } from './gogn'
import type { MarkStill } from './Mark'

/** Texti með einni tilvísun, eða bútar þar sem hver bútur hefur sína tilvísun. */
export type Butar = string | [string, string[]][]
/** Líffæri sem lýsist upp á líkamanum. */
export interface Lysa { id: string; texti: string; hlid: number }
/** Sleði yfir tíma. Hvert bil gildir frá fra og að því næsta. max er síðasta vikan, annars 6. */
export interface Timi { eining: 'klukka' | 'vika'; max?: number; bil: { fra: number; x?: string; b?: string; r?: string[]; lysa: Lysa[] }[] }
/**
 * Eitt skref á leið lyfsins. g ræður sniðinu:
 * ferd er ferðin um líkamann, heili brautirnar (brautir), mark próteinið (mark), vefur sena úr vefir/<id>.tsx,
 * hiti og verkur sameiginlegar senur, timi sleði yfir tíma og ahrif áhrifin á líffærin. Aukaverkanir bætast sjálfkrafa við.
 */
export interface Skref {
  t: string; g: 'ferd' | 'heili' | 'mark' | 'vefur' | 'hiti' | 'verkur' | 'timi' | 'ahrif' | 'auka'
  /** Fyrirsögn og texti með lyfi, og án lyfs í an: fyrirsögn, texti, blaðsíður, heimildir. */
  h?: string; x?: Butar; b?: string; r?: string[]; an?: [string, string, string?, string[]?]
  /** Önnur efnisgrein. */
  meira?: Butar
  /** Nafn á keðju orsaka og afleiðinga í kedjur. */
  ked?: string
  /** Nafn á senu sem vefir/<id>.tsx flytur út, og sjónarhornið á hana. */
  sena?: string; horn?: Horn
  /** Línurit, tafla eða leikur í textanum, líka flutt út úr vefir/<id>.tsx. */
  hluti?: string
  timi?: Timi
  /** Litaskýringar. medLyfi: sést aðeins með lyfinu. tigull: tígull í stað hrings. */
  lykill?: [string, string, { medLyfi?: boolean; tigull?: boolean }?][]
  smatt?: Butar
  /** Annað próteinlíkan en mark lyfsins, þegar síðan sýnir fleiri en eitt mark. */
  mark?: MarkStill
  /** Heiti á tökkunum í stað „Án lyfs“ og „Með lyfi“. */
  rofi?: [string, string]
  /** Takki sem sendir boð aftur um taugamótin. */
  endurtaka?: boolean
  /** Leikur sem hefur sína eigin takka. */
  leikur?: boolean
}
export type Flokkur = 'heili' | 'verkir' | 'hjarta' | 'melting' | 'hormon' | 'ondun' | 'syking' | 'krabbi' | 'gigt' | 'hud' | 'thvag'
export const FLOKKAR: [Flokkur, string][] = [['heili', 'Heili og taugar'], ['verkir', 'Verkir og hiti'], ['gigt', 'Gigt og liðir'], ['hjarta', 'Hjarta og æðar'], ['melting', 'Meltingarvegur'], ['hormon', 'Hormón og efnaskipti'], ['thvag', 'Þvagfæri'], ['ondun', 'Öndun og ofnæmi'], ['hud', 'Húð'], ['syking', 'Sýkingar'], ['krabbi', 'Krabbamein']]

/** Það minnsta sem þarf til að sýna röð skrefa. */
export interface Kafli { id: string; n: string; skref: Skref[] }
export interface Lyfjagogn extends Kafli {
  efni: string; flokkur: Flokkur; lina: string; litur: string
  ferd: Stod[]; ahrif: Ahrif[]; auka: Aukaverkun[]; spurn: Spurn[]
  brautir?: Braut[]; mark?: MarkStill; kedjur?: Record<string, [string[], string[]]>
  /** Sérheiti sem fólk þekkir lyfið undir. Þau finnast í leitinni, í stafrófinu og hafa eigin slóð. */
  serheiti?: string[]
  /** Önnur lyf í sama flokki sem hafa ekki eigin síðu, og blaðsíðurnar sem segja það. Þau finnast í leitinni og vísa hingað. */
  systur?: [string[], string, string[]?]
  /** Virka efnið ef það er annað en efnið í töflunni. */
  virkt?: string
  /** Nafn á súlunni í Aukaverkunum ef það er annað en nafn lyfsins. */
  heiti?: string
  /** Fyrirsögn á Áhrifunum ef lyfið verkar aðeins á einum stað. */
  stadbundid?: string
  /** Lyfið fer ekki í blóðið. Þá sýna Áhrifin engar agnir í æðunum. */
  ekkiBlod?: boolean
  /** Nafn á formi lyfsins ef almenna heitið á ekki við. */
  form?: Partial<Record<Form, string>>
  /** Fleiri en eitt lyf undir sama nafni. Hvert hefur þá sína ferð, skref og áhrif. */
  afbrigdi?: Afbrigdi[]
}
export type Afbrigdi = Pick<Lyfjagogn, 'id' | 'n' | 'efni' | 'litur' | 'ferd' | 'skref' | 'ahrif' | 'auka' | 'systur'>
