/** Ópíóíðar: heróín og fentanýl. Verkunin er sú sama og er skrifuð einu sinni. Engir skammtar og engar notkunaraðferðir. */
import { hjarta, SMA, THVAG, type Ahrif, type Stod } from '../../lyfin/gogn'
import { AN, LANGT, VIMA, type Efni, type Skref, type Vara } from '../gerd'

type P3 = [number, number, number]
const HOFUD: P3 = [0.1, 7.5, 0.4], LUNGU: P3 = [-0.7, 4.1, 0.6], LI: P3 = [-0.8, 2.75, 0.6]

/* ---------- Sameiginlegt ---------- */
const NYRU: Stod = { id: 'nyru', n: 'Út aftur', h: 'Leifarnar fara út með þvagi', x: 'Lifrin gerir efnin vatnsleysanlegri svo að nýrun geti skilað þeim út.', b: '470, 505', vegur: 'nyru', fra: 'ovirkt', til: 'ovirkt', lif: THVAG }
const VIDTAKINN: Skref = { t: 'Viðtakinn', g: 'mark', lykill: [['#ffc23d', 'Fentanýl'], ['#ffe27a', 'cAMP']], smatt: 'Raunveruleg bygging μ-ópíóíðviðtakans úr mönnum með fentanýli og G-próteini, skorin í tvennt. Morfín, sem verður til úr heróíni, sest í sama vasa.', st: [
  { n: AN, h: 'Viðtaki fyrir endorfín', x: 'Líkaminn býr til eigin verkjastillandi efni, endorfín. Þau setjast á þennan viðtaka og draga úr sársauka.', b: '235', r: ['opmor'] },
  { n: VIMA, h: 'Taugafruman þaggar niður í sér', x: 'Morfín úr heróíni og fentanýl setjast í sama viðtaka og G-prótein losnar. Minna cAMP myndast og fruman sendir síður boð. Þetta gerist í verkjabrautum, umbunarkerfi og öndunarstöð á sama tíma. Fentanýl er 50 til 100 sinnum öflugra en morfín, svo miklu minna af því stöðvar öndun.', r: ['opbygg', 'opmor', 'opstyrk'] }] }
const ONDUN: Skref = { t: 'Öndunin', g: 'sena', sena: 'ondun', lykill: [['#ffc23d', 'Ópíóíði'], ['#fff0a0', 'Taugaboð'], ['#b7c0d8', 'Koltvísýringur']], smatt: 'Öndunartíðnin í vímu og ofskömmtun er sýnd til skýringar. Hvaða frumur í heilastofni ráða mestu er enn rannsakað, aðallega í dýrum.', st: [
  { n: AN, h: 'Heilastofninn man eftir að anda', x: 'Öndunarstöðin sendir boð niður þindartaugina. Þindin dregst saman og lungun fyllast. Þegar koltvísýringur hækkar í blóðinu herðir stöðin á önduninni.', b: '438, 446, 447' },
  { n: VIMA, h: 'Andardrátturinn verður hægur og grunnur', x: 'Ópíóíðviðtakar eru í öndunarstöðinni sjálfri. Hún sendir færri boð og svarar koltvísýringi verr. Manneskjan finnur ekki fyrir því.', r: ['ondop', 'opondun', 'girk'] },
  { n: 'Ofskömmtun', h: 'Heilinn gleymir að anda', x: 'Öndunin stöðvast og súrefnið klárast. Fyrst skaddast heilinn og svo stoppar hjartað. Þannig deyr fólk oftast af ópíóíðum.', b: '452', r: ['ondop', 'opthol'] }] }
