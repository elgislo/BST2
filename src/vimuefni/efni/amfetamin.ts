/** Amfetamín og metamfetamín. Verkunin er sú sama og er skrifuð einu sinni. Engir skammtar og engar notkunaraðferðir. */
import { hjarta, THVAG, type Ahrif, type Stod } from '../../lyfin/gogn'
import { AN, LANGT, VIMA, type Efni, type Skref, type Vara } from '../gerd'

type P3 = [number, number, number]
const HOFUD: P3 = [0.1, 7.5, 0.4], HJ: P3 = [0.25, 3.8, 0.6], MUNN: P3 = [0.05, 6.15, 1.2]

/* ---------- Sameiginlegt ---------- */
const ferd = (heili: string, lengd: string, r: string[]): Stod[] => [
  { ...hjarta(), x: 'Efnið er fituleysanlegt og berst með blóðinu í öll líffæri. Hjartað finnur fyrir því um leið og heilinn.', b: '367' },
  { id: 'heili', n: 'Heili', h: 'Auðveldlega í heilann', x: heili, b: '245', r, vegur: 'heili', fra: 'virkt', til: 'virkt', lif: ['heili'] },
  { id: 'lifur', n: 'Lifur', h: 'Hægt niðurbrot', x: lengd, b: '470', r: ['amklin', 'bamfko', 'bamfgf'], vegur: 'lifurslag', fra: 'virkt', til: 'ovirkt', hlut: 0.5, lif: ['lifur'] },
  { id: 'nyru', n: 'Út aftur', h: 'Út með þvagi', x: 'Nýrun skila efninu og niðurbrotsefnum þess smám saman út með þvagi.', b: '505', vegur: 'nyru', fra: 'ovirkt', til: 'ovirkt', lif: THVAG },
]
const ferjan = (smatt: string): Skref => ({ t: 'Ferjan', g: 'mark', lykill: [['#ff9ad0', 'Dópamín'], ['#ffd24a', 'Metamfetamín']], smatt, st: [
  { n: AN, h: 'Ferjan hreinsar upp', x: 'Þegar taugafruma hefur sent boð með dópamíni sýgur ferjan það aftur inn. Þannig tekur boðið enda.', b: '234', r: ['ambygg'] },
  { n: VIMA, h: 'Þykist vera dópamín', x: 'Efnið líkist dópamíni og sest í sama vasa. Dópamín kemst þá ekki að. Kókaín stíflar ferjuna en amfetamín ferðast með henni inn í taugaendann.', r: ['ambygg', 'amferja'] }] })
const TAUGAENDI: Skref = { t: 'Fíknin', g: 'sena', sena: 'losun', lykill: [['#ff9ad0', 'Dópamín'], ['#b6ff4a', 'Amfetamín'], ['#5f8ee0', 'Dópamínferja']], smatt: 'Skýringarmynd. Fjöldi ferja og sameinda er einfaldaður. Hvort taugafrumurnar sjálfar deyja í fólki er ekki sannað.', st: [
  { n: AN, h: 'Eitt boð í einu', x: 'Dópamín er geymt í blöðrum. Þegar boð kemur losnar smágusa og ferjurnar sjúga hana aftur inn.', b: '234' },
  { n: VIMA, h: 'Dælan gengur öfugt', x: 'Efnið tæmir blöðrurnar inni í taugaendanum. Ferjurnar snúast við og dæla dópamíni út, líka þegar engin boð koma. Það er víman.', r: ['amferja', 'amvmat'] },
  { n: LANGT, h: 'Minna dópamín og færri ferjur', x: 'Hjá fólki sem notar metamfetamín lengi mælast færri ferjur og minna dópamín. Þá verður fátt ánægjulegt án efnisins. Ferjunum fjölgaði aftur hjá þeim sem hættu í meira en ár, en minnið lagaðist ekki jafn mikið.', r: ['amdat', 'amkish'] }] }
