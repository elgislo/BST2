import { MUNN } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { hjarta, SMA } from '../gogn'

const LYF = '#ffb43c', HALI = '#8fe0c0', BOD = '#ff6a8c'
const START = 'Fólk 5 til 66 ára með vægan astma, í þrjú ár. Alls 7.221 á lyfinu eða lyfleysu.'

export const budesonid: Lyfjagogn = {
  id: 'budesonid', n: 'Búdesóníð', efni: 'Búdesóníð', serheiti: ['Pulmicort', 'Rhinocort', 'Entocort'], flokkur: 'ondun', lina: 'Astmi, innúðasteri', litur: LYF,
  systur: [['Flútíkasón', 'Beklómetasón', 'Mómetasón', 'Síklesóníð'], 'GG 1038, 1047, 1049, 1050'],
  ferd: [
    { id: 'lungu', n: 'Lungu', h: 'Andað beint á staðinn', x: 'Um þriðjungur skammts úr duftinnúðatæki kemst í lungun. Úr eldri úðatækjum var það um helmingi minna.', b: 'GG 1049', r: ['budlunga'], vegur: 'loft', fra: 'virkt', til: 'virkt', lif: ['barki', 'lungu'] },
    { id: 'tharmar', n: 'Þarmar', h: 'Hitt lendir í munni og koki', x: 'Það er gleypt með munnvatninu og fer úr þörmum í lifur.', b: 'GG 1049', vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
    { id: 'lifur', n: 'Lifur', h: 'Lifrin eyðir nær öllu', x: 'Aðeins um 10% af gleypta lyfinu komast óbreytt fram hjá lifrinni. Ensímið CYP3A4 sér um það.', b: 'GG 1049, 1357', r: ['budlunga', 'buditra'], vegur: 'lifur', fra: 'virkt', til: 'ovirkt', hlut: 0.9, lif: ['lifur'] },
    { ...hjarta(' Það sem lungun taka upp fer líka út í blóðið. Þar helmingast það á fáum tímum.', ['buditra']), h: 'Dálítið fer í blóðið' },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Viðtakinn', g: 'mark', h: 'Viðtakinn fer inn í kjarnann', x: 'Lyfið sest í sykursteraviðtakann og þeir fara saman að DNA. Þar þagga þeir niður í NF-κB og minna er lesið af bólgugenum.', b: 'GG 1047, 1048', r: ['budbygg'], an: ['Bólgugenin eru í gangi', 'NF-κB situr á DNA og kveikir á genum fyrir bólguboð. Viðtakinn bíður í umfryminu.', 'GG 1048'], lykill: [[LYF, 'Búdesóníð'], ['#ff8f7a', 'RNA með bólguboðum']], smatt: [['Raunveruleg bygging þess hluta viðtakans úr mönnum sem heldur í lyfið. Kjarninn og NF-κB eru einfölduð.', ['budbygg']]] },
    { t: 'Forðinn', g: 'vefur', sena: 'Fordi', horn: { fra: [0.8, 0.9, 14], a: [0.4, 0.05, 0] }, ked: 'fordi', h: 'Fruman geymir lyfið', x: 'Hún hengir fitusýru á lyfið og þá kemst það ekki út. Lyf með fitusýru fannst í lungum allt að 43 tímum eftir einn skammt.', r: ['budfordi'], an: ['Þekjufruma í berkju með astma', 'Hún sendir frá sér bólguboð. Þau kalla á rauðkyrninga úr blóðinu.', 'GG 1048'], lykill: [[BOD, 'Bólguboð'], [LYF, 'Lyfið', { medLyfi: true }], [HALI, 'Fitusýra', { medLyfi: true }]], smatt: 'Fruman er einfölduð og stærðir ýktar.' },
    { t: 'Berkjan', g: 'vefur', sena: 'Berkja', horn: { fra: [0.4, 0.6, 17], a: [0.2, 0.1, 0] }, h: 'Rauðkyrningum fækkar', x: 'Bjúgur og slím minnka og berkjan verður opnari. Lyfið slakar ekki beint á vöðvanum, svo það stöðvar ekki kast sem er byrjað.', b: 'GG 1048', an: ['Langvinn bólga', 'Rauðkyrningar streyma úr æðinni. Berkjan bólgnar og verður ertin.', 'GG 1048; Ja 626'], lykill: [['#ff7f8c', 'Rauðkyrningar'], ['#c88cff', 'Leukótríen'], ['#ff5fa8', 'Lyfið', { medLyfi: true }]] },
    { t: 'Vikurnar', g: 'timi', horn: { fra: [1.4, 3.4, 18.5], a: [0, 2.6, 0] }, h: 'Bólgan hjaðnar hægt', hluti: 'Vikur', timi: { eining: 'vika', max: 26, bil: [
      { fra: 0, x: 'Bólguefni í slími minnka á nokkrum tímum. Fólk finnur þó lítinn mun strax.', b: 'GG 1048', lysa: [{ id: 'lungu', texti: 'Bólguefni minnka', hlid: 90 }] },
      { fra: 1, x: 'Skemmd þekja grær hægt. Það getur tekið vikur eða mánuði að ná fullum áhrifum á ertnina.', b: 'GG 1048', lysa: [{ id: 'lungu', texti: 'Þekjan grær', hlid: 90 }] },
      { fra: 14, x: 'Hér er lyfinu hætt. Það læknar ekki astma, svo ertnin kemur aftur. Það getur tekið nokkra mánuði ef astminn er vægur.', b: 'GG 1049', lysa: [{ id: 'lungu', texti: 'Ertnin kemur aftur', hlid: 90 }] },
    ] }, smatt: 'Kúrfan sýnir gang mála en er ekki mæling.' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  kedjur: { fordi: [['Þekjufruman verður fyrir áreiti.', 'Bólgugen fara í gang í kjarnanum.', 'Bólguboð berast út í vefinn.', 'Rauðkyrningar safnast fyrir.'], ['Lyfið smýgur inn í frumuna.', 'Fitusýra er hengd á það og það geymist.', 'Fitusýran losnar af smátt og smátt.', 'Lyfið sest á viðtaka og bólguboðum fækkar.']] },
  mark: { skra: 'budesonid', teg: 'stera', skali: 0.66, y: 0.95, litir: ['#7f9bd6', '#36477f', '#cbd8f4'], n: ['Sykursteraviðtaki', [-1.3, 1.5, 0.6], -60], inn: ['#ff8f7a', 'RNA fer út'], lyf: ['Búdesóníð', 60] },
  ahrif: [
    { id: 'lungu', n: 'Lungu', p: [-0.75, 4.1, 0.5], hl: -90, lif: ['lungu'], m: 'Færri slæm köst', an: { h: 'Bólga allan ársins hring', x: 'Astmi er langvinn bólga í berkjum, líka á milli kasta.', b: 'GG 1048' }, med: { h: 'Slæmum köstum fækkaði um tæpan helming', x: 'Af fólki með vægan astma fengu 3,3 af 100 slæmt kast á þremur árum á lyfinu. Á lyfleysu voru það 5,5 af 100.', r: ['budstart'] } },
    { id: 'munnur', n: 'Munnur og kok', p: MUNN, hl: 80, sv: 'blettur', d: 8, m: 'Vörn slímhúðar minnkar', an: { h: 'Örverur búa í munninum', x: 'Sveppurinn Candida er oft þar á meðal. Efni í munnvatni og ónæmisfrumur hemja hann.', b: 'Ja 48, 373' }, med: { h: 'Hluti skammtsins sest þar', x: 'Þá getur sveppurinn náð sér á strik. Minna verður eftir ef munnurinn er skolaður og vatninu spýtt.', b: 'GG 1049, 1051', r: ['budkok'] } },
    { id: 'nyrnahettur', n: 'Nýrnahettur', p: [0.55, 2, 0.1], hl: 80, lif: ['nyrnahettur'], m: 'Lítil áhrif á litlum skömmtum', an: { h: 'Þær búa til kortisól', x: 'Heiladingull stýrir þeim með hormóninu ACTH.', b: 'GG 1050' }, med: { h: 'Stærri skammtar bæla þær', x: 'Lyfið í blóðinu dregur úr ACTH eins og kortisól gerir. Þá búa kirtlarnir til minna sjálfir.', b: 'GG 1050', r: ['budpk'] } },
    { id: 'voxtur', n: 'Vöxtur barna', p: [-0.72, -3.2, 0.3], hl: -80, sv: 'blettur', d: 9, m: 'Aðeins hægari vöxtur', an: { h: 'Bein lengjast í vaxtarlínum', x: 'Sykursterar geta hægt á þeim vexti.', b: '119; GG 1051' }, med: { h: 'Um hálfum sentimetra minna á ári', x: 'Það sást á fyrsta ári meðferðar á innúðasterum. Munurinn óx ekki með hverju ári.', r: ['budvoxtur', 'budhaed'] } },
  ],
  auka: [
    { id: 'sveppur', n: 'Sveppasýking í munni', p: MUNN, af: 1000, ley: 5, lyf: 12, hopur: START, rh: ['budoryggi'], h: 'Hvít skán í munni eða koki', x: 'Sterinn dregur úr vörnum slímhúðarinnar þar sem hann sest. Stærri skammtar auka líkurnar.', b: 'GG 1051', r: ['budoryggi', 'budkok'] },
    { id: 'hals', n: 'Særindi í hálsi', p: [0, 5.35, 0.6], af: 1000, ley: 0, lyf: 25, hopur: 'Fólk frá 12 ára aldri með astma, í 12 vikur. 199 á búdesóníði og 199 á lyfleysu.', rh: ['buddenali'], h: 'Duftið og úðinn erta kokið', x: 'Fimm af 199 fundu fyrir þessu á lyfinu en enginn á lyfleysu.', r: ['buddenali'] },
    { id: 'haesi', n: 'Hæsi', p: [0, 5.3, 0.62], tala: 'Allt að 40 af 100', hopur: 'Hæsta tala um innúðastera almennt. Í rannsóknum er hún oft mun lægri.', h: 'Raddböndin slappast', x: 'Lyf sem sest á barkakýlið rýrir raddböndin. Fólk sem notar röddina mikið tekur helst eftir því.', b: 'GG 1051', r: ['budlangt'] },
    { id: 'voxtur', n: 'Hæð barna', kort: 'voxtur', tala: 'Um 1,2 cm lægri', hopur: '943 börn sem tóku lyfið, annað lyf eða lyfleysu í 4 til 6 ár. Hæðin var mæld um 25 ára aldur.', rh: ['budhaed'], h: 'Munurinn hélst fram á fullorðinsár', x: 'Hann kom fram á fyrstu tveimur árunum og jókst ekki eftir það.', r: ['budhaed'] },
    { id: 'nyrnahettur', n: 'Kortisólskortur', kort: 'nyrnahettur', alv: true, tala: 'Um 1,7 af 1.000', hopur: 'Kóreskt fólk á innúðasterum. Hjá öðrum með sömu lungnasjúkdóma voru það 0,5 af 1.000.', rh: ['budnyrna'], h: 'Fylgir helst stórum skömmtum', x: 'Þá geta nýrnahetturnar verið of seinar í gang ef lyfinu er hætt skyndilega. Margir í rannsókninni höfðu líka tekið stera í töflum.', b: 'GG 1050', r: ['budnyrna'] },
    { id: 'lungnabolga', n: 'Lungnabólga', p: [0.6, 3.9, 0.8], alv: true, ley: 3, lyf: 3, hopur: '7.042 með langvinna lungnateppu, úr sjö rannsóknum í 6 mánuði eða lengur.', rh: ['budlungnab'], h: 'Á við langvinna lungnateppu', x: 'Þessi samantekt sýndi engan mun. Nýrri samantekt á öllum innúðasterum sýndi þó um 1,5-falda hættu og mesta á flútíkasóni og beklómetasóni.', b: 'GG 1051', r: ['budlungnab', 'budnet'] },
    { id: 'milliverkun', n: 'Lyf sem hindra CYP3A4', p: [-0.62, 2.9, 0.75], alv: true, tala: 'Fjórfalt meira í blóði', hopur: '10 heilbrigðir sem tóku líka sveppalyfið ítrakónazól í fimm daga.', rh: ['buditra'], h: 'Lifrin nær ekki að eyða lyfinu', x: 'Eigið kortisól lækkaði um 43% yfir daginn. Rítónavír og fleiri lyf hindra sama ensím.', r: ['buditra'] },
    { id: 'medganga', n: 'Meðganga', p: [0, 0.6, 0.8], tala: 'Engin aukin hætta sást', hopur: '6.105 þunganir þar sem innúðasterar voru notaðir fyrir þungun. Rúmur þriðjungur hélt áfram.', rh: ['budmed'], h: 'Astminn sjálfur skiptir líka máli', x: 'Fæðingargallar og fyrirburafæðingar voru ekki marktækt algengari hjá þeim sem héldu áfram.', r: ['budmed'] },
  ],
  spurn: [
    { q: 'Hvers vegna fer lítið af gleyptu búdesóníði út í líkamann?', o: ['Lifrin brýtur það niður strax', 'Það leysist ekki upp', 'Maginn eyðir því með sýru', 'Það festist í tönnunum'], x: 'Um 90% hverfa í fyrstu ferð um lifrina.', b: 'GG 1049, 1357' },
    { q: 'Hvernig heldur fruman búdesóníði lengur í lungunum?', o: ['Hún hengir fitusýru á það', 'Hún pakkar því í DNA', 'Hún breytir því í kortisól', 'Hún dælir því í slímið'], x: 'Lyf með fitusýru kemst ekki út. Þegar hún losnar verður lyfið aftur virkt.', r: ['budfordi'] },
    { q: 'Hvers vegna stöðvar innúðasteri ekki astmakast?', o: ['Hann slakar ekki beint á vöðvanum', 'Hann herpir berkjurnar', 'Hann kemst ekki í lungun', 'Hann lokar beta-viðtökum'], x: 'Hann dregur úr bólgu og það tekur tíma.', b: 'GG 1048' },
    { q: 'Hvers vegna er munnurinn skolaður eftir innúðastera?', o: ['Til að minnka líkur á sveppasýkingu', 'Til að lyfið frásogist betur', 'Til að vernda glerung fyrir sýru', 'Til að virkja lyfið'], x: 'Hluti skammtsins sest í munn og kok og veikir varnir þar.', b: 'GG 1049, 1051' },
  ],
}
