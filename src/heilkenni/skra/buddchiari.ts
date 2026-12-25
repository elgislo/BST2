import type { Heilkenni } from '../gerd'

const FOLK = { fra: [1.4, 5.6, 13] as [number, number, number], a: [0.45, 0, 0] as [number, number, number] }

export const buddchiari: Heilkenni = {
  id: 'buddchiari', n: 'Budd-Chiari-heilkenni', lina: 'Blóðið kemst ekki út úr lifrinni', litur: '#7a6ac0', leit: 'budd chiari syndrome bcs lifur lifrarbláæð blóðtappi tips ascites holæð',
  skref: [
    {
      t: 'Frárennslið', h: 'Stífla í æðunum út', x: 'Lifrarbláæðarnar bera blóð úr lifrinni og í neðri holæð. Í heilkenninu lokast þær eða holæðin sjálf, oftast vegna blóðtappa.', b: 'Gr 331; Ro 634', vissa: 'stadfest', sena: 'Frarennslid',
      lykill: [['#6a80c8', 'Blóð á leið út'], ['#7a1c28', 'Blóðtappi'], ['#d8c070', 'Vökvi']],
      kostir: [
        { n: 'Venjulega', x: 'Blóðið safnast úr öllum lifrarblöðum og rennur upp í hjarta.', b: 'Gr 331' },
        { n: 'Með stíflu', x: 'Blóðið heldur áfram að koma inn en kemst ekki út. Lifrin bólgnar og dökknar.', b: 'Ro 634' },
      ],
      smatt: 'Yfirleitt þurfa að minnsta kosti tvær stórar lifrarbláæðar að lokast til að einkenni komi fram.',
    },
    {
      t: 'Þrýstingurinn', h: 'Frumurnar kafna', x: 'Á milli lifrarfrumnanna eru víðar háræðar. Þegar þær fyllast af kyrrstæðu blóði berst ekki nægt súrefni.', b: 'Gu 837; Ro 634', vissa: 'stadfest', sena: 'Rumin',
      lykill: [['#a86a50', 'Lifrarfrumur'], ['#b03440', 'Rauð blóðkorn'], ['#d8c070', 'Vökvi']],
      kostir: [
        { n: 'Venjulega', x: 'Blóðið rennur hjá frumunum og út í lifrarbláæð.', b: 'Gu 837' },
        { n: 'Með stíflu', x: 'Háræðarnar þenjast út og vökvi síast úr þeim. Frumurnar næst bláæðinni deyja fyrst.', b: 'Ro 634' },
      ],
    },
    {
      t: 'Einkennin', h: 'Hratt eða hægt', x: 'Tölurnar eru úr hópi 163 manna í Evrópu. Smelltu á staðina.', r: ['bcs_evropa'], vissa: 'stadfest',
      stadir: [
        { id: 'lifur', n: 'Lifur', p: [-0.35, 2.7, 0.65], hl: -90, lif: ['lifur'], d: 7, m: 'Stækkuð lifur', med: { h: 'Lifur', x: 'Lifrin var stækkuð hjá 67 af hverjum 100 og kviðverkir voru hjá 61.', r: ['bcs_evropa'] } },
        { id: 'kvidur', n: 'Kviðarhol', p: [0.2, 1, 0.6], hl: 90, sv: 'blettur', d: 7, m: 'Vökvi í kvið', med: { h: 'Kviðarhol', x: 'Vökvi safnaðist í kviðarhol hjá 83 af hverjum 100. Hann síast út úr yfirfullri lifrinni.', b: 'Ro 634', r: ['bcs_evropa'] } },
      ],
      smatt: 'Um helmingur hafði haft einkenni skemur en mánuð. Fimm af 163 höfðu engin einkenni.',
    },
    {
      t: 'Orsakirnar', h: 'Blóð sem storknar of auðveldlega', x: 'Oftast er ástæðan í blóðinu sjálfu. Margir eru með fleiri en eina ástæðu.', b: 'Ro 634', r: ['bcs_evropa'], vissa: 'stadfest', sena: 'Orsakir', horn: FOLK,
      kostir: [
        { n: 'Einhver ástæða', x: 'Hjá 84 af hverjum 100 fannst eitthvað sem eykur storknun.', r: ['bcs_evropa'] },
        { n: 'Fleiri en ein', x: 'Hjá 46 af hverjum 100 lögðust tvær eða fleiri ástæður saman.', r: ['bcs_evropa'] },
        { n: 'Beinmergurinn', x: 'Hjá 49 af hverjum 100 sem voru rannsökuð bjó mergurinn til of margar blóðfrumur.', r: ['bcs_evropa'] },
      ],
      hlekkir: [['#/heilkenni/andfosfolipid', 'Andfosfólípíðheilkenni']],
      smatt: 'Meðganga, getnaðarvarnarpillan og arfgengar breytingar á storkuþáttum geta líka átt þátt.',
    },
    {
      t: 'Rófublaðið', h: 'Blaðið með eigin útgang', x: 'Aftan á lifrinni er lítið blað sem heitir rófublað. Það hefur eigin litlar æðar beint í holæðina.', b: 'Gr 331', r: ['bcs_mynd'], vissa: 'stadfest', sena: 'Rofublad',
      lykill: [['#c88048', 'Rófublað'], ['#5a6cb0', 'Neðri holæð']],
      kostir: [
        { n: 'Venjulega', x: 'Rófublaðið er lítill hluti af lifrinni.', b: 'Gr 331' },
        { n: 'Með stíflu', x: 'Æðar þess eru oft opnar þótt hinar lokist. Það stækkar hjá 80 til 91 af hverjum 100.', r: ['bcs_mynd'] },
      ],
      smatt: 'Stækkunin sést á myndum og er ein af vísbendingunum um heilkennið.',
    },
    {
      t: 'Meðferðin', h: 'Opna leiðina út', x: 'Fyrst er reynt að stöðva storknunina. Dugi það ekki er æðin opnuð eða ný leið gerð.', r: ['bcs_evropa', 'bcs_inngrip'], vissa: 'stadfest', sena: 'Medferdin',
      lykill: [['#6a80c8', 'Blóð úr lifur'], ['#9a78c8', 'Blóð úr portæð'], ['#b8c0cc', 'Rör eða stoðnet']],
      kostir: [
        { n: 'Blóðþynning', x: 'Tappinn stækkar síður. Lyfin leysa hann ekki upp og æðin getur verið lokuð áfram.', r: ['bcs_evropa', 'bcs_inngrip'] },
        { n: 'Stoðnet', x: 'Belgur víkkar æðina og stoðnet heldur henni opinni.', r: ['bcs_inngrip'] },
        { n: 'TIPS', x: 'Fóðrað rör er lagt í gegnum lifrina. Blóð úr portæð kemst þá fram hjá stíflunni og þrýstingurinn fellur.', r: ['bcs_inngrip'] },
        { n: 'Ný lifur', x: 'Um 12 af hverjum 100 í evrópska hópnum fengu lifur úr gjafa.', r: ['bcs_evropa'] },
      ],
      hlekkir: [['#/lyf/warfarin', 'Warfarín']],
    },
    {
      t: 'Horfur', h: 'Allt önnur staða en áður', x: 'Upplýst fólk sýnir þau sem voru á lífi.', r: ['bcs_evropa'], vissa: 'liklegt', sena: 'Horfur', horn: FOLK,
      kostir: [
        { n: 'Án meðferðar', x: 'Um 90 af hverjum 100 létust innan þriggja ára.', r: ['bcs_prag'] },
        { n: 'Eftir eitt ár', x: '87 af hverjum 100 í evrópska hópnum voru á lífi.', r: ['bcs_evropa'] },
        { n: 'Eftir tvö ár', x: '82 af hverjum 100 voru á lífi.', r: ['bcs_evropa'] },
      ],
      smatt: 'Hóparnir eru frá ólíkum tímum og ekki beint sambærilegir.',
    },
    {
      t: 'Fjöldinn', h: 'Afar sjaldgæft', x: 'Um einn af hverjum 2,5 milljónum greinist á ári. Það svarar til eins á Íslandi á um sex ára fresti.', r: ['bcs_evropa'], vissa: 'liklegt', sena: 'Fjoldinn',
      smatt: 'Hver punktur stendur fyrir 2.500 manns. Reiknað er með um 400 þúsund íbúum á Íslandi. Tíðnin er misjöfn eftir löndum.',
    },
  ],
  breytt: [
    { n: 'Meðferðin', adur: 'Stórar skurðaðgerðir voru helsta leiðin til að veita blóðinu fram hjá stíflunni.', nu: 'Nú er oftast farið inn í æðarnar með mjóum slöngum og stoðnet eða TIPS sett þar.', vissa: 'stadfest', r: ['bcs_inngrip'] },
    { n: 'Ein orsök', adur: 'Auðvelt er að halda að ein ástæða nægi til að skýra blóðtappann.', nu: 'Nær helmingur er með fleiri en eina. Þess vegna er leitað áfram þótt ein finnist.', vissa: 'stadfest', r: ['bcs_evropa'] },
  ],
  spurn: [
    { q: 'Hvaða æðar lokast í heilkenninu?', o: ['Lifrarbláæðarnar', 'Kransæðarnar', 'Nýrnaslagæðarnar', 'Lungnabláæðarnar'], x: 'Stundum lokast neðri holæðin líka.', b: 'Ro 634', r: ['bcs_evropa'] },
    { q: 'Hvers vegna safnast vökvi í kviðinn?', o: ['Þrýstingurinn í lifrinni ýtir vökva út', 'Nýrun hætta að búa til þvag', 'Maginn lekur', 'Of mikið er drukkið'], x: 'Vökvinn síast úr yfirfullum háræðum lifrarinnar.', b: 'Ro 634' },
    { q: 'Hvers vegna sleppur rófublaðið oft?', o: ['Það hefur eigin æðar í holæðina', 'Það fær ekkert blóð', 'Það er utan við kviðinn', 'Það er úr beini'], x: 'Þess vegna getur það stækkað á meðan hitt bilar.', b: 'Gr 331', r: ['bcs_mynd'] },
    { q: 'Hvað gerir TIPS?', o: ['Býr til nýja leið fyrir blóðið gegnum lifrina', 'Leysir upp gallsteina', 'Fjarlægir miltað', 'Lokar portæðinni'], x: 'Rörið tengir portæð við bláæð ofan við stífluna.', r: ['bcs_inngrip'] },
    { q: 'Hvað er oftast að baki heilkenninu?', o: ['Blóð sem storknar of auðveldlega', 'Bein í kviðnum', 'Of lítið salt', 'Ofnæmi'], x: 'Slík ástæða fannst hjá 84 af hverjum 100.', r: ['bcs_evropa'] },
    { q: 'Hvaða lifrarfrumur deyja fyrst?', o: ['Þær sem eru næst bláæðinni', 'Þær sem eru næst slagæðinni', 'Þær yst á yfirborðinu', 'Allar í einu'], x: 'Þar er þrýstingurinn mestur og súrefnið minnst.', b: 'Ro 634' },
  ],
}
