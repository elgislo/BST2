/** Kannabis, reykt og borðað. Engir skammtar og engar notkunaraðferðir. */
import { hjarta, THVAG, type Ahrif, type Stod } from '../../lyfin/gogn'
import { AN, LANGT, VIMA, type Efni, type Skref, type Vara } from '../gerd'

type P3 = [number, number, number]
const HOFUD: P3 = [0.1, 7.5, 0.4], HJ: P3 = [0.25, 3.8, 0.6], LU: P3 = [-0.95, 3.9, 0.4]

/* ---------- Ferðin ---------- */
const HEILI: Stod = { id: 'heili', n: 'Heili', h: 'Lítið þarf til', x: 'Innan við 1% af efninu nær til heilans. Það dugar samt til að breyta boðum um nær allan heilann.', r: ['kakin'], vegur: 'heili', fra: 'virkt', til: 'virkt', lif: ['heili'] }
const UT: Stod = { id: 'nyru', n: 'Út aftur', h: 'Leifar í margar vikur', x: 'Niðurbrotsefnin fara út með hægðum og þvagi. Þau geta fundist í þvagi í margar vikur eftir mikla notkun, löngu eftir að víman er horfin.', r: ['kakin', 'kafita'], vegur: 'nyru', fra: 'ovirkt', til: 'ovirkt', lif: THVAG }
const REYKT: Stod[] = [
  { id: 'loft', n: 'Lungu', h: 'Úr reyk í blóð á augabragði', x: 'THC fer yfir í blóðið í lungnablöðrunum. Magnið í blóði er mest um 10 mínútum síðar.', b: '435', r: ['kakin'], vegur: 'loft', fra: 'virkt', til: 'virkt', lif: ['lungu'] },
  { ...hjarta(), h: 'Beint út í slagæðar', x: 'Blóð frá lungunum fer í vinstri hlið hjartans og þaðan út um allt. Efnið sleppur fram hjá lifrinni í fyrstu umferð.', b: '367' },
  HEILI,
  { id: 'lifur', n: 'Lifur', h: 'Fitan geymir, lifrin breytir', x: 'THC er mjög fituleysanlegt og sest í fituvef. Þaðan lekur það hægt til baka og lifrin brýtur það niður smátt og smátt.', r: ['kakin', 'kafita'], vegur: 'lifurslag', fra: 'virkt', til: 'ovirkt', hlut: 0.6, lif: ['lifur'] }, UT,
]
const BORDAD: Stod[] = [
  { id: 'magi', n: 'Magi', h: 'Ekkert virðist gerast', x: 'Efnið þarf að fara í gegnum meltinguna. Fólk finnur oft ekkert í hálftíma og stundum í allt að þrjá tíma. Það heldur þá að ekkert sé að gerast.', b: '467', r: ['kabordb', 'kaborda', 'bkangf'], vegur: 'magi', fra: 'tafla', til: 'virkt', lif: ['magi'] },
  { id: 'tharmar', n: 'Smáþarmar', h: 'Upptakan er óútreiknanleg', x: 'Aðeins um 4 til 12% af efninu komast út í blóðið. Það er mjög misjafnt milli fólks.', b: '470', r: ['kakin'], vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: ['skeifugorn', 'asgorn', 'dausgorn'] },
  { id: 'lifur', n: 'Lifur', h: 'Lifrin býr til annað virkt efni', x: 'Blóð frá þörmunum fer fyrst til lifrar. Hún breytir stórum hluta í 11-hýdroxý-THC sem veldur líka vímu. Miklu meira verður til af því en þegar efnið er reykt.', b: '470', r: ['kakin', 'kaor'], vegur: 'lifur', fra: 'virkt', til: 'virkt', lif: ['lifur'] },
  { ...hjarta(), x: 'Bæði THC og efnið úr lifrinni berast nú með blóðinu um allan líkamann.', b: '367' },
  HEILI, UT,
]

