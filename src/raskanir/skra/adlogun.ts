import { HORN } from '../horn'
import type { Lykill, Roskun } from '../gerd'
import { pt, stad } from '../stadir'

const LYKILL: Lykill = [['#6fb8ff', 'Álag inn'], ['#7ee0c0', 'Hvíld og stuðningur út'], ['#ff8a6a', 'Yfirfullt']]
export const adlogun: Roskun = {
  id: 'adlogun', n: 'Aðlögunarröskun, sorg og kulnun', flokkur: 'afall', lina: 'Þegar meira rennur inn en út', litur: '#8fb8ff', leit: 'aðlögunarröskun kulnun burnout sorg sorgarröskun prolonged grief adjustment disorder álag streita', hjalp: 'lidan', tenglar: [['Þunglyndi', '#/raskanir/thunglyndi'], ['Áfallastreituröskun', '#/raskanir/afallastreita']],
  hvar: {
    h: 'Þrennt sem ruglast saman', x: 'Aðlögunarröskun og langvinn sorgarröskun eru greiningar. Kulnun er vinnutengt ástand. Streitukerfið kemur við sögu í þeim öllum. Smelltu á stað.', r: ['rask_adl_yf', 'rask_adl_icd'],
    stadir: [
      stad('undirstuka', 'Streitukerfið gengur lengi', { h: 'Ræsir streituviðbragð', x: 'Undirstúkan setur af stað keðju sem endar á kortisóli.', b: 'Gu 933' }, { h: 'Fær sjaldan hlé', x: 'Langvarandi streita getur haldið kortisóli uppi í lengri tíma.', b: 'Gu 933', vissa: 'liklegt' }, undefined, 120),
      stad('dreki', 'Þolir illa langa streitu', { h: 'Nýjar taugafrumur myndast', x: 'Drekinn tekur þátt í minni og hemur streitukerfið.', b: 'Me 584, 617' }, { h: 'Minni vöxtur', x: 'Í dýrum dregur langvarandi streita úr vaxtarþáttum og taugafrumur rýrna.', b: 'Me 617', vissa: 'liklegt' }, undefined, -115),
      stad('framheili', 'Hugurinn losnar ekki', { h: 'Skiptir um umhugsunarefni', x: 'Fólk getur lagt áhyggjur frá sér um stund.', b: 'Me 78' }, { h: 'Festist við álagið', x: 'Í aðlögunarröskun snúast hugsanirnar stöðugt um það sem gerðist.', r: ['rask_adl_yf'], vissa: 'stadfest' }),
      stad('umbun', 'Þráin eftir þeim sem dó', { h: 'Dofnar með tímanum', x: 'Söknuður kemur í bylgjum sem verða oftast vægari.', r: ['rask_adl_pgd'] }, { h: 'Þráin helst jafn sterk', x: 'Langvinn sorg gæti tengst umbunarkerfi heilans. Það er enn verið að rannsaka.', r: ['rask_adl_pgd'], vissa: 'ovist' }, undefined, 60),
    ],
  },
  bilun: {
    sena: 'Tankur', horn: HORN, lykill: LYKILL,
    heil: { h: 'Rennur inn og út', x: 'Álag er hluti af lífinu. Svefn, hvíld og fólk í kringum mann hleypa af.', r: ['rask_adl_yf'] },
    sjuk: { h: 'Tankurinn flæðir yfir', x: 'Viðbragðið er meira en fólk ræður við og hefur áhrif á nám, vinnu eða heimili.', r: ['rask_adl_yf'], vissa: 'stadfest' },
  },
  framvinda: {
    sena: 'Tankur', horn: HORN, lykill: LYKILL, heiti: 'Þrjár ólíkar ástæður',
    stig: [
      { n: 'Jafnvægi', h: 'Álag og hvíld', x: 'Sorg og streita eru ekki raskanir í sjálfu sér.', r: ['rask_adl_pgd'] },
      { n: 'Aðlögunarröskun', h: 'Skellur eftir breytingu', x: 'Kemur innan mánaðar frá álaginu í ICD-11, til dæmis eftir skilnað eða uppsögn. Gengur oftast yfir á sex mánuðum.', r: ['rask_adl_yf'], vissa: 'stadfest' },
      { n: 'Langvinn sorg', h: 'Þráin dvínar ekki', x: 'Um einn af hverjum tíu sem missir einhvern fær langvinna sorgarröskun.', r: ['rask_adl_tidni', 'rask_adl_pgd'], vissa: 'liklegt' },
      { n: 'Kulnun', h: 'Lekur í mörg ár', x: 'Örmögnun, fjarlægð frá vinnunni og minni trú á eigin getu. Þetta er vinnutengt ástand í ICD-11 en ekki röskun.', r: ['rask_adl_kuln', 'rask_adl_icd'], vissa: 'stadfest' },
      { n: 'Bati', h: 'Minna inn og meira út', x: 'Leyst er úr vandanum sjálfum og hvíld og stuðningi komið aftur á.', r: ['rask_adl_vinna', 'rask_adl_kuln'], vissa: 'liklegt' },
    ],
    smatt: 'Skýringarmynd. Tankurinn er líking um álag en ekki mæling á líkamanum.',
  },
  einkenni: [
    { id: 'hugs', n: 'Hugsar um ekkert annað', p: pt('framheili'), x: 'Atburðurinn kemur upp aftur og aftur.', kedja: ['Heilinn reynir að leysa vandann.', 'Lausnin er ekki í sjónmáli.'], r: ['rask_adl_yf'] },
    { id: 'svefn', n: 'Sefur illa', p: pt('undirstuka'), x: 'Liggur andvaka eða vaknar of snemma.', kedja: ['Streitukerfið er í gangi á kvöldin.', 'Kortisól á að vera lágt þá.'], b: 'Gu 933' },
    { id: 'thra', n: 'Sár þrá', p: pt('hjarta'), x: 'Í langvinnri sorg finnst fólki missirinn óraunverulegur og lífið tilgangslaust.', kedja: ['Tengslin voru sterk.', 'Heilinn hefur ekki tekið missinn inn.'], r: ['rask_adl_pgd'] },
    { id: 'ormagna', n: 'Örmögnun', p: pt('bak'), x: 'Helgin dugar ekki lengur til að hvílast.', kedja: ['Kröfur eru lengi meiri en úrræði.', 'Fólk fjarlægist vinnuna til að verja sig.'], r: ['rask_adl_kuln'] },
  ],
  maeling: {
    h: 'Hvað greinir þetta að?', x: 'Þunglyndi er alltaf haft í huga. Skilin geta verið óljós.', r: ['rask_adl_kuln', 'rask_adl_yf'],
    lidir: [
      { id: 'adl', n: 'Aðlögunarröskun', heil: 'Leiði sem líður hjá.', x: 'Skýrt álag á undan, föst umhugsun og skert geta.', r: ['rask_adl_yf'], s: 0.25 },
      { id: 'sorg', n: 'Langvinn sorg', heil: 'Bylgjur sem verða vægari.', x: 'Lamandi þrá í ár eða meira. ICD-11 miðar við sex mánuði og tekur mið af menningu.', r: ['rask_adl_pgd'], s: 0.5 },
      { id: 'kuln', n: 'Kulnun', heil: 'Þreyta sem hvíld lagar.', x: 'Engin ein skilgreining er notuð. Í rannsóknum á læknum sveiflaðist tíðnin frá 0 til 80%.', r: ['rask_adl_laeknar'], s: 0.75 },
    ],
  },
  kedja: ['Álag, missir eða langvarandi kröfur', 'Streitukerfið fær ekki hlé', 'Svefn og einbeiting versna', 'Fólk ræður ekki lengur við daginn'],
  lyf: [],
  inngrip: [
    { id: 'lausn', n: 'Úrlausnarmeðferð', hlekkur: 0, an: 1, med: 4, h: 'Vandinn brotinn niður', x: 'Fólk komst um 17 dögum fyrr aftur til vinnu að hluta. Áhrif á fulla endurkomu voru óviss.', r: ['rask_adl_vinna'], vissa: 'liklegt' },
    { id: 'sorg', n: 'Sorgarmeðferð', hlekkur: 1, an: 2, med: 4, h: 'Sorgin fær að hreyfast', x: 'Sérhæfð sorgarmeðferð hjálpaði um 83% en 55% í samanburðarhópi. Þunglyndislyf eitt sér gerði lítið fyrir sorgina.', r: ['rask_adl_sorgmedf'], vissa: 'stadfest' },
    { id: 'vinna', n: 'Breytt vinna', hlekkur: 0, an: 3, med: 4, h: 'Lokað fyrir lekann', x: 'Vinnuálag, stjórn á eigin starfi og stuðningur skipta máli. Hvíld ein dugar sjaldan ef ekkert breytist í vinnunni.', r: ['rask_adl_kuln'], vissa: 'liklegt' },
  ],
  breytt: [
    { n: 'Kulnun er greining', adur: 'Kulnun er geðröskun.', nu: 'ICD-11 lýsir henni sem vinnutengdu fyrirbæri. Hún er ekki flokkuð sem röskun.', vissa: 'stadfest', r: ['rask_adl_icd'] },
    { n: 'Sorg', adur: 'Sorg á að taka enda eftir ákveðinn tíma.', nu: 'Sorg er ekki röskun. Fáir festast í lamandi þrá og þá er til sérhæfð meðferð.', vissa: 'stadfest', r: ['rask_adl_pgd', 'rask_adl_sorgmedf'] },
  ],
  spurn: [
    { q: 'Hvernig lýsir ICD-11 kulnun?', o: ['Sem vinnutengdu fyrirbæri', 'Sem geðröskun', 'Sem hjartabilun', 'Sem svefnröskun'], x: 'Hún er ekki flokkuð sem röskun.', r: ['rask_adl_icd'] },
    { q: 'Hvað einkennir aðlögunarröskun?', o: ['Föst umhugsun um tiltekið álag', 'Ofskynjanir', 'Oflæti', 'Endurtekin yfirlið'], x: 'Hún gengur oftast yfir á sex mánuðum þegar álagið minnkar.', r: ['rask_adl_yf'] },
    { q: 'Hvað hjálpaði mest við langvinnri sorg?', o: ['Sérhæfð sorgarmeðferð', 'Sýklalyf', 'Að tala aldrei um hinn látna', 'Koffín'], x: 'Þunglyndislyf bætti litlu við fyrir sorgina sjálfa.', r: ['rask_adl_sorgmedf'] },
    { q: 'Hverjir eru þrír þættir kulnunar?', o: ['Örmögnun, fjarlægð og minni trú á eigin getu', 'Hiti, hósti og útbrot', 'Endurupplifun, forðun og spenna', 'Oflæti, þunglyndi og kvíði'], x: 'Þeir tengjast allir vinnunni.', r: ['rask_adl_kuln'] },
  ],
  visb: ['Kennari hefur unnið tvöfalda vinnu í þrjú ár.', 'Hún er uppgefin á mánudagsmorgni eftir helgarfrí.', 'Hún er orðin kaldhæðin í garð nemenda.', 'Henni finnst hún ekki lengur ráða við starfið.'],
}
