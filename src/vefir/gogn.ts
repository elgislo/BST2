import type { Spurn } from '../svid/Prof'
import type { Kubbur } from './Kubbar'

export type Logun = 'flogu' | 'ten' | 'stu' | 'breyti'
export type Lagfj = 'einf' | 'marg' | 'falsk'
export interface Tek { n: string; x: string; st: string; b: string; h?: string }
/** Þekjugerðir. Lykillinn er líkanið í GERDIR. */
export const THEKJUR: Record<string, Tek> = {
  flogu1: { n: 'Einföld flöguþekja', h: 'Þynnst af öllum', x: 'Efni komast hratt í gegn með flæði, osmósu og síun.', st: 'Lungnablöðrur, æðar og hjartað að innan, Bowmanshylki í nýrum og háluhimnur.', b: '69, 70' },
  ten1: { n: 'Einföld teningsþekja', h: 'Seytir og sogar upp', x: 'Kringlóttur kjarni í miðri frumu.', st: 'Nýrapíplur, minni gangar kirtla, skjaldkirtill og yfirborð eggjastokka.', b: '71' },
  stu1: { n: 'Einföld stuðlaþekja', h: 'Með örtotum og bikarfrumum', x: 'Örtoturnar stækka yfirborðið og flýta frásogi. Bikarfrumurnar seyta slími.', st: 'Meltingarvegur frá maga að endaþarmi, gallblaðra og gangar margra kirtla.', b: '71' },
  stu1b: { n: 'Bifhærð einföld stuðlaþekja', h: 'Færibandið', x: 'Bifhárin slá í takt og flytja slím eða egg eftir yfirborðinu.', st: 'Eggjaleiðarar, leg, hlutar öndunarvegar og mænugöng.', b: '72' },
  floguM: { n: 'Marglaga flöguþekja', h: 'Ókeratínvædd og rök', x: 'Frumur skipta sér neðst og ýtast upp. Efstu frumurnar flagna af og nýjar taka við.', st: 'Munnur, tunga, vélinda og leggöng.', b: '74' },
  floguH: { n: 'Keratínvædd marglaga flöguþekja', h: 'Brynja húðarinnar', x: 'Efstu frumurnar eru dauðar og fullar af keratíni. Það ver gegn sýklum, hita og efnum.', st: 'Yfirhúðin.', b: '74' },
  tenM: { n: 'Marglaga teningsþekja', h: 'Frekar sjaldgæf', x: 'Ver og seytir og sogar upp í litlum mæli.', st: 'Gangar svitakirtla og vélindakirtla og hluti þvagrásar karla.', b: '75' },
  stuM: { n: 'Marglaga stuðlaþekja', h: 'Sjaldgæf', x: 'Aðeins efsta lagið er úr stuðlafrumum. Hún ver og seytir.', st: 'Hluti þvagrásar, stórir kirtilgangar og hluti augnslímhúðar.', b: '75' },
  falskB: { n: 'Bifhærð fölsk marglaga stuðlaþekja', h: 'Eitt lag í dulargervi', x: 'Allar frumur snerta grunnhimnuna en þær ná mishátt upp. Slím fangar ryk og bifhárin sópa því burt.', st: 'Barki og stærstur hluti efri öndunarvegar.', b: '73' },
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
    { k: 'laus', s: 'Laus', n: 'Laus bandvefur', h: 'Pökkunarefni líkamans', x: 'Allar þrjár þráðagerðirnar og margar frumur liggja í hálffljótandi grunnefni.', st: 'Undir húð, í slímhimnum og kringum æðar, taugar og líffæri.', b: '81' },
    { k: 'fita', s: 'Fita', n: 'Fituvefur', h: 'Orkubankinn', x: 'Einn stór fitudropi fyllir frumuna og ýtir kjarnanum út í kant. Vefurinn einangrar, geymir orku og ver líffæri.', st: 'Undir húð, kringum hjarta og nýru, í gulum merg og bak við augun.', b: '81' },
    { k: 'netju', s: 'Netju', n: 'Netjubandvefur', h: 'Grindin', x: 'Fínt net úr netjuþráðum heldur frumunum á sínum stað.', st: 'Lifur, milta, eitlar og rauður beinmergur.', b: '82' } ] },
  { n: 'Þéttur', g: [
    { k: 'reglul', s: 'Reglulegur', n: 'Þéttur reglulegur bandvefur', h: 'Sterkur í eina átt', x: 'Kollagenknippi liggja samsíða og þola mikið tog eftir endilöngu. Vefurinn grær hægt.', st: 'Sinar og flest liðbönd.', b: '83' },
    { k: 'oreglul', s: 'Óreglulegur', n: 'Þéttur óreglulegur bandvefur', h: 'Sterkur í allar áttir', x: 'Kollagenþræðirnir snúa hver í sína átt.', st: 'Neðri hluti leðurhúðar, beinhimna, brjóskhimna, liðhylki og hjartalokur.', b: '83' },
    { k: 'teygju', s: 'Teygjanlegur', n: 'Teygjubandvefur', h: 'Teygist og skreppur til baka', x: 'Hjálpar ósæðinni að halda blóðinu á ferð milli hjartslátta og lungunum að dragast saman.', st: 'Veggir stórra slagæða, lungu, barki og raddbönd.', b: '84' } ] },
  { n: 'Brjósk', g: [
    { k: 'gler', s: 'Glær', n: 'Glærbrjósk', h: 'Algengast og veikast', x: 'Slétt yfirborð fyrir liði. Brjóskfrumurnar liggja í holum. Engar æðar, svo brjósk grær illa.', st: 'Endar langra beina, rifbein, nef, barki og fósturbeinagrind.', b: '84, 85' },
    { k: 'thrad', s: 'Þráð', n: 'Þráðbrjósk', h: 'Sterkasta brjóskið', x: 'Þykk kollagenknippi milli frumnanna. Engin brjóskhimna.', st: 'Liðþófar í hné, hryggþófar og klyftasambryskja.', b: '85' },
    { k: 'teygi', s: 'Teygju', n: 'Teygjubrjósk', h: 'Heldur lögun', x: 'Net af teygjuþráðum gerir það sterkt og sveigjanlegt.', st: 'Ytra eyra, barkaspeldi og kokhlust.', b: '86' } ] },
  { n: 'Bein', g: [{ k: 'bein', s: 'Bein', n: 'Beinvefur', h: 'Hart millifrumuefni', x: 'Styður mjúka vefi, ver líffæri og geymir kalk og fosfór. Rauður mergur í beinum myndar blóðfrumur.', st: 'Beinagrindin. Ólíkt brjóski er beinið ríkt af æðum og grær því vel.', b: '84, 88' }] },
  { n: 'Blóð', g: [{ k: 'blod', s: 'Blóð', n: 'Blóð', h: 'Fljótandi stoðvefur', x: 'Millifrumuefnið er blóðvökvi. Í honum eru rauðkorn, hvítkorn og blóðflögur.', st: 'Í hjarta og æðum.', b: '84' }] },
  { n: 'Vessi', g: [{ k: 'vessi', s: 'Vessi', n: 'Vessi', h: 'Líkur blóðvökva', x: 'Tær vökvi með nokkrum frumugerðum en mun minna próteini en blóðvökvi.', st: 'Í sogæðum.', b: '86' }] },
]
export const HLUTAR_LAUS: { id: string; n: string; x: string; b: string }[] = [
  { id: 'kollagen', n: 'Kollagenþræðir', x: 'Mjög sterkir og þola tog en eru sveigjanlegir. Kollagen er um 25% af öllu próteini líkamans.', b: '80' },
  { id: 'teygjuthradur', n: 'Teygjuþræðir', x: 'Úr elastíni. Þeir geta teygst í eina og hálfa lengd og farið aftur í sama horf.', b: '80' },
  { id: 'netjuthradur', n: 'Netjuþræðir', x: 'Þunnt kollagen með sykurpróteini. Þeir mynda greinótt net kringum frumur og grind mjúkra líffæra.', b: '80' },
  { id: 'fibroblast', n: 'Þráðmyndunarfruma', x: 'Stór og flöt með greinóttum öngum. Hún myndar þræðina og grunnefnið og er yfirleitt algengasta fruman.', b: '78, 79' },
  { id: 'atfruma', n: 'Átfruma', x: 'Verður til úr einkirningi. Hún étur bakteríur og frumuleifar.', b: '79' },
  { id: 'mastfruma', n: 'Mastfruma', x: 'Myndar histamín, sem víkkar smáæðar í bólgu.', b: '79' },
  { id: 'plasmafruma', n: 'Plasmafruma', x: 'Verður til úr B-eitilfrumu og seytir mótefnum.', b: '79' },
  { id: 'fitufruma', n: 'Fitufruma', x: 'Geymir fitu. Kjarninn þrýstist út í kant.', b: '79, 81' },
]
export const VODVAR: (Stod & { s: string; m: [string, string][] })[] = [
  { k: 'beinagr', s: 'Beinagrindar', n: 'Beinagrindarvöðvi', h: 'Þú stjórnar honum', x: 'Langar, sívalar frumur sem eru yfirleitt festar við bein með sinum.', st: '', b: '174, 189', m: [['Kjarnar', 'Margir, úti við kant'], ['Rákir', 'Já'], ['Stjórn', 'Viljastýrð'], ['Hraði', 'Hraður']] },
  { k: 'hjarta', s: 'Hjarta', n: 'Hjartavöðvi', h: 'Slær af sjálfu sér', x: 'Greinóttar frumur. Millidiskar festa þær saman og hleypa rafboðinu beint á milli.', st: '', b: '187, 189', m: [['Kjarnar', 'Oftast einn, í miðju'], ['Rákir', 'Já'], ['Stjórn', 'Ósjálfráð'], ['Hraði', 'Miðlungs']] },
  { k: 'slettur', s: 'Sléttur', n: 'Sléttur vöðvi', h: 'Vinnur hægt og lengi', x: 'Mjókkar til beggja enda. Er í veggjum æða, meltingarvegar, öndunarvegar og þvagblöðru.', st: '', b: '188, 189', m: [['Kjarnar', 'Einn, í miðju'], ['Rákir', 'Nei'], ['Stjórn', 'Ósjálfráð'], ['Hraði', 'Hægur']] },
  { k: 'taug', s: 'Taugavefur', n: 'Taugavefur', h: 'Taugafrumur og taugatróð', x: 'Taugafrumur svara áreiti með rafboði og koma skilaboðum áfram til næstu frumu. Taugatróðið í kring sendir engin taugaboð en ver þær og styður.', st: '', b: '88', m: [] },
]
export const HIMNUR: Tek[] = [
  { n: 'Slímhimna', h: 'Klæðir hol sem opnast út', x: 'Þekjan seytir slími svo holið þorni ekki. Laus bandvefur undir henni nærir hana.', st: 'Meltingarvegur, öndunarvegur, æxlunarvegur og mest af þvagfærum.', b: '86' },
  { n: 'Háluhimna', h: 'Klæðir hol sem opnast ekki út', x: 'Tvö blöð með hálum vökva á milli, svo líffærin renna mjúklega. Veggblaðið er fast við holið, innra blaðið við líffærið.', st: 'Fleiðra, gollurshús og lífhimna.', b: '86, 88' },
  { n: 'Húð', h: 'Klæðir líkamann að utan', x: 'Yfirhúð úr þekjuvef ofan á leðurhúð úr bandvef.', st: 'Allt yfirborð líkamans.', b: '86, 94' },
  { n: 'Liðhimna', h: 'Enginn þekjuvefur', x: 'Frumur í himnunni seyta liðvökva. Hann smyr liðinn, nærir brjóskið og fjarlægir sýkla.', st: 'Klæðir hol sumra liða.', b: '88' },
]
export type Vefur = 'thekja' | 'stod' | 'vodvi' | 'taug'
export const VEFNOFN: Record<Vefur, string> = { thekja: 'Þekjuvefur', stod: 'Stoðvefur', vodvi: 'Vöðvavefur', taug: 'Taugavefur' }
export type Liffaeri = 'barki' | 'hjarta' | 'magi' | 'hud'
export const LIFF: { id: Liffaeri; n: string; x: string; b: string; v: Record<Vefur, { x: string; b: string }> }[] = [
  { id: 'barki', n: 'Barki', x: 'Rör sem má ekki falla saman og þarf að halda sér hreinu.', b: '433', v: {
    thekja: { x: 'Bifhærð fölsk marglaga stuðlaþekja með bikarfrumum fóðrar barkann. Slímið fangar ryk og bifhárin sópa því upp.', b: '73, 433' },
    stod: { x: '16 til 20 C-laga hringir úr glærbrjóski halda barkanum opnum. Opið snýr að vélindanu svo það geti þanist út þegar þú kyngir.', b: '433' },
    vodvi: { x: 'Sléttur vöðvi er í veggjum öndunarvegarins. Hann er ósjálfráður.', b: '174' },
    taug: { x: 'Dultaugakerfið stjórnar slétta vöðvanum. Adrenalín úr nýrnahettunum slakar líka á honum.', b: '188' } } },
  { id: 'hjarta', n: 'Hjarta', x: 'Næstum allt hjartað er vöðvi, en hinir vefirnir eru ómissandi.', b: '353', v: {
    thekja: { x: 'Hjartaþel úr einfaldri flöguþekju klæðir hólfin að innan og lokurnar.', b: '353' },
    stod: { x: 'Þéttur óreglulegur bandvefur er í hjartalokunum og í gollurshúsinu.', b: '83' },
    vodvi: { x: 'Hjartavöðvinn er megnið af veggnum og dælir blóðinu.', b: '353' },
    taug: { x: 'Driftaugar flýta hjartslætti og flökkutaugin hægir á honum. Hjartað slær samt af sjálfu sér.', b: '187, 363' } } },
  { id: 'magi', n: 'Magi', x: 'Veggurinn er í fjórum lögum: slímhúð, slímubeður, vöðvalag og hála.', b: '464', v: {
    thekja: { x: 'Einföld stuðlaþekja seytir slími og gengur niður í kirtla sem mynda sýru og pepsínógen. Yst er þunn flöguþekja.', b: '464, 465' },
    stod: { x: 'Laus bandvefur tengir slímhúðina við vöðvalagið og ber æðarnar.', b: '457, 465' },
    vodvi: { x: 'Þrjú lög af sléttum vöðva: skálag innst, hringlag í miðju og langlag yst. Þau hnoða fæðunni við magasafann.', b: '465' },
    taug: { x: 'Taugafrumur í veggnum stjórna hreyfingum og seyti. Þær tilheyra dultaugakerfinu.', b: '457, 458' } } },
  { id: 'hud', n: 'Húð', x: 'Stærsta líffæri líkamans. Allir fjórir vefirnir eru í henni.', b: '93, 94', v: {
    thekja: { x: 'Keratínvædd marglaga flöguþekja er yfirhúðin. Kirtlar og hársekkir eru líka úr þekju.', b: '74, 95' },
    stod: { x: 'Bandvefur er í leðurhúðinni og fituvefur undir henni.', b: '96' },
    vodvi: { x: 'Hárreisivöðvar úr sléttum vöðva reisa hárin í kulda.', b: '99' },
    taug: { x: 'Taugaendar og nemar skynja snertingu, þrýsting, hita og sársauka.', b: '96' } } },
]
/** Sýni í greiningarleiknum. Lýsingin kemur ef beðið er um vísbendingu. */
export const SYNI: { k: string; n: string; v: string }[] = [
  ...Object.entries(THEKJUR).filter(([k]) => !['tenM', 'stuM', 'falskO'].includes(k)).map(([k, t]) => ({ k: `t:${k}`, n: t.n, v: t.x })),
  ...STOD.flatMap((s) => s.g).map((t) => ({ k: `k:${t.k}`, n: t.n, v: t.x })), ...VODVAR.map((t) => ({ k: `k:${t.k}`, n: t.n, v: t.x })),
]
export const SPURN: Spurn[] = [
  { q: 'Hverjir eru meginvefirnir fjórir?', o: ['Þekjuvefur, stoðvefur, vöðvavefur og taugavefur', 'Þekjuvefur, fituvefur, beinvefur og taugavefur', 'Húð, vöðvi, bein og blóð', 'Brjósk, bein, blóð og vessi'], x: 'Fita, bein, brjósk og blóð eru allt stoðvefir.', b: '67, 68' },
  { q: 'Hvernig fær þekjuvefur næringu?', o: ['Með flæði úr æðum í bandvefnum undir', 'Úr eigin háræðum', 'Úr slíminu', 'Hann þarf enga næringu'], x: 'Þekjuvefur er æðalaus en hefur taugar.', b: '68' },
  { q: 'Hvað er á mörkum þekjuvefs og bandvefs?', o: ['Grunnhimna', 'Millidiskar', 'Brjóskhimna', 'Liðhimna'], x: 'Grunnhimnan er þunn og mest úr próteinþráðum.', b: '68' },
  { q: 'Hvaða þekja er í lungnablöðrum?', o: ['Einföld flöguþekja', 'Marglaga flöguþekja', 'Einföld stuðlaþekja', 'Breytiþekja'], x: 'Hún er svo þunn að efni flæða hratt í gegn.', b: '70' },
  { q: 'Af hverju er fölsk marglaga þekja í raun einföld?', o: ['Allar frumurnar snerta grunnhimnuna', 'Hún hefur engan kjarna', 'Hún er alltaf án bifhára', 'Frumurnar eru allar jafnháar'], x: 'Kjarnarnir eru í mismunandi hæð, svo lögin virðast mörg.', b: '69, 73' },
  { q: 'Hvar er breytiþekja?', o: ['Í þvagblöðru', 'Í barka', 'Í lungnablöðrum', 'Í húð'], x: 'Frumurnar fletjast út þegar blaðran fyllist.', b: '76' },
  { q: 'Hvað gera bikarfrumur?', o: ['Seyta slími', 'Mynda kollagen', 'Mynda histamín', 'Flytja taugaboð'], x: 'Slímið fangar ryk, smyr og ver magann gegn sýru.', b: '71' },
  { q: 'Hvaða fruma myndar þræði og grunnefni bandvefs?', o: ['Þráðmyndunarfruma', 'Mastfruma', 'Plasmafruma', 'Fitufruma'], x: 'Hún er yfirleitt algengasta fruman í bandvef.', b: '78, 79' },
  { q: 'Hvaða fruma myndar histamín?', o: ['Mastfruma', 'Átfruma', 'Brjóskfruma', 'Þráðmyndunarfruma'], x: 'Histamín víkkar smáæðar í bólgu.', b: '79' },
  { q: 'Hvaða þræðir teygjast mest?', o: ['Teygjuþræðir', 'Kollagenþræðir', 'Netjuþræðir', 'Þeir eru allir jafnir'], x: 'Þeir ná eina og hálfa lengd sína án þess að slitna.', b: '80' },
  { q: 'Hvaða bandvefur er í sinum?', o: ['Þéttur reglulegur', 'Þéttur óreglulegur', 'Laus', 'Netjubandvefur'], x: 'Samsíða kollagen þolir tog eftir endilöngu.', b: '83' },
  { q: 'Af hverju grær brjósk illa?', o: ['Það hefur engar æðar', 'Það hefur engar frumur', 'Það er úr keratíni', 'Það er fljótandi'], x: 'Æðar og taugar eru aðeins í brjóskhimnunni.', b: '84' },
  { q: 'Hvaða brjósk er í liðþófum hnésins?', o: ['Þráðbrjósk', 'Glærbrjósk', 'Teygjubrjósk', 'Ekkert þeirra'], x: 'Það er sterkasta brjóskið.', b: '85' },
  { q: 'Hvaða vöðvi er þverrákóttur en ekki viljastýrður?', o: ['Hjartavöðvi', 'Beinagrindarvöðvi', 'Sléttur vöðvi', 'Enginn'], x: 'Hann er greinóttur og tengdur með millidiskum.', b: '187, 189' },
  { q: 'Hvaða himna hefur ekki þekjuvef?', o: ['Liðhimna', 'Slímhimna', 'Háluhimna', 'Húð'], x: 'Hún er úr bandvef og fituvef og seytir liðvökva.', b: '88' },
  { q: 'Hvar er háluhimna?', o: ['Kringum lungun', 'Innan í munni', 'Innan í barka', 'Í hnélið'], x: 'Fleiðra, gollurshús og lífhimna eru háluhimnur.', b: '88' },
]
