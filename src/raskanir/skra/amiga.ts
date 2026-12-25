import { HORN } from '../horn'
import type { Lykill, Roskun } from '../gerd'
import { pt, stad } from '../stadir'

const LYKILL: Lykill = [['#ffd84a', 'Þvag'], ['#8fd0ff', 'Boð til heilans'], ['#7fe0a8', 'Vasópressín'], ['#8a5a3a', 'Hægðir']]
export const amiga: Roskun = {
  id: 'amiga', n: 'Ámiga og áskita barna', flokkur: 'utskilnadur', lina: 'Boðin frá blöðrunni vekja ekki barnið', litur: '#f0d060', leit: 'undirmiga pissar undir enuresis encopresis hægðamissir missir hægðir kúkar á sig væta rúmið næturvæta hægðatregða bjalla', tenglar: [['Hægðatregða í Meltingu', '#/melting'], ['Svefnganga og svefnlömun', '#/raskanir/svefnganga']],
  hvar: {
    h: 'Ekki leti og ekki uppeldi', x: 'Ámiga er það að pissa óviljandi, oftast í svefni. Áskita er það að missa hægðir. Smelltu á stað.', r: ['rask_ami_svefn', 'rask_ami_askita'],
    stadir: [
      stad('blodra', 'Fyllist í svefni', { h: 'Þenst og sendir boð', x: 'Þrýstingurinn hækkar hratt þegar meira en 300 til 400 ml hafa safnast. Það á við um fullorðna.', b: 'Gu 309' }, { h: 'Tæmist áður en barnið vaknar', x: 'Hjá sumum rúmar blaðran lítið á nóttunni eða spennist of snemma.', r: ['rask_ami_svefn'], vissa: 'stadfest' }),
      stad('stofn', 'Vaknar ekki við boðin', { h: 'Stöð í brúnni stjórnar', x: 'Heilinn heldur aftur af þvaglátunum þar til það hentar.', b: 'Gu 310' }, { h: 'Sefur í gegnum boðin', x: 'Foreldrar segja oft að barnið sé erfitt að vekja. Rannsóknir styðja það.', r: ['rask_ami_svefn'], vissa: 'liklegt' }, undefined, 100),
      stad('heiladingull', 'Of mikið þvag á nóttunni', { h: 'Losar vasópressín', x: 'Það lætur nýrun halda í vatn.', b: 'Me 114' }, { h: 'Of lítil lækkun á nóttunni', x: 'Hjá hluta barna minnkar þvagið ekki á nóttunni eins og hjá öðrum.', r: ['rask_ami_svefn', 'rask_ami_erfdir'], vissa: 'liklegt' }),
      stad('endatharmur', 'Stífla á bak við áskitu', { h: 'Lætur vita þegar hann fyllist', x: 'Hægðir í endaþarmi kveikja viðbragð sem opnar innri hringvöðvann.', b: 'Gu 771' }, { h: 'Þaninn og dofinn', x: 'Langflest börn sem missa hægðir eru með hægðatregðu. Lausar hægðir leka framhjá stíflunni.', r: ['rask_ami_askita', 'rask_ami_tregda'], vissa: 'stadfest' }),
    ],
  },
  bilun: {
    sena: 'Bladran', horn: HORN, lykill: LYKILL,
    heil: { h: 'Blaðran vekur', x: 'Boð fara upp mænuna og barnið vaknar eða heldur í sér.', b: 'Gu 309, 310' },
    sjuk: { h: 'Boðin ná ekki í gegn', x: 'Blaðran tæmist með ósjálfráðu viðbragði í mænunni á meðan barnið sefur.', b: 'Gu 309, 310', r: ['rask_ami_svefn'], vissa: 'stadfest' },
  },
  framvinda: {
    sena: 'Bladran', horn: HORN, lykill: LYKILL, heiti: 'Þrjár ástæður og ein lausn',
    stig: [
      { n: 'Þurr nótt', h: 'Lítið þvag og barnið vaknar', x: 'Heilinn hemur viðbragðið í mænunni.', b: 'Gu 310' },
      { n: 'Vaknar ekki', h: 'Boðin deyja út', x: 'Um 10 til 16% sjö ára barna pissa undir.', r: ['rask_ami_erfdir'], vissa: 'stadfest' },
      { n: 'Of mikið þvag', h: 'Blaðran fyllist of hratt', x: 'Vasópressín er hormón sem dregur úr þvagi. Hjá sumum dugar það ekki á nóttunni.', b: 'Me 114', r: ['rask_ami_svefn'], vissa: 'liklegt' },
      { n: 'Áskita', h: 'Endaþarmurinn er fullur', x: 'Harðar hægðir sitja fastar og þrýsta á. Barnið finnur ekki þegar lekur.', r: ['rask_ami_askita', 'rask_ami_tregda'], vissa: 'stadfest' },
      { n: 'Meðferð', h: 'Bjalla vekur á réttum tíma', x: 'Skynjari finnur fyrsta dropann og vekur. Mörg börn haldast þurr eftir að bjöllunni er hætt.', r: ['rask_ami_bjalla'], vissa: 'liklegt' },
    ],
    smatt: 'Skýringarmynd. Flest börn hætta þessu af sjálfu sér. Refsing hjálpar ekki. Nýtilkomin ámiga með miklum þorsta þarf blóðsykurmælingu.',
  },
  einkenni: [
    { id: 'nott', n: 'Blautt rúm', p: pt('blodra'), x: 'Oftast snemma nætur, í léttum svefni eða djúpsvefni.', kedja: ['Blaðran tæmist með viðbragði.', 'Barnið vaknar ekki við boðin.'], b: 'Gu 309, 310', r: ['rask_ami_svefn'] },
    { id: 'aett', n: 'Gengur í ættir', p: pt('nyru'), x: 'Foreldri gerði þetta oft líka sem barn.', kedja: ['Algengir erfðaþættir skýra 24 til 30% af muninum milli fólks.', 'Þetta fannst í danskri rannsókn og íslensk gögn studdu það.'], r: ['rask_ami_erfdir'] },
    { id: 'leki', n: 'Blettir í nærfötum', p: pt('endatharmur'), x: 'Barnið segist ekki hafa fundið neitt.', kedja: ['Endaþarmurinn er þaninn og boðin dofna.', 'Barnið hefur haldið í sér, oft vegna verkja.'], b: 'Gu 802', r: ['rask_ami_askita'] },
    { id: 'skomm', n: 'Vill ekki gista', p: pt('andlit'), x: 'Felur sængurföt og afþakkar boð um að gista.', kedja: ['Skömmin er oft verri en vætan.', 'Barnið ræður ekki við þetta í svefni.'], r: ['rask_ami_bjalla'] },
  ],
  maeling: {
    h: 'Hvað er skoðað?', x: 'Saga og skoðun duga oftast. Ámiga er ekki greind fyrir fimm ára aldur.', r: ['rask_ami_bjalla', 'rask_ami_askita'],
    lidir: [
      { id: 'skra', n: 'Þvagskrá', heil: 'Þurrar nætur.', x: 'Skráð er hve oft og hve mikið barnið pissar, dag og nótt.', r: ['rask_ami_svefn'], s: 0.25 },
      { id: 'haegdir', n: 'Hægðir', heil: 'Mjúkar og reglulegar.', x: 'Alltaf er spurt um hægðatregðu því fullur endaþarmur þrýstir á blöðruna.', r: ['rask_ami_tregda'], s: 0.75 },
      { id: 'annad', n: 'Annað', heil: 'Ekkert annað.', x: 'Þvagfærasýking, sykursýki og kæfisvefn eru útilokuð.', r: ['rask_ami_svefn'], s: 0.5 },
    ],
  },
  kedja: ['Erfðir og þroski', 'Mikið þvag eða lítil blaðra', 'Boðin vekja ekki', 'Blaðran tæmist í svefni'],
  lyf: [],
  inngrip: [
    { id: 'bjalla', n: 'Bjalla', hlekkur: 2, an: 1, med: 4, h: 'Heilinn lærir að vakna', x: 'Fleiri börn urðu þurr en án meðferðar og fleiri héldust þurr á eftir. Þetta tekur vikur.', r: ['rask_ami_bjalla'], vissa: 'liklegt' },
    { id: 'desmo', n: 'Desmópressín', hlekkur: 1, an: 2, med: 0, h: 'Líkist vasópressíni', x: 'Nýrun búa til minna þvag á nóttunni. Virkar oft á meðan lyfið er tekið.', b: 'RD 438; GG 713', r: ['rask_ami_desmo'], vissa: 'stadfest' },
    { id: 'hreinsa', n: 'Losa stífluna', hlekkur: 1, an: 3, med: 0, h: 'Fyrst hægðirnar', x: 'Mýkjandi hægðalyf og fastur tími á klósettinu eftir mat, oft í marga mánuði.', b: 'Gu 771, 802', r: ['rask_ami_tregda', 'rask_ami_askita'], vissa: 'stadfest' },
  ],
  breytt: [
    { n: 'Leti eða óþekkt', adur: 'Barnið nennir ekki á klósettið.', nu: 'Þetta gerist í svefni og erfðir ráða miklu. Skammir breyta engu nema líðan barnsins.', vissa: 'stadfest', r: ['rask_ami_erfdir', 'rask_ami_svefn'] },
    { n: 'Missir hægðir af þrjósku', adur: 'Barnið gerir þetta viljandi.', nu: 'Langoftast er hægðatregða undirliggjandi og barnið finnur ekki lekann.', vissa: 'stadfest', r: ['rask_ami_askita'] },
  ],
  spurn: [
    { q: 'Hvað kveikir á þvaglátum þegar blaðran þenst?', o: ['Viðbragð í mænunni', 'Hjartað', 'Lifrin', 'Augun'], x: 'Heilinn hemur viðbragðið þar til það hentar.', b: 'Gu 309, 310' },
    { q: 'Hvernig virkar desmópressín?', o: ['Það dregur úr þvagi á nóttunni', 'Það stækkar blöðruna', 'Það vekur barnið', 'Það herðir hægðirnar'], x: 'Það líkist hormóninu vasópressíni.', b: 'RD 438' },
    { q: 'Hvað er langoftast á bak við áskitu barna?', o: ['Hægðatregða', 'Niðurgangspest', 'Matarofnæmi', 'Of mikill svefn'], x: 'Lausar hægðir leka framhjá stíflunni.', r: ['rask_ami_askita'] },
    { q: 'Hvað gerir bjallan?', o: ['Hún vekur barnið við fyrsta dropann', 'Hún minnkar þvagið', 'Hún refsar barninu', 'Hún mælir blóðsykur'], x: 'Heilinn lærir smám saman að vakna sjálfur.', r: ['rask_ami_bjalla'] },
  ],
  visb: ['Átta ára barn vill ekki gista hjá vini sínum.', 'Það sefur svo fast að vekjaraklukkan dugar ekki.', 'Pabbi þess var eins á sama aldri.', 'Rúmið er blautt þrjá morgna í viku.'],
}
