import type { Heilkenni } from '../gerd'

export const ehlersdanlos: Heilkenni = {
  id: 'ehlersdanlos', n: 'Ehlers-Danlos', lina: 'Kollagenið heldur ekki eins fast', litur: '#f0a884', leit: 'ehlers danlos eds heds kollagen col3a1 col5a1 liðugur ofurliðugleiki hypermobile hsd teygjanleg húð bandvefur pots',
  skref: [
    {
      t: 'Vafningurinn', h: 'Þrír þræðir vafðir í einn', x: 'Kollagen er algengasta prótein líkamans. Þrjár keðjur vefjast þétt saman eins og reipi.', b: 'Al 688, 689', vissa: 'stadfest', sena: 'Vafningur',
      lykill: [['#c87a58', 'Keðjurnar þrjár'], ['#ffd76a', 'Glýsín']],
      kostir: [
        { n: 'Heill vafningur', x: 'Þriðja hver amínósýra er glýsín, sú minnsta. Aðeins hún kemst fyrir innst í vafningnum.', b: 'Al 139', r: ['eds_frumur'] },
        { n: 'Ein villa', x: 'Stærri amínósýra lendir í sæti glýsíns. Þar bungar vafningurinn út og þráðurinn verður veikari.', b: 'Al 139', r: ['eds_gen'] },
      ],
      smatt: 'Svona villa er algeng í æðagerð Ehlers-Danlos. Aðrar gerðir verða til á annan hátt.',
    },
    {
      t: 'Kaðlarnir', h: 'Styrkurinn er í bindingunum', x: 'Vafningarnir raðast hlið við hlið í kaðla. Þeir halda uppi húð, sinum og liðböndum.', b: 'Al 688, 689', vissa: 'stadfest', sena: 'Kadlar',
      lykill: [['#c87a58', 'Kollagen'], ['#7ad8b0', 'Krosstengi']],
      kostir: [
        { n: 'Þéttur kaðall', x: 'Krosstengi binda vafningana saman. Kaðallinn gefur lítið eftir þegar togað er í hann.', b: 'Al 689; Ro 222' },
        { n: 'Krosstengin vantar', x: 'Í einni gerð vantar ensím sem undirbýr krosstengin. Vafningarnir renna þá hver frá öðrum.', b: 'Ro 222', r: ['eds_gen'] },
        { n: 'Of lítið af gerð V', x: 'Kollagen af gerð V er grunnur sem hinir vafningarnir raðast á. Í klassísku gerðinni er of lítið af því.', b: 'Ro 222', r: ['eds_gen'] },
      ],
      smatt: 'Líkaminn á um 30 gerðir af kollageni. Það ræður miklu um einkennin hvaða gerð er breytt.',
    },
    {
      t: 'Liðirnir', h: 'Liðböndin gefa of mikið eftir', x: 'Liðbönd stoppa hreyfingu áður en liðurinn fer of langt.', b: '162, 172; Ro 222', vissa: 'stadfest', sena: 'Lidurinn',
      kostir: [
        { n: 'Stíf liðbönd', x: 'Þau strekkjast og stoppa hreyfinguna.', b: '162, 172' },
        { n: 'Slök liðbönd', x: 'Liðurinn fer lengra en hjá öðrum. Sum geta til dæmis lagt þumalinn aftur að framhandlegg.', b: 'Ro 222' },
        { n: 'Úr liði', x: 'Beinið rennur stundum úr sæti sínu, að hluta eða alveg.', b: 'Ro 222', r: ['eds_gen'] },
      ],
      smatt: 'Um 10 af hverjum 100 eru mjög liðug og flest þeirra eru ekki með heilkenni. Tölurnar eru frá Bretlandi.',
    },
    {
      t: 'Húðin', h: 'Mjúk, teygjanleg og viðkvæm', x: 'Leðurhúðin er að mestu úr kollageni. Áhrifin sjást best í klassísku gerðinni.', b: 'Ro 222; Al 688', r: ['eds_gen'], vissa: 'stadfest', sena: 'Hudin',
      kostir: [
        { n: 'Þétt húð', x: 'Húðin lyftist lítið og sprettur strax til baka.', b: 'Al 688' },
        { n: 'Teygist langt', x: 'Húðin lyftist hátt en leggst svo aftur á sinn stað.', b: 'Ro 222' },
        { n: 'Eftir sár', x: 'Lítið högg getur opnað stórt sár. Það grær hægt og örið verður breitt og þunnt.', b: 'Ro 222', r: ['eds_gen'] },
      ],
      smatt: 'Skurðaðgerðir eru erfiðari en hjá öðrum því vefurinn heldur illa.',
    },
    {
      t: 'Æðarnar', h: 'Ein sjaldgæf gerð er hættuleg', x: 'Kollagen af gerð III styrkir veggi æða, ristils og legs. Í æðagerðinni er genið COL3A1 breytt.', b: 'Ro 222', r: ['eds_gen', 'eds_aed'], vissa: 'stadfest', sena: 'Aedin',
      kostir: [
        { n: 'Sterkur veggur', x: 'Kollagenhringirnir halda við þegar blóðið þrýstir á.', b: 'Ro 222', r: ['eds_aed'] },
        { n: 'Æðagerðin', x: 'Veggurinn er þunnur. Slagæð getur bungað út, flysjast eða rofnað, oft án þess að nokkuð hafi sést áður.', b: 'Ro 222', r: ['eds_gen', 'eds_aed'] },
      ],
      smatt: 'Um 5 af hverjum 100 með Ehlers-Danlos eru með þessa gerð. Erfðapróf staðfestir hana. Skyndilegur, mikill verkur í brjósti eða kvið er ástæða til að hringja strax í 112.',
    },
    {
      t: 'Genið sem vantar', h: 'Algengasta gerðin er óleyst', x: 'Gerðirnar eru 13 og 19 gen eru þekkt. Samt vantar genið fyrir þá gerð sem flest eru með.', r: ['eds_frumur', 'eds_pots'], vissa: 'stadfest', sena: 'Gerdirnar',
      kostir: [
        { n: 'Tólf þekktar', x: 'Hér finnst breytt gen í flestum tilvikum. Sumar gerðirnar erfast ríkjandi og aðrar víkjandi.', b: 'Ro 222', r: ['eds_gen'] },
        { n: 'Ofurliðuga gerðin', x: 'Hún virðist ganga í ættir en ekkert gen hefur verið staðfest. Ekkert blóðsýni sýnir hana. Læknir metur liði, húð og ættarsögu.', r: ['eds_frumur', 'eds_pots'] },
      ],
      smatt: 'Líklega eru orsakirnar fleiri en ein. Stærð kúlnanna sýnir gróflega hve algengar gerðirnar eru.',
    },
    {
      t: 'Hvar', h: 'Meira en liðir og húð', x: 'Hér er ofurliðuga gerðin. Hún er mjög misjöfn milli fólks. Smelltu á stað.', r: ['eds_pots', 'eds_fjoldi'], vissa: 'liklegt',
      stadir: [
        { id: 'heili', n: 'Heili', p: [0.25, 7.35, 0.5], hl: 90, lif: ['heili'], d: 7, m: 'Verkir og þreyta', med: { h: 'Verkir og þreyta', x: 'Langvinnir verkir og mikil þreyta eru algeng. Í einni rannsókn voru unglingar næmari fyrir þrýstingi á mörgum stöðum. Það bendir til að verkjakerfið sjálft sé næmara.', r: ['eds_verkur', 'eds_pots'] } },
        { id: 'hjarta', n: 'Hjarta', p: [0.25, 3.8, 0.7], hl: 90, lif: ['hjarta'], d: 7, m: 'Hjartsláttur', med: { h: 'Hjartsláttur', x: 'Sum fá svima og hraðan hjartslátt þegar þau standa upp. Það heitir POTS. Hjartað sjálft er oftast heilt.', r: ['eds_pots'] } },
        { id: 'magi', n: 'Magi', p: [0.45, 2.5, 0.7], hl: 90, lif: ['magi'], d: 7, m: 'Melting', med: { h: 'Melting', x: 'Kviðverkir og bakflæði eru algeng.', r: ['eds_pots'] } },
        { id: 'oxl', n: 'Öxl', p: [-1.15, 4.75, 0.1], hl: -90, sv: 'blettur', d: 7, m: 'Liðirnir', med: { h: 'Liðirnir', x: 'Liðir verða óstöðugir og fara stundum úr skorðum. Sjúkraþjálfun og æfingar eru hluti af meðferðinni.', r: ['eds_pots'] } },
      ],
    },
    {
      t: 'Hjálpin', h: 'Lyf í æðagerðinni', x: 'Celiprolol er beta-blokki. Hann mýkir höggið frá hverjum hjartslætti á veikan æðavegginn.', r: ['eds_safn', 'eds_aed', 'eds_pots'], vissa: 'liklegt', sena: 'Lyfid',
      kostir: [
        { n: 'Fyrsta rannsóknin', x: 'Á hverju ári fengu um 12 af hverjum 100 alvarlegt æðaáfall án lyfsins en um 5 með því.', r: ['eds_aed'] },
        { n: 'Tólf ár á Ítalíu', x: 'Hér fengu allir lyfið. Samt fengu 8 til 9 af hverjum 100 einkenni frá æðum á hverju ári. Lyfið minnkar hættuna en eyðir henni ekki.', r: ['eds_aed', 'eds_celi'] },
      ],
      smatt: 'Aðeins 53 voru í fyrstu rannsókninni. Í ofurliðugu gerðinni er hjálpin önnur: sjúkraþjálfun, æfingar, sálfræðiaðstoð og verkjameðferð.',
    },
    {
      t: 'Hve margir', h: 'Algengara en talið var', x: 'Hér standa 100 manns með Ehlers-Danlos.', r: ['eds_pots', 'eds_aed'], vissa: 'liklegt', sena: 'Hundradid', horn: { fra: [1.4, 5.6, 13], a: [0.45, 0, 0] },
      kostir: [
        { n: 'Ofurliðuga gerðin', x: 'Um 80 til 90 af hverjum 100 eru með hana.', r: ['eds_pots'] },
        { n: 'Æðagerðin', x: 'Um 5 af hverjum 100 eru með hana.', r: ['eds_aed'] },
        { n: 'Konur með greiningu', x: 'Í Wales voru um 70 af hverjum 100 með greiningu konur. Karlar greindust að meðaltali rúmum átta árum yngri.', r: ['eds_fjoldi'] },
      ],
      smatt: 'Tölurnar frá Wales ná bæði yfir Ehlers-Danlos og skyldan ofurliðugleika.',
    },
  ],
  breytt: [
    { n: 'Fjöldinn', adur: 'Einn af hverjum 5000. Talan kom úr gamalli kennslubók, án heimildar.', nu: 'Í Wales voru 194 af hverjum 100.000 með greiningu, þegar skyldur ofurliðugleiki er talinn með.', vissa: 'liklegt', r: ['eds_fjoldi'] },
    { n: 'Gerðirnar', adur: 'Sex gerðir.', nu: 'Þrettán gerðir frá 2017 og ein til viðbótar hefur fundist síðan. Orsökin er ekki alltaf í kollagengeni.', vissa: 'stadfest', b: 'Ro 222', r: ['eds_frumur', 'eds_pots'] },
    { n: 'Bara liðir', adur: 'Fólk er liðugt og húðin teygjanleg, annað ekki.', nu: 'Verkir, þreyta, hjartsláttur og melting fylgja oft. Að meðaltali liðu 14 ár frá fyrstu einkennum að greiningu.', vissa: 'liklegt', r: ['eds_fjoldi', 'eds_pots'] },
  ],
  spurn: [
    { q: 'Hvaða prótein er oftast gallað í Ehlers-Danlos?', o: ['Kollagen', 'Keratín', 'Aktín', 'Hemóglóbín'], x: 'Stundum er gallinn í ensímum sem vinna með kollagen.', b: 'Ro 222' },
    { q: 'Af hverju þarf glýsín að vera þriðja hver amínósýra?', o: ['Hún er svo lítil að hún kemst fyrir innst', 'Hún er rafhlaðin', 'Hún litar þráðinn', 'Hún myndar krosstengi'], x: 'Stærri amínósýra lætur vafninginn bunga út.', b: 'Al 139' },
    { q: 'Hvaða kollagen vantar í æðagerðinni?', o: ['Gerð III', 'Gerð I', 'Gerð V', 'Gerð II'], x: 'Genið heitir COL3A1. Gerð III er í æðum og ristli.', b: 'Ro 222' },
    { q: 'Hvaða gen veldur ofurliðugu gerðinni?', o: ['Það er ekki þekkt', 'FBN1', 'COL3A1', 'COL5A1'], x: 'Greiningin byggist á skoðun og sögu.', r: ['eds_frumur', 'eds_pots'] },
    { q: 'Hvað gera krosstengin?', o: ['Binda vafningana saman', 'Brjóta kollagen niður', 'Flytja kollagen úr frumunni', 'Lita húðina'], x: 'Án þeirra renna vafningarnir hver frá öðrum.', b: 'Ro 222' },
    { q: 'Hver er munurinn á Marfan og Ehlers-Danlos?', o: ['Fíbrillín í Marfan, oftast kollagen í Ehlers-Danlos', 'Kollagen í Marfan, fíbrillín í Ehlers-Danlos', 'Marfan erfist ekki', 'Enginn munur'], x: 'Bæði hafa áhrif á bandvefinn.', b: 'Ro 220, 222' },
  ],
}
