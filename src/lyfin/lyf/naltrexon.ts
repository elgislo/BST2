import { HOFUD, MAGI } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { hjarta, munnur } from '../gogn'

const LYF = '#7fd8c8', NAL = '#5fd0ff', OPI = '#ffc23d', MU = '#7f8fe0', LIFUR: [number, number, number] = [-0.6, 2.7, 0.75]
const HORN = { fra: [0.8, 0.8, 14] as [number, number, number], a: [0.4, 0, 0] as [number, number, number] }

export const naltrexon: Lyfjagogn = {
  id: 'naltrexon', n: 'Naltrexón', efni: 'Naltrexón', flokkur: 'heili', lina: 'Áfengis- og ópíóíðafíkn', litur: LYF,
  systur: [['Nalmefen'], 'RD 558'],
  ferd: [
    { ...munnur('Tafla', 'Ólíkt naloxóni heldur naltrexón virkni sinni þegar það er gleypt.'), b: 'GG 512' },
    { id: 'lifur', n: 'Lifur', h: 'Breytist í annað mótlyf', x: 'Lifrin breytir hluta lyfsins í naltrexól. Það er líka mótlyf og endist lengur en naltrexón.', b: 'GG 512', vegur: 'lifur', fra: 'virkt', til: 'virkt', lif: ['lifur'] },
    hjarta(),
    { id: 'heili', n: 'Heili', h: 'Situr á ópíóíðaviðtökum', x: 'Lyfið sest á μ-viðtaka og fleiri ópíóíðaviðtaka í heilanum. Áhrifin endast nær sólarhring, mun lengur en naloxóns.', b: 'GG 512; RD 558', vegur: 'heili', fra: 'virkt', til: 'virkt', lif: ['heili'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Sætið', g: 'vefur', sena: 'Motlyfid', ked: 'saeti', horn: HORN, h: 'Naltrexón tekur sætið', x: 'Það situr í sama sæti og ópíóíðar en kveikir ekki á viðtakanum. Ef ópíóíði er tekinn kemst hann ekki að og vellíðanin kemur ekki.', b: 'RD 558; GG 512', r: ['nalbygg'], an: ['Ópíóíðinn heldur opnu', 'Ópíóíði sest í viðtakann og opnar hann að innan. Þá virkjast G-prótein sem hemur taugafrumuna.', 'RD 551', ['nalfen']], lykill: [[MU, 'μ-viðtaki'], ['#c58af0', 'Hlutinn sem hreyfist'], ['#4fb878', 'G-prótein'], [OPI, 'Ópíóíði'], [NAL, 'Naloxón, ekki naltrexón', { medLyfi: true }]], smatt: [['Myndin sýnir naloxón, ekki naltrexón. Lyfin eru mjög lík og sitja í sama sæti, en engin bygging er til af naltrexóni á μ-viðtakanum.', ['nalbygg']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  kedjur: {
    saeti: [['Ópíóíði sest í viðtakann.', 'Hann opnast að innan.', 'G-prótein virkjast.', 'Vellíðan og deyfing.'], ['Naltrexón situr í sætinu.', 'Ópíóíðinn kemst ekki að.', 'Viðtakinn helst lokaður.', 'Engin vellíðan af ópíóíðanum.']],
  },
  ahrif: [
    { id: 'afengi', n: 'Löngun í áfengi', p: [-0.2, 7.6, 0.6], hl: -90, lif: ['heili'], d: 8, m: 'Minni löngun', an: { h: 'Áfengi losar endorfín', x: 'Hluti vellíðunarinnar af áfengi kemur frá eigin ópíóíðum líkamans.', b: 'RD 636; GG 642' }, med: { h: 'Færri falla í mikla drykkju', x: 'Af hverjum 11 sem fengu lyfið féll einum færri aftur í mikla drykkju en á lyfleysu. Samantekt 118 rannsókna.', b: 'GG 642', r: ['ntxalk'] } },
    { id: 'opi', n: 'Ópíóíðar', p: [0.05, 6.6, 0.3], hl: 90, sv: 'heilastofn', m: 'Ópíóíðar verka ekki', an: { h: 'Hætta á falli', x: 'Eftir afeitrun er hætta á að fólk taki ópíóíða aftur.', b: 'RD 558' }, med: { h: 'Engin vellíðan', x: 'Ef ópíóíði er tekinn kemur engin vellíðan. Eftir stærri skammt endist vörnin í allt að tvo sólarhringa.', b: 'GG 512; RD 558' } },
  ],
  auka: [
    { id: 'ogledi', n: 'Ógleði', p: MAGI, tala: 'Um 1,7 sinnum algengari en á lyfleysu', rh: ['ntxalk'], h: 'Algengasta aukaverkunin', x: 'Hún er algengari hjá konum en körlum og dvínar ef fólk heldur sig frá áfengi.', b: 'GG 643' },
    { id: 'frahvorf', n: 'Snögg fráhvörf', p: HOFUD, alv: true, tala: 'Ef ópíóíðar eru í líkamanum', h: 'Ópíóíðanum er ýtt burt', x: 'Hjá fólki sem notar ópíóíða koma fráhvörf strax. Þess vegna er lyfið gefið eftir afeitrun.', b: 'RD 558; GG 643' },
    { id: 'verkir', n: 'Verkjalyf verka ekki', p: [0.95, 3.6, 0.6], tala: 'Á meðan lyfið er í líkamanum', h: 'Ópíóíðar deyfa ekki', x: 'Morfín og skyld verkjalyf ná ekki til viðtakanna.', b: 'RD 558' },
    { id: 'lifur', n: 'Lifrarskemmd', p: LIFUR, alv: true, tala: 'Við of mikið magn', h: 'Lifrin þolir ekki of mikið', x: 'Of mikið af lyfinu getur skemmt lifrina. Það er ekki gefið fólki með lifrarbilun eða bráða lifrarbólgu.', b: 'GG 643' },
  ],
  spurn: [
    { q: 'Hvað gerir naltrexón á μ-viðtakanum?', o: ['Situr í sætinu án þess að kveikja á honum', 'Kveikir á honum að fullu', 'Kveikir á honum að hluta', 'Brýtur hann niður'], x: 'Það er mótlyf, eins og naloxón.', b: 'RD 558' },
    { q: 'Hvernig er naltrexón frábrugðið naloxóni?', o: ['Það virkar sem tafla og endist lengur', 'Það er örvi', 'Það virkar aðeins í nefi', 'Það verkar á aðra viðtaka'], x: 'Áhrifin endast nær sólarhring.', b: 'GG 512' },
    { q: 'Af hverju getur naltrexón dregið úr áfengisdrykkju?', o: ['Áfengi losar eigin ópíóíða líkamans', 'Það brýtur niður áfengi', 'Það veldur ógleði af áfengi', 'Það hægir á upptöku áfengis'], x: 'Lyfið hindrar þann hluta vellíðunarinnar.', b: 'RD 636; GG 642' },
    { q: 'Af hverju er naltrexón gefið eftir afeitrun?', o: ['Annars koma snögg fráhvörf', 'Það virkar ekki fyrr', 'Það skemmir lifrina annars', 'Það veldur svefnleysi'], x: 'Það ýtir ópíóíðum sem eru í líkamanum burt.', b: 'RD 558' },
  ],
}
