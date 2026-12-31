import { HOFUD, MUNN } from '../aukaverkanir'
import { hjarta, munnur, SMA, THVAG } from '../gogn'
import type { Lyfjagogn } from '../gerd'

const LYF = '#ffd25a'

export const metronidazol: Lyfjagogn = {
  id: 'metronidazol', n: 'Metrónídazól', efni: 'Metrónídazól', serheiti: ['Flagyl'], flokkur: 'syking', lina: 'Loftfælnar bakteríur og frumdýr', litur: LYF,
  systur: [['Tínídazól'], 'RD 669'],
  ferd: [
    munnur('Tafla, eða í æð og í leggöng', 'Lyfið er líka til í æð, sem hlaup og sem stíll í leggöng.'),
    { id: 'tharmar', n: 'Þarmar', h: 'Frásogast nær allt', x: 'Mest er í blóðinu innan fjögurra tíma frá inntöku.', b: 'GG 1429', vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
    hjarta(' Það kemst vel inn í flesta vefi og vökva, líka mænuvökva, munnvatn og brjóstamjólk.'),
    { id: 'lifur', n: 'Lifur', h: 'Lifrin brýtur mest niður', x: 'Annað af tveimur helstu niðurbrotsefnunum verkar líka á frumdýr. Lyfið helmingast í blóði á um 8 tímum.', b: 'GG 1429', vegur: 'lifur', fra: 'virkt', til: 'ovirkt', hlut: 0.5, lif: ['lifur'] },
    { id: 'nyru', n: 'Nýru', h: 'Út með þvagi', x: 'Mest fer út með þvagi sem niðurbrotsefni. Þvagið getur orðið rauðbrúnt af litarefnum úr lyfinu.', b: 'GG 1429', vegur: 'nyru', fra: 'ovirkt', til: 'ovirkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Ónæmið', g: 'mark', h: 'Prótein sem gerir lyfið skaðlaust', x: 'Sumar bakteríur hafa NimA-prótein. Það tekur tvær rafeindir í einu og breytir nítróhópi lyfsins í amín. Þá verður hvarfgjarna efnið aldrei til og bakterían lifir.', b: 'GG 1429', r: ['metnim'], an: ['Bakterían virkjar lyfið sjálf', 'Lyfið er forlyf. Í frumum sem lifa án súrefnis gefur járnpróteinið ferredoxín því eina rafeind. Úr verður hvarfgjarnt efni sem brýtur DNA. Súrefni keppir um rafeindirnar, og þess vegna hlífir lyfið frumum okkar.', 'GG 1429', ['metnim']], smatt: [['Raunveruleg bygging NimA úr bakteríunni Deinococcus radiodurans með metrónídazóli. Í Bacteroides eru skyld nim-gen. Pýrúvat situr við hliðina.', ['metnim']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  mark: { skra: 'metronidazol', teg: 'kyrr', skali: 1, y: 0, litir: ['#c0a070', '#5a4424', '#ecdcc0'], n: ['NimA', [0.9, 1.4, 0.4], 60], inn: [LYF, 'Metrónídazól'], lyf: ['Metrónídazól', -120] },
  ahrif: [
    { id: 'kvid', n: 'Sýkingar í kviðarholi', p: [0.6, 0.4, 0.85], hl: 90, lif: ['ristill'], d: 10, m: 'Drepur loftfælnar bakteríur', an: { h: 'Bakteríur sem lifa án súrefnis', x: 'Bacteroides og Clostridium lifa þar sem lítið er af súrefni, til dæmis í ígerðum og eftir aðgerðir á ristli.', b: 'GG 1430' }, med: { h: 'Lyfið virkjast aðeins í þeim', x: 'Bakteríur sem þurfa súrefni eru ónæmar. Því er lyfið oft gefið með öðru sýklalyfi.', b: 'GG 1428, 1430' } },
    { id: 'legg', n: 'Leggöng', p: [0, -0.35, 0.75], hl: 90, sv: 'blettur', d: 9, m: 'Læknar tríkómónas', an: { h: 'Frumdýr sem smitast við kynlíf', x: 'Trichomonas vaginalis lifur án hvatbera og fær orku án súrefnis.', b: 'GG 1428, 1429' }, med: { h: 'Yfir 90 af 100 læknast', x: 'Það á við um bæði kyn. Lyfið er líka notað við bakteríuleggangabólgu.', b: 'GG 1429, 1430' } },
    { id: 'magi', n: 'Magi', p: [0.5, 2.6, 0.8], hl: 90, d: 8, m: 'Hluti af meðferð við H. pylori', an: { h: 'Baktería í maganum', x: 'Helicobacter pylori veldur flestum magasárum.', b: 'RD 399' }, med: { h: 'Með öðrum lyfjum', x: 'Lyfið er gefið með prótónupumpuhemli og öðru sýklalyfi. Bakterían verður þó fljótt ónæm.', b: 'RD 399; GG 1429' } },
    { id: 'ristill', n: 'C. difficile', p: [-0.98, 1.1, 0.5], hl: -80, lif: ['ristill'], d: 8, m: 'Síðra en vankómýcín', an: { h: 'Sýking eftir sýklalyf', x: 'C. difficile tekur yfir þegar góðu bakteríunum fækkar.', b: 'GG 1430' }, med: { h: 'Færri læknuðust', x: 'Í tveimur stórum rannsóknum læknuðust færri á metrónídazóli en á vankómýcíni.', r: ['vanmetro'] } },
  ],
  auka: [
    { id: 'bragd', n: 'Málmbragð og munnþurrkur', p: MUNN, tala: 'Tíðni ekki gefin upp', h: 'Algengt', x: 'Höfuðverkur, ógleði, munnþurrkur og málmbragð eru algengustu aukaverkanirnar.', b: 'GG 1430' },
    { id: 'hofud', n: 'Höfuðverkur og ógleði', p: HOFUD, tala: 'Tíðni ekki gefin upp', h: 'Sjaldan svo slæmt að hætta þurfi', x: 'Uppköst og niðurgangur koma stundum fyrir.', b: 'GG 1430' },
    { id: 'taugar', n: 'Dofi og náladofi', p: [2.3, -0.75, 0.3], alv: true, tala: 'Sjaldgæft', h: 'Skemmdir á taugum', x: 'Dofi í höndum og fótum getur gengið hægt eða ekki alveg til baka. Örsjaldan verða krampar eða jafnvægistruflanir.', b: 'GG 1430' },
    { id: 'afengi', n: 'Áfengi', p: [-0.85, 2.75, 0.6], tala: 'Óvíst', h: 'Óþægindi með áfengi', x: 'Bækur lýsa roða, ógleði og höfuðverk ef áfengis er neytt með lyfinu. Í rannsókn með lyfleysu breytti lyfið þó engu um efnaskipti áfengis og olli engum slíkum einkennum.', b: 'GG 1430; RD 139', r: ['metafengi'] },
    { id: 'warfarin', n: 'Warfarín', p: [0.25, 3.8, 0.6], alv: true, tala: 'Milliverkun', h: 'Blóðið storknar hægar', x: 'Lyfið hægir á niðurbroti warfaríns í lifrinni, svo áhrif þess aukast.', b: 'RD 326; GG 1430' },
  ],
  spurn: [
    { q: 'Af hverju drepur metrónídazól aðeins bakteríur sem lifa án súrefnis?', o: ['Aðeins þær geta gefið lyfinu rafeind', 'Aðeins þær hafa frumuvegg', 'Súrefni brýtur lyfið niður í blóðinu', 'Þær hafa engin ríbósóm'], x: 'Ferredoxín í þeim virkjar lyfið. Súrefni keppir um rafeindirnar.', b: 'GG 1429' },
    { q: 'Hvað gerir NimA-próteinið?', o: ['Breytir lyfinu í skaðlaust amín', 'Dælir lyfinu út', 'Sker DNA', 'Bindur súrefni'], x: 'Það tekur tvær rafeindir í einu, svo hvarfgjarna efnið verður ekki til.', r: ['metnim'] },
    { q: 'Hvað skemmir virkjaða lyfið í bakteríunni?', o: ['DNA', 'Frumuvegginn', 'Ríbósómin', 'Himnuna'], x: 'Hvarfgjarnt efni brýtur DNA-þræðina.', b: 'GG 1429' },
  ],
}
