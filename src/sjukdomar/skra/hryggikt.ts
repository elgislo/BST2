import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#c8b48e', 'Bein'], ['#84a8b4', 'Þófi'], ['#e02c28', 'Bólga'], ['#5a8ae0', 'T-fruma'], ['#d4ae70', 'Nýtt bein']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [0.6, 0.6, 14], a: [0.4, 0, 0] }
export const hryggikt: Sjukdomur = {
  id: 'hryggikt', n: 'Hryggikt', flokkur: 'gigt', lina: 'Bólga í hrygg sem getur látið liðina vaxa saman', litur: '#e08a4a', leit: 'ankylosing spondylitis hryggigt HLA-B27 bakverkur morgunstirðleiki spjaldliður bambushryggur Bechterew axSpA',
  hvar: {
    h: 'Byrjar neðst í bakinu', x: 'Bólgan er mest þar sem bönd festast í bein. Smelltu á stað.', b: 'Ro 786', r: ['hrg_festa', 'hrg_yfir'],
    stadir: [
      { id: 'spjald', n: 'Spjaldliðir', p: [0.4, -0.35, -0.2], hl: 90, sv: 'blettur', d: 9, m: 'Algengasti staðurinn', an: { h: 'Tengja hrygg og mjaðmagrind', x: 'Þessir liðir hreyfast lítið en bera þungann af bolnum.', b: 'Gr 446' }, med: { h: 'Bólga báðum megin', x: 'Verkurinn kemur hægt og situr neðst í bakinu.', b: 'Ro 786', r: ['hrg_yfir'] } },
      { id: 'hryggur', n: 'Hryggur', p: [-0.1, 2.2, -0.4], hl: -90, sv: 'blettur', d: 10, m: 'Stirðnar', med: { h: 'Bein vex á milli liða', x: 'Hjá sumum vaxa hryggjarliðirnir saman með árunum.', r: ['hrg_yfir', 'hrg_bein'] } },
      { id: 'augu', n: 'Augu', p: [0.25, 6.65, 0.85], hl: 90, lif: ['augu'], d: 9, m: 'Lithimnubólga', med: { h: 'Rautt og aumt auga', x: 'Allt að helmingur fær bólgu framarlega í auga, oftast í öðru í einu. Hún þarf skjóta meðferð.', r: ['hrg_yfir'] } },
    ],
  },
  bilun: {
    sena: 'Hryggurinn', horn: HORN, lykill: LYKILL,
    heil: { h: 'Hryggurinn sveigist', x: 'Mjúkir þófar eru á milli liðanna og liðbönd halda þeim saman.', b: '135' },
    sjuk: { h: 'Festurnar bólgna og beinið svarar', x: 'Fyrst er bólga í horni hryggjarliðsins. Síðar vex nýtt bein meðfram liðbandinu.', b: 'Ro 786', r: ['hrg_festa', 'hrg_bein'] },
  },
  framvinda: {
    sena: 'Hryggurinn', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Mjúkur hryggur', x: 'Flestir með genið HLA-B27 fá aldrei sjúkdóminn. Um 1 til 5 af hverjum 100 fá hann.', r: ['hrg_yfir'] },
      { n: 'Byrjun', h: 'Spjaldliðir bólgna', x: 'Verkurinn kemur hægt, oftast fyrir 45 ára aldur. Sex til átta ár geta liðið þar til greining fæst.', r: ['hrg_jama'] },
      { n: 'Bólga', h: 'Bólgan er í festunum', x: 'T-frumur og aðrar ónæmisfrumur losa TNF og IL-17 þar sem liðböndin festast í bein.', r: ['hrg_festa', 'hrg_bein'] },
      { n: 'Nýtt bein', h: 'Broddar vaxa', x: 'Þar sem bólgan var kemur fyrst fita í merginn og svo nýtt bein. Nær þriðjungur fær aldrei slíkar breytingar.', r: ['hrg_bein'] },
      { n: 'Samvöxtur', h: 'Hryggur eins og bambus', x: 'Liðirnir eru orðnir að einni súlu. Hún er stíf en beinið sjálft er þynnra og brotnar frekar.', r: ['hrg_yfir', 'hrg_bein'] },
    ],
    smatt: 'Bakverkur er mjög algengur og oftast ekki hryggikt. Verkur sem lagast við hreyfingu en ekki við hvíld og stendur yfir í meira en þrjá mánuði er ástæða til að leita læknis.',
  },
  einkenni: [
    { id: 'verkur', n: 'Bakverkur sem lagast við hreyfingu', p: [0.1, 0.2, 0.6], x: 'Hvíld hjálpar ekki.', kedja: ['Taugar í bólgna vefnum senda verkjaboð.', 'Festur og spjaldliðir eru bólgin.', 'Ónæmiskerfið heldur bólgunni við.'], b: 'Ro 786', r: ['hrg_jama', 'hrg_yfir'] },
    { id: 'stirdur', n: 'Stirðleiki á morgnana', p: [0.1, 1.6, 0.8], x: 'Bakið er lengi að liðkast.', kedja: ['Hryggurinn hreyfist illa.', 'Bólga er í festum og liðum.'], r: ['hrg_jama'] },
    { id: 'ondun', n: 'Brjóstkassinn þenst minna', p: [0.1, 3.9, 0.95], x: 'Hann þenst minna en hjá jafnöldrum þegar andað er inn.', kedja: ['Rifin lyftast minna við innöndun.', 'Liðirnir á milli rifja og hryggjar stirðna.', 'Bólgan er komin í brjósthrygg.'], r: ['hrg_yfir'] },
    { id: 'auga', n: 'Rautt og aumt auga', p: [0.25, 6.65, 0.85], x: 'Algengasta einkennið utan liðanna.', kedja: ['Bólga er framarlega í auganu.', 'Sama ónæmissvar er þar á ferð.'], r: ['hrg_yfir'] },
  ],
  maeling: {
    h: 'Hvernig greinist hún?', x: 'Ekkert eitt próf sker úr. Sagan, blóðprufa og myndir eru lagðar saman.', r: ['hrg_jama'],
    lidir: [
      { id: 'mri', n: 'Segulómun', heil: 'Engin bólga í spjaldliðum.', x: 'Hún sýnir bólguna, oft áður en nokkuð sést á röntgenmynd.', r: ['hrg_yfir', 'hrg_jama'], s: 0.25 },
      { id: 'rontgen', n: 'Röntgenmynd', heil: 'Skýr liðbil.', x: 'Hún sýnir skemmdir í spjaldliðum og nýtt bein við hrygginn. Fyrstu árin getur hún verið eðlileg.', r: ['hrg_yfir'], s: 0.75 },
      { id: 'b27', n: 'HLA-B27', heil: 'Innan við 10 af 100 bera það.', x: 'Allt að 90 af 100 með hryggikt bera genið. Flestir sem bera það fá þó aldrei sjúkdóminn.', b: 'Ro 123; Ja 676', r: ['hrg_yfir'], s: 0.5 },
      { id: 'crp', n: 'CRP í blóði', heil: 'Lágt gildi.', x: 'Bólguefni sem er oft hækkað. Það getur líka verið eðlilegt þótt bólga sé í hryggnum.', r: ['hrg_jama'], s: 0.5 },
    ],
  },
  kedja: ['Erfðir og ytri þættir ræsa ónæmiskerfið', 'TNF og IL-17 halda bólgunni við', 'Festur og liðir bólgna', 'Nýtt bein stífnar hrygginn'],
  lyf: [{ id: 'ibufen', skref: 'Ensímið', hlekkur: 2 }, { id: 'adalimumab', skref: 'TNF', hlekkur: 1 }, { id: 'tofasitinib', skref: 'Boðið', hlekkur: 1 }],
  inngrip: [
    { id: 'hreyfing', n: 'Hreyfing og sjúkraþjálfun', hlekkur: 3, an: 3, med: 6, h: 'Hryggurinn heldur liðleika', x: 'Þjálfun er grunnur meðferðarinnar ásamt bólgueyðandi lyfjum. Verkur og stirðleiki lagast oft við hreyfingu.', r: ['hrg_jama'] },
    { id: 'tnf', n: 'Mótefni gegn TNF', hlekkur: 1, an: 2, med: 5, h: 'Boðefnið er bundið', x: 'Um 6 af hverjum 10 löguðust greinilega í rannsóknum. Með lyfleysu voru það 2 til 4 af 10.', b: 'Ja 711', r: ['hrg_jama', 'hrg_medf'] },
  ],
  spurn: [
    { q: 'Hvernig er bakverkur í hryggikt?', o: ['Lagast við hreyfingu', 'Lagast við hvíld', 'Kemur aðeins eftir mat', 'Kemur snögglega eftir högg'], x: 'Hvíld linar hann ekki.', r: ['hrg_jama', 'hrg_yfir'] },
    { q: 'Hvar byrjar bólgan?', o: ['Þar sem bönd og sinar festast í bein', 'Í vöðvum', 'Í mænunni', 'Í húðinni'], x: 'Festurnar eru aðalstaðurinn. Í liðagigt er það liðhimnan.', b: 'Ro 786', r: ['hrg_festa'] },
    { q: 'Hvað segir HLA-B27 eitt og sér?', o: ['Meiri líkur en enga vissu', 'Sjúkdómurinn er öruggur', 'Sjúkdómurinn er útilokaður', 'Hryggurinn er samvaxinn'], x: 'Aðeins 1 til 5 af 100 með genið veikjast.', r: ['hrg_yfir'] },
    { q: 'Hvað er bambushryggur?', o: ['Hryggjarliðir sem hafa vaxið saman', 'Mjög sveigjanlegur hryggur', 'Hryggur án þófa', 'Brotinn hryggur'], x: 'Beinbrýr liggja yfir þófana á röntgenmynd.', r: ['hrg_yfir'] },
  ],
  visb: ['Ungt fólk er lengi stirt á morgnana.', 'Bakið er betra eftir göngutúr en verra eftir hvíld.', 'Augað verður stundum rautt og aumt.', 'Hryggjarliðirnir geta vaxið saman.'],
}