const HITINN: Skref = { t: 'Hitinn', g: 'sena', sena: 'hiti', lykill: [['#ff9a3a', 'Varmi'], ['#9fdcff', 'Sviti'], ['#8a3fd0', 'Mýóglóbín']], smatt: 'Skorið í gegnum húð, fitu og vöðva. Ferlið er einfaldað.', st: [
  { n: AN, h: 'Líkaminn kælir sig', x: 'Vöðvar framleiða varma. Æðar í húðinni víkka og svitinn gufar upp. Þannig helst hitinn nálægt 37 °C.', b: '494, 500' },
  { n: VIMA, h: 'Meiri varmi, lokaðar æðar', x: 'Efnið eykur bruna í vöðvum og heila. Um leið herpast æðarnar í húðinni og varminn kemst ekki út. Dans, áreynsla og heitt loft gera illt verra.', r: ['amhiti'] },
  { n: 'Ofhitnun', h: 'Vöðvarnir brotna niður', x: 'Mjög hár hiti er algeng ástæða þess að fólk deyr af of miklu metamfetamíni. Vöðvafrumur springa og mýóglóbín lekur út í blóðið. Nýrun geta bilað og blóðið hættir að storkna rétt.', r: ['amhiti', 'am42'] }] }
const HJARTAD: Skref = { t: 'Hjartað', g: 'sena', sena: 'hjartad', lykill: [['#ffd23d', 'Noradrenalín'], ['#ff5a4e', 'Rauð blóðkorn']], smatt: 'Stækkun hjartans er ýkt svo hún sjáist. Hversu margir fá þetta er ekki vitað. Rannsóknirnar eru flestar á metamfetamíni.', st: [
  { n: AN, h: 'Sterkur og jafn sláttur', x: 'Vinstri slegill dælir blóði út í ósæð í hverjum slætti. Vöðvinn slakar á og fyllist aftur á milli.', b: '362' },
  { n: VIMA, h: 'Hættuviðbragð sem slokknar ekki', x: 'Noradrenalín losnar úr sympatískum taugum. Hjartað slær hraðar og fastar og blóðþrýstingur hækkar. Líkaminn bregst við eins og hann sé í hættu, klukkutímum saman.', b: '271, 324', r: ['amklin'] },
  { n: LANGT, h: 'Teygt og þreytt hjarta', x: 'Hjartavöðvinn getur víkkað og veikst. Þá dælir hjartað minna blóði og fólk verður mætt og fær bjúg. Sumir jafna sig ef þeir hætta snemma. Þegar ör er komið í vöðvann er það ólíklegra.', b: '363', r: ['amhj', 'amhjb'] }] }
const TENNURNAR: Skref = { t: 'Tennurnar', g: 'sena', sena: 'tennur', lykill: [['#9fdcff', 'Munnvatn'], ['#7ee05a', 'Bakteríur']], smatt: 'Tennurnar eru mótaðar fyrir síðuna. Lítil tannhirða, sykur og fáar ferðir til tannlæknis eiga líka stóran þátt í skemmdunum.', st: [
  { n: AN, h: 'Munnvatnið ver', x: 'Munnvatn skolar mat og sýru af tönnunum. Glerungurinn er harðasta efni líkamans.', b: '460' },
  { n: VIMA, h: 'Munnurinn þornar', x: 'Munnvatnið minnkar og bakteríur fá frið. Þær breyta sykri í sýru sem leysir upp glerunginn.', b: '482', r: ['ammunn'] },
  { n: LANGT, h: 'Framtennurnar fara verst', x: 'Fólk sem notar metamfetamín er um tvöfalt líklegra til að vera með ómeðhöndlaða tannátu en aðrir. Skemmdirnar eru mestar í miðframtönnum í efri gómi, sem er óvenjulegt.', r: ['amtonn'] }] }
const LOK: Skref[] = [{ t: 'Líkaminn', g: 'likami' }, { t: 'Í tölum', g: 'tolur' }, { t: 'Bráð hætta', g: 'brad' }]

