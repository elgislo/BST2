/** GHB og forverar þess. Engir skammtar og engar notkunaraðferðir. */
import { hjarta, THVAG, type Ahrif, type Stod } from '../../lyfin/gogn'
import { AN, LANGT, VIMA, type Efni, type Vara } from '../gerd'

type P3 = [number, number, number]
const HOFUD: P3 = [0.1, 7.5, 0.4], HJ: P3 = [0.25, 3.8, 0.6]

const ferd: Stod[] = [
  { id: 'magi', n: 'Magi', h: 'Drukkið sem vökvi', x: 'GHB er oftast leyst upp í vatni. Skyld efni, GBL og bútandíól, breytast í GHB inni í líkamanum og eru því jafn hættuleg.', r: ['bghgf', 'bghme'], vegur: 'magi', fra: 'virkt', til: 'virkt', lif: ['magi'] },
  { id: 'tharmar', n: 'Smáþarmar', h: 'Hratt út í blóðið', x: 'Áhrifin byrja eftir um 15 til 20 mínútur og eru mest eftir 30 til 60 mínútur.', b: '470', r: ['bghgf'], vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: ['skeifugorn', 'asgorn', 'dausgorn'] },
  { ...hjarta(), x: 'Efnið berst með blóðinu í öll líffæri.', b: '367' },
  { id: 'heili', n: 'Heili', h: 'Efni sem heilinn þekkir', x: 'Heilinn býr sjálfur til örlítið GHB úr boðefninu GABA. Í vímu er magnið margfalt meira en heilinn ræður við.', b: '245', r: ['bghgf', 'bghme'], vegur: 'heili', fra: 'virkt', til: 'virkt', lif: ['heili'] },
  { id: 'lifur', n: 'Lifur', h: 'Hverfur á stuttum tíma', x: 'Helmingurinn er horfinn eftir 20 til 53 mínútur. Efnið verður að súkkínati, sem frumur brenna í krebshringnum.', b: '488', r: ['bghgf'], vegur: 'lifurslag', fra: 'virkt', til: 'ovirkt', hlut: 0.85, lif: ['lifur'] },
  { id: 'nyru', n: 'Út aftur', h: 'Lítið kemst í þvagið', x: 'Minna en 5% fara óbreytt út með þvagi. Efnið finnst þar yfirleitt aðeins í um 12 tíma.', r: ['bghgf'], vegur: 'nyru', fra: 'ovirkt', til: 'ovirkt', lif: THVAG },
]
const ahrif: Ahrif[] = [
  { id: 'heili', n: 'Heili', p: HOFUD, hl: 90, lif: ['heili'], m: 'Slökun, svo syfja og dá', an: { h: 'GABA heldur aftur af heilanum', x: 'GABA er eitt helsta hamlandi boðefni heilans.', b: '234' }, med: { h: 'Líkist áfengi í fyrstu', x: 'Fyrst koma vellíðan og minni hömlur. Svo koma syfja, óskýrt tal og svimi. Aðeins meira efni getur valdið meðvitundarleysi.', r: ['bghme', 'bghgf'] } },
  { id: 'minni', n: 'Minni', p: [-0.27, 6.95, 0.3], hl: -90, lif: ['heili'], m: 'Man ekki hvað gerðist', med: { h: 'Tíminn hverfur', x: 'Fólk getur verið vakandi en munað ekkert eftir á.', r: ['bghgf', 'bghme'] } },
  { id: 'ondun', n: 'Öndun', p: [-0.7, 4.3, 0.5], hl: -90, lif: ['lungu'], m: 'Hægari öndun', an: { h: 'Heilastofninn stjórnar', x: 'Öndunarstöðin í mænukylfunni heldur taktinum.', b: '446, 447' }, med: { h: 'Andar hægar og grynnra', x: 'GHB bælir öndunina. Það er helsta dánarorsökin.', r: ['bghgf'] } },
  { id: 'hjarta', n: 'Hjarta', p: HJ, hl: 90, lif: ['hjarta'], m: 'Hægur púls og lágur þrýstingur', an: { h: 'Rólegur taktur', x: 'Hjartað slær á eigin takti.', b: '359, 360' }, med: { h: 'Hægist á öllu', x: 'Púls og blóðþrýstingur lækka og líkaminn kólnar.', r: ['bghgf'] } },
  { id: 'magi', n: 'Magi', p: [0.45, 2.6, 0.6], hl: 90, lif: ['magi'], m: 'Uppköst', med: { h: 'Hættulegt með syfjunni', x: 'Ógleði og uppköst eru algeng. Hjá manneskju sem sefur fast getur æla farið ofan í lungu.', r: ['bghgf', 'bghme'] } },
]
const langt: Ahrif[] = [
  { id: 'fikn', n: 'Fíkn', p: HOFUD, hl: 90, lif: ['heili'], m: 'Þol og fíkn', med: { h: 'Heilinn lagar sig að efninu', x: 'Við tíða notkun þarf sífellt meira. Þeir sem eru orðnir háðir nota efnið oft á 2 til 4 tíma fresti, líka á nóttunni.', r: ['bghgf'] } },
  { id: 'frahvorf', n: 'Fráhvörf', p: [-0.27, 6.95, 0.3], hl: -90, lif: ['heili'], m: 'Skjálfti, ofskynjanir, krampar', med: { h: 'Geta verið lífshættuleg', x: 'Þau líkjast fráhvörfum af áfengi. Sá sem notar GHB daglega ætti ekki að hætta snögglega án læknishjálpar.', r: ['bghgf'] } },
  { id: 'hjarta', n: 'Hjarta', p: HJ, hl: 90, lif: ['hjarta'], m: 'Hraður púls í fráhvörfum', med: { h: 'Allt snýst við', x: 'Í fráhvörfum hækka púls og blóðþrýstingur í stað þess að lækka.', r: ['bghgf'] } },
]
const brad: Ahrif[] = [
  { id: 'da', n: 'Meðvitundarleysi', p: HOFUD, hl: 90, lif: ['heili'], m: 'Vaknar ekki', med: { h: 'Ekki láta neinn sofa þetta úr sér', x: 'Öndunin getur stöðvast á meðan manneskjan sefur. Hringdu í 112, leggðu hana á hliðina og fylgstu með önduninni þangað til hjálp kemur. Naloxón vinnur ekki á GHB.', r: ['bghgf'] } },
  { id: 'aela', n: 'Kafnar í ælu', p: [0.05, 5.5, 0.35], hl: -90, sv: 'blettur', blettur: 0.25, m: 'Ælir án þess að vakna', med: { h: 'Öndunarvegurinn lokast', x: 'Mænukylfan stýrir hósta og kyngingu. Þegar hún er bæld getur æla farið ofan í lungu. Þess vegna þarf manneskjan að liggja á hliðinni.', b: '248, 249', r: ['bghgf'] } },
  { id: 'byrlun', n: 'Byrlun', p: [0.45, 2.6, 0.6], hl: 90, lif: ['magi'], m: 'Grunur um byrlun', med: { h: 'Farðu strax á bráðamóttöku', x: 'Efnið hverfur úr líkamanum á nokkrum tímum og því skiptir hver klukkustund máli. Hringdu í 112 ef manneskjan er sljó. Byrlun er aldrei þeim að kenna sem fyrir henni verður.', r: ['bghgf'] } },
]
const vara: Vara = {
  id: 'ghb', n: 'GHB', ferd, ahrif, langt, brad, tolur: [],
  skref: [
    { t: 'Glasið', g: 'sena', sena: 'glasid', lykill: [['#5fd6e8', 'GHB'], ['#c79bff', 'Áfengi']], smatt: 'Skýringarmynd. Fjöldi sameinda sýnir mun á milli glasa en ekki mælt magn.', st: [
      { n: 'Útlitið', h: 'Tært eins og vatn', x: 'GHB í vatni er glært og lyktarlaust og bragðið er mjög dauft. Það sést því ekki hvort eða hve mikið er í glasinu.', r: ['bghme'] },
      { n: 'Styrkurinn', h: 'Stutt á milli vímu og dás', x: 'Styrkurinn í flösku er óþekktur. Lítil viðbót getur skilið á milli vellíðunar og meðvitundarleysis.', r: ['bghgf', 'bghme'] },
      { n: 'Með áfengi', h: 'Tvö efni sem svæfa', x: 'Áfengi og GHB bæla bæði heilann. Magn sem hefði annars valdið syfju getur þá stöðvað öndun.', r: ['bghme', 'bghgf'] }] },
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Viðtakinn', g: 'mark', lykill: [['#ffd24a', 'GHB'], ['#7fd0ff', 'cAMP']], smatt: 'Raunveruleg bygging GABA-B-viðtaka úr mönnum með G-próteini, skorin í tvennt. Engin mæling er til af honum með GHB. Lyfið baklófen, sem hefur sömu kolefniskeðju, sat í vasanum og GHB er sett á sama stað.', st: [
      { n: AN, h: 'Bremsa heilans', x: 'Boðefnið GABA sest á þennan viðtaka og fruman róast. Viðtakinn er úr tveimur próteinum sem vinna saman.', b: '234', r: ['shengabb'] },
      { n: VIMA, h: 'Bremsunni haldið niðri', x: 'GHB líkist GABA. Þegar mikið er af því kveikir það á viðtakanum og fruman sendir færri boð. Mýs sem vantar þennan viðtaka róast ekki af GHB.', r: ['bghme', 'bghgf'] }] },
    { t: 'Öndunin', g: 'sena', sena: 'ondunGhb', lykill: [['#5fd6e8', 'GHB'], ['#fff0a0', 'Taugaboð'], ['#b7c0d8', 'Koltvísýringur']], smatt: 'Öndunartíðnin í vímu og ofskömmtun er sýnd til skýringar.', st: [
      { n: AN, h: 'Heilastofninn man eftir að anda', x: 'Öndunarstöðin sendir boð niður þindartaugina. Þindin dregst saman og lungun fyllast.', b: '438, 446, 447' },
      { n: VIMA, h: 'Boðin verða færri', x: 'GHB bælir heilann og öndunin hægist. Manneskjan sefur og finnur ekki fyrir því.', r: ['bghgf'] },
      { n: 'Ofskömmtun', h: 'Öndunin stöðvast', x: 'Öndunarstopp er helsta dánarorsök af GHB. Með hjálp jafna flestir sig á 6 til 8 tímum. Án hjálpar getur súrefnið klárast á nokkrum mínútum.', r: ['bghgf'] }] },
    { t: 'Sólarhringurinn', g: 'sena', sena: 'solarhringur', lykill: [['#4a5fd0', 'Bældur heili'], ['#ffd98a', 'Vakandi'], ['#ff3a3a', 'Ofvirkur']], smatt: 'Skýringarmynd. Hæð súlnanna sýnir virkni heilans gróflega yfir einn sólarhring.', st: [
      { n: AN, h: 'Vaka á daginn, svefn á nóttunni', x: 'Dreif í heilastofni heldur okkur vakandi. Á nóttunni dregur úr virkni hennar og við sofnum.', b: '250' },
      { n: 'Dagleg notkun', h: 'Lífið snýst um næsta sopa', x: 'Áhrifin endast stutt. Fólk sem er háð efninu notar það á 2 til 4 tíma fresti, allan sólarhringinn.', r: ['bghgf'] },
      { n: 'Fráhvörf', h: 'Bremsan er farin', x: 'Fráhvörf byrja 1 til 6 tímum eftir síðustu notkun. Þá koma skjálfti, æsingur, ofskynjanir og stundum krampar. Þetta þarf að meðhöndla á sjúkrahúsi.', r: ['bghgf'] }] },
    { t: 'Líkaminn', g: 'likami' }, { t: 'Bráð hætta', g: 'brad' },
  ],
}

