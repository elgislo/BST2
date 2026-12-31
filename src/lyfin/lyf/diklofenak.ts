import { MAGI } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { hjarta, HJ, munnur, SMA, THVAG } from '../gogn'

const LYF = '#ffd06a'

export const diklofenak: Lyfjagogn = {
  id: 'diklofenak', n: 'Díklófenak', efni: 'Díklófenak', serheiti: ['Voltaren'], flokkur: 'verkir', lina: 'Verkir og bólga', litur: LYF,
  ferd: [
    { ...munnur('Tafla, hlaup eða augndropar', 'Díklófenak er eitt mest notaða bólgueyðandi verkjalyfið í Evrópu. Það er líka til sem hlaup á húð.'), b: '462; GG 986' },
    { id: 'tharmar', n: 'Þarmar', h: 'Helmingurinn kemst í blóðið', x: 'Lifrin brýtur mikið niður strax í fyrstu umferð, svo aðeins um 50% komast út í blóðið. Úr hlaupi á húð berst lyfið að mestu í liðinn með blóðinu, ekki beint.', b: 'GG 965, 987', vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
    { id: 'lifur', n: 'Lifur', h: 'CYP2C brýtur það niður', x: 'Magnið í blóðinu helmingast á 1 til 4 tímum. Lyfið safnast þó í liðvökvann, og þar varir verkunin lengur.', b: 'GG 965, 987', vegur: 'lifur', fra: 'virkt', til: 'ovirkt', lif: ['lifur'] },
    hjarta(' Lyfið er að mestu bundið próteinum í blóðinu.'),
    { id: 'nyru', n: 'Út aftur', h: 'Þvag og gall', x: 'Um 65% niðurbrotsefnanna fara út með þvagi og 35% með gallinu.', b: 'GG 987', vegur: 'nyru', fra: 'ovirkt', til: 'ovirkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Ensímið', g: 'mark', h: 'Prostaglandín verða ekki til', x: 'Díklófenak sest í vasa sýklóoxýgenasans og lokar honum. Arakídonsýra kemst ekki að og prostaglandín sem kalla fram verk, hita og bólgu verða ekki til. Það hittir COX-2 nær jafn sértækt og selekoxíb.', b: 'GG 965, 986', r: ['diklbygg'], an: ['COX býr til prostaglandín', 'Þegar vefur skaddast losnar arakídonsýra. COX-ensímin breyta henni í prostaglandín sem gera verkjataugar næmari.', 'GG 961'], smatt: [['Raunveruleg bygging COX-2 úr mús með díklófenaki, skorin í tvennt.', ['diklbygg']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  mark: { skra: 'diklofenak', teg: 'ensim', kol: LYF, skali: 0.86, y: 0.25, litir: ['#d88a52', '#8a4a22', '#f0c49a'], n: ['COX-2', [1.3, 1.1, 0.4], 50], inn: ['#8fd0ff', 'Arakídonsýra'], ut: ['#ffd84a', 'Prostaglandín'], lyf: ['Díklófenak', -110], fra: [-3, -1.6, 0.9], til: [3.1, 1.2, 0.9] },
  ahrif: [
    { id: 'lidir', n: 'Liðir', p: [0.85, -2.6, 0.5], hl: 80, lif: [], d: 8, m: 'Minni verkur og bólga', med: { h: 'Liðagigt, slitgigt og fleira', x: 'Lyfið er notað við liðagigt, slitgigt, hryggikt, tíðaverkjum og mígreni.', b: 'GG 987' } },
  ],
  auka: [
    { id: 'magi', n: 'Magi', p: MAGI, tala: '20 af 100', h: 'Óþægindi í maga', x: 'Um 2 af 100 hætta á lyfinu vegna þeirra. Alvarleg áhrif á maga og görn voru álíka algeng og af selekoxíbi.', b: 'GG 987' },
    { id: 'hjarta', n: 'Hjarta', p: HJ, tala: 'Áhætta', h: 'Hjartaáföll og heilablóðföll', x: 'Sama viðvörun gildir og um önnur bólgueyðandi lyf af þessari gerð.', b: 'GG 987' },
    { id: 'lifur', n: 'Lifur', p: [-0.55, 2.7, 0.8], tala: '5 til 15 af 100', h: 'Lifrarensím hækka', x: 'Oftast lítið og gengur til baka.', b: 'GG 987' },
  ],
  spurn: [
    { q: 'Hvaða ensím lokar díklófenak?', o: ['Sýklóoxýgenasa (COX)', 'Lípóxýgenasa', 'Fosfólípasa', 'Asetýlkólínesterasa'], x: 'Einkum COX-2.', b: 'GG 986' },
    { q: 'Hvers vegna varir verkunin lengur en helmingunartíminn segir?', o: ['Lyfið safnast í liðvökvann', 'Lifrin brýtur það ekki niður', 'Það binst DNA', 'Það er forlyf'], x: 'Þar helst það lengur en í blóðinu.', b: 'GG 987' },
  ],
}
