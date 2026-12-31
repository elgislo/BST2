import type { Lykill, Roskun } from '../gerd'

const LYKILL: Lykill = [['#ffb45a', 'Vaka'], ['#ff7ad0', 'Draumsvefn (REM)'], ['#6fb7ff', 'Léttur svefn'], ['#5a5cf0', 'Djúpsvefn'], ['#ff9a3c', 'Vökuboð'], ['#8fe0ff', 'Svefnboð']]
const HORN: Roskun['bilun']['horn'] = { fra: [1, 1.2, 14], a: [0.45, 0, 0] }
export const svefnleysi: Roskun = {
  id: 'svefnleysi', n: 'Svefnleysi', flokkur: 'svefn', lina: 'Vökukerfin ná ekki að slökkva á sér', litur: '#7a8cff', leit: 'insomnia andvaka svefn melatónín órexín svefntruflanir',
  hvar: {
    h: 'Tvö kerfi toga hvort á móti öðru', x: 'Annað heldur okkur vakandi og hitt svæfir. Í svefnleysi hefur vakan yfirhöndina. Smelltu á stað.', b: '250, 251; Gu 722, 723',
    stadir: [
      { id: 'stofn', n: 'Heilastofn', p: [0.05, 6.5, -0.1], hl: 90, lif: ['heilastofn'], d: 7, m: 'Vökukerfið er í gangi', an: { h: 'Vekur allan börkinn', x: 'Dreif heilastofns sendir boð upp í börkinn. Þegar þau þagna sofnum við.', b: '250' }, med: { h: 'Þagnar ekki', x: 'Vakandi börkur sendir boð til baka og heldur kerfinu gangandi. Áhyggjur geta gert það sama.', b: 'Gu 723' } },
      { id: 'undir', n: 'Undirstúka', p: [0.05, 7, 0.2], hl: 90, lif: ['undirstuka'], d: 7, m: 'Klukka og órexín', an: { h: 'Stillir sólarhringinn', x: 'Lífsklukkan fær boð frá augunum um birtu. Frumur með órexín halda vökunni stöðugri.', b: '251; RD 509; Me 88' }, med: { h: 'Rangur tími', x: 'Ef klukkan er ekki í takti við háttatímann er fólk glaðvakandi í rúminu.', b: 'GG 476; RD 509' } },
      { id: 'kongull', n: 'Heilaköngull', p: [-0.05, 6.95, -0.25], hl: -90, sv: 'blettur', d: 7, m: 'Melatónín á kvöldin', an: { h: 'Boðar nóttina', x: 'Hann losar melatónín í myrkri og lítið í birtu.', b: '251; RD 509' }, med: { h: 'Boðið getur seinkað', x: 'Birta stýrir því hvenær melatónín losnar.', b: 'RD 509' } },
    ],
  },
  bilun: {
    sena: 'Svefnrofi', horn: HORN, lykill: LYKILL,
    heil: { h: 'Nóttin er eins og stigi', x: 'Við förum niður í djúpsvefn og upp aftur á um 90 mínútna fresti. Draumsvefn er um fjórðungur næturinnar.', b: 'Gu 721' },
    sjuk: { h: 'Stiginn brotnar', x: 'Fólk er lengi að sofna eða vaknar oft. Djúpsvefninn og draumarnir slitna í sundur.', b: 'GG 476; Gu 723' },
  },
  framvinda: {
    sena: 'Svefnrofi', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Góð nótt', h: 'Djúpsvefninn kemur fyrst', x: 'Hann er mestur í byrjun nætur. Undir morgun lengjast draumarnir.', b: 'Gu 721' },
      { n: 'Fáeinar nætur', h: 'Próf á morgun', x: 'Stutt álag eða hávaði tefur svefninn. Það líður oftast hjá á innan við þremur dögum.', b: 'GG 476' },
      { n: 'Nokkrar vikur', h: 'Álagið heldur áfram', x: 'Veikindi, sorg eða vandi í vinnu geta truflað svefn vikum saman. Það telst skammvinnt í allt að þrjá mánuði.', b: 'GG 476', r: ['riemann26'] },
      { n: 'Langvinnt', h: 'Rúmið vekur', x: 'Heilinn getur lært að tengja rúmið við vöku og áhyggjur. Þá helst vandinn þótt álagið sé farið.', b: 'GG 476' },
      { n: 'Ný venja', h: 'Takturinn lagast', x: 'Reglulegur háttatími, birta á daginn og minna koffein hjálpa klukkunni. Oft dugar að breyta venjum.', b: 'GG 476; RD 578' },
    ],
    smatt: 'Einfölduð mynd af einni nótt. Svefn er mjög misjafn milli fólks og breytist með aldri.',
  },
  einkenni: [
    { id: 'sofna', n: 'Lengi að sofna', p: [0.05, 6.6, -0.1], x: 'Hugurinn fer á flug þegar ljósin slokkna.', kedja: ['Börkurinn er vakandi.', 'Hann sendir boð aftur í heilastofninn.', 'Vökukerfið heldur sjálfu sér gangandi.'], b: 'Gu 723' },
    { id: 'dagur', n: 'Syfja á daginn', p: [0.25, 6.65, 0.85], x: 'Augnlokin þyngjast eftir hádegi.', kedja: ['Heilinn náði ekki að hvílast.', 'Svefninn var stuttur og slitinn.', 'Vökukerfin voru virk um nóttina.'], b: 'Gu 723; GG 465' },
    { id: 'einb', n: 'Léleg einbeiting', p: [0.2, 7.35, 0.75], x: 'Fleiri mistök og hærri slysahætta.', kedja: ['Hugsunin verður hægari.', 'Jafnvægið milli heilasvæða raskast.', 'Svefninn vantar.'], b: 'Gu 723; GG 476' },
    { id: 'pirr', n: 'Pirringur', p: [0.05, 6.05, 0.75], x: 'Lítið þarf til að missa þolinmæðina.', kedja: ['Tilfinningum er verr stýrt.', 'Draumsvefninn var rofinn.', 'Fólk vaknaði oft um nóttina.'], b: 'Gu 723; RD 578' },
  ],
  maeling: {
    h: 'Hvað er kannað?', x: 'Spurt er hve lengi vandinn hefur staðið og hvað gæti haldið honum við.', b: 'GG 476; RD 578',
    lidir: [
      { id: 'timi', n: 'Hve lengi?', heil: 'Ein og ein andvökunótt kemur hjá öllum.', x: 'Þegar vandinn hefur staðið í 3 mánuði telst hann langvinnur og þá er leitað að orsök.', r: ['riemann26'], s: 0.25 },
      { id: 'orsok', n: 'Annað undirliggjandi', heil: 'Ekkert sem truflar svefninn.', x: 'Verkir, mæði, þunglyndi, kvíði, áfengi og sum lyf geta haldið fólki vakandi.', b: 'GG 476; RD 578', s: 0.5 },
      { id: 'venjur', n: 'Svefnvenjur', heil: 'Svipaður háttatími alla daga.', x: 'Koffein, áfengi, skjár í rúminu og óreglulegur tími halda vandanum við.', b: 'GG 476', s: 0.75 },
      { id: 'rit', n: 'Svefnrannsókn', heil: 'Regluleg svefnhringrás.', x: 'Heilarit sýnir svefnstigin. Fæstir með svefnleysi þurfa slíka rannsókn.', b: 'Gu 724; GG 476', s: 0.75 },
    ],
  },
  kedja: ['Álag eða rangur taktur', 'Vökukerfin eru virk að nóttu', 'Svefninn slitnar', 'Þreyta og áhyggjur af svefni'],
  lyf: [{ id: 'zolpidem', skref: 'Viðtakinn', hlekkur: 1 }],
  spurn: [
    { q: 'Hve oft kemur draumsvefn (REM) yfir nóttina?', o: ['Á um 90 mínútna fresti', 'Aðeins einu sinni', 'Á fimm mínútna fresti', 'Aðeins fyrsta klukkutímann'], x: 'Loturnar lengjast þegar líður á nóttina.', b: 'Gu 721' },
    { q: 'Hvaða kerfi heldur berkinum vakandi?', o: ['Dreif heilastofns', 'Litli heili', 'Mænukylfan ein', 'Hnakkablaðið'], x: 'Þegar boðin þaðan þagna kemur svefn.', b: '250' },
    { q: 'Hvenær losnar mest af melatóníni?', o: ['Í myrkri á nóttunni', 'Í sólskini um hádegi', 'Strax eftir mat', 'Við hreyfingu'], x: 'Heilaköngullinn fær boð um birtu frá augunum.', b: '251; RD 509' },
    { q: 'Hvað einkennir lært svefnleysi?', o: ['Rúmið er orðið tengt vöku', 'Melatónín vantar alveg', 'Heilastofninn er skemmdur', 'Fólk sefur aðeins á daginn'], x: 'Vandinn getur haldið áfram þótt upphaflega álagið sé horfið.', b: 'GG 476' },
  ],
  visb: ['34 ára kennari er þreytt og gerir fleiri mistök en áður.', 'Hún dottar í sófanum en er glaðvakandi þegar hún leggst í rúmið.', 'Þetta byrjaði í erfiðri viku í vinnunni fyrir þremur mánuðum.', 'Hún er tvo tíma að sofna og vaknar oft, þótt hún sé að öðru leyti hraust.'],
}
