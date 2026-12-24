/** Skrá yfir öll lyf kaflans. Nýtt lyf er ein skrá í lyf/ og ein lína hér. */
import type { Spurn } from '../svid/Prof'
import type { MarkStill } from './Mark'
import { AHRIF, FERDIR, KEDJUR, LYFLITUR, VIRKTEFNI, type Ahrif, type Form, type Stod } from './gogn'
import { amlodipin } from './lyf/amlodipin'
import { escitalopram } from './lyf/escitalopram'
import { lisinopril } from './lyf/lisinopril'
import { atorvastatin } from './lyf/atorvastatin'
import { levotyroxin } from './lyf/levotyroxin'
import { loratadin } from './lyf/loratadin'
import { losartan } from './lyf/losartan'
import { metformin } from './lyf/metformin'
import { metoprolol } from './lyf/metoprolol'
import { omeprazol } from './lyf/omeprazol'
import { parasetamol } from './lyf/parasetamol'
import { parkodin } from './lyf/parkodin'
import { prednisolon } from './lyf/prednisolon'
import { salbutamol } from './lyf/salbutamol'
import { semaglutid } from './lyf/semaglutid'
import { amoxicillin } from './lyf/amoxicillin'
import { diazepam } from './lyf/diazepam'
import { sumatriptan } from './lyf/sumatriptan'
import { insulin } from './lyf/insulin'
import { adrenalin } from './lyf/adrenalin'
import { pillan } from './lyf/pillan'
import { allopurinol } from './lyf/allopurinol'
import { empagliflozin } from './lyf/empagliflozin'
import { furosemid } from './lyf/furosemid'
import { magnyl } from './lyf/magnyl'
import { pepto } from './lyf/pepto'
import { zolpidem } from './lyf/zolpidem'
import { fluoxetin } from './lyf/fluoxetin'
import { apixaban } from './lyf/apixaban'
import { warfarin } from './lyf/warfarin'
import { xylometazolin } from './lyf/xylometazolin'

export type Vefsena = 'ldl' | 'kalsiumaed' | 'syra' | 'astmi' | 'napqi' | 'bruni' | 'angio' | 'nysykur' | 'beta' | 'verkjamot' | 'slattur' | 'acelungu' | 'spegill' | 'ofnaemi' | 'lidur' | 'nyrnahetta' | 'nefskeljar' | 'endurkast' | 'veggur' | 'stofninn' | 'tappiwar' | 'thaettir' | 'tappiapi' | 'talbeita' | 'halinn' | 'umferd' | 'rofrumur' | 'nottin' | 'klofnun' | 'ofnaemislost' | 'berkjuherping' | 'egglosstopp' | 'leghalsslim' | 'purinleid' | 'kristallar' | 'undirhud' | 'sykurhlid' | 'himnuaed' | 'verkjaleid' | 'flogid' | 'vidbragd' | 'sykurlykkjan' | 'hnodrinn' | 'lykkjan' | 'lungnabjugur' | 'slagtappi' | 'flogudagar' | 'eiturefni'
/** g er ný gerð skrefs, o er númer eldri senu og ked vísar í keðju orsaka og afleiðinga. */
export interface T { t: string; h: string; x: string; b?: string; r?: string[]; an?: [string, string, string?, string[]?]; g?: 'ferd' | 'heili' | 'ahrif' | 'verkur' | 'mark' | 'vefur' | 'hiti' | 'auka'; o?: number; ked?: string; sena?: Vefsena; lykill?: [string, string][]; smatt?: string; rofi?: [string, string] }
export type Flokkur = 'heili' | 'verkir' | 'hjarta' | 'melting' | 'hormon' | 'ondun' | 'syking' | 'krabbi'
export const FLOKKAR: [Flokkur, string][] = [['heili', 'Heili og taugar'], ['verkir', 'Verkir og hiti'], ['hjarta', 'Hjarta og æðar'], ['melting', 'Meltingarvegur'], ['hormon', 'Hormón og efnaskipti'], ['ondun', 'Öndun og ofnæmi'], ['syking', 'Sýkingar'], ['krabbi', 'Krabbamein']]
export interface Skraning { id: string; n: string; efni: string; flokkur: Flokkur; lina: string }
/** Lyf sem fylgir almenna sniðinu: ferð, mark, vefur og áhrif. */
export interface NyttLyf extends Skraning { litur: string; ferd: Stod[]; skref: T[]; ahrif: Ahrif[]; mark?: MarkStill; kedjur?: Record<string, [string[], string[]]>; spurn: Spurn[]
  /** Fyrirsögn á Áhrifunum ef lyfið verkar aðeins á einum stað. */
  stadbundid?: string
  /** Nafn á formi lyfsins ef almenna heitið á ekki við. */
  form?: Partial<Record<Form, string>> }

const NYJU: NyttLyf[] = [atorvastatin, amlodipin, omeprazol, salbutamol, parasetamol, levotyroxin, losartan, metformin, semaglutid, parkodin, metoprolol, lisinopril, escitalopram, loratadin, prednisolon, xylometazolin, amoxicillin, warfarin, apixaban, fluoxetin, zolpidem, pepto, magnyl, furosemid, empagliflozin, diazepam, sumatriptan, insulin, adrenalin, pillan, allopurinol]
export const NY: Record<string, NyttLyf> = Object.fromEntries(NYJU.map((l) => [l.id, l]))
for (const l of NYJU) { FERDIR[l.id] = l.ferd; AHRIF[l.id] = l.ahrif; LYFLITUR[l.id] = l.litur; VIRKTEFNI[l.id] = l.efni; Object.assign(KEDJUR, l.kedjur) }

export const SKRA: Skraning[] = [
  { id: 'concerta', n: 'Concerta', efni: 'Metýlfenídat', flokkur: 'heili', lina: 'ADHD' },
  { id: 'elvanse', n: 'Elvanse', efni: 'Lísdexamfetamín', flokkur: 'heili', lina: 'ADHD' },
  { id: 'zoloft', n: 'Zoloft', efni: 'Sertralín', flokkur: 'heili', lina: 'Þunglyndi og kvíði' },
  { id: 'ibufen', n: 'Íbúfen', efni: 'Íbúprófen', flokkur: 'verkir', lina: 'Verkir, bólga og hiti' },
  { id: 'krabbalyf', n: 'Krabbameinslyf', efni: 'Paklítaxel, cisplatín, doxórúbisín', flokkur: 'krabbi', lina: 'Frumur sem skipta sér hratt' },
  ...NYJU,
]
