import { HOFUD } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { hjarta, munnur, SMA } from '../gogn'

const LYF = '#ffd0e8'

export const klomifen: Lyfjagogn = {
  id: 'klomifen', n: 'Klómífen', efni: 'Klómífensítrat', serheiti: ['Pergotime', 'Clomid'], flokkur: 'hormon', lina: 'Ófrjósemi án egglosa', litur: LYF,
  systur: [['Letrózól', 'Tamoxífen'], 'RD 460; GG 1179'],
  ferd: [
    { ...munnur('Tafla', 'Klómífen er tekið inn og frásogast vel.'), b: 'GG 1179' },
    { id: 'tharmar', n: 'Þarmar', h: 'Frásogast', x: 'Lyfið kemst vel í blóðið úr þörmunum.', b: 'GG 1179', vegur: 'tharmar', fra: 'tafla', til: 'virkt', lif: SMA },
    { ...hjarta(' Lyfið situr lengi í líkamanum. Það binst próteinum, safnast í fitu og fer hring eftir hring milli lifrar og þarma. Magnið helmingast á fimm til sjö dögum.'), b: '367; GG 1179' },
    { id: 'heiladingull', n: 'Heiladingull', h: 'Lokar á estrógen', x: 'Lyfið sest á estrógenviðtaka í undirstúku og heiladingli.', b: 'RD 460; GG 1179', vegur: 'heiladingull', fra: 'virkt', til: 'virkt', lif: ['heiladingull', 'undirstuka'] },
    { id: 'gall', n: 'Út aftur', h: 'Mest með hægðum', x: 'Lyfið og leifar þess fara mest út með hægðum en sumt með þvagi.', b: 'GG 1179', vegur: 'gall', fra: 'virkt', til: 'ovirkt', lif: ['lifur'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'heiladingull', n: 'Heiladingull', p: [0.05, 6.55, 0.2], hl: 80, lif: ['heiladingull'], d: 8, m: 'Meira FSH og LH', an: { h: 'Estrógen bremsar heiladingulinn', x: 'Estrógen úr eggjastokkunum segir heiladinglinum að losa minna af FSH og LH. Þetta er neikvæð afturvirkni.', b: 'RD 460' }, med: { h: 'Heilinn heldur að estrógen vanti', x: 'Lyfið lokar viðtökunum svo bremsan virkar ekki. Púlsar af LH og FSH verða stærri en jafn tíðir.', b: 'GG 1179; RD 460' } },
    { id: 'eggjastokkar', n: 'Eggjastokkar', p: [0.41, -0.14, 0.2], hl: 70, lif: ['eggjastokkar'], m: 'Egglos', an: { h: 'Ekkert egg losnar', x: 'Sumar konur hafa ekki egglos, til dæmis við fjölblöðrueggjastokka.', b: 'GG 1178' }, med: { h: 'Eggbú vaxa', x: 'Meira FSH fær eggbú til að vaxa og egg losnar. Lyfið gagnast aðeins ef undirstúka, heiladingull og eggjastokkar starfa og líkaminn myndar estrógen. Hjá konum með fjölblöðrueggjastokka varð egglos í 48% tíðahringja með klómífeni og 62% með letrózóli. Lifandi barn fæddist hjá 19% og 27%.', b: 'GG 1178, 1179', r: ['klomlet'] } },
  ],
  auka: [
    { id: 'tvib', n: 'Fleirburar', p: [-0.1, -0.1, 0.25], tala: 'Oftar en annars', h: 'Fleiri egg losna', x: 'Stundum vaxa fleiri eggbú en eitt. Þá eykst líkur á tvíburum eða fleiri.', b: 'GG 1179' },
    { id: 'oform', n: 'Oförvun eggjastokka', p: [0.41, -0.14, 0.2], alv: true, tala: 'Kemur fyrir', h: 'Eggjastokkarnir stækka', x: 'Eggjastokkarnir geta stækkað um of og blöðrur myndast.', b: 'GG 1178, 1179' },
    { id: 'kof', n: 'Hitakóf og sjón', p: HOFUD, tala: 'Algengt', h: 'Algengar aukaverkanir', x: 'Hitakóf og þokusýn.', b: 'GG 1179' },
  ],
  spurn: [
    { q: 'Hvernig fær klómífen egg til að losna?', o: ['Það lokar á bremsu estrógens á heiladingulinn', 'Það er sjálft FSH', 'Það verkar beint á eggið', 'Það eykur prógesterón'], x: 'Meira FSH og LH losnar.', b: 'RD 460' },
    { q: 'Hvaða aukaverkun tengist því að fleiri eggbú vaxa?', o: ['Fleirburar', 'Hárlos', 'Blóðleysi', 'Hægðatregða'], x: 'Fleiri egg geta losnað í einu.', b: 'GG 1179' },
  ],
}
