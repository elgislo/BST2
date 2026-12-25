import { MAGI } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { HJ, hjarta, munnur, SMA, THVAG } from '../gogn'

const LYF = '#ff7a9a'

export const selekoxib: Lyfjagogn = {
  id: 'selekoxib', n: 'Selekoxíb', efni: 'Selekoxíb', serheiti: ['Celebrex'], flokkur: 'gigt', lina: 'Verkir og bólga í liðum', litur: LYF,
  ferd: [
    munnur('Hylkið er gleypt', 'Lyfið er í sama flokki og íbúprófen, bólgueyðandi lyf sem eru ekki sterar. Það var hannað til að hlífa maganum.', ['selbygg', 'selkin']),
    { id: 'tharmar', n: 'Þarmar', h: 'Mest í blóði eftir 2 til 4 tíma', x: 'Upptakan er í meðallagi hröð. Ekki er vitað hve stór hluti kemst inn í blóðið.', b: 'GG 991', r: ['selkin'], vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
    { ...hjarta(' Um 97% af lyfinu hanga á próteinum í blóðinu, mest á albúmíni.', ['selkin']), b: '367; GG 970' },
    { id: 'bolga', n: 'Liðurinn', h: 'Lyfið kemur að bólgunni', x: 'Í bólgnum lið er mikið af ensíminu COX-2. Þar stöðvar lyfið myndun prostaglandíns.', b: 'RD 345', vegur: 'hne', fra: 'virkt', til: 'virkt', lif: [] },
    { id: 'lifur', n: 'Lifur', h: 'Ensímið CYP2C9 brýtur það niður', x: 'Sumir erfa hæga gerð af ensíminu frá báðum foreldrum. Hjá þeim varð sjöfalt meira af lyfinu í líkamanum.', b: 'GG 991', r: ['selkin', 'selcyp'], vegur: 'lifurslag', fra: 'virkt', til: 'ovirkt', hlut: 0.9, lif: ['lifur'] },
    { id: 'nyru', n: 'Út aftur', h: 'Helmingast á um 11 tímum', x: 'Niðurbrotsefnin fara út með þvagi og hægðum. Aðeins um 2% fara óbreytt með þvagi.', b: 'GG 991', r: ['selkin'], vegur: 'nyru', fra: 'ovirkt', til: 'ovirkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Ensímið', g: 'mark', h: 'Göngin eru stífluð', x: 'Selekoxíb situr djúpt í göngunum þar sem arakídonsýran á að vera. Ekkert prostaglandín verður til.', b: 'RD 346', r: ['selpdb', 'selbygg'], an: ['COX-2 býr til prostaglandín', 'Bólguboð láta frumur smíða COX-2. Ensímið tekur arakídonsýru úr frumuhimnunni og breytir henni.', undefined, ['selbygg']], lykill: [['#8fd0ff', 'Arakídonsýra'], ['#ffd84a', 'Prostaglandín'], [LYF, 'Selekoxíb', { medLyfi: true }]], smatt: [['Raunveruleg bygging COX-2 úr mús, skorin í tvennt.', ['selpdb']]] },
    { t: 'Hliðarvasinn', g: 'vefur', sena: 'Hlidarvasi', horn: { fra: [1, 0.6, 14], a: [0.5, 0, 0] }, rofi: ['COX-1', 'COX-2'], h: 'Ein amínósýra ræður úrslitum', x: 'Í COX-2 er valín við göngin. Það er lítið og opnar vasa til hliðar. Súlfónamíðhópur lyfsins passar þangað.', b: 'RD 346', r: ['selval', 'selbygg'], an: ['Hér er þrengra', 'Í COX-1 er ísóleucín á sama stað. Það er einum kolefnishópi stærra og lokar vasanum. Lyfið nær illa taki.', 'RD 346', ['selval', 'selbygg']], lykill: [[LYF, 'Selekoxíb'], ['#ffd24a', 'Amínósýran sem munar um'], ['#8fd0ff', 'Arakídonsýra']], smatt: 'Nærmynd af raunverulegum göngum beggja ensíma, í sömu stöðu.' },
    { t: 'Bólgan', g: 'vefur', sena: 'Sar', horn: { fra: [1.2, 1.2, 15], a: [0.4, -0.5, 0] }, ked: 'cox', h: 'Minna prostaglandín', x: 'Verkur og bólga dofna á meðan lyfið er í líkamanum. Orsökin er þar enn.', b: 'RD 345', an: ['Prostaglandín magnar verkinn', 'Það víkkar æðar og gerir verkjanema næmari.', 'RD 345'], lykill: [['#ffd84a', 'Prostaglandín'], ['#ffb03a', 'Verkjaboð'], [LYF, 'Selekoxíb', { medLyfi: true }]], smatt: 'Sár í húð er sýnt sem dæmi. Það sama gerist í bólgnum lið.' },
    { t: 'Maginn', g: 'vefur', sena: 'Magi', horn: { fra: [1.2, 1.2, 15], a: [0.3, -0.5, 0] }, rofi: ['Íbúprófen', 'Selekoxíb'], h: 'COX-1 fær að vinna', x: 'Slímlagið helst að mestu. Alvarleg vandamál í meltingarvegi komu fyrir hjá 3 af 1.000 á selekoxíbi og 7 af 1.000 á íbúprófeni. Allir fengu líka magalyf.', r: ['selgi'], an: ['COX-1 stöðvast líka', 'COX-1 býr til prostaglandín sem ver magann. Íbúprófen hindrar bæði ensímin og slímlagið þynnist.', 'GG 974', ['ouellet']], lykill: [['#e6ff4a', 'Magasýra'], ['#ffd84a', 'Prostaglandín']] },
    { t: 'Æðin', g: 'vefur', sena: 'Jafnvaegi', horn: { fra: [1.4, 1.8, 14.2], a: [0.4, -0.1, 0] }, ked: 'aed', h: 'Jafnvægið raskast', x: 'Selekoxíb dregur úr prostasýklíni en flögurnar halda áfram að losa tromboxan. Þess vegna getur hætta á blóðtappa aukist.', b: 'GG 974', r: ['selpgi'], an: ['Tvö efni togast á', 'Æðaveggurinn losar prostasýklín sem heldur flögum í skefjum. Flögurnar losa tromboxan sem kallar á fleiri.', 'GG 974', ['selpgi']], lykill: [['#4fb8ff', 'Prostasýklín'], ['#ff5ad0', 'Tromboxan'], ['#e8bc62', 'Blóðflögur']], smatt: 'Deilt er um hvort COX-2 í æðaveggnum eða í nýrunum skiptir mestu. Magnið á myndinni er ýkt.' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  kedjur: {
    cox: [['Bólguboð kveikja á COX-2.', 'COX-2 býr til prostaglandín.', 'Æðar víkka og svæðið bólgnar.', 'Verkjanemar verða næmari.'], ['Lyfið sest í COX-2.', 'Minna verður til af prostaglandíni.', 'Bólgan minnkar.', 'Verkurinn dofnar.']],
    aed: [['Sár kemur á æðavegg.', 'Nokkrar flögur festast og losa tromboxan.', 'Prostasýklín hemur þær.', 'Tappinn verður lítill.'], ['COX-2 stöðvast og prostasýklín minnkar.', 'COX-1 í flögunum vinnur áfram.', 'Tromboxan fær yfirhöndina.', 'Tappi getur orðið stærri.']],
  },
  mark: { skra: 'selekoxib', teg: 'ensim', kol: LYF, skali: 0.86, y: 0.25, litir: ['#d88a52', '#8a4a22', '#f0c49a'], n: ['COX-2', [1.3, 1.1, 0.4], 50], inn: ['#8fd0ff', 'Arakídonsýra'], ut: ['#ffd84a', 'Prostaglandín'], lyf: ['Selekoxíb', -110], fra: [-3, -1.6, 0.9], til: [3.1, 1.2, 0.9] },
  ahrif: [
    { id: 'lidir', n: 'Liðir', p: [0.85, -4.45, 0.3], hl: 100, sv: 'bolga', d: 7, m: 'Minni verkur og bólga', an: { h: 'Slitgigt og liðagigt', x: 'Prostaglandín í liðnum á þátt í verk og bólgu.', b: 'RD 345' }, med: { h: 'Misjafnt eftir gigt', x: 'Í liðagigt batnaði 15 fleiri af hverjum 100 en á lyfleysu. Í slitgigt var munurinn lítill, um 3 stig af 100 á verkjakvarða.', r: ['selra', 'selslit'] } },
    { id: 'verkur', n: 'Eftir aðgerð', p: [0.1, 7.3, 0.6], hl: 90, lif: ['heili'], d: 8, m: 'Verkurinn minnkar um stund', med: { h: 'Einn skammtur slær á verk', x: 'Um 33 af 100 fundu að minnsta kosti helmingi minni verk. Á lyfleysu voru það um 10 af 100.', r: ['selverk'] } },
    { id: 'magi', n: 'Magi', p: [0.85, 2.6, 0.5], hl: 100, lif: ['magi'], m: 'Sár eru sjaldgæfari', an: { h: 'COX-1 ver magann', x: 'Prostaglandín örvar slímmyndun, bætir blóðflæði og dregur úr sýru.', b: 'GG 974' }, med: { h: 'Hlífir en ekki alveg', x: 'Lyfið getur samt valdið sári og tafið gróanda í gömlu sári. Með aspiríni minnkar ávinningurinn.', b: 'RD 350; GG 991' } },
    { id: 'flogur', n: 'Blóðflögur', p: [-0.42, -1.6, 0.45], hl: -90, sv: 'flogur', d: 9, m: 'Virka eins og áður', an: { h: 'Flögur hafa bara COX-1', x: 'Þær nota það til að búa til tromboxan.', b: 'GG 972' }, med: { h: 'Kemur ekki í stað aspiríns', x: 'Selekoxíb hindraði ekki samloðun flagna í tilraun. Íbúprófen gerði það.', b: 'GG 972', r: ['selpgi'] } },
    { id: 'hjarta', n: 'Hjarta', p: HJ, hl: 110, lif: ['hjarta'], m: 'Svipuð áhætta og af skyldum lyfjum', med: { h: 'Borið saman við skyld lyf', x: 'Rannsókn á 24.081 manni með gigt og aukna hættu á hjartasjúkdómi stóð í nærri 3 ár. Áfall eða dauðsfall varð hjá 2,3% á selekoxíbi, 2,5% á naproxeni og 2,7% á íbúprófeni.', r: ['selprec'] } },
    { id: 'nyru', n: 'Nýru', p: [-0.75, 1.8, 0], hl: -90, lif: ['nyru'], m: 'Salt og vatn safnast upp', an: { h: 'COX-2 vinnur líka hér', x: 'Prostaglandín hjálpar nýrunum að losa salt og heldur æðum þeirra opnum.', b: 'GG 974, 975' }, med: { h: 'Bjúgur og hærri blóðþrýstingur', x: 'Þetta fylgir öllum lyfjum í flokknum. Hættan er mest ef hjarta, lifur eða nýru starfa illa fyrir.', b: 'GG 991; RD 347' } },
  ],
  auka: [
    { id: 'sar', n: 'Sár í maga', p: MAGI, tala: '4 af 100', hopur: 'Fólk með liðagigt. Á eldri bólgueyðandi lyfjum fengu 17 af 100 sár. Mörg sáust aðeins við speglun.', rh: ['selra'], h: 'Færri sár en ekki engin', x: 'COX-1 heldur áfram að verja slímhúðina. COX-2 hjálpar þó sárum að gróa og það hverfur með lyfinu.', b: 'RD 350', r: ['selra'] },
    { id: 'bjugur', n: 'Bjúgur og höfuðverkur', p: [0.85, -7.6, 0.4], h: 'Vökvi safnast í fætur', x: 'Nýrun halda í salt og vatn. Höfuðverkur, svimi og útbrot eru líka þekkt.', b: 'RD 350' },
    { id: 'hjartaafoll', n: 'Hjartaáfall og slag', p: HJ, ley: 10, lyf: 34, af: 1000, alv: true, hopur: 'Um 1.350 manns sem höfðu fengið sepa í ristil. Tölurnar eiga við stóran skammt daglega í um 3 ár.', rh: ['selapc'], h: 'Hættan vex með skammtinum', x: 'Á helmingi minni skammti voru það 23 af 1.000. Áhættan var mest hjá þeim sem voru í hættu fyrir. Evrópska lyfjastofnunin segir að fólk með kransæðasjúkdóm eða sögu um heilaslag eigi ekki að nota lyf í þessum flokki.', b: 'GG 991', r: ['selapc', 'selsex'] },
    { id: 'nyru', n: 'Nýru', kort: 'nyru', alv: true },
    { id: 'medganga', n: 'Seint á meðgöngu', p: [0, 1, 0.9], alv: true, tala: 'Hætta fyrir fóstrið', h: 'Fósturæð getur lokast of snemma', x: 'Prostaglandín heldur æð framhjá lungum fóstursins opinni. Lyf í flokknum geta þrengt hana og minnkað legvatnið.', b: 'GG 947, 975' },
    { id: 'ofnaemi', n: 'Ofnæmislík viðbrögð', p: [0.2, 3.95, 0.8], alv: true, tala: 'Sjaldgæf', h: 'Astmi og bólga í öndunarvegi', x: 'Sumir þola hvorki aspirín né skyld lyf og geta fengið lífshættuleg viðbrögð. Það er sjaldgæfara með COX-2-hemlum.', b: 'GG 975; RD 348' },
  ],
  spurn: [
    { q: 'Af hverju velur selekoxíb COX-2 frekar en COX-1?', o: ['COX-2 hefur vasa til hliðar', 'COX-2 er stærra prótein', 'COX-1 er aðeins í nýrum', 'Lyfið kemst ekki í magann'], x: 'Valín í stað ísóleucíns opnar vasann.', r: ['selval'] },
    { q: 'Hvers vegna hlífir selekoxíb maganum?', o: ['COX-1 heldur áfram að búa til prostaglandín', 'Það bindur magasýru', 'Það stöðvar prótónudæluna', 'Það er tekið upp í munni'], x: 'Prostaglandín frá COX-1 viðheldur slímlaginu.', b: 'GG 974' },
    { q: 'Hvernig getur COX-2-hemill aukið hættu á blóðtappa?', o: ['Prostasýklín minnkar en ekki tromboxan', 'Blóðflögum fjölgar', 'Fíbrín leysist upp', 'Tromboxan hverfur'], x: 'Flögur hafa aðeins COX-1 og það vinnur áfram.', b: 'GG 972, 974' },
    { q: 'Hvaða ensím brýtur selekoxíb mest niður?', o: ['CYP2C9', 'Xantínoxídasi', 'Pepsín', 'COX-1'], x: 'Fólk með hæga gerð af ensíminu fær meira af lyfinu í blóðið.', r: ['selkin', 'selcyp'] },
  ],
}
