import { KVID, MAGI } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { HJ, hjarta, munnur, SMA } from '../gogn'

const LYF = '#ffb02e', TA = '#7fe08a', TP = '#3fb4cc', MR = '#ff6a5a', AMS = '#c9a0ff'
const LANGT = 'Fólk með ýmsa langvinna kvilla sem tók lyfið í að minnsta kosti sex mánuði.'

export const azitromycin: Lyfjagogn = {
  id: 'azitromycin', n: 'Azítrómýcín', efni: 'Azítrómýcín', serheiti: ['Zithromax'], flokkur: 'syking', lina: 'Lungnabólga, kíghósti og klamydía', litur: LYF,
  systur: [['Klaritrómýcín', 'Erýtrómýcín'], 'RD 669'],
  ferd: [
    munnur('Lyfið er gleypt', 'Vélindað ýtir því niður í maga með bylgjusamdrætti.'),
    { id: 'tharmar', n: 'Þarmar', h: 'Fer hratt í blóðið', x: 'Matur og sýrubindandi lyf geta truflað frásogið. Heildarmagnið helst þó óbreytt með sýrubindandi lyfjum en toppurinn lækkar.', b: 'GG 1531', vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
    hjarta(' Lítið mælist þó af því í blóðinu.'),
    { id: 'vefir', n: 'Vefir', h: 'Safnast inn í frumur', x: 'Miklu meira er af lyfinu í vefjum en í blóði. Bandvefsfrumur geyma það og hleypa því hægt út. Til heilans fer það varla.', b: 'GG 1531', r: ['azibandvef'], vegur: 'vefir', fra: 'virkt', til: 'virkt', lif: [] },
    { id: 'lifur', n: 'Út aftur', h: 'Aðallega með galli', x: 'Aðeins um 12% fara óbreytt með þvagi. Magnið í blóði helmingast á 40 til 68 tímum því vefirnir sleppa lyfinu hægt.', b: 'GG 1531', vegur: 'gall', fra: 'virkt', til: 'virkt', lif: ['lifur', 'skeifugorn'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Netkornið', g: 'vefur', sena: 'Gongin', horn: { fra: [0.6, 0.6, 14.5], a: [0.4, 0, 0] }, ked: 'gong', h: 'Keðjan festist í göngunum', x: 'Lyfið sest í göngin rétt við staðinn þar sem keðjan lengist. Hún kemst þá yfirleitt ekki fram hjá og bakterían hættir að búa til mörg prótein.', b: 'GG 1530', r: ['aziverkun'], an: ['Ný keðja fer út um göng', 'Netkornið, öðru nafni ríbósóm, raðar amínósýrum í keðju. Hún þræðist jafnóðum út um göng í stóru einingunni.', 'Al 246, 247', ['aziverkun']], lykill: [[TA, 'tRNA á leið inn'], [TP, 'tRNA með keðjuna'], [MR, 'mRNA'], [AMS, 'Amínósýrur'], [LYF, 'Lyfið', { medLyfi: true }]], smatt: [['Staða lyfsins er úr raunverulegri byggingu. Lyfið er ekki alveg eins og tappi: Sumar keðjur sleppa fram hjá og það truflar líka sjálfa tenginguna.', ['aziverkun']]] },
    { t: 'Birgðirnar', g: 'vefur', sena: 'Birgdir', horn: { fra: [0.8, 0.8, 14.5], a: [0.4, 0, 0] }, ked: 'birgd', h: 'Frumurnar geyma lyfið', x: [['Lyfið festist í leysikornum því þar er súrt. ', ['azikorn']], ['Daufkyrningar safna því líka og bera það þangað sem sýkingin er. ', ['aziberar', 'azikorn']], ['Í lungum mældist enn lyf átta dögum eftir síðasta skammt.', ['azilungu']]], an: ['Daufkyrningar elta bakteríur', 'Þeir smjúga úr æðinni og éta bakteríurnar. Þessar frumur eiga eftir að flytja lyfið.', 'Gu 425, 426'], lykill: [['#e0a08a', 'Bandvefsfruma'], ['#cbb8ff', 'Daufkyrningur'], ['#5fbf6a', 'Bakteríur'], [LYF, 'Lyfið', { medLyfi: true }]], smatt: [['Í lungnavef var um 64 sinnum meira af lyfinu en í blóðvökva yfir allan tímann.', ['azilungu']]] },
    { t: 'Ónæmið', g: 'vefur', sena: 'Metyl', horn: { fra: [0.6, 0.6, 14.5], a: [0.4, 0, 0] }, rofi: ['Næm baktería', 'Ónæm baktería'], ked: 'onaemi', h: 'Tveir metýlhópar breyta öllu', x: 'Ónæm baktería getur átt ensím sem setur tvo metýlhópa á eina einingu í netkorninu. Þeir ýta vatninu burt og lyfið tollir illa.', b: 'GG 1530', r: ['azierm'], an: ['Ein vatnssameind heldur í lyfið', 'Hún liggur á milli lyfsins og netkornsins og myndar vetnistengi í báðar áttir.', undefined, ['azierm']], lykill: [[LYF, 'Lyfið'], ['#4fc9b0', 'A2058'], ['#7fd8ff', 'Vatn'], ['#ff5c8a', 'Metýlhópar', { medLyfi: true }]], smatt: [['Atómin eru úr þremur raunverulegum byggingum en hreyfingin er teiknuð. ', ['azierm']], ['Í klasakokkum virðist hluti vatnsins geta setið eftir.', ['aziklasi']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  kedjur: {
    gong: [['tRNA kemur með amínósýru.', 'Keðjan lengist um eina.', 'Hún þræðist út um göngin.', 'Utan við netkornið brotnar hún saman í prótein.'], ['Lyfið sest í göngin.', 'Keðjan rekst á það eftir fáeinar amínósýrur.', 'Netkornið stöðvast.', 'Bakterían hættir að fjölga sér.']],
    birgd: [['Bakteríur setjast að í vefnum.', 'Daufkyrningar koma úr æðinni.', 'Þeir éta bakteríurnar.'], ['Lyfið fer úr blóði í frumurnar.', 'Það festist í súrum leysikornum.', 'Daufkyrningar bera það á sýkingarstaðinn.', 'Þar losnar það hægt.']],
    onaemi: [['Lyfið sest í göngin.', 'Vatnssameind bindur það við netkornið.', 'Keðjan stöðvast.'], ['Ensím setur metýlhópa á A2058.', 'Vatnið kemst ekki lengur fyrir.', 'Lyfið losnar úr göngunum.', 'Bakterían heldur áfram að búa til prótein.']],
  },
  ahrif: [
    { id: 'lungu', n: 'Lungu', p: [-0.75, 3.7, 0.7], hl: -90, lif: ['lungu'], m: 'Færri bakteríur', an: { h: 'Sumar bakteríur leynast', x: 'Mýkóplasma og hermannaveikibakterían bregðast ekki við penisillíni. Báðar geta valdið lungnabólgu.', b: 'GG 1532; RD 670' }, med: { h: 'Færri köst í langvinnri lungnateppu', x: 'Fólk í hættu á versnun tók lyfið daglega í ár. Köstin urðu 1,48 á ári að meðaltali en 1,83 á lyfleysu.', r: ['azilungnateppa'] } },
    { id: 'kok', n: 'Nefkok', p: [0, 6.05, 0.75], hl: 90, sv: 'blettur', d: 6, m: 'Kíghósti smitar síður', an: { h: 'Kíghóstabakterían sest í öndunarveginn', x: 'Hún getur valdið löngum hóstaköstum og er hættulegust ungbörnum.', b: 'Ja 495', r: ['azikig'] }, med: { h: 'Bakterían hverfur en hóstinn ekki', x: 'Þrír til fimm dagar á lyfinu dugðu jafn vel og lengri meðferð með erýtrómýcíni. Gangur veikindanna breyttist ekki.', r: ['azikig'] } },
    { id: 'kyn', n: 'Kynfæri', p: [0, -0.75, 0.85], hl: 80, sv: 'blettur', d: 8, m: 'Klamydía hverfur oft', an: { h: 'Klamydía lifir inni í frumum', x: 'Sýkingin er oft einkennalaus og smitast við kynlíf.', r: ['doxfruma'] }, med: { h: '81 af 100 körlum losnaði við hana', x: 'Það var eftir einn skammt. Eftir viku á doxýcýklíni voru það 93 af 100.', r: ['azikarlar'] } },
    { id: 'ristill', n: 'Ristill', p: [0.6, 0.6, 0.85], hl: 90, lif: ['ristill'], m: 'Meira um ónæmi', an: { h: 'Bakteríur sem gera gagn', x: 'Þær gerja fæðuleifar og búa til vítamín.', b: '477, 478' }, med: { h: 'Ónæmisgenum fjölgar', x: 'Í Níger fengu lítil börn lyfið tvisvar á ári. Þá dóu 14% færri en á lyfleysu. Um leið jukust ónæmisgen í þörmum þeirra um 16%.', r: ['azibarn', 'azigen'] } },
    { id: 'hjarta', n: 'Hjarta', p: HJ, hl: 90, lif: ['hjarta'], d: 7, m: 'QT-bil getur lengst', an: { h: 'Hjartað hleður sig milli slaga', x: 'Á hjartalínuriti heitir þessi tími QT-bil.', b: '360, 361' }, med: { h: 'Rannsóknum ber ekki saman', x: 'Í gögnum um stóran hóp fólks sáust um 47 fleiri dauðsföll vegna hjarta á hverja milljón kúra en á amoxicillíni. Slembaðar rannsóknir hafa ekki sýnt slíka hættu.', r: ['azihjarta', 'aziqt'] } },
  ],
  auka: [
    { id: 'nidur', n: 'Niðurgangur', p: KVID, kort: 'ristill', af: 1000, ley: 116, lyf: 231, hopur: LANGT, rh: ['doxsaman'], h: 'Tvöfalt algengari en á lyfleysu', x: 'Sama sést þegar lyf í flokknum eru skoðuð saman við lyfleysu.', b: 'GG 1534', r: ['azicochrane'] },
    { id: 'ogledi', n: 'Ógleði', p: MAGI, af: 1000, ley: 96, lyf: 153, hopur: LANGT, rh: ['doxsaman'], h: 'Minni en af erýtrómýcíni', x: 'Eldra lyfið í flokknum veldur oftar óþægindum í maga.', b: 'GG 1533, 1534', r: ['azicochrane'] },
    { id: 'heyrn', n: 'Skert heyrn', p: [0.72, 6.65, 0.1], af: 1000, ley: 185, lyf: 239, hopur: LANGT, rh: ['doxsaman'], h: 'Sást við daglega notkun í ár', x: 'Þetta var minnkun á heyrnarmælingu. Hún gekk oft til baka og kom líka fram hjá mörgum á lyfleysu.', r: ['azilungnateppa'] },
    { id: 'qt', n: 'Lengra QT-bil', p: HJ, kort: 'hjarta', af: 1000, ley: 41, lyf: 61, hopur: LANGT, rh: ['doxsaman'], alv: true, h: 'Hætta á takttruflunum', x: 'Hún er helst hjá fólki sem er með langt QT-bil fyrir, of lítið kalíum í blóði eða tekur önnur lyf sem lengja bilið.', b: 'GG 1534' },
    { id: 'lifur', n: 'Lifrarbólga', p: [-0.55, 2.7, 0.8], tala: 'Tíðni ekki þekkt', alv: true, h: 'Gallið stíflast', x: 'Þetta er þekktast af erýtrómýcíni en hefur líka sést af azítrómýcíni. Einkennin eru kviðverkir og gula.', b: 'GG 1533' },
  ],
  spurn: [
    { q: 'Hvar sest azítrómýcín í netkorninu?', o: ['Í göngin sem keðjan fer út um', 'Á mRNA', 'Í litlu eininguna', 'Utan á bakteríuna'], x: 'Keðjan rekst á lyfið eftir fáeinar amínósýrur.', b: 'GG 1530', r: ['aziverkun'] },
    { q: 'Hvers vegna endist azítrómýcín svona lengi í líkamanum?', o: ['Frumur geyma það og sleppa því hægt', 'Það sest í bein', 'Nýrun geta ekki skilið það út', 'Lifrin býr til meira af því'], x: 'Lyfið festist í súrum leysikornum, til dæmis í bandvefsfrumum.', b: 'GG 1531', r: ['azibandvef'] },
    { q: 'Hvernig kemst mikið af lyfinu á sýkingarstaðinn?', o: ['Daufkyrningar bera það með sér', 'Bakteríurnar framleiða það', 'Það flýtur með slími', 'Taugar flytja það'], x: 'Daufkyrningar safna lyfinu og elta svo bakteríurnar.', r: ['aziberar'] },
    { q: 'Hvernig getur baktería orðið ónæm fyrir lyfinu?', o: ['Hún setur metýlhópa á netkornið', 'Hún hættir að nota prótein', 'Hún missir frumuvegginn', 'Hún breytist í veiru'], x: 'Þá hverfur vatnssameindin sem hélt í lyfið.', b: 'GG 1530', r: ['azierm'] },
  ],
}
