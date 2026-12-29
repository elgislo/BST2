import type { Heilkenni } from '../gerd'

export const hepatopulmonary: Heilkenni = {
  id: 'hepatopulmonary', n: 'Hepatopulmonary syndrome', lina: 'Skemmd lifur víkkar æðar í lungum', litur: '#6a7ad8', leit: 'hepatopulmonary syndrome hps lifur lungu súrefnisskortur skorpulifur mæði platypnea orthodeoxia lifrarígræðsla',
  skref: [
    {
      t: 'Tengslin', h: 'Lifrin hefur áhrif á lungun', x: 'Heilkennið kemur fram hjá fólki með skerta lifrarstarfsemi eða háan þrýsting í portæð, oftast skorpulifur.', b: 'Ro 610', r: ['hps_yfirlit', 'hps_fimm'], vissa: 'stadfest', sena: 'Tengslin',
      lykill: [['#a8d850', 'NO og fleiri boðefni'], ['#b08850', 'Lifur']],
      kostir: [
        { n: 'Flestir', x: 'Lítið af æðavíkkandi efnum er í lungunum.', r: ['hps_yfirlit'] },
        { n: 'Með heilkennið', x: 'Bakteríuefni úr þörmum komast í blóðið og lungun mynda meira NO. Það víkkar æðarnar þar.', r: ['hps_yfirlit'], vissa: 'liklegt' },
      ],
      hlekkir: [['#/sjukdomar/skorpulifur', 'Skorpulifur'], ['#/heilkenni/hepatorenal', 'Hepatorenal syndrome']],
      smatt: 'NO verður til í æðaveggjunum í lungunum sjálfum. Hér er leið boðanna frá lifur og þörmum einfölduð.',
    },
    {
      t: 'Loftskiptin', h: 'Of víð æð fyrir súrefnið', x: 'Rauðu blóðkornin þurfa að komast nálægt loftinu til að ná í súrefni. Í víðri æð er leiðin of löng fyrir mörg þeirra.', b: 'Ro 610', r: ['hps_yfirlit'], vissa: 'stadfest', sena: 'Haraedin',
      lykill: [['#7ac8f0', 'Súrefni'], ['#5a62b8', 'Blóð án súrefnis'], ['#d83a44', 'Blóð með súrefni']],
      kostir: [
        { n: 'Þröng æð', x: 'Háræðin er um 8 til 15 míkrómetrar. Kornin fara nær eitt í einu og öll ná í súrefni.', r: ['hps_yfirlit'] },
        { n: 'Víð æð', x: 'Mörg korn renna samhliða og hratt. Þau sem eru fjærst loftinu fara blá áfram út í líkamann.', b: 'Ro 610', r: ['hps_yfirlit'] },
      ],
      smatt: 'Stærðir eru ekki í réttum hlutföllum.',
    },
    {
      t: 'Stellingin', h: 'Verra að standa en liggja', x: 'Oftast er auðveldara að anda upprétt. Hér getur það verið öfugt. Víðustu æðarnar eru neðst í lungunum.', b: 'Ro 610', r: ['hps_yfirlit', 'hps_fimm'], vissa: 'stadfest', sena: 'Stadan',
      kostir: [
        { n: 'Standandi', x: 'Blóðið leitar niður í víðu æðarnar. Mæðin eykst (platypnea) og súrefnið í blóðinu fellur (orthodeoxia).', b: 'Ro 610', r: ['hps_fimm'] },
        { n: 'Liggjandi', x: 'Blóðið dreifist jafnar og öndunin verður léttari.', b: 'Ro 610', r: ['hps_yfirlit'] },
      ],
      smatt: 'Þetta sést aðeins hjá um fjórðungi fólks með heilkennið en bendir sterklega til þess.',
    },
    {
      t: 'Einkennin', h: 'Oft hljóðlátt í byrjun', x: 'Margir finna ekkert í fyrstu. Mæði er algengasta einkennið. Smelltu á staðina.', r: ['hps_yfirlit'], vissa: 'stadfest',
      stadir: [
        { id: 'varir', n: 'Varir', p: [-0.3, 6.4, 0.55], hl: -90, sv: 'blettur', d: 7, m: 'Blámi', med: { h: 'Varir', x: 'Varir og neglur geta orðið bláleitar þegar súrefni vantar í blóðið.', b: 'Ro 610', r: ['hps_fimm'] } },
        { id: 'lungu', n: 'Lungu', p: [0.55, 4.1, 0.7], hl: 90, lif: ['lungu'], d: 7, m: 'Mæði', med: { h: 'Lungu', x: 'Mæði kemur fyrst við áreynslu og síðar í hvíld.', r: ['hps_yfirlit'] } },
        { id: 'lifur', n: 'Lifur', p: [-0.35, 2.7, 0.65], hl: -90, lif: ['lifur'], d: 7, m: 'Upphafið', med: { h: 'Lifur', x: 'Heilkennið getur komið fram þótt lifrin sé aðeins lítið skemmd.', r: ['hps_fimm'] } },
        { id: 'hendur', n: 'Fingur', p: [-2.88, -1.35, 0.45], hl: 90, sv: 'blettur', d: 10, m: 'Breiðir gómar', med: { h: 'Fingur', x: 'Fingurgómarnir geta breikkað og neglurnar orðið kúptar. Slíkir fingur heita kylfufingur.', r: ['hps_fimm'] } },
      ],
    },
    {
      t: 'Bólurnar', h: 'Loftbólur sýna víðu æðarnar', x: 'Saltvatn með örsmáum loftbólum er gefið í bláæð. Svo er fylgst með hjartanu í ómun.', r: ['hps_yfirlit'], vissa: 'stadfest', sena: 'Bolurnar',
      lykill: [['#e8f0ff', 'Loftbólur']],
      kostir: [
        { n: 'Flestir', x: 'Bólurnar festast í fínu æðunum í lungunum. Engar sjást í vinstra hjartanu.', r: ['hps_yfirlit'] },
        { n: 'Víðar æðar', x: 'Bólurnar komast í gegnum lungun. Þær sjást í vinstra hjartanu eftir þrjá hjartslætti eða fleiri.', r: ['hps_yfirlit'] },
      ],
      smatt: 'Gat á milli hjartahólfa getur líka hleypt bólum yfir. Ómunin er notuð til að greina þar á milli.',
    },
    {
      t: 'Súrefni', h: 'Meira súrefni hjálpar mörgum', x: 'Sé meira súrefni í loftinu nær það lengra inn í víðu æðina.', b: 'Ro 610', r: ['hps_yfirlit'], vissa: 'stadfest', sena: 'Surefnid',
      kostir: [
        { n: 'Venjulegt loft', x: 'Kornin fjærst loftinu fá lítið súrefni.', b: 'Ro 610' },
        { n: 'Með súrefni', x: 'Fleiri korn verða rauð. Æðarnar eru samt jafn víðar og áður.', b: 'Ro 610', r: ['hps_yfirlit'] },
      ],
      smatt: 'Hafi myndast bein tenging á milli slagæðar og bláæðar hjálpar súrefnið lítið.',
    },
    {
      t: 'Ígræðsla', h: 'Ný lifur lagar lungun', x: 'Lifrarígræðsla er eina þekkta lækningin. Æðarnar í lungunum þrengjast aftur smám saman. Þar sem reynslan er mikil lifa álíka margir og aðrir sem fá nýja lifur.', r: ['hps_fimm', 'hps_yfirlit'], vissa: 'stadfest', sena: 'Igraedslan',
      kostir: [
        { n: 'Fyrir', x: 'Mörg blóðkorn fara framhjá súrefninu.', b: 'Ro 610' },
        { n: 'Eftir 3 mánuði', x: 'Súrefnið í blóðinu hefur oft aukist talsvert.', r: ['hps_yfirlit'] },
        { n: 'Eftir ár', x: 'Hjá flestum er súrefnið orðið nóg. Síðustu víðu æðarnar geta þurft allt að tvö ár.', r: ['hps_yfirlit'] },
      ],
    },
    {
      t: 'Fjöldinn', h: 'Oft misst af því', x: 'Talið er að 5 til 30 af hverjum 100 fullorðnum með lifrarsjúkdóm séu með heilkennið.', r: ['hps_fimm'], vissa: 'liklegt', sena: 'Fjoldinn', horn: { fra: [1.4, 5.6, 13], a: [0.45, 0, 0] },
      kostir: [
        { n: 'Lægsta talan', x: '5 af hverjum 100.', r: ['hps_fimm'] },
        { n: 'Hæsta talan', x: '30 af hverjum 100.', r: ['hps_fimm'] },
      ],
      smatt: 'Tölurnar eru ólíkar því rannsóknir miða við ólík mörk. Mæði er líka algeng af öðrum ástæðum hjá sama hópi.',
    },
  ],
  breytt: [
    { n: 'Tengslin við lifrina', adur: 'Ætla mætti að heilkennið fylgdi helst miklum lifrarskaða.', nu: 'Það getur líka komið fram hjá fólki með lítið skemmda lifur. Í rannsókn fundust ekki tengsl við það hve alvarlegur lifrarskaðinn er.', vissa: 'liklegt', r: ['hps_fimm', 'hps_yfirlit'] },
    { n: 'Greiningin', adur: 'Heilkennið greinist oft seint eða alls ekki því mæði er algeng í lifrarsjúkdómum.', nu: 'Mælt er með að hafa það í huga ef súrefnismettun fólks með lifrarsjúkdóm er undir 96% án skýringar.', vissa: 'liklegt', r: ['hps_fimm'] },
  ],
  spurn: [
    { q: 'Hvað gerist í lungunum í hepatopulmonary syndrome?', o: ['Fínustu æðarnar víkka', 'Berkjurnar lokast', 'Lungun fyllast af slími', 'Þindin lamast'], x: 'Blóðkornin komast þá ekki öll nálægt súrefninu.', b: 'Ro 610' },
    { q: 'Hvar byrjar vandinn?', o: ['Í lifrinni', 'Í nýrunum', 'Í skjaldkirtlinum', 'Í miltanu'], x: 'Oftast er um skorpulifur að ræða.', b: 'Ro 610', r: ['hps_fimm'] },
    { q: 'Hvers vegna versnar mæðin við að standa upp?', o: ['Blóð leitar í víðu æðarnar neðst í lungunum', 'Hjartað hættir að slá', 'Loftið þynnist', 'Lifrin þrýstir á hálsinn'], x: 'Þá fer meira blóð framhjá súrefninu.', b: 'Ro 610', r: ['hps_fimm'] },
    { q: 'Hvaða boðefni á stóran þátt í að víkka æðarnar?', o: ['NO', 'Insúlín', 'Melanín', 'Kalsítónín'], x: 'Meira NO mælist í útöndunarlofti hjá fólki með heilkennið.', r: ['hps_yfirlit'] },
    { q: 'Hvað sýnir ómun með loftbólum?', o: ['Hvort bólur komast í gegnum lungun', 'Hve stór lifrin er', 'Hve hratt þvag myndast', 'Hvort beinin eru sterk'], x: 'Bólur í vinstra hjarta eftir nokkra slætti benda til víðra æða.', r: ['hps_yfirlit'] },
    { q: 'Hvað er eina þekkta lækningin?', o: ['Lifrarígræðsla', 'Sýklalyf', 'Gerviliður', 'Blóðtaka'], x: 'Æðarnar þrengjast aftur á mánuðum.', r: ['hps_fimm'] },
  ],
}
