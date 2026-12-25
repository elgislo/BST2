import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#8e3428', 'Lifrarvefur'], ['#dcb45a', 'Fita'], ['#c8a98a', 'Örvefur'], ['#4a62b8', 'Portæð'], ['#e0a84a', 'Vökvi í kviðarholi']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [1, 0.8, 14], a: [0.4, 0, 0] }
export const skorpulifur: Sjukdomur = {
  id: 'skorpulifur', n: 'Fitulifur og skorpulifur', flokkur: 'melting', lina: 'Örvefur tekur við af lifrarfrumum', litur: '#b06a3a', leit: 'lifur cirrhosis áfengi fita lifrarbólga gula NAFLD NASH skorpnun',
  hvar: {
    h: 'Byrjar í lifrinni og fer víða', x: 'Lifrin vinnur svo margt að skaðinn finnst um allan líkamann. Smelltu á stað.', b: 'Ro 604, 607; 470',
    stadir: [
      { id: 'lifur', n: 'Lifur', p: [-0.95, 2.7, 0.6], hl: -90, lif: ['lifur'], d: 10, m: 'Ör og hnútar', an: { h: 'Vinnur úr blóði frá þörmum', x: 'Hún gerir næringu nothæfa, býr til prótein og brýtur niður eiturefni.', b: '469, 470' }, med: { h: 'Blóðið kemst illa í gegn', x: 'Örvefur lokar götunum á æðunum. Frumurnar ná ekki til blóðsins.', b: 'Ro 608' } },
      { id: 'velinda', n: 'Vélinda', p: [0.05, 3.6, 0.2], hl: 90, lif: ['velinda'], d: 9, m: 'Æðahnútar', med: { h: 'Blóðið fer hjáleið', x: 'Bláæðar neðst í vélinda þenjast út. Þær geta rofnað og valdið lífshættulegri blæðingu.', b: 'Ro 609; Gr 356' } },
      { id: 'milta', n: 'Milta', p: [0.95, 2.4, 0.1], hl: 100, lif: ['milta'], d: 9, m: 'Stækkar', med: { h: 'Blóðið safnast fyrir', x: 'Bláæðin frá miltanu tæmist í portæðina. Þegar þrýstingur hækkar þar fyllist miltað.', b: 'Ro 609; Gr 356' } },
      { id: 'heili', n: 'Heili', p: [0.4, 7.2, 0.4], hl: 80, lif: ['heili'], d: 9, m: 'Rugl og sljóleiki', med: { h: 'Ammóníak í blóði', x: 'Lifrin nær ekki að breyta því í þvagefni. Það truflar taugafrumurnar.', b: 'Ro 604, 607' } },
      { id: 'kvidur', n: 'Kviðarhol', p: [0.1, 0.5, 0.9], hl: 110, sv: 'blettur', d: 11, m: 'Vökvi safnast', med: { h: 'Kviðurinn þenst út', x: 'Vökvi lekur út vegna hás þrýstings og lítils albúmíns. Oft eru það margir lítrar.', b: 'Ro 609' } },
    ],
  },
  bilun: {
    sena: 'Skorpa', horn: HORN, lykill: LYKILL,
    heil: { h: 'Blóðið seytlar í gegn', x: 'Portæðin færir lifrinni næringarríkt blóð. Þrýstingurinn er lágur.', b: '469; Ro 609' },
    sjuk: { h: 'Örvefur skiptir lifrinni upp', x: 'Frumur sem lifa af fjölga sér í hnútum. Örin á milli þeirra klemma æðarnar.', b: 'Ro 607, 608, 609' },
  },
  framvinda: {
    sena: 'Skorpa', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Slétt og mjúk', x: 'Lifrarfrumur geta fjölgað sér og bætt fyrir skaða.', b: 'Ro 607' },
      { n: 'Fitulifur', h: 'Fita fyllir frumurnar', x: 'Áfengi, offita og sykursýki 2 eru algengar orsakir. Lifrin stækkar og gulnar. Þetta getur gengið til baka.', b: 'Ro 621, 623' },
      { n: 'Bólga', h: 'Frumur bólgna og deyja', x: 'Daufkyrningar safnast að. Stjörnufrumur í lifrinni byrja að búa til örvef.', b: 'Ro 607, 608, 621' },
      { n: 'Skorpulifur', h: 'Hnútar um alla lifur', x: 'Örin tengjast og loka hnútana inni. Oftast finnst lítið í fyrstu.', b: 'Ro 607, 608' },
      { n: 'Afleiðingar', h: 'Þrýstingur í portæð', x: 'Blóðið leitar fram hjá lifrinni og vökvi safnast í kviðinn. Hætta á lifrarkrabbameini eykst.', b: 'Ro 608, 609; Gr 356' },
    ],
    smatt: 'Aðeins hluti fólks með fitulifur fær skorpulifur: 8 til 20% þeirra sem drekka mikið til langs tíma. Langvinn lifrarbólga B og C eru líka algengar orsakir.',
  },
  einkenni: [
    { id: 'gula', n: 'Gul húð og augu', p: [0.25, 7.05, 0.75], x: 'Kallast gula.', kedja: ['Gallrauði safnast í blóðið.', 'Lifrin nær ekki að losa hann út í gallið.', 'Lifrarfrumum hefur fækkað.'], b: 'Ro 604, 606; Gr 356' },
    { id: 'kvidur', n: 'Þaninn kviður', p: [0.1, 0.5, 0.9], x: 'Vökvinn sést oftast þegar hann er meira en hálfur lítri.', kedja: ['Vökvi lekur úr æðum lifrarinnar.', 'Þrýstingur er hár í portæðinni.', 'Örvefur þrengir að blóðinu.'], b: 'Ro 609' },
    { id: 'bjugur', n: 'Bjúgur á fótum', p: [1.1, -7.9, 0.4], x: 'Vökvi situr eftir í vefjunum.', kedja: ['Blóðið heldur verr í vatnið.', 'Of lítið er af albúmíni.', 'Lifrin býr til minna af próteini.'], b: 'Ro 604; Gr 356' },
    { id: 'blaedir', n: 'Blæðir auðveldlega', p: [2.88, -1.35, 0.45], x: 'Líka úr litlum sárum.', kedja: ['Storkuþætti vantar.', 'Þeir verða til í lifrinni.'], b: 'Gr 356; Ro 604' },
    { id: 'blod', n: 'Blóðug uppköst', p: [0.05, 3.6, 0.2], x: 'Neyðartilfelli. Hringja þarf í 112.', kedja: ['Æðahnútur í vélinda rofnar.', 'Blóðið fór hjáleið fram hjá lifrinni.', 'Þrýstingur er hár í portæðinni.'], b: 'Ro 609; Gr 356' },
  ],
  maeling: {
    h: 'Hvað segir blóðið?', x: 'Sum gildi sýna skaða, önnur sýna hvort lifrin ræður við verkin sín.', b: 'Ro 604',
    lidir: [
      { id: 'ensim', n: 'ALAT og ASAT', heil: 'Ensímin eru inni í frumunum.', x: 'Þau leka út í blóðið þegar lifrarfrumur skaðast.', b: 'Ro 604', s: 0.5 },
      { id: 'albumin', n: 'Albúmín', heil: 'Lifrin býr til nóg.', x: 'Það lækkar þegar frumunum fækkar.', b: 'Ro 604', s: 0.75 },
      { id: 'storka', n: 'Storkupróf', heil: 'Blóðið storknar á eðlilegum tíma.', x: 'Storknunin tekur lengri tíma því storkuþætti vantar.', b: 'Ro 604; Gr 356', s: 0.75 },
      { id: 'galli', n: 'Gallrauði', heil: 'Hann fer út með galli.', x: 'Hann hækkar í blóði og húðin gulnar.', b: 'Ro 604, 606', s: 1 },
      { id: 'syni', n: 'Vefjasýni', heil: 'Lítill örvefur.', x: 'Hnútar og örvefur á milli þeirra staðfesta skorpulifur.', b: 'Gr 356; Ro 607', s: 0.75 },
    ],
  },
  kedja: ['Áfengi, fita eða veira skaðar frumurnar', 'Bólga vekur stjörnufrumur', 'Örvefur þrengir að blóðinu', 'Vökvi safnast í kvið og fætur'],
  lyf: [{ id: 'furosemid', skref: 'Saltferjan', hlekkur: 3 }],
  spurn: [
    { q: 'Hvað einkennir skorpulifur?', o: ['Hnútar umluktir örvef um alla lifur', 'Eitt stórt æxli', 'Steinar í gallgöngum', 'Ein sýkt hola'], x: 'Skaðinn nær um alla lifrina.', b: 'Ro 607, 608' },
    { q: 'Hvaða frumur búa til mestan örvefinn?', o: ['Stjörnufrumur', 'Rauð blóðkorn', 'Gallgangafrumur', 'Vöðvafrumur'], x: 'Þær geyma annars A-vítamín.', b: 'Ro 607' },
    { q: 'Af hverju myndast æðahnútar í vélinda?', o: ['Blóð leitar fram hjá lifrinni', 'Magasýra étur vegginn', 'Vélindað herpist', 'Blóðið verður of þunnt'], x: 'Þrýstingurinn í portæðinni er of hár.', b: 'Ro 609; Gr 356' },
    { q: 'Hvaða stig getur gengið til baka?', o: ['Fitulifur', 'Lifrarbilun á lokastigi', 'Lifrarkrabbamein', 'Ekkert þeirra'], x: 'Fitan getur horfið þegar orsökin hverfur.', b: 'Ro 623' },
  ],
  visb: ['Maður hefur verið slappur í marga mánuði og misst matarlyst.', 'Hann fær marbletti af litlu og fæturnir eru þrútnir.', 'Kviðurinn er þaninn af vökva og augun gul.', 'Ómskoðun sýnir hnúðótta lifur og stórt milta.'],
}
