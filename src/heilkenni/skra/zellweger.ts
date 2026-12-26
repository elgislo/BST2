import type { Heilkenni } from '../gerd'

export const zellweger: Heilkenni = {
  id: 'zellweger', n: 'Zellweger', lina: 'Peroxíðkornin í frumunum virka ekki', litur: '#6a9ad8', leit: 'zellweger syndrome spectrum peroxisome peroxíðkorn PEX1 VLCFA fitusýrur plasmalogen cholic acid refsum NALD cerebro-hepato-renal',
  skref: [
    {
      t: 'Kornið', h: 'Ensímin komast ekki inn', x: 'Peroxíðkorn eru örsmáar blöðrur í frumum. Þau brjóta niður fitusýrur og eiturefni með ensímum sem eru sótt út í umfrymið. Í Zellweger er innflutningurinn bilaður.', b: 'Al 498', r: ['zel_yfirlit'], vissa: 'stadfest', sena: 'Kornid',
      lykill: [['#6a9ad8', 'Peroxíðkorn'], ['#f0a848', 'Ensím']],
      kostir: [
        { n: 'Flestir', x: 'Mörg ensímanna bera stutt merki, aðeins þrjár amínósýrur. Viðtaki þekkir það og fylgir þeim inn.', b: 'Al 498' },
        { n: 'Zellweger', x: 'Ensímin komast ekki inn og geta því ekki unnið verk sitt.', b: 'Al 498' },
      ],
    },
    {
      t: 'Fitan', h: 'Of langar keðjur safnast upp', x: 'Mjög langar fitusýrur eru styttar í peroxíðkornum. Þegar það bregst safnast þær í vefi og skaða heila, taugar og nýrnahettur.', r: ['zel_yfirlit'], vissa: 'stadfest', sena: 'Fitan',
      lykill: [['#e8c860', 'Fitusýra'], ['#f0a848', 'Ensím'], ['#6a9ad8', 'Peroxíðkorn']],
      kostir: [
        { n: 'Kornin vinna', x: 'Keðjan er klippt aftur og aftur og verður sífellt styttri.', r: ['zel_yfirlit'] },
        { n: 'Kornin vinna ekki', x: 'Keðjur með 22 kolefni eða fleiri hlaðast upp.', r: ['zel_yfirlit'] },
      ],
      smatt: 'Hver kúla í keðjunni stendur fyrir eitt kolefni.',
    },
    {
      t: 'Mýlið', h: 'Efni í einangrun tauganna vantar', x: 'Peroxíðkornin búa líka til fituefni sem mikið er af í mýli. Þau heita plasmalogen. Skortur á þeim hægir á vexti og þroska.', b: 'Al 498', r: ['zel_yfirlit'], vissa: 'stadfest', sena: 'Mylid',
      lykill: [['#f0e4c8', 'Mýli'], ['#d8a868', 'Taugasími'], ['#70d0f8', 'Boð']],
      kostir: [
        { n: 'Þykkt mýli', x: 'Boðin berast hratt.', b: '228, 235' },
        { n: 'Lítið mýli', x: 'Í nýburum myndast mýlið oft seint og hvíta efnið í heilanum er rýrara.', r: ['zel_yfirlit'] },
      ],
      smatt: 'Munurinn er ýktur á myndinni.',
    },
    {
      t: 'Gallið', h: 'Lifrin situr uppi með hálfkláruð efni', x: 'Lifrin býr gallsýrur til úr kólesteróli. Síðasta skrefið fer fram í peroxíðkornum. Án þess safnast milliefni sem skaða lifrarfrumurnar.', r: ['zel_gall', 'zel_yfirlit'], vissa: 'stadfest', sena: 'Gallsyrur',
      lykill: [['#e0d0a0', 'Kólesteról'], ['#d86a4a', 'Milliefni'], ['#7ab850', 'Gallsýra']],
      kostir: [
        { n: 'Síðasta skrefið gengur', x: 'Fullbúnar gallsýrur segja lifrinni líka að hægja á framleiðslunni.', r: ['zel_gall'] },
        { n: 'Síðasta skrefið vantar', x: 'Engin boð berast um að hægja á. Þess vegna safnast enn meira upp.', r: ['zel_gall'] },
      ],
    },
    {
      t: 'Einkennin', h: 'Mörg líffæri í einu', x: 'Peroxíðkorn eru í öllum heilkjörnungafrumum. Þess vegna hefur bilunin áhrif víða. Smelltu á staðina.', b: 'Al 498', r: ['zel_yfirlit'], vissa: 'stadfest',
      stadir: [
        { id: 'heili', n: 'Heili', p: [-0.2, 7.3, 0.4], hl: -90, lif: ['heili'], d: 7, m: 'Krampar, slappleiki', med: { h: 'Heili', x: 'Nýburar eru mjög slappir og fá oft krampa. Fellingar í heilaberki geta myndast öðruvísi en venjulega.', r: ['zel_yfirlit'] } },
        { id: 'augu', n: 'Augu', p: [0.25, 6.85, 0.6], hl: 90, lif: ['augu'], d: 7, m: 'Sjón minnkar', med: { h: 'Augu', x: 'Ský á augasteini, gláka og hrörnun í sjónhimnu geta valdið blindu.', r: ['zel_yfirlit'] } },
        { id: 'eyru', n: 'Eyru', p: [-0.55, 6.6, 0], hl: -90, sv: 'blettur', d: 7, m: 'Heyrnarskerðing', med: { h: 'Eyru', x: 'Heyrnin er nær alltaf skert. Það kemur oftast í ljós í skimun.', r: ['zel_yfirlit'] } },
        { id: 'lifur', n: 'Lifur', p: [-0.35, 2.7, 0.65], hl: -90, lif: ['lifur'], d: 7, m: 'Stækkar og bilar', med: { h: 'Lifur', x: 'Gula, stækkuð lifur og léleg storknun blóðsins. Fita og fituleysin vítamín frásogast illa.', r: ['zel_yfirlit', 'zel_gall'] } },
        { id: 'nyrnahettur', n: 'Nýrnahettur', p: [0.5, 2.35, 0.1], hl: 90, sv: 'blettur', d: 7, m: 'Of lítið af hormónum', med: { h: 'Nýrnahettur', x: 'Þær framleiða oft of lítið. Líklega er það vangreint.', r: ['zel_yfirlit'] } },
        { id: 'nyru', n: 'Nýru', p: [0.5, 1.75, 0.1], hl: 90, lif: ['nyru'], d: 7, m: 'Steinar', med: { h: 'Nýru', x: 'Oxalat safnast upp og getur myndað nýrnasteina.', r: ['zel_yfirlit'] } },
      ],
    },
    {
      t: 'Rófið', h: 'Frá nýburum til fullorðinna', x: 'Nafnið Zellweger er notað um alvarlegasta enda rófsins. Aðrir eru með vægari mynd.', r: ['zel_yfirlit'], vissa: 'stadfest', sena: 'Hoparnir',
      kostir: [
        { n: 'Frá fæðingu', x: 'Flest börnin lifa ekki fyrsta árið.', b: 'Al 498', r: ['zel_yfirlit'] },
        { n: 'Í æsku', x: 'Þroskinn er hægari og sjón og heyrn eru skertar. Sum missa færni sem þau höfðu náð.', r: ['zel_yfirlit'] },
        { n: 'Á unglingsárum eða síðar', x: 'Áhrifin eru vægari og sumir hafa dæmigerða greind. Sumir búa sjálfstætt en aðrir þurfa umönnun allan sólarhringinn.', r: ['zel_yfirlit'] },
      ],
      smatt: 'Fjöldi korna sem lýsa er til skýringar en ekki mæling.',
    },
    {
      t: 'Genin', h: 'Þrettán gen, eitt er algengast', x: 'PEX-genin geyma uppskriftir að próteinum sem byggja kornin og flytja ensím inn. Um 60 af hverjum 100 eru með breytingu í PEX1.', r: ['zel_yfirlit'], vissa: 'stadfest', sena: 'Genin',
    },
    {
      t: 'Erfðirnar', h: 'Eitt breytt gen frá hvoru foreldri', x: 'Foreldrarnir eru arfberar. Líkurnar eru þær sömu í hverri meðgöngu.', r: ['zel_yfirlit'], vissa: 'stadfest', sena: 'Erfdir',
      kostir: [
        { n: 'Tvö heil', x: 'Barnið erfir enga breytingu.' },
        { n: 'Arfberi', x: 'Annað eintakið dugar til að kornin vinni.' },
        { n: 'Tvö breytt', x: 'Ensímin komast illa eða ekki inn í kornin.' },
      ],
    },
    {
      t: 'Meðferðin', h: 'Gallsýra sem hemur milliefnin', x: 'Engin lækning er til. Reynt er að draga úr einkennum með heyrnartækjum, augnaðgerðum, vítamínum og hormónum. Cholic acid er gallsýra sem er gefin sem lyf.', r: ['zel_yfirlit', 'zel_gall'], vissa: 'liklegt', sena: 'Medferdin',
      kostir: [
        { n: 'Án lyfs', x: 'Lifrin framleiðir milliefni án þess að nokkuð hægi á henni.', r: ['zel_gall'] },
        { n: 'Með lyfi', x: 'Lyfið gefur boðin sem vantar. Þá verður minna til af milliefnum og gallið rennur betur.', r: ['zel_gall'] },
      ],
      smatt: 'Lyfið lagar ekki peroxíðkornin sjálf. Rannsóknum ber ekki saman um hve mikið það hjálpar.',
    },
    {
      t: 'Fjöldinn', h: 'Um einn af hverjum 50.000', x: 'Talan er frá Bandaríkjunum. Í Japan er þetta um einn af hverjum 500.000.', r: ['zel_yfirlit'], vissa: 'liklegt', sena: 'Fjoldinn', horn: { fra: [1.4, 5.6, 13], a: [0.45, 0, 0] },
      smatt: 'Nákvæmari tölur fást þegar fleiri lönd skima nýbura fyrir löngum fitusýrum.',
    },
  ],
  breytt: [
    { n: 'Kornin', adur: 'Peroxíðkorn þóttu lítils virði.', nu: 'Árið 1973 sást að þau vantaði í lifur og nýru hjá fólki með Zellweger. Þá varð ljóst að við getum ekki verið án þeirra.', vissa: 'stadfest', b: 'Al 498', r: ['zel_yfirlit'] },
    { n: 'Heitin', adur: 'Zellweger, NALD og infantile Refsum voru talin þrír aðskildir hlutir.', nu: 'Þetta er eitt róf með sömu orsök en misjafnlega alvarlegt.', vissa: 'stadfest', r: ['zel_yfirlit'] },
    { n: 'DHA', adur: 'Vonir voru um að fitusýran DHA myndi hjálpa.', nu: 'Í samanburðarrannsókn sást enginn ávinningur.', vissa: 'stadfest', r: ['zel_yfirlit'] },
  ],
  spurn: [
    { q: 'Hvaða frumulíffæri virkar ekki í Zellweger?', o: ['Peroxíðkorn', 'Hvatberi', 'Kjarni', 'Ríbósóm'], x: 'Ensímin komast ekki inn í það.', b: 'Al 498' },
    { q: 'Hvaðan koma flest ensímin í peroxíðkornin?', o: ['Úr umfryminu', 'Úr kjarnanum', 'Úr öðrum frumum', 'Úr blóðinu'], x: 'Í Zellweger er innflutningurinn bilaður.', b: 'Al 498' },
    { q: 'Hvaða fitusýrur safnast upp?', o: ['Mjög langar', 'Mjög stuttar', 'Aðeins ómettaðar', 'Engar'], x: 'Peroxíðkorn stytta keðjurnar.', r: ['zel_yfirlit'] },
    { q: 'Hvers vegna skaðast lifrin?', o: ['Hálfkláruð efni úr gallsýrugerð safnast upp', 'Of lítið blóð berst til hennar', 'Veira sest að í henni', 'Hún fær of mikið járn'], x: 'Síðasta skrefið fer fram í peroxíðkornum.', r: ['zel_gall'] },
    { q: 'Hvaða gen er oftast breytt?', o: ['PEX1', 'TP53', 'CFTR', 'FBN1'], x: 'Hjá um 60 af hverjum 100.', r: ['zel_yfirlit'] },
    { q: 'Hvað gerir cholic acid?', o: ['Hemur framleiðslu milliefna í lifur', 'Lagar genið', 'Opnar hliðin á korninu', 'Styttir fitusýrur'], x: 'Hún gefur boð sem vantar.', r: ['zel_gall'] },
  ],
}