const FIKNIN: Skref = { t: 'Fíknin', g: 'sena', sena: 'hemill', lykill: [['#7ee0a0', 'GABA'], ['#ff9ad0', 'Dópamín'], ['#ffc23d', 'Ópíóíði']], smatt: 'Mælt í rottum og naggrísum. Myndin er einfölduð, því fleiri frumur en þessar tvær koma við sögu.', st: [
  { n: AN, h: 'Bremsan heldur jafnvægi', x: 'GABA-frumur hemja dópamínfrumurnar í umbunarkerfinu. Dópamín losnar í litlum skömmtum.', b: '234', r: ['opgaba'] },
  { n: VIMA, h: 'Bremsan er tekin af', x: 'Ópíóíðinn þaggar niður í GABA-frumunum. Þá hemur ekkert dópamínfrumurnar og dópamín flæðir. Það er víman.', r: ['opgaba'] },
  { n: 'Í fráhvörfum', h: 'Bremsan fer í botn', x: 'Heilinn hefur lagað sig að efninu. Þegar það hverfur losna óvenju mikil GABA-boð og dópamínfrumurnar þagna. Fólk notar þá oft til að losna við vanlíðan en ekki til að komast í vímu.', r: ['opgabaf', 'opeink'] }] }
const MOTEITRID: Skref = { t: 'Móteitrið', g: 'sena', sena: 'moteitur', lykill: [['#ffc23d', 'Ópíóíði'], ['#5fd0ff', 'Naloxón']], smatt: 'Naloxón vinnur aðeins á ópíóíðum. Það virkar ekki á áfengi, kókaín eða róandi lyf.', st: [
  { n: 'Ofskömmtun', h: 'Viðtakarnir eru fullir', x: 'Ópíóíðinn heldur viðtökunum virkum og öndunarstöðin þegir.', r: ['ondop'] },
  { n: 'Naloxón', h: 'Tekur sætið en kveikir ekki', x: 'Naloxón sest á sömu viðtaka og ýtir ópíóíðanum burt. Það kveikir ekki á þeim. Áhrifin byrja eftir um tvær mínútur og öndunin getur farið aftur af stað.', r: ['opnal'] },
  { n: 'Síðar', h: 'Hættan getur komið aftur', x: 'Naloxón endist í um 60 til 90 mínútur en ópíóíðinn stundum lengur. Fentanýl getur líka lekið aftur út úr fitu og vöðvum. Þá hægist öndunin á ný. Þess vegna þarf alltaf að hringja í 112.', r: ['opfent', 'opnal'] }] }
const LOK: Skref[] = [{ t: 'Líkaminn', g: 'likami' }, { t: 'Í tölum', g: 'tolur' }, { t: 'Bráð hætta', g: 'brad' }]

