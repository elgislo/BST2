import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#e0605a', 'Æðar í táru'], ['#e8a898', 'Þekjufruma'], ['#b48aff', 'Adenóveira'], ['#c8d060', 'Baktería'], ['#6aa0e0', 'Hvítfruma'], ['#e8a040', 'Mastfruma']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [0.6, 0.6, 14], a: [0.4, 0, 0] }
export const tarubolga: Sjukdomur = {
  id: 'tarubolga', n: 'Tárubólga', flokkur: 'syking', lina: 'Glæra himnan á hvítunni bólgnar og roðnar', litur: '#e88a8a', leit: 'augnsýking rautt auga conjunctivitis hvarmabólga gröftur í auga adenóveira augnkvef pink eye kláði',
  hvar: {
    h: 'Í himnunni utan á auganu', x: 'Táran klæðir augnlokin að innan og hvítuna að framan. Smelltu á stað.', b: 'Gr 929–930; 286',
    stadir: [
      { id: 'auga', n: 'Tára', p: [0.25, 6.65, 0.85], hl: 90, sv: 'blettur', m: 'Rauð og pirruð', an: { h: 'Glær himna', x: 'Hún er svo þunn og glær að hvítan sést í gegn. Tár skola hana.', b: 'Gr 929–932' }, med: { h: 'Æðarnar víkka', x: 'Örsmáar æðar fyllast af blóði og verða sýnilegar. Augað verður rautt.', b: '302', r: ['tar_born'] } },
      { id: 'eyra', n: 'Eitill við eyrað', p: [-0.45, 6.4, 0.35], hl: -90, sv: 'blettur', m: 'Getur bólgnað', med: { h: 'Aumur hnútur', x: 'Bólginn eitill framan við eyrað bendir frekar til veiru en bakteríu.', r: ['tar_greining'] } },
      { id: 'hond', n: 'Hendur', p: [2.88, -1.35, 0.45], hl: 90, sv: 'blettur', m: 'Bera smitið', med: { h: 'Veiran fer með höndunum', x: 'Veira fannst á höndum hjá um helmingi fólks með sýkinguna.', r: ['tar_born'] } },
    ],
  },
  bilun: {
    sena: 'Tarubolgan', horn: HORN, lykill: LYKILL,
    heil: { h: 'Augað er hvítt', x: 'Neðri myndin sýnir táruna stækkaða: þunna þekju með örsmáum æðum undir.', b: 'Gr 929–930' },
    sjuk: { h: 'Augað er rautt', x: 'Veiran sýkir þekjuna. Æðar víkka, hvítfrumur streyma út og augað vöknar.', b: '302', r: ['tar_born'] },
  },
  framvinda: {
    sena: 'Tarubolgan', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Tær himna', x: 'Tárin renna yfir augað og ofan í nefið.', b: 'Gr 932' },
      { n: 'Smit', h: 'Veira berst í augað', x: 'Hún berst með höndum og hlutum eins og handklæðum. Adenóveirur eru algengastar.', r: ['tar_born'] },
      { n: 'Annað augað', h: 'Roði og sandtilfinning', x: 'Útferðin er vatnskennd.', r: ['tar_born'] },
      { n: 'Bæði augun', h: 'Hitt augað smitast', x: 'Það gerist oft innan eins til tveggja sólarhringa.', r: ['tar_born'] },
      { n: 'Bati', h: 'Líkaminn hreinsar', x: 'Flestar bakteríusýkingar ganga líka yfir af sjálfu sér á einni til tveimur vikum.', r: ['tar_jama'] },
    ],
    smatt: 'Slæmur verkur, ljósfælni eða verri sjón er ekki venjuleg tárubólga og þarf að skoða strax. Það á líka við ef rautt auga kemur hjá þeim sem notar linsur.',
  },
  einkenni: [
    { id: 'rodi', n: 'Rautt auga', p: [0.25, 6.65, 0.95], x: 'Roðinn er dreifður um hvítuna.', kedja: ['Æðar í tárunni víkka.', 'Bólguboð berast frá sýktum frumum.', 'Veira eða baktería sýkir þekjuna.'], b: '302', r: ['tar_born'] },
    { id: 'utferd', n: 'Útferð', p: [-0.25, 6.6, 0.95], x: 'Hún er vatnskennd við veiru en þykk og gulgræn við bakteríur.', kedja: ['Vökvi og hvítfrumur leka út á yfirborðið.', 'Æðarnar eru víðar og lekar.', 'Bólga er í tárunni.'], r: ['tar_born'] },
    { id: 'kladi', n: 'Kláði í báðum augum', p: [0, 6.75, 0.95], x: 'Þetta er einkennandi fyrir ofnæmi og er ekki smitandi.', kedja: ['Histamín ertir taugaenda og víkkar æðar.', 'Mastfrumur í tárunni losa histamín.', 'IgE-mótefni bindast frjókornum eða öðrum ofnæmisvaka.'], b: 'Ja 601–603', r: ['tar_jama', 'tar_born'] },
  ],
  maeling: {
    h: 'Veira, baktería eða ofnæmi?', x: 'Einkennin gefa vísbendingu en skera ekki alltaf úr.', r: ['tar_greining'],
    lidir: [
      { id: 'veira', n: 'Bendir til veiru', heil: 'Tært auga.', x: 'Vatnskennd útferð, hálsbólga, bólginn eitill við eyra eða smit í kringum mann. Hjá fullorðnum er veira í um 78% tilvika.', r: ['tar_greining', 'tar_born'], s: 0.75 },
      { id: 'bakteria', n: 'Bendir til bakteríu', heil: 'Tært auga.', x: 'Þykk, gulgræn útferð og augnlok límd saman að morgni. Hjá börnum eru bakteríur í um 71% tilvika.', b: '302', r: ['tar_greining', 'tar_born'], s: 1.25 },
      { id: 'ofnaemi', n: 'Bendir til ofnæmis', heil: 'Tært auga.', x: 'Mikill kláði í báðum augum í einu.', b: 'Ja 601–603', r: ['tar_jama', 'tar_born'], s: 2 },
    ],
  },
  kedja: ['Veira, baktería eða ofnæmisvaki', 'Bólguboð í tárunni', 'Æðar víkka og leka', 'Roði, útferð og kláði'],
  lyf: [{ id: 'loratadin', skref: 'Viðtakinn', hlekkur: 1 }, { id: 'cetirizin', skref: 'Viðtakinn', hlekkur: 1 }],
  inngrip: [
    { id: 'hreint', n: 'Hreinar hendur og eigið handklæði', hlekkur: 0, an: 3, med: 7, h: 'Hitt augað sleppur', x: 'Veiran berst með höndum og hlutum. Handþvottur rýfur leiðina, bæði í hitt augað og til annarra.', r: ['tar_born'] },
    { id: 'dropar', n: 'Sýkladrepandi augndropar', hlekkur: 0, an: 5, med: 6, h: 'Bakteríum fækkar', x: 'Þeir flýta aðeins fyrir bata við bakteríusýkingu. Á veirur og ofnæmi virka þeir ekki.', b: 'RD 667', r: ['tar_syklalyf', 'tar_jama'] },
  ],
  spurn: [
    { q: 'Hvers vegna verður augað rautt?', o: ['Æðar í tárunni víkka', 'Lithimnan skiptir um lit', 'Blóð lekur úr sjónhimnunni', 'Hornhimnan þykknar'], x: 'Æðarnar eru alltaf til staðar en sjást varla í heilbrigðu auga.', b: '302' },
    { q: 'Hvað bendir helst til ofnæmis?', o: ['Kláði í báðum augum', 'Gulgræn útferð', 'Bólginn eitill við eyra', 'Hálsbólga'], x: 'Histamín veldur kláðanum.', b: 'Ja 601–603', r: ['tar_jama'] },
    { q: 'Hvaða veirur eru algengasta orsökin?', o: ['Adenóveirur', 'HPV', 'Lifrarbólguveirur', 'Hlaupabóluveiran'], x: 'Þær smitast auðveldlega með höndum.', r: ['tar_born'] },
    { q: 'Hvenær þarf að skoða rautt auga strax?', o: ['Þegar sjónin versnar eða verkurinn er slæmur', 'Þegar það klæjar', 'Þegar það vöknar', 'Þegar bæði augun eru rauð'], x: 'Þá getur meira verið að en tárubólga.', r: ['tar_born'] },
  ],
  visb: ['Hún fer oft úr öðru auganu í hitt.', 'Augnlokin geta límst saman á nóttunni.', 'Hvítan er ekki lengur hvít.', 'Bólga í himnunni utan á auganu.'],
}