/* ---------- Sameiginleg skref ---------- */
const VIDTAKI: Skref = { t: 'Viðtakinn', g: 'mark', lykill: [['#ffd24a', 'THC'], ['#7fd0ff', 'cAMP']], smatt: 'Raunveruleg bygging CB1-viðtaka úr mönnum, skorin í tvennt. Mæling með THC sjálfu er ekki til. THC er því sett á staðinn þar sem náskylt efni með sömu grind, HU-210, mældist.', st: [
  { n: AN, h: 'Viðtaki fyrir efni líkamans', x: 'Heilinn býr sjálfur til endókannabínóíð. Þau setjast á CB1-viðtaka þegar þarf að róa taugamót.', r: ['kaaftur'] },
  { n: VIMA, h: 'THC notar sama viðtaka', x: 'THC sest í viðtakann og G-prótein losnar. Minna cAMP myndast og taugaendinn sendir færri boð.', r: ['kabygg', 'kanidur'] }] }
const BREMSAN: Skref = { t: 'Bremsan', g: 'sena', sena: 'bremsan', lykill: [['#ff9ad0', 'Boðefni'], ['#5fd0ff', 'Endókannabínóíð'], ['#a6e05a', 'THC']], smatt: 'Skýringarmynd. Sýnt er að 2 af 8 viðtökum hverfi. Mælda fækkunin var bundin við heilabörkinn.', st: [
  { n: AN, h: 'Bremsa sem fer öfuga leið', x: 'Þegar næsta fruma fær nóg af boðum sendir hún endókannabínóíð til baka. Þau setjast á taugaendann og hann hægir á sér í stutta stund.', r: ['kaaftur'] },
  { n: VIMA, h: 'Bremsan festist', x: 'THC situr á viðtökunum án þess að nokkur hafi beðið um það. Boðin dofna, líka í drekanum þar sem minningar verða til. Þess vegna gleymir fólk því sem það var að heyra.', r: ['kanidur', 'kacb1', 'kaminni'] },
  { n: LANGT, h: 'Heilinn fækkar viðtökum', x: 'Hjá þeim sem reyktu daglega voru færri CB1-viðtakar í heilaberki. Þá þarf meira efni til að finna það sama. Viðtakarnir voru aftur orðnir jafn margir eftir um fjórar vikur án kannabis.', r: ['kanidur'] }] }
const HRADINN: Skref = { t: 'Hraðinn', g: 'sena', sena: 'hradikan', lykill: [['#a6e05a', 'Reykt'], ['#ffb057', 'Borðað']], smatt: 'Ferlarnir eru einfaldaðir og sýna tímann, ekki mælt magn.', st: [
  { n: 'Reykt', h: 'Víman kemur á mínútum', x: 'Efnið fer beint úr lungum í blóð. Víman er samt ekki mest fyrr en magnið í blóðinu er farið að falla. Hún varir í tvo til þrjá tíma.', r: ['kakin', 'bkanme', 'bkanrd'] },
  { n: 'Borðað', h: 'Seint og miklu lengur', x: 'Áhrifin ná oft ekki hámarki fyrr en eftir 1,5 til 3 tíma og geta varað í allt að 12 tíma. Biðin er hættuleg. Sumir fá sér meira áður en fyrsta skammtsins gætir og veikjast.', r: ['kabordb', 'kaborda'] }] }
const FITAN: Skref = { t: 'Fitan', g: 'sena', sena: 'fitan', lykill: [['#a6e05a', 'THC'], ['#d8362f', 'Rauð blóðkorn']], smatt: 'Fjöldi sameinda er til skýringar. Tíminn fer eftir því hve oft og lengi efnið var notað.', st: [
  { n: 'Rétt eftir', h: 'Fitan sogar efnið í sig', x: 'THC er mjög fituleysanlegt. Það fer hratt úr blóðinu inn í fituvef.', r: ['kakin', 'kafita'] },
  { n: 'Dögum seinna', h: 'Geymsla í fitunni', x: 'Víman er löngu horfin en efnið er enn í líkamanum. Því oftar sem það er notað því meira safnast upp.', r: ['kafita'] },
  { n: 'Vikum seinna', h: 'Lekur hægt út', x: 'Fitan skilar efninu smám saman aftur í blóðið. Hjá fólki sem notaði mikið fannst THC í þvagi í allt að 24 daga.', r: ['kafita'] }] }
