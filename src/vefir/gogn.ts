import type { Spurn } from '../svid/Prof'
import type { Kubbur } from './Kubbar'

export type Logun = 'flogu' | 'ten' | 'stu' | 'breyti'
export type Lagfj = 'einf' | 'marg' | 'falsk'
export interface Tek { n: string; x: string; st: string; b: string; h?: string }
/** Þekjugerðir. Lykillinn er líkanið í GERDIR. */
export const THEKJUR: Record<string, Tek> = {
  flogu1: { n: 'Einföld flöguþekja', h: 'Þynnst af öllum', x: 'Eitt þunnt lag af flötum frumum á grunnhimnu svo lofttegundir og vökvi flæða hratt yfir með flæði, osmósu og síun.', st: 'Lungnablöðrur, æða- og hjartaþel, hnoðrahýði nýrna og háluhimnur.', b: 'Gu 5, 177, 489; Gr 163; 69, 70' },
  ten1: { n: 'Einföld teningsþekja', h: 'Seytir og sogar upp', x: 'Eitt lag af teningslaga frumum með kringlóttan kjarna í miðju, sérhæft í seyti og endurupptöku.', st: 'Nýrapíplur, minni kirtilgangar, skjaldkirtilsbú og yfirborð eggjastokka.', b: 'Gu 326, 907; 71' },
  stu1: { n: 'Einföld stuðlaþekja', h: 'Með örtotum og bikarfrumum', x: 'Háar þekjufrumur á grunnhimnu með örtotum sem stækka frásogsyfirborðið og bikarfrumum inn á milli sem seyta slími.', st: 'Meltingarvegur frá maga að endaþarmi, gallblaðra og kirtilgangar.', b: 'Al 695, 696; Gu 793' },
  stu1b: { n: 'Bifhærð einföld stuðlaþekja', h: 'Færibandið', x: 'Bifhárin slá í samhæfðum bylgjum og færa slím, ryk eða eggfrumu eftir yfirborðinu.', st: 'Eggjaleiðarar, leg og hlutar öndunarvegar.', b: 'Al 582; Gu 24' },
  floguM: { n: 'Marglaga flöguþekja', h: 'Ókeratínvædd og rök', x: 'Stofnfrumur í neðsta laginu skipta sér og nýjar frumur færast upp á yfirborðið til að bæta upp slit.', st: 'Munnur, tunga, vélinda og leggöng.', b: 'Al 706, 707; 74' },
  floguH: { n: 'Keratínvædd marglaga flöguþekja', h: 'Brynja húðarinnar', x: 'Æðalaus marglaga flöguþekja þar sem frumurnar fyllast af seigu keratíni á leið upp og mynda þétta vörn gegn sýklum, núningi og vökvatapi.', st: 'Yfirhúðin.', b: 'Gr 24; Al 139, 695, 707' },
  tenM: { n: 'Marglaga teningsþekja', h: 'Frekar sjaldgæf', x: 'Ver og seytir og sogar upp í litlum mæli.', st: 'Gangar svitakirtla og vélindakirtla og hluti þvagrásar karla.', b: '75' },
  stuM: { n: 'Marglaga stuðlaþekja', h: 'Sjaldgæf', x: 'Aðeins efsta lagið er úr stuðlafrumum. Hún ver og seytir.', st: 'Hluti þvagrásar, stórir kirtilgangar og hluti augnslímhúðar.', b: '75' },
  falskB: { n: 'Bifhærð fölsk marglaga stuðlaþekja', h: 'Eitt lag í dulargervi', x: 'Allar frumur hvíla á grunnhimnunni en ná mishátt. Slím fangar ryk og yfir milljarður bifhára á fersentimetra sópar því upp í hálsinn.', st: 'Barki og efri öndunarvegur.', b: 'Al 582; Gu 24; 73' },
  falskO: { n: 'Fölsk marglaga stuðlaþekja', h: 'Án bifhára og bikarfrumna', x: 'Kjarnarnir eru í mismunandi hæð svo lögin virðast mörg.', st: 'Eistnalyppur, stærri kirtilgangar og hluti þvagrásar karla.', b: '72' },
  breytiS: { n: 'Breytiþekja', h: 'Gerð til að teygjast', x: 'Í tómri blöðru eru efstu frumurnar stórar og ávalar. Þær fletjast út þegar hún fyllist.', st: 'Þvagblaðra og hlutar þvagleiðara og þvagrásar.', b: '76' },
}
export const val = (l: Logun, f: Lagfj, bif: boolean, ker: boolean): string | null => l === 'breyti' ? (f === 'marg' ? 'breytiS' : null) : f === 'falsk' ? (l === 'stu' ? (bif ? 'falskB' : 'falskO') : null) : f === 'einf' ? (l === 'stu' ? (bif ? 'stu1b' : 'stu1') : `${l}1`) : l === 'flogu' ? (ker ? 'floguH' : 'floguM') : `${l}M`
/** Áskoranir í þekjusmiðnum. */
export const VERKEFNI: { q: string; s: string; v: string }[] = [
  { q: 'Lungnablaðra', s: 'Súrefni þarf að komast hratt í gegn.', v: 'flogu1' }, { q: 'Barki', s: 'Fangar ryk og sópar því upp.', v: 'falskB' }, { q: 'Yfirhúð', s: 'Þarf að þola núning og þurrk.', v: 'floguH' }, { q: 'Nýrapípla', s: 'Seytir og sogar upp.', v: 'ten1' },
  { q: 'Vélinda', s: 'Mikið slit en alltaf rök.', v: 'floguM' }, { q: 'Smáþarmar', s: 'Soga upp næringu.', v: 'stu1' }, { q: 'Eggjaleiðari', s: 'Flytur egg í átt að leginu.', v: 'stu1b' }, { q: 'Þvagblaðra', s: 'Teygist þegar hún fyllist.', v: 'breytiS' },
]
export interface Stod extends Tek { k: Kubbur }
export const STOD: { n: string; g: (Stod & { s: string })[] }[] = [
  { n: 'Laus', g: [
    { k: 'laus', s: 'Laus', n: 'Laus bandvefur', h: 'Pökkunarefni líkamans', x: 'Hálffljótandi millifrumuefni ríkt af vatnsbindandi sykrukeðjum, þráðum og dreifðum frumum sem styður æðar, taugar og þekjur.', st: 'Undir húð, í slímhimnum og kringum æðar, taugar og líffæri.', b: 'Al 688, 694; Gr 24' },
    { k: 'fita', s: 'Fita', n: 'Fituvefur', h: 'Orkubankinn', x: 'Fitufrumur í lausum bandvef sem geyma orku, verja líffæri og einangra gegn kulda (fita leiðir varma aðeins þriðjung á við aðra vefi).', st: 'Húðbeður undir húð, kringum hjarta og nýru og í gulum merg.', b: 'Gr 24; Gu 867; 81' },
    { k: 'netju', s: 'Netju', n: 'Netjubandvefur', h: 'Grindin', x: 'Fínt kollagennet myndar burðargrind kringum frumur mjúkra líffæra.', st: 'Lifur, milta, eitlar og rauður beinmergur.', b: 'Al 689; 82' } ] },
  { n: 'Þéttur', g: [
    { k: 'reglul', s: 'Reglulegur', n: 'Þéttur reglulegur bandvefur', h: 'Sterkur í eina átt', x: 'Þykk kollagenknippi raðast samsíða í stefnu togsins og þola mikið álag án þess að teygjast.', st: 'Sinar og flest liðbönd.', b: 'Al 122, 689, 690' },
    { k: 'oreglul', s: 'Óreglulegur', n: 'Þéttur óreglulegur bandvefur', h: 'Sterkur í allar áttir', x: 'Kollagenþræðir fléttast eins og körfuvefnaður í víxlstefnum svo vefurinn þoli tog úr öllum áttum.', st: 'Leðurhúð, djúpar sinafellur, beinhimna, liðhylki og hjartalokur.', b: 'Al 690; Gr 24, 25' },
    { k: 'teygju', s: 'Teygjanlegur', n: 'Teygjubandvefur', h: 'Teygist og skreppur til baka', x: 'Ríkur af elastínþráðum sem teygjast undir þrýstingi og dragast til baka til að halda blóðflæði og öndun gangandi.', st: 'Veggir stórra slagæða (t.d. ósæðar), lungu og barki.', b: 'Al 140; Gu 107, 468' } ] },
  { n: 'Brjósk', g: [
    { k: 'gler', s: 'Glær', n: 'Glærbrjósk', h: 'Algengast', x: 'Æðalaust brjósk með miðlungsmagn kollagens í vatnsríku millifrumuefni. Gefur sléttan liðflöt og nærist með flæði, svo það grær illa.', st: 'Liðfletir beina, rifbein, nef, barki og fósturbeinagrind.', b: 'Gr 12; Al 694' },
    { k: 'thrad', s: 'Þráð', n: 'Þráðbrjósk', h: 'Sterkasta brjóskið', x: 'Þétt kollagenknippi í millifrumuefninu gera það afar þolið gegn þungi og togi.', st: 'Hryggþófar, liðþófar í hné og klyftasambryskja.', b: 'Gr 12; 85' },
    { k: 'teygi', s: 'Teygju', n: 'Teygjubrjósk', h: 'Heldur lögun', x: 'Inniheldur mikið af teygjuþráðum ásamt kollageni svo það sveigist og fer aftur í samt lag.', st: 'Ytra eyra og barkaspeldi.', b: 'Gr 12' } ] },
  { n: 'Bein', g: [{ k: 'bein', s: 'Bein', n: 'Beinvefur', h: 'Kalkað millifrumuefni', x: 'Lifandi stoðvefur með kollageni og kalksöltum. Styður og ver líffæri, geymir kalk og fosfór og hýsir blóðmyndandi merg. Endurnýjast á um tíu árum.', st: 'Beinagrindin, úr þéttu beini yst og frauðbeini að innan.', b: 'Gr 13; Al 705' }] },
  { n: 'Blóð', g: [{ k: 'blod', s: 'Blóð', n: 'Blóð', h: 'Fljótandi stoðvefur', x: 'Millifrumuefnið er blóðvökvi (55–60%) og í honum synda rauðkorn, hvítkorn og blóðflögur.', st: 'Í hjarta og æðum.', b: 'Gu 413' }] },
  { n: 'Vessi', g: [{ k: 'vessi', s: 'Vessi', n: 'Vessi', h: 'Líkur millifrumuvökva', x: 'Millifrumuvökvi sem safnast í sogæðar og ber prótein, fitu úr þörmum og ónæmisfrumur aftur í blóðrásina.', st: 'Í sogæðum og eitlum.', b: 'Gu 187; Gr 29' }] },
]
export const HLUTAR_LAUS: { id: string; n: string; x: string; b: string }[] = [
  { id: 'kollagen', n: 'Kollagenþræðir', x: 'Þrír próteinþræðir vafðir saman í þrefaldan gorm sem raðast í afar sterka kaðla. Algengasta trefjaprótein dýravefja.', b: 'Al 139, 140, 689' },
  { id: 'teygjuthradur', n: 'Teygjuþræðir', x: 'Úr elastíni með samgildum þvertengjum sem leyfa þeim að teygjast og skreppa aftur saman.', b: 'Al 140' },
  { id: 'netjuthradur', n: 'Netjuþræðir', x: 'Fíngerðir kollagenþræðir sem mynda greinótt net kringum frumur og grind mjúkra líffæra.', b: 'Al 689; 80' },
  { id: 'fibroblast', n: 'Þráðmyndunarfruma', x: 'Helsta fruma bandvefjarins. Hún myndar kollagen, teygjuþræði og grunnefni og seytir því út með útfrymun.', b: 'Al 32, 689' },
  { id: 'atfruma', n: 'Átfruma', x: 'Kemur úr blóði sem einkirningur og gleypir dauðar frumur, úrgang og sýkla í vefnum.', b: 'Al 704; Gu 425' },
  { id: 'mastfruma', n: 'Mastfruma', x: 'Losar histamín og bólguvaka sem víkka smáæðar við sýkingu og ofnæmi.', b: 'Gu 431, 443; Ja 10' },
  { id: 'plasmafruma', n: 'Plasmafruma', x: 'Þroskuð B-eitilfruma sem framleiðir og seytir miklu magni mótefna.', b: 'Gu 437; Ja 23' },
  { id: 'fitufruma', n: 'Fitufruma', x: 'Geymir fitu sem orkuforða og einangrun; fitudropinn ýtir kjarnanum út í kant.', b: 'Gr 24; 79, 81' },
]
export const VODVAR: (Stod & { s: string; m: [string, string][] })[] = [
  { k: 'beinagr', s: 'Beinagrindar', n: 'Beinagrindarvöðvi', h: 'Þú stjórnar honum', x: 'Langar, sverar og fjölkjarna þverrákóttar frumur (um 30 til 40% líkamsþyngdar) sem festast við bein með sinum og hlýða viljanum.', st: '', b: 'Gu 71; Al 33', m: [['Kjarnar', 'Margir, úti við kant'], ['Rákir', 'Já'], ['Stjórn', 'Viljastýrð'], ['Hraði', 'Hraður']] },
  { k: 'hjarta', s: 'Hjarta', n: 'Hjartavöðvi', h: 'Slær af sjálfu sér', x: 'Þverrákóttar, greinóttar frumur sem tengjast með millidiskum svo rafboð berist hindrunarlaust á milli þeirra og hjartað dragist saman sem ein heild.', st: '', b: 'Gu 102; Gr 25', m: [['Kjarnar', 'Oftast einn, í miðju'], ['Rákir', 'Já'], ['Stjórn', 'Ósjálfráð'], ['Hraði', 'Miðlungs']] },
  { k: 'slettur', s: 'Sléttur', n: 'Sléttur vöðvi', h: 'Vinnur hægt og lengi', x: 'Grannar, spólulaga frumur án þverráka sem geta haldið hægum, langvarandi samdrætti í veggjum æða, meltingarvegar, öndunarvegar og við hársekki.', st: '', b: 'Gu 91; Gr 25', m: [['Kjarnar', 'Einn, í miðju'], ['Rákir', 'Nei'], ['Stjórn', 'Ósjálfráð'], ['Hraði', 'Hægur']] },
  { k: 'taug', s: 'Taugavefur', n: 'Taugavefur', h: 'Taugafrumur og taugatróð', x: 'Taugafrumur skynja áreiti og senda rafboð yfir taugamót. Taugatróðsfrumur styðja þær, næra og einangra símana með mýelíni.', st: '', b: 'Me 48, 55; Al 704', m: [] },
]
export const HIMNUR: Tek[] = [
  { n: 'Slímhimna', h: 'Klæðir hol sem opnast út', x: 'Þekja með slímseytandi frumum yfir lausum bandvef sem ver yfirborðið gegn þurrki og sýklum.', st: 'Meltingarvegur, öndunarvegur, æxlunarvegur og þvagfæri.', b: 'Al 695, 696; Ja 5' },
  { n: 'Háluhimna', h: 'Klæðir hol sem opnast ekki út', x: 'Tvö blöð af þekju og bandvef með smyrjandi vökva á milli: veggblað á holveggnum og innra blað á líffærinu sjálfu.', st: 'Fleiðra (lungu), gollurshús (hjarta) og lífhimna (kviður).', b: 'Gr 163, 260, 303' },
  { n: 'Húð', h: 'Klæðir líkamann að utan', x: 'Æðalaus yfirhúð úr marglaga flöguþekju ofan á æðaríkri leðurhúð úr þéttum bandvef.', st: 'Allt yfirborð líkamans.', b: 'Gr 24' },
  { n: 'Liðhimna', h: 'Enginn þekjuvefur', x: 'Klæðir innra borð liðhylkis í vökvafylltum liðum og seytir liðvökva sem smyr liðfletina og nærir brjóskið.', st: 'Hreyfanlegir liðir (t.d. hné, öxl og olnbogi).', b: 'Gr 19, 20; 88' },
]
export type Vefur = 'thekja' | 'stod' | 'vodvi' | 'taug'
export const VEFNOFN: Record<Vefur, string> = { thekja: 'Þekjuvefur', stod: 'Stoðvefur', vodvi: 'Vöðvavefur', taug: 'Taugavefur' }
export type Liffaeri = 'barki' | 'hjarta' | 'magi' | 'hud'
export const LIFF: { id: Liffaeri; n: string; x: string; b: string; v: Record<Vefur, { x: string; b: string }> }[] = [
  { id: 'barki', n: 'Barki', x: 'Sveigjanlegt loftvegarrör sem má ekki falla saman og þarf að halda sér hreinu.', b: 'Gr 172', v: {
    thekja: { x: 'Bifhærð fölsk marglaga stuðlaþekja með bikarfrumum fóðrar barkann. Slímið fangar ryk og bifhárin sópa því upp í hálsinn á um 1 cm/mín.', b: 'Al 582; Gu 24; 73' },
    stod: { x: 'C-laga hringir úr glærbrjóski halda barkanum opnum en opið snýr aftur að vélindanu svo fæða komist þar niður.', b: 'Gr 172' },
    vodvi: { x: 'Afturveggur barkans er að mestu úr ósjálfráðum sléttum vöðva sem stillir víddina.', b: 'Gr 172; Gu 91' },
    taug: { x: 'Dultaugakerfið og adrenalín í blóði stjórna slétta vöðvanum og víkka eða þrengja öndunarveginn.', b: 'Gu 734' } } },
  { id: 'hjarta', n: 'Hjarta', x: 'Næstum allt hjartað er vöðvi, en hinir vefirnir eru ómissandi.', b: 'Gr 190; Gu 101', v: {
    thekja: { x: 'Hjartaþel úr einfaldri flöguþekju klæðir hólfin að innan og lokurnar.', b: 'Gr 190; 353' },
    stod: { x: 'Þéttur bandvefur myndar stoðhringi um lokurnar, einangrar gáttir frá hvolfum og styrkir gollurshúsið.', b: 'Gu 102; Gr 182; Al 690' },
    vodvi: { x: 'Hjartavöðvinn myndar megnið af veggnum og tengist um millidiska í samstillta dælu.', b: 'Gu 102; Gr 25' },
    taug: { x: 'Driftaugar flýta og styrkja hjartslátt en flökkutaugin hægir á honum, þótt SA-hnúturinn slái af sjálfu sér.', b: 'Gu 119, 734' } } },
  { id: 'magi', n: 'Magi', x: 'Teygjanlegur vöðvapoki með kirtlaslímhúð og þremur vöðvalögum sem hnoða fæðuna.', b: 'Gr 311; Gu 766', v: {
    thekja: { x: 'Einföld stuðlaþekja seytir verndandi slími og kirtlar mynda saltsýru, innri þátt og pepsínógen.', b: 'Gu 777; Al 695' },
    stod: { x: 'Laus bandvefur tengir slímhúðina við vöðvalagið og ber æðar og taugar.', b: 'Al 688; 457' },
    vodvi: { x: 'Þrjú lög af sléttum vöðva blanda fæðunni við magasafann og færa hana áfram í skeifugörn.', b: 'Gu 91, 766; 465' },
    taug: { x: 'Tauganet í veggnum og dultaugakerfið (einkum flökkutaugin) stýra bæði hreyfingum og sýruseyti.', b: 'Gu 730, 779' } } },
  { id: 'hud', n: 'Húð', x: 'Stærsta líffæri líkamans. Allir fjórir meginvefirnir vinna saman í henni.', b: 'Gr 24', v: {
    thekja: { x: 'Keratínvædd marglaga flöguþekja myndar æðalausa yfirhúðina ásamt kirtlum og hársekkjum.', b: 'Gr 24; Al 706, 707' },
    stod: { x: 'Þéttur bandvefur myndar æðaríka leðurhúðina en laus fitubandvefur liggur undir í húðbeðnum.', b: 'Gr 24; Al 690' },
    vodvi: { x: 'Hárreisivöðvar úr sléttum vöðva dragast saman í kulda (gæsahúð) og sléttur vöðvi í æðaveggjum stýrir blóðflæði.', b: 'Gr 25; Gu 872, 873' },
    taug: { x: 'Skyntaugaendar og sérhæfðir nemar í leðurhúð og húðbeð skynja snertingu, þrýsting, hita, kulda, kláða og sársauka.', b: 'Gu 571, 572, 872' } } },
]
/** Sýni í greiningarleiknum. Lýsingin kemur ef beðið er um vísbendingu. */
export const SYNI: { k: string; n: string; v: string }[] = [
  ...Object.entries(THEKJUR).filter(([k]) => !['tenM', 'stuM', 'falskO'].includes(k)).map(([k, t]) => ({ k: `t:${k}`, n: t.n, v: t.x })),
  ...STOD.flatMap((s) => s.g).map((t) => ({ k: `k:${t.k}`, n: t.n, v: t.x })), ...VODVAR.map((t) => ({ k: `k:${t.k}`, n: t.n, v: t.x })),
]
export const SPURN: Spurn[] = [
  { q: 'Hverjir eru meginvefirnir fjórir?', o: ['Þekjuvefur, stoðvefur, vöðvavefur og taugavefur', 'Þekjuvefur, fituvefur, beinvefur og taugavefur', 'Húð, vöðvi, bein og blóð', 'Brjósk, bein, blóð og vessi'], x: 'Fita, bein, brjósk og blóð eru allt undirflokkar stoðvefjar.', b: 'Al 688; Gr 12, 13' },
  { q: 'Hvernig fær þekjuvefur næringu?', o: ['Með flæði úr æðum í bandvefnum undir', 'Úr eigin háræðum', 'Úr slíminu', 'Hann þarf enga næringu'], x: 'Þekjuvefur (eins og yfirhúðin) er æðalaus og reiðir sig á bandvefinn undir.', b: 'Gr 24; Al 695' },
  { q: 'Hvað er á mörkum þekjuvefs og bandvefs?', o: ['Grunnhimna', 'Millidiskar', 'Brjóskhimna', 'Liðhimna'], x: 'Grunnhimnan er þunn, seig mottugerð úr tegund IV kollageni og lamíníni.', b: 'Al 695' },
  { q: 'Hvaða þekja er í lungnablöðrum?', o: ['Einföld flöguþekja', 'Marglaga flöguþekja', 'Einföld stuðlaþekja', 'Breytiþekja'], x: 'Örþunn öndunarhimna leyfir súrefni og CO₂ að flæða hratt yfir.', b: 'Gu 489, 490; 70' },
  { q: 'Af hverju er fölsk marglaga þekja í raun einföld?', o: ['Allar frumurnar snerta grunnhimnuna', 'Hún hefur engan kjarna', 'Hún er alltaf án bifhára', 'Frumurnar eru allar jafnháar'], x: 'Kjarnarnir eru í mismunandi hæð, svo lögin virðast mörg.', b: '69, 73' },
  { q: 'Hvar er breytiþekja?', o: ['Í þvagblöðru', 'Í barka', 'Í lungnablöðrum', 'Í húð'], x: 'Frumurnar fletjast út þegar blaðran fyllist.', b: '76' },
  { q: 'Hvað gera bikarfrumur?', o: ['Seyta slími', 'Mynda kollagen', 'Mynda histamín', 'Flytja taugaboð'], x: 'Þær sitja inn á milli þekjufrumna í þörmum og öndunarvegi og seyta verndandi slími.', b: 'Al 696, 707' },
  { q: 'Hvaða fruma myndar þræði og grunnefni bandvefs?', o: ['Þráðmyndunarfruma', 'Mastfruma', 'Plasmafruma', 'Fitufruma'], x: 'Þráðmyndunarfrumur (fibroblasts) búa til kollagen og önnur stórsameindaefni millifrumuefnisins.', b: 'Al 32, 689' },
  { q: 'Hvaða fruma losar histamín í vefnum?', o: ['Mastfruma', 'Átfruma', 'Brjóskfruma', 'Þráðmyndunarfruma'], x: 'Histamín víkkar smáæðar og eykur gegndræpi í bólgu og ofnæmi.', b: 'Gu 431, 443; Ja 10' },
  { q: 'Hvaða þræðir teygjast og skreppa aftur saman?', o: ['Teygjuþræðir (elastín)', 'Kollagenþræðir', 'Netjuþræðir', 'Þeir eru allir jafnir'], x: 'Elastín er þvertengt svo vefurinn fjaðrar til baka eftir teygju.', b: 'Al 140' },
  { q: 'Hvaða bandvefur er í sinum?', o: ['Þéttur reglulegur', 'Þéttur óreglulegur', 'Laus', 'Netjubandvefur'], x: 'Samsíða kollagenknippi þola mikið tog í eina stefnu.', b: 'Al 690' },
  { q: 'Af hverju grær brjósk illa?', o: ['Það hefur engar æðar', 'Það hefur engar frumur', 'Það er úr keratíni', 'Það er fljótandi'], x: 'Brjósk er æða-, sogæða- og taugalaus stoðvefur sem nærist aðeins með flæði.', b: 'Gr 12' },
  { q: 'Hvaða brjósk er í hryggþófum og liðþófum hnésins?', o: ['Þráðbrjósk', 'Glærbrjósk', 'Teygjubrjósk', 'Ekkert þeirra'], x: 'Þráðbrjósk er fullt af þykkum kollagenþráðum og þolir mesta álagið.', b: 'Gr 12; 85' },
  { q: 'Hvaða vöðvi er þverrákóttur en ekki viljastýrður?', o: ['Hjartavöðvi', 'Beinagrindarvöðvi', 'Sléttur vöðvi', 'Enginn'], x: 'Hann er úr greinóttum frumum sem tengjast með millidiskum og hlýðir dultaugakerfinu.', b: 'Gr 25; Gu 102' },
  { q: 'Hvaða himna hefur ekki þekjuvef?', o: ['Liðhimna', 'Slímhimna', 'Háluhimna', 'Húð'], x: 'Liðhimnan klæðir liðhylkið og seytir liðvökva.', b: 'Gr 19; 88' },
  { q: 'Hvar er háluhimna?', o: ['Kringum lungun', 'Innan í munni', 'Innan í barka', 'Í hnélið'], x: 'Fleiðra, gollurshús og lífhimna eru tvöfaldar háluhimnur.', b: 'Gr 163, 260, 303' },
]
