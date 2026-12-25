/** Áfengi í þremur vörum. Etanólið er það sama í öllum og er skrifað einu sinni. Mismunurinn er settur inn í hverja. */
import { hjarta, THVAG, type Ahrif, type Stod } from '../../lyfin/gogn'
import type { Efni, Skref, Vara } from '../gerd'

type P3 = [number, number, number]
const HOFUD: P3 = [0.1, 7.5, 0.4], HJ: P3 = [0.25, 3.8, 0.6], LI: P3 = [-0.8, 2.75, 0.6], MA: P3 = [0.5, 2.6, 0.6]
const AN = 'Án áfengis', NU = 'Áfengi í blóði', LANGT = 'Eftir langa notkun'

/* ---------- Sameiginlegt ---------- */
const ferd = (magi: string, b?: string, r?: string[]): Stod[] => [
  { id: 'magi', n: 'Magi', h: 'Upptakan byrjar strax', x: `${magi} Ensím í magaveggnum brýtur svolítið niður. Það er minna virkt í konum, svo meira áfengi kemst í blóð þeirra.`, b: b ?? '476', r: [...(r ?? []), 'bafme', 'bafgf'], vegur: 'magaaed', fra: 'virkt', til: 'virkt', lif: ['magi'] },
  { id: 'tharmar', n: 'Smáþarmar', h: 'Hér fer mest í gegn', x: 'Smáþarmarnir eru miklu stærri flötur en maginn, svo áfengið kemst hratt í blóðið þegar það er komið þangað. Matur í maga, sérstaklega feitur, heldur því lengur í maganum og hægir á upptökunni.', b: '476', vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: ['skeifugorn', 'asgorn', 'dausgorn'] },
  { ...hjarta(), h: 'Út um allan líkamann', x: 'Áfengið leysist bæði í vatni og fitu. Það berst með blóðinu í öll líffæri.', b: '245, 367' },
  { id: 'heili', n: 'Heili', h: 'Þröskuldurinn stoppar það ekki', x: 'Blóð-heila-þröskuldurinn hleypir fituleysanlegum efnum í gegn. Áfengi er eitt þeirra.', b: '245', vegur: 'heili', fra: 'virkt', til: 'virkt', lif: ['heili'] },
  { id: 'lifur', n: 'Lifur', h: 'Lifrin gerir mest', x: 'Tvö ensím breyta áfengi fyrst í asetaldehýð og svo í asetat. Hún vinnur á jöfnum hraða, sama hve mikið er drukkið. Allt umfram það safnast upp í blóðinu.', b: '470', r: ['afens', 'bafrd', 'bafgf'], vegur: 'lifurslag', fra: 'virkt', til: 'ovirkt', hlut: 0.85, lif: ['lifur'] },
  { id: 'nyru', n: 'Nýru', h: 'Þvagið eykst', x: 'Áfengi hindrar losun hormónsins ADH. Nýrun halda þá verr í vatnið og líkaminn missir vökva.', b: '312, 513', vegur: 'nyru', fra: 'ovirkt', til: 'ovirkt', lif: THVAG },
]
const VIDTAKI: Skref = { t: 'Viðtakinn', g: 'mark', lykill: [['#c79bff', 'Etanól'], ['#7ee0a0', 'Jónir'], ['#ffd24a', 'Vetnisjónir']], smatt: 'Raunveruleg bygging jónaganga úr bakteríu með etanóli, skorin í tvennt. Þau eru úr sömu fjölskyldu og GABA-viðtakinn og var breytt á einum stað svo þau yrðu næm fyrir áfengi. Ferð jónanna er einfölduð.', st: [
  { n: AN, h: 'Göng sem opnast og lokast', x: 'Fimm einingar mynda göng gegnum himnuna. GABA-viðtakinn í heilanum er byggður á sama hátt. Þegar hann opnast streymir klóríð inn og fruman róast.', b: '234', r: ['afbygg'] },
  { n: NU, h: 'Etanól sest á milli eininganna', x: 'Etanólið smýgur í holu í himnuhlutanum og heldur göngunum lengur opnum. Sams konar hola er í GABA-viðtakanum. Enn er deilt um hvaða gerðir viðtakans svara við litlu magni.', r: ['afbygg', 'afgaba'] }] }
