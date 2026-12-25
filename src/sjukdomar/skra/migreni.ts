import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#e0b85a', 'Grein þrenndartaugar'], ['#ff5fae', 'CGRP'], ['#ffe27a', 'Verkjaboð'], ['#d86a62', 'Æð í heilahimnu'], ['#ff9a4a', 'Bylgja um börkinn'], ['#c98fa2', 'Heilabörkur']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [1, 0.8, 14], a: [0.45, 0, 0] }
export const migreni: Sjukdomur = {
  id: 'migreni', n: 'Mígreni', flokkur: 'heili', lina: 'Ofurnæm verkjataug í heilahimnu', litur: '#ff5fae', leit: 'migraine höfuðverkur ára cgrp þrenndartaug',
  hvar: {
    h: 'Meira en höfuðverkur', x: 'Um 10 til 15% fólks fá mígreni, konur um tvöfalt oftar en karlar. Kastið nær til skynjunar, maga og skaps. Smelltu á stað.', b: 'RD 223',
    stadir: [
      { id: 'himna', n: 'Heilahimna', p: [0.45, 7.55, 0.4], hl: 90, lif: ['heili'], m: 'Verkurinn', an: { h: 'Himna með æðum og verkjataugum', x: 'Þrjár himnur umlykja heilann. Greinar þrenndartaugar liggja að æðunum þar.', b: '239, 245; RD 223' }, med: { h: 'Taugaendar verða virkir', x: 'Þeir losa CGRP og fleiri efni sem magna bólgu og verk. Verkurinn byrjar oftast öðrum megin.', b: 'RD 223, 224' } },
      { id: 'hnakki', n: 'Sjónbörkur', p: [-0.15, 6.95, -0.95], hl: -90, lif: ['heili'], m: 'Áran', an: { h: 'Hér verður sjónin til', x: 'Hnakkablaðið vinnur úr boðum frá augunum.', b: '254' }, med: { h: 'Leiftur og blindur blettur', x: 'Hæg bylgja fer um börkinn. Á eftir henni þagna frumurnar og þá sést ekki á hluta sjónsviðsins.', b: 'RD 223, 224' } },
      { id: 'magi', n: 'Magi', p: [0.38, 2.48, 0.8], hl: 80, lif: ['magi'], m: 'Ógleði', med: { h: 'Ógleði og uppköst', x: 'Ógleði getur komið á undan verknum og fylgt honum.', b: 'RD 223' } },
    ],
  },
  bilun: {
    sena: 'Heilahimnan', horn: HORN, lykill: LYKILL,
    heil: { h: 'Rólegir taugaendar', x: 'Skyntaugin liggur við æðina í heilahimnunni. CGRP bíður í blöðrum í endunum.', b: '239, 260; RD 223' },
    sjuk: { h: 'Taugin losar CGRP', x: 'CGRP og fleiri efni losna í kringum æðina og verkjaboð berast til heilans. Æðin getur víkkað en það skýrir verkinn ekki eitt og sér.', b: 'RD 223, 224' },
  },
  framvinda: {
    sena: 'Heilahimnan', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Á milli kasta', h: 'Allt með kyrrum kjörum', x: 'Fólk með mígreni er oftast einkennalaust á milli kasta.', b: 'GG 345' },
      { n: 'Fyrirboðar', h: 'Eitthvað er í aðsigi', x: 'Skapbreytingar, ógleði eða ljósfælni geta komið mörgum klukkustundum á undan verknum.', b: 'RD 223' },
      { n: 'Ára', h: 'Bylgja um heilabörkinn', x: 'Hún færist um 2 mm á mínútu. Áran kemur aðeins hjá hluta fólks.', b: 'RD 223, 224; GG 344' },
      { n: 'Verkur', h: 'Sláttur öðrum megin', x: 'Verkjakerfið er ofurnæmt svo ljós, hljóð og snerting verða óþægileg. Þetta getur staðið í klukkustundir eða daga.', b: 'RD 223, 224' },
      { n: 'Eftirköst', h: 'Kastið fjarar út', x: 'Þreyta, sljóleiki og skapbreytingar geta varað í klukkustundir eða daga.', b: 'RD 223, 224' },
    ],
    smatt: 'Ekki er vitað hvað kemur kasti af stað. Áður var talið að æðarnar væru orsökin en nú beinist athyglin að tauginni sem liggur að þeim.',
  },
  einkenni: [
    { id: 'verkur', n: 'Sláttarverkur', p: [0.45, 7.55, 0.4], x: 'Oftast öðrum megin í fyrstu.', kedja: ['Verkjaboð berast eftir þrenndartauginni.', 'CGRP og bólguefni næra bólgu í heilahimnunni.', 'Taugaendarnir þar urðu virkir.', 'Ekki er vitað með vissu hvað kveikti á þeim.'], b: 'RD 223, 224' },
    { id: 'ljos', n: 'Þolir ekki ljós og hljóð', p: [0.27, 6.78, 0.85], x: 'Það sem áður var hlutlaust verður sárt.', kedja: ['Heilinn magnar upp boð frá skynfærunum.', 'Verkjakerfið er orðið ofurnæmt.', 'Stöðug verkjaboð berast frá heilahimnunni.'], b: 'RD 224' },
    { id: 'ara', n: 'Leiftur eða sikksakk', p: [-0.27, 6.78, 0.85], x: 'Blindur blettur með leiftrandi jaðri færist hægt um sjónsviðið.', kedja: ['Frumur í sjónberkinum þagna, svæði fyrir svæði.', 'Bylgja fer yfir börkinn og raskar jónum.', 'Kalíum utan frumna verður mjög hátt.'], b: 'RD 223' },
    { id: 'ogledi', n: 'Ógleði', p: [0.38, 2.48, 0.8], x: 'Getur verið jafn slæm og verkurinn.', kedja: ['Einkennið tilheyrir kastinu sjálfu, ekki maganum.', 'Fyrstu einkennin virðast mest tengd dópamíni í heila.'], b: 'RD 223, 224' },
  ],
  maeling: {
    h: 'Er hægt að sjá mígreni?', x: 'Sagan er mikilvægust. Mælingar hafa helst verið gerðar í rannsóknum.', b: 'RD 223, 224',
    lidir: [
      { id: 'saga', n: 'Sagan', heil: 'Spennuhöfuðverkur fylgir öðru mynstri.', x: 'Endurtekin köst með sláttarverk, ógleði og ljósfælni, stundum með áru á undan. Skilgreind viðmið greina það frá öðrum höfuðverk.', b: 'RD 223', s: 0.75 },
      { id: 'cgrp', n: 'CGRP', heil: 'Lítið losnar á milli kasta.', x: 'CGRP losnar út í blóð frá heilahimnunni í kasti. Efni sem hindra það stöðva mörg köst.', b: 'RD 223, 224', s: 0.75 },
      { id: 'flaedi', n: 'Blóðflæði í heila', heil: 'Flæðið fylgir virkni heilans.', x: 'Í árunni minnkar flæði sums staðar og eykst annars staðar. Samspil virkni og blóðflæðis raskast.', b: 'RD 224', s: 0.5 },
    ],
  },
  kedja: ['Taugaendar í heilahimnu verða virkir', 'CGRP losnar', 'Bólga og víkkaðar æðar', 'Verkjaboð berast til heilans'],
  lyf: [{ id: 'ibufen', skref: 'Ensímið', hlekkur: 2 }, { id: 'sumatriptan', skref: 'Heilahimnan', hlekkur: 1 }],
  spurn: [
    { q: 'Hvaða boðefni losnar úr taugaendum í heilahimnu í mígrenikasti?', o: ['CGRP', 'Insúlín', 'Týroxín', 'Mýósín'], x: 'Mótefni sem binda CGRP hafa sýnt hve miklu það skiptir.', b: 'RD 223' },
    { q: 'Hvaða taug ber verkjaboðin?', o: ['Þrenndartaug', 'Flökkutaug', 'Sjóntaug', 'Settaug'], x: 'Hún flytur líka snertingu, sársauka og hita frá andlitinu.', b: '260; RD 223' },
    { q: 'Hvað er talið valda árunni?', o: ['Hæg bylgja sem fer yfir heilabörkinn', 'Tappi í æð', 'Bólga í auganu', 'Lágur blóðsykur'], x: 'Hún færist um 2 mm á mínútu og frumurnar þagna á eftir henni.', b: 'RD 223, 224' },
    { q: 'Hvaða staðhæfing um æðarnar er rétt?', o: ['Þær breytast en skýra verkinn ekki einar', 'Þær eru eina orsökin', 'Þær koma hvergi við sögu', 'Þær rofna í hverju kasti'], x: 'Breytingar á æðum eru misjafnar á milli kasta.', b: 'RD 223, 224' },
  ],
  visb: ['Kona sér leiftrandi sikksakkmynstur færast hægt yfir sjónsviðið.', 'Skömmu síðar kemur sláttarverkur öðrum megin í höfðinu.', 'Hún kastar upp og leggst í dimmt herbergi.', 'CGRP losnar frá taugaendum í heilahimnunni.'],
}
