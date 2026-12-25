import type { ReactNode } from 'react'
import type { Horn } from '../../svid/Leiksvid'
import { GI, Gigt } from '../alag/Gigt'
import { Hne, KN, type Band } from '../alag/Hne'
import { TF, Thofi } from '../alag/Thofi'
import { nullEC, Tenging } from '../samdrattur/Tenging'
import { Beinkrom, KR } from './Beinkrom'
import { Dystrofin, DY, nyDys } from './Dystrofin'
import { HE, Hendur } from './Hendur'
import { nyttSlen, SL, Slen } from './Slen'
import { nyttOI, OI, Stokk } from './Stokk'
import { BT, heillHryggur, Thynning } from './Thynning'

const simi = matchMedia('(max-width: 760px)').matches
export const HORN = (simi ? { thynning: { fra: [0.4, 0.5, 21], a: [0.4, -1.5, 0] }, krom: { fra: [0.4, 0.4, 21], a: [0.4, -1.6, 0] }, stokk: { fra: [0.4, 0.9, 20], a: [0.4, -1.5, 0] }, hendur: { fra: [0.25, 0.3, 21], a: [0.25, -1.6, 0] }, dys: { fra: [0.4, 0.6, 19], a: [0.4, -1.4, 0] }, slen: { fra: [0.4, 0.4, 20], a: [0.4, -1.5, 0] }, hne: { fra: [0.9, 0.5, 20], a: [0.95, -1.5, 0] }, thofi: { fra: [0.9, 0.4, 20], a: [0.95, -1.6, 0] }, gigt: { fra: [0.4, 0.4, 20], a: [0.4, -2.1, 0] }, mot: { fra: [-0.6, 1.4, 24], a: [-1.0, -2.6, 0] } }
  : { thynning: { fra: [0.6, 0.6, 12.2], a: [0.2, -0.05, 0] }, krom: { fra: [0.6, 0.5, 12.2], a: [0.3, 0, 0] }, stokk: { fra: [0.6, 1, 12], a: [0.3, 0.1, 0] }, hendur: { fra: [0.3, 0.4, 12], a: [0.2, -0.05, 0] }, dys: { fra: [0.6, 0.7, 11.6], a: [0.25, 0, 0] }, slen: { fra: [0.6, 0.4, 11.8], a: [0.3, 0, 0] }, hne: { fra: [0.4, 0.4, 11.4], a: [0, -0.05, 0] }, thofi: { fra: [0.4, 0.3, 11.6], a: [0, -0.05, 0] }, gigt: { fra: [0.3, 0.3, 12], a: [0, -0.1, 0] }, mot: { fra: [2.4, 1.9, 16.2], a: [0.1, 0.15, 0] } }) as Record<string, Horn>

export interface Mal {
  id: string; saga: string; sena: () => ReactNode; horn: Horn; lysing: string
  /** Kemur biluninni fyrir og tekur hana burt. */ byrja: () => void; laga: () => void
  prof: { n: string; f: () => void; sa: string; horn?: Horn }[]
  rett: string; rangt: Record<string, string>; sk: string; b: string; r?: string[]; meira?: [string, string]
}
const hneHeilt = () => { Object.assign(KN, { beygja: 0.22, ytt: 0, hlid: 0, thofi: 0 }); KN.slit = { fremra: 0, aftara: 0, innra: 0, ytra: 0 } }
const hne = (b: Band) => () => { hneHeilt(); KN.slit = { ...KN.slit, [b]: 1 } }
const hneprof = (sa: [string, string, string, string]): Mal['prof'] => [
  { n: 'Toga legginn fram', f: () => { KN.hlid = 0; KN.ytt = 1; KN.beygja = 0.25 }, sa: sa[0] }, { n: 'Ýta leggnum aftur', f: () => { KN.hlid = 0; KN.ytt = -1; KN.beygja = 0.7 }, sa: sa[1] },
  { n: 'Þvinga hnéð inn', f: () => { KN.ytt = 0; KN.hlid = 1; KN.beygja = 0.2 }, sa: sa[2] }, { n: 'Þvinga hnéð út', f: () => { KN.ytt = 0; KN.hlid = -1; KN.beygja = 0.2 }, sa: sa[3] },
]
const nalgast = (a: [number, number, number], d: number): Horn | undefined => (simi ? undefined : { fra: [a[0], a[1] + 0.2, a[2] + d], a })

