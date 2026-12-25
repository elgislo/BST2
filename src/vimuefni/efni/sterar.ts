/** Vefaukandi sterar utan læknismeðferðar. Engir skammtar, engir kúrar og engar notkunaraðferðir. */
import { hjarta, munnur, SMA, THVAG, type Ahrif, type Stod } from '../../lyfin/gogn'
import type { Aukaverkun } from '../../lyfin/aukaverkanir'
import { AN, LANGT, type Efni, type Skref, type Vara } from '../gerd'

type P3 = [number, number, number]
const A = 'Á sterum', HOFUD: P3 = [0.1, 7.5, 0.4], HJ: P3 = [0.25, 3.8, 0.6], EISTU: P3 = [0.12, -0.95, 0.75], LIF: P3 = [-0.55, 2.6, 0.7], ANDLIT: P3 = [0.3, 6.45, 0.75], HALS: P3 = [0.05, 5.55, 0.5], OXL: P3 = [-1.45, 3.6, 0.3], HNE: P3 = [0.85, -4.2, 0.5]

const adBlodi: Stod[] = [
  { ...hjarta(), x: 'Efnið berst með blóðinu í öll líffæri. Þess vegna er ekki hægt að fá áhrif á vöðvana eina.', b: '367' },
  { id: 'vodvi', n: 'Vöðvar', h: 'Beint inn í frumurnar', x: 'Sterar eru fituleysanlegir og fara í gegnum frumuhimnuna. Viðtakinn bíður inni í frumunni.', b: '308', r: ['bstme'], vegur: 'frumur', fra: 'virkt', til: 'virkt', lif: ['hjarta'], merki: 'Vöðvar og aðrir vefir' },
]
const ut: Stod = { id: 'nyru', n: 'Út aftur', h: 'Leifarnar fara með þvagi', x: 'Nýrun losa niðurbrotsefnin út. Í lyfjaprófum er leitað að þeim í þvagi.', r: ['bstme', 'bstgf'], vegur: 'nyru', fra: 'ovirkt', til: 'ovirkt', lif: THVAG }
const sprauta: Stod[] = [
  { id: 'laeri', n: 'Vöðvi', h: 'Forði sem lekur út í blóðið', x: 'Efnið situr í vöðvanum og fer hægt út í blóðið, í nokkra daga eða vikur. Óhrein sprauta getur valdið kýli og borið með sér HIV og lifrarbólgu.', r: ['bstme', 'bstgf'], vegur: 'laeri', fra: 'virkt', til: 'virkt', lif: [] },
  ...adBlodi,
  { id: 'lifur', n: 'Lifur', h: 'Brotið niður smám saman', x: 'Lifrin breytir efninu í óvirk niðurbrotsefni. Hluti testósteróns verður að kvenhormóninu estradíóli í öðrum vefjum.', b: '488', r: ['bstgf'], vegur: 'lifurslag', fra: 'virkt', til: 'ovirkt', hlut: 0.85, lif: ['lifur'] }, ut,
]
const toflur: Stod[] = [
  munnur('Taflan er gleypt', 'Venjulegt testósterón virkar illa í töflu því lifrin eyðir því. Efnunum í töflunum hefur verið breytt svo þau standist lifrina.', ['bstgo', 'bstme']),
  { id: 'tharmar', n: 'Smáþarmar', h: 'Allt fer fyrst til lifrarinnar', x: 'Blóð frá þörmunum rennur beint í lifrina áður en það fer annað.', b: '470', r: ['bstme'], vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
  { id: 'lifur', n: 'Lifur', h: 'Lifrin ræður illa við efnið', x: 'Breytingin sem ver töfluna gerir efnið líka eitrað fyrir lifrina. Þetta á síður við um testósterón sem er sprautað.', r: ['bstgo', 'bstme'], vegur: 'lifur', fra: 'virkt', til: 'virkt', lif: ['lifur'] },
  ...adBlodi, ut,
]
const ahrif: Ahrif[] = [
  { id: 'vodvar', n: 'Vöðvar', p: OXL, hl: -90, sv: 'blettur', d: 9.5, m: 'Vöðvaþræðir þykkna', an: { h: 'Vöðvinn svarar álagi', x: 'Kröftug þjálfun lætur vöðvaþræðina mynda fleiri vöðvatrefjar og þykkna.', b: '176' }, med: { h: 'Meira prótein í vöðvunum', x: 'Sterar auka próteinmyndun svo vöðvarnir stækka. Sinarnar fylgja ekki endilega með.', b: '187', r: ['bstme', 'bhasin'] } },
  { id: 'skap', n: 'Skap', p: HOFUD, hl: 90, lif: ['heili'], m: 'Pirringur og árásargirni', an: { h: 'Randkerfið tekur þátt í tilfinningum', x: 'Randkerfið í heilanum tekur þátt í reiði, ótta og ánægju.', b: '253' }, med: { h: 'Stuttur þráður', x: 'Sumir verða örir, pirraðir og árásargjarnir. Það gerist ekki hjá öllum og er líklegra við mikla notkun.', b: '187', r: ['bstme', 'bstgf'] } },
  { id: 'hud', n: 'Húð', p: ANDLIT, hl: 90, sv: 'blettur', blettur: 0.22, d: 7.5, m: 'Bólur og feit húð', an: { h: 'Fitukirtlar smyrja húðina', x: 'Þeir losa húðfitu sem ver hár og húð gegn þurrki.', b: '99' }, med: { h: 'Fitukirtlarnir fara á fullt', x: 'Andrógen örva fitukirtlana, eins og á kynþroskaskeiði. Kirtlarnir stíflast og bólgna.', b: '99, 187', r: ['bstgf'] } },
  { id: 'blod', n: 'Blóð', p: [0.95, 1.4, 0.4], hl: 90, sv: 'aedar', m: 'Þykkara blóð', an: { h: 'Rauðu blóðkornin bera súrefni', x: 'Hlutfall þeirra í blóðinu kallast blóðkornaskil.', b: '337' }, med: { h: 'Of mörg rauð blóðkorn', x: 'Testósterón örvar myndun rauðra blóðkorna. Of mikið af þeim gerir blóðið seigara svo hjartað þarf að erfiða meira.', b: '374', r: ['bstgo'] } },
  { id: 'eistu', n: 'Eistu', p: EISTU, hl: 90, lif: ['eistu'], m: 'Eigin framleiðsla stöðvast', an: { h: 'Testósterón og sáðfrumur', x: 'Eistun mynda testósterón og sáðfrumur eftir skipun frá heiladingli.', b: '325, 541' }, med: { h: 'Eistun fá engin boð', x: 'Heilinn skynjar nóg af hormóni og hættir að kalla eftir meiru. Eistun minnka og sáðfrumum fækkar.', b: '187, 541', r: ['bstme'] } },
]
const langtSam: Ahrif[] = [
  { id: 'hjarta', n: 'Hjarta', p: HJ, hl: 90, lif: ['hjarta'], m: 'Þykkt og stíft hjarta', med: { h: 'Dælir verr', x: 'Hjá körlum með langa notkun að baki dældi vinstri slegill út 52% af blóðinu í hverju slagi. Hjá öðrum lyftingamönnum var það 63%.', b: '187', r: ['sthjarta', 'bstgf'] } },
  { id: 'aedar', n: 'Kransæðar', p: [-0.35, 4.15, 0.75], hl: -90, sv: 'aedar', m: 'Meiri fita í æðaveggjum', med: { h: 'Góða kólesterólið hrynur', x: 'HDL flytur kólesteról burt úr vefjum. Sterar lækka HDL og þá safnast meira í æðaveggina.', b: '355', r: ['bstgf', 'sthjarta'] } },
  { id: 'brjost', n: 'Brjóst', p: [-0.75, 3.55, 0.85], hl: -90, sv: 'blettur', blettur: 0.28, m: 'Brjóstvefur hjá körlum', med: { h: 'Sterinn verður að kvenhormóni', x: 'Líkaminn breytir hluta efnisins í estradíól. Þá getur brjóstvefur vaxið hjá körlum og það gengur ekki alltaf til baka.', r: ['bstgf'] } },
  { id: 'rodd', n: 'Rödd', p: HALS, hl: -90, sv: 'blettur', blettur: 0.2, d: 7.5, m: 'Dýpri rödd hjá konum', med: { h: 'Gengur ekki til baka', x: 'Barkakýlið stækkar og röddin dýpkar. Konur geta líka fengið skegghár, stærri sníp og óreglulegar blæðingar.', b: '187, 542', r: ['bstme'] } },
  { id: 'eistu', n: 'Eistu', p: EISTU, hl: 90, lif: ['eistu'], m: 'Ófrjósemi', med: { h: 'Getur tekið mörg ár', x: 'Framleiðslan kemur oft aftur en það er ekki öruggt. Um fjórðungur fyrrverandi notenda var með of lítið testósterón í danskri rannsókn.', b: '187', r: ['sttesto', 'bstgf'] } },
  { id: 'fikn', n: 'Fíkn', p: HOFUD, hl: 90, lif: ['heili'], m: 'Þunglyndi þegar notkun er hætt', med: { h: 'Erfitt að hætta', x: 'Þá tekur við tími með litlu testósteróni, þreytu og depurð. Sumir fá sjálfsvígshugsanir. Hjálparsími Rauða krossins er 1717.', r: ['bstme', 'bstgf'] } },
]
const lifrin: Ahrif = { id: 'lifur', n: 'Lifur', p: LIF, hl: -90, lif: ['lifur'], m: 'Gula, blóðfylltar blöðrur og æxli', med: { h: 'Töflurnar fara verst með lifrina', x: 'Gallið getur stíflast svo húðin gulnar. Sjaldnar myndast blóðfylltar blöðrur sem geta sprungið, eða æxli.', b: '187', r: ['bstgo', 'bstgf', 'bstme'] } }
const kyli: Ahrif = { id: 'kyli', n: 'Stungustaður', p: [1.3, -2.35, 0.4], hl: 80, sv: 'blettur', d: 9.5, m: 'Kýli og smit', med: { h: 'Bakteríur fara beint inn', x: 'Kýli getur myndast djúpt í vöðvanum. HIV og lifrarbólga B og C smitast með óhreinum nálum.', r: ['bstgf'] } }
const brad: Ahrif[] = [
  { id: 'hjarta', n: 'Brjóstverkur', p: HJ, hl: 90, lif: ['hjarta'], m: 'Hjartaáfall eða banvænn taktur', med: { h: 'Gerist líka hjá ungu fólki', x: 'Hjartaáföll og skyndidauði hafa orðið hjá fólki sem notar stera. Hringdu í 112 við brjóstverk, mæði eða yfirlið.', b: '355', r: ['bstgf', 'bstme'] } },
  { id: 'slag', n: 'Heilaslag', p: HOFUD, hl: 90, lif: ['heili'], m: 'Máttleysi öðrum megin', med: { h: 'Blóðtappi í heila', x: 'Blóðflögur loða meira saman og tappi getur myndast. Hringdu í 112 ef andlit sígur, handleggur lamast eða talið verður óskýrt.', b: '255', r: ['bstgf'] } },
  { id: 'lunga', n: 'Mæði', p: [-0.7, 4.3, 0.5], hl: -90, lif: ['lungu'], m: 'Blóðtappi í lunga', med: { h: 'Skyndileg mæði', x: 'Blóðtappi getur losnað og fest í lungunum. Skyndileg mæði og verkur við öndun þola enga bið.', r: ['bstgf'] } },
]
const tolur: Aukaverkun[] = [
  { id: 'sin', n: 'Slitin sin', p: OXL, lyf: 22, hopur: '88 vaxtarræktarmenn sem höfðu notað stera í að minnsta kosti tvö ár samtals. Hjá 54 sem notuðu þá aldrei var talan 6 af 100.', rh: ['stsin'], h: 'Rúmlega einn af hverjum fimm', x: 'Slit í sinum á efri hluta líkamans kom aðeins fyrir hjá þeim sem notuðu stera.', r: ['stsin'] },
  { id: 'testo', n: 'Of lítið testósterón', p: EISTU, lyf: 27, hopur: '33 karlar sem höfðu hætt á sterum, að meðaltali fyrir tveimur og hálfu ári. Hópurinn er lítill og talan óviss.', rh: ['sttesto'], h: 'Líkaminn var ekki búinn að jafna sig', x: 'Enginn í samanburðarhópnum var undir mörkunum. Þreyta og minni kynlöngun geta fylgt.', r: ['sttesto'] },
]
const skref: Skref[] = [
  { t: 'Ferðin', g: 'ferd' },
  { t: 'Viðtakinn', g: 'mark', lykill: [['#ffd24a', 'Testósterón'], ['#7ce0ff', 'RNA']], smatt: 'Raunveruleg bygging hormónahluta andrógenviðtaka úr mönnum með testósteróni. Hlutinn sem heldur um DNA og hjálparpróteinin eru teiknuð til skýringar.', st: [
    { n: AN, h: 'Viðtakinn bíður', x: 'Andrógenviðtakinn situr í umfryminu og gerir ekkert fyrr en hormón sest á hann.', b: '308', r: ['bstme', 'stbygg'] },
    { n: A, h: 'Kveikir á genum', x: 'Viðtakinn fer inn í kjarnann og sest á DNA. Fruman les fleiri gen og býr til meira prótein. Sterar gera þetta í öllum vefjum sem hafa viðtakann, ekki bara í vöðvum.', b: '308', r: ['bstme'] }] },
  { t: 'Vöðvinn', g: 'sena', sena: 'vodvi', lykill: [['#c9504a', 'Vöðvaþráður'], ['#ffb0a0', 'Vöðvatrefjar'], ['#7a4fd0', 'Kjarnar'], ['#d9d2c4', 'Sin']], smatt: 'Einfaldaður vöðvi með 19 þráðum. Í raunverulegum vöðva eru þeir þúsundir.', st: [
    { n: AN, h: 'Vöðvi, sin og bein', x: 'Vöðvinn er úr þráðum fullum af vöðvatrefjum. Sinin flytur kraftinn yfir í beinið.', b: '176, 190' },
    { n: A, h: 'Þræðirnir þykkna', x: 'Próteinmyndun eykst og fylgifrumur bæta kjörnum við þræðina. Í rannsókn stækkuðu vöðvar af testósteróni en mest hjá þeim sem æfðu líka.', b: '187', r: ['bstme', 'bhasin'] },
    { n: 'Slit', h: 'Sinin heldur ekki', x: 'Vöðvinn verður sterkari en sinin þolir. Slit í sinum og liðböndum eru algengustu stoðkerfisskaðar af sterum. Sinar gróa hægt.', b: '83', r: ['bstgf', 'stsin'] }] },
  { t: 'Hormónin', g: 'sena', sena: 'oxull', lykill: [['#7fb8ff', 'LH'], ['#8fe3a8', 'FSH'], ['#ffe07a', 'Eigið testósterón'], ['#ff9d3c', 'Sterar að utan']], smatt: 'Líffærin eru ekki í réttum stærðarhlutföllum. Eistað er opnað svo sáðpíplurnar sjáist.', st: [
    { n: AN, h: 'Kerfi sem stillir sig sjálft', x: 'Undirstúkan örvar heiladingul sem sendir LH og FSH til eistnanna. Testósterónið frá þeim dregur svo úr boðunum.', b: '541' },
    { n: A, h: 'Heilinn heldur að nóg sé til', x: 'Sterar hemja undirstúku og heiladingul á sama hátt. LH og FSH falla, eistun minnka og sáðfrumum fækkar.', b: '187, 541', r: ['bstme', 'bstgf'] },
    { n: 'Notkun hætt', h: 'Tómarúm', x: 'Sterarnir eru farnir en kerfið sefur enn. Oftast vaknar það aftur en hjá sumum var testósterónið enn of lágt árum síðar.', r: ['sttesto', 'bstgf'] }] },
  { t: 'Hjartað', g: 'sena', sena: 'hjartasneid', lykill: [['#c4534c', 'Hjartavöðvi'], ['#eee0cf', 'Örvefur'], ['#8e1420', 'Blóð']], smatt: 'Sneið þvert í gegnum sleglana. Þykktin er ýkt og hjartaritið er teiknað til skýringar.', st: [
    { n: AN, h: 'Vinstri slegill vinnur mest', x: 'Hann dælir blóði út um allan líkamann og hefur þykkasta vegginn.', b: '355' },
    { n: A, h: 'Veggurinn þykknar inn á við', x: 'Hjartað er líka vöðvi. Veggurinn þykknar og stífnar og fyllist verr af blóði á milli slaga.', r: ['bstgf', 'sthjarta'] },
    { n: LANGT, h: 'Ör sem trufla taktinn', x: 'Við krufningu hefur fundist örvefur í hjartavöðvanum. Takttruflanir geta orðið banvænar. Þykknunin sást enn nokkrum árum eftir að notkun var hætt.', r: ['bstgf'] }] },
  { t: 'Beinin', g: 'sena', sena: 'vaxtarlina', lykill: [['#5fb0ea', 'Vaxtarbrjósk'], ['#d9c8a2', 'Þétt bein'], ['#c98f35', 'Mergur']], smatt: 'Tvö bein úr jafngömlum unglingum, sýnd til skýringar. Munurinn á lengd er ýktur.', st: [
    { n: 'Í vexti', h: 'Bein lengist við vaxtarbrjóskið', x: 'Brjóskfrumur skipta sér í línu við enda beinsins. Bein tekur við af brjóskinu og það lengist.', b: '119' },
    { n: A, h: 'Vaxtarkippur sem endar of snemma', x: 'Fyrst getur vöxturinn orðið hraðari. Um leið breytist brjóskið hraðar í bein.', b: '120', r: ['bstgo'] },
    { n: 'Fullorðin', h: 'Beinið lokast fyrir fullt og allt', x: 'Þegar brjóskið er horfið lengist beinið aldrei aftur. Unglingur á sterum getur því orðið lægri en hann hefði orðið.', b: '119, 187', r: ['bstme', 'bstgo'] }] },
  { t: 'Líkaminn', g: 'likami' }, { t: 'Í tölum', g: 'tolur' }, { t: 'Bráð hætta', g: 'brad' },
]
const vara = (id: string, n: string, ferd: Stod[], langt: Ahrif[]): Vara => ({ id, n, ferd, ahrif, langt, brad, tolur, skref })

export const sterar: Efni = {
  id: 'sterar', n: 'Vefaukandi sterar', virkt: 'Sterar', flokkur: 'frammistada', lina: 'Testósterón og skyld efni', leit: 'anabólískir sterar testósterón nandrólón deca stanózólól dianabol trenbólón roids vaxtarrækt vöðvar', litur: '#ff9d3c', stadir: [AN, A, LANGT],
  vorur: [vara('sprauta', 'Sprautaðir sterar', sprauta, [...langtSam, kyli]), vara('toflur', 'Töflur', toflur, [...langtSam, lifrin])],
  mark: { skra: 'sterar', teg: 'kjarni', fylgd: true, skali: 0.86, y: 0.95, litir: ['#e0935a', '#7a3f1a', '#f6d6b8'], n: ['Andrógenviðtaki', [-1.35, 1.2, 0.5], -60], inn: ['#7ce0ff', 'RNA'], lyf: ['Testósterón', 60], inni: 'Kjarni frumunnar' },
  spurn: [
    { q: 'Hvers vegna minnka eistun hjá þeim sem notar stera?', o: ['Heiladingullinn hættir að senda LH og FSH', 'Blóðflæði til þeirra stöðvast alveg', 'Sterarnir setjast í þau', 'Þau breytast í vöðva'], x: 'Sterar hemja undirstúku og heiladingul með neikvæðri afturvirkni.', b: '541', r: ['bstme'] },
    { q: 'Hvar bíður andrógenviðtakinn eftir hormóninu?', o: ['Í umfryminu', 'Utan á frumuhimnunni', 'Í blóðinu', 'Í hvatberunum'], x: 'Hormónið fer í gegnum himnuna. Þegar það sest á viðtakann fer hann inn í kjarnann.', b: '308', r: ['bstme'] },
    { q: 'Hvers vegna geta sterar stöðvað vöxt unglinga?', o: ['Vaxtarbrjóskið breytist of snemma í bein', 'Beinin leysast upp', 'Vöðvarnir þrýsta á hrygginn', 'Líkaminn missir kalk'], x: 'Þegar vaxtarlínan hefur lokast lengist beinið ekki aftur.', b: '119', r: ['bstgo'] },
    { q: 'Hvers vegna fara stera-töflur verr með lifrina en testósterón í sprautu?', o: ['Þeim er breytt svo lifrin nái ekki að eyða þeim', 'Þær innihalda alkóhól', 'Þær leysast ekki upp', 'Þær fara aldrei út í blóðið'], x: 'Sama breyting og lætur þær þola lifrina gerir þær eitraðar fyrir hana.', r: ['bstgo'] },
    { q: 'Hvað gerist við HDL þegar fólk notar stera?', o: ['Það lækkar', 'Það hækkar', 'Það breytist í testósterón', 'Ekkert'], x: 'HDL flytur kólesteról burt úr vefjum. Minna HDL eykur hættu á æðakölkun.', b: '355', r: ['bstgf'] },
    { q: 'Hvað af þessu gengur ekki til baka hjá konum sem hætta á sterum?', o: ['Dýpri rödd', 'Feit húð', 'Bólur', 'Þreyta'], x: 'Barkakýlið hefur stækkað og það minnkar ekki aftur.', b: '542', r: ['bstme'] },
  ],
}
