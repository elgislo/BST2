import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#f0a890', 'Húðfruma'], ['#f4ece0', 'Hreistur'], ['#a878e8', 'T-fruma'], ['#ffb84a', 'Bólguboð'], ['#d02a32', 'Blóð']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [1, 1.4, 14], a: [0.4, 0, 0] }
export const sori: Sjukdomur = {
  id: 'sori', n: 'Sóri', flokkur: 'onaemi', lina: 'Húðin endurnýjar sig of hratt', litur: '#f0a890', leit: 'psoriasis psóríasis húð hreistur útbrot exem',
  hvar: {
    h: 'Afmarkaðir rauðir blettir', x: 'Sóri er langvinn bólga í húð. Hann er ekki smitandi. Smelltu á stað.', b: 'Ro 854; Ja 660',
    stadir: [
      { id: 'olnbogi', n: 'Olnbogi', p: [2.25, 1.2, 0.3], hl: 80, sv: 'blettur', d: 11, m: 'Blettur með hreistri', an: { h: 'Húðin endurnýjast hægt', x: 'Frumur skipta sér neðst í húðinni, færast upp og flagna af.', b: '95, 96' }, med: { h: 'Hvítt hreistur á rauðri húð', x: 'Olnbogar, hné, hársvörður og mjóbak verða oftast fyrir þessu.', b: 'Ro 854; 109' } },
      { id: 'hne', n: 'Hné', p: [0.82, -4.5, 0.3], hl: 80, sv: 'blettur', d: 11, m: 'Þykk húð', med: { h: 'Húðin þykknar', x: 'Áverki á húð getur kveikt nýjan blett hjá þeim sem hafa sóra.', b: 'Ro 854' } },
      { id: 'neglur', n: 'Neglur', p: [2.95, -1.75, 0.45], hl: 80, sv: 'blettur', d: 9, m: 'Breyttar neglur', med: { h: 'Hjá um 40%', x: 'Neglur á fingrum og tám geta breyst.', b: 'Ro 854', r: ['augustin10'] } },
      { id: 'lidir', n: 'Liðir', p: [-2.88, -1.35, 0.45], hl: -80, sv: 'blettur', d: 9, m: 'Liðbólga', med: { h: 'Hjá um 20%', x: 'Sumir fá líka bólgu í liði. Hún getur orðið slæm.', b: 'Ro 854', r: ['alinaghi19'] } },
    ],
  },
  bilun: {
    sena: 'Blettur', horn: HORN, lykill: LYKILL,
    heil: { h: 'Hæg og jöfn endurnýjun', x: 'Frumurnar þroskast á leiðinni upp og mynda þétta vörn yst.', b: '95, 96' },
    sjuk: { h: 'T-frumur reka húðina áfram', x: 'Boðefni þeirra láta húðfrumur skipta sér hraðar. Þær ná ekki að þroskast og hlaðast upp sem hreistur.', b: 'Ro 854; 109' },
  },
  framvinda: {
    sena: 'Blettur', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Þunn yfirhúð', x: 'Örfáar ónæmisfrumur eru á verði.', b: '95' },
      { n: 'Kveikja', h: 'T-frumur safnast að', x: 'Erfðir og umhverfi leggjast á eitt. Ekki er vitað hvað í húðinni frumurnar bregðast við.', b: 'Ro 854; Ja 660' },
      { n: 'Boðin', h: 'Bólguboð streyma', x: 'TNF, IL-17 og fleiri boðefni kalla á meiri bólgu og hraðari frumuskiptingu.', b: 'Ro 854; Ja 659, 673' },
      { n: 'Bletturinn', h: 'Þykk húð og víðar æðar', x: 'Yfirhúðin teygir sig niður eins og fingur. Æðarnar víkka og ná næstum upp að yfirborðinu.', b: 'Ro 854' },
      { n: 'Langvinnt', h: 'Kemur og fer', x: 'Oftast eru blettirnir fáir. Hjá sumum verða þeir útbreiddir og bólgan nær til fleiri líffæra.', b: 'Ro 854, 855' },
    ],
    smatt: 'Bletturinn er stækkaður og hraði frumnanna er aukinn svo munurinn sjáist.',
  },
  einkenni: [
    { id: 'hreistur', n: 'Silfurhvítt hreistur', p: [2.25, 1.2, 0.3], x: 'Hreistrið er laust og flagnar auðveldlega.', kedja: ['Óþroskaðar frumur hlaðast upp yst.', 'Húðfrumur skipta sér of hratt.', 'T-frumur losa boðefni sem örva þær.'], b: 'Ro 854; 109' },
    { id: 'rodi', n: 'Rauður blettur', p: [0.82, -4.5, 0.3], x: 'Skörp mörk eru á milli blettsins og heilu húðarinnar.', kedja: ['Æðarnar í leðurhúðinni eru víðar og hlykkjóttar.', 'Bólguboð víkka þær.'], b: 'Ro 854' },
    { id: 'blaedir', n: 'Litlir blóðdropar', p: [-2.25, 1.2, 0.3], x: 'Þeir koma ef hreistrið er rifið af.', kedja: ['Yfirhúðin er mjög þunn yfir æðatotunum.', 'Víðar æðar liggja rétt undir yfirborðinu.'], b: 'Ro 854' },
    { id: 'lidir', n: 'Aumir liðir', p: [-2.88, -1.35, 0.45], x: 'Sumir fá liðbólgu með sóranum.', kedja: ['Sama ónæmisviðbragð er í liðunum.', 'T-frumur og TNF halda bólgunni gangandi.'], b: 'Ro 854' },
  ],
  maeling: {
    h: 'Húðin sjálf svarar', x: 'Engin blóðprufa sker úr. Oftast nægir að skoða húðina en sýni getur staðfest.', b: 'Ro 854, 855',
    lidir: [
      { id: 'skodun', n: 'Skoðun', heil: 'Slétt húð með jafnan lit.', x: 'Afmarkaður bleikur eða rauður blettur með lausu hvítu hreistri.', b: 'Ro 854', s: 0.75 },
      { id: 'syni', n: 'Húðsýni', heil: 'Þunn yfirhúð og kjarnalausar frumur yst.', x: 'Yfirhúðin er þykk og teygir sig jafnt niður. Kjarnar sjást enn í ysta laginu.', b: 'Ro 854, 855', s: 0.75 },
      { id: 'sveppur', n: 'Er þetta sveppur?', heil: 'Engir sveppaþræðir.', x: 'Sveppasýking í húð getur litið eins út í smásjá. Sérstök litun sker úr.', b: 'Ro 854', s: 0.5 },
    ],
  },
  kedja: ['T-frumur safnast í húðina', 'TNF og fleiri boðefni magna bólguna', 'Húðfrumur skipta sér of hratt', 'Hreistur hleðst upp'],
  lyf: [{ id: 'metotrexat', skref: 'Adenósín', hlekkur: 0 }, { id: 'adalimumab', skref: 'TNF', hlekkur: 1 }],
  spurn: [
    { q: 'Hvaða frumur reka bólguna í sóra áfram?', o: ['T-frumur', 'Rauð blóðkorn', 'Fitufrumur', 'Bakteríur'], x: 'Boðefni þeirra örva húðfrumurnar.', b: 'Ro 854; Ja 713' },
    { q: 'Hvers vegna myndast hreistur?', o: ['Húðfrumur skipta sér of hratt og þroskast ekki', 'Húðin þornar í sól', 'Sveppur vex á húðinni', 'Fita harðnar'], x: 'Óþroskaðar frumur hlaðast upp yst.', b: 'Ro 854; 109' },
    { q: 'Hvers vegna blæðir þegar hreistur er rifið af?', o: ['Víðar æðar ná næstum upp að yfirborðinu', 'Blóðið storknar ekki', 'Æxli er undir', 'Blóðþrýstingur er hár'], x: 'Yfirhúðin er líka mjög þunn yfir æðatotunum.', b: 'Ro 854' },
    { q: 'Hvar eru blettirnir oftast?', o: ['Á olnbogum, hnjám og hársverði', 'Á augnlokum', 'Í lófum eingöngu', 'Á tungu'], x: 'Mjóbakið er líka algengur staður.', b: 'Ro 854; 109' },
  ],
  visb: ['Manneskja er með bletti á olnbogum sem koma og fara.', 'Litlir blóðdropar koma þegar hún klórar.', 'Hreistrið er silfurhvítt.', 'T-frumur láta húðfrumur skipta sér of hratt.'],
}
