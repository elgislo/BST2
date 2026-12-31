/** Nikótín í þremur vörum. Það sem vörurnar deila er skrifað einu sinni og svo er mismunurinn settur inn í hverja. */
import { hjarta, THVAG, type Ahrif, type Stod } from '../../lyfin/gogn'
import type { Efni, Skref, Stada, Vara } from '../gerd'

type P3 = [number, number, number]
const HOFUD: P3 = [0.1, 7.5, 0.4], HJ: P3 = [0.25, 3.8, 0.6], LU: P3 = [-0.95, 3.9, 0.4], MUN: P3 = [0.05, 6.02, 1.4]
const AN = 'Án nikótíns', NU = 'Nikótín í blóði', LANGT = 'Eftir langa notkun'

/* ---------- Sameiginlegt ---------- */
const HEILINN: Stod = { id: 'heili', n: 'Heili', h: 'Í gegnum þröskuldinn', x: 'Viðtakarnir í heilanum eru þeir sömu hvort sem nikótínið kemur úr reyk, gufu eða púða. Af reyk er það fyrsta komið þangað um sjö sekúndum eftir innöndun. Úr púða kemur það hægar.', r: ['bnikme', 'nikfikn', 'nikpudi1'], vegur: 'heili', fra: 'virkt', til: 'virkt', lif: ['heili'] }
const ENDIR: Stod[] = [
  { id: 'lifur', n: 'Lifur', h: 'Lifrin brýtur nikótínið niður', x: 'Lifrarensímið CYP2A6 breytir mestu í kótínín. Magn nikótíns í blóði helmingast á um tveimur tímum. Þess vegna kallar líkaminn svo fljótt á meira.', r: ['nikkin'], vegur: 'lifurslag', fra: 'virkt', til: 'ovirkt', hlut: 0.8, lif: ['lifur'] },
  { id: 'nyru', n: 'Út aftur', h: 'Kótínín segir til', x: 'Kótínín endist miklu lengur en nikótínið, eða um 16 til 20 tíma. Það má mæla í blóði, þvagi og munnvatni og sjá hvort fólk notar nikótín.', r: ['nikkin', 'bnikgf'], vegur: 'nyru', fra: 'ovirkt', til: 'ovirkt', lif: THVAG },
]
const VIDTAKI: Skref = { t: 'Viðtakinn', g: 'mark', lykill: [[ '#ff9d4a', 'Asetýlkólín'], ['#ffd24a', 'Nikótín'], ['#7ee0a0', 'Natríum']], smatt: 'Raunveruleg bygging nikótínviðtaka úr mönnum með nikótíni, skorin í tvennt. Ferð jónanna er einfölduð.', st: [
  { n: AN, h: 'Lás fyrir asetýlkólín', x: 'Boðefnið asetýlkólín opnar göng í miðjum viðtakanum. Jónir streyma inn og fruman örvast. Þessi gerð viðtaka er sú algengasta í heilanum.', b: '234', r: ['nikbygg'] },
  { n: NU, h: 'Nikótín passar í sama lás', x: 'Nikótín sest þar sem asetýlkólín á að vera og opnar göngin. Fruman heldur að hún hafi fengið boð.', r: ['nikbygg', 'nikfikn'] }] }
const FIKNIN: Skref = { t: 'Fíknin', g: 'sena', sena: 'vidtakar', lykill: [['#ff9d4a', 'Asetýlkólín'], ['#ffd24a', 'Nikótín'], ['#7ee0a0', 'Natríum'], ['#ff9ad0', 'Dópamín']], smatt: 'Fjöldi viðtaka á myndinni er til skýringar. Mælingarnar eru úr heilum fólks sem reykti.', st: [
  { n: AN, h: 'Stutt boð í einu', x: 'Asetýlkólín kemur og fer. Göngin opnast rétt á meðan og fruman sendir hóflegt dópamín áfram.', b: '234, 235', r: ['nikfikn'] },
  { n: NU, h: 'Opið, og svo dofnar allt', x: 'Nikótín sest á viðtakana og dópamín losnar. Það situr áfram og viðtakarnir hætta að svara. Hjá þeim sem reykja daglega eru þeir nær allir uppteknir allan daginn.', r: ['nikfikn', 'nikmett'] },
  { n: LANGT, h: 'Heilinn kallar á meira', x: 'Heilinn bætir við viðtökum. Þegar nikótínið fer standa þeir eftir og þá koma pirringur, kvíði, eirðarleysi og svefnleysi. Þetta er verst fyrstu vikuna. Viðtökunum hafði fækkað aftur í eðlilegt horf eftir 6 til 12 vikur.', r: ['niklaus', 'nikfra'] }] }
