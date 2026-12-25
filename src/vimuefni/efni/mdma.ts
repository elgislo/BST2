/** MDMA, oft kallað ecstasy eða molly. Engir skammtar og engar notkunaraðferðir. */
import { hjarta, THVAG, type Ahrif, type Stod } from '../../lyfin/gogn'
import { AN, LANGT, VIMA, type Efni, type Vara } from '../gerd'

type P3 = [number, number, number]
const HOFUD: P3 = [0.1, 7.5, 0.4], HJ: P3 = [0.25, 3.8, 0.6]

const ferd: Stod[] = [
  { id: 'magi', n: 'Magi', h: 'Taflan leysist upp', x: 'Mjög misjafnt er hve hratt töflur leysast upp, líka töflur sem líta eins út. Enginn getur því vitað hvenær efnið fer að virka.', b: '467', r: ['mdtafla'], vegur: 'magi', fra: 'tafla', til: 'virkt', lif: ['magi'] },
  { id: 'tharmar', n: 'Smáþarmar', h: 'Hér fer efnið í blóðið', x: 'Mest af upptöku líkamans fer fram í smáþörmunum. Þaðan berst blóðið fyrst til lifrar.', b: '470', vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: ['skeifugorn', 'asgorn', 'dausgorn'] },
  { ...hjarta(), x: 'Efnið berst með blóðinu í öll líffæri, líka til hjartans sjálfs.', b: '367' },
  { id: 'heili', n: 'Heili', h: 'Inn í serótóníntaugarnar', x: 'Í heilanum verkar MDMA beint á serótónínferjuna á taugaendunum.', r: ['mdsert'], vegur: 'heili', fra: 'virkt', til: 'virkt', lif: ['heili'] },
  { id: 'lifur', n: 'Lifur', h: 'Lifrin hefur ekki undan', x: 'Það tekur 8 til 9 tíma að helminga magnið. Ef meira er tekið hækkar magnið í blóði meira en búast mætti við, svo hættan vex hraðar en fólk heldur.', b: '470', r: ['mdkin'], vegur: 'lifurslag', fra: 'virkt', til: 'ovirkt', hlut: 0.6, lif: ['lifur'] },
  { id: 'nyru', n: 'Út aftur', h: 'Út með þvagi', x: 'Nýrun skila efninu og niðurbrotsefnum þess út með þvagi.', b: '505', vegur: 'nyru', fra: 'ovirkt', til: 'ovirkt', lif: THVAG },
]
const ahrif: Ahrif[] = [
  { id: 'heili', n: 'Heili', p: HOFUD, hl: 90, lif: ['heili'], m: 'Vellíðan, en líka kvíði', an: { h: 'Serótónín losnar smátt og smátt', x: 'Taugafrumur nota serótónín sem boðefni og ferjur hreinsa það upp jafnóðum.', b: '234' }, med: { h: 'Serótónín flæðir út', x: 'Áhrifin vara í um fjóra tíma. Sumir finna fyrir vanlíðan og aukaverkanir voru algengari hjá konum en körlum.', r: ['mdlab'] } },
  { id: 'augu', n: 'Augu', p: [0.27, 6.78, 0.85], hl: 100, sv: 'blettur', blettur: 0.16, m: 'Víð sjáöldur', an: { h: 'Sjáaldrið fylgir birtunni', x: 'Það þrengist í birtu og víkkar í myrkri.', b: '288' }, med: { h: 'Augun opnast upp á gátt', x: 'Sjáöldrin víkka þegar sympatíska kerfið fer í gang.', b: '271' } },
  { id: 'kjalki', n: 'Kjálki', p: [0.42, 6.2, 0.75], hl: 90, sv: 'blettur', blettur: 0.2, m: 'Kjálkinn læsist', an: { h: 'Slakur kjálki', x: 'Tyggingarvöðvarnir hvíla á milli máltíða.' }, med: { h: 'Fólk bítur saman tönnum', x: 'Vöðvarnir í kjálkanum spennast og fólk gnístir tönnum. Glerungurinn getur slitnað.', r: ['mdkjalki', 'bmdgf'] } },
  { id: 'hjarta', n: 'Hjarta', p: HJ, hl: 90, lif: ['hjarta'], m: 'Hraður sláttur og hár þrýstingur', an: { h: 'Rólegur taktur', x: 'Hjartað slær á eigin takti.', b: '359, 360' }, med: { h: 'Álag á hjarta og æðar', x: 'Á rannsóknarstofu fóru efri mörk blóðþrýstings yfir 160 hjá þriðjungi heilbrigðra þátttakenda.', r: ['mdlab'] } },
  { id: 'nyru', n: 'Nýru', p: [-0.75, 1.8, 0], hl: -90, lif: ['nyru'], m: 'Líkaminn heldur í vatn', an: { h: 'Vatnsbúskapurinn', x: 'Ef þú drekkur mikið losa nýrun sig við vatnið.', b: '312' }, med: { h: 'Vatnið kemst ekki út', x: 'Hormónið oxýtósín hækkar mikið. Það líkist ADH og virðist fá nýrun til að halda í vatn.', r: ['mdvatn'] } },
]
const langt: Ahrif[] = [
  { id: 'minni', n: 'Minni', p: HOFUD, hl: 90, lif: ['heili'], m: 'Verra minni á orð', med: { h: 'Erfiðara að læra og muna', x: 'Í samantekt 26 rannsókna mundu þeir sem höfðu notað MDMA orð verr en aðrir og munurinn var mikill. Margir höfðu líka notað önnur efni, svo orsökin er ekki sönnuð.', r: ['mdminni', 'mdbati'] } },
  { id: 'skap', n: 'Skap', p: [-0.3, 7.1, 0.3], hl: -90, lif: ['heili'], m: 'Depurð dagana á eftir', med: { h: 'Niðursveiflan', x: 'Depurð, kvíði og pirringur geta varað í nokkra daga. Rannsóknum ber ekki saman um orsökina og ein tengdi þetta helst við svefnleysi. Ef sjálfsvígshugsanir koma: hringdu í 1717 eða 112.', r: ['mdskap', 'bmdrd'] } },
  { id: 'lokur', n: 'Hjartalokur', p: HJ, hl: 90, lif: ['hjarta'], m: 'Breyttar hjartalokur', med: { h: 'Lokurnar geta skemmst', x: 'MDMA fær frumur úr hjartalokum til að fjölga sér í tilraunum. Megrunarlyf sem gerði það sama var bannað. Breyttar lokur hafa sést hjá fólki eftir langa notkun, en óvíst er hve algengt það er.', b: '356', r: ['mdloka', 'mdlokab'] } },
  { id: 'fikn', n: 'Fíkn', p: [0.12, 6.95, 0.1], hl: 90, lif: ['heili'], m: 'Notkun þrátt fyrir skaða', med: { h: 'Heimildum ber ekki saman', x: 'Kennslubók í lyfjafræði segir að MDMA valdi ekki fíkn. Í rannsókn á notendum hélt fólk samt áfram þótt það vissi að efnið skaðaði það, og margir lýstu fráhvörfum.', r: ['bmdrd', 'mdfikn'] } },
]
const brad: Ahrif[] = [
  { id: 'hiti', n: 'Ofhitnun', p: [0.05, 5.4, 0.5], hl: 90, sv: 'blettur', blettur: 0.3, m: 'Brennheit húð, ringlun, stífir vöðvar', med: { h: 'Hiti sem getur drepið', x: 'Hringdu í 112. Færðu manneskjuna í svala og losaðu um föt á meðan beðið er.', r: ['mdhiti'] } },
  { id: 'bjugur', n: 'Vatnseitrun', p: HOFUD, hl: 90, lif: ['heili'], m: 'Höfuðverkur, uppköst, rugl, krampar', med: { h: 'Heilinn bólgnar', x: 'Of lítið salt er í blóðinu. Hringdu í 112 og segðu hvað var tekið og hve mikið var drukkið. Ekki láta ringlaða eða meðvitundarlausa manneskju drekka.', b: '529', r: ['mdbjug', 'mdvatn'] } },
  { id: 'sero', n: 'Serótónínheilkenni', p: [-0.35, 7.1, 0.3], hl: -90, lif: ['heili'], m: 'Kippir, stífni, æsingur, hiti', med: { h: 'Of mikið serótónín', x: 'Vöðvar kippast til og stífna, hitinn hækkar og fólk verður ringlað. Hringdu í 112.', r: ['mdsero'] } },
  { id: 'hjarta', n: 'Hjarta', p: HJ, hl: 90, lif: ['hjarta'], m: 'Brjóstverkur eða yfirlið', med: { h: 'Hjartað ræður ekki við álagið', x: 'Hjartað getur bilað hjá fólki sem veit ekki að það er með hjartasjúkdóm. Hringdu í 112 við brjóstverk eða yfirlið.', r: ['bmdrd', 'mdlab'] } },
]
const tolur: Vara['tolur'] = [
  { id: 'fikn', n: 'Fíkn', p: HOFUD, lyf: 59, hopur: '593 manns í Bandaríkjunum og Ástralíu sem höfðu notað MDMA oftar en fimm sinnum.', rh: ['mdfikn'], h: 'Meira en helmingur uppfyllti skilmerki um fíkn', x: 'Þetta stangast á við kennslubók sem segir að MDMA valdi ekki fíkn. Helmingur hópsins hafði notað efnið 50 sinnum eða oftar. Talan á því ekki við alla sem hafa prófað.', r: ['mdfikn', 'bmdrd'] },
  { id: 'natrium', n: 'Of lítið salt í blóði', p: [-0.75, 1.8, 0], lyf: 37, hopur: '81 heilbrigður þátttakandi í rannsóknum í Sviss sem mátti drekka að vild.', rh: ['mdvatn'], h: 'Meira en þriðjungur eftir eitt skipti', x: 'Natríum fór niður fyrir eðlileg mörk. Þetta gerðist undir eftirliti á sjúkrahúsi.', r: ['mdvatn'], alv: true },
  { id: 'hiti', n: 'Hiti yfir 38 °C', p: [0.05, 5.4, 0.5], lyf: 19, hopur: '166 heilbrigðir þátttakendur á rannsóknarstofu.', rh: ['mdlab'], h: 'Nærri fimmti hver fór yfir 38 °C', x: 'Á dansgólfi bætast við áreynsla og heitt loft. Þá verður hættan meiri.', r: ['mdlab', 'mdhiti'], alv: true },
]
const vara: Vara = {
  id: 'mdma', n: 'MDMA', ferd, ahrif, langt, brad, tolur,
  skref: [
    { t: 'Taflan', g: 'sena', sena: 'tafla', lykill: [['#ff7ac8', 'MDMA'], ['#ff4a3a', 'Annað efni']], smatt: 'Skýringarmynd. Töflurnar eru mótaðar fyrir síðuna og sýna enga raunverulega töflu.', st: [
      { n: 'Útlitið', h: 'Þrjár eins töflur', x: 'Litur, lögun og merki segja ekkert öruggt um innihaldið.', r: ['mdtafla'] },
      { n: 'Magnið', h: 'Magnið er óþekkt', x: 'Mælingar á 412 töflum sýndu mikinn mun, líka á töflum úr sömu sendingu. Á áströlskum tónlistarhátíðum var MDMA í 95% sýna, en magnið var mjög breytilegt.', r: ['mdtafla', 'mdhatid'] },
      { n: 'Annað efni', h: 'Stundum er þetta allt annað', x: 'Í hári fjögurra af hverjum tíu sem sögðust ekki hafa notað önnur slík efni fundust þau samt. Efnið PMA hefur líka verið tekið í misgripum fyrir MDMA. Það veldur oftar krömpum, dái og hjartsláttartruflunum.', r: ['mdhar', 'mdpma'] }] },
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Dælan', g: 'mark', lykill: [['#7ee0a0', 'Serótónín'], ['#ffd24a', 'MDMA']], smatt: 'Raunveruleg bygging VMAT2 úr mönnum með MDMA, skorin í tvennt. Myndin snýr þannig að blaðran er fyrir neðan. Ferð serótónínsins er einfölduð.', st: [
      { n: AN, h: 'Dælan fyllir blöðrurnar', x: 'Inni í taugaendanum er serótónín geymt í blöðrum. Dælan VMAT2 í himnu blöðrunnar flytur það þangað inn.', b: '234', r: ['mdvmat'] },
      { n: VIMA, h: 'MDMA sest í dæluna', x: 'Serótónín kemst ekki lengur inn í blöðruna og það sem var þar lekur út. Taugaendinn fyllist af lausu serótóníni.', r: ['mdsert', 'mdvmat'] }] },
    { t: 'Serótónínið', g: 'sena', sena: 'losunsero', lykill: [['#7ee0a0', 'Serótónín'], ['#ff7ac8', 'MDMA'], ['#5f8ee0', 'Serótónínferja']], smatt: 'Skýringarmynd. Fjöldi ferja og sameinda er einfaldaður. Hvort taugaendarnir sjálfir skemmast í fólki er ekki sannað.', st: [
      { n: AN, h: 'Eitt boð í einu', x: 'Smágusa af serótóníni losnar þegar boð kemur. Ferjan sýgur það svo aftur inn.', b: '234' },
      { n: VIMA, h: 'Ferjan snýst við', x: 'Blöðrurnar tæmast og ferjan dælir serótóníni út í staðinn fyrir inn. Þetta gerist án þess að nokkurt boð komi.', r: ['mdsert', 'mdvmat'] },
      { n: LANGT, h: 'Færri serótónínferjur', x: 'Í heilaberki fólks sem hafði notað MDMA í um fjögur ár mældist 19 til 46% minna af ferjunni. Hún virðist koma að hluta til baka þegar notkun minnkar. Minnið lagaðist hins vegar ekki á rúmum tveimur árum í lítilli rannsókn.', r: ['mdpet', 'mdsertm', 'mdbati'] }] },
    { t: 'Hitinn', g: 'sena', sena: 'hiti', lykill: [['#ff9a3a', 'Varmi'], ['#9fdcff', 'Sviti'], ['#8a3fd0', 'Mýóglóbín']], smatt: 'Skorið í gegnum húð, fitu og vöðva. Ferlið er einfaldað.', st: [
      { n: AN, h: 'Líkaminn kælir sig', x: 'Vöðvar framleiða varma. Æðar í húðinni víkka og svitinn gufar upp. Þannig helst hitinn nálægt 37 °C.', b: '494, 500' },
      { n: VIMA, h: 'Meiri varmi, lokaðar æðar', x: 'MDMA eykur varmaframleiðslu og herpir æðarnar í húðinni. Dans í heitum sal bætir við og áfengi eykur hættuna enn frekar.', r: ['mdhud', 'mdhiti'] },
      { n: 'Ofhitnun', h: 'Líkaminn missir stjórnina', x: 'Ofhitnun af MDMA hefur kostað fólk lífið. Vöðvafrumur geta brotnað niður og mýóglóbín lekur þá út í blóðið. Það getur stíflað nýrun svo þau bili.', b: '176', r: ['mdhiti', 'mdsero', 'bmdrd'] }] },
    { t: 'Vatnið', g: 'sena', sena: 'vatn', lykill: [['#ffd23d', 'Natríum'], ['#4fb8ff', 'Vatn']], smatt: 'Stærðir eru ýktar. Bæði ofþornun og of mikið vatn eru hættuleg eftir MDMA.', st: [
      { n: AN, h: 'Salt og vatn í jafnvægi', x: 'Styrkur uppleystra efna er venjulega sá sami innan og utan frumna. Heilafrumurnar halda þá stærð sinni.', b: '527' },
      { n: VIMA, h: 'Blóðið þynnist', x: 'Fólk drekkur mikið en nýrun halda í vatnið. Oxýtósín virðist líkja eftir hormóninu ADH. Kennslubækur kenna ADH sjálfu um. Saltið í blóðinu þynnist og vatn leitar inn í frumurnar.', b: '312, 527', r: ['mdvatn', 'bmdrd', 'bmdgf'] },
      { n: 'Heilabjúgur', h: 'Heilinn hefur ekkert pláss', x: 'Heilafrumurnar bólgna en höfuðkúpan gefur ekki eftir. Þrýstingurinn hækkar. Þá koma höfuðverkur, rugl og krampar, og þetta getur leitt til dauða.', b: '527, 529', r: ['mdbjug'] }] },
    { t: 'Líkaminn', g: 'likami' }, { t: 'Í tölum', g: 'tolur' }, { t: 'Bráð hætta', g: 'brad' },
  ],
}