const AHRIF: Ahrif[] = [
  { id: 'verkir', n: 'Verkir', p: HOFUD, hl: 90, lif: ['heili'], m: 'Sársauki og áhyggjur dofna', an: { h: 'Verkurinn verður til í heilanum', x: 'Boð um sársauka berast um mænu og stúku til heilabarkar.', b: '280' }, med: { h: 'Viðvörunin er tekin úr sambandi', x: 'Ópíóíðar breyta því hvernig heilinn upplifir verk. Sýking eða meiðsli geta þá versnað án þess að fólk taki eftir því.', b: '280' } },
  { id: 'ondun', n: 'Öndun', p: [0.05, 6.6, 0.3], hl: -90, sv: 'heilastofn', m: 'Hægist og grynnist', an: { h: 'Heilastofninn heldur taktinum', x: 'Taugafrumur í mænukylfu stýra grunntakti öndunar.', b: '446' }, med: { h: 'Hættulegasta verkunin', x: 'Öndunarstöðin hægir á sér um leið og víman kemur. Bilið á milli vímu og öndunarstopps getur verið lítið.', r: ['ondop', 'girk'] } },
  { id: 'augu', n: 'Augu', p: [0.27, 6.78, 0.85], hl: 100, sv: 'blettur', blettur: 0.16, m: 'Sjáöldur eins og títuprjónshausar', an: { h: 'Sjáaldrið fylgir birtunni', x: 'Það þrengist í birtu og víkkar í myrkri.', b: '288' }, med: { h: 'Mjög þröng sjáöldur', x: 'Þetta er eitt af þremur helstu einkennum ofskömmtunar. Hin eru hæg öndun og meðvitundarleysi. Þol myndast varla gegn þessu, svo sjáöldrin eru líka þröng hjá þeim sem nota lengi.', r: ['opbrad', 'boprd'] } },
  { id: 'magi', n: 'Magi', p: [0.5, 2.6, 0.6], hl: 90, lif: ['magi'], m: 'Ógleði og uppköst', med: { h: 'Uppköst í dofa', x: 'Morfín getur kveikt á uppköstum. Það er sérstaklega hættulegt þegar manneskjan er of sljó til að verja öndunarveginn.', b: '467' } },
  { id: 'tharmar', n: 'Þarmar', p: [0.1, 1, 0.9], hl: 90, lif: ['asgorn', 'dausgorn', 'ristill'], m: 'Þarmarnir stöðvast næstum', an: { h: 'Þarmarnir hafa eigið taugakerfi', x: 'Það stýrir hreyfingum og seytingu í meltingarveginum.', b: '457' }, med: { h: 'Hægðatregða', x: 'Ópíóíðviðtakar eru um allan meltingarveginn. Hreyfingin minnkar, minni vökvi seytist út og hægðirnar harðna.', r: ['oic'] } },
]
const LANGTIMA: Ahrif[] = [
  { id: 'frahvorf', n: 'Fráhvörf', p: HOFUD, hl: 90, lif: ['heili'], m: 'Verkir, sviti, kvíði og niðurgangur', med: { h: 'Líkaminn krefst efnisins', x: 'Fráhvörf af heróíni byrja oft innan 12 tíma og eru verst á öðrum sólarhring. Þau vara oftast í fjóra til tíu daga. Þá koma vöðvaverkir, krampar í kvið, niðurgangur, sviti og kvíði. Lyfjameðferð hjálpar.', r: ['opfrah', 'opeink', 'bopme'] } },
  { id: 'ofurnaemi', n: 'Meiri verkir', p: [0.7, 2.4, 0.7], hl: 90, sv: 'blettur', blettur: 0.3, m: 'Verkir geta versnað', med: { h: 'Verkjalyf sem eykur verki', x: 'Löng notkun getur gert taugakerfið næmara fyrir sársauka. Þá verður sama áreiti sárara en áður. Þetta er annað en þol, þar sem efnið sjálft virkar verr.', r: ['boprd', 'bopgf'] } },
  { id: 'dreki', n: 'Minnið', p: [-0.3, 7.1, 0.3], hl: -90, lif: ['heili'], m: 'Dreki heilans getur rýrnað', med: { h: 'Súrefnisskortur skilur eftir sig ör', x: 'Drekinn er heilasvæði sem skiptir miklu fyrir minni. Hann var minni hjá fólki sem hafði lifað af ofskömmtun en hjá þeim sem höfðu notað ópíóíða án þess. Rannsóknin var lítil.', r: ['opdreki'] } },
  { id: 'lifur', n: 'Lifur og blóð', p: LI, hl: -90, lif: ['lifur'], m: 'Lifrarbólga C og HIV', med: { h: 'Veirur sem berast með blóði', x: 'Um helmingur þeirra sem sprauta sig er með mótefni gegn lifrarbólgu C og um 18% eru með HIV. Lifrarbólga C getur leitt til skorpulifrar og krabbameins í lifur.', b: '425, 483', r: ['opveira'] } },
  { id: 'loka', n: 'Hjartaloka', p: [0.1, 3.7, 0.7], hl: 90, lif: ['hjarta'], m: 'Bakteríur á lokunum', med: { h: 'Hjartaþelsbólga', x: 'Bakteríur sem komast í blóðið geta sest á hjartalokur og skemmt þær. Hjá fólki sem sprautar sig er þríblöðkulokan oftast sýkt.', b: '366', r: ['oploka'] } },
  { id: 'hormon', n: 'Kynhormón', p: [0.05, 0.4, 0.8], hl: 90, sv: 'blettur', blettur: 0.25, m: 'Testósterón lækkar', med: { h: 'Minna testósterón', x: 'Langvinn notkun ópíóíða getur valdið testósterónskorti hjá körlum. Testósterón styður meðal annars kynhvöt og myndun sáðfrumna.', b: '537, 542', r: ['ophorm'] } },
  { id: 'tharmar', n: 'Þarmar', p: [0.1, 1.1, 0.9], hl: -90, lif: ['asgorn', 'dausgorn', 'ristill'], m: 'Hægðatregðan heldur áfram', med: { h: 'Þarmarnir ná sér ekki á strik', x: 'Efnið heldur áfram að verka beint á taugar þarmanna á meðan það er notað. Þol myndast lítið gegn hægðatregðu þótt það myndist gegn vímunni.', r: ['oic', 'boprd'] } },
  { id: 'barn', n: 'Meðganga', p: [-0.1, 0.75, 0.75], hl: -90, sv: 'blettur', blettur: 0.25, m: 'Nýburinn fær fráhvörf', med: { h: 'Barnið venst efninu líka', x: 'Barn móður sem notar ópíóíða getur fengið fráhvörf innan sólarhrings frá fæðingu. Til er lyfjameðferð fyrir þungaðar konur sem læknar stýra.', r: ['opbarn', 'opmedg'] } },
]
const KALLA: Ahrif = { id: 'ofskommtun', n: 'Ofskömmtun', p: HOFUD, hl: 90, lif: ['heili'], m: 'Vaknar ekki og sjáöldrin eru örsmá', med: { h: 'Hringdu í 112', x: 'Helstu merkin eru meðvitundarleysi, hæg eða engin öndun og mjög þröng sjáöldur. Hringdu strax í 112 og fylgdu leiðbeiningum neyðarvarðar um öndunaraðstoð. Gefðu naloxón ef það er til. Ekki skilja manneskjuna eftir eina.', r: ['opbrad', 'opnal'] } }
const BLAMI: Ahrif = { id: 'blami', n: 'Lungu', p: LUNGU, hl: -90, lif: ['lungu'], m: 'Bláar varir og neglur', med: { h: 'Súrefnið er að klárast', x: 'Húð og varir verða bláleitar þegar blóðið er súrefnissnautt. Bláminn sést best á nöglum og slímhúð. Lungun geta líka fyllst af vökva og þá sést stundum froða í munni og nefi. Manneskjan getur litið út fyrir að sofa.', b: '338, 347', r: ['bopgf'] } }
const HLE: Ahrif = { id: 'thol', n: 'Eftir hlé', p: [-0.35, 7.1, 0.3], hl: -90, lif: ['heili'], m: 'Þolið er horfið', med: { h: 'Hættulegast eftir hlé', x: 'Þol minnkar fljótt þegar notkun hættir. Fyrstu tvær vikurnar eftir fangelsisvist er hættan á dauða af völdum vímuefna þrisvar til átta sinnum meiri en næstu vikur á eftir. Þol fyrir öndunarbælingu verður auk þess aldrei fullkomið.', r: ['opfang', 'opthol', 'bopgf'] } }
const TOLUR: Vara['tolur'] = [
  { id: 'dauda', n: 'Dauðsföll', p: HOFUD, lyf: 49, hopur: '581 karl með heróínfíkn sem fór í skyldumeðferð í Kaliforníu á árunum 1962 til 1964. Þeim var fylgt í 33 ár.', rh: ['opthrjatiu'], h: 'Nær annar hver maður var látinn', x: 'Alls voru 282 látnir. Þetta er gamall hópur úr einu ríki, svo talan á ekki við um alla í dag.', r: ['opthrjatiu'], yfir: 'Já, meðferð skiptir miklu. Færri deyja úr ofskömmtun á meðan þeir eru í lyfjameðferð með metadóni: 2,6 á móti 12,7 af hverjum 1.000 á ári.', ry: ['opmedf'] },
  { id: 'ofsk', n: 'Ofskömmtun', p: LUNGU, lyf: 42, hopur: 'Fólk sem sprautar sig með vímuefnum, samantekt rannsókna frá mörgum löndum.', rh: ['opofsk'], h: 'Fjórir af hverjum tíu hafa lifað af ofskömmtun', x: 'Um 21 af hverjum 100 hafði fengið ofskömmtun síðasta árið. Hér eru aðeins taldir þeir sem lifðu.', r: ['opofsk'], alv: true },
  { id: 'lifrarb', n: 'Lifrarbólga C', p: LI, lyf: 52, hopur: 'Fólk sem sprautar sig með vímuefnum um allan heim. Flest notar aðallega ópíóíða.', rh: ['opveira'], h: 'Helmingur hefur smitast', x: 'Talan sýnir mótefni í blóði. Sumir hafa losnað við veiruna.', r: ['opveira'], alv: true },
]