const HRADI = (n: string): Skref => ({ t: 'Hraðinn', g: 'sena', sena: 'hradi', lykill: [['#ff7a5c', 'Sígaretta'], ['#7fd0ff', 'Veip'], ['#8fe08a', 'Púði']], smatt: `Ferlarnir eru einfaldaðir og hæðin jöfnuð svo hraðinn sjáist. ${n}`, st: [
  { n: 'Sígaretta', h: 'Beinasta leiðin í heilann', x: 'Lungun eru risastór flötur, svo nikótínið nær hámarki í blóði á um 3 til 9 mínútum. Því hraðar sem efni virkar því sterkar tengir heilinn það við athöfnina.', r: ['nikveip', 'nikpudi1', 'nikpudi2', 'nikfikn'] },
  { n: 'Veip', h: 'Sama leið, oft minna magn', x: 'Gufan fer líka ofan í lungu. Hjá fólki sem notaði bæði kom toppurinn eftir um 7 mínútur í stað 3 og var lægri. Það fer þó mikið eftir tæki og vökva.', r: ['nikveip'] },
  { n: 'Púði', h: 'Hægt, en ekki endilega minna', x: 'Slímhúðin í munni hleypir nikótíninu hægar í gegn. Hámarkið kom eftir 22 til 65 mínútur. Sumir sterkir púðar skiluðu meira nikótíni í blóðið en sígaretta.', r: ['nikpudi1', 'nikpudi2'] }] })
