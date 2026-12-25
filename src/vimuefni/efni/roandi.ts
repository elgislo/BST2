/** Róandi töflur utan læknismeðferðar: benzódíazepín og svefnlyf. Engir skammtar og engar notkunaraðferðir. */
import { hjarta, munnur, SMA, THVAG, type Ahrif, type Stod } from '../../lyfin/gogn'
import { AN, LANGT, VIMA, type Efni, type Vara } from '../gerd'

type P3 = [number, number, number]
const HOFUD: P3 = [0.1, 7.5, 0.4], MINNI: P3 = [-0.27, 6.95, 0.3]

const ferd: Stod[] = [
  munnur('Taflan er gleypt', 'Tafla sem er keypt á netinu eða af öðrum getur innihaldið allt annað en stendur á henni.', ['rotolur', 'rohonnud']),
  { id: 'tharmar', n: 'Smáþarmar', h: 'Fer hratt út í blóðið', x: 'Magnið í blóðinu er oft mest eftir um klukkustund. Sum lyfin í flokknum eru hægari.', b: '470', r: ['brora'], vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
  { ...hjarta(), x: 'Efnið berst með blóðinu í öll líffæri.', b: '367' },
  { id: 'heili', n: 'Heili', h: 'Fituleysanlegt og kemst hratt inn', x: 'Efnin leysast vel í fitu og komast þess vegna auðveldlega inn í heilann.', b: '245', r: ['brogfb'], vegur: 'heili', fra: 'virkt', til: 'virkt', lif: ['heili'] },
  { id: 'lifur', n: 'Lifur', h: 'Niðurbrotsefnið virkar líka', x: 'Lifrin breytir mörgum þessara efna í önnur sem eru líka róandi. Díazepam verður til dæmis að nordíazepami, sem helmingast á um 60 klukkustundum.', b: '488', r: ['brora', 'brogfb'], vegur: 'lifurslag', fra: 'virkt', til: 'virkt', lif: ['lifur'] },
  { id: 'nyru', n: 'Út aftur', h: 'Fer út með þvagi', x: 'Að lokum tengir lifrin efnin við sykrung og nýrun losa þau út. Það getur tekið marga daga.', r: ['brora'], vegur: 'nyru', fra: 'ovirkt', til: 'ovirkt', lif: THVAG },
]
const ahrif: Ahrif[] = [
  { id: 'heili', n: 'Heili', p: HOFUD, hl: 90, lif: ['heili'], m: 'Ró, syfja og rugl', an: { h: 'GABA heldur aftur af heilanum', x: 'GABA er eitt helsta hamlandi boðefni heilans.', b: '234' }, med: { h: 'Allt verður fjarlægt', x: 'Kvíðinn dofnar og fólk verður syfjað og ringlað. Sumir verða þvert á móti æstir og árásargjarnir.', r: ['brora', 'brome'] } },
  { id: 'minni', n: 'Minni', p: MINNI, hl: -90, lif: ['heili'], m: 'Gloppur í minninu', med: { h: 'Atburðirnir vistast ekki', x: 'Fólk getur gengið um, talað og tekið ákvarðanir en munað ekkert daginn eftir.', r: ['brora', 'brogg'] } },
  { id: 'jafnvaegi', n: 'Jafnvægi', p: [0.05, 6.6, -0.1], hl: 90, lif: ['heili'], m: 'Óstöðugar hreyfingar', an: { h: 'Litli heilinn samhæfir hreyfingar', x: 'Hann ber saman það sem við ætlum að gera og það sem gerist. Hann sér líka um jafnvægið.', b: '251, 259' }, med: { h: 'Hættulegt í umferðinni', x: 'Viðbrögðin verða hægari og hreyfingarnar ónákvæmar. Aksturshæfnin versnar mikið.', r: ['brora', 'brogg'] } },
  { id: 'vodvar', n: 'Vöðvar', p: [-1.5, 2.9, 0.3], hl: -90, sv: 'blettur', d: 9, m: 'Vöðvar slakna', med: { h: 'Slaknar á öllu', x: 'Efnin auka hömlun í mænunni og vöðvarnir slakna. Í ofskömmtun getur slappur vefur í koki þrengt að öndunarveginum.', r: ['brora'] } },
]
const langt: Ahrif[] = [
  { id: 'thol', n: 'Þol', p: HOFUD, hl: 90, lif: ['heili'], m: 'Þarf sífellt meira', med: { h: 'Heilinn svarar verr', x: 'Við tíða notkun dregur úr svari viðtakanna. Þá virkar sama tafla minna, og áfengi og önnur róandi efni líka.', r: ['brogf'] } },
  { id: 'frahvorf', n: 'Fráhvörf', p: MINNI, hl: -90, lif: ['heili'], m: 'Kvíði, skjálfti, stundum krampar', med: { h: 'Geta komið seint', x: 'Fráhvörf geta byrjað fljótt af stuttvirkum efnum en ekki fyrr en eftir allt að þrjár vikur af langvirkum. Það þarf að minnka hægt með lækni.', r: ['brora', 'brome'] } },
  { id: 'rugl', n: 'Sljóleiki', p: [0.05, 6.6, -0.1], hl: 90, lif: ['heili'], m: 'Þoka sem safnast upp', med: { h: 'Læðist aftan að fólki', x: 'Langvirk efni safnast upp dag frá degi. Hjá eldra fólki getur það litið út eins og heilabilun.', r: ['brora'] } },
]
const brad: Ahrif[] = [
  { id: 'ondun', n: 'Öndun', p: [-0.7, 4.3, 0.5], hl: -90, lif: ['lungu'], m: 'Andar hægt eða hrýtur þungt', med: { h: 'Blandan stöðvar öndunina', x: 'Flest dauðsföll verða þegar töflum er blandað við áfengi, ópíóíða eða önnur róandi efni. Hringdu í 112, leggðu manneskjuna á hliðina og fylgstu með önduninni.', b: '446, 447', r: ['brogf', 'brora'] } },
  { id: 'da', n: 'Meðvitundarleysi', p: HOFUD, hl: 90, lif: ['heili'], m: 'Vaknar ekki', med: { h: 'Taflan gæti hafa verið fentanýl', x: 'Það sést ekki á töflunni. Naloxón getur hjálpað ef ópíóíði var í henni. Það vinnur ekki á róandi lyfinu sjálfu.', r: ['rotolur', 'bopgf'] } },
  { id: 'krampi', n: 'Krampaflog', p: MINNI, hl: -90, lif: ['heili'], sv: 'flogur', m: 'Krampi eftir að notkun er hætt', med: { h: 'Fráhvörf sem þarf að meðhöndla', x: 'Sá sem hefur notað mikið og lengi og hættir snögglega getur fengið krampa og óráð. Það er meðhöndlað á sjúkrahúsi.', r: ['brome', 'brogf'] } },
]
const vara: Vara = {
  id: 'roandi', n: 'Róandi töflur', ferd, ahrif, langt, brad, tolur: [],
  skref: [
    { t: 'Taflan', g: 'sena', sena: 'taflan', lykill: [['#8fb4ff', 'Lyfið sem stendur á'], ['#c79bff', 'Óþekkt róandi efni'], ['#ff5a4a', 'Fentanýl']], smatt: 'Skýringarmynd af þremur töflum. Þær eru ekki eftirmynd af neinu lyfi og sýna ekki hve algengar falsaðar töflur eru.', st: [
      { n: 'Að utan', h: 'Þær líta allar eins út', x: 'Falsaðar töflur eru pressaðar þannig að þær líkist lyfjum úr apóteki. Hvorki litur, stimpill né umbúðir segja hvað er í þeim.', r: ['rofolsun', 'rotolur'] },
      { n: 'Að innan', h: 'Innihaldið er allt annað', x: 'Sumar innihalda róandi efni sem hafa aldrei verið samþykkt sem lyf. Aðrar innihalda fentanýl. Í bandarískri rannsókn var ólöglegt fentanýl eina efnið sem olli 41 af hverjum 100 dauðsföllum þar sem falsaðar töflur komu við sögu.', r: ['rohonnud', 'rotolur'] }] },
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Viðtakinn', g: 'mark', lykill: [['#6fe08a', 'Klóríð'], ['#ff8ad0', 'GABA'], ['#ffd24a', 'Róandi efni']], smatt: 'Raunveruleg bygging GABA-A-viðtaka úr mönnum með díazepami, skorin í tvennt.', st: [
      { n: AN, h: 'GABA opnar klóríðgöng', x: 'Þegar GABA sest á viðtakann opnast göng í miðjunni. Klóríð streymir inn og fruman róast.', b: '234', r: ['diabygg'] },
      { n: VIMA, h: 'Göngin opnast oftar', x: 'Efnið sest á annan stað en GABA og lætur göngin opnast oftar. Svefnlyf eins og zolpídem setjast á sama stað.', b: '234', r: ['brogfb', 'brora', 'diabygg'] }] },
    { t: 'Minnið', g: 'sena', sena: 'minnidRo', lykill: [['#ffe07a', 'Minningar'], ['#8fb4ff', 'Róandi efni'], ['#3fd8c0', 'Dreki']], smatt: 'Einfölduð leið minninga um drekann.', st: [
      { n: AN, h: 'Drekinn festir minningar', x: 'Það sem við upplifum fer um drekann áður en það festist í heilaberkinum.', b: '253' },
      { n: VIMA, h: 'Vakandi en ekkert vistast', x: 'Efnin hindra að nýjar minningar festist. Þess vegna hafa þau verið notuð við byrlun. Byrlun er aldrei þeim að kenna sem fyrir henni verður.', r: ['brora', 'brome'] }] },
    { t: 'Dagarnir', g: 'sena', sena: 'dagatal', lykill: [['#a9b6d6', 'Tafla tekin'], ['#5b78c8', 'Lítið í blóði'], ['#ff5f6a', 'Mikið í blóði']], smatt: 'Reiknað út frá 60 klukkustunda helmingunartíma, eins og hjá nordíazepami. Sum efni í flokknum hverfa mun hraðar.', st: [
      { n: 'Ein tafla', h: 'Situr eftir í marga daga', x: 'Efnið helmingast á um tveimur og hálfum sólarhring. Áhrifin dofna fyrr en efnið er enn í líkamanum.', r: ['brora', 'brogfb'] },
      { n: 'Daglega', h: 'Magnið hleðst upp', x: 'Næsta tafla kemur áður en sú fyrri er farin. Á um tveimur vikum getur magnið orðið um fjórfalt meira en eftir fyrstu töfluna.', r: ['brora'] },
      { n: 'Hætt', h: 'Sígur hægt niður', x: 'Eftir langvirkt efni tekur um tvær vikur að hreinsast. Þess vegna geta fráhvörfin komið löngu eftir að síðasta taflan var tekin.', r: ['brora'] }] },
    { t: 'Öndunin', g: 'sena', sena: 'ondunRo', lykill: [['#8fb4ff', 'Róandi efni'], ['#fff0a0', 'Taugaboð'], ['#b7c0d8', 'Koltvísýringur']], smatt: 'Öndunartíðnin með öðrum efnum er sýnd til skýringar.', st: [
      { n: AN, h: 'Heilastofninn man eftir að anda', x: 'Öndunarstöðin sendir boð niður þindartaugina. Róandi töflur einar og sér, teknar um munn, stöðva þau boð sjaldan.', b: '438, 446, 447', r: ['brogf', 'brora'] },
      { n: 'Með áfengi', h: 'Áhrifin margfaldast', x: 'Áfengi og róandi töflur bæla heilann bæði í einu. Saman geta þau bælt öndunina svo mikið að fólk deyr.', r: ['brora', 'brome'] },
      { n: 'Með ópíóíðum', h: 'Hættulegasta blandan', x: 'Ópíóíðar bæla sjálfa öndunarstöðina. Fólk sem fékk bæði lyfin var oftar lagt inn vegna ofskömmtunar en fólk sem fékk aðeins ópíóíða.', r: ['benzopi', 'brome'] }] },
    { t: 'Fráhvörfin', g: 'sena', sena: 'bremsan', lykill: [['#6fe08a', 'GABA-viðtakar'], ['#8fb4ff', 'Róandi efni'], ['#ffe07a', 'Virk taugafruma']], smatt: 'Einfölduð mynd með fáum frumum. Heilaritið er teiknað eftir virkninni á skjánum en er ekki úr sjúklingi.', st: [
      { n: AN, h: 'Bremsa og bensín í jafnvægi', x: 'Taugafrumurnar senda boð hver á sínum tíma. GABA passar að of margar kvikni ekki í einu.', b: '234, 258' },
      { n: 'Dagleg notkun', h: 'Heilinn tekur bremsurnar niður', x: 'Heilinn lagar sig að stöðugri ró. GABA-viðtökum fækkar og þeir svara verr.', r: ['brogf'] },
      { n: 'Hætt snögglega', h: 'Ekkert heldur aftur af heilanum', x: 'Efnið er farið en bremsurnar eru enn veikar. Þá koma kvíði, svefnleysi og skjálfti og í verstu tilvikum óráð og krampar.', r: ['brome', 'brogf', 'brora'] }] },
    { t: 'Líkaminn', g: 'likami' }, { t: 'Bráð hætta', g: 'brad' },
  ],
}

