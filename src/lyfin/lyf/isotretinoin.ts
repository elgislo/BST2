import { LAERI } from '../aukaverkanir'
import { hjarta, munnur, SMA } from '../gogn'
import type { Lyfjagogn } from '../gerd'

const LYF = '#4fd8ff', HORN = { fra: [0.8, 0.8, 14] as [number, number, number], a: [0.4, 0, 0] as [number, number, number] }
const SAMAN = 'Samantekt á 30 rannsóknum. Fæstar höfðu lyfleysuhóp svo ekki er víst að allt sé lyfinu að kenna.'

export const isotretinoin: Lyfjagogn = {
  id: 'isotretinoin', n: 'Ísótretínóín', efni: 'Ísótretínóín', serheiti: ['Accutane'], flokkur: 'hud', lina: 'Slæmar þrymlabólur', litur: LYF,
  ferd: [
    munnur('Hylki með feitu efni', 'Ísótretínóín er náskylt A-vítamíni og leysist í fitu en ekki í vatni.', ['isosnun']),
    { id: 'tharmar', n: 'Þarmar', h: 'Fer inn með mat', x: 'Um 40% af lyfinu komast í blóðið þegar það er tekið með mat.', b: 'GG 1944', vegur: 'tharmar', fra: 'virkt', til: 'virkt', hlut: 0.4, lif: SMA },
    hjarta(' Nær allt lyfið er bundið próteinum í blóðinu.'),
    { id: 'hud', n: 'Húðin', h: 'Í fitukirtla húðarinnar', x: 'Lyfið kemur með blóðinu og hefur áhrif á fitukirtla um allan líkamann. Þeir eru stærstir í andliti og á bringu og baki.', b: '99; RD 368', vegur: 'vefir', merki: 'Húð', fra: 'virkt', til: 'virkt', lif: [] },
    { id: 'lifur', n: 'Lifur', h: 'Lifrin breytir lyfinu', x: 'Úr því verður annað efni sem er líka virkt. Lyfið helmingast á um 17 klukkustundum.', b: 'GG 1944', vegur: 'lifur', fra: 'virkt', til: 'virkt', lif: ['lifur'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Fitukirtillinn', g: 'vefur', sena: 'Kirtillinn', ked: 'kirtill', horn: HORN, h: 'Fitukirtillinn skreppur saman', x: 'Fitufrumur kirtilsins hætta að skipta sér og margar deyja. Lítil húðfita verður þá til.', b: 'GG 1812; RD 368', r: ['isopeck', 'isodaudi', 'isongal'], an: ['Fitufrumur springa og verða að húðfitu', 'Nýjar frumur verða til yst í kirtlinum. Þær fyllast af fitu á leiðinni inn, springa og fitan rennur upp með hárinu.', '99; RD 364'], lykill: [['#d0607a', 'Ungar frumur'], ['#c98a3a', 'Fitufrumur'], ['#ffd766', 'Húðfita'], ['#6a4a90', 'Fruma að deyja', { medLyfi: true }], [LYF, 'Ísótretínóín', { medLyfi: true }]], smatt: 'Kirtillinn er skorinn í tvennt. Breytingin tekur vikur í raun.' },
    { t: 'Kjarninn', g: 'vefur', sena: 'Vidtakinn', ked: 'kjarni', horn: HORN, h: 'Lyfið kveikir á genum', x: 'Endinn á sameindinni snýst við inni í fitufrumu kirtilsins. Þá passar hún í viðtakann RAR. Bremsan losnar og gen sem hægja á frumunni eru lesin.', b: 'GG 1809; RD 46, 368', r: ['isosnun', 'isobygg'], an: ['Viðtakaparið bíður á DNA', 'RAR og RXR sitja saman á geninu. Bremsuprótein heldur því lokuðu þar til A-vítamínsýra sest í viðtakann.', 'GG 1809; RD 45, 46'], lykill: [['#a98be0', 'RAR'], ['#5f9fd0', 'RXR'], ['#e0a070', 'DNA'], ['#9a94a8', 'Bremsuprótein'], ['#8fe08a', 'Hjálparprótein', { medLyfi: true }], ['#e6b84c', 'RNA-pólýmerasi', { medLyfi: true }], ['#ff9a5a', 'mRNA', { medLyfi: true }]], smatt: [['Raunveruleg bygging viðtakanna á DNA. RAR er skorinn til að sýna lyfið.', ['isobygg']], ['Rannsóknum ber ekki saman um hvort frumudauðinn sjálfur fari um þennan viðtaka.', ['isodaudi']]] },
    { t: 'Hársekkurinn', g: 'vefur', sena: 'Husekkur', hluti: 'Minna', horn: { fra: [0.4, 0.7, 14.5], a: [-0.05, 0, 0] }, h: 'Hársekkurinn opnast aftur', x: 'Minni fita og færri stíflur. Bakteríunum fækkar líka því þær lifa á fitunni, og þá róast bólgan.', b: 'GG 1812; RD 368', r: ['isofita', 'isobakt'], an: ['Tappi, fita og bakteríur', 'Fitan kemst ekki út. Bakteríum fjölgar, daufkyrningar streyma að og gröftur myndast.', 'RD 364; Ro 311'], lykill: [['#f0c860', 'Fitukirtill'], ['#e0c090', 'Hornfrumur'], ['#8fe05a', 'Bakteríur'], ['#f4ecd0', 'Daufkyrningar']], smatt: [['Súlurnar sýna mælingar eftir fjögurra mánaða meðferð.', ['isofita']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  kedjur: {
    kirtill: [['Grunnfrumur skipta sér.', 'Nýju frumurnar fyllast af fitu.', 'Þær springa.', 'Fitan rennur upp á húðina.'], ['Lyfið fer inn í frumurnar.', 'Þær hætta að skipta sér.', 'Margar deyja.', 'Kirtillinn minnkar og fitan með.']],
    kjarni: [['Viðtakaparið situr á DNA.', 'Bremsuprótein heldur geninu lokuðu.'], ['Lyfið snýst í virkt form.', 'Það sest í RAR.', 'Bremsan fer og hjálparprótein kemur.', 'Genið er lesið.']],
  },
  ahrif: [
    { id: 'andlit', n: 'Bólur', p: [0.3, 6.35, 0.95], hl: 90, sv: 'blettur', d: 6, m: 'Miklu færri bólur', an: { h: 'Stórum bólum fjölgaði um 57%', x: '17 manns með mjög slæmar bólur fengu lyfleysu.', r: ['isopeck'] }, med: { h: 'Þeim fækkaði um 95%', x: '16 manns fengu lyfið strax. Rannsóknin er lítil og frá 1982 en stór samantekt frá 2023 sýnir líka mikil áhrif.', r: ['isopeck', 'isonet'] } },
    { id: 'fita', n: 'Húðfita', p: [-0.3, 7.05, 0.75], hl: -90, sv: 'blettur', d: 6, m: 'Húðin þornar', an: { h: 'Hormón auka húðfitu', x: 'Andrógen stækka fitukirtlana á kynþroskaskeiði.', b: 'RD 364; Gu 982' }, med: { h: 'Um 90% minni húðfita', x: 'Þetta mældist eftir fjóra mánuði. Fyrst minnkaði fitan og svo fækkaði bakteríunum.', r: ['isofita', 'isobakt'] } },
    { id: 'bringa', n: 'Bringa og bak', p: [0.3, 4.35, 0.95], hl: 90, sv: 'blettur', d: 8, m: 'Líka á bolnum', an: { h: 'Þar eru líka stórir kirtlar', x: 'Bólur á bol geta orðið djúpar og skilið eftir ör.', b: '99; RD 364' }, med: { h: 'Lyfið nær til allrar húðar', x: 'Það berst með blóðinu, ólíkt kremi. Bólur á bol svöruðu þó hægar en bólur í andliti.', r: ['isofita', 'isopeck'] } },
    { id: 'eftir', n: 'Eftir meðferðina', p: [-0.75, 3.6, 0.75], hl: -90, sv: 'blettur', d: 9, m: 'Batinn endist oft', med: { h: 'Um 22 af 100 fengu bólur aftur', x: 'Nær 20.000 manns tóku lyfið í fjóra mánuði eða lengur. Fylgst var með þeim í minnst eitt ár á eftir.', b: 'GG 1812', r: ['isoaftur'] } },
  ],
  auka: [
    { id: 'varir', n: 'Þurrar varir', p: [0.05, 6, 0.75], tala: '58 af 100', hopur: SAMAN, rh: ['isoauka'], h: 'Algengasta aukaverkunin', x: 'Varirnar þorna og springa. Húðin þornar líka hjá um helmingi. Þetta gengur til baka eftir meðferð.', b: 'GG 1811', r: ['isoauka'] },
    { id: 'nef', n: 'Blóðnasir', p: [0.05, 6.35, 0.85], tala: '24 af 100', hopur: SAMAN, rh: ['isoauka'], h: 'Slímhúðin í nefinu þornar', x: 'Þá springa litlar æðar auðveldar.', b: 'GG 1809', r: ['isoauka'] },
    { id: 'augu', n: 'Þurr augu', p: [0.33, 6.75, 0.65], tala: '27 af 100', hopur: SAMAN, rh: ['isoauka'], h: 'Fitukirtlar í augnlokum minnka líka', x: 'Fitan þaðan á að halda tárunum á auganu. Sumir sjá verr í myrkri.', b: 'GG 1793, 1809', r: ['isoauka'] },
    { id: 'blodfita', n: 'Hærri blóðfita', p: [0.5, 3.2, 0.6], tala: '44 af 100 fengu há þríglýseríð', hopur: '13.772 manns á meðferð. Talið meðal þeirra sem voru með eðlilegt gildi áður.', rh: ['isoblod'], h: 'Fitan situr lengur í blóðinu', x: 'Frumur taka hana hægar upp. Hækkunin er oftast lítil og gengur til baka.', b: 'GG 1812', r: ['isoblod'] },
    { id: 'lidir', n: 'Verkir í liðum og baki', p: LAERI, tala: 'Um 17 til 20 af 100', hopur: SAMAN, rh: ['isoauka'], h: 'Liðir, bak og vöðvar', x: 'Ekki er vitað nákvæmlega hvers vegna.', b: 'GG 1809, 1812', r: ['isoauka'] },
    { id: 'lidan', n: 'Líðan', p: [0.1, 7.25, 0.7], tala: 'Engin aukning í heild', hopur: 'Samantekt með 1,6 milljónum manna.', rh: ['isoged'], h: 'Umdeilt atriði', x: 'Sagt hefur verið frá þunglyndi hjá fólki á lyfinu. Stórar rannsóknir hafa ekki fundið meiri áhættu í hópnum, en þær útiloka ekki að einstaka maður sé viðkvæmur.', b: 'GG 1812', r: ['isoged'] },
    { id: 'tharmar', n: 'Bólga í þörmum', p: [0, 1, 0.9], tala: 'Engin aukning', hopur: 'Átta rannsóknir með 2,5 milljónum manna.', rh: ['isotharm'], h: 'Gömul tilgáta', x: 'Talið var að lyfið gæti valdið Crohns-sjúkdómi og sáraristilbólgu. Það hefur ekki staðist skoðun.', r: ['isotharm'] },
    { id: 'fostur', n: 'Fósturskaði', p: [0, 0.35, 0.7], alv: true, tala: 'Um 15 af 100 börnum', hopur: 'Börn með alvarlegan galla af 380 sem fæddust. Tölur milli rannsókna eru mjög ólíkar.', rh: ['isogalli'], h: 'Lyfið truflar þroska fósturs', x: 'A-vítamínsýra stýrir því hvernig andlit, hjarta, hóstarkirtill og heili myndast. Enginn skammtur er öruggur á meðgöngu.', b: 'GG 1812', r: ['isofost', 'isogalli'] },
  ],
  spurn: [
    { q: 'Hvað gerir ísótretínóín við fitukirtla?', o: ['Þeir skreppa saman og búa til minni húðfitu', 'Þeir stækka', 'Þeir fyllast af bakteríum', 'Þeir breytast í svitakirtla'], x: 'Fitufrumur kirtilsins hætta að skipta sér og margar deyja.', b: 'GG 1812; RD 368' },
    { q: 'Hvaða vítamíni er lyfið skylt?', o: ['A-vítamíni', 'C-vítamíni', 'B12-vítamíni', 'K-vítamíni'], x: 'Lyf af þessari gerð kallast retínóíð.', b: 'GG 1809; RD 368' },
    { q: 'Hvar eru viðtakarnir RAR og RXR?', o: ['Á DNA í kjarnanum', 'Í frumuhimnunni', 'Í hvatberanum', 'Utan á bakteríunni'], x: 'Þeir stýra því hvaða gen eru lesin.', b: 'GG 1809; RD 46', r: ['isobygg'] },
    { q: 'Hvers vegna fækkar bakteríunum?', o: ['Þær missa fituna sem þær lifa á', 'Lyfið er sýklalyf', 'Húðin verður súrari af lyfinu', 'Daufkyrningum fjölgar'], x: 'Húðfitan minnkaði fyrst og bakteríunum fækkaði á eftir.', r: ['isobakt'] },
  ],
}
