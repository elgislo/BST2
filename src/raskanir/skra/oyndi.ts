import { HORN } from '../horn'
import type { Lykill, Roskun } from '../gerd'
import { pt, stad } from '../stadir'

const LYKILL: Lykill = [['#ffcf6a', 'Góður dagur'], ['#6f86b8', 'Lágur dagur'], ['#3f4a78', 'Djúp lægð']]
export const oyndi: Roskun = {
  id: 'oyndi', n: 'Óyndi', flokkur: 'skap', lina: 'Vægara þunglyndi sem varir í mörg ár', litur: '#8a9fd0', leit: 'dysthymia dystýmía langvinnt þunglyndi vægt þunglyndi þrálátt þunglyndi persistent depressive disorder tvöfalt þunglyndi', hjalp: 'lidan', tenglar: [['Þunglyndi', '#/raskanir/thunglyndi'], ['Hringlyndi', '#/raskanir/hringlyndi']],
  hvar: {
    h: 'Ekki djúpt en hættir ekki', x: 'Skapið er lágt flesta daga í tvö ár eða lengur. Smelltu á stað.', b: 'St 146', r: ['rask_oyn_yfir'],
    stadir: [
      stad('dreki', 'Streita til margra ára', { h: 'Býr til nýjar taugafrumur', x: 'Í drekanum verða til nýjar taugafrumur alla ævi. Hann geymir minningar.', b: 'Me 48' }, { h: 'Mælist minni í þunglyndi', x: 'Mikið kortisól fækkar tengingum og nýjum frumum. Þetta er lítið rannsakað í óyndi sérstaklega.', b: 'Me 616', r: ['rask_oyn_yfir'], vissa: 'ovist' }),
      stad('mandla', 'Erfið reynsla í æsku', { h: 'Metur ógn og svip', x: 'Mandlan bregst við því sem skiptir okkur tilfinningalega máli.', b: 'Me 561' }, { h: 'Áföll í æsku eru algeng', x: 'Þrír af hverjum fjórum með langvinnt þunglyndi sögðu frá alvarlegum áföllum eða vanrækslu í æsku.', r: ['rask_oyn_aska'], vissa: 'liklegt' }, undefined, -40),
      stad('framheili', 'Ég er bara svona', { h: 'Vegur og metur', x: 'Framheilinn metur aðstæður og eigin hegðun.', b: 'Me 78' }, { h: 'Falið þar til lægðin dýpkar', x: 'Óyndi sést oft ekki fyrr en dýpri lægð kemur ofan á það.', r: ['rask_oyn_yfir'], vissa: 'stadfest' }, undefined, 60),
    ],
  },
  bilun: {
    sena: 'Dagatalid', horn: HORN, lykill: LYKILL,
    heil: { h: 'Dagar af öllum gerðum', x: 'Hver kubbur er einn dagur. Skapið fer upp og niður og jafnar sig.', b: 'Me 602' },
    sjuk: { h: 'Lágt flesta daga í tvö ár', x: 'Fæstir dagar eru skelfilegir en góðu dagarnir eru fáir.', b: 'St 146', r: ['rask_oyn_yfir'], vissa: 'stadfest' },
  },
  framvinda: {
    sena: 'Dagatalid', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Án óyndis', h: 'Sveiflur sem jafnast', x: 'Slæmur dagur er slæmur dagur en ekki ástand.', b: 'Me 602' },
      { n: 'Óyndi', h: 'Jafnlágt í meira en tvö ár', x: 'Þreyta, lágt sjálfsmat og vonleysi en margir mæta samt í vinnu.', b: 'St 146', r: ['rask_oyn_yfir'], vissa: 'stadfest' },
      { n: 'Tvöfalt þunglyndi', h: 'Djúp lægð ofan á lágt skap', x: 'Þegar lægðin hverfur situr óyndið eftir.', b: 'St 147', r: ['rask_oyn_yfir'], vissa: 'stadfest' },
      { n: 'Tíu ár', h: 'Bati og bakslag', x: 'Um 74% náðu bata en það tók að jafnaði rúm fjögur ár. Um 71% þeirra veiktust aftur.', r: ['rask_oyn_tiu'], vissa: 'liklegt' },
      { n: 'Meðferð', h: 'Fleiri góðir dagar', x: 'Bæði samtalsmeðferð og lyf hjálpa. Tvöfalt þunglyndi virðist erfiðara að meðhöndla.', r: ['rask_oyn_medf', 'rask_oyn_cbasp', 'rask_oyn_tvofalt'], vissa: 'stadfest' },
    ],
    smatt: 'Skýringarmynd. Hver röð er einn mánuður. Tölurnar um tíu ár koma úr rannsókn á 97 manns sem fengu óyndi ung.',
  },
  einkenni: [
    { id: 'gledi', n: 'Lítil gleði', p: pt('umbun'), x: 'Hlutir sem áttu að vera skemmtilegir eru bara í lagi.', kedja: ['Ánægjan dofnar.', 'Skapið hefur verið lágt lengi.'], b: 'Me 602' },
    { id: 'orka', n: 'Þreyta', p: pt('laeri'), x: 'Allt kostar meira átak en hjá öðrum.', kedja: ['Svefn og matarlyst raskast.', 'Skapið er lágt dag eftir dag.'], b: 'Me 602', r: ['rask_oyn_yfir'] },
    { id: 'sjalf', n: 'Lágt sjálfsmat', p: pt('framheili'), x: 'Fólk lýsir sér sem neikvæðu að eðlisfari.', kedja: ['Hugsanir um eigið getuleysi verða að vana.', 'Þetta byrjaði oft í æsku eða á unglingsárum.'], r: ['rask_oyn_yfir', 'rask_oyn_aska'] },
    { id: 'einn', n: 'Dregur sig í hlé', p: pt('andlit'), x: 'Hættir að biðja um hjálp eða segja hvernig því líður.', kedja: ['Fólk býst við að samskipti fari illa.', 'Í meðferð eru ný viðbrögð æfð.'], r: ['rask_oyn_cbasp'] },
  ],
  maeling: {
    h: 'Hvað er skoðað?', x: 'Lengdin skiptir meira máli en dýptin.', b: 'St 146', r: ['rask_oyn_yfir'],
    lidir: [
      { id: 'timi', n: 'Tími', heil: 'Lægð í nokkra daga.', x: 'Lágt skap flesta daga í meira en tvö ár.', b: 'St 146', r: ['rask_oyn_yfir'], s: 0.25 },
      { id: 'laegd', n: 'Lægðir ofan á', heil: 'Engar.', x: 'Spurt er hvort dýpri lægðir hafi komið ofan á lága skapið.', b: 'St 147', s: 0.5 },
      { id: 'annad', n: 'Önnur skýring', heil: 'Ekkert annað.', x: 'Spurt er um uppsveiflur, veikindi, lyf og áfengi sem gætu skýrt lága skapið.', r: ['rask_oyn_yfir'], s: 0.25 },
    ],
  },
  kedja: ['Erfðir og erfið reynsla í æsku', 'Streitukerfið er lengi í gangi', 'Skapið sest lágt', 'Fólk heldur að það sé bara svona'],
  lyf: [{ id: 'zoloft', skref: 'Taugamótin', hlekkur: 2 }, { id: 'fluoxetin', skref: 'Ferjan', hlekkur: 2 }],
  inngrip: [
    { id: 'cbasp', n: 'Samtalsmeðferð', hlekkur: 3, an: 1, med: 4, h: 'CBASP, gerð fyrir langvinnt þunglyndi', x: 'Fólk skoðar hvað gerist í samskiptum og prófar annað. Svörun var 39% en 24% í almennum stuðningsviðtölum.', r: ['rask_oyn_cbasp'], vissa: 'stadfest' },
    { id: 'lyf', n: 'Þunglyndislyf', hlekkur: 2, an: 1, med: 4, h: 'Virka líka á vægara formið', x: 'Mörg þunglyndislyf virkuðu betur en lyfleysa. Þau gerðu meira gagn en samskiptameðferð ein.', b: 'St 145', r: ['rask_oyn_medf'], vissa: 'stadfest' },
    { id: 'saman', n: 'Hvort tveggja', hlekkur: 2, an: 2, med: 4, h: 'Við langvinnri djúpri lægð', x: 'Samskiptameðferð með lyfjum gaf betri árangur en lyf ein í langvinnri djúpri lægð, en ekki í óyndi.', r: ['rask_oyn_medf'], vissa: 'liklegt' },
  ],
  breytt: [
    { n: 'Skapgerð', adur: 'Þetta er persónuleiki og lyf breyta engu.', nu: 'Óyndi er röskun í skapi. Lyf og samtalsmeðferð hjálpa mörgum.', vissa: 'stadfest', b: 'St 145', r: ['rask_oyn_medf'] },
    { n: 'Vægt og meinlaust', adur: 'Fólk í vinnu getur ekki verið mjög þunglynt.', nu: 'Langvinnt þunglyndi skerðir líf fólks oft meira en stök djúp lægð.', vissa: 'liklegt', r: ['rask_oyn_yfir'] },
  ],
  spurn: [
    { q: 'Hvað greinir óyndi frá þunglyndislotu?', o: ['Það er vægara en varir í tvö ár eða lengur', 'Það er dýpra og styttra', 'Það kemur aðeins á veturna', 'Því fylgir alltaf oflæti'], x: 'Lengdin skiptir meiru en dýptin.', b: 'St 146' },
    { q: 'Hvað er tvöfalt þunglyndi?', o: ['Djúp lægð sem kemur ofan á óyndi', 'Tvær manneskjur með þunglyndi', 'Þunglyndi og oflæti saman', 'Þunglyndi tvo daga í röð'], x: 'Þegar lægðin hverfur situr lága skapið eftir.', b: 'St 147' },
    { q: 'Hve lengi var fólk að jafnaði að ná bata í tíu ára rannsókninni?', o: ['Rúm fjögur ár', 'Fjórar vikur', 'Fjóra daga', 'Fjörutíu ár'], x: 'Um 71% þeirra sem náðu bata veiktust aftur.', r: ['rask_oyn_tiu'] },
    { q: 'Hvenær sést óyndi oft fyrst?', o: ['Þegar dýpri lægð kemur ofan á það', 'Í blóðprufu', 'Við fæðingu', 'Á röntgenmynd'], x: 'Lága skapið er oft talið vera skapgerð fram að því.', r: ['rask_oyn_yfir'] },
  ],
  visb: ['Manneskja mætir í vinnu á hverjum degi og skilar sínu.', 'Hún segist alltaf hafa verið frekar neikvæð.', 'Hún man ekki eftir góðri viku síðustu fjögur ár.', 'Í vor kom dýpri lægð ofan á þetta og þá leitaði hún hjálpar.'],
}
