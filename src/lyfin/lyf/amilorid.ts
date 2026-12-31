import type { Lyfjagogn } from '../gerd'
import { HJ, hjarta, munnur, SMA, THVAG } from '../gogn'

const LYF = '#c8ffb0'

export const amilorid: Lyfjagogn = {
  id: 'amilorid', n: 'Amílóríð', efni: 'Amílóríð', flokkur: 'hjarta', lina: 'Bjúgur og háþrýstingur, með öðrum þvagræsilyfjum', litur: LYF,
  systur: [['Tríamteren'], 'GG 690; RD 391'],
  ferd: [
    { ...munnur('Töflur', 'Lyfið er tekið inn, oft í sömu töflu og annað þvagræsilyf.'), b: '462; GG 690' },
    { id: 'tharmar', n: 'Þarmar', h: 'Frásogast illa', x: 'Aðeins 15 til 25 af hundraði frásogast.', b: 'GG 690', vegur: 'tharmar', fra: 'tafla', til: 'virkt', lif: SMA },
    { ...hjarta(' Það helmingast á um 21 klukkutíma.'), b: '367; GG 690' },
    { id: 'nyru', n: 'Nýru', h: 'Seytt inn í píplurnar', x: 'Nærpíplan seytir lyfinu inn í þvagið. Það flýtur svo niður í safnrásina og verkar innan úr píplunni. Það fer óbreytt út með þvagi.', b: 'GG 690, 691', vegur: 'nyru', fra: 'virkt', til: 'virkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'nyru', n: 'Safnrás', p: [0.55, 2.35, 0.1], hl: 90, lif: ['nyru'], m: 'Natríumgöngin lokast', an: { h: 'ENaC-göng', x: 'Í lok fjarpíplunnar og í safnrásinni fer natríum inn í frumurnar um göng sem kallast ENaC. Það gerir innra borð píplunnar neikvætt og dregur kalíum út í þvagið.', b: 'GG 690, 691' }, med: { h: 'Kalíum situr eftir', x: 'Lyfið lokar göngunum. Aðeins lítið aukalega af salti fer út, en miklu minna kalíum tapast. Þess vegna er það gefið með þvagræsilyfjum sem annars tæma kalíum.', b: 'GG 690, 691' } },
    { id: 'thryst', n: 'Blóðþrýstingur', p: HJ, hl: -90, lif: ['hjarta'], m: 'Vegur upp á móti hinum lyfjunum', an: { h: 'Kalíum tapast', x: 'Lykkjuþvagræsilyf og tíazíð senda meira natríum niður í safnrásina. Þar skiptist það á við kalíum, sem tapast.', b: 'GG 690' }, med: { h: 'Saman í einni töflu', x: 'Með amílóríði helst kalíum í jafnvægi. Í Liddle-heilkenni eru ENaC-göngin of virk frá fæðingu og blóðþrýstingur hár.', b: 'GG 690, 691' } },
  ],
  auka: [
    { id: 'kalium', n: 'Hátt kalíum', p: [0.1, 4.05, 0.85], alv: true, tala: 'Hættulegasta aukaverkunin', h: 'Getur orðið lífshættulegt', x: 'Kalíum hleðst upp í blóðinu. Hættan er mest ef nýrun eru veik eða ef tekin eru önnur lyf sem hækka kalíum, svo sem ACE-hemlar eða bólgueyðandi verkjalyf.', b: 'GG 691' },
  ],
  spurn: [
    { q: 'Hvar í nýrunum verkar amílóríð?', o: ['Í lok fjarpíplunnar og í safnrásinni', 'Í nærpíplunni', 'Í lykkju Henles', 'Í gauklinum'], x: 'Þar eru ENaC-göngin.', b: 'GG 690, 691' },
    { q: 'Hvers vegna sparar amílóríð kalíum?', o: ['Minna natríum fer inn og minna kalíum dregst út', 'Það dælir kalíum inn í frumur', 'Það eykur aldósterón', 'Það hindrar frásog kalíums úr þörmum'], x: 'Spennan yfir píplunni minnkar.', b: 'GG 691' },
  ],
}
