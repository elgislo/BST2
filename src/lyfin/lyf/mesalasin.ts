import { HOFUD, KVID, MAGI } from '../aukaverkanir'
import { munnur, THVAG } from '../gogn'
import type { Lyfjagogn } from '../gerd'

const LYF = '#ffae3a', DIGUR = ['botnristill', 'risristill', 'thverristill', 'fallristill']

export const mesalasin: Lyfjagogn = {
  id: 'mesalasin', n: 'Mesalasín', efni: 'Mesalasín (5-ASA)', serheiti: ['Asacol', 'Pentasa'], flokkur: 'melting', lina: 'Sáraristilbólga', litur: LYF, stadbundid: 'Lyfið verkar á slímhúð ristilsins',
  ferd: [
    { ...munnur('Taflan er með húð sem þolir sýru', 'Lyfið er virki helmingur súlfasalasíns, án súlfahlutans. Án húðarinnar myndi það frásogast ofarlega í þörmunum og ná aldrei niður í ristil.'), b: '462; GG 1354, 1355' },
    { id: 'tharmar', n: 'Smágirni', h: 'Húðin leysist neðst í smágirni', x: 'Ein gerð losnar þegar sýrustigið hækkar neðst í smágirninu. Önnur gerð losar lyfið jafnt og þétt alla leiðina og þá frásogast meira af því.', b: 'GG 21, 1355, 1356; RD 126', vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: ['asgorn', 'dausgorn'] },
    { id: 'ristill', n: 'Ristill', h: 'Verkar á slímhúðina', x: 'Aðeins um fjórðungur frásogast úr ristlinum. Styrkurinn í þarminum verður því mjög hár. Lyfið er líka til sem stíll eða innhelling beint í endaþarminn.', b: 'GG 1356; RD 127', vegur: 'ristill', fra: 'virkt', til: 'virkt', lif: DIGUR },
    { id: 'nyru', n: 'Út aftur', h: 'Mest fer út með hægðum', x: 'Það litla sem frásogast fær asetýlhóp í þarmaveggnum og lifrinni og fer út með þvagi.', b: 'GG 1356', vegur: 'nyru', fra: 'virkt', til: 'ovirkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'ristill', n: 'Ristill', p: [-0.98, 1.1, 0.5], hl: -80, lif: DIGUR, d: 10, m: 'Fleiri ná bata', an: { h: 'Sáraristilbólga', x: 'Slímhúðin í ristlinum er bólgin og sár. Bólgan kemur í köstum. Á lyfleysu náðu 17 af 100 bata.', b: 'GG 1351', r: ['mesind'] }, med: { h: '29 af 100 náðu bata', x: 'Þetta er samantekt 11 rannsókna á 2.387 manns með væga eða miðlungs bólgu. Ekki er vitað nákvæmlega hvernig lyfið verkar. Í tilraunum hefur það meðal annars dregið úr bólguboðefnum og hreinsað sindurefni, en ekkert af því hefur verið staðfest sem skýringin.', b: 'GG 1354, 1355; RD 406', r: ['mesind'] } },
    { id: 'kost', n: 'Ný köst', p: [0.9, 1.3, 0.5], hl: 80, lif: DIGUR, d: 9, m: 'Færri köst', an: { h: '55 af 100 fengu nýtt kast', x: 'Þetta var á lyfleysu, innan árs frá því bólgan hjaðnaði.', r: ['mesvid'] }, med: { h: '37 af 100', x: 'Samantekt 8 rannsókna á 1.555 manns.', r: ['mesvid'] } },
    { id: 'coxib', n: 'Ólíkt öðrum bólgulyfjum', p: MAGI, hl: 90, d: 8, m: 'Ekki COX-hemill', an: { h: 'Venjuleg bólgulyf geta gert illt verra', x: 'Íbúfen og skyld lyf hindra COX-ensím og geta aukið þarmabólgu.', b: 'GG 1354' }, med: { h: 'Annar verkunarmáti', x: 'Mesalasín er skylt aspiríni, en áhrifin í ristlinum virðast ekki koma til af því að COX sé hindrað.', b: 'GG 1354' } },
  ],
  auka: [
    { id: 'hofud', n: 'Höfuðverkur', p: HOFUD, tala: 'Tíðni ekki gefin upp', h: 'Ein algengasta aukaverkunin', x: 'Aukaverkanir eru yfirleitt fáar og vægar.', b: 'GG 1356' },
    { id: 'melting', n: 'Meltingaróþægindi', p: KVID, tala: 'Lítill eða enginn munur', hopur: 'Samantekt 5 rannsókna á 1.132 manns, í hálft til eitt ár.', rh: ['mesvid'], h: 'Svipað og á lyfleysu', x: 'Vindgangur, kviðverkir, ógleði og niðurgangur voru algengustu óþægindin í báðum hópum.', b: 'GG 1356', r: ['mesind', 'mesvid'] },
    { id: 'utbrot', n: 'Útbrot', p: [-1.45, 2.1, 0.5], tala: 'Tíðni ekki gefin upp', h: 'Útbrot á húð', x: 'Útbrot eru meðal algengustu aukaverkana.', b: 'GG 1356' },
    { id: 'nyru', n: 'Bólga í nýrum', p: [-0.55, 1.8, -0.4], alv: true, tala: 'Um 1 af 400 á ári', hopur: 'Rannsóknir þar sem nýrnastarfsemi var mæld reglulega.', rh: ['mesnyru'], h: 'Millivefsbólga í nýrum', x: 'Hún kemur oftast fram á fyrsta árinu en getur komið árum síðar. Einkennin eru óljós og því getur hún farið fram hjá fólki lengi. Hún virðist ekki tengjast skammtinum.', b: 'GG 1356; RD 406', r: ['mesnyru'] },
    { id: 'medganga', n: 'Meðganga', p: [0, 0.35, 0.7], tala: 'Enginn marktækur munur', hopur: 'Sjö rannsóknir á konum með þarmabólgu, 642 á 5-ASA lyfjum.', rh: ['sszfost'], h: 'Ekki sýnt fram á fósturskaða', x: 'Fæðingargallar voru ekki marktækt fleiri, en rannsóknirnar eru litlar.', b: 'GG 1356', r: ['sszfost'] },
  ],
  spurn: [
    { q: 'Af hverju er mesalasín með húð sem þolir sýru?', o: ['Svo það frásogist ekki áður en það nær í ristilinn', 'Svo maginn verði ekki fyrir ertingu', 'Svo það endist lengur í blóðinu', 'Svo lifrin brjóti það ekki niður'], x: 'Lyfið verkar á slímhúð ristilsins. Án húðarinnar færi það í blóðið ofarlega í þörmunum.', b: 'GG 1354, 1355' },
    { q: 'Hvernig er mesalasín skylt súlfasalasíni?', o: ['Það er virki helmingur þess', 'Það er súlfahluti þess', 'Það er niðurbrotsefni úr lifur', 'Þau eru óskyld'], x: 'Bakteríur klippa súlfasalasín í súlfapýridín og 5-ASA. 5-ASA er virka efnið í þarmabólgu.', b: 'GG 1354' },
    { q: 'Hvar er mest af lyfinu?', o: ['Inni í ristlinum', 'Í blóðinu', 'Í lifrinni', 'Í nýrunum'], x: 'Aðeins lítill hluti frásogast og mest fer út með hægðum.', b: 'GG 1356' },
  ],
}