const hjartad = (x: string, r: string[], b?: string): Ahrif => ({ id: 'hjarta', n: 'Hjarta', p: HJ, hl: 90, lif: ['hjarta'], m: 'Hraðari hjartsláttur', an: { h: 'Rólegur taktur', x: 'Hjartað slær á eigin takti og hægir á sér í hvíld.', b: '359, 360' }, med: { h: 'Líkaminn heldur að hætta sé á ferð', x, r, b } })
const HEILI: Ahrif = { id: 'heili', n: 'Heili', p: HOFUD, hl: 90, lif: ['heili'], m: 'Dópamín losnar', an: { h: 'Heilinn án nikótíns', x: 'Viðtakarnir svara aðeins eigin boðefni, asetýlkólíni.', b: '234' }, med: { h: 'Ánægja sem breytist í þörf', x: 'Dópamín og fleiri boðefni losna. Hjá þeim sem eru orðnir háðir snýst næsti skammtur mest um að losna við fráhvörfin.', r: ['nikfikn'] } }
const ADH: Ahrif = { id: 'vatn', n: 'Nýru', p: [-0.75, 1.8, 0], hl: -90, lif: ['nyru'], m: 'Líkaminn heldur í vatn', an: { h: 'Vatnsbúskapurinn', x: 'Undirstúkan losar hormónið ADH þegar blóðið verður of salt. Nýrun halda þá í vatnið.', b: '312' }, med: { h: 'Meira ADH', x: 'Nikótín örvar losun ADH. Alkóhól gerir öfugt.', b: '312' } }
const UNG: Ahrif = { id: 'ung', n: 'Heili unglinga', p: HOFUD, hl: 90, lif: ['heili'], m: 'Heilinn er enn að mótast', med: { h: 'Viðkvæmastur fram yfir tvítugt', x: 'Nikótínviðtakar stýra því hvernig heilinn þroskast á unglingsárum. Nikótín á þeim tíma getur breytt athygli, minni og umbunarkerfinu. Margt af þessu er enn aðeins sýnt í dýrum.', r: ['nikung'] } }
const MEDGANGA: Ahrif = { id: 'fostur', n: 'Fóstur', p: [0.05, 0.85, 0.7], hl: 90, sv: 'blettur', blettur: 0.25, m: 'Fóstur getur vaxið hægar', med: { h: 'Nikótín fer til barnsins', x: 'Nikótín herpir æðar og það dregur líklega úr vexti fósturs. Í dýrum hefur nikótín á meðgöngu varanleg áhrif á vöxt og heila. Það á því líka við um vörur án reyks.', r: ['bnikrd', 'bnikme'] } }
/** Eitrun af of miklu nikótíni er eins úr veipi og púða. */
const OF_MIKID: Ahrif[] = [
  { id: 'sjalf', n: 'Of mikið', p: [-0.3, 7.1, 0.3], hl: -90, lif: ['heili'], m: 'Ógleði, svimi, uppköst', med: { h: 'Líkaminn segir stopp', x: 'Ógleði, svimi, uppköst og mikið munnvatn eru fyrstu merkin. Svo getur allt snúist við: hjartað hægir á sér og öndunarvöðvarnir lamast. Krampar eða erfið öndun þola enga bið.', r: ['nikeitr', 'bnikgf'] } },
  { id: 'krampi', n: 'Krampar', p: HOFUD, hl: 90, lif: ['heili'], m: 'Krampar eða meðvitundarleysi', med: { h: 'Alvarleg nikótíneitrun', x: 'Fyrst oförvar nikótínið viðtakana og þá koma uppköst og krampar. Síðan hætta viðtakarnir að svara og öndunarvöðvarnir geta lamast. Taktu púða út úr munninum og hringdu strax í 112.', r: ['nikeitr', 'bnikgf'] } },
]
const EITRUN = (x: string, r: string[]): Ahrif => ({ id: 'eitrun', n: 'Barn gleypir', p: [0.45, 2.6, 0.6], hl: 90, lif: ['magi'], m: 'Uppköst, krampar, öndun hægist', med: { h: 'Nikótín er eitur fyrir lítil börn', x, r } })

/* ---------- Vörurnar ---------- */
const LOFT = (h: string, x: string, b: string | undefined, r: string[]): Stod => ({ id: 'loft', n: 'Lungu', h, x, b, r, vegur: 'loft', fra: 'virkt', til: 'virkt', lif: ['lungu'] })
const bif = (sena: string, st: Stada[], smatt: string): Skref => ({ t: 'Bifhárin', g: 'sena', sena, lykill: [['#ffe0c8', 'Bifhár'], ['#cfe6b0', 'Slím']], smatt, st })
const BIF0: Stada = { n: AN, h: 'Færiband upp úr lungunum', x: 'Slímið fangar ryk og bakteríur. Bifhárin slá í takt og ýta því upp í kok.', b: '435' }

