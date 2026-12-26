import { HORN } from '../horn'
import type { Lykill, Roskun } from '../gerd'
import { pt, stad } from '../stadir'

const LYKILL: Lykill = [['#7fd0a8', 'GABA: róar'], ['#ff7a5c', 'Glútamat: örvar'], ['#ffd27a', 'Áfengi'], ['#8fb6ff', 'Bensódíazepín']]
export const afengisfrahvorf: Roskun = {
  id: 'afengisfrahvorf', n: 'Áfengisfráhvörf og delirium tremens', flokkur: 'fikn', lina: 'Þegar áfengið hverfur stendur heilinn eftir með bensínið í botni', litur: '#ffb86a', leit: 'titurvilla tremmi drykkjuóráð delirium tremens dt alcohol withdrawal fráhvarfskrampi skjálfti afeitrun áfengi alkóhól', hjalp: 'fikn', tenglar: [['Áfengi', '#/vimuefni/afengi'], ['Vímuefnafíkn', '#/raskanir/fikn'], ['Óráð', '#/raskanir/orad']],
  hvar: {
    h: 'Allur líkaminn fer í viðbragð', x: 'Allt að helmingur þeirra sem hafa drukkið mikið lengi fær fráhvörf þegar þeir hætta snögglega. Fæstir fá alvarleg fráhvörf en þau geta verið lífshættuleg. Smelltu á stað.', r: ['rask_afr_klin', 'rask_afr_yfir'],
    stadir: [
      stad('hreyfibork', 'Frumur kveikja saman', { h: 'Róandi og örvandi boð', x: 'GABA róar taugafrumur og glútamat örvar þær. Þau vega hvort á móti öðru.', b: 'Me 232, 251' }, { h: 'Ekkert heldur aftur af þeim', x: 'GABA-viðtakar hafa dofnað og NMDA-viðtökum fjölgað. Þá getur komið krampi.', b: 'Go 1165, 1166', r: ['rask_afr_krampi'] }),
      stad('hjarta', 'Hraður sláttur', { h: 'Rólegur taktur', x: 'Hjartað slær hægar þegar líkaminn hvílist.' }, { h: 'Hjartað hamast', x: 'Ósjálfráða kerfið er ofvirkt. Púls og blóðþrýstingur hækka.', b: 'Go 1166; Me 314' }),
      stad('hond', 'Skjálfti', { h: 'Kyrr hönd', x: 'Hún getur haldið á fullu glasi.' }, { h: 'Fínn skjálfti', x: 'Oft fyrsta merkið. Hann getur verið svo mikill að erfitt er að borða.', b: 'Go 1166; Ko 188' }),
      stad('hud', 'Sviti og hiti', { h: 'Kælir líkamann', x: 'Sviti gufar upp og ber hita burt.' }, { h: 'Sviti og stundum hár hiti', x: 'Hár hiti í óráði er hættumerki.', b: 'Ko 188', r: ['rask_afr_yfir'] }),
    ],
  },
  bilun: {
    sena: 'Vogin', horn: HORN, lykill: LYKILL,
    heil: { h: 'Vogin er jöfn', x: 'Róandi og örvandi boð vega jafnt. Heilinn er vakandi en rólegur.', b: 'Me 232, 251' },
    sjuk: { h: 'Lóðið hverfur af annarri skálinni', x: 'Heilinn hefur vanist áfenginu og bætt við örvandi viðtökum. Þegar áfengið hverfur er of lítið af róandi boðum.', b: 'Go 1165' },
  },
  framvinda: {
    sena: 'Vogin', horn: HORN, lykill: LYKILL, heiti: 'Tímalínan',
    stig: [
      { n: 'Áður', h: 'Jafnvægi án áfengis', x: 'GABA og glútamat vega jafnt.', b: 'Me 232, 251' },
      { n: 'Vanur heili', h: 'Jafnvægi með áfengi', x: 'Áfengi styrkir GABA og dregur úr glútamati. Heilinn vegur á móti: róandi viðtakar dofna og örvandi fjölgar. Þetta er þol.', b: 'Go 1165' },
      { n: '6 tímar', h: 'Skjálfti, sviti og kvíði', x: 'Fráhvörf geta byrjað 6 tímum eftir síðasta drykk. Púlsinn hækkar og svefninn bregst.', b: 'Go 1166; Me 314' },
      { n: '1–2 dagar', h: 'Krampar geta komið', x: 'Um 10% fólks í fráhvörfum fá krampa. Stundum er hann fyrsta merkið.', b: 'Go 1166; Ko 188' },
      { n: '2–4 dagar', h: 'Delirium tremens', x: 'Rugl, ofskynjanir, hiti og mikill órói. Þetta er bráðatilfelli. Af þeim sem fá það á spítala deyja um 1 til 4%, og færri ef meðferðin byrjar snemma.', b: 'Go 1166', r: ['rask_afr_yfir'], vissa: 'stadfest' },
      { n: 'Eftir', h: 'Heilinn jafnar sig', x: 'Fráhvörfin ganga yfir en löngun og kvíði geta varað lengur. Þess vegna skiptir stuðningurinn á eftir máli.', b: 'Go 1166; Ko 186', r: ['rask_afr_klin'] },
    ],
    smatt: 'Skýringarmynd. Tímarnir skarast og fæstir fara í gegnum öll stigin. Sá sem hefur drukkið mikið daglega ætti ekki að hætta snögglega án læknis. Krampi, rugl eða hár hiti: 112.',
  },
  einkenni: [
    { id: 'skjalfti', n: 'Skjálfti', p: pt('hond'), x: 'Hendurnar titra og það sést best þegar fólk réttir þær fram.', kedja: ['Ósjálfráða kerfið er ofvirkt.', 'Róandi boð heilans eru of veik.', 'Áfengið hvarf en aðlögunin er eftir.'], b: 'Go 1165, 1166' },
    { id: 'krampi', n: 'Krampi', p: pt('hreyfibork'), x: 'Stuttur krampi í öllum líkamanum með meðvitundarleysi.', kedja: ['Margar taugafrumur kveikja í einu.', 'Glútamat hefur of mikið vægi.', 'NMDA-viðtökum hafði fjölgað.'], b: 'Go 1165, 1166' },
    { id: 'ofskynjanir', n: 'Ofskynjanir', p: pt('hnakki'), x: 'Fólk sér, heyrir eða finnur eitthvað skríða á húðinni. Sumir vita að það er ekki raunverulegt.', kedja: ['Heilinn er ofurvakandi.', 'Hömlun vantar.'], b: 'Go 1166' },
    { id: 'rugl', n: 'Rugl', p: pt('framheili'), x: 'Fólk veit ekki hvar það er og nær ekki að halda athygli. Þá er það orðið óráð.', kedja: ['Boðin í heilanum eru í óreiðu.', 'Fráhvörfin eru orðin alvarleg.'], b: 'Go 1166', r: ['rask_afr_yfir'] },
  ],
  maeling: {
    h: 'Hve alvarleg eru fráhvörfin?', x: 'Starfsfólk metur einkennin aftur og aftur, því þau geta versnað hratt. Ekkert eitt merki útilokar alvarleg fráhvörf.', b: 'Go 1166', r: ['rask_afr_spa'],
    lidir: [
      { id: 'saga', n: 'Fyrri fráhvörf', heil: 'Engin fyrri fráhvörf.', x: 'Fyrri fráhvörf eru sterkasta vísbendingin. Þeir sem hafa fengið óráð áður eru í meiri hættu.', b: 'Go 1166', r: ['rask_afr_spa'], s: 0.2 },
      { id: 'skodun', n: 'Skoðun', heil: 'Púls, hiti og skjálfti eru innan marka.', x: 'Skjálfti, sviti, púls, blóðþrýstingur, óróleiki og áttun eru metin.', b: 'Go 1166', s: 0.4 },
      { id: 'annad', n: 'Annað sem líkist', heil: 'Ekkert annað finnst.', x: 'Höfuðáverki og sýking geta líka valdið rugli. Þess er alltaf leitað.', b: 'Go 1167', s: 0.8 },
      { id: 'b1', n: 'B1-vítamín', heil: 'Nóg af þíamíni.', x: 'Skortur er algengur eftir mikla drykkju og getur skaðað heilann. Þess vegna er þíamín gefið.', b: 'GG 655; Me 318', r: ['rask_afr_yfir'], s: 0.4 },
    ],
  },
  kedja: ['Heilinn venst áfenginu', 'Áfengið hverfur', 'Örvandi boð fá yfirhöndina', 'Skjálfti, krampi eða óráð'],
  lyf: [{ id: 'diazepam', skref: 'Viðtakinn', hlekkur: 2 }],
  inngrip: [
    { id: 'bzd', n: 'Bensódíazepín', hlekkur: 2, an: 3, med: 6, h: 'Lóð á léttari skálina', x: 'Þau styrkja GABA á sama viðtaka og áfengið verkaði á. Í þremur rannsóknum fengu mun færri krampa en með lyfleysu. Þau eru gefin undir eftirliti og svo dregið úr þeim.', b: 'Me 342; Go 1168', r: ['rask_afr_bzd'], vissa: 'stadfest' },
    { id: 'thiamin', n: 'Þíamín og vökvi', hlekkur: 3, an: 2, med: 5, h: 'Ver heilann gegn skorti', x: 'B1-vítamín kemur í veg fyrir heilaskaða af skorti. Vökvi og sölt leiðrétta það sem tapast með svita og uppköstum. Það stöðvar ekki fráhvörfin sjálf.', b: 'GG 655; Go 1167, 1168', r: ['rask_afr_yfir'], vissa: 'liklegt' },
    { id: 'studningur', n: 'Stuðningur á eftir', hlekkur: 0, an: 1, med: 5, h: 'Afeitrun er fyrsta skrefið', x: 'Meðferð við fráhvörfum er ekki meðferð við fíkninni. Áframhaldandi meðferð fylgir á eftir.', r: ['rask_afr_klin'], vissa: 'stadfest' },
  ],
  breytt: [
    { n: 'Hvað olli óráðinu?', adur: 'Lengi var deilt um hvort áfengið sjálft eða skorturinn á því ylli óráði.', nu: 'Rannsókn frá 1955 sýndi að það var stöðvunin. Hún var gerð á föngum og þætti ekki siðferðilega verjandi núna.', vissa: 'stadfest', b: 'Go 1165' },
    { n: 'Lífslíkur', adur: 'Árið 1912 dó um helmingur þeirra sem fengu delirium tremens á einum spítala í Boston.', nu: 'Nú deyja um 1 til 4% þeirra sem fá það á spítala.', vissa: 'stadfest', b: 'Go 1165', r: ['rask_afr_yfir'] },
    { n: 'Endurtekin fráhvörf', adur: 'Hver fráhvörf voru talin standa ein og sér.', nu: 'Margt bendir til að þau versni með hverju skipti. Það kallast kindling. Dýratilraunir styðja það vel en beina sönnun vantar hjá fólki.', vissa: 'liklegt', b: 'Go 1165; Ko 209', r: ['rask_afr_ara'] },
    { n: 'Skammtar eftir klukku', adur: 'Lyfin voru gefin á föstum tímum, sama hvernig fólki leið.', nu: 'Oft er nú gefið eftir einkennum. Þá þurfti minna af lyfjum og meðferðin varð styttri hjá fólki með væg fráhvörf.', vissa: 'liklegt', b: 'Go 1168' },
  ],
  spurn: [
    { q: 'Hvers vegna verður heilinn ofvirkur þegar áfengið hverfur?', o: ['Róandi boð hafa dofnað og örvandi styrkst', 'Of mikið GABA safnast upp', 'Áfengið breytist í glútamat', 'Blóðsykurinn hækkar'], x: 'Aðlögunin að áfenginu situr eftir þegar það er farið.', b: 'Go 1165' },
    { q: 'Hvenær kemur delirium tremens oftast?', o: ['2 til 4 dögum eftir síðasta drykk', 'Meðan fólk er ölvað', 'Eftir 30 mínútur', 'Eftir 3 mánuði'], x: 'Oftast 48 til 96 tímum eftir að drykkju er hætt.', b: 'Go 1166' },
    { q: 'Hvað greinir delirium tremens frá vægari fráhvörfum?', o: ['Rugl og skert athygli', 'Skjálfti í höndum', 'Sviti', 'Svefnleysi'], x: 'Skjálfti, sviti og svefnleysi geta líka fylgt vægum fráhvörfum.', b: 'Go 1166' },
    { q: 'Hvernig virka bensódíazepín í fráhvörfum?', o: ['Þau styrkja áhrif GABA', 'Þau loka GABA-viðtökum', 'Þau brjóta niður áfengi', 'Þau örva NMDA-viðtaka'], x: 'Þau koma í stað róandi áhrifanna sem hurfu.', b: 'Me 342; Go 1168' },
    { q: 'Hvers vegna er þíamín gefið?', o: ['Til að verja heilann gegn B1-skorti', 'Til að stöðva krampa', 'Til að flýta niðurbroti áfengis', 'Til að lækka hita'], x: 'Skortur getur valdið Wernicke-Korsakoff.', b: 'GG 655; Me 318' },
  ],
  visb: ['Manneskjan var lögð inn vegna beinbrots fyrir þremur dögum.', 'Hún drakk mikið á hverjum degi en sagði engum frá því.', 'Hendurnar skjálfa, hún svitnar og púlsinn er hraður.', 'Nú veit hún ekki hvar hún er og sér skordýr á veggnum.'],
}
