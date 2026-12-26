import { HORN } from '../horn'
import type { Lykill, Roskun } from '../gerd'
import { pt, stad } from '../stadir'

const LYKILL: Lykill = [['#ff6a7a', 'Geðrof'], ['#6fb8ff', 'Skap'], ['#ffd24a', 'Dópamín']]
export const gedrofannad: Roskun = {
  id: 'gedrofannad', n: 'Skammvinnt geðrof og skyldar raskanir', flokkur: 'gedrof', lina: 'Geðrof er einkenni og tíminn segir til um röskunina', litur: '#ff9a8a', leit: 'geðrof brátt geðrof geðhvarfaklofi schizoaffective ranghugmyndaröskun delusional disorder psychosis vímuefnageðrof svefnleysi ofskynjanir', hjalp: 'bradagedi', tenglar: [['Geðrof af völdum efna', '#/raskanir/efnagedrof'], ['Geðklofi', '#/raskanir/gedklofi'], ['Geðhvörf', '#/raskanir/gedhvorf'], ['Vímuefni', '#/vimuefni']],
  hvar: {
    h: 'Margar leiðir að sama ástandi', x: 'Vímuefni, svefnleysi, áfall og margar raskanir geta kallað fram geðrof. Smelltu á stað.', b: 'Me 634; GG 419, 420', r: ['rask_grf_umbr', 'rask_grf_svefn'],
    stadir: [
      stad('umbun', 'Allt virðist skipta máli', { h: 'Dópamín merkir það sem skiptir máli', x: 'Braut úr miðheila stýrir því hvað fangar athyglina.', b: 'Me 377' }, { h: 'Of sterk boð', x: 'Mesólimbíska brautin tengist ranghugmyndum og ofskynjunum. Mest er vitað um þetta í geðklofa.', b: 'Me 657', vissa: 'liklegt' }, undefined, 125),
      stad('heyrnarborkur', 'Raddir', { h: 'Vinnur úr hljóði', x: 'Heyrnarbörkurinn svarar því sem kemur frá eyranu.', b: 'Gu 640' }, { h: 'Heyrir án hljóðs', x: 'Fólk heyrir raddir sem aðrir heyra ekki. Þær finnast jafn raunverulegar.', b: 'Me 634', vissa: 'stadfest' }, undefined, 45),
      stad('framheili', 'Erfitt að prófa hugsunina', { h: 'Ber saman við raunveruleikann', x: 'Framheilinn metur og leiðréttir.', b: 'Me 78' }, { h: 'Leiðréttir síður', x: 'Ranghugmynd stendur þótt rök mæli gegn henni.', b: 'Me 634', vissa: 'liklegt' }),
      stad('undirstuka', 'Svefninn fyrst', { h: 'Sér um svefn og vöku', x: 'Svefnþörfin vex með hverri vökustund.', r: ['rask_grf_svefn'] }, { h: 'Vaka getur kallað fram geðrof', x: 'Skynvillur komu eftir einn til tvo sólarhringa án svefns og ranghugmyndir eftir þrjá.', r: ['rask_grf_svefn'], vissa: 'stadfest' }, undefined, -110),
    ],
  },
  bilun: {
    sena: 'Timalina', horn: HORN, lykill: LYKILL,
    heil: { h: 'Skap og skynjun í jafnvægi', x: 'Skapið sveiflast en fólk veit hvað er raunverulegt.', b: 'Me 634' },
    sjuk: { h: 'Geðrof', x: 'Raunveruleikinn brenglast. Hve lengi það varir og hvort skapið breytist um leið segir til um hvað þetta er.', b: 'Me 634', r: ['rask_grf_grein'], vissa: 'stadfest' },
  },
  framvinda: {
    sena: 'Timalina', horn: HORN, lykill: LYKILL, heiti: 'Ólík mynstur á einu ári',
    stig: [
      { n: 'Án geðrofs', h: 'Aðeins skapsveiflur', x: 'Skapið fer upp og niður eins og hjá öllum.', b: 'Me 634' },
      { n: 'Skammvinnt geðrof', h: 'Byrjar hratt og hverfur', x: 'Stendur í daga eða vikur. Horfur eru betri en eftir fyrsta geðrof í geðklofa.', r: ['rask_grf_grein', 'rask_grf_horfur'], vissa: 'stadfest' },
      { n: 'Eftir vímuefni', h: 'Fjórðungur þróar geðklofa síðar', x: 'Hlutfallið var hæst eftir kannabis, um 34%, og um 22% eftir amfetamín.', b: 'Me 416', r: ['rask_grf_umbr'], vissa: 'stadfest' },
      { n: 'Geðhvarfaklofi', h: 'Skap og geðrof saman', x: 'Miklar skapsveiflur fylgja en geðrofið kemur líka þegar skapið er stöðugt. Mörkin við geðklofa og geðhvörf eru óljós.', r: ['rask_grf_sad'], vissa: 'liklegt' },
      { n: 'Ranghugmyndaröskun', h: 'Ein föst hugmynd', x: 'Hugmyndin varir í mánuði eða ár en annað í lífinu gengur oft vel. Fáar rannsóknir eru til á meðferð.', b: 'Me 634', r: ['rask_grf_delus'], vissa: 'ovist' },
    ],
    smatt: 'Skýringarmynd af mynstri yfir tíma. Geðrof í fyrsta sinn er bráðamál. Hringdu í 112 eða leitaðu á bráðamóttöku geðsviðs.',
  },
  einkenni: [
    { id: 'raddir', n: 'Raddir', p: pt('heyrnarborkur'), x: 'Heyrir raddir eða hljóð sem aðrir heyra ekki.', kedja: ['Heilinn býr til skynjun án áreitis.', 'Of mikið dópamín gefur henni vægi.'], b: 'Me 634, 657' },
    { id: 'rang', n: 'Ranghugmynd', p: pt('framheili'), x: 'Föst sannfæring, til dæmis um að vera undir eftirliti.', kedja: ['Tilviljanir virðast hafa merkingu.', 'Framheilinn leiðréttir það ekki.'], b: 'Me 634' },
    { id: 'svefn', n: 'Sefur ekki', p: pt('undirstuka'), x: 'Svefnleysi er bæði undanfari og fylgifiskur.', kedja: ['Vaka eykur skynvillur.', 'Geðrofið heldur fólki svo vakandi.'], r: ['rask_grf_svefn'] },
    { id: 'skap', n: 'Skapsveiflur', p: pt('gyrdill'), x: 'Oflæti eða djúpt þunglyndi um leið og geðrofið.', kedja: ['Þetta bendir til geðhvarfaklofa eða geðhvarfa.'], r: ['rask_grf_sad'] },
  ],
  maeling: {
    h: 'Hvað er skoðað?', x: 'Fyrst er leitað að orsök sem hægt er að laga strax.', b: 'GG 419, 420',
    lidir: [
      { id: 'likami', n: 'Líkami og efni', heil: 'Ekkert finnst.', x: 'Vímuefni, lyf, sýkingar og flog eru útilokuð.', b: 'GG 419; Me 416', s: 0.5 },
      { id: 'timi', n: 'Tími', heil: 'Engin geðrofseinkenni.', x: 'Dagar til vikur benda til skammvinns geðrofs. Mánuðir benda til annars.', r: ['rask_grf_grein'], s: 0.25 },
      { id: 'skap', n: 'Skapið', heil: 'Sveiflast innan marka.', x: 'Skoðað er hvort geðrofið kemur aðeins með oflæti eða þunglyndi eða líka án þess.', r: ['rask_grf_sad'], s: 0.75 },
    ],
  },
  kedja: ['Svefnleysi, vímuefni, áfall eða erfðir', 'Dópamínboð verða of sterk', 'Skynjun og hugmyndir brenglast', 'Fólk missir fótfestuna'],
  lyf: [{ id: 'quetiapin', skref: 'D2-viðtakinn', hlekkur: 1 }, { id: 'aripiprasol', skref: 'Jafnvægið', hlekkur: 1 }, { id: 'litium', skref: 'Ensímið', hlekkur: 1 }],
  inngrip: [
    { id: 'svefn', n: 'Svefn', hlekkur: 0, an: 1, med: 0, h: 'Geðrof eftir vöku gengur oft yfir', x: 'Hjá flestum sem höfðu vakað lengi hurfu einkennin eftir svefn en ekki hjá öllum.', r: ['rask_grf_svefn'], vissa: 'liklegt' },
    { id: 'efni', n: 'Án vímuefna', hlekkur: 0, an: 2, med: 0, h: 'Kveikjan er tekin burt', x: 'Eftirfylgd skiptir miklu því hluti fólks þróar langvinnari röskun.', r: ['rask_grf_umbr'], vissa: 'stadfest' },
  ],
  breytt: [
    { n: 'Geðrof er geðklofi', adur: 'Sá sem fer í geðrof er með geðklofa.', nu: 'Geðrof er einkenni sem kemur í mörgum röskunum og líka af svefnleysi og vímuefnum.', vissa: 'stadfest', b: 'Me 634', r: ['rask_grf_umbr', 'rask_grf_svefn'] },
    { n: 'Skýr mörk', adur: 'Geðklofi og geðhvörf eru algerlega aðskilin.', nu: 'Geðhvarfaklofi liggur á milli þeirra og margir telja þetta vera eitt róf.', vissa: 'liklegt', r: ['rask_grf_sad'] },
  ],
  spurn: [
    { q: 'Hvaða vímuefni tengdist hæstu hlutfalli geðklofa eftir vímuefnageðrof?', o: ['Kannabis', 'Alkóhól', 'Ópíóíðar', 'Koffín'], x: 'Hlutfallið var um 34%.', r: ['rask_grf_umbr'] },
    { q: 'Hvað einkennir geðhvarfaklofa?', o: ['Bæði geðrof og miklar skapsveiflur', 'Aðeins minnisleysi', 'Aðeins kvíði', 'Flog og lömun'], x: 'Geðrofið kemur líka þegar skapið er stöðugt.', r: ['rask_grf_sad'] },
    { q: 'Hvað getur gerst eftir þrjá sólarhringa án svefns?', o: ['Ofskynjanir og ranghugmyndir', 'Betra minni', 'Ekkert', 'Hiti og útbrot'], x: 'Oftast gengur það yfir eftir svefn.', r: ['rask_grf_svefn'] },
    { q: 'Hvaða braut tengist ranghugmyndum og ofskynjunum mest?', o: ['Mesólimbíska dópamínbrautin', 'Sjónbrautin', 'Hreyfibrautin í mænu', 'Heyrnartaugin'], x: 'Hún liggur úr miðheila í umbunarkjarna.', b: 'Me 657' },
  ],
  visb: ['Ungur maður hefur varla sofið í fjóra sólarhringa.', 'Hann heyrir hvísl og heldur að nágranninn fylgist með sér.', 'Engin merki eru um vímuefni.', 'Eftir nokkra daga á deild og góðan svefn hverfa einkennin.'],
}
