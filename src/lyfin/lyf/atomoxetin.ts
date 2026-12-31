import { HOFUD } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { hjarta, munnur, SMA, THVAG } from '../gogn'

const LYF = '#7fc8ff'

export const atomoxetin: Lyfjagogn = {
  id: 'atomoxetin', n: 'Atómoxetín', efni: 'Atómoxetín', serheiti: ['Strattera'], flokkur: 'heili', lina: 'ADHD', litur: LYF,
  ferd: [
    { ...munnur('Hylki', 'Atómoxetín er notað við ADHD, eins og metýlfenídat.'), b: '462; RD 626' },
    { id: 'tharmar', n: 'Þarmar', h: 'Mest kemst inn', x: 'Um 63% af lyfinu komast í blóðið hjá flestum, en 94% hjá þeim sem brjóta það hægt niður.', b: 'GG 1905', vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
    { id: 'lifur', n: 'Lifur', h: 'Genin ráða hraðanum', x: 'CYP2D6 brýtur lyfið niður. Hjá flestum helmingast magnið á um 5 tímum, en á um 20 tímum hjá þeim sem hafa lítið virkt CYP2D6.', b: 'GG 159, 409, 1905', vegur: 'lifur', fra: 'virkt', til: 'ovirkt', lif: ['lifur'] },
    hjarta(' Nær allt lyfið er bundið próteinum í blóðinu.'),
    { id: 'nyru', n: 'Út aftur', h: 'Niðurbrotsefnin fara út', x: 'Aðeins 1 til 2% fara óbreytt út með þvagi.', b: 'GG 1905', vegur: 'nyru', fra: 'ovirkt', til: 'ovirkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Ferjan', g: 'mark', h: 'Noradrenalín verður lengur í taugamótunum', x: 'Atómoxetín sest í noradrenalínferjuna (NET) og lokar henni. Noradrenalín verður þá lengur í taugamótabilinu. Lyfið hittir NET mun sterkar en serótónín- og dópamínferjurnar, og nær ekkert á aðra viðtaka.', b: 'GG 406, 410; RD 616', r: ['atobygg'], an: ['Ferjan sogar boðefnið til baka', 'Eftir hvert boð tekur NET noradrenalín aftur inn í taugaendann. Þá lýkur boðinu.', 'RD 214'], smatt: [['Raunveruleg bygging noradrenalínferju úr mönnum með atómoxetíni, skorin í tvennt.', ['atobygg']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  mark: { skra: 'atomoxetin', teg: 'sog', skali: 1, y: -0.35, himna: 1.62, litir: ['#5f8cb0', '#24405e', '#b9d4e8'], n: ['NET', [1.35, -0.9, 0.3], 60], inn: ['#7fd4ff', 'Noradrenalín'], lyf: ['Atómoxetín', -120], uti: 'Taugamótabil', inni: 'Inni í taugaendanum' },
  ahrif: [
    { id: 'athygli', n: 'Heili', p: HOFUD, hl: 80, lif: ['heili'], d: 8, m: 'Betri einbeiting', med: { h: 'ADHD', x: 'Lyfið er notað við ADHD. Það hefur líka verið reynt við þunglyndi en dugar þar síður en eldri þunglyndislyf.', b: 'RD 616, 626' } },
  ],
  auka: [
    { id: 'gen', n: 'Lifur', p: [-0.55, 2.7, 0.8], tala: 'Fáir', h: 'Meira lyf hjá hægum niðurbrjótendum', x: 'Hjá þeim sem hafa lítið virkt CYP2D6 verður margfalt meira af lyfinu í blóðinu.', b: 'GG 159, 1905' },
  ],
  spurn: [
    { q: 'Hvaða ferju lokar atómoxetín helst?', o: ['Noradrenalínferjunni', 'Serótónínferjunni', 'Dópamínferjunni', 'GABA-ferjunni'], x: 'Hinar hittir það mun veikar.', b: 'GG 406' },
    { q: 'Hvað ræður hve lengi lyfið er í blóðinu?', o: ['Hve virkt CYP2D6 er', 'Hve mikið er drukkið', 'Nýrnastarfsemi', 'Líkamshiti'], x: '5 tímar hjá flestum, 20 hjá þeim sem brjóta það hægt niður.', b: 'GG 1905' },
  ],
}