const AHRIF: Ahrif[] = [
  { id: 'heili', n: 'Heili', p: HOFUD, hl: 90, lif: ['heili'], m: 'Vakandi, örugg og eirðarlaus', an: { h: 'Þreyta er skilaboð', x: 'Líkaminn þarf svefn til að jafna sig.' }, med: { h: 'Þreytan hverfur ekki, hún er falin', x: 'Dópamín og noradrenalín halda heilanum vakandi. Fólk finnur hvorki þreytu né hættu. Skuldin bíður þar til efnið hverfur.', r: ['amklin'] } },
  { id: 'augu', n: 'Augu', p: [0.27, 6.78, 0.85], hl: 100, sv: 'blettur', blettur: 0.16, m: 'Víð sjáöldur', an: { h: 'Sjáaldrið fylgir birtunni', x: 'Það þrengist í birtu og víkkar í myrkri.', b: '288' }, med: { h: 'Augun opnast upp á gátt', x: 'Sjáöldrin víkka þegar sympatíska kerfið fer í gang.', b: '271' } },
  { id: 'munnur', n: 'Munnur', p: MUNN, hl: -90, sv: 'blettur', blettur: 0.2, m: 'Munnþurrkur', an: { h: 'Munnvatn ver tennur', x: 'Það skolar sýru og mat af glerungnum.', b: '460' }, med: { h: 'Þurr munnur', x: 'Munnvatnið minnkar og tennurnar missa vörnina.', r: ['ammunn'] } },
  { id: 'hjarta', n: 'Hjarta', p: HJ, hl: 90, lif: ['hjarta'], m: 'Hraður sláttur og hár þrýstingur', an: { h: 'Rólegur taktur', x: 'Hjartað slær á eigin takti.', b: '359, 360' }, med: { h: 'Álag í marga klukkutíma', x: 'Blóðþrýstingur og púls hækka. Það getur valdið hjartsláttartruflunum og brjóstverk.', r: ['amklin'] } },
  { id: 'magi', n: 'Magi', p: [0.5, 2.6, 0.6], hl: 90, lif: ['magi'], m: 'Hungrið hverfur', an: { h: 'Meltingin er í gangi', x: 'Í hvíld fær meltingarvegurinn mikið blóð.', b: '271' }, med: { h: 'Meltingin sett á bið', x: 'Hættuviðbragðið beinir blóði frá meltingarvegi. Fólk borðar lítið og getur horast hratt.', b: '271' } },
]
const LANGTIMA: Ahrif[] = [
  { id: 'gedrof', n: 'Geðrof', p: HOFUD, hl: 90, lif: ['heili'], m: 'Ranghugmyndir og raddir', med: { h: 'Óttinn verður raunverulegur', x: 'Fólk heyrir raddir eða trúir að einhver elti það. Oftast gengur þetta yfir þegar notkun hættir. Hjá sumum kemur það aftur eða verður langvinnt.', r: ['amged'] } },
  { id: 'nidur', n: 'Niðursveiflan', p: [-0.3, 7.1, 0.3], hl: -90, lif: ['heili'], m: 'Depurð, kvíði og svefntruflanir', med: { h: 'Reikningurinn kemur', x: 'Fyrst kemur oft langur og djúpur svefn og mikið hungur. Svo taka við depurð, kvíði og truflaður svefn, oft í sjö til tíu daga. Væg einkenni geta varað vikum saman. Ef sjálfsvígshugsanir koma: hringdu í 1717 eða 112.', r: ['amklin', 'amfrah', 'bamfrd'] } },
  { id: 'hud', n: 'Húð', p: [-0.95, 2.6, 0.35], hl: -90, sv: 'blettur', blettur: 0.25, m: 'Sár sem gróa ekki', med: { h: 'Pöddur sem eru ekki til', x: 'Sumum finnst eitthvað skríða undir húðinni. Fólk klórar og plokkar húðina aftur og aftur og fær sár.', r: ['bamfme', 'bamfgf'] } },
  { id: 'aedar', n: 'Æðar', p: [0.1, 2, 0.4], hl: -90, sv: 'aedar', m: 'Bólga í slagæðum', med: { h: 'Æðaveggurinn getur drepist', x: 'Litlar og meðalstórar slagæðar geta bólgnað og veggurinn dáið. Það getur skaðað mörg líffæri.', r: ['bamfgf'] } },
  { id: 'parkinson', n: 'Hreyfistjórn', p: [0.12, 6.95, 0.1], hl: 90, lif: ['heili'], m: 'Aukin hætta á parkinsonsveiki', med: { h: 'Sömu dópamínbrautir', x: 'Í rannsókn frá Utah var parkinsonsveiki nærri þrisvar sinnum algengari hjá þeim sem höfðu misnotað þessi efni. Slíkt sýnir tengsl en sannar ekki orsök.', b: '262', r: ['ampark', 'amkish'] } },
  { id: 'hjarta', n: 'Hjarta', p: HJ, hl: 90, lif: ['hjarta'], m: 'Hjartabilun', med: { h: 'Hjartað víkkar og veikist', x: 'Þetta kemur líka fyrir ungt fólk. Sumir ná bata ef þeir hætta áður en ör myndast í vöðvanum.', b: '363', r: ['amhj', 'amhjb'] } },
  { id: 'munnur', n: 'Tennur', p: MUNN, hl: -90, sv: 'blettur', blettur: 0.2, m: 'Tannáta og bólgið tannhold', med: { h: 'Tennur skemmast hratt', x: 'Tannáta og bólga í tannholdi eru algengari hjá þeim sem nota metamfetamín. Munnþurrkur, sykur og lítil tannhirða leggjast á eitt.', b: '482', r: ['amtonn', 'amtonnb', 'ammunn'] } },
]
const BRAD: Ahrif[] = [
  { id: 'hiti', n: 'Ofhitnun', p: [0.05, 5.4, 0.5], hl: 90, sv: 'blettur', blettur: 0.3, m: 'Brennheit húð, ringlun, stífir vöðvar', med: { h: 'Hiti sem getur drepið', x: 'Hringdu í 112. Færðu manneskjuna í svala og losaðu um föt á meðan beðið er. Hér þarf sjúkrahús, því líffærin geta bilað hvert á fætur öðru.', r: ['amhiti', 'am42'] } },
  { id: 'slag', n: 'Heilablæðing', p: HOFUD, hl: 90, lif: ['heili'], m: 'Skyndilegur höfuðverkur eða lömun', med: { h: 'Æð brestur í heila', x: 'Blóðþrýstingur rýkur upp og æðar í heila geta brostið, líka hjá ungu fólki. Skakkt andlit, máttlaus handleggur eða óskýrt tal: hringdu strax í 112.', b: '255', r: ['amslag'] } },
  { id: 'hjarta', n: 'Hjarta', p: HJ, hl: 90, lif: ['hjarta'], m: 'Brjóstverkur eða óreglulegur sláttur', med: { h: 'Hjartað fær ekki frið', x: 'Hraður sláttur og hár þrýstingur geta valdið hjartaáfalli eða lífshættulegum takttruflunum. Hringdu í 112 við brjóstverk eða yfirlið.', r: ['amklin'] } },
  { id: 'krampi', n: 'Krampar og æsingur', p: [-0.35, 7.1, 0.3], hl: -90, lif: ['heili'], m: 'Krampar, ofsahræðsla', med: { h: 'Heilinn er ofurörvaður', x: 'Of mikið af efninu getur valdið krömpum, ofsahræðslu og ranghugmyndum. Talaðu rólega, hafðu hljótt í kring og hringdu í 112.', r: ['am42', 'amged'] } },
]
const TOLUR: Vara['tolur'] = [
  { id: 'fikn', n: 'Fíkn', p: HOFUD, lyf: 15, tala: '10 til 15 af 100', hopur: 'Áætlun úr kennslubók fyrir fólk sem notar amfetamín. Myndin sýnir hærri töluna.', rh: ['bamfrd'], h: 'Allt að einn af hverjum sjö ánetjast', x: 'Þol myndast hratt gegn vímunni og fólk tekur meira. Þá koma oft lotur þar sem hvorki er sofið né borðað.', r: ['bamfrd', 'bamfme'] },
  { id: 'gedrof', n: 'Geðrofseinkenni', p: HOFUD, lyf: 40, hopur: 'Fólk sem notar metamfetamín. Yfirlitsgrein nefnir allt að 40%.', rh: ['amged'], h: 'Allt að fjórir af hverjum tíu', x: 'Hættan eykst með tíðari notkun. Hjá þeim sem voru háðir efninu fundu rannsóknir 26 til 46%. Sambærileg tala fyrir amfetamín fannst ekki.', r: ['amged', 'bamfme'], yfir: 'Oftast hverfa einkennin þegar notkun hættir. Þau geta þó komið aftur ef byrjað er á ný.', ry: ['amged'] },
  { id: 'tannhold', n: 'Tannholdsbólga', p: MUNN, lyf: 55, hopur: 'Bandarísk könnun meðal fólks á aldrinum 30 til 64 ára sem hafði notað metamfetamín að staðaldri.', rh: ['amtonnb'], h: 'Meira en helmingur með tannholdssjúkdóm', x: 'Um 12 af hverjum 100 voru með hann á alvarlegu stigi. Þá getur beinið undir tönnunum eyðst.', b: '482', r: ['amtonnb'], alv: true },
  { id: 'tannata', n: 'Tannáta', p: MUNN, lyf: 37, hopur: 'Sama könnun. Skemmdir sem enginn hafði gert við.', rh: ['amtonnb'], h: 'Rúmur þriðjungur með ómeðhöndlaðar skemmdir', x: 'Hlutfallið var hærra en hjá þeim sem höfðu aldrei notað efnið.', r: ['amtonnb'], alv: true },
]

