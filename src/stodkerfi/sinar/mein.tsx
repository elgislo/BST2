import type { ReactNode } from 'react'
import { H } from '../../components/Smatt'
import type { Horn } from '../../svid/Leiksvid'
import type { P3 } from '../sameiginlegt/form'
import type { Togar } from '../vodvar/hreyfingar'
import type { Drog, Vodvi } from '../vodvar/likan'

/** Eitt mein: hreyfingin heil og sködduð. blettur er [liður, staður] þar sem það er sárt. */
export interface Mein { id: string; flipi: string; n: string; t: ReactNode; ns: string; ts: ReactNode; smatt?: ReactNode; hnappur: [string, string]; horn: Horn; hvild: Drog; gera: Drog; sjuk?: [Drog, Drog]; togar: Togar[]; synd: Vodvi[]; /** Nöfnin á líkaninu: vöðvi, texti og hvert nafnið fer. */ merki: [Vodvi, string, number][]; blettur?: [number, P3]; slit?: boolean; rifa?: [Vodvi, P3, number]; fell?: boolean }
const h = (fra: P3, a: P3): Horn => ({ fra, a })
const ANNAR: Drog = { rot: [0, 0, 3], laust: 1, h: { mx: -18, hne: 66 } }, tain = (okkli: number, ta: number): Drog => ({ ...ANNAR, v: { okkli, ta, mz: -3 } })
const ARM = { ox: -62, oz: 6, olnb: 34 }
const OXL = (oz: number, hl = 0, hu = 0) => ({ oz, hl, hu, olnb: 16, velta: 40 })
export const MEIN: Mein[] = [
  { id: 'hasin', flipi: 'Hásinin slitnar', n: 'Upp á tær', horn: h([3.2, -1.6, -3.3], [0.15, -1.95, 0.05]), hnappur: ['Slíta hásinina', 'Laga hásinina'], slit: true,
    hvild: tain(0, 0), gera: tain(34, 34), sjuk: [tain(0, 0), tain(3, 2)], togar: [[['kalf_innri', 'kalf_ytri', 'solavodvi', 'hasin'], 's', 'v']], synd: ['kalf_innri', 'kalf_ytri', 'solavodvi', 'hasin'], merki: [['kalf_innri', 'Kálfavöðvi', -90], ['hasin', 'Hásin', 90]],
    t: <>Kálfavöðvarnir toga í hásinina og hún lyftir hælnum. Hælbeinið nær langt aftur fyrir ökklann og það gefur þeim gott vogarafl. <H b="TG 145" /></>,
    ns: 'Hællinn fer ekki upp', ts: <>Vöðvinn togar en nær ekki til beinsins. Fólki finnst oft eins og sparkað hafi verið aftan í ökklann. Hún slitnar oftast 2 til 6 cm fyrir ofan hælbeinið. <H b="Gr 623; TG 145" r={['hess10']} /></>,
    smatt: <>Þetta gerist oft í íþróttum þar sem spyrnt er snöggt. Kínólón-sýklalyf auka líkurnar. <H b="TG 145; Gr 623" /></> },
  { id: 'oxl', flipi: 'Slit í öxlinni', n: 'Sin í þröngu bili', horn: h([1.3, 2.72, -0.42], [0.42, 1.72, 0.2]), hnappur: ['Slíta sinina', 'Laga sinina'], rifa: ['ofankamb', [1.7, 3.36, 0.8], 0.24],
    hvild: { v: OXL(6) }, gera: { v: OXL(74) }, sjuk: [{ v: OXL(6) }, { bak: [0, 0, 5], v: OXL(24, 6, 2) }], togar: [[['ofankamb'], 's', 'v']], synd: ['ofankamb'], merki: [['ofankamb', 'Ofankambsvöðvi', 90]],
    t: <>Ofankambsvöðvinn kemur handleggnum af stað út til hliðar. Sinin fer í þröngu bili undir axlarhyrnuna og festist efst á upphandlegginn. <H b="TG 87; Gr 712" /></>,
    ns: 'Handleggurinn kemst varla upp', ts: <>Sinin fær lítið blóð og veikist oft með aldrinum. Þegar hún slitnar getur orðið erfitt að lyfta hendinni, til dæmis til að greiða sér. <H b="Gr 712" /></>,
    smatt: <>Margir vita ekki af slitinu. Í skimun í einu þorpi fannst það hjá 22% og tveir af hverjum þremur fundu ekkert fyrir því. <H b="Gr 712" r={['minagawa13']} /></> },
  { id: 'tennis', flipi: 'Tennisolnbogi', n: 'Festan utan á olnboganum', horn: h([3.9, 1.9, 1.5], [0.7, 1.4, 1.15]), hnappur: ['Erta festuna', 'Laga festuna'],
    hvild: { v: { ...ARM, velta: 40, ux: 6, fi: 20, kj: 26 } }, gera: { v: { ...ARM, velta: 150, ux: 26, fi: 74, kj: 84, th: 30 } }, togar: [[['ulr_langi', 'ulr_stutti', 'ulr_oln', 'fingrettir'], 'k', 'v']], synd: ['ulr_langi', 'ulr_stutti', 'ulr_oln', 'fingrettir'], merki: [['ulr_stutti', 'Reisa úlnliðinn', 90]], blettur: [4, [2.42, 0.52, 0.56]],
    t: <>Vöðvarnir sem reisa úlnliðinn eiga sér sameiginlega festu utan á olnboganum. Þeir vinna í hvert sinn sem þú grípur fast. <H b="TG 93, 118" /></>,
    ns: 'Sárt við olnbogann', ts: <>Endurtekið álag skaðar festuna smátt og smátt. Verkurinn kemur þegar þú snýrð lófanum niður og getur leitt út frá olnboganum. <H b="TG 93" /></>,
    smatt: <>Það er ekki sárt að beygja og rétta olnbogann sjálfan. <H b="TG 93" /></> },
  { id: 'thumall', flipi: 'Sinar þumalsins', n: 'Tvær sinar í einu slíðri', horn: h([2.6, 2.5, 1.9], [0.7, 1.4, 1.4]), hnappur: ['Ofreyna sinarnar', 'Hvíla sinarnar'],
    hvild: { v: { ...ARM, velta: 92, th: 34, ux: 4, fi: 26, kj: 30 } }, gera: { v: { ...ARM, velta: 92, th: -26, ux: 10, fi: 20, kj: 26 } }, togar: [[['thum_fra', 'thum_rettir_s'], 's', 'v']], synd: ['thum_fra', 'thum_rettir_s'], merki: [['thum_fra', 'Færa þumalinn út', 90]], blettur: [6, [2.79, -1.72, 1.06]],
    t: <>Tveir vöðvar á framhandleggnum færa þumalinn út. Sinarnar þeirra fara saman í slíðri yfir úlnliðinn. <H b="Gr 802; TG 112" /></>,
    ns: 'Slíðrið bólgnar', ts: <>Slíðrið þykknar og það verður sárt að hreyfa þumalinn. Orsökin er oftast ofnotkun, til dæmis þegar ungbarni er lyft aftur og aftur. <H b="Gr 802; TG 117" /></>,
    smatt: <>Þetta heitir sinaslíðursbólga de Quervains. <H b="Gr 802" /></> },
  { id: 'lofi', flipi: 'Lófakreppa', n: 'Sinafellið í lófanum', horn: h([0.78, 2.45, 1.75], [0.74, 1.2, 1.1]), hnappur: ['Láta fellið dragast saman', 'Laga fellið'], fell: true,
    hvild: { v: { ox: -8, oz: 8, olnb: 92, velta: 8, ux: 12, fi: 46, kj: 60, th: 22 } }, gera: { v: { ox: -8, oz: 8, olnb: 92, velta: 8, ux: 14, fi: 0, kj: 2, th: -10 } }, sjuk: [{ v: { ox: -8, oz: 8, olnb: 92, velta: 8, ux: 12, fi: 46, kj: 60, fi2: 58, kj2: 78, th: 22 } }, { v: { ox: -8, oz: 8, olnb: 92, velta: 8, ux: 14, fi: 0, kj: 2, fi2: 52, kj2: 72, th: -10 } }],
    togar: [[['fingrettir', 'litlirettir', 'visirettir'], 's', 'v']], synd: ['lofavodvi', 'fingrettir', 'litlirettir', 'visirettir'], merki: [],
    t: <>Undir húðinni í lófanum liggur sterkt sinafell. Það þekur sinarnar sem beygja fingurna. <H b="TG 111; Gr 800" /></>,
    ns: 'Fingurnir réttast ekki', ts: <>Fellið skreppur saman og dregur baugfingur og litlafingur inn í lófann. Hinir fingurnir réttast eins og áður. <H b="TG 111" /></>,
    smatt: <>Þetta heitir Dupuytren-kreppa. <H b="TG 111" /></> },
]