const HRADI: Skref = { t: 'Hraðinn', g: 'sena', sena: 'hradiAf', lykill: [['#ffc24a', 'Bjór'], ['#e0466e', 'Vín'], ['#8fd0ff', 'Sterkt']], smatt: 'Meðaltal 15 karla sem drukku sama magn af hreinu áfengi á fastandi maga á 20 mínútum. Vínið var hvítvín og sterka áfengið var vodka blandað í tónik. Lækkunin er einfölduð.', st: [
  { n: 'Bjór', h: 'Hægasta hækkunin', x: 'Bjórinn er þynnri og rúmmálið meira. Hámarkið kom eftir um 62 mínútur og var lægst, þótt magnið af etanóli væri það sama.', r: ['afhradi'] },
  { n: 'Vín', h: 'Mitt á milli', x: 'Hámarkið kom eftir um 54 mínútur. Það var hærra en eftir bjór og lægra en eftir sterkt áfengi. Rauðvín var ekki prófað en er álíka sterkt.', r: ['afhradi'] },
  { n: 'Sterkt', h: 'Hratt og hátt', x: 'Hámarkið kom eftir um 36 mínútur og var um 1,5 sinnum hærra en eftir bjór. Magnið er það sama en það kemst hraðar í blóðið.', r: ['afhradi'] }] }
const BODIN: Skref = { t: 'Fíknin', g: 'sena', sena: 'bodin', lykill: [['#c79bff', 'Etanól'], ['#7ee0a0', 'Klóríð róar'], ['#ffe07a', 'Kalsíum og natríum örva']], smatt: 'Fjöldi viðtaka á myndinni er til skýringar. Breytingarnar hafa mest verið mældar í dýrum og frumum.', st: [
  { n: AN, h: 'Bremsa og bensíngjöf', x: 'GABA róar taugafrumur og glútamat örvar þær. Heilinn heldur jafnvægi þar á milli.', b: '234' },
  { n: NU, h: 'Ýtt á bremsuna', x: 'Áfengi styrkir áhrif GABA og hindrar NMDA-viðtaka glútamats. Hugsun, jafnvægi og viðbrögð hægjast. Dópamín losnar líka í umbunarkerfinu.', r: ['afgaba', 'afnmda', 'afdop', 'afdopm'] },
  { n: LANGT, h: 'Heilinn stígur á bensínið', x: 'Heilinn vegur á móti. GABA-viðtökum á yfirborðinu fækkar og glútamat fær meira vægi. Þegar áfengið hverfur er engin bremsa eftir. Þá koma skjálfti, kvíði og stundum krampar.', r: ['afgaba', 'affrah'] }] }
const MINNID: Skref = { t: 'Minnið', g: 'sena', sena: 'minnid', lykill: [['#ffe07a', 'Minning'], ['#c79bff', 'Etanól'], ['#ff944d', 'Stúka'], ['#3fd8c0', 'Dreki']], smatt: 'Heilinn er rétt mótaður en ferð minninganna er skýringarmynd. Alvarlegt minnistap af B1-skorti er sjaldgæft. Áfengið sjálft veldur meiri heilaskaða en vítamínskorturinn.', st: [
  { n: AN, h: 'Drekinn geymir daginn', x: 'Drekinn er djúpt í gagnaugablaðinu og tilheyrir randkerfinu. Hann á stóran þátt í að breyta því sem þú upplifir í minningu.', b: '253', r: ['bafme'] },
  { n: 'Óminni', h: 'Vakandi en ekkert festist', x: 'Mikið áfengi á stuttum tíma truflar myndun minninga og veikir boð í drekanum. Manneskjan talar og gengur um en man ekkert daginn eftir. Um fjórðungur þeirra sem drekka í félagsskap hefur lent í þessu.', r: ['bafme', 'bafgg'] },
  { n: LANGT, h: 'Heilann vantar B1-vítamín', x: 'Mikil drykkja og lélegt mataræði valda skorti á B1-vítamíni. Frumur í stúku og undirstúku deyja. Fyrst koma rugl og óstöðugleiki. Svo getur hæfnin til að muna nýja hluti horfið fyrir fullt og allt.', b: '262', r: ['bafme', 'bafgg'] }] }