const sigaretta: Vara = {
  id: 'sigaretta', n: 'Sígaretta',
  ferd: [LOFT('Reykurinn fer ofan í lungu', 'Í reyknum eru yfir 4.000 efni. Um 70 þeirra geta valdið krabbameini. Nikótínið fer yfir í blóðið í lungnablöðrunum.', '445', ['nikkin']), { ...hjarta(), h: 'Beint í slagæðarnar', x: 'Blóð frá lungunum fer beint í vinstri hlið hjartans og þaðan út um allt. Nikótínið sleppur fram hjá lifrinni í fyrstu umferð.' }, HEILINN, ...ENDIR],
  skref: [
    { t: 'Ferðin', g: 'ferd' }, VIDTAKI, HRADI('Rannsóknir gefa mismunandi tíma því fólk reykir og veipar misjafnlega.'), FIKNIN,
    bif('bifharSig', [BIF0, { n: 'Reykur', h: 'Hárin stöðvast', x: 'Nikótín lamar bifhárin og ertandi efni í reyknum hægja enn á þeim. Slímfrumurnar mynda meira slím.', b: '50, 445' }, { n: LANGT, h: 'Reykingahósti', x: 'Bifhárin eyðast. Slímið kemst ekki upp nema með hósta og bakteríur fá skjól. Þess vegna veikist reykingafólk oftar.', b: '445' }], 'Fjöldi hára á myndinni er til skýringar.'),
    { t: 'Blöðrurnar', g: 'sena', sena: 'blodrur', lykill: [['#d8362f', 'Rauð blóðkorn'], ['#9fe0ff', 'Súrefni'], ['#4a4a55', 'Kolmónoxíð']], smatt: 'Hlutfall blóðkorna með kolmónoxíð er ýkt svo það sjáist.', st: [
      { n: AN, h: 'Risastór flötur fyrir súrefni', x: 'Veggir lungnablaðranna eru örþunnir. Súrefni fer þar yfir í blóðið og sest á blóðrauðann.', b: '435, 442' },
      { n: 'Reykur', h: 'Kolmónoxíð tekur sætið', x: 'Kolmónoxíð í reyknum binst blóðrauða 200 til 250 sinnum fastar en súrefni. Blóðið ber þá minna súrefni.', b: 'Gu 501; 445' },
      { n: LANGT, h: 'Lungnaþemba', x: 'Veggirnir brotna niður og blöðrurnar renna saman í stór, slöpp hol. Flöturinn minnkar og loft lokast inni. Þetta gengur ekki til baka og reykingar eru algengasta orsökin.', b: '445, 451' }] },
    { t: 'Líkaminn', g: 'likami' }, { t: 'Í tölum', g: 'tolur' }, { t: 'Bráð hætta', g: 'brad' },
  ],
  ahrif: [HEILI, hjartad('Nikótín örvar sympatíska kerfið. Hjartað slær hraðar og þarf meira súrefni, á sama tíma og kolmónoxíð minnkar súrefnið í blóðinu. Nikótín getur líka truflað taktinn.', ['nikhj'], '365, 445'), { id: 'berkjur', n: 'Lungu', p: LU, hl: -90, lif: ['lungu'], m: 'Þrengri berklingar', an: { h: 'Opnar leiðir', x: 'Loftið fer óhindrað alla leið niður í lungnablöðrurnar.', b: '435' }, med: { h: 'Mæði við litla áreynslu', x: 'Nikótín þrengir fínustu berklingana. Slímhúðin bólgnar líka og slímið eykst, svo minna loft kemst um.', b: '445' } }, ADH],
  langt: [
    { id: 'krabbi', n: 'Lungu', p: LU, hl: -90, lif: ['lungu'], m: 'Lungnakrabbamein', med: { h: 'Um 25 sinnum líklegra að deyja úr því', x: 'Miðað er við fólk sem hefur aldrei reykt. Um 85% dauðsfalla úr lungnakrabbameini eru vegna reykinga. Óbeinar reykingar geta líka valdið því.', b: '451', r: ['thun13', 'islami25'] } },
    { id: 'krans', n: 'Kransæðar', p: HJ, hl: 90, lif: ['hjarta'], m: 'Kransæðasjúkdómur', med: { h: 'Stærsti áhættuþátturinn', x: 'Reykur skemmir innsta lag æðanna og fita safnast þar fyrir. Hættan á að veikjast og deyja tvöfaldast um það bil.', b: '355', r: ['mons15'] } },
    { id: 'slag', n: 'Heili', p: [-0.35, 7.1, 0.3], hl: -90, lif: ['heili'], sv: 'aedar', m: 'Heilablóðfall', med: { h: 'Æðar heilans skemmast líka', x: 'Reykingar eru meðal áhættuþátta heilablóðfalls.', b: '255' } },
    { id: 'kok', n: 'Barkakýli', p: [0.05, 5.45, 0.35], hl: 90, sv: 'blettur', blettur: 0.25, m: 'Hæsi og krabbamein', med: { h: 'Röddin breytist', x: 'Langvinn bólga skemmir raddböndin. Krabbamein í barkakýli greinist nær eingöngu hjá þeim sem reykja.', b: '433' } },
    { id: 'augu', n: 'Augu', p: [0.32, 6.75, 1.05], hl: 90, sv: 'blettur', blettur: 0.16, m: 'Ský á auga og hrörnun', med: { h: 'Sjónin versnar', x: 'Reykingar auka hættu á skýi á augasteini. Hrörnun í augnbotnum er 2,5 sinnum algengari hjá þeim sem reykja pakka á dag.', b: '291, 292', r: ['chakra10', 'christen96'] } },
    { id: 'fostur', n: 'Fóstur', p: [0.05, 0.85, 0.7], hl: 90, sv: 'blettur', blettur: 0.25, m: 'Barnið fæðist léttara', med: { h: 'Minna súrefni og næring', x: 'Nikótín herpir æðar og kolmónoxíð tekur sæti súrefnis. Barnið vex hægar. Fósturlát, fyrirburafæðing og dauði í kringum fæðingu eru algengari ef móðirin reykir.', r: ['bnikrd', 'bnikme'] } },
    { id: 'bein', n: 'Bein', p: [-0.9, -0.2, 0.1], hl: -90, lif: ['beinmergur'], m: 'Beinþynning', med: { h: 'Beinin missa styrk', x: 'Reykingar eru meðal áhættuþátta beinþynningar.', b: '151' } },
  ],
  brad: [
    { id: 'brjost', n: 'Brjóstverkur', p: HJ, hl: 90, lif: ['hjarta'], m: 'Þrýstingur eða verkur fyrir brjósti', med: { h: 'Getur verið kransæðastífla', x: 'Reykingar eru helsti áhættuþáttur kransæðasjúkdóms. Hringdu strax, ekki bíða og sjá til.', b: '355' } },
    { id: 'lomun', n: 'Lömun', p: HOFUD, hl: 90, lif: ['heili'], m: 'Lömun, skakkt andlit, óskýrt tal', med: { h: 'Getur verið heilablóðfall', x: 'Taugafrumur geta skaðast varanlega eftir fjórar mínútur án súrefnis.', b: '245, 255' } },
    { id: 'blod', n: 'Blóð í hósta', p: LU, hl: -90, lif: ['lungu'], m: 'Blóð í hósta eða þung andnauð', med: { h: 'Þarf að skoða strax', x: 'Langvinnur hósti, blóð í uppgangi og mæði eru meðal einkenna lungnakrabbameins. Hringdu í 112 ef þú nærð ekki andanum.', b: '451' } },
    EITRUN('Barn sem borðar sígarettu eða stubb getur fengið eitrun. Flest þeirra fá lítil eða engin einkenni en sum verða alvarlega veik. Hringdu í Eitrunarmiðstöð eða 112.', ['nikborn']),
  ],
  tolur: [
    { id: 'fikn', n: 'Fíkn', p: HOFUD, lyf: 68, hopur: 'Áætlun út frá könnun í Bandaríkjunum meðal fólks sem hafði notað tóbak.', rh: ['kokfikn'], h: 'Tveir af hverjum þremur ánetjast', x: 'Í sömu könnun var talan 23 af 100 fyrir áfengi og 21 af 100 fyrir kókaín.', r: ['kokfikn'], yfir: 'Já, það er hægt að hætta. Fráhvörfin eru verst fyrstu vikuna og ganga að mestu yfir á 2 til 4 vikum.', ry: ['nikfra'] },
    { id: 'krabbi', n: 'Lungnakrabbamein', p: LU, lyf: 85, hopur: 'Af hverjum 100 sem deyja úr lungnakrabbameini. Talan er frá Bandaríkjunum.', rh: ['islami25'], h: '85 af 100 dauðsföllum eru vegna reykinga', x: 'Meinið greinist oft seint. Í Danmörku, Finnlandi, Noregi og Svíþjóð lifðu 16 til 27 af hverjum 100 körlum og 26 til 33 af hverjum 100 konum í fimm ár eða lengur á árunum 2016 til 2020. Tortora segir 10 til 15%.', b: '451', r: ['tichanek23'], yfir: 'Þeir sem hætta fyrir fertugt losna við um 90% af þeirri auknu dánartíðni sem fylgir því að halda áfram.', ry: ['nikaevi'], alv: true },
    { id: 'daudi', n: 'Dauðsföll', p: HJ, lyf: 20, hopur: 'Af öllum dauðsföllum í Bandaríkjunum. Talan er úr námsbókinni.', rh: ['bok'], h: 'Eitt af hverjum fimm dauðsföllum', x: 'Þeir sem reykja lifa að meðaltali að minnsta kosti tíu árum skemur en þeir sem aldrei hafa reykt. Í heiminum öllum er um eitt af hverjum tíu dauðsföllum fullorðinna rakið til reykinga.', b: '445', r: ['nikaevi', 'bnikrd'], alv: true },
  ],
}
const veip: Vara = {
  id: 'veip', n: 'Veip',
  ferd: [LOFT('Gufan fer ofan í lungu', 'Vökvinn er hitaður en ekkert brennur. Þess vegna er ekkert tóbakstjara. Í gufunni eru samt nikótín, bragðefni og í sumum tilvikum málmar og önnur skaðleg efni.', undefined, ['nikeit', 'nikyf']), { ...hjarta(), h: 'Beint í slagæðarnar', x: 'Blóð frá lungunum fer beint í vinstri hlið hjartans og þaðan út um allt. Nikótínið sleppur fram hjá lifrinni í fyrstu umferð.' }, HEILINN, ...ENDIR],
  skref: [
    { t: 'Ferðin', g: 'ferd' }, VIDTAKI, HRADI('Tæki og vökvar eru mjög misjöfn.'), FIKNIN,
    bif('bifharVeip', [BIF0, { n: 'Gufa', h: 'Slímið þykknar', x: 'Gufa með nikótíni þurrkaði yfirborðið og þykkti slímið í frumum úr mönnum. Hjá kindum hægði á slímflæðinu. Ein lítil rannsókn á fólki sá þó hraðara flæði rétt á eftir.', r: ['nikslim', 'nikmcc'] }, { n: LANGT, h: 'Hreinsunin gengur hægar', x: 'Hjá þeim sem veipuðu tók slímið í nefinu 14 mínútur að berast sína leið en 11 hjá þeim sem hvorki reyktu né veipuðu. Það var svipað og hjá reykingafólki.', r: ['niknef'] }], 'Veip er nýlegt. Enginn veit enn hvað gerist eftir 30 eða 40 ár.'),
    { t: 'Líkaminn', g: 'likami' }, { t: 'Í tölum', g: 'tolur' }, { t: 'Bráð hætta', g: 'brad' },
  ],
  ahrif: [HEILI, hjartad('Nikótín örvar sympatíska kerfið, líka án reyks. Púls og blóðþrýstingur geta hækkað. Áhættan er talin minni en af reykingum en langtímagögn vantar.', ['nikyf', 'niksnus', 'nikhj'], '365'), ADH],
  langt: [
    MEDGANGA,
    { id: 'lungu', n: 'Lungu', p: LU, hl: -90, lif: ['lungu'], m: 'Meiri líkur á astma', med: { h: 'Lungun finna fyrir gufunni', x: 'Í samantekt níu rannsókna voru líkur á astma um 30% meiri hjá þeim sem veipa. Slíkar rannsóknir sýna tengsl en sanna ekki orsök, og margir höfðu líka reykt.', r: ['nikyf'] } },
    UNG,
    { id: 'aedar', n: 'Æðar', p: [0.1, 2, 0.4], hl: -90, sv: 'aedar', m: 'Æðaþelið starfar verr', med: { h: 'Æðarnar verða stífari', x: 'Rannsóknir hafa séð verri starfsemi æðaþels og virkari blóðflögur. Óvíst er hve mikið það eykur hættu á hjartaáfalli.', r: ['nikyf'] } },
    { id: 'munnur', n: 'Munnur', p: MUN, hl: 90, sv: 'blettur', blettur: 0.2, m: 'Bólga í tannholti', med: { h: 'Tannholdið líður fyrir', x: 'Níu rannsóknir sáu verri heilsu tannholds hjá þeim sem veipa.', r: ['nikyf'] } },
  ],
  brad: [
    { id: 'andnaud', n: 'Andnauð', p: LU, hl: -90, lif: ['lungu'], m: 'Andnauð, hósti, hiti', med: { h: 'Bráður lungnaskaði', x: 'Árið 2019 veiktist fjöldi fólks alvarlega í lungum eftir veip. Í 48 af 51 sjúklingi fannst E-vítamínasetat í lungnavökva. Flestir höfðu notað vökva með THC.', r: ['nikevali'] } },
    EITRUN('Vökvinn er sterkur og lítið þarf til. Tveggja ára barn sem drakk hann fékk krampa og hætti að anda sjálft. Geymið vökva læstan og hringið strax í 112.', ['nikeitr', 'nikborn']),
    ...OF_MIKID,
  ],
  tolur: [
    { id: 'fikn', n: 'Merki um fíkn', p: HOFUD, lyf: 70, hopur: 'Fólk 13 til 24 ára í Bandaríkjunum sem hafði aðeins veipað síðustu 30 daga. Talan var yfir 70%.', rh: ['nikungf'], h: 'Yfir 70 af 100 höfðu merki um fíkn', x: 'Nóg var að svara einni spurningu játandi, til dæmis um sterka löngun. Þetta er því ekki sama mæling og greining á fíkn.', r: ['nikungf'], yfir: 'Já. Fráhvörf eftir tóbak ganga að mestu yfir á 2 til 4 vikum.', ry: ['nikfra'] },
  ],
}
const pudi: Vara = {
  id: 'pudi', n: 'Púði',
  ferd: [{ ...hjarta(), h: 'Úr munninum í blóðið', x: 'Púðinn liggur undir vörinni. Nikótínið seytlar gegnum slímhúðina og fer með bláæðum til hjartans. Það sem er kyngt fer hina leiðina, um meltingarveg og lifur.' }, HEILINN, ...ENDIR],
  skref: [
    { t: 'Ferðin', g: 'ferd' }, VIDTAKI, HRADI('Mikið af gögnum um púða kemur úr rannsóknum sem tóbaksiðnaðurinn kostaði.'), FIKNIN,
    { t: 'Gómurinn', g: 'sena', sena: 'gomur', lykill: [['#ffd24a', 'Nikótín'], ['#cf2f35', 'Æðar']], smatt: 'Púðar með nikótíni en engu tóbaki. Rannsóknir á munnholi eru fáar og litlar: þrjár með alls 190 manns, allar með mikla hættu á skekkju.', st: [
      { n: AN, h: 'Slímhúðin er þunn', x: 'Undir vörinni er slímhúð sem ver tannholdið. Stutt er niður í æðarnar.', b: '459, 460' },
      { n: 'Púði undir vör', h: 'Nikótínið fer beint í gegn', x: 'Nikótín síast úr púðanum, gegnum slímhúðina og út í blóðið. Munnþurrkur og særindi eru algeng.', r: ['nikpudi2', 'nikgom'] },
      { n: LANGT, h: 'Slímhúðin breytist', x: 'Þar sem púðinn liggur verður slímhúðin hrukkótt og hvítleit. Breytingin virðist meiri eftir því sem púðarnir eru fleiri og notkunin lengri.', r: ['nikgom'] }] },
    { t: 'Líkaminn', g: 'likami' }, { t: 'Bráð hætta', g: 'brad' },
  ],
  ahrif: [HEILI, hjartad('Nikótín örvar sympatíska kerfið, líka án reyks. Púls og blóðþrýstingur geta hækkað. Áhættan er talin minni en af reykingum en langtímagögn vantar.', ['nikyf', 'niksnus', 'nikhj'], '365'), ADH],
  langt: [
    MEDGANGA,
    { id: 'munnur', n: 'Munnur', p: MUN, hl: 90, sv: 'blettur', blettur: 0.2, m: 'Hvítir blettir og særindi', med: { h: 'Skemmdin er undir vörinni', x: 'Hvítleitar breytingar, blöðrur á tannholdi og munnþurrkur hafa sést. Enginn veit enn hvað gerist eftir áratugi.', r: ['nikgom'] } },
    UNG,
    { id: 'hjarta', n: 'Hjarta', p: HJ, hl: 90, lif: ['hjarta'], m: 'Óvissa um hjartað', med: { h: 'Reyklaust er ekki áhættulaust', x: 'Hjá þeim sem nota sænskt munntóbak sjást fleiri dauðsföll af völdum hjartaáfalls og hjartabilunar. Nikótínið er talið eiga þátt í því. Langtímarannsóknir á nýju púðunum vantar.', r: ['niksnus'] } },
  ],
  brad: [
    EITRUN('Tilkynningum um börn sem gleyptu púða fjölgaði um 763% í Bandaríkjunum frá 2020 til 2023. Veikindin voru oftar alvarleg en af öðrum nikótínvörum. Hringdu strax í 112.', ['nikborn']),
    ...OF_MIKID,
  ],
  tolur: [],
}

