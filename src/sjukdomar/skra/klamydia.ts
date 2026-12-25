import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#8aff9a', 'Smitform'], ['#4a9a5a', 'Fjölgunarform'], ['#7a4a9a', 'Frumukjarni'], ['#a894c4', 'Daufkyrningur'], ['#e8c868', 'Egg']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [0.6, 0.6, 14], a: [0.4, 0, 0] }
export const klamydia: Sjukdomur = {
  id: 'klamydia', n: 'Klamydía', flokkur: 'syking', lina: 'Bakterían felur sig inni í frumum og fjölgar sér þar', litur: '#5fbf6f', leit: 'chlamydia trachomatis kynsjúkdómur kynsjúkdómar sýking ófrjósemi smokkur eggjaleiðarar þvagrás útferð sviði grindarholsbólga eistnalyppubólga',
  hvar: {
    h: 'Í slímhúð sem smitast við kynlíf', x: 'Bakterían sækir í háar þekjufrumur, til dæmis í leghálsi og þvagrás. Smelltu á stað.', b: 'Ro 676; 561',
    stadir: [
      { id: 'legh', n: 'Legháls', p: [0.02, -0.5, 0.6], hl: 90, sv: 'blettur', d: 8, m: 'Fyrsti staðurinn', an: { h: 'Opið niður í leggöng', x: 'Þetta er mjói, neðsti hluti legsins.', b: '548' }, med: { h: 'Sjö af hverjum tíu finna ekkert', x: 'Árið 2016 var áætlað að um 127 milljónir hefðu smitast í heiminum.', b: '561', r: ['klam_tidni'] } },
      { id: 'leid', n: 'Eggjaleiðarar', p: [0.45, -0.1, 0.55], hl: 90, sv: 'blettur', d: 8, m: 'Örvefur', an: { h: 'Bifhár ýta egginu áfram', x: 'Eggið fer hér um á leiðinni í legið.', b: 'Gu 1004; 546' }, med: { h: 'Leiðin getur lokast', x: 'Bólgan skilur eftir ör. Eggið kemst þá síður í legið.', b: '561', r: ['klam_leid'] } },
      { id: 'thvag', n: 'Þvagrás', p: [0, -0.95, 0.75], hl: -90, sv: 'blettur', d: 8, m: 'Sviði og útferð', med: { h: 'Algengast hjá körlum', x: 'Þvagrásin bólgnar. Það svíður við að pissa og glær vökvi getur komið út.', b: '561' } },
      { id: 'lyppa', n: 'Eistnalyppa', p: [0.2, -1.2, 0.6], hl: 90, sv: 'blettur', d: 8, m: 'Getur bólgnað', med: { h: 'Leið sáðfrumnanna bólgnar', x: 'Það getur valdið ófrjósemi ef ekkert er gert.', b: '561' } },
    ],
  },
  bilun: {
    sena: 'Frumubolan', horn: HORN, lykill: LYKILL,
    heil: { h: 'Þekjan er heil', x: 'Þrjár frumur úr slímhúðinni. Sú í miðjunni er opin svo sjáist inn. Hægra megin fer egg um eggjaleiðarana.', b: 'Gu 1004; 546' },
    sjuk: { h: 'Fruman er orðin full af bakteríum', x: 'Þær liggja í bólu og nota orku frumunnar. Svo losna þær út og sýkja þær næstu.', b: 'Ro 676', r: ['klam_hring'] },
  },
  framvinda: {
    sena: 'Frumubolan', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Engin baktería', x: 'Eggið kemst greiðlega um eggjaleiðarann og í legið.', b: 'Gu 1004; 546' },
      { n: 'Smit', h: 'Fruman tekur bakteríuna inn', x: 'Smitformið er lítið og þolir að vera utan frumu. Það binst viðtaka og fruman gleypir það.', b: 'Ro 676', r: ['klam_hring'] },
      { n: 'Fyrsti dagurinn', h: 'Hún skiptir um form', x: 'Eftir um tvær stundir breytist hún í stærra form. Þetta fjölgunarform getur ekki sýkt en skiptir sér hratt inni í bólunni.', b: 'Ro 676', r: ['klam_hring'] },
      { n: '2 til 3 dagar', h: 'Ný smitform losna', x: 'Fruman springur eða losar bóluna út í heilu lagi. Sýkingin getur síðan farið upp í leg og eggjaleiðara.', b: '561', r: ['klam_hring'] },
      { n: 'Löngu síðar', h: 'Örin sitja eftir', x: 'Bakterían getur verið horfin en örvefur þrengir eggjaleiðarann. Það er líklegra eftir langa eða endurtekna sýkingu.', b: '561', r: ['klam_leid', 'klam_haett'] },
    ],
    smatt: 'Flestir fá ekki varanlegan skaða. Rannsóknum ber illa saman um hve margir fá hann.',
  },
  einkenni: [
    { id: 'ekkert', n: 'Engin einkenni', p: [0.05, -0.45, 0.65], x: 'Þetta er algengast. Smitið berst samt áfram.', kedja: ['Bólgan er væg og finnst ekki.', 'Bakterían er falin inni í frumunum.', 'Hún getur aðeins fjölgað sér þar.'], b: '561; Ro 676' },
    { id: 'svidi', n: 'Sviði við þvaglát', p: [0, -0.95, 0.8], x: 'Stundum fylgir glær eða gulleit útferð.', kedja: ['Slímhúðin í þvagrásinni er bólgin.', 'Daufkyrningar streyma að.', 'Sýktar frumur springa.'], b: '561; Ro 676' },
    { id: 'verkur', n: 'Verkur neðst í kvið', p: [0.4, -0.15, 0.65], x: 'Hann getur bent til grindarholsbólgu.', kedja: ['Eggjaleiðararnir bólgna.', 'Bakterían er komin upp úr leghálsinum.', 'Sýkingin fannst ekki.'], b: '561' },
  ],
  maeling: {
    h: 'Hvernig finnst klamydía?', x: 'Einkennin segja lítið. Það þarf sýni.', b: 'Ro 676; 561',
    lidir: [
      { id: 'pcr', n: 'Erfðaefni í þvagi', heil: 'Ekkert erfðaefni úr bakteríunni.', x: 'Prófið afritar erfðaefni bakteríunnar þar til það mælist. Það finnur fleiri sýkingar en ræktun.', b: 'Ro 676', s: 0.75 },
      { id: 'smasja', n: 'Útferð í smásjá', heil: 'Fáir daufkyrningar.', x: 'Þar sjást margir daufkyrningar en bakterían sjálf sést ekki.', b: 'Ro 676', s: 0.5 },
      { id: 'raekt', n: 'Ræktun', heil: 'Ekkert vex.', x: 'Bakterían vex ekki á venjulegri ræktunarskál því hún þarf lifandi frumur.', b: 'Ro 676', s: 1 },
    ],
  },
  kedja: ['Bakterían kemst inn í frumu', 'Hún fjölgar sér í bólu', 'Sýkingin fer upp í eggjaleiðarana', 'Örvefur þrengir leiðina'],
  lyf: [{ id: 'doxycyklin', skref: 'Fruman', hlekkur: 1 }, { id: 'azitromycin', skref: 'Netkornið', hlekkur: 1 }],
  inngrip: [
    { id: 'smokkur', n: 'Smokkur', hlekkur: 0, an: 1, med: 0, h: 'Slímhúðirnar snertast ekki', x: 'Hann er hindrun á milli og ver að nokkru leyti gegn kynsjúkdómum. Pillan og lykkjan gera það ekki.', b: '556' },
    { id: 'baedi', n: 'Meðferð beggja', hlekkur: 1, an: 3, med: 5, h: 'Annars smitast fólk aftur', x: 'Bólfélagar fá líka meðferð. Bakterían hverfur en ör sem eru komin ganga ekki til baka.', b: 'GG 1525', r: ['klam_leid'] },
  ],
  spurn: [
    { q: 'Hvar fjölgar klamydía sér?', o: ['Inni í frumum', 'Í blóðvökva', 'Á húðinni', 'Í þvagblöðrunni'], x: 'Hún notar orku frumunnar og getur ekki fjölgað sér fyrir utan hana.', b: '561; Ro 676' },
    { q: 'Hvað einkennir smitformið?', o: ['Það er lítið og þolir að vera utan frumu', 'Það skiptir sér hratt', 'Það er stærra en frumukjarninn', 'Það er veira'], x: 'Hitt formið skiptir sér en getur ekki sýkt nýja frumu.', b: 'Ro 676', r: ['klam_hring'] },
    { q: 'Af hverju getur klamydía valdið ófrjósemi hjá konum?', o: ['Örvefur þrengir eggjaleiðarana', 'Eggin hætta að myndast', 'Legið hverfur', 'Estrógen hækkar'], x: 'Eggið og sáðfrumurnar komast þá illa leiðar sinnar.', b: '561', r: ['klam_leid'] },
    { q: 'Hve margar konur með klamydíu finna engin einkenni?', o: ['Um 7 af hverjum 10', 'Um 1 af hverjum 10', 'Engin', 'Allar'], x: 'Þess vegna finnst hún oft aðeins í prófi.', b: '561' },
  ],
  visb: ['Flestir vita ekki af þessu.', 'Þvagsýni dugar til að finna það.', 'Bakterían lifir inni í frumum.', 'Algengur kynsjúkdómur sem getur gert eggjaleiðara þrönga.'],
}
