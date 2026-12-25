import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#ffdf8a', 'Ljós'], ['#4fb0c4', 'Heil prótein'], ['#d8a04a', 'Prótein í klumpum']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [0.6, 0.6, 14], a: [0.4, 0, 0] }
export const skyaauga: Sjukdomur = {
  id: 'skyaauga', n: 'Ský á auga', flokkur: 'heili', lina: 'Próteinin í augasteininum klumpast', litur: '#e8d49a', leit: 'cataract drer augasteinn sjón blinda gerviaugasteinn katarakt',
  hvar: {
    h: 'Í augasteininum', x: 'Hann situr rétt fyrir aftan ljósopið og stillir fókusinn. Smelltu á stað.', b: '289, 291',
    stadir: [
      { id: 'auga', n: 'Augu', p: [0.25, 6.65, 0.85], hl: 90, lif: ['augu'], d: 7, m: 'Ljósið dreifist', an: { h: 'Tær augasteinn', x: 'Ljósið fer beint í gegn og safnast í skarpan punkt á sjónhimnunni.', b: '289' }, med: { h: 'Móða í augasteininum', x: 'Ljósið dreifist eða stöðvast á leiðinni svo myndin verður óskýr.', b: '291; Gu 604' } },
      { id: 'heili', n: 'Sjónbörkur', p: [0.05, 7.15, -0.7], hl: -90, lif: ['heili'], d: 9, m: 'Dauf mynd berst', med: { h: 'Heilinn er heill', x: 'Sjóntaugin og heilinn virka. Þau fá bara lélega mynd til að vinna úr.', b: '291' } },
    ],
  },
  bilun: {
    sena: 'Linsan', horn: HORN, lykill: LYKILL,
    heil: { h: 'Próteinin liggja þétt og jafnt', x: 'Þá sleppur ljósið í gegn. Þræðirnir í augasteininum hafa hvorki kjarna né önnur frumulíffæri sem myndu dreifa því.', r: ['sky_mor'] },
    sjuk: { h: 'Próteinin hlaupa í kekki', x: 'Kekkirnir eru nógu stórir til að dreifa ljósi. Sjáðu muninn á myndinni sem augað fær.', b: 'Gu 604', r: ['sky_mor'] },
  },
  framvinda: {
    sena: 'Linsan', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Prótein sem endast ævina', x: 'Augasteinninn vex alla ævi. Elstu þræðirnir eru innst og próteinin þar endurnýjast ekki.', r: ['sky_mic', 'sky_mor'] },
      { n: 'Skemmdir safnast upp', h: 'Oxun og útfjólublátt ljós', x: 'Próteinin aflagast hægt og rólega. Um miðjan aldur ná varnarefni gegn oxun verr inn í kjarnann.', r: ['sky_mic', 'sky_mor'] },
      { n: 'Klumpar', h: 'Fylgiprótein hafa ekki undan', x: 'Sum prótein í augasteininum grípa þau sem aflagast. Þegar þau klárast loða hin saman.', b: 'Gu 604', r: ['sky_mor'] },
      { n: 'Ský', h: 'Birta fer að trufla', x: 'Ljós frá sól og bílljósum dreifist um allt augað. Litirnir verða gulari.', r: ['sky_mic'] },
      { n: 'Þétt ský', h: 'Lítið ljós kemst í gegn', x: 'Augasteinninn getur orðið brúnn í miðjunni og sjónin skerðist mikið.', b: 'Gu 604', r: ['sky_mic'] },
    ],
    smatt: 'Líkurnar aukast með aldri, reykingum, sykursýki, langvarandi notkun barkstera, augnáverkum og mikilli útfjólublárri geislun.',
  },
  einkenni: [
    { id: 'moda', n: 'Þokusýn', p: [0.25, 6.65, 0.85], x: 'Eins og að horfa gegnum móðu á rúðu. Gleraugu laga það ekki.', kedja: ['Myndin á sjónhimnunni er óskýr.', 'Ljósið dreifist í augasteininum.', 'Próteinin hafa klumpast.'], b: '291; Gu 604' },
    { id: 'birta', n: 'Blinda af birtu', p: [0.25, 6.65, 0.85], x: 'Sólin og bílljós í myrkri verða óþægileg.', kedja: ['Ljós lendir út um alla sjónhimnu.', 'Kekkirnir í augasteininum dreifa því.', 'Próteinin hafa klumpast.'], r: ['sky_mic'] },
    { id: 'litir', n: 'Daufir og gulir litir', p: [0.4, 7.2, 0.4], x: 'Breytingin er svo hæg að margir taka ekki eftir henni.', kedja: ['Blátt ljós kemst verr í gegn.', 'Augasteinninn gulnar og verður brúnn.', 'Litarefni safnast upp í próteinunum.'], r: ['sky_mic'] },
  ],
  maeling: {
    h: 'Hvernig finnst þetta?', x: 'Skýið sést þegar lýst er inn í augað.', b: '291', r: ['sky_mic'],
    lidir: [
      { id: 'lampi', n: 'Augasteinninn', heil: 'Alveg glær.', x: 'Hvítleit, gul eða brún móða. Hún getur verið í kjarnanum, úti í jaðri eða aftast.', r: ['sky_mic'], s: 1 },
      { id: 'sjon', n: 'Sjónpróf', heil: 'Skarpar línur og góður munur á ljósu og dökku.', x: 'Stafirnir verða óskýrir og grátt á gráu rennur saman.', r: ['sky_mic'], s: 1 },
      { id: 'aldur', n: 'Ljósdreifing', heil: 'Lítil fram að fertugu.', x: 'Eykst svo hægt með aldri hjá öllum og miklu hraðar hjá þeim sem fá ský.', r: ['sky_mic'], s: 0.4 },
    ],
  },
  kedja: ['Próteinin skemmast með árunum', 'Þau loða saman í kekki', 'Augasteinninn verður skýjaður', 'Óskýr mynd á sjónhimnunni'],
  lyf: [],
  inngrip: [
    { id: 'adgerd', n: 'Nýr augasteinn', hlekkur: 2, an: 4, med: 5, h: 'Skýið er tekið og plastlinsa sett í staðinn', x: 'Augnlæknir fjarlægir skýjaða augasteininn og setur glæra gervilinsu á sama stað. Hún brýtur ljósið í stað þess gamla og sjónin kemur oftast aftur.', b: 'Gu 604; Gr 948; 291' },
  ],
  spurn: [
    { q: 'Hvað gerist í augasteininum þegar ský myndast?', o: ['Prótein klumpast og dreifa ljósi', 'Himna vex yfir ljósopið', 'Æðar vaxa inn í hann', 'Hann fyllist af augnvökva'], x: 'Klumparnir eru nógu stórir til að trufla ljósið.', b: 'Gu 604', r: ['sky_mor'] },
    { q: 'Af hverju safnast skemmdir upp í miðju augasteinsins?', o: ['Próteinunum þar er aldrei skipt út', 'Þar er mest blóðflæði', 'Þar eru flestar taugar', 'Þar er mest af bakteríum'], x: 'Frumurnar þar hafa misst þau frumulíffæri sem þarf til að búa til ný.', r: ['sky_mor'] },
    { q: 'Af hverju virka gleraugu illa við skýi?', o: ['Þau breyta brennipunkti en stöðva ekki ljósdreifingu', 'Þau hita augasteininn', 'Þau stækka skýið', 'Þau loka ljósopinu'], x: 'Vandinn er móða í augasteininum, ekki rangur fókus.', b: 'Gu 604' },
    { q: 'Hvað kemur í stað augasteinsins eftir aðgerð?', o: ['Linsa úr plasti', 'Augasteinn úr dýri', 'Ekkert, það þarf ekki', 'Ný hornhimna'], x: 'Hún situr á sama stað og sá gamli.', b: 'Gu 604; Gr 948' },
  ],
  visb: ['Bílljós á móti eru orðin óþægileg í myrkri.', 'Litirnir eru gulari en þeir voru.', 'Ný gleraugu breyta engu.', 'Augasteinninn er mjólkurlitaður þegar lýst er á hann.'],
}
