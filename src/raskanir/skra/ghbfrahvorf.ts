import { HORN } from '../horn'
import type { Lykill, Roskun } from '../gerd'
import { pt, stad } from '../stadir'

const LYKILL: Lykill = [['#5fd6e8', 'GHB'], ['#ffa04a', 'GABA'], ['#c79bff', 'Kalíum út, fruman róast'], ['#5a78e8', 'Svefn'], ['#ff6a5a', 'Ofvirkur heili']]
export const ghbfrahvorf: Roskun = {
  id: 'ghbfrahvorf', n: 'GHB-fíkn og fráhvörf', flokkur: 'fikn', lina: 'Klukkan sem hringir á þriggja tíma fresti', litur: '#5fd6e8', leit: 'ghb gbl bútandíól smjörsýra ghb-fíkn fráhvörf óráð gammahýdroxýbútýrat ghb use disorder withdrawal', hjalp: 'bradagedi', tenglar: [['GHB', '#/vimuefni/ghb'], ['Áfengisfráhvörf', '#/raskanir/afengisfrahvorf'], ['Fráhvörf af róandi lyfjum', '#/raskanir/benzofrahvorf'], ['Svefnsækni', '#/raskanir/svefnsaekni']],
  hvar: {
    h: 'Bremsa sem þarf sífellt að halda niðri', x: 'GHB róar heilann en hverfur á innan við klukkutíma. Fráhvörfin geta verið lífshættuleg og því þarf læknishjálp til að hætta. Smelltu á stað.', b: 'Go 1189, 1191',
    stadir: [
      stad('undirstuka', 'Svefninn', { h: 'Ein samfelld nótt', x: 'Heilinn skiptir á milli vöku og svefns.', b: 'Gu 722' }, { h: 'Andvaka', x: 'Svefnleysi er meðal fyrstu og algengustu fráhvarfseinkennanna.', b: 'Me 539', r: ['rask_ghb_frahvorf', 'rask_ghb_lysing'], vissa: 'stadfest' }, undefined, 80),
      stad('dreki', 'Minnið', { h: 'Geymir daginn', x: 'Drekinn tekur þátt í að festa nýjar minningar.', b: 'Gu 708' }, { h: 'Gloppur', x: 'Minnið var sá þáttur sem var oftast skertur hjá fólki sem kom í afeitrun.', r: ['rask_ghb_minni'], vissa: 'liklegt' }, undefined, -95),
      stad('hjarta', 'Hjartað', { h: 'Rólegur taktur', x: 'GHB hægir á hjartanu.', b: 'Go 1190' }, { h: 'Hraður sláttur', x: 'Í fráhvörfum hækka púls og blóðþrýstingur.', b: 'Go 1191', vissa: 'stadfest' }),
      stad('hond', 'Skjálftinn', { h: 'Kyrr hönd', x: 'GABA róar taugafrumur og hreyfingin verður jöfn.', b: 'Me 251' }, { h: 'Titrar', x: 'Skjálfti kemur snemma og er merki um að heilinn sé að verða ofvirkur.', b: 'Go 1191', r: ['rask_ghb_frahvorf'], vissa: 'stadfest' }),
    ],
  },
  bilun: {
    sena: 'Vakan', horn: HORN, lykill: LYKILL,
    heil: { h: 'Bremsan svarar', x: 'GABA sest á GABA-B-viðtaka. Kalíum streymir út og taugafruman róast.', b: 'Go 238' },
    sjuk: { h: 'Bremsulaus heili', x: 'Heilinn hefur vanist því að GHB haldi bremsunni niðri. Þegar það hverfur senda frumurnar of mörg boð.', b: 'Go 238, 1191', vissa: 'liklegt' },
  },
  framvinda: {
    sena: 'Vakan', horn: HORN, lykill: LYKILL, heiti: 'Einn sólarhringur í senn',
    stig: [
      { n: 'Án GHB', h: 'Vaka og svefn', x: 'Heilinn myndar sjálfur örlítið af GHB. Það truflar ekki sólarhringinn.', b: 'Me 536; Go 1191' },
      { n: 'Fyrstu skiptin', h: 'Hratt upp og hratt niður', x: 'GHB líkist áfengi í fyrstu. Helmingurinn er horfinn eftir 20 til 53 mínútur.', b: 'Me 535; Go 1189', vissa: 'stadfest' },
      { n: 'Allan sólarhringinn', h: 'Vaknað til að halda fráhvörfum frá', x: 'Þol myndast. Fólk sem er orðið háð efninu notar það á 2 til 4 tíma fresti, líka á nóttunni.', b: 'Go 1190; Me 539', vissa: 'stadfest' },
      { n: '1 til 6 tímum síðar', h: 'Fráhvörfin byrja', x: 'Kvíði, skjálfti, sviti og svefnleysi koma fljótt. Nú þarf læknishjálp því ástandið getur versnað hratt.', b: 'Go 1191', r: ['rask_ghb_frahvorf', 'rask_ghb_lysing'], vissa: 'stadfest' },
      { n: 'Fyrstu dagarnir', h: 'Óráð er bráðatilvik', x: 'Alvarleg fráhvörf valda ofskynjunum, óráði og stundum krömpum. Hringdu í 112. Á sjúkrahúsi er hægt að róa heilann og fylgjast með.', b: 'Go 1191; Me 539', r: ['rask_ghb_frahvorf'], vissa: 'stadfest' },
      { n: 'Ein til tvær vikur', h: 'Svefninn kemur aftur', x: 'Alvarleg fráhvörf stóðu í 5 til 15 daga í einni rannsókn. Þau geta varað lengur hjá sumum. Hættan á bakslagi er mest fyrstu þrjá mánuðina.', b: 'Me 539', r: ['rask_ghb_frahvorf', 'rask_ghb_hollensk'], vissa: 'liklegt' },
    ],
    smatt: 'Skýringarmynd. Geislarnir á klukkunni sýna tímasetningu en ekki magn. Ekki er vitað til fulls hvernig viðtakarnir breytast hjá fólki, svo daufu viðtakarnir eru einföldun.',
  },
  einkenni: [
    { id: 'andvaka', n: 'Svefnleysi', p: pt('undirstuka'), x: 'Líkaminn er úrvinda en heilinn nær ekki að slökkva.', kedja: ['GHB svæfði fljótt.', 'Án þess vantar róandi boðin.'], b: 'Me 539', r: ['rask_ghb_lysing'] },
    { id: 'skjalfti', n: 'Skjálfti og sviti', p: pt('hond'), x: 'Hendurnar titra og svitinn sprettur fram.', kedja: ['Bremsan á taugafrumum losnar.', 'Streitukerfi líkamans fer á fullt.'], b: 'Go 1191', r: ['rask_ghb_lysing'] },
    { id: 'orad', n: 'Óráð og ofskynjanir', p: pt('framheili'), x: 'Manneskjan veit ekki hvar hún er og sér eða heyrir hluti sem eru ekki til. Hringdu í 112.', kedja: ['Heilinn verður ofvirkur.', 'Skynjun og hugsun ruglast.'], b: 'Go 1191; Me 539', r: ['rask_ghb_frahvorf'] },
    { id: 'hjartslattur', n: 'Hraður hjartsláttur', p: pt('hjarta'), x: 'Púls og blóðþrýstingur hækka.', kedja: ['GHB hægði á hjartanu.', 'Þegar það fer snýst þetta við.'], b: 'Go 1190, 1191' },
  ],
  maeling: {
    h: 'Hvernig þetta er metið', x: 'Hefðbundin lyfjapróf finna ekki GHB. Þess vegna skiptir sagan mestu.', b: 'Go 1190',
    lidir: [
      { id: 'saga', n: 'Hve oft, og líka á nóttunni?', heil: 'Sefur nóttina án GHB.', x: 'Notkun á nokkurra tíma fresti allan sólarhringinn bendir til þess að fráhvörf geti orðið alvarleg.', b: 'Me 539', r: ['rask_ghb_frahvorf'], s: 0.4 },
      { id: 'thvag', n: 'Þvagsýni', heil: 'Líkaminn myndar sjálfur örlítið.', x: 'GHB finnst yfirleitt aðeins í um 12 tíma. Það þarf sérstaka mælingu og viðmið, því örlítið er alltaf til staðar.', b: 'Go 1190', s: 0.6 },
      { id: 'kvardi', n: 'Líðan metin oft', heil: 'Fá einkenni.', x: 'Púls og blóðþrýstingur fylgdu ekki líðaninni í rannsókn á 285 manns í afeitrun. Því þarf að spyrja um einkennin sjálf.', r: ['rask_ghb_lysing'], s: 0.8 },
      { id: 'minni', n: 'Stutt minnispróf', heil: 'Innan marka.', x: '56% voru undir mörkum fyrir afeitrun en 31% eftir hana. Hjá hluta fólks batnaði hugsunin fljótt.', r: ['rask_ghb_minni'], s: 1 },
    ],
  },
  kedja: ['GHB kveikir á bremsu heilans', 'Heilinn venst og bremsan svarar verr', 'GHB hverfur á innan við klukkutíma', 'Skjálfti, andvaka og stundum óráð'],
  lyf: [{ id: 'diazepam', skref: 'Viðtakinn', hlekkur: 3 }],
  inngrip: [
    { id: 'nidur', n: 'Afeitrun undir eftirliti', hlekkur: 2, an: 4, med: 5, h: 'Bremsan losuð hægt', x: 'Í Hollandi er GHB gefið sem lyf á sjúkrastofnun og dregið úr því í þrepum. 85% luku afeitruninni.', b: 'Me 539', r: ['rask_ghb_hollensk'], vissa: 'liklegt' },
    { id: 'benso', n: 'Róandi lyf á sjúkrahúsi', hlekkur: 3, an: 4, med: 5, h: 'Önnur leið að sömu ró', x: 'Bensódíazepín styrkja GABA-A-viðtaka í staðinn. Þau duga ekki alltaf og þá er öðrum lyfjum bætt við.', b: 'Go 1191; Me 539', r: ['rask_ghb_samanb'], vissa: 'stadfest' },
    { id: 'eftir', n: 'Stuðningur eftir afeitrun', hlekkur: 1, an: 2, med: 5, h: 'Afeitrun er byrjunin', x: '69% notuðu GHB aftur innan þriggja mánaða. Fólk vildi helst hjálp með andlega líðan og að komast aftur út í lífið.', r: ['rask_ghb_hollensk', 'rask_ghb_upplifun'], vissa: 'stadfest' },
  ],
  breytt: [
    { n: 'Saklaust efni?', adur: 'Margir sem nota GHB telja það saklaust.', nu: 'Það er mjög ávanabindandi við tíða notkun og fráhvörfin geta verið lífshættuleg.', vissa: 'stadfest', b: 'Go 1191', r: ['rask_ghb_hugsun'] },
    { n: 'Hvaða afeitrun?', adur: 'Bensódíazepín voru talin duga.', nu: 'Óráð kom hjá 20% með þeim en 2,5% þegar GHB var minnkað í þrepum. Hóparnir voru hvor í sínu landi, svo samanburðurinn er ekki öruggur.', vissa: 'liklegt', r: ['rask_ghb_samanb'] },
    { n: 'Baklófen', adur: 'Ekkert lyf þekkt sem ver gegn bakslagi.', nu: 'Baklófen kveikir líka á GABA-B. Færri fengu bakslag með því í einni rannsókn, en hún var hvorki blinduð né slembuð.', vissa: 'ovist', b: 'Go 238', r: ['rask_ghb_baklofen'] },
    { n: 'Skaðar GHB heilann?', adur: 'Fólk var talið jafna sig að fullu eftir meðvitundarleysi.', nu: 'Endurtekið meðvitundarleysi gæti skert minni til lengri tíma. Ein rannsókn fann þó ekki tengsl við fjölda skipta.', vissa: 'ovist', b: 'Go 1190; Me 539', r: ['rask_ghb_hugsun', 'rask_ghb_minni'] },
  ],
  spurn: [
    { q: 'Hvenær byrja fráhvörf af GHB hjá þeim sem er háður því?', o: ['1 til 6 tímum eftir síðustu notkun', 'Eftir eina viku', 'Eftir einn mánuð', 'Þau koma aldrei'], x: 'Efnið hverfur mjög hratt úr líkamanum og því koma þau fljótt.', b: 'Go 1191', r: ['rask_ghb_frahvorf'] },
    { q: 'Á hvaða viðtaka verkar mikið magn af GHB aðallega?', o: ['GABA-B', 'Nikótínviðtaka', 'D2-viðtaka', 'Insúlínviðtaka'], x: 'Viðtakinn er bremsa. Hann hleypir kalíum út úr frumunni og hún róast.', b: 'Go 238, 1189' },
    { q: 'Hvers vegna vaknar fólk sem er háð GHB á nóttunni til að nota það?', o: ['Áhrifin endast svo stutt að fráhvörf byrja', 'GHB virkar bara í myrkri', 'Líkaminn myndar GHB á daginn', 'Maginn tæmist á þriggja tíma fresti'], x: 'Helmingurinn af efninu er horfinn eftir 20 til 53 mínútur.', b: 'Go 1189, 1190' },
    { q: 'Hvað á að gera ef einhver í GHB-fráhvörfum fær óráð?', o: ['Hringja í 112', 'Bíða til morguns', 'Láta viðkomandi sofa úr sér', 'Fara með viðkomandi í göngutúr'], x: 'Óráð er bráðatilvik sem þarf að meðhöndla á sjúkrahúsi.', b: 'Go 1191' },
    { q: 'Hvers vegna nægir venjulegt lyfjapróf ekki?', o: ['Það leitar ekki að GHB og efnið hverfur fljótt', 'GHB er ekki til í þvagi', 'Prófið tekur ár', 'GHB litar þvagið blátt'], x: 'GHB finnst yfirleitt aðeins í þvagi í um 12 tíma.', b: 'Go 1190' },
  ],
  visb: ['Manneskja notaði GHB á þriggja tíma fresti, dag og nótt, og hætti skyndilega.', 'Fjórum tímum síðar skelfur hún, svitnar og getur ekki sofið.', 'Daginn eftir sér hún hluti sem enginn annar sér.', 'Venjulegt lyfjapróf er neikvætt.'],
}
