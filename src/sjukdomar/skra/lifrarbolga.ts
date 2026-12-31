import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#d88468', 'Lifrarfruma'], ['#ffb62e', 'Veira'], ['#a88af0', 'T-drápsfruma'], ['#ffd21e', 'Gallrauði'], ['#e6e0f6', 'Örvefur']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [1, 0.9, 14], a: [0.45, 0, 0] }
export const lifrarbolga: Sjukdomur = {
  id: 'lifrarbolga', n: 'Lifrarbólga', flokkur: 'syking', lina: 'Veirur sem lifa í lifrarfrumum: A, B og C', litur: '#ffb62e', leit: 'hepatitis a b c hbv hcv hav veirulifrarbólga gula bóluefni', iBlodi: true,
  hvar: {
    h: 'Veiran sest að í lifrinni', x: 'Ólíkar veirur valda svipuðum skaða. Þessi síða er um A, B og C. Smelltu á stað.', b: 'Ro 611, 613',
    stadir: [
      { id: 'lifur', n: 'Lifur', p: [-0.95, 2.75, 0.6], hl: -90, lif: ['lifur'], d: 8, m: 'Bólgin og aum', an: { h: 'Afeitrar og býr til gall', x: 'Lifrarfrumurnar taka við blóði frá þörmunum og vinna úr því.', b: 'Gu 837' }, med: { h: 'Frumur deyja', x: 'Ónæmiskerfið drepur sýktar lifrarfrumur.', b: 'Ro 612, 616' } },
      { id: 'augu', n: 'Augu', p: [0.25, 6.65, 0.85], hl: 90, sv: 'blettur', d: 8, m: 'Gul augnhvíta', med: { h: 'Gula', x: 'Lifrin losar gallrauða ekki nógu hratt. Hann safnast í blóðið og litar augu og húð.', b: 'Ro 605, 619' } },
      { id: 'thvag', n: 'Þvag', p: [0.1, -0.3, 0.55], hl: 90, sv: 'blettur', d: 9, m: 'Dökknar', med: { h: 'Dökkt þvag', x: 'Vatnsleysanlegur gallrauði fer út um nýrun í stað þess að fara út með gallinu.', b: 'Ro 605, 619' } },
    ],
  },
  bilun: {
    sena: 'Lifrarveira', horn: HORN, lykill: LYKILL,
    heil: { h: 'Blóðið streymir hjá', x: 'Lifrarfrumurnar liggja beggja vegna við víða háræð sem kallast sínus.', b: 'Gu 837' },
    sjuk: { h: 'Vörnin veldur skaðanum', x: 'Veiran drepur frumurnar yfirleitt ekki sjálf. T-drápsfrumur finna sýktar frumur og eyða þeim.', b: 'Ro 616' },
  },
  framvinda: {
    sena: 'Lifrarveira', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Engar veirur', x: 'Næringarríkt blóð frá þörmunum fer hjá frumunum.', b: 'Gu 837' },
      { n: 'Smit', h: 'Veiran fjölgar sér', x: 'Ekkert finnst fyrstu vikurnar. Meðgöngutíminn er 2 til 6 vikur fyrir A, 4 til 26 fyrir B og 2 til 26 fyrir C.', b: 'Ro 614, 619' },
      { n: 'Bráð bólga', h: 'T-frumur ráðast á', x: 'Þreyta og ógleði koma fyrst og svo stundum gula. Flestir jafna sig af A og B á nokkrum vikum eða mánuðum.', b: 'Ro 614, 619' },
      { n: 'Langvinn bólga', h: 'Veiran situr eftir', x: 'Þetta gerist hjá um 75% þeirra sem smitast af C og um 10% af B. A verður aldrei langvinn.', b: 'Ro 614', r: ['micallef06'] },
      { n: 'Skorpulifur', h: 'Ör í stað frumna', x: 'Eftir ár eða áratugi geta örin lokað lifrarvefinn inni í hnútum. Hætta á krabbameini í lifur eykst líka.', b: 'Ro 613, 615, 618' },
    ],
    smatt: 'Margir vita ekki að þeir séu með langvinna lifrarbólgu. Aðeins blóðpróf sker úr um það.',
  },
  einkenni: [
    { id: 'threyta', n: 'Þreyta og lystarleysi', p: [0.4, 7.2, 0.4], x: 'Oft fyrstu merkin, stundum með ógleði og hita.', kedja: ['Ónæmiskerfið er í átökum.', 'Lifrarfrumur eru sýktar af veiru.'], b: 'Ro 619' },
    { id: 'gula', n: 'Gula', p: [0.25, 6.65, 0.85], x: 'Augnhvíta og húð verða gular. Oft líður fólki betur um það leyti.', kedja: ['Gallrauði safnast í blóðið.', 'Lifrin nær ekki að losa hann.', 'Lifrarfrumur eru skemmdar.'], b: 'Ro 605, 619' },
    { id: 'thvag', n: 'Dökkt þvag og ljósar hægðir', p: [0.1, -0.3, 0.55], x: 'Liturinn fer ranga leið úr líkamanum.', kedja: ['Gallrauði fer út með þvaginu.', 'Minna af honum kemst í þarmana.', 'Bólgin lifur losar gallið illa.'], b: 'Ro 605, 619' },
    { id: 'kvidur', n: 'Eymsli undir hægri rifjum', p: [-0.95, 2.75, 0.6], x: 'Lifrin getur verið stór og aum.', kedja: ['Lifrin bólgnar.', 'Bólgufrumur streyma þangað.'], b: 'Ro 613, 619' },
  ],
  maeling: {
    h: 'Hvað sýnir blóðprufan?', x: 'Hún svarar þremur spurningum: Er lifrin skemmd? Er veiran þar? Hefur líkaminn varist henni?', b: 'Ro 604, 616, 618',
    lidir: [
      { id: 'ensim', n: 'Lifrarensím', heil: 'Lítið af þeim er í blóðinu.', x: 'Ensímin leka út í blóðið þegar lifrarfrumur skemmast eða deyja.', b: 'Ro 604, 619', s: 1 },
      { id: 'erfda', n: 'Erfðaefni veirunnar', heil: 'Finnst ekki.', x: 'DNA úr B-veiru eða RNA úr C-veiru sýnir að veiran er að fjölga sér.', b: 'Ro 616, 618', s: 0.5 },
      { id: 'motefni', n: 'Mótefni', heil: 'Engin, nema eftir bólusetningu eða fyrra smit.', x: 'Mótefni gegn yfirborðspróteini B-veirunnar veita vörn. Mótefni gegn C sýna smit en verja ekki örugglega gegn nýju smiti.', b: 'Ro 616, 618', s: 0.5 },
    ],
  },
  kedja: ['Veiran berst í blóðið og í lifrina', 'Hún fjölgar sér í lifrarfrumum', 'T-drápsfrumur eyða sýktum frumum', 'Langvinn bólga skilur eftir ör'],
  lyf: [],
  inngrip: [
    { id: 'bolusetning', n: 'Bólusetning gegn A og B', hlekkur: 0, an: 1, med: 6, h: 'Mótefnin bíða tilbúin', x: 'Ónæmiskerfið lærir að þekkja veiruna áður en hún kemur. Bóluefni gegn B vekur verndandi mótefni hjá 95% barna og unglinga. Ekkert bóluefni er til gegn C því veiran breytir sér of hratt.', b: 'Ro 614, 616, 617' },
    { id: 'lyfc', n: 'Veirulyf gegn C', hlekkur: 1, an: 3, med: 5, h: 'Veiran hverfur', x: 'Lyfin stöðva prótein sem C-veiran þarf til að fjölga sér. Í rannsóknum á algengri gerð hennar fannst veiran ekki lengur hjá yfir 95% fólks sem var ekki með skorpulifur.', b: 'RD 683', r: ['hep_daa'] },
    { id: 'lyfb', n: 'Veirulyf gegn B', hlekkur: 1, an: 3, med: 7, h: 'Veiran bæld niður', x: 'Lyfin líkjast byggingareiningum DNA og stöðva ensímið sem B-veiran notar til að afrita sig. Þá myndast færri veirur og bólgan minnkar.', b: 'RD 683' },
  ],
  spurn: [
    { q: 'Hvað skemmir lifrarfrumurnar mest í lifrarbólgu B?', o: ['T-drápsfrumur líkamans', 'Veiran étur þær', 'Gallið', 'Of mikill sykur'], x: 'Þær þekkja veirubúta á yfirborði sýktra frumna og drepa þær.', b: 'Ro 616' },
    { q: 'Hver þeirra verður oftast langvinn?', o: ['Lifrarbólga C', 'Lifrarbólga A', 'Lifrarbólga B hjá fullorðnum', 'Engin þeirra'], x: 'Um 75% þeirra sem smitast af C fá langvinna sýkingu.', r: ['micallef06'] },
    { q: 'Hvernig smitast lifrarbólga A?', o: ['Með menguðum mat eða vatni', 'Með moskítóflugum', 'Aðeins með blóðgjöf', 'Með geislun'], x: 'Veiran fer út með hægðum og berst í munn.', b: 'Ro 614' },
    { q: 'Af hverju verður húðin gul?', o: ['Gallrauði safnast í blóðið', 'Of mikið karótín í fæðu', 'Rauðkorn verða gul', 'Fita sest í húðina'], x: 'Skemmd lifur nær ekki að losa hann út með gallinu.', b: 'Ro 605, 619' },
  ],
  visb: ['Manneskja er þreytt og hefur enga matarlyst.', 'Þvagið er orðið dökkt.', 'Augnhvítan er gul.', 'Blóðprufa sýnir veiru sem fjölgar sér í lifur.'],
}