export const MAL: Mal[] = [
  { id: 'thynning', saga: 'Kona á áttræðisaldri hefur lækkað um nokkra sentimetra. Hún fékk skyndilegan bakverk þegar hún lyfti innkaupapoka.', sena: () => <Thynning />, horn: HORN.thynning, lysing: 'Hryggur og sýni úr frauðbeini',
    byrja: () => { heillHryggur(); BT.massi = 0.55; BT.brot = 1 }, laga: () => { heillHryggur(); BT.massi = 1 },
    prof: [{ n: 'Lyfta poka', f: () => { BT.lyfta++ }, sa: 'Enn einn liðbolur féll saman undan litlu álagi.' }, { n: 'Mæla kalkið', f: () => {}, sa: 'Beinið sem er eftir er eðlilega kalkað, en það er mikið minna af því.', horn: nalgast([2.0, -0.05, 0.4], 6) }],
    rett: 'Beinþynning', rangt: { 'Beinmeyra': 'Þá væri beinið illa kalkað. Hér er kalkið eðlilegt.', 'Brjósklos': 'Þófarnir eru heilir. Það eru liðbolirnir sem hafa fallið saman.', 'Stökkbreytt kollagen': 'Það sést yfirleitt strax í æsku. Hér gisnaði beinið á efri árum.' },
    sk: 'Bjálkarnir þynnast og missa tengslin sín á milli. Það sem er eftir er eðlilegt bein en of lítið til að bera þungann.', b: 'Ro 768–770', meira: ['beinthynning', 'Beinþynning'] },
  { id: 'krom', saga: 'Tveggja ára barn er orðið hjólbeinótt eftir að það fór að ganga.', sena: () => <Beinkrom />, horn: HORN.krom, lysing: 'Fótleggir barns og bjálki úr beini',
    byrja: () => Object.assign(KR, { barn: true, skortur: 1, timi: 1 }), laga: () => Object.assign(KR, { barn: true, skortur: 0, timi: 0 }),
    prof: [{ n: 'Skoða vaxtarplöturnar', f: () => {}, sa: 'Þær eru þykkar og óreglulegar og beinendarnir hafa breikkað.', horn: nalgast([-0.6, 0, 0.4], 6) }, { n: 'Skoða bjálkann', f: () => {}, sa: 'Utan á harða kjarnanum er þykkt lag af mjúkum grunni sem hefur ekki kalkast.', horn: nalgast([2.1, 0, 0.6], 6) }],
    rett: 'Beinkröm', rangt: { 'Beinþynning': 'Þar er lítið bein en rétt kalkað. Hér er nóg af grunni en hann kalkast ekki.', 'Stökkbreytt kollagen': 'Þá brotnar beinið. Hér svignar það af því að það er mjúkt.', 'Vaxtarplatan lokaðist of snemma': 'Platan er opin og þykkari en hún á að vera.' },
    sk: 'Án D-vítamíns vantar kalk og fosfat til að herða nýja beinið. Það bognar undan þunganum þegar barnið gengur.', b: 'Ro 300–301; Gu 968' },
  { id: 'stokk', saga: 'Sjö ára barn hefur brotnað fjórum sinnum við smávægileg föll. Augnhvítan er bláleit.', sena: () => <Stokk />, horn: HORN.stokk, lysing: 'Lærleggur undir lóði og kollagensameindir',
    byrja: () => { nyttOI(); OI.gerd = 'minna'; OI.haed = 0.75 }, laga: () => { nyttOI(); OI.gerd = 'heilt'; OI.haed = 0.75 },
    prof: [{ n: 'Sleppa lóðinu', f: () => { OI.sleppa++ }, sa: 'Beinið brotnaði við högg sem heilbrigt bein þolir.' }, { n: 'Skoða kollagenið', f: () => {}, sa: 'Gormarnir eru rétt vafðir en helmingi færri en þeir eiga að vera.', horn: nalgast([2.4, 0.1, 0.3], 6) }],
    rett: 'Stökkbreytt kollagen', rangt: { 'Beinkröm': 'Þá væri beinið mjúkt og svignaði. Hér hrökk það í sundur.', 'Beinþynning': 'Beinið er of lítið, en orsökin er meðfædd og hún er í kollageninu.', 'Duchenne': 'Þar er bilunin í vöðvaþráðunum en ekki í beininu.' },
    sk: 'Osteogenesis imperfecta stafar af galla í geni fyrir kollagen af gerð I. Í vægustu gerðinni er kollagenið rétt gert en of lítið. Þunn hvíta augans verður gegnsærri og sýnir lit æðahimnunnar undir.', b: 'Ro 767' },
  { id: 'fremra', saga: 'Handboltakona sneri sig í lendingu. Hnéð bólgnaði og gefur eftir þegar hún breytir um stefnu.', sena: () => <Hne />, horn: HORN.hne, lysing: 'Hné með liðböndum', byrja: hne('fremra'), laga: hneHeilt,
    prof: hneprof(['Leggurinn rann langt fram.', 'Leggurinn haggaðist ekki.', 'Hnéð hélt.', 'Hnéð hélt.']),
    rett: 'Fremra krossband', rangt: { 'Aftara krossband': 'Þá sigi leggurinn aftur þegar ýtt er á hann.', 'Innra hliðarband': 'Þá opnaðist hnéð innanvert þegar það er þvingað inn.', 'Ytra hliðarband': 'Þá opnaðist hnéð utanvert þegar það er þvingað út.' },
    sk: 'Fremra krossbandið er það sem stöðvar sköflunginn á leiðinni fram.', b: 'Gr 612, 614' },
  { id: 'innra', saga: 'Skíðamaður fékk högg utan á hnéð og er aumur innanvert.', sena: () => <Hne />, horn: HORN.hne, lysing: 'Hné með liðböndum', byrja: hne('innra'), laga: hneHeilt,
    prof: hneprof(['Leggurinn haggaðist varla.', 'Leggurinn haggaðist ekki.', 'Hnéð gapti innanvert.', 'Hnéð hélt.']),
    rett: 'Innra hliðarband', rangt: { 'Fremra krossband': 'Þá rynni leggurinn fram þegar togað er í hann.', 'Aftara krossband': 'Þá sigi leggurinn aftur þegar ýtt er á hann.', 'Ytra hliðarband': 'Það er hinum megin og hélt þegar hnéð var þvingað út.' },
    sk: 'Högg utan frá þvingar hnéð inn á við og þá strekkist á innra hliðarbandinu.', b: 'Gr 611, 613' },
  { id: 'los', saga: 'Smiður fékk verk sem leiðir úr mjóbaki niður eftir öðrum fætinum.', sena: () => <Thofi ham="los" />, horn: HORN.thofi, lysing: 'Lendhryggur skorinn langsum', byrja: () => Object.assign(TF, { rifa: 0.95, gromt: 0, stell: 1 }), laga: () => Object.assign(TF, { rifa: 0, gromt: 0 }),
    prof: [{ n: 'Rekja verkinn', f: () => {}, sa: 'Boðin kviknar þar sem taugarótin klemmist og liggja niður í fótinn.', horn: nalgast([0.6, -0.2, 0.2], 6.2) }, { n: 'Skoða liðbolina', f: () => {}, sa: 'Þeir eru heilir og halda hæð sinni.' }],
    rett: 'Brjósklos', rangt: { 'Samfallinn liðbolur': 'Liðbolirnir eru báðir í fullri hæð.', 'Slitgigt': 'Það eru engir beinnabbar hér. Það sem þrýstir á taugina er mjúkt og kemur úr þófanum.', 'Vöðvaslensfár': 'Það veldur þreytu í vöðvum en ekki leiðnisverk.' },
    sk: 'Hlaupkjarninn fór í gegnum trefjahringinn og þrýstir á taugarótina.', b: 'Gr 78, 79' },
  { id: 'slit', saga: 'Kona um sjötugt á erfitt með að opna krukkur. Fingurgómarnir skekkjast og þumalrótin er aum.', sena: () => <Hendur />, horn: HORN.hendur, lysing: 'Beinin í báðum höndum', byrja: () => Object.assign(HE, { gerd: 'slit', t: 0.95 }), laga: () => Object.assign(HE, { t: 0 }),
    prof: [{ n: 'Skoða ystu liðina', f: () => {}, sa: 'Þar eru harðir beinhnútar til beggja hliða.', horn: nalgast([0.3, 1.9, 0], 6) }, { n: 'Skoða hnúana', f: () => {}, sa: 'Hnúarnir eru eðlilegir.', horn: nalgast([0.3, 0.6, 0], 6) }],
    rett: 'Slitgigt', rangt: { 'Iktsýki': 'Hún leggst á hnúana en hlífir oftast ystu liðunum. Hér er það öfugt.', 'Þvagsýrugigt': 'Hún kemur í köstum og byrjar oftast í stóru tá.', 'Beinþynning': 'Beinin eru ekki gisin. Þau hafa bætt við sig nöbbum.' },
    sk: 'Hnútarnir á ystu liðunum kallast Heberdenshnútar. Þeir eru beinnabbar við jaðra liðsins.', b: 'Ro 782–783', meira: ['slitgigt', 'Slitgigt'] },
  { id: 'ikt', saga: 'Kona um fertugt er stirð og þreytt. Hringarnir passa ekki lengur á fingurna.', sena: () => <Hendur />, horn: HORN.hendur, lysing: 'Beinin í báðum höndum', byrja: () => Object.assign(HE, { gerd: 'ikt', t: 0.95 }), laga: () => Object.assign(HE, { t: 0 }),
    prof: [{ n: 'Skoða hnúana', f: () => {}, sa: 'Þeir eru þrútnir og fingurnir hallast út að litla fingri.', horn: nalgast([0.3, 0.6, 0], 6) }, { n: 'Skoða ystu liðina', f: () => {}, sa: 'Þeir hafa sloppið.', horn: nalgast([0.3, 1.9, 0], 6) }, { n: 'Bera saman hendurnar', f: () => {}, sa: 'Sömu liðir eru bólgnir á báðum höndum.' }],
    rett: 'Iktsýki', rangt: { 'Slitgigt': 'Hún legðist á ystu liðina og myndaði harða hnúta.', 'Þvagsýrugigt': 'Hún byrjar oftast í einum lið og helst í stóru tá.', 'Stökkbreytt kollagen': 'Beinin eru heil. Þrotinn er í liðunum.' },
    sk: 'Ónæmiskerfið ræðst á liðhimnuna. Bólgan er samhverf og eyðir með tímanum brjóski og beini.', b: 'Ro 784–785', meira: ['lidagigt', 'Iktsýki'] },
  { id: 'urat', saga: 'Karl um fimmtugt vaknaði um miðja nótt með rauða og glóandi heita stóru tá.', sena: () => <Gigt />, horn: HORN.gigt, lysing: 'Liður skorinn í tvennt', byrja: () => Object.assign(GI, { gerd: 'urat', t: 0.45, kast: 1 }), laga: () => Object.assign(GI, { gerd: 'slit', t: 0, kast: 0 }),
    prof: [{ n: 'Skoða liðvökvann', f: () => { GI.kast = 1 }, sa: 'Hann er fullur af nálarlaga kristöllum og daufkyrningum.', horn: nalgast([-0.6, 0, 0], 7) }, { n: 'Bíða í nokkra daga', f: () => { GI.kast = 0.12 }, sa: 'Bólgan hjaðnaði af sjálfu sér en kristallarnir sitja eftir.' }],
    rett: 'Þvagsýrugigt', rangt: { 'Iktsýki': 'Hún kemur hægt, í marga liði, og án kristalla.', 'Slitgigt': 'Hún veldur lítilli bólgu og versnar á árum en ekki einni nóttu.', 'Beinkröm': 'Beinið er rétt kalkað. Vandinn er inni í liðnum.' },
    sk: 'Átfrumur gleypa þvagsýrukristalla og losa IL-1. Það kallar daufkyrninga inn í liðinn.', b: 'Ro 786–789', meira: ['thvagsyrugigt', 'Þvagsýrugigt'] },
  { id: 'slen', saga: 'Ung kona sér tvöfalt á kvöldin. Augnlokin síga þegar líður á daginn.', sena: () => <Slen />, horn: HORN.slen, lysing: 'Höfuðkúpa með augum og vöðvaþræðir', byrja: () => { nyttSlen(); SL.gerd = 'slen'; SL.lyf = false }, laga: () => { nyttSlen(); SL.gerd = 'heilt'; SL.lyf = false },
    prof: [{ n: 'Horfa upp og halda', f: () => { SL.upp = true }, sa: 'Augnlokin sigu smám saman og fleiri þræðir hættu að svara.' }, { n: 'Hvíla augun', f: () => { SL.upp = false }, sa: 'Augnlokin lyftust aftur.' }, { n: 'Hindra niðurbrot asetýlkólíns', f: () => { SL.lyf = true }, sa: 'Fleiri þræðir svara og augnlokin lyftust.' }],
    rett: 'Vöðvaslensfár', rangt: { 'Lambert-Eaton heilkenni': 'Þar eykst krafturinn þegar boðin eru endurtekin. Hér dvínar hann.', 'Duchenne': 'Hann leggst fyrst á mjaðmagrind og læri og lagast ekki við hvíld.', 'Lömun í heilataug': 'Þá kæmi krafturinn ekki aftur við hvíld eða þegar meira er af asetýlkólíni.' },
    sk: 'Mótefni eyða asetýlkólínviðtökunum. Boðið dugir rétt svo í byrjun en fellur undir þröskuldinn þegar minna losnar af boðefninu.', b: 'Ro 800–801; Gu 86', meira: ['vodvaslensfar', 'Vöðvaslensfár'] },
  { id: 'duchenne', saga: 'Fimm ára drengur er klaufskur á hlaupum og heldur ekki í við jafnaldra sína. Kálfarnir eru óvenju stórir.', sena: () => <Dystrofin />, horn: HORN.dys, lysing: 'Himna vöðvaþráðar í sneið', byrja: () => { nyDys(); DY.gerd = 'duchenne'; DY.rof = 0.12 }, laga: () => { nyDys(); DY.gerd = 'heilt' },
    prof: [{ n: 'Dragast saman', f: () => { DY.eftir += 4 }, sa: 'Himnan gekk í bylgjum og rifnaði.' }, { n: 'Taka blóðprufu', f: () => {}, sa: 'Mikið af kreatínkínasa. Það er ensím sem á að vera inni í vöðvanum.' }],
    rett: 'Duchenne', rangt: { 'Vöðvaslensfár': 'Þar er himnan heil og vöðvinn þreytist af því að boðin komast ekki yfir.', 'Beinkröm': 'Hún mýkir bein en rífur ekki himnu vöðvaþráða.', 'Bótúlíneitrun': 'Þá drægist vöðvinn ekki saman. Hér gerir hann það en skemmist.' },
    sk: 'Dystrófín vantar alveg. Það tengir aktín inni í þræðinum við himnuna og grindina fyrir utan, og án þess rifnar himnan við samdrátt.', b: 'Ro 802–803', r: ['petrof93'] },
  { id: 'botox', saga: 'Maður varð máttlaus í öllum líkamanum eftir að hafa borðað skemmdan mat.', sena: () => <Tenging bilun="botox" />, horn: HORN.mot, lysing: 'Taugavöðvamót', byrja: () => nullEC('botox'), laga: () => nullEC('heilt'),
    prof: [{ n: 'Senda taugaboð', f: () => nullEC('botox'), sa: 'Kalsíum fór inn í taugaendann en blöðrurnar sátu kyrrar.' }, { n: 'Erta vöðvann beint', f: () => nullEC('botox', true), sa: 'Vöðvinn dróst saman. Hann er heill.' }],
    rett: 'Bótúlíneitrun', rangt: { 'Vöðvaslensfár': 'Þá losnaði boðefnið en viðtakana vantaði. Hér losnar nánast ekkert.', 'Duchenne': 'Vöðvinn dróst eðlilega saman þegar hann var ertur beint.', 'ATP vantar í vöðvann': 'Þá svaraði vöðvinn ekki beinni ertingu heldur.' },
    sk: 'Eitrið hindrar að blöðrur með asetýlkólíni tæmist. Boðið stoppar í taugaendanum.', b: 'Ro 801; Gu 85' },
]
