import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#4ab8a8', 'Lekandabaktería'], ['#c8f0dc', 'Festiþræðir'], ['#e8e0c4', 'Daufkyrningur'], ['#e8a698', 'Þekjufruma'], ['#d8c8b0', 'Örvefur']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [0.6, 0.6, 14], a: [0.4, 0, 0] }
export const lekandi: Sjukdomur = {
  id: 'lekandi', n: 'Lekandi', flokkur: 'syking', iBlodi: false, lina: 'Bakterían heldur sér fastri á slímhúð og kallar fram gröft', litur: '#3f9f92', leit: 'gonorrhoea gonorrhea Neisseria gonorrhoeae kynsjúkdómur kynsjúkdómar gröftur útferð þvagrás ófrjósemi sýklalyfjaónæmi smokkur eggjaleiðarar',
  hvar: {
    h: 'Í slímhúð sem smitast við kynlíf', x: 'Bakterían lifir aðeins í fólki. Meira en 78 milljónir smitast á hverju ári. Smelltu á stað.', b: '561', r: ['lek_yfir'],
    stadir: [
      { id: 'thvag', n: 'Þvagrás', p: [0, -0.95, 0.75], hl: -90, sv: 'blettur', d: 8, m: 'Sviði og gröftur', an: { h: 'Þvagið hreinsar hana', x: 'Það skolar flestum bakteríum burt áður en þær ná festu.', b: 'Ro 674' }, med: { h: 'Einkenni koma fljótt hjá körlum', x: 'Oftast líða 2 til 7 dagar frá smiti þar til gröftur og sviði gera vart við sig.', b: 'Ro 675' } },
      { id: 'legh', n: 'Legháls', p: [0.02, -0.5, 0.6], hl: 90, sv: 'blettur', d: 8, m: 'Oft einkennalaust', med: { h: 'Margar konur vita ekki af smitinu', x: 'Sýkingin getur þá farið upp í leg og eggjaleiðara.', b: '561; Ro 675' } },
      { id: 'hals', n: 'Kok', p: [0.02, 5.7, 0.45], hl: 90, sv: 'blettur', d: 8, m: 'Getur líka smitast', med: { h: 'Smit við munnmök', x: 'Bakterían getur sest að í koki og endaþarmi.', b: 'Ro 675' } },
      { id: 'lidir', n: 'Liðir', p: [0.82, -4.5, 0.2], hl: 80, sv: 'blettur', d: 10, m: 'Sjaldgæf dreifing', med: { h: 'Bakterían fer í blóðið', x: 'Það gerist í innan við 3 af hverjum 100 tilfellum. Þá bólgna liðir og sinar og bólur koma á húð.', b: 'Ro 675' } },
    ],
  },
  bilun: {
    sena: 'Festin', horn: HORN, lykill: LYKILL,
    heil: { h: 'Þekjan er heil og hrein', x: 'Fremstu frumurnar eru gegnsæjar svo sjáist inn í þær. Til hægri eru leiðirnar upp hjá körlum og konum.', b: 'Ro 674' },
    sjuk: { h: 'Slímhúðin fyllist af grefti', x: 'Daufkyrningar streyma að og gleypa bakteríurnar. Sumar þeirra lifa samt af inni í þeim.', b: 'Ro 675', r: ['lek_yfir'] },
  },
  framvinda: {
    sena: 'Festin', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Þvagið streymir hjá', x: 'Bakteríur sem halda sér ekki fastar skolast út.', b: 'Ro 674' },
      { n: 'Festa', h: 'Festiþræðir toga bakteríuna að', x: 'Þræðirnir lengjast, ná taki og styttast. Þannig dregur hún sig að frumunni.', b: 'Ja 428', r: ['lek_yfir'] },
      { n: 'Innrás', h: 'Hún fer í gegnum þekjuna', x: 'Bakterían kemst í gegnum frumurnar og í vefinn undir.', b: 'Ro 674', r: ['lek_yfir'] },
      { n: 'Gröftur', h: 'Daufkyrningar safnast fyrir', x: 'Bakteríurnar liggja tvær og tvær saman, margar þeirra inni í daufkyrningum.', b: 'Ro 675' },
      { n: 'Upp á við', h: 'Eggjaleiðarar og eistnalyppur bólgna', x: 'Ör í eggjaleiðurum getur valdið ófrjósemi og utanlegsfóstri. Þvagrás karla getur þrengst.', b: 'Ro 675; 561' },
    ],
    smatt: 'Sýkingin veitir enga vörn gegn þeirri næstu. Bakterían breytir festiþráðum sínum í sífellu og gömul mótefni passa þá ekki.',
  },
  einkenni: [
    { id: 'utferd', n: 'Gröftur úr þvagrás', p: [0, -0.95, 0.8], x: 'Hann er þykkur og gulleitur.', kedja: ['Dauðir daufkyrningar safnast fyrir.', 'Þeir streyma að úr æðunum.', 'Bakterían situr föst í þekjunni.'], b: 'Ro 675; 561' },
    { id: 'svidi', n: 'Sviði við þvaglát', p: [0.05, -0.8, 0.8], x: 'Þörf til að pissa kemur líka oftar.', kedja: ['Þvag rennur yfir auma slímhúð.', 'Þvagrásin er bólgin.'], b: 'Ro 675' },
    { id: 'kvidur', n: 'Verkur neðst í kvið', p: [0.4, -0.15, 0.65], x: 'Hjá konum getur hann bent til grindarholsbólgu.', kedja: ['Eggjaleiðararnir bólgna.', 'Sýkingin fór upp úr leghálsinum.', 'Hún fannst ekki í tíma.'], b: 'Ro 675' },
    { id: 'augu', n: 'Sýking í augum nýbura', p: [0.27, 6.72, 0.85], x: 'Barnið getur smitast í fæðingu. Augnsmyrsl hefur fækkað þessu mjög.', kedja: ['Bakterían sest í slímhúð augans.', 'Hún var í leghálsi móðurinnar.'], b: 'Ro 675' },
  ],
  maeling: {
    h: 'Hvernig finnst lekandi?', x: 'Það þarf sýni. Margir eru einkennalausir.', b: 'Ro 675',
    lidir: [
      { id: 'pcr', n: 'Erfðaefni í sýni', heil: 'Ekkert erfðaefni úr bakteríunni.', x: 'Prófið er fljótlegt og finnur aðeins fleiri sýkingar en ræktun.', b: 'Ro 675', s: 0.5 },
      { id: 'smasja', n: 'Gröftur í smásjá', heil: 'Engar bakteríur í daufkyrningum.', x: 'Bakteríurnar sjást tvær og tvær saman inni í daufkyrningum. Þær litast bleikar í Gram-litun.', b: 'Ro 675', s: 0.75 },
      { id: 'raekt', n: 'Ræktun', heil: 'Ekkert vex.', x: 'Hún er seinlegri en sýnir hvaða sýklalyf bíta á stofninn.', b: 'Ro 675', s: 0.75 },
    ],
  },
  kedja: ['Bakterían smitast á slímhúð', 'Festiþræðir halda henni fastri', 'Daufkyrningar fylla svæðið', 'Ör myndast ofar í líkamanum'],
  lyf: [],
  inngrip: [
    { id: 'smokkur', n: 'Smokkur', hlekkur: 0, an: 1, med: 0, h: 'Slímhúðirnar snertast ekki', x: 'Hann er hindrun á milli og ver að nokkru leyti gegn kynsjúkdómum. Pillan og lykkjan gera það ekki.', b: '556' },
    { id: 'ceftriaxon', n: 'Ceftríaxón', hlekkur: 1, an: 3, med: 5, h: 'Frumuveggur bakteríunnar gefur sig', x: 'Lyfið er skylt penisillíni og stöðvar smíði veggjarins. Bakterían hefur orðið ónæm fyrir hverjum lyfjaflokknum á eftir öðrum og ónæmi fyrir þessu lyfi er farið að sjást.', b: 'GG 1498–1499; RD 659', r: ['lek_yfir'] },
    { id: 'baedi', n: 'Meðferð beggja', hlekkur: 0, an: 3, med: 5, h: 'Annars smitast fólk aftur', x: 'Bólfélagar fá líka meðferð. Ör sem eru komin ganga ekki til baka.', b: 'GG 1525' },
  ],
  spurn: [
    { q: 'Hvernig kemst bakterían hjá því að skolast út með þvagi?', o: ['Festiþræðir halda henni við þekjuna', 'Hún syndir með svipum á móti', 'Hún myndar stein', 'Hún lokar þvagrásinni'], x: 'Þræðirnir ná taki á þekjufrumum og toga hana að.', b: 'Ro 674; Ja 428' },
    { q: 'Hvað sést í grefti undir smásjá?', o: ['Tvíkokkar inni í daufkyrningum', 'Gormlaga bakteríur', 'Sveppaþræðir', 'Rauð blóðkorn með sníkli'], x: 'Bakteríurnar liggja tvær og tvær saman.', b: 'Ro 675' },
    { q: 'Af hverju er hægt að fá lekanda aftur og aftur?', o: ['Bakterían breytir yfirborði sínu', 'Hún felur sig í heilanum', 'Mótefni myndast aldrei gegn bakteríum', 'Lyfin eyða ónæmiskerfinu'], x: 'Mótefni gegn einni gerð festiþráða passa ekki á þá næstu.', b: 'Ja 561', r: ['lek_yfir'] },
    { q: 'Hvað gerir lekanda erfiðari viðureignar en áður?', o: ['Sýklalyfjaónæmi', 'Hann er orðinn að veiru', 'Hann smitast nú með lofti', 'Þvag er orðið súrara'], x: 'Bakterían er orðin ónæm fyrir mörgum lyfjum sem dugðu áður.', b: 'RD 659', r: ['lek_yfir'] },
  ],
  visb: ['Margar konur finna engin einkenni.', 'Bakteríurnar liggja tvær og tvær saman.', 'Ónæmi fyrir sýklalyfjum er vaxandi vandi.', 'Kynsjúkdómur með grefti úr þvagrás.'],
}