const BIFHARIN: Skref = { t: 'Bifhárin', g: 'sena', sena: 'bifharKan', lykill: [['#ffe0c8', 'Bifhár'], ['#cfe6b0', 'Slím']], smatt: 'Fjöldi hára á myndinni er til skýringar.', st: [
  { n: AN, h: 'Færiband upp úr lungunum', x: 'Slímið fangar ryk og bakteríur. Bifhárin slá í takt og ýta því upp í kok.', b: '435' },
  { n: 'Reykur', h: 'Reykur er reykur', x: 'Reykurinn ertir slímhúðina í berkjunum þótt ekkert tóbak sé í honum.', r: ['kalungu'] },
  { n: LANGT, h: 'Hósti og uppgangur', x: 'Bifhár hverfa og slím safnast fyrir. Hósti og uppgangur fylgja en lagast oft ef fólk hættir. Tengsl við lungnakrabbamein eru óljós.', r: ['kalungu'] }] }

/* ---------- Líkaminn ---------- */
const AHRIF: Ahrif[] = [
  { id: 'heili', n: 'Heili', p: HOFUD, hl: 90, lif: ['heili'], m: 'Gleymska, stundum ofsahræðsla', an: { h: 'Minningar festast', x: 'Drekinn í gagnaugablaðinu á stóran þátt í að búa til nýjar minningar.', b: '253' }, med: { h: 'Þráðurinn slitnar', x: 'Fólk man verr það sem gerist í vímunni. THC getur líka valdið ofsóknarkennd og ofskynjunum hjá heilbrigðu fólki.', r: ['kaminni', 'kathc'] } },
  { id: 'hreyfing', n: 'Hreyfing', p: [-0.3, 6.75, -0.2], hl: -90, lif: ['heili'], m: 'Hægari viðbrögð', an: { h: 'Fínstilltar hreyfingar', x: 'Litli heilinn ber saman það sem þú ætlar að gera og það sem gerist, og fínstillir hreyfingarnar.', b: '251' }, med: { h: 'Hættulegt í umferðinni', x: 'Mikið er af CB1-viðtökum í litla heila og djúpkjörnum. Líkur á árekstri voru nærri tvöfalt meiri hjá þeim sem óku eftir kannabis.', r: ['kacb1', 'kaakstur'] } },
  { id: 'augu', n: 'Augu og munnur', p: [0.27, 6.78, 0.85], hl: 100, sv: 'blettur', blettur: 0.16, m: 'Rauð augu og munnþurrkur', med: { h: 'Sést utan á fólki', x: 'Æðar í augunum víkka og þau verða rauð. Munnþurrkur og aukin matarlyst eru líka algeng.', r: ['kagjorg', 'bkanrd'] } },
  { id: 'hjarta', n: 'Hjarta', p: HJ, hl: 90, lif: ['hjarta'], m: 'Hraður hjartsláttur', an: { h: 'Rólegur taktur', x: 'Hjartað slær á eigin takti.', b: '359, 360' }, med: { h: 'Púlsinn rýkur upp', x: 'Hjartað slær 20 til 30 slögum hraðar á mínútu, mest 10 til 15 mínútum eftir að THC í blóði nær hámarki. Blóðþrýstingur getur fallið þegar staðið er upp og þá svimar fólk.', r: ['kapuls', 'bkangf'] } },
  { id: 'ondun', n: 'Heilastofn', p: [0.05, 6.5, 0.3], hl: 90, sv: 'heilastofn', m: 'Fáir viðtakar hér', an: { h: 'Heilastofninn stýrir öndun', x: 'Taugafrumur í mænukylfu stýra grunntakti öndunar.', b: '446' }, med: { h: 'Öndunin stöðvast sjaldan', x: 'Fáir CB1-viðtakar eru í heilastofni. Þess vegna bælir kannabis öndun sjaldan, ólíkt ópíóíðum. Þetta verndar ekki lítil börn og á ekki við um gerviefni eins og spice.', r: ['bkanrd', 'bkangf', 'kaborn'] } },
]
const langt = (reykt: boolean): Ahrif[] => [
  { id: 'gedrof', n: 'Geðrof', p: HOFUD, hl: 90, lif: ['heili'], m: 'Meiri hætta á geðrofi', med: { h: 'Raunveruleikinn brenglast', x: 'Líkur á geðrofssjúkdómi voru þrefalt meiri hjá þeim sem notuðu kannabis daglega og nærri fimmfalt meiri ef efnið var sterkt. Mikil notkun á unglingsárum tengist líka geðsjúkdómum síðar. Ekki er sannað að kannabis sé eina orsökin.', r: ['kagedrof', 'kagedrofb', 'bkanrd'] } },
  { id: 'minni', n: 'Nám og minni', p: [-0.3, 7.1, 0.3], hl: -90, lif: ['heili'], m: 'Erfiðara að læra', med: { h: 'Námið verður þyngra', x: 'Ungt fólk sem hætti lærði orð betur strax eftir viku. Rannsóknum ber ekki saman um hvort greind minnkar til lengri tíma.', r: ['kaminnib', 'kaiq', 'kaiqb'] } },
  { id: 'fikn', n: 'Fíkn', p: [0.12, 6.95, 0.1], hl: 90, lif: ['heili'], m: 'Pirringur og svefnleysi án efnis', med: { h: 'Kannabis getur valdið fíkn', x: 'Þegar hætt er geta komið pirringur, kvíði, svefnleysi og lystarleysi.', r: ['kafrah'] } },
  { id: 'hjarta', n: 'Hjarta og æðar', p: HJ, hl: 90, lif: ['hjarta'], m: 'Fleiri hjartaáföll og heilablóðföll', med: { h: 'Tengsl við hjartaáföll', x: 'Hjá þeim sem notuðu kannabis daglega voru líkur á hjartaáfalli um 25% meiri og á heilablóðfalli um 42% meiri. Þetta sýnir tengsl en sannar ekki orsök.', r: ['kahjarta'] } },
  { id: 'magi', n: 'Uppköst', p: [0.45, 2.6, 0.6], hl: 90, lif: ['magi'], m: 'Köst með stöðugum uppköstum', med: { h: 'Uppköst sem koma aftur og aftur', x: 'Sumir sem nota mikið fá slæm uppköst í köstum. Heit böð lina þau oft. Þetta lagast yfirleitt aðeins ef fólk hættir.', r: ['kauppkost'] } },
  ...(reykt ? [{ id: 'lungu', n: 'Lungu', p: LU, hl: -90, lif: ['lungu'], m: 'Langvinnur hósti', med: { h: 'Bólga í berkjum', x: 'Hósti, uppgangur og surg fyrir brjósti eru algengari hjá þeim sem reykja kannabis.', r: ['kalungu'] } } as Ahrif] : []),
  { id: 'fostur', n: 'Meðganga', p: [0.05, 0.85, 0.6], hl: -90, sv: 'blettur', blettur: 0.3, m: 'Minna barn við fæðingu', med: { h: 'Fóstrið fær efnið líka', x: 'Börn mæðra sem notuðu kannabis á meðgöngu voru oftar lítil miðað við meðgöngulengd.', r: ['kamedg'] } },
]
const SPICE: Ahrif = { id: 'spice', n: 'Gerviefni', p: [0.12, 6.95, 0.1], hl: 90, lif: ['heili'], m: 'Krampar eða meðvitundarleysi', med: { h: 'Gervikannabis er annað efni', x: 'THC kveikir aðeins að hluta á CB1-viðtakanum en mörg gerviefni gera það miklu sterkar. Efni eins og spice geta valdið krömpum, hjartsláttartruflunum og dauða. Hringdu strax í 112.', r: ['kagervi', 'bkanme'] } }
const GEDROF: Ahrif = { id: 'gedrof', n: 'Geðrof', p: HOFUD, hl: 90, lif: ['heili'], m: 'Ofskynjanir eða mikil hræðsla', med: { h: 'Fólk getur orðið sér hættulegt', x: 'Vertu hjá manneskjunni, talaðu rólega og hafðu hljótt í kring. Hringdu í 112 ef hún er í hættu eða hræðslan gengur ekki yfir.', r: ['kathc'] } }
const BRJOST: Ahrif = { id: 'brjost', n: 'Brjóstverkur', p: HJ, hl: 90, lif: ['hjarta'], m: 'Verkur fyrir brjósti', med: { h: 'Getur verið hjartaáfall', x: 'Ekki gera ráð fyrir að þetta sé bara kvíði. Hringdu í 112.', b: '355', r: ['kahjarta'] } }
const BARN: Ahrif = { id: 'barn', n: 'Barn borðar', p: [0.45, 2.6, 0.6], hl: 90, lif: ['magi'], m: 'Barn sem er sljótt eða vaknar illa', med: { h: 'Lítur út eins og sælgæti', x: 'Börn sem borða kannabis geta misst meðvitund, fengið krampa og andað of hægt. Í Kanada voru 581 barn lagt inn á nokkrum árum og meðalaldurinn var 3,6 ár. Hringdu strax í 112.', r: ['kaborn'] } }
const UPPKOST: Ahrif = { id: 'thurrkur', n: 'Uppköst', p: [0.1, 1.9, 0.6], hl: -90, lif: ['magi'], m: 'Uppköst sem hætta ekki', med: { h: 'Líkaminn þornar upp', x: 'Stöðug uppköst valda vökvatapi og það þarf að meðhöndla á spítala.', r: ['kauppkost'] } }
const TOLUR: Vara['tolur'] = [
  { id: 'fikn', n: 'Fíkn', p: HOFUD, lyf: 9, hopur: 'Áætlun út frá könnun í Bandaríkjunum meðal fólks sem hafði notað kannabis.', rh: ['kokfikn'], h: 'Um einn af hverjum ellefu ánetjast', x: 'Aðrar rannsóknir fá 20 til 25 af 100. Af þeim sem nota kannabis daglega verður um helmingur háður. Styrkur kannabis í Bandaríkjunum þrefaldaðist um það bil frá 1996 til 2014, svo talan gæti verið hærri í dag.', r: ['bkanme', 'kasterkt'] },
  { id: 'frahvorf', n: 'Fráhvörf', p: [-0.3, 7.1, 0.3], lyf: 47, hopur: 'Fólk sem notaði kannabis reglulega eða var háð því. Samantekt margra rannsókna.', rh: ['kafrah'], h: 'Nærri helmingur fékk fráhvörf', x: 'Pirringur, kvíði, svefnleysi og eirðarleysi eru meðal algengustu einkennanna.', r: ['kafrah'] },
]
const LOK: Skref[] = [{ t: 'Líkaminn', g: 'likami' }, { t: 'Í tölum', g: 'tolur' }, { t: 'Bráð hætta', g: 'brad' }]

