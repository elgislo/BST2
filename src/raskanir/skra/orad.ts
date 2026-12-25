import { HORN } from '../horn'
import type { Lykill, Roskun } from '../gerd'
import { pt, stad } from '../stadir'

const LYKILL: Lykill = [['#7fe0c8', 'Asetýlkólín'], ['#ff8a5a', 'Bólguboð úr líkamanum'], ['#9a90b8', 'Þoka'], ['#ffd27a', 'Skýrleiki yfir sólarhring']]
export const orad: Roskun = {
  id: 'orad', n: 'Óráð', flokkur: 'vitund', lina: 'Líkaminn veikist og heilinn missir þráðinn á nokkrum klukkustundum', litur: '#8fb8d8', leit: 'delirium delerium rugl bráðarugl ruglástand sjúkrahús aldraðir óáttun eftir aðgerð', hjalp: 'bradagedi', tenglar: [['Alzheimer-sjúkdómur', '#/sjukdomar/alzheimer'], ['Stjarfi', '#/raskanir/stjarfi']],
  hvar: {
    h: 'Kveikjan er oftast utan heilans', x: 'Sýking, aðgerð eða lyf raskar heilanum. Þess vegna er leitað að orsökinni um allan líkamann. Smelltu á stað.', r: ['rask_ora_yfir'],
    stadir: [
      stad('framheili', 'Athyglin dettur út', { h: 'Heldur þræðinum', x: 'Asetýlkólín losnar í framheila þegar eitthvað grípur athyglina.', b: 'Me 221' }, { h: 'Nær ekki að einbeita sér', x: 'Fólk missir þráðinn í miðri setningu. Skert athygli er kjarni óráðs.', r: ['rask_ora_yfir'], vissa: 'stadfest' }),
      stad('stofn', 'Árveknin sveiflast', { h: 'Heldur okkur vakandi', x: 'Net taugafrumna í heilastofni stillir hve vakandi við erum.', b: 'Me 72' }, { h: 'Of ör eða of dauf', x: 'Sumir verða órólegir, aðrir sljóir. Það getur breyst innan sama dags.', r: ['rask_ora_yfir'], vissa: 'stadfest' }, undefined, 100),
      stad('lungu', 'Sýking getur hrundið því af stað', { h: 'Taka upp súrefni', x: 'Heilinn þolir illa að súrefni minnki.', r: ['rask_ora_yfir'] }, { h: 'Bólga og súrefnisskortur', x: 'Bólguboðefni úr blóði hafa áhrif á æðar heilans. Súrefnisskortur einn og sér getur valdið óráði.', r: ['rask_ora_yfir'], vissa: 'stadfest' }),
      stad('blodra', 'Lítið mál getur nægt', { h: 'Safnar þvagi', x: 'Gefur frá sér boð þegar hún fyllist.', b: 'Gu 309' }, { h: 'Viðkvæmur heili þolir minna', x: 'Hjá hrumu fólki getur lítil kveikja dugað. Heilbrigður heili þarf stærra áfall.', r: ['rask_ora_yfir'], vissa: 'stadfest' }),
    ],
  },
  bilun: {
    sena: 'Thokan', horn: HORN, lykill: LYKILL,
    heil: { h: 'Skýr heili', x: 'Asetýlkólín streymir um heilabörkinn og athyglin helst á einum stað.', b: 'Me 221' },
    sjuk: { h: 'Þoka á nokkrum klukkustundum', x: 'Bólga, lyf eða súrefnisskortur truflar boðin. Heilabylgjurnar hægja á sér.', r: ['rask_ora_yfir'], vissa: 'liklegt' },
  },
  framvinda: {
    sena: 'Thokan', horn: HORN, lykill: LYKILL, heiti: 'Einn sólarhringur og eftirmálin',
    stig: [
      { n: 'Fyrir', h: 'Allt skýrt', x: 'Skýrleikinn er jafn allan daginn.', r: ['rask_ora_yfir'] },
      { n: 'Órólegt óráð', h: 'Á iði og hrætt', x: 'Fólk sér hluti sem eru ekki þar og veit ekki hvar það er.', r: ['rask_ora_yfir'], vissa: 'stadfest' },
      { n: 'Hljóðlátt óráð', h: 'Sljótt og þögult', x: 'Sést síður en tengist verri horfum en órólegt óráð.', r: ['rask_ora_yfir'], vissa: 'stadfest' },
      { n: 'Þokan lyftist', h: 'Oftast á nokkrum dögum', x: 'Hjá allt að einum af hverjum fimm vara einkenni í vikur eða mánuði.', r: ['rask_ora_yfir'], vissa: 'stadfest' },
      { n: 'Eftir', h: 'Spor geta setið eftir', x: 'Óráð á spítala tengist meiri vitrænni hnignun síðar. Ekki er víst hvort það veldur henni.', r: ['rask_ora_vitglop'], vissa: 'liklegt' },
    ],
    smatt: 'Skýringarmynd. Þokan er táknræn. Nýtt rugl hjá veikri manneskju er bráðavandi og þarf skoðun strax.',
  },
  einkenni: [
    { id: 'athygli', n: 'Missir þráðinn', p: pt('framheili'), x: 'Getur ekki talið upp mánuðina aftur á bak eða fylgt samtali.', kedja: ['Athyglin helst ekki.', 'Boð asetýlkólíns í framheila raskast.'], b: 'Me 221', r: ['rask_ora_yfir'] },
    { id: 'sveifla', n: 'Kemur og fer', p: pt('stofn'), x: 'Skýr að morgni en ringluð að kvöldi. Svefninn raskast líka.', kedja: ['Árveknin sveiflast.', 'Kerfin sem halda okkur vakandi eru úr jafnvægi.'], r: ['rask_ora_yfir'] },
    { id: 'syn', n: 'Ofsjónir', p: pt('hnakki'), x: 'Sér dýr eða fólk í herberginu. Það getur verið mjög hræðandi.', kedja: ['Heilinn túlkar óskýr boð rangt.', 'Lyf sem loka á asetýlkólín geta gert þetta ein og sér.'], b: 'Me 228' },
    { id: 'orsok', n: 'Undirliggjandi veikindi', p: pt('lungu'), x: 'Hiti, verkir, þurrkur eða nýtt lyf.', kedja: ['Kveikjan raskar heilanum.', 'Fólk sem finnur til er í meiri hættu á óráði.'], r: ['rask_ora_yfir', 'rask_ora_verkir'] },
  ],
  maeling: {
    h: 'Er þetta óráð eða heilabilun?', x: 'Tíminn skiptir mestu. Óráð kemur á klukkustundum eða dögum en heilabilun hægt.', r: ['rask_ora_yfir'],
    lidir: [
      { id: 'athygli', n: 'Athygli', heil: 'Telur mánuðina aftur á bak.', x: 'Stutt athyglispróf við rúmið er fyrsta skrefið.', r: ['rask_ora_yfir'], s: 0.25 },
      { id: 'upphaf', n: 'Upphaf', heil: 'Engin breyting.', x: 'Aðstandendur eru spurðir: Er manneskjan ólík sjálfri sér síðan í gær?', r: ['rask_ora_yfir'], s: 0.25 },
      { id: 'kveikja', n: 'Kveikjan', heil: 'Ekkert að finna.', x: 'Leitað er að sýkingu, verkjum, þurrki, súrefnisskorti og lyfjum sem trufla heilann.', r: ['rask_ora_yfir', 'rask_ora_verkir'], s: 0.5 },
    ],
  },
  kedja: ['Viðkvæmur heili, til dæmis vegna aldurs', 'Kveikja: sýking, aðgerð eða lyf', 'Boðefni og orka heilans raskast', 'Athygli og árvekni bresta'],
  lyf: [],
  inngrip: [
    { id: 'forvorn', n: 'Fyrirbyggja', hlekkur: 1, an: 1, med: 0, h: 'Um 43% færri fá óráð', x: 'Mörg einföld atriði í einum pakka: hreyfing, vökvi, svefn, gleraugu og að minna fólk á stund og stað.', r: ['rask_ora_forvorn'], vissa: 'stadfest' },
    { id: 'orsok', n: 'Laga kveikjuna', hlekkur: 1, an: 1, med: 3, h: 'Orsökin fundin', x: 'Sýking er meðhöndluð, verkir linaðir og lyf sem trufla heilann endurskoðuð.', r: ['rask_ora_yfir'], vissa: 'stadfest' },
    { id: 'umhverfi', n: 'Rólegt umhverfi', hlekkur: 3, an: 2, med: 3, h: 'Kunnugleg rödd og dagsbirta', x: 'Klukka, dagsetning og fólk sem manneskjan þekkir hjálpa henni að átta sig.', r: ['rask_ora_yfir'], vissa: 'liklegt' },
  ],
  breytt: [
    { n: 'Geðrofslyf', adur: 'Geðrofslyf lækna óráð.', nu: 'Þau drógu ekki úr alvarleika óráðs í samantekt rannsókna, sem voru þó fáar og veikar.', vissa: 'liklegt', r: ['rask_ora_lyf'] },
    { n: 'Gengur yfir og búið', adur: 'Óráð er meinlaust rugl sem hverfur.', nu: 'Fólk sem fær óráð á spítala stendur verr löngu eftir útskrift. Þess vegna er áherslan á að fyrirbyggja.', vissa: 'stadfest', r: ['rask_ora_vitglop', 'rask_ora_forvorn'] },
  ],
  spurn: [
    { q: 'Hvað einkennir upphaf óráðs?', o: ['Það kemur á klukkustundum eða dögum', 'Það kemur á mörgum árum', 'Það er alltaf meðfætt', 'Það kemur aðeins á vorin'], x: 'Óráð sveiflast líka innan sólarhringsins.', r: ['rask_ora_yfir'] },
    { q: 'Hvað raskast alltaf í óráði?', o: ['Athygli', 'Heyrn', 'Lyktarskyn', 'Bragðskyn'], x: 'Þess vegna er athygli prófuð fyrst.', r: ['rask_ora_yfir'] },
    { q: 'Hvað gerist þegar lyf loka á asetýlkólín í heila?', o: ['Þau geta valdið óráði', 'Athyglin skerpist', 'Ekkert breytist', 'Vöðvar stækka'], x: 'Atrópíneitrun veldur ofskynjunum og óráði.', b: 'Me 228' },
    { q: 'Hvað fyrirbyggir óráð á spítala samkvæmt rannsóknum?', o: ['Mörg einföld atriði í einum pakka', 'Svefnlyf á hverju kvöldi', 'Geðrofslyf', 'Að halda fólki í rúminu'], x: 'Slíkur pakki fækkaði tilfellum um 43%.', r: ['rask_ora_forvorn'] },
  ],
  visb: ['Áttræð manneskja fór í mjaðmaaðgerð í gær.', 'Um kvöldið missir hún þráðinn í miðri setningu.', 'Hún sér ketti á veggnum og veit ekki hvar hún er.', 'Morguninn eftir er hún næstum skýr en þokan kemur aftur um kvöldið.'],
}
