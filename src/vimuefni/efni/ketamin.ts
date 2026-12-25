/** Ketamín sem vímuefni. Engir skammtar og engar notkunaraðferðir. */
import { hjarta, THVAG, type Ahrif, type Stod } from '../../lyfin/gogn'
import { AN, LANGT, VIMA, type Efni, type Vara } from '../gerd'

type P3 = [number, number, number]
const HOFUD: P3 = [0.1, 7.5, 0.4], HJ: P3 = [0.25, 3.8, 0.6], BLADRA: P3 = [0, -0.35, 0.5]

const ferd: Stod[] = [
  { id: 'nef', n: 'Nef', h: 'Um slímhúðina í blóðið', x: 'Duftið sest á slímhúðina í nefinu og efnið fer þar út í blóðið. Áhrifin vara þá í 45 til 90 mínútur.', r: ['bkegf'], vegur: 'nef', fra: 'virkt', til: 'virkt', lif: [] },
  { ...hjarta(), x: 'Efnið berst með blóðinu í öll líffæri.', b: '367' },
  { id: 'heili', n: 'Heili', h: 'Hratt inn í heilann', x: 'Ketamín leysist vel í fitu og kemst því auðveldlega úr blóðinu inn í heilann.', b: '245', r: ['bkegf'], vegur: 'heili', fra: 'virkt', til: 'virkt', lif: ['heili'] },
  { id: 'lifur', n: 'Lifur', h: 'Niðurbrotsefnið virkar líka', x: 'Lifrin breytir ketamíni í norketamín, sem hefur um þriðjung af svæfingarkraftinum. Það tekur rúma tvo tíma að helminga magnið.', b: '470', r: ['bkegf'], vegur: 'lifurslag', fra: 'virkt', til: 'ovirkt', hlut: 0.6, lif: ['lifur'] },
  { id: 'nyru', n: 'Þvagblaðra', h: 'Bíður í blöðrunni', x: 'Nýrun skila efninu út í þvagið. Þar liggur það við vegg blöðrunnar þangað til hún er tæmd.', b: '517', r: ['bkegf'], vegur: 'nyru', fra: 'ovirkt', til: 'ovirkt', lif: THVAG },
]
const ahrif: Ahrif[] = [
  { id: 'heili', n: 'Vitund', p: HOFUD, hl: 90, lif: ['heili'], m: 'Tengslin við líkamann rofna', an: { h: 'Heilinn setur skynjunina saman', x: 'Boð frá öllum líkamanum berast um stúkuna til heilabarkarins.', b: '250' }, med: { h: 'Úr tengslum við umhverfið', x: 'Fólk lýsir því að það svífi utan við líkama sinn. Eftir mikið magn getur það hvorki talað né brugðist við. Það er kallað K-hola og getur verið skelfilegt.', r: ['bkeme', 'bkegf'] } },
  { id: 'minni', n: 'Minni', p: [-0.27, 6.95, 0.3], hl: -90, lif: ['heili'], m: 'Nýjar minningar festast illa', med: { h: 'Erfitt að læra og muna', x: 'Ketamín truflar einbeitingu og minni strax í vímunni.', r: ['bkegf'] } },
  { id: 'verkur', n: 'Sársauki', p: [-1.2, 2.6, 0.3], hl: -90, sv: 'taugar', m: 'Finnur ekki sársauka', an: { h: 'Sársauki varar við', x: 'Verkir segja þér að eitthvað sé að skemmast.', b: '274' }, med: { h: 'Slasast án þess að vita af því', x: 'Sársaukaskynið dofnar fyrst. Svo dofna snerting, heyrn og sjón.', r: ['bkegf'] } },
  { id: 'jafnvaegi', n: 'Jafnvægi', p: [0.15, 6.35, 0.1], hl: 90, lif: ['heili'], m: 'Óstöðugleiki og svimi', med: { h: 'Líkaminn hlýðir ekki', x: 'Göngulagið verður óstöðugt, talið óskýrt og sumir kasta upp.', r: ['bkegf'] } },
  { id: 'hjarta', n: 'Hjarta', p: HJ, hl: 90, lif: ['hjarta'], m: 'Hraðari púls', an: { h: 'Rólegur taktur', x: 'Hjartað slær á eigin takti.', b: '359, 360' }, med: { h: 'Púls og þrýstingur hækka', x: 'Hækkunin er yfirleitt væg. Hraður hjartsláttur var algengasta einkennið hjá ketamínnotendum sem komu á bráðamóttöku.', r: ['bkegf'] } },
]
const langt: Ahrif[] = [
  { id: 'bladra', n: 'Þvagblaðra', p: BLADRA, hl: 90, lif: ['thvagbladra'], m: 'Sár og minni blaðra', med: { h: 'Verkir og blóð í þvagi', x: 'Þetta sést oft hjá þeim sem nota ketamín lengi. Tölurnar eru mjög misjafnar milli rannsókna. Blóð í þvagi eða verkir við þvaglát eru ástæða til að fara strax til læknis og segja frá ketamíninu.', b: '517', r: ['bkegf', 'bkeme'] } },
  { id: 'nyru', n: 'Nýru', p: [-0.75, 1.8, 0], hl: -90, lif: ['nyru', 'thvagleidarar'], m: 'Þvagið kemst ekki niður', med: { h: 'Nýrun þenjast út', x: 'Þvagleiðararnir geta þrengst. Þá safnast þvag fyrir ofan við og nýrun geta skemmst.', b: '516', r: ['bkegf'] } },
  { id: 'gall', n: 'Gallvegir og lifur', p: [-0.5, 2.9, 0.6], hl: -90, lif: ['lifur'], m: 'Miklir magaverkir', med: { h: 'Gallgangurinn víkkar', x: 'Gallgangurinn getur víkkað og lifrarpróf orðið óeðlileg. Þetta hefur lagast hjá fólki sem hætti.', r: ['bkegf', 'bkeme'] } },
  { id: 'heili', n: 'Minni', p: HOFUD, hl: 90, lif: ['heili'], m: 'Verra minni', med: { h: 'Minnið getur verið lengi að jafna sig', x: 'Fólk sem notar ketamín mikið man verr og sumt af því virðist sitja eftir þótt notkun minnki. Breytingar hafa líka sést á heilamyndum.', r: ['bkeme', 'bkegf'] } },
  { id: 'fikn', n: 'Fíkn', p: [0.12, 6.75, 0.1], hl: 90, lif: ['heili'], m: 'Þol og fíkn', med: { h: 'Sífellt meira þarf', x: 'Þol myndast og sumir missa stjórn á notkuninni. Fólk hefur lýst kvíða, skjálfta, svita og hjartslætti þegar það hættir.', r: ['bkeme', 'bkegf'] } },
]
const brad: Ahrif[] = [
  { id: 'medvitund', n: 'Meðvitundarleysi', p: HOFUD, hl: 90, lif: ['heili'], m: 'Vaknar ekki eða svarar ekki', med: { h: 'Efnið er svæfingalyf', x: 'Mikið magn getur valdið dái. Öndunin helst oftast en getur bælst. Hringdu í 112, leggðu manneskjuna á hliðina og ekki skilja hana eftir eina.', b: '248, 249', r: ['bkegf'] } },
  { id: 'slys', n: 'Slys', p: [-0.95, 2.6, 0.35], hl: -90, sv: 'blettur', blettur: 0.3, m: 'Fall, bruni eða önnur slys', med: { h: 'Enginn sársauki sem varar við', x: 'Manneskja sem finnur ekki til og stjórnar ekki hreyfingum sínum getur slasast alvarlega. Hringdu í 112 við meiðsli.', r: ['bkegf'] } },
  { id: 'aesingur', n: 'Æsingur', p: [0.05, 5.4, 0.5], hl: 90, sv: 'blettur', blettur: 0.3, m: 'Rugl, æsingur, heit húð', med: { h: 'Rólegur staður hjálpar', x: 'Minna ljós og minni hávaði geta dregið úr æsingi. Ef hann gengur ekki yfir getur líkaminn ofhitnað. Hringdu þá í 112.', r: ['bkegf'] } },
]
const vara: Vara = {
  id: 'ketamin', n: 'Ketamín', ferd, ahrif, langt, brad, tolur: [],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Viðtakinn', g: 'mark', lykill: [['#ffd24a', 'Ketamín'], ['#7ee0a0', 'Jónir']], smatt: 'Raunveruleg bygging NMDA-viðtaka úr mönnum með ketamíni, skorin í tvennt. Ferð jónanna er einfölduð.', st: [
      { n: AN, h: 'Göng fyrir jónir', x: 'NMDA-viðtakinn er jónagöng. Boðefnið glútamat opnar þau og jónir streyma inn í taugafrumuna. Þetta skiptir miklu fyrir nám og minni.', b: '237', r: ['bkeme'] },
      { n: VIMA, h: 'Tappi í göngunum', x: 'Ketamín sest inni í göngunum sjálfum, ekki þar sem glútamat situr. Göngin stíflast þótt boðefnið sé á sínum stað.', r: ['zhangket', 'bkeme'] }] },
    { t: 'Sambandið', g: 'sena', sena: 'samband', lykill: [['#ffe07a', 'Skynboð'], ['#a9b8ff', 'Ketamín'], ['#ff944d', 'Stúka']], smatt: 'Skýringarmynd. Heilinn er úr raunverulegu líkani en leiðir boðanna eru einfaldaðar.', st: [
      { n: AN, h: 'Líkaminn lætur vita af sér', x: 'Boð um snertingu, sársauka og stöðu líkamans fara upp í stúku. Hún sendir þau áfram til heilabarkarins.', b: '250, 254' },
      { n: VIMA, h: 'Heilinn missir sambandið', x: 'Boðin skila sér illa og svæði í heilaberkinum hætta að tala saman. Þá finnst fólki það ekki lengur vera í líkamanum. Á sjúkrahúsum er ketamín notað við svæfingu og þá er fylgst með öndun og hjarta allan tímann.', r: ['bkegf', 'bkeme'] }] },
    { t: 'Blaðran', g: 'sena', sena: 'bladran', lykill: [['#a9b8ff', 'Ketamín og niðurbrotsefni'], ['#e03a3a', 'Blóð og sár'], ['#f2f4ff', 'Bólgufrumur']], smatt: 'Skýringarmynd. Blaðran er skorin í tvennt og frumurnar eru ýktar að stærð.', st: [
      { n: 'Heilbrigð', h: 'Teygist og tæmist', x: 'Blaðran rúmar að meðaltali 700 til 800 ml. Þekjan að innan teygist þegar hún fyllist. Þvagþörfin kemur þegar 200 til 400 ml eru komnir.', b: '516–518' },
      { n: 'Bólga', h: 'Þekjan losnar af', x: 'Eftir endurtekna notkun geta komið sár í blöðruna og blóð í þvagið. Það verður sárt að pissa. Ekki er vitað nákvæmlega hvernig ketamín skemmir vegginn.', r: ['bkegf', 'bkeme'] },
      { n: 'Skroppin', h: 'Blaðran hættir að teygjast', x: 'Veggurinn þykknar og örvefur myndast. Blaðran rúmar þá stundum aðeins 20 til 200 ml. Fólk þarf sífellt að pissa og getur misst þvag.', r: ['bkegf'] }] },
    { t: 'Líkaminn', g: 'likami' }, { t: 'Bráð hætta', g: 'brad' },
  ],
}