const BRAD = [BARN, GEDROF, BRJOST, SPICE, UPPKOST]
const reykt: Vara = { id: 'reykt', n: 'Reykt', ferd: REYKT, skref: [{ t: 'Ferðin', g: 'ferd' }, VIDTAKI, BREMSAN, HRADINN, BIFHARIN, FITAN, ...LOK], ahrif: AHRIF, langt: langt(true), brad: BRAD, tolur: TOLUR }
const bordad: Vara = { id: 'bordad', n: 'Borðað', ferd: BORDAD, skref: [{ t: 'Ferðin', g: 'ferd' }, VIDTAKI, BREMSAN, HRADINN, FITAN, ...LOK], ahrif: AHRIF, langt: langt(false), brad: BRAD, tolur: TOLUR }

/* ---------- CBD og HHC ---------- */
const CBD_FERD: Stod[] = [
  { id: 'magi', n: 'Magi', h: 'Olía, hylki eða gúmmí', x: 'CBD, kannabídíól, er unnið úr kannabisplöntunni. Það er selt sem olía og í ýmsum vörum. Í Bandaríkjunum er það líka skráð lyf við tveimur sjaldgæfum gerðum flogaveiki.', b: '467', r: ['bkanrd2'], vegur: 'magi', fra: 'tafla', til: 'virkt', lif: ['magi'] },
  { id: 'tharmar', n: 'Smáþarmar', h: 'Út í blóðið', x: 'CBD fer úr meltingarveginum út í blóðið. Það leysist illa í vatni, eins og THC.', b: '470', r: ['bkanrd'], vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: ['skeifugorn', 'asgorn', 'dausgorn'] },
  { id: 'lifur', n: 'Lifur', h: 'Hefur áhrif á lifrarensímin', x: 'CBD breytir virkni ensíma í lifrinni sem brjóta niður lyf. Önnur lyf geta þá virkað meira eða minna en til stóð.', b: '488', r: ['bkanrd'], vegur: 'lifur', fra: 'virkt', til: 'virkt', lif: ['lifur'] },
  { ...hjarta(), x: 'CBD berst með blóðinu um allan líkamann.', b: '367' },
  { id: 'heili', n: 'Heili', h: 'Engin víma', x: 'CBD veldur ekki vímu eins og THC. Það binst CB1- og CB2-viðtökum illa og ekki er vitað nákvæmlega hvernig það virkar.', r: ['bkanrd', 'bkanrd2'], vegur: 'heili', fra: 'virkt', til: 'virkt', lif: ['heili'] },
  { ...UT, h: 'Út aftur', x: 'Niðurbrotsefnin fara út með hægðum og þvagi.', r: ['bkanrd'] },
]
const CBD_A: Ahrif[] = [
  { id: 'heili', n: 'Heili', p: HOFUD, hl: 90, lif: ['heili'], m: 'Engin víma', an: { h: 'Taugafrumurnar í jafnvægi', x: 'Í heila sem starfar eðlilega senda taugafrumurnar ekki allar boð í einu.', b: '234' }, med: { h: 'Færri flog, engin víma', x: 'CBD hefur áhrif gegn flogum. Í slembirannsókn á börnum með Dravet-heilkenni fækkaði flogum meira á CBD en lyfleysu, en aukaverkanir voru líka algengari.', r: ['bkanrd', 'cbddrav'] } },
  { id: 'lifur', n: 'Lifur', p: [-0.8, 2.75, 0.6], hl: -90, lif: ['lifur'], m: 'Breytir áhrifum lyfja', med: { h: 'Milliverkanir við lyf', x: 'CBD hefur áhrif á lifrarensímin sem brjóta niður lyf. Sá sem tekur lyf ætti að segja lækni frá CBD.', r: ['bkanrd'] } },
]
const cbd: Vara = { id: 'cbd', n: 'CBD', virkt: 'CBD', ferd: CBD_FERD, skref: [{ t: 'Ferðin', g: 'ferd' }, { t: 'Líkaminn', g: 'likami' }], ahrif: CBD_A, langt: [CBD_A[1]], brad: [], tolur: [] }

