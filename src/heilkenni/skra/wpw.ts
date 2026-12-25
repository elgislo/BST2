import type { Heilkenni } from '../gerd'

export const wpw: Heilkenni = {
  id: 'wpw', n: 'Wolff-Parkinson-White heilkenni', lina: 'Auka leið fyrir rafboðið í hjartanu', litur: '#e0558a', leit: 'wolff parkinson white wpw accessory pathway bundle of kent delta bylgja hraðtaktur hjartsláttartruflun brennsla av hnútur pr bil',
  skref: [
    {
      t: 'Leiðin', h: 'Boðið tekur styttri leið', x: 'Rafboð hjartans byrjar í sínushnútnum. Eina venjulega leiðin niður í slegla er um AV-hnútinn.', b: 'Gu 115–118; GG 822', vissa: 'stadfest', sena: 'Brautin',
      lykill: [['#f0c050', 'Venjulegt boð'], ['#4aa0a0', 'AV-hnútur'], ['#e0558a', 'Accessory pathway']],
      kostir: [
        { n: 'Venjulega', x: 'AV-hnúturinn tefur boðið örlítið. Þá ná gáttirnar að tæma sig áður en sleglarnir dragast saman.', b: 'Gu 116–118' },
        { n: 'Í WPW', x: 'Auka vöðvaþráður tengir gátt og slegil. Hann heitir accessory pathway á ensku og tefur boðið ekki. Hluti slegilsins fer því of snemma af stað.', b: 'GG 822', r: ['wpw_yfirlit'] },
      ],
      smatt: 'Tíminn er teygður svo hægt sé að fylgja boðinu. Þráðurinn er meðfæddur og getur verið á ýmsum stöðum við lokurnar.',
    },
    {
      t: 'Línuritið', h: 'Sést á hjartalínuriti', x: 'P er boðið í gáttunum og QRS er boðið í sleglunum. Bilið á milli sýnir töfina í AV-hnútnum.', b: 'Gu 121, 123', r: ['wpw_yfirlit'], vissa: 'stadfest', sena: 'Linuritid',
      kostir: [
        { n: 'Venjulegt', x: 'Frá byrjun P að QRS líða um 0,16 sekúndur.', b: 'Gu 121, 123' },
        { n: 'WPW', x: 'Bilið er styttra en 0,12 sekúndur. QRS byrjar með aflíðandi brekku sem heitir delta-bylgja og verður breiðara.', r: ['wpw_yfirlit', 'wpw_ithrott'] },
      ],
      smatt: 'Línuritið er teiknað til skýringar. Sumir hafa þetta mynstur en finna aldrei neitt. Þá er talað um WPW-mynstur en ekki heilkenni.',
    },
    {
      t: 'Hringrásin', h: 'Boðið fer í hring', x: 'Aukaslag getur komið af stað hring. Boðið fer niður um AV-hnútinn, upp auka þráðinn og aftur niður.', b: 'GG 822', vissa: 'stadfest', sena: 'Hringrasin',
      lykill: [['#f0c050', 'Niður í slegla'], ['#e0558a', 'Upp auka þráðinn'], ['#4aa0a0', 'AV-hnútur']],
      kostir: [
        { n: 'Hraðtaktur', x: 'Hver hringur er eitt slag. Hjartað slær skyndilega mjög hratt og jafnt.', b: 'GG 822; Gu 148' },
        { n: 'Hringurinn slitnar', x: 'AV-hnúturinn er veiki hlekkurinn. Þegar hann lokast augnablik stöðvast boðið og sínushnúturinn tekur við.', b: 'GG 822, 826' },
      ],
      smatt: 'Lyf sem hægja á AV-hnútnum geta slitið þennan hring. Sama gerir skreyjutaugin þegar hún hægir á hnútnum.',
    },
    {
      t: 'Einkennin', h: 'Hjartsláttur sem kemur snöggt', x: 'Smelltu á staðina. Um helmingur þeirra sem eru með auka þráð finnur einhvern tíma fyrir einkennum.', r: ['wpw_yfirlit'], vissa: 'liklegt',
      stadir: [
        { id: 'hjarta', n: 'Hjarta', p: [0.25, 3.8, 0.7], hl: 90, lif: ['hjarta'], d: 7, m: 'Hraður sláttur', med: { h: 'Hjarta', x: 'Hjartslátturinn verður skyndilega mjög hraður og getur hætt jafn snöggt.', b: 'GG 822', r: ['wpw_yfirlit'] } },
        { id: 'hofud', n: 'Höfuð', p: [0.2, 7.0, 0.5], hl: 90, sv: 'blettur', d: 7, m: 'Svimi eða yfirlið', med: { h: 'Höfuð', x: 'Hröð köst geta valdið máttleysi og svima. Stundum líður yfir fólk.', b: 'Gu 148', r: ['wpw_yfirlit'] } },
        { id: 'lungu', n: 'Öndun', p: [-0.55, 4.1, 0.7], hl: -90, sv: 'blettur', d: 7, m: 'Mæði', med: { h: 'Öndun', x: 'Sumir finna fyrir mæði og þreytu.', r: ['wpw_yfirlit'] } },
        { id: 'kvidi', n: 'Líðan', p: [-0.3, 6.3, 0.6], hl: -90, sv: 'blettur', d: 7, m: 'Líkist kvíða', med: { h: 'Líðan', x: 'Köstin geta líkst kvíðakasti. Hjartalínurit hjálpar til við að greina á milli.', r: ['wpw_yfirlit'] } },
      ],
    },
    {
      t: 'Gáttatif', h: 'Þegar sían vantar', x: 'Í gáttatifi titra gáttirnar og senda ótal boð niður. Þá skiptir miklu hvaða leið þau fara.', b: 'Gu 152; GG 832–833', r: ['wpw_daudi'], vissa: 'stadfest', sena: 'Gattatifid',
      lykill: [['#f0a850', 'Boð í gáttum'], ['#e0558a', 'Boð um auka þráðinn']],
      kostir: [
        { n: 'Um AV-hnútinn', x: 'Hnúturinn hvílist eftir hvert boð og hleypir aðeins fáum í gegn. Slátturinn er óreglulegur en sleglarnir ráða við hann.', b: 'Gu 152' },
        { n: 'Um auka þráðinn', x: 'Þráðurinn getur hleypt miklu fleiri boðum í gegn. Sleglarnir slá svo hratt að þeir geta farið að titra og hjartað hættir að dæla.', b: 'GG 832–833', r: ['wpw_daudi', 'wpw_yfirlit'] },
      ],
      smatt: 'Skyndidauði er sjaldgæfur, um 1 af hverjum 400 á ári hjá þeim sem hafa einkenni og sjaldnar hjá öðrum. Lyf eins og digoxín og verapamíl geta aukið hraðann í þessari stöðu og eru því varasöm þar.',
    },
    {
      t: 'Brennslan', h: 'Auka leiðinni er lokað', x: 'Grannur leggur er þræddur um æð upp í hjartað. Oddurinn hitar lítinn blett þar sem þráðurinn liggur.', b: 'GG 822', r: ['wpw_saga'], vissa: 'stadfest', sena: 'Brennslan',
      lykill: [['#e0558a', 'Accessory pathway'], ['#4a5a88', 'Þræðileggur'], ['#f0c050', 'Rafboð']],
      kostir: [
        { n: 'Leitin', x: 'Rafskaut á leggnum mæla hvar boðið fer yfir í slegilinn.', b: 'GG 822', r: ['wpw_saga'] },
        { n: 'Hitinn', x: 'Hátíðnistraumur hitar vefinn og hann hættir að leiða boð.', b: 'GG 822' },
        { n: 'Eftir á', x: 'Boðið á aðeins eina leið, um AV-hnútinn. Hringrásin getur ekki lengur orðið til.', b: 'GG 822' },
      ],
      smatt: 'Á myndinni er þráðurinn vinstra megin og leggurinn fer í gegnum vegginn milli gáttanna. Staður þráðarins er ólíkur milli fólks.',
    },
    {
      t: 'Árangurinn', h: 'Tekst hjá flestum', x: 'Í rannsókn á 60 börnum með hraðtakt var skoðað hvernig brennslan gekk.', b: 'GG 822', r: ['wpw_brennsla', 'wpw_yfirlit'], vissa: 'liklegt', sena: 'Arangur',
      kostir: [
        { n: 'Tókst', x: 'Brennslan tókst hjá um 93 af hverjum 100 þegar auka þráður var orsökin.', r: ['wpw_brennsla'] },
        { n: 'Kom aftur', x: 'Hjá um 8 af hverjum 100 kom hraðtakturinn aftur og þá er hægt að reyna á ný.', r: ['wpw_brennsla'] },
      ],
      smatt: 'Þetta er lítil rannsókn. Fylgikvillar urðu hjá um 12 af hverjum 100 í öllum hópnum. Ef þráðurinn liggur þétt við AV-hnútinn getur hnúturinn skemmst.',
    },
    {
      t: 'Hve margir', h: 'Ekki svo sjaldgæft', x: 'Um 1 til 3 af hverjum 1000 eru með þetta mynstur á hjartalínuriti.', r: ['wpw_yfirlit', 'wpw_daudi'], vissa: 'liklegt', sena: 'Fjoldinn',
      smatt: 'Oftast er engin þekkt orsök. Í fáum fjölskyldum er breyting í geninu PRKAG2.',
    },
  ],
  breytt: [
    { n: 'Nafnið', adur: 'Fyrsta tilfellinu var lýst 1913 en enginn vissi hvað það þýddi.', nu: 'Árið 1930 lýstu Wolff, Parkinson og White 11 ungum manneskjum með sama línurit og hraðtakt.', vissa: 'stadfest', r: ['wpw_daudi', 'wpw_yfirlit'] },
    { n: 'Meðferðin', adur: 'Fyrst þurfti að opna brjóstholið og skera á þráðinn. Það var gert í lok sjöunda áratugarins.', nu: 'Nú er þráðurinn brenndur með legg sem fer um æð. Batatíminn er stuttur.', vissa: 'stadfest', b: 'GG 822', r: ['wpw_saga', 'wpw_daudi'] },
    { n: 'Fólk án einkenna', adur: 'Lengi var aðeins fylgst með þeim sem fundu ekkert.', nu: 'Nú er stundum mælt hve hratt þráðurinn leiðir. Þeim sem eru í mestri hættu er þá boðin brennsla.', vissa: 'liklegt', r: ['wpw_ithrott'] },
  ],
  spurn: [
    { q: 'Hvað er sérstakt við hjartað í WPW?', o: ['Auka leið er fyrir rafboð milli gáttar og slegils', 'Sínushnútinn vantar', 'Ein loka er lokuð', 'Sleglarnir eru þrír'], x: 'Boðið kemst þá fram hjá AV-hnútnum.', b: 'GG 822' },
    { q: 'Hvað er delta-bylgja?', o: ['Aflíðandi byrjun á QRS', 'Stór T-bylgja', 'Horfin P-bylgja', 'Hlé á milli slaga'], x: 'Hluti slegilsins fer of snemma af stað.', r: ['wpw_yfirlit'] },
    { q: 'Hvernig er bilið milli P og QRS í WPW?', o: ['Styttra en 0,12 sekúndur', 'Lengra en 0,3 sekúndur', 'Alltaf 0,2 sekúndur', 'Það er ekki til'], x: 'Auka þráðurinn tefur boðið ekki.', r: ['wpw_yfirlit'] },
    { q: 'Hvernig verður hraðtakturinn til?', o: ['Boðið fer í hring um AV-hnútinn og auka þráðinn', 'Sínushnúturinn slær tvöfalt', 'Lungun senda boð', 'Blóðið verður of þykkt'], x: 'Hver hringur er eitt slag.', b: 'GG 822' },
    { q: 'Hvers vegna er gáttatif hættulegra í WPW?', o: ['Auka þráðurinn getur hleypt of mörgum boðum í gegn', 'Gáttirnar stöðvast alveg', 'AV-hnúturinn vex', 'Hjartað kólnar'], x: 'Sleglarnir geta þá farið að titra.', b: 'GG 832–833', r: ['wpw_daudi'] },
    { q: 'Hvað gerir brennslan?', o: ['Eyðir auka þræðinum', 'Eyðir sínushnútnum', 'Stækkar AV-hnútinn', 'Lokar kransæð'], x: 'Þá er aðeins venjulega leiðin eftir.', b: 'GG 822' },
  ],
}
