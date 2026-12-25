import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#3fd8b4', 'Gormbaktería'], ['#9a9ad8', 'Plasmafruma'], ['#f0c868', 'Mótefni'], ['#c8262c', 'Rautt blóðkorn'], ['#eca49c', 'Æðaþel']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [0.6, 0.6, 14], a: [0.4, 0, 0] }
export const sarasott: Sjukdomur = {
  id: 'sarasott', n: 'Sárasótt', flokkur: 'syking', iBlodi: true, lina: 'Bakterían hverfur sjónum en er enn í líkamanum', litur: '#3fa890', leit: 'syphilis sýfilis Treponema pallidum kynsjúkdómur kynsjúkdómar sár útbrot lófar penisillín meðganga ósæð taugasárasótt',
  hvar: {
    h: 'Byrjar á einum stað og fer svo víða', x: 'Bakterían lifir aðeins í fólki. Hún berst út með sogæðum og blóði áður en fyrsta sárið sést. Smelltu á stað.', b: 'Ro 671–672',
    stadir: [
      { id: 'sar', n: 'Smitstaður', p: [0, -0.95, 0.75], hl: -90, sv: 'blettur', d: 8, m: 'Sár án sársauka', an: { h: 'Heil húð stöðvar hana', x: 'Bakterían þarf örlitla rifu í húð eða slímhúð.', b: 'Ro 671' }, med: { h: 'Kemur eftir um þrjár vikur', x: 'Sárið er stinnt og oftast á kynfærum. Það getur líka verið í leggöngum eða á leghálsi og sést þá ekki.', b: 'Ro 672' } },
      { id: 'hud', n: 'Húð', p: [-1.75, 4.3, 0.2], hl: -90, sv: 'blettur', d: 10, m: 'Útbrot', med: { h: 'Oft líka í lófum og á iljum', x: 'Útbrotin klæja sjaldan og hverfa án meðferðar. Sýkingin fer ekki með þeim.', b: 'Ro 672; 561', r: ['sar_yfir'] } },
      { id: 'osaed', n: 'Ósæð', p: [0.15, 4.55, 0.45], hl: 90, sv: 'aedar', d: 9, m: 'Ósæðargúlpur', an: { h: 'Fær blóð úr eigin smáæðum', x: 'Fínar æðar í veggnum næra vöðvann í honum.', b: 'Ro 345' }, med: { h: 'Algengasta síðbúna skemmdin', x: 'Bólga lokar smáæðunum í veggnum. Hann veikist og víkkar.', b: 'Ro 346, 673' } },
      { id: 'heili', n: 'Heili og mæna', p: [0.4, 7.2, 0.4], hl: 90, lif: ['heili'], m: 'Taugasárasótt', med: { h: 'Getur orðið snemma eða seint', x: 'Bakterían getur valdið heilahimnubólgu, heilabilun og skemmdum á skynbrautum í mænu.', b: 'Ro 826', r: ['sar_yfir'] } },
    ],
  },
  bilun: {
    sena: 'Gormurinn', horn: HORN, lykill: LYKILL,
    heil: { h: 'Húð og æð í hvíld', x: 'Neðst er smáæð skorin opin. Gínan sýnir hvað sést utan á líkamanum.', b: '324' },
    sjuk: { h: 'Bakteríur um allan vefinn', x: 'Þær smjúga milli frumna í æðaveggnum. Ónæmissvarið virðist valda skemmdunum en ekki bakterían sjálf.', b: 'Ro 672', r: ['sar_yfir'] },
  },
  framvinda: {
    sena: 'Gormurinn', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Húðin er heil', x: 'Engin leið er inn fyrir bakteríuna.', b: 'Ro 671' },
      { n: 'Fyrsta stig', h: 'Eitt sár sem finnst ekki til í', x: 'Það er fullt af bakteríum og mjög smitandi. Það grær sjálft á 4 til 6 vikum.', b: 'Ro 672' },
      { n: 'Annað stig', h: 'Útbrot um líkamann', x: 'Þau koma hjá um fjórðungi þeirra sem fá ekki meðferð. Eitlar stækka og hiti getur fylgt.', b: 'Ro 672–673; 561' },
      { n: 'Dulið', h: 'Allt lítur vel út', x: 'Fá prótein eru á yfirborði bakteríunnar og hún breytir einu þeirra í sífellu. Mótefni ná þá illa taki.', b: 'Ro 672', r: ['sar_yfir'] },
      { n: 'Þriðja stig', h: 'Æðar þrengjast og vefir skemmast', x: 'Það gerist hjá um þriðjungi þeirra sem fá ekki meðferð, oft 5 til 20 árum síðar.', b: 'Ro 672–673' },
    ],
    smatt: 'Þriðja stig er orðið sjaldgæft þar sem penisillín er notað. Tíminn milli stiga er mjög misjafn.',
  },
  einkenni: [
    { id: 'sar', n: 'Sár á kynfærum', p: [0, -0.95, 0.8], x: 'Það er stinnt viðkomu og án sársauka. Þess vegna fer það oft fram hjá fólki.', kedja: ['Yfirborðið brotnar niður.', 'Ónæmisfrumur safnast í vefinn undir.', 'Bakterían fór inn um rifu í húð.'], b: 'Ro 672–673' },
    { id: 'utbrot', n: 'Útbrot í lófum', p: [2.35, -0.6, 0.35], x: 'Fá útbrot leggjast á lófa og iljar. Það er sterk vísbending.', kedja: ['Bakteríur setjast í húðina.', 'Þær bárust þangað með blóði.', 'Sýkingin var ekki meðhöndluð.'], b: 'Ro 672', r: ['sar_yfir'] },
    { id: 'eitlar', n: 'Stækkaðir eitlar', p: [0.5, 5.3, 0.45], x: 'Helst á hálsi og í nára.', kedja: ['B-frumur fjölga sér í eitlunum.', 'Líkaminn býr til mótefni.', 'Bakteríur berast með sogæðum.'], b: 'Ro 673' },
    { id: 'maedi', n: 'Mæði áratugum síðar', p: [0.2, 3.95, 0.8], x: 'Hjartað ræður þá ekki við álagið.', kedja: ['Blóð lekur aftur í hjartað.', 'Ósæðin víkkar og lokan nær ekki saman.', 'Smáæðar í vegg ósæðar lokuðust.'], b: 'Ro 346' },
  ],
  maeling: {
    h: 'Hvernig finnst sárasótt?', x: 'Blóðprufa er aðalaðferðin. Fyrstu vikurnar getur hún samt verið neikvæð.', b: 'Ro 674',
    lidir: [
      { id: 'smasja', n: 'Sýni úr sári', heil: 'Engar bakteríur.', x: 'Bakterían er svo mjó að hún sést ekki í venjulegri smásjá. Í dökku sviði lýsir hún og iðar.', b: 'Ro 674', r: ['sar_yfir'], s: 0.25 },
      { id: 'vdrl', n: 'Mótefni gegn fituefni', heil: 'Neikvætt.', x: 'Prófin heita VDRL og RPR og verða jákvæð eftir 4 til 6 vikur. Allt að 15% jákvæðra VDRL-svara eiga sér aðra skýringu.', b: 'Ro 674', s: 0.5 },
      { id: 'sertaek', n: 'Mótefni gegn bakteríunni', heil: 'Neikvætt.', x: 'Þau eru yfirleitt jákvæð alla ævi, líka eftir að meðferð tekst.', b: 'Ro 674', s: 0.75 },
    ],
  },
  kedja: ['Baktería kemst inn um rifu', 'Hún berst um líkamann með blóði', 'Ónæmissvar þrengir smáæðar', 'Skemmdir í ósæð og heila'],
  lyf: [],
  inngrip: [
    { id: 'smokkur', n: 'Smokkur', hlekkur: 0, an: 1, med: 0, h: 'Minni hætta á smiti', x: 'Hann ver aðeins svæðið sem hann hylur. Sár utan við hann getur enn smitað.', b: '556; Ro 671', r: ['sar_yfir'] },
    { id: 'penisillin', n: 'Penisillín', hlekkur: 1, an: 2, med: 5, h: 'Bakterían getur ekki lokað veggnum', x: 'Penisillín stöðvar smíði frumuveggjarins. Margir fá hita og hroll fyrstu klukkustundirnar þegar bakteríurnar rofna.', b: 'GG 1485; RD 664–665' },
    { id: 'skimun', n: 'Skimun á meðgöngu', hlekkur: 1, an: 2, med: 5, h: 'Meðferð móður ver fóstrið', x: 'Bakterían kemst í gegnum fylgju. Án meðferðar getur allt að 40% sýktra fóstra dáið.', b: 'Ro 673', r: ['sar_jama'] },
  ],
  spurn: [
    { q: 'Hvað einkennir sárið á fyrsta stigi?', o: ['Það er sársaukalaust og grær sjálft', 'Það er mjög sárt og stækkar stöðugt', 'Það er alltaf í andliti', 'Það kemur strax eftir smit'], x: 'Þess vegna tekur fólk oft ekki eftir því.', b: 'Ro 672–673' },
    { q: 'Sárið er gróið. Hvað segir það um sýkinguna?', o: ['Hún getur enn verið til staðar', 'Hún er örugglega læknuð', 'Hún er orðin að veiru', 'Viðkomandi er ónæmur ævilangt'], x: 'Bakteríurnar eru þá þegar farnar um líkamann.', b: 'Ro 672' },
    { q: 'Hvaða frumur eru áberandi í kringum æðarnar?', o: ['Plasmafrumur', 'Fitufrumur', 'Rauð blóðkorn', 'Beinfrumur'], x: 'Þær búa til mótefni en ná samt ekki að uppræta bakteríuna.', b: 'Ro 672' },
    { q: 'Hvaða æð skemmist oftast á þriðja stigi?', o: ['Ósæðin', 'Portæðin', 'Lungnabláæð', 'Bláæð í fæti'], x: 'Yfir 80% tilfella á þriðja stigi eru í hjarta og æðum.', b: 'Ro 673' },
  ],
  visb: ['Hún hélt að þetta væri liðið hjá.', 'Fyrir nokkrum vikum var hún með sár sem hún fann ekki til í.', 'Nú er hún með útbrot, líka í lófunum.', 'Gormlaga bakteríur sjást í dökksviðssmásjá.'],
}