const HHC_VIDTAKI: Skref = { ...VIDTAKI, lykill: [['#ffd24a', 'THC'], ['#7fd0ff', 'cAMP']], smatt: 'Raunveruleg bygging CB1-viðtaka úr mönnum, skorin í tvennt. Engin mæld bygging er til með HHC, svo myndin sýnir THC á staðnum þar sem náskylt efni mældist.', st: [
  VIDTAKI.st![0],
  { n: VIMA, h: 'HHC kveikir á sama viðtaka', x: 'HHC er búið til úr CBD með efnahvörfum. Í frumutilraunum kveikti það að hluta á CB1-viðtakanum, eins og THC. HHC er til í tveimur gerðum sem eru ólíkar á einum stað í sameindinni. Önnur þeirra er miklu virkari.', r: ['hhcvirk', 'hhcsmid'] }] }
const hhc: Vara = {
  id: 'hhc', n: 'HHC', virkt: 'HHC', ferd: [{ ...REYKT[0], h: 'Selt sem löglegt kannabis', x: 'HHC er selt í veipum, gúmmíi og kannabisblómum með litlu THC. Í byrjun árs 2024 hafði það fundist í 24 Evrópulöndum.', b: undefined, r: ['hhcvirk'] }, ...REYKT.slice(1)],
  skref: [{ t: 'Ferðin', g: 'ferd' }, HHC_VIDTAKI, { t: 'Líkaminn', g: 'likami' }, { t: 'Bráð hætta', g: 'brad' }], ahrif: AHRIF, langt: langt(false), brad: BRAD, tolur: [],
}

