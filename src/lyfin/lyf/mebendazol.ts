import { MAGI } from '../aukaverkanir'
import { hjarta, munnur, SMA } from '../gogn'
import type { Lyfjagogn } from '../gerd'

const LYF = '#7ad8ff'

export const mebendazol: Lyfjagogn = {
  id: 'mebendazol', n: 'Mebendazól', efni: 'Mebendazól', serheiti: ['Vermox'], flokkur: 'syking', lina: 'Njálgur og aðrir ormar í þörmum', litur: LYF, stadbundid: 'Lyfið verkar á ormana í þörmunum', form: { virkt: 'Mebendazól', ovirkt: 'Niðurbrotsefni' },
  systur: [['Albendazól', 'Tríklabendasól'], 'RD 711', ['triclabrev']],
  ferd: [
    { ...munnur('Tafla sem er tuggin eða gleypt', 'Lyfið leysist illa upp í vatni. Mest af því verður eftir í þörmunum, þar sem ormarnir eru.', undefined), b: '462; GG 1450' },
    { id: 'tharmar', n: 'Þarmar', h: 'Verkar þar sem það er', x: 'Ormarnir búa í holi þarmanna. Lyfið þarf ekki að komast í blóðið til að ná til þeirra.', b: 'GG 1444, 1450', vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
    { id: 'lifur', n: 'Lifur', h: 'Lítið sleppur í gegn', x: 'Lifrin brýtur mikið niður í fyrstu umferð. Aðeins um 22% komast út í blóðið og þar hanga um 95% á próteinum.', b: 'GG 1450, 1451', vegur: 'lifur', fra: 'virkt', til: 'ovirkt', lif: ['lifur'] },
    { ...hjarta(' Svo lítið kemst í blóðið að lyfið veldur sjaldan áhrifum annars staðar í líkamanum.'), b: '367; GG 1451' },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Túbúlín', g: 'mark', h: 'Örpíplurnar hrynja', x: 'Mebendazól sest á beta-túbúlín. Þá geta túbúlín-einingarnar ekki raðað sér í örpíplur. Án þeirra fá frumur ormsins hvorki næringu né geta skipt sér og ormurinn deyr. Lyfið grípur fastar í túbúlín ormanna en í okkar.', b: 'GG 1450', r: ['mebbygg'], an: ['Túbúlín byggir örpíplur', 'Alfa- og beta-túbúlín raða sér í langar píplur sem halda frumunni í lagi og flytja efni um hana.', 'Al 573, 577'], smatt: [['Raunveruleg bygging túbúlíns úr nautgripum með mebendazóli á beta-túbúlíni.', ['mebbygg']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  mark: { skra: 'mebendazol', teg: 'kyrr', skali: 1, y: 0, litir: ['#8fb8a0', '#2e5040', '#cce4d6'], n: ['Túbúlín', [0.9, 1.3, 0.4], 60], inn: [LYF, 'Mebendazól'], lyf: ['Mebendazól', -120] },
  ahrif: [
    { id: 'thermar', n: 'Þarmar', p: [0.6, 0.4, 0.85], hl: 90, lif: ['ristill'], m: 'Ormarnir deyja', an: { h: 'Ormar í þörmum', x: 'Njálgur, spóluormar, svipuormar og krókormar lifa í þörmunum og eru algengustu ormasýkingar í heiminum.', b: 'GG 1444' }, med: { h: 'Örpíplur ormanna hrynja', x: 'Ormarnir deyja hægt og fara út með hægðum. Ónæmi er til í dýrum, þar sem ein amínósýra í beta-túbúlíni hefur breyst.', b: 'GG 1446, 1450' } },
  ],
  auka: [
    { id: 'magi', n: 'Kviðverkir', p: MAGI, tala: 'Um 1 af 100 börnum', hopur: 'Milljónir barna sem fengu lyf af þessum flokki í fjöldameðferð.', h: 'Oftast vægt', x: 'Kviðverkir, uppþemba og niðurgangur geta komið þegar margir ormar losna í einu.', b: 'GG 1451' },
    { id: 'medganga', n: 'Meðganga', p: [-0.1, -0.1, 0.25], h: 'Skaðar fóstur í dýrum', x: 'Í rottum skaðar lyfið fóstur. Það hefur ekki sést í mönnum, líklega því svo lítið fer í blóðið.', b: 'GG 1451, 1452' },
  ],
  spurn: [
    { q: 'Hvar sest mebendazól?', o: ['Á beta-túbúlín', 'Á netkorn', 'Á frumuvegg', 'Á DNA'], x: 'Þá geta örpíplurnar ekki myndast.', b: 'GG 1450' },
    { q: 'Af hverju veldur lyfið litlum áhrifum í líkamanum?', o: ['Lítið kemst í blóðið', 'Það fer strax út með þvagi', 'Frumur okkar hafa ekki túbúlín', 'Það er gefið í æð'], x: 'Ormarnir eru í þörmunum og lyfið verkar þar.', b: 'GG 1450, 1451' },
  ],
}