/* ---------- Vörurnar ---------- */
const amf: Vara = {
  id: 'amfetamin', n: 'Amfetamín',
  ferd: ferd('Fituleysanleg efni komast yfir blóð-heila-þröskuldinn. Amfetamín er eitt þeirra.', 'Lifrin brýtur hluta efnisins niður en hitt fer óbreytt út með þvagi. Um 12 klukkutíma tekur að helminga magnið, svo áhrifin vara lengi.', []),
  skref: [{ t: 'Ferðin', g: 'ferd' }, ferjan('Dópamínferja úr ávaxtaflugu með metamfetamíni, skorin í tvennt. Amfetamín sest í sama vasa. Dexamfetamín er líka notað sem lyf við ADHD undir eftirliti læknis.'), TAUGAENDI, HITINN, HJARTAD, ...LOK],
  ahrif: AHRIF, langt: LANGTIMA, brad: BRAD, tolur: TOLUR,
}
const met: Vara = {
  id: 'metamfetamin', n: 'Metamfetamín',
  ferd: ferd('Metamfetamín nær hámarki í heilanum á um níu mínútum. Kókaín fer hratt út aftur en metamfetamín situr lengi eftir og dreifist um allan heilann.', 'Um 10 til 12 klukkutíma tekur að helminga magnið í líkamanum. Áhrifin vara því miklu lengur en af kókaíni.', ['ampet']),
  skref: [{ t: 'Ferðin', g: 'ferd' }, ferjan('Raunveruleg bygging dópamínferju úr ávaxtaflugu með metamfetamíni, skorin í tvennt. Ferjan í mönnum er náskyld. Ferð dópamínsins er einfölduð.'), TAUGAENDI, HITINN, HJARTAD, TENNURNAR, ...LOK],
  ahrif: AHRIF, langt: LANGTIMA, brad: BRAD, tolur: TOLUR,
}

