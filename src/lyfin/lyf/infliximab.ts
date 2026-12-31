import type { Lyfjagogn } from '../gerd'
import { hjarta } from '../gogn'

const LYF = '#8ad8a0'

export const infliximab: Lyfjagogn = {
  id: 'infliximab', n: 'Ínflixímab', efni: 'Ínflixímab', serheiti: ['Remicade'], flokkur: 'melting', lina: 'Bólga í þörmum og liðagigt', litur: LYF,
  ferd: [
    { id: 'aed', n: 'Bláæð', h: 'Gefið með innrennsli í æð', x: 'Lyfið er mótefni, að fjórðungi úr mús og þremur fjórðu úr manni. Það er gefið í æð með nokkurra vikna millibili.', b: 'GG 1018, 1359', vegur: 'handleggur', fra: 'virkt', til: 'virkt', lif: [] },
    { ...hjarta(' Mótefnið helmingast á 8 til 10 dögum, svo áhrifin vara lengi.'), b: '367; GG 1359' },
    { id: 'thermar', n: 'Bólginn vefur', h: 'Þar sem TNF er mest', x: 'TNF er eitt helsta boðefnið í bólgunni í Crohns-sjúkdómi og liðagigt.', b: 'GG 1359', vegur: 'vefir', merki: 'Bólginn vefur', fra: 'virkt', til: 'virkt', lif: [] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'TNF', g: 'mark', h: 'TNF kemst ekki á viðtakann', x: 'Ínflixímab grípur TNF fast og heldur því frá viðtökum sínum. Það sest líka á TNF á yfirborði bólgufrumna og getur fengið ónæmiskerfið til að eyða þeim frumum.', b: 'GG 1018, 1359', r: ['infbygg'], an: ['TNF kyndir undir bólgu', 'Bólgufrumur losa TNF. Það kallar á fleiri frumur og heldur bólgunni gangandi.', 'GG 1359'], smatt: [['Raunveruleg bygging einnar einingar TNF úr mönnum með Fab-armi ínflixímabs. Í líkamanum er TNF þrjár einingar saman.', ['infbygg']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  mark: { skra: 'infliximab', teg: 'kyrr', mot: LYF, skali: 0.6, y: -0.3, litir: ['#e0a080', '#7a3e22', '#f6d4bc'], n: ['TNF', [-1.5, 0.1, 0.4], -120], inn: ['#ff6f8a', 'TNF'], lyf: ['Ínflixímab', 60] },
  ahrif: [
    { id: 'thermar', n: 'Þarmar', p: [0.6, 0.4, 0.85], hl: 90, lif: ['ristill'], d: 8, m: 'Færri köst', an: { h: 'Crohns-sjúkdómur', x: 'Bólgan getur náð í gegnum þarmavegginn og myndað fistla.', b: 'GG 1359' }, med: { h: 'Um tveir af hverjum þremur fá færri köst', x: 'Lyfið hjálpar líka fistlum að lokast og gagnast í sáraristilbólgu sem svarar ekki öðru.', b: 'GG 1359' } },
    { id: 'lidir', n: 'Liðir', p: [0.75, -2.6, 0.2], hl: 90, m: 'Minni liðbólga', med: { h: 'Með metótrexati', x: 'Í liðagigt bætti lyfið einkenni meira en metótrexat eitt sér.', b: 'GG 1018' } },
  ],
  auka: [
    { id: 'innrennsli', n: 'Viðbrögð við innrennsli', p: [0.25, 3.8, 0.6], tala: 'Um 1 af 6', h: 'Hiti, ofsakláði og lágur blóðþrýstingur', x: 'Koma innan 1 til 2 tíma frá innrennsli. Sjaldan verður ofnæmislost.', b: 'GG 1018, 1359' },
    { id: 'berklar', n: 'Sýkingar og berklar', p: [-0.95, 3.9, 0.4], alv: true, h: 'TNF heldur berklum í skefjum', x: 'Án TNF getur dulin berklasýking vaknað og dreifst. Sýkingar í öndunarvegi eru líka algengari.', b: 'GG 1359' },
    { id: 'motefni', n: 'Mótefni gegn lyfinu', p: [0.5, 4.2, 0.6], tala: 'Minnst 10 af 100 á ári hætta', h: 'Líkaminn þekkir músarhlutann', x: 'Mótefni gegn lyfinu draga úr áhrifum þess. Á hverju ári hætta minnst 10% vegna þess eða aukaverkana.', b: 'GG 1359' },
  ],
  spurn: [
    { q: 'Hvaða boðefni grípur ínflixímab?', o: ['TNF', 'IL-4', 'IgE', 'Histamín'], x: 'TNF kemst þá ekki á viðtaka sína.', b: 'GG 1018' },
    { q: 'Hvers vegna þarf að leita að berklum áður en lyfið er gefið?', o: ['Án TNF getur dulin berklasýking vaknað', 'Lyfið veldur berklum beint', 'Berklalyf eyða lyfinu', 'Berklar loka æðum'], x: 'TNF heldur berklasýkingu í skefjum.', b: 'GG 1359' },
  ],
}