/* ---------- Vörurnar ---------- */
const HJARTALOKAN: Skref = { t: 'Hjartalokan', g: 'sena', sena: 'loka', lykill: [['#ffd23d', 'Bakteríur'], ['#d8b070', 'Hrúður'], ['#d8362f', 'Rauð blóðkorn']], smatt: 'Lokan er mótuð eftir lýsingum. Bakteríurnar eru stækkaðar mikið. Hvers vegna þessi loka sýkist oftast er ekki fullvitað.', st: [
      { n: AN, h: 'Þrjár blöðkur sem lokast þétt', x: 'Þríblöðkulokan er á milli hægri gáttar og hægri slegils. Sinastrengir halda í blöðkurnar svo að blóðið renni ekki til baka.', b: '356' },
      { n: 'Bakteríur í blóði', h: 'Fyrsta lokan á leiðinni', x: 'Þegar efni er sprautað geta bakteríur af húðinni komist í blóðið. Oftast er það Staphylococcus aureus. Bláæðablóðið kemur fyrst að þessari loku.', b: '367', r: ['oploka'] },
      { n: 'Sýkt loka', h: 'Hrúður sem brotnar', x: 'Bakteríur, blóðflögur og fíbrín mynda hrúður á blöðkunum. Lokan skemmist og lekur. Brot úr hrúðrinu geta borist til lungnanna. Þetta er lífshættulegt og getur þurft aðgerð.', b: '366', r: ['oploka'] }] }