export const kannabis: Efni = {
  id: 'kannabis', n: 'Kannabis', virkt: 'THC', flokkur: 'kannabis', lina: 'Reykt, borðað og HHC', leit: 'gras hass maríjúana hampur edibles spice hhc hexahýdrókannabínól', litur: '#a6e05a', stadir: [AN, VIMA, LANGT], vorur: [reykt, bordad, hhc],
  mark: { skra: 'kannabis', teg: 'orvi', deyfir: true, skali: 0.72, y: 0.8, himna: 1.6, litir: ['#9a86d8', '#43306e', '#d9cff4'], n: ['CB1-viðtaki', [1.1, 1.3, 0.3], 60], inn: ['#7fd0ff', 'cAMP'], lyf: ['THC', -120], uti: 'Utan frumu', inni: 'Inni í taugaenda' },
  spurn: [
    { q: 'Á hvaða viðtaka sest THC í heilanum?', o: ['CB1', 'GABA-A', 'μ-viðtaka', 'Nikótínviðtaka'], x: 'CB1-viðtakar eru aðallega á taugaendum og draga úr losun boðefna.', r: ['kanidur'] },
    { q: 'Hvað er óvenjulegt við endókannabínóíð?', o: ['Þau berast öfuga leið yfir taugamótin', 'Þau eru geymd í hvatberum', 'Þau opna natríumgöng', 'Þau myndast aðeins í lifur'], x: 'Fruman sem tekur við boðunum sendir þau til baka á taugaendann.', r: ['kaaftur'] },
    { q: 'Hvers vegna veikist fólk oft af því að borða kannabis?', o: ['Áhrifin koma seint og fólk fær sér meira', 'Maginn brýtur THC niður í nikótín', 'Efnið fer beint í lungun', 'Það fer aldrei út í blóðið'], x: 'Hámarkið kemur oft eftir 1,5 til 3 tíma og áhrifin geta varað í allt að 12 tíma.', r: ['kabordb', 'kaborda'] },
    { q: 'Hvers vegna finnst THC í þvagi löngu eftir að víman er horfin?', o: ['Það geymist í fituvef og lekur hægt út', 'Nýrun búa það til', 'Það festist við bein', 'Hjartað geymir það'], x: 'THC er mjög fituleysanlegt og fitan skilar því smám saman.', r: ['kafita'] },
    { q: 'Hvað gerðist við CB1-viðtaka hjá þeim sem reyktu daglega og hættu svo?', o: ['Þeim fjölgaði aftur á um fjórum vikum', 'Þeir hurfu alveg', 'Þeir breyttust í dópamínviðtaka', 'Þeim fækkaði enn meira'], x: 'Færri viðtakar mældust í heilaberki en fjöldinn var aftur eðlilegur eftir um fjórar vikur.', r: ['kanidur'] },
  ],
}

/** CBD sem sér efni undir Annað. */
export const cbdEfni: Efni = {
  id: 'cbd', n: 'CBD', virkt: 'CBD', flokkur: 'annad', lina: 'Kannabídíól, án vímu', leit: 'kannabídíól cannabidiol cbd-olía', litur: '#a8d88a', stadir: [AN, VIMA, LANGT], vorur: [cbd],
  spurn: [
    { q: 'Veldur CBD vímu eins og THC?', o: ['Nei, það binst CB1-viðtökum illa', 'Já, sterkari en THC', 'Já, en aðeins reykt', 'Aðeins með áfengi'], x: 'CBD kemur úr sömu plöntu en veldur ekki vímu.', r: ['bkanrd', 'bkanrd2'] },
    { q: 'Hvers vegna getur CBD breytt áhrifum annarra lyfja?', o: ['Það hefur áhrif á lifrarensímin sem brjóta lyfin niður', 'Það eyðir lyfjunum í maganum', 'Það stöðvar nýrun', 'Það breytir sýrustigi blóðsins'], x: 'Önnur lyf geta þá virkað meira eða minna en til stóð.', r: ['bkanrd'] },
  ],
}
