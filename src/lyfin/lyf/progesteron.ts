import type { Lyfjagogn } from '../gerd'
import { munnur, THVAG } from '../gogn'

const LYF = '#ffc08a'

export const progesteron: Lyfjagogn = {
  id: 'progesteron', n: 'Prógesterón', efni: 'Prógesterón', serheiti: ['Utrogestan', 'Crinone'], flokkur: 'hormon', lina: 'Kvenhormón', litur: LYF,
  systur: [['Medroxýprógesterón', 'Noretísterón'], 'RD 459'],
  ferd: [
    { ...munnur('Hylki, skeiðarhlaup eða sprauta', 'Hormónið er gefið sem fínmalað hylki, í leggöng eða í olíu með sprautu.'), b: 'GG 1183' },
    { id: 'lifur', n: 'Lifur', h: 'Mest brotnar niður strax', x: 'Lifrin brýtur nær allt prógesterón niður áður en það nær út í blóðið. Þess vegna þarf stóra skammta í hylkjum, eða að gefa það í leggöng eða með sprautu.', b: 'GG 1183; RD 459', vegur: 'lifur', fra: 'virkt', til: 'ovirkt', hlut: 0.9, lif: ['lifur'] },
    { id: 'heili', n: 'Leg og heili', h: 'Inn í kjarna frumunnar', x: 'Hormónið smýgur inn í frumurnar og sest á prógesterónviðtaka í kjarnanum. Estrógen fjölgar þessum viðtökum.', b: 'RD 459, 460', vegur: 'heili', fra: 'virkt', til: 'virkt', lif: ['heili'] },
    { id: 'nyru', n: 'Út aftur', h: 'Með þvagi', x: 'Lifrin breytir niðurbrotsefnunum svo þau leysast í vatni og nýrun skila þeim út með þvagi.', b: 'RD 460', vegur: 'nyru', fra: 'ovirkt', til: 'ovirkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Viðtakinn', g: 'mark', h: 'Viðtakinn kveikir á genum', x: 'Prógesterón sest í vasa viðtakans. Viðtakinn breytir um lögun, sest á DNA og kveikir á genum. Í leginu stöðvar það vöxt legslímunnar og breytir henni í slímhúð sem getur tekið við fóstri.', b: 'GG 1182; RD 459, 460', r: ['prbygg'], an: ['Gulbúið myndar prógesterón', 'Eftir egglos myndar gulbúið prógesterón. Ef ekki verður þungun fellur prógesterón snögglega og blæðingar hefjast.', 'GG 1182'], smatt: [['Raunveruleg bygging bindihluta prógesterónviðtakans úr mönnum með prógesteróni.', ['prbygg']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  mark: { skra: 'progesteron', teg: 'kjarni', fylgd: true, skali: 0.86, y: 0.95, litir: ['#d0a070', '#6e4a20', '#f4dcc0'], n: ['Prógesterónviðtaki', [-1.35, 1.2, 0.5], -60], inn: ['#7ce0ff', 'RNA'], lyf: ['Prógesterón', 60], inni: 'Kjarni frumunnar' },
  ahrif: [
    { id: 'leg', n: 'Leg', p: [0, 0.2, 0.55], hl: 90, lif: [], d: 9, m: 'Ver legslímuna', an: { h: 'Estrógen eitt og sér', x: 'Estrógen án prógesteróns lætur legslímuna vaxa áfram. Þá eykst hætta á krabbameini í legi.', b: 'GG 1190' }, med: { h: 'Með estrógeni eftir tíðahvörf', x: 'Konur með leg sem fá estrógen eftir tíðahvörf fá prógesterón eða skylt lyf með til að verja legslímuna. Fínmalað prógesterón er oft valið.', b: 'GG 1190' } },
    { id: 'frjosemi', n: 'Frjósemi', p: [-0.3, 0.35, 0.5], hl: -90, lif: [], d: 8, m: 'Styður legslímuna', med: { h: 'Í tæknifrjóvgun', x: 'Prógesterón er gefið í leggöng í frjósemismeðferð til að legslíman geti tekið við fósturvísinum.', b: 'GG 1183' } },
  ],
  auka: [
    { id: 'brjost', n: 'Brjóst', p: [0.6, 4.05, 0.75], tala: 'Algengt', h: 'Eymsli í brjóstum og vökvasöfnun', x: 'Algengar aukaverkanir eru eymsli í brjóstum, bjúgur, þyngdarbreytingar, bólur og óreglulegar blæðingar.', b: 'RD 460' },
    { id: 'skap', n: 'Höfuð', p: [0, 6.6, 0.5], tala: 'Hjá sumum', h: 'Depurð og breytt kynhvöt', x: 'Sumar konur finna fyrir depurð, einkennum líkt og fyrir blæðingar og breyttri kynhvöt.', b: 'RD 460' },
    { id: 'tappi', n: 'Æðar', p: [0.3, -2.8, 0.4], alv: true, tala: 'Aukin hætta', h: 'Blóðtappi', x: 'Lyf af þessari gerð auka hættu á blóðtappa.', b: 'RD 460' },
  ],
  spurn: [
    { q: 'Hvers vegna þarf stóra skammta af prógesteróni í hylkjum?', o: ['Lifrin brýtur mest niður strax', 'Það fer ekki úr maganum', 'Nýrun skila því strax', 'Það festist í fitu'], x: 'Því er það líka gefið í leggöng eða með sprautu.', b: 'GG 1183; RD 459' },
    { q: 'Hvað gerir prógesterón við legslímuna?', o: ['Stöðvar vöxt og undirbýr hana fyrir fóstur', 'Lætur hana vaxa hraðar', 'Eyðir henni', 'Engin áhrif'], x: 'Þegar prógesterón fellur hefjast blæðingar.', b: 'GG 1182' },
    { q: 'Hvers vegna fá konur með leg prógesterón með estrógeni?', o: ['Til að verja legslímuna', 'Til að styrkja bein', 'Til að lækka blóðþrýsting', 'Til að bæta svefn'], x: 'Estrógen eitt og sér eykur hættu á krabbameini í legi.', b: 'GG 1190' },
  ],
}
