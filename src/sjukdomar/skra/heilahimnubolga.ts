import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#e08a3a', 'Baktería'], ['#c0b0d8', 'Daufkyrningur'], ['#b8b054', 'Gröftur'], ['#4ae08a', 'Sýklalyf'], ['#4a9aff', 'Dexametasón'], ['#5ab8f0', 'Mótefni']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [0.6, 0.6, 14], a: [0.4, 0, 0] }
export const heilahimnubolga: Sjukdomur = {
  id: 'heilahimnubolga', n: 'Heilahimnubólga', flokkur: 'syking', lina: 'Sýking í vökvanum umhverfis heilann', litur: '#e0a04a', leit: 'meningitis meningókokkar pneumókokkar mengisbólga hnakkastífni mænustunga blóðsýking bólusetning ljósfælni húðblæðingar',
  hvar: {
    h: 'Í himnunum utan um heila og mænu', x: 'Bakteríur eða veirur komast í vökvann á milli himnanna. Þegar bakteríur eru á ferð er það lífshættulegt. Smelltu á stað.', b: 'Ro 825', r: ['men_kle'],
    stadir: [
      { id: 'heili', n: 'Heilahimnur', p: [0.4, 7.35, 0.4], hl: 90, lif: ['heili'], m: 'Bólga og gröftur', an: { h: 'Þrjár himnur verja heilann', x: 'Heila- og mænuvökvi rennur á milli tveggja þeirra innstu.', b: '239, 245' }, med: { h: 'Vökvinn fyllist af frumum', x: 'Þar eru fáar varnir fyrir og bakteríurnar fjölga sér hratt.', b: 'Ro 825', r: ['men_hof'] } },
      { id: 'hnakki', n: 'Hnakki', p: [0.05, 5.7, -0.45], hl: -90, sv: 'blettur', d: 8, m: 'Stífur', med: { h: 'Sárt að beygja höfuðið fram', x: 'Þá togar í bólgnar himnurnar og vöðvarnir spennast á móti.', b: 'Ro 825', r: ['men_kle'] } },
      { id: 'maena', n: 'Mænugöng', p: [0.02, 1.25, -0.3], hl: 90, sv: 'blettur', d: 8, m: 'Hér er sýnið tekið', med: { h: 'Sami vökvi umlykur mænuna', x: 'Sýni er tekið neðan við mænuna, þar sem nálin skaðar hana ekki.', b: '239' } },
    ],
  },
  bilun: {
    sena: 'Himnur', horn: HORN, lykill: LYKILL,
    heil: { h: 'Tær vökvi og þéttar æðar', x: 'Blóð-heilaþröskuldurinn heldur bakteríum og flestum frumum úti.', b: '239, 245' },
    sjuk: { h: 'Bólgan fyllir rýmið', x: 'Daufkyrningar streyma úr æðunum. Efnin sem þeir losa opna þröskuldinn enn meira.', b: 'Ro 825', r: ['men_hof'] },
  },
  framvinda: {
    sena: 'Himnur', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Vökvinn er tær', x: 'Hann verndar heilann og endurnýjast stöðugt.', b: '245' },
      { n: 'Í blóðinu', h: 'Bakterían kemst í blóðrásina', x: 'Fólk getur borið hana í kokinu án þess að veikjast. Í blóðinu ver hjúpur hana fyrir átfrumum.', b: 'Ro 323', r: ['men_kle'] },
      { n: 'Yfir þröskuldinn', h: 'Hún festist við æðavegginn og fer í gegn', x: 'Í vökvanum mætir henni lítil mótstaða og hún fjölgar sér.', r: ['men_hof'] },
      { n: 'Bólga', h: 'Gröftur umlykur heilann', x: 'Daufkyrningar safnast saman. Hiti, höfuðverkur, hnakkastífni og ljósfælni koma oft á stuttum tíma.', b: 'Ro 825', r: ['men_kle'] },
      { n: 'Þrýstingur', h: 'Heilinn bólgnar', x: 'Vökvinn rennur illa burt og þrýstingur vex. Meðvitund skerðist og heyrn getur tapast.', b: 'Gu 748', r: ['men_kle', 'men_hof'] },
    ],
    smatt: 'Hiti með hnakkastífni, ruglingi, sljóleika eða nýjum húðblæðingum er neyðartilvik og þá er hringt í 112. Heilahimnubólga af völdum veira er oftast vægari og gengur yfir.',
  },
  einkenni: [
    { id: 'hofud', n: 'Mikill höfuðverkur', p: [0.35, 7.45, 0.5], x: 'Birta gerir hann oft verri.', kedja: ['Verkjataugar í himnunum eru ertar.', 'Bólga er á milli himnanna.', 'Bakteríur fjölga sér í vökvanum.'], b: 'Ro 825; Gu 591', r: ['men_kle'] },
    { id: 'hnakki', n: 'Hnakkastífni', p: [0.3, 5.75, -0.3], x: 'Erfitt er að beygja hökuna að bringu.', kedja: ['Hálsvöðvar spennast til að verja himnurnar.', 'Hreyfing togar í bólgnar himnur.', 'Bólgan nær niður með mænunni.'], b: 'Ro 825', r: ['men_hof', 'men_kle'] },
    { id: 'medvitund', n: 'Sljóleiki og rugl', p: [0.1, 6.95, 0.3], x: 'Fólk svarar illa eða sofnar.', kedja: ['Blóðflæði til heilans minnkar.', 'Þrýstingur inni í höfuðkúpunni hækkar.', 'Heilinn bólgnar og vökvinn rennur illa burt.'], b: 'Ro 825; Gu 748', r: ['men_hof'] },
    { id: 'blettir', n: 'Blettir í húð', p: [0.95, -2.3, 0.35], x: 'Litlar húðblæðingar, einkum þegar meningókokkar eru í blóðinu.', kedja: ['Blóð lekur út í húðina.', 'Æðaveggir og storknun skaðast.', 'Bakterían fjölgar sér í blóðinu.'], r: ['men_hof'] },
  ],
  maeling: {
    h: 'Mænuvökvinn svarar', x: 'Sýni er tekið með mænustungu eins fljótt og hægt er. Meðferð má samt ekki bíða.', b: 'Ro 825; 239', r: ['men_kle'],
    lidir: [
      { id: 'frumur', n: 'Frumur í mænuvökva', heil: 'Nær engar frumur og tær vökvi.', x: 'Yfirleitt meira en 1000 í míkrólítra, mest daufkyrningar. Ef veira er á ferð eru þær færri og mest eitilfrumur.', b: 'Ro 825', r: ['men_kle'], s: 1 },
      { id: 'sykur', n: 'Glúkósi í mænuvökva', heil: 'Fylgir blóðsykri.', x: 'Lækkar þegar bakteríur eru á ferð en er eðlilegur í veirusýkingu.', b: 'Ro 825', r: ['men_kle'], s: 0.7 },
      { id: 'raektun', n: 'Ræktun', heil: 'Ekkert vex.', x: 'Blóð og mænuvökvi eru ræktuð til að finna bakteríuna og hvaða lyf virka á hana.', r: ['men_kle'], s: 0.8 },
    ],
  },
  kedja: ['Baktería kemst í blóðið', 'Hún fer yfir í heila- og mænuvökva', 'Daufkyrningar og gröftur safnast fyrir', 'Þrýstingur hækkar og heilinn skaðast'],
  lyf: [],
  inngrip: [
    { id: 'bolusetning', n: 'Bólusetning', hlekkur: 0, an: 1, med: 7, h: 'Mótefni bíða í blóðinu', x: 'Þau festast við hjúp bakteríunnar svo átfrumur ná henni áður en hún kemst að heilanum. Tilfellum hefur fækkað mikið síðan byrjað var að bólusetja.', b: 'Ja 737', r: ['men_kle'] },
    { id: 'syklalyf', n: 'Sýklalyf í æð', hlekkur: 1, an: 4, med: 5, h: 'Lyfið kemst yfir á meðan bólgan varir', x: 'Þröskuldurinn hleypir penisillíni venjulega illa í gegn en bólgan gerir hann lekan. Hver klukkustund skiptir máli og því er byrjað strax.', b: 'RD 129', r: ['men_kle'] },
    { id: 'dexametason', n: 'Dexametasón', hlekkur: 2, an: 5, med: 6, h: 'Sterinn dregur úr bólgunni', x: 'Þegar bakteríur deyja losna úr þeim efni sem ýta undir bólgu. Sterinn er gefinn um leið og sýklalyfið og færri missa þá heyrn.', r: ['men_bro', 'men_hof'] },
  ],
  spurn: [
    { q: 'Hvar er sýkingin?', o: ['Í vökvanum á milli innstu himnanna', 'Inni í höfuðkúpubeininu', 'Á milli húðar og höfuðkúpu', 'Í miðeyranu'], x: 'Þar rennur heila- og mænuvökvinn.', b: 'Ro 825; 239' },
    { q: 'Hvað einkennir mænuvökva í bakteríusýkingu?', o: ['Margir daufkyrningar og lítill glúkósi', 'Mörg rauð blóðkorn og mikill glúkósi', 'Engar frumur og mikið kalsíum', 'Aðeins eitilfrumur og eðlilegur glúkósi'], x: 'Síðasti kosturinn á frekar við um veirusýkingu.', b: 'Ro 825', r: ['men_kle'] },
    { q: 'Af hverju kemst penisillín betur í mænuvökvann þegar himnurnar eru bólgnar?', o: ['Blóð-heilaþröskuldurinn verður lekur', 'Heilinn dregur lyfið til sín', 'Lyfið leysist upp í greftri', 'Hjartað slær hægar'], x: 'Þess vegna dugar að gefa lyfið í æð.', b: 'RD 129' },
    { q: 'Hvernig verja bakteríurnar sig fyrir átfrumum?', o: ['Með sykruhjúp', 'Með M-próteini', 'Með því að breyta sér í veiru', 'Með því að drekka mænuvökva'], x: 'Bóluefnin kenna ónæmiskerfinu að þekkja hjúpinn.', b: 'Ro 323; Ja 737' },
  ],
  visb: ['Ljós er óþægilegt og hnakkinn stífur.', 'Bólusetning ver fyrir sumum gerðum.', 'Sýni er tekið úr mænugöngum.', 'Sýkingin er í himnum utan um heilann.'],
}
