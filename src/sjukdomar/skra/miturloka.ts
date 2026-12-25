import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#c98a72', 'Lokublað'], ['#8fd8ff', 'Mótefni'], ['#ffb04a', 'Þrýstingur í vinstri gátt'], ['#ff7a6a', 'Þrýstingur í slegli']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [0.6, 0.6, 14], a: [0.4, 0, 0] }
export const miturloka: Sjukdomur = {
  id: 'miturloka', n: 'Míturlokuþrengsli', flokkur: 'hjarta', lina: 'Ör eftir gigtsótt þrengja hjartaloku', litur: '#ffb09a', leit: 'gigtsótt rheumatic fever mitral stenosis míturloka hjartaloka hjartalokur streptókokkar hálsbólga gáttatif',
  hvar: {
    h: 'Frá hálsinum til hjartans', x: 'Hálsbólga getur sett af stað ónæmissvar sem lendir á hjartanu. Smelltu á stað.', b: 'Gu 267; Ro 391',
    stadir: [
      { id: 'hjarta', n: 'Hjarta', p: [0.2, 3.95, 0.8], hl: 100, lif: ['hjarta'], m: 'Lokan þrengist', an: { h: 'Míturlokan', x: 'Hún er á milli vinstri gáttar og vinstri slegils og hefur tvö lokublöð.', b: '356, 357' }, med: { h: 'Lokublöðin gróa saman', x: 'Blóðið kemst treglega úr gáttinni niður í slegilinn.', b: 'Ro 391; Gu 267' } },
      { id: 'hals', n: 'Háls', p: [0.05, 5.6, 0.6], hl: 80, sv: 'blettur', m: 'Hér byrjar það', med: { h: 'Streptókokkar í hálsi', x: 'Gigtsótt kemur 2 til 3 vikum eftir sýkingu með streptókokkum af flokki A. Aðeins um 3% þeirra sem smitast fá hana.', b: 'Ro 391' } },
      { id: 'lungu', n: 'Lungu', p: [-0.95, 3.9, 0.45], hl: -80, lif: ['lungu'], m: 'Blóð safnast upp', med: { h: 'Vökvi síast út', x: 'Hár þrýstingur í gáttinni nær alla leið aftur í lungnaæðarnar.', b: 'Gu 269' } },
      { id: 'hne', n: 'Liðir', p: [0.82, -4.5, 0.2], hl: 90, sv: 'blettur', m: 'Bólga flakkar', med: { h: 'Stórir liðir bólgna til skiptis', x: 'Þetta gerist í gigtsóttinni sjálfri. Bólgan hverfur á nokkrum dögum og skilur ekkert eftir.', b: 'Ro 391' } },
    ],
  },
  bilun: {
    sena: 'Miturlokan', horn: HORN, lykill: LYKILL,
    heil: { h: 'Slegillinn fyllist hratt', x: 'Lokan opnast á milli slaga. Þrýstingurinn er þá næstum sá sami í gátt og slegli.', b: '356, 357; Gu 268' },
    sjuk: { h: 'Opið er eins og fiskmunnur', x: 'Lokublöðin eru þykk og samgróin í hornunum. Gáttin þarf meiri þrýsting til að koma blóðinu áfram.', b: 'Ro 391; Gu 268' },
  },
  framvinda: {
    sena: 'Miturlokan', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Þunn og mjúk lokublöð', x: 'Þau opnast þegar slegillinn slakar á og lokast þegar hann slær.', b: '356, 357' },
      { n: 'Gigtsótt', h: 'Mótefnin villast á skotmarki', x: 'Mótefni gegn bakteríunni þekkja líka prótein í hjartanu. Lokan bólgnar og litlar vörtur raðast á brúnina. Bakterían sjálf er hvergi í hjartanu.', b: 'Ro 391; Gu 267' },
      { n: 'Ör', h: 'Brúnirnar gróa saman', x: 'Bólgan hjaðnar en örvefur verður eftir. Hver ný gigtsótt bætir við skemmdum.', b: 'Gu 267; Ro 391, 392' },
      { n: 'Þrengsli', h: 'Mjó rifa eftir', x: 'Lokublöðin eru þykk og sinastrengirnir stuttir. Þetta kemur oftast í ljós árum eða áratugum eftir gigtsóttina.', b: 'Ro 391, 392' },
      { n: 'Gáttin gefur eftir', h: 'Gáttin þenst og titrar', x: 'Þensla og gáttatif fara saman. Blóð stendur kyrrt í gáttinni og þar geta myndast tappar.', b: 'Gu 269; Ro 391' },
    ],
    smatt: 'Míturlokan verður fyrir mestu hnjaski af lokunum og skemmist því oftast. Í um 70% tilfella er hún ein um það. Gigtsótt er orðin sjaldgæf víða á Vesturlöndum.',
  },
  einkenni: [
    { id: 'maedi', n: 'Mæði', p: [-0.95, 3.9, 0.45], x: 'Mest við áreynslu.', kedja: ['Vökvi síast út í lungun.', 'Þrýstingur hækkar í lungnaæðum.', 'Blóð safnast upp í vinstri gátt.', 'Míturlokan er þröng.'], b: 'Gu 269' },
    { id: 'flokt', n: 'Óreglulegur hjartsláttur', p: [0.2, 3.95, 0.8], x: 'Gáttatif er algengt þegar þrengslin eru langt gengin.', kedja: ['Rafboð ganga í hringi í gáttinni.', 'Gáttin hefur þanist út.', 'Þrýstingur í henni er of hár.', 'Míturlokan er þröng.'], b: 'Gu 269; Ro 391' },
    { id: 'tappi', n: 'Heilablóðfall', p: [0.4, 7.2, 0.4], x: 'Tappi úr hjartanu getur borist til heilans.', kedja: ['Blóðtappi losnar úr vinstri gátt.', 'Blóðið stóð þar kyrrt.', 'Gáttin er þanin og tifar.'], b: 'Ro 391, 392' },
    { id: 'threyta', n: 'Þreyta í vöðvum', p: [0.95, -2.3, 0.2], x: 'Vöðvarnir gefast fljótt upp.', kedja: ['Blóðflæði til vöðva eykst of lítið við áreynslu.', 'Hjartað getur ekki aukið dælinguna.', 'Slegillinn fyllist of hægt.'], b: 'Gu 269' },
  ],
  maeling: {
    h: 'Hvernig finnst þetta?', x: 'Sagan, hlustun og ómskoðun segja sitt hvað.', b: 'Gu 268; Ro 392',
    lidir: [
      { id: 'hljod', n: 'Hjartahljóð', heil: 'Tvö skýr hljóð og þögn á milli.', x: 'Lágt drynjandi óhljóð á meðan slegillinn fyllist. Það er dauft og auðvelt að missa af því.', b: 'Gu 268', s: 1 },
      { id: 'thrystingur', n: 'Þrýstingur í vinstri gátt', heil: 'Lágur, aðeins fáein mmHg.', x: 'Hækkar jafnt og þétt. Yfir 25 mmHg er hætta á lífshættulegum vökva í lungum.', b: 'Gu 269', s: 1 },
      { id: 'motefni', n: 'Mótefni gegn streptókokkum', heil: 'Lítið af þeim.', x: 'Í gigtsótt eru þau oftast hækkuð þótt bakterían finnist ekki lengur.', b: 'Ro 391, 392', s: 0.5 },
    ],
  },
  kedja: ['Streptókokkar sýkja hálsinn', 'Mótefni ráðast á lokuna', 'Lokublöðin gróa saman', 'Blóð safnast upp í gátt og lungum'],
  lyf: [],
  inngrip: [
    { id: 'penisillin', n: 'Penisillín til varnar', hlekkur: 0, an: 3, med: 2, h: 'Næsta gigtsótt kemur ekki', x: 'Þau sem hafa fengið gigtsótt eiga auðveldara með að fá hana aftur og skemmdirnar leggjast saman. Penisillín í langan tíma heldur streptókokkunum frá. Örin sem eru komin hverfa ekki.', b: 'Go 1486; Ro 392' },
    { id: 'adgerd', n: 'Aðgerð á lokunni', hlekkur: 2, an: 4, med: 5, h: 'Blóðið rennur aftur óhindrað', x: 'Skurðlæknir lagar lokuna eða skiptir henni út. Þrýstingurinn í gáttinni lækkar þegar opið er orðið vítt.', b: 'Ro 392; Gu 269' },
  ],
  spurn: [
    { q: 'Af hverju skemmist hjartaloka eftir hálsbólgu?', o: ['Mótefni gegn bakteríunni þekkja líka prótein í lokunni', 'Bakterían sest að í lokunni', 'Hitinn bræðir lokuna', 'Hóstinn rífur lokuna'], x: 'Þetta er villa í ónæmissvarinu. Engar bakteríur finnast í skemmdunum.', b: 'Ro 391; Gu 267' },
    { q: 'Hvar hækkar þrýstingurinn fyrst í míturlokuþrengslum?', o: ['Í vinstri gátt', 'Í ósæð', 'Í vinstri slegli', 'Í hægri slegli'], x: 'Blóðið bíður fyrir ofan þrönga lokuna.', b: 'Gu 268, 269' },
    { q: 'Hvenær heyrist óhljóð míturlokuþrengsla?', o: ['Þegar slegillinn fyllist', 'Þegar slegillinn slær', 'Aðeins þegar andað er út', 'Þegar lokan er lokuð'], x: 'Þá rennur blóðið um þrengslin.', b: 'Gu 268' },
    { q: 'Af hverju myndast tappar í gáttinni?', o: ['Hún er þanin og blóðið stendur kyrrt', 'Hún fær of mikið súrefni', 'Blóðið er of þunnt', 'Hún slær of fast'], x: 'Gáttatif gerir illt verra því gáttin hættir að dragast almennilega saman.', b: 'Ro 391' },
  ],
  visb: ['Ung manneskja fékk slæma hálsbólgu.', 'Tveimur vikum síðar bólgnuðu liðirnir, einn af öðrum.', 'Mörgum árum seinna er komin mæði og óreglulegur hjartsláttur.', 'Loka á milli vinstri gáttar og slegils er eins og fiskmunnur.'],
}
