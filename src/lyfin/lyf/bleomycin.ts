import type { Lyfjagogn } from '../gerd'
import { hjarta } from '../gogn'

const LYF = '#8ad0ff'

export const bleomycin: Lyfjagogn = {
  id: 'bleomycin', n: 'Bleómýcín', efni: 'Bleómýcín', flokkur: 'krabbi', lina: 'Eistnakrabbamein og Hodgkin-eitilfrumukrabbamein', litur: LYF,
  systur: [['Daktínómýcín'], 'RD 725'],
  ferd: [
    { id: 'handleggur', n: 'Æð', h: 'Sprauta', x: 'Lyfið er gefið í æð, vöðva eða undir húð. Það kemur úr bakteríu af ættkvíslinni Streptomyces.', b: 'GG 1716, 1717', vegur: 'handleggur', fra: 'virkt', til: 'virkt', lif: [] },
    { ...hjarta(' Mikið safnast í húð og lungu.'), b: '367; GG 1717' },
    { id: 'nyru', n: 'Nýru', h: 'Mest út óbreytt', x: 'Um tveir þriðju fara óbreyttir út með þvagi. Ef nýrun starfa illa safnast lyfið upp og hætta á lungnaskaða eykst.', b: 'GG 1717', vegur: 'nyru', fra: 'virkt', til: 'virkt', lif: ['nyru'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'dna', n: 'DNA', p: [0.15, 2.2, 0.5], hl: 100, lif: [], m: 'DNA klippt með súrefnisstökum', an: { h: 'Æxlisfrumur', x: 'Krabbameinsfrumur þurfa heilt DNA til að skipta sér.', b: 'RD 721' }, med: { h: 'Járn og súrefni', x: 'Lyfið bindur járn og sest á DNA. Með súrefni myndast hvarfgjörn efni sem brjóta DNA-strenginn. Það verkar líka á frumur sem eru ekki að skipta sér.', b: 'RD 725; GG 1716, 1717' } },
    { id: 'eistu', n: 'Eistu', p: [0, -0.45, 0.6], hl: -90, lif: [], m: 'Getur læknað', an: { h: 'Eistnakrabbamein og Hodgkin', x: 'Lyfið verkar vel á æxli í eistum og eggjastokkum og á Hodgkin-eitilfrumukrabbamein.', b: 'GG 1716, 1717' }, med: { h: 'Bælir ekki merginn', x: 'Lyfið bælir beinmerginn lítið og fer því vel með öðrum krabbameinslyfjum. Með cisplatíni og etópósíði getur það læknað eistnakrabbamein.', b: 'GG 1717; RD 725' } },
  ],
  auka: [
    { id: 'lungu', n: 'Bandvefur í lungum', p: [0.75, 3.9, 0.4], alv: true, tala: 'Um 10 af 100, banvænt hjá 1 af 100', h: 'Lungun stífna', x: 'Ensímið sem brýtur lyfið niður er lítið í lungum og húð. Þar safnast það og skaðar vefinn. Lungun verða stíf. Fyrsta merkið er þurr hósti.', b: 'RD 725; GG 1717' },
    { id: 'hud', n: 'Húð', p: [2.1, 0.2, 0.5], kort: 'hud', tala: 'Um helmingur', h: 'Húðin dökknar og þykknar', x: 'Húðin getur dökknað, þykknað, roðnað og jafnvel myndað sár, oft á fingurgómum og olnbogum.', b: 'RD 725; GG 1717' },
    { id: 'hiti', n: 'Hár hiti', p: [0.1, 7.25, 0.7], tala: 'Margir', h: 'Hiti og ofnæmi', x: 'Margir fá háan hita og sumir ofnæmisviðbrögð.', b: 'RD 725' },
  ],
  spurn: [
    { q: 'Hvers vegna skaðar bleómýcín einkum lungu og húð?', o: ['Þar er lítið af ensíminu sem brýtur það niður', 'Þar er mest blóð', 'Þar er mest DNA', 'Þar eru engar átfrumur'], x: 'Lyfið safnast þar.', b: 'GG 1717' },
    { q: 'Hvaða kostur gerir bleómýcín gott í samsetta meðferð?', o: ['Það bælir beinmerginn lítið', 'Það er tekið inn', 'Það veldur ekki hárlosi', 'Það kemst í heilann'], x: 'Aukaverkanir þess skarast ekki við önnur lyf.', b: 'GG 1716, 1717' },
  ],
}