const AFTUR: Ahrif = { id: 'aftur', n: 'Eftir naloxón', p: [0.05, 6.6, 0.3], hl: 90, sv: 'heilastofn', m: 'Öndunin getur stoppað aftur', med: { h: 'Móteitrið klárast', x: 'Naloxón endist í 60 til 90 mínútur en ópíóíðinn stundum lengur. Manneskjan þarf eftirlit á sjúkrahúsi þótt hún vakni.', r: ['opnal'] } }
const heroin: Vara = {
  id: 'heroin', n: 'Heróín',
  ferd: [
    { ...hjarta(), h: 'Breytist strax í blóðinu', x: 'Ensím í rauðum blóðkornum klippa heróín fljótt í 6-mónóasetýlmorfín og síðan í morfín. Blóðið ber efnin um allan líkamann.', r: ['opblod'] },
    { id: 'heili', n: 'Heili', h: 'Klippta efnið veldur vímunni', x: 'Fituleysanleg efni komast yfir blóð-heila-þröskuldinn. Heróín er forlyf. Í músum var það 6-mónóasetýlmorfín sem réð mestu um fyrstu áhrifin.', b: '245', r: ['opmam'], vegur: 'heili', fra: 'virkt', til: 'virkt', lif: ['heili'] },
    { id: 'lifur', n: 'Lifur', h: 'Morfín gert óvirkt', x: 'Lifrin breytir morfíninu smám saman og býr það undir að fara út.', b: '470', vegur: 'lifurslag', fra: 'virkt', til: 'ovirkt', hlut: 0.85, lif: ['lifur'] }, NYRU],
  skref: [{ t: 'Ferðin', g: 'ferd' }, VIDTAKINN, ONDUN, FIKNIN,
    HJARTALOKAN,
    MOTEITRID, ...LOK],
  ahrif: [...AHRIF, { id: 'kladi', n: 'Húð', p: [-0.95, 2.6, 0.35], hl: -90, sv: 'blettur', blettur: 0.25, m: 'Kláði', med: { h: 'Histamín losnar', x: 'Morfín, sem verður til úr heróíni, losar histamín úr mastfrumum. Það veldur kláða og getur lækkað blóðþrýsting. Fentanýl gerir þetta nær ekkert.', r: ['boprd', 'bopgf'] } }], langt: LANGTIMA,
  brad: [KALLA, BLAMI, AFTUR, HLE],
  tolur: TOLUR,
}
const fentanyl: Vara = {
  id: 'fentanyl', n: 'Fentanýl',
  ferd: [
    { ...hjarta(), h: 'Út um allan líkamann', x: 'Fentanýl er mjög fituleysanlegt. Það fer hratt úr blóðinu inn í vefi sem fá mikið blóð.', b: '367', r: ['opfent'] },
    { id: 'heili', n: 'Heili', h: 'Mjög hratt yfir þröskuldinn', x: 'Fituleysanleg efni komast auðveldlega í heilann. Þess vegna getur öndunin stöðvast mjög fljótt.', b: '245', r: ['opfent'], vegur: 'heili', fra: 'virkt', til: 'virkt', lif: ['heili'] },
    { id: 'lifur', n: 'Lifur', h: 'Geymt í fitu, brotið niður í lifur', x: 'Hluti efnisins sest í fitu og vöðva og lekur þaðan aftur út í blóðið. Við endurtekna notkun safnast það upp og er lengur að hverfa.', r: ['opfent'], vegur: 'lifurslag', fra: 'virkt', til: 'ovirkt', hlut: 0.85, lif: ['lifur'] }, NYRU],
  skref: [{ t: 'Ferðin', g: 'ferd' }, VIDTAKINN, ONDUN, FIKNIN, HJARTALOKAN,
    { t: 'Blandan', g: 'sena', sena: 'blanda', lykill: [['#ffc23d', 'Fentanýl']], smatt: 'Fjöldi korna er til skýringar og sýnir ekki mælt magn.', st: [
      { n: 'Lyf á spítala', h: 'Allar töflur eins', x: 'Fentanýl er líka lyf við miklum verkjum og í svæfingum. Lyfjaverksmiðja mælir magnið nákvæmlega og fylgst er með öndun sjúklingsins.', r: ['opfent'] },
      { n: 'Ólögleg tafla', h: 'Sést ekki utan frá', x: 'Falsaðar töflur eru látnar líkjast lyfjum úr apóteki. Útlitið segir ekkert til um hvort fentanýl er í þeim.', r: ['opblanda'] },
      { n: 'Innihaldið', h: 'Happdrætti í hverri töflu', x: 'Magnið er mjög misjafnt á milli taflna. Bandaríska fíkniefnalögreglan áætlaði að 70% falsaðra taflna sem hún lagði hald á 2023 innihéldu magn sem gæti verið banvænt.', r: ['opblanda', 'opfent'] }] },
    MOTEITRID, ...LOK],
  ahrif: AHRIF, langt: LANGTIMA,
  brad: [KALLA, BLAMI, AFTUR, { id: 'stif', n: 'Stífur brjóstkassi', p: [0.65, 4.2, 0.9], hl: 90, lif: ['rif'], sv: 'blettur', blettur: 0.3, m: 'Vöðvarnir læsast', med: { h: 'Brjóstkassinn verður stífur', x: 'Fentanýl getur gert þind, brjóstvegg og öndunarveg stífan á örskömmum tíma. Þá verður líka erfitt að blása lofti í manneskjuna.', r: ['opstif', 'opfent'] } }, HLE],
  tolur: TOLUR,
}

