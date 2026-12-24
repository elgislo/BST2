import type { Hlutur } from '../svid/Nafnaleikur'
import type { Horn, V3 } from '../svid/Leiksvid'
import type { Spurn } from '../svid/Prof'

const h = (a: V3, d: number, x = 0.16, y = 0.1): Horn => ({ a, fra: [a[0] + d * x, a[1] + d * y, a[2] + d * 0.98] })
export interface Hudhluti extends Hlutur { h: string; p: V3; horn: Horn; leikur?: boolean }
export const HLUTAR: Hudhluti[] = [
  { id: 'yfirhud', n: 'Yfirhúð', h: 'Þekjuvefur án æða', x: 'Marglaga flöguþekja sem fyllist af keratíni. Lögin eru fjögur, en fimm þar sem núningur er mestur, í lófum og iljum.', b: '95', p: [-2.9, -0.35, 0.05], horn: h([0, -0.5, 0], 6.4) },
  { id: 'nabbalag', n: 'Nabbalag', h: 'Efsti fimmtungur leðurhúðar', x: 'Laus bandvefur með fíngerðum teygjuþráðum. Nabbar ganga upp í yfirhúðina og stækka snertiflötinn. Í þeim eru háræðalykkjur og snertinemar.', b: '96', p: [-2.75, -1.2, 0.05], horn: h([0.4, -1.1, 0], 6) },
  { id: 'netlag', n: 'Netlag', h: 'Dýpri hluti leðurhúðar', x: 'Þéttur bandvefur með kollageni og grófum teygjuþráðum. Honum er að þakka að húðin þolir tog og fer aftur í samt lag. Hér eru hársekkir, kirtlar, taugar og æðar.', b: '96', p: [-2.9, -2.6, 0.05], horn: h([0, -2.5, 0], 9) },
  { id: 'hudbedur', n: 'Húðbeður', h: 'Tilheyrir ekki húðinni', x: 'Fita og bandvefur undir leðurhúðinni sem festa hana við vefina fyrir neðan. Hér eru líka þrýstinemar og stórar æðar.', b: '94, 95', p: [0.9, -4.6, 0.1], horn: h([0, -4.4, 0], 8) },
  { id: 'har', n: 'Hár', h: 'Dauðar frumur fullar af keratíni', x: 'Hárleggurinn stendur upp úr húðinni og hárrótin er niðri í henni. Ný hár verða til neðst, í hárkúlunni, við frumuskiptingu.', b: '97, 98', p: [-0.75, 1.55, 0.05], horn: h([-1.3, -1, 0], 10) },
  { id: 'harsekkur', n: 'Hársekkur', h: 'Slíður utan um hárrótina', x: 'Tvö lög af þekjufrumum og bandvefsslíður utan um. Taugaþræðir vefjast um sekkinn og nema þegar hárið hreyfist.', b: '98', p: [-1.75, -2.55, 0.1], horn: h([-1.4, -2.4, 0], 6.4) },
  { id: 'harreisir', n: 'Hárreisivöðvi', h: 'Gæsahúðin', x: 'Sléttur vöðvi sem dregst saman í kulda eða við hræðslu. Þá rís hárið og húðin lyftist aðeins í kring.', b: '99', p: [-0.35, -1.52, 0.2], horn: h([-0.7, -1.4, 0], 6) },
  { id: 'fitukirtill', n: 'Fitukirtill', h: 'Smurningin', x: 'Opnast oftast í hársekk og myndar húðfitu. Hún ver hárin gegn þornun, heldur húðinni mjúkri, hindrar uppgufun og hamlar sumum bakteríum.', b: '99', p: [-0.95, -1.5, 0.3], horn: h([-0.9, -1.3, 0], 5) },
  { id: 'svitakirtill', n: 'Svitakirtill (eccrine)', h: 'Loftkælingin', x: 'Algengasta gerðin og þéttust á enni, lófum og iljum. Vatnskenndur sviti fer um gang beint út á yfirborðið og kælir þegar hann gufar upp.', b: '99, 100', p: [1.75, -3.35, 0.35], horn: h([1.4, -2, 0], 8) },
  { id: 'apokrin', n: 'Svitakirtill (apocrine)', h: 'Byrjar við kynþroska', x: 'Í handarkrikum, nára og við geirvörtur. Svitinn er þykkari og fer út í hársekk. Hann er lyktarlaus þar til bakteríur brjóta hann niður.', b: '100', p: [-0.5, -4.15, 0.4], horn: h([-0.6, -3.2, 0], 7) },
  { id: 'snertinemi', n: 'Snertinemi (Meissner)', h: 'Fínleg snerting', x: 'Taugaendi í hylki uppi í nabba, rétt undir yfirhúðinni. Hann nemur snertingu.', b: '96', p: [1.15, -0.72, 0.15], horn: h([1, -0.8, 0], 3.6) },
  { id: 'thrystinemi', n: 'Þrýstinemi (Pacini)', h: 'Eins og laukur í sneið', x: 'Lagskiptur nemi djúpt í húðbeðnum sem nemur þrýsting.', b: '95', p: [2.75, -4.45, 0.15], horn: h([2.4, -4.3, 0], 4.6) },
  { id: 'taug', n: 'Skyntaug', h: 'Sendir boð til heilans', x: 'Lausir taugaendar ná upp í nabbana og nema hita, kulda, sársauka, kitl og kláða.', b: '96', p: [0.45, -3, 0.15], horn: h([0.6, -2.2, 0], 8) },
  { id: 'aedar', n: 'Æðar', h: 'Næring og hitastjórnun', x: 'Allar æðarnar eru í leðurhúð og húðbeð. Yfirhúðin er æðalaus og fær næringu úr háræðalykkjunum í nöbbunum.', b: '96, 101', p: [-0.35, -3.35, 0.25], horn: h([0, -2.4, 0], 9) },
  { id: 'vodvi', n: 'Vöðvi', h: 'Undir húðbeðnum', x: 'Húðbeðurinn festir húðina við vöðva og aðra vefi.', b: '94', p: [-2.4, -6, 0.1], horn: h([0, -5, 0], 9), leikur: false },
]
/** Lög yfirhúðar, neðan frá. u er staðurinn á leið frumunnar upp. */
export const LOG: { n: string; h: string; x: string; b: string; s: string; sb: string; u: number }[] = [
  { n: 'Grunnlag', h: 'Verksmiðjan', x: 'Ein röð af stofnfrumum og ungum keratínfrumum. Þær skipta sér stöðugt og nýju frumurnar ýta hinum upp.', b: '95', s: 'Ef grunnlagið eyðileggst getur húðin ekki myndast aftur af sjálfu sér. Þá þarf húðágræðslu.', sb: '95', u: 0.05 },
  { n: 'Þyrnalag', h: 'Styrkur og sveigjanleiki', x: '8 til 10 lög af frumum sem falla þétt saman. Þær fara að fletjast út efst í laginu.', b: '95', s: 'Hér eru líka Langerhansfrumur, sem hjálpa ónæmiskerfinu að þekkja sýkla.', sb: '95', u: 0.36 },
  { n: 'Kornalag', h: 'Frumurnar deyja', x: '3 til 5 lög. Kjarninn sundrast og fruman deyr með stýrðum frumudauða. Hún losar fituríkt efni sem gerir húðina vatnshelda.', b: '96', s: 'Fyrir ofan þetta lag eru allar frumurnar dauðar.', sb: '95, 96', u: 0.69 },
  { n: 'Glærlag', h: 'Bara í þykkri húð', x: '3 til 5 lög af glærum, dauðum frumum fullum af keratíni. Lagið er aðeins í fingurgómum, lófum og iljum.', b: '96', s: 'Það sést því ekki hér, því þessi húð er þunn og með hári.', sb: '95, 96', u: 0.76 },
  { n: 'Hornlag', h: 'Brynjan', x: '25 til 30 lög af flötum, dauðum frumum. Þær verja gegn áverkum og sýklum og flagna stöðugt af.', b: '96', s: 'Við mikinn núning þykknar lagið og verður að siggi.', sb: '96', u: 0.88 },
  { n: 'Flagnar af', h: 'Um fjórum vikum síðar', x: 'Ferðin frá grunnlagi og út tekur um fjórar vikur. Á leiðinni safnar fruman keratíni. Það heitir keratínsöfnun.', b: '96', s: 'Húðflúr hverfur ekki, því blekið er í leðurhúðinni sem endurnýjast ekki svona.', sb: '97', u: 1.02 },
]
export const FRUMUR: { id: string; n: string; x: string; b: string }[] = [
  { id: 'keratin', n: 'Keratínfrumur, 90%', x: 'Mynda keratín, seigt prótein sem ver gegn núningi, hita, sýklum og efnum.', b: '95' },
  { id: 'sortu', n: 'Sortufrumur, 8%', x: 'Mynda litarefnið melanín og gefa það keratínfrumunum um langa anga. Melanín gleypir UV-geisla.', b: '95' },
  { id: 'langer', n: 'Langerhansfrumur', x: 'Átfrumur sem hjálpa ónæmiskerfinu að þekkja sýkla. Þær þola illa UV-geisla.', b: '95' },
  { id: 'snerti', n: 'Snertifrumur', x: 'Í grunnlaginu, tengdar við taugaenda. Þær nema snertingu.', b: '95' },
]
export const SPURN: Spurn[] = [
  { q: 'Hvaða lag yfirhúðar er dýpst?', o: ['Grunnlag', 'Hornlag', 'Kornalag', 'Þyrnalag'], x: 'Þar verða nýju frumurnar til.', b: '95' },
  { q: 'Í hvaða lagi deyja keratínfrumurnar?', o: ['Kornalagi', 'Grunnlagi', 'Hornlagi', 'Nabbalagi'], x: 'Þær deyja með stýrðum frumudauða og losa vatnsfælið efni.', b: '96' },
  { q: 'Hvar er glærlag?', o: ['Í lófum, iljum og fingurgómum', 'Alls staðar', 'Á augnlokum', 'Í hársverði'], x: 'Það er bara í þykkri húð.', b: '96' },
  { q: 'Hve lengi er fruma á leiðinni frá grunnlagi og út?', o: ['Um fjórar vikur', 'Um fjóra daga', 'Um fjóra mánuði', 'Um eitt ár'], x: 'Á leiðinni fyllist hún af keratíni.', b: '96' },
  { q: 'Hvaða frumur eru um 90% af yfirhúðinni?', o: ['Keratínfrumur', 'Sortufrumur', 'Langerhansfrumur', 'Fitufrumur'], x: 'Sortufrumur eru um 8%.', b: '95' },
  { q: 'Hvað tilheyrir ekki húðinni sjálfri?', o: ['Húðbeðurinn', 'Leðurhúðin', 'Yfirhúðin', 'Nabbalagið'], x: 'Hann festir húðina við vefina fyrir neðan.', b: '94' },
  { q: 'Hvaða kirtlar byrja ekki að starfa fyrr en við kynþroska?', o: ['Apocrine svitakirtlar', 'Eccrine svitakirtlar', 'Allir svitakirtlar', 'Brisið'], x: 'Þeir eru í handarkrikum, nára og við geirvörtur.', b: '100' },
  { q: 'Hvernig kælir húðin líkamann?', o: ['Með svita og víðari æðum', 'Með svita og þrengri æðum', 'Með því að reisa hárin', 'Með meiri húðfitu'], x: 'Í kulda þrengjast æðarnar og svitinn minnkar.', b: '101' },
  { q: 'Hvaða bruni myndar blöðrur?', o: ['2. stigs', '1. stigs', '3. stigs', 'Enginn'], x: 'Yfirhúðin losnar frá leðurhúðinni og vökvi fyllir bilið.', b: '107' },
  { q: 'Hvers vegna er 3. stigs bruni dofinn?', o: ['Skyntaugaendarnir eru eyðilagðir', 'Hann er grunnur', 'Húðin er köld', 'Vökvi þrýstir á taugarnar'], x: 'Skemmdin nær í gegnum yfirhúð, leðurhúð og húðbeð.', b: '107' },
  { q: 'Bolurinn að framan og aftan er brunninn á fullorðnum. Hve stór hluti er það?', o: ['36%', '18%', '9%', '27%'], x: '9-reglan: bolurinn er fjórum sinnum 9%.', b: '107, 108' },
  { q: 'Hvaða húðkrabbamein er algengast?', o: ['Grunnfrumukrabbamein', 'Flöguþekjukrabbamein', 'Sortuæxli', 'Fitukirtlakrabbamein'], x: 'Það er um 78% og myndar sjaldan meinvörp.', b: '106' },
  { q: 'Hvaða húðkrabbamein er hættulegast?', o: ['Sortuæxli', 'Grunnfrumukrabbamein', 'Flöguþekjukrabbamein', 'Fæðingarblettur'], x: 'Það er aðeins um 2% en myndar hratt meinvörp.', b: '106' },
  { q: 'Hvað stendur A fyrir í ABCDE?', o: ['Ósamhverfa', 'Aldur', 'Útlínur', 'Litur'], x: 'A er asymmetry. B er útlínur, C litur, D þvermál og E breytingar.', b: '106' },
  { q: 'Hvers vegna myndast þrýstingssár?', o: ['Blóðflæði til vefjarins skerðist of lengi', 'Húðin er of rök', 'Of mikið melanín', 'Sýking kemur fyrst'], x: 'Oftast yfir útstæðum beinum hjá þeim sem liggja lengi í sömu stöðu.', b: '108' },
  { q: 'Hvað veldur ólíkum húðlit fólks mest?', o: ['Hve mikið melanín sortufrumurnar mynda', 'Fjöldi sortufrumna', 'Þykkt leðurhúðar', 'Fjöldi svitakirtla'], x: 'Fjöldi sortufrumna er álíka mikill í öllum.', b: '96' },
  { q: 'Hvað bendir gul húð og gul augnhvíta oftast til?', o: ['Lifrarsjúkdóms', 'Súrefnisskorts', 'Blóðleysis', 'Ofnæmis'], x: 'Gallrauði (bilirúbín) safnast fyrir.', b: '97' },
  { q: 'Hvað er blámi (cyanosis)?', o: ['Bláleitur litur vegna súrefnisskorts í blóði', 'Mar eftir högg', 'Of mikið melanín', 'Æðahnútar'], x: 'Hann sést í slímhúð, naglbeði og húð.', b: '97' },
  { q: 'Hvar myndast nýjar naglfrumur?', o: ['Í vaxtarsvæðinu undir naglrótinni', 'Við fremri brúnina', 'Í naglmánanum', 'Í naglbandinu'], x: 'Neglur fingra vaxa um 1 mm á viku.', b: '101' },
  { q: 'Hvert er hlutverk eyrnamergs?', o: ['Hindra aðskotahluti, vatn, bakteríur og sveppi', 'Magna hljóð', 'Kæla hlustina', 'Smyrja heyrnarbeinin'], x: 'Hann er blanda úr eyrnamergskirtlum og fitukirtlum.', b: '100' },
]
