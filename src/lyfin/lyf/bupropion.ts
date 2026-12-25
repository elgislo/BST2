import { HOFUD, LAERI } from '../aukaverkanir'
import { hjarta, munnur, SMA, THVAG, type Braut } from '../gogn'
import type { Lyfjagogn } from '../gerd'

type P3 = [number, number, number]
const VTA: P3 = [0.04, 6.85, 0], LC: P3 = [0.05, 6.75, -0.2], DOP = '#ff9ad0', NOR = '#7fd4ff', LYF = '#c9a0ff'
const UMBUN: Braut = {
  id: 'umbun', n: 'Dópamín', litur: DOP, efni: 'Dópamín', upp: { p: VTA, n: 'Miðheili' }, hlutar: ['djupkjarnar', 'ennisblad'],
  leidir: [[VTA, [0.07, 6.89, 0.1], [0.11, 6.94, 0.22], [0.13, 6.97, 0.3]], [VTA, [0.09, 6.92, 0.08], [0.16, 6.98, 0.18], [0.19, 7.03, 0.27]], [VTA, [0.08, 6.93, 0.18], [0.13, 7.0, 0.4], [0.2, 7.12, 0.6]]],
  mark: [{ p: [0.15, 6.99, 0.3], r: [0.08, 0.08, 0.08], n: 'Accumbens-kjarni', hl: -70 }, { p: [0.2, 7.16, 0.6], r: [0.14, 0.24, 0.1], n: 'Framheilabörkur', hl: 40 }],
  an: { h: 'Umbun gefur drifkraft', x: 'Dópamínfrumur í miðheila teygja síma í accumbens-kjarnann og framheilann. Boðin tengjast hvöt og athygli. Nikótín kveikir á sömu frumum.', r: ['engert'] },
  med: { h: 'Lítil en stöðug hækkun', x: 'Dópamín staldrar lengur við. Áhrifin eru þó væg: aðeins 14 til 26% dópamínferjanna voru lokuð í heilamyndatöku.', r: ['bupdat', 'bupdat2'] },
}
const VAKA: Braut = {
  id: 'vaka', n: 'Noradrenalín', litur: NOR, efni: 'Noradrenalín', upp: { p: LC, n: 'Locus coeruleus' }, hlutar: ['ennisblad', 'hvirfilblad', 'hreyfiborkur', 'skynborkur'],
  leidir: [[LC, [0.08, 6.92, -0.1], [0.13, 7.0, 0.2], [0.18, 7.1, 0.6]], [LC, [0.09, 6.98, -0.12], [0.18, 7.3, 0.2], [0.24, 7.6, 0.25]], [LC, [0.09, 7, -0.2], [0.2, 7.35, -0.2], [0.26, 7.65, -0.25]], [LC, [0.09, 6.95, -0.3], [0.2, 7.2, -0.55], [0.24, 7.4, -0.75]]],
  mark: [{ p: [0.2, 7.12, 0.6], r: [0.12, 0.2, 0.1] }, { p: [0.25, 7.6, 0.22], r: [0.12, 0.08, 0.16], n: 'Nær allur börkurinn', hl: 40 }, { p: [0.26, 7.63, -0.25], r: [0.12, 0.08, 0.16] }],
  an: { h: 'Noradrenalín heldur þér vakandi', x: 'Lítill kjarni í heilastofni sendir noradrenalín um nær allan heilann. Það á þátt í að vekja þig.', b: '234', r: ['carter'] },
  med: { h: 'Örvandi frekar en sljóvgandi', x: 'Lyfið hindrar endurupptöku noradrenalíns. Það skýrir líklega af hverju það truflar svefn hjá sumum.', r: ['rdbup', 'bupcoch'] },
}

