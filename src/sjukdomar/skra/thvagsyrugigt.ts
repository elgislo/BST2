import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#ffcf70', 'Uppleyst þvagsýra'], ['#fff4c8', 'Kristall'], ['#b9a8f0', 'Daufkyrningur'], ['#e8a04a', 'Stórfruma'], ['#ff7a4a', 'Bólguboð, svo sem IL-1'], ['#64a8c8', 'Brjósk'], ['#e4dcc0', 'Þvagsýruhnútur']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [1, 0.9, 13.5], a: [0.45, 0, 0] }
export const thvagsyrugigt: Sjukdomur = {
  id: 'thvagsyrugigt', n: 'Þvagsýrugigt', flokkur: 'gigt', lina: 'Nálar úr þvagsýru kveikja bál í liðnum', litur: '#ffcf70', leit: 'gout kristallar stóratá púrín þvagsýra', iBlodi: true,
  hvar: {
    h: 'Úr blóðinu í tána', x: 'Þvagsýra er úrgangsefni sem á að fara út með þvagi. Ef hún safnast fyrir getur hún kristallast þar sem kalt er. Smelltu á stað.', b: '505; RD 356; Ro 786, 787',
    stadir: [
      { id: 'tain', n: 'Stóratá', p: [1.05, -8.9, 1.1], hl: 70, sv: 'bolga', d: 9, m: 'Rauð og sár', an: { h: 'Lítill liður með mikið álag', x: 'Grunnliðurinn tengir stórutá við ristarbeinið.', b: '148' }, med: { h: 'Flestir fá kast hér', x: 'Um 73% höfðu fengið kast í þennan lið í samantekt á 2.325 manns. Þvagsýra kristallast fremur í kulda og táin er fjarri hlýjum kroppnum.', b: 'Ro 788; RD 356; GG 994', r: ['stewart16'] } },
      { id: 'nyru', n: 'Nýru', p: [0.55, 2.35, 0.1], hl: 80, lif: ['nyru'], m: 'Skila of litlu út', an: { h: 'Sía og endurheimta', x: 'Þvagsýran síast út í frumþvag. Mest af henni fer aftur inn í blóðið og aðeins lítill hluti út.', b: '510; Ro 787; RD 392' }, med: { h: 'Oftast sitja nýrun á henni', x: 'Hjá flestum er vandinn sá að of lítið skilst út. Kristallar geta líka myndað nýrnasteina.', b: 'GG 994; Ro 787' } },
      { id: 'hnutar', n: 'Hnútar undir húð', p: [1.95, 1.1, 0.4], hl: 60, sv: 'blettur', d: 8, m: 'Eftir mörg ár', med: { h: 'Hvítar útfellingar', x: 'Kristallar safnast í hnúta í liðum, sinum og jafnvel á eyrum.', b: 'Ro 787; RD 356' } },
    ],
  },
  bilun: {
    sena: 'Staratain', horn: HORN, lykill: LYKILL,
    heil: { h: 'Þvagsýran helst uppleyst', x: 'Liðvökvinn er tær og smyr brjóskið. Þvagsýran er þó aldrei langt frá því að falla út.', b: '160; GG 994' },
    sjuk: { h: 'Kristallar kveikja bólgu', x: 'Stórfrumur gleypa nálarnar og losa IL-1. Þá streyma daufkyrningar að, éta kristallana, springa og losa ensím sem skemma vefinn.', b: 'Ro 788; RD 356' },
  },
  framvinda: {
    sena: 'Staratain', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Jafnvægi', x: 'Þvagsýra verður til þegar púrín brotna niður. Nýrun skila nógu miklu út.', b: '505; Ro 787' },
      { n: 'Há þvagsýra', h: 'Einkennalaust', x: 'Þetta getur staðið árum saman. Flestir fá aldrei gigt þótt þvagsýran sé há.', b: 'Ro 786, 788' },
      { n: 'Kast', h: 'Skyndilegur sársauki', x: 'Liðurinn verður heitur, rauður og ákaflega sár. Kastið gengur yfir á dögum eða vikum, líka án meðferðar.', b: 'Ro 788; GG 994' },
      { n: 'Hlé', h: 'Allt virðist gott', x: 'Einkennin hverfa en þvagsýran er enn há. Köstin geta því komið aftur.', b: 'Ro 787, 788' },
      { n: 'Langvinn', h: 'Hnútar og skemmdir', x: 'Kristallarnir safnast í hnúta. Liðhimnan þykknar og brjósk og bein eyðast.', b: 'Ro 787' },
    ],
    smatt: 'Há þvagsýra er forsenda gigtarinnar en dugar ekki ein og sér. Erfðir og umhverfi ráða líka miklu.',
  },
  einkenni: [
    { id: 'ta', n: 'Eldrauð og aum tá', p: [1.05, -8.9, 1.1], x: 'Verkurinn kemur snögglega og er mjög sár.', kedja: ['Daufkyrningar losa ensím og hvarfgjörn súrefnisefni.', 'IL-1 frá stórfrumum kallaði á þá.', 'Stórfrumurnar gleyptu kristalla.', 'Of mikil þvagsýra var í blóðinu.'], b: 'Ro 788; RD 356' },
    { id: 'aftur', n: 'Kemur aftur og aftur', p: [0.82, -4.5, 0.2], x: 'Oftast einn liður í einu og einkennalaust á milli.', kedja: ['Nýir kristallar falla út.', 'Þvagsýran lækkaði ekki þótt bólgan hjaðnaði.', 'Nýrun skila of litlu út eða of mikið myndast.'], b: 'Ro 787, 788; GG 994' },
    { id: 'hnutur', n: 'Hvítir hnútar', p: [1.95, 1.1, 0.4], x: 'Þeir geta sést undir húð á fingrum, olnbogum og eyrum.', kedja: ['Bólgufrumur umlykja stóra köggla af kristöllum.', 'Kristallar hafa safnast upp í mörg ár.', 'Þvagsýran hefur verið há allan tímann.'], b: 'Ro 787' },
    { id: 'steinn', n: 'Nýrnasteinar', p: [0.55, 2.35, 0.1], x: 'Þvagsýra getur líka fallið út í þvagfærunum.', kedja: ['Kristallar vaxa saman í stein.', 'Styrkur þvagsýru í þvaginu er hár.', 'Of mikið myndast af henni.'], b: 'Ro 787; GG 994' },
  ],
  maeling: {
    h: 'Hvað sker úr?', x: 'Kristallar í liðvökvanum segja mest. Há þvagsýra ein og sér dugar ekki.', b: 'Ro 786–788',
    lidir: [
      { id: 'blod', n: 'Þvagsýra í blóði', heil: 'Um 0,3 mmól/l, sem er nálægt því mesta sem helst uppleyst.', x: 'Hærra gildi eykur líkur á útfellingu. Margir með há gildi fá þó aldrei einkenni.', b: 'GG 994; Ro 786', s: 0.25 },
      { id: 'vokvi', n: 'Liðvökvi í smásjá', heil: 'Tær, með fáum frumum.', x: 'Nálarlaga kristallar sjást inni í daufkyrningum.', b: 'Ro 787', s: 0.5 },
      { id: 'lidur', n: 'Liðurinn eftir mörg ár', heil: 'Slétt brjósk og heil bein.', x: 'Bein eyðist við jaðar liðsins þar sem hnútar og bólginn vefur liggja að því.', b: 'Ro 787', s: 1 },
    ],
  },
  kedja: ['Púrín brotna niður í þvagsýru', 'Þvagsýra safnast í blóði', 'Kristallar falla út í liðnum', 'Stórfrumur losa IL-1', 'Daufkyrningar valda bólgu og verk'],
  lyf: [{ id: 'allopurinol', skref: 'Púrínleiðin', hlekkur: 0 }, { id: 'ibufen', skref: 'Ensímið', hlekkur: 4 }, { id: 'prednisolon', skref: 'Viðtakinn', hlekkur: 3 }],
  spurn: [
    { q: 'Úr hverju verður þvagsýra til?', o: ['Púrínum', 'Fitusýrum', 'Glúkósa', 'Kólesteróli'], x: 'Púrín eru meðal annars í DNA og RNA.', b: '505; Ro 787' },
    { q: 'Hvers vegna er stóratá algengur staður?', o: ['Þar er kaldara og kristallar myndast frekar', 'Þar er mest blóðflæði', 'Þar myndast þvagsýran', 'Þar er ekkert brjósk'], x: 'Leysni þvagsýru minnkar í kulda.', b: 'RD 356; GG 994' },
    { q: 'Hvaða frumur éta kristallana í kasti og springa?', o: ['Daufkyrningar', 'Rauð blóðkorn', 'Blóðflögur', 'Taugafrumur'], x: 'Ensímin sem losna skemma vefinn og viðhalda bólgunni.', b: 'Ro 788; RD 356' },
    { q: 'Hvað gildir um fólk með háa þvagsýru?', o: ['Aðeins hluti þess fær gigt', 'Allir fá gigt', 'Enginn fær gigt', 'Það fær liðagigt'], x: 'Erfðir og umhverfi hafa líka áhrif.', b: 'Ro 786' },
  ],
  visb: ['Karlmaður vaknar um miðja nótt og þolir ekki sængina ofan á fætinum.', 'Grunnliður stórutáar er rauður, heitur og þrútinn.', 'Sams konar kast gekk yfir af sjálfu sér í fyrra.', 'Nálarlaga kristallar sjást í liðvökvanum.'],
}
