import type { Heilkenni } from '../gerd'

export const hurler: Heilkenni = {
  id: 'hurler', n: 'Hurler- og Hunter-heilkenni', lina: 'Leysikornin fyllast af sykurkeðjum', litur: '#9a80c8', leit: 'hurler hunter syndrome mps mucopolysaccharidosis leysikorn ensím dermatan heparan sulfate geymsla',
  skref: [
    {
      t: 'Leysikornið', h: 'Niðurbrotið stöðvast', x: 'Leysikorn brjóta niður stórar sameindir svo hægt sé að nota þær aftur. Hér vantar eitt ensím og langar sykurkeðjur sitja eftir.', b: '47, 53; Ro 232', vissa: 'stadfest', sena: 'Leysikornid',
      lykill: [['#d89a50', 'Sykurkeðja'], ['#70b890', 'Ensím'], ['#8a70b8', 'Leysikorn']],
      kostir: [
        { n: 'Venjulega', x: 'Ensímin klippa keðjurnar í búta sem komast út.', b: '47; Ro 232' },
        { n: 'Án ensímsins', x: 'Keðjurnar safnast upp og leysikornið þenst út.', b: 'Ro 232' },
      ],
      smatt: 'Keðjurnar heita mucopolysaccharide og eru meðal annars í bandvef.',
    },
    {
      t: 'Keðjan', h: 'Tvö ensím, sama niðurstaða', x: 'Keðjan er klippt frá endanum, eitt þrep í einu. Vanti annað ensímið stöðvast allt og þess vegna eru heilkennin lík.', b: 'Ro 232', r: ['mps_hunter'], vissa: 'stadfest', sena: 'Kedjan',
      lykill: [['#c070a8', 'Iduronate sulfatase'], ['#70b890', 'Alpha-L-iduronidase'], ['#e8d060', 'Súlfat']],
      kostir: [
        { n: 'Bæði ensímin', x: 'Fyrst losnar súlfatið og svo sykran. Þá tekur næsti hlekkur við.', r: ['mps_hunter'] },
        { n: 'Hurler', x: 'Alpha-L-iduronidase vantar. Sykran á endanum losnar ekki.', b: 'Ro 232' },
        { n: 'Hunter', x: 'Iduronate sulfatase vantar. Súlfatið losnar ekki.', b: 'Ro 232', r: ['mps_hunter'] },
      ],
      smatt: 'Myndin er einfölduð. Fleiri ensím þarf til að brjóta alla keðjuna niður.',
    },
    {
      t: 'Fruman', h: 'Bólgnar frumur víða í líkamanum', x: 'Efnið safnast fyrir í mörgum frumugerðum, þar á meðal átfrumum, frumum í æðaveggjum og taugafrumum.', b: 'Ro 232', vissa: 'stadfest', sena: 'Fruman',
      lykill: [['#8a70b8', 'Leysikorn'], ['#2f6a8a', 'Kjarni']],
      kostir: [
        { n: 'Venjulega', x: 'Leysikornin eru lítil og taka lítið pláss.', b: '47' },
        { n: 'Í heilkennunum', x: 'Full leysikorn þenja frumuna út.', b: 'Ro 232' },
      ],
    },
    {
      t: 'Einkennin', h: 'Koma fram á fyrstu árunum', x: 'Börnin virðast oftast einkennalaus við fæðingu. Smelltu á staðina.', b: 'Ro 232', r: ['mps_hunter'], vissa: 'stadfest',
      stadir: [
        { id: 'augu', n: 'Augu', p: [0.25, 6.85, 0.6], hl: 90, lif: ['augu'], d: 7, m: 'Ský á hornhimnu', med: { h: 'Augu', x: 'Hornhimnan verður skýjuð í Hurler en ekki í Hunter. Það hjálpar til við að greina þau að.', b: 'Ro 232' } },
        { id: 'heili', n: 'Heili', p: [-0.2, 7.15, 0.5], hl: -90, lif: ['heili'], d: 7, m: 'Taugafrumur', med: { h: 'Heili', x: 'Þroskinn getur stöðvast og gengið til baka. Í Hunter verður heilinn fyrir áhrifum hjá að minnsta kosti tveimur af hverjum þremur.', b: 'Ro 232', r: ['mps_hunter'] } },
        { id: 'hjarta', n: 'Hjarta', p: [0.25, 3.8, 0.7], hl: 90, lif: ['hjarta'], d: 7, m: 'Þykkar lokur', med: { h: 'Hjarta', x: 'Efnið sest í hjartalokur og kransæðar.', b: 'Ro 232' } },
        { id: 'lifur', n: 'Lifur og milta', p: [-0.35, 2.7, 0.65], hl: -90, lif: ['lifur', 'milta'], d: 7, m: 'Stækka', med: { h: 'Lifur og milta', x: 'Frumurnar fyllast og líffærin stækka.', b: 'Ro 232', r: ['mps_hunter'] } },
      ],
      smatt: 'Stífir liðir og lítil hæð eru líka algeng.',
    },
    {
      t: 'Erfðirnar', h: 'Hér skilur á milli', x: 'Hurler erfist víkjandi: barnið fær breytt gen frá báðum foreldrum. Hunter er tengt X-litningi og kemur nær eingöngu fram hjá drengjum.', b: 'Ro 232', r: ['mps_hunter'], vissa: 'stadfest', sena: 'Erfdir',
      kostir: [
        { n: 'Synir', x: 'Myndin sýnir Hunter. Sonur sem fær breytta genið á ekkert annað eintak til vara.', b: 'Ro 232', r: ['mps_hunter'] },
        { n: 'Dætur', x: 'Dóttir með eitt breytt gen er arfberi og oftast einkennalaus.', r: ['mps_hunter'] },
      ],
    },
    {
      t: 'Ensímgjöf', h: 'Ensímið gefið í æð', x: 'Frumur geta tekið upp ensím úr umhverfi sínu og flutt það í leysikornin. Þess vegna er hægt að gefa það sem vantar.', r: ['mps_hunter'], vissa: 'stadfest', sena: 'Ensimgjof',
      lykill: [['#70b890', 'Ensím'], ['#8a70b8', 'Full leysikorn']],
      kostir: [
        { n: 'Í lifur', x: 'Ensímið kemst inn í frumurnar. Lifur og milta minnka.', r: ['mps_hunter'] },
        { n: 'Í heila', x: 'Þéttir æðaveggir heilans, blóð-heilaþröskuldurinn, halda ensíminu úti. Áhrif á heilann eru því lítil.', r: ['mps_hunter'] },
      ],
      smatt: 'Bein, brjósk og hjartalokur svara líka illa því þar er lítið blóðflæði. Reynt er að finna leiðir til að koma ensíminu í heilann.',
    },
    {
      t: 'Stofnfrumur', h: 'Frumur sem búa til ensímið', x: 'Stofnfrumur úr gjafa geta búið til ensímið sem vantar. Í Hurler getur það stöðvað versnun ef það er gert snemma.', r: ['mps_skipti'], vissa: 'liklegt', sena: 'Frumuskipti', horn: { fra: [1.4, 5.6, 13], a: [0.45, 0, 0] },
      kostir: [
        { n: 'Á lífi', x: '85 af hverjum 100 lifðu.', r: ['mps_skipti'] },
        { n: 'Frumurnar lifðu líka', x: 'Hjá 56 af hverjum 100 héldu gjafafrumurnar líka velli.', r: ['mps_skipti'] },
      ],
      smatt: 'Tölurnar eru um 146 börn með Hurler sem fengu frumur í Evrópu á árunum 1994 til 2004.',
    },
    {
      t: 'Fjöldinn', h: 'Hluti af stærri fjölskyldu', x: 'Heilkennin tilheyra hópi sem kallast mucopolysaccharidosis. Á Norður-Írlandi fæddist um 1 af hverjum 25.000 með eitthvert þeirra en um 1 af 65.000 í Sviss og Japan.', b: 'Ro 218, 232', r: ['mps_nirl', 'mps_sviss'], vissa: 'stadfest', sena: 'Fjoldinn',
      smatt: 'Hver punktur stendur fyrir 25 fædd börn. Myndin sýnir töluna frá Norður-Írlandi.',
    },
  ],
  breytt: [
    { n: 'Eitt eða tvö?', adur: 'Heilkennunum var lýst 1917 og 1919 og þau voru lengi talin eitt og hið sama.', nu: 'Þau stafa af skorti á hvoru sínu ensíminu og erfast á ólíkan hátt.', vissa: 'stadfest', b: 'Ro 232', r: ['mps_hunter'] },
    { n: 'Frumur sem hjálpast að', adur: 'Lengi var ekki vitað hvort hægt væri að laga frumurnar utan frá.', nu: 'Árið 1968 voru frumur úr fólki með Hurler og Hunter ræktaðar saman og þær löguðu hver aðra. Á því byggir ensímgjöfin.', vissa: 'stadfest', r: ['mps_hunter'] },
  ],
  spurn: [
    { q: 'Hvar í frumunni safnast keðjurnar fyrir?', o: ['Í leysikornum', 'Í kjarnanum', 'Í hvatberum', 'Í frumuhimnunni'], x: 'Þar eiga þær að brotna niður.', b: 'Ro 232' },
    { q: 'Hvort heilkennið er tengt X-litningi?', o: ['Hunter', 'Hurler', 'Bæði', 'Hvorugt'], x: 'Hurler erfist víkjandi.', b: 'Ro 232' },
    { q: 'Í hvoru heilkenninu verður hornhimnan skýjuð?', o: ['Hurler', 'Hunter', 'Báðum', 'Hvorugu'], x: 'Þetta hjálpar til við að greina þau að.', b: 'Ro 232' },
    { q: 'Hvers vegna eru heilkennin svona lík?', o: ['Sömu keðjurnar safnast upp', 'Sama ensímið vantar', 'Sama genið er breytt', 'Sama baktería veldur þeim'], x: 'Bæði ensímin þarf til að klippa sömu keðjuna.', b: 'Ro 232' },
    { q: 'Hvers vegna hjálpar ensímgjöf í æð heilanum lítið?', o: ['Æðaveggirnir í heilanum halda ensíminu úti', 'Heilinn notar ekki ensím', 'Ensímið breytist í sykur', 'Heilinn hefur engar æðar'], x: 'Þetta er kallað blóð-heilaþröskuldur.', r: ['mps_hunter'] },
    { q: 'Hvað gera leysikorn?', o: ['Brjóta niður sameindir', 'Búa til ATP', 'Geyma erfðaefni', 'Senda taugaboð'], x: 'Þau eru full af ensímum sem melta.', b: '47' },
  ],
}
