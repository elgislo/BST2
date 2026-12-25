import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#7cd0ff', 'Loft'], ['#ffd45a', 'Taugaboð til tungunnar'], ['#ff7a6a', 'Súrefni í blóði']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [0.6, 0.6, 14], a: [0.4, 0, 0] }
export const kaefisvefn: Sjukdomur = {
  id: 'kaefisvefn', n: 'Kæfisvefn', flokkur: 'ondun', lina: 'Kokið lokast aftur og aftur í svefni', litur: '#7cb8ff', leit: 'sleep apnea apnoea osa hrotur öndunarhlé syfja cpap svefnöndunartæki kok tunga svefn',
  hvar: {
    h: 'Í kokinu, á bak við tunguna', x: 'Kokið hefur engin bein eða brjósk sem halda því opnu. Vöðvar sjá um það. Smelltu á stað.', b: 'Gu 513', r: ['kaef_jor'],
    stadir: [
      { id: 'kok', n: 'Kok', p: [0.05, 5.75, 0.55], hl: -90, sv: 'blettur', m: 'Lokast í svefni', an: { h: 'Vöðvar halda opnu', x: 'Tunguvöðvinn togar tunguna fram og loftið kemst fram hjá.', r: ['kaef_jor'] }, med: { h: 'Veggirnir falla saman', x: 'Vöðvarnir slakna í svefni. Í þröngu koki leggst tungan að afturveggnum.', b: 'Gu 513' } },
      { id: 'heili', n: 'Heili', p: [0.4, 7.2, 0.4], hl: 90, lif: ['heili'], m: 'Vaknar oft', med: { h: 'Svefninn slitnar', x: 'Heilinn vaknar í stutta stund til að opna kokið. Fæstir muna eftir því.', b: 'Gu 513', r: ['kaef_jor'] } },
      { id: 'hjarta', n: 'Hjarta og æðar', p: [0.2, 3.95, 0.8], hl: 100, lif: ['hjarta'], m: 'Álag á nóttunni', med: { h: 'Blóðþrýstingurinn rýkur upp', x: 'Lítið súrefni og sífelldar örvökur kveikja á streituviðbragðinu. Háþrýstingur er algengur.', b: 'Gu 513' } },
    ],
  },
  bilun: {
    sena: 'Kokid', horn: HORN, lykill: LYKILL,
    heil: { h: 'Loftið kemst fram hjá tungunni', x: 'Taugaboð halda tungunni spenntri. Kokið helst opið þótt innöndun sogi í veggina.', r: ['kaef_jor'] },
    sjuk: { h: 'Lungun toga en ekkert loft kemst inn', x: 'Tungan og gómurinn liggja upp að afturvegg koksins. Súrefnið í blóðinu fellur.', b: 'Gu 513' },
  },
  framvinda: {
    sena: 'Kokid', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Vakandi', h: 'Vöðvarnir vinna', x: 'Heilinn sendir stöðug boð til tungunnar. Það gerir meira gagn ef kokið er þröngt frá náttúrunnar hendi.', r: ['kaef_jor'] },
      { n: 'Sofnar', h: 'Boðunum fækkar', x: 'Vöðvar í koki slakna hjá öllum í svefni. Hjá flestum er samt nóg pláss.', b: 'Gu 513' },
      { n: 'Hrotur', h: 'Loftið þýtur um þröngt op', x: 'Mjúki gómurinn titrar í loftstraumnum. Það eru hroturnar.', b: 'Gu 513' },
      { n: 'Öndunarhlé', h: 'Kokið lokast', x: 'Loftið stöðvast í 10 sekúndur eða lengur. Súrefni fellur og koltvísýringur safnast upp.', b: 'Gu 513' },
      { n: 'Örvaka', h: 'Heilinn grípur inn í', x: 'Hann vaknar í augnablik og tungan spennist. Loftið þýtur inn, svo sofnar viðkomandi og allt byrjar aftur.', b: 'Gu 513', r: ['kaef_jor'] },
    ],
    smatt: 'Þetta getur gerst 300 til 500 sinnum á nóttu þegar verst lætur. Líkurnar aukast með fitu um háls, stórri tungu, stórum hálskirtlum og sumu kjálkalagi.',
  },
  einkenni: [
    { id: 'hrotur', n: 'Háværar hrotur', p: [0.05, 5.75, 0.55], x: 'Svo kemur þögn og loks hrjótandi andköf. Oft er það makinn sem tekur eftir þessu.', kedja: ['Mjúki gómurinn titrar.', 'Loftið þýtur um þröngt kok.', 'Vöðvarnir slakna í svefni.'], b: 'Gu 513' },
    { id: 'syfja', n: 'Syfja á daginn', p: [0.4, 7.2, 0.4], x: 'Fólk sofnar við lestur, fyrir framan sjónvarpið og jafnvel undir stýri.', kedja: ['Djúpsvefninn verður of stuttur.', 'Heilinn vaknar mörgum sinnum á nóttu.', 'Kokið lokast aftur og aftur.'], b: 'Gu 513', r: ['kaef_spi'] },
    { id: 'thrystingur', n: 'Hár blóðþrýstingur', p: [0.2, 3.95, 0.8], x: 'Hann getur haldist hár á daginn líka.', kedja: ['Æðarnar dragast saman.', 'Streituviðbragðið fer í gang.', 'Súrefnið fellur og heilinn vaknar.'], b: 'Gu 513' },
  ],
  maeling: {
    h: 'Hvernig er þetta mælt?', x: 'Sofið er með nema sem skrá öndun og súrefni.', r: ['kaef_jor'],
    lidir: [
      { id: 'ahi', n: 'Öndunarhlé á klukkustund', heil: 'Færri en 5.', x: 'Talin eru hlé og grunn öndun. Kæfisvefn með dagsyfju miðast við fleiri en 5 á klukkustund.', r: ['kaef_jor'], s: 1 },
      { id: 'surefni', n: 'Súrefnismettun', heil: 'Jöfn alla nóttina.', x: 'Hún fellur í hverju hléi og rýkur upp þegar loftið kemst inn. Línan verður eins og sagarblað.', b: 'Gu 513', r: ['kaef_jor'], s: 1 },
    ],
  },
  kedja: ['Þröngt kok', 'Vöðvarnir slakna í svefni', 'Kokið lokast', 'Súrefni fellur og heilinn vaknar'],
  lyf: [],
  inngrip: [
    { id: 'cpap', n: 'Svefnöndunartæki', hlekkur: 2, an: 3, med: 5, h: 'Loftþrýstingur heldur kokinu opnu', x: 'Tækið blæs lofti um grímu á nefi. Þrýstingurinn ýtir veggjum koksins í sundur eins og spelka úr lofti. Vöðvarnir eru jafn slakir og áður. Tækið heitir CPAP á ensku.', b: 'Gu 513', r: ['kaef_spi'] },
    { id: 'munnstykki', n: 'Munnstykki', hlekkur: 0, an: 3, med: 6, h: 'Neðri kjálkinn færist fram', x: 'Munnstykkið heldur neðri kjálkanum framar en venjulega. Tungan er föst við kjálkann og fylgir með. Þá stækkar plássið á bak við hana.', r: ['kaef_spi'] },
  ],
  spurn: [
    { q: 'Af hverju lokast kokið frekar í svefni?', o: ['Vöðvarnir sem halda því opnu slakna', 'Barkinn styttist', 'Lungun hætta að toga', 'Nefið fyllist af slími'], x: 'Kokið hefur hvorki bein né brjósk til að halda sér opnu.', b: 'Gu 513', r: ['kaef_jor'] },
    { q: 'Hvað bindur enda á öndunarhléið?', o: ['Heilinn vaknar í stutta stund', 'Hjartað stoppar', 'Maginn þrýstir á þindina', 'Tungan skreppur saman'], x: 'Þá spennast vöðvarnir og kokið opnast.', b: 'Gu 513', r: ['kaef_jor'] },
    { q: 'Hvað gerist í blóðinu í öndunarhléi?', o: ['Súrefni lækkar og koltvísýringur hækkar', 'Súrefni hækkar og koltvísýringur lækkar', 'Bæði hækka', 'Ekkert breytist'], x: 'Líkaminn notar súrefni áfram þótt ekkert nýtt komi inn.', b: 'Gu 513' },
    { q: 'Hvernig virkar svefnöndunartæki?', o: ['Loftþrýstingur heldur kokinu opnu', 'Það gefur svefnlyf', 'Það vekur fólk við hvert hlé', 'Það kælir kokið'], x: 'Tungan er jafn slök en veggirnir falla ekki saman.', b: 'Gu 513', r: ['kaef_spi'] },
  ],
  visb: ['Karlmaður á sextugsaldri er alltaf þreyttur.', 'Blóðþrýstingurinn er hár.', 'Makinn segir að hann hrjóti hátt.', 'Stundum hættir hann að anda og tekur svo andköf.'],
}
