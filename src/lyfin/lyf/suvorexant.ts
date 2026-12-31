import { HOFUD } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { hjarta, munnur, SMA } from '../gogn'

export const suvorexant: Lyfjagogn = {
  id: 'suvorexant', n: 'Súvórexant', efni: 'Súvórexant', serheiti: ['Belsomra'], flokkur: 'heili', lina: 'Svefn', litur: '#7f8fd8',
  ferd: [
    { ...munnur('Tafla sem er kyngt', 'Súvórexant var fyrsta svefnlyfið sem lokar fyrir boðefnið orexin. Það kom á markað í Bandaríkjunum árið 2014.', ['suvpk']), b: 'Me 90; RD 577' },
    { id: 'tharmar', n: 'Þarmar', h: 'Frásogast hratt', x: 'Mest er af lyfinu í blóðinu um tveimur tímum eftir töfluna.', r: ['suvpk'], vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
    hjarta(),
    { id: 'heili', n: 'Heili', h: 'Lokar viðtökum vökunnar', x: 'Taugafrumur í undirstúkunni búa til orexin. Þær senda boð til margra kjarna sem halda heilanum vakandi. Lyfið sest á viðtakana sem taka við boðunum.', b: 'GG 303; Me 88', vegur: 'heili', merki: 'Heili', fra: 'virkt', til: 'virkt', lif: ['heili'] },
    { id: 'lifur', n: 'Lifur', h: 'CYP3A brýtur það niður', x: 'Það sem verður til virkar ekki. Lyf sem hamla CYP3A hækka styrkinn í blóðinu og lyf sem örva það lækka hann.', r: ['suvpk'], vegur: 'lifur', fra: 'virkt', til: 'ovirkt', lif: ['lifur'] },
    { id: 'nyru', n: 'Út aftur', h: 'Helst í blóði fram á næsta dag', x: 'Magnið helmingast á um 15 tímum. Um tveir þriðju fara út með hægðum og fjórðungur með þvagi.', r: ['suvpk'], vegur: 'nyru', fra: 'ovirkt', til: 'ovirkt', lif: ['risristill', 'thverristill', 'fallristill', 'nyru'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Viðtakinn', g: 'mark', h: 'Lyfið fyllir vasann', x: 'Súvórexant sest djúpt í vasa OX2-viðtakans, þar sem orexin ætti að setjast. Það heldur viðtakanum kyrrum svo hann getur ekki breytt lögun sinni og kveikt á sér. Það lokar líka OX1-viðtakanum.', b: 'RD 577', r: ['suvbygg'], an: ['Orexin heldur okkur vakandi', 'Á daginn er mikið af orexini í heilanum en lítið á nóttunni. Taugafrumurnar sem búa það til skjóta hraðar í vöku en í svefni. Ef þær vantar verður drómasýki.', 'RD 577; GG 303; Me 88'], smatt: [['Raunveruleg bygging OX2-viðtaka úr mönnum með súvórexanti, skorin í tvennt.', ['suvbygg']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  mark: { skra: 'suvorexant', teg: 'blokki', skali: 0.9, y: 0.4, himna: 1.5, litir: ['#7f8fd8', '#2f3a7a', '#c8d0f4'], n: ['OX2-viðtaki', [1.2, 0.3, 0.4], 60], inn: ['#ffb07a', 'Orexin'], ut: ['#ffe27a', 'Boð'], lyf: ['Súvórexant', -120], uti: 'Utan frumu', inni: 'Inni í taugafrumu' },
  ahrif: [
    { id: 'svefn', n: 'Svefn', p: HOFUD, hl: 90, lif: ['heili'], d: 8, m: 'Betri svefn', an: { h: 'Svefnleysi', x: 'Erfitt er að sofna eða halda svefni. Fyrst er leitað að orsökinni.', b: 'RD 578' }, med: { h: 'Betri svefn í 3 mánuði', x: 'Í tveimur rannsóknum á um 2.000 manns sofnaði fólk fyrr og vakti minna um nóttina en á lyfleysu. Áhrifin héldust í 3 mánuði. Þegar lyfinu var hætt kom svefnleysið ekki verra til baka.', r: ['suvherring'] } },
    { id: 'saman', n: 'Í samanburði', p: [-0.35, 7.3, 0.6], hl: -90, lif: ['heili'], m: 'Mildast af þremur', med: { h: 'Hægast að svæfa', x: 'Í átta rannsóknum á 5.198 manns voru borin saman þrjú lyf sem loka orexinviðtökum. Öll voru betri en lyfleysa, en súvórexant stytti minnst tímann sem það tók að sofna.', r: ['suvnma'] } },
  ],
  auka: [
    { id: 'syfja', n: 'Syfja', p: HOFUD, tala: 'Algengast', h: 'Syfja og þreyta', x: 'Syfja og þreyta eru algengustu aukaverkanirnar. Lyfið er enn í blóðinu morguninn eftir.', r: ['suvkur', 'suvnma'] },
    { id: 'draumar', n: 'Draumar', p: [0.45, 7.6, 0.5], tala: 'Algengt', h: 'Óvenjulegir draumar', x: 'Fólk segir oftar frá skrýtnum draumum en á lyfleysu.', r: ['suvkur'] },
  ],
  spurn: [
    { q: 'Hvað gerir orexin í heilanum?', o: ['Heldur okkur vakandi', 'Svæfir okkur', 'Stýrir matarlyst eingöngu', 'Dregur úr verkjum'], x: 'Mikið er af því á daginn en lítið á nóttunni.', b: 'RD 577' },
    { q: 'Hvað gerir súvórexant við OX2-viðtakann?', o: ['Lokar honum', 'Kveikir á honum', 'Brýtur hann niður', 'Fjölgar honum'], x: 'Lyfið sest í vasann og heldur viðtakanum kyrrum.', r: ['suvbygg'] },
    { q: 'Hvers vegna getur fólk verið syfjað morguninn eftir?', o: ['Lyfið helmingast á um 15 tímum', 'Lyfið safnast í lifrinni', 'Lyfið veldur martröðum', 'Lyfið lækkar blóðsykur'], x: 'Mikið er enn eftir af lyfinu að morgni.', r: ['suvpk'] },
  ],
}
