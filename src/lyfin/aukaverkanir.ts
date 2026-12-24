/** Gerð aukaverkana og staðir á líkamanum. Aukaverkanirnar sjálfar eru í skrá hvers lyfs. Tölur eru úr rannsóknum (rh) og skýringar úr bók (b) eða greinum (r). */
export interface Aukaverkun {
  id: string; n: string
  /** Glóandi staður á líkamanum, í sömu hnitum og AHRIF. */
  p?: [number, number, number]
  /** Fjöldi með einkennið á lyfleysu og á lyfi, af hverjum af (100 eða 1000). */
  ley?: number; lyf?: number; af?: 100 | 1000
  /** Texti í stað „x af 100“, til dæmis „Færri en 5 af 1.000“. */
  tala?: string
  hopur?: string; rh?: string[]
  /** Nafn á lyfjahópnum ef tölurnar eiga við fleiri lyf en þetta eina. */
  heiti?: string
  /** Fyrirsögn og skýring. Ef þær vantar kemur textinn úr AHRIF færslunni kort. */
  h?: string; x?: string; b?: string; r?: string[]
  /** Gengur þetta yfir? */
  yfir?: string; ry?: string[]
  alv?: boolean
  /** AHRIF-id sem er sýnt á líkamanum þegar engin tala er til. */
  kort?: string
}
type P3 = [number, number, number]
export const MUNN: P3 = [0.05, 6, 0.75], HOFUD: P3 = [0.1, 7.25, 0.7], MAGI: P3 = [0.5, 2.6, 0.8], KVID: P3 = [0, 1, 0.9], ENNI: P3 = [0, 7.45, 0.75], LAERI: P3 = [0.85, -2.6, 0.5]
