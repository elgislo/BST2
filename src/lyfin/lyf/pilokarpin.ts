import type { Lyfjagogn } from '../gerd'

const LYF = '#90f0c0'

export const pilokarpin: Lyfjagogn = {
  id: 'pilokarpin', n: 'Pílókarpín', efni: 'Pílókarpín', serheiti: ['Isopto Carpine', 'Salagen'], flokkur: 'hud', lina: 'Gláka og munnþurrkur', litur: LYF,
  systur: [['Karbakól', 'Sevímelín'], 'GG 224'],
  ferd: [
    { id: 'auga', n: 'Auga', h: 'Augndropar', x: 'Pílókarpín er efni úr jurt. Við gláku er það sett í augað sem dropar eða í litlum hylkjum sem losa það hægt.', b: 'GG 23, 222, 224', vegur: 'nef', merki: 'Augað', fra: 'virkt', til: 'virkt', lif: [] },
    { id: 'lithimna', n: 'Lithimnan', h: 'Múskarínviðtakar', x: 'Lyfið sest á múskarínviðtaka í vöðvum augans. Það er hlutaörvi.', b: 'GG 223; RD 182', vegur: 'nef', merki: 'Augað', fra: 'virkt', til: 'virkt', lif: [] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'augu', n: 'Augu', p: [0.33, 6.75, 0.65], hl: 90, lif: [], d: 8, m: 'Sjáaldrið þrengist', an: { h: 'Lithimnan lokar frárennslinu', x: 'Við bráða gláku fellur lithimnan saman þegar sjáaldrið víkkar og lokar horninu þar sem augnvökvinn rennur út. Þrýstingurinn hækkar og augað skaðast.', b: 'RD 183' }, med: { h: 'Hornið opnast', x: 'Lyfið lætur hringvöðva lithimnunnar dragast saman. Sjáaldrið þrengist, lithimnan dregst frá horninu og augnvökvinn rennur út. Hjá heilbrigðum breytir það litlu.', b: 'RD 182, 183, 184' } },
    { id: 'munnur', n: 'Munnvatn', p: [0.05, 6, 0.75], hl: -90, lif: ['munnvatn'], m: 'Meira munnvatn', an: { h: 'Munnþurrkur', x: 'Eftir geislameðferð á höfði og hálsi eða í Sjögren-heilkenni mynda kirtlarnir lítið munnvatn og tár.', b: 'GG 224' }, med: { h: 'Kirtlarnir örvast', x: 'Sem tafla eykur lyfið munnvatn ef kirtlarnir starfa enn að einhverju leyti. Auðveldara verður að kyngja.', b: 'GG 224; RD 184' } },
  ],
  auka: [
    { id: 'sviti', n: 'Sviti', p: [2.1, 0.2, 0.5], kort: 'hud', tala: 'Algengast', h: 'Svitakirtlar eru næmastir', x: 'Svitakirtlar eru sérstaklega næmir fyrir lyfinu. Sviti er algengasta kvörtunin við töflurnar.', b: 'GG 223, 224' },
    { id: 'sjon', n: 'Sjón', p: [0.33, 6.75, 0.65], tala: 'Með augndropum', h: 'Augað stillir á nærsýn', x: 'Brávöðvinn dregst saman og augasteinninn bungar. Augað stillir sig þá á það sem er nálægt.', b: 'RD 182' },
  ],
  spurn: [
    { q: 'Hvers vegna lækkar pílókarpín augnþrýsting við bráða gláku?', o: ['Sjáaldrið þrengist og frárennslið opnast', 'Það minnkar myndun augnvökva', 'Það víkkar sjáaldrið', 'Það þurrkar augað'], x: 'Lithimnan dregst frá horninu.', b: 'RD 183' },
    { q: 'Hver er algengasta aukaverkun pílókarpíntaflna?', o: ['Sviti', 'Munnþurrkur', 'Hægðatregða', 'Hraður hjartsláttur'], x: 'Svitakirtlar eru næmastir.', b: 'GG 224' },
  ],
}
