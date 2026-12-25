import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#4ae0c0', 'ACTH'], ['#ffb03c', 'Kortisól'], ['#5a90ff', 'Aldósterón'], ['#8a9ae8', 'Eitilfruma'], ['#3a2014', 'Melanín']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [0.6, 0.6, 14], a: [0.4, 0, 0] }
export const addison: Sjukdomur = {
  id: 'addison', n: 'Addison-sjúkdómur', flokkur: 'efnaskipti', iBlodi: true, lina: 'Nýrnahetturnar hætta að mynda kortisól og aldósterón', litur: '#e0a03c', leit: 'addison nýrnahettur nýrnahettubilun kortisólskortur aldósterón kortisól acth salt adrenal insufficiency',
  hvar: {
    h: 'Tveir litlir kirtlar ofan á nýrunum', x: 'Börkur þeirra myndar hormón sem stjórna salti, blóðsykri og viðbrögðum við álagi. Smelltu á stað.', b: '322–324',
    stadir: [
      { id: 'hetta', n: 'Nýrnahettur', p: [0.55, 2.55, 0.1], hl: 90, lif: ['nyru'], d: 8, m: 'Börkurinn eyðist', an: { h: 'Þrjú lög í berkinum', x: 'Ysta lagið myndar aldósterón og miðlagið kortisól.', b: '323' }, med: { h: 'Börkurinn er rýr', x: 'Oftast ræðst ónæmiskerfið á hann. Mergurinn í miðjunni er heill.', b: 'Ro 757–758' } },
      { id: 'dingull', n: 'Heiladingull', p: [0.05, 6.5, 0.2], hl: -90, lif: ['heiladingull'], d: 7, m: 'Sendir meira ACTH', med: { h: 'Kallar en fær ekki svar', x: 'Kortisól heldur venjulega aftur af ACTH. Þegar það vantar hækkar ACTH.', b: 'Gu 934; 323' } },
      { id: 'hud', n: 'Húð', p: [2.85, -1.6, 0.5], hl: 90, sv: 'blettur', d: 7, m: 'Dökknar', med: { h: 'Litur í lófafellingum og örum', x: 'Mikið ACTH örvar sortufrumur húðarinnar.', b: 'Gu 934; GG 1210', r: ['add_hud'] } },
      { id: 'aedar', n: 'Æðar', p: [0.4, 1.0, 0.2], hl: -90, sv: 'aedar', d: 12, m: 'Minni vökvi', med: { h: 'Þrýstingurinn fellur', x: 'Án aldósteróns tapast natríum og vatn í þvagi.', b: 'Gu 934; 330' } },
    ],
  },
  bilun: {
    sena: 'Barkarbilun', horn: HORN, lykill: LYKILL,
    heil: { h: 'Börkurinn svarar ACTH', x: 'Heiladingullinn sendir ACTH og kortisól kemur út í blóðið. Kortisólið dregur svo úr ACTH.', b: '323' },
    sjuk: { h: 'ACTH hækkar en ekkert svar kemur', x: 'Barkarfrumurnar eru að mestu farnar. ACTH safnast upp og dekkir húðina.', b: 'Ro 758; Gu 934' },
  },
  framvinda: {
    sena: 'Barkarbilun', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Hormón eftir þörfum', x: 'Kortisól er mest á morgnana og eykst við álag.', r: ['add_yfir'] },
      { n: 'Árás', h: 'Ónæmiskerfið ræðst á börkinn', x: 'Sjálfsofnæmi er algengasta orsökin á Vesturlöndum. Áður voru það oftast berklar.', b: 'Ro 757–758' },
      { n: 'Dulið', h: 'Fá einkenni lengi vel', x: 'Einkenni koma yfirleitt ekki fyrr en að minnsta kosti 90% af berkinum er eyðilagt.', b: 'Ro 758' },
      { n: 'Skortur', h: 'Þreyta, saltlöngun og dökk húð', x: 'Natríum lækkar í blóði, kalíum getur hækkað og þrýstingurinn fellur.', b: 'Gu 934; 330', r: ['add_hud'] },
      { n: 'Bráður skortur', h: 'Líkaminn ræður ekki við álag', x: 'Sýking, slys eða aðgerð kallar á meira kortisól en til er. Þetta er lífshættulegt og þarf hjálp strax.', b: 'Gu 935; GG 1228', r: ['add_yfir'] },
    ],
    smatt: 'Uppköst, kviðverkir, mikill slappleiki og yfirlið hjá manneskju með þennan sjúkdóm geta verið bráður kortisólskortur. Þá á að hringja í 112.',
  },
  einkenni: [
    { id: 'litur', n: 'Dökk húð', p: [2.85, -1.6, 0.5], x: 'Sést vel í lófafellingum, örum og innan á vörum.', kedja: ['Sortufrumur mynda meira melanín.', 'Mikið ACTH örvar þær.', 'Kortisól vantar til að halda ACTH niðri.'], b: 'Gu 934', r: ['add_hud'] },
    { id: 'svimi', n: 'Svimi þegar staðið er upp', p: [0.05, 7.0, 0.3], x: 'Blóðþrýstingurinn fellur.', kedja: ['Of lítill vökvi er í æðunum.', 'Natríum og vatn tapast í þvagi.', 'Aldósterón vantar.'], b: 'Gu 934; 330', r: ['add_hud'] },
    { id: 'salt', n: 'Löngun í salt', p: [0.05, 5.95, 0.7], x: 'Líkaminn kallar á natríum sem hann tapar.', kedja: ['Natríum er lágt í blóðinu.', 'Nýrun halda því ekki inni.', 'Aldósterón vantar.'], b: 'Gu 934', r: ['add_hud'] },
    { id: 'slappur', n: 'Þreyta og máttleysi', p: [-1.0, 3.6, 0.4], x: 'Vöðvarnir verða slappir og fólk léttist.', kedja: ['Líkaminn losar minni orku úr forða sínum.', 'Blóðsykur fellur á milli máltíða.', 'Kortisól vantar.'], b: 'Gu 934; 330' },
  ],
  maeling: {
    h: 'Hvernig greinist það?', x: 'Blóðprufa sýnir hormónin og svar nýrnahettnanna við ACTH.', r: ['add_leid'],
    lidir: [
      { id: 'prof', n: 'ACTH-próf', heil: 'Kortisól hækkar eftir sprautuna.', x: 'ACTH er sprautað og kortisól mælt á eftir. Skemmdur börkur svarar ekki.', b: 'Ro 758', r: ['add_leid'], s: 0.75 },
      { id: 'solt', n: 'Natríum og kalíum', heil: 'Bæði eru innan marka.', x: 'Natríum var lágt hjá 84% við greiningu en kalíum hátt hjá aðeins þriðjungi. Eðlilegt kalíum útilokar því ekki sjúkdóminn.', r: ['add_prof'], s: 0.75 },
      { id: 'motefni', n: 'Mótefni gegn 21-hýdroxýlasa', heil: 'Engin mótefni.', x: 'Ensímið er í barkarfrumunum. Mótefni gegn því benda til sjálfsofnæmis.', r: ['add_leid', 'add_21'], s: 0.25 },
    ],
  },
  kedja: ['Ónæmiskerfið ræðst á börkinn', 'Börkurinn eyðist', 'Kortisól og aldósterón vantar', 'Salt tapast og þrýstingur fellur'],
  lyf: [{ id: 'prednisolon', skref: 'Viðtakinn', hlekkur: 2 }],
  inngrip: [
    { id: 'hydro', n: 'Hýdrókortisón', hlekkur: 2, an: 3, med: 5, h: 'Kortisólið sem vantar', x: 'Hýdrókortisón er sama efni og kortisól líkamans. Það er tekið ævilangt og þörfin eykst í veikindum. Dökki liturinn hverfur þegar skammturinn passar.', b: 'GG 1228–1229; RD 445' },
    { id: 'fludro', n: 'Flúdrókortisón', hlekkur: 3, an: 3, med: 6, h: 'Kemur í stað aldósteróns', x: 'Nýrun halda natríum og vatni inni á ný. Þá hækkar blóðþrýstingurinn.', b: 'GG 1229; RD 445' },
    { id: 'neyd', n: 'Neyðarmeðferð', hlekkur: 3, an: 4, med: 7, h: 'Hýdrókortisón og saltvatn í æð', x: 'Við bráðan skort þarf þetta strax. Margir bera á sér neyðarkort og sprautu.', b: 'GG 1228', r: ['add_yfir'] },
  ],
  spurn: [
    { q: 'Hvers vegna dökknar húðin?', o: ['Mikið ACTH örvar sortufrumur', 'Of mikið kortisól er í blóðinu', 'Of mikið járn er í húðinni', 'Sólin skaðar hana meira'], x: 'ACTH hækkar þegar kortisól vantar.', b: 'Gu 934; GG 1210' },
    { q: 'Hve mikið af berkinum er farið þegar einkenni koma fram?', o: ['Að minnsta kosti 90%', 'Um 10%', 'Um 30%', 'Um helmingur'], x: 'Þess vegna er sjúkdómurinn lengi dulinn.', b: 'Ro 758' },
    { q: 'Hvað gerist þegar aldósterón vantar?', o: ['Natríum og vatn tapast', 'Blóðsykur hækkar', 'Bein vaxa hraðar', 'Kalíum hverfur úr blóðinu'], x: 'Nýrun halda natríum ekki inni og kalíum safnast upp.', b: 'Gu 934; 330' },
    { q: 'Hvaða hluti nýrnahettunnar er heill?', o: ['Mergurinn', 'Ysta lag barkarins', 'Miðlag barkarins', 'Innsta lag barkarins'], x: 'Árásin beinist að berkinum. Mergurinn myndar adrenalín.', b: 'Ro 758; 324' },
  ],
  visb: ['Ég fer hægt af stað og fólk er bara þreytt.', 'Löngun í salt getur fylgt mér.', 'Húðin dökknar, jafnvel án sólar.', 'Nýrnahetturnar svara ekki ACTH.'],
}
