import { HORN } from '../horn'
import type { Lykill, Roskun } from '../gerd'
import { pt, stad } from '../stadir'

const LYKILL: Lykill = [['#ffc94a', 'Birta og birtuboð'], ['#8fe0ff', 'Melatónín']]
export const skammdegi: Roskun = {
  id: 'skammdegi', n: 'Skammdegisþunglyndi', flokkur: 'skap', lina: 'Depurð sem kemur með myrkrinu og fer með vorinu', litur: '#ffc94a', leit: 'árstíðabundið þunglyndi seasonal affective disorder sad vetrarþunglyndi ljósameðferð dagsljósalampi skammdegi', hjalp: 'sjalfsvig', tenglar: [['Þunglyndi', '#/raskanir/thunglyndi'], ['Augað', '#/auga']],
  hvar: {
    h: 'Auga, klukka og skap', x: 'Birta gerir fleira en að sýna okkur heiminn. Hún stillir klukku og hefur áhrif á skap. Smelltu á stað.', r: ['rask_ska_ipr', 'rask_ska_braut'],
    stadir: [
      stad('auga', 'Fá minni birtu', { h: 'Frumur sem mæla birtu', x: 'Í sjónhimnunni eru taugafrumur með eigið ljósnæmi. Þær stilla lífsklukkuna.', r: ['rask_ska_ipr'] }, { h: 'Lítið dagsljós', x: 'Á veturna er dagsbirtan stutt og dauf og þessar frumur fá lítið ljós.' }, undefined, 210),
      stad('kongull', 'Löng nótt', { h: 'Nóttin jafnlöng allt árið', x: 'Hjá fólki án árstíðasveiflu breyttist lengd melatónínlosunar ekki milli árstíða.', r: ['rask_ska_mela'] }, { h: 'Vetrarnóttin er lengri', x: 'Hjá fólki með skammdegisþunglyndi losnaði melatónín lengur á vetrarnóttum en sumarnóttum. Það minnir á árstíðamerki hjá dýrum.', r: ['rask_ska_mela'], vissa: 'liklegt' }),
      stad('framheili', 'Minna serótónín', { h: 'Færri ferjur á veturna', x: 'Serótónínferjur sjúga serótónín upp milli taugafrumna. Hjá öðrum fækkar þeim yfir veturinn.', r: ['rask_ska_sert'] }, { h: 'Ferjunum fækkar minna', x: 'Hjá fólki með skammdegisþunglyndi fækkaði þeim mun minna. Líklega er serótónín því sogað hraðar upp yfir veturinn.', r: ['rask_ska_sert'], vissa: 'liklegt' }),
    ],
  },
  bilun: {
    sena: 'Solarbogi', horn: HORN, lykill: LYKILL,
    heil: { h: 'Birtan nær alla leið', x: 'Björt dagsbirta kveikir á boðum frá auga til heila. Skapið sveiflast lítið milli árstíða.', r: ['rask_ska_ipr', 'rask_ska_sert'] },
    sjuk: { h: 'Veturinn þyngist', x: 'Þunglyndið kemur á haustin eða veturna, ár eftir ár, og hverfur á vorin. Oft fylgir því meiri svefn og meiri matarlyst.', r: ['rask_ska_fyrst'], vissa: 'liklegt' },
  },
  framvinda: {
    sena: 'Solarbogi', horn: HORN, lykill: LYKILL, heiti: 'Eitt ár',
    stig: [
      { n: 'Sumar', h: 'Einkennalaus', x: 'Skapið er gott og orkan næg.', r: ['rask_ska_fyrst'] },
      { n: 'Haust', h: 'Orkan dvín', x: 'Margir þurfa meiri svefn og langar meira í kolvetni.', r: ['rask_ska_fyrst'] },
      { n: 'Hávetur', h: 'Þunglyndi', x: 'Um 4% Íslendinga á aldrinum 17 til 67 ára mældust með skammdegisþunglyndi í könnun og 7–8% með vægari einkenni.', r: ['rask_ska_island'] },
      { n: 'Ljósameðferð', h: 'Björt birta úr lampa', x: 'Ljósið kemur í stað dagsbirtu og kveikir á sömu boðum frá auganu.', r: ['rask_ska_ljos', 'rask_ska_ipr'], vissa: 'liklegt' },
      { n: 'Vor', h: 'Gengur til baka', x: 'Einkennin hverfa þegar daginn lengir. Margir veikjast þó aftur næsta eða þarnæsta vetur.', r: ['rask_ska_fyrst', 'rask_ska_ham'] },
    ],
    smatt: 'Skýringarmynd. Sólarboginn sýnir hugmyndina en ekki nákvæma sólarhæð.',
  },
  einkenni: [
    { id: 'svefn', n: 'Sefur of mikið', p: pt('auga'), x: 'Fólk sefur lengur en vaknar samt þreytt.', kedja: ['Boð um nótt vara lengur.', 'Melatónín losnar lengur á veturna.', 'Heilinn merkir að árstíðin sé önnur.'], r: ['rask_ska_fyrst', 'rask_ska_mela'] },
    { id: 'matur', n: 'Löngun í kolvetni', p: pt('magi'), x: 'Matarlystin eykst og fólk þyngist oft yfir veturinn. Þyngdin gengur yfirleitt til baka.', kedja: ['Undirstúkan stýrir matarlyst.', 'Hún fær líka birtuboðin.'], b: 'Gu 845', r: ['rask_ska_fyrst', 'rask_ska_island'] },
    { id: 'skap', n: 'Depurð', p: pt('framheili'), x: 'Áhugi og gleði minnka.', kedja: ['Serótónínboð eru líklega veikari.', 'Serótónínferjum fækkar minna en hjá öðrum á veturna.'], r: ['rask_ska_sert'] },
    { id: 'orka', n: 'Orkuleysi', p: pt('laeri'), x: 'Það sem var auðvelt í ágúst er erfitt í janúar.', kedja: ['Þunglyndi dregur úr drifkrafti.', 'Svefninn endurnærir ekki.'], r: ['rask_ska_fyrst'] },
  ],
  maeling: {
    h: 'Hvað er metið?', x: 'Engin blóðprufa sýnir skammdegisþunglyndi. Mynstrið yfir árin skiptir mestu.', r: ['rask_ska_efi', 'rask_ska_island'],
    lidir: [
      { id: 'mynstur', n: 'Mynstrið', heil: 'Skapið sveiflast óháð árstíma.', x: 'Þunglyndi kemur á sama tíma ár eftir ár og hverfur þess á milli.', r: ['rask_ska_fyrst'], s: 0.5 },
      { id: 'listi', n: 'Spurningalisti', heil: 'Lítill munur á vetri og sumri.', x: 'Spurt er hve mikið líðan og hegðun breytast með árstíðum. Listinn var notaður í íslensku könnuninni.', r: ['rask_ska_island'], s: 0.5 },
      { id: 'annad', n: 'Aðrar skýringar', heil: 'Skjaldkirtill í lagi.', x: 'Vanvirkur skjaldkirtill getur líka valdið þreytu og sleni og því er hann oft kannaður.', b: 'Gu 917', s: 0.5 },
    ],
  },
  kedja: ['Lítil dagsbirta', 'Birtuboð frá auga veikjast', 'Klukka og serótónín fylgja ekki árstíðinni', 'Þunglyndi yfir veturinn'],
  lyf: [{ id: 'fluoxetin', skref: 'Ferjan', hlekkur: 2 }],
  inngrip: [
    { id: 'ljos', n: 'Ljósameðferð', hlekkur: 0, an: 2, med: 3, h: 'Dagsbirta úr lampa', x: 'Samantekt á slembirannsóknum sýndi að björt birta slær betur á einkennin en lyfleysa. Rannsóknirnar voru þó flestar litlar.', r: ['rask_ska_ljos'], vissa: 'liklegt' },
    { id: 'ham', n: 'Hugræn atferlismeðferð', hlekkur: 3, an: 2, med: 4, h: 'Lærdómur sem endist', x: 'Meðferðin er sniðin að vetrinum. Tveimur vetrum síðar höfðu 27% veikst aftur, en 46% eftir ljósameðferð.', r: ['rask_ska_ham'], vissa: 'liklegt' },
  ],
  breytt: [
    { n: 'Verst nyrst', adur: 'Því norðar sem fólk býr, þeim mun fleiri fá skammdegisþunglyndi.', nu: 'Það var sjaldgæfara á Íslandi en á austurströnd Bandaríkjanna. Hið sama sást hjá fólki af íslenskum ættum í Kanada. Erfðir gætu skýrt það.', vissa: 'liklegt', r: ['rask_ska_island', 'rask_ska_kanada'] },
    { n: 'Sérstök röskun', adur: 'Skammdegisþunglyndi er sjálfstæð röskun.', nu: 'Í bandaríska greiningarkerfinu DSM-5 er það þunglyndi með árstíðamynstri. Deilt er um hve vel það er afmarkað.', vissa: 'ovist', r: ['rask_ska_efi'] },
  ],
  spurn: [
    { q: 'Hvar eru frumurnar sem segja lífsklukkunni frá birtu?', o: ['Í sjónhimnunni', 'Í húðinni', 'Í heilakönglinum', 'Í litla heila'], x: 'Þær eru taugafrumur með eigið ljósnæmi.', r: ['rask_ska_ipr'] },
    { q: 'Hvernig er algengi skammdegisþunglyndis á Íslandi?', o: ['Lægra en búast mátti við', 'Það hæsta í heimi', 'Um helmingur fólks', 'Það þekkist ekki'], x: 'Um 4% í könnun, minna en á austurströnd Bandaríkjanna.', r: ['rask_ska_island'] },
    { q: 'Hvað einkennir oft svefn í skammdegisþunglyndi?', o: ['Fólk sefur meira', 'Fólk vaknar alltaf klukkan þrjú', 'Draumsvefn hverfur', 'Fólk gengur í svefni'], x: 'Meiri matarlyst er líka algeng.', r: ['rask_ska_fyrst'] },
    { q: 'Hvað gerist með serótónínferjur á veturna hjá fólki án árstíðasveiflu?', o: ['Þeim fækkar', 'Þeim fjölgar mikið', 'Þær hverfa', 'Þær breytast í viðtaka'], x: 'Hjá fólki með skammdegisþunglyndi fækkaði þeim minna.', r: ['rask_ska_sert'] },
  ],
  visb: ['Kona um þrítugt leitar til læknis í janúar.', 'Hún sefur tíu tíma en er alltaf þreytt og langar mikið í brauð.', 'Þetta er þriðji veturinn í röð.', 'Í maí er hún alltaf orðin hress aftur.'],
}
