import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#4cb0b8', 'Kjarni þófans'], ['#8fd8ff', 'Taugaboð'], ['#ff5a3a', 'Verkjaboð'], ['#ffa04a', 'Bólguefni']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [0.6, 0.6, 14], a: [0.4, 0, 0] }
export const brjosklos: Sjukdomur = {
  id: 'brjosklos', n: 'Brjósklos', flokkur: 'gigt', lina: 'Hryggþófi rifnar og þrýstir á taug', litur: '#7cc8cc', leit: 'herniated disc prolapse sciatica þursabit settaugarbólga bakverkur mjóbak hryggþófi taugarót lendar',
  hvar: {
    h: 'Neðst í bakinu', x: 'Þar er mest álag og mest hreyfing. Taugin sem klemmist liggur samt alla leið niður í fót. Smelltu á stað.', b: '152; Gr 79',
    stadir: [
      { id: 'bak', n: 'Lendahryggur', p: [0.02, 1.1, -0.3], hl: 100, sv: 'blettur', m: 'Þófinn rifnar', an: { h: 'Púði á milli liða', x: 'Þófinn er með mjúkan kjarna og sterka trefjahringi utan um. Kjarninn tekur við þrýstingi.', b: 'Gr 78' }, med: { h: 'Kjarninn þrýstist út', x: 'Rifa kemur í hringina. Kjarninn mjakast í gegn og lendir á taugarót.', b: 'Gr 79; 152' } },
      { id: 'fotur', n: 'Fótur', p: [0.95, -2.6, -0.1], hl: 90, sv: 'blettur', m: 'Verkurinn leiðir hingað', an: { h: 'Settaugin nær niður í tær', x: 'Hún er gerð úr taugarótum frá neðsta hluta hryggjarins.', b: 'Gr 118' }, med: { h: 'Fóturinn er heill', x: 'Heilinn heldur að verkurinn komi úr rassi og fótlegg. Taugin er klemmd miklu ofar.', b: 'Gr 118' } },
    ],
  },
  bilun: {
    sena: 'Thofinn', horn: HORN, lykill: LYKILL,
    heil: { h: 'Hringirnir halda kjarnanum inni', x: 'Horft er ofan á þófa í mjóbaki. Kjarninn þrýstir jafnt út á við og hringirnir halda á móti.', b: 'Gr 78' },
    sjuk: { h: 'Kjarninn er kominn út um rifu', x: 'Hann þrýstir á taugarótina og ertir hana. Hvort tveggja veldur verk.', b: 'Gr 79', r: ['disk_alj', 'disk_dju'] },
  },
  framvinda: {
    sena: 'Thofinn', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Mjúkur kjarni í sterkum hring', x: 'Þófinn gefur eftir þegar við beygjum okkur og réttir aftur úr sér.', b: 'Gr 78' },
      { n: 'Slit', h: 'Sprungur myndast', x: 'Trefjahringirnir veikjast með árunum og undan álagi. Þetta finnst oft ekkert.', b: '152; Gr 78' },
      { n: 'Útbungun', h: 'Hringirnir gefa eftir', x: 'Kjarninn ýtir á veikasta staðinn. Hann er oftast aftast til hliðar, rétt við taugarótina.', b: 'Gr 79' },
      { n: 'Brjósklos', h: 'Kjarninn sleppur út', x: 'Bólguefni losna í kringum hann. Sumir eru með klemmda rót á mynd en finna ekkert, svo þrýstingur skýrir ekki allt.', b: 'Gr 79', r: ['disk_dju', 'disk_alj'] },
      { n: 'Bati', h: 'Bitinn minnkar', x: 'Hann skreppur oft saman af sjálfu sér. Mesti verkurinn líður yfirleitt hjá á nokkrum vikum.', b: 'Gr 84', r: ['disk_alj'] },
    ],
    smatt: 'Rifan sjálf grær illa en það er bitinn á tauginni sem skiptir mestu fyrir verkinn í fætinum.',
  },
  einkenni: [
    { id: 'leidni', n: 'Verkur niður í fót', p: [0.95, -1.7, -0.1], x: 'Hann er oft verri en verkurinn í bakinu. Þetta er kallað þjótak (sciatica).', kedja: ['Heilinn staðsetur verkinn í fætinum.', 'Boðin koma úr taug sem liggur þangað.', 'Rótin er klemmd og bólgin.'], b: 'Gr 118; Gr 79', r: ['disk_alj'] },
    { id: 'bak', n: 'Bakverkur', p: [0.02, 1.1, -0.3], x: 'Bakverkur er mjög algengur og oftast er orsökin önnur en brjósklos.', kedja: ['Verkjataugar í kringum þófann kvikna.', 'Trefjahringirnir hafa rifnað.'], b: 'Gr 79, 118' },
    { id: 'dofi', n: 'Dofi og náladofi', p: [0.95, -4.9, 0.25], x: 'Hann er á afmörkuðu svæði. Svæðið segir til um hvaða rót er klemmd.', kedja: ['Minni snertiboð komast til mænunnar.', 'Hver rót sér um sitt húðsvæði.', 'Ein rót er klemmd.'], b: 'Gr 37, 79' },
    { id: 'mattur', n: 'Máttleysi', p: [0.95, -4.5, 0.2], x: 'Til dæmis erfitt að lyfta stóru tánni eða standa á tám. Skyndilegt máttleysi eða truflun á þvaglátum þarf að skoða strax.', kedja: ['Vöðvinn fær of fá boð.', 'Hreyfitaugar í rótinni eru klemmdar.'], b: 'Gr 37, 84' },
  ],
  maeling: {
    h: 'Hvernig finnst þetta?', x: 'Sagan og skoðun á fótum segja mest.', b: 'Gr 37, 84',
    lidir: [
      { id: 'skodun', n: 'Kraftur og skyn', heil: 'Eins í báðum fótum.', x: 'Dofi eða máttleysi á svæði einnar rótar.', b: 'Gr 37', s: 1 },
      { id: 'mynd', n: 'Segulómmynd', heil: 'Þófinn endar við brún liðbolsins.', x: 'Biti úr þófanum sést við taugarótina. Margir án verkja eru líka með brjósklos á mynd.', b: 'Gr 79, 84', r: ['disk_dju'], s: 1 },
    ],
  },
  kedja: ['Trefjahringirnir slitna', 'Kjarninn þrýstist út', 'Taugarótin klemmist og bólgnar', 'Verkur niður í fót'],
  lyf: [],
  inngrip: [
    { id: 'timi', n: 'Tíminn', hlekkur: 1, an: 3, med: 4, h: 'Líkaminn fjarlægir bitann', x: 'Átfrumur ráðast á kjarnann þegar hann er kominn út. Bitinn minnkar og rótin fær pláss. Þetta gerist hjá mörgum án aðgerðar.', b: 'Gr 84', r: ['disk_alj', 'disk_dju'] },
    { id: 'adgerd', n: 'Aðgerð', hlekkur: 1, an: 3, med: 5, h: 'Bitinn er tekinn', x: 'Skurðlæknir fer inn aftan frá, færir taugina varlega til hliðar og tekur bitann. Eftir eitt til tvö ár er líðanin svipuð hvort sem farið var í aðgerð eða ekki.', b: 'Gr 84', r: ['disk_alj'] },
  ],
  spurn: [
    { q: 'Hvað þrýstist út í brjósklosi?', o: ['Mjúki kjarninn í hryggþófanum', 'Mergur úr hryggjarlið', 'Mænuvökvi', 'Vöðvi í bakinu'], x: 'Hann fer út um rifu í trefjahringjunum.', b: 'Gr 79' },
    { q: 'Af hverju er verkur í fætinum þegar skemmdin er í bakinu?', o: ['Taugarótin liggur niður í fót', 'Fóturinn fær ekkert blóð', 'Bitinn færist niður í fót', 'Vöðvinn í fætinum rifnar'], x: 'Heilinn staðsetur boðin þar sem taugin byrjar.', b: 'Gr 118' },
    { q: 'Hvar í hryggnum er brjósklos algengast?', o: ['Í lendahrygg', 'Í brjósthrygg', 'Í spjaldbeini', 'Í rófubeini'], x: 'Lendahryggurinn ber mest og beygist mest.', b: '152' },
    { q: 'Hvað verður oftast um bitann með tímanum?', o: ['Hann minnkar', 'Hann breytist í bein', 'Hann vex áfram', 'Hann fer upp í heila'], x: 'Átfrumur eiga þátt í því.', b: 'Gr 84', r: ['disk_alj', 'disk_dju'] },
  ],
  visb: ['Fertug manneskja lyfti þungum kassa og fékk hnykk í bakið.', 'Nú leiðir verk niður aftanverðan fótlegg.', 'Stóra táin er dofin.', 'Það er verra að sitja en að ganga.'],
}
