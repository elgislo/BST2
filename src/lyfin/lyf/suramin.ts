import { HOFUD } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { hjarta } from '../gogn'

const LYF = '#9db8ff'

export const suramin: Lyfjagogn = {
  id: 'suramin', n: 'Súramín', efni: 'Súramín', flokkur: 'syking', lina: 'Svefnsýki á fyrra stigi', litur: LYF,
  ferd: [
    { id: 'handleggur', n: 'Æð', h: 'Í æð', x: 'Lyfið frásogast ekki úr þörmum. Í vöðva eða undir húð veldur það bólgu og drepi, svo það er gefið í æð.', b: 'GG 1437', vegur: 'handleggur', fra: 'virkt', til: 'virkt', lif: [] },
    { ...hjarta(' Nær allt er bundið prótínum í blóði. Það helmingast á 41 til 78 dögum.'), b: '367; GG 1437' },
    { id: 'nyru', n: 'Nýru', h: 'Óbreytt út með þvagi', x: 'Lyfið brotnar varla niður. Um 80 af hundraði fara út með þvagi.', b: 'GG 1437', vegur: 'nyru', fra: 'virkt', til: 'virkt', lif: ['nyru'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'blod', n: 'Blóð', p: [0.15, 2.2, 0.5], hl: 100, lif: ['hjarta'], m: 'Hreinsar blóð og eitla', an: { h: 'Svefnsýki á fyrra stigi', x: 'Fyrst er sníkjudýrið í blóði og eitlum, áður en það fer í heilann.', b: 'GG 1421' }, med: { h: 'Sníkjudýrið étur lyfið', x: 'Sníkjudýrið tekur til sín lyfið bundið prótínum úr blóðinu. Lyfið hemur mörg ensím þess. Ónæmi hefur varla komið fram, kannski vegna þess að skotmörkin eru mörg.', b: 'GG 1437' } },
    { id: 'heili', n: 'Heili', p: [0.05, 7.4, 0.6], hl: 90, lif: ['heili'], m: 'Kemst ekki í heilann', an: { h: 'Seinna stigið', x: 'Þegar sníkjudýrið er komið í heilann ruglast svefninn.', b: 'GG 1422' }, med: { h: 'Notað á undan melarsóproli', x: 'Lítið kemst í mænuvökvann, svo lyfið gagnast aðeins á fyrra stigi. Það er oft gefið á undan melarsóproli til að hreinsa blóðið fyrst og minnka hættu á heilakvilla.', b: 'GG 1437' } },
  ],
  auka: [
    { id: 'nyru', n: 'Prótín í þvagi', p: [0.55, 2.35, 0.1], tala: 'Algengast eftir nokkra skammta', h: 'Lyfið safnast í nýrun', x: 'Prótín kemur í þvagið. Það hverfur oft þótt meðferð haldi áfram.', b: 'GG 1437' },
    { id: 'taugar', n: 'Taugar', p: HOFUD, tala: 'Seinna', h: 'Höfuðverkur og dofi', x: 'Höfuðverkur, málmbragð, náladofi og taugaskemmd koma síðar. Þau hverfa oft sjálf.', b: 'GG 1437' },
    { id: 'lost', n: 'Lost', p: [0.25, 3.8, 0.6], alv: true, tala: 'Um 1 af 2000', h: 'Strax eftir gjöf', x: 'Ógleði, uppköst, lost og meðvitundarleysi strax eftir gjöf eru sjaldgæf. Því er fyrst gefinn lítill prufuskammtur.', b: 'GG 1437' },
  ],
  spurn: [
    { q: 'Hvers vegna gagnast súramín ekki þegar svefnsýkin er komin í heilann?', o: ['Lítið kemst í mænuvökvann', 'Sníkjudýrið breytir um yfirborð', 'Nýrun skila því of hratt', 'Það verkar aðeins í þörmum'], x: 'Það er stórt og hlaðið.', b: 'GG 1437' },
  ],
}
