import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#c8d088', 'Slím'], ['#7c5a34', 'Saurkökkur'], ['#4cb088', 'Bakteríur'], ['#b8a8e0', 'Daufkyrningar']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [0.6, 0.6, 14], a: [0.4, 0, 0] }
export const botnlangi: Sjukdomur = {
  id: 'botnlangi', n: 'Botnlangabólga', flokkur: 'melting', lina: 'Stífla, þrýstingur og bakteríur', litur: '#d07a58', leit: 'appendicitis botnlangi botnlangakast lífhimnubólga kviðverkur mcburney saurkökkur',
  hvar: {
    h: 'Neðst til hægri í kviðnum', x: 'Botnlanginn er mjó tota sem hangir neðan úr botnristlinum. Verkurinn byrjar samt annars staðar. Smelltu á stað.', b: '477; Ro 600',
    stadir: [
      { id: 'botn', n: 'Botnlangi', p: [-0.78, -0.05, 0.5], hl: -110, sv: 'blettur', m: 'Totan bólgnar', an: { h: 'Eitilvefur í veggnum', x: 'Botnlanginn er fullur af eitilvef sem fylgist með bakteríunum í ristlinum.', b: '477' }, med: { h: 'Stíflað op', x: 'Slím og bakteríur lokast inni. Þrýstingurinn hækkar og veggurinn bólgnar.', b: 'Ro 600' } },
      { id: 'nafli', n: 'Nafli', p: [0, 0.75, 0.75], hl: 100, sv: 'blettur', m: 'Hér byrjar verkurinn', an: { h: 'Sama húðsvæði', x: 'Taugar frá botnlanganum og húðinni við naflann koma inn í mænuna á sama stað.', b: 'Gr 50' }, med: { h: 'Heilinn ruglast', x: 'Fyrst er verkurinn óljós og við naflann. Hann færist þegar bólgan nær í lífhimnuna.', b: 'Gr 50; Ro 601' } },
    ],
  },
  bilun: {
    sena: 'Botnlanginn', horn: HORN, lykill: LYKILL,
    heil: { h: 'Totan er opin í annan endann', x: 'Slím myndast inni í botnlanganum og rennur út í ristilinn.', b: 'Ro 600' },
    sjuk: { h: 'Opið er stíflað', x: 'Bakteríum fjölgar bak við stífluna og fara inn í vegginn. Daufkyrningar streyma á staðinn.', b: 'Ro 600–601' },
  },
  framvinda: {
    sena: 'Botnlanginn', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Slímið rennur út', x: 'Ekkert safnast fyrir á meðan opið er frjálst.', b: 'Ro 600' },
      { n: 'Stífla', h: 'Harður köggull í opinu', x: 'Stundum er það saurkökkur. Hann finnst hjá um fjórðungi. Hjá sumum finnst engin stífla.', b: 'Ro 600', r: ['tran21'] },
      { n: 'Þrýstingur', h: 'Bláæðarnar lokast', x: 'Slímið heldur áfram að myndast. Blóðið kemst ekki burt og veggurinn fær of lítið súrefni.', b: 'Ro 600' },
      { n: 'Bólga', h: 'Bakteríur í öllum veggnum', x: 'Daufkyrningar elta þær alla leið út í vöðvalagið. Nú ertist lífhimnan.', b: 'Ro 600–601' },
      { n: 'Rof', h: 'Veggurinn deyr og rofnar', x: 'Gröftur og bakteríur leka út í kviðarholið. Það er lífhimnubólga og hún er hættuleg.', b: 'Ro 601; 458, 482' },
    ],
    smatt: 'Um 7% fólks fá botnlangabólgu einhvern tíma á ævinni og hún er algengust hjá unglingum og ungu fólki.',
  },
  einkenni: [
    { id: 'verkur', n: 'Verkur sem færist', p: [-0.78, 0.0, 0.5], x: 'Hann byrjar við naflann og færist svo neðarlega til hægri.', kedja: ['Lífhimnan sendir skýr boð um staðinn.', 'Bólgan er komin í gegnum vegginn.', 'Botnlanginn þandist út bak við stíflu.'], b: 'Gr 50; Ro 601' },
    { id: 'ogledi', n: 'Ógleði og lystarleysi', p: [0.6, 2.5, 0.8], x: 'Hún kemur oftast á eftir verknum.', kedja: ['Boð berast til ógleðistöðvar í heilastofni.', 'Þaninn botnlangi ertir innyflataugar.'], b: 'Ro 601; Gr 50' },
    { id: 'hiti', n: 'Vægur hiti', p: [0.1, 7.5, 0.75], x: 'Hann hækkar oft ef botnlanginn springur.', kedja: ['Undirstúkan hækkar hitann.', 'Hvít blóðkorn losa boðefni.', 'Bakteríur eru í veggnum.'], b: 'Ro 601; 412' },
    { id: 'eymsli', n: 'Stífur og aumur kviður', p: [-0.5, 0.35, 0.7], x: 'Vöðvarnir spennast ósjálfrátt. Það gerist um viðbragð í mænunni.', kedja: ['Kviðvöðvarnir spennast til varnar.', 'Lífhimnan er bólgin.'], b: 'Gu 665; Ro 601' },
  ],
  maeling: {
    h: 'Hvernig finnst þetta?', x: 'Sagan um verkinn, skoðun, blóðprufa og mynd eru metin saman.', b: 'Ro 600–601',
    lidir: [
      { id: 'skodun', n: 'Þreifing á kviði', heil: 'Mjúkur og eymslalaus.', x: 'Aumastur á milli nafla og hægri mjaðmar. Þar er botnlanginn undir.', b: 'Ro 601', s: 1 },
      { id: 'hvit', n: 'Hvít blóðkorn', heil: '5.000–10.000 í míkrólítra', x: 'Þeim fjölgar, mest daufkyrningum. Það segir að bólga sé til staðar en ekki hvar.', b: 'Ro 601; 340', s: 1 },
      { id: 'mynd', n: 'Ómskoðun eða sneiðmynd', heil: 'Mjór botnlangi með þunnum vegg.', x: 'Botnlanginn er breiður og veggurinn þykkur.', r: ['botn_baa'], s: 1 },
    ],
  },
  kedja: ['Opið stíflast', 'Þrýstingurinn hækkar', 'Bakteríur fara í vegginn', 'Veggurinn rofnar'],
  lyf: [],
  inngrip: [
    { id: 'adgerd', n: 'Aðgerð', hlekkur: 1, an: 3, med: 5, h: 'Botnlanginn er tekinn', x: 'Oftast er það gert um lítil göt á kviðnum. Opinu inn í ristilinn er lokað og þar með er uppspretta bólgunnar horfin.', b: '482', r: ['botn_zag', 'botn_baa'] },
    { id: 'syklalyf', n: 'Sýklalyf', hlekkur: 2, an: 3, med: 6, h: 'Bakteríurnar drepast', x: 'Sé botnlanginn órofinn getur bólgan hjaðnað án aðgerðar. Hluti fólks þarf þó aðgerð síðar og líkurnar eru meiri ef köggull situr í opinu.', r: ['botn_zag', 'botn_baa'] },
  ],
  spurn: [
    { q: 'Hvað hrindir botnlangabólgu oftast af stað?', o: ['Stífla í opinu', 'Of mikil magasýra', 'Blóðtappi í fæti', 'Skortur á eitilvef'], x: 'Saurkökkur eða bólginn eitilvefur getur lokað opinu. Hjá sumum finnst þó engin stífla.', b: 'Ro 600', r: ['tran21'] },
    { q: 'Af hverju byrjar verkurinn við naflann?', o: ['Taugarnar koma inn í mænuna á sama stað', 'Botnlanginn byrjar við naflann', 'Naflinn bólgnar fyrst', 'Magasýra lekur þangað'], x: 'Þetta kallast tilvísaður verkur.', b: 'Gr 50' },
    { q: 'Hvenær færist verkurinn neðarlega til hægri?', o: ['Þegar lífhimnan ertist', 'Þegar stíflan losnar', 'Þegar maginn tæmist', 'Þegar hitinn lækkar'], x: 'Taugar lífhimnunnar segja nákvæmlega til um staðinn.', b: 'Gr 50' },
    { q: 'Hvað er hættulegast við að botnlanginn springi?', o: ['Bakteríur komast í kviðarholið', 'Ristillinn hættir að taka upp vatn', 'Lifrin stíflast', 'Þvagblaðran rofnar'], x: 'Þá verður lífhimnubólga.', b: 'Ro 601; 458' },
  ],
  visb: ['Sextán ára unglingur fékk verk við naflann í gærkvöldi.', 'Nú er verkurinn neðarlega til hægri.', 'Ógleði, engin matarlyst og vægur hiti.', 'Kviðurinn er stífur og aumur.'],
}