const NIDURBROT: Skref = { t: 'Niðurbrotið', g: 'sena', sena: 'nidurbrot', lykill: [['#c79bff', 'Etanól'], ['#ff5548', 'Asetaldehýð'], ['#7ee0a0', 'Asetat']], smatt: 'Skemmdir á DNA voru mældar í stofnfrumum músa.', st: [
  { n: AN, h: 'Tvö ensím í röð', x: 'Lifrarfruman á tvö ensím. ADH tekur fyrra skrefið og ALDH2 það seinna.', r: ['afens'] },
  { n: NU, h: 'Biðröð í lifrinni', x: 'ADH breytir etanóli í asetaldehýð, sem er eitrað. ALDH2 breytir því í asetat, sem er miklu skaðlausara. Þegar mikið er drukkið myndast biðröð. Sumir fæðast með ALDH2 sem virkar illa. Þeir roðna og verður óglatt af litlu áfengi.', b: '53', r: ['afens', 'bafme'] },
  { n: LANGT, h: 'Eitrið skemmir DNA', x: 'Asetaldehýð getur slitið báða þræði DNA. Þegar fruman gerir við slitið verða stundum villur, og þær geta leitt til krabbameins.', r: ['afdna'] }] }
const LIFRIN: Skref = { t: 'Lifrin', g: 'sena', sena: 'lifrin', smatt: 'Hnútarnir eru misstórir hjá fólki.', st: [
  { n: AN, h: 'Slétt og mjúk', x: 'Lifrin afeitrar efni, vinnur úr næringu og býr til gall. Áfengi er eitt af því sem hún þarf að brjóta niður.', b: '51, 470' },
  { n: 'Fitulifur', h: 'Fitan safnast fyrir', x: 'Um 90% þeirra sem drekka mikið fá fitu í lifrina. Fæstir finna fyrir því. Á þessu stigi getur lifrin jafnað sig ef drykkjunni er hætt.', r: ['affita', 'aflifur'] },
  { n: 'Skorpulifur', h: 'Ör í stað frumna', x: 'Langvinn bólga drepur lifrarfrumur og bandvefur kemur í staðinn. Þá koma gula, bjúgur á fótum og blæðingar sem erfitt er að stöðva. Á lokastigi er lifrarígræðsla eina varanlega lækningin.', b: '483', r: ['aflifur'] }] }
const LOK: Skref[] = [{ t: 'Líkaminn', g: 'likami' }, { t: 'Í tölum', g: 'tolur' }, { t: 'Bráð hætta', g: 'brad' }]

