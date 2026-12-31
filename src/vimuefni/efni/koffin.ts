/** Koffín í kaffi, orkudrykkjum og hreinu formi. Engir skammtar og ekkert magn í vörum. */
import { hjarta, SMA, THVAG, type Ahrif, type Stod } from '../../lyfin/gogn'
import type { Efni, Skref, Vara } from '../gerd'

type P3 = [number, number, number]
const HOFUD: P3 = [0.1, 7.5, 0.4], HJ: P3 = [0.25, 3.8, 0.6], MAGI: P3 = [0.45, 2.6, 0.6]
const AN = 'Án koffíns', NU = 'Koffín í blóði', LANGT = 'Dagleg notkun'

/* ---------- Ferðin ---------- */
const munnur = (h: string, x: string): Stod => ({ id: 'munnur', n: 'Munnur', h, x, b: '462', r: ['bkofme'], vegur: 'munnur', fra: 'virkt', til: 'virkt', lif: ['tunga', 'velinda'] })
const FERD: Stod[] = [
  { id: 'tharmar', n: 'Smáþarmar', h: 'Nær allt kemst í blóðið', x: 'Koffín byrjar að sogast upp í maganum en mest fer í gegn í smáþörmunum. Á 30 til 60 mínútum er nær allt komið út í blóðið.', b: '470', r: ['bkofme'], vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
  { ...hjarta(), x: 'Koffín berst með blóðinu í öll líffæri.' },
  { id: 'heili', n: 'Heili', h: 'Sest þar sem adenósín á að vera', x: 'Koffín líkist adenósíni, efni sem safnast upp í heilanum á meðan við vökum. Það kemst auðveldlega inn í heilann.', b: '245', r: ['bkofme'], vegur: 'heili', fra: 'virkt', til: 'virkt', lif: ['heili'] },
  { id: 'lifur', n: 'Lifur', h: 'Helmingurinn horfinn á um fjórum tímum', x: 'Lifrin brýtur koffín niður, mest með ensíminu CYP1A2. Reykingar flýta niðurbrotinu um allt að helming. Á meðgöngu og í skorpulifur hægist á því.', b: '488', r: ['bkofgf', 'bkofme'], vegur: 'lifurslag', fra: 'virkt', til: 'ovirkt', hlut: 0.85, lif: ['lifur'] },
  { id: 'nyru', n: 'Út aftur', h: 'Nær ekkert fer óbreytt út', x: 'Aðeins 1 til 2% fara óbreytt út. Hitt fer út sem niðurbrotsefni, mest með þvagi. Mest af koffíni dagsins hverfur á meðan við sofum.', r: ['bkofme'], vegur: 'nyru', fra: 'ovirkt', til: 'ovirkt', lif: THVAG },
]

/* ---------- Skref ---------- */
const VIDTAKI: Skref = { t: 'Viðtakinn', g: 'mark', lykill: [['#8fd0ff', 'Adenósín'], ['#ffd84a', 'Koffín']], smatt: 'Raunveruleg bygging A2A-viðtaka úr mönnum með koffíni, skorin í tvennt.', st: [
  { n: AN, h: 'Adenósín segir heilanum að hvíla sig', x: 'Adenósín myndast úr ATP sem frumurnar losa. Því lengur sem við vökum því meira er af því. Það sest á A1- og A2A-viðtaka og dregur úr virkni heilans.', r: ['bkofme'] },
  { n: NU, h: 'Koffín lokar sætinu', x: 'Koffín sest í sætið án þess að kveikja á viðtakanum. Adenósín kemst ekki að og þreytan finnst minna. Við það magn sem er í fáeinum bollum eru þetta einu áhrifin sem skipta máli. Önnur áhrif koma ekki fram fyrr en við eitrun.', r: ['bkofme', 'bkofrd'] },
  { n: LANGT, h: 'Dópamín fær að vinna', x: 'A2A-viðtakar sitja þétt við dópamínviðtaka í rákakjarnanum. Þegar adenósín er í sætinu svara dópamínviðtakarnir verr. Koffín léttir á þeirri hömlun. Áhrifin eru miklu vægari en af amfetamíni eða kókaíni, sem auka sjálft dópamínið.', r: ['bkofme'] }] }
const LOK: Skref[] = [{ t: 'Líkaminn', g: 'likami' }, { t: 'Bráð hætta', g: 'brad' }]

/* ---------- Líkaminn ---------- */
const HEILI: Ahrif = { id: 'heili', n: 'Heili', p: HOFUD, hl: 90, lif: ['heili'], m: 'Vakandi og einbeittari', an: { h: 'Þreytan safnast upp', x: 'Adenósín eykst eftir því sem líður á daginn og dregur úr árvekni.', r: ['bkofme'] }, med: { h: 'Minni þreyta, meiri athygli', x: 'Árvekni og einbeiting aukast, mest hjá þeim sem eru þreyttir. Í tilraunum bætti koffín athygli bæði hjá þeim sem drekka kaffi daglega og þeim sem gera það aldrei. Bótin er því ekki aðeins léttir frá fráhvörfum.', r: ['bkofme'] } }
const KVIDI: Ahrif = { id: 'kvidi', n: 'Kvíði', p: [-0.27, 6.95, 0.3], hl: -90, lif: ['heili'], m: 'Spenna og skjálfti', med: { h: 'Of mikið snýst upp í kvíða', x: 'Mikið magn veldur spennu, óróa og kvíða. Fólk með ofsakvíða er sérlega viðkvæmt og getur fengið kvíðakast af koffíni.', r: ['bkofme'] } }
const SVEFN: Ahrif = { id: 'svefn', n: 'Svefn', p: [0.12, 6.95, 0.1], hl: 90, lif: ['heili'], m: 'Seinna að sofna', med: { h: 'Kaffi á kvöldin truflar svefninn', x: 'Koffín helmingast á um fjórum tímum. Bolli seinni part dags er því enn að hluta í blóðinu þegar fólk fer að sofa. Eldra fólk er viðkvæmara fyrir þessu.', r: ['bkofme'] } }
const HJARTA: Ahrif = { id: 'hjarta', n: 'Hjarta', p: HJ, hl: 90, lif: ['hjarta'], m: 'Hraðari hjartsláttur', an: { h: 'Rólegur taktur', x: 'Hjartað slær á eigin takti og hægir á sér í hvíld.', b: '359, 360' }, med: { h: 'Blóðþrýstingur hækkar', x: 'Koffín lætur nýrnahettuna losa adrenalín. Hjartað slær hraðar og blóðþrýstingurinn hækkar. Þeir sem drekka kaffi daglega finna minna fyrir þessu.', r: ['bkofme', 'bkofgf'] } }
const NYRU: Ahrif = { id: 'nyru', n: 'Nýru', p: [-0.75, 1.8, 0], hl: -90, lif: ['nyru'], m: 'Meira þvag', an: { h: 'Nýrun stilla vatnið', x: 'Nýrun halda í vatn eða losa það eftir þörfum.', b: '312' }, med: { h: 'Meira vatn fer út', x: 'Koffín eykur þvagmyndun, mest hjá þeim sem drekka það sjaldan.', r: ['bkofme'] } }
const MAGINN: Ahrif = { id: 'magi', n: 'Magi', p: MAGI, hl: 90, lif: ['magi'], m: 'Órói í maga', med: { h: 'Maginn finnur fyrir því', x: 'Ógleði og órói í maga fylgja miklu magni. Brjóstsviði af kaffi stafar líklega af öðru í drykknum en koffíninu, til dæmis sýrustiginu.', r: ['bkofme', 'bkofgf'] } }
const VODVAR: Ahrif = { id: 'vodvar', n: 'Vöðvar', p: [-1.5, 2.9, 0.3], hl: -90, sv: 'blettur', d: 9, m: 'Lítil bót í íþróttum', med: { h: 'Lítið en mælanlegt forskot', x: 'Rannsóknir hafa fundið litla bót bæði í þolgreinum og stuttum átökum. Hún er líklega frekar vegna áhrifa á heilann en vöðvana sjálfa.', r: ['bkofme'] } }

const LANGTIMA: Ahrif[] = [
  { id: 'thol', n: 'Þol', p: HOFUD, hl: 90, lif: ['heili'], m: 'Svefninn truflast minna', med: { h: 'Líkaminn venst', x: 'Þol myndast gegn sumum áhrifunum, meðal annars á svefn, hjarta og öndun. Þess vegna getur sá sem drekkur mikið kaffi sofnað eftir kvöldbolla.', r: ['bkofme'] } },
  { id: 'frahvorf', n: 'Fráhvörf', p: [-0.27, 6.95, 0.3], hl: -90, lif: ['heili'], m: 'Höfuðverkur og þreyta', med: { h: 'Fyrsti bollinn léttir á fráhvörfunum', x: 'Ef koffínið vantar koma höfuðverkur, syfja, þreyta og einbeitingarskortur. Þau geta komið hjá fólki sem drekkur aðeins einn bolla á dag og ganga yfir á nokkrum dögum. Koffín telst samt ekki ávanabindandi efni í sama skilningi og hin efnin hér.', r: ['bkofme'] } },
  { id: 'fostur', n: 'Meðganga', p: [0.05, 0.85, 0.7], hl: 90, sv: 'blettur', blettur: 0.25, m: 'Hægara niðurbrot', med: { h: 'Koffínið situr lengur', x: 'Á meðgöngu brotnar koffín hægar niður og það endist lengur í blóðinu. Þess vegna er barnshafandi konum ráðlagt að fara hóflega.', r: ['bkofme', 'bkofgf'] } },
]

/* ---------- Bráð hætta ---------- */
const EITRUN: Ahrif = { id: 'hjarta', n: 'Hjartsláttartruflun', p: HJ, hl: 90, lif: ['hjarta'], m: 'Hjartað slær óreglulega', med: { h: 'Koffíneitrun er lífshættuleg', x: 'Of mikið koffín lætur líkamann losa mikið adrenalín. Kalíum fer þá úr blóðinu inn í frumurnar og hjartað getur farið úr takti. Hringdu í 112.', r: ['bkofgf'] } }
const KRAMPI: Ahrif = { id: 'krampi', n: 'Krampar', p: HOFUD, hl: 90, lif: ['heili'], sv: 'flogur', m: 'Krampar eða rugl', med: { h: 'Heilinn oförvast', x: 'Höfuðverkur, órói, skjálfti og stundum ofskynjanir koma á undan. Krampar eru ein helsta hættan við eitrun. Hringdu strax í 112.', r: ['bkofgf'] } }
const UPPKOST: Ahrif = { id: 'uppkost', n: 'Uppköst', p: MAGI, hl: 90, lif: ['magi'], m: 'Mikil og langvinn uppköst', med: { h: 'Merki um eitrun', x: 'Við koffíneitrun eru uppköstin oft mikil og hætta ekki. Þau eru merki um að hjálpar sé þörf.', r: ['bkofgf'] } }

const kaffi: Vara = {
  id: 'kaffi', n: 'Kaffi og te', tolur: [],
  ferd: [munnur('Drukkið', 'Kaffi og te eru langstærsta uppspretta koffíns. Í teinu er líka teófýllín, náskylt efni.'), ...FERD],
  skref: [{ t: 'Ferðin', g: 'ferd' }, VIDTAKI, ...LOK],
  ahrif: [HEILI, KVIDI, SVEFN, HJARTA, NYRU, MAGINN, VODVAR], langt: LANGTIMA, brad: [EITRUN, KRAMPI, UPPKOST],
}
const orka: Vara = {
  ...kaffi, id: 'orka', n: 'Orkudrykkir',
  ferd: [munnur('Drukkið hratt', 'Í orkudrykkjum er koffín og oft sykur og fleiri efni. Í sumum er koffín úr guarana, plöntu sem hefur meira koffín en kaffibaunir. Magnið er mjög misjafnt eftir tegundum.'), ...FERD],
  ahrif: [HEILI, KVIDI, SVEFN, HJARTA, NYRU, MAGINN],
  brad: [{ id: 'afengi', n: 'Með áfengi', p: [-0.27, 6.95, 0.3], hl: -90, lif: ['heili'], m: 'Finnur minna fyrir drykkjunni', med: { h: 'Koffín vekur en edrú verður enginn', x: 'Koffínið dregur úr syfjunni sem áfengi veldur. Áfengið er samt jafn mikið í blóðinu og því getur fólk drukkið meira en það ræður við.', r: ['bkofme', 'bkofgf'] } }, EITRUN, KRAMPI],
}
const hreint: Vara = {
  ...kaffi, id: 'hreint', n: 'Töflur og duft',
  ferd: [munnur('Gleypt eða hrært út í', 'Hreint koffín er selt sem töflur, duft og þykkni. Það er erfitt að sjá hve mikið er í hverjum skammti af dufti og skekkjan getur verið mikil.'), ...FERD],
  ahrif: [HEILI, KVIDI, HJARTA, MAGINN],
  brad: [EITRUN, KRAMPI, UPPKOST],
}

export const koffin: Efni = {
  id: 'koffin', n: 'Koffín', virkt: 'Koffín', flokkur: 'orvandi', lina: 'Kaffi, te og orkudrykkir', leit: 'kaffi te kók orkudrykkur orkudrykkir koffínduft koffíntöflur guarana mate kaffín', litur: '#c89a6a', vorur: [kaffi, orka, hreint],
  stadir: [AN, NU, LANGT],
  mark: { skra: 'koffin', teg: 'blokki', skali: 0.95, y: 0.6, himna: 1.5, litir: ['#c8a888', '#5a4028', '#eadccc'], n: ['A2A-viðtaki', [1.3, 0.8, 0.3], 60], inn: ['#8fd0ff', 'Adenósín'], ut: ['#ffd84a', 'cAMP'], lyf: ['Koffín', -120], uti: 'Utan frumu', inni: 'Inni í frumunni' },
  spurn: [
    { q: 'Hvernig vekur koffín heilann?', o: ['Það lokar adenósínviðtökum', 'Það losar dópamín beint', 'Það opnar natríumgöng', 'Það eyðir GABA'], x: 'Adenósín kemst þá ekki að og þreytan finnst minna.', r: ['bkofme'] },
    { q: 'Hvers vegna truflar kaffi seinni part dags svefninn?', o: ['Koffín helmingast á um fjórum tímum og er enn í blóðinu', 'Kaffi hækkar líkamshitann alla nóttina', 'Koffín safnast í beinin', 'Koffín breytist í adrenalín'], x: 'Mest af koffíni dagsins hverfur á meðan við sofum.', r: ['bkofme'] },
    { q: 'Hvað er algengasta einkenni koffínfráhvarfa?', o: ['Höfuðverkur', 'Krampar', 'Ofskynjanir', 'Hiti'], x: 'Syfja, þreyta og einbeitingarskortur fylgja líka. Þau ganga yfir á nokkrum dögum.', r: ['bkofme'] },
    { q: 'Hvers vegna getur hjartað farið úr takti við koffíneitrun?', o: ['Mikið adrenalín losnar og kalíum í blóði lækkar', 'Koffín stíflar kransæðarnar', 'Hjartað fær of mikið súrefni', 'Blóðsykurinn hækkar'], x: 'Kalíum fer inn í frumurnar og hjartað verður óstöðugt.', r: ['bkofgf'] },
    { q: 'Hvers vegna er hættulegt að blanda orkudrykk og áfengi?', o: ['Fólk finnur minna fyrir áfenginu og drekkur meira', 'Koffín breytir áfengi í eitur', 'Blandan stöðvar nýrun', 'Koffín eykur áfengi í blóði'], x: 'Áfengið er jafn mikið í blóðinu þótt syfjan sé minni.', r: ['bkofme'] },
  ],
}
