import type { Lyfjagogn } from '../gerd'
import { hjarta } from '../gogn'

const LYF = '#9ad0ff'

export const omalizumab: Lyfjagogn = {
  id: 'omalizumab', n: 'Ómalízúmab', efni: 'Ómalízúmab', serheiti: ['Xolair'], flokkur: 'ondun', lina: 'Alvarlegur ofnæmisastmi og ofsakláði', litur: LYF,
  ferd: [
    { id: 'hud', n: 'Húð', h: 'Sprautað undir húðina', x: 'Lyfið er mótefni, stórt prótein sem meltingin myndi brjóta niður. Því er það gefið með sprautu á 2 til 4 vikna fresti.', b: 'GG 1054; RD 74', vegur: 'kvidur', fra: 'virkt', til: 'virkt', lif: [] },
    { ...hjarta(' Mótefnið endist lengi. Magnið í blóði helmingast á um 26 dögum.'), b: '367; RD 74' },
    { id: 'vefir', n: 'Vefirnir', h: 'Grípur IgE í blóði og vefjum', x: 'Mótefnið festist við IgE sem flýtur laust. Magn lauss IgE í blóðinu lækkar.', b: 'GG 1054', vegur: 'vefir', fra: 'virkt', til: 'virkt', lif: [] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'IgE', g: 'mark', h: 'IgE nær ekki taki á mastfrumunni', x: 'Ómalízúmab sest á stofn IgE-mótefnisins, á sama stað og viðtakinn á mastfrumum þarf að grípa. Þá getur IgE ekki fest sig á mastfrumur og ofnæmisvaki nær ekki að kveikja í þeim. Lítið losnar af histamíni og öðrum boðefnum sem herpa berkjurnar.', b: 'Ja 626; GG 1054', r: ['omabygg'], an: ['IgE situr á mastfrumum', 'Í ofnæmi myndar líkaminn IgE gegn skaðlausu efni. IgE festist á mastfrumur. Þegar efnið kemur aftur losa þær histamín og boðefni sem herpa berkjurnar.', 'RD 373; Ja 626'], smatt: [['Raunveruleg bygging af stofni IgE úr mönnum með Fab-armi ómalízúmabs.', ['omabygg']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  mark: { skra: 'omalizumab', teg: 'kyrr', mot: LYF, skali: 0.6, y: -0.3, litir: ['#e0b07a', '#7a4f22', '#f6dcbc'], n: ['IgE', [1.1, -0.9, 0.4], 60], inn: ['#ff6f8a', 'IgE'], lyf: ['Ómalízúmab', -120] },
  ahrif: [
    { id: 'lungu', n: 'Lungu', p: [-0.95, 3.9, 0.4], hl: -80, lif: ['lungu'], d: 8, m: 'Færri astmaköst', an: { h: 'Ofnæmisastmi', x: 'Í astma með ofnæmi skiptir IgE miklu. Þegar ofnæmisvaki berst í lungun losa mastfrumur boðefni og berkjurnar herpast.', b: 'RD 373' }, med: { h: 'Færri köst og minni sterar', x: 'Lyfið fækkar astmaköstum verulega og fólk þarf minna af sterum. Það er notað þegar astminn er alvarlegur þrátt fyrir aðra meðferð.', b: 'GG 1054; RD 375, 378' } },
    { id: 'hud', n: 'Húðin', p: [0.5, 4.2, 0.6], hl: 80, lif: [], m: 'Ofsakláðinn hjaðnar', med: { h: 'Langvinnur ofsakláði', x: 'Hjá sumum með langvinnan ofsakláða hverfa útbrotin á lyfinu. Það sýnir að IgE á þátt í þeim.', b: 'Ja 620' } },
    { id: 'nef', n: 'Nefið', p: [0, 7.05, 0.85], hl: 80, lif: [], m: 'Minna nefrennsli', med: { h: 'Ofnæmiskvef', x: 'Lyfið gagnast líka við ofnæmiskvefi.', b: 'GG 1054; RD 378' } },
  ],
  auka: [
    { id: 'ofnaemi', n: 'Allur líkaminn', p: [0.25, 3.8, 0.6], tala: 'Undir 0,1%', h: 'Bráðaofnæmi', x: 'Alvarlegasta aukaverkunin er bráð ofnæmisviðbrögð við lyfinu sjálfu. Þau eru sjaldgæf.', b: 'GG 1054' },
  ],
  spurn: [
    { q: 'Hvar sest ómalízúmab á IgE?', o: ['Á sama stað og viðtakinn á mastfrumum grípur', 'Á endann sem grípur ofnæmisvakann', 'Á mastfrumuna sjálfa', 'Á histamín'], x: 'Þá kemst IgE ekki á mastfrumuna.', b: 'Ja 626' },
    { q: 'Hvers vegna er ómalízúmab gefið með sprautu?', o: ['Það er prótein sem meltingin brýtur niður', 'Það er of beiskt', 'Það fer of hratt út með þvagi', 'Það virkar aðeins í húðinni'], x: 'Mótefni lifa ekki af meltinguna.', b: 'RD 74' },
    { q: 'Hvað gerist við magn lauss IgE í blóði?', o: ['Það lækkar', 'Það hækkar', 'Það breytist ekki', 'Það hverfur á einum degi'], x: 'Mótefnið bindur IgE.', b: 'GG 1054' },
  ],
}