const LITLI: Ahrif = { id: 'litli', n: 'Litli heili', p: [-0.25, 6.85, -0.35], hl: -90, lif: ['heili'], m: 'Óstöðugt göngulag', an: { h: 'Litli heilinn samhæfir', x: 'Litli heilinn stillir hreyfingar og jafnvægi.', b: '251' }, med: { h: 'Samhæfingin bilar', x: 'Áfengi bælir litla heilann. Þess vegna riðar fólk og hittir ekki á það sem það teygir sig í.', b: '251' } }
const HEILI: Ahrif = { id: 'heili', n: 'Heili', p: HOFUD, hl: 90, lif: ['heili'], m: 'Boðin hægjast', an: { h: 'Örvun og róun í jafnvægi', x: 'GABA og glútamat halda hvort öðru í skefjum.', b: '234' }, med: { h: 'Dómgreind og viðbrögð versna', x: 'Róandi boð styrkjast og örvandi boð veikjast. Þetta gerist líka þótt fólki finnist það vera hressara.', r: ['afgaba', 'afnmda'] } }
const ADH: Ahrif = { id: 'nyru', n: 'Nýru', p: [-0.75, 1.8, 0], hl: -90, lif: ['nyru'], m: 'Meira þvag', an: { h: 'Vatnsbúskapurinn', x: 'Undirstúkan losar ADH þegar líkaminn þarf að halda í vatn.', b: '312' }, med: { h: 'Líkaminn missir vökva', x: 'Áfengi hindrar losun ADH. Meira vatn fer út með þvagi og þorstinn kemur daginn eftir.', b: '312, 513' } }
const TAKTUR: Ahrif = { id: 'hjarta', n: 'Hjarta', p: HJ, hl: 90, lif: ['hjarta'], m: 'Taktur getur truflast', an: { h: 'Rólegur taktur', x: 'Hjartað slær á eigin takti.', b: '359, 360' }, med: { h: 'Hjartað getur farið úr takti', x: 'Áfengi getur valdið hjartsláttartruflunum. Gáttatif eftir mikla drykkju á skömmum tíma sést líka hjá fólki með heilbrigt hjarta.', b: '365', r: ['aftakt'] } }
const HUD: Ahrif = { id: 'hud', n: 'Húð', p: [-0.7, 4.7, 0.6], hl: -90, sv: 'blettur', m: 'Hlý húð en líkaminn kólnar', an: { h: 'Húðin geymir hitann', x: 'Í kulda þrengjast æðar í húðinni og hitinn helst inni.', b: '494' }, med: { h: 'Hlýjan er blekking', x: 'Æðar í húðinni víkka og manneskjunni hlýnar. Um leið tapar líkaminn hita. Þess vegna getur fólk ofkælst úti, sérstaklega ef það sofnar.', b: '495', r: ['bafrd', 'bafgg'] } }
const magi = (h: string, x: string, r?: string[], b?: string): Ahrif => ({ id: 'magi', n: 'Magi', p: MA, hl: 90, lif: ['magi'], m: h, an: { h: 'Slímið ver magann', x: 'Slímlag ver frumurnar fyrir sýrunni í maganum.', b: '467' }, med: { h, x, r, b } })
const LANGTIMA: Ahrif[] = [
  { id: 'lifur', n: 'Lifur', p: LI, hl: -90, lif: ['lifur'], m: 'Fitulifur, bólga og ör', med: { h: 'Lifrin tekur mesta höggið', x: 'Áfengi getur valdið lifrarbólgu og skorpulifur. Skorpulifur er líka stór hluti af orsökum lifrarkrabbameins.', b: '63, 483' } },
  { id: 'heili', n: 'Heili', p: HOFUD, hl: 90, lif: ['heili'], m: 'Minna rúmmál', med: { h: 'Heilinn rýrnar', x: 'Í mælingum á tæplega 37.000 manns var heilinn minni eftir því sem fólk drakk meira. Munurinn sást þegar við einn til tvo áfengisskammta á dag. Slík rannsókn sýnir tengsl en sannar ekki orsök.', r: ['afheili'] } },
  { id: 'brjost', n: 'Brjóst', p: [0.75, 3.7, 1], hl: 90, sv: 'blettur', blettur: 0.25, m: 'Brjóstakrabbamein', med: { h: 'Líka hjá þeim sem drekka lítið', x: 'Áfengi er áhættuþáttur brjóstakrabbameins. Hluti krabbameina af völdum áfengis kemur fram við litla eða hóflega drykkju.', b: '560', r: ['afkrabb'] } },
  { id: 'velinda', n: 'Vélinda', p: [0.05, 4.7, 0.2], hl: -90, lif: ['velinda'], m: 'Krabbamein í vélinda', med: { h: 'Flest tilfellin eru hér', x: 'Af öllum krabbameinum sem rekja má til áfengis eru flest í vélinda, næst í lifur og svo í brjóstum.', r: ['afkrabb'] } },
  { id: 'bris', n: 'Bris', p: [0.35, 2.25, 0.4], hl: 90, lif: ['bris'], m: 'Brisbólga', med: { h: 'Brisið meltir sjálft sig', x: 'Áfengi er meðal helstu orsaka brisbólgu, bæði bráðrar og langvinnrar. Meltingarensím virkjast þá of snemma, inni í brisinu sjálfu. Mikil drykkja tengist líka krabbameini í brisi.', b: '467', r: ['afbris'] } },
  { id: 'hjarta', n: 'Hjarta og æðar', p: [0.15, 4.4, 0.5], hl: 90, lif: ['hjarta'], m: 'Hærri blóðþrýstingur', med: { h: 'Verndin var líklega ekki til', x: 'Lengi var talið að hófleg drykkja verndaði hjartað. Fólk sem drekkur minna vegna arfgerðar er með lægri blóðþrýsting og fær sjaldnar kransæðasjúkdóm. Það bendir til að minna áfengi sé betra. Kennslubækur í lyfjafræði nefna þó enn verndina.', r: ['afhj', 'bafrd'] } },
  { id: 'vodvi', n: 'Hjartavöðvi', p: [0.1, 3.4, 0.7], hl: -90, lif: ['hjarta'], m: 'Hjartað slappast', med: { h: 'Hjartavöðvinn veikist', x: 'Mikil drykkja í langan tíma getur veikt hjartavöðvann svo hann dæli verr. Það endar í hjartabilun ef haldið er áfram. Horfurnar batna mikið ef fólk hættir að drekka.', r: ['bafrd', 'bafgg'] } },
  { id: 'bein', n: 'Bein', p: [-0.9, -0.2, 0.1], hl: -90, lif: ['beinmergur'], m: 'Beinþynning', med: { h: 'Beinin missa styrk', x: 'Meira en tveir drykkir á dag eru meðal áhættuþátta beinþynningar.', b: '151' } },
  { id: 'fostur', n: 'Fóstur', p: [0.05, 0.85, 0.7], hl: 90, sv: 'blettur', blettur: 0.25, m: 'Varanlegur skaði á fóstri', med: { h: 'Fer beint yfir fylgjuna', x: 'Áfengi á meðgöngu getur valdið vansköpun, vaxtarskerðingu og skaða á heila. Engin örugg mörk eru þekkt.', b: '571, 583', r: ['affasd'] } },
]
const BRAD: Ahrif[] = [
  { id: 'eitrun', n: 'Áfengiseitrun', p: HOFUD, hl: 90, lif: ['heili'], m: 'Vaknar ekki, andar hægt', med: { h: 'Öndunin getur stöðvast', x: 'Of mikið áfengi bælir öndunarstöðina í mænukylfunni og það getur verið banvænt. Ef ekki er hægt að vekja manneskjuna: hringdu í 112, leggðu hana á hliðina og ekki skilja hana eftir. Magnið í blóðinu getur haldið áfram að hækka eftir síðasta sopa.', b: '249, 476' } },
  { id: 'uppkost', n: 'Kafnar í ælu', p: [0.05, 5.5, 0.35], hl: -90, sv: 'blettur', blettur: 0.25, m: 'Ælir án þess að vakna', med: { h: 'Hóstaviðbragðið sefur líka', x: 'Mænukylfan stýrir hósta og kyngingu. Þegar hún er bæld getur æla farið niður í lungu. Þess vegna þarf manneskjan að liggja á hliðinni.', b: '248, 249' } },
  { id: 'frahvorf', n: 'Fráhvörf', p: [-0.35, 7.1, 0.3], hl: -90, lif: ['heili'], m: 'Krampar, óráð, hiti', med: { h: 'Fráhvörf geta verið lífshættuleg', x: 'Skjálfti og kvíði geta byrjað 6 tímum eftir síðasta drykk. Um 10% fá krampa, oft eftir 12 til 48 tíma. Óráð með ofskynjunum kemur eftir 48 til 96 tíma hjá um 5%. Sá sem hefur drukkið mikið lengi þarf læknishjálp til að hætta.', r: ['afkrampi', 'afdt', 'baffra'] } },
  { id: 'blaeding', n: 'Blæðing', p: MA, hl: 90, lif: ['magi'], m: 'Blóð í ælu eða svartar hægðir', med: { h: 'Blæðing í meltingarvegi', x: 'Áfengi tengist blæðingum úr vélinda og maga. Við skorpulifur storknar blóðið líka verr. Hringdu strax í 112.', b: '483', r: ['afblaed'] } },
]
const TOLUR: Vara['tolur'] = [
  { id: 'fikn', n: 'Fíkn', p: HOFUD, lyf: 23, hopur: 'Áætlun út frá könnun í Bandaríkjunum meðal fólks sem hafði drukkið áfengi.', rh: ['kokfikn'], h: 'Nær einn af hverjum fjórum ánetjast', x: 'Í sömu könnun var talan 21 af 100 fyrir kókaín og 68 af 100 fyrir tóbak.', r: ['kokfikn'], alv: true },
  { id: 'fita', n: 'Fitulifur', p: LI, lyf: 90, hopur: 'Fólk sem drekkur mikið á hverjum degi. Um það bil 90%.', rh: ['affita'], h: 'Næstum allir sem drekka mikið', x: 'Fitulifur finnst oft ekki nema hennar sé leitað.', r: ['affita'], yfir: 'Á fyrsta stigi getur lifrin jafnað sig ef alveg er hætt að drekka.', ry: ['aflifur'] },
  { id: 'skorpa', n: 'Skorpulifur', p: LI, lyf: 21, hopur: 'Dönsk rannsókn á 106 sjúklingum með fitulifur af völdum áfengis. Þeim var fylgt í rúm 9 ár að jafnaði.', rh: ['afdansk'], h: 'Einn af hverjum fimm fékk skorpulifur', x: 'Af þeim fengu 22 skorpulifur. Þetta var fólk sem hafði farið í sýnatöku á spítala, svo talan á ekki við um alla.', r: ['afdansk'], alv: true },
  { id: 'fostur', n: 'Fóstur', p: [0.05, 0.85, 0.7], lyf: 8, hopur: 'Áætlun: 1 af hverjum 13 sem drukku á meðgöngu eignaðist barn með fósturskaða af áfengi.', rh: ['affas'], h: 'Eitt af hverjum þrettán börnum', x: 'Um 630.000 börn fæðast á ári í heiminum með slíkan skaða. Hann fylgir þeim alla ævi.', r: ['affas'], alv: true },
]

