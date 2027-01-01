import type { Lyfjagogn } from '../gerd'
import { hjarta, HJ } from '../gogn'

const LYF = '#c05070'

export const ebolamotefni: Lyfjagogn = {
  id: 'ebolamotefni', n: 'Ebólumótefni', efni: 'Ansúvimab (mAb114)', serheiti: ['Ebanga'], flokkur: 'syking', lina: 'Ebóla', litur: LYF,
  ferd: [
    { id: 'aed', n: 'Æð', h: 'Dreypi í æð', x: 'Mótefnið er gefið í æð. Það var fyrst einangrað úr manni sem lifði af ebólu árið 1995 og hafði enn mótefni í blóðinu meira en áratug síðar.', r: ['mab114', 'palm'], vegur: 'handleggur', fra: 'virkt', til: 'virkt', lif: [] },
    hjarta(),
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'veira', n: 'Veiran', p: HJ, hl: 90, lif: ['hjarta'], d: 8, m: 'Veiran verður óvirk', an: { h: 'Ebóla er oft banvæn', x: 'Í ebólufaröldrum deyja 25 til 90 af hverjum 100 sem smitast.', r: ['mab114'] }, med: { h: 'Sest á yfirborð veirunnar', x: 'Mótefnið sest á sykurpróteinið á yfirborði veirunnar og gerir hana óvirka. Það hjálpar líka ónæmisfrumum að drepa sýktar frumur.', r: ['mab114'] } },
    { id: 'lif', n: 'Lífslíkurnar', p: [0.6, 1.1, 0.9], hl: 90, lif: [], m: 'Færri deyja', an: { h: 'Með eldra mótefni', x: 'Í Kongó 2018 til 2019 dóu um 50 af hverjum 100 sem fengu eldra mótefnið ZMapp.', r: ['palm'] }, med: { h: 'Um þriðjungur deyr', x: 'Með ansúvimab dóu 35 af hverjum 100. Þrefalda mótefnið REGN-EB3 (Inmazeb: atoltivimab, maftivimab og odesivimab) gaf svipaða útkomu, 34 af hverjum 100. Því fyrr sem meðferð hófst og því minni veira, því betri voru lífslíkurnar.', r: ['palm'] } },
  ],
  auka: [
    { id: 'alv', n: 'Alvarlegar aukaverkanir', p: HJ, alv: true, tala: 'Sjaldgæft', h: 'Fjórar í allri rannsókninni', x: 'Af 681 sjúklingi voru fjórar alvarlegar aukaverkanir taldar geta tengst lyfjunum.', r: ['palm'] },
  ],
  spurn: [
    { q: 'Hvaðan kom ansúvimab?', o: ['Úr manni sem lifði af ebólu', 'Úr músum', 'Úr bakteríum', 'Úr plöntum'], x: 'Viðkomandi hafði enn mótefni meira en áratug síðar.', r: ['mab114'] },
    { q: 'Hvernig verkar mótefnið?', o: ['Sest á sykurpróteinið á yfirborði veirunnar', 'Stöðvar afritun veirunnar inni í frumunni', 'Eykur hita', 'Drepur bakteríur'], x: 'Veiran verður óvirk.', r: ['mab114'] },
  ],
}
