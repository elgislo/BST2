import { HORN } from '../horn'
import type { Lykill, Roskun } from '../gerd'
import { pt, stad } from '../stadir'

const LYKILL: Lykill = [['#ffb347', 'Boð frá vefnum'], ['#ff5a5a', 'Verkur'], ['#7ab8ff', 'Bremsa frá heila']]
export const midlaegnaeming: Roskun = {
  id: 'midlaegnaeming', n: 'Miðlæg næming og vefjagigt', flokkur: 'hugur-likami', lina: 'Taugakerfið magnar verki þótt vefurinn sé gróinn', litur: '#ff7a5c', leit: 'miðlæg næming vefjagigt fibromyalgia langvinnir verkir verkjaröskun central sensitization nociplastic þreyta', tenglar: [['Taugar og heili', '#/taugar'], ['Slitgigt', '#/sjukdomar/slitgigt'], ['Iðraólga', '#/sjukdomar/idraolga']],
  hvar: {
    h: 'Magnarinn er í taugakerfinu', x: 'Verkur verður til í heilanum úr boðum sem mænan getur aukið eða dempað. Smelltu á stað.', b: 'Gu 585, 586', r: ['rask_nae_woolf'],
    stadir: [
      stad('maena', 'Magnar boðin', { h: 'Fyrsta stoppistöðin', x: 'Verkjataug skiptir yfir á nýja frumu í bakhorni mænunnar.', b: 'Gu 585; RD 542' }, { h: 'Svarar of sterkt', x: 'Eftir mikil verkjaboð verða frumurnar viðkvæmari. NMDA-viðtakar taka þátt í því.', b: 'RD 542', r: ['rask_nae_woolf'], vissa: 'stadfest' }),
      stad('stofn', 'Bremsan veikari', { h: 'Dempar verki', x: 'Brautir niður úr heilastofni draga úr boðunum með serótóníni, noradrenalíni og innri ópíóíðum.', b: 'Gu 586, 587; RD 545, 546' }, { h: 'Dempar minna', x: 'Hömlunin að ofan virðist minni í langvinnum verkjum af þessu tagi.', r: ['rask_nae_yfir'], vissa: 'liklegt' }),
      stad('eyja', 'Heilinn svarar meira', { h: 'Metur verkinn', x: 'Mörg svæði vinna saman að því að búa til upplifunina.', b: 'Gu 585, 586' }, { h: 'Sami þrýstingur, meiri svörun', x: 'Í vefjagigt kveikti vægur þrýstingur svörun í heila sem aðrir fengu aðeins við mun meiri þrýsting.', r: ['rask_nae_mynd'], vissa: 'liklegt' }),
      stad('bak', 'Vefurinn er oft gróinn', { h: 'Verkur varar við skaða', x: 'Verkur eftir meiðsli minnkar þegar vefurinn grær.', b: 'Gu 583' }, { h: 'Verkur án nýs skaða', x: 'Verkurinn er raunverulegur þótt ekkert sjáist á mynd.', r: ['rask_nae_yfir'], vissa: 'stadfest' }),
    ],
  },
  bilun: {
    sena: 'Magnarinn', horn: HORN, lykill: LYKILL,
    heil: { h: 'Verkurinn fylgir áreitinu', x: 'Lítil snerting gefur litla svörun og bremsan heldur á móti.', b: 'Gu 586' },
    sjuk: { h: 'Lítið áreiti, mikill verkur', x: 'Mænan magnar boðin og bremsan er veikari. Létt snerting eða gömul meiðsli geta þá valdið verk.', r: ['rask_nae_woolf', 'rask_nae_yfir'], vissa: 'stadfest' },
  },
  framvinda: {
    sena: 'Magnarinn', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Venjulegt', h: 'Boð í jafnvægi', x: 'Snerting er bara snerting.', b: 'Gu 586' },
      { n: 'Meiðsli', h: 'Kerfið verður viðkvæmt', x: 'Það er gagnlegt í byrjun því fólk hlífir sárinu. Yfirleitt gengur það til baka.', r: ['rask_nae_woolf'], vissa: 'stadfest' },
      { n: 'Magnarinn situr fastur', h: 'Vefurinn grær en verkurinn ekki', x: 'Næmin í mænu og heila heldur áfram án nýrra meiðsla.', r: ['rask_nae_woolf', 'rask_nae_yfir'], vissa: 'liklegt' },
      { n: 'Dreifður verkur', h: 'Víða um líkamann', x: 'Þreyta, slæmur svefn og erfiðleikar með einbeitingu fylgja oft. Þetta sést í vefjagigt.', r: ['rask_nae_yfir'], vissa: 'stadfest' },
      { n: 'Meðferð', h: 'Skrúfað niður í áföngum', x: 'Þolþjálfun bætti líðan og minnkaði verki lítillega í rannsóknum á vefjagigt.', r: ['rask_nae_hreyf'], vissa: 'liklegt' },
    ],
    smatt: 'Skýringarmynd. Næmi í taugakerfi er ekki hægt að mæla beint hjá einstaklingi í venjulegri skoðun.',
  },
  einkenni: [
    { id: 'snerting', n: 'Sárt við létta snertingu', p: pt('hud'), x: 'Faðmlag eða föt geta meitt.', kedja: ['Snertitaugar ná sambandi við verkjafrumur í mænu.', 'Frumurnar í bakhorni eru orðnar viðkvæmar.'], r: ['rask_nae_woolf'] },
    { id: 'dreift', n: 'Dreifðir verkir', p: pt('bak'), x: 'Verkir á mörgum stöðum í einu.', kedja: ['Svæðið sem hver taugafruma svarar fyrir stækkar.', 'Heilinn dempar minna.'], r: ['rask_nae_woolf', 'rask_nae_yfir'] },
    { id: 'threyta', n: 'Þreyta og slæmur svefn', p: pt('stofn'), x: 'Fólk vaknar óúthvílt.', kedja: ['Sömu kerfi stilla verki, svefn og vöku.', 'Lítill svefn eykur verkjanæmi.'], r: ['rask_nae_yfir'] },
    { id: 'thoka', n: 'Heilaþoka', p: pt('framheili'), x: 'Erfitt er að muna og halda einbeitingu.', kedja: ['Verkir taka athygli.', 'Svefninn endurnærir ekki.'], r: ['rask_nae_yfir'] },
  ],
  maeling: {
    h: 'Saga og skoðun', x: 'Engin blóðprufa eða mynd sýnir miðlæga næmingu. Önnur skýring er útilokuð eftir þörfum.', r: ['rask_nae_yfir'],
    lidir: [
      { id: 'kort', n: 'Verkjakort', heil: 'Verkur á einum stað sem dofnar.', x: 'Verkir víða í meira en þrjá mánuði, ásamt þreytu og slæmum svefni.', r: ['rask_nae_yfir', 'rask_nae_icd'], s: 0.75 },
      { id: 'thryst', n: 'Þrýstingur', heil: 'Vægur þrýstingur er ekki sár.', x: 'Þrýstingur sem öðrum finnst þægilegur veldur verk.', r: ['rask_nae_mynd'], s: 0.5 },
      { id: 'blod', n: 'Blóðprufur', heil: 'Venjulegar.', x: 'Líka venjulegar hér. Þær eru teknar til að útiloka gigt eða vanvirkan skjaldkirtil.', r: ['rask_nae_yfir'], s: 0.25 },
    ],
  },
  kedja: ['Mikil eða langvinn verkjaboð', 'Frumur í mænu verða viðkvæmar', 'Bremsan frá heila veikist', 'Lítið áreiti verður að verk'],
  lyf: [{ id: 'gabapentin', skref: 'Mænan', hlekkur: 1 }, { id: 'venlafaxin', skref: 'Ferjan', hlekkur: 2 }],
  inngrip: [
    { id: 'hreyfing', n: 'Þolþjálfun', hlekkur: 2, an: 3, med: 4, h: 'Betri lífsgæði, heldur minni verkir', x: 'Álagið er aukið hægt. Ávinningurinn er hóflegur en raunverulegur.', r: ['rask_nae_hreyf'], vissa: 'liklegt' },
    { id: 'preg', n: 'Pregabalín', hlekkur: 1, an: 2, med: 0, h: 'Minna losnar af boðefnum í mænu', x: 'Um 10% fleiri fengu mikla verkjastillingu en af lyfleysu. Aukaverkanir voru algengar.', r: ['rask_nae_preg'], b: 'RD 559, 589', vissa: 'stadfest' },
    { id: 'dulo', n: 'Duloxetín', hlekkur: 2, an: 2, med: 0, h: 'Styrkir bremsuna að ofan', x: 'Meira serótónín og noradrenalín verður eftir í taugamótum. Það dró úr verkjum í vefjagigt.', r: ['rask_nae_dulo'], b: 'RD 559', vissa: 'liklegt' },
  ],
  breytt: [
    { n: 'Verkur er skaði', adur: 'Mikill verkur þýðir mikil meiðsli.', nu: 'Verkur getur haldið áfram eftir að vefurinn grær. Langvinnir verkir hafa nú eigin kóða í ICD-11.', vissa: 'stadfest', r: ['rask_nae_icd', 'rask_nae_yfir'] },
    { n: 'Bara í taugakerfinu', adur: 'Vefjagigt tengist ekki ónæmiskerfinu.', nu: 'Mótefni úr fólki með vefjagigt gerðu mýs næmari fyrir verkjum. Óvíst er hvað það þýðir fyrir meðferð.', vissa: 'ovist', r: ['rask_nae_igg'] },
  ],
  spurn: [
    { q: 'Hvar magnast verkjaboðin fyrst?', o: ['Í bakhorni mænu', 'Í hnakkablaði', 'Í vöðvanum', 'Í litla heila'], x: 'Þar skipta boðin yfir á nýja frumu.', b: 'RD 542' },
    { q: 'Hvaða viðtaki tekur þátt í næmingunni?', o: ['NMDA-viðtaki', 'Insúlínviðtaki', 'H2-viðtaki', 'Beta-1-viðtaki'], x: 'Glútamat virkjar hann.', b: 'RD 542' },
    { q: 'Hvernig dempar heilinn verki?', o: ['Með brautum niður í mænu', 'Með því að loka æðum', 'Með meira insúlíni', 'Með því að hægja á hjarta'], x: 'Serótónín, noradrenalín og innri ópíóíðar bera boðin.', b: 'Gu 586, 587' },
    { q: 'Hvað sýna blóðprufur í vefjagigt?', o: ['Venjuleg gildi', 'Mikla bólgu', 'Lágt kalíum', 'Háan blóðsykur'], x: 'Þær eru notaðar til að útiloka annað.', r: ['rask_nae_yfir'] },
  ],
  visb: ['Kona hefur haft verki um allan líkamann í tvö ár.', 'Létt snerting á handlegg er sár.', 'Myndir og blóðprufur eru venjulegar.', 'Hún sefur illa og vaknar þreytt.'],
}
