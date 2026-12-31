import { HOFUD, KVID, MUNN } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { hjarta, HJ, munnur, SMA, THVAG } from '../gogn'

const LYF = '#7fe0b0', DOP = '#ff7ad0'

export const klozapin: Lyfjagogn = {
  id: 'klozapin', n: 'Klózapín', efni: 'Klózapín', serheiti: ['Clozaril'], flokkur: 'heili', lina: 'Geðklofi sem svarar ekki öðrum lyfjum', litur: LYF,
  ferd: [
    { ...munnur('Tafla sem er kyngt', 'Klózapín var fyrsta geðrofslyfið sem olli ekki stirðleika. Það er aðeins notað þegar önnur lyf hafa brugðist.'), b: 'RD 596, 602' },
    { id: 'tharmar', n: 'Þarmar', h: 'Rúmur helmingur nýtist', x: 'Um 55% af lyfinu í töflunni komast inn í blóðið.', b: 'GG 1917', vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
    hjarta(' Yfir 95% eru bundin próteinum í blóðinu.'),
    { id: 'heili', n: 'Heili', h: 'Sest á marga viðtaka', x: 'Lyfið binst fastar á H1-, α1-, múskarín- og serótónínviðtaka (5-HT2A) en á D2-viðtaka.', b: 'GG 427', vegur: 'heili', merki: 'Heili', fra: 'virkt', til: 'virkt', lif: ['heili'] },
    { id: 'lifur', n: 'Lifur', h: 'Reykingar flýta niðurbrotinu', x: 'Mest brýtur CYP1A2 lyfið niður. Tóbaksreykur örvar það ensím. Hætti fólk að reykja getur styrkur lyfsins í blóðinu hækkað um helming eða meira á tveimur vikum.', b: 'GG 432, 442', vegur: 'lifur', fra: 'virkt', til: 'ovirkt', lif: ['lifur'] },
    { id: 'nyru', n: 'Út aftur', h: 'Nær ekkert óbreytt', x: 'Innan við 1% fer óbreytt út með þvagi. Magnið helmingast á um 12 tímum.', b: 'GG 1917', vegur: 'nyru', fra: 'ovirkt', til: 'ovirkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Viðtakinn', g: 'mark', h: 'Lyfið í histamínviðtaka', x: 'Klózapín sest á marga viðtaka. Hér situr það í histamínviðtakanum H4, þeim eina sem hefur verið myndaður með lyfinu. H4 örvar það, en H1 lokar það.', b: 'GG 427, 920', r: ['klozbygg'], an: ['Viðtakar í himnunni', 'Viðtakarnir sem lyfið sest á eru allir af sömu gerð: prótein sem liggur sjö sinnum í gegnum himnuna og ber boð inn í frumuna.', 'RD 593'], smatt: [['Raunveruleg bygging H4-viðtaka úr mönnum með klózapíni, skorin í tvennt. Lega í himnunni er reiknuð.', ['klozbygg']]] },
    { t: 'Taugamótin', g: 'vefur', sena: 'Taugamot', horn: { fra: [1.2, 1.2, 13.5], a: [0.45, -0.3, 0] }, ked: 'mot', h: 'Sest laust á D2 og losnar fljótt', x: 'Lyfið sleppir D2-viðtakanum fljótt. Talið er að þess vegna valdi það ekki stirðleika eins og halóperídól.', b: 'RD 596, 599', r: ['quelaus'], an: ['Dópamín ber boð á milli', 'Það losnar úr taugaenda og sest á D2-viðtaka hinum megin. Í geðrofi verða boðin of mörg.', 'RD 593'], lykill: [[DOP, 'Dópamín'], ['#8fb6e8', 'D2-viðtaki'], ['#fff3b0', 'Boð'], [LYF, 'Lyfið', { medLyfi: true }]], smatt: 'Sama mynd og hjá quetíapíni. Viðtakarnir eru stækkaðir mikið og hreyfingin er hægari en í raun.' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  kedjur: { mot: [['Taugaendinn losar mikið dópamín.', 'Það sest á D2-viðtakana.', 'Mörg boð fara áfram.'], ['Lyfið sest á D2-viðtaka.', 'Það losnar fljótt aftur.', 'Boðin verða færri en hverfa ekki.']] },
  mark: { skra: 'klozapin', teg: 'kyrr', skali: 0.95, y: 0.3, himna: 1.5, litir: ['#6fae8a', '#2c5e44', '#bfe2cc'], n: ['H4-viðtaki', [1.2, 0.4, 0.4], 60], inn: ['#ff8a5a', 'Histamín'], lyf: ['Klózapín', -120], uti: 'Utan frumunnar', inni: 'Inni í frumunni' },
  ahrif: [
    { id: 'gedrof', n: 'Geðklofi', p: HOFUD, hl: 90, lif: ['heili'], d: 8, m: 'Virkar þegar önnur lyf hafa brugðist', an: { h: 'Þegar lyfin duga ekki', x: 'Hjá sumum með geðklofa lagast einkennin ekki þótt reynd séu tvö eða fleiri geðrofslyf.', b: 'RD 602' }, med: { h: 'Betra en önnur lyf hjá þessum hópi', x: 'Hjá 268 manns sem höfðu ekki svarað þremur geðrofslyfjum batnaði 30 af 100 á klózapíni en 4 af 100 á klórprómazíni. Bæði ofskynjanir og deyfð lagaðist.', b: 'GG 419', r: ['klozkane'] } },
    { id: 'aevi', n: 'Lífslíkur', p: HJ, hl: -90, lif: ['hjarta'], m: 'Færri dóu', med: { h: 'Lægst dánartíðni', x: 'Í finnskri skrá yfir 66.881 manns með geðklofa var dánartíðnin lægst hjá þeim sem tóku klózapín. Lyfið dregur líka úr sjálfsvígum.', b: 'RD 597', r: ['klozfin'] } },
  ],
  auka: [
    { id: 'kyrningar', n: 'Kyrningaleysi', p: [0.25, 3.2, 0.6], alv: true, tala: 'Tæplega 1 af 100', h: 'Hvítu blóðkornin hverfa', x: 'Ónæmiskerfið ræðst á kyrningana. Hættan er mest fyrstu sex mánuðina, einkum í 2. og 3. mánuði. Þess vegna er fylgst reglulega með blóðinu. Sé lyfinu hætt strax gengur þetta til baka.', b: 'GG 442; RD 601–602' },
    { id: 'flog', n: 'Flog', p: HOFUD, tala: '3 til 5 af 100 á ári', h: 'Fer eftir skammti', x: 'Klózapín er eina nýrra geðrofslyfið þar sem hættan á flogum vex með skammtinum.', b: 'GG 442' },
    { id: 'slef', n: 'Slef', p: MUNN, tala: 'Algengt', h: 'Munnvatn rennur', x: 'Lyfið örvar M4-múskarínviðtaka. Á sama tíma hindrar það aðra múskarínviðtaka og veldur hægðatregðu.', b: 'GG 428; RD 597' },
    { id: 'thyngd', n: 'Þyngdaraukning', p: KVID, tala: 'Mikil', h: 'Meðal þeirra lyfja sem valda mestri', x: 'H1-viðtakarnir lokast og matarlystin eykst. Blóðsykur og blóðfita hækka líka.', b: 'GG 428, 440, 920' },
    { id: 'thurrkur', n: 'Hægðatregða', p: [0.2, 1.6, 0.8], tala: 'Algengt', h: 'Þarmarnir hægja á sér', x: 'Múskarínviðtakarnir í þörmunum lokast.', b: 'GG 428' },
    { id: 'svimi', n: 'Syfja og svimi', p: [0.1, 7.6, 0.4], tala: 'Algengt', h: 'H1 og α1 lokast', x: 'Syfja og blóðþrýstingsfall þegar fólk stendur upp.', b: 'GG 427–428' },
  ],
  spurn: [
    { q: 'Hvers vegna þarf að fylgjast með blóðinu á klózapíni?', o: ['Hvítu blóðkornin geta horfið', 'Blóðið verður of þykkt', 'Lyfið veldur blæðingum', 'Rauðu blóðkornin stækka'], x: 'Tæplega 1 af 100 fær kyrningaleysi, oftast fyrstu mánuðina.', b: 'GG 442' },
    { q: 'Hvað gerist ef fólk á klózapíni hættir að reykja?', o: ['Styrkur lyfsins í blóði hækkar', 'Lyfið hættir að virka', 'Ekkert breytist', 'Nýrun skila því hraðar'], x: 'Tóbaksreykur örvar CYP1A2. Án hans brotnar lyfið hægar niður.', b: 'GG 442' },
    { q: 'Hvers vegna veldur klózapín sjaldan stirðleika?', o: ['Það losnar fljótt af D2-viðtakanum', 'Það lokar engum viðtökum', 'Það fer ekki inn í heilann', 'Það örvar dópamín'], x: 'Lyf sem sleppa D2 fljótt valda síður hreyfitruflunum.', b: 'RD 599' },
  ],
}