export const ketamin: Efni = {
  id: 'ketamin', n: 'Ketamín', virkt: 'Ketamín', flokkur: 'skynjun', lina: 'Rofin tengsl og sködduð þvagblaðra', leit: 'k special k ketamin esketamín', litur: '#a9b8ff', stadir: [AN, VIMA, LANGT], vorur: [vara],
  mark: { skra: 'ketamin', teg: 'gong', skali: 0.58, y: -0.95, himna: 1.6, leki: 0.03, litir: ['#6fa8a0', '#28504c', '#c4e6e0'], n: ['NMDA-viðtaki', [2.1, 4.6, 0.3], 60], inn: ['#7ee0a0', 'Jónir'], lyf: ['Ketamín', 130], uti: 'Utan frumu', inni: 'Inni í taugafrumu' },
  spurn: [
    { q: 'Hvernig stöðvar ketamín NMDA-viðtakann?', o: ['Það stíflar göngin sjálf', 'Það sest í sæti glútamats', 'Það brýtur viðtakann niður', 'Það eyðir glútamati'], x: 'Göngin eru stífluð þótt glútamat sé á sínum stað.', r: ['zhangket', 'bkeme'] },
    { q: 'Hvaða líffæri skemmist oft hjá þeim sem nota ketamín lengi?', o: ['Þvagblaðran', 'Skjaldkirtillinn', 'Miltað', 'Brisið'], x: 'Sár myndast, veggurinn þykknar og blaðran minnkar.', r: ['bkegf'] },
    { q: 'Hve mikið rúmar heilbrigð þvagblaðra að meðaltali?', o: ['700 til 800 ml', '20 til 200 ml', '2 til 3 lítra', '50 ml'], x: 'Með mikla ketamínskemmd getur hún rúmað aðeins 20 til 200 ml.', b: '517', r: ['bkegf'] },
    { q: 'Hvaða hluti heilans sendir flest skynboð áfram til heilabarkarins?', o: ['Stúkan', 'Litli heili', 'Heiladingull', 'Hvelatengsl'], x: 'Stúkan er helsta tengistöð skynboða á leið til barkarins.', b: '250' },
    { q: 'Hvers vegna er slysahætta mikil í ketamínvímu?', o: ['Sársaukaskyn og jafnvægi dofna', 'Beinin verða stökk', 'Blóðið hættir að storkna', 'Vöðvarnir stækka'], x: 'Manneskjan finnur ekki að hún er að meiða sig.', r: ['bkegf'] },
  ],
}
