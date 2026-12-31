import { HOFUD, KVID } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { hjarta, munnur, SMA, THVAG } from '../gogn'

const LYF = '#ff9ae0'

export const pregabalin: Lyfjagogn = {
  id: 'pregabalin', n: 'Pregabalín', efni: 'Pregabalín', serheiti: ['Lyrica'], flokkur: 'heili', lina: 'Taugaverkir, kvíði og flog', litur: LYF,
  ferd: [
    { ...munnur('Hylki', 'Pregabalín er skylt gabapentíni. Bæði eru GABA-sameind með fituleysanlegum hala, en verka ekki eins og GABA.'), b: '462; GG 599' },
    { id: 'tharmar', n: 'Þarmar', h: 'Kemst betur inn en gabapentín', x: 'Gabapentín þarf burðarprótein sem hafa ekki undan þegar mikið er tekið. Pregabalín frásogast auðveldar, og 90% eða meira kemst í blóðið.', b: 'RD 589; GG 1967', vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
    hjarta(' Lyfið binst ekki próteinum í blóðinu.'),
    { id: 'nyru', n: 'Út aftur', h: 'Fer óbreytt út með þvagi', x: 'Lifrin brýtur það nær ekkert niður og það hefur engar þekktar milliverkanir við önnur flogalyf. Það helmingast á um sex tímum.', b: 'GG 599, 1967', vegur: 'nyru', fra: 'virkt', til: 'virkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'α2δ', g: 'mark', h: 'Sama vasa og gabapentín', x: 'Pregabalín sest í sama vasa á hjálparpróteininu α2δ-1 og gabapentín. Þá berast færri kalsíumgöng út í taugaendana, minna kalsíum kemst inn og minna boðefni losnar. Í músum með breytt α2δ-1 hvarf verkjastillandi verkun pregabalíns.', b: 'GG 599; RD 586', r: ['gabaendi'], an: ['α2δ fylgir göngunum út', 'Kalsíumgöng í taugaendum bera hjálparprótein sem heitir α2δ. Í taugaverk berst meira af því út í endana og boðin verða sterkari.', undefined, ['gabaendi']], smatt: [['Myndin sýnir gabapentín, ekki pregabalín. Engin bygging er til af pregabalíni á α2δ, svo hér er α2δ-1 úr mönnum með gabapentíni í vasanum, sem pregabalín deilir.', ['gabbygg']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  mark: { skra: 'pregabalin', teg: 'kyrr', skali: 0.9, y: 0, litir: ['#9a7fd0', '#3a2a70', '#d4c8f0'], n: ['α2δ-1', [-1.3, 1.6, 0.4], -60], inn: ['#ffd24a', 'Kalsíum'], lyf: ['Gabapentín, ekki pregabalín', 40] },
  ahrif: [
    { id: 'taugar', n: 'Taugaverkir', p: [0.3, 2.6, -0.2], hl: 80, lif: [], d: 8, m: 'Minni taugaverkir', med: { h: 'Meira notað við verkjum en flogum', x: 'Pregabalín og gabapentín eru nú meira notuð við taugaverkjum en við flogaveiki.', b: 'RD 559, 560' } },
    { id: 'kvidi', n: 'Kvíði', p: HOFUD, hl: -80, lif: ['heili'], m: 'Minni kvíði', med: { h: 'Almenn kvíðaröskun', x: 'Lyfið er líka notað við almennri kvíðaröskun.', b: 'RD 571, 572' } },
    { id: 'flog', n: 'Flog', p: HOFUD, hl: 80, lif: ['heili'], m: 'Færri flog', med: { h: 'Með öðrum flogalyfjum', x: 'Bætt við önnur flogalyf fækkar það hlutaflogum meira en lyfleysa.', b: 'GG 599; RD 589' } },
  ],
  auka: [
    { id: 'syfja', n: 'Heili', p: HOFUD, tala: 'Algengt', h: 'Syfja og svimi', x: 'Þreyta og höfuðverkur eru líka algeng, en vægari en af mörgum öðrum flogalyfjum.', b: 'RD 589; GG 599' },
    { id: 'thyngd', n: 'Kviður', p: KVID, tala: 'Algengt', h: 'Þyngdaraukning', x: 'Sumir þyngjast á lyfinu.', b: 'RD 589' },
  ],
  spurn: [
    { q: 'Á hvaða prótein sest pregabalín?', o: ['α2δ-1', 'GABA-viðtakann', 'Natríumgöng', 'Glútamatviðtakann'], x: 'Sama vasa og gabapentín.', b: 'GG 599' },
    { q: 'Hvers vegna kemst meira af pregabalíni inn en gabapentíni?', o: ['Það þarf ekki burðarprótein sem hafa ekki undan', 'Það er gefið í æð', 'Lifrin breytir því', 'Það binst albúmíni'], x: 'Frásog gabapentíns mettast.', b: 'RD 589' },
    { q: 'Hvernig fer pregabalín úr líkamanum?', o: ['Óbreytt með þvagi', 'Lifrin brýtur það niður', 'Með gallinu', 'Með svita'], x: 'Það er nær ekkert brotið niður.', b: 'GG 1967' },
  ],
}
