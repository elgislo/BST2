import { HORN } from '../horn'
import type { Lykill, Roskun } from '../gerd'
import { pt, stad } from '../stadir'

const LYKILL: Lykill = [['#ff9ab8', 'Estrógen og prógesterón'], ['#ff6a8a', 'Mandla'], ['#8fb0ff', 'Framheili'], ['#ffd27a', 'Umbun og tengsl']]
export const faedingarthunglyndi: Roskun = {
  id: 'faedingarthunglyndi', n: 'Fæðingarþunglyndi', flokkur: 'skap', lina: 'Þegar gleðin lætur bíða eftir sér', litur: '#ff9ab8', leit: 'postpartum depression sængurkvennagrátur baby blues fæðingargeðrof geðrof eftir fæðingu meðganga nýbökuð móðir faðir', hjalp: 'bradagedi', tenglar: [['Þunglyndi', '#/raskanir/thunglyndi'], ['Æxlun', '#/aexlun']],
  hvar: {
    h: 'Líkaminn skiptir um gír á nokkrum dögum', x: 'Hormón falla hratt, svefninn slitnar og ábyrgðin er ný. Smelltu á stað.', b: 'Gu 1008, 1015', r: ['rask_fae_skil'],
    stadir: [
      stad('eggjastokkar', 'Hormónafall', { h: 'Fylgjan framleiðir hormónin', x: 'Í lok meðgöngu er miklu meira estrógen og prógesterón í líkamanum en annars.', b: 'Gu 1008–1009' }, { h: 'Fylgjan er farin', x: 'Þegar hún fæðist hættir framleiðslan. Tilraun þar sem fallið var líkt eftir kallaði fram depurð hjá konum sem höfðu áður fengið fæðingarþunglyndi en ekki hinum.', b: 'Gu 1015', r: ['rask_fae_horm'], vissa: 'liklegt' }, 'Fylgja og leg'),
      stad('mandla', 'Kvíði', { h: 'Á varðbergi', x: 'Mandlan ræsir viðbrögð við því sem gæti verið hættulegt.', b: 'Me 561' }, { h: 'Róast ekki', x: 'Áhyggjur af barninu og eigin getu taka yfir. GABA-bremsan er líklega veikari eftir að allópregnanólón fellur.', r: ['rask_fae_zur', 'rask_fae_brex'], vissa: 'liklegt' }),
      stad('framheili', 'Þreyta og depurð', { h: 'Heldur utan um daginn', x: 'Framheilinn temprar tilfinningar með möndlunni.', b: 'Me 562' }, { h: 'Þungt að byrja', x: 'Gleði og drifkraftur dvína, eins og í öðru þunglyndi.', r: ['rask_fae_skil'] }),
    ],
  },
  bilun: {
    sena: 'Fallid', horn: HORN, lykill: LYKILL,
    heil: { h: 'Á meðgöngu', x: 'Estrógen og prógesterón hækka fram að fæðingu.', b: 'Gu 1007–1008' },
    sjuk: { h: 'Depurðin fer ekki', x: 'Hormónin féllu hjá öllum. Hjá sumum fylgir þunglyndi sem varir í vikur eða mánuði.', r: ['rask_fae_horm', 'rask_fae_skil'], vissa: 'liklegt' },
  },
  framvinda: {
    sena: 'Fallid', horn: HORN, lykill: LYKILL, heiti: 'Ólík fyrirbæri',
    stig: [
      { n: 'Meðganga', h: 'Byrjar stundum hér', x: 'Einkenni á meðgöngu eru einn sterkasti áhættuþátturinn.', r: ['rask_fae_yf'] },
      { n: 'Sængurkvennagrátur', h: 'Algengur og gengur yfir', x: 'Viðkvæmni og grátur ná hámarki á 3. til 5. degi og eru að mestu liðin hjá á tíu til tólf dögum.', r: ['rask_fae_skil'], vissa: 'stadfest' },
      { n: 'Fæðingarþunglyndi', h: 'Varir og hamlar', x: 'Um 8% mæðra í Evrópu, líka þeirra sem hafa aldrei verið þunglyndar. Um tíundi hver faðir verður líka þunglyndur.', r: ['rask_fae_tidni', 'rask_fae_fedur'], vissa: 'stadfest' },
      { n: 'Geðrof eftir fæðingu', h: 'Bráðatilvik: hringja í 112', x: 'Kemur hratt, oftast á fyrsta mánuðinum, hjá einni til tveimur af hverjum þúsund. Rugl, svefnleysi og ranghugmyndir. Yfirleitt þarf innlögn og góð meðferð er til.', r: ['rask_fae_gedrof', 'rask_fae_gtid', 'rask_fae_skil'], vissa: 'stadfest' },
      { n: 'Bati', h: 'Meðferð virkar', x: 'Samtalsmeðferð, lyf og stuðningur hjálpa. Brjóstagjöf er tekin með í reikninginn þegar lyf er valið.', r: ['rask_fae_yf'], vissa: 'stadfest' },
    ],
    smatt: 'Skýringarmynd. Stigin eru ekki röð sem tekur við hvert af öðru.',
  },
  einkenni: [
    { id: 'depurd', n: 'Depurð og tómleiki', p: pt('framheili'), x: 'Gleðin sem átti að koma lætur bíða eftir sér. Það segir ekkert um væntumþykju.', kedja: ['Skapkerfi heilans svara öðruvísi.', 'Hormónafall, svefnleysi og álag koma saman.'], r: ['rask_fae_yf', 'rask_fae_horm'] },
    { id: 'kvidi', n: 'Stöðugar áhyggjur', p: pt('mandla'), x: 'Fólk getur ekki sofnað þótt barnið sofi.', kedja: ['Mandlan róast ekki.', 'GABA-boð eru líklega veikari eftir fæðingu.'], r: ['rask_fae_zur', 'rask_fae_skil'] },
    { id: 'hugsun', n: 'Ágengar hugsanir', p: pt('ennisblad'), x: 'Óvelkomnar hugsanir um að eitthvað hendi barnið. Þær valda miklu hugarangri og fólk segir sjaldan frá þeim óspurt.', kedja: ['Hugurinn leitar að hættum.', 'Fólk veit að hugsunin er fráleit en losnar ekki við hana.'], r: ['rask_fae_skil'] },
    { id: 'rugl', n: 'Rugl og ranghugmyndir', p: pt('hvirfill'), x: 'Þetta er merki um geðrof eftir fæðingu. Hringja þarf í 112.', kedja: ['Skynjun og hugsun fara úr takti.', 'Oft tengt geðhvörfum.'], r: ['rask_fae_gedrof', 'rask_fae_skil'] },
  ],
  maeling: {
    h: 'Hvernig er spurt?', x: 'Hægt er að greina einkennin snemma með því að spyrja um líðan á meðgöngu og eftir fæðingu.', r: ['rask_fae_skil'],
    lidir: [
      { id: 'timi', n: 'Hve lengi?', heil: 'Viðkvæmni sem líður hjá á tveimur vikum.', x: 'Depurð sem varir og truflar daglegt líf.', r: ['rask_fae_skil'], s: 0.5 },
      { id: 'skjald', n: 'Skjaldkirtill', heil: 'Venjuleg gildi.', x: 'Vanvirkur skjaldkirtill getur líka valdið þreytu og sleni. Blóðprufa sker úr.', b: 'Gu 917', s: 0.5 },
      { id: 'saga', n: 'Fyrri saga', heil: 'Engin saga um raskanir.', x: 'Fyrra þunglyndi eða kvíði er sterkasti áhættuþátturinn. Geðhvörf auka líkur á veikindum eftir fæðingu.', r: ['rask_fae_yf', 'rask_fae_aftur'], s: 0.75 },
    ],
  },
  kedja: ['Fylgjan fer og hormón falla', 'Allópregnanólón og GABA-hömlun minnka', 'Svefnleysi og álag bætast við', 'Depurð og kvíði sem fara ekki'],
  lyf: [{ id: 'zoloft', skref: 'Ferjan', hlekkur: 3 }],
  inngrip: [
    { id: 'samtal', n: 'Samtalsmeðferð', hlekkur: 3, an: 2, med: 4, h: 'Orð og aðstoð', x: 'Gagnreynd samtalsmeðferð dregur úr einkennum, ein sér eða með lyfjum.', r: ['rask_fae_yf'], vissa: 'stadfest' },
    { id: 'svefn', n: 'Hvíld og stuðningur', hlekkur: 2, an: 2, med: 4, h: 'Einhver tekur næturvaktina', x: 'Lítill stuðningur og langvinnt álag auka hættuna. Hjálp við heimilið og barnið lækkar álagið.', r: ['rask_fae_skil'], vissa: 'liklegt' },
    { id: 'zuran', n: 'Zúranólón', hlekkur: 1, an: 2, med: 4, h: 'Styrkir GABA-bremsuna', x: 'Lyfið líkist allópregnanólóni og sest á GABA-viðtaka. Í rannsókn dró úr þunglyndi á nokkrum dögum. Syfja var algeng aukaverkun.', r: ['rask_fae_zur', 'rask_fae_brex'], vissa: 'liklegt' },
  ],
  breytt: [
    { n: 'Aðeins mæður', adur: 'Fæðingarþunglyndi snertir aðeins mæður.', nu: 'Um tíundi hver faðir verður þunglyndur í kringum fæðingu. Líkurnar aukast ef móðirin er líka þunglynd.', vissa: 'stadfest', r: ['rask_fae_fedur'] },
    { n: 'Bara hormónin', adur: 'Hormónafallið eitt og sér veldur þunglyndinu.', nu: 'Allir sem fæða fá sama fall en fæstir verða þunglyndir. Sumir heilar eru næmari fyrir því og aðstæður skipta líka máli.', vissa: 'liklegt', r: ['rask_fae_horm', 'rask_fae_skil'] },
  ],
  spurn: [
    { q: 'Hvenær nær sængurkvennagrátur hámarki?', o: ['Á 3.–5. degi eftir fæðingu', 'Á 20. viku meðgöngu', 'Sex mánuðum eftir fæðingu', 'Í miðri fæðingu'], x: 'Hann er að mestu liðinn hjá á 10–12 dögum.', r: ['rask_fae_skil'] },
    { q: 'Hvað er bráðatilvik eftir fæðingu?', o: ['Rugl og ranghugmyndir', 'Viðkvæmni á þriðja degi', 'Þreyta eftir vökunótt', 'Aukin matarlyst'], x: 'Það bendir á geðrof. Þá á að hringja í 112.', r: ['rask_fae_gedrof'] },
    { q: 'Hvers vegna falla estrógen og prógesterón við fæðingu?', o: ['Fylgjan sem bjó þau til er farin', 'Barnið notar þau upp', 'Brjóstamjólk inniheldur þau öll', 'Nýrun hætta að vinna'], x: 'Fylgjan framleiðir mest af þeim í lok meðgöngu.', b: 'Gu 1008' },
    { q: 'Hver er sterkasti áhættuþátturinn?', o: ['Fyrra þunglyndi eða kvíði', 'Hár aldur föður', 'Keisaraskurður', 'Fæðing að vetri'], x: 'Einkenni á meðgöngu vega sérstaklega þungt.', r: ['rask_fae_yf'] },
  ],
  visb: ['Fyrir sjö vikum breyttist lífið á heimilinu.', 'Hún er örmagna en getur ekki sofnað þótt loksins sé þögn.', 'Allir óska henni til hamingju en hún finnur ekki gleðina.', 'Barnið dafnar vel en hún er sannfærð um að hún sé vond móðir.'],
}
