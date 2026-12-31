import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#dc9e8c', 'Þekja vélinda'], ['#c4564c', 'Magaslímhúð'], ['#eaff5a', 'Magasýra'], ['#b0524a', 'Vöðvi'], ['#d8a860', 'Matur']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [1, 0.8, 14], a: [0.45, 0, 0] }
export const bakflaedi: Sjukdomur = {
  id: 'bakflaedi', n: 'Bakflæði', flokkur: 'melting', lina: 'Magasýra fer öfuga leið', litur: '#eaff5a', leit: 'vélindabakflæði brjóstsviði nábítur gerd reflux barrett',
  hvar: {
    h: 'Þar sem vélinda mætir maga', x: 'Hringvöðvi á að halda sýrunni niðri. Þegar hann slaknar brennur vélindað. Smelltu á stað.', b: '462; Ro 560',
    stadir: [
      { id: 'velinda', n: 'Vélinda', p: [0.05, 4.1, 0.3], hl: 90, lif: ['velinda'], m: 'Sýran brennir', an: { h: 'Flytur mat niður', x: 'Vöðvar í veggnum ýta matnum áfram með bylgjum. Þekjan þolir núning en ekki sýru.', b: '462; Ro 560' }, med: { h: 'Bólga í þekjunni', x: 'Blóðkorn bólgunnar safnast í slímhúðina. Í svæsnum tilfellum myndast sár.', b: 'Ro 560, 561' } },
      { id: 'hring', n: 'Hringvöðvi', p: [0.12, 3.02, 0.35], hl: -90, sv: 'blettur', d: 8, m: 'Lokar illa', an: { h: 'Opnast þegar þú kyngir', x: 'Annars er hann spenntur og heldur magainnihaldinu niðri.', b: '462; Ro 560' }, med: { h: 'Slakur vöðvi', x: 'Þrýstingurinn er hærri í maganum. Ef vöðvinn heldur ekki leitar innihaldið upp.', b: 'Ro 560' } },
      { id: 'magi', n: 'Magi', p: [0.6, 2.5, 0.8], hl: 90, lif: ['magi'], m: 'Sýran kemur héðan', an: { h: 'Þolir eigin sýru', x: 'Magaslímhúðin er varin með slími og bíkarbónati. Vélindað hefur miklu minni vörn.', b: '464, 465; Ro 560' }, med: { h: 'Sýra á röngum stað', x: 'Hún á heima í maganum en ekki í vélindanu. Fullur magi og hæg tæming auka hættuna.', b: '462; Ro 560' } },
    ],
  },
  bilun: {
    sena: 'Vaelinda', horn: HORN, lykill: LYKILL,
    heil: { h: 'Lokað á eftir hverjum bita', x: 'Hringvöðvinn opnast rétt á meðan maturinn fer í gegn. Svo lokast hann aftur.', b: '462' },
    sjuk: { h: 'Lokan heldur ekki', x: 'Sýra og pepsín fara upp í vélindað. Þekjan þar er ekki gerð fyrir svo súran vökva og roðnar.', b: '462; Ro 560' },
  },
  framvinda: {
    sena: 'Vaelinda', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Maturinn fer eina leið', x: 'Bylgja ýtir bitanum niður og lokan fellur á eftir honum.', b: '462' },
      { n: 'Slökun', h: 'Lokan slaknar', x: 'Áfengi, reykingar, offita og meðganga eru meðal þess sem eykur bakflæði. Oft finnst engin ein orsök.', b: '462; Ro 560' },
      { n: 'Brjóstsviði', h: 'Sýran nær upp', x: 'Verkurinn er á bak við bringubeinið. Slímhúðin getur samt litið nær eðlilega út.', b: '462; Ro 560' },
      { n: 'Bólga', h: 'Þekjan skemmist', x: 'Bólgufrumur flykkjast að. Sár geta myndast, blætt eða skilið eftir ör sem þrengir vélindað.', b: 'Ro 560, 561' },
      { n: 'Barrett', h: 'Ný þekja vex upp', x: 'Þekja sem líkist þarmaþekju kemur í staðinn. Hún finnst hjá um 7% fólks með bakflæði. Hún eykur hættu á krabbameini, en flestir fá það aldrei.', b: 'Ro 561', r: ['eusebi21'] },
    ],
    smatt: 'Styrkur einkenna segir lítið um hve miklar skemmdirnar eru. Brjóstverkur getur komið frá hjarta og þarf þá að hringja í 112.',
  },
  einkenni: [
    { id: 'svidi', n: 'Brjóstsviði', p: [0.05, 3.7, 0.7], x: 'Sviði á bak við bringubeinið, þess vegna oft ruglað við hjartað.', kedja: ['Sýra ertir taugaenda í vélindanu.', 'Magainnihald lak upp.', 'Hringvöðvinn lokaði ekki.'], b: '462' },
    { id: 'kynging', n: 'Erfitt að kyngja', p: [0.05, 5, 0.45], x: 'Maturinn virðist sitja fastur.', kedja: ['Vélindað er bólgið eða þrengt.', 'Sýran hefur skemmt þekjuna.', 'Hún kemst upp aftur og aftur.'], b: 'Ro 560, 561' },
    { id: 'halsinn', n: 'Súrt bragð í munni', p: [0.05, 6.05, 0.75], x: 'Vökvi úr maganum kemur alla leið upp.', kedja: ['Magainnihald fer upp allt vélindað.', 'Hringvöðvinn er slakur.', 'Þrýstingurinn er hærri í maganum.'], b: 'Ro 560' },
    { id: 'hosti', n: 'Langvinnur hósti', p: [0.05, 5.35, 0.45], x: 'Hósti, hæsi og astmi hafa verið tengd bakflæði. Tengslin eru misvel staðfest.', kedja: ['Sýra getur ert barkakýli og öndunarveg.', 'Hún nær hátt upp í vélindað.', 'Lokan neðst heldur ekki.'], b: 'GG 1318' },
  ],
  maeling: {
    h: 'Hvað sést í speglun?', x: 'Greiningin byggist oft á einkennunum. Speglun sýnir hvort þekjan er skemmd.', b: 'Ro 560, 561',
    lidir: [
      { id: 'roi', n: 'Roði', heil: 'Slímhúðin er ljós og slétt.', x: 'Hjá mörgum er roði eina breytingin og stundum sést ekkert.', b: 'Ro 560', s: 0.5 },
      { id: 'sar', n: 'Sár', heil: 'Þekjan er heil.', x: 'Sár, blæðing og þrengsli eru fylgikvillar langvinnrar bólgu.', b: 'Ro 561', s: 0.75 },
      { id: 'barrett', n: 'Barrett-þekja', heil: 'Mörkin við magann eru skýr.', x: 'Rauðar, flauelsmjúkar tungur teygja sig upp úr magamunnanum. Vefjasýni staðfestir breytinguna.', b: 'Ro 561', s: 1 },
      { id: 'haull', n: 'Þindarhaull', heil: 'Maginn er allur neðan við þindina.', x: 'Hluti magans smeygir sér upp um þindaropið. Yfir 90% fullorðinna með slíkan haul finna ekkert fyrir honum.', b: 'Ro 561', s: 0.25 },
    ],
  },
  kedja: ['Sýrufrumur dæla sýru í magann', 'Hringvöðvinn slaknar', 'Sýra fer upp í vélinda', 'Þekjan bólgnar'],
  lyf: [{ id: 'omeprazol', skref: 'Dælan', hlekkur: 0 }, { id: 'famotidin', skref: 'Brjóstsviðinn', hlekkur: 2 }],
  spurn: [
    { q: 'Hvað bilar oftast í bakflæði?', o: ['Hringvöðvinn neðst í vélinda', 'Hringvöðvinn við skeifugörn', 'Gallblaðran', 'Barkalokið'], x: 'Hann á að vera lokaður nema þegar þú kyngir.', b: '462; Ro 560' },
    { q: 'Hvers vegna þolir vélindað sýru verr en maginn?', o: ['Þekjan er gerð fyrir núning, ekki sýru', 'Þar er enginn vöðvi', 'Þar eru engar taugar', 'Það er alveg þurrt'], x: 'Vélindað er klætt lagskiptri flöguþekju. Hún verst núningi vel en er viðkvæm fyrir sýru.', b: 'Ro 560' },
    { q: 'Hvað er Barrett-vélinda?', o: ['Flöguþekjan breytist í þekju sem líkist þarmaþekju', 'Sýking af völdum sveppa', 'Meðfædd þrengsli', 'Krabbamein í maga'], x: 'Breytingin er svar við langvinnri ertingu og eykur hættu á kirtilkrabbameini.', b: 'Ro 561' },
    { q: 'Hvernig draga prótónudæluhemlar úr brjóstsviða?', o: ['Þeir minnka sýruna í maganum', 'Þeir herpa hringvöðvann', 'Þeir deyfa vélindað', 'Þeir tæma magann hraðar'], x: 'Bakflæðið sjálft getur haldið áfram en vökvinn er ekki eins súr.', b: 'Ro 561; GG 1318' },
  ],
  visb: ['Hann vaknar stundum á nóttunni með óþægindi í brjósti.', 'Það versnar eftir stórar máltíðir og áfengi.', 'Sviðinn er á bak við bringubeinið og hjartalínuritið er eðlilegt.', 'Súrt bragð kemur upp í munninn þegar hann leggst út af.'],
}
