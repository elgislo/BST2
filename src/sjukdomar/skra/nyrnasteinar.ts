import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#ffd93a', 'Þvag'], ['#fff0c0', 'Kristall'], ['#c49a5a', 'Steinn'], ['#d02a32', 'Blóð']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [1, 0.7, 14], a: [0.4, 0, 0] }
export const nyrnasteinar: Sjukdomur = {
  id: 'nyrnasteinar', n: 'Nýrnasteinar', flokkur: 'nyru', lina: 'Sölt í þvagi verða að steini', litur: '#c49a5a', leit: 'nýru þvagsteinar kidney stones urolithiasis nýrnakast kalk oxalat þvagsýra',
  hvar: {
    h: 'Úr nýra niður í blöðru', x: 'Steinninn verður oftast til í nýrnaskjóðu, bikurum eða þvagblöðru. Smelltu á stað.', b: 'Ro 545; 520',
    stadir: [
      { id: 'nyra', n: 'Nýra', p: [0.75, 1.8, 0.1], hl: 90, lif: ['nyru'], d: 10, m: 'Steinn myndast', an: { h: 'Uppleyst sölt', x: 'Vatnið í þvaginu heldur söltunum uppleystum.', b: '520' }, med: { h: 'Kristallar í þvagi', x: 'Um 84 til 94% steinanna eru úr kalki. Þeir eru oft fleiri en einn og í um 80% tilfella aðeins öðrum megin.', b: 'Ro 545', r: ['lieske14', 'singh15'] } },
      { id: 'leidari', n: 'Þvagleiðari', p: [-0.5, 0.75, 0.2], hl: -90, sv: 'blettur', d: 9, m: 'Hér festist hann', an: { h: 'Pípa úr vöðva', x: 'Herpingsbylgjur ýta þvaginu niður í blöðru.', b: 'Gu 309' }, med: { h: 'Þröngt á þremur stöðum', x: 'Efst við skjóðuna, þar sem leiðarinn fer yfir mjaðmaræðarnar og þar sem hann fer inn í blöðruna.', b: 'Gr 380' } },
      { id: 'blada', n: 'Þvagblaðra', p: [0.1, -0.35, 0.5], hl: 100, sv: 'blettur', d: 9, m: 'Blóð í þvagi', med: { h: 'Blóðið berst hingað', x: 'Steinninn særir þekjuna á leiðinni og blóðið blandast þvaginu.', b: 'Ro 545; 516' } },
    ],
  },
  bilun: {
    sena: 'Steinn', horn: HORN, lykill: LYKILL,
    heil: { h: 'Þvagið rennur óhindrað', x: 'Bylgjur í vöðvanum ýta því niður leiðarann. Söltin haldast uppleyst.', b: 'Gu 309; 520' },
    sjuk: { h: 'Steinn stíflar leiðarann', x: 'Vöðvinn herpist gegn stíflunni. Þvag safnast fyrir ofan við hana.', b: 'Ro 545, 546; Gr 380' },
  },
  framvinda: {
    sena: 'Steinn', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Söltin haldast uppleyst', x: 'Nóg vatn er í þvaginu og sýrustigið hentar.', b: '520; Ro 545' },
      { n: 'Kristallar', h: 'Þvagið er of mettað', x: 'Of mikið er af salti miðað við vatn. Þá falla kristallar út.', b: 'Ro 545; Gr 380' },
      { n: 'Steinn', h: 'Kristallar safnast saman', x: 'Steinninn er að meðaltali 2 til 3 mm. Hann getur legið í skjóðunni án einkenna.', b: 'Ro 545' },
      { n: 'Nýrnakast', h: 'Hann fer af stað', x: 'Litlir steinar komast niður í leiðarann. Þar valda þeir miklum verkjaköstum og blóði í þvagi.', b: 'Ro 545' },
      { n: 'Þensla', h: 'Þvagið kemst ekki burt', x: 'Skjóða og bikarar þenjast út og þrýsta á nýrnavefinn. Sé alveg stíflað verður skaðinn varanlegur á um 3 vikum.', b: 'Ro 545, 546' },
    ],
    smatt: 'Steinninn er stækkaður. Hiti með verknum getur bent til sýkingar ofan við stífluna. Það þarf að skoða strax.',
  },
  einkenni: [
    { id: 'verkur', n: 'Verkjaköst í síðu', p: [0.95, 1.7, 0.1], x: 'Kemur í bylgjum og leiðir niður í nára.', kedja: ['Leiðarinn þenst ofan við stífluna.', 'Þvagið kemst ekki fram hjá.', 'Steinninn situr fastur.', 'Kristallar uxu saman í nýranu.'], b: 'Ro 545; Gr 380' },
    { id: 'blod', n: 'Blóð í þvagi', p: [0.1, -0.35, 0.5], x: 'Stundum sést það með berum augum.', kedja: ['Þekjan í leiðaranum er særð.', 'Steinninn skrapast við hana.'], b: 'Ro 545; 516' },
    { id: 'syking', n: 'Þvagfærasýking', p: [0.5, 0.6, 0.2], x: 'Steinar auka hættuna á sýkingu.', kedja: ['Bakteríur skolast ekki burt.', 'Þvagið stendur kyrrt við stífluna.'], b: 'Ro 545' },
    { id: 'engin', n: 'Engin einkenni', p: [-0.75, 1.9, 0.1], x: 'Stórir steinar geta legið lengi í skjóðunni.', kedja: ['Þvagið kemst enn fram hjá.', 'Steinninn er of stór til að fara niður í leiðarann.'], b: 'Ro 545' },
  ],
  maeling: {
    h: 'Úr hverju er steinninn?', x: 'Gerðin segir af hverju hann myndaðist.', b: 'Ro 545', r: ['lieske14', 'singh15'],
    lidir: [
      { id: 'kalk', n: 'Kalk, 84 til 94%', heil: 'Kalkið skilst út uppleyst.', x: 'Um helmingur þessa hóps skilar of miklu kalki í þvagi þótt kalkið í blóðinu sé eðlilegt.', b: 'Ro 545', s: 0.5 },
      { id: 'struvit', n: 'Strúvít, 1 til 3%', heil: 'Engar bakteríur eru í þvaginu.', x: 'Bakteríur sem kljúfa þvagefni gera þvagið basískt. Þá falla magnesíum og fosfat út.', b: 'Ro 545', s: 0.75 },
      { id: 'thvagsyra', n: 'Þvagsýra, 5 til 8%', heil: 'Þvagsýran helst uppleyst.', x: 'Þessir steinar myndast í súru þvagi. Helmingur fólks með þá er ekki með of mikla þvagsýru.', b: 'Ro 545', s: 0.5 },
      { id: 'mynd', n: 'Mynd', heil: 'Skjóðan er þröng.', x: 'Myndgreining sýnir oftast bæði steininn og hvort nýrað sé þanið.', b: 'Ro 545, 546', s: 1 },
    ],
  },
  kedja: ['Of mikið af salti eða þvagsýru í þvagi', 'Kristallar falla út', 'Steinn stíflar leiðarann', 'Þensla veldur verk'],
  lyf: [{ id: 'allopurinol', skref: 'Púrínleiðin', hlekkur: 0 }, { id: 'hydroklortiazid', skref: 'Kalkið', hlekkur: 0 }],
  spurn: [
    { q: 'Úr hverju eru flestir nýrnasteinar?', o: ['Kalki', 'Þvagsýru', 'Kólesteróli', 'Járni'], x: 'Um 84 til 94% þeirra eru úr kalkoxalati eða kalkfosfati.', r: ['lieske14', 'singh15'] },
    { q: 'Hvað veldur verkjaköstunum?', o: ['Steinn sem stíflar leiðarann', 'Steinn sem liggur í skjóðu', 'Of súrt blóð', 'Of lítil blaðra'], x: 'Verkurinn kemur í köstum og leiðir niður í nára.', b: 'Ro 545; Gr 380' },
    { q: 'Hvaða steinar tengjast sýkingu af bakteríum sem kljúfa þvagefni?', o: ['Strúvítsteinar', 'Þvagsýrusteinar', 'Sýstínsteinar', 'Gallsteinar'], x: 'Bakteríurnar gera þvagið basískt.', b: 'Ro 545' },
    { q: 'Hvað gerist þegar stíflan stendur lengi?', o: ['Skjóðan þenst og nýrnavefurinn þynnist', 'Nýrað stækkar af nýjum frumum', 'Blaðran springur', 'Ekkert, hitt nýrað læknar það'], x: 'Þrýstingurinn klemmir æðar í nýranu.', b: 'Ro 546' },
  ],
  visb: ['Verkurinn kemur í köstum og ekkert hjálpar að skipta um stellingu.', 'Verkurinn byrjar í síðunni og leiðir niður í nára.', 'Þvagið er bleikt.', 'Mynd sýnir hart korn í þvagleiðaranum og þanda nýrnaskjóðu.'],
}