export const amfetamin: Efni = {
  id: 'amfetamin', n: 'Amfetamín', virkt: 'Amfetamín', flokkur: 'orvandi', lina: 'Amfetamín og metamfetamín', leit: 'spítt', litur: '#b6ff4a', stadir: [AN, VIMA, LANGT],
  vorur: [amf, met],
  mark: { skra: 'metamfetamin', teg: 'sog', skali: 0.98, y: -0.25, himna: 1.9, litir: ['#5fa38a', '#2b5a4a', '#bfe6d6'], n: ['Dópamínferja', [1.35, -0.9, 0.3], 60], inn: ['#ff9ad0', 'Dópamín'], lyf: ['Metamfetamín', -120], uti: 'Taugamótabil', inni: 'Inni í taugaendanum' },
  spurn: [
    { q: 'Hver er munurinn á amfetamíni og kókaíni við dópamínferjuna?', o: ['Amfetamín fer inn og snýr ferjunni við en kókaín stíflar hana', 'Kókaín fer inn en amfetamín stíflar hana', 'Bæði eyða ferjunni strax', 'Hvorugt snertir ferjuna'], x: 'Bæði auka dópamín í taugamótunum, en á ólíkan hátt.', r: ['amferja', 'ambygg'] },
    { q: 'Hvers vegna getur líkaminn ofhitnað af amfetamínum?', o: ['Varmi eykst og æðar í húðinni herpast', 'Svitakirtlarnir tvöfaldast', 'Blóðið þynnist', 'Lungun hætta að taka upp súrefni'], x: 'Varminn kemst ekki út um húðina.', r: ['amhiti'] },
    { q: 'Hvaða efni lekur úr vöðvum sem brotna niður?', o: ['Mýóglóbín', 'Insúlín', 'Endorfín', 'Kítín'], x: 'Mýóglóbín bindur súrefni í vöðvum. Í miklu magni getur það skaðað nýrun.', b: '176', r: ['am42'] },
    { q: 'Hvaða hluti taugakerfisins stendur á bak við hraðan hjartslátt og víð sjáöldur?', o: ['Sympatíska kerfið', 'Parasympatíska kerfið', 'Taugakerfi þarmanna', 'Sjóntaugin'], x: 'Það er sama kerfi og fer í gang þegar við erum í hættu.', b: '271' },
    { q: 'Hvernig ver munnvatn tennurnar?', o: ['Það skolar burt mat og sýru', 'Það harðnar og verður glerungur', 'Það drepur taugina', 'Það litar tennurnar hvítar'], x: 'Án munnvatns fá bakteríur og sýra að vinna í friði.', b: '460, 482' },
  ],
}
