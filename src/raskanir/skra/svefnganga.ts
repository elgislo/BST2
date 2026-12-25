import { HORN } from '../horn'
import type { Lykill, Roskun } from '../gerd'
import { pt, stad } from '../stadir'

const LYKILL: Lykill = [['#ffd27a', 'Börkur sem vakir'], ['#ff8a5a', 'Hreyfiboð'], ['#6f8cff', 'Bremsa á vöðva']]
export const svefnganga: Roskun = {
  id: 'svefnganga', n: 'Svefnganga og svefnlömun', flokkur: 'svefn', lina: 'Hlutar heilans sofa ekki á sama tíma', litur: '#8fa8ff', leit: 'svefnraskanir parasomnia svefnhræðsla martraðir svefnlömun mara sleep paralysis sleepwalking rem svefnhegðunarröskun rbd tala upp úr svefni', hjalp: 'lidan', tenglar: [['Drómasýki', '#/raskanir/dromasyki'], ['Parkinson', '#/sjukdomar/parkinson'], ['Kæfisvefn', '#/sjukdomar/kaefisvefn']],
  hvar: {
    h: 'Svefninn skiptist ekki alltaf hreint', x: 'Svefn er ekki einn rofi. Börkur, hreyfikerfi og vöðvabremsa geta farið úr takti. Smelltu á stað.', b: 'Gu 721', r: ['rask_sve_spect', 'rask_sve_gaba'],
    stadir: [
      stad('framheili', 'Sefur áfram', { h: 'Sefur með öðrum', x: 'Dómgreind og minni hvílast í djúpsvefni.', b: 'Gu 721' }, { h: 'Sefur á göngu', x: 'Heilamynd af manni á svefngöngu sýndi að stór hluti barkarins svaf áfram.', r: ['rask_sve_spect'] }),
      stad('gyrdill', 'Vaknar einn', { h: 'Rólegur í djúpsvefni', x: 'Blóðflæði minnkar í djúpsvefni.', b: 'Gu 721' }, { h: 'Hreyfibrautin vaknar', x: 'Braut frá stúku í gyrðilbörk var virk á meðan annað svaf.', r: ['rask_sve_spect'] }),
      stad('stofn', 'Bremsan', { h: 'Lamar vöðva í draumsvefni', x: 'Glýsín og GABA slökkva á hreyfitaugum svo við liggjum kyrr.', b: 'Gu 721', r: ['rask_sve_gaba'] }, { h: 'Of lengi eða alls ekki', x: 'Í svefnlömun er bremsan enn á þegar fólk vaknar. Í draumsvefnshegðun vantar hana.', b: 'Me 415', r: ['rask_sve_rbdyf'] }),
    ],
  },
  bilun: {
    sena: 'Svefnstigin', horn: HORN, lykill: LYKILL,
    heil: { h: 'Allur heilinn sefur', x: 'Í djúpsvefni eru heilabylgjur stórar og hægar og líkaminn kyrr.', b: 'Gu 721' },
    sjuk: { h: 'Hálfur heilinn fer á fætur', x: 'Hreyfikerfið vaknar en börkurinn sefur áfram. Augun eru opin en fólk man lítið eða ekkert daginn eftir.', r: ['rask_sve_spect', 'rask_sve_nrem'], vissa: 'liklegt' },
  },
  framvinda: {
    sena: 'Svefnstigin', horn: HORN, lykill: LYKILL, heiti: 'Fimm myndir',
    stig: [
      { n: 'Djúpsvefn', h: 'Mestur fyrst á nóttunni', x: 'Djúpsvefninn er mestur fyrsta klukkutímann. Svefnganga og svefnhræðsla koma úr honum.', b: 'Gu 721', r: ['rask_sve_nrem'] },
      { n: 'Svefnganga', h: 'Vakandi líkami, sofandi börkur', x: 'Um 13% barna ganga í svefni við tíu ára aldur og flest hætta því. Oftast er engin meðferð nauðsynleg.', r: ['rask_sve_born', 'rask_sve_nrem'], vissa: 'stadfest' },
      { n: 'Draumsvefn', h: 'Vakandi heili, lamaðir vöðvar', x: 'Heilabylgjurnar líkjast vöku en vöðvarnir eru nær alveg slakir.', b: 'Gu 721–722', vissa: 'stadfest' },
      { n: 'Svefnlömun', h: 'Bremsan sleppir of seint', x: 'Fólk vaknar en getur ekki hreyft sig um stund. Um 8% fólks lenda í þessu einhvern tíma og fleiri meðal nemenda. Það gengur yfir af sjálfu sér.', b: 'Me 415', r: ['rask_sve_lomun'], vissa: 'stadfest' },
      { n: 'Draumsvefnshegðun', h: 'Bremsan vantar', x: 'Fólk leikur drauma sína, slær frá sér eða hrópar. Í stórri rannsókn var meðalaldurinn 66 ár.', r: ['rask_sve_rbdyf', 'rask_sve_rbd'], vissa: 'stadfest' },
    ],
    smatt: 'Skýringarmynd. Þetta eru ólík fyrirbæri en ekki stig sem taka við hvert af öðru.',
  },
  einkenni: [
    { id: 'ganga', n: 'Gengur í svefni', p: pt('laeri'), x: 'Fólk sest upp, gengur um og svarar kannski einhverju út í bláinn.', kedja: ['Hreyfikerfið er vakandi.', 'Börkurinn sefur enn djúpt.', 'Eitthvað truflar djúpsvefninn: hávaði, svefnleysi eða erfðir.'], r: ['rask_sve_spect', 'rask_sve_nrem', 'rask_sve_born'] },
    { id: 'hraedsla', n: 'Svefnhræðsla', p: pt('hjarta'), x: 'Barn hrópar upp yfir sig og er óhuggandi en man ekkert um morguninn.', kedja: ['Hræðsluviðbragð kviknar.', 'Barnið er enn í djúpsvefni.', 'Þetta er algengast á fyrstu árunum.'], r: ['rask_sve_born'] },
    { id: 'lomun', n: 'Getur ekki hreyft sig', p: pt('hals'), x: 'Fólk er með fulla meðvitund en líkaminn svarar ekki.', kedja: ['Hreyfitaugar í mænu fá enn hamlandi boð.', 'Heilinn vaknaði á undan bremsunni.'], b: 'Me 415', r: ['rask_sve_gaba'] },
    { id: 'slaer', n: 'Slær frá sér', p: pt('hond'), x: 'Hreyfingarnar passa við drauminn. Fólk getur meitt sig eða þann sem liggur við hliðina.', kedja: ['Hreyfiboð úr draumnum ná til vöðvanna.', 'Bremsan í heilastofni er biluð.'], r: ['rask_sve_rbdyf'] },
  ],
  maeling: {
    h: 'Hvað þarf að skoða?', x: 'Oftast nægir lýsingin. Svefnrannsókn er gerð ef fólk meiðir sig eða grunur er um draumsvefnshegðun.', r: ['rask_sve_nrem', 'rask_sve_rbdyf'],
    lidir: [
      { id: 'timi', n: 'Hvenær nætur?', heil: 'Róleg nótt.', x: 'Fyrsti þriðjungur nætur bendir til djúpsvefns. Draumsvefn er meiri undir morgun.', b: 'Gu 721', r: ['rask_sve_nrem'], s: 0.25 },
      { id: 'video', n: 'Svefnrannsókn', heil: 'Vöðvarnir þagna í draumsvefni.', x: 'Vöðvaspenna í miðjum draumsvefni staðfestir draumsvefnshegðun.', r: ['rask_sve_rbdyf'], s: 1 },
      { id: 'fylgja', n: 'Eftirfylgd', heil: 'Engin þörf.', x: 'Hjá fólki með draumsvefnshegðun komu Parkinson eða skyldir sjúkdómar fram hjá um 6% á ári. Tölurnar eiga aðeins við um draumsvefnshegðun.', r: ['rask_sve_rbd'], s: 1 },
    ],
  },
  kedja: ['Svefninn truflast eða er of stuttur', 'Hluti heilans skiptir ekki um stig', 'Bremsa og vitund fara úr takti', 'Hreyfing í svefni eða lömun í vöku'],
  lyf: [],
  inngrip: [
    { id: 'svefn', n: 'Nægur svefn', hlekkur: 0, an: 1, med: 0, h: 'Færri truflanir í djúpsvefni', x: 'Svefnleysi, áfengi og kæfisvefn geta ýtt undir svefngöngu. Þess vegna er byrjað þar.', r: ['rask_sve_nrem'], vissa: 'liklegt' },
    { id: 'oryggi', n: 'Öruggt herbergi', hlekkur: 3, an: 1, med: 0, h: 'Komið í veg fyrir slys', x: 'Læstir gluggar og autt gólf. Fólki á svefngöngu er fylgt rólega aftur í rúmið.', r: ['rask_sve_nrem'] },
    { id: 'melatonin', n: 'Melatónín', hlekkur: 2, an: 4, med: 2, h: 'Við draumsvefnshegðun', x: 'Bæði melatónín og klónazepam fækkuðu uppákomum og meiðslum í samanburði á meðferðum. Hvernig melatónín gerir það er ekki vitað.', r: ['rask_sve_rbdmed'], vissa: 'liklegt' },
  ],
  breytt: [
    { n: 'Mara', adur: 'Svefnlömun var kennd við möru eða illa anda sem settust á fólk.', nu: 'Vöðvabremsa draumsvefnsins er enn á þegar heilinn vaknar. Draumur getur blandast við og gert upplifunina ógnvekjandi.', vissa: 'stadfest', b: 'Me 88, 415' },
    { n: 'Leikur drauminn', adur: 'Talið var að fólk á svefngöngu væri að leika drauma sína.', nu: 'Svefnganga kemur úr djúpsvefni. Það er draumsvefnshegðun sem fylgir draumum.', vissa: 'stadfest', r: ['rask_sve_nrem', 'rask_sve_rbdyf'] },
  ],
  spurn: [
    { q: 'Úr hvaða svefnstigi kemur svefnganga?', o: ['Djúpsvefni', 'Draumsvefni', 'Vöku', 'Rétt fyrir vöknun að morgni'], x: 'Þess vegna er hún algengust fyrsta þriðjung nætur.', r: ['rask_sve_nrem'] },
    { q: 'Hvað gerist í svefnlömun?', o: ['Fólk vaknar en vöðvabremsan er enn á', 'Mænan skaddast um stund', 'Heilinn fær of lítið súrefni', 'Vöðvarnir fá krampa'], x: 'Bremsan tilheyrir draumsvefni.', b: 'Me 415' },
    { q: 'Hvaða boðefni slökkva á hreyfitaugum í draumsvefni?', o: ['Glýsín og GABA', 'Dópamín og serótónín', 'Adrenalín og kortisól', 'Histamín og órexín'], x: 'Tilraunir á rottum sýndu að bæði þarf til.', r: ['rask_sve_gaba'] },
    { q: 'Hvers vegna er fylgst með fólki sem er með draumsvefnshegðun?', o: ['Hún getur verið fyrsta merki um Parkinson', 'Hún veldur alltaf flogaveiki', 'Hún smitast', 'Hún skemmir hjartað'], x: 'Skemmd í heilastofni getur komið fram þar löngu á undan skjálfta.', r: ['rask_sve_rbd'] },
  ],
  visb: ['Níu ára stelpa finnst frammi á gangi klukkan ellefu um kvöld.', 'Augun eru opin en hún svarar út í hött.', 'Pabbi hennar gerði þetta líka þegar hann var lítill.', 'Um morguninn man hún ekkert eftir göngutúrnum.'],
}