export const roandi: Efni = {
  id: 'roandi', n: 'Róandi töflur', virkt: 'Róandi efni', flokkur: 'roandi', lina: 'Benzó og svefntöflur án læknis', leit: 'benzódíazepín benzó xanax alprazólam díazepam valium rivotril klónazepam rohypnol flúnítrazepam zolpídem zópíklón imovane stilnoct svefnlyf spjöld', litur: '#8fb4ff', stadir: [AN, VIMA, LANGT], vorur: [vara],
  mark: { skra: 'diazepam', teg: 'klorid', skali: 0.86, y: -1.15, himna: 1.35, litir: ['#9a8fd6', '#41377f', '#c4bce8'], n: ['GABA-A-viðtaki', [1.5, 1.7, 0.3], 60], inn: ['#6fe08a', 'Klóríð'], ut: ['#ff8ad0', 'GABA'], lyf: ['Róandi efni', -45], uti: 'Utan frumu', inni: 'Inni í taugafrumu' },
  spurn: [
    { q: 'Hvað gerir benzódíazepín við GABA-A-viðtakann?', o: ['Göngin opnast oftar þegar GABA sest á hann', 'Það lokar göngunum', 'Það eyðir GABA', 'Það opnar göng fyrir natríum'], x: 'Efnið sest á annan stað en GABA. Án GABA gerir það lítið við göngin.', b: '234', r: ['brogfb'] },
    { q: 'Hvenær eru róandi töflur líklegastar til að stöðva öndun?', o: ['Þegar þeim er blandað við áfengi eða ópíóíða', 'Þegar þær eru teknar með mat', 'Þegar fólk drekkur kaffi með þeim', 'Þegar fólk er nývaknað'], x: 'Töflurnar einar valda sjaldan lífshættulegri öndunarbælingu. Blandan gerir það.', r: ['brogf', 'brora'] },
    { q: 'Hvers vegna safnast díazepam upp við daglega notkun?', o: ['Virkt niðurbrotsefni helmingast á um 60 klukkustundum', 'Það sest í beinin', 'Nýrun hætta að starfa', 'Það breytist í áfengi'], x: 'Næsta tafla kemur áður en sú fyrri er farin úr líkamanum.', r: ['brora'] },
    { q: 'Hvers vegna er hættulegt að hætta snögglega eftir mikla og langa notkun?', o: ['Hamlandi kerfið er veikt og fólk getur fengið krampa', 'Blóðsykurinn hrynur', 'Lifrin hættir að starfa', 'Hjartalokurnar lokast'], x: 'GABA-viðtakarnir hafa lagað sig að efninu og ná ekki að halda aftur af taugafrumunum.', r: ['brogf', 'brome'] },
    { q: 'Hvernig sést hvort tafla sem er keypt utan apóteks er ekta?', o: ['Það er ekki hægt að sjá það', 'Á litnum', 'Á stimplinum', 'Á bragðinu'], x: 'Falsaðar töflur eru gerðar til að líta eins út. Sumar innihalda fentanýl.', r: ['rotolur', 'rofolsun'] },
  ],
}
