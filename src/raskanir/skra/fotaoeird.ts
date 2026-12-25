import { HORN } from '../horn'
import type { Lykill, Roskun } from '../gerd'
import { pt, stad } from '../stadir'

const LYKILL: Lykill = [['#ff9a5a', 'Óþægindi í fótum'], ['#c98a5a', 'Járn í djúpkjörnum'], ['#8f7aff', 'Boð um að hreyfa sig']]
export const fotaoeird: Roskun = {
  id: 'fotaoeird', n: 'Fótaóeirð', flokkur: 'svefn', lina: 'Fæturnir fá ekki frið þegar hvíldin kemur', litur: '#ff9a5a', leit: 'restless legs syndrome rls willis-ekbom eirðarleysi í fótum pirringur í fótum fótapirringur járnskortur', hjalp: 'lidan', tenglar: [['Blóðleysi', '#/sjukdomar/blodleysi'], ['Svefnleysi', '#/raskanir/svefnleysi']],
  hvar: {
    h: 'Óþægindin eru í fótunum en rótin ofar', x: 'Ekkert er að vöðvunum. Böndin berast að járni og dópamíni í heila og mænu. Smelltu á stað.', r: ['rask_fot_yfir'],
    stadir: [
      stad('djupkjarnar', 'Lítið járn', { h: 'Hreyfikerfið í jafnvægi', x: 'Djúpkjarnarnir stilla hreyfingar með hjálp dópamíns.', b: 'Gu 693, 713' }, { h: 'Járn og dópamín', x: 'Tilgátan er að járn vanti í heilann þótt það sé nóg í blóðinu. Það raskar dópamínboðum.', b: 'GG 358', r: ['rask_fot_yfir', 'rask_fot_jarn'], vissa: 'liklegt' }),
      stad('maena', 'Of næm boðleið', { h: 'Ber boð til og frá', x: 'Skynboð frá fótum fara upp og hreyfiboð niður.', b: 'Gu 573, 655' }, { h: 'Of næm í hvíld', x: 'Talið er að verkja- og skynbrautir bregðist of sterkt við.', r: ['rask_fot_yfir'], vissa: 'ovist' }),
      stad('fotur', 'Verður að hreyfa', { h: 'Hvílast', x: 'Fæturnir eru kyrrir þegar við leggjumst.' }, { h: 'Þörf fyrir hreyfingu', x: 'Skrið, tog eða pirringur djúpt í fótunum. Það hverfur eða minnkar þegar fólk hreyfir sig.', r: ['rask_fot_yfir'] }),
    ],
  },
  bilun: {
    sena: 'Faeturnir', horn: HORN, lykill: LYKILL,
    heil: { h: 'Fæturnir hvílast', x: 'Líkaminn er kyrr og skynboð úr fótunum trufla ekki svefninn.' },
    sjuk: { h: 'Kyrrðin kveikir á óróa', x: 'Óþægindin koma í hvíld og eru verst á kvöldin. Fæturnir geta líka kippst til í svefni.', r: ['rask_fot_yfir'], vissa: 'stadfest' },
  },
  framvinda: {
    sena: 'Faeturnir', horn: HORN, lykill: LYKILL, heiti: 'Eitt kvöld',
    stig: [
      { n: 'Dagur', h: 'Á ferðinni', x: 'Flestir finna lítið á daginn þegar þeir eru á hreyfingu.', r: ['rask_fot_yfir'] },
      { n: 'Sófinn', h: 'Óþægindin læðast að', x: 'Löng seta í bíó eða flugi getur líka kveikt á þeim.', r: ['rask_fot_yfir'] },
      { n: 'Háttatími', h: 'Verst þegar á að sofna', x: 'Einkennin ná hámarki að kvöldi eða nóttu. Svefninn styttist.', r: ['rask_fot_yfir', 'rask_fot_tidni'], vissa: 'stadfest' },
      { n: 'Á fætur', h: 'Hreyfing slær á', x: 'Fólk gengur um gólf. Óþægindin dvína en koma aftur þegar það leggst.', r: ['rask_fot_yfir'], vissa: 'stadfest' },
      { n: 'Meðferð', h: 'Rólegri nótt', x: 'Járn fyrir þá sem hafa lágt járn og lyf sem draga úr boðum í taugum.', r: ['rask_fot_leid', 'rask_fot_jarn'] },
    ],
    smatt: 'Skýringarmynd. Hversu oft einkennin koma er mjög misjafnt, allt frá nokkrum sinnum á ári til hvers kvölds.',
  },
  einkenni: [
    { id: 'thorf', n: 'Verður að hreyfa fæturna', p: pt('fotur'), x: 'Þörfin er svo sterk að erfitt er að sitja kyrr.', kedja: ['Skynboð úr fótunum magnast í hvíld.', 'Dópamínkerfið dempar þau ekki nóg.', 'Járn vantar líklega í djúpkjarna heilans.'], b: 'GG 358', r: ['rask_fot_yfir'] },
    { id: 'kippir', n: 'Kippir í svefni', p: pt('laeri'), x: 'Fæturnir beygjast með reglulegu millibili. Rekkjunautur tekur oft fyrst eftir því.', kedja: ['Hreyfiboð sleppa í gegn í svefni.', 'Hömlunin í hreyfikerfinu er veikari en ella.'], r: ['rask_fot_yfir'] },
    { id: 'svefn', n: 'Sofnar seint', p: pt('auga'), x: 'Þreytan daginn eftir er oft ástæðan fyrir því að fólk leitar hjálpar.', kedja: ['Fólk þarf aftur og aftur á fætur.', 'Óþægindin eru verst á háttatíma.'], r: ['rask_fot_tidni'] },
    { id: 'lidan', n: 'Lakari líðan', p: pt('framheili'), x: 'Lífsgæði fólks með tíð einkenni voru svipuð og hjá fólki með aðra langvinna kvilla.', kedja: ['Svefninn er stuttur og slitinn.', 'Einkennin koma oft í viku.'], r: ['rask_fot_tidni'] },
  ],
  maeling: {
    h: 'Hvernig er þetta metið?', x: 'Lýsingin segir mest: þörf fyrir hreyfingu, verra í hvíld, betra við hreyfingu og verst á kvöldin.', r: ['rask_fot_yfir'],
    lidir: [
      { id: 'saga', n: 'Lýsingin', heil: 'Sinadráttur eða náladofi kemur óháð tíma dags.', x: 'Öll fjögur atriðin passa. Í stórri könnun var fæstum sem höfðu tíð einkenni sagt hvað þetta héti.', r: ['rask_fot_tidni'], s: 0.5 },
      { id: 'jarn', n: 'Járnforði', heil: 'Ferritín er innan marka.', x: 'Ferritín er mælt hjá öllum því lágur forði ýtir undir einkennin og hægt er að bæta hann.', r: ['rask_fot_leid', 'rask_fot_jarn'], s: 0.25 },
      { id: 'svefnr', n: 'Svefnrannsókn', heil: 'Fáir kippir yfir nóttina.', x: 'Reglulegir kippir í fótum sjást hjá mörgum. Rannsóknin er ekki nauðsynleg til að greina fótaóeirð.', r: ['rask_fot_yfir'], s: 0.5 },
    ],
  },
  kedja: ['Járn vantar í djúpkjarna', 'Dópamínboð raskast', 'Skynboð magnast í hvíld', 'Þörf fyrir að hreyfa fæturna'],
  lyf: [{ id: 'gabapentin', skref: 'Göngin', hlekkur: 2 }],
  inngrip: [
    { id: 'jarn', n: 'Járn', hlekkur: 0, an: 2, med: 4, h: 'Fyllt á forðann', x: 'Járn getur dregið úr einkennum þegar járnforðinn er lágur. Það er gefið í töflum eða æð.', r: ['rask_fot_jarn', 'rask_fot_leid'], vissa: 'stadfest' },
    { id: 'dopamin', n: 'Dópamínlíkir', hlekkur: 1, an: 2, med: 4, h: 'Virka fyrst en geta snúist við', x: 'Lyfin setjast á dópamínviðtaka og slá hratt á. Eftir langa notkun geta einkennin byrjað fyrr á daginn og orðið sterkari. Það heitir mögnun.', b: 'RD 560; GG 358', r: ['rask_fot_yfir', 'rask_fot_leid'], vissa: 'stadfest' },
    { id: 'hreyfing', n: 'Hreyfing', hlekkur: 3, an: 2, med: 3, h: 'Léttir á meðan', x: 'Ganga og teygjur slá á óþægindin um stund.', r: ['rask_fot_yfir'] },
  ],
  breytt: [
    { n: 'Dópamínlyf fyrst', adur: 'Dópamínlíkir voru lengi fyrsta lyfið við fótaóeirð.', nu: 'Leiðbeiningar frá 2025 mæla gegn því að nota þá að staðaldri. Ástæðan er mögnun einkenna við langa notkun.', vissa: 'stadfest', r: ['rask_fot_leid'] },
    { n: 'Járn í blóði', adur: 'Ef fólk er ekki blóðlítið er járnið í lagi.', nu: 'Járn getur vantað í heilann án blóðleysis. Þess vegna er ferritín mælt þótt blóðrauði sé í lagi.', vissa: 'liklegt', r: ['rask_fot_jarn', 'rask_fot_leid'] },
  ],
  spurn: [
    { q: 'Hvenær er fótaóeirð verst?', o: ['Í hvíld á kvöldin', 'Á hlaupum', 'Strax eftir morgunmat', 'Í köldu vatni'], x: 'Hreyfing slær á einkennin.', r: ['rask_fot_yfir'] },
    { q: 'Hvaða efni er talið vanta í djúpkjarna heilans?', o: ['Járn', 'Joð', 'Kalk', 'B12-vítamín'], x: 'Þetta er helsta tilgátan en hún er ekki sönnuð.', r: ['rask_fot_yfir'] },
    { q: 'Hvað er mögnun?', o: ['Einkennin versna við langa notkun dópamínlyfja', 'Vöðvar stækka við kippi', 'Járn hleðst upp í lifur', 'Verkur færist í hendur við kulda'], x: 'Einkennin byrja fyrr á daginn og verða sterkari.', r: ['rask_fot_yfir'] },
    { q: 'Hvað er mælt í blóði við fótaóeirð?', o: ['Ferritín', 'Kólesteról', 'Þvagsýra', 'Troponín'], x: 'Það sýnir járnforðann.', r: ['rask_fot_leid'] },
  ],
  visb: ['Kona á fimmtugsaldri á erfitt með að sitja í gegnum bíómynd.', 'Á daginn finnur hún ekkert.', 'Maðurinn hennar segir að hún sparki í svefni.', 'Þegar hún gengur um gólf á nóttunni líða óþægindin hjá.'],
}
