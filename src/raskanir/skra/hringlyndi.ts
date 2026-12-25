import { HORN } from '../horn'
import type { Lykill, Roskun } from '../gerd'
import { pt, stad } from '../stadir'

const LYKILL: Lykill = [['#ffc04a', 'Upp: örlyndi'], ['#6f9cff', 'Niður: depurð'], ['#fff4d8', 'Skapið núna']]
export const hringlyndi: Roskun = {
  id: 'hringlyndi', n: 'Hringlyndi', flokkur: 'skap', lina: 'Skapið fer sífellt upp og niður en nær aldrei alla leið', litur: '#c0a0f0', leit: 'cyclothymia cyclothymic hverflyndi skapsveiflur geðsveiflur væg geðhvörf bipolar', hjalp: 'lidan', tenglar: [['Geðhvörf', '#/raskanir/gedhvorf'], ['Óyndi', '#/raskanir/oyndi'], ['Jaðarpersónuleikaröskun', '#/raskanir/jadarpersonuleiki']],
  hvar: {
    h: 'Á rófinu með geðhvörfum', x: 'Sveiflurnar eru vægari en í geðhvörfum en þær eru margar og hætta varla. Smelltu á stað.', b: 'GG 444', r: ['rask_hri_yfir'],
    stadir: [
      stad('mandla', 'Bregst hratt og sterkt við', { h: 'Gefur atburðum tilfinningu', x: 'Mandlan svarar svip, ógn og hrósi.', b: 'Me 561' }, { h: 'Miklar tilfinningar út af litlu', x: 'Fólk lýsir sterkum viðbrögðum bæði við góðu og slæmu. Þetta er lýsing en ekki heilamæling.', r: ['rask_hri_skap'], vissa: 'liklegt' }),
      stad('undirstuka', 'Klukkan og svefninn', { h: 'Stillir dægursveifluna', x: 'Líkamsklukkan tengist ensíminu GSK-3 sem litíum hamlar.', b: 'Me 609, 629' }, { h: 'Svefnþörfin breytist með skapinu', x: 'Í uppsveiflu þarf fólk minni svefn. Svefntakturinn raskast líka í geðhvörfum.', b: 'Me 603, 607', vissa: 'liklegt' }),
      stad('framheili', 'Skyndiákvarðanir', { h: 'Vegur og metur', x: 'Framheilinn hægir á fyrstu hvöt.', b: 'Me 78' }, { h: 'Hvatvísi og órói', x: 'Margt er sett af stað í uppsveiflu og skilið eftir í niðursveiflu.', r: ['rask_hri_skap'], vissa: 'liklegt' }, undefined, 60),
    ],
  },
  bilun: {
    sena: 'Hringurinn', horn: HORN, lykill: LYKILL,
    heil: { h: 'Litlar öldur', x: 'Kúlan er skapið. Hún fer upp og niður nálægt miðjunni.', b: 'Me 602' },
    sjuk: { h: 'Stórar öldur innan markanna', x: 'Hún snertir hvorki gula þakið, sem er oflæti, né bláa gólfið, sem er djúp lægð.', b: 'GG 444', r: ['rask_hri_yfir'], vissa: 'stadfest' },
  },
  framvinda: {
    sena: 'Hringurinn', horn: HORN, lykill: LYKILL, heiti: 'Ólík mynstur',
    stig: [
      { n: 'Án hringlyndis', h: 'Öldurnar eru litlar', x: 'Skapið fylgir því sem gerist og jafnar sig.', b: 'Me 602' },
      { n: 'Hringlyndi', h: 'Upp og niður árum saman', x: 'Örlyndi og væg depurð skiptast á. Skapið er sjaldan jafnt lengi í einu.', b: 'GG 444', r: ['rask_hri_yfir'], vissa: 'stadfest' },
      { n: 'Hraðar sveiflur', h: 'Stutt á milli', x: 'Sumir sveiflast hratt og sterkt eftir því sem gerist í kringum þá.', r: ['rask_hri_skap'], vissa: 'liklegt' },
      { n: 'Yfir mörkin', h: 'Getur orðið að geðhvörfum', x: 'Hjá sumum versna sveiflurnar, hjá öðrum hverfa þær. Óljóst er hvað ræður því.', r: ['rask_hri_yfir'], vissa: 'liklegt' },
      { n: 'Meðferð', h: 'Lægri öldur', x: 'Fræðsla um eigið mynstur og stundum lyf sem jafna skapið.', r: ['rask_hri_skap'], vissa: 'ovist' },
    ],
    smatt: 'Skýringarmynd. Hringlyndi er lítið rannsakað. Það sem sagt er um meðferð byggir á fáum og smáum rannsóknum.',
  },
  einkenni: [
    { id: 'upp', n: 'Uppsveifla', p: pt('ennisblad'), x: 'Örari, málglaðari og þarf minni svefn í nokkra daga.', kedja: ['Skapið er á uppleið.', 'Það nær ekki oflæti og fólk ræður enn við daglegt líf.'], b: 'GG 444; Me 603' },
    { id: 'nidur', n: 'Niðursveifla', p: pt('gyrdill'), x: 'Depurð, þreyta og svartsýni sem kemur án stórrar ástæðu.', kedja: ['Skapið er á niðurleið.', 'Lægðin er vægari en í geðhvörfum.'], b: 'GG 444' },
    { id: 'naemi', n: 'Næmi fyrir höfnun', p: pt('mandla'), x: 'Lítil athugasemd getur snúið deginum við.', kedja: ['Tilfinningar kvikna hratt.', 'Því er hringlyndi stundum ruglað við persónuleikaröskun.'], r: ['rask_hri_skap'] },
    { id: 'svefn', n: 'Óreglulegur svefn', p: pt('undirstuka'), x: 'Lítið sofið eina viku og mikið þá næstu.', kedja: ['Svefnþörfin minnkar þegar skapið fer upp.', 'Líkamsklukkan og skapið tengjast.'], b: 'Me 603, 607' },
  ],
  maeling: {
    h: 'Hvað er skoðað?', x: 'Greiningin er saga sem nær yfir ár, ekki einn dag.', r: ['rask_hri_yfir'],
    lidir: [
      { id: 'saga', n: 'Sagan', heil: 'Litlar sveiflur.', x: 'Fólk nefnir oftast bara depurðina. Því er spurt sérstaklega um uppsveiflur.', r: ['rask_hri_skap'], s: 0.25 },
      { id: 'mork', n: 'Mörkin', heil: 'Engar lotur.', x: 'Spurt er hvort skapið hafi einhvern tíma náð oflæti eða djúpri lægð.', b: 'GG 444', s: 0.75 },
      { id: 'annad', n: 'Annað líkt', heil: 'Ekkert annað.', x: 'Kvíði, vandi með hvatastjórn, vímuefni og persónuleikaraskanir skarast við hringlyndi.', r: ['rask_hri_skap'], s: 0.5 },
    ],
  },
  kedja: ['Meðfætt næmi í skapi', 'Sterk viðbrögð við litlu', 'Sveiflur sem jafnast ekki', 'Órói í samböndum, námi og vinnu'],
  lyf: [{ id: 'litium', skref: 'Innri boðin', hlekkur: 2 }, { id: 'lamotrigin', skref: 'Natríumgöngin', hlekkur: 2 }],
  inngrip: [
    { id: 'fraedsla', n: 'Fræðsla', hlekkur: 1, an: 1, med: 4, h: 'Þekkja eigið mynstur', x: 'Fólk lærir að sjá hvernig sveiflurnar hafa áhrif á hegðun og sambönd.', r: ['rask_hri_skap'], vissa: 'ovist' },
    { id: 'jafnandi', n: 'Lyf sem jafna skap', hlekkur: 2, an: 2, med: 4, h: 'Væg til miðlungs áhrif', x: 'Fáar rannsóknir benda til að litíum og lamótrigín dragi úr lotum.', r: ['rask_hri_skap'], vissa: 'ovist' },
    { id: 'varud', n: 'Þunglyndislyf geta ýtt upp', hlekkur: 2, an: 1, med: 2, h: 'Sveiflurnar geta aukist', x: 'Hjá hluta fólks með hringlyndi hafa þunglyndislyf ein og sér aukið örlyndi og sveiflur.', r: ['rask_hri_skap'], vissa: 'liklegt' },
  ],
  breytt: [
    { n: 'Bara skapstór', adur: 'Þetta er persónuleiki.', nu: 'Hringlyndi er flokkað með geðhvörfum. Deilt er um hvar mörkin við skapgerð liggja.', vissa: 'liklegt', b: 'GG 444', r: ['rask_hri_yfir', 'rask_hri_skap'] },
    { n: 'Of vægt til að skipta máli', adur: 'Vægar sveiflur trufla engan.', nu: 'Stöðugar sveiflur skerða líf fólks mikið. Samt er röskunin sjaldan greind.', vissa: 'liklegt', r: ['rask_hri_yfir'] },
  ],
  spurn: [
    { q: 'Hvað greinir hringlyndi frá geðhvörfum?', o: ['Sveiflurnar ná hvorki oflæti né djúpri lægð', 'Sveiflurnar eru dýpri', 'Það varir í einn dag', 'Það kemur aðeins fram á elliárum'], x: 'Þær eru hins vegar margar og standa árum saman.', b: 'GG 444' },
    { q: 'Hvað getur gerst ef aðeins er gefið þunglyndislyf?', o: ['Sveiflurnar geta aukist', 'Skapið frýs', 'Heyrnin versnar', 'Minnið hverfur'], x: 'Þess vegna er alltaf spurt um uppsveiflur.', r: ['rask_hri_skap'] },
    { q: 'Hvaða ensími hamlar litíum?', o: ['GSK-3', 'MAO', 'COX-1', 'ACE'], x: 'GSK-3 tengist líkamsklukkunni.', b: 'Me 609, 629' },
    { q: 'Hverju segir fólk oftast frá þegar það leitar hjálpar?', o: ['Depurðinni', 'Uppsveiflunum', 'Hjartslætti', 'Kláða'], x: 'Uppsveiflurnar eru sjaldan nefndar nema spurt sé.', r: ['rask_hri_skap'] },
  ],
  visb: ['Manneskja byrjar á þremur áhugamálum í sömu vikunni.', 'Tíu dögum síðar nennir hún engu og sefur mikið.', 'Svona hefur þetta verið í mörg ár, upp og niður.', 'Hún hefur aldrei misst tökin alveg eða legið rúmföst.'],
}