const valmua: Vara = {
  id: 'valmua', n: 'Valmúafræ', virkt: 'Morfín og kódín', tolur: [], langt: [], brad: [],
  ferd: [
    { id: 'magi', n: 'Magi', h: 'Fræ á brauði og kökum', x: 'Valmúafræ koma af valmúanum, sömu plöntu og ópíum. Í þeim er bæði morfín og kódín.', b: '467', r: ['bvalgf'], vegur: 'magi', fra: 'tafla', til: 'virkt', lif: ['magi'] },
    { id: 'tharmar', n: 'Smáþarmar', h: 'Örlítið kemst í blóðið', x: 'Eftir eitt brauð með valmúafræjum mælist stundum morfín og kódín í blóði. Það gerist þó sjaldan.', b: '470', r: ['bvalgf'], vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
    { ...hjarta(), x: 'Örlítið morfín berst með blóðinu.' },
    { id: 'nyru', n: 'Þvagprófið', h: 'Prófið getur orðið jákvætt', x: 'Morfínið fer út með þvagi. Venjulegt próf getur þá sýnt morfín, þótt manneskjan hafi aðeins borðað brauð. Það getur haft alvarlegar afleiðingar, því morfín á prófi bendir til heróínneyslu. Þess vegna eru mörkin á sumum prófum höfð hærri og jákvætt próf er staðfest með öðru prófi.', r: ['bvalgf'], vegur: 'nyru', fra: 'ovirkt', til: 'ovirkt', lif: THVAG },
  ],
  skref: [{ t: 'Ferðin', g: 'ferd' }, { t: 'Líkaminn', g: 'likami' }],
  ahrif: [{ id: 'prof', n: 'Þvagpróf', p: [-0.75, 1.8, 0], hl: -90, lif: ['nyru'], m: 'Getur sýnt morfín', an: { h: 'Nýrun hreinsa blóðið', x: 'Nýrun sía blóðið og efni úr því fara út með þvagi.', b: '505' }, med: { h: 'Jákvætt próf eftir brauð', x: 'Morfínið úr fræjunum getur dugað til að þvagpróf sýni morfín, þótt engin ópíóíðar hafi verið teknir.', r: ['bvalgf'] } }],
}

export const opioidar: Efni = {
  id: 'opioidar', n: 'Ópíóíðar', virkt: 'Ópíóíði', flokkur: 'opioidar', lina: 'Heróín, fentanýl og valmúafræ', leit: 'morfín valmúi poppy seed ópíum', litur: '#ffc23d', stadir: [AN, VIMA, LANGT],
  vorur: [heroin, fentanyl, valmua],
  mark: { skra: 'fentanyl', teg: 'orvi', deyfir: true, skali: 0.72, y: 0.8, himna: 1.6, litir: ['#6f8fd6', '#2c3a72', '#cdd8f6'], n: ['μ-viðtaki', [1.1, 1.3, 0.3], 60], inn: ['#ffe27a', 'cAMP'], lyf: ['Fentanýl', -120], uti: 'Utan frumu', inni: 'Inni í taugafrumu' },
  spurn: [
    { q: 'Gegn hverju myndast nær ekkert þol þótt ópíóíðar séu notaðir lengi?', o: ['Þröngum sjáöldrum og hægðatregðu', 'Vímu', 'Verkjastillingu', 'Ógleði'], x: 'Þess vegna eru sjáöldrin þröng líka hjá þeim sem hafa notað lengi.', r: ['boprd'] },
    { q: 'Hvernig valda ópíóíðar oftast dauða?', o: ['Öndunarstöðin í heilastofni hættir að senda boð', 'Lifrin hættir að starfa', 'Blóðþrýstingur verður of hár', 'Blóðsykur hrapar'], x: 'Viðtakar eru í öndunarstöðinni. Öndunin hægist og stöðvast.', b: '446', r: ['ondop'] },
    { q: 'Hvaða taug flytur boð um innöndun til þindarinnar?', o: ['Þindartaug', 'Skreyjutaug', 'Settaug', 'Sjóntaug'], x: 'Þindin dregst saman og fletst út. Þá stækkar brjóstholið.', b: '438' },
    { q: 'Hvernig virkar naloxón?', o: ['Það sest á viðtakann og ýtir ópíóíðanum burt', 'Það brýtur ópíóíðann niður í lifrinni', 'Það örvar hjartað beint', 'Það bindur efnið í maganum'], x: 'Það kveikir ekki sjálft á viðtakanum.', r: ['opnal'] },
    { q: 'Hvers vegna þarf að hringja í 112 þótt manneskjan vakni eftir naloxón?', o: ['Naloxón getur klárast á undan ópíóíðanum', 'Naloxón er ávanabindandi', 'Naloxón lækkar blóðsykur', 'Naloxón breytist í morfín'], x: 'Það endist í um 60 til 90 mínútur.', r: ['opnal'] },
    { q: 'Hvernig losnar dópamín þegar ópíóíði sest á GABA-frumur?', o: ['GABA minnkar og dópamínfrumurnar losna undan hemlinum', 'GABA eykst og örvar dópamínfrumurnar', 'Dópamínferjan stíflast', 'GABA breytist í dópamín'], x: 'Þetta hefur verið mælt í rottum. Kókaín fer aðra leið og stíflar ferjuna.', r: ['opgaba'] },
    { q: 'Hvers vegna er sérstaklega hættulegt að nota aftur eftir hlé?', o: ['Þolið hefur minnkað', 'Viðtakarnir eru horfnir', 'Blóðið er þynnra', 'Lifrin er stærri'], x: 'Sama magn og áður getur þá stöðvað öndun.', r: ['opfang', 'opthol'] },
  ],
}
