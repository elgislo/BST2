import { KVID, LAERI } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { HJ, hjarta, munnur, SMA } from '../gogn'

const LYF = '#ffb070'

export const benznidazol: Lyfjagogn = {
  id: 'benznidazol', n: 'Benznídazól', efni: 'Benznídazól', flokkur: 'syking', lina: 'Chagas-sjúkdómur', litur: LYF,
  systur: [['Nifúrtímox'], 'GG 1431'],
  ferd: [
    { ...munnur('Töflur', 'Lyfið er tekið inn.'), b: '462; GG 1432' },
    { id: 'tharmar', n: 'Þarmar', h: 'Fer inn úr þörmunum', x: 'Lyfið frásogast úr þörmunum.', b: 'GG 1432', vegur: 'tharmar', fra: 'tafla', til: 'virkt', lif: SMA },
    { ...hjarta(), b: '367' },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'blod', n: 'Blóð', p: [0.15, 2.2, 0.5], hl: 100, lif: ['hjarta'], m: 'Sníkjudýrin hverfa úr blóðinu', an: { h: 'Trypanosoma cruzi', x: 'Blóðsugandi pöddur bera sníkjudýrið, oftast í börn í fátækum sveitum Rómönsku Ameríku. Það sest í frumur, einkum vöðvafrumur.', b: 'GG 1422' }, med: { h: 'Sníkjudýrið virkjar lyfið', x: 'Ensím í hvatberum sníkjudýrsins breytir nítró-hópi lyfsins í hvarfgjörn efni. Þau festast við prótín og DNA og drepa það. Snemma læknast um 80 af 100.', b: 'GG 1432' } },
    { id: 'hjarta', n: 'Hjarta', p: [-0.95, 3.9, 0.4], hl: -80, lif: ['hjarta'], m: 'Hjartað verndast ekki síðar', an: { h: 'Hjartað skemmist á árum', x: 'Um 20 til 30 af 100 fá hjartabilun eða skemmdir í meltingarvegi mörgum árum síðar.', b: 'GG 1422' }, med: { h: 'Færri sníkjudýr, sama hjarta', x: 'Hjá 2.854 manns með hjartaskemmdir fækkaði sníkjudýrum í blóði. Hjartanu hrakaði þó jafnmikið á fimm árum og á lyfleysu, 28 á móti 29 af 100. Lyfið lagar ekki skemmdir sem orðnar eru.', b: 'GG 1432', r: ['bznbenefit'] } },
  ],
  auka: [
    { id: 'hud', n: 'Ofnæmi og útbrot', p: [2.1, 0.2, 0.5], kort: 'hud', tala: 'Algengt', h: 'Húðbólga og hiti', x: 'Útbrot, hiti og stundum gula eða lungnabreytingar.', b: 'GG 1432' },
    { id: 'magi', n: 'Ógleði og þyngdartap', p: KVID, tala: 'Algengt', h: 'Einkum við langa meðferð', x: 'Ógleði og uppköst eru algeng og fólk getur lést.', b: 'GG 1432' },
    { id: 'taugar', n: 'Taugaskemmd', p: LAERI, tala: 'Við langa meðferð', h: 'Dofi í útlimum', x: 'Úttaugar geta skaðast, einkum þegar meðferð er löng. Börn þola lyfið betur en fullorðnir.', b: 'GG 1432' },
    { id: 'haett', n: 'Hætt á lyfinu', p: HJ, tala: '13 af 100, á móti 4 af 100 á lyfleysu', hopur: '2.854 manns með hjartaskemmdir', rh: ['bznbenefit'], h: 'Hættu vegna aukaverkana', x: 'Fleiri hættu á benznídazóli en lyfleysu.', r: ['bznbenefit'] },
  ],
  spurn: [
    { q: 'Hvað virkjar benznídazól?', o: ['Ensím í hvatberum sníkjudýrsins', 'Magasýra', 'Lifrin', 'Ljós'], x: 'Hvarfgjörn efni skemma sníkjudýrið.', b: 'GG 1432' },
    { q: 'Hvað sýndi rannsóknin á fólki með hjartaskemmdir?', o: ['Sníkjudýrum fækkaði en hjartanu hrakaði jafnmikið', 'Hjartað læknaðist', 'Lyfið virkaði ekkert á sníkjudýrin', 'Fleiri dóu á lyfinu'], x: 'Lyfið lagar ekki skemmdir sem orðnar eru.', r: ['bznbenefit'] },
  ],
}
