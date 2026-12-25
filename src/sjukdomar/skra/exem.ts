import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#ecd2b0', 'Hornfruma'], ['#f2cf72', 'Fita á milli frumna'], ['#7fd0ff', 'Vatn'], ['#b8e04a', 'Ertandi efni'], ['#a878e8', 'T-fruma'], ['#ff5ac0', 'Kláðaboð']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [1, 1.3, 14], a: [0.4, 0, 0] }
export const exem: Sjukdomur = {
  id: 'exem', n: 'Exem', flokkur: 'onaemi', lina: 'Varnarveggur húðarinnar lekur', litur: '#f2a58a', leit: 'eczema atopic dermatitis barnaexem ofnæmisexem snertiexem kláði þurr húð útbrot fílaggrín',
  hvar: {
    h: 'Í olnbogabótum og hnésbótum', x: 'Barnaexem er algengasta bólgan í húð. Hún er þurr, rauð og klæjar. Smelltu á stað.', b: 'RD 365',
    stadir: [
      { id: 'olnbogi', n: 'Olnbogabót', p: [2.2, 1.15, 0.35], hl: 80, sv: 'blettur', d: 10, m: 'Kláði og roði', an: { h: 'Þunn og mjúk húð', x: 'Ystu frumurnar mynda þéttan vegg sem heldur vatni inni.', b: '95, 101' }, med: { h: 'Veggurinn lekur', x: 'Exem er oft í beygjum á olnbogum, hnjám og úlnliðum. Sóri er oftar utan á liðunum.', b: 'RD 365, 366' } },
      { id: 'hne', n: 'Hnésbót', p: [0.82, -4.5, -0.25], hl: 80, sv: 'blettur', d: 10, m: 'Þurr húð', med: { h: 'Sprungur og hrúður', x: 'Nýir blettir geta vætlað. Gamlir blettir verða þykkir og hreistraðir.', b: 'Ro 852, 853' } },
      { id: 'hendur', n: 'Hendur', p: [2.88, -1.35, 0.45], hl: 80, sv: 'blettur', d: 9, m: 'Snertiexem', med: { h: 'Eftir snertingu við efni', x: 'Nikkel eða plöntusafi geta kveikt exem þar sem efnið snerti húðina.', b: 'Ro 853' } },
      { id: 'lungu', n: 'Lungu og nef', p: [-0.95, 3.7, 0.45], hl: -90, lif: ['lungu'], d: 9, m: 'Astmi og frjókornaofnæmi', med: { h: 'Fylgjast oft að', x: 'Börn með exem fá oft líka astma og ofnæmi í nef.', b: 'Ro 853; RD 365' } },
    ],
  },
  bilun: {
    sena: 'Vorn', horn: HORN, lykill: LYKILL,
    heil: { h: 'Múrveggur með fitu', x: 'Dauðar hornfrumur eru múrsteinarnir og fitan er límið. Vatnið helst inni og ertandi efni úti.', b: '95, 101' },
    sjuk: { h: 'Glufur í veggnum', x: 'Vatn gufar upp og ertandi efni komast inn. Ónæmiskerfið bregst við með bólgu og kláða.', b: 'Ro 852, 853; Ja 609' },
  },
  framvinda: {
    sena: 'Vorn', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heil húð', h: 'Þétt og mjúk', x: 'Próteinið fílaggrín bindur hornefnið saman og styrkir vegginn.', b: 'Ja 609; 101' },
      { n: 'Þurr húð', h: 'Glufur opnast', x: 'Margir með slæmt exem eru með galla í geninu fyrir fílaggrín. Húðin missir vatn.', b: 'Ja 609' },
      { n: 'Bólga', h: 'Rautt og vætlar', x: 'T-frumur koma úr æðunum. Vökvi þrýstir húðfrumunum í sundur og litlar blöðrur myndast.', b: 'Ro 853' },
      { n: 'Kláðahringurinn', h: 'Klórið gerir illt verra', x: 'Kláði kallar á klór og klórið særir húðina. Með tímanum þykknar hún.', b: 'Ro 853' },
      { n: 'Veggurinn þéttist', h: 'Húðin róast', x: 'Rakakrem þétta og mýkja. Exem barna hverfur oftast með aldrinum.', b: 'RD 366; Ro 853' },
    ],
    smatt: 'Exem er samheiti yfir nokkra sjúkdóma. Það er ekki smitandi.',
  },
  einkenni: [
    { id: 'kladi', n: 'Kláði', p: [2.2, 1.15, 0.35], x: 'Oft verstur á nóttunni.', kedja: ['Taugaendar í húðinni senda kláðaboð.', 'Bólgufrumur losa boðefni.', 'Ertandi efni komust í gegnum vegginn.'], b: '96; Ro 853' },
    { id: 'thurr', n: 'Þurr húð', p: [0.82, -4.5, -0.25], x: 'Hrjúf og flagnar.', kedja: ['Vatn gufar upp úr húðinni.', 'Fitan á milli hornfrumna dugar ekki.', 'Veggurinn er gallaður, oft vegna erfða.'], b: '101; Ja 609; Ro 852' },
    { id: 'vaetl', n: 'Vessar og hrúður', p: [2.88, -1.35, 0.45], x: 'Litlar blöðrur springa.', kedja: ['Blöðrur myndast í yfirhúðinni.', 'Vökvi úr æðum þrýstir frumunum í sundur.', 'T-frumur kveikja bólgu.'], b: 'Ro 852, 853' },
    { id: 'thykk', n: 'Þykk húð með línum', p: [-2.2, 1.15, 0.35], x: 'Kemur eftir langan tíma.', kedja: ['Yfirhúðin hefur þykknað.', 'Fólk hefur klórað sér lengi á sama stað.', 'Kláðinn hélt hringnum gangandi.'], b: 'Ro 853' },
  ],
  maeling: {
    h: 'Hvernig er þetta greint?', x: 'Læknir þekkir exem á útliti, staðsetningu og sögu. Engin ein prufa sker úr.', b: 'RD 365; Ro 853',
    lidir: [
      { id: 'stadur', n: 'Hvar er það?', heil: 'Jöfn og heil húð.', x: 'Í beygjum bendir það til barnaexems. Afmarkað svæði bendir til snertingar við efni.', b: 'RD 365; Ro 853', s: 0.5 },
      { id: 'aett', n: 'Fjölskyldan', heil: 'Engin saga.', x: 'Ef annar eineggja tvíburi er með barnaexem er hinn það í um 80% tilvika. Hjá tvíeggja er það um 20%.', b: 'Ro 853', s: 0.25 },
      { id: 'snerting', n: 'Hvað snerti húðina?', heil: 'Ekkert sem ertir.', x: 'Bletturinn hverfur þegar efnið er fjarlægt.', b: 'Ro 852, 853', s: 0.5 },
      { id: 'timi', n: 'Nýtt eða gamalt', heil: 'Á ekki við.', x: 'Nýtt exem vætlar. Gamalt er þurrt, þykkt og hreistrað.', b: 'Ro 852, 853', s: 0.75 },
    ],
  },
  kedja: ['Erfðir og ertandi efni', 'Glufur í hornlaginu', 'T-frumur kveikja bólgu', 'Kláði og klór'],
  lyf: [{ id: 'prednisolon', skref: 'Viðtakinn', hlekkur: 2 }],
  spurn: [
    { q: 'Hvað heldur vatni inni í húðinni?', o: ['Fita á milli hornfrumna', 'Litfrumur', 'Svitakirtlar', 'Rauðkorn'], x: 'Fitan kemur úr kornum í húðfrumunum.', b: '95, 101' },
    { q: 'Hvaða prótein er oft gallað hjá fólki með slæmt exem?', o: ['Fílaggrín', 'Blóðrauði', 'Insúlín', 'Aktín'], x: 'Það styrkir vegginn yst í húðinni.', b: 'Ja 609' },
    { q: 'Hvar er barnaexem oftast?', o: ['Í olnbogabótum og hnésbótum', 'Utan á olnbogum og hnjám', 'Aðeins í lófum', 'Aðeins í hársverði'], x: 'Sóri kemur oftar utan á liðina.', b: 'RD 365, 366' },
    { q: 'Af hverju gerir klór exemið verra?', o: ['Það rífur varnarvegginn', 'Það kælir húðina', 'Það lokar svitaholum', 'Það eyðir T-frumum'], x: 'Þá kemst meira inn og kláðinn eykst.', b: 'Ro 853' },
  ],
  visb: ['Fjögurra ára drengur sefur illa því hann klæjar.', 'Húðin er þurr og rauð í olnbogabótum og hnésbótum.', 'Mamma hans er með astma og frjókornaofnæmi.', 'Blettirnir vætla þegar hann klórar sér.'],
}