export const ghb: Efni = {
  id: 'ghb', n: 'GHB', virkt: 'GHB', flokkur: 'roandi', lina: 'Smjörsýra, GBL og bútandíól', leit: 'smjörsýra gbl bútandíól byrlun gammahýdroxýbútýrat', litur: '#5fd6e8', stadir: [AN, VIMA, LANGT], vorur: [vara],
  mark: { skra: 'ghb', teg: 'orvi', deyfir: true, skali: 0.6, y: -0.35, himna: 1.6, litir: ['#d08a9a', '#6e3446', '#f0ccd4'], n: ['GABA-B-viðtaki', [1.5, 2.6, 0.3], 60], inn: ['#7fd0ff', 'cAMP'], lyf: ['GHB', -120], uti: 'Utan frumu', inni: 'Inni í taugafrumu' },
  spurn: [
    { q: 'Á hvaða viðtaka verkar GHB aðallega þegar fólk er í vímu af því?', o: ['GABA-B', '5-HT2A', 'μ-ópíóíðviðtaka', 'Nikótínviðtaka'], x: 'Tilraunamýs sem vantaði GABA-B-viðtakann róuðust ekki af GHB.', r: ['bghme'] },
    { q: 'Hver er helsta dánarorsök af GHB?', o: ['Öndunin stöðvast', 'Nýrun bila', 'Hjartalokur eyðast', 'Blóðsykur hækkar'], x: 'Efnið bælir öndunina á meðan manneskjan sefur.', r: ['bghgf'] },
    { q: 'Hvers vegna er sérlega hættulegt að blanda GHB og áfengi?', o: ['Bæði bæla heilann og öndunina', 'Áfengi breytir GHB í kókaín', 'Þau valda beinbrotum', 'Blandan sest í fituvef'], x: 'Áhrifin leggjast saman og fólk getur misst meðvitund og hætt að anda.', r: ['bghme'] },
    { q: 'Hvenær byrja fráhvörf hjá þeim sem er háður GHB?', o: ['1 til 6 tímum eftir síðustu notkun', 'Eftir eina viku', 'Eftir mánuð', 'Aldrei'], x: 'Efnið hverfur hratt úr líkamanum og því koma fráhvörfin fljótt.', r: ['bghgf'] },
    { q: 'Úr hvaða boðefni býr heilinn sjálfur til örlítið GHB?', o: ['GABA', 'Dópamíni', 'Asetýlkólíni', 'Serótóníni'], x: 'GHB er bæði forveri og niðurbrotsefni GABA.', r: ['bghgf'] },
  ],
}
