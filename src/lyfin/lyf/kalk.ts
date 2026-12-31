import { MAGI } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { hjarta, munnur, SMA, THVAG } from '../gogn'

const LYF = '#f4efe2', NYRU: [number, number, number] = [-0.82, 1.75, 0]

export const kalk: Lyfjagogn = {
  id: 'kalk', n: 'Kalk', efni: 'Kalsíumkarbónat', heiti: 'Kalk', flokkur: 'hormon', lina: 'Kalkskortur og beinþynning', litur: LYF,
  systur: [['Kalsíumsítrat', 'Kalsíumglúkónat'], 'GG 1291; RD 477'],
  ferd: [
    { ...munnur('Tafla, oft með D-vítamíni', 'Kalk er gefið sem salt. Kalsíumkarbónat er algengast. Kalsíumsítrat frásogast ef til vill betur.'), b: '462; GG 1291' },
    { id: 'tharmar', n: 'Þarmar', h: 'Aðeins hluti er tekinn upp', x: 'Þarmarnir taka illa upp kalk. Af venjulegu kalki í mat fer um þriðjungur í blóðið, og það með hjálp D-vítamíns. Afgangurinn fer út með hægðum.', b: 'Gu 956', vegur: 'tharmar', fra: 'tafla', til: 'virkt', lif: SMA },
    hjarta(),
    { id: 'bein', n: 'Beinin', h: 'Nær allt kalk líkamans er í beinunum', x: 'Um 99% af kalki líkamans eru í beinunum. Þau eru forðabúr sem líkaminn sækir í þegar kalk í blóði lækkar.', b: 'Gu 367', vegur: 'laeri', merki: 'Bein', fra: 'virkt', til: 'virkt', lif: [] },
    { id: 'nyru', n: 'Nýrun', h: 'Nýrun halda í kalkið', x: 'Nýrun sía kalk úr blóðinu en taka um 99% af því upp aftur. Aðeins lítið fer út með þvaginu.', b: 'Gu 368, 957', vegur: 'nyru', fra: 'virkt', til: 'virkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'bein', n: 'Bein', p: [0.5, -2.3, 0.6], hl: 90, d: 9, m: 'Aðeins færri brot', an: { h: 'Beinin þynnast með aldrinum', x: 'Ef of lítið kalk berst úr fæðunni sækir líkaminn það í beinin.', b: 'Gu 367; GG 1300' }, med: { h: 'Um 11% færri brot', x: 'Í 20 rannsóknum með 58.573 manns fækkaði brotum alls um 11% með kalktöflum. Mjaðmarbrotum fækkaði ekki.', r: ['kalkbrot'] } },
    { id: 'magi', n: 'Magi', p: MAGI, hl: 90, lif: ['magi'], m: 'Bindur sýru', med: { h: 'Kalsíumkarbónat er sýrubindandi', x: 'Það gerir magasýruna hlutlausa og er því líka notað við brjóstsviða.', b: 'RD 478; GG 1316' } },
    { id: 'nyru', n: 'Nýrnabilun', p: NYRU, hl: -90, lif: ['nyru'], d: 9, m: 'Bindur fosfat', an: { h: 'Fosfat safnast upp', x: 'Þegar nýrun starfa illa skila þau of litlu fosfati og það hækkar í blóði.', b: 'RD 393' }, med: { h: 'Fosfat fer út með hægðum', x: 'Kalsíumkarbónat bindur fosfat í þörmunum svo minna af því fer í blóðið.', b: 'RD 393, 478' } },
  ],
  auka: [
    { id: 'magi', n: 'Óþægindi í maga', p: MAGI, tala: 'Algengt', h: 'Meltingin truflast', x: 'Kalksölt geta valdið óþægindum í maga og þörmum.', b: 'RD 478' },
    { id: 'hatt', n: 'Of mikið kalk í blóði', p: NYRU, kort: 'nyru', alv: true, tala: 'Við mjög mikla inntöku', h: 'Kalk og basi í of miklu magni', x: 'Mikið kalsíumkarbónat í langan tíma, sérstaklega með mjólk, getur hækkað kalk í blóði og skaðað nýrun.', b: 'GG 1316' },
    { id: 'aedar', n: 'Æðar við nýrnabilun', p: [0.25, 3.8, 0.6], tala: 'Óvíst', h: 'Kalk gæti sest í æðaveggi', x: 'Hjá fólki með nýrnabilun er áhyggjuefni að kalk og fosfat geti fallið út í æðaveggjum.', b: 'RD 393, 478' },
  ],
  spurn: [
    { q: 'Hvar er mest af kalki líkamans?', o: ['Í beinunum', 'Í blóðinu', 'Í vöðvunum', 'Í lifrinni'], x: 'Um 99% eru í beinunum.', b: 'Gu 367' },
    { q: 'Hvaða vítamín hjálpar þörmunum að taka upp kalk?', o: ['D-vítamín', 'C-vítamín', 'K-vítamín', 'B12'], x: 'Án þess frásogast kalk illa.', b: 'Gu 956' },
    { q: 'Hvers vegna er kalsíumkarbónat gefið við nýrnabilun?', o: ['Það bindur fosfat í þörmunum', 'Það lækkar blóðþrýsting', 'Það eykur þvag', 'Það lagar blóðleysi'], x: 'Þá fer minna fosfat í blóðið.', b: 'RD 478' },
  ],
}
