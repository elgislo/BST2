import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#e02a30', 'Rauðkorn með súrefni'], ['#8a2a52', 'Rauðkorn án súrefnis'], ['#bfe8ff', 'Súrefni'], ['#ffb04a', 'Leifar sprunginna korna'], ['#e8a878', 'Vefjafruma']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [1, 1, 14], a: [0.45, 0, 0] }
export const sigdkorn: Sjukdomur = {
  id: 'sigdkorn', n: 'Sigðkornablóðleysi', flokkur: 'hjarta', lina: 'Rauðkorn sem bogna og festast', litur: '#c8405a', iBlodi: true, leit: 'sickle cell anemia sigðkornasjúkdómur sigðfrumublóðleysi hbs erfðasjúkdómur malaría',
  hvar: {
    h: 'Verst þar sem blóðið fer hægt', x: 'Ein breyting í erfðaefninu breytir blóðrauðanum. Kornin stirðna þegar súrefnið fer af þeim. Smelltu á stað.', b: '346; Ro 411, 412',
    stadir: [
      { id: 'mergur', n: 'Beinmergur', p: [0.95, -2.3, 0.2], hl: 95, lif: ['beinmergur'], d: 9, m: 'Sárir verkir', an: { h: 'Býr til rauðkorn', x: 'Blóðið fer hægt um merginn og frumurnar þar nota mikið súrefni.', b: 'Ro 413' }, med: { h: 'Æðar stíflast í beinum', x: 'Verkjaköstin byrja oftast hér.', b: 'Ro 413' } },
      { id: 'milta', n: 'Milta', p: [1.1, 2.7, 0], hl: 95, lif: ['milta'], d: 9, m: 'Skreppur saman', an: { h: 'Síar blóðið', x: 'Miltað fjarlægir gömul korn og bakteríur.', b: '337; Ro 487' }, med: { h: 'Örvefur einn eftir', x: 'Miltað stækkar í barnæsku en eyðist svo. Þá aukast líkur á alvarlegum sýkingum.', b: 'Ro 412, 413' } },
      { id: 'lungu', n: 'Lungu', p: [-0.95, 3.9, 0.45], hl: -80, lif: ['lungu'], m: 'Vítahringur', med: { h: 'Brjóstkast', x: 'Sýking í lungum lækkar súrefnið. Þá sigðna fleiri korn og stífla fleiri æðar.', b: 'Ro 413' } },
      { id: 'heili', n: 'Heili', p: [0.4, 7.2, 0.4], hl: 90, lif: ['heili'], d: 9, m: 'Hætta á slagi', med: { h: 'Stífla í heilaæð', x: 'Heilablóðfall er ein alvarlegasta afleiðingin.', b: 'Ro 413' } },
    ],
  },
  bilun: {
    sena: 'Haraedin', horn: HORN, lykill: LYKILL,
    heil: { h: 'Mjúk korn sveigjast í gegn', x: 'Rauðkornin gefa súrefnið og halda lögun sinni.', b: '337; Gu 420' },
    sjuk: { h: 'Kornin stirðna og festast', x: 'Þegar súrefnið fer raðast blóðrauði S í langa þræði. Þeir teygja kornið í sigð sem kemst ekki áfram.', b: '346, 347; Ro 411; Gu 418' },
  },
  framvinda: {
    sena: 'Haraedin', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Kringlótt og sveigjanleg', x: 'Kornin lifa í um 120 daga.', b: '337; Ro 412' },
      { n: 'Sigðnun', h: 'Gengur fyrst til baka', x: 'Kornið réttir úr sér þegar það fær aftur súrefni.', b: 'Ro 411' },
      { n: 'Skemmd himna', h: 'Sum korn rétta aldrei úr sér', x: 'Þau springa auðveldlega og lifa aðeins í um 20 daga. Af því stafar blóðleysið.', b: 'Ro 411, 412' },
      { n: 'Verkjakast', h: 'Háræðin stíflast', x: 'Sýking, bólga, vökvaskortur og sýring ýta undir köstin.', b: 'Ro 412' },
      { n: 'Vefjaskaði', h: 'Vefurinn fær ekki súrefni', x: 'Endurteknar stíflur skemma milta, bein, nýru, augu og heila.', b: 'Ro 412, 413' },
    ],
    smatt: 'Fólk með eitt gallað gen er yfirleitt einkennalaust. Það er líka að hluta varið gegn malaríu og þess vegna er genið algengt þar sem hún er landlæg. Slæmur verkur, hiti eða mæði hjá fólki með sjúkdóminn þarf skoðun strax.',
  },
  einkenni: [
    { id: 'verkur', n: 'Verkjaköst í beinum', p: [0.95, -2.3, 0.2], x: 'Koma skyndilega og geta verið mjög sár.', kedja: ['Beinið fær ekki súrefni.', 'Stíf korn stífla háræðar í mergnum.', 'Blóðrauði S myndar þræði án súrefnis.'], b: 'Ro 413; 347' },
    { id: 'threyta', n: 'Þreyta og mæði', p: [0.2, 3.95, 0.8], x: 'Hjartað slær hraðar.', kedja: ['Blóðið flytur lítið súrefni.', 'Korn springa hraðar en ný verða til.', 'Himnan skemmist í hvert sinn sem kornið bognar.'], b: '347; Ro 411, 412' },
    { id: 'gula', n: 'Gul augu', p: [0.25, 6.65, 0.85], x: 'Litarefnið heitir bilirúbín.', kedja: ['Bilirúbín safnast í blóðið.', 'Það verður til þegar blóðrauði er brotinn niður.', 'Mörg rauðkorn springa.'], b: '347; Ro 412, 413' },
    { id: 'syking', n: 'Alvarlegar sýkingar', p: [1.1, 2.7, 0], x: 'Einkum af völdum pneumókokka.', kedja: ['Bakteríur síast ekki úr blóðinu.', 'Miltað er skemmt.', 'Sigðkorn stífluðu æðar þess.'], b: 'Ro 413' },
  ],
  maeling: {
    h: 'Hvað segir blóðið?', x: 'Smásjá sýnir lögunina og próteinmæling sýnir gerð blóðrauðans.', b: 'Ro 413',
    lidir: [
      { id: 'smasja', n: 'Blóðstrok', heil: 'Kringlótt rauðkorn.', x: 'Aflöng og sigðlaga korn sjást í smásjá.', b: 'Ro 412, 413', s: 0.5 },
      { id: 'raf', n: 'Rafdráttur á blóðrauða', heil: 'Um 96% er blóðrauði A.', x: 'Blóðrauði S finnst. Hjá þeim sem bera eitt gen er um 40% af gerð S.', b: 'Ro 411, 413', s: 0.5 },
      { id: 'hct', n: 'Blóðkornahlutfall', heil: 'Um 36 til 48%.', x: 'Oft á bilinu 18 til 30%.', b: 'Ro 413', s: 1 },
    ],
  },
  kedja: ['Eitt gen er breytt', 'Blóðrauði S myndar þræði án súrefnis', 'Kornin stirðna og bogna', 'Háræðar stíflast og korn springa'],
  lyf: [],
  inngrip: [
    { id: 'hydroxy', n: 'Hýdroxýkarbamíð', hlekkur: 1, an: 3, med: 5, h: 'Meira af fósturblóðrauða', x: 'Líkaminn býr aftur til blóðrauða F sem blandast illa í þræðina. Verkjaköstum fækkar.', b: 'RD 341; Ro 411, 413' },
    { id: 'mergur', n: 'Beinmergsskipti', hlekkur: 0, an: 3, med: 0, h: 'Nýr mergur, ný korn', x: 'Stofnfrumur úr öðrum búa til rauðkorn með venjulegum blóðrauða. Það getur læknað sjúkdóminn.', b: 'Ro 413' },
  ],
  spurn: [
    { q: 'Hvenær bogna kornin?', o: ['Þegar blóðrauðinn gefur frá sér súrefnið', 'Þegar þau fá súrefni í lungum', 'Þegar járn vantar', 'Þegar blóðsykur hækkar'], x: 'Þá myndar blóðrauði S langa, stífa þræði.', b: '346; Ro 411; Gu 418' },
    { q: 'Hverju munar á blóðrauða S og venjulegum?', o: ['Einni amínósýru í beta-keðjunni', 'Járnið vantar', 'Hann er helmingi stærri', 'Hann bindur koltvísýring í stað súrefnis'], x: 'Valín er þar sem glútamínsýra á að vera.', b: 'Ro 411; Gu 418' },
    { q: 'Hvers vegna eru ungbörn einkennalaus fyrstu mánuðina?', o: ['Þau eru enn með fósturblóðrauða', 'Þau nota ekkert súrefni', 'Móðurmjólkin gerir við genið', 'Þau hafa engar háræðar'], x: 'Einkennin koma þegar blóðrauði F minnkar, um 5 til 6 mánaða aldur.', b: 'Ro 411, 413' },
    { q: 'Hvers vegna er genið algengt þar sem malaría er landlæg?', o: ['Eitt eintak af því ver að hluta gegn malaríu', 'Moskítóflugur bera genið', 'Malaría veldur stökkbreytingunni', 'Það er tilviljun'], x: 'Þess vegna hefur það haldist í stofninum.', b: 'Ro 411' },
  ],
  visb: ['Tíu ára barn er með ákafa verki í lærleggjum.', 'Það var með hita og drakk lítið í gær.', 'Augun eru aðeins gul og miltað er skemmt.', 'Rauðkornin eru aflöng í smásjá.'],
}
