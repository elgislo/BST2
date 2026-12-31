/** Gerðir kaflans. Eitt efni getur átt fleiri en eina vöru, til dæmis nikótín í sígarettu, veipi og púða. */
import type { Spurn } from '../svid/Prof'
import type { Aukaverkun } from '../lyfin/aukaverkanir'
import type { Ahrif, Braut, Stod } from '../lyfin/gogn'
import type { MarkStill } from '../lyfin/Mark'

/** Ein staða á skrefi: n er texti takkans. */
export interface Stada { n: string; h: string; x: string; b?: string; r?: string[] }
export interface Skref {
  t: string
  g: 'ferd' | 'mark' | 'mot' | 'heili' | 'sena' | 'likami' | 'tolur' | 'brad'
  st?: Stada[]; sena?: string; lykill?: [string, string][]; smatt?: string
}
export interface Vara {
  id: string; n: string; ferd: Stod[]; skref: Skref[]
  /** Áhrif á líffærin í vímu, eftir langa notkun og við bráða hættu. */
  ahrif: Ahrif[]; langt: Ahrif[]; brad: Ahrif[]
  tolur: Aukaverkun[]
  /** Heiti virka efnisins í lyklinum ef það er annað en hjá efninu. */
  virkt?: string
  /** Viðtaki vörunnar ef hann er annar en viðtaki efnisins. */
  mark?: MarkStill
}
export type Flokkur = 'orvandi' | 'roandi' | 'opioidar' | 'kannabis' | 'skynjun' | 'frammistada' | 'annad'
export interface Efni { id: string; n: string; virkt: string; flokkur: Flokkur; /** Stutt lýsing í skápnum. */ lina: string; /** Önnur heiti sem leitin finnur. */ leit?: string; litur: string; vorur: Vara[]; mark?: MarkStill; /** Heiti staðanna þriggja á Líkamanum ef þau eru önnur en venjulega. */ stadir?: [string, string, string]; brautir?: Braut[]; spurn: Spurn[] }
export const AN = 'Án efnis', VIMA = 'Í vímu', LANGT = 'Eftir langa notkun'
