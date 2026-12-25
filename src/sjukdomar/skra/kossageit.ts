import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#d8a888', 'Hornlag'], ['#d89a34', 'Hrúður'], ['#4cb878', 'Bakteríur'], ['#8a62d0', 'Daufkyrningur'], ['#e0b850', 'Festingar']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [0.6, 0.6, 14], a: [0.4, 0, 0] }
export const kossageit: Sjukdomur = {
  id: 'kossageit', n: 'Kossageit', flokkur: 'syking', iBlodi: false, lina: 'Bakteríur í ysta lagi húðarinnar mynda gult hrúður', litur: '#e0a840', leit: 'impetigo hrúður sár börn klasakokkar keðjukokkar staphylococcus aureus streptococcus húðsýking leikskóli blöðrur múpírósín fúsidín',
  hvar: {
    h: 'Oftast í andliti og á útlimum', x: 'Hún byrjar gjarnan þar sem húðin er rispuð. Smelltu á stað.', b: 'Ro 856–857', r: ['kos_yfir'],
    stadir: [
      { id: 'munnur', n: 'Við munn og nef', p: [0.05, 6.2, 0.95], hl: 90, sv: 'blettur', d: 7, m: 'Algengur staður', an: { h: 'Heil húð er góð vörn', x: 'Hornlagið er úr mörgum lögum af dauðum frumum.', b: '95–96' }, med: { h: 'Gult hrúður', x: 'Lítill rauður blettur verður að blöðru sem springur. Vökvinn þornar og gulnar.', b: 'Ro 857', r: ['kos_yfir'] } },
      { id: 'nef', n: 'Nasir', p: [-0.05, 6.4, 1.0], hl: -90, sv: 'blettur', d: 5, m: 'Bakterían býr þar hjá sumum', med: { h: 'Smit frá eigin nefi', x: 'Klasakokkar geta lifað í nösum án einkenna og borist þaðan á húðina.', b: 'Ro 857; GG 1544' } },
      { id: 'handleggur', n: 'Handleggir', p: [-1.75, 1.6, 0.3], hl: -90, sv: 'blettur', d: 8, m: 'Eftir klór eða bit', med: { h: 'Kemur í rispur', x: 'Exem, kláðamaur og skordýrabit opna leið inn.', r: ['kos_yfir'] } },
      { id: 'nyru', n: 'Nýru', p: [0.72, 1.75, -0.1], hl: 100, lif: ['nyru'], d: 8, m: 'Sjaldgæfur fylgikvilli', med: { h: 'Nýrnabólga síðar', x: 'Getur komið 1–3 vikum eftir sýkingu með keðjukokkum. Sýklalyf virðast ekki minnka þá hættu.', r: ['kos_yfir'] } },
    ],
  },
  bilun: {
    sena: 'Hrudrin', horn: HORN, lykill: LYKILL,
    heil: { h: 'Hornlagið er heilt', x: 'Frumurnar undir því eru festar saman.', b: '95–96' },
    sjuk: { h: 'Gröftur undir hornlaginu', x: 'Bakteríur og daufkyrningar safnast þar fyrir. Þunnt þakið springur og vökvinn þornar í hrúður.', b: 'Ro 856–857' },
  },
  framvinda: {
    sena: 'Hrudrin', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Bakteríur komast ekki inn', x: 'Ysta lag húðarinnar er heilt.', b: '95–96' },
      { n: 'Smit', h: 'Rispa opnar leið', x: 'Bakterían berst oftast við beina snertingu.', b: 'Ro 857', r: ['kos_yfir'] },
      { n: 'Blaðra', h: 'Lítil blaðra með greftri', x: 'Daufkyrningar safnast undir hornlagið.', b: 'Ro 856–857' },
      { n: 'Hrúður', h: 'Blaðran springur', x: 'Vökvinn þornar og verður hunangsgulur.', b: 'Ro 857', r: ['kos_yfir'] },
      { n: 'Dreifing', h: 'Nýir blettir í kring', x: 'Hún er mjög smitandi. Talið er að um 162 milljónir barna í heiminum séu með hana hverju sinni.', b: 'Ro 857', r: ['kos_tidni', 'kos_blodrur'] },
    ],
    smatt: 'Litla myndin á við gerðina með stórum blöðrum, um 30% tilfella. Þar klippir eitur frá klasakokkum festingarnar á milli frumna.',
  },
  einkenni: [
    { id: 'hrudur', n: 'Gult hrúður', p: [0.05, 6.2, 0.95], x: 'Það situr ofan á rauðri húð.', kedja: ['Vökvi úr blóði lekur upp og þornar.', 'Blaðran springur.', 'Bakteríur vaxa undir hornlaginu.'], b: 'Ro 857' },
    { id: 'kladi', n: 'Kláði og eymsli', p: [-1.75, 1.6, 0.3], x: 'Börn klóra sér oft og þá koma fleiri rispur.', kedja: ['Bólgan ertir taugaenda.', 'Hvít blóðkorn safnast að.'], b: 'Ro 856', r: ['kos_yfir'] },
    { id: 'blodrur', n: 'Slappar blöðrur', p: [1.1, -4.6, 0.55], x: 'Algengastar hjá börnum yngri en tveggja ára.', kedja: ['Frumur losna hver frá annarri.', 'Eitur klippir festingarnar.', 'Klasakokkar losa eitrið.'], r: ['kos_blodrur'] },
    { id: 'heitt', n: 'Roði, hiti og eymsli sem breiðast út', p: [1.1, -7.9, 0.4], x: 'Þá þarf að fara fljótt til læknis.', kedja: ['Bakteríur eru komnar dýpra.', 'Netjubólga er að byrja.'], r: ['kos_yfir'] },
  ],
  maeling: {
    h: 'Hvernig þekkist hún?', x: 'Oftast nægir að skoða húðina.', r: ['kos_yfir'],
    lidir: [
      { id: 'skodun', n: 'Skoðun', heil: 'Slétt húð.', x: 'Hunangsgult hrúður er einkennandi.', b: 'Ro 857', r: ['kos_yfir'], s: 0.75 },
      { id: 'rakt', n: 'Strok í ræktun', heil: 'Aðeins venjulegar húðbakteríur.', x: 'Sýnir hvaða baktería vex og hvaða sýklalyf virka á hana.', r: ['kos_yfir'], s: 0.75 },
    ],
  },
  kedja: ['Baktería berst á rispaða húð', 'Hún fjölgar sér undir hornlaginu', 'Blaðra springur og hrúður myndast', 'Smit berst á nýja staði'],
  lyf: [],
  inngrip: [
    { id: 'krem', n: 'Sýklalyf í kremi', hlekkur: 1, an: 3, med: 5, h: 'Bakterían hættir að búa til prótein', x: 'Múpírósín hindrar ensím sem hún þarf til þess. Rúmlega tvöfalt fleiri læknuðust með sýklalyfi í kremi en með lyfleysu.', b: 'GG 1544', r: ['kos_medf'] },
    { id: 'groa', n: 'Um tveimur vikum síðar', hlekkur: 3, an: 4, med: 6, h: 'Húðin grær án öra', x: 'Skaðinn nær aðeins í ysta lagið. Á meðan sár eru opin er hægt að smita aðra.', b: 'Ro 856', r: ['kos_yfir', 'kos_blodrur'] },
  ],
  spurn: [
    { q: 'Hvers vegna skilur kossageit ekki eftir sig ör?', o: ['Hún nær aðeins í ysta lag húðarinnar', 'Bakterían býr til nýja húð', 'Hrúðrið er úr hornlagi', 'Hún er veirusýking'], x: 'Leðurhúðin undir er heil.', b: 'Ro 856', r: ['kos_yfir'] },
    { q: 'Úr hverju er gula hrúðrið?', o: ['Þornuðum vökva úr blóði', 'Fitu', 'Bakteríueitri', 'Sveppum'], x: 'Vökvinn lekur út þegar blaðran springur.', b: 'Ro 857' },
    { q: 'Hvaða baktería veldur henni oftast?', o: ['Klasakokkar', 'E. coli', 'Lekandabaktería', 'Kólerubaktería'], x: 'Keðjukokkar valda henni sjaldnar.', b: 'Ro 856–857' },
    { q: 'Hvað gerir eitrið í blöðrugerðinni?', o: ['Klippir festingar á milli húðfrumna', 'Lamar taugar', 'Stöðvar hjartað', 'Leysir upp bein'], x: 'Prótein sem heitir desmoglein 1 heldur frumunum saman.', r: ['kos_blodrur'] },
  ],
  visb: ['Tvö önnur börn á leikskólanum eru með það sama.', 'Það byrjaði í rispu við nefið.', 'Lítil blaðra sprakk og vökvinn þornaði.', 'Hrúðrið er gult eins og hunang.'],
}
