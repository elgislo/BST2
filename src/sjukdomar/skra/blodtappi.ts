import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#a82a4a', 'Rautt blóðkorn'], ['#8a1c28', 'Blóðtappi'], ['#f0dcb0', 'Fíbrín'], ['#5a72c8', 'Lungnaslagæð'], ['#3a2040', 'Vefur án blóðs']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [0.8, 0.8, 14], a: [0.4, 0, 0] }
export const blodtappi: Sjukdomur = {
  id: 'blodtappi', n: 'Blóðtappi í fæti og lungum', flokkur: 'hjarta', lina: 'Tappi í bláæð getur borist til lungna', litur: '#8a2a4a', leit: 'djúpbláæðasegi segarek lungnablóðrek DVT blóðsegi storknun flug rúmlega',
  hvar: {
    h: 'Ein leið úr fæti í lungu', x: 'Flestir blóðtappar sem berast til lungna koma úr djúpum bláæðum fótanna. Hjá fólki með lungnatappa finnst tappi þar þó aðeins hjá um 7 af hverjum 10. Smelltu á stað.', b: 'Ro 90, 482', r: ['lee21pe'],
    stadir: [
      { id: 'faetur', n: 'Fótur', p: [0.9, -4.2, 0], hl: 90, sv: 'blettur', d: 11, m: 'Tappi myndast', an: { h: 'Vöðvarnir dæla', x: 'Þegar þú gengur kreista vöðvarnir bláæðarnar. Lokur hindra að blóðið renni til baka.', b: '375' }, med: { h: 'Djúpbláæð stíflast', x: 'Hættan er mest þegar tappinn nær upp í hné eða ofar.', b: 'Ro 89, 90' } },
      { id: 'hjarta', n: 'Hægra hjarta', p: [0.15, 3.65, 0.75], hl: -90, lif: ['hjarta'], d: 9, m: 'Fer hér í gegn', med: { h: 'Aukið álag', x: 'Bitinn fer í gegnum hægri hlutann. Festist hann í lungunum þarf hjartað að dæla á móti stíflu.', b: 'Ro 90, 482, 483' } },
      { id: 'lungu', n: 'Lungu', p: [-0.95, 3.95, 0.45], hl: -90, lif: ['lungu'], d: 10, m: 'Bitinn festist', an: { h: 'Blóðið sækir súrefni', x: 'Slagæðarnar greinast í sífellt þrengri æðar.', b: 'Ro 90' }, med: { h: 'Blóðrek í lungum', x: 'Lungað fær loft en ekkert blóð til að taka við súrefninu.', b: 'Ro 482, 483' } },
    ],
  },
  bilun: {
    sena: 'Taeppi', horn: HORN, lykill: LYKILL,
    heil: { h: 'Lokur og vöðvar lyfta blóðinu', x: 'Hvert skref kreistir blóðið upp á við. Lokurnar sjá um að það fari ekki til baka.', b: '375' },
    sjuk: { h: 'Kyrrt blóð storknar', x: 'Tappinn festist við æðavegginn og vex í átt að hjartanu. Fremsti hlutinn er laus í sér.', b: 'Ro 88, 89' },
  },
  framvinda: {
    sena: 'Taeppi', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Blóðið er á ferð', x: 'Vöðvar og öndun hjálpa því upp til hjartans.', b: '375' },
      { n: 'Kyrrstaða', h: 'Dælan stoppar', x: 'Rúmlega, aðgerð og meiðsli hægja á blóðinu. Skaði á æðavegg og aukin storknun bæta við hættuna.', b: 'Ro 89, 90; 375' },
      { n: 'Tappi', h: 'Hann vex með straumnum', x: 'Fíbrín og blóðkorn hlaðast upp. Um helmingur fólks finnur ekkert.', b: 'Ro 88, 89' },
      { n: 'Biti losnar', h: 'Af stað með blóðinu', x: 'Bitinn fer upp í holæð, gegnum hægra hjarta og út í lungu.', b: 'Ro 88, 90' },
      { n: 'Lungnablóðrek', h: 'Æð í lungum lokast', x: 'Litlir tappar leysast oft upp af sjálfu sér. Stór tappi getur stöðvað blóðið og verið lífshættulegur.', b: 'Ro 482, 483' },
    ],
    smatt: 'Æðin er stækkuð. Skyndileg mæði, brjóstverkur eða yfirlið er neyðartilvik: hringja í 112.',
  },
  einkenni: [
    { id: 'kalfi', n: 'Bólginn kálfi', p: [0.95, -6.2, 0.1], x: 'Bjúgur safnast neðan við tappann.', kedja: ['Vökvi þrýstist út í vefinn.', 'Blóðið kemst ekki upp úr fætinum.', 'Tappi stíflar djúpbláæð.'], b: 'Ro 89' },
    { id: 'verkur', n: 'Verkur í fæti', p: [0.85, -4.8, 0.1], x: 'Getur fylgt bólgunni.', kedja: ['Æðin er þanin og vefurinn bólginn.', 'Blóð safnast fyrir neðan við tappann.'], b: 'Ro 89' },
    { id: 'maedi', n: 'Skyndileg mæði', p: [-0.95, 3.95, 0.45], x: 'Getur verið fyrsta einkennið.', kedja: ['Súrefni lækkar í blóðinu.', 'Hluti lungans fær ekkert blóð.', 'Bitinn losnaði úr fætinum.'], b: 'Ro 482, 483' },
    { id: 'ekkert', n: 'Engin einkenni', p: [-0.9, -4.2, 0], x: 'Á við um helming djúpra blóðtappa og 60 til 80% þeirra sem berast til lungna.', kedja: ['Blóðið finnur aðra leið.', 'Tappinn er lítill eða aðrar æðar taka við.'], b: 'Ro 89, 483' },
  ],
  maeling: {
    h: 'Þrennt sem ýtir undir tappa', x: 'Oft fara fleiri en eitt saman.', b: 'Ro 90',
    lidir: [
      { id: 'flaedi', n: 'Hægt blóðflæði', heil: 'Vöðvarnir halda blóðinu á ferð.', x: 'Rúmlega og langvarandi kyrrseta. Hjartabilun hægir líka á blóðinu.', b: 'Ro 89, 90, 482', s: 0.25 },
      { id: 'veggur', n: 'Skaddaður æðaveggur', heil: 'Þelið er slétt og hindrar storknun.', x: 'Aðgerð, brot og bruni skaða æðar og setja storkuþætti af stað.', b: 'Ro 89, 90', s: 0.5 },
      { id: 'storka', n: 'Blóð sem storknar of vel', heil: 'Jafnvægi er á milli storknunar og niðurbrots.', x: 'Erfðir, krabbamein, meðganga og estrógen í háum skammti geta aukið storknun.', b: 'Ro 89, 90, 482', s: 0.5 },
      { id: 'omun', n: 'Ómskoðun', heil: 'Blóðið sést streyma.', x: 'Hljóðbylgjur sýna hvar flæðið stoppar.', b: '402', s: 0.5 },
    ],
  },
  kedja: ['Blóðið stendur kyrrt', 'Lifrin býr til storkuþætti', 'Þrombín býr til fíbrín', 'Tappinn vex og getur losnað'],
  lyf: [{ id: 'warfarin', skref: 'Ensímið', hlekkur: 1 }, { id: 'apixaban', skref: 'Ensímið', hlekkur: 2 }, { id: 'heparin', skref: 'Brúin', hlekkur: 2 }],
  spurn: [
    { q: 'Hvaðan koma flestir blóðtappar sem enda í lungum?', o: ['Úr djúpum bláæðum fótanna', 'Úr ósæðinni', 'Úr heilanum', 'Úr slagæðum handanna'], x: 'Flestir koma þaðan. Í rannsókn á 1.012 manns með lungnatappa fannst tappi í djúpum bláæðum hjá um 7 af hverjum 10.', b: 'Ro 90, 482', r: ['lee21pe'] },
    { q: 'Hvað hjálpar blóðinu mest upp úr fótunum?', o: ['Vöðvarnir og lokurnar í bláæðunum', 'Slagæðarnar', 'Nýrun', 'Þyngdaraflið'], x: 'Vöðvarnir kreista og lokurnar hindra bakflæði.', b: '375' },
    { q: 'Í hvaða átt vex tappi í bláæð?', o: ['Í átt að hjartanu', 'Frá hjartanu', 'Út í húðina', 'Hann vex aldrei'], x: 'Hann vex með straumnum. Endinn er laus í sér og getur brotnað af.', b: 'Ro 88' },
    { q: 'Hvaða hluti hjartans lendir fyrst í vanda við stórt lungnablóðrek?', o: ['Hægri hlutinn', 'Vinstri hlutinn', 'Kransæðarnar', 'Ósæðarlokan'], x: 'Hann dælir blóðinu til lungnanna.', b: 'Ro 90, 483' },
  ],
  visb: ['Kona er nýkomin úr mjaðmaraðgerð og hefur legið mikið.', 'Annar kálfinn er bólginn og aumur.', 'Hún verður skyndilega móð.', 'Ómskoðun sýnir ekkert flæði í djúpri bláæð í lærinu.'],
}
