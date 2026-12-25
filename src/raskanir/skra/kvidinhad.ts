import { HORN } from '../horn'
import type { Lykill, Roskun } from '../gerd'
import { pt, stad } from '../stadir'

const LYKILL: Lykill = [['#8fc0ff', 'Fjarlægð'], ['#ff9ac0', 'Halda fast'], ['#ffd24a', 'Röð og regla']]
export const kvidinhad: Roskun = {
  id: 'kvidinhad', n: 'Kvíðin, háð og þráhyggjukennd persónuleikaröskun', flokkur: 'personuleiki', lina: 'Þrjár ólíkar leiðir til að finna öryggi', litur: '#a8d0ff', leit: 'avoidant dependent obsessive-compulsive personality disorder OCPD AVPD forðunarpersónuleikaröskun hæðispersónuleikaröskun fullkomnunarárátta', hjalp: 'lidan', tenglar: [['Félagskvíði', '#/raskanir/felagskvidi'], ['Árátta og þráhyggja', '#/raskanir/aratta'], ['Persónuleikaraskanir', '#/raskanir/personuleiki']],
  hvar: {
    h: 'Kvíði sem er orðinn að lífsstíl', x: 'Lítið er vitað um heilann í þessum röskunum. Hér sést hvaða kerfi koma líklega við sögu. Smelltu á stað.', r: ['rask_kvh_for', 'rask_kvh_ocr'],
    stadir: [
      stad('mandla', 'Höfnun er hættuleg', { h: 'Les svip annarra', x: 'Mandlan bregst við andlitum sem sýna reiði eða fyrirlitningu.', b: 'Me 561, 582' }, { h: 'Líklega næm eins og í félagskvíða', x: 'Félagskvíði og kvíðin persónuleikaröskun skarast mikið en eru ekki það sama.', r: ['rask_kvh_for'], vissa: 'ovist' }),
      stad('framheili', 'Allt þarf að vera rétt', { h: 'Skipuleggur', x: 'Framheilinn raðar verkum og lætur gott heita.', b: 'Me 78' }, { h: 'Sleppir ekki takinu', x: 'Smáatriði og reglur taka svo mikinn tíma að verkið klárast ekki.', r: ['rask_kvh_thr'], vissa: 'liklegt' }, undefined, 60),
      stad('hjarta', 'Kvíði þegar öryggið hverfur', { h: 'Slær hraðar við ótta', x: 'Driftaugakerfið býr líkamann undir hættu.', b: 'Gu 739' }, { h: 'Forðast að finna þetta', x: 'Fjarlægð, stuðningur annarra eða strangar reglur halda kvíðanum niðri í bili.', r: ['rask_kvh_for', 'rask_kvh_thr'], vissa: 'liklegt' }),
    ],
  },
  bilun: {
    sena: 'Bilid', horn: HORN, lykill: LYKILL,
    heil: { h: 'Nánd, sjálfstæði og sveigjanleiki', x: 'Fólk færist nær og fjær eftir aðstæðum og þolir smá óreiðu.', r: ['rask_kvh_for'] },
    sjuk: { h: 'Öryggið er dýru verði keypt', x: 'Forðun, undirgefni eða stjórn heldur kvíða niðri en þrengir að lífinu.', r: ['rask_kvh_for', 'rask_kvh_thr'], vissa: 'liklegt' },
  },
  framvinda: {
    sena: 'Bilid', horn: HORN, lykill: LYKILL, heiti: 'Þrjár gerðir',
    stig: [
      { n: 'Sveigjanleiki', h: 'Nær og fjær á víxl', x: 'Um 5% fólks er með eina af þessum þremur röskunum.', r: ['rask_kvh_tidni'], vissa: 'stadfest' },
      { n: 'Kvíðin', h: 'Langar í tengsl en þorir ekki', x: 'Fólk er visst um að því verði hafnað. Um tveir þriðju uppfylla ekki skilmerki um félagskvíða.', r: ['rask_kvh_for'], vissa: 'stadfest' },
      { n: 'Háð', h: 'Getur ekki verið eitt', x: 'Aðrir taka ákvarðanir og fólk segir sjaldan nei af ótta við að missa stuðning.', r: ['rask_kvh_for'], vissa: 'liklegt' },
      { n: 'Þráhyggjukennd', h: 'Reglan er mikilvægari en verkið', x: 'Fullkomnun, listar og stjórn. Fólki finnst þetta yfirleitt rétt, ólíkt því sem gerist í áráttu- og þráhyggjuröskun.', r: ['rask_kvh_thr', 'rask_kvh_ocr'], vissa: 'stadfest' },
      { n: 'Meðferð', h: 'Prófað að sleppa takinu', x: 'Tvær gerðir samtalsmeðferðar hjálpuðu álíka mikið. Um 40% höfðu náð bata í samskiptum eftir tvö ár.', r: ['rask_kvh_samt', 'rask_kvh_skema'], vissa: 'liklegt' },
    ],
    smatt: 'Skýringarmynd. Flestir þekkja eitthvað af þessu hjá sjálfum sér. Röskun er það aðeins ef það hamlar fólki verulega og lengi.',
  },
  einkenni: [
    { id: 'fordast', n: 'Hafnar áður en því er hafnað', p: pt('mandla'), x: 'Sleppir boði þótt fólkið langi að mæta.', kedja: ['Höfnun virðist óhjákvæmileg.', 'Forðun kemur í veg fyrir nýja reynslu.'], r: ['rask_kvh_for'] },
    { id: 'spyr', n: 'Spyr alltaf aðra', p: pt('hjarta'), x: 'Hvaða föt, hvaða vinna, hvaða vinir.', kedja: ['Ótti við að gera mistök og standa eftir einn.', 'Sjálfstraustið fær ekki að vaxa.'], r: ['rask_kvh_for'] },
    { id: 'klarar', n: 'Klárar ekki', p: pt('framheili'), x: 'Ritgerðin er skrifuð í tíunda sinn.', kedja: ['Kröfurnar eru óraunhæfar.', 'Smáatriðin taka allan tímann.'], r: ['rask_kvh_thr'] },
    { id: 'einn', n: 'Getur ekki falið öðrum', p: pt('hond'), x: 'Enginn annar gerir þetta rétt.', kedja: ['Stjórn dregur úr óvissu.', 'Aðrir gefast upp á samstarfinu.'], r: ['rask_kvh_thr'] },
  ],
  maeling: {
    h: 'Lík heiti, ólíkar raskanir', x: 'Hér skiptir mestu að greina milli skyldra raskana.', r: ['rask_kvh_for', 'rask_kvh_ocr'],
    lidir: [
      { id: 'felags', n: 'Félagskvíði eða kvíðin gerð?', heil: 'Ótti við ákveðnar aðstæður.', x: 'Í kvíðinni persónuleikaröskun er sjálfsmyndin líka neikvæð og nánd er forðuð.', r: ['rask_kvh_for'], s: 0.25 },
      { id: 'had', n: 'Háð', heil: 'Biður um hjálp þegar þarf.', x: 'Þorir ekki að taka daglegar ákvarðanir án annarra.', r: ['rask_kvh_for'], s: 0.5 },
      { id: 'ocd', n: 'Árátta eða þráhyggjukennd gerð?', heil: 'Vandvirkni.', x: 'Í áráttu eru hugsanirnar óvelkomnar. Hér finnst fólki reglurnar vera réttar.', r: ['rask_kvh_ocr', 'rask_kvh_thr'], s: 0.75 },
    ],
  },
  kedja: ['Meðfæddur kvíði og reynsla', 'Leit að öryggi', 'Forðun, undirgefni eða stjórn', 'Lífið þrengist og kvíðinn helst'],
  lyf: [],
  inngrip: [
    { id: 'samtal', n: 'Samtalsmeðferð', hlekkur: 2, an: 1, med: 4, h: 'Öryggið prófað', x: 'Hugræn meðferð og stutt sálaraflsmeðferð skiluðu svipuðum árangri í slembaðri rannsókn.', r: ['rask_kvh_samt'], vissa: 'liklegt' },
    { id: 'skema', n: 'Skemameðferð', hlekkur: 1, an: 2, med: 4, h: 'Hvaðan kemur óttinn?', x: 'Fleiri náðu bata en með venjulegri meðferð. Flestir í rannsókninni voru með eina af þessum röskunum.', r: ['rask_kvh_skema'], vissa: 'stadfest' },
  ],
  breytt: [
    { n: 'Sama og árátta', adur: 'Þráhyggjukennd persónuleikaröskun er væg árátta.', nu: 'Þetta eru tvær ólíkar raskanir. Flestir með aðra eru ekki með hina.', vissa: 'stadfest', r: ['rask_kvh_ocr'] },
    { n: 'Sama og félagskvíði', adur: 'Kvíðin persónuleikaröskun er aðeins alvarlegur félagskvíði.', nu: 'Skörunin er mikil en margir eru með aðra röskunina án hinnar.', vissa: 'liklegt', r: ['rask_kvh_for'] },
  ],
  spurn: [
    { q: 'Hvað greinir þráhyggjukennda persónuleikaröskun frá áráttu- og þráhyggjuröskun?', o: ['Fólki finnst reglurnar réttar en ekki óvelkomnar', 'Hún varir í einn dag', 'Hún veldur hita', 'Hún kemur aðeins hjá börnum'], x: 'Í áráttu vill fólk losna við hugsanirnar.', r: ['rask_kvh_ocr'] },
    { q: 'Hvað einkennir kvíðna gerð?', o: ['Löngun í tengsl en mikill ótti við höfnun', 'Enginn áhugi á fólki', 'Oflæti', 'Minnisleysi'], x: 'Fólk í geðklofalíkri gerð hefur hins vegar lítinn áhuga á nánd.', r: ['rask_kvh_for'] },
    { q: 'Hvað einkennir háða gerð?', o: ['Aðrir eru látnir taka ákvarðanir', 'Reglur eru brotnar', 'Raddir heyrast', 'Svefnþörf hverfur'], x: 'Óttinn við að vera einn er mikill.', r: ['rask_kvh_for'] },
    { q: 'Hve algengar eru þessar raskanir samanlagt?', o: ['Um 5%', 'Um 0,01%', 'Um 35%', 'Um 60%'], x: 'Tölurnar koma úr alþjóðlegri samantekt.', r: ['rask_kvh_tidni'] },
  ],
  visb: ['Nemandi skilar aldrei verkefnum á réttum tíma.', 'Hann hefur skrifað innganginn átta sinnum.', 'Honum finnst aðrir vera kærulausir.', 'Hann er stoltur af reglunum sínum og vill ekki losna við þær.'],
}
