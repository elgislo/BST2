import { HORN } from '../horn'
import type { Lykill, Roskun } from '../gerd'
import { pt, stad } from '../stadir'

const LYKILL: Lykill = [['#ffd24a', 'Lyfið'], ['#6fe08a', 'Klóríð'], ['#8a8496', 'Breyttur viðtaki']]
export const benzofrahvorf: Roskun = {
  id: 'benzofrahvorf', n: 'Vani á róandi lyf og fráhvörf', flokkur: 'fikn', lina: 'Pallur sem má ekki kippa undan fólki', litur: '#8fb8ff', leit: 'bensódíazepín benzódíazepín benzó róandi lyf svefnlyf díazepam valíum alprazólam xanax oxazepam sobril sóbríl zolpídem zópíklón imovane stilnoct lyfjafíkn benzodiazepine withdrawal niðurtröppun fráhvörf ávanabindandi', hjalp: 'fikn', tenglar: [['Díazepam', '#/lyf/diazepam'], ['Róandi töflur án læknis', '#/vimuefni/roandi'], ['Áfengisfráhvörf', '#/raskanir/afengisfrahvorf'], ['Vímuefnafíkn', '#/raskanir/fikn']],
  hvar: {
    h: 'Heilinn venst rónni', x: 'Margir sem fá þessi fráhvörf tóku lyfið nákvæmlega eins og því var ávísað. Smelltu á stað.', b: 'GG 656', r: ['rask_bzf_nejm'],
    stadir: [
      stad('mandla', 'Kvíðinn kemur aftur', { h: 'Róast af GABA', x: 'GABA heldur aftur af frumunum sem vekja ótta.', b: 'Me 568' }, { h: 'Oft meiri en áður', x: 'Erfitt getur verið að greina á milli fráhvarfa og kvíðans sem lyfið var gefið við.', b: 'GG 656', vissa: 'stadfest' }, undefined, -100),
      stad('undirstuka', 'Svefninn', { h: 'Tekur þátt í að stýra svefni', x: 'Svefn getur komið ef fremsti hluti undirstúkunnar er örvaður.', b: 'Gu 722' }, { h: 'Andvaka í nokkra daga', x: 'Svefninn getur orðið verri um tíma en hann var áður en lyfið kom til.', b: 'RD 578; GG 477', vissa: 'stadfest' }, undefined, 100),
      stad('hreyfibork', 'Krampar geta komið', { h: 'Róandi og örvandi boð vegast á', x: 'GABA kemur í veg fyrir að of margar frumur kvikni í einu.', b: 'Me 251' }, { h: 'Hömlunin er veik', x: 'Krampi getur komið ef hætt er snögglega eftir langa notkun eða stóra skammta.', b: 'RD 576; GG 657', vissa: 'stadfest' }),
      stad('hond', 'Skjálfti', { h: 'Kyrr hönd', x: 'Vöðvarnir fá jöfn boð.' }, { h: 'Fínn skjálfti', x: 'Skjálfti, svimi og lystarleysi geta fylgt.', b: 'RD 576', vissa: 'stadfest' }),
    ],
  },
  bilun: {
    sena: 'Trappan', horn: HORN, lykill: LYKILL,
    heil: { h: 'GABA dugar', x: 'GABA opnar göng fyrir klóríð sem róar frumuna. Ekkert lyf þarf til.', b: 'RD 494' },
    sjuk: { h: 'Pallurinn hverfur', x: 'Viðtakarnir hafa breyst og svara verr. Þegar lyfið hverfur á einum degi er straumurinn of lítill.', b: 'Go 222', r: ['rask_bzf_thol'], vissa: 'stadfest' },
  },
  framvinda: {
    sena: 'Trappan', horn: HORN, lykill: LYKILL, heiti: 'Upp á pallinn og niður aftur',
    stig: [
      { n: 'Án lyfs', h: 'Venjuleg ró', x: 'GABA er helsta hamlandi boðefni heilans.', b: 'Me 251' },
      { n: 'Fyrstu vikur', h: 'Lyfið virkar vel', x: 'Göngin opnast oftar og kvíðinn dofnar. Eftir nokkurra vikna notkun er sjaldan erfitt að hætta.', b: 'GG 656' },
      { n: 'Mánuðum saman', h: 'Viðtakarnir breytast', x: 'Undireiningar viðtakans skiptast út og hann svarar verr. Þol gegn syfju kemur fljótt en þol gegn kvíðastillingu er umdeilt.', b: 'Go 222; GG 656', r: ['rask_bzf_thol'], vissa: 'liklegt' },
      { n: 'Hætt snögglega', h: 'Verst á fyrstu viku', x: 'Einkennin náðu hámarki á öðrum degi eftir skammvirk lyf en á fjórða til sjöunda degi eftir langvirk. Þau geta líka komið fram eftir þrjár vikur.', b: 'RD 576', r: ['rask_bzf_hrad'], vissa: 'stadfest' },
      { n: 'Trappað niður', h: 'Eitt þrep í einu', x: 'Minnkað er í þrepum á vikum eða mánuðum með lækni. Viðtakarnir fá þá tíma til að breytast aftur.', b: 'GG 656; St 527', r: ['rask_bzf_nejm'], vissa: 'stadfest' },
      { n: 'Eftir', h: 'Jafnvægi á ný', x: 'Í lítilli rannsókn voru einkennin oftast gengin yfir tveimur til fjórum vikum eftir niðurtröppun. Hjá sumum taka þau lengri tíma.', r: ['rask_bzf_lader'], vissa: 'liklegt' },
    ],
    smatt: 'Hætta aldrei snögglega eftir langa notkun án þess að tala við lækni. Krampi er bráðatilfelli: hringdu í 112. Pallurinn er líking.',
  },
  einkenni: [
    { id: 'kvidi', n: 'Kvíði og eirðarleysi', p: pt('mandla'), x: 'Kemur hjá flestum og getur verið meiri en áður en lyfið var tekið.', kedja: ['Viðtakarnir svara GABA verr.', 'Lyfið sem vó það upp er farið.'], b: 'RD 576', r: ['rask_bzf_hrad'] },
    { id: 'svefn', n: 'Svefnleysi', p: pt('undirstuka'), x: 'Andvaka og líflegir draumar.', kedja: ['Lyfið bældi draumsvefn.', 'Hann kemur af krafti til baka.'], b: 'RD 576, 578' },
    { id: 'skyn', n: 'Allt er of bjart og hátt', p: pt('auga'), x: 'Ljós, hljóð og snerting geta orðið óþægileg.', kedja: ['Hömlunin sem síar skynboð er veik.', 'Fleiri boð komast í gegn.'], b: 'GG 656', r: ['rask_bzf_lader'] },
    { id: 'krampi', n: 'Krampi', p: pt('hreyfibork'), x: 'Sjaldgæfur en hættulegur. Hann getur komið í annarri viku eftir langvirkt lyf.', kedja: ['Örvandi boð ráða ferðinni.', 'Margar frumur kvikna í einu.'], b: 'RD 576; GG 657' },
  ],
  maeling: {
    h: 'Tími og magn', x: 'Engin blóðprufa sýnir vana. Spurt er hvað var tekið, hve lengi og hvað gerist þegar minnkað er.', b: 'GG 656, 657',
    lidir: [
      { id: 'timi', n: 'Hve lengi?', heil: 'Stök tafla eða nokkrir dagar.', x: 'Eftir nokkra mánuði fá fleiri fráhvörf þegar þeir hætta.', b: 'GG 656', s: 0.4 },
      { id: 'teg', n: 'Skammvirkt eða langvirkt?', heil: 'Ekkert lyf.', x: 'Skammvirk lyf gefa brattari fráhvörf. Langvirk fara hægt úr líkamanum og fráhvörfin koma seinna.', b: 'RD 576', r: ['rask_bzf_hrad'], s: 0.6 },
      { id: 'annad', n: 'Er annað með?', heil: 'Ekkert annað.', x: 'Áfengi og ópíóíðar með róandi lyfjum auka hættu á öndunarstoppi og flækja fráhvörfin.', b: 'RD 576; GG 657', s: 0.2 },
      { id: 'fikn', n: 'Vani eða fíkn?', heil: 'Hvorugt.', x: 'Flestir á ávísuðu lyfi misnota það ekki. Fíkn er þegar stjórnin tapast og sóst er eftir vímu.', b: 'GG 656', s: 0.4 },
    ],
  },
  kedja: ['Lyfið eykur áhrif GABA', 'Viðtakarnir breytast', 'Lyfið hverfur of hratt', 'Kvíði, svefnleysi og stundum krampi'],
  lyf: [{ id: 'diazepam', skref: 'Viðtakinn', hlekkur: 0 }, { id: 'zolpidem', skref: 'Viðtakinn', hlekkur: 0 }],
  inngrip: [
    { id: 'trappa', n: 'Hæg niðurtröppun', hlekkur: 2, an: 3, med: 4, h: 'Stiginn í stað fallsins', x: 'Skipulögð niðurtröppun með lækni skilaði mun meiri árangri en venjuleg þjónusta í samantekt rannsókna.', b: 'GG 656', r: ['rask_bzf_adferd'], vissa: 'stadfest' },
    { id: 'ham', n: 'Hugræn atferlismeðferð með', hlekkur: 3, an: 3, med: 4, h: 'Annað ráð við kvíða og svefnleysi', x: 'Með niðurtröppun hættu fleiri á fyrstu þremur mánuðum. Munurinn sást ekki lengur eftir sex mánuði.', r: ['rask_bzf_ham'], vissa: 'liklegt' },
    { id: 'bref', n: 'Upplýsingar', hlekkur: 0, an: 2, med: 5, h: 'Bæklingur getur dugað til að byrja', x: 'Fólk 65 ára og eldra fékk bækling um áhættuna og áætlun í þrepum. Eftir hálft ár voru 27% hætt en 5% þeirra sem fengu hann ekki.', r: ['rask_bzf_empower'], vissa: 'stadfest' },
  ],
  breytt: [
    { n: 'Bara fyrir fíkla', adur: 'Aðeins þeir sem misnota lyfið fá fráhvörf.', nu: 'Í rannsókn á fólki sem tók venjulega skammta í meira en ár fengu 58–100% fráhvörf þegar þeir hættu snögglega, eftir því hvernig þau voru skilgreind.', vissa: 'stadfest', r: ['rask_bzf_hrad'] },
    { n: 'Viðtökum fækkar', adur: 'Þol kemur af því að GABA-viðtökum fækkar.', nu: 'Fjöldinn einn skýrir það ekki. Samsetning viðtakans og tengsl hans við bindistað lyfsins breytast líka.', vissa: 'liklegt', b: 'Go 222', r: ['rask_bzf_gen', 'rask_bzf_thol'] },
    { n: 'Allir ættu að hætta', adur: 'Best er að allir hætti sem fyrst.', nu: 'Óvíst. Í stórri bandarískri skráningu létust fleiri þeirra sem hættu en hinna sem héldu áfram. Það sannar ekki orsök en sýnir að meta þarf hvern og einn.', vissa: 'ovist', r: ['rask_bzf_danir'] },
    { n: 'Lyf við fráhvörfunum', adur: 'Annað lyf getur komið í staðinn.', nu: 'Mörg hafa verið prófuð en rannsóknirnar eru litlar og veikar. Ekkert þeirra hefur sannað sig.', vissa: 'ovist', r: ['rask_bzf_lyf'] },
  ],
  spurn: [
    { q: 'Hvers vegna er trappað niður í þrepum?', o: ['GABA-viðtakarnir þurfa tíma til að breytast aftur', 'Lyfið klárast annars í apótekinu', 'Lifrin þarf að stækka', 'Blóðið þynnist of hratt'], x: 'Ef lyfið hverfur á einum degi er hömlunin of veik.', b: 'St 527; Go 222' },
    { q: 'Hvenær koma fráhvörf eftir langvirkt róandi lyf?', o: ['Oft eftir nokkra daga eða jafnvel vikur', 'Alltaf innan klukkustundar', 'Aldrei', 'Eftir tvö ár'], x: 'Langvirk lyf fara hægt úr líkamanum. Eftir díazepam geta liðið allt að þrjár vikur.', b: 'RD 576' },
    { q: 'Hvaða fráhvarfseinkenni er hættulegast?', o: ['Krampi', 'Geispi', 'Hnerri', 'Roði í kinnum'], x: 'Hann getur komið ef hætt er snögglega eftir langa notkun.', b: 'RD 576; GG 657' },
    { q: 'Hvaða jón streymir inn þegar GABA-A-viðtakinn opnast?', o: ['Klóríð', 'Natríum', 'Kalsíum', 'Járn'], x: 'Klóríð er neikvætt hlaðið og róar frumuna.', b: 'RD 494' },
    { q: 'Hvað er líkt með fráhvörfum af áfengi og róandi lyfjum?', o: ['Bæði koma af veikri GABA-hömlun', 'Bæði valda þröngum sjáöldrum', 'Bæði ganga yfir á klukkustund', 'Bæði eru alveg hættulaus'], x: 'Þess vegna virkar sami lyfjaflokkur við hvoru tveggja.', b: 'Me 592; Go 222' },
  ],
  visb: ['Sjötug manneskja hefur tekið svefntöflu á hverju kvöldi í þrjú ár.', 'Taflan gleymdist heima þegar farið var í ferðalag.', 'Á þriðja degi koma skjálfti, kvíði og andvaka.', 'Ljós og hljóð eru óþægilega sterk en engin sýking finnst.'],
}
