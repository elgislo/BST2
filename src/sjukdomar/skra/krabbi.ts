import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#e9a99a', 'Heilbrigð þekjufruma'], ['#9a5fb0', 'Stökkbreytt fruma'], ['#f3dcb8', 'Grunnhimna'], ['#d8303a', 'Nýjar æðar']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [1.6, 2.6, 15.5], a: [0.5, -0.8, 0] }
export const krabbi: Sjukdomur = {
  id: 'krabbi', n: 'Krabbamein', flokkur: 'krabbi', iBlodi: true, lina: 'Frá stökkbreytingu að meinvarpi', litur: '#b07ad0', leit: 'æxli cancer carcinoma tumor illkynja meinvörp stökkbreyting lyfjameðferð geislameðferð hpv p53 ras',
  hvar: {
    h: 'Getur byrjað í flestum vefjum', x: 'Krabbamein er hópur sjúkdóma. Þeir eiga það sameiginlegt að frumur skipta sér án stjórnar. Smelltu á stað til að sjá hvert meinvörp fara oft.', b: '62; Ro 169',
    stadir: [
      { id: 'lungu', n: 'Lungu', p: [-0.95, 3.9, 0.45], hl: -90, lif: ['lungu'], m: 'Bláæðablóð kemur hingað', med: { h: 'Fyrsta háræðanetið', x: 'Frumur sem komast í holæðarnar berast til lungnanna og festast oft þar.', b: 'Ro 169, 195' } },
      { id: 'lifur', n: 'Lifur', p: [-0.6, 2.6, 0.75], hl: -90, lif: ['lifur'], m: 'Blóð frá þörmum kemur hingað', med: { h: 'Portæðin ber frumurnar', x: 'Blóð frá maga og þörmum fer fyrst um lifrina. Þess vegna eru meinvörp algeng þar.', b: 'Ro 169' } },
      { id: 'eitlar', n: 'Eitlar', p: [0.05, 4.4, 0.4], hl: 90, sv: 'blettur', d: 9, m: 'Frumur berast með sogæðum', med: { h: 'Næstu eitlar við meinið', x: 'Læknar athuga hvort meinið er komið í þá. Það segir til um hve langt það er gengið.', b: '410; Ro 208' } },
      { id: 'bein', n: 'Hryggur', p: [0.02, 1.4, -0.3], hl: 90, sv: 'blettur', d: 10, m: 'Algengt frá blöðruhálskirtli', med: { h: 'Sum mein leita í bein', x: 'Vöðvar fá líka mikið blóð en þar eru meinvörp fágæt. Frumurnar festast betur í sumum vefjum en öðrum.', b: 'Ro 169, 195' } },
    ],
  },
  bilun: {
    sena: 'Thekja', horn: HORN, lykill: LYKILL,
    heil: { h: 'Fruma skiptir sér þegar hún fær boð', x: 'Vaxtarboð ræsa skiptinguna. Bremsur stöðva hana ef DNA er skemmt.', b: 'Ro 178' },
    sjuk: { h: 'Boðin eru föst og bremsan biluð', x: 'Æxlisgen á borð við RAS senda stöðugt vaxtarboð. Bæligenið p53 stöðvar ekki lengur skemmdar frumur. Þær ryðjast inn í vefinn undir.', b: '62, 63; Ro 178, 179' },
  },
  framvinda: {
    sena: 'Thekja', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Þekja á grunnhimnu', x: 'Frumurnar skipta sér aðeins í takt við það sem þarf.', b: 'Ro 63, 64, 178' },
      { n: 'Stökkbreyting', h: 'DNA skemmist', x: 'Tjara úr tóbaki, útfjólublátt ljós og sumar veirur geta valdið því. Myndin sýnir þetta þrennt til skiptis.', b: '62, 63; Ro 199, 201, 202' },
      { n: 'Góðkynja æxli', h: 'Hnútur sem heldur sig á sínum stað', x: 'Frumurnar fjölga sér en brjótast ekki í gegnum grunnhimnuna. Í ristli kallast þetta kirtilæxli.', b: '62, 63; Ro 169' },
      { n: 'Krabbamein', h: 'Frumurnar brjótast í gegn', x: 'Fleiri stökkbreytingar hafa bæst við. Frumurnar sleppa takinu hver á annarri og leysa grunnhimnuna upp með ensímum.', b: '63; Ro 193, 194, 199' },
      { n: 'Nýjar æðar', h: 'Æxlið kallar á blóð', x: 'Það losar vaxtarþáttinn VEGF og háræðar vaxa að því. Þá fær það súrefni og leið út í blóðið.', b: '62; Ro 191, 192' },
      { n: 'Meinvörp', h: 'Frumur setjast að annars staðar', x: 'Þær berast með blóði eða sogæðum og nýtt æxli vex þar sem þær festast. Ónæmisfrumur ná sumum á leiðinni.', b: '62; Ro 168, 195' },
    ],
    smatt: 'Í líkaninu dugar ein stökkbreyting til að æxli byrji. Í raun geta þær þurft að vera allt að tíu og safnast upp á löngum tíma.',
  },
  einkenni: [
    { id: 'verkur', n: 'Verkur', p: [0.3, 1.6, 0.85], x: 'Hann kemur þegar æxlið þrýstir á taug, lokar göngum eða vefur deyr.', kedja: ['Æxlið þrýstir á vefinn í kring.', 'Það vex og tekur pláss.', 'Frumurnar skipta sér án stjórnar.'], b: '62' },
    { id: 'blaeding', n: 'Blæðing', p: [0, 0.7, 0.85], x: 'Blóð getur til dæmis sést í hægðum, þvagi eða hráka.', kedja: ['Sár myndast á yfirborðinu.', 'Æxlið vex í gegnum slímhúðina.'], b: 'Ro 208' },
    { id: 'thyngd', n: 'Þyngdartap og máttleysi', p: [0.6, 2.5, 0.8], x: 'Bæði fita og vöðvar rýrna. Það skýrist ekki af minni mat einum saman.', kedja: ['Líkaminn brennir meiru en áður og matarlystin minnkar.', 'Boðefni eins og TNF berast um blóðið.', 'Æxlið og ónæmisfrumur losa þau.'], b: 'Ro 208' },
    { id: 'hormon', n: 'Truflun fjarri meininu', p: [0.1, 5.4, 0.5], x: 'Hún kemur hjá 10–15% og getur verið fyrsta merkið. Dæmi er of mikið kalk í blóði.', kedja: ['Efni í blóðinu líkjast hormónum.', 'Krabbameinsfrumurnar búa þau til og losa.'], b: 'Ro 208, 209' },
  ],
  maeling: {
    h: 'Hvernig finnst það?', x: 'Vefjasýni sker úr um hvort þetta er krabbamein. Myndir sýna hvert það er komið.', b: 'Ro 208, 210',
    lidir: [
      { id: 'syni', n: 'Vefjasýni', heil: 'Frumurnar eru jafnar og líkjast hver annarri.', x: 'Meinafræðingur skoðar frumurnar í smásjá. Því ólíkari sem þær eru upprunavefnum, því hærri er gráðan.', b: 'Ro 208, 210', s: 0.6 },
      { id: 'stig', n: 'Stigun með myndum', heil: 'Ekkert æxli sést.', x: 'Metið er hve stórt æxlið er (T), hvort það er í eitlum (N) og hvort meinvörp hafa myndast (M). Stigið segir meira um horfur en gráðan.', b: 'Ro 208, 209', s: 1 },
      { id: 'visar', n: 'Æxlisvísar í blóði', heil: 'Lágt gildi útilokar ekki krabbamein.', x: 'PSA er dæmi. Vísarnir geta hækkað af öðrum ástæðum og duga því ekki einir til greiningar. Þeir nýtast vel til að sjá hvort mein tekur sig upp.', b: 'Ro 211', s: 0.8 },
      { id: 'gen', n: 'Genapróf á meininu', heil: 'Á ekki við.', x: 'Sum lyf virka aðeins ef ákveðin stökkbreyting er í meininu.', b: 'Ro 211, 212', s: 0.6 },
    ],
  },
  kedja: ['Stökkbreytingar safnast upp', 'Frumur skipta sér án stjórnar', 'Æxlið vex inn í vefinn', 'Ónæmiskerfið stöðvar það ekki', 'Meinvörp myndast'],
  lyf: [{ id: 'krabbalyf', skref: 'Árásin', hlekkur: 1 }, { id: 'pembrolizumab', skref: 'Bremsan', hlekkur: 3 }],
  inngrip: [
    { id: 'adgerd', n: 'Skurðaðgerð', hlekkur: 2, an: 3, med: 6, h: 'Æxlið er skorið burt', x: 'Mörg krabbamein eru tekin með skurðaðgerð. Þegar meinið hefur dreift sér víða nær hún ekki til þess alls.', b: '63' },
    { id: 'geislun', n: 'Geislameðferð', hlekkur: 1, an: 3, med: 7, h: 'Litningarnir brotna', x: 'Fruma með brotna litninga getur ekki skipt sér. Frumur sem skipta sér hratt eru viðkvæmastar, líka heilbrigðar frumur í hársekkjum, beinmerg og þörmum.', b: '63' },
  ],
  spurn: [
    { q: 'Hvað greinir illkynja æxli helst frá góðkynja?', o: ['Það ræðst inn í vefi og getur myndað meinvörp', 'Það er alltaf stærra', 'Það er alltaf úr þekjuvef', 'Það sést á yfirborði húðar'], x: 'Góðkynja æxli halda sig á sínum stað.', b: '62; Ro 168, 169' },
    { q: 'Hvað gerir VEGF sem æxli losar?', o: ['Lætur nýjar æðar vaxa að æxlinu', 'Drepur krabbameinsfrumur', 'Lokar háræðum', 'Gerir við DNA'], x: 'Æxlið fær súrefni og næringu og frumurnar komast út í blóðið.', b: '62; Ro 191, 192' },
    { q: 'Hvað er æxlisgen?', o: ['Stökkbreytt vaxtargen sem er fast í gangi', 'Gen sem finnst bara í veirum', 'Gen sem drepur æxli', 'Gen fyrir mótefni'], x: 'Það verður til úr eðlilegu geni sem stýrir vexti.', b: '62; Ro 178, 179' },
    { q: 'Hvaða veira tengist sterkast leghálskrabbameini?', o: ['HPV', 'HIV', 'Inflúensa', 'SARS-CoV-2'], x: 'Prótein hennar eyða p53 og gera Rb óvirkt. Þá vantar bremsurnar.', b: '63; Ro 202' },
    { q: 'Af hverju fellur hár oft í krabbameinsmeðferð?', o: ['Frumur í hársekkjum skipta sér hratt', 'Hárið geymir lyfið', 'Meinvörp setjast í hársekki', 'Blóðið hættir að renna í húðina'], x: 'Meðferðin bitnar mest á frumum sem skipta sér hratt.', b: '63' },
  ],
  visb: ['Ég er hópur sjúkdóma, ekki einn.', 'Ég byrja í einni frumu.', 'Ég læt nýjar æðar vaxa að mér.', 'Frumur mínar geta sest að í öðrum líffærum.'],
}
