import { HOFUD, KVID } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { hjarta, munnur, SMA } from '../gogn'

const LYF = '#ffa0c0'

export const metadon: Lyfjagogn = {
  id: 'metadon', n: 'Metadón', efni: 'Metadón', serheiti: [], flokkur: 'heili', lina: 'Ópíóíðafíkn og langvinnir verkir', litur: LYF,
  ferd: [
    { ...munnur('Mixtúra eða tafla', 'Metadón virkar vel þegar það er tekið inn, ólíkt mörgum ópíóíðum.'), b: 'RD 555, 557' },
    { id: 'tharmar', n: 'Þarmar', h: 'Fer vel inn', x: 'Lyfið frásogast úr görninni.', b: 'RD 557', vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
    { ...hjarta(' Mikið af lyfinu sest í vefi utan blóðrásarinnar og losnar þaðan hægt.'), b: '367; RD 557' },
    { id: 'heili', n: 'Heili og mæna', h: 'Verkar lengi', x: 'Magnið í blóðinu helmingast á meira en sólarhring. Verkunin byrjar hægt og lyfið getur safnast upp.', b: 'RD 555, 557', vegur: 'heili', merki: 'Heili', fra: 'virkt', til: 'virkt', lif: ['heili'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Viðtakinn', g: 'mark', h: 'Kveikir á μ-viðtakanum, hægt og lengi', x: 'Metadón sest á μ-viðtakann eins og morfín. Það lokar líka NMDA-viðtökum, kalíumgöngum og serótónínviðtökum, sem getur skýrt sumar aukaverkanir.', b: 'RD 557', r: ['nalfen'], an: ['Morfín kveikir á viðtakanum', 'Ópíóíðar virkja Gi-prótein á μ-viðtakanum. Taugafruman losar þá minna boðefni.', 'RD 551'], smatt: [['Myndin sýnir morfín, ekki metadón. Engin bygging er til af metadóni á μ-viðtakanum, svo hér er viðtakinn úr mönnum með morfíni og G-próteini.', ['nalfen']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  mark: { skra: 'morfin', teg: 'orvi', deyfir: true, skali: 0.72, x: 0.3, y: 0.8, himna: 1.5, litir: ['#d88fb8', '#6e2f58', '#f4d0e4'], n: ['μ-viðtaki', [1.2, 0.9, 0.3], 60], inn: ['#ffe27a', 'cAMP'], lyf: ['Morfín, ekki metadón', 130], uti: 'Utan frumu', inni: 'Inni í taugafrumu' },
  ahrif: [
    { id: 'fikn', n: 'Fíkn', p: HOFUD, hl: 90, lif: ['heili'], d: 8, m: 'Viðhaldsmeðferð', med: { h: 'Í stað heróíns', x: 'Lyfið er gefið reglulega um munn í stað heróíns. Þar sem það verkar lengi er fráhvarfið vægara en af morfíni, þótt sálræna fíknin sé jafn mikil.', b: 'RD 557' } },
    { id: 'verkir', n: 'Verkir', p: HOFUD, hl: -90, lif: ['heili'], m: 'Sársaukinn dofnar', med: { h: 'Langvinnir verkir', x: 'Það er líka notað við langvinnum verkjum.', b: 'RD 555' } },
  ],
  auka: [
    { id: 'ondun', n: 'Öndun', p: [0, 4.6, 0.7], tala: 'Hættulegast', h: 'Öndunin hægist', x: 'Eins og af öðrum ópíóíðum. Þar sem lyfið safnast upp geta áhrifin aukist á nokkrum dögum.', b: 'RD 552, 555' },
    { id: 'haegdir', n: 'Hægðatregða', p: KVID, tala: 'Algengt', h: 'Eins og af morfíni', x: 'Vellíðanin er þó minni.', b: 'RD 555' },
  ],
  spurn: [
    { q: 'Hvers vegna verkar metadón lengi?', o: ['Það sest í vefi og losnar hægt', 'Nýrun skila því ekki', 'Það er forlyf', 'Það er gefið í plástri'], x: 'Helmingunartíminn er meira en sólarhringur.', b: 'RD 557' },
    { q: 'Hvers vegna er fráhvarfið vægara?', o: ['Lyfið hverfur hægt úr líkamanum', 'Það er ekki ópíóíði', 'Það lokar viðtakanum', 'Það veldur ekki fíkn'], x: 'Sálræna fíknin er samt jafn mikil.', b: 'RD 557' },
  ],
}
