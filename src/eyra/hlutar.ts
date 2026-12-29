import type { P3 } from '../sjukdomar/Senur'
import type { Vefjagerd } from '../svid/vefur'
import { BEIN, BOGI, BRJOSK, HUD, KUD, SLIM, TAUG, VODVI } from './Eyra'

/** Hlutar hægra eyrans. net eru möskvar í eyra.glb, p er staður í mm og hl segir hvorum megin nafnið er. */
export interface Eyrnahluti { id: string; n: string; l: string; x: string; b: string; net: string[]; p: P3; hl: -1 | 1; gerd: Vefjagerd }
export const HLUTAR: Eyrnahluti[] = [
  { id: 'blodka', n: 'Eyrnablaðka', l: 'Auricula', x: 'Brjósk klætt húð sem safnar hljóði inn í hlustina. Fellingarnar breyta hljóðinu og segja þér hvort það kemur að ofan, neðan, framan eða aftan.', b: 'Gr 954; Gu 641', net: ['eyrad'], p: [-32, 14, -6], hl: -1, gerd: HUD },
  { id: 'hlust', n: 'Hlust', l: 'Meatus acusticus externus', x: 'Um 2,5 cm göng að hljóðhimnunni. Ysti þriðjungurinn er úr brjóski, með hárum og kirtlum sem búa til eyrnamerg. Hitt er bein.', b: 'Gr 955', net: ['hlust'], p: [-13, -2.6, -1], hl: -1, gerd: { ...HUD, a: '#e2a88c', tvihlida: true } },
  { id: 'hljodhimna', n: 'Hljóðhimna', l: 'Membrana tympanica', x: 'Titrar með hljóðinu og ber titringinn í hamarinn, sem er fastur við miðju hennar. Hún þarf að vera strekkt, annars berst titringurinn ekki áfram.', b: 'Gr 956, 957; Gu 633', net: [], p: [0.6, -2, 0.4], hl: -1, gerd: BEIN },
  { id: 'hamar', n: 'Hamar', l: 'Malleus', x: 'Stærsta heyrnarbeinið. Skaftið er fast við hljóðhimnuna, svo hamarinn hreyfist með henni og tekur steðjann með sér.', b: 'Gr 962; Gu 633', net: ['hamar'], p: [0.2, 6.6, 1.4], hl: -1, gerd: BEIN },
  { id: 'stedji', n: 'Steðji', l: 'Incus', x: 'Ber hreyfinguna frá hamrinum í ístaðið. Hamarinn og steðjinn vinna saman eins og vogarstöng sem eykur kraftinn um 1,3-falt.', b: 'Gr 963; Gu 633', net: ['stedji'], p: [1.1, 5.9, -1.6], hl: 1, gerd: { ...BEIN, a: '#d8bc8a', b: '#94704a' } },
  { id: 'istad', n: 'Ístað', l: 'Stapes', x: 'Innsta heyrnarbeinið. Fótplatan situr í egglaga glugganum og ýtir á vökvann þar fyrir innan.', b: 'Gr 963; Gu 633', net: ['istad'], p: [4.4, 1.7, -0.7], hl: 1, gerd: { ...BEIN, a: '#efe0c0', b: '#b8966c' } },
  { id: 'trumbuspennir', n: 'Tensor tympani', l: 'Musculus tensor tympani', x: 'Togar hamarinn inn og heldur hljóðhimnunni strekktri. V. heilataug stýrir honum.', b: 'Gr 963; Gu 633', net: ['trumbuspennir'], p: [5.6, 2.2, 4.8], hl: 1, gerd: VODVI },
  { id: 'istadsvodvi', n: 'Stapedius', l: 'Musculus stapedius', x: 'Örsmár vöðvi sem togar ístaðið aftur á bak þegar hávaði dynur á. VII. heilataug stýrir honum.', b: 'Gr 963; Gu 634', net: ['istadsvodvi'], p: [3.2, 0.2, -4.7], hl: -1, gerd: VODVI },
  { id: 'kokhlust', n: 'Kokhlust', l: 'Tuba auditiva', x: 'Göng frá miðeyranu niður í nefkok. Þau halda sama loftþrýstingi báðum megin við hljóðhimnuna.', b: 'Gr 961', net: ['kokhlust'], p: [14, -12, 14], hl: 1, gerd: SLIM },
  { id: 'kudungur', n: 'Kuðungur', l: 'Cochlea', x: 'Beingöng sem snúast rúmlega tvo og hálfan hring. Hér verður hljóð að taugaboðum.', b: 'Gr 966, 968; Gu 634', net: ['kudungur'], p: [11.6, -3.6, 4.6], hl: 1, gerd: KUD },
  { id: 'forgardur', n: 'Forgarður', l: 'Vestibulum', x: 'Miðhluti innra eyrans. Í honum eru skjóða og posi, sekkirnir sem skynja halla og hröðun.', b: 'Gr 966, 968; Gu 674', net: ['forgardur'], p: [8.4, 3, -0.6], hl: 1, gerd: { ...BOGI, a: '#5cc0b4', b: '#2a7a74' } },
  { id: 'bogagong', n: 'Bogagöng', l: 'Canales semicirculares', x: 'Þrjú göng hornrétt hvert á annað. Þau skynja þegar höfuðið snýst.', b: 'Gr 966; Gu 674, 675', net: ['fremri', 'aftari', 'hlidlaegu'], p: [7.8, 10.4, -2], hl: 1, gerd: BOGI },
  { id: 'taug8', n: 'VIII. heilataug', l: 'Nervus vestibulocochlearis', x: 'Ber boð um heyrn og jafnvægi til heilastofnsins. Heyrnarhlutinn kemur úr kuðungnum og jafnvægishlutinn frá hinu.', b: 'Gr 966, 969', net: ['taug8k', 'taug8j'], p: [20, 2, -5], hl: 1, gerd: TAUG },
  { id: 'taug7', n: 'VII. heilataug', l: 'Nervus facialis', x: 'Andlitstaugin. Hún fer í þröngum beingöngum fram hjá miðeyranu á leið sinni í andlitið og stýrir stapedius í leiðinni.', b: 'Gr 960, 963', net: ['taug7'], p: [3.2, -13, -6], hl: -1, gerd: { ...TAUG, a: '#b8e08a', b: '#6e9440' } },
]
/** Hlutar blaðkunnar. Þar sem ekkert íslenskt heiti fannst stendur frumorðið sjálft. */
const BL = { net: [], gerd: HUD }
export const BLADKA: Eyrnahluti[] = [
  { ...BL, id: 'helix', n: 'Helix', l: '', x: 'Stóri kanturinn sem rammar inn blöðkuna. Hann endar niðri í eyrnasneplinum.', b: 'Gr 954', p: [-44.5, 18, -12.4], hl: -1 },
  { ...BL, id: 'antihelix', n: 'Antihelix', l: '', x: 'Minni bogi sem fylgir helix og skiptist í tvennt efst.', b: 'Gr 954', p: [-42.4, 6, -7.5], hl: -1 },
  { ...BL, id: 'skal', n: 'Concha', l: 'Concha auriculae', x: 'Dældin í miðjunni. Hlustin opnast í botni hennar.', b: 'Gr 954', p: [-26, 0, -3.5], hl: 1 },
  { ...BL, id: 'tragus', n: 'Tragus', l: '', x: 'Litla upphækkunin framan við hlustina sem þú ýtir inn þegar þú heldur fyrir eyrun.', b: 'Gr 954', p: [-31, 1, 7.4], hl: 1 },
  { ...BL, id: 'antitragus', n: 'Antitragus', l: '', x: 'Situr andspænis tragus, rétt ofan við eyrnasnepilinn.', b: 'Gr 954', p: [-37.6, -9, -5], hl: -1 },
  { ...BL, id: 'snepill', n: 'Eyrnasnepill', l: 'Lobulus', x: 'Eini hluti blöðkunnar án brjósks.', b: 'Gr 954', p: [-36.6, -20, 0], hl: -1 },
]
export const UMGJORD: [string, Vefjagerd][] = [['hud', HUD], ['brjosk', BRJOSK], ['slimhud', SLIM]]