export const mdma: Efni = {
  id: 'mdma', n: 'MDMA', virkt: 'MDMA', flokkur: 'orvandi', lina: 'Ecstasy og molly', leit: 'e-tafla', litur: '#ff7ac8', stadir: [AN, VIMA, LANGT], vorur: [vara],
  mark: { skra: 'mdma', teg: 'sog', skali: 1.08, y: -0.2, himna: 1.75, litir: ['#9a7ad0', '#4a2f80', '#d8c8f0'], n: ['VMAT2, dæla blöðrunnar', [1.3, -0.9, 0.3], 60], inn: ['#7ee0a0', 'Serótónín'], lyf: ['MDMA', -120], uti: 'Inni í taugaendanum', inni: 'Inni í blöðrunni' },
  spurn: [
    { q: 'Hvaða boðefni losnar aðallega vegna MDMA?', o: ['Serótónín', 'Asetýlkólín', 'GABA', 'Histamín'], x: 'MDMA tæmir blöðrur með serótóníni og snýr serótónínferjunni við.', r: ['mdsert', 'mdvmat'] },
    { q: 'Hvað gerist í heilafrumum þegar natríum í blóði fellur mikið?', o: ['Vatn fer inn og þær bólgna', 'Vatn fer út og þær skreppa saman', 'Ekkert, heilinn er varinn', 'Þær fyllast af natríum'], x: 'Vatn leitar þangað sem meira er af uppleystum efnum. Höfuðkúpan gefur ekki eftir og þrýstingurinn hækkar.', b: '527, 529' },
    { q: 'Hvað segir útlit töflu um hve mikið MDMA er í henni?', o: ['Ekki neitt', 'Liturinn sýnir styrkinn', 'Merkið sýnir magnið', 'Strikið sýnir magnið'], x: 'Magnið var mjög misjafnt, líka í töflum úr sömu sendingu.', r: ['mdtafla'] },
    { q: 'Hvaða hormón fær nýrun venjulega til að halda í vatn?', o: ['ADH', 'Insúlín', 'Þýroxín', 'Estrógen'], x: 'Undirstúkan myndar ADH og það losnar úr afturhluta heiladinguls.', b: '312' },
    { q: 'Hvers vegna á líkaminn erfitt með að kæla sig eftir MDMA?', o: ['Æðar í húðinni herpast', 'Svitinn verður saltari', 'Blóðið hættir að renna', 'Lungun kólna'], x: 'Varminn berst með blóði út í húðina. Þegar æðarnar herpast situr hann eftir.', r: ['mdhud'] },
  ],
}
