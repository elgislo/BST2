import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#7a4a2e', 'Litfruma'], ['#3a221c', 'Krabbameinsfruma'], ['#f3b8a0', 'Hyrnisfruma'], ['#b48aff', 'Útfjólublátt ljós'], ['#d0282e', 'Rauðkorn']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [1, 1, 14], a: [0.45, 0, 0] }
export const sortuaexli: Sjukdomur = {
  id: 'sortuaexli', n: 'Sortuæxli', flokkur: 'krabbi', lina: 'Litfruma sem hættir að hlýða', litur: '#c08a5a', leit: 'melanoma húðkrabbamein fæðingarblettur sól ljósabekkir útfjólublátt litfrumur',
  hvar: {
    h: 'Byrjar oftast í húðinni', x: 'Sortuæxli verður til úr litfrumum. Þykktin ræður mestu um hvort það dreifist. Smelltu á stað.', b: '106; Ro 867, 868',
    stadir: [
      { id: 'hud', n: 'Húð', p: [-1.75, 4.3, 0.2], hl: -80, sv: 'blettur', d: 9, m: 'Upptökin', an: { h: 'Litfrumur verja húðina', x: 'Þær sitja neðst í húðþekjunni og búa til litarefnið melanín.', b: '95, 96' }, med: { h: 'Blettur sem breytist', x: 'Mikilvægasta merkið er breyting á lit eða stærð.', b: 'Ro 868' } },
      { id: 'lifur', n: 'Lifur', p: [-0.95, 2.75, 0.6], hl: -90, lif: ['lifur'], d: 8, m: 'Meinvörp', med: { h: 'Frumur setjast að', x: 'Þær berast hingað með blóðinu.', b: 'Ro 868' } },
      { id: 'lungu', n: 'Lungu', p: [0.95, 3.9, 0.45], hl: 90, lif: ['lungu'], m: 'Meinvörp', med: { h: 'Frumur setjast að', x: 'Eitlar, lifur, lungu og heili eru algengir staðir.', b: 'Ro 868' } },
      { id: 'heili', n: 'Heili', p: [0.4, 7.2, 0.4], hl: 90, lif: ['heili'], m: 'Meinvörp', med: { h: 'Frumur setjast að', x: 'Sortuæxli getur dreift sér nánast hvert sem er.', b: 'Ro 868' } },
    ],
  },
  bilun: {
    sena: 'Litfrumur', horn: HORN, lykill: LYKILL,
    heil: { h: 'Litfrumur á víð og dreif', x: 'Stakar litfrumur sitja neðst í húðþekjunni.', b: 'Ro 866; 95' },
    sjuk: { h: 'Stjórnlaus vöxtur', x: 'Frumurnar fylla húðþekjuna og vaxa niður í leðurhúðina.', b: 'Ro 867, 868' },
  },
  framvinda: {
    sena: 'Litfrumur', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Dreifðar litfrumur', x: 'Fjöldi þeirra helst stöðugur.', b: 'Ro 866' },
      { n: 'Skemmd', h: 'Ljós skemmir DNA', x: 'Flestar stökkbreytingar í sortuæxlum bera merki um útfjólublátt ljós.', b: 'Ro 867' },
      { n: 'Til hliðar', h: 'Flatur vöxtur', x: 'Meinið breiðist út í húðþekjunni, oft lengi. Á þessu stigi getur það ekki dreift sér.', b: 'Ro 867' },
      { n: 'Niður', h: 'Hnútur myndast', x: 'Frumurnar vaxa niður í leðurhúðina. Þar bætist við hæfnin til að dreifa sér.', b: 'Ro 867' },
      { n: 'Dreifing', h: 'Út í blóðið', x: 'Frumur komast í æðar og eitla og geta sest að í öðrum líffærum.', b: 'Ro 868' },
    ],
    smatt: 'Flest sortuæxli verða til í húð þar sem enginn blettur var fyrir. Mjög ólíklegt er að tiltekinn fæðingarblettur breytist í sortuæxli.',
  },
  einkenni: [
    { id: 'breyting', n: 'Blettur sem breytist', p: [-1.75, 4.3, 0.2], x: 'Hann stækkar eða skiptir um lit eða lögun.', kedja: ['Litfrumunum fjölgar.', 'Boð um vöxt eru alltaf á.', 'Gen eins og BRAF er stökkbreytt.'], b: 'Ro 867, 868' },
    { id: 'kladi', n: 'Kláði', p: [-1.6, 3.9, 0.35], x: 'Getur komið snemma en oftast finnst ekkert.', kedja: ['Bletturinn er ertur.', 'Frumur vaxa í húðþekjunni.', 'Litfruma er orðin illkynja.'], b: 'Ro 868' },
    { id: 'hnutur', n: 'Hnútur í flötum bletti', p: [2.2, 1.15, 0.35], x: 'Merki um að meinið vaxi niður.', kedja: ['Frumur hlaðast upp í leðurhúðinni.', 'Vöxturinn stefnir nú niður.', 'Ný frumugerð hefur orðið til í meininu.'], b: 'Ro 867' },
  ],
  maeling: {
    h: 'Á hvað er horft?', x: 'Fimm atriði, ABCDE, hjálpa til við að muna hvað gerir blett grunsamlegan. Læknir metur hann og sýni sker úr.', b: '106; Ro 868',
    lidir: [
      { id: 'a', n: 'A: ósamhverfa', heil: 'Báðir helmingar eru svipaðir.', x: 'Helmingarnir eru ólíkir.', b: '106', s: 0.5 },
      { id: 'b', n: 'B: jaðar', heil: 'Jafn og skýr.', x: 'Ójafn, með skörðum eða óskýr.', b: '106', s: 0.5 },
      { id: 'c', n: 'C: litur', heil: 'Einn jafn litur.', x: 'Margir litir í sama bletti.', b: '106; Ro 868', s: 0.5 },
      { id: 'd', n: 'D: þvermál', heil: 'Yfirleitt minna en 6 mm.', x: 'Yfirleitt meira en 6 mm.', b: '106', s: 0.75 },
      { id: 'e', n: 'E: þróun', heil: 'Bletturinn helst eins.', x: 'Stærð, lögun eða litur breytist.', b: '106; Ro 868', s: 0.75 },
    ],
  },
  kedja: ['Útfjólublátt ljós skemmir DNA', 'Litfruma fær varanleg vaxtarboð', 'Meinið vex niður', 'Frumur dreifast með blóði og sogæðum'],
  lyf: [],
  inngrip: [
    { id: 'skurdur', n: 'Skurðaðgerð', hlekkur: 2, an: 2, med: 5, h: 'Meinið tekið í heilu lagi', x: 'Langflest grunn sortuæxli læknast þegar þau eru skorin burt.', b: 'Ro 868' },
    { id: 'markviss', n: 'Lyf gegn BRAF', hlekkur: 1, an: 3, med: 2, h: 'Slökkt á vaxtarboðinu', x: 'Stökkbreytt BRAF segir frumunni stöðugt að fjölga sér. Lyf sem hemur það getur minnkað meinvörp, en aðeins ef þessi stökkbreyting er í meininu.', b: 'Ro 867' },
  ],
  spurn: [
    { q: 'Úr hvaða frumum verður sortuæxli til?', o: ['Litfrumum', 'Hyrnisfrumum', 'Fitufrumum', 'Bandvefsfrumum'], x: 'Flöguþekju- og grunnfrumukrabbamein eru aðrar gerðir.', b: '106' },
    { q: 'Hvenær fær meinið hæfni til að dreifa sér?', o: ['Þegar það vex niður', 'Um leið og það verður brúnt', 'Þegar það vex til hliðar', 'Aldrei'], x: 'Þess vegna er dýptin mæld í millimetrum.', b: 'Ro 867, 868' },
    { q: 'Hvað stendur E fyrir í ABCDE?', o: ['Breytingu með tíma', 'Exem', 'Engan lit', 'Erfðir'], x: 'Á ensku evolving.', b: '106' },
    { q: 'Hvað gerir stökkbreytt BRAF?', o: ['Sendir stöðug boð um vöxt', 'Stöðvar frumuskiptingu', 'Býr til melanín', 'Gerir við DNA'], x: 'Boðin fara um ERK-ferilinn.', b: 'Ro 867' },
  ],
  visb: ['Manneskja hefur oft sólbrunnið illa.', 'Hún tekur eftir nýjum bletti á öxlinni.', 'Jaðarinn er ójafn og litirnir margir.', 'Sýni sýnir illkynja litfrumur.'],
}
