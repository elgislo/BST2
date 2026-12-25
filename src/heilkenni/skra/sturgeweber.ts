import type { Heilkenni } from '../gerd'

export const sturgeweber: Heilkenni = {
  id: 'sturgeweber', n: 'Sturge-Weber-heilkenni', lina: 'Víðar æðar í andliti, á heila og í auga', litur: '#b8486e', leit: 'sturge weber syndrome port-wine stain gnaq gláka flog æðar andlit fæðingarblettur',
  skref: [
    {
      t: 'Bletturinn', h: 'Rauður blettur frá fæðingu', x: 'Bletturinn heitir port-wine stain á ensku. Hann er safn af víðum háræðum í húðinni. Hann dofnar ekki og getur þykknað með aldrinum.', b: 'Ro 357, 358', r: ['sws_yfirlit'], vissa: 'stadfest', sena: 'Bletturinn',
      lykill: [['#a03058', 'Port-wine stain']],
      kostir: [
        { n: 'Enni', x: 'Nái bletturinn yfir enni eða efra augnlok er heilinn með í 20 til 50 af hverjum 100 tilfellum.', r: ['sws_yfirlit'] },
        { n: 'Kinn', x: 'Sé bletturinn aðeins neðar í andlitinu er hættan lítil. Í rannsókn á 259 manns var enginn slíkur með heilkennið.', r: ['sws_andlit'] },
      ],
      smatt: 'Flestir með slíkan blett í andliti eru ekki með heilkennið. Um 10% fólks með heilkennið hafa engan blett.',
    },
    {
      t: 'Breytingin', h: 'Hún verður eftir getnað', x: 'Ein fruma í fóstrinu fær breytingu í geninu GNAQ. Aðeins afkomendur hennar bera breytinguna. Því erfist heilkennið ekki.', r: ['sws_gnaq', 'sws_nytt'], vissa: 'stadfest', sena: 'Breytingin',
      kostir: [
        { n: 'Snemma', x: 'Verði breytingin snemma ber stór hluti frumna hana. Þá geta húð, auga og heili átt í hlut.', r: ['sws_nytt'], vissa: 'liklegt' },
        { n: 'Seint', x: 'Verði hún seint nær hún til færri frumna. Þá getur bletturinn verið það eina.', r: ['sws_gnaq'], vissa: 'liklegt' },
      ],
      smatt: 'Breytingin fannst hjá 23 af 26 með heilkennið og 12 af 13 sem höfðu aðeins blett.',
    },
    {
      t: 'Rofinn', h: 'Rofi sem slekkur illa á sér', x: 'GNAQ geymir uppskrift að hluta af G-próteini. Það ber boð frá viðtaka inn í frumuna og slekkur svo á sér.', b: 'RD 33', r: ['sws_nytt'], vissa: 'stadfest', sena: 'Rofinn',
      lykill: [['#e8d870', 'Boðefni'], ['#e07a4a', 'Boð í frumunni'], ['#6a6488', 'Óvirkt prótein']],
      kostir: [
        { n: 'Flestir', x: 'Boðefni kveikir á próteininu í stutta stund.', b: 'RD 33' },
        { n: 'Með breytingu', x: 'Próteinið á erfitt með að slökkva á sér og boðin halda áfram. Talið er að æðarnar víkki þess vegna.', r: ['sws_nytt'], vissa: 'liklegt' },
      ],
    },
    {
      t: 'Heilinn', h: 'Blóðið kemst hægar burt', x: 'Of margar æðar liggja í himnunni á yfirborði heilans. Blóð rennur illa frá heilaberkinum og hann fær minna blóð.', r: ['sws_yfirlit', 'sws_nytt'], vissa: 'stadfest', sena: 'Heilinn',
      kostir: [
        { n: 'Flestir', x: 'Grannar æðar á yfirborðinu flytja blóðið greiðlega burt.', r: ['sws_yfirlit'] },
        { n: 'Sturge-Weber', x: 'Æðarnar eru víðar og blóðið staldrar við, oftast öðrum megin. Með tímanum getur kalk sest í heilabörkinn.', r: ['sws_yfirlit'] },
      ],
      smatt: 'Fjöldi og lögun æða er skýringarmynd.',
    },
    {
      t: 'Einkennin', h: 'Heili, auga og húð', x: 'Mjög misjafnt er hve mikið hver og einn finnur fyrir heilkenninu. Smelltu á staðina.', r: ['sws_yfirlit'], vissa: 'stadfest',
      stadir: [
        { id: 'heili', n: 'Heili', p: [-0.2, 7.1, 0.5], hl: -90, lif: ['heili'], d: 7, m: 'Flog', med: { h: 'Heili', x: 'Flog, höfuðverkur og köst með máttleysi öðrum megin sem ganga oft til baka.', r: ['sws_yfirlit'] } },
        { id: 'auga', n: 'Auga', p: [0.25, 6.85, 0.6], hl: 90, lif: ['augu'], d: 7, m: 'Hár þrýstingur', med: { h: 'Auga', x: 'Gláka fylgir oft ef bletturinn nær yfir bæði augnlokin. Hún getur komið strax á fyrsta ári og því er þrýstingurinn mældur reglulega.', r: ['sws_yfirlit'] } },
        { id: 'andlit', n: 'Húð', p: [-0.3, 6.4, 0.55], hl: -90, sv: 'blettur', d: 7, m: 'Blettur', med: { h: 'Húð', x: 'Bletturinn fylgir fólki alla ævi ef ekkert er gert. Húðin getur þykknað.', b: 'Ro 358', r: ['sws_yfirlit'] } },
      ],
      hlekkir: [['#/sjukdomar/glaka', 'Gláka']],
    },
    {
      t: 'Flogin', h: 'Flog byrja oft á fyrsta ári', x: 'Flog eru algeng þegar æðabreytingar eru á heila. Það munar um hvort þær eru öðrum megin eða báðum.', r: ['sws_yfirlit'], vissa: 'stadfest', sena: 'Flogin', horn: { fra: [1.4, 5.6, 13], a: [0.45, 0, 0] },
      kostir: [
        { n: 'Öðrum megin', x: 'Um 75 af hverjum 100 fá flog.', r: ['sws_yfirlit'] },
        { n: 'Báðum megin', x: 'Um 95 af hverjum 100 fá flog.', r: ['sws_yfirlit'] },
      ],
      hlekkir: [['#/sjukdomar/flogaveiki', 'Flogaveiki']],
      smatt: 'Flogalyf eru notuð til að fækka flogum.',
    },
    {
      t: 'Leysir', h: 'Ljós á víðu æðarnar', x: 'Leysigeisla er beint að blettinum. Hann hefur áhrif á víðu æðarnar og bletturinn lýsist.', r: ['sws_yfirlit'], vissa: 'stadfest', sena: 'Leysirinn',
      lykill: [['#a83048', 'Víðar æðar'], ['#ffd060', 'Leysigeisli']],
      kostir: [
        { n: 'Fyrir', x: 'Víðar æðar í húðinni gera hana rauða.', b: 'Ro 357, 358' },
        { n: 'Með leysi', x: 'Færri víðar æðar eru eftir og bletturinn dofnar.', r: ['sws_yfirlit'] },
      ],
      smatt: 'Hér er átt við blettinn í húðinni, ekki æðarnar á heilanum.',
    },
    {
      t: 'Fjöldinn', h: 'Fáir með blettinn eru með heilkennið', x: 'Um 3 af hverjum 1000 börnum fæðast með port-wine stain. Sé hann í andliti er heilinn með hjá um 6 af hverjum 100.', r: ['sws_yfirlit'], vissa: 'liklegt', sena: 'Fjoldinn',
      smatt: 'Talið er að 1 af hverjum 20.000 til 50.000 sé með heilkennið.',
    },
  ],
  breytt: [
    { n: 'Orsökin', adur: 'Enginn vissi hvers vegna heilkennið varð til.', nu: 'Árið 2013 fannst breytingin í GNAQ, bæði hjá fólki með heilkennið og fólki sem hefur aðeins blettinn.', vissa: 'stadfest', r: ['sws_gnaq'] },
    { n: 'Flokkurinn', adur: 'Heilkennið var sett í hóp með heilkennum sem valda æxlum í húð og taugakerfi.', nu: 'Nú er litið á það sem heilkenni í æðum og taugakerfi.', vissa: 'stadfest', r: ['sws_nytt'] },
  ],
  spurn: [
    { q: 'Hvað er port-wine stain?', o: ['Víðar háræðar í húðinni', 'Mar eftir högg', 'Sýking í húð', 'Of mikið litarefni'], x: 'Bletturinn er til staðar við fæðingu.', b: 'Ro 358' },
    { q: 'Hvar er bletturinn þegar hættan á áhrifum á heila er mest?', o: ['Á enni og efra augnloki', 'Á höku', 'Á hálsi', 'Á handlegg'], x: 'Heilinn er þá með í 20 til 50 af hverjum 100 tilfellum.', r: ['sws_yfirlit'] },
    { q: 'Hvers vegna erfist heilkennið ekki?', o: ['Breytingin verður eftir getnað', 'Genið er á Y-litningi', 'Það stafar af sýkingu', 'Breytingin lagast'], x: 'Aðeins hluti frumnanna ber hana.', r: ['sws_gnaq'] },
    { q: 'Hvað gerir breytta G-próteinið?', o: ['Sendir boð áfram of lengi', 'Eyðir blóðkornum', 'Lokar æðunum', 'Myndar litarefni'], x: 'Það á erfitt með að slökkva á sér.', r: ['sws_nytt'] },
    { q: 'Hvers vegna er augnþrýstingur mældur reglulega?', o: ['Gláka getur fylgt', 'Til að finna flog', 'Til að mæla blóðsykur', 'Til að velja gleraugu'], x: 'Hættan er mest ef bletturinn nær yfir bæði augnlokin.', r: ['sws_yfirlit'] },
    { q: 'Hvað gerist í æðunum á yfirborði heilans?', o: ['Blóð rennur illa frá', 'Þær hverfa', 'Blóðið storknar aldrei', 'Þær fyllast af lofti'], x: 'Heilabörkurinn undir fær þá minna blóð.', r: ['sws_yfirlit'] },
  ],
}
