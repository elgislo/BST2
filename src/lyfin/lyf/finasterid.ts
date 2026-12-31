import { hjarta, munnur, SMA } from '../gogn'
import type { Lyfjagogn } from '../gerd'

const LYF = '#5fe0b0', TES = '#8fc0ff', DHT = '#ff9a3a', HORN = { fra: [0.8, 0.8, 14] as [number, number, number], a: [0.4, 0, 0] as [number, number, number] }
const PCPT = 'Um 18.900 karlar, 55 ára og eldri, í sjö ár. Þeir tóku stærri skammtinn, sem er notaður við stækkuðum blöðruhálskirtli.'

export const finasterid: Lyfjagogn = {
  id: 'finasterid', n: 'Fínasteríð', efni: 'Fínasteríð', serheiti: ['Proscar', 'Propecia'], flokkur: 'hormon', lina: 'Stækkaður blöðruhálskirtill og skalli', litur: LYF,
  systur: [['Dútasteríð'], 'GG 308'],
  ferd: [
    munnur('Tafla einu sinni á dag', 'Við skalla er skammturinn fimmtungur af því sem er notað við stækkuðum blöðruhálskirtli.', ['finhar', 'finblo']),
    { id: 'tharmar', n: 'Þarmar', h: 'Fer vel inn í blóðið', x: 'Um 63% af lyfinu nýtast. Mest er af því í blóðinu 1 til 2 klukkustundum eftir töku.', b: 'GG 1932', vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
    { id: 'lifur', n: 'Lifur', h: 'Lifrin brýtur það niður', x: 'Helmingurinn er farinn á um 8 klukkustundum. Hjá eldra fólki tekur það lengri tíma.', b: 'GG 1932', vegur: 'lifur', fra: 'virkt', til: 'virkt', lif: ['lifur'] },
    hjarta(' Áhrifin vara lengur en lyfið er í blóðinu, því það sleppir ensíminu varla.', ['finens']),
    { id: 'vefir', n: 'Kirtill og hársvörður', h: 'Þangað sem ensímið er', x: 'Ensímið 5-alfa-redúktasi er í blöðruhálskirtli og í hársekkjum.', b: 'GG 1205, 1829', vegur: 'vefir', merki: 'Kirtill og hársvörður', fra: 'virkt', til: 'virkt', lif: [] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Ensímið', g: 'vefur', sena: 'Ensimid', ked: 'ensim', horn: HORN, h: 'Lyfið festist við NADP', x: 'Fínasteríð líkist testósteróni og fær vetnið í staðinn. Þá tengist það NADP og situr fast í ensíminu.', b: 'GG 1205; RD 462', r: ['finens'], an: ['Testósterón verður að DHT', 'Ensímið tekur vetni af NADPH og setur það á testósterón. Úr verður DHT, sem er öflugra hormón.', 'GG 1196', ['finens']], lykill: [['#c08a94', '5-alfa-redúktasi'], ['#b48cf0', 'NADPH'], ['#fff2a0', 'Vetni'], [TES, 'Testósterón'], [DHT, 'DHT'], [LYF, 'Fínasteríð', { medLyfi: true }]], smatt: [['Raunveruleg bygging ensímsins með lyfinu. Testósterón og DHT eru lögð í sama sæti. Hreyfingin er teiknuð.', ['finens']]] },
    { t: 'Fruman', g: 'vefur', sena: 'Fruman', hluti: 'DhtMagn', ked: 'fruma', horn: HORN, h: 'Lítið DHT kemst í kjarnann', x: 'DHT í blöðruhálskirtli fór niður í 15% eða minna á einni viku. Testósterón hækkaði á móti, en það grípur ekki eins fast í viðtakann.', b: 'GG 1196, 1205; RD 462', r: ['findht'], an: ['DHT kveikir á genum', 'Testósterón fer inn í frumuna og ensímið breytir því í DHT. DHT sest í viðtaka í kjarnanum og fruman fær boð um vöxt.', 'GG 1196; Ro 664'], lykill: [[TES, 'Testósterón'], [DHT, 'DHT'], ['#c08a94', 'Ensím'], ['#c878b8', 'Andrógenviðtaki'], ['#ff9a5a', 'mRNA'], [LYF, 'Fínasteríð', { medLyfi: true }]] },
    { t: 'Kirtillinn', g: 'vefur', sena: 'Kirtill', horn: { fra: [1, 1, 14], a: [0.45, 0, 0] }, h: 'Kirtillinn skreppur saman', x: 'Þvagrásin rýmkar og bunan verður betri. Á fjórum árum fóru 5 af 100 í aðgerð en 10 af 100 á lyfleysu.', b: 'GG 1205', r: ['finblo'], an: ['Hnútar þrengja þvagrásina', 'DHT ýtir undir vöxt í kirtlinum. Blaðran nær ekki að tæma sig.', 'Ro 664, 665'], lykill: [['#f0cc3a', 'Þvag'], ['#c98a72', 'Blöðruhálskirtill'], ['#f0c8a0', 'Hnútar'], [DHT, 'DHT']] },
    { t: 'Hárið', g: 'vefur', sena: 'Harin', horn: { fra: [0.6, 1.4, 14], a: [0.35, 0, 0] }, h: 'Hárin halda þykktinni', x: 'Eftir tvö ár voru 138 fleiri hár á bletti í hvirflinum en á lyfleysu. Bletturinn er á stærð við hundraðkall og var með 876 hár í byrjun. Áhrifin hverfa þegar töku er hætt.', b: 'GG 1829, 1830', r: ['finhar'], an: ['Hvert nýtt hár er þynnra', 'Hjá þeim sem erfa næmi fyrir DHT minnkar hársekkurinn með hverjum hárhring. Hárið verður stutt og fínt.', 'GG 1829', ['finsekk']], lykill: [['#6a4024', 'Hár'], ['#d98a80', 'Hársekkur'], ['#e9b596', 'Yfirhúð'], ['#d8a850', 'Fituvefur'], [DHT, 'DHT']], smatt: 'Tíminn er styttur mikið: hver hárhringur er sýndur á nokkrum sekúndum.' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  kedjur: {
    ensim: [['Testósterón fer inn í ensímið.', 'Vetni stekkur af NADPH.', 'DHT verður til.', 'DHT fer út.'], ['Lyfið fer inn í ensímið.', 'Það fær vetnið.', 'Það tengist NADP.', 'Testósterón kemst ekki að.']],
    fruma: [['Testósterón fer inn í frumuna.', 'Ensímið breytir því í DHT.', 'DHT sest í viðtaka á DNA.', 'Boð um vöxt fara út.'], ['Lyfið situr í ensímunum.', 'Testósterón fer aftur út.', 'Lítið DHT kemst í kjarnann.', 'Fá boð um vöxt verða til.']],
  },
  ahrif: [
    { id: 'har', n: 'Hár', p: [0, 7.9, 0], hl: 90, sv: 'har', m: 'Hárlos hægir á sér', an: { h: 'Hárið þynnist smám saman', x: 'Fyrst í kollvikum og hvirfli.', r: ['finskalli'] }, med: { h: 'Hárlosið hægir á sér', x: 'Sumir fá meira hár. Það tekur marga mánuði að sjást og hverfur þegar töku er hætt.', b: 'GG 1829, 1830', r: ['finhar'] } },
    { id: 'kirtill', n: 'Blöðruhálskirtill', p: [0.05, -0.75, 0.4], hl: 95, sv: 'blettur', d: 8, m: 'Kirtillinn minnkar', an: { h: '7 af 100 fengu þvagteppu', x: 'Á fjórum árum. Þá kemst þvagið alls ekki út.', r: ['finblo'] }, med: { h: '3 af 100', x: 'Alfablokkar eins og tamsúlósín verka fljótar, en þeir minnka ekki kirtilinn.', b: 'RD 462', r: ['finblo', 'finmtops'] } },
    { id: 'bladra', n: 'Þvagblaðra', p: [0.1, -0.2, 0.55], hl: -90, lif: ['thvagbladra'], d: 8, m: 'Tæmist betur', med: { h: 'Bunan verður betri', x: 'Einkennin minnkuðu meira en á lyfleysu.', b: 'GG 1205', r: ['finblo'] } },
    { id: 'psa', n: 'PSA í blóði', p: [0.5, 3.2, 0.6], hl: 90, sv: 'aedar', m: 'PSA lækkar', an: { h: 'PSA er mælt í blóði', x: 'Blöðruhálskirtillinn myndar það. Hátt gildi getur verið merki um krabbamein.', b: 'Ro 211' }, med: { h: 'Lyfið getur falið hækkun', x: 'PSA lækkar um helming á fyrsta árinu. Læknir þarf að vita af lyfinu þegar gildið er metið.', r: ['finpsa'] } },
  ],
  auka: [
    { id: 'kyn', n: 'Kynlíf', p: [0, -0.75, 0.85], tala: 'Innan við 2 af 100 við hárlosi', hopur: 'Hvert einkenni fyrir sig. Þetta er algengara á stærri skammtinum.', h: 'Minni löngun og risvandi', x: 'Sæði getur líka minnkað. Sumir segja frá einkennum löngu eftir að töku lauk. Óljóst er hve algengt það er og hvers vegna.', b: 'GG 1205, 1830', r: ['finkyn', 'finpfs'] },
    { id: 'brjost', n: 'Brjóst stækka', p: [0.55, 4.05, 0.95], af: 1000, ley: 28, lyf: 45, hopur: PCPT, rh: ['finpcpt', 'finrisk'], h: 'Hlutföll hormóna breytast', x: 'Testósterón hækkar og hluti þess verður að estrógeni. Hnút í brjósti þarf að láta skoða.', b: 'GG 1195, 1205', r: ['finbrjost'] },
    { id: 'ged', n: 'Depurð', p: [0.05, 7.4, 0.6], alv: true, tala: 'Tíðni óþekkt', h: 'Depurð og sjálfsvígshugsanir', x: 'Lyfjastofnun Evrópu staðfesti sjálfsvígshugsanir sem aukaverkun árið 2025. Samantekt á rannsóknum frá 2026 fann ekki marktækt aukna hættu. Hjálparsími Rauða krossins er 1717.', r: ['finged'] },
    { id: 'krabb', n: 'Illvígara krabbamein', p: [0.05, -0.75, 0.4], alv: true, af: 1000, ley: 30, lyf: 35, hopur: PCPT, rh: ['finlif'], h: 'Færri mein en fleiri af verri gerð', x: 'Í heild greindust færri með krabbamein í blöðruhálskirtli, 105 af 1000 í stað 149. Eftir 18 ár var enginn munur á dánartíðni.', r: ['finlif', 'finpcpt'] },
    { id: 'fostur', n: 'Fóstur', p: [0, 0.35, 0.7], alv: true, tala: 'Tíðni óþekkt', h: 'DHT mótar kynfæri drengja', x: 'Lyfið getur truflað það í móðurkviði. Þungaðar konur mega ekki komast í snertingu við lyfið.', b: 'GG 1196, 1830' },
  ],
  spurn: [
    { q: 'Hvað gerir ensímið 5-alfa-redúktasi?', o: ['Það breytir testósteróni í DHT', 'Það breytir testósteróni í estrógen', 'Það brýtur DHT niður', 'Það myndar kólesteról'], x: 'Vetni af NADPH bætist við testósterón.', b: 'GG 1196' },
    { q: 'Hvers vegna sleppir ensímið lyfinu varla?', o: ['Lyfið tengist NADP inni í ensíminu', 'Lyfið er of stórt', 'Ensímið eyðist strax', 'Lyfið sest utan á himnuna'], x: 'Lyfið fær vetnið sem testósterón átti að fá.', r: ['finens'] },
    { q: 'Hvað verður um testósterón í kirtlinum?', o: ['Það hækkar', 'Það hverfur', 'Það verður að insúlíni', 'Ekkert breytist'], x: 'Það safnast fyrir þegar það breytist ekki í DHT.', r: ['findht'] },
    { q: 'Hvers vegna þarf læknir að vita af lyfinu þegar PSA er mælt?', o: ['Lyfið lækkar PSA um helming', 'Lyfið hækkar PSA', 'Lyfið litar blóðið', 'PSA er ekki til hjá þeim sem taka það'], x: 'Gildið getur þá virst eðlilegt þótt mein sé til staðar.', r: ['finpsa'] },
  ],
}
