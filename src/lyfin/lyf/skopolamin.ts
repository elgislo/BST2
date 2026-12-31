import { MUNN } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { hjarta, HJ, munnur, THVAG } from '../gogn'

const LYF = '#c090e0'

export const skopolamin: Lyfjagogn = {
  id: 'skopolamin', n: 'Skópólamínbútýlbrómíð', efni: 'Skópólamínbútýlbrómíð', serheiti: ['Buscopan'], flokkur: 'melting', lina: 'Krampar í þörmum', litur: LYF,
  ferd: [
    { ...munnur('Taflan er gleypt', 'Lyfið er skylt atrópíni, en köfnunarefnið í því ber fasta jákvæða hleðslu. Hlaðin sameind fer illa í gegnum frumuhimnur.'), b: 'GG 226, 230; RD 184' },
    { id: 'tharmar', n: 'Þarmar', h: 'Lítið fer í blóðið', x: 'Vegna hleðslunnar sýgst lítið af lyfinu úr görninni. Í sjúkrahúsi er það því oft gefið í æð eða vöðva.', b: 'GG 230; RD 186', vegur: 'tharmar', fra: 'virkt', til: 'virkt', hlut: 0.4, lif: ['asgorn', 'dausgorn', 'risristill', 'thverristill', 'fallristill'] },
    hjarta(' Lyfið berst að sléttum vöðvum í görn, gallvegum og þvagblöðru.'),
    { id: 'heili', n: 'Heili', h: 'Kemst ekki inn', x: 'Hlaðna sameindin kemst ekki yfir æðavegginn inn í heilann. Lyfið veldur því ekki syfju eða rugli eins og atrópín og skópólamín geta gert.', b: 'GG 230; RD 184', vegur: 'heili', fra: 'virkt', til: 'virkt', lif: [] },
    { id: 'nyru', n: 'Út aftur', h: 'Mest fer beint í gegn', x: 'Mest af töflunni sogast aldrei í blóðið og fer út með hægðunum.', b: 'GG 230', vegur: 'nyru', fra: 'virkt', til: 'virkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Viðtakinn', g: 'mark', h: 'Asetýlkólín kemst ekki að', x: 'Lyfið sest í vasann þar sem asetýlkólín á að setjast á M3-múskarínviðtaka sléttra vöðva og stíflar hann. Vöðvinn í görninni fær þá ekki boðin um að herpast og slakar á.', b: 'GG 225; RD 184, 185', r: ['skopbygg'], an: ['Asetýlkólín herpir görnina', 'Taugar í garnaveggnum losa asetýlkólín. Það sest á M3-viðtaka sléttu vöðvanna sem herpast þá og ýta innihaldinu áfram. Of sterkir samdrættir valda krampaverkjum.', 'GG 228; RD 185'], smatt: [['Myndin sýnir ekki þetta lyf. Hún er raunveruleg bygging M3-viðtaka úr rottu með metýlskópólamíni. Í því er metýlhópur á köfnunarefninu þar sem bútýlhópur er í lyfinu, en sameindirnar eru annars eins.', ['skopbygg']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  mark: { skra: 'skopolamin', teg: 'blokki', skali: 0.8, y: 0, himna: 1.5, litir: ['#8a9ad0', '#2e3a70', '#c8d0ec'], n: ['M3-viðtaki úr rottu', [1.3, 0.8, 0.3], 60], inn: ['#ffe27a', 'Asetýlkólín'], ut: ['#ff9a6a', 'Boð'], lyf: ['Metýlskópólamín, ekki lyfið sjálft', -120], uti: 'Utan frumu', inni: 'Inni í frumu' },
  ahrif: [
    { id: 'tharmar', n: 'Þarmar', p: [0.75, 1.1, 0.9], hl: 90, lif: ['risristill', 'thverristill', 'fallristill', 'dausgorn'], d: 7, m: 'Krampinn slaknar', an: { h: 'Görnin herpist of fast', x: 'Sterkir samdrættir sléttu vöðvanna valda krampaverkjum í kviðnum.', b: 'RD 185, 186' }, med: { h: 'Vöðvinn slakar á', x: 'Lyfið lokar M3-viðtökunum og samdrættirnir verða veikari. Þess vegna er það líka gefið fyrir speglun og myndatöku af görninni, svo hún liggi kyrr.', b: 'RD 185, 186' } },
    { id: 'gall', n: 'Gallvegir og þvagblaðra', p: [-0.5, 2.4, 0.8], hl: -90, lif: ['lifur'], m: 'Slakar líka á', med: { h: 'Fleiri sléttir vöðvar slaka á', x: 'Sléttir vöðvar í gallvegum og þvagblöðru hafa sömu viðtaka og slakna líka.', b: 'RD 185' } },
  ],
  auka: [
    { id: 'munnur', n: 'Munnur', p: MUNN, tala: 'Algengt', h: 'Munnþurrkur', x: 'Munnvatnskirtlar fá boð um að seyta með asetýlkólíni. Þegar viðtakarnir lokast þornar munnurinn.', b: 'GG 229; RD 185' },
    { id: 'hjarta', n: 'Hjarta', p: HJ, tala: 'Einkum í æð', h: 'Hraður hjartsláttur', x: 'Flökkutaugin hægir á hjartanu með asetýlkólíni. Þegar lyfið lokar viðtökunum í gangráðnum slær hjartað hraðar.', b: 'GG 228; RD 185' },
    { id: 'auga', n: 'Auga', p: [0.2, 6.85, 0.75], tala: 'Einkum í æð', h: 'Óskýr sjón', x: 'Sjáaldrið víkkar og augasteinninn stillist ekki á nálæga hluti.', b: 'GG 228; RD 185' },
    { id: 'thvag', n: 'Þvagblaðra', p: [0, 0.35, 0.7], tala: 'Stundum', h: 'Erfitt að pissa', x: 'Blaðran herpist veikar og þvag getur setið eftir.', b: 'GG 229; RD 185' },
  ],
  spurn: [
    { q: 'Hvers vegna kemst lyfið ekki inn í heilann?', o: ['Það ber fasta jákvæða hleðslu', 'Lifrin brýtur það allt niður', 'Það er of stórt prótein', 'Það binst blóðrauða'], x: 'Hlaðnar sameindir fara illa í gegnum himnur.', b: 'GG 230; RD 184' },
    { q: 'Hvað gerir lyfið á M3-viðtakanum?', o: ['Stíflar hann svo asetýlkólín kemst ekki að', 'Ræsir hann', 'Brýtur niður asetýlkólín', 'Losar meira asetýlkólín'], x: 'Vöðvinn fær ekki boð um að herpast.', b: 'GG 225; RD 184' },
    { q: 'Til hvers er lyfið gefið fyrir speglun?', o: ['Svo görnin liggi kyrr', 'Til að deyfa slímhúðina', 'Til að hreinsa görnina', 'Til að svæfa'], x: 'Slakir sléttir vöðvar hreyfast minna.', b: 'RD 186' },
  ],
}