/* ---------- Vörurnar ---------- */
const bjor: Vara = {
  id: 'bjor', n: 'Bjór',
  ferd: ferd('Hluti áfengisins fer í blóðið þegar í maganum. Bjór örvar líka losun magasýru, ólíkt sterku áfengi.', '476', ['afsyra']),
  skref: [{ t: 'Ferðin', g: 'ferd' }, VIDTAKI, HRADI, BODIN, MINNID, NIDURBROT,
    { t: 'Stóra táin', g: 'sena', sena: 'tain', lykill: [['#ffe9a8', 'Þvagsýra'], ['#cfd8ff', 'Hvít blóðkorn']], smatt: 'Allt áfengi eykur hættuna en bjór mest. Rannsóknirnar sýna tengsl. Stærð kristallanna er ýkt.', st: [
      { n: AN, h: 'Þvagsýran er uppleyst', x: 'Þvagsýra verður til þegar líkaminn brýtur niður kjarnsýrur. Hún er uppleyst í blóðinu og nýrun skila henni út.', b: '505' },
      { n: 'Eftir bjór', h: 'Púrín bætast við', x: 'Í bjór eru púrín sem breytast í þvagsýru. Í lítilli tilraun hækkaði þvagsýran meira eftir venjulegan maltdrykk en eftir sama drykk án púrína.', r: ['afpurin'] },
      { n: 'Þvagsýrugigt', h: 'Nálar í liðnum', x: 'Þvagsýran fellur út sem oddhvassir kristallar. Ónæmiskerfið ræðst á þá og liðurinn verður rauður, heitur og mjög sár. Af öllum drykkjum tengdist bjór þessu sterkast.', r: ['afgigt', 'afgigtb'] }] },
    LIFRIN, ...LOK],
  ahrif: [HEILI, LITLI, magi('Meiri magasýra', 'Bjór og vín örva losun magasýru. Efni úr gerjuninni valda því, ekki etanólið. Áfengi slakar líka á hringvöðvanum við vélindað svo sýran kemst upp.', ['afsyra'], '462'), ADH, HUD, TAKTUR],
  langt: LANGTIMA, brad: BRAD, tolur: TOLUR,
}
const raudvin: Vara = {
  id: 'raudvin', n: 'Rauðvín',
  ferd: ferd('Hluti áfengisins fer í blóðið þegar í maganum. Vín örvar líka losun magasýru, eins og bjór.', '476', ['afsyra']),
  skref: [{ t: 'Ferðin', g: 'ferd' }, VIDTAKI, HRADI, BODIN, MINNID, NIDURBROT,
    { t: 'Höfuðverkurinn', g: 'sena', sena: 'nidurbrotVin', lykill: [['#c79bff', 'Etanól'], ['#ff5548', 'Asetaldehýð'], ['#7ee0a0', 'Asetat'], ['#8a3fd0', 'Kversetín']], smatt: 'Þetta er tilgáta frá 2023. Hún byggir á ensími í tilraunaglasi og hefur ekki verið prófuð á fólki.', st: [
      { n: 'Hvítvín', h: 'Asetaldehýðið hverfur jafnóðum', x: 'Í hvítvíni er lítið af kversetíni, efni úr hýði vínberjanna. Seinna ensímið nær þá að hreinsa asetaldehýðið burt.', r: ['afhofud'] },
      { n: 'Rauðvín: tilgátan', h: 'Kversetín hægir á ensíminu', x: 'Rauðvín er gerjað með hýðinu og í því er um tíu sinnum meira af kversetíni og skyldum efnum. Lifrin breytir kversetíni í efni sem hindraði ALDH2 í tilraunaglasi. Þá gæti asetaldehýð safnast upp og valdið höfuðverk og roða.', r: ['afhofud'] }] },
    LIFRIN, ...LOK],
  ahrif: [HEILI, { id: 'hofud', n: 'Höfuðverkur', p: [-0.35, 7.1, 0.5], hl: -90, lif: ['heili'], sv: 'aedar', m: 'Höfuðverkur hjá sumum', med: { h: 'Rauðvín kveikir oftar höfuðverk', x: 'Hjá sumum kemur höfuðverkur af rauðvíni en ekki af hvítvíni eða freyðivíni. Í rannsóknum átti það við um innan við 30% þátttakenda. Ástæðan er ekki þekkt. Helst er bent á flavonóíð úr hýði vínberjanna, og kversetín er eitt þeirra.', r: ['afvin', 'afhofud'] } }, LITLI, magi('Meiri magasýra', 'Vín örvar losun magasýru, líka hjá heilbrigðum. Áfengi slakar á hringvöðvanum við vélindað svo sýran kemst upp.', ['afsyra'], '462'), ADH, HUD, TAKTUR],
  langt: [...LANGTIMA.filter((a) => a.id !== 'hjarta'), { id: 'hjarta', n: 'Hjarta og æðar', p: [0.15, 4.4, 0.5], hl: 90, lif: ['hjarta'], m: 'Rauðvín ver ekki hjartað', med: { h: 'Sagan um holla rauðvínið', x: 'Efnin úr hýðinu breyta ekki því sem etanólið gerir. Fólk sem drekkur minna vegna arfgerðar er með lægri blóðþrýsting og fær sjaldnar kransæðasjúkdóm, líka þótt það drekki hóflega.', r: ['afhj'] } }],
  brad: BRAD, tolur: TOLUR,
}
const sterkt: Vara = {
  id: 'sterkt', n: 'Sterkt',
  ferd: ferd('Hluti áfengisins fer í blóðið þegar í maganum. Sterkt áfengi er þéttara og ertir slímhúðina meira.', '476', ['afrotta']),
  skref: [{ t: 'Ferðin', g: 'ferd' }, VIDTAKI, HRADI, BODIN, MINNID, NIDURBROT,
    { t: 'Maginn', g: 'sena', sena: 'maginn', lykill: [['#c79bff', 'Etanól'], ['#d8362f', 'Rauð blóðkorn']], smatt: 'Áhrif 40% áfengis á blóðflæði voru mæld í rottum. Sárið er teiknað eftir lýsingu og er stækkað.', st: [
      { n: AN, h: 'Slím ver veggina', x: 'Magasýran er mjög sterk. Slímlag og ört blóðflæði verja frumurnar fyrir henni.', b: '467, 482' },
      { n: 'Sterkt áfengi', h: 'Vörnin brotnar', x: 'Áfengi veikir varnir slímhúðarinnar. Í rottum stöðvaði 40% áfengi blóðflæði í slímhúðinni og skemmdi hana á hálftíma.', b: '482', r: ['afrotta'] },
      { n: LANGT, h: 'Sár sem getur blætt', x: 'Þegar vörnin er veik kemst sýran að veggnum. Sár gróa verr og fólk sem drekkur leggst oftar inn með blæðingu frá meltingarvegi.', b: '482', r: ['afblaed'] }] },
    LIFRIN, ...LOK],
  ahrif: [HEILI, LITLI, { id: 'timbur', n: 'Daginn eftir', p: [-0.35, 7.1, 0.5], hl: -90, lif: ['heili'], sv: 'aedar', m: 'Verri timburmenn af dökku áfengi', an: { h: 'Hvíldur heili', x: 'Svefninn er heill og líkaminn hefur nægan vökva.' }, med: { h: 'Aukaefnin skipta líka máli', x: 'Í dökku áfengi eins og búrboni er miklu meira af aukaefnum en í vodka. Fólki leið verr daginn eftir búrbon en það stóð sig jafn illa eftir bæði. Það skipti engu í tilraun hvort bjór eða vín kom á undan.', r: ['afbourb', 'afrod'] } }, magi('Erting í slímhúð', 'Sterkt áfengi ertir slímhúðina beint. Það slakar líka á hringvöðvanum við vélindað svo sýran kemst upp.', ['afrotta'], '462, 482'), ADH, HUD, TAKTUR],
  langt: LANGTIMA, brad: BRAD, tolur: TOLUR,
}

