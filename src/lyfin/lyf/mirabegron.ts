import { HOFUD, MUNN } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { hjarta, HJ, munnur } from '../gogn'

const LYF = '#8ad8c0'

export const mirabegron: Lyfjagogn = {
  id: 'mirabegron', n: 'Mírabegrón', efni: 'Mírabegrón', serheiti: ['Betmiga'], flokkur: 'thvag', lina: 'Ofvirk þvagblaðra', litur: LYF,
  ferd: [
    { ...munnur('Forðatafla', 'Mírabegrón er tekið inn og verkar eftir að það berst með blóðinu til blöðrunnar.'), b: 'RD 204' },
    hjarta(' Lyfið berst um allan líkamann, líka til hjartans.'),
    { id: 'vefir', n: 'Þvagblaðra', h: 'Beta-3-viðtakar í vöðvanum', x: 'Í sléttum vöðva blöðruveggjarins eru beta-3-viðtakar. Þegar þeir ræsast slaknar vöðvinn.', b: 'RD 198, 207', vegur: 'vefir', merki: 'Þvagblaðra', fra: 'virkt', til: 'virkt', lif: ['thvagbladra'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Viðtakinn', g: 'mark', h: 'Lyfið ræsir viðtakann', x: 'Mírabegrón sest á beta-3-viðtakann og kveikir á honum, eins og noradrenalín gerir. Gs-próteinið inni í frumunni lætur hana búa til cAMP og vöðvinn slaknar. Lyfið sest síður á beta-1- og beta-2-viðtaka.', b: 'RD 198, 199, 207', r: ['mirabbygg'], an: ['Sefkerfið lætur blöðruna fyllast', 'Á meðan blaðran fyllist slakar noradrenalín á vöðvanum um beta-3-viðtaka. Asetýlkólín herpir hann svo þegar á að pissa.', 'RD 198, 207'], smatt: [['Myndin sýnir raunverulega byggingu beta-3-viðtaka úr hundi með mírabegróni og G-próteini. Viðtakinn í mönnum er mjög líkur en ekki eins.', ['mirabbygg']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  mark: { skra: 'mirabegron', teg: 'orvi', skali: 0.86, y: 0.9, himna: 1.5, litir: ['#6fc8a8', '#2f6a5a', '#b8f0dc'], n: ['Beta-3-viðtaki úr hundi', [1.2, 0.9, 0.3], 60], inn: ['#ffe27a', 'cAMP'], lyf: ['Mírabegrón', -120], uti: 'Utan frumu', inni: 'Inni í vöðvafrumu' },
  ahrif: [
    { id: 'bladra', n: 'Þvagblaðra', p: [0.1, -0.2, 0.55], hl: -90, lif: ['thvagbladra'], d: 8, m: 'Vöðvinn slaknar', an: { h: 'Þörfin kemur fyrirvaralaust', x: 'Vöðvinn í blöðruveggnum kippist við meðan blaðran fyllist. Sumir ná ekki á salerni í tæka tíð.', b: 'Gu 309, 310' }, med: { h: 'Færri skipti og færri slys', x: 'Í samantekt 55 rannsókna á 32.507 manns fækkaði salernisferðum og lekaköstum meira en á lyfleysu. Áhrifin voru svipuð og af lyfjum sem loka múskarínviðtökum, eins og sólífenacíni.', r: ['mirnet'] } },
    { id: 'munn', n: 'Munnur', p: MUNN, hl: 90, lif: ['munnvatn'], d: 6, m: 'Munnurinn helst rakur', med: { h: 'Munnvatnið truflast ekki', x: 'Lyfið snertir ekki múskarínviðtakana sem stýra munnvatninu. Í rannsóknum var munnþurrkur um fimm sinnum sjaldgæfari en af tólteródíni.', r: ['miroryggi'] } },
  ],
  auka: [
    { id: 'hjarta', n: 'Hjarta', p: HJ, tala: 'Lítið að meðaltali', h: 'Hraðari púls og hærri blóðþrýstingur', x: 'Púlsinn hækkaði um eitt slag á mínútu og blóðþrýstingurinn um innan við 1 mmHg að meðaltali. Lyfið getur hraðað hjartslætti og í einstaka tilvikum valdið gáttatifi.', b: 'RD 204, 393', r: ['miroryggi'] },
    { id: 'thvag', n: 'Þvagfærasýking', p: [0, 0.35, 0.7], tala: 'Meðal algengustu', h: 'Sýking í þvagfærum', x: 'Var meðal algengustu kvartana í rannsóknunum, ásamt háum blóðþrýstingi og kvefi.', r: ['miroryggi'] },
    { id: 'heili', n: 'Heili', p: HOFUD, tala: 'Ekki aukið', h: 'Minna rugl en af eldri lyfjum', x: 'Lyf sem loka múskarínviðtökum geta truflað minni hjá öldruðum. Mírabegrón verkar á annan viðtaka.', b: 'RD 393' },
  ],
  spurn: [
    { q: 'Á hvaða viðtaka verkar mírabegrón?', o: ['Beta-3-viðtaka', 'M3-múskarínviðtaka', 'Alfa-1-viðtaka', 'Beta-1-viðtaka'], x: 'Beta-3-viðtakar slaka á blöðruvöðvanum.', b: 'RD 198' },
    { q: 'Ræsir lyfið viðtakann eða lokar honum?', o: ['Ræsir hann', 'Lokar honum', 'Brýtur hann niður', 'Hvorugt'], x: 'Það gerir það sama og noradrenalín á þessum viðtaka.', b: 'RD 199' },
    { q: 'Hvaða aukaverkun er sjaldgæfari en af sólífenacíni og skyldum lyfjum?', o: ['Munnþurrkur', 'Hraður púls', 'Þvagfærasýking', 'Hærri blóðþrýstingur'], x: 'Munnvatnskirtlarnir hafa múskarínviðtaka, ekki beta-3.', r: ['miroryggi'] },
  ],
}
