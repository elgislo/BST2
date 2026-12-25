import type { Heilkenni } from '../gerd'

export const reye: Heilkenni = {
  id: 'reye', n: 'Reye', lina: 'Lifur og heili barna eftir veirusýkingu', litur: '#e8cc6a', leit: 'reye heilkenni aspirín magnýl börn flensa lifur ammóníak hvatberi salisýlat',
  skref: [
    {
      t: 'Hvatberinn', h: 'Orkuver frumunnar bilar', x: 'Í Reye hætta hvatberar að vinna rétt, mest í lifrinni. Þá getur fruman ekki brennt fitu.', b: 'Ro 604, 625; Go 557', vissa: 'liklegt', sena: 'Hvatberi',
      lykill: [['#e8cc6a', 'Fitusýrur'], ['#ffe070', 'Orka (ATP)']],
      kostir: [
        { n: 'Virkur hvatberi', x: 'Fitusýrur fara inn í hvatberann og verða að orku.', b: 'Go 557' },
        { n: 'Í Reye', x: 'Fitusýrurnar komast ekki inn. Þær hlaðast upp og orkan minnkar.', b: 'Go 557; Ro 625' },
      ],
      smatt: 'Ekki er að fullu vitað hvað gerist í hvatberanum.',
    },
    {
      t: 'Kveikjan', h: 'Veira og oft aspirín', x: 'Reye kemur á eftir veirusýkingu, til dæmis flensu eða hlaupabólu. Það er nær alltaf hjá börnum.', b: 'Ro 625; GG 975; RD 349', r: ['reye_tilfelli', 'reye_saga'], vissa: 'stadfest', sena: 'Kveikjan',
      kostir: [
        { n: 'Veirusýking', x: 'Barnið fær fyrst sýkingu, til dæmis flensu. Reye kemur í kjölfarið.', b: 'Ro 625' },
        { n: 'Aspirín', x: 'Aspirín í veirusýkingu eykur hættuna. Þess vegna á ekki að gefa það börnum og unglingum með hita.', b: 'GG 975; RD 349', r: ['reye_saga'] },
        { n: 'Án aspiríns', x: 'Örfáum tilvikum er lýst þar sem ekkert aspirín var gefið, til dæmis eftir flensu.', r: ['reye_tilfelli'] },
      ],
      smatt: 'Asetýlsalisýlsýra er annað nafn á aspiríni. Skyld efni leynast í sumum magalyfjum. Spurðu í apóteki hvað hentar barni með hita.',
    },
    {
      t: 'Lifrin', h: 'Lifrin fyllist af fitudropum', x: 'Fitan sest í lifrarfrumurnar sem örsmáir dropar og lifrin hættir að ráða við verk sín.', b: 'Ro 625, 626; Go 557; GG 975', r: ['reye_tilfelli'], vissa: 'stadfest', sena: 'Lifrin',
      lykill: [['#e8cc6a', 'Fita'], ['#6ad08a', 'Ammóníak']],
      kostir: [
        { n: 'Lifrarfrumur', x: 'Þær hreinsa blóðið og breyta ammóníaki í þvagefni.', b: 'Gu 839' },
        { n: 'Fitudropar', x: 'Margir litlir dropar fylla frumurnar. Bólga sést ekki.', b: 'Ro 625, 626' },
        { n: 'Ammóníak', x: 'Lifrin nær ekki að eyða ammóníakinu. Það safnast fyrir í blóðinu.', b: 'Ro 625; Gu 839' },
      ],
    },
    {
      t: 'Heilinn', h: 'Heilinn bólgnar', x: 'Hættulegast er það sem gerist í heilanum.', b: 'Ro 625, 626; GG 975', r: ['reye_tilfelli'], vissa: 'stadfest', sena: 'Heilinn',
      lykill: [['#6ad08a', 'Ammóníak']],
      kostir: [
        { n: 'Ammóníak', x: 'Ammóníak er eitrað fyrir heilann. Það berst þangað með blóðinu.', b: 'Gu 835' },
        { n: 'Bjúgur', x: 'Stjörnufrumur þenjast út og heilinn bólgnar. Þrýstingurinn í höfðinu eykst.', b: 'Ro 626' },
      ],
      smatt: 'Bólgan er ýkt á myndinni.',
    },
    {
      t: 'Ferillinn', h: 'Frá uppköstum að dái', x: 'Barnið versnar stig af stigi. Hjá flestum stöðvast þetta áður en kemur að dái. Dragðu sleðann.', b: 'Ro 625', r: ['reye_tilfelli'], vissa: 'stadfest', sena: 'Ferillinn', sledi: 'Stig',
      kostir: [
        { n: 'Uppköst', x: 'Mikil og endurtekin uppköst eru oft fyrsta merkið.', b: 'Ro 625', r: ['reye_tilfelli'] },
        { n: 'Sljóleiki', x: 'Barnið verður óvenju syfjað og erfitt að vekja.', r: ['reye_tilfelli'] },
        { n: 'Óráð', x: 'Það verður ruglað, órólegt og stundum æst.', r: ['reye_tilfelli'] },
        { n: 'Dá', x: 'Um fjórðungur fer í dá. Flest ná sér en sum fá varanlegan heilaskaða.', b: 'Ro 625' },
      ],
      smatt: 'Barn sem kastar mikið upp og verður sljótt eftir veirusýkingu þarf að fara strax á bráðamóttöku. Þar er stutt við lifur og heila á meðan líkaminn jafnar sig. Ljósin í heilanum sýna aðeins hugmyndina.',
    },
    {
      t: 'Sagan', h: 'Næstum horfið', x: 'Læknar fóru að vara við aspiríni handa börnum um 1980. Eftir það fækkaði tilvikum mjög. Tölurnar eru frá Bandaríkjunum.', b: 'GG 975; RD 349', r: ['reye_saga', 'reye_tilfelli'], vissa: 'stadfest', sena: 'Sagan',
      kostir: [
        { n: '1980', x: 'Þá voru 555 tilvik skráð. Hver punktur er eitt barn.', r: ['reye_saga'] },
        { n: '1987 til 1993', x: 'Mest 36 tilvik voru skráð á ári í öllu landinu.', r: ['reye_saga'] },
        { n: '1994 til 1997', x: 'Þá voru þau orðin færri en tvö á ári.', r: ['reye_saga'] },
      ],
      smatt: 'Um 31 af hverjum 100 sem voru skráð í Bandaríkjunum 1980 til 1997 létust.',
    },
  ],
  breytt: [
    { n: 'Aspirín er orsökin', adur: 'Aspirín veldur Reye.', nu: 'Sterk tengsl hafa fundist í mörgum rannsóknum. Sumir fræðimenn telja samt ósannað að aspirín sé sjálf orsökin.', vissa: 'liklegt', b: 'GG 975; Go 557', r: ['reye_saga', 'reye_tilfelli'] },
    { n: 'Barnaaspirín', adur: 'Aspirín var auglýst sem milt lyf handa börnum.', nu: 'Nú er varað við því handa börnum og unglingum með veirusýkingu. Minnst þrettán lönd hafa gefið út viðvörun.', vissa: 'stadfest', b: 'GG 975', r: ['reye_saga'] },
  ],
  spurn: [
    { q: 'Hvaða lyf tengist Reye?', o: ['Aspirín', 'Parasetamól', 'Penisillín', 'Insúlín'], x: 'Þess vegna er það ekki gefið börnum með veirusýkingu.', b: 'GG 975; RD 349' },
    { q: 'Hvað kemur á undan Reye?', o: ['Veirusýking', 'Beinbrot', 'Bólusetning við stífkrampa', 'Ofnæmiskast'], x: 'Til dæmis flensa eða hlaupabóla.', b: 'Ro 625', r: ['reye_saga'] },
    { q: 'Hvaða hluti frumunnar bilar?', o: ['Hvatberinn', 'Kjarninn', 'Frumuveggurinn', 'Golgi-kerfið'], x: 'Þá brennur fitan ekki.', b: 'Ro 604, 625' },
    { q: 'Hvað safnast fyrir í lifrarfrumunum?', o: ['Litlir fitudropar', 'Kalk', 'Járn', 'Örvefur'], x: 'Bólga sést ekki.', b: 'Ro 625, 626' },
    { q: 'Hvaða efni hækkar í blóði og berst í heilann?', o: ['Ammóníak', 'Súrefni', 'Hemóglóbín', 'D-vítamín'], x: 'Lifrin nær ekki lengur að breyta því í þvagefni.', b: 'Ro 625; Gu 839' },
    { q: 'Hvers vegna er Reye svona sjaldgæft núna?', o: ['Börn fá ekki lengur aspirín við hita', 'Veirur eru horfnar', 'Öll börn eru bólusett við Reye', 'Lifur barna hefur breyst'], x: 'Tilvikum fækkaði mjög eftir viðvaranir um 1980.', b: 'RD 349; GG 975' },
  ],
}