export const afengi: Efni = {
  id: 'afengi', n: 'Áfengi', virkt: 'Etanól', flokkur: 'roandi', lina: 'Bjór, rauðvín og sterkt', leit: 'alkóhól vín', litur: '#c79bff', stadir: [AN, NU, LANGT],
  vorur: [bjor, raudvin, sterkt],
  mark: { skra: 'afengi', teg: 'klorid', skali: 0.86, y: -1.15, himna: 1.35, litir: ['#d89a6a', '#7f4a2a', '#e8c4a0'], n: ['Skyld jónagöng', [1.5, 1.9, 0.3], 60], inn: ['#7ee0a0', 'Jónir'], ut: ['#ffd24a', 'Vetnisjón'], lyf: ['Etanól', -100], uti: 'Utan frumu', inni: 'Inni í frumu' },
  spurn: [
    { q: 'Hvaða vítamín vantar oft hjá þeim sem drekka mikið og getur það skaðað minnið?', o: ['B1-vítamín', 'C-vítamín', 'D-vítamín', 'K-vítamín'], x: 'B1-vítamín heitir líka þíamín. Án þess deyja frumur í stúku og undirstúku.', b: '262', r: ['bafme'] },
    { q: 'Af hverju er hættulegt að vera drukkinn úti í kulda?', o: ['Æðar í húðinni víkka og hitinn tapast', 'Áfengið frýs í blóðinu', 'Lifrin hættir að búa til gall', 'Svitakirtlarnir lokast'], x: 'Manneskjunni finnst hlýtt á meðan líkaminn kólnar.', b: '495', r: ['bafrd', 'bafgg'] },
    { q: 'Hvers vegna riðar fólk þegar það er drukkið?', o: ['Áfengi bælir litla heilann', 'Áfengi eyðir kalki úr beinum', 'Vöðvarnir fá of mikið súrefni', 'Nýrun hætta að starfa'], x: 'Litli heilinn samhæfir hreyfingar og jafnvægi.', b: '251' },
    { q: 'Af hverju eykst þvag þegar áfengi er drukkið?', o: ['Áfengi hindrar losun ADH', 'Áfengi örvar losun ADH', 'Áfengi stíflar þvagrásina', 'Áfengi eykur losun aldósteróns'], x: 'ADH segir nýrunum að halda í vatn. Án þess fer meira vatn út.', b: '312, 513' },
    { q: 'Hvaða efni verður til í fyrra skrefi niðurbrotsins og getur skemmt DNA?', o: ['Asetaldehýð', 'Asetat', 'Glúkósi', 'Bílírúbín'], x: 'ADH býr það til og ALDH2 hreinsar það burt.', r: ['afens', 'afdna'] },
    { q: 'Hvers vegna hægir matur á áhrifum áfengis?', o: ['Áfengið er lengur í maganum og kemst hægar í smáþarmana', 'Maturinn eyðir öllu áfenginu', 'Lifrin vinnur tvöfalt hraðar', 'Áfengið binst rauðum blóðkornum'], x: 'Smáþarmarnir taka áfengi hraðar upp en maginn. Fita í mat hægir á magatæmingu.', b: '476' },
    { q: 'Hvað er vitað um höfuðverk af rauðvíni?', o: ['Orsökin er óþekkt en til er tilgáta um kversetín og ALDH2', 'Sannað er að súlfít valda honum', 'Rauðvín er alltaf sterkara en hvítvín', 'Hann stafar af of miklu ADH'], x: 'Tilgátan er frá 2023 og byggir á ensími í tilraunaglasi.', r: ['afhofud', 'afvin'] },
    { q: 'Hvers vegna geta fráhvörf eftir langa drykkju valdið krömpum?', o: ['Róandi boð hafa veikst og örvandi boð styrkst', 'Of mikið áfengi er eftir í heilanum', 'Blóðið er orðið of þunnt', 'Lifrin losar of mikið gall'], x: 'Heilinn hefur vegið upp á móti áfenginu. Þegar það hverfur er ekkert sem heldur aftur af honum.', r: ['affrah'] },
  ],
}