export const bupropion: Lyfjagogn = {
  id: 'bupropion', n: 'Búprópíón', efni: 'Búprópíón', serheiti: ['Wellbutrin', 'Zyban'], flokkur: 'heili', lina: 'Þunglyndi og reykingar', litur: LYF,
  ferd: [
    munnur('Forðatafla', 'Taflan losar lyfið hægt. Það skiptir máli, því of mikið í einu getur valdið flogi.', ['rdbup', 'bupflog']),
    { id: 'tharmar', n: 'Þarmar', h: 'Jöfn áhrif allan daginn', x: 'Í mælingu á fólki sem tók forðatöflur voru jafn margar ferjur lokaðar í heilanum 3 og 24 tímum eftir töku.', r: ['bupdat'], vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
    { id: 'lifur', n: 'Lifur', h: 'Mest breytist í annað virkt efni', x: 'Ensímið CYP2B6 býr til hýdroxýbúprópíón. Af því er um sjöfalt meira í blóðinu en af lyfinu sjálfu og það virðist verka svipað.', b: '396', r: ['bupcyp', 'ggbup'], vegur: 'lifur', fra: 'virkt', til: 'virkt', lif: ['lifur'] },
    hjarta(),
    { id: 'heili', n: 'Heili', h: 'Hittir ferjur og viðtaka', x: 'Lyfið sest á dópamínferjur, noradrenalínferjur og nikótínviðtaka.', b: '234', r: ['ggbup', 'bupnik'], vegur: 'heili', fra: 'virkt', til: 'virkt', lif: ['heili'] },
    { id: 'nyru', n: 'Út aftur', h: 'Helmingast á um 21 tíma', x: 'Lifrin brýtur lyfið niður og nýrun skila leifunum. Ef lifur eða nýru starfa illa safnast það upp.', r: ['ggbup'], vegur: 'nyru', fra: 'virkt', til: 'ovirkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Taugamótin', g: 'vefur', sena: 'Tvoendar', horn: { fra: [1.4, 1.6, 15], a: [0.45, -0.1, 0] }, h: 'Dópamín og noradrenalín', x: [['Lyfið lokar hluta af ferjum beggja boðefna en lætur serótónínferjuna vera.', ['rdbup']], [' Aðeins 14 til 26% dópamínferjanna lokuðust hjá fólki, svo óvíst er að þetta skýri öll áhrifin.', ['bupdat', 'bupdat2']]], an: ['Ferjurnar taka til', 'Taugaendinn sækir boðefnið aftur þegar það hefur skilað sér.', '234'], lykill: [[DOP, 'Dópamín'], [NOR, 'Noradrenalín'], [LYF, 'Lyfið', { medLyfi: true }]], smatt: 'Fjöldi og stærðir eru einfölduð. Hlutfallið á noradrenalíntauginni er ekki mælt.' },
    { t: 'Ferjan', g: 'mark', h: 'Föst opin inn á við', x: 'Mörg lyf festa ferjuna opna út. Búprópíón fer í vasann í miðjunni og festir hana opna inn í taugaendann.', r: ['bupbygg', 'wang13'], an: ['Ferjan sækir noradrenalín', 'Hún opnast út, tekur eina sameind, lokast og opnast svo inn.', undefined, ['bupbygg']], smatt: [['Raunveruleg bygging ferjunnar úr mönnum með búprópíóni, skorin í tvennt.', ['bupbygg']]] },
    { t: 'Heilinn', g: 'heili' },
    { t: 'Nikótínið', g: 'vefur', sena: 'Nikotin', hluti: 'Reyklaus', horn: { fra: [1.4, 1.4, 15], a: [0.45, -0.1, 0] }, h: 'Göngin stíflast', x: 'Lyfið stíflar nikótínviðtaka í tilraunum. Nikótínið sest á þá en göngin leiða ekki, sama hve mikið er af því.', r: ['bupnik'], an: ['Nikótín opnar göngin', 'Nikótín sest á viðtakann í stað asetýlkólíns. Jónir streyma inn og dópamíntaugin sendir boð.', undefined, ['nikbygg', 'bupnik']], lykill: [['#ffd24a', 'Nikótín'], ['#7ee0a0', 'Jónir'], [LYF, 'Lyfið', { medLyfi: true }]], smatt: [['Viðtakinn er raunveruleg bygging. Stíflan var mæld í dýrum og frumum. Súlurnar eru úr rannsókn frá 1999.', ['bupnik', 'bupreyk']]] },
    { t: 'Wellbutrin', g: 'vefur', sena: 'Toflur', hluti: 'Toflurnar', horn: { fra: [1.2, 1.2, 14.5], a: [0.45, -0.1, 0] }, rofi: ['Venjuleg tafla', 'Forðatafla'], h: 'Taflan skammtar lyfið', x: 'Wellbutrin er búprópíón við þunglyndi. Forðataflan losar það smám saman. Þá dugar að taka hana einu sinni eða tvisvar á dag eftir gerð.', b: 'GG 407', r: ['welform', 'wel15'], an: ['Fyrsta taflan losaði allt strax', 'Hana þurfti að taka þrisvar á dag. Í rannsóknum tengdist hún fleiri flogum en lyfleysa.', undefined, ['wel15', 'bupflog']], lykill: [[LYF, 'Búprópíón']], smatt: [['Zyban er sama efni í forðatöflu, ætlað fólki sem vill hætta að reykja. ', ['bupcoch']], ['Þrjár samheitatöflur gáfu jafn mikið lyf í blóðið og sú upprunalega hjá 70 manns með þunglyndi. ', ['welsam']], ['Hraðinn á myndinni er einfaldaður.', []]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  brautir: [UMBUN, VAKA],
  mark: { skra: 'bupropion', teg: 'sog', skali: 0.96, y: -0.2, himna: 1.7, litir: ['#8f7fc0', '#43357a', '#d2c8ee'], n: ['Noradrenalínferja', [1.4, -0.9, 0.3], 60], inn: [NOR, 'Noradrenalín'], lyf: ['Búprópíón', -120], uti: 'Taugamótabil', inni: 'Inni í taugaendanum' },
  ahrif: [
    { id: 'skap', n: 'Skap', p: [0.3, 7.25, 0.6], hl: 90, lif: ['heili'], m: 'Færri vetrarlotur', an: { h: '21 til 31 af 100 varð þunglyndur', x: 'Þetta var fólk sem hafði áður fengið þunglyndi að vetri og tók lyfleysu. Tölurnar eru úr þremur rannsóknum.', r: ['bupvetur'] }, med: { h: '13 til 19 af 100', x: 'Fólkið byrjaði á lyfinu að hausti, áður en einkennin komu.', r: ['bupvetur'] } },
    { id: 'reyk', n: 'Reykingar', p: [0.15, 6.99, 0.3], hl: -90, lif: ['heili'], m: 'Fleiri hætta', an: { h: '16 af 100 voru reyklausir eftir ár', x: 'Þau tóku lyfleysu í níu vikur og fengu líka ráðgjöf.', r: ['bupreyk'] }, med: { h: '30 af 100 voru reyklausir eftir ár', x: 'Í samantekt á 50 rannsóknum hættu um 1,6 sinnum fleiri með lyfinu. Það dregur úr depurð, pirringi og einbeitingarleysi fyrstu dagana.', r: ['bupreyk', 'bupcoch', 'bupfra'] } },
    { id: 'thyngd', n: 'Þyngd', p: LAERI, hl: 90, sv: 'blettur', d: 9, m: 'Lítil breyting', med: { h: 'Minnst þyngdaraukning af átta lyfjum', x: 'Munurinn var þó lítill. Eftir hálft ár var fólk að meðaltali 0,2 kg léttara en þau sem byrjuðu á sertralíni.', r: ['bupthyngd'] } },
    { id: 'kyn', n: 'Kynlíf', p: [0, -0.75, 0.55], hl: 100, d: 7, m: 'Sjaldan truflun', med: { h: 'Sjaldnar en af SSRI-lyfjum', x: 'Truflun á fullnægingu var fátíðari en hjá fólki á escítalóprami eða sertralíni. Lyfið eykur ekki serótónín.', r: ['bupkyn', 'bupser'] } },
  ],
  auka: [
    { id: 'svefn', n: 'Svefnleysi', p: HOFUD, tala: '1,7 sinnum algengara', hopur: 'Miðað við lyfleysu. Samantekt á 25 rannsóknum með 12.132 þátttakendum sem voru að hætta að reykja.', rh: ['bupcoch'], h: 'Boðefnin halda heilanum vakandi', x: 'Noradrenalín og dópamín tengjast vöku og athygli. Lyfið hækkar bæði.', b: '234', r: ['rdbup'] },
    { id: 'kvidi', n: 'Kvíði og órói', p: HOFUD, tala: '1,5 sinnum algengari', hopur: 'Miðað við lyfleysu. Samantekt á 15 rannsóknum.', rh: ['bupcoch'], h: 'Sama örvun, önnur hlið', x: 'Lyfið er skylt örvandi lyfjum að verkun þótt það sé mun vægara og valdi ekki vímu.', r: ['rdbup'] },
    { id: 'munn', n: 'Munnþurrkur', p: [0, 6.35, 0.62], ley: 12, lyf: 19, hopur: 'Fólk með þunglyndi í einni rannsókn. Munurinn var ekki marktækur.', rh: ['bupser'], h: 'Semjuhlutinn hægir á munnvatni', x: 'Noradrenalín er boðefni semjuhlutans. Þegar hann hefur yfirhöndina þornar munnurinn.', b: '272, 460' },
    { id: 'flog', n: 'Flog', p: HOFUD, alv: true, tala: 'Um 1 af hverjum 1000', hopur: 'Mat úr eldri samantekt. Í nýrri samantekt voru flogin of fá til að gefa örugga tölu.', rh: ['bupcoch'], h: 'Þröskuldurinn lækkar', x: 'Lyfið gerir taugafrumur líklegri til að skjóta allar í einu. Hættan eykst með skammtinum. Fólk sem hefur fengið flog eða er með átröskun á ekki að taka það.', r: ['rdbup', 'bupflog'] },
    { id: 'ged', n: 'Geðræn einkenni', kort: 'skap', alv: true, tala: '6,7 á móti 4,9 af 100', hopur: 'Fólk með geðröskun sem var að hætta að reykja, á lyfi og lyfleysu. Munurinn var ekki marktækur. Hjá öðrum var enginn munur.', rh: ['bupeagles'], h: 'Fylgst er með líðan', x: 'Hjá fólki undir 25 ára var sjálfsvígshegðun algengari á þunglyndislyfjum en á lyfleysu. Hjálparsími Rauða krossins er 1717.', r: ['stone09'] },
    { id: 'eitrun', n: 'Of stór skammtur', p: HOFUD, alv: true, h: 'Flog og hraður hjartsláttur', x: 'Sljóleiki, skjálfti og flog sáust oft hjá fólki sem tók of mikið. Slíkt þarf tafarlausa aðstoð. Neyðarnúmerið er 112.', r: ['bupeitr'] },
  ],
  spurn: [
    { q: 'Hvaða boðefni eykur búprópíón?', o: ['Dópamín og noradrenalín', 'Serótónín og GABA', 'Asetýlkólín og histamín', 'Insúlín og glúkagon'], x: 'Serótónínferjan er látin vera.', r: ['rdbup'] },
    { q: 'Hvernig festir lyfið noradrenalínferjuna?', o: ['Opna inn í taugaendann', 'Opna út í bilið', 'Það klippir hana í sundur', 'Það dregur hana inn í kjarnann'], x: 'Mörg önnur lyf festa svona ferjur opnar út.', r: ['bupbygg'] },
    { q: 'Hvað gerir lyfið við nikótínviðtaka?', o: ['Stíflar göngin', 'Opnar þau eins og nikótín', 'Fjölgar þeim', 'Ekkert'], x: 'Nikótínið sest á viðtakann en göngin leiða ekki.', r: ['bupnik'] },
    { q: 'Hvað er líkt með Wellbutrin og Zyban?', o: ['Sama virka efnið', 'Bæði eru nikótínlyf', 'Bæði eru svefnlyf', 'Ekkert'], x: 'Bæði innihalda búprópíón. Annað er við þunglyndi en hitt fyrir fólk sem vill hætta að reykja.', b: 'GG 407' },
    { q: 'Af hverju á fólk með sögu um flog ekki að taka lyfið?', o: ['Það lækkar flogaþröskuldinn', 'Það stíflar æðar', 'Það lækkar blóðsykur', 'Það eyðir vítamínum'], x: 'Hættan eykst með skammtinum.', r: ['rdbup'] },
  ],
}
