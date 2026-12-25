import { HORN } from '../horn'
import type { Lykill, Roskun } from '../gerd'
import { pt, stad } from '../stadir'

const LYKILL: Lykill = [['#ff5a4a', 'Rauð blóðkorn með járni'], ['#9fdcff', 'Ís'], ['#a8794e', 'Mold og krít'], ['#ffd27a', 'Matur á uppleið']]
export const oaetisfikn: Roskun = {
  id: 'oaetisfikn', n: 'Óætisfíkn og jórturröskun', flokkur: 'at', lina: 'Annað borðar það sem er ekki matur, hitt fær matinn aftur upp', litur: '#c8a070', leit: 'pica óætisfíkn óætisát ísát mold leir jórtur jórturröskun rumination disorder uppgangur matar járnskortur', hjalp: 'at', tenglar: [['Blóðleysi', '#/sjukdomar/blodleysi'], ['Forðunar- og takmörkunarátröskun', '#/raskanir/arfid']],
  hvar: {
    h: 'Tvær átraskanir sem fáir tala um', x: 'Hvorug snýst um þyngd eða útlit. Báðar koma fyrir á öllum aldri. Smelltu á stað.', r: ['rask_oae_fullord'],
    stadir: [
      stad('munnur', 'Ís, mold, krít eða pappír', { h: 'Þekkir mat frá öðru', x: 'Smábörn setja allt upp í sig. Það er hluti af þroskanum.', b: 'Go 1292' }, { h: 'Löngun í það sem er ekki matur', x: 'Óætisfíkn var algeng hjá þunguðum konum í rannsóknum, um 28%.', r: ['rask_oae_medganga'], vissa: 'liklegt' }),
      stad('magi', 'Matur sem kemur aftur upp', { h: 'Heldur matnum niðri', x: 'Hringvöðvinn milli vélinda og maga er lokaður milli kyngja.', b: 'Gu 765' }, { h: 'Þrýstingurinn hækkar', x: 'Kviðvöðvar spennast ósjálfrátt eftir mat. Hringvöðvinn gefur eftir og maturinn fer upp án ógleði.', r: ['rask_oae_ham', 'rask_oae_ondun'], vissa: 'stadfest' }),
      stad('tharmar', 'Járnið', { h: 'Taka upp járn', x: 'Líkaminn þarf járn til að búa til rauð blóðkorn.', b: 'Gu 418, 419' }, { h: 'Blóðleysi er algengara', x: 'Líkurnar á blóðleysi voru rúmlega tvöfaldar. Ekki er vitað hvort kemur á undan.', r: ['rask_oae_jarn'], vissa: 'stadfest' }),
      stad('undirstuka', 'Löngunin', { h: 'Stýrir hungri', x: 'Undirstúkan ber saman orku líkamans og það sem við borðum.', b: 'Gu 846' }, { h: 'Óljóst hvað kveikir hana', x: 'Járnskortur, venja og streita koma til greina. Heilinn er lítið rannsakaður hér.', r: ['rask_oae_jarn'], vissa: 'ovist' }),
    ],
  },
  bilun: {
    sena: 'Maginn', horn: HORN, lykill: LYKILL,
    heil: { h: 'Matur fer niður og er kyrr', x: 'Vélindað færir hann niður og hringvöðvinn lokar á eftir.', b: 'Gu 765' },
    sjuk: { h: 'Það sem fer niður er ekki matur', x: 'Ís, mold eða krít kemur í stað matar. Járnið í blóðinu er oft lágt.', r: ['rask_oae_jarn'], vissa: 'stadfest' },
  },
  framvinda: {
    sena: 'Maginn', horn: HORN, lykill: LYKILL, heiti: 'Tvær ólíkar raskanir',
    stig: [
      { n: 'Venjuleg máltíð', h: 'Niður og áfram', x: 'Maturinn blandast í maganum og fer svo í þarmana.', b: 'Gu 765' },
      { n: 'Óætisfíkn', h: 'Borðar annað en mat', x: 'Oft ís, mold, krít, hár eða pappír. Um 1% fullorðinna gerir það endurtekið.', r: ['rask_oae_fullord', 'rask_oae_jarn'], vissa: 'liklegt' },
      { n: 'Hætta', h: 'Eitur og stíflur', x: 'Gömul málning getur innihaldið blý. Barn með járnskort tekur upp meira af því.', b: 'Go 1292; GG 1080', vissa: 'stadfest' },
      { n: 'Jórturröskun', h: 'Maturinn kemur aftur upp', x: 'Það gerist áreynslulaust skömmu eftir mat. Um 3% fullorðinna og 1% barna lýsa þessu.', r: ['rask_oae_jortur'], vissa: 'liklegt' },
      { n: 'Meðferð', h: 'Járn og þindaröndun', x: 'Járnskortur er leiðréttur. Djúp öndun með þindinni losar spennuna sem ýtir matnum upp.', r: ['rask_oae_ondun', 'rask_oae_jarn'], vissa: 'liklegt' },
    ],
    smatt: 'Skýringarmynd. Ef barn hefur gleypt málningu, segul eða rafhlöðu þarf strax hjálp: 112 eða Eitrunarmiðstöð 543 2222.',
  },
  einkenni: [
    { id: 'is', n: 'Bryður ís', p: pt('munnur'), x: 'Heilu glösin af ísmolum á dag.', kedja: ['Löngunin fylgir oft járnskorti.', 'Í rottum hvarf hún þegar blóðleysið lagaðist.'], r: ['rask_oae_jarn'] },
    { id: 'threyta', n: 'Þreyta og fölvi', p: pt('hjarta'), x: 'Mæði við litla áreynslu.', kedja: ['Rauðu blóðkornin bera minna súrefni.', 'Járn vantar eða nýtist illa.'], b: 'Gu 420', r: ['rask_oae_jarn'] },
    { id: 'jortur', n: 'Matur upp án ógleði', p: pt('velinda'), x: 'Tuggið aftur, kyngt eða spýtt.', kedja: ['Þrýstingur í maga hækkar eftir mat.', 'Kviðvöðvar spennast án þess að fólk viti af því.'], r: ['rask_oae_ham', 'rask_oae_ondun'] },
    { id: 'einn', n: 'Borðar í einrúmi', p: pt('andlit'), x: 'Skömmin verður til þess að fólk segir engum frá.', kedja: ['Einkennin þykja skrýtin.', 'Kvíði og þunglyndi fylgja oft jórturröskun.'], r: ['rask_oae_jortur', 'rask_oae_fullord'] },
  ],
  maeling: {
    h: 'Hvað er skoðað?', x: 'Bein spurning skiptir mestu því fáir segja frá að fyrra bragði.', r: ['rask_oae_fullord'],
    lidir: [
      { id: 'blod', n: 'Blóðprufa', heil: 'Nægt járn.', x: 'Blóðrauði og járnbirgðir eru mældar. Blý er mælt ef barn hefur borðað málningu eða mold.', b: 'Go 1299; GG 1080', r: ['rask_oae_jarn'], s: 0.25 },
      { id: 'saga', n: 'Sagan', heil: 'Aðeins matur.', x: 'Spurt er hvað fólk borðar og hve lengi það hefur staðið yfir.', r: ['rask_oae_fullord'], s: 0.25 },
      { id: 'maga', n: 'Eftir mat', heil: 'Maturinn er kyrr.', x: 'Kemur matur upp án ógleði og bragðast hann enn eins og matur? Það bendir á jórtur en ekki uppköst.', r: ['rask_oae_ham'], s: 0.75 },
    ],
  },
  kedja: ['Járnskortur, venja eða streita', 'Löngun eða ósjálfráð spenna í kviðvöðvum', 'Óætt fer niður eða matur kemur upp', 'Skortur, eitrun eða skömm'],
  lyf: [],
  inngrip: [
    { id: 'jarn', n: 'Járn', hlekkur: 0, an: 1, med: 4, h: 'Ef járnið er lágt', x: 'Sumir missa löngunina þegar járnskorturinn lagast. Það er ekki sannað í góðum rannsóknum.', r: ['rask_oae_jarn'], vissa: 'ovist' },
    { id: 'ondun', n: 'Þindaröndun', hlekkur: 1, an: 3, med: 4, h: 'Losar kviðvöðvana', x: 'Fólk sá vöðvaspennuna á skjá og lærði að slaka. Köstunum fækkaði miklu meira en með lyfleysu.', r: ['rask_oae_ondun'], vissa: 'stadfest' },
    { id: 'umhverfi', n: 'Öruggt umhverfi', hlekkur: 2, an: 2, med: 0, h: 'Það hættulega fjarlægt', x: 'Gömul málning, seglar og smáhlutir eru teknir burt og barnið fær annað að tyggja.', b: 'Go 1292', vissa: 'liklegt' },
  ],
  breytt: [
    { n: 'Sérviska', adur: 'Fólk sem borðar ís eða leir er bara skrýtið.', nu: 'Sterk tengsl eru við blóðleysi. Læknir ætti að mæla járn.', vissa: 'stadfest', r: ['rask_oae_jarn'] },
    { n: 'Framkallar uppköst', adur: 'Matur sem kemur upp er alltaf lotugræðgi eða bakflæði.', nu: 'Í jórturröskun kemur hann upp áreynslulaust og án vilja til að léttast.', vissa: 'stadfest', r: ['rask_oae_ham', 'rask_oae_jortur'] },
  ],
  spurn: [
    { q: 'Hvað er oft lágt hjá fólki með óætisfíkn?', o: ['Járn', 'Kólesteról', 'Þvagsýra', 'Kalsíum í beinum'], x: 'Líkurnar á blóðleysi voru rúmlega tvöfaldar.', r: ['rask_oae_jarn'] },
    { q: 'Hvað ýtir matnum upp í jórturröskun?', o: ['Kviðvöðvar sem spennast ósjálfrátt', 'Of mikil magasýra', 'Sýking í maga', 'Of lítið blóð'], x: 'Þrýstingurinn í maganum hækkar og hringvöðvinn gefur eftir.', r: ['rask_oae_ham'] },
    { q: 'Hvers vegna er blý sérstaklega hættulegt barni með járnskort?', o: ['Það tekur upp meira af blýi', 'Það tekur ekki upp blý', 'Járn breytist í blý', 'Það finnur ekki bragð'], x: 'Járnskortur eykur upptöku þungmálma.', b: 'GG 1080' },
    { q: 'Hvað er kennt við jórturröskun?', o: ['Öndun með þindinni', 'Að borða hraðar', 'Að liggja á maganum', 'Að drekka gos'], x: 'Hún keppir við spennuna í kviðvöðvunum.', r: ['rask_oae_ondun', 'rask_oae_ham'] },
  ],
  visb: ['Þunguð kona er alltaf með glas af ísmolum.', 'Hún segir að hún geti ekki hætt að bryðja.', 'Hana langar líka í krít og lyktin af mold er freistandi.', 'Blóðprufan sýnir lítið járn.'],
}
