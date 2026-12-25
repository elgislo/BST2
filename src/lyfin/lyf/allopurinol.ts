import { hjarta, munnur, SMA, THVAG } from '../gogn'
import { MAGI } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'

export const allopurinol: Lyfjagogn = {
  id: 'allopurinol', n: 'Allópúrínól', efni: 'Allópúrínól', serheiti: ['Zyloric'], flokkur: 'gigt', lina: 'Þvagsýrugigt', litur: '#ffd24a', form: { forlyf: 'Allópúrínól', virkt: 'Oxýpúrínól', ovirkt: 'Niðurbrotsefni' },
  ferd: [
    munnur('Taflan er gleypt', 'Allópúrínól líkist púrínum, hringlaga efnum sem líkaminn notar í DNA og ATP.', ['alyf']),
    { id: 'tharmar', n: 'Þarmar', h: 'Mest af lyfinu kemst inn', x: 'Um 79% af lyfinu komast í blóðið. Portæðin ber það fyrst til lifrarinnar.', b: '396', r: ['alyf'], vegur: 'tharmar', fra: 'forlyf', til: 'forlyf', lif: SMA },
    { id: 'lifur', n: 'Lifur', h: 'Lyfið breytist hratt', x: 'Allópúrínól verður að oxýpúrínóli. Helmingurinn af allópúrínólinu er farinn á rúmri klukkustund og því er það oxýpúrínól sem vinnur verkið að mestu.', r: ['alyf'], vegur: 'lifur', fra: 'forlyf', til: 'virkt', lif: ['lifur'] },
    hjarta(),
    { id: 'nyru', n: 'Út aftur', h: 'Nýrun ráða hraðanum', x: 'Oxýpúrínól fer nær allt út með þvagi og helmingast á um 23 tímum. Það safnast upp ef nýrun starfa illa.', r: ['alyf'], vegur: 'nyru', fra: 'virkt', til: 'virkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Ensímið', g: 'mark', h: 'Lyfið situr í virka setinu', x: 'Oxýpúrínól binst beint við mólýbdenatóm djúpt í ensíminu. Hýpóxantín kemst þá ekki að.', r: ['albygg'], an: ['Ensímið býr til þvagsýru', 'Xantínoxídasi tekur við hýpóxantíni, afgangi af púrínum, og breytir því í þvagsýru í tveimur skrefum.', '505', ['alflutn', 'albygg']], lykill: [['#8fd0ff', 'Hýpóxantín'], ['#ff8a5c', 'Þvagsýra'], ['#ffd24a', 'Oxýpúrínól']], smatt: 'Raunveruleg bygging ensímsins úr kúamjólk, skorin í tvennt. Það vinnur í pörum en hér sést annað þeirra.' },
    { t: 'Púrínleiðin', g: 'vefur', sena: 'Purinleid', horn: { fra: [1.4, 1.5, 14], a: [0.5, -0.1, 0] }, ked: 'purinleid', h: 'Leiðin stoppar fyrr', x: 'Hýpóxantín og xantín breytast síður í þvagsýru og fara í staðinn út með þvagi. Hjá fólki sem myndar óvenju mikla þvagsýru jókst xantín í þvagi um nífalt.', r: ['alpur'], an: ['Eitt súrefni í einu', 'Púrín losna þegar kjarnsýrur brotna niður. Ensímið bætir súrefni tvisvar á sameindina og þá er hún orðin þvagsýra. Menn vantar ensímið sem brýtur hana lengra niður.', '505', ['alflutn']], lykill: [['#6b7488', 'Kolefni'], ['#5b82f0', 'Nitur'], ['#ff5546', 'Súrefni'], ['#ffd24a', 'Oxýpúrínól']], smatt: 'Vetnisatóm eru ekki sýnd. Ensímið er einfaldað í hring og sama ensímið vinnur bæði skrefin.' },
    { t: 'Kristallarnir', g: 'vefur', sena: 'Kristallar', horn: { fra: [0.9, 1.3, 13.4], a: [0.5, 0, 0] }, ked: 'kristallar', h: 'Nálarnar leysast hægt upp', x: 'Þegar þvagsýran helst undir 360 µmól/l leysast kristallarnir upp og köstin hætta með tímanum. Fyrstu mánuðina geta köst samt haldið áfram.', r: ['algigt', 'alkol'], an: ['Of mikil þvagsýra sest í liðinn', 'Þvagsýra myndar nálar á brjóskinu. Stórfruma gleypir nál og losar interleukín-1β, sem kallar á fleiri hvít blóðkorn. Þá verður liðurinn heitur og sár.', undefined, ['alnalp', 'algigt']], lykill: [['#ffcf70', 'Þvagsýra'], ['#f0e2b4', 'Kristallar'], ['#ff7a4a', 'Interleukín-1β'], ['#9d92d6', 'Daufkyrningar']], smatt: 'Tíminn er þjappaður og stærðir ýktar. Rauði hringurinn sýnir 360 µmól/l, algengt markmið í meðferð.' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  kedjur: {
    purinleid: [['Púrín brotna niður í hýpóxantín.', 'Ensímið bætir við súrefni og úr verður xantín.', 'Það bætir öðru við og úr verður þvagsýra.'], ['Oxýpúrínól sest í ensímið.', 'Hýpóxantín og xantín safnast fyrir.', 'Nýrun losa þau með þvagi.', 'Minni þvagsýra verður til.']],
    kristallar: [['Þvagsýra í blóði er of há.', 'Hún kristallast á brjóskinu.', 'Stórfruma gleypir nál og sendir bólguboð.', 'Daufkyrningar streyma að og liðurinn bólgnar.'], ['Minni þvagsýra berst í liðinn.', 'Nálarnar leysast smám saman upp.', 'Stórfrumurnar róast.', 'Köstunum fækkar og þau hætta.']],
  },
  mark: { skra: 'allopurinol', teg: 'ensim', skali: 1.02, y: 0.1, litir: ['#8a86c8', '#3c3878', '#cfcaf2'], n: ['Xantínoxídasi', [1.2, 1.75, 0.4], 50], inn: ['#8fd0ff', 'Hýpóxantín'], ut: ['#ff8a5c', 'Þvagsýra'], lyf: ['Oxýpúrínól', -110], fra: [-3, 1.5, 0.9], til: [3.1, -1.3, 0.9] },
  ahrif: [
    { id: 'lifur', n: 'Lifur', p: [-0.6, 3, 0.7], hl: -80, lif: ['lifur'], m: 'Minni þvagsýra verður til', an: { h: 'Lokastöð púrína', x: 'Þvagsýra er úrgangur úr kjarnsýrum. Önnur spendýr brjóta hana lengra niður en við gerum það ekki.', b: '505', r: ['alflutn'] }, med: { h: 'Framleiðslan minnkar', x: 'Í 30 daga rannsókn náðu 25 af 26 markgildi þvagsýru á lyfinu en enginn af 25 á lyfleysu.', r: ['alcoch'] } },
    { id: 'nyru', n: 'Nýru', p: [0.55, 2.35, 0.1], hl: 70, lif: ['nyru'], m: 'Önnur úrgangsefni í þvagi', an: { h: 'Nýrun halda í þvagsýruna', x: 'Nýrun sjá um 60 til 65% af losuninni. Þau taka samt mest af þvagsýrunni aftur upp í blóðið og aðeins 3 til 10% af því sem síast fara út.', r: ['alflutn'] }, med: { h: 'Minna að losa', x: 'Nýrun losa meira hýpóxantín og xantín en minni þvagsýru.', r: ['alpur'] } },
    { id: 'tain', n: 'Liðirnir', p: [1.05, -8.9, 1.1], hl: 70, m: 'Færri köst með tímanum', an: { h: 'Fæturnir finna oftast fyrir því', x: 'Þvagsýrugigt byrjar oftast í einum lið í fæti eða legg. Kastið gengur yfir af sjálfu sér en kristallarnir verða eftir.', r: ['algigtb'] }, med: { h: 'Lyfið er ekki verkjalyf', x: 'Í lítilli tilraun breytti það engu um verki fyrstu 10 dagana. Í breskri tilraun náðu 95 af 100 markgildi á tveimur árum þegar skammturinn var stilltur eftir blóðprufum en 30 af 100 í venjulegri meðferð.', r: ['alcoch', 'alhjuk'] } },
    { id: 'hnutar', n: 'Hnútar undir húð', p: [1.95, 1.1, 0.4], hl: 60, m: 'Hnútar minnka', an: { h: 'Kristallar safnast í hnúta', x: 'Með tímanum geta kristallar safnast í hnúta undir húðinni. Um 11 af 100 í breskri rannsókn voru með þá.', r: ['alhjuk'] }, med: { h: 'Því lægri þvagsýra, því hraðar', x: 'Hjá 63 sjúklingum minnkuðu hnútarnir hraðar eftir því sem þvagsýran var lægri.', r: ['altofi'] } },
  ],
  auka: [
    { id: 'kost', n: 'Köst í byrjun', p: [1.05, -8.9, 1.1], tala: 'Að meðaltali 0,6 köst á mánuði', hopur: 'Fólk í lyfleysuhópi tilraunar með kolkisín. Allir voru að byrja á allópúrínóli, tölurnar eiga við fyrstu 6 mánuðina.', rh: ['alkol'], h: 'Köst hætta ekki strax', x: 'Kristallarnir eru enn í liðunum þegar þvagsýran byrjar að lækka. Hjá þeim sem fengu kolkisín með voru köstin færri, um 0,35 á mánuði.', r: ['alkol'] },
    { id: 'haett', n: 'Hættu vegna aukaverkana', p: MAGI, ley: 4, lyf: 6, hopur: '453 manns í tveimur rannsóknum með lyfleysuhóp.', rh: ['alcoch'], h: 'Flestir þola lyfið', x: 'Munurinn á hópunum var ekki marktækur.', r: ['alcoch'] },
    { id: 'hud', n: 'Alvarleg húðviðbrögð', p: [0.2, 3.95, 0.8], alv: true, tala: 'Um 2 til 3 af 1.000 á ári', hopur: 'Ný tilfelli hjá fólki sem byrjaði á lyfinu í Taívan, Kóreu og Japan.', rh: ['alscar'], h: 'Ónæmiskerfið ræðst á húðina', x: 'Útbrot, blöðrur og hiti koma oftast fyrstu 8 til 9 vikurnar og geta verið lífshættuleg. Genagerðin HLA-B*58:01 og langvinnur nýrnasjúkdómur auka hættuna.', r: ['alprev', 'alhla', 'alscar'] },
    { id: 'aza', n: 'Beinmergur', p: [0, 3.4, 0.8], alv: true, tala: 'Á við með asatíópríni', h: 'Tvö lyf sem fara illa saman', x: 'Asatíóprín bælir ónæmiskerfið. Allópúrínól eykur virk niðurbrotsefni þess og of mikið af þeim hamlar beinmergnum. Þess vegna þarf mun minna af asatíópríni ef lyfin eru notuð saman.', r: ['alaza'] },
    { id: 'steinar', n: 'Xantínsteinar', p: [0.6, 2.3, 0.4], alv: true, tala: '2 af 19', hopur: 'Fólk með arfgengan galla sem myndar óvenju mikla þvagsýru.', rh: ['alpur'], h: 'Xantín getur fallið út', x: 'Meira xantín fer út með þvagi á lyfinu. Ef það er mjög mikið getur það myndað steina.', r: ['alpur'] },
  ],
  spurn: [
    { q: 'Hvaða ensím hindrar allópúrínól?', o: ['Xantínoxídasa', 'COX-2', 'HMG-CoA-redúktasa', 'Próteinkínasa'], x: 'Ensímið breytir hýpóxantíni í xantín og xantíni í þvagsýru.', r: ['albygg'] },
    { q: 'Hvað veldur bólgunni í þvagsýrugigt?', o: ['Kristallar sem hvít blóðkorn gleypa', 'Bakteríur í liðnum', 'Slit á liðbandi', 'Of lítill liðvökvi'], x: 'Stórfrumur sem gleypa kristalla losa interleukín-1β.', r: ['alnalp'] },
    { q: 'Hvað verður um hýpóxantín og xantín þegar ensímið er hindrað?', o: ['Þau skiljast út með þvagi', 'Þau setjast í liðina', 'Þau verða að þvagefni', 'Þau breytast í glúkósa'], x: 'Magn þeirra í þvagi eykst en minna verður til af þvagsýru.', r: ['alpur'] },
  ],
}
