import { HOFUD, KVID } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { hjarta, munnur, SMA, THVAG } from '../gogn'

const LYF = '#ff9ad0'

export const pramipexol: Lyfjagogn = {
  id: 'pramipexol', n: 'Pramipexól', efni: 'Pramipexól', serheiti: ['Sifrol'], flokkur: 'heili', lina: 'Parkinsonsveiki', litur: LYF,
  systur: [['Rópíníról', 'Brómókriptín', 'Kabergólín'], 'RD 524, 526'],
  ferd: [
    { ...munnur('Tafla', 'Pramipexól líkir eftir dópamíni. Ólíkt levódópa þarf heilinn ekki að breyta því fyrst.'), b: '462; GG 616, 617' },
    { id: 'tharmar', n: 'Þarmar', h: 'Frásogast vel', x: 'Meira en 90% af lyfinu komast í blóðið.', b: 'GG 617, 1964', vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
    { ...hjarta(' Lítið af lyfinu binst próteinum í blóðinu.'), b: '367; GG 1964' },
    { id: 'nyru', n: 'Út aftur', h: 'Nýrun skila því óbreyttu', x: 'Um 90% fara óbreytt út með þvagi. Áhrifin vara lengur en af levódópa, 8 til 24 tíma.', b: 'GG 617, 1964', vegur: 'nyru', fra: 'virkt', til: 'virkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Viðtakinn', g: 'mark', h: 'Lyfið kemur í stað dópamíns', x: 'Pramipexól sest í dópamínvasann á D2-viðtökum og ræsir þá eins og dópamín. Það binst sterkast D3-viðtakanum en snertir varla D1. Það vinnur á viðtökunum sjálfum, svo það virkar þótt taugafrumurnar sem búa til dópamín séu dánar.', b: 'GG 358, 616, 617', r: ['prabygg'], an: ['Dópamínið þverr', 'Í Parkinsonsveiki deyja taugafrumur sem senda dópamín til djúpkjarnanna. Viðtakarnir þar eru enn til staðar en fá of lítið boð.', 'GG 609, 616'], smatt: [['Raunveruleg bygging D3-viðtaka úr mönnum með pramipexóli og G-próteini.', ['prabygg']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  mark: { skra: 'pramipexol', teg: 'orvi', skali: 0.72, x: 0.3, y: 0.1, himna: 1.5, litir: ['#8f8ad8', '#3a3478', '#cfccf4'], n: ['D3-viðtaki', [1.3, -0.2, 0.3], 60], inn: ['#ffe27a', 'Boð'], lyf: ['Pramipexól', 130], uti: 'Utan frumu', inni: 'Inni í taugafrumu' },
  ahrif: [
    { id: 'hreyfing', n: 'Djúpkjarnar', p: HOFUD, hl: 80, lif: ['heili'], d: 8, m: 'Liprari hreyfingar', med: { h: 'Eins og levódópa', x: 'Lyfið dregur úr einkennum Parkinsonsveiki eins og levódópa. Það hentar vel þegar áhrif levódópa fara að sveiflast.', b: 'GG 617' } },
  ],
  auka: [
    { id: 'svefn', n: 'Heili', p: HOFUD, tala: 'Stundum', h: 'Syfja og svefnköst', x: 'Sumir sofna skyndilega og óvænt, jafnvel undir stýri.', b: 'GG 617' },
    { id: 'rugl', n: 'Heili', p: [0.3, 7.4, 0.5], tala: 'Stundum', h: 'Ofskynjanir og rugl', x: 'Of mikið dópamínboð í öðrum brautum heilans getur valdið ofskynjunum, eins og af levódópa.', b: 'GG 617' },
    { id: 'ogledi', n: 'Magi', p: KVID, tala: 'Algengt', h: 'Ógleði og blóðþrýstingsfall', x: 'Blóðþrýstingur getur fallið þegar staðið er upp. Því er byrjað hægt.', b: 'GG 617' },
  ],
  spurn: [
    { q: 'Hvaða viðtaka ræsir pramipexól sterkast?', o: ['D3', 'D1', 'H1', '5-HT3'], x: 'Það ræsir D2-fjölskylduna, sterkast D3.', b: 'GG 358' },
    { q: 'Hvers vegna virkar lyfið þótt dópamínfrumurnar deyi?', o: ['Það ræsir viðtakana sjálfa', 'Það lífgar frumurnar við', 'Það breytist í dópamín', 'Það hindrar niðurbrot dópamíns'], x: 'Levódópa þarf hins vegar frumur sem breyta því í dópamín.', b: 'GG 617' },
  ],
}