export const nikotin: Efni = {
  id: 'nikotin', n: 'Nikótín', virkt: 'Nikótín', flokkur: 'orvandi', lina: 'Sígaretta, veip og púði', leit: 'tóbak sígarettur vape rafretta munntóbak nikótínpúðar', litur: '#ffd24a', stadir: [AN, NU, LANGT],
  vorur: [sigaretta, veip, pudi],
  mark: { skra: 'nikotin', teg: 'klorid', skali: 0.86, y: -1.15, himna: 1.35, litir: ['#7fa6d8', '#34517f', '#b4c8e6'], n: ['Nikótínviðtaki', [1.5, 1.7, 0.3], 60], inn: ['#7ee0a0', 'Natríum'], ut: ['#ff9d4a', 'Asetýlkólín'], lyf: ['Nikótín', -100], uti: 'Utan frumu', inni: 'Inni í taugafrumu' },
  spurn: [
    { q: 'Á hvaða viðtaka sest nikótín?', o: ['Viðtaka fyrir asetýlkólín', 'Viðtaka fyrir dópamín', 'Viðtaka fyrir serótónín', 'Viðtaka fyrir GABA'], x: 'Nikótín passar í sama sæti og asetýlkólín og opnar göng fyrir jónir.', b: '234', r: ['nikbygg'] },
    { q: 'Hvers vegna verður reykingafólk móðara en aðrir?', o: ['Kolmónoxíð tekur sæti súrefnis á blóðrauðanum', 'Nikótín eyðir rauðum blóðkornum', 'Reykur víkkar berklingana of mikið', 'Lungun framleiða of mikið súrefni'], x: 'Kolmónoxíð binst 200 til 250 sinnum fastar en súrefni. Nikótín þrengir líka fínustu berklingana.', b: 'Gu 501; 445' },
    { q: 'Hvað skilur púða helst frá sígarettu?', o: ['Nikótínið kemur hægar og enginn reykur fer í lungun', 'Púðinn inniheldur ekki nikótín', 'Nikótínið fer aldrei í heilann', 'Púðinn veldur ekki fíkn'], x: 'Hámarkið kom eftir 22 til 65 mínútur í rannsóknum. Sumir púðar skiluðu meira nikótíni í blóðið en sígaretta.', r: ['nikpudi1', 'nikpudi2'] },
    { q: 'Hvað gerist þegar bifhárin í berkjunum hætta að slá?', o: ['Slím og bakteríur sitja eftir í lungunum', 'Lungnablöðrurnar stækka strax', 'Súrefni binst fastar', 'Röddin dýpkar'], x: 'Færibandið stöðvast og hósti er eina leiðin til að losna við slímið.', b: '50, 445' },
    { q: 'Hvað er lungnaþemba?', o: ['Veggir lungnablaðra eyðast og flöturinn minnkar', 'Vökvi safnast í brjóstholið', 'Berkjurnar fyllast af blóði', 'Bakteríusýking í lungum'], x: 'Reykingar eru algengasta orsökin. Skemmdin gengur ekki til baka.', b: '445, 451' },
  ],
}
