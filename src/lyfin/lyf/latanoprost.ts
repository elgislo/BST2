import type { Lyfjagogn } from '../gerd'

const LYF = '#c8a0ff'
const AUGA: [number, number, number] = [0.2, 6.85, 0.75]

export const latanoprost: Lyfjagogn = {
  id: 'latanoprost', n: 'Latanóprost', efni: 'Latanóprost', serheiti: ['Xalatan'], flokkur: 'hud', lina: 'Gláka', litur: LYF, stadbundid: 'Lyfið verkar í auganu',
  systur: [['Bímatóprost', 'Travóprost'], 'RD 239'],
  ferd: [
    { id: 'auga', n: 'Augað', h: 'Dropi í augað', x: 'Latanóprost er forlyf. Það kemst vel gegnum hornhimnuna, og þar breyta ensím því í virka efnið, latanóprostsýru.', b: 'GG 1780, 1787', vegur: 'nef', merki: 'Augað', fra: 'tafla', til: 'virkt', lif: [] },
    { id: 'lithimna', n: 'Brárvöðvinn', h: 'Sest á FP-viðtaka', x: 'Virka efnið berst að brárvöðvanum og frumum sem augnvökvinn rennur um. Þar eru FP-viðtakarnir sem lyfið á að virkja.', b: 'GG 1787', vegur: 'nef', merki: 'Augað', fra: 'virkt', til: 'virkt', lif: [] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Viðtakinn', g: 'mark', h: 'Augnvökvinn rennur greiðar út', x: 'Latanóprostsýra líkist prostaglandíni F2-alfa og virkjar FP-viðtakann. Viðtakinn virkjar Gq-prótein og kalsíum hækkar í frumunni. Þá rennur augnvökvinn auðveldar út um hliðarleið gegnum brárvöðvann og þrýstingurinn í auganu lækkar. Nákvæmlega hvernig er enn óljóst.', b: 'GG 952, 1787; RD 239', r: ['latbygg'], an: ['Of hár þrýstingur í auganu', 'Augnvökvi myndast stöðugt og rennur út. Ef útrennslið tregðast hækkar þrýstingurinn. Það skemmir sjóntaugina og er ein algengasta orsök blindu sem hægt er að koma í veg fyrir.', 'RD 182, 183'], smatt: [['Raunveruleg bygging FP-viðtaka úr mönnum með latanóprostsýru og G-próteini, skorin í tvennt. Lega í himnu er reiknuð.', ['latbygg']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  mark: { skra: 'latanoprost', teg: 'orvi', skali: 0.72, x: 0.3, y: 0.8, himna: 1.5, litir: ['#a8c8e8', '#2f4a6a', '#d8e8f8'], n: ['FP-viðtaki', [1.3, -0.2, 0.3], 60], inn: ['#7fd4ff', 'Kalsíum'], lyf: ['Latanóprostsýra', 130], uti: 'Utan frumu', inni: 'Inni í frumu' },
  ahrif: [
    { id: 'thrystingur', n: 'Augað', p: AUGA, hl: 80, lif: [], d: 8, m: 'Lægri þrýstingur í auganu', med: { h: 'Sjónsviðið helst lengur', x: 'Í breskri rannsókn á 516 manns með nýgreinda gláku lækkaði þrýstingurinn um tæp 4 mmHg á tveimur árum. Sjónsviðið versnaði mun síðar en á lyfleysu, áhættan var um helmingi minni.', b: 'GG 1787', r: ['latukgts'] } },
  ],
  auka: [
    { id: 'lithimna', n: 'Lithimnan', p: AUGA, tala: 'Algengt', h: 'Lithimnan breytir um lit', x: 'Lyfið getur breytt lit lithimnunnar. Þetta er algeng aukaverkun.', b: 'RD 183', r: ['latlit'] },
    { id: 'har', n: 'Augnhárin', p: [0.2, 6.95, 0.78], tala: 'Algengt', h: 'Augnhárin vaxa', x: 'Augnhárin geta vaxið meira en áður. Í einu tilviki hurfu breytingarnar þegar lyfinu var hætt.', b: 'RD 183', r: ['latlit', 'lathar'] },
  ],
  spurn: [
    { q: 'Hvers vegna er latanóprost gefið sem forlyf?', o: ['Það kemst betur gegnum hornhimnuna', 'Það endist lengur í blóðinu', 'Það er ódýrara', 'Það skaðar ekki lifrina'], x: 'Ensím í auganu breyta því svo í virka efnið.', b: 'GG 1780' },
    { q: 'Hvernig lækkar lyfið þrýstinginn í auganu?', o: ['Augnvökvinn rennur greiðar út', 'Minni augnvökvi myndast', 'Augað minnkar', 'Lithimnan dregst saman'], x: 'Útrennslið eykst um hliðarleið gegnum brárvöðvann.', b: 'GG 1787' },
    { q: 'Hvaða G-prótein virkjar FP-viðtakinn?', o: ['Gq', 'Gs', 'Gi', 'Ekkert'], x: 'Gq hækkar kalsíum í frumunni.', b: 'GG 1787' },
  ],
}
